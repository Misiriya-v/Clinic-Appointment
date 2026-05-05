# 🏥 Clinic Appointment System

A full-stack web application that enables patients to book appointments and doctors to manage schedules efficiently through a clean and user-friendly interface.

---

## 🚀 Key Features

### 👤 Patient

* Register and login securely
* Book appointments with doctors
* View and manage appointment history

### 🩺 Doctor

* View patient appointments
* Manage schedules efficiently
* Dashboard for quick insights

---

## 🛠️ Tech Stack

**Backend**

* Node.js
* Express.js
* MongoDB (Mongoose)

**Frontend**

* HTML
* CSS
* JavaScript

---

## 📂 Project Structure

```
Clinic Appointment/
├── middleware/
├── models/
├── routes/
├── public/
│   ├── css/
│   ├── js/
│   ├── img/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── book.html
│   ├── patient-dashboard.html
│   ├── doctor-dashboard.html
├── screenshots/
│   ├── login.png
│   ├── register.png
│   ├── booking.png
│   ├── appointments.png
│   ├── dashboard.png
├── server.js
├── package.json
├── .env
├── .gitignore
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

## ▶️ How to Run Locally

```bash
npm install
node server.js
```

Open in browser:

```
http://localhost:5000
```

---

## 📸 Screenshots

### 🔐 Login Page

![Login](screenshots/login.png)

### 📝 Register Page

![Register](screenshots/register.png)

### 📅 Booking Page

![Booking](screenshots/booking.png)

### 📋 Appointments Page

![Appointments](screenshots/appointments.png)

### 📊 Dashboard

![Dashboard](screenshots/dashboard.png)

---

## 🔗 API Endpoints

* `/api/auth` → User authentication
* `/api/appointments` → Appointment management
* `/api/doctor` → Doctor operations

---

## 🔒 Security

* Sensitive credentials stored using environment variables
* `.env` file excluded via `.gitignore`
* No hardcoded secrets in source code

---

## 🧠 Key Learning Outcomes

* Designed RESTful APIs using Express.js
* Implemented MongoDB schema design with Mongoose
* Integrated frontend with backend APIs
* Handled authentication and structured routing

---

## ⚡ Challenges & Solutions

**Challenge:** Managing appointment flow between patient and doctor
**Solution:** Structured API routes and separated concerns using MVC pattern

---

## 🌐 Future Improvements

* JWT-based authentication
* Role-based access control (Admin/Doctor/Patient)
* UI/UX enhancements
* Cloud deployment (Render / Vercel)

---

## 👩‍💻 Author

**Nabeesathul Misiriya V**
Computer Science Engineer
