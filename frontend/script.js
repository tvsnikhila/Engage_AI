const API = "http://127.0.0.1:8000";

// LOAD
window.onload = function () {
    let user = localStorage.getItem("engageUser");

    if (user) {
        document.getElementById("welcome").innerText =
            `👋 Welcome back, ${user}`;
        
        updateTracker();
    }
};

// LOGIN
function saveUser() {
    let name = document.getElementById("username").value.trim();

    if (!name) return;

    localStorage.setItem("engageUser", name);

    document.getElementById("welcome").innerText =
        `👋 Welcome, ${name}`;

    loadTasks();
    updateTracker();
}

// ADD TASK
async function addTask() {
    try {
        let user = localStorage.getItem("engageUser");
        let title = document.getElementById("taskTitle").value.trim();
        let category = document.getElementById("category").value;

        if (!user) {
            alert("Login first");
            return;
        }

        if (!title) {
            alert("Enter task");
            return;
        }

        const url = `${API}/add-task?username=${encodeURIComponent(user)}&title=${encodeURIComponent(title)}&category=${encodeURIComponent(category)}`;

        let res = await fetch(url, {
            method: "POST"
        });

        let data = await res.json();
        console.log(data);

        document.getElementById("taskTitle").value = "";

        loadTasks();
        updateTracker();

    } catch (err) {
        console.log(err);
        alert("Add task error");
    }
}

// LOAD TASKS
async function loadTasks() {

    let username = localStorage.getItem("engageUser");
    if (!username) return;

    let res = await fetch(`${API}/tasks?username=${username}`);
    let data = await res.json();

    let list = document.getElementById("taskList");
    list.innerHTML = "";

    data.forEach(task => {

        let id = task[0];
        let title = task[2];
        let category = task[3];
        let done = task[4];

        let li = document.createElement("li");

        li.innerHTML = `
            <label style="display:flex;align-items:center;gap:8px;">
                <input type="checkbox"
                    ${done ? "checked" : ""}
                    onchange="completeTask(${id})">
                ${title} (${category})
            </label>
        `;

        list.appendChild(li);
    });
}

// COMPLETE
async function completeTask(id) {

    await fetch(`${API}/complete-task?id=${id}`, {
        method: "POST"
    });

    loadTasks();
    updateTracker();
}

// DASHBOARD
// PREMIUM STATISTICS VERSION
// Replace FULL updateTracker() in script.js

async function updateTracker() {

    let username = localStorage.getItem("engageUser");
    if (!username) return;

    let res = await fetch(`${API}/tasks?username=${username}`);
    let tasks = await res.json();

    let total = tasks.length;
    let completed = 0;
    let pending = 0;

    let study = 0;
    let placement = 0;
    let fun = 0;
    let exercise = 0;

    tasks.forEach(task => {

        let category = task[3];
        let done = task[4];

        if(done == 1) completed++;
        else pending++;

        if(category == "study") study++;
        if(category == "placement") placement++;
        if(category == "fun") fun++;
        if(category == "exercise") exercise++;
    });

    // completion %
    let percent = total === 0 ? 0 :
        Math.round((completed / total) * 100);

    // XP System
    let xp = completed * 20;

    // Level
    let level = Math.floor(xp / 100) + 1;

    // Streak Logic
    let streak = Math.floor(completed / 3);

    // Productivity score
    let score = completed * 12;
    if(score > 100) score = 100;

    // Status
    let status = "😴 Need Push";

    if(percent >= 85) status = "🔥 Elite Performer";
    else if(percent >= 70) status = "🚀 High Momentum";
    else if(percent >= 50) status = "💪 Strong Progress";
    else if(percent >= 30) status = "⚡ Building Habit";

    // Progress Bar Width
    let bar = percent;

    document.getElementById("tracker").innerHTML = `

        <div style="font-size:18px;line-height:1.8">

        📌 Total Tasks: <b>${total}</b><br>
        ✅ Completed: <b>${completed}</b><br>
        ⏳ Pending: <b>${pending}</b><br><br>

        📘 Study: <b>${study}</b><br>
        💼 Placement: <b>${placement}</b><br>
        🎮 Fun: <b>${fun}</b><br>
        💪 Exercise: <b>${exercise}</b><br><br>

        📊 Completion Rate: <b>${percent}%</b><br>

        <div style="
        width:100%;
        background:#ffffff30;
        border-radius:12px;
        overflow:hidden;
        height:18px;
        margin:10px 0;
        ">

        <div style="
        width:${bar}%;
        height:100%;
        background:linear-gradient(90deg,#00ff87,#00b894);
        ">
        </div>

        </div>

        🚀 Productivity Score: <b>${score}%</b><br>
        ⭐ XP Points: <b>${xp}</b><br>
        🏆 Level: <b>${level}</b><br>
        🔥 Streak: <b>${streak} Days</b><br><br>

        <b>${status}</b>

        </div>
    `;
}

// TIMETABLE
function generateTimetable() {
    document.getElementById("timetable").innerHTML =
        "9 AM Study<br>11 AM Placement<br>2 PM Project<br>6 PM Revision";
}

// CHAT
async function chatCoach() {

    let msg = document.getElementById("chatInput").value.trim();

    if(!msg) return;

    let box = document.getElementById("chatBox");

    box.innerHTML += `<p>🧑 ${msg}</p>`;
    box.innerHTML += `<p>🤖 Thinking...</p>`;

    document.getElementById("chatInput").value = "";

    try{

        let res = await fetch(`${API}/coach?msg=${encodeURIComponent(msg)}`);
        let data = await res.json();

        box.innerHTML += `<p>🤖 ${data.reply}</p>`;

    }catch(err){

        box.innerHTML += `<p>❌ AI unavailable</p>`;
    }

    box.scrollTop = box.scrollHeight;
}

// VOICE
function startVoice() {
    alert("🎤 Voice Ready");
}

async function smartSuggest() {

    let mood = document.getElementById("mood").value;
    let exam = document.getElementById("exam").value;

    let msg = "";

    if(mood === "focused"){

        if(exam === "yes"){
            msg = "🔥 You're focused. Best use this energy for exam preparation. Start highest credit subject first.";
        }else{
            msg = "💼 You're focused. Perfect time for DSA + placements + coding rounds.";
        }
    }

    else if(mood === "tired"){

        if(exam === "yes"){
            msg = "😴 You're tired. Revise short topics, formulas, or do 20 mins light study.";
        }else{
            msg = "💪 You're tired. Do stretching / walk / small exercise then continue.";
        }
    }

    else if(mood === "bored"){
        msg = "⚡ You're bored. Start project work, coding challenge, or fun learning.";
    }

    else if(mood === "lazy"){
        msg = "🚀 Start tiny: 10 mins DSA / 1 topic / 1 problem. Momentum matters.";
    }

    document.getElementById("smartResult").innerHTML = `
        <div style="
            padding:15px;
            background:rgba(255,255,255,0.12);
            border-radius:15px;
            font-size:17px;
            line-height:1.6;
        ">
        🤖 ${msg}
        </div>
    `;
}