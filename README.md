# 💸 Expense Tracker

A full-stack expense tracker built with **React + Styled Components** (frontend) and **Express.js + MongoDB Atlas** (backend).

---

## 📁 Folder Structure

```
expense-tracker/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB Atlas connection
│   ├── middleware/
│   │   └── auth.js             # JWT protect middleware
│   ├── models/
│   │   ├── User.js             # User schema (email, password, income)
│   │   └── Expense.js          # Expense schema
│   ├── routes/
│   │   ├── auth.js             # Register, Login, Forgot/Reset Password
│   │   └── expenses.js         # CRUD expenses + update income
│   ├── .env.example            # Environment variable template
│   ├── package.json
│   └── server.js               # Express entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── ProtectedRoute.js   # Auth guard
        │   └── SharedStyles.js     # Shared styled-components
        ├── context/
        │   └── AuthContext.js      # Auth state + axios config
        ├── pages/
        │   ├── LoginPage.js
        │   ├── RegisterPage.js
        │   ├── ForgotPasswordPage.js
        │   └── DashboardPage.js    # Main expense tracker
        ├── styles/
        │   └── GlobalStyle.js      # Theme + global CSS
        ├── utils/
        │   └── api.js              # API helper functions
        ├── App.js                  # Router
        └── index.js
```

---

## ⚙️ Setup

### 1. MongoDB Atlas

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com) and create a free cluster.
2. Create a database user and get your connection string.
3. Whitelist your IP (or use `0.0.0.0/0` for dev).

### 2. Backend

```bash
cd backend
cp .env.example .env
# Fill in your MONGODB_URI, JWT_SECRET, and email credentials in .env
npm install
npm run dev        # Uses nodemon; or: npm start
```

#### `.env` variables

| Variable           | Description                            |
|--------------------|----------------------------------------|
| `PORT`             | Server port (default `5000`)           |
| `MONGODB_URI`      | MongoDB Atlas connection string        |
| `JWT_SECRET`       | Secret key for signing JWTs            |
| `JWT_EXPIRE`       | JWT expiry e.g. `7d`                   |
| `EMAIL_HOST`       | SMTP host e.g. `smtp.gmail.com`        |
| `EMAIL_PORT`       | SMTP port e.g. `587`                   |
| `EMAIL_USER`       | Your email address                     |
| `EMAIL_PASS`       | App password (not your real password)  |
| `CLIENT_URL`       | Frontend URL e.g. `http://localhost:3000` |

> **Gmail tip**: Enable 2FA → Generate an App Password → use that as `EMAIL_PASS`.

### 3. Frontend

```bash
cd frontend
npm install
npm start          # Runs on http://localhost:3000
```

The frontend proxies `/api/*` requests to `http://localhost:5000` (configured in `package.json`).

---

## 🚀 Features

| Feature                          | Details                                      |
|----------------------------------|----------------------------------------------|
| **Login / Register**             | JWT-based auth, bcrypt password hashing       |
| **Forgot / Reset Password**      | Tokenized email reset link (10 min expiry)   |
| **Income Edit**                  | Click Edit → type → click Save               |
| **Remaining & Spent**            | Auto-calculated from income & history        |
| **Search History**               | Live filter by expense name                  |
| **Delete Expense**               | Removes from DB and updates totals instantly |
| **Add Expense / Income**         | Toggle type, enter name + cost, click Save   |
| **Protected Routes**             | Dashboard only accessible when logged in     |
| **Sign Out**                     | Clears token and redirects to login          |

---

## 🛠 Tech Stack

**Frontend**
- React 18
- React Router v6
- Styled Components v6
- Axios

**Backend**
- Express.js
- MongoDB + Mongoose
- JSON Web Tokens (jsonwebtoken)
- bcryptjs
- Nodemailer

---

## 📬 API Endpoints

| Method | Endpoint                        | Auth | Description             |
|--------|---------------------------------|------|-------------------------|
| POST   | `/api/auth/register`            | ❌   | Register new user       |
| POST   | `/api/auth/login`               | ❌   | Login, receive JWT      |
| POST   | `/api/auth/forgot-password`     | ❌   | Send reset email        |
| PUT    | `/api/auth/reset-password/:token` | ❌ | Reset with token        |
| GET    | `/api/expenses`                 | ✅   | Get all user expenses   |
| POST   | `/api/expenses`                 | ✅   | Add expense/income      |
| DELETE | `/api/expenses/:id`             | ✅   | Delete an expense       |
| PUT    | `/api/expenses/income`          | ✅   | Update user income      |
