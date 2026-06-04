# ⚡ Smart Task Manager

> A full-stack task management system with Telegram bot integration, Google Sheets automation, and real-time Firebase backend.

![Version](https://img.shields.io/badge/version-1.0.0-green)
![React](https://img.shields.io/badge/React-18-blue)
![Firebase](https://img.shields.io/badge/Firebase-Firestore-orange)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38bdf8)

---

## 📋 Features

| Module | Description |
|--------|-------------|
| **[A] Google Sheets + Apps Script** | Feedback form → data saved to Google Sheets → automated email confirmation |
| **[B] Telegram Bot** | Manage tasks, notes, and reminders via Telegram commands |
| **[C] Full Stack App** | React + Vite frontend with Firebase Firestore backend |
| **[D] GitHub** | Version-controlled with feature branches, proper README |

---

## 🚀 Live Demo

> Coming soon...

---

## 🏗️ Project Structure

```
smart-task-manager/
├── frontend/                  # React + Vite + Tailwind app
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TaskDashboard.jsx   # Firebase CRUD tasks
│   │   │   └── FeedbackForm.jsx    # Google Sheets integration
│   │   ├── firebase.js             # Firebase config
│   │   └── App.jsx
│   └── package.json
├── telegram-bot/              # Node.js Telegram bot
│   ├── bot.js
│   ├── package.json
│   └── .env.example
└── google-apps-script/        # Google Apps Script
    └── Code.gs                # Sheet writer + email sender
```

---

## ⚙️ Setup

### 1. Frontend (React App)

```bash
cd frontend
npm install
npm run dev
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project → Enable **Firestore Database**
3. Go to Project Settings → Add Web App → Copy config
4. Paste config into `src/firebase.js`

### 3. Google Sheets + Apps Script [A]

1. Create a Google Sheet
2. Go to **Extensions → Apps Script**
3. Paste code from `google-apps-script/Code.gs`
4. Change `NOTIFY_EMAIL` to your email
5. Click **Deploy → New Deployment → Web App**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Copy the Web App URL
7. Paste it as `APPS_SCRIPT_URL` in `src/components/FeedbackForm.jsx`

### 4. Telegram Bot [B]

```bash
cd telegram-bot
npm install
```

1. Message [@BotFather](https://t.me/botfather) on Telegram → `/newbot`
2. Copy your Bot Token
3. Create `.env` file:
   ```
   TELEGRAM_BOT_TOKEN=your_token_here
   ```
4. Download `serviceAccountKey.json` from Firebase Console → Project Settings → Service Accounts
5. Place it in `telegram-bot/serviceAccountKey.json`
6. Run:
   ```bash
   node bot.js
   ```

#### Bot Commands
| Command | Description |
|---------|-------------|
| `/add <task>` | Add a new task |
| `/list` | Show all pending tasks |
| `/done <number>` | Mark task as complete |
| `/delete <number>` | Delete a task |
| `/note <text>` | Save a quick note |
| `/notes` | Show all notes |
| `/remind <mins> <text>` | Set a reminder |
| `/help` | Show all commands |

---

##  Git Branching Strategy

```
main          → stable production code
├── v1        → initial release
├── v2        → added Telegram bot
├── v3        → added Google Sheets integration
├── feature/telegram-bot
├── feature/google-sheets
├── feature/firebase-backend
└── feature/ui-improvements
```

---

##  Tech Stack
- Frontend: React 18, Vite, Tailwind CSS
- Backend: Firebase Firestore (NoSQL)
- Automation: Google Apps Script
- Bot: Node.js, node-telegram-bot-api, Firebase Admin SDK
- Version Control: Git + GitHub

---

##  Version History

### v1.0.0
- ✅ React frontend with Tailwind CSS
- ✅ Firebase Firestore CRUD for tasks
- ✅ Task categories, priorities, due dates

### v2.0.0
- ✅ Telegram bot with task/note/reminder support
- ✅ Firebase Admin SDK integration for bot

### v3.0.0
- ✅ Feedback form with Google Sheets logging
- ✅ Automated email responses via Apps Script

---

##  Author

Sana Khan  
GitHub: [@your-username](https://github.com/your-username)

---

##  License

MIT License — feel free to use and modify.