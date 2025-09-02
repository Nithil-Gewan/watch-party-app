# 🎬 Watch Party Application

A full-stack **Watch Party App** where users can host and join private video sessions, sync playback, and chat in real-time with others. Built with **React, Node.js, Express, MongoDB, Socket.IO, and Tailwind CSS**.

---

## 📌 Features

- 🔐 **User Authentication** (Register & Login with JWT tokens)
- 🏠 **Dashboard** with:
  - Host a new watch party
  - Join existing party via invite link
- 🎬 **Host Party**
  - Upload an MP4 video **or** provide a YouTube link
  - Set custom duration
  - Generate a unique invite link
- 👥 **Join Party**
  - Use invite link to join ongoing party
  - Watch synced video in real-time
- 💬 **Chat System**
  - Real-time messaging using **Socket.IO**
  - Sent messages show on the **right (blue bubble)**
  - Received messages show on the **left (green bubble)** with sender’s name
- ⏱ **Party Expiry**
  - If the party expires, users are redirected to an **expired page** with option to go back to Dashboard
- 🚪 **Logout** support
- 🎨 **Modern UI**
  - Styled with **Tailwind CSS** & gradients
  - Responsive and user-friendly

---

## ⚙️ Tech Stack

- **Frontend:** React, React Router, Tailwind CSS  
- **Backend:** Node.js, Express.js, MongoDB, Mongoose  
- **Real-time:** Socket.IO  
- **Authentication:** JWT  
- **Build Tools:** Vite (or CRA depending on your setup)  
- **API Client:** Axios  

---

## 📂 Project Structure

```
watch-party-app/
│
├── backend/                # Express backend
│   ├── models/             # MongoDB models (User, Party, Chat)
│   ├── routes/             # Express routes (auth, party, chat)
│   ├── controllers/        # Controllers for routes
│   ├── middleware/         # Auth middleware (JWT)
│   ├── server.js           # Entry point with Socket.IO
│   └── config/             # MongoDB connection
│
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI (VideoPlayer, ChatBox, etc.)
│   │   ├── pages/          # Pages (Dashboard, HostParty, PartyRoom, ExpiredPage, Login/Register)
│   │   ├── utils/          # API helper (Axios instance)
│   │   ├── App.js          # Routes setup
│   │   └── index.js
│   └── tailwind.config.js
│
├── README.md               # Project documentation
└── package.json
```

---

## 🚀 Setup & Installation

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/watch-party-app.git
cd watch-party-app
```

### 2️⃣ Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```env
MONGO_URI=mongodb://localhost:27017/watchparty
JWT_SECRET=your_jwt_secret
PORT=5000
```

Run backend:
```bash
npm start
```

---

### 3️⃣ Setup Frontend
```bash
cd ../frontend
npm install
```

Start frontend:
```bash
npm run dev
```

---

### 4️⃣ Open in Browser
Visit:
```
Frontend: http://localhost:3000
Backend:  http://localhost:5000
```

---

## 🔄 Application Flow

1. **Login/Register** → User authenticates with JWT token.
2. **Dashboard**
   - Host → Upload video / provide YouTube link → Create Party → Get Invite Link.
   - Join → Paste invite link → Redirect to Party Room.
3. **Party Room**
   - Video plays in sync across users.
   - Chat in real-time with others.
4. **Party Expiry**
   - If expired → Redirect to **Expired Page** with "Go Back to Dashboard".

---

## 🧪 Example Flow

1. Alice logs in → Hosts a party with a YouTube link.  
2. Alice shares invite link with Bob.  
3. Bob pastes the link in Dashboard → Joins Alice’s party.  
4. Both watch synced video → Chat in real-time.  
5. After set duration → Party ends → Both redirected to **Expired Page**.  

---

## 💡 Future Improvements

- 📺 Support for more video formats & live streams  
- 📱 Mobile optimization  
- 👥 Show participant list in Party Room  
- 🎤 Voice chat or reactions  

---

## 👨‍💻 Author
Developed with ❤️ using React + Node.js + Socket.IO.
