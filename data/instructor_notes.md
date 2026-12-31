# Instructor notes for the synthetic datasets

Both datasets are fictional. Their coefficients, distributions and study design are teaching choices. They do not estimate population values or treatment effects for real adults. These notes describe the simulation design. Use the data dictionary for definitions and units.

## Reproduce the files

Run `Rscript data/generate_data.R` from the top folder of the repository. The script replaces the two course CSVs. It uses standard R packages only, draws all rows afresh and checks the structure before writing. The random number settings are explicit. The survey uses seed 2026 and the intervention uses seed 2027. Changing one simulation does not move the starting point of the other.

The distributed files were generated with R 4.5.0. Keep the seeds fixed when reviewing the exercises.

## Survey design

The survey contains 600 independent records. Age is drawn uniformly from 21 to 65 years. The sex categories have sampling probabilities 0.52 for Female and 0.48 for Male. Education is a categorical code. Use its labels when grouping. A four-row reference table for education is suitable for a joining exercise in Week 2. Never join the survey to the trial.

- The activity distribution has a long right tail and includes zero. The unobserved size term increases slightly with age and decreases with activity. Weight depends on size and height. Waist circumference and body fat share the size term. These choices produce a clear relationship between calculated BMI and waist circumference.
- The centres of the systolic and diastolic pressure distributions increase with age and size. The systolic centre is 4 mmHg higher for the Male category at fixed age and size. A shared random term gives the two readings a positive association. Bounds prevent implausibly narrow gaps in this simulation.
- The mean number of fruit and vegetable servings rises slightly across the simulated education codes. Energy intake varies with sex, weight and activity. Haemoglobin has a higher centre for the Male category and a weak positive relationship with servings. The [dictionary](data_dictionary.md) gives the classification rules for Week 2.
- The script generates all measurements before independently hiding 30 values in each of five columns. The missingness mechanism is independent of the values. For a given analysis, use the variables it needs and report the denominator. Real surveys may have different reasons for missingness.

## Intervention design

The trial assigns 150 fictional adults at random to three groups of equal size. The intervention lasts 12 weeks. Compare each participant’s endline measurement with their own baseline measurement.

The generator varies the expected weight change across the three groups. It uses the same expected haemoglobin change for all groups. Both outcomes vary between individuals. See `generate_data.R` for the simulation parameters.

## Teaching considerations

Use unrounded values when deriving categories. A flag based on blood pressure at one visit is a teaching variable. It cannot establish a clinical diagnosis. Avoid predicting an indicator from the measurements that define it.

Ask learners to identify the unit of observation, specify the direction of each comparison and explain the denominator. Distinguish changes within a group from differences in change between groups.
