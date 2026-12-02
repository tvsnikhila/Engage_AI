# Engage AI 🤖 — Intelligent Micro Productivity Assistant

Engage AI is a productivity assistant that looks at a user's **mood, exam schedule, and daily tasks** and suggests what to do next, such as studying, coding, exercising, or taking a break. It also tracks progress with a gamified dashboard and includes an AI mood coach powered by Google Gemini.

> Mini project for **Introduction to Artificial Intelligence (CSS_2203)**, IV Semester, School of Computer Engineering, Manipal Institute of Technology, Bengaluru.

---

## ✨ Features

| Feature | Description |
|---|---|
| 👤 **User Profile** | Simple name-based login, saved in the browser (`localStorage`) |
| 🧠 **Smart Mood Planner** | Rule-based suggestions from your mood (Focused / Tired / Bored / Lazy) and whether exams are near |
| 📝 **Task Management** | Add tasks under categories: Study, Fun, Exercise, Placement |
| ✅ **Checklist** | Mark tasks as completed, stored in SQLite |
| 📊 **Daily Dashboard** | Task totals, category breakdown, completion rate, progress bar, XP, level, streak, and productivity score |
| 💬 **AI Mood Coach** | Describe how you feel and get short, practical advice from Gemini 2.5 Flash |
| 🗓️ **Timetable** | Generates a sample daily timetable |
| 🎤 **Voice Assistant** | Placeholder for voice-based task input (planned) |

---

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS (glassmorphism UI), Vanilla JavaScript
- **Backend:** Python, FastAPI, Uvicorn
- **Database:** SQLite
- **AI:** Google Gemini API (`google-generativeai`)

---

## 📁 Project Structure

```
engage_ai/
├── backend/
│   ├── main.py          # FastAPI app: task APIs + Gemini AI coach
│   └── engage.db        # SQLite database (created automatically)
├── frontend/
│   ├── index.html       # UI layout
│   ├── style.css        # Styling
│   └── script.js        # Frontend logic & API calls
└── Report/
    └── AI_Mini_Project.pdf
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 1. Clone the repository
```bash
git clone https://github.com/tvsnikhila/Engage_AI.git
cd Engage_AI
```

### 2. Set up the backend
```bash
cd backend
pip install fastapi uvicorn google-generativeai
```

Set your Gemini API key as an environment variable:

```bash
# Windows (Command Prompt)
set GEMINI_API_KEY=your_api_key_here

# macOS / Linux
export GEMINI_API_KEY=your_api_key_here
```

Start the server:
```bash
uvicorn main:app --reload
```
The API runs at `http://127.0.0.1:8000`. Interactive docs are at `http://127.0.0.1:8000/docs`.

### 3. Run the frontend
Open `frontend/index.html` in your browser, or use the VS Code **Live Server** extension.

---

## 🔌 API Endpoints

| Method | Endpoint | Parameters | Description |
|---|---|---|---|
| GET | `/` | — | Health check |
| POST | `/add-task` | `username`, `title`, `category` | Add a new task |
| GET | `/tasks` | `username` | Get all tasks for a user |
| POST | `/complete-task` | `id` | Mark a task as completed |
| GET | `/stats` | `username` | Count completed tasks by category |
| GET | `/coach` | `msg` | Get an AI coaching reply from Gemini |

---

## ⚙️ How It Works

1. The user logs in with a name, which is stored in the browser.
2. Tasks are sent to the FastAPI backend and saved in SQLite.
3. The **Smart Mood Planner** combines mood and exam status with rule-based logic to pick the best activity.
4. The **Dashboard** works out completion rate, XP (20 per completed task), level (every 100 XP), and streak from task data.
5. The **AI Coach** sends the user's message to Gemini with a productivity-coach prompt and shows the reply.

---

## 🔮 Future Scope

- Working voice input using the Web Speech API
- Personalized timetables based on tasks and free time
- Real authentication (JWT / OAuth)
- Activity charts and weekly analytics
- ML-based suggestions learned from user history
- Mobile app version

---

## 👩‍💻 Author

**TVS Nikhila**
B.Tech Computer Science & Engineering, Manipal Institute of Technology, Bengaluru

**Guide:** Dr. Ignisha Rajathi G, Assistant Professor – Senior Scale, School of Computer Engineering
