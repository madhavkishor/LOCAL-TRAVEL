# 🌍 LOCAL TRAVEL – A Web-Based Local Tourist Guide

LOCAL TRAVEL is a web application designed to help users discover **hidden local tourist spots**, explore lesser-known attractions, and plan personalized trips effortlessly. The project focuses on simplifying local exploration by providing curated destination data, real-time maps, and a smooth user interface.

---

## 🧩 Problem Statement

Most travel platforms highlight only mainstream tourist locations, leaving many **underrated and lesser-known places undiscovered**.
There is no simple, accessible platform where people can explore such local destinations easily.

**LOCAL TRAVEL** solves this by offering a user-friendly web platform to:

* Explore hidden local spots
* View detailed information and maps
* Plan trips and save destinations

---

## 🎯 Objectives

* Provide an intuitive platform to discover local tourist places
* Offer detailed information including images, descriptions, and routes
* Allow users to search, filter, and explore destinations
* Implement secure backend with database storage
* Ensure fast, responsive, and visually clean UI

---

## 🔧 Tech Stack

### **Frontend**

* React.js (Vite)
* Tailwind CSS
* React Router

### **Backend**

* Node.js + Express.js
* MongoDB (Mongoose)
* JWT Authentication

### **APIs**

* Google Maps / OpenStreetMap
* (Optional) Travel & hotel suggestion APIs

---

## ⭐ Features

* 🔐 User Login & Signup
* 🔍 Search and filter destinations
* 📍 View detailed place info + interactive map
* 🗺️ Add places to personalized Trip Planner
* 💾 MongoDB data storage (destinations + user plans)
* ⚡ Fast UI (Vite) + responsive design
* 🚀 Smooth page transitions using React Router

---

## 🧭 Workflow

1. User creates an account or logs in
2. User searches or explores destinations
3. System fetches and displays results from MongoDB
4. User views detailed place info
5. User adds places to the trip planner
6. Planner is saved securely in the database
7. User can revisit, update, or remove planned destinations

---

## 📂 Project Structure

```
LOCAL-TRAVEL/
│── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   └── App.jsx
│   └── index.html
│
│── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── server.js
│
└── README.md
```

---

## 🔌 Installation & Setup

### **Clone the Repo**

```bash
git clone https://github.com/madhavkishor/LOCAL-TRAVEL.git
cd LOCAL-TRAVEL
```

---

## 🚀 Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs at: **[http://localhost:5173](http://localhost:5173)**

---

## 🛠 Run Backend

```bash
cd backend
npm install
node server.js
```

Server default: **[http://localhost:5000](http://localhost:5000)**

---

## 🧪 Testing & Optimization

* Tested UI using React DevTools
* Console-based debugging for backend
* Vite ensured fast build & reload
* Verified responsive design across devices
* Smooth navigation & accurate state management

---

## 📊 Results

* Successfully built a complete **Local Travel Guide Web App**
* Users can explore destinations and plan trips easily
* Achieved a clean, responsive, and fast interface
* Integrated map features for real-time location previews
* Scalable structure allows future upgrades

---

## 🔮 Future Enhancements

* 🧠 AI-based travel suggestions
* 🗺️ Live route navigation + ETA
* 🏨 Hotel & cab booking integrations
* 📱 Mobile app (React Native)
* 🌐 Multi-language support
* 📤 Share trip plans with others

---

## 📜 License

This project is created and maintained solely by **me (Madhav Kishor)**.
You are free to use or modify it as needed.
