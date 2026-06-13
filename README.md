# 🐾 PawCare - Street Dog Care Website

A PWA website to report, feed, and care for street dogs — with a Node.js + MongoDB backend.

---

## 📁 Project Structure

```
pawcare/
├── server.js              ← Express server (entry point)
├── package.json
├── .env                   ← Your MongoDB URI (create this yourself)
├── models/
│   ├── Volunteer.js       ← Volunteer schema
│   ├── Report.js          ← Dog report schema
│   └── Contact.js         ← Contact message schema
├── routes/
│   ├── volunteer.js       ← POST /api/volunteer
│   ├── report.js          ← POST /api/report
│   └── contact.js         ← POST /api/contact
└── public/                ← All your HTML, CSS, images go here
```

---

## ⚙️ Setup Instructions

### Step 1 — Install Node.js
Download from https://nodejs.org (choose LTS version)

### Step 2 — Install dependencies
Open terminal in the project folder and run:
```bash
npm install
```

### Step 3 — Set up MongoDB

**Option A: Local MongoDB**
- Install MongoDB from https://www.mongodb.com/try/download/community
- It runs automatically on `mongodb://localhost:27017`

**Option B: Free Cloud (MongoDB Atlas) — Recommended**
1. Go to https://www.mongodb.com/atlas
2. Create a free account → Create a free cluster
3. Click "Connect" → Get your connection string
4. It looks like: `mongodb+srv://username:password@cluster.mongodb.net/pawcare`

### Step 4 — Create your .env file
Copy `.env.example` to `.env` and fill in your MongoDB URI:
```bash
cp .env.example .env
```
Then edit `.env`:
```
MONGO_URI=mongodb://localhost:27017/pawcare
PORT=3000
```

### Step 5 — Add your images
Copy all your image files (doggos.jpg, happydog.png, etc.) into the `public/` folder.

### Step 6 — Run the server
```bash
npm start
```
Or for auto-restart during development:
```bash
npm run dev
```

Open your browser at: **http://localhost:3000**

---

## 🔗 API Endpoints

| Method | URL | What it does |
|--------|-----|--------------|
| POST | `/api/volunteer` | Register a volunteer |
| POST | `/api/report` | Submit a dog report |
| POST | `/api/contact` | Send a contact message |
| GET | `/admin` | View all submissions (admin) |

---

## 🌐 Free Hosting (Render)

1. Push your code to GitHub
2. Go to https://render.com → New Web Service
3. Connect your GitHub repo
4. Set environment variable: `MONGO_URI` = your Atlas connection string
5. Build command: `npm install`
6. Start command: `npm start`

Your site will be live at a free `.onrender.com` URL!
