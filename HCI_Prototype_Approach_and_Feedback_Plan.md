# HCI Prototype Development and Feedback Plan

## 1) Project Goal
Redesign the university website interface to improve usability, clarity, accessibility, and task completion for key users (students, applicants, faculty, and parents).

## 2) Development Approach to Adopt
### Recommended approach: User-Centered Design (UCD) with Agile Iterative Prototyping

This project should follow a UCD + Agile approach because it is interface-heavy and success depends on real user behavior, not only technical correctness.

### Why this approach fits
1. It focuses on user tasks first.
The university website is used for practical goals (finding admissions info, deadlines, fees, schedules, support). UCD ensures each flow is built around real user goals.

2. It reduces redesign risk.
Instead of building everything at once, Agile iterations (short sprints) allow frequent validation and lower the chance of delivering a polished but unusable interface.

3. It supports measurable improvement.
Each iteration can be compared against baseline metrics such as task success rate, time-on-task, and user satisfaction.

4. It works well for academic project timelines.
A prototype can be developed in stages (core flows first), while still producing evidence-based justification for design decisions.

5. It aligns with HCI principles.
The approach naturally enforces consistency, visibility, feedback, error prevention, and accessibility checks during each cycle.

## 3) Prototype Scope (What to Build First)
Prioritize high-impact journeys that most users need:

1. Admissions flow
Home -> Programs -> Eligibility -> How to Apply -> Important Dates -> Fee Structure.

2. Student services flow
Home -> Library / IT Support / Health Center / Transport / Hostels.

3. Academic information flow
Home -> Academic Calendar -> Exam Schedule -> FAQs / Contact pathway.

### Scope boundaries
- In scope: navigation architecture, page layout, search/discovery, readability, form UX, mobile responsiveness, accessibility basics.
- Out of scope (for prototype stage): full backend integration, production authentication security, complete CMS workflows.

## 4) Implementation Strategy
### Sprint-based plan (4 weeks)

#### Sprint 1: Discovery and baseline (Week 1)
- Identify top 8 to 10 user tasks.
- Define personas (undergraduate applicant, current student, faculty member, parent).
- Run a quick baseline benchmark on old interface (even 5 to 8 users).
- Finalize information architecture and navigation map.

Deliverables:
- Problem statement
- User task list
- Baseline metrics
- Navigation/site map

#### Sprint 2: Core prototype build (Week 2)
- Implement responsive pages for admissions and student services journeys.
- Build consistent navigation, card patterns, typography, and CTA hierarchy.
- Add form validation cues and clear error states.

Deliverables:
- Interactive high-fidelity prototype
- Design system primitives (spacing, color tokens, buttons, headings)

#### Sprint 3: Usability iteration (Week 3)
- Conduct moderated usability tests.
- Fix priority issues (critical navigation confusion, unclear labels, broken mental model).
- Improve accessibility and readability.

Deliverables:
- Test report with issues ranked by severity
- Updated prototype v2

#### Sprint 4: Validation and handoff (Week 4)
- Run a second feedback round and compare metrics against baseline.
- Finalize HCI justification linking design changes to measured outcomes.
- Prepare presentation/demo narrative.

Deliverables:
- Before/after comparison dashboard
- Final prototype
- HCI rationale document

## 5) Justification Framework (What to write in report/presentation)
For each major design change, justify with this structure:

1. Problem in old interface.
2. HCI principle violated.
3. New design decision.
4. Evidence from user feedback/metrics.
5. Trade-off considered.

Example:
- Problem: Students could not find fee deadlines quickly.
- Principle: Information scent and visibility were weak.
- Decision: Added "Important Dates" and "Fee Structure" links in primary admissions submenu and homepage quick access.
- Evidence: Task success increased from baseline to post-iteration.
- Trade-off: More top-level links increase nav density, controlled through grouped menus.

## 6) Customer/End-User Feedback Plan
### A) Who to collect feedback from
Recruit at least 12 to 20 participants:
- 6 to 8 current students
- 4 to 6 prospective applicants
- 2 to 3 faculty/admin staff
- Optional: 2 parents/guardians

### B) Methods to use
Use mixed methods (qualitative + quantitative):

1. Moderated usability testing
- 30 minute sessions
- Think-aloud protocol
- 5 to 7 scenario-based tasks

2. Short post-test survey
- System Usability Scale (SUS) or a 7-question Likert survey

3. Stakeholder review workshop
- Faculty/admin walkthrough for policy/content correctness

4. Lightweight analytics for prototype sessions
- Capture task completion, time, errors, misclicks, and drop-off points

### C) Tasks to test
Use realistic task prompts:
1. Find undergraduate admission eligibility criteria.
2. Locate the application deadline and fee details.
3. Find IT support contact/help page.
4. Check next exam schedule.
5. Discover hostel and transport information.

### D) Metrics and targets
Track these measurable KPIs:
- Task Success Rate (target >= 85%)
- Average Time-on-Task (target improvement >= 25% from baseline)
- Error Rate / wrong navigation attempts (target reduction >= 30%)
- SUS score (target >= 75)
- User confidence rating (target >= 4/5)

### E) Feedback cycle process
1. Collect evidence (tests, survey, stakeholder notes).
2. Cluster issues by severity and frequency.
3. Prioritize using impact vs effort matrix.
4. Implement top-priority fixes.
5. Re-test changed flows.
6. Document what improved and what remains.

## 7) Risk Management
- Risk: Too many pages to test.
  Mitigation: Start with top 3 journeys and expand only after core usability is stable.

- Risk: Feedback is subjective and conflicting.
  Mitigation: Prioritize recurring issues backed by metrics.

- Risk: Accessibility overlooked.
  Mitigation: Include contrast checks, keyboard flow checks, and heading hierarchy review each sprint.

## 8) Final Deliverables Checklist
- Working interactive prototype (desktop + mobile)
- User journey map and IA diagram
- Usability test plan and scripts
- Baseline and post-iteration metrics table
- Issue log with fixes implemented
- Final HCI justification report

## 9) One-line Positioning for Viva/Presentation
"I adopted a User-Centered Agile prototyping approach so each interface decision is validated through real user tasks and measurable usability improvements, not only visual redesign."
