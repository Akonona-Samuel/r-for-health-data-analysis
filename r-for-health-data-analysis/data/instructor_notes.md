# Instructor notes for the synthetic datasets

Both datasets are fictional. Their coefficients, distributions and study design are teaching choices. They do not estimate population values or treatment effects for real adults. Keep these notes separate from the learner pages so learners can attempt the questions first.

## Reproduce the files

Run `Rscript data/generate_data.R` from the top folder of the repository. The script replaces the two course CSVs. It uses standard R packages only, draws all rows afresh and checks the structure before writing. The random number settings are explicit. The survey uses seed 2026 and the intervention uses seed 2027. Changing one simulation does not move the starting point of the other.

The numerical checks below refer to the distributed CSVs generated with R 4.5.0. Recalculate them after changing the generator. Do not select a new seed to obtain a preferred p-value.

## Survey design

The survey contains 600 independent records. Age is drawn uniformly from 21 to 65 years. The sex categories have sampling probabilities 0.52 for Female and 0.48 for Male. Education is a categorical code. Use its labels when grouping. A four-row reference table for education is suitable for a joining exercise in Week 2. Never join the survey to the trial.

- The activity distribution has a long right tail and includes zero. The unobserved size term increases slightly with age and decreases with activity. Weight depends on size and height. Waist circumference and body fat share the size term. These choices produce a clear relationship between calculated BMI and waist circumference.
- The centres of the systolic and diastolic pressure distributions increase with age and size. The systolic centre is 4 mmHg higher for the Male category at fixed age and size. A shared random term gives the two readings a positive association. Bounds prevent implausibly narrow gaps in this simulation.
- The mean number of fruit and vegetable servings rises slightly across the simulated education codes. Energy intake varies with sex, weight and activity. Haemoglobin has a higher centre for the Male category and a weak positive relationship with servings. The [dictionary](data_dictionary.md) gives the classification rules for Week 2.
- The script generates all measurements before independently hiding 30 values in each of five columns. The missingness mechanism is independent of the values. In the saved survey, 464 rows are complete, 122 lack one measurement and 14 lack two. For a given analysis, use the variables it needs and report the denominator. Real surveys may have different reasons for missingness.

### Checks for derived indicators

Calculate BMI before rounding. The four categories in ascending order contain 26, 224, 210 and 110 observations, with 30 missing. There are 99 cases of anaemia among 570 adults with haemoglobin recorded. Raised blood pressure occurs in 156 of 600 adults. Classify the visit only. Do not describe this as a clinical diagnosis or predict a flag from the same measurements that define it.

## Intervention design

A random permutation allocates 150 adults equally to Control, Dietary education and Dietary education with regular follow-up. Each person contributes one baseline and one week 12 measurement of each outcome. Use endline minus baseline throughout.

The simulated mean weight changes are 0, −1.2 and −2.4 kg in that order, with a common change standard deviation of 2.1 kg before rounding. The observed group means are +0.314, −1.692 and −2.302 kg. Haemoglobin change has a mean of zero and a standard deviation of 0.65 g/dL in every arm before rounding. There is no programmed arm difference in haemoglobin change. The realised means will vary by chance.

A paired comparison addresses change within a group. A between-group comparison addresses whether the groups changed differently. One arm showing a statistically significant change and another arm showing an inconclusive change does not establish a difference between arms.

## Reference results for Week 4

These are checks for the instructor. Select a few for guided work and leave others for exercises. All intervals are 95% confidence intervals. Tests of differences and associations use two-sided alternatives where applicable.

| Method and comparison | Check against the supplied data |
|:--|:--|
| Independent Welch t-test, systolic pressure, Female minus Male | 600 observations. Mean difference −4.98 mmHg (−7.36 to −2.60). |
| Paired t-test, weight in the follow-up arm | 50 pairs. Mean change −2.30 kg (−2.96 to −1.64). Inspect the distribution of the paired differences. |
| One-way analysis of variance, weight change by arm | 150 changes. F(2, 147) = 19.65, p < 0.001, η² = 0.211. The Tukey interval for follow-up minus control is −3.65 to −1.58 kg, centred on −2.62 kg. |
| Pearson chi-square, sex and anaemia | 570 observations. Use `correct = FALSE` for this check. χ²(1) = 11.10, p < 0.001, Cramér’s V = 0.140. The smallest expected count exceeds 46. |
| Pearson correlation, BMI and waist circumference | 570 complete pairs. r = 0.850 (0.825 to 0.871). Plot the pairs and discuss the shared size term. Correlation does not establish causation. |
| Simple linear regression, systolic pressure on age | 600 observations. Slope 0.606 mmHg per year (0.528 to 0.684), R² = 0.282. This compares people of different ages at one visit. |
| Logistic regression, raised pressure on age in decades | 600 observations. Odds ratio 2.16 per ten years (1.82 to 2.56, Wald interval). Code raised pressure as the event. |
| Logistic regression, anaemia on daily servings | 541 complete pairs. Odds ratio 0.87 per additional serving (0.73 to 1.03, Wald interval). The interval includes 1. The direction remains uncertain. |

For contrast, a one-way analysis of variance of haemoglobin change gives F(2, 147) = 0.87 and p = 0.421. This result is compatible with a range of differences. It does not prove the arms are equivalent.

Before interpreting models, check the study design, the independence of observations and the relevant plots. For the one-way analysis of variance, compare the spread within arms and inspect residuals. For regression, check the form of the relationship and influential observations. The uncertainty here describes variation under a simulation and supports no clinical recommendations.
