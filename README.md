Event/workshop management system
User side:
View upcoming events
Register
Admin dashboard
Add event
Update/delete event
View registration I want detailed PRD with tech stacks:react,tailwind,node express,sqlite with prisma
## prompt

Sure 🔥 Here is a **complete and detailed PRD** (Product Requirements Document) for your **Event / Workshop Management System** using **React, Tailwind CSS, Node.js, Express, SQLite, and Prisma**.

---

# 📌 PRODUCT REQUIREMENTS DOCUMENT (PRD)

## **Event / Workshop Management System**

---

## 🧩 1. Product Overview

The Event/Workshop Management System is a web-based application that allows users to view and register for upcoming events, while admins can create, edit, delete, and manage event registrations.

It simplifies event handling for colleges, institutes, communities, and training platforms.

---

## 🧑‍💻 2. Technology Stack

### 🔹 Frontend

* **React.js**
* **Tailwind CSS**
* **Axios** (for API requests)
* **React Router**

### 🔹 Backend

* **Node.js**
* **Express.js**
* **REST API architecture**

### 🔹 Database

* **SQLite**
* **Prisma ORM**

### 🔹 Additional

* **JWT Authentication** (optional if admin login needed)
* **dotenv** (environment variables)

---

## 📁 3. Data Models (Prisma Schema)

### 🟣 Event

| Field       | Type                     |
| ----------- | ------------------------ |
| id          | Int (PK, Auto-increment) |
| title       | String                   |
| description | String                   |
| date        | DateTime                 |
| time        | String                   |
| venue       | String                   |
| createdAt   | DateTime                 |
| updatedAt   | DateTime                 |

### 🟣 Registration

| Field        | Type                     |
| ------------ | ------------------------ |
| id           | Int (PK, Auto-increment) |
| name         | String                   |
| email        | String                   |
| phone        | String                   |
| eventId      | Int (FK → Event.id)      |
| registeredAt | DateTime                 |

### 🟣 Admin (Optional)

| Field    | Type   |
| -------- | ------ |
| id       | Int    |
| username | String |
| password | String |

---

## 📌 4. Core Features

---

### 👨‍🎓 **User Side**

1. **Homepage**

   * List all upcoming events
   * Card UI with title, date, venue, and register button

2. **Event Details Page**

   * Full description
   * Registration form

3. **Registration**

   * User registers with:

     * Name
     * Email
     * Phone number
   * Store in `Registration` table

4. **Success Message**

   * Show confirmation that registration is completed

---

### 👨‍💼 **Admin Dashboard**

(Admin login optional)

1. **Add New Event**

   * Form:

     * Title
     * Date + Time
     * Venue
     * Description

2. **Update Event**

   * Edit existing event details

3. **Delete Event**

   * Remove event permanently

4. **View Registrations**

   * Show list of users who registered for each event:

     * Name, Email, Phone, Date registered

---

## 🧾 5. API Endpoints (Backend REST)

### 🔹 Event API

| Method | Endpoint      | Description      |
| ------ | ------------- | ---------------- |
| GET    | `/events`     | Get all events   |
| GET    | `/events/:id` | Get single event |
| POST   | `/events`     | Add new event    |
| PUT    | `/events/:id` | Update event     |
| DELETE | `/events/:id` | Delete event     |

### 🔹 Registration API

| Method | Endpoint                  | Description                            |
| ------ | ------------------------- | -------------------------------------- |
| POST   | `/register`               | Register user                          |
| GET    | `/registrations`          | View all registrations (admin only)    |
| GET    | `/registrations/:eventId` | Get registrations for a specific event |

---

## 🧩 6. Frontend Pages (React Structure)

```
src/
 ├─ components/
 │   ├─ EventCard.jsx
 │   ├─ Navbar.jsx
 │   ├─ Footer.jsx
 │
 ├─ pages/
 │   ├─ Home.jsx
 │   ├─ EventDetails.jsx
 │   ├─ Register.jsx
 │   ├─ AdminDashboard.jsx
 │   ├─ AddEvent.jsx
 │   ├─ EditEvent.jsx
 │   ├─ ViewRegistrations.jsx
 │
 ├─ services/
 │   ├─ api.js  (axios)
 │
 ├─ App.jsx
 ├─ index.js
```

---

## 🎨 7. UI Requirements

### 🔥 Tailwind Styling

* `flex`, `grid`, `shadow-lg`, `rounded-xl`
* Event cards with **hover animations**
* Form components:

  * `border border-gray-300 p-4 rounded-lg`

### Pages:

✔ Landing page — grid of event cards
✔ Admin dashboard — table view for registration
✔ Simple Navbar + Footer

---

## 🔐 8. Authentication (Optional)

* **Admin Login**

  * `POST /admin/login`
  * JWT token stored in localStorage
  * Only authenticated admin can:

    * Add/Edit/Delete events
    * View registrations

---

## ⚙️ 9. Prisma Workflow

1. `npx prisma init`
2. Edit schema for Event and Registration
3. `npx prisma migrate dev --name init`
4. `npx prisma studio` (view database in browser UI)

---

## 🧪 10. Testing Requirements

* Use **Postman** to test API endpoints
* Validations:

  * Required fields not empty
  * Email format correct
  * Event must exist before registration

---

## 🚀 11. Deployment

### Backend

* Render / Railway / Vercel Serverless (Node + Express)

### Frontend

* Vercel / Netlify

### Database

* SQLite local (development)
* PostgreSQL for production (optional)

---

## 📊 12. Example Events (You can add to DB)

1. **Web Development Bootcamp**

   * Venue: IIIT Kottayam Seminar Hall
   * Date: 10-01-2026

2. **AI & Machine Learning Workshop**

   * Venue: Amritapuri Innovation Center
   * Date: 15-02-2026

3. **Cyber Security Awareness Program**

   * Venue: NIT Trichy Central Lab
   * Date: 22-03-2026

4. **DSA Problem Solving Contest**

   * Venue: IIIT Kottayam CSE Dept
   * Date: 05-04-2026

5. **Cloud Computing with AWS**

   * Venue: Online (Google Meet)
   * Date: 18-04-2026

---

## ✔️ 13. Deliverables

* Full backend API (Node + Express + Prisma)
* React frontend with Tailwind UI
* Admin dashboard CRUD
* SQLite database with event & registration tables

---

# add the event details

✅ 1. Web Development Bootcamp

Title: Web Development Bootcamp

Description: Learn HTML, CSS, JavaScript, and React basics to build modern responsive websites from scratch. Hands-on project at the end.

Date: 10 January 2026

Time: 10:00 AM – 4:00 PM

Venue: IIIT Kottayam, Seminar Hall

✅ 2. AI & Machine Learning Workshop

Title: AI & Machine Learning Workshop

Description: Introduction to machine learning models, Python libraries (NumPy, Pandas, Scikit-learn), and building a classification model live in class.

Date: 15 February 2026

Time: 9:30 AM – 1:00 PM

Venue: Amrita Vishwa Vidyapeetham, Amritapuri Innovation Center

✅ 3. Cyber Security Awareness Program

Title: Cyber Security Awareness Program

Description: Learn about ethical hacking, phishing attacks, password security, and network protection.

Date: 22 March 2026

Time: 11:00 AM – 3:00 PM

Venue: NIT Trichy, Central Computing Lab

✅ 4. DSA Problem Solving Contest

Title: DSA Problem Solving Contest

Description: Solve coding and data structures problems in C++ or Python. Structure includes stacks, queues, trees, dynamic programming. Prizes for top 3.

Date: 5 April 2026

Time: 10:00 AM – 1:00 PM

Venue: IIIT Kottayam, CSE Dept

✅ 5. Cloud Computing with AWS

Title: Cloud Computing with AWS

Description: Introduction to EC2, S3, IAM, server deployment, and real-time cloud architecture examples for beginners.

Date: 18 April 2026

Time: 2:00 PM – 6:00 PM

Venue: Online (Google Meet)




