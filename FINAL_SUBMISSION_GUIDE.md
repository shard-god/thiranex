# Final Submission Guide

## 1. Project Title
**Student Assignment Manager – Mobile App Wireframing Assignment**

## 2. Project Overview
The project demonstrates the end‑to‑end creation of a low‑fidelity, grayscale, mobile‑first prototype for a student‑focused assignment‑management application. It includes research planning, personas, user flows, wireframe specifications, an interactive clickable prototype built with React (CDN) and plain CSS, testing documentation, and a design‑thinking narrative.

## 3. Problem Statement
College students often juggle multiple courses, assignments, and deadlines using fragmented tools (paper notebooks, calendars, generic task managers). This leads to missed deadlines, duplicated effort, and anxiety. The proposed app consolidates assignment entry, status tracking, and deadline visualization into a single, mobile‑first interface.

## 4. Project Objectives
- Enable students to **add** and **organise** assignments per subject.
- Provide a **dashboard** with total, pending, and completed counts.
- Show **upcoming deadlines** in a list and a calendar view.
- Allow **status toggling** (Pending ↔ Completed) with immediate feedback.
- Offer a simple **profile** screen with logout capability.
- Deliver all deliverables in low‑fidelity grayscale wireframes and an interactive prototype.

## 5. Target Users
- Undergraduate and graduate students.
- Students taking multiple subjects and needing a unified view.
- Users who rely primarily on a mobile device for academic planning.

## 6. Assignment Activities & Corresponding Documentation
| Activity | Documentation |
|----------|----------------|
| 1. Basic User Research | `USER_RESEARCH.md` (research plan, objectives, identified problems) |
| 2. User Personas | `USER_PERSONAS.md` (two detailed fictional personas) |
| 3. User Flows | `USER_FLOWS.md` (navigation structure, eight mermaid‑based flows) |
| 4. Low‑Fidelity Wireframes | `WIREFRAME_PLAN.md` (screen specifications, design system, ASCII sketches) |
| 5. Design Thinking Documentation | `DESIGN_THINKING.md` (Empathize → Define → Ideate → Prototype → Test) |

## 7. Application Screens (Seven Core Screens)
1. **Login / Registration** – Entry point; simple credential form and placeholder registration view.
2. **Dashboard** – Greeting, assignment metrics, upcoming deadlines.
3. **Assignment List** – Scrollable list with search, filter, and FAB to add.
4. **Assignment Details** – Full assignment view with edit and status toggle.
5. **Add Assignment** – Form for creating a new assignment (validation included).
6. **Calendar** – Month view with deadline markers; tap a date to see assignments for that day.
7. **Student Profile** – Static user information, edit option, and logout button.

## 8. Technology Used
- **Frontend:** React (via CDN) and plain JavaScript.
- **Styling:** Grayscale‑only CSS (`src/styles.css`).
- **Hosting:** Simple static server (`python -m http.server 8080`).
- **No external dependencies** beyond React and the browser.

## 9. Prototype Features
- In‑memory `assignments` state shared across all screens.
- Bottom‑tab navigation for the five top‑level screens.
- Search filtering on the Assignment List.
- Status toggle updates dashboard counters instantly.
- Calendar highlights days with assignments; clicking a day shows daily list and can navigate to details.
- Profile screen with logout returning to the login page.
- Fully responsive layout for mobile (375 × 812), tablet (768 × 1024), and desktop (1366 × 768).
- Grayscale visual language throughout.

## 10. Testing Summary
See `TESTING_REPORT.md` for the complete checklist. Highlights:
- All seven screens render without errors.
- Navigation between screens works as defined in the flows.
- Adding an assignment updates Dashboard, List, and Calendar.
- Status updates propagate instantly.
- Search filters correctly.
- Calendar date selection displays assignments for that day.
- Logout returns to the login screen.
- Responsive layout verified manually on three viewport sizes.
- No functional bugs were observed; known limitation is the lack of persistence and limited multi‑assignment handling on a single calendar day.

## 11. Known Limitations
- **No data persistence** – assignments exist only for the session.
- **Calendar** shows only the first assignment when multiple assignments share the same date.
- **Authentication** is a placeholder; no real security.
- **Push notifications** are not implemented (outside the scope of a low‑fidelity wireframe).
- **Automated tests** are not present; testing was performed manually.

## 12. Deliverable Files
```
PROJECT_ROOT (c:\its meeeeee\THIRANEX 1)
│   index.html
│   README.md (if present)
│   FINAL_SUBMISSION_GUIDE.md   <-- this file
│   TESTING_REPORT.md
│   DESIGN_THINKING.md
│   PROJECT_FOUNDATION.md
│   USER_RESEARCH.md
│   USER_PERSONAS.md
│   USER_FLOWS.md
│   WIREFRAME_PLAN.md
│
└───src
    │   index.js
    │   styles.css
    │
    └───components
            LoginScreen.js
            DashboardScreen.js
            AssignmentListScreen.js
            AssignmentDetailsScreen.js
            AddAssignmentScreen.js
            CalendarScreen.js
            ProfileScreen.js
            BottomNav.js
```
All files are present; no additional or duplicate documentation was created.

## 13. Suggested Presentation Order for Instructor
1. **Project Overview** – Briefly explain the problem and objectives.
2. **User Research & Personas** – Show `USER_RESEARCH.md` and `USER_PERSONAS.md` to justify design decisions.
3. **User Flows** – Walk through the mermaid diagrams in `USER_FLOWS.md`.
4. **Wireframe Plan** – Present the screen specifications and ASCII sketches from `WIREFRAME_PLAN.md`.
5. **Interactive Prototype** – Run the app (`python -m http.server 8080`) and demonstrate each of the seven screens and key interactions.
6. **Testing Report** – Summarise findings from `TESTING_REPORT.md`.
7. **Design Thinking Narrative** – Highlight the empathy → define → ideate → prototype → test cycle in `DESIGN_THINKING.md`.
8. **Limitations & Future Work** – Discuss what was out of scope and possible extensions.
9. **Conclusion** – Re‑state how the deliverables meet the assignment criteria.

## 14. Conclusion
All required artifacts, source code, and documentation have been created and verified. The prototype satisfies the functional requirements of the assignment, and the accompanying reports provide a transparent record of the design and testing process. The project is ready for academic submission.

---
*Prepared on 2026‑11‑28*