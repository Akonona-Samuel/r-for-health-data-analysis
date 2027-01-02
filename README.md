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

## The course reader

The homepage opens the setup guide or resumes the last section in this browser. Learners mark sections complete themselves. Progress, reading position and the whole-week preference use local storage. Reset progress on the home page to clear the saved work markers. Answers to the short checks stay on the page. No account or tracking service is needed.

The source lessons remain complete Quarto pages. The reader groups existing heading IDs into sections. When changing a heading, update its anchor in `course/content.js` and any related checks in `course/checks.js`. Keep the glossary in sync with handout 8. The Week 1 to 6 hints are keyed by exercise number. `course/reader.js` controls the navigation and `course/style.css` styles the reader. The home illustration uses the simulated survey's age and systolic pressure values.

Run `quarto preview` to test search and browser storage on a local server. Check section links, progress, the two reading modes and printable handouts before publishing.

## Licence

- Code: [MIT Licence](LICENSE)
- Text, figures and handouts: [CC BY 4.0](LICENSE-CC-BY-4.0.md)
