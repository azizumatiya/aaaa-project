# ExamPortal

Production-style full-stack online examination platform starter.

## Stack
- Frontend: React + Vite + React Router
- Backend: Node.js + Express
- Database: MongoDB / Mongoose
- Auth: JWT + bcrypt
- UI: custom responsive CSS, Inter/Poppins-style system stack
- Charts: Recharts
- Icons: Lucide React

## Run

### 1. Backend
```bash
cd server
npm install
cp .env.example .env
npm run dev
```

### 2. Frontend
```bash
cd client
npm install
npm run dev
```

Frontend: http://localhost:5173
API: http://localhost:5000/api

The app includes demo data and works in demo mode without MongoDB for the main UI flows. For persistent data/auth, configure MongoDB in `server/.env`.

## Demo accounts
- Student: student@examportal.com / Password123!
- Teacher: teacher@examportal.com / Password123!
- Admin: admin@examportal.com / Password123!

## Main flows
Student: Home → Register/Login → Dashboard → Exams → Details → Instructions → Exam → Result → Review/Certificate
Teacher: Login → Teacher Dashboard → Exams/Question Bank/Monitoring/Results
Admin: Login → Admin Dashboard → Students/Exams/Questions/Payments/Reports/Settings

## Security notes
The included server demonstrates JWT authentication, bcrypt password hashing, role checks, validation, rate limiting, helmet headers, activity logging, and protected API routes. Production deployment should add HTTPS, a real email/SMS provider, payment gateway, object storage, Redis/session hardening, CSP tuning, audit retention policies, and real proctoring infrastructure.
