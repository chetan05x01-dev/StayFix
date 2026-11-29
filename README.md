# StayFix New — React (Vite) + PHP + MongoDB

Old 2 projects ko merge karke banaya gaya:
- **Student feature:** `StayFix-main/` React project se reuse (Login, Register, ForgotPassword, StudentDashboard with auto-filled hostel/room, glass UI, ProtectedRoute, validation)
- **Admin feature:** `stayfix/admin/*.php` ko React me convert (AdminLogin indigo gradient, Sidebar layout, Dashboard stats, ManageComplaints filters, ManageStudents modal, UpdateComplaint)

## Structure (role-wise)
```
stayfix-new/
  frontend/  -> React Vite app (npm run dev -> http://localhost:5173)
    src/
      services/backendApiClient.js (baseURL http://localhost/stayfix-new/backend)
      context/AuthContext.jsx (stayfix_student + stayfix_admin keys)
      components/layout/PublicNavbar.jsx, PublicFooter.jsx
      components/layout/StudentSidebarLayout.jsx, AdminSidebarLayout.jsx
      components/auth/RoleProtectedRoute.jsx
      pages/public/HomePage.jsx
      pages/auth/StudentLoginPage.jsx, StudentRegisterPage.jsx, ForgotPasswordPage.jsx
      pages/student/StudentDashboardPage.jsx, StudentCreateComplaintPage.jsx,
        StudentMyComplaintsPage.jsx, StudentComplaintDetailsPage.jsx, StudentProfilePage.jsx
      pages/admin/AdminLoginPage.jsx, AdminDashboardPage.jsx,
        AdminAllComplaintsPage.jsx, AdminAllStudentsPage.jsx, AdminUpdateComplaintPage.jsx
  backend/ -> PHP REST API (http://localhost/stayfix-new/backend)
    config/cors.php, config/db.php (MongoDB\Driver\Manager, no composer),
      config/complaint-flags.php (new/overdue flags)
    auth/user-login.php, user-register.php, user-forgot-password.php, user-profile.php (both roles)
    student/create-complaint.php, my-complaints.php (student only)
    admin/dashboard-stats.php, all-complaints.php, update-complaint-status.php,
      all-students.php, delete-student.php, notifications.php (admin only)
    common/complaint-details.php, delete-complaint.php (student + admin shared)
    tools/database-seeder.php, reset-user-password-cli.php
```

Role -> Backend mapping:
- Student app uses: `auth/*` + `student/*` + `common/*`
- Admin app uses: `auth/user-login.php` + `admin/*` + `common/*`

## MongoDB Design (DB: stayfix)
- `users`: fullName, email(unique), mobileNumber, roomNumber, hostelName, password(bcrypt), role(Student|Admin), createdAt, updatedAt
- `complaints`: complaintId(CMP-XXXX), studentId(ObjectId), title, description, category, roomNumber, hostelName, status(Pending|In Progress|Resolved), adminRemark, viewedByAdmin, createdAt, updatedAt

## Admin Notifications (andekhi/overdue complaints)
- Har complaint par `viewedByAdmin` flag. Admin jab complaint detail kholta hai (`complaint-details.php?id=..&role=admin`) to flag `true` ho jata hai.
- `admin/notifications.php` = **New** (kabhi open nahi hui) + **Overdue** (Pending > 24h / In Progress > 48h) complaints ka count + list. Thresholds `config/complaint-flags.php` me change kar sakte ho.
- Frontend: admin topbar me notification bell (badge + dropdown, 30s auto-refresh), dashboard par "Action Needed" banner, complaints table me New/Overdue highlight.

## Run
1. MongoDB running hona chahiye (service `MongoDB` Running ✅), PHP `php_mongodb.dll` enabled ✅
2. Seeder: `C:\xampp\php\php.exe C:\xampp\htdocs\stayfix-new\backend\tools\database-seeder.php`
   - Default admin: `admin@stayfix.com / admin123`
   - Master admin key (register me): `STAYFIX@ADMIN#2026`
3. XAMPP Apache start karo, phir:
   - Frontend: `cd frontend && npm run dev` -> http://localhost:5173
   - Backend test: http://localhost/stayfix-new/backend/admin/dashboard-stats.php
4. Build test pass ✅ (`npm run build` -> dist/)

## Key Adjustments (PHP MySQL -> PHP MongoDB + React)
- `$_SESSION` -> `localStorage user + AuthContext + RoleProtectedRoute`
- MySQL `JOIN students` -> MongoDB me second query + `studentName` enrich
- Plain password -> `password_hash / password_verify`
- PHP `header Location` -> React `useNavigate`
- PHP filter `GET ?search&category&status` -> React `useState + axios query params`
- PHP modal -> React-Bootstrap `Modal`
- MySQL `ENUM status` -> MongoDB string + React `status-badge` CSS same as PHP

## Routes
- `/` Home, `/login` Student, `/register`, `/forgot-password`
- `/student` Dashboard, `/student/new`, `/my-complaints`, `/complaint/:id`, `/profile`
- `/admin/login`, `/admin`, `/admin/complaints`, `/admin/complaints/:id`, `/admin/students`

## Mega Prompt (reuse ke liye)
> Create React Vite + PHP + MongoDB StayFix: reuse Student Login/Register/Dashboard from old React (localStorage + role redirect + auto-filled room/hostel), convert PHP admin/login.php, dashboard.php, manage_complaints.php, manage_students.php, update_complaint.php to React AdminSidebarLayout + pages with same sidebar, stat-cards, filters, badges. Backend PHP REST with MongoDB\Driver\Manager, bcrypt, CORS, collections users/complaints. No Node, No MySQL.
