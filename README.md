# R for Health Data Analysis

A free six-week course that teaches R from the ground up using realistic health data. No prior coding experience is needed, and the skills apply in any field. Saive Research Consult presents the course. Samuel Akonona is the instructor.

**Course website:** https://akonona-samuel.github.io/r-for-health-data-analysis

## Contents

- Lessons for Weeks 0 to 6 (`.qmd` files at the repository root)
- `handouts/` contains ten printable reference sheets
- `data/` contains the two simulated datasets, an Excel practice workbook, the generator and a data dictionary
- `packages.txt` lists the packages for the site and handouts. The Gemini instructions cover their own installation.

All data are synthetic and describe no real people.

## Building the site locally

Install R, Quarto and the packages in `packages.txt`, then run:

```bash
quarto render
```

Every lesson is rendered, and therefore tested, by the automated build on each push.

## Licence

- Code: [MIT Licence](LICENSE)
- Text, figures and handouts: [CC BY 4.0](LICENSE-CC-BY-4.0.md)
