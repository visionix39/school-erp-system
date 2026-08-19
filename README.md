# School ERP System

Full-stack School ERP demo with **Next.js (Node) API** and a **React + JavaScript** frontend. Uses **in-memory sample data** (no database).

## Modules

1. **Student Admission & Enrollment** — online form, tracking, approve/reject, registration, class/section allocation, student ID generation, previous school records
2. **Class & Section Management** — classes, sections, subjects, subject teachers, academic sessions, capacity
3. **Student Profile / Digital ID** — full profile, parent/guardian, emergency contacts, medical info, documents, ID card with QR
4. **Academic Promotion** — promote/pass-fail, section transfers, withdrawal, alumni
5. **Examination & Assessment** — exam creation & schedules, subject-wise marks, grade/GPA, report cards, class ranks, teacher remarks, result publishing, online quizzes, question bank (MCQ), assignment/project marks
6. **Finance & Accounting** — fee structures, monthly/annual fees, scholarships/discounts, late fees, installments, online payments, receipts, outstanding fees, reminders, refunds, expenses, financial reports
7. **HR & Staff Management** — staff profiles, attendance, leave approvals, payroll & salary slips, documents, contracts, designations, departments, performance, teacher workload
8. **Transport** — buses, drivers/conductors, routes & stops, student allocation, bus attendance, GPS tracking, route notifications, pickup/drop-off
9. **Health & Safety** — medical profiles, allergies, blood group, vaccinations, clinic visits, medical incidents, emergency contacts
10. **School Administration** — campuses, buildings, rooms/classrooms, departments, sessions, classes, sections, subjects, calendar, holidays, events

## Project structure

```
school-erp-system/
├── backend/     # Next.js API on port 3001
└── frontend/    # Vite + React on port 5173
```

## Run locally

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

API: http://localhost:3001

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173

Optional: set `VITE_API_URL` in `frontend/.env` (defaults to `http://localhost:3001/api`).

## Login & signup

Open http://localhost:5173 and choose **Admin** or **Teacher** portal.

| Role | Demo email | Password | Signup notes |
|------|------------|----------|--------------|
| Admin | `admin@school.edu` | `admin123` | Invite code: `CAMPUS-ADMIN` |
| Teacher | `sarah.khan@school.edu` | `teacher123` | Subject specialty optional |

Admins see the full campus ERP. Teachers get a focused workspace (dashboard, classes, students, examinations).

## Sample API endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/login` | Sign in (`email`, `password`, `role`) |
| POST | `/api/auth/signup` | Create admin/teacher account |
| GET | `/api/auth/me` | Current user (Bearer token) |
| GET | `/api/dashboard` | Stats overview |
| GET/POST | `/api/applications` | List / submit applications |
| POST | `/api/applications/:id/approve` | Approve |
| POST | `/api/applications/:id/reject` | Reject |
| POST | `/api/applications/:id/register` | Register + generate student ID |
| GET/POST | `/api/classes` | Classes & capacity |
| POST | `/api/classes/:id/sections` | Add section |
| GET/POST | `/api/subjects` | Subjects |
| GET | `/api/teachers` | Teachers |
| GET/POST/PATCH | `/api/sessions` | Academic sessions |
| GET | `/api/students` | Students (filter by status/class) |
| GET/PUT | `/api/students/:id` | Student profile |
| GET/POST | `/api/promotions` | Promote / pass-fail |
| GET/POST | `/api/transfers` | Section transfers |
| POST | `/api/withdrawals` | Withdraw student |
| GET/POST | `/api/alumni` | Alumni list / graduate |
| GET/POST | `/api/exams` | Exams |
| POST | `/api/exams/:id/schedules` | Exam schedule |
| POST | `/api/exams/:id/marks` | Subject marks + grade/GPA |
| GET | `/api/exams/:id/report-cards` | Report cards |
| GET | `/api/exams/:id/ranks` | Class positions |
| POST | `/api/exams/:id/publish` | Publish results |
| GET/POST | `/api/questions` | Question bank (MCQ) |
| GET/POST | `/api/quizzes` | Online quizzes |
| POST | `/api/quizzes/:id/attempt` | Submit quiz attempt |
| GET/POST | `/api/assignments` | Assignments / projects |
| GET/POST | `/api/fee-structures` | Fee structures |
| GET/POST | `/api/invoices` | Fee invoices |
| POST | `/api/invoices/:id/pay` | Online payment + receipt |
| POST | `/api/invoices/:id/remind` | Fee reminder |
| GET/POST | `/api/scholarships` | Discounts / scholarships |
| GET | `/api/payments` | Payment history |
| GET/POST | `/api/refunds` | Refunds |
| GET/POST | `/api/expenses` | Expense management |
| GET | `/api/finance/reports` | Financial reports |

## Notes

- Data resets when the backend server restarts.
- Changes (approve, register, promote, etc.) persist for the lifetime of the running Node process only.
