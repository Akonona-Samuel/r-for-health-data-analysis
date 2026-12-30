# R for Health Data Analysis
# Run from the repository root with Rscript data/generate_data.R
# Replaces only the two course CSVs. Requires base R and its standard packages.
# All records come from random draws. No external data are read.

if (!file.exists("data/generate_data.R")) {
  stop("Open the course repository and run the script from its top folder.")
}

# A bounded normal draw avoids a pile of identical values at each limit.
# The mean can be a different value for each row.
bounded_normal <- function(n, centre, spread, lower, upper) {
  low_p <- pnorm(lower, mean = centre, sd = spread)
  high_p <- pnorm(upper, mean = centre, sd = spread)
  qnorm(runif(n, low_p, high_p), mean = centre, sd = spread)
}

RNGkind(kind = "Mersenne-Twister", normal.kind = "Inversion",
        sample.kind = "Rejection")
set.seed(2026)

# Adult survey. One visit per adult. Assume no pregnancy and no need for
# adjustment of haemoglobin for smoking or elevation in this exercise.
n <- 600L
sex <- sample(c("Female", "Male"), n, replace = TRUE, prob = c(0.52, 0.48))
male <- as.integer(sex == "Male")
age <- sample(21:65, n, replace = TRUE)
education <- sample(1:4, n, replace = TRUE, prob = c(0.21, 0.39, 0.18, 0.22))

# Activity has a right tail and some genuine zeros. The height and size
# draws generate related measurements without saving a BMI column.
activity <- round(rgamma(n, shape = 2.2, scale = 82))
activity[runif(n) < 0.08] <- 0
height <- round(bounded_normal(n, 162 + 12 * male, 6.8, 140, 198), 1)
size <- bounded_normal(n, 25.8 + 0.06 * (age - 43) -
                         0.005 * (activity - 165), 4.5, 15, 45)
weight <- round(size * (height / 100)^2, 1)
waist <- round(bounded_normal(n, 86 + 2.2 * (size - 25) + 5 * male +
                                0.10 * (age - 43), 6.0, 55, 145), 1)
body_fat <- round(bounded_normal(n, 32 - 10 * male + 1.05 * (size - 25) +
                                   0.12 * (age - 43), 3.8, 6, 55), 1)

# The two pressures share part of their variation within the same visit.
shared <- rnorm(n)
# Bounds limit extreme pressures and very narrow gaps in this simulation.
sbp_centre <- 123 + 4 * male + 0.55 * (age - 43) + 0.95 * (size - 25)
dbp_centre <- 77 + 2 * male + 0.18 * (age - 43) + 0.53 * (size - 25)
sbp <- round(bounded_normal(n, sbp_centre + 8 * shared, 9, 88, 205))
dbp <- round(bounded_normal(n, dbp_centre + 5 * shared, 6, 52, pmin(120, sbp - 22)))

servings <- round(bounded_normal(n, 2.8 + 0.22 * (education - 1),
                                 1.45, 0, 10), 1)
energy <- round(bounded_normal(n, 2050 + 240 * male + 8 * (weight - 70) +
                                 0.75 * (activity - 165), 370, 950, 4400))
hb <- round(bounded_normal(n, 12.8 + 1.65 * male + 0.15 * (servings - 3),
                           1.22, 7.5, 19), 1)

survey <- data.frame(
  id = seq_len(n), sex = sex, age = age, education = education,
  height_cm = height, weight_kg = weight, waist_cm = waist,
  body_fat_pct = body_fat, sbp = sbp, dbp = dbp, hb_g_dl = hb,
  energy_kcal = energy, fruit_veg_servings = servings, activity_min_week = activity,
  stringsAsFactors = FALSE
)

# Hide 5% of each selected variable independently. Some rows lose more
# than one value. No row is removed and a recorded zero remains a zero.
incomplete <- c("weight_kg", "hb_g_dl", "energy_kcal",
                "fruit_veg_servings", "activity_min_week")
for (column in incomplete) {
  rows <- sample.int(n, size = n * 0.05)
  survey[rows, column] <- NA
}

# Separate random stream for the intervention. Changes to the survey
# draws above do not change the simulated trial results.
set.seed(2027)
m <- 150L
arms <- c("Control", "Dietary education", "Dietary education with regular follow-up")
allocation <- sample(rep(seq_along(arms), each = m / length(arms)))
weight_start <- round(bounded_normal(m, 78, 11.5, 48, 122), 1)
hb_start <- round(bounded_normal(m, 13.5, 1.35, 9, 18), 1)

# Each adult has a baseline and a week 12 value. Only the expected
# weight change varies by arm. Individual changes vary in all three arms.
weight_shift <- c(0, -1.2, -2.4)[allocation]
trial <- data.frame(
  id = 1000L + seq_len(m), arm = arms[allocation],
  weight_baseline = weight_start,
  weight_endline = round(weight_start + weight_shift + rnorm(m, sd = 2.1), 1),
  hb_baseline = hb_start,
  hb_endline = round(hb_start + rnorm(m, sd = 0.65), 1),
  stringsAsFactors = FALSE
)

# Stop before writing if the structure or the teaching design has changed.
stopifnot(
  nrow(survey) == 600L, ncol(survey) == 14L,
  nrow(trial) == 150L, ncol(trial) == 6L,
  !anyDuplicated(c(survey$id, trial$id)),
  all(survey$age >= 21 & survey$age <= 65),
  all(survey$education %in% 1:4),
  all(survey$sbp > survey$dbp), all(survey$dbp > 0),
  all(colSums(is.na(survey[incomplete])) == 30L),
  sum(is.na(survey)) == 150L,
  !anyNA(trial), all(table(factor(trial$arm, levels = arms)) == 50L),
  all(trial$weight_endline > 0), all(trial$hb_endline > 0)
)

write.csv(survey, "data/adult_survey.csv", row.names = FALSE, na = "NA")
write.csv(trial, "data/diet_intervention.csv", row.names = FALSE, na = "NA")
