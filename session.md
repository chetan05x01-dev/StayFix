# Session Fix — Student & Admin Alag-Alag Login

## Problem
Do tabs me student aur admin login karne par dono same ban ja rahe the.
Example: Tab-1 me student login tha, Tab-2 me admin login kiya → Tab-1 refresh
karne par wahan bhi admin dikhne lagta tha.

## Root Cause
Dono roles ek hi `localStorage` key me save hote the:

```js
localStorage.setItem('user', JSON.stringify(userData)); // student bhi, admin bhi
```

`localStorage` browser-wide shared hota hai (sab tabs me same). Isliye admin
login karte hi student ka session overwrite ho jata tha. `ProtectedRoute` bhi
usi ek key ko check karta tha, to dono taraf admin pass ho jata tha.

## Solution — Role-wise alag session keys

| Role    | localStorage Key    | Login Page     | Logout Se |
| ------- | ------------------- | -------------- | --------- |
| Student | `stayfix_student`   | `/login`       | Student sidebar |
| Admin   | `stayfix_admin`     | `/admin/login` | Admin sidebar |

- Student login sirf `stayfix_student` likhta hai (`loginStudent`)
- Admin login sirf `stayfix_admin` likhta hai (`loginAdmin`)
- Ek dusre ki key ko touch nahi karte → overwrite impossible
- `ProtectedRoute` role-wise check karta hai:
  - `/student...` → student key me role `Student` hona chahiye, nahi to `/login`
  - `/admin...` → admin key me role `Admin` hona chahiye, nahi to `/admin/login`
- Cross-login block: student form me admin email → error
  ("This account is not a student account"), admin form me student email → error
- Navbar dono session ek sath dikhata hai (`Student + Admin`), Logout dono clear karta hai
- Dusre tab me login/logout ho to `storage` event se state auto-sync
- Purana `user` key wala session ek baar role-wise auto-migrate ho jata hai
  (dobara login ki zaroorat nahi), phir purani key delete

## Files Changed (`frontend/src/`)
- `context/AuthContext.jsx` — rewrite: `studentUser` / `adminUser` state,
  `loginStudent`, `loginAdmin`, `logoutStudent`, `logoutAdmin`, migration + sync
- `components/auth/RoleProtectedRoute.jsx` (old `components/ProtectedRoute.jsx`) — rewrite: role-wise key check
- `components/layout/PublicNavbar.jsx` (old `components/Navbar.jsx`) — dono session display + combined logout
- `components/layout/StudentSidebarLayout.jsx` (old `components/StudentLayout.jsx`) — `logoutStudent` only
- `components/layout/AdminSidebarLayout.jsx` (old `components/AdminLayout.jsx`) — `logoutAdmin` only
- `pages/auth/StudentLoginPage.jsx` (old `pages/Login.jsx`) — `loginStudent` + non-student block
- `pages/admin/AdminLoginPage.jsx` (old `pages/admin/AdminLogin.jsx`) — `loginAdmin` (pehle se role check tha)
- `pages/student/StudentDashboardPage.jsx`, `StudentCreateComplaintPage.jsx`, `StudentMyComplaintsPage.jsx`,
  `StudentProfilePage.jsx` — `studentUser` use (alias se baaki code same)

## Test Steps
1. Tab-1: student login → `/student` dashboard
2. Tab-2: `/admin/login` se admin login → `/admin` dashboard
3. Tab-1 refresh → student hi rehta hai ✅ (pehle admin ban jata tha ❌)
4. Student sidebar Logout → sirf student logout, admin Tab-2 me logged in rehta hai ✅

## Notes
- `localStorage` tab-share hota hai isliye keys alag karna zaroori tha
  (`sessionStorage` tab-wise hota hai, par refresh/new-tab UX kharab karta).
- Backend (`backend/`) me koi change nahi — ye pure frontend session fix hai.
- Verify: `npm run build` success.
