# StayFix – Hostel Complaint & Maintenance Management System

StayFix is a web-based hostel complaint management system designed to simplify communication between hostel students and administrators. It allows students to submit and track maintenance complaints while administrators can manage complaints, update statuses, and monitor pending issues.

## Features

### Student Module
- Student registration and login
- Submit hostel maintenance complaints
- View complaint status and updates
- Edit or delete pending complaints
- View personal complaint history

### Admin Module
- Secure admin login
- Dashboard with complaint statistics
- View and manage student complaints
- Update complaint status and add remarks
- Manage hostel-related information
- Monitor unread and overdue complaints

### Smart Complaint Monitoring
- Pending complaints older than 24 hours are flagged as overdue.
- In-progress complaints older than 48 hours are flagged for priority attention.
- Separate student and admin sessions.
- Cross-tab session synchronization.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | PHP |
| Database | MongoDB |
| HTTP Client | Axios |
| UI | Bootstrap, HTML, CSS, JavaScript |
| Local Server | XAMPP Apache |

## System Architecture

React Frontend → Axios HTTP Requests → PHP Backend → MongoDB Database

The React frontend communicates with the PHP backend through HTTP requests using Axios. PHP processes the requests and interacts with MongoDB to store and retrieve application data.

## Project Structure

```text
StayFix/
├── backend/
│   ├── admin/
│   ├── auth/
│   ├── common/
│   └── config/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── README.md
└── session.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- XAMPP with Apache
- MongoDB Server
- PHP MongoDB extension enabled

### 1. Clone the repository

```bash
git clone https://github.com/chetan05x01-dev/StayFix.git
cd StayFix
```

### 2. Configure the PHP backend
- Place the backend folder inside your XAMPP `htdocs` directory.
- Make sure Apache is running.
- Enable the PHP MongoDB extension.
- Start the MongoDB server.
- Check the MongoDB connection settings in `backend/config/db.php`.

### 3. Configure the frontend

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

**Note:** Configure the frontend API base URL in `frontend/src/services/backendApiClient.js` to match the location where your PHP backend is running.

## Security

- Passwords are stored using PHP password hashing with `password_hash()` and BCRYPT.
- Login passwords are verified using `password_verify()`.
- Student and admin sessions use separate localStorage keys.
- Role-based route protection is implemented on the frontend.

## Future Enhancements
- Mobile application
- Complaint photo attachments
- WhatsApp/SMS notifications
- AI-based maintenance request routing

## Developer

**Chetan Patil**

GitHub: https://github.com/chetan05x01-dev

---

*StayFix – Making hostel complaint management simpler and more organized.*
