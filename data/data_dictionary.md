---
title: "Data dictionary"
---

Each file contains a separate group of fictional adults. Each row describes one adult. The column called `id` is a row number for use in exercises. The two groups are unrelated, so keep the files separate.

Download the files in comma-separated values (CSV) format. Save both in the `data` folder of your RStudio project. The [setup guide](../00-setup.qmd) explains how.

## Adult survey

[Download adult_survey.csv](adult_survey.csv){download="adult_survey.csv"}

The survey records one visit for each of **600 adults aged 21 to 65 years**. The 14 columns contain the original measurements and codes. The survey represents no particular country or population.

::: {.course-variables}

| Column | Meaning | Unit or coding |
|:--|:--|:--|
| `id` | Survey row number | 1 to 600 |
| `sex` | Sex recorded for the exercise | `Female` or `Male` |
| `age` | Age at the visit | Completed years |
| `education` | Highest level of education completed | 1 = primary or less, 2 = secondary, 3 = vocational qualification, 4 = university degree |
| `height_cm` | Standing height | Centimetres (cm) |
| `weight_kg` | Body weight | Kilograms (kg) |
| `waist_cm` | Waist circumference | Centimetres (cm) |
| `body_fat_pct` | Body fat as a percentage of weight | Per cent (%) |
| `sbp` | Systolic blood pressure, the upper reading | Millimetres of mercury (mmHg) |
| `dbp` | Diastolic blood pressure, the lower reading | Millimetres of mercury (mmHg) |
| `hb_g_dl` | Haemoglobin concentration | Grams per decilitre (g/dL) |
| `energy_kcal` | Estimated daily energy intake | Kilocalories per day |
| `fruit_veg_servings` | Average daily fruit and vegetable intake combined | Servings per day, including fractional servings |
| `activity_min_week` | Moderate or vigorous physical activity | Minutes per week |

:::

### Missing measurements

`NA` means that a value is unavailable. Each of five columns has 30 missing values (5% of the rows). These columns are `weight_kg`, `hb_g_dl`, `energy_kcal`, `fruit_veg_servings` and `activity_min_week`. Some rows have more than one missing measurement.

For example, row 3 records zero minutes of activity. This is an observed value. Row 5 has no haemoglobin result. Keep that result missing when classifying anaemia. You can still use row 5 to describe blood pressure.

### Indicators calculated in Week 2

These indicators are absent from the CSV so that you can practise deriving them. Keep the original measurements. Assign a missing result if the required measurement is missing.

- **Body mass index (BMI)** equals weight in kilograms divided by the square of height in metres. Divide height in centimetres by 100 first. The unit is kg/m².
- **BMI category** uses the unrounded BMI. The [adult BMI ranges](https://www.who.int/europe/news-room/fact-sheets/item/nutrition---maintaining-a-healthy-lifestyle) are grouped here as underweight (below 18.5), normal weight (18.5 to below 25), overweight (25 to below 30) and obesity (30 or more).
- **Anaemia** uses the [World Health Organization (WHO) haemoglobin cut-offs](https://www.ncbi.nlm.nih.gov/books/NBK602183/table/fm-ch1.tab1/). Use below 12.0 g/dL for women and below 13.0 g/dL for men. The WHO thresholds of 120 and 130 g/L have been divided by 10 to match the file’s units. The simulation assumes no pregnancy and no need to adjust for smoking or elevation.
- **Raised blood pressure at the visit** means a systolic reading of at least 140 mmHg or a diastolic reading of at least 90 mmHg, or both. This is the course screening indicator for hypertension. [WHO guidance](https://www.who.int/news-room/fact-sheets/detail/hypertension) requires readings on different days for a diagnosis. The survey records only one visit.

## Twelve-week intervention

[Download diet_intervention.csv](diet_intervention.csv){download="diet_intervention.csv"}

The simulated trial randomly assigned **150 adults** to three groups of 50. Each group is called an arm. Baseline is the start of the trial. Endline is the visit at week 12. All six columns are complete.

::: {.course-variables}

| Column | Meaning | Unit or coding |
|:--|:--|:--|
| `id` | Trial row number | 1001 to 1150 |
| `arm` | Assigned group | `Control`, `Dietary education` or `Dietary education with regular follow-up` |
| `weight_baseline` | Weight at the start | Kilograms (kg) |
| `weight_endline` | Weight at week 12 | Kilograms (kg) |
| `hb_baseline` | Haemoglobin at the start | Grams per decilitre (g/dL) |
| `hb_endline` | Haemoglobin at week 12 | Grams per decilitre (g/dL) |

:::

The control group receives no study education. Both education groups receive the same initial guidance. Only the third group receives regular follow-up.

For each adult, subtract the baseline value from the endline value. A negative change means the measurement fell. For example, the first row records 76.7 kg at baseline and 74.3 kg at week 12, a change of −2.4 kg. Keep the two measurements on the same row when calculating changes.

## How the files were created

The [R generator](generate_data.R){download="generate_data.R"} uses fixed starting values for its random draws so the datasets can be reproduced. The CSV files are ready to use. All patterns are for teaching and cannot establish the effects of an intervention in a real population.
