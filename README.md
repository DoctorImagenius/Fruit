# Fruit App (Full Stack MERN)

A simple **Full Stack Fruit Application** built using **React (Frontend)** and **Node.js + Express + MongoDB (Backend)**.

The application fetches fruit data from an API and allows users to filter fruits based on different query parameters.

---

# Features

- Display list of fruits
- Show:
  - Fruit name
  - Color
  - Season availability
- Filter fruits by:
  - Color
  - In Season
  - Partial Name Search (case-insensitive)
- Query string based filtering
- MongoDB database integration
- Automatic seed data insertion if database is empty
- Responsive UI built with React

---

# Project Structure

```
fruit-app/
│
├── backend/
│   ├── config/
│   │   └── config.js
│   │
│   ├── controllers/
│   │   └── fruitController.js
│   │
│   ├── models/
│   │   └── Fruit.js
│   │
│   ├── routes/
│   │   └── fruitRoutes.js
│   │
│   ├── fruitList.json
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.js
│   │
│   └── package.json
│
└── README.md
```

---

# Tech Stack

Frontend:
- React
- React Router DOM
- CSS Modules
- Fetch API

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose

---

# Installation & Setup

## 1. Clone the repository

```bash
git clone https://github.com/DoctorImagenius/fruit-app.git
cd fruit-app
```

---

# Backend Setup

Navigate to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start backend server:

```bash
npm start
```

Server will run on:

```
http://localhost:5000
```

API endpoint:

```
http://localhost:5000/api/fruit
```

---

# Frontend Setup

Navigate to frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start React app:

```bash
npm start
```

React app runs on:

```
http://localhost:3000
```

---

# API Usage

Endpoint:

```
GET /api/fruit
```

Query Parameters:

| Parameter | Description |
|--------|-------------|
| color | Filter fruits by color |
| in_season | true / false |
| name | Partial search on fruit name |

---

# Example Requests

Filter by color:

```
/api/fruit?color=red
```

Filter by season:

```
/api/fruit?in_season=true
```

Filter by color and season:

```
/api/fruit?color=red&in_season=true
```

Search by name:

```
/api/fruit?name=app
```

This will match:

- Apple
- Pineapple

Because search uses **case-insensitive regex**.

---

# Seed Data

When the server starts:

1. The backend checks if the MongoDB collection is empty.
2. If empty, it loads fruit data from:

```
fruitList.json
```

3. Then inserts the data into MongoDB automatically.

This ensures the database always has initial data.

---

# AI Usage Disclosure

AI assistance was used during development for:

- Code generation
- Code structure guidance
- Debugging
- Documentation

Tool used:

ChatGPT (OpenAI)

The developer reviewed and understood all generated code.

---

# Author

Developer: Haroon Babar

GitHub: https://github.com/DoctorImagenius