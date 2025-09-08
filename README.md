# Collaborated Notes App (MERN)

A real-time collaborative notes application built with the MERN stack (MongoDB, Express, React, Node.js)
Multiple users can create, edit, and share notes simultaneously with live synchronization.

---

## 🚀 Features
- Create, edit
- Real-time collaboration using **Socket.IO**
- Autosave feature to prevent data loss
- Secure RESTful API backend
- MongoDB database for storing notes & user details

---

## 🛠️ Tech Stack
**Frontend**
- React.js  
- Redux / Context API (state management)  
- Tailwind CSS / Bootstrap (UI styling)  
- Socket.IO-client  

**Backend**
- Node.js  
- Express.js  
- MongoDB with Mongoose  
- Socket.IO  

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/collaborated-notes-app.git
cd collaborated-notes-app
```

---

### 2️⃣ Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a **.env** file in `backend/` with the following variables:
   ```env

   MONGO_URI=your_mongodb_connection_string
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```
   > Runs on [http://localhost:5000](http://localhost:5000)

---

### 3️⃣ Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```
   > Runs on [http://localhost:3000](http://localhost:3000)

---





