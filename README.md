# 🎬 BookMyShow Clone

A simple full-stack movie ticket booking web application built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js), inspired by BookMyShow. Users can select a movie, choose a time slot, pick seat categories, and book tickets — with the last booking persisted in MongoDB and displayed on the UI.

---

## 📸 Screenshots

### 🖥️ Application UI

![BookMyShow Clone UI](./screenshots/ui.png)

![BookMyShow Clone UI - Booking View](./screenshots/ui1.png)

### 🗄️ MongoDB — Stored Booking Data

![MongoDB Data](./screenshots/mongodb.png)

---

## 🚀 Features

- 🎥 Select from a list of available movies
- 🕐 Choose from multiple time slots (Morning, Afternoon, Evening, Night)
- 💺 Select seat categories (A1, A2, A3, A4, D1, D2) with quantity inputs
- ✅ Form validation with error popups for invalid selections
- 💾 Booking data persisted in MongoDB
- 📋 View the last booking details on the homepage
- 🔄 LocalStorage support to retain selections on page refresh

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React.js, Context API, CSS          |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB, Mongoose                   |
| API        | RESTful (GET & POST `/api/booking`) |

---

## 📁 Project Structure

```
bookmy/
├── .gitignore
├── screenshots/
│   ├── ui.png
│   ├── ui1.png
│   └── mongodb.png
├── back-end/
│   ├── .env                   # Environment variables (never commit)
│   ├── .env.example           # Template for env variables
│   ├── server.js              # Express server entry point (Port 8080)
│   ├── routes.js              # API routes for booking
│   ├── schema.js              # Mongoose Ticket schema
│   ├── dbConnection.js        # MongoDB connection logic
│   └── package.json
│
└── front-end/
    ├── .env                   # Environment variables (never commit)
    ├── .env.example           # Template for env variables
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── data.js                    # Static data: movies, slots, seats
        ├── Pages/
        │   └── Home.js               # Main page with booking form
        ├── Components/
        │   ├── SelectMovie.js        # Movie selection component
        │   ├── TimeShedule.js        # Time slot selection
        │   ├── SelectSeats.js        # Seat category selection
        │   ├── SeatsInput.js         # Seat quantity input
        │   ├── RadioComponent.js     # Reusable radio input
        │   ├── ModalComponent.js     # Popup modal for messages
        │   └── LastBookingDetails.js # Displays last booking
        ├── Context/
        │   ├── BsContext.js          # React Context definition
        │   └── BsState.js            # Global state & API calls
        └── Css/                      # Component-level stylesheets
```

---

## ⚙️ Prerequisites

Make sure you have the following installed on your machine:

- [Node.js](https://nodejs.org/) (v16 or above)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally)

---

## 🏃 How to Run the Project

### Step 1 — Clone / Extract the Project

```bash
unzip bookmy.zip
cd bookmy
```

### Step 2 — Setup Environment Variables

**Backend** — create `back-end/.env`:
```env
PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/bookMyShow
```

**Frontend** — create `front-end/.env`:
```env
REACT_APP_API_URL=http://localhost:8080
```

> Refer to `.env.example` files in each folder for the required variables.

### Step 3 — Start MongoDB Locally

```bash
# macOS / Linux
mongod

# Windows
mongod --dbpath "C:\data\db"
```

### Step 4 — Run the Backend

```bash
cd back-end
npm install
npm start
```

You should see:
```
App listening to port 8080
Connected to Database
```

### Step 5 — Run the Frontend

Open a **new terminal tab/window**:

```bash
cd front-end
npm install
npm start
```

The React app will open at **http://localhost:3000**

---

## 🔌 API Endpoints

| Method | Endpoint       | Description                    |
|--------|----------------|--------------------------------|
| POST   | `/api/booking` | Create a new movie booking     |
| GET    | `/api/booking` | Fetch the most recent booking  |

### POST `/api/booking` — Request Body

```json
{
  "movie": "Tenet",
  "slot": "03:00 PM",
  "seats": {
    "A1": 2,
    "A2": 0,
    "A3": 1,
    "A4": 0,
    "D1": 0,
    "D2": 0
  }
}
```

### GET `/api/booking` — Response

```json
{
  "data": {
    "_id": "...",
    "movie": "Tenet",
    "slot": "03:00 PM",
    "seats": { "A1": 2, "A3": 1 }
  }
}
```

---

## 🎯 Available Movies & Slots

**Movies:** Justice League · Tenet · Fast X · Planet of the Apes · Come Play

**Time Slots:** 10:00 AM · 01:00 PM · 03:00 PM · 08:00 PM

**Seat Categories:** A1 · A2 · A3 · A4 · D1 · D2

---

## 🗄️ MongoDB Schema

```js
{
  movie: String,
  slot:  String,
  seats: {
    A1: Number,
    A2: Number,
    A3: Number,
    A4: Number,
    D1: Number,
    D2: Number,
  }
}
// Collection: bookmovietickets
// Database:   bookMyShow
```

---

## 🐛 Troubleshooting

| Issue | Fix |
|---|---|
| `Cannot connect to MongoDB` | Make sure `mongod` is running locally |
| `CORS error` | Backend already has `cors` enabled; ensure both servers are running |
| `Port already in use` | Kill the process on port 8080 / 3000 and restart |
| Frontend shows no last booking | No booking exists yet — make your first booking! |
| Selections lost on refresh | LocalStorage is used; clear browser cache if stale data appears |
| Env variables not loading | Restart both servers after creating `.env` files |

---