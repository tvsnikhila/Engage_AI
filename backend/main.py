from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import sqlite3
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB
conn = sqlite3.connect("engage.db", check_same_thread=False)

def cur():
    return conn.cursor()

# CREATE TABLE
c = cur()
c.execute("""
CREATE TABLE IF NOT EXISTS tasks(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT,
    title TEXT,
    category TEXT,
    completed INTEGER DEFAULT 0
)
""")
conn.commit()


@app.get("/")
def home():
    return {"message": "Running"}


@app.post("/add-task")
def add_task(username:str, title:str, category:str):
    c = cur()
    c.execute(
        "INSERT INTO tasks(username,title,category,completed) VALUES(?,?,?,0)",
        (username,title,category)
    )
    conn.commit()
    return {"message":"Task Added"}


@app.get("/tasks")
def tasks(username:str):
    c = cur()
    c.execute(
        "SELECT * FROM tasks WHERE username=? ORDER BY id DESC",
        (username,)
    )
    return c.fetchall()


@app.post("/complete-task")
def complete_task(id:int):
    c = cur()
    c.execute(
        "UPDATE tasks SET completed=1 WHERE id=?",
        (id,)
    )
    conn.commit()
    return {"message":"Done"}


@app.get("/stats")
def stats(username:str):
    c = cur()

    c.execute("SELECT COUNT(*) FROM tasks WHERE username=? AND category='study' AND completed=1",(username,))
    study = c.fetchone()[0]

    c.execute("SELECT COUNT(*) FROM tasks WHERE username=? AND category='fun' AND completed=1",(username,))
    fun = c.fetchone()[0]

    c.execute("SELECT COUNT(*) FROM tasks WHERE username=? AND category='exercise' AND completed=1",(username,))
    exercise = c.fetchone()[0]

    return {
        "study":study,
        "fun":fun,
        "exercise":exercise
    }


# YOUR API KEY
genai.configure(api_key="AIzaSyD8YbdTuzfE4ZqhIKOF43N_CQCkVF8rprI")

model = genai.GenerativeModel("gemini-2.5-flash")

# REAL AI COACH
@app.get("/coach")
def coach(msg: str):

    prompt = f"""
You are Engage AI personal productivity coach.

User says:
{msg}

Reply like ChatGPT.
Give motivational, smart, practical advice.
Keep it short and useful.
"""

    try:
        response = model.generate_content(prompt)
        return {"reply": response.text}

    except Exception as e:
        return {"reply": f"AI Error: {str(e)}"}