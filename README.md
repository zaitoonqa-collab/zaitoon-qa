# Zaitoon – Quality Assurance Management System

Multi-campus QA web app for Zaitoon Residential International School: monthly cycles, department assessments (Core 40 / Supplementary 20 / CCTV 20 / Feedback 20), question module, remarks Tracker, roles and module access.

**Live app:** enable GitHub Pages (Settings → Pages → Deploy from branch → `main` / root). The app is the single file `index.html`.

## Roles
- **QA Head** – full access, creates/starts cycles, assigns modules, approves recommended questions.
- **Main Observer** – marks assigned campuses/departments while a cycle is started; can only recommend questions.
- **Administrator / Manager** – sees marks and remarks (read-only) and updates the Tracker.

## Scoring (matches the QA workbook)
Marks: Excellent 6, Good 4, Needs Improvement 2, Unsatisfactory 0, N/A.
Section marks = Σ(weight × mark) ÷ (Σ weight of rated items × 6) × section total. Blank and N/A are excluded; total = sum of entered sections.

## Important limits
- Data is saved **in each user's browser only** (localStorage). Different devices do not share data. Use Settings → Download backup regularly.
- Passwords are stored as plain text in the browser. This is not a hardened security system. Do not put real secrets in it.
- For true multi-user sharing a backend (e.g. Supabase) is needed.

## Develop
```
cd app
npm install
npm test          # checks scoring against the Excel values
npm run build
node inline.cjs ../index.html   # rebuild the single-file app
```
