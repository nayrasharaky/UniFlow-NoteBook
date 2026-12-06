// ==========================================
// 1️⃣ المواد الأساسية لكل سنة دراسية (Core Courses by Academic Year)
// ==========================================
const defaultYearCourses = {
    1: [
        { id: 101, name: "Introduction to Programming", code: "CS101", progress: 75, grade: 88, teacher: "Dr. Tarek", credits: 3, isCore: true },
        { id: 102, name: "Calculus I", code: "MA101", progress: 60, grade: 82, teacher: "Dr. Hoda", credits: 3, isCore: true },
        { id: 103, name: "Digital Logic Design", code: "CS112", progress: 70, grade: 85, teacher: "Dr. Samir", credits: 3, isCore: true },
        { id: 104, name: "Discrete Mathematics", code: "MA114", progress: 65, grade: 80, teacher: "Dr. Noha", credits: 3, isCore: true },
        { id: 105, name: "Physics for Computing", code: "PH102", progress: 50, grade: 79, teacher: "Dr. Mostafa", credits: 3, isCore: true },
        { id: 106, name: "Technical Writing", code: "HU105", progress: 85, grade: 92, teacher: "Dr. Salma", credits: 2, isCore: true }
    ],
    2: [
        { id: 201, name: "Data Communications", code: "IT251", progress: 82, grade: 91, teacher: "Dr. Ahmed", credits: 3, isCore: true },
        { id: 202, name: "Signal Analysis", code: "EE214", progress: 68, grade: 86, teacher: "Dr. Sara", credits: 3, isCore: true },
        { id: 203, name: "Data Structures & Algorithms", code: "CS210", progress: 74, grade: 89, teacher: "Dr. Omar", credits: 3, isCore: true },
        { id: 204, name: "Object-Oriented Programming", code: "CS215", progress: 78, grade: 90, teacher: "Dr. Lina", credits: 3, isCore: true },
        { id: 205, name: "Web Development", code: "CS220", progress: 90, grade: 95, teacher: "Dr. Khaled", credits: 3, isCore: true },
        { id: 206, name: "Database Systems", code: "CS230", progress: 63, grade: 84, teacher: "Dr. Mona", credits: 3, isCore: true }
    ],
    3: [
        { id: 301, name: "Operating Systems", code: "CS301", progress: 70, grade: 87, teacher: "Dr. Mahmoud", credits: 3, isCore: true },
        { id: 302, name: "Computer Architecture", code: "CS312", progress: 65, grade: 83, teacher: "Dr. Yasser", credits: 3, isCore: true },
        { id: 303, name: "Software Engineering", code: "SE320", progress: 80, grade: 91, teacher: "Dr. Rania", credits: 3, isCore: true },
        { id: 304, name: "Computer Networks", code: "IT330", progress: 72, grade: 85, teacher: "Dr. Karim", credits: 3, isCore: true },
        { id: 305, name: "Artificial Intelligence", code: "CS340", progress: 60, grade: 88, teacher: "Dr. Dina", credits: 3, isCore: true },
        { id: 306, name: "Operations Research", code: "OR310", progress: 76, grade: 86, teacher: "Dr. Waleed", credits: 2, isCore: true }
    ],
    4: [
        { id: 401, name: "Graduation Project I", code: "GP401", progress: 65, grade: 94, teacher: "Dr. Ahmed", credits: 4, isCore: true },
        { id: 402, name: "Machine Learning", code: "CS410", progress: 72, grade: 89, teacher: "Dr. Dina", credits: 3, isCore: true },
        { id: 403, name: "Information Security", code: "IT420", progress: 80, grade: 91, teacher: "Dr. Hossam", credits: 3, isCore: true },
        { id: 404, name: "Cloud Computing", code: "CS430", progress: 68, grade: 87, teacher: "Dr. Khaled", credits: 3, isCore: true },
        { id: 405, name: "Distributed Systems", code: "CS440", progress: 58, grade: 84, teacher: "Dr. Yasser", credits: 3, isCore: true }
    ]
};

function getYearLabel(year) {
    const labels = {
        1: "Year 1",
        2: "Year 2",
        3: "Year 3",
        4: "Year 4"
    };
    return labels[Number(year)] || "Year 1";
}

function getCoreCoursesForYear(year) {
    const list = defaultYearCourses[Number(year)] || defaultYearCourses[1];
    return list.map((c, idx) => ({ ...c, id: Date.now() + idx }));
}

function getUserCoursesKey(user) {
    return `uniflow_courses_user_${user.id}_year_${Number(user.year || 1)}`;
}

function initializeUserCourses(user, forceReset = false) {
    const key = getUserCoursesKey(user);
    const existing = JSON.parse(localStorage.getItem(key));
    if (!existing || forceReset) {
        const core = getCoreCoursesForYear(user.year || 1);
        localStorage.setItem(key, JSON.stringify(core));
        return core;
    }
    return existing;
}

// Give every student a private starter assignment list for their own academic level.
// A seed marker prevents deleted assignments from reappearing on every refresh.
function initializeUserAssignments(user) {
    if (!user || !user.id) return [];
    const year = Number(user.year || 1);
    const dataKey = `uniflow_assignments_user_${user.id}_year_${year}`;
    const seedKey = `uniflow_assignments_seeded_user_${user.id}_year_${year}`;
    const saved = JSON.parse(localStorage.getItem(dataKey) || "null");

    if (saved !== null) {
        if (localStorage.getItem(seedKey) === "true" || saved.length > 0) return saved;
    }

    const courses = initializeUserCourses(user, false);
    const makeDueDate = days => {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return date.toISOString().slice(0, 10);
    };
    const starters = courses.slice(0, 3).map((course, index) => ({
        id: Date.now() + index + Math.floor(Math.random() * 1000),
        title: [
            `Introduction task — ${course.name}`,
            `Practice exercise — ${course.name}`,
            `Short report — ${course.name}`
        ][index],
        course: course.name,
        due: makeDueDate([7, 14, 21][index]),
        status: "Pending"
    }));

    localStorage.setItem(dataKey, JSON.stringify(starters));
    localStorage.setItem(seedKey, "true");
    return starters;
}

// ==========================================
// 2️⃣ حسابات الطلاب وتسجيل الدخول والتسجيل (Students Only)
// ==========================================
const defaultUsers = [
    { id: 1, name: "Nayra Sharaky", email: "nayra@uniflow.com", password: "123456", major: "Computer Science", year: 2 },
    { id: 2, name: "Mohamed Alaa", email: "mohamed@uniflow.com", password: "123456", major: "Computer Science", year: 3 }
];

// تنظيف أي حسابات Admin قديمة في المتصفح
let users = (JSON.parse(localStorage.getItem("uniflow_users")) || [])
    .filter(u => u.role !== "admin" && u.email.toLowerCase() !== "admin@uniflow.com");

defaultUsers.forEach(defaultUser => {
    const existingIndex = users.findIndex(user => user.email.toLowerCase() === defaultUser.email.toLowerCase());
    if (existingIndex === -1) {
        users.push({ ...defaultUser });
    } else {
        // Preserve each account ID, but repair stale demo profile details and level.
        users[existingIndex] = { ...users[existingIndex], ...defaultUser, id: users[existingIndex].id };
    }
});
localStorage.setItem("uniflow_users", JSON.stringify(users));

// تسجيل الدخول
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const emailInput = document.getElementById("email");
        const passInput = document.getElementById("password");
        const errorDiv = document.getElementById("error");

        if (!emailInput || !passInput) return;

        const email = emailInput.value.trim().toLowerCase();
        const pass = passInput.value;

        const currentUsers = JSON.parse(localStorage.getItem("uniflow_users")) || [];
        let user = currentUsers.find(u => u.email.toLowerCase() === email && u.password === pass);

        if (!user) {
            if (errorDiv) {
                errorDiv.textContent = "Invalid email or password.";
                errorDiv.style.display = "block";
            }
            return;
        }

        const demoProfile = defaultUsers.find(item => item.email.toLowerCase() === user.email.toLowerCase());
        if (demoProfile) user = { ...user, ...demoProfile, id: user.id };
        if (!user.year) user.year = 2;
        const updatedUsers = currentUsers.map(item => item.email.toLowerCase() === user.email.toLowerCase() ? user : item);
        localStorage.setItem("uniflow_users", JSON.stringify(updatedUsers));
        const loginCourses = initializeUserCourses(user, false);
        initializeUserAssignments(user);
        initializePlannerData(user, loginCourses);

        localStorage.setItem("uniflow_currentUser", JSON.stringify(user));
        sessionStorage.setItem("uniflow_login_session", String(user.id));
        window.location.replace("index.html");
    });
}

// تسجيل حساب طالب جديد مع تحميل المواد الأساسية لسنته تلقائياً
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const major = document.getElementById("major").value.trim();
        const year = Number(document.getElementById("academicYear").value) || 1;
        const errorDiv = document.getElementById("error");

        let allUsers = JSON.parse(localStorage.getItem("uniflow_users")) || [];

        if (allUsers.some(x => x.email.toLowerCase() === email)) {
            if (errorDiv) {
                errorDiv.textContent = "This email is already registered.";
                errorDiv.style.display = "block";
            }
            return;
        }

        const newUser = { id: Date.now(), name, email, password, major, year };
        allUsers.push(newUser);
        localStorage.setItem("uniflow_users", JSON.stringify(allUsers));

        // تحميل المواد الأساسية الخاصة بالسنة المختارة تلقائياً
        initializeUserCourses(newUser, true);
        initializeUserAssignments(newUser);

        localStorage.setItem("uniflow_currentUser", JSON.stringify(newUser));
        sessionStorage.setItem("uniflow_login_session", String(newUser.id));
        window.location.replace("index.html");
    });
}

// ==========================================
// 3️⃣ تهيئة بيانات الطالب وحالة التطبيق
// ==========================================
let currentUser = JSON.parse(localStorage.getItem("uniflow_currentUser"));

// إذا كان هناك جلسة أدمين مخزنة مسبقاً يتم تسجيل الخروج منها
if (currentUser && currentUser.role === "admin") {
    localStorage.removeItem("uniflow_currentUser");
    currentUser = null;
}

const isAuthPage = window.location.pathname.includes("login.html") || window.location.pathname.includes("register.html");
const hasValidTabSession = currentUser && sessionStorage.getItem("uniflow_login_session") === String(currentUser.id);
if (!isAuthPage && !hasValidTabSession) {
    window.location.replace("login.html");
}

if (currentUser && currentUser.email && currentUser.email.toLowerCase() === "nayra@uniflow.com") {
    currentUser.year = 2;
    localStorage.setItem("uniflow_currentUser", JSON.stringify(currentUser));
    const savedUsers = JSON.parse(localStorage.getItem("uniflow_users") || "[]");
    const correctedUsers = savedUsers.map(user => user.email.toLowerCase() === "nayra@uniflow.com" ? { ...user, year: 2 } : user);
    localStorage.setItem("uniflow_users", JSON.stringify(correctedUsers));
} else if (currentUser && !currentUser.year) {
    currentUser.year = 2;
    localStorage.setItem("uniflow_currentUser", JSON.stringify(currentUser));
}

const initialCourses = currentUser ? initializeUserCourses(currentUser, false) : getCoreCoursesForYear(2);
if (currentUser) {
    initializeUserAssignments(currentUser);
    initializePlannerData(currentUser, initialCourses);
}

function getYearDataKey(type, year = currentUser?.year || 1) {
    const userId = currentUser?.id || "guest";
    return `uniflow_${type}_user_${userId}_year_${Number(year)}`;
}

function initializePlannerData(user, courses) {
    if (!user || !user.id) return;
    const year = Number(user.year || 1);
    const dateKey = (offset) => {
        const date = new Date();
        date.setDate(date.getDate() + offset);
        return date.toISOString().slice(0, 10);
    };
    const eventsKey = `uniflow_events_user_${user.id}_year_${year}`;
    const sessionsKey = `uniflow_sessions_user_${user.id}_year_${year}`;
    const eventsSeed = `uniflow_events_seeded_user_${user.id}_year_${year}`;
    const sessionsSeed = `uniflow_sessions_seeded_user_${user.id}_year_${year}`;

    if (localStorage.getItem(eventsSeed) !== "true") {
        const subjects = courses.slice(0, 4);
        const starterEvents = subjects.map((course, index) => ({
            id: Date.now() + 100 + index,
            title: `${course.name} ${index === 1 ? "Quiz" : "Lecture"}`,
            date: dateKey([1, 3, 5, 8][index]),
            time: ["10:00", "12:00", "09:00", "11:00"][index],
            type: index === 1 ? "Exam" : "Lecture"
        }));
        courses.slice(0, 3).forEach((course, index) => starterEvents.push({
            id: Date.now() + 150 + index,
            title: `${course.name} Assignment Deadline`,
            date: dateKey([7, 10, 14][index]),
            time: "23:59",
            type: "Assignment"
        }));
        const existing = JSON.parse(localStorage.getItem(eventsKey) || "[]");
        localStorage.setItem(eventsKey, JSON.stringify([...existing, ...starterEvents]));
        localStorage.setItem(eventsSeed, "true");
    }

    if (localStorage.getItem(sessionsSeed) !== "true") {
        const starterSessions = courses.slice(0, 3).map((course, index) => ({
            id: Date.now() + 200 + index,
            subject: course.name,
            date: dateKey([0, 2, 4][index]),
            time: ["17:00", "18:00", "16:00"][index],
            duration: [60, 45, 90][index]
        }));
        const existing = JSON.parse(localStorage.getItem(sessionsKey) || "[]");
        localStorage.setItem(sessionsKey, JSON.stringify([...existing, ...starterSessions]));
        localStorage.setItem(sessionsSeed, "true");
    }
}

function loadYearCollection(type, fallback = []) {
    return JSON.parse(localStorage.getItem(getYearDataKey(type))) || fallback;
}

const state = {
    courses: initialCourses,
    assignments: currentUser ? initializeUserAssignments(currentUser) : [],
    sessions: loadYearCollection("sessions"),
    events: loadYearCollection("events"),
    notes: loadYearCollection("notes"),
    theme: localStorage.getItem("uniflow_theme") || "light"
};

const pageContent = document.getElementById("pageContent");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");

function updateSidebarUserUI() {
    if (!currentUser || !document.getElementById("sideName")) return;
    const initials = (currentUser.name || "Student")
        .split(" ")
        .map(x => x[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    document.getElementById("sideName").textContent = currentUser.name;
    document.getElementById("sideRole").textContent = `${getYearLabel(currentUser.year)} · ${currentUser.major || "Student"}`;
    document.getElementById("topName").textContent = currentUser.name.split(" ")[0];
    document.getElementById("topRole").textContent = getYearLabel(currentUser.year);
    document.getElementById("sideAvatar").textContent = initials;
    document.getElementById("topAvatar").textContent = initials;
}

updateSidebarUserUI();

function save() {
    if (currentUser) {
        localStorage.setItem(getUserCoursesKey(currentUser), JSON.stringify(state.courses));
    }
    localStorage.setItem(getYearDataKey("assignments"), JSON.stringify(state.assignments));
    localStorage.setItem(getYearDataKey("sessions"), JSON.stringify(state.sessions));
    localStorage.setItem(getYearDataKey("events"), JSON.stringify(state.events));
    localStorage.setItem(getYearDataKey("notes"), JSON.stringify(state.notes));
}

function toast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.querySelector("span").textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2200);
}

function openModal(html) {
    if (!modalContent || !modal) return;
    modalContent.innerHTML = html;
    modal.classList.add("show");
}

function closeModal() {
    if (modal) modal.classList.remove("show");
}

const modalCloseBtn = document.getElementById("modalClose");
if (modalCloseBtn) modalCloseBtn.onclick = closeModal;

if (modal) {
    modal.onclick = e => {
        if (e.target === modal) {
            closeModal();
        }
    };
}

function layout(title, sub, body, button = "") {
    return `
        <div class="page-title">
            <div>
                <h1>${title}</h1>
                <p>${sub}</p>
            </div>
            ${button}
        </div>
        ${body}
    `;
}

// ==========================================
// 4️⃣ الصفحات والـ Features الخاصة بالطالب
// ==========================================
function dashboard() {
    const deadlines = state.assignments
        .slice()
        .sort((a, b) => a.due.localeCompare(b.due))
        .slice(0, 4);

    const pending = state.assignments.filter(x => x.status !== "Completed").length;
    const avgProgress = state.courses.length
        ? Math.round(state.courses.reduce((s, c) => s + c.progress, 0) / state.courses.length)
        : 0;

    return `
        <div class="hero">
            <div>
                <div class="eyebrow">${getYearLabel(currentUser ? currentUser.year : 2).toUpperCase()} · ${currentUser ? (currentUser.major || "STUDENT").toUpperCase() : ""}</div>
                <h1>Good evening, ${currentUser ? currentUser.name.split(" ")[0] : ""} 👋</h1>
                <p>Here’s what your academic day looks like.</p>
            </div>
            <div class="date-pill">
                <i class="fa-regular fa-calendar"></i> ${getYearLabel(currentUser ? currentUser.year : 2)}
            </div>
        </div>

        <div class="section-title">
            <h2>Today's Focus</h2>
            <button onclick="location.hash='planner'">View planner →</button>
        </div>

        <div class="focus-grid">
            <div class="focus-card" role="link" tabindex="0" title="Open Planner" onclick="location.hash='planner'" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();location.hash='planner';}">
                <span class="tag"><i class="fa-solid fa-video"></i> Lecture</span>
                <h3>${state.courses[0] ? state.courses[0].name : "Morning Lecture"}</h3>
                <p>10:00 AM · Room 204</p>
                <div class="quick-start">
                    <span>Today</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
            </div>

            <div class="focus-card" role="link" tabindex="0" title="Open Planner" onclick="location.hash='planner'" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();location.hash='planner';}">
                <span class="tag"><i class="fa-solid fa-file-lines"></i> Exam</span>
                <h3>${state.courses[1] ? state.courses[1].name + " Midterm" : "Upcoming Midterm"}</h3>
                <p>Thursday · 9:00 AM</p>
                <div class="quick-start">
                    <span>Prepare</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
            </div>

            <div class="focus-card" role="link" tabindex="0" title="Open Assignments" onclick="location.hash='assignments'" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();location.hash='assignments';}">
                <span class="tag"><i class="fa-solid fa-code"></i> Assignment</span>
                <h3>${deadlines[0] ? deadlines[0].title : "Course Milestone"}</h3>
                <p>${deadlines[0] ? "Due " + deadlines[0].due : "No pending tasks"}</p>
                <div class="quick-start">
                    <span>Continue</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
            </div>

            <div class="focus-card" role="link" tabindex="0" title="Open Study Planner" onclick="location.hash='study'" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();location.hash='study';}">
                <span class="tag"><i class="fa-solid fa-book"></i> Study</span>
                <h3>${state.courses[2] ? state.courses[2].name : "Evening Revision"}</h3>
                <p>Tonight · 7:30 PM</p>
                <div class="quick-start">
                    <span>Start session</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
            </div>
        </div>

        <div class="section-title">
            <h2>Your Academic Health</h2>
            <button onclick="location.hash='progress'">See progress →</button>
        </div>

        <div class="stats">
            <div class="stat">
                <div class="stat-icon"><i class="fa-solid fa-book-open"></i></div>
                <div>
                    <strong>${state.courses.length}</strong>
                    <span>Enrolled courses</span>
                </div>
            </div>

            <div class="stat">
                <div class="stat-icon"><i class="fa-solid fa-check"></i></div>
                <div>
                    <strong>${pending}</strong>
                    <span>Upcoming tasks</span>
                </div>
            </div>

            <div class="stat">
                <div class="stat-icon"><i class="fa-solid fa-fire"></i></div>
                <div>
                    <strong>2 days</strong>
                    <span>Focus streak</span>
                </div>
            </div>

            <div class="stat">
                <div class="stat-icon"><i class="fa-solid fa-chart-line"></i></div>
                <div>
                    <strong>${avgProgress}%</strong>
                    <span>Overall progress</span>
                </div>
            </div>
        </div>

        <div class="dashboard-grid">
            <div>
                <div class="section-title">
                    <h2>Active Subjects (${getYearLabel(currentUser ? currentUser.year : 2)})</h2>
                    <button onclick="location.hash='courses'">Manage courses →</button>
                </div>

                <div class="panel">
                    ${state.courses.length ? `
                        <div class="course-list">
                            ${state.courses.slice(0, 3).map(courseCard).join("")}
                        </div>
                    ` : `
                        <div class="empty">
                            <i class="fa-solid fa-book-open"></i>
                            No courses enrolled yet. Go to My Courses to add or restore your year's core courses.
                        </div>
                    `}
                </div>
            </div>

            <div>
                <div class="section-title">
                    <h2>Upcoming Deadlines</h2>
                    <button onclick="location.hash='assignments'">All tasks →</button>
                </div>

                <div class="panel">
                    ${deadlines.length ? deadlines.map(d => `
                        <div class="deadline">
                            <div>
                                <strong>${d.title}</strong>
                               <span>${d.course} · ${d.due}</span>
                            </div>
                            <span class="days">${daysUntil(d.due)} days</span>
                        </div>
                    `).join("") : `
                        <div class="empty">
                            <i class="fa-solid fa-check-circle"></i>
                            No upcoming deadlines!
                        </div>
                    `}
                </div>
            </div>
        </div>
    `;
}

function courseCard(c) {
    return `
        <div class="course">
            <div class="course-top">
                <span>${c.code}</span>
                <span>${c.credits} credits</span>
            </div>

            <h4>${c.name}</h4>

            <div class="progress">
                <i style="width:${c.progress}%"></i>
            </div>

            <small>
                <span>Progress</span>
                <b>${c.progress}%</b>
            </small>
        </div>
    `;
}

function daysUntil(date) {
    return Math.max(
        0,
        Math.ceil((new Date(date) - new Date("2026-10-12")) / 86400000)
    );
}

// Digital academic notebook: notes are scoped to the signed-in student, level and course.
function notebook() {
    const selectedCourseId = Number(new URLSearchParams(location.hash.split("?")[1] || "").get("course"));
    const selectedCourse = state.courses.find(c => c.id === selectedCourseId) || state.courses[0];
    const courseNotes = selectedCourse ? state.notes.filter(n => n.courseId === selectedCourse.id) : [];
    return layout(
        `My Notebook — ${getYearLabel(currentUser?.year || 1)}`,
        "A personal space for lecture notes, summaries and important questions. Each level has its own notebook.",
        `
            <div class="notebook-layout">
                <aside class="panel notebook-subjects">
                    <div class="panel-head"><h3>My Subjects</h3><span>${state.courses.length} subjects</span></div>
                    ${state.courses.map(c => `
                        <button class="notebook-subject ${selectedCourse && c.id === selectedCourse.id ? "selected" : ""}" onclick="openNotebookCourse(${c.id})">
                            <span class="notebook-book"><i class="fa-solid fa-book-open"></i></span>
                            <span><b>${c.name}</b><small>${c.code}</small></span>
                            <i class="fa-solid fa-chevron-right"></i>
                        </button>
                    `).join("") || `<div class="empty">Add a subject first to start your notebook.</div>`}
                </aside>
                <section class="notebook-paper">
                    ${selectedCourse ? `
                        <div class="notebook-paper-head">
                            <div><span class="eyebrow">${getYearLabel(currentUser?.year || 1)} · ${selectedCourse.code}</span><h2>${selectedCourse.name}</h2><p>Your personal lecture notebook</p></div>
                            <button class="btn primary" onclick="addNote(${selectedCourse.id})"><i class="fa-solid fa-plus"></i> New note</button>
                        </div>
                        <div class="note-type-row"><span><i class="fa-regular fa-note-sticky"></i> Lecture notes</span><span>${courseNotes.length} saved</span></div>
                        ${courseNotes.length ? courseNotes.slice().sort((a,b)=>b.updatedAt-a.updatedAt).map(n => `
                            <article class="note-card">
                                <div><span class="note-date">${new Date(n.updatedAt).toLocaleDateString()}</span><h3>${escapeHTML(n.title)}</h3></div>
                                <p>${escapeHTML(n.content).replace(/\n/g,"<br>")}</p>
                                <div class="note-actions"><button class="btn light" onclick="editNote(${n.id})">Edit</button><button class="btn danger" onclick="deleteNote(${n.id})">Delete</button></div>
                            </article>
                        `).join("") : `<div class="notebook-empty"><i class="fa-regular fa-pen-to-square"></i><h3>Your pages are waiting</h3><p>Add your first note for ${selectedCourse.name}.</p><button class="btn primary" onclick="addNote(${selectedCourse.id})">Write a note</button></div>`}
                    ` : `<div class="empty">No subjects in this level yet.</div>`}
                </section>
            </div>
        `
    );
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function openNotebookCourse(id) { location.hash = `notebook?course=${id}`; }
function addNote(courseId) { openNoteEditor(courseId); }
function editNote(id) { const n = state.notes.find(x => x.id === id); if (n) openNoteEditor(n.courseId, n); }
function openNoteEditor(courseId, note = null) {
    openModal(`
        <h2>${note ? "Edit note" : "New notebook page"}</h2><p class="sub">${state.courses.find(c=>c.id===courseId)?.name || "Course notes"}</p>
        <div class="field"><label>Note title</label><input id="noteTitle" value="${note ? escapeHTML(note.title) : ""}" placeholder="Lecture 1 — Introduction"></div>
        <div class="field" style="margin-top:12px"><label>Your notes</label><textarea id="noteContent" rows="10" placeholder="Write your explanation, summary or important questions...">${note ? escapeHTML(note.content) : ""}</textarea></div>
        <button class="btn primary" style="margin-top:14px" onclick="saveNote(${courseId}, ${note ? note.id : "null"})">Save note</button>
    `);
}
function saveNote(courseId, noteId) {
    const title = document.getElementById("noteTitle").value.trim();
    const content = document.getElementById("noteContent").value.trim();
    if (!title || !content) return toast("Add a title and some note content first");
    if (noteId) {
        const note = state.notes.find(n => n.id === noteId);
        if (note) Object.assign(note, {title, content, updatedAt: Date.now()});
    } else state.notes.push({id: Date.now(), courseId, title, content, updatedAt: Date.now()});
    save(); closeModal(); render(); toast("Notebook page saved");
}
function deleteNote(id) {
    if (!confirm("Delete this notebook page?")) return;
    state.notes = state.notes.filter(n => n.id !== id); save(); render(); toast("Note deleted");
}

// صفحة المواد: عرض المواد الأساسية للسنة + إضافة مادة + حذف مادة + استعادة المواد الأساسية للسنة
function courses() {
    const yearLabel = getYearLabel(currentUser ? currentUser.year : 2);
    const totalCredits = state.courses.reduce((sum, c) => sum + (Number(c.credits) || 0), 0);

    const headerActions = `
        <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn light" onclick="resetYearCourses()" title="Restore default core courses for ${yearLabel}">
                <i class="fa-solid fa-rotate-left"></i> Reset ${yearLabel} Core
            </button>
            <button class="btn primary" onclick="addCourse()">
                <i class="fa-solid fa-plus"></i> Add Course
            </button>
        </div>
    `;

    return layout(
        `My Courses — ${yearLabel}`,
        `Core courses for ${yearLabel} (${state.courses.length} courses · ${totalCredits} total credits). You can add new courses or remove existing ones anytime.`,
        state.courses.length ? `
            <div class="cards-grid">
                ${state.courses.map(c => `
                    <div class="panel">
                        <div class="panel-head">
                            <h3>${c.name}</h3>
                            <span>${c.code}</span>
                        </div>

                        <p style="font-size:9px;color:#8d98a8;margin-bottom:15px">
                            ${c.teacher} · ${c.credits} credits ${c.isCore ? "· Core" : "· Elective / Added"}
                        </p>

                        <div class="progress">
                            <i style="width:${c.progress}%"></i>
                        </div>

                        <div style="display:flex;justify-content:space-between;font-size:8px;color:#8995a7;margin-top:6px">
                            <span>Progress</span>
                            <b>${c.progress}%</b>
                        </div>

                        <div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:8px">
                            <button class="btn light" onclick="editCourse(${c.id})">Edit</button>
                            <button class="btn danger" onclick="deleteCourse(${c.id})">
                                <i class="fa-solid fa-trash"></i> Remove
                            </button>
                        </div>
                    </div>
                `).join("")}
            </div>
        ` : `
            <div class="panel">
                <div class="empty">
                    <i class="fa-solid fa-book-open"></i>
                    You removed all courses. Click <b>"Add Course"</b> to add a course or <b>"Reset ${yearLabel} Core"</b> to restore your year's core courses.
                </div>
            </div>
        `,
        headerActions
    );
}

function addCourse() {
    openModal(`
        <h2>Add Course</h2>
        <p class="sub">Add a new or elective course to your ${getYearLabel(currentUser ? currentUser.year : 2)} schedule.</p>

        <div class="form-grid">
            <div class="field">
                <label>Course Name</label>
                <input id="newCourseName" placeholder="e.g. Mobile App Development" required>
            </div>

            <div class="field">
                <label>Course Code</label>
                <input id="newCourseCode" placeholder="e.g. CS350" required>
            </div>

            <div class="field">
                <label>Instructor</label>
                <input id="newCourseTeacher" placeholder="e.g. Dr. Hany" value="Dr. Staff">
            </div>

            <div class="field">
                <label>Credit Hours</label>
                <input id="newCourseCredits" type="number" min="1" max="6" value="3">
            </div>

            <div class="field">
                <label>Initial Progress %</label>
                <input id="newCourseProgress" type="number" min="0" max="100" value="0">
            </div>

            <div class="field">
                <label>Current Grade %</label>
                <input id="newCourseGrade" type="number" min="0" max="100" value="85">
            </div>
        </div>

        <button class="btn primary" style="margin-top:15px" onclick="saveNewCourse()">
            Add Course
        </button>
    `);
}

function saveNewCourse() {
    const name = document.getElementById("newCourseName").value.trim();
    const code = document.getElementById("newCourseCode").value.trim().toUpperCase();
    const teacher = document.getElementById("newCourseTeacher").value.trim() || "Dr. Staff";
    const credits = Math.max(1, +document.getElementById("newCourseCredits").value || 3);
    const progress = Math.min(100, Math.max(0, +document.getElementById("newCourseProgress").value || 0));
    const grade = Math.min(100, Math.max(0, +document.getElementById("newCourseGrade").value || 85));

    if (!name || !code) {
        return toast("Please enter course name and code");
    }

    state.courses.push({
        id: Date.now(),
        name,
        code,
        teacher,
        credits,
        progress,
        grade,
        isCore: false
    });

    save();
    closeModal();
    render();
    toast("Course added successfully");
}

function deleteCourse(id) {
    const target = state.courses.find(c => c.id === id);
    if (!target) return;

    state.courses = state.courses.filter(c => c.id !== id);
    save();
    render();
    toast(`Removed ${target.name}`);
}

function resetYearCourses() {
    if (!currentUser) return;
    state.courses = getCoreCoursesForYear(currentUser.year || 2);
    save();
    render();
    toast(`Restored ${getYearLabel(currentUser.year)} core courses`);
}

function planner() {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const calendarDays = [...Array(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
    const monthTitle = today.toLocaleDateString("en-US", { month: "long", year: "numeric" });

    return layout(
        "Academic Planner",
        "Interactive calendar for lectures, exams, assignments and study sessions.",
        `
            <div class="panel">
                <div class="panel-head">
                    <h3>${monthTitle}</h3>
                    <button class="btn primary" onclick="addEvent()">+ Add event</button>
                </div>

                <div class="calendar">
                    ${days.map(x => `<span>${x}</span>`).join("")}

                    ${calendarDays.map(day => {
                        if (!day) return `<span class="day empty-day"></span>`;
                        const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                        const hasEvent = state.events.some(e => e.date === dateString);
                        return `<span class="day ${day === today.getDate() ? "today" : ""} ${hasEvent ? "event" : ""}">${day}</span>`;
                    }).join("")}
                </div>
            </div>

            <div class="dashboard-grid" style="margin-top:14px">
            <div class="stat-card"><span>Lectures</span><strong>${state.events.filter(e => e.type === "Lecture").length}</strong><small>Scheduled classes</small></div>
            <div class="stat-card"><span>Exams & Quizzes</span><strong>${state.events.filter(e => e.type === "Exam").length}</strong><small>Assessment dates</small></div>
            <div class="stat-card"><span>Study & Tasks</span><strong>${state.events.filter(e => e.type === "Study" || e.type === "Assignment").length}</strong><small>Personal study items</small></div>
        </div>

        <div class="panel" style="margin-top:14px">
                <div class="panel-head">
                    <h3>Upcoming Events</h3>
                    <span>${state.events.length} total</span>
                </div>

                ${state.events
                    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
                    .map(e => `
                        <div class="deadline">
                            <div>
                                <strong>${e.title}</strong>
                                <span>${e.date} · ${e.time} · ${e.type}</span>
                            </div>
                            <button class="btn danger" onclick="deleteEvent(${e.id})">Delete</button>
                        </div>
                    `).join("")}
            </div>
        `
    );
}

function assignments() {
    return layout(
        "Assignments",
        "Stay ahead of every deadline.",
        `
            <div class="panel">
                <div class="panel-head">
                    <h3>All Assignments</h3>
                    <button class="btn primary" onclick="addAssignment()">+ Add assignment</button>
                </div>

                <div class="table-wrap">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Assignment</th>
                                <th>Course</th>
                                <th>Due date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${state.assignments.map(a => `
                                <tr>
                                    <td><b>${a.title}</b></td>
                                    <td>${a.course}</td>
                                    <td>${a.due}</td>

                                    <td>
                                        <span class="days" style="color:${a.status === "Completed" ? "#4e9a67" : "#d47b45"};background:${a.status === "Completed" ? "#eaf7ee" : "#fff4e9"}">
                                            ${a.status}
                                        </span>
                                    </td>

                                    <td>
                                        <button class="btn light" onclick="completeTask(${a.id})">
                                            ${a.status === "Completed" ? "Completed" : "Mark done"}
                                        </button>

                                        <button class="btn danger" onclick="deleteAssignment(${a.id})">Delete</button>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `
    );
}

function study() {
    return layout(
        "Study Planner",
        "Plan focused sessions and build a consistent study routine.",
        `
            <div class="dashboard-grid">
                <div class="panel">
                    <div class="panel-head">
                        <h3>Study Sessions</h3>
                        <button class="btn primary" onclick="addSession()">+ Add session</button>
                    </div>

                    ${state.sessions.map(s => `
                        <div class="deadline">
                            <div>
                                <strong>${s.subject}</strong>
                                <span>${s.date} · ${s.time} · ${s.duration} min</span>
                            </div>
                            <button class="btn danger" onclick="deleteSession(${s.id})">Delete</button>
                        </div>
                    `).join("")}
                </div>

                <div class="panel">
                    <div class="panel-head">
                        <h3>My Weekly Study Routine</h3>
                        <span>${state.sessions.length} sessions</span>
                    </div>
                    <div class="notification">
                        <i class="fa-solid fa-book-open"></i>
                        <div><strong>Start with your hardest subject</strong><p>Use your first study block for the subject that needs the most attention.</p></div>
                    </div>
                    <div class="notification">
                        <i class="fa-solid fa-clock"></i>
                        <div><strong>Take a short break</strong><p>Rest for 5–10 minutes between focused study sessions.</p></div>
                    </div>
                    <div class="notification">
                        <i class="fa-solid fa-calendar-check"></i>
                        <div><strong>Review before the next lecture</strong><p>Spend 15 minutes revising your notes after each class.</p></div>
                    </div>
                </div>

                <div class="panel">
                    <div class="panel-head">
                        <h3>Focus Tips</h3>
                    </div>

                    <div class="notification">
                        <i class="fa-solid fa-bullseye"></i>
                        <div>
                            <strong>Use 25–50 minute focus blocks</strong>
                            <p>Keep each session focused on one subject.</p>
                        </div>
                    </div>

                    <div class="notification">
                        <i class="fa-solid fa-mobile-screen"></i>
                        <div>
                            <strong>Reduce distractions</strong>
                            <p>Put your phone away during a focus block.</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    );
}

function grades() {
    return layout(
        "Grades & GPA",
        "Calculate GPA using course grades and credit hours.",
        `
            <div class="dashboard-grid">
                <div class="panel">
                    <div class="panel-head">
                        <h3>Current GPA</h3>
                        <span>4.00 scale</span>
                    </div>

                    <div class="grade-big">${calculateGPA().toFixed(2)} / 4.00</div>

                    <p style="font-size:9px;color:#909aaa;margin-top:5px">
                        Weighted by credit hours across your ${state.courses.length} active courses.
                    </p>

                    <div style="margin-top:20px">
                        ${state.courses.map(c => `
                            <div class="grade-row">
                                <span class="name">${c.code}</span>

                                <div class="bar">
                                    <div class="progress">
                                        <i style="width:${c.grade}%"></i>
                                    </div>
                                </div>

                                <strong>${c.grade}%</strong>
                            </div>
                        `).join("")}
                    </div>
                </div>

                <div class="panel">
                    <div class="panel-head">
                        <h3>GPA Calculator</h3>
                        <span>Manual calculator</span>
                    </div>

                    <div id="gpaRows">${gpaInputs()}</div>

                    <button class="btn light" onclick="addGpaRow()">+ Add course</button>
                    <button class="btn primary" onclick="calculateManualGPA()">Calculate</button>

                    <div id="gpaResult" style="margin-top:15px"></div>
                </div>
            </div>
        `
    );
}

function gpaInputs() {
    const sample = state.courses.length ? state.courses.slice(0, 4) : [{ grade: 85, credits: 3 }];
    return sample.map(c => `
        <div class="form-grid" style="margin-bottom:8px">
            <div class="field">
                <label>Grade points</label>
                <input class="gp" type="number" min="0" max="4" step=".1" value="${(c.grade >= 90 ? 4 : c.grade >= 80 ? 3 : c.grade >= 70 ? 2 : c.grade >= 60 ? 1 : 0)}">
            </div>

            <div class="field">
                <label>Credit hours</label>
                <input class="cr" type="number" min="1" value="${c.credits}">
            </div>
        </div>
    `).join("");
}

function addGpaRow() {
    document.getElementById("gpaRows").insertAdjacentHTML(
        "beforeend",
        `
            <div class="form-grid" style="margin-bottom:8px">
                <div class="field">
                    <label>Grade points</label>
                    <input class="gp" type="number" min="0" max="4" step=".1" value="3">
                </div>

                <div class="field">
                    <label>Credit hours</label>
                    <input class="cr" type="number" min="1" value="3">
                </div>
            </div>
        `
    );
}

function calculateManualGPA() {
    let sum = 0;
    let cr = 0;

    document.querySelectorAll(".gp").forEach((x, i) => {
        const p = +x.value || 0;
        const h = +(document.querySelectorAll(".cr")[i]?.value) || 0;

        sum += p * h;
        cr += h;
    });

    document.getElementById("gpaResult").innerHTML = `
        <div class="grade-big">${cr ? (sum / cr).toFixed(2) : "0.00"}</div>
        <p style="font-size:9px;color:#909aaa">
            Weighted GPA based on entered credit hours.
        </p>
    `;
}

function calculateGPA() {
    let sum = 0;
    let cr = 0;

    state.courses.forEach(c => {
        const p = c.grade >= 90 ? 4 : c.grade >= 80 ? 3 : c.grade >= 70 ? 2 : c.grade >= 60 ? 1 : 0;

        sum += p * c.credits;
        cr += c.credits;
    });

    return cr ? sum / cr : 0;
}

function progress() {
    const avg = state.courses.length
        ? Math.round(state.courses.reduce((s, c) => s + c.progress, 0) / state.courses.length)
        : 0;

    return layout(
        "Academic Progress",
        "See how your semester is moving forward.",
        `
            <div class="dashboard-grid">
                <div class="panel">
                    <div class="panel-head">
                        <h3>Semester progress</h3>
                        <span>${getYearLabel(currentUser ? currentUser.year : 2)}</span>
                    </div>

                    <div class="grade-big">${avg}%</div>

                    <p style="font-size:9px;color:#909aaa">
                        Average completion across active subjects.
                    </p>

                    <div class="chart">
                        ${state.courses.map(c => `
                            <div class="bar-col">
                                <div class="bar-fill" style="height:${c.progress}%"></div>
                                <span>${c.code}</span>
                            </div>
                        `).join("")}
                    </div>
                </div>

                <div class="panel">
                    <div class="panel-head">
                        <h3>Goals</h3>
                    </div>

                    <div class="deadline">
                        <div>
                            <strong>Complete all assignments</strong>
                            <span>${state.assignments.filter(x => x.status !== "Completed").length} active tasks</span>
                        </div>
                        <span class="days">On track</span>
                    </div>

                    <div class="deadline">
                        <div>
                            <strong>Maintain 3.5+ GPA</strong>
                            <span>Current ${calculateGPA().toFixed(2)}</span>
                        </div>
                        <span class="days">Focus</span>
                    </div>
                </div>
            </div>
        `
    );
}

function notifications() {
    const avg = state.courses.length
        ? Math.round(state.courses.reduce((s, c) => s + c.progress, 0) / state.courses.length)
        : 0;

    return layout(
        "Notifications",
        "Important academic updates and reminders.",
        `
            <div class="panel">
                <div class="notification">
                    <i class="fa-solid fa-graduation-cap"></i>
                    <div>
                        <strong>${getYearLabel(currentUser ? currentUser.year : 2)} core courses loaded</strong>
                        <p>You currently have ${state.courses.length} active courses in your schedule.</p>
                    </div>
                </div>

                <div class="notification">
                    <i class="fa-solid fa-list-check"></i>
                    <div>
                        <strong>Upcoming assignment deadline</strong>
                        <p>Check your Assignments tab to stay on schedule.</p>
                    </div>
                </div>

                <div class="notification">
                    <i class="fa-solid fa-chart-line"></i>
                    <div>
                        <strong>Your academic progress reached ${avg}%.</strong>
                        <p>Keep your current study streak going.</p>
                    </div>
                </div>
            </div>
        `
    );
}

function profile() {
    const currentYear = currentUser ? Number(currentUser.year || 2) : 2;
    return layout(
        "Profile",
        "Manage your student profile and academic year.",
        `
            <div class="panel">
                <div class="profile-card">
                    <div class="profile-avatar">${currentUser ? (currentUser.name || "S").split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase() : "S"}</div>

                    <div>
                        <h2 style="font-size:18px">${currentUser ? currentUser.name : ""}</h2>
                        <p style="font-size:9px;color:#8e99aa;margin-top:4px">
                            ${currentUser ? (currentUser.major || "Computer Science") + " · " + getYearLabel(currentYear) : ""}
                        </p>
                    </div>
                </div>

                <hr style="border:0;border-top:1px solid #edf0f4;margin:20px 0">

                <div class="form-grid">
                    <div class="field">
                        <label>Full name</label>
                        <input value="${currentUser ? currentUser.name : ""}" id="profileName">
                    </div>

                    <div class="field">
                        <label>Email</label>
                        <input value="${currentUser ? currentUser.email : ""}" id="profileEmail" disabled>
                    </div>

                    <div class="field">
                        <label>Major</label>
                        <input value="${currentUser && currentUser.major ? currentUser.major : ""}" id="profileMajor">
                    </div>

                    <div class="field">
                        <label>Academic Year (changing year updates core courses)</label>
                        <select id="profileYear">
                            <option value="1" ${currentYear === 1 ? "selected" : ""}>Year 1 (Freshman)</option>
                            <option value="2" ${currentYear === 2 ? "selected" : ""}>Year 2 (Sophomore)</option>
                            <option value="3" ${currentYear === 3 ? "selected" : ""}>Year 3 (Junior)</option>
                            <option value="4" ${currentYear === 4 ? "selected" : ""}>Year 4 (Senior)</option>
                        </select>
                    </div>
                </div>

                <button class="btn primary" style="margin-top:15px" onclick="saveProfile()">
                    Save changes
                </button>
            </div>
        `
    );
}

function settings() {
    return layout(
        "Settings",
        "Customize your UniFlow experience.",
        `
            <div class="panel">
                <div class="setting-row">
                    <div>
                        <strong>Dark mode</strong>
                        <p>Use a darker interface for low-light environments.</p>
                    </div>

                    <button class="switch ${state.theme === "dark" ? "on" : ""}" onclick="toggleTheme();render()">
                        <i></i>
                    </button>
                </div>

                <div class="setting-row">
                    <div>
                        <strong>Deadline reminders</strong>
                        <p>Show reminders for upcoming assignments and exams.</p>
                    </div>

                    <button class="switch on"><i></i></button>
                </div>

                <div class="setting-row">
                    <div>
                        <strong>Study notifications</strong>
                        <p>Receive updates about your planned study sessions.</p>
                    </div>

                    <button class="switch on"><i></i></button>
                </div>
            </div>
        `
    );
}

function addAssignment() {
    const courseOptions = state.courses.length
        ? state.courses.map(c => `<option>${c.name}</option>`).join("")
        : `<option>General</option>`;

    openModal(`
        <h2>Add Assignment</h2>
        <p class="sub">Create a new deadline.</p>

        <div class="form-grid">
            <div class="field">
                <label>Title</label>
                <input id="aTitle" placeholder="Database report">
            </div>

            <div class="field">
                <label>Course</label>
                <select id="aCourse">
                    ${courseOptions}
                </select>
            </div>

            <div class="field">
                <label>Due date</label>
                <input id="aDue" type="date" value="${new Date().toISOString().slice(0, 10)}">
            </div>
        </div>

        <button class="btn primary" style="margin-top:15px" onclick="saveAssignment()">
            Add assignment
        </button>
    `);
}

function saveAssignment() {
    const title = document.getElementById("aTitle").value.trim();
    const course = document.getElementById("aCourse").value;
    const due = document.getElementById("aDue").value;

    if (!title || !due) {
        return toast("Please fill all fields");
    }

    state.assignments.push({
        id: Date.now(),
        title,
        course,
        due,
        status: "Pending"
    });

    state.events.push({
        id: Date.now() + 1,
        title,
        date: due,
        time: "23:59",
        type: "Assignment"
    });

    save();
    closeModal();
    render();
    toast("Assignment added");
}

function completeTask(id) {
    const a = state.assignments.find(x => x.id === id);

    a.status = a.status === "Completed" ? "Pending" : "Completed";

    save();
    render();

    toast(a.status === "Completed" ? "Task completed" : "Task reopened");
}

function deleteAssignment(id) {
    state.assignments = state.assignments.filter(x => x.id !== id);

    save();
    render();
    toast("Assignment deleted");
}

function addSession() {
    const courseOptions = state.courses.length
        ? state.courses.map(c => `<option>${c.name}</option>`).join("")
        : `<option>General Study</option>`;

    openModal(`
        <h2>Add Study Session</h2>
        <p class="sub">Plan a focused study block.</p>

        <div class="form-grid">
            <div class="field">
                <label>Subject</label>
                <select id="sSubject">
                    ${courseOptions}
                </select>
            </div>

            <div class="field">
                <label>Date</label>
                <input id="sDate" type="date" value="${new Date().toISOString().slice(0, 10)}">
            </div>

            <div class="field">
                <label>Time</label>
                <input id="sTime" type="time" value="18:00">
            </div>

            <div class="field">
                <label>Duration (min)</label>
                <input id="sDuration" type="number" value="60">
            </div>
        </div>

        <button class="btn primary" style="margin-top:15px" onclick="saveSession()">
            Add session
        </button>
    `);
}

function saveSession() {
    const subject = document.getElementById("sSubject").value;
    const date = document.getElementById("sDate").value;
    const time = document.getElementById("sTime").value;
    const duration = +document.getElementById("sDuration").value;

    if (!date || !time) {
        return toast("Please fill all fields");
    }

    state.sessions.push({
        id: Date.now(),
        subject,
        date,
        time,
        duration
    });

    state.events.push({
        id: Date.now() + 2,
        title: `Study: ${subject}`,
        date,
        time,
        type: "Study"
    });

    save();
    closeModal();
    render();
    toast("Study session added");
}

function deleteSession(id) {
    state.sessions = state.sessions.filter(x => x.id !== id);

    save();
    render();
    toast("Session deleted");
}

function addEvent() {
    openModal(`
        <h2>Add Calendar Event</h2>
        <p class="sub">Add a lecture, exam or custom academic event.</p>

        <div class="form-grid">
            <div class="field">
                <label>Event title</label>
                <input id="eTitle" placeholder="Database Exam">
            </div>

            <div class="field">
                <label>Type</label>
                <select id="eType">
                    <option>Lecture</option>
                    <option>Exam</option>
                    <option>Assignment</option>
                    <option>Study</option>
                    <option>Other</option>
                </select>
            </div>

            <div class="field">
                <label>Date</label>
                <input id="eDate" type="date" value="${new Date().toISOString().slice(0, 10)}">
            </div>

            <div class="field">
                <label>Time</label>
                <input id="eTime" type="time" value="10:00">
            </div>
        </div>

        <button class="btn primary" style="margin-top:15px" onclick="saveEvent()">
            Add event
        </button>
    `);
}

function saveEvent() {
    const title = document.getElementById("eTitle").value.trim();
    const date = document.getElementById("eDate").value;
    const time = document.getElementById("eTime").value;
    const type = document.getElementById("eType").value;

    if (!title || !date) {
        return toast("Please fill all fields");
    }

    state.events.push({
        id: Date.now(),
        title,
        date,
        time,
        type
    });

    save();
    closeModal();
    render();
    toast("Event added");
}

function deleteEvent(id) {
    state.events = state.events.filter(x => x.id !== id);

    save();
    render();
    toast("Event deleted");
}

function editCourse(id) {
    const c = state.courses.find(x => x.id === id);

    openModal(`
        <h2>Edit Course</h2>
        <p class="sub">Update course details, progress and grade.</p>

        <div class="form-grid">
            <div class="field">
                <label>Course Name</label>
                <input id="cName" value="${c.name}">
            </div>

            <div class="field">
                <label>Credits</label>
                <input id="cCredits" type="number" min="1" value="${c.credits}">
            </div>

            <div class="field">
                <label>Progress %</label>
                <input id="cProgress" type="number" min="0" max="100" value="${c.progress}">
            </div>

            <div class="field">
                <label>Grade %</label>
                <input id="cGrade" type="number" min="0" max="100" value="${c.grade}">
            </div>
        </div>

        <button class="btn primary" style="margin-top:15px" onclick="saveCourse(${id})">
            Save changes
        </button>
    `);
}

function saveCourse(id) {
    const c = state.courses.find(x => x.id === id);

    const updatedName = document.getElementById("cName").value.trim();
    if (updatedName) c.name = updatedName;

    c.credits = Math.max(1, +document.getElementById("cCredits").value);

    c.progress = Math.min(
        100,
        Math.max(0, +document.getElementById("cProgress").value)
    );

    c.grade = Math.min(
        100,
        Math.max(0, +document.getElementById("cGrade").value)
    );

    save();
    closeModal();
    render();
    toast("Course updated");
}

function saveProfile() {
    const name = document.getElementById("profileName").value.trim();
    const major = document.getElementById("profileMajor").value.trim();
    const newYear = Number(document.getElementById("profileYear").value) || 2;

    if (!name) {
        return toast("Name is required");
    }

    const oldYear = Number(currentUser.year || 2);
    currentUser.name = name;
    currentUser.major = major;
    currentUser.year = newYear;

    localStorage.setItem("uniflow_currentUser", JSON.stringify(currentUser));

    const allUsers = JSON.parse(localStorage.getItem("uniflow_users")) || [];
    const i = allUsers.findIndex(u => u.id === currentUser.id);

    if (i >= 0) {
        allUsers[i] = {
            ...allUsers[i],
            name,
            major,
            year: newYear
        };
    }

    localStorage.setItem("uniflow_users", JSON.stringify(allUsers));

    // عند تغيير المستوى: جهّز بيانات المستوى الجديد أولاً، ثم حمّلها إلى الواجهة.
    // أنشئ Study Planner وAcademic Planner لكل حساب ولكل مستوى، مع حفظ البيانات السابقة.
    if (oldYear !== newYear) {
        state.courses = initializeUserCourses(currentUser, false);
        state.assignments = initializeUserAssignments(currentUser);

        // يجب إنشاء جلسات المذاكرة وأحداث التقويم قبل تحميلها.
        initializePlannerData(currentUser, state.courses);

        state.sessions = loadYearCollection("sessions", []);
        state.events = loadYearCollection("events", []);
        state.notes = loadYearCollection("notes", []);
        save();
    }

    updateSidebarUserUI();
    render();
    toast(oldYear !== newYear ? `Profile saved & ${getYearLabel(newYear)} core courses loaded` : "Profile updated");
}

function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";

    document.body.classList.toggle("dark", state.theme === "dark");

    localStorage.setItem("uniflow_theme", state.theme);
}

if (state.theme === "dark") {
    document.body.classList.add("dark");
}

function render() {
    const route = location.hash.replace("#", "") || "dashboard";
    const p = route.split("?")[0];

    const pages = {
        dashboard,
        notebook,
        courses,
        planner,
        assignments,
        study,
        grades,
        progress,
        notifications,
        profile,
        settings
    };

    if (pageContent) {
        pageContent.innerHTML = (pages[p] || dashboard)();
    }

    document.querySelectorAll(".nav-link").forEach(a => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + p);
    });
}

window.addEventListener("hashchange", render);

const menuBtn = document.getElementById("menuBtn");
if (menuBtn) {
    menuBtn.onclick = () => {
        const sidebar = document.getElementById("sidebar");
        if (sidebar) sidebar.classList.toggle("open");
    };
}

const quickAddBtn = document.getElementById("quickAddBtn");
if (quickAddBtn) {
    quickAddBtn.onclick = () => {
        addAssignment();
    };
}

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.onclick = () => {
        localStorage.removeItem("uniflow_currentUser");
        sessionStorage.removeItem("uniflow_login_session");
        window.location.replace("login.html");
    };
}

const themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
    themeBtn.onclick = () => {
        toggleTheme();
        render();
    };
}

const globalSearch = document.getElementById("globalSearch");
if (globalSearch) {
    globalSearch.addEventListener("input", e => {
        const q = e.target.value.toLowerCase().trim();

        if (!q) {
            return;
        }

        const c = state.courses.find(x => (x.name + x.code).toLowerCase().includes(q));
        const a = state.assignments.find(x => (x.title + x.course).toLowerCase().includes(q));

        if (c) {
            location.hash = "courses";
        } else if (a) {
            location.hash = "assignments";
        }
    });
}

if (currentUser && document.getElementById("pageContent")) {
    render();
}
