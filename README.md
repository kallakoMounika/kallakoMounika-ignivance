# Ignivance – AI Study Buddy (JNTUK) – Project Guide

## How to run (no installation needed)
1. Unzip the folder. Keep all files together.
2. Double-click `index.html` (opens in Chrome, Edge or Firefox).
3. Choose a role tab, click "Fill for me", then Login.

## Demo logins (front-end demo only, not real security)
| Role     | Email                    | Password     | Opens         |
|----------|--------------------------|--------------|---------------|
| Student  | student@ignivance.com    | Student@123  | student.html  |
| Fresher  | fresher@ignivance.com    | Fresher@123  | fresher.html  |
| Employer | employer@ignivance.com   | Employer@123 | employer.html |

Pages are protected: opening `student.html` directly without logging in sends you back to login.

## Folder
- `index.html` landing + login
- `student.html`, `fresher.html`, `employer.html` role pages
- Each page now contains its own design and code, so only the `papers` folder must stay beside the HTML files.

## Adding REAL papers
1. Put the PDF in `papers/`.
2. Add a line in `js/papers-data.js` with reg, br, sem, sub, type, date and file (e.g. "papers/my-paper.pdf").
The included PDFs are generated samples, not official JNTUK papers.

## Known limits (need a backend later)
Passwords are visible in the code, uploads and posted jobs are saved only in your own browser, and employer jobs show to students only on the same browser. For real use, add Firebase Auth and a database (as in your report).
