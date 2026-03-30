# 🌐 Mini Social Media Platform  
### Internship Task Project

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active%20Development-success?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" />
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/github/explore/main/topics/social-network/social-network.png" alt="Social Media Banner" width="100%" />
</p>

---

## 🚀 Project Overview

This is a **full-stack Mini Social Media Platform** developed as part of an **internship task**.  
The application demonstrates core social media functionality including authentication, posting, interactions, and theming.

Key highlights:
- Secure user authentication
- Post creation, likes & comments
- Follow & unfollow users
- Personalized feed
- Light & Dark mode support

---

## 🧩 How the Platform Works

- Users can **sign up and log in**
- Authenticated users can:
  - Create posts
  - Like and comment on posts
  - Follow and unfollow other users
- The **feed** shows posts from followed users
- UI supports **Light Mode & Dark Mode**
- All operations are handled via secure REST APIs

---

## 🧠 Backend Overview (Node.js + Express)

The backend is a **RESTful API** built with **Node.js**, **Express**, and **MongoDB**.

### Backend Responsibilities
- Authentication & authorization
- User profiles
- Posts, likes, and comments
- Follow / unfollow system
- Secure API endpoints

### Backend Entry Point
```js
require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

connectDB(process.env.MONGO_URI);

// routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));

app.get('/', (req, res) => res.send('Social API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

```

## 🎨 Frontend Overview (React)

The frontend is built with React 18, focusing on performance, scalability, and clean UI.

Frontend Features

Signup & Login pages

User feed

Post interactions (like & comment)

Follow system

Light / Dark mode toggle

Responsive design

## 🧑‍💻 Tech Stack
## 🖥️ Frontend
<p> <img src="https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black" /> <img src="https://img.shields.io/badge/React%20Router-6.x-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" /> <img src="https://img.shields.io/badge/TanStack%20Query-5.x-FF4154?style=for-the-badge&logo=reactquery&logoColor=white" /> <img src="https://img.shields.io/badge/Zustand-State%20Management-000000?style=for-the-badge" /> <img src="https://img.shields.io/badge/Axios-HTTP%20Client-5A29E4?style=for-the-badge&logo=axios&logoColor=white" /> <img src="https://img.shields.io/badge/CSS-3-1572B6?style=for-the-badge&logo=css3&logoColor=white" /> </p>

## 🧠 Backend
<p> <img src="https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=node.js&logoColor=white" /> <img src="https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white" /> </p>

## 🗄️ Database
<p> <img src="https://img.shields.io/badge/MongoDB-6.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white" /> <img src="https://img.shields.io/badge/Mongoose-7.x-880000?style=for-the-badge" /> </p>

## 📂 Project Structure
```
root/
│── backend/
│   ├── config/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── server.js
│
│── social-frontend/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── home.png
│   │   │   ├── signup.png
│   │   │   ├── login.png
│   │   │   ├── feed.png
│   │   │   └── lightmode.png
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│
└── README.md
```

## 🖼️ Application Screenshots
🏠 Home Page
<img src="./social-frontend/src/assets/home.png" width="100%" />
📝 Signup Page
<img src="./social-frontend/src/assets/signup.png" width="100%" />
🔐 Login Page
<img src="./social-frontend/src/assets/login.png" width="100%" />
📰 Feed Page
<img src="./social-frontend/src/assets/feed.png" width="100%" />
🌗 Light / Dark Mode
<img src="./social-frontend/src/assets/lightmode.png" width="100%" />

## ⚙️ Environment Variables
```
Backend (.env)
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## ▶️ Running the Project Locally
```
Backend
cd backend
npm install
npm run dev
```

## Frontend
```
cd social-frontend
npm install
npm start
```

## 🧠 Best Practices Followed

Modular backend architecture

RESTful API design

Axios interceptors for API handling

Server-state management with TanStack Query

Global state management using Zustand

Secure authentication flow

Light & Dark mode UI support

## 📌 Future Enhancements

Real-time notifications

Chat / messaging system

Media uploads

Profile customization

Docker & CI/CD deployment


## 👨‍💻 Author

Project Type: Internship Task
Role: Full-Stack Developer

---