# EduTrack Pro — Student Management System

A professional, production-grade Student Management System built with **React 18**, demonstrating modern React concepts end-to-end. No backend, no external UI library — just React, React Router, and browser localStorage.

---

## What's New in v2

- **Redesigned UI** — Professional design system with Plus Jakarta Sans + Instrument Serif, CSS custom properties, and cohesive dark/light themes
- **Multi-step Add Form** — 3-step wizard with per-step validation and progress indicator
- **Table View** — Full sortable table with attendance bars alongside the card grid view
- **Reports Page** — Filter students, preview data, export as CSV, or open print-ready PDF
- **Student Detail Tabs** — Overview, Academic, and Courses tabs with performance bars and attendance ring chart
- **SVG Attendance Ring** — Animated circular progress chart on each student's profile
- **Richer student data** — Attendance %, assignment scores, avatar initials, and color coding
- **Semester bar chart** — Visual distribution of students across semesters on the dashboard
- **Smart delete confirmation** — Highlighted warning modal with student name confirmation
- **Scrolled navbar** — Transparent to frosted-glass transition on scroll
- **Improved toasts** — Spring animation, icon badges, auto-dismiss
- **8 sample students** — Across 7 departments with realistic Pakistani university data

---

## Pages & Routes

| Route | Page | Features |
|---|---|---|
| `/` | Home | Hero, feature grid, React concepts reference |
| `/dashboard` | Dashboard | 5 stat tiles, grade bars, dept bars, semester chart, top performers, GPA scatter |
| `/students` | Students | Table/grid toggle, search, multi-filter, sort, add/edit/delete modals |
| `/students/new` | Add Student | 3-step wizard form with sidebar tips |
| `/students/:id` | Student Detail | Profile card, tabs (Overview/Academic/Courses), attendance ring, GPA bar |
| `/reports` | Reports | Filter, summary tiles, full table preview, CSV export, print |

---

## Component Tree

```
src/
├── context/
│   ├── AppContext.jsx        — Theme (dark/light) + Toast notifications
│   └── StudentContext.jsx    — Student CRUD + stats + localStorage
├── components/
│   ├── Navbar.jsx            — Sticky with scroll effect, responsive hamburger
│   ├── Footer.jsx            — Tech stack badges
│   ├── StudentCard.jsx       — StudentGridCard + StudentTableRow (dual export)
│   ├── StudentList.jsx       — Search, filter, sort, view-mode toggle
│   ├── StudentForm.jsx       — 3-step wizard, controlled inputs, live validation
│   └── Toast.jsx             — Spring-animated notification stack
└── pages/
    ├── Home.jsx              — Landing page
    ├── Dashboard.jsx         — Analytics overview
    ├── Students.jsx          — Main CRUD page
    ├── AddStudent.jsx        — Standalone add page with sidebar
    ├── StudentDetail.jsx     — Profile with tabs
    └── Reports.jsx           — Export and print reports
```

---

## React Concepts Covered

| Hook / Concept | Implementation |
|---|---|
| `useState` | Form fields, modal open/close, active tab, view mode, filter state |
| `useEffect` | localStorage persistence, document.title updates, scroll listener |
| `useContext` | Theme + toast system (AppContext), student data (StudentContext) |
| `useCallback` | Memoized addStudent, updateStudent, deleteStudent, addToast |
| `useMemo` | Filtered & sorted student list, department list, report statistics |
| React Router v6 | BrowserRouter, Routes, NavLink, useNavigate, useParams |
| Controlled Forms | Every input bound to state via onChange/onBlur |
| Form Validation | Per-field rules, touched tracking, multi-step step-gating |
| Context API | createContext, Provider composition, multi-context pattern |
| localStorage | Auto-save on every students change, theme preference |
| Component Composition | Grid card & table row as named exports from one component file |

---

## Running Locally

```bash
# Clone / extract and enter the folder
cd student-management

# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build
npm run preview
```

**Requirements:** Node.js 18+, npm

---

## Form Validation Rules

| Field | Validation |
|---|---|
| Name | Required, minimum 3 characters |
| Email | Required, valid format (x@y.z) |
| Roll No | Required, regex: `^[A-Z]{2,6}-\d{4}-\d{3,4}$` |
| Department | Required, dropdown selection |
| Semester | Required, dropdown selection |
| GPA | Required, numeric, 0.00–4.00 |
| Grade | Required, dropdown selection |
| Phone | Optional, 7–15 digit format |

---

## Design System

- **Fonts:** Plus Jakarta Sans (UI) + Instrument Serif italic (headings/display)
- **Dark theme:** `#0d0e14` base, `rgba(255,255,255,0.03)` surfaces
- **Light theme:** `#f7f8fc` base, white surfaces with soft shadows
- **Accent colors:** Blue `#4f8ef7`, Teal `#34d9b3`, Amber `#f5a623`, Rose `#f75f7a`, Violet `#9b72f7`
- **Animations:** fadeUp, slideUp, toastIn spring, CSS transitions on all interactive elements
- **Responsive breakpoints:** 640px, 768px, 900px, 1100px

---

## Export Features

- **CSV Export** — Downloads all filtered students as a `.csv` file with all fields
- **Print Report** — Opens a print-ready HTML page in a new tab with formatted table
