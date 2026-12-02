// ====================================================================
// Manikanta Pagadala — Interactive Developer Portfolio Logic
// ====================================================================

const SKILLS = [
  { name: "C / C++17 (OOP, STL)", cat: "systems", label: "Systems", level: 90 },
  { name: "POSIX & Winsock2 Sockets", cat: "systems", label: "Networking", level: 88 },
  { name: "Multithreading & Mutexes", cat: "systems", label: "OS / Concurrency", level: 88 },
  { name: "Linux / UNIX & GDB", cat: "systems", label: "Platform", level: 84 },
  { name: "Java & Spring Boot", cat: "backend", label: "Backend", level: 92 },
  { name: "REST & SOAP APIs", cat: "backend", label: "Integration", level: 92 },
  { name: "SQL & PL/SQL Packages", cat: "cloud", label: "Database", level: 90 },
  { name: "Oracle APEX (Theme 42)", cat: "cloud", label: "Low-Code UI", level: 90 },
  { name: "Oracle Autonomous DB & ORDS", cat: "cloud", label: "Oracle Cloud", level: 88 },
  { name: "Oracle Integration Cloud (OIC) & BPMN", cat: "cloud", label: "Workflow", level: 85 },
  { name: "Python, Pandas & NumPy", cat: "ml", label: "Data / ML", level: 88 },
  { name: "Scikit-learn & XGBoost", cat: "ml", label: "ML Modeling", level: 85 },
  { name: "Angular, HTML5, CSS3, Bootstrap", cat: "web", label: "Frontend", level: 86 },
  { name: "JavaScript, PHP & MySQL", cat: "web", label: "Full-Stack", level: 85 },
  { name: "Git, GitHub, CMake & Postman", cat: "backend", label: "Dev Tools", level: 90 }
];

const PROJECTS = [
  {
    id: "socket-engine",
    title: "Multi-Threaded TCP/UDP Server & Socket Engine",
    category: "systems",
    badge: "Systems & Networking • C++17",
    summary: "Cross-platform concurrent TCP/UDP socket engine featuring a fixed worker ThreadPool, RAII socket handles, and binary PNR1 packet framing with IEEE 802.3 CRC32 verification.",
    tags: ["C++17", "POSIX Sockets", "ThreadPool", "CRC32", "CMake", "Linux"],
    arch: ["TCP/UDP Clients", "TcpServer / UdpServer", "ThreadPool (mutex + cond_var)", "PacketProtocol (PNR1 + CRC32)", "Atomic Metrics"],
    highlights: [
      "Prevented file descriptor leaks across exceptions and disconnects using RAII ScopedSocket wrappers.",
      "Eliminated busy-waiting using std::unique_lock and std::condition_variable task queuing.",
      "Solved TCP sticky/fragmented packet streams using a 9-byte big-endian header and IEEE 802.3 CRC32 trailer.",
      "Verified live in Linux (GitHub Codespaces) across concurrent TCP & UDP sessions with 0 CRC errors."
    ],
    github: "https://github.com/manikantap75/MultiThreaded-TCP-UDP-Socket-Engine",
    tryLab: true
  },
  {
    id: "ems-peoplehub",
    title: "PNR PeopleHub — Enterprise Employee Management System",
    category: "cloud",
    badge: "Enterprise Cloud • Oracle APEX & ADB",
    summary: "Full-stack enterprise HR portal with a 30-table normalized Oracle schema, PL/SQL business packages, 250 seeded employee records, ORDS REST APIs, and executive analytics.",
    tags: ["Oracle APEX", "Autonomous DB", "PL/SQL", "ORDS REST", "OIC / BPMN", "RBAC"],
    arch: ["APEX Theme 42 UI", "ORDS REST Layer (/v1/)", "PL/SQL Packages & Triggers", "30-Table Oracle Schema", "OIC & BPMN Specs"],
    highlights: [
      "Engineered 30 relational tables (Core, Operations, Lifecycle & Audit) with strict integrity constraints.",
      "Implemented atomic row-level locking (SELECT ... FOR UPDATE) inside PNR_LEAVE_PKG to block double-deductions.",
      "Built live Executive KPI Dashboard tracking 250 employees (87.2% attendance, 18 active projects) across 4 locations.",
      "Documented OIC Gen 3 integration specs, Payroll WSDL, and LeaveApprovalWorkflow BPMN 2.0."
    ],
    github: "https://github.com/manikantap75/PNR-PeopleHub-Enterprise-EMS"
  },
  {
    id: "bitcoin-ml",
    title: "Bitcoin Transaction Ransomware Detection",
    category: "ml",
    badge: "Machine Learning • Graph Analytics",
    summary: "End-to-end machine learning anomaly detection pipeline analyzing blockchain transaction graphs to separate ransomware-linked wallets from normal activity.",
    tags: ["Python", "Scikit-learn", "XGBoost", "Random Forest", "Graph Features"],
    arch: ["Raw Ledger Data", "Graph Feature Engineering", "Class Balancing & Scaling", "RF & XGBoost Classifiers", "Anomaly Flagging"],
    highlights: [
      "Engineered graph topology features including address reuse frequency, transaction velocity, and loop patterns.",
      "Trained and compared Random Forest and XGBoost classifiers to detect suspicious wallet behavior.",
      "Applied anomaly detection thresholds to reduce financial cyber risk on imbalanced transaction datasets."
    ],
    github: "https://github.com/manikantap75/bitcoin-ransomware-detection"
  },
  {
    id: "pg-life",
    title: "PG Life — Full-Stack Accommodation Portal",
    category: "web",
    badge: "Full-Stack Web • PHP & MySQL",
    summary: "Responsive web application enabling students and working professionals to search, filter, review, and bookmark PG accommodations across cities.",
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP", "MySQL"],
    arch: ["Responsive UI (Bootstrap)", "AJAX / JS Filters", "PHP REST Controllers", "Session Auth", "MySQL Relational DB"],
    highlights: [
      "Implemented dynamic city-based filtering, interactive search pagination, and price sorting.",
      "Built user review/rating modules and property interest bookmarking.",
      "Engineered secure user authentication and session management for cross-device usability."
    ],
    github: "https://github.com/manikantap75/PGLife"
  },
  {
    id: "lung-cancer",
    title: "Lung Cancer Prediction System",
    category: "ml",
    badge: "Healthcare ML • Classification",
    summary: "Clinical risk-prediction pipeline performing data cleaning, exploratory analysis, and supervised classification with a Streamlit decision support UI tuned to minimize false negatives.",
    tags: ["Python", "Pandas", "Scikit-learn", "Streamlit", "Logistic Regression", "SVM"],
    arch: ["Clinical Dataset", "EDA & Feature Engineering", "Model Tuning (LR/DT/SVM)", "Recall Optimization", "Streamlit Decision UI"],
    highlights: [
      "Cleaned clinical records using exploratory data analysis, missing-value imputation, and outlier handling.",
      "Evaluated Logistic Regression, Decision Tree, and Support Vector Machine models.",
      "Built a Streamlit decision support UI and tuned decision boundaries to minimize false negatives."
    ],
    github: "https://github.com/manikantap75/Lung_Cancer_Prediction"
  }
];

const TERMINAL_VIEWS = {
  whoami: `$ whoami --verbose
{
  "name": "Manikanta Pagadala",
  "role": "Assistant System Engineer @ TCS (9 Months)",
  "education": "B.Tech CSE, R.V.R & J.C College (8.33 CGPA)",
  "location": "Andhra Pradesh / Hyderabad, India",
  "focus": ["C++17 Systems", "Java Spring Boot", "Oracle APEX/DB", "ML"]
}`,
  stack: `$ cat stack.json
{
  "languages": ["C", "C++17", "Java", "Python", "SQL", "PL/SQL", "JS", "PHP"],
  "systems_network": ["POSIX/Winsock2", "Pthreads", "Mutex/CondVar", "TCP/UDP", "CRC32"],
  "backend_cloud": ["Spring Boot", "Angular", "Oracle APEX", "ORDS", "OIC", "MySQL"],
  "ml_tools": ["Scikit-learn", "XGBoost", "Pandas", "Git", "CMake", "Postman"]
}`,
  metrics: `$ projects --stats
[1] MultiThreaded-TCP-UDP-Socket-Engine  -> C++17 | Verified Linux Loopback
[2] PNR-PeopleHub-Enterprise-EMS         -> 30 Tables | 250 Rows | APEX 26.2
[3] Bitcoin Ransomware Detection         -> Python | Graph ML | XGBoost
[4] PG Life Accommodation Portal         -> Full-Stack | PHP + MySQL
[5] Lung Cancer Prediction System        -> Clinical ML | Recall-Tuned SVM`
};

// --------------------------------------------------------------------
// 1. Theme Toggle
// --------------------------------------------------------------------
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("mp_theme", theme);
}

setTheme(localStorage.getItem("mp_theme") || "dark");
themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

// --------------------------------------------------------------------
// 2. Mobile Navigation
// --------------------------------------------------------------------
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// --------------------------------------------------------------------
// 3. Typewriter Effect
// --------------------------------------------------------------------
const roles = [
  "Software Engineer (Java & C++)",
  "TCP/UDP Network & Systems Builder",
  "Oracle APEX & Autonomous DB Developer",
  "Machine Learning & Full-Stack Enthusiast"
];
const typeEl = document.getElementById("typewriter");
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function tickTypewriter() {
  const word = roles[roleIdx];
  typeEl.textContent = deleting ? word.slice(0, charIdx--) : word.slice(0, charIdx++);

  let delay = deleting ? 38 : 72;
  if (!deleting && charIdx > word.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && charIdx < 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    charIdx = 0;
    delay = 300;
  }
  setTimeout(tickTypewriter, delay);
}
tickTypewriter();

// --------------------------------------------------------------------
// 4. Interactive Hero Terminal
// --------------------------------------------------------------------
const termOut = document.getElementById("terminalOutput");
const termTabs = document.querySelectorAll(".term-tab");
termOut.textContent = TERMINAL_VIEWS.whoami;

termTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    termTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    termOut.textContent = TERMINAL_VIEWS[tab.dataset.tab];
  });
});

// --------------------------------------------------------------------
// 5. Render & Filter Skills
// --------------------------------------------------------------------
const skillsGrid = document.getElementById("skillsGrid");
const skillFilters = document.querySelectorAll("#skillFilters .filter-pill");

function renderSkills(filter) {
  const list = filter === "all" ? SKILLS : SKILLS.filter((s) => s.cat === filter);
  skillsGrid.innerHTML = list
    .map(
      (s) => `
    <div class="skill-card">
      <div class="skill-top">
        <span class="skill-name">${s.name}</span>
        <span class="skill-cat">${s.label}</span>
      </div>
      <div class="skill-bar">
        <div class="skill-fill" style="width: ${s.level}%"></div>
      </div>
    </div>`
    )
    .join("");
}
renderSkills("all");

skillFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    skillFilters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderSkills(btn.dataset.skill);
  });
});

// --------------------------------------------------------------------
// 6. Render & Filter Projects + Deep-Dive Modal
// --------------------------------------------------------------------
const projectsGrid = document.getElementById("projectsGrid");
const projectFilters = document.querySelectorAll("#projectFilters .filter-pill");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

function renderProjects(cat) {
  const list = cat === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
  projectsGrid.innerHTML = list
    .map(
      (p) => `
    <article class="project-card">
      <div>
        <span class="project-badge">${p.badge}</span>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="tag-row">
          ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
      <div class="project-actions">
        <button class="btn btn-sm btn-primary inspect-btn" data-id="${p.id}">Inspect Architecture</button>
        <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-sm btn-outline">GitHub ↗</a>
      </div>
    </article>`
    )
    .join("");

  document.querySelectorAll(".inspect-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.id));
  });
}
renderProjects("all");

projectFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    projectFilters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.cat);
  });
});

function openProjectModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;

  document.getElementById("modalCategory").textContent = p.badge;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalSummary").textContent = p.summary;

  document.getElementById("modalArch").innerHTML = p.arch
    .map((step, i) => `<span class="arch-node">${step}</span>${i < p.arch.length - 1 ? '<span class="arch-arrow">→</span>' : ""}`)
    .join("");

  document.getElementById("modalHighlights").innerHTML = p.highlights
    .map((h) => `<li>${h}</li>`)
    .join("");

  document.getElementById("modalTags").innerHTML = p.tags
    .map((t) => `<span class="tag">${t}</span>`)
    .join("");

  document.getElementById("modalActions").innerHTML = `
    <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-primary">View on GitHub ↗</a>
    ${p.tryLab ? '<a href="#lab" class="btn btn-glass" id="jumpLabBtn">Test in Live PNR1 Lab ⚡</a>' : ""}
  `;

  const jumpBtn = document.getElementById("jumpLabBtn");
  if (jumpBtn) {
    jumpBtn.addEventListener("click", closeProjectModal);
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProjectModal();
});

// --------------------------------------------------------------------
// 7. Live PNR1 Binary Frame & IEEE 802.3 CRC32 Calculator
// --------------------------------------------------------------------
const labMsgType = document.getElementById("labMsgType");
const labPayload = document.getElementById("labPayload");

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function toHexBytes(arr) {
  return arr.map((b) => b.toString(16).toUpperCase().padStart(2, "0")).join(" ");
}

function updateFrameLab() {
  const msgType = parseInt(labMsgType.value, 10) & 0xff;
  const encoder = new TextEncoder();
  const payloadBytes = Array.from(encoder.encode(labPayload.value || ""));
  const len = payloadBytes.length >>> 0;

  const lenBytes = [(len >>> 24) & 0xff, (len >>> 16) & 0xff, (len >>> 8) & 0xff, len & 0xff];
  const crcInput = [msgType, ...lenBytes, ...payloadBytes];
  const crcVal = crc32(crcInput);
  const crcBytes = [(crcVal >>> 24) & 0xff, (crcVal >>> 16) & 0xff, (crcVal >>> 8) & 0xff, crcVal & 0xff];

  const magicBytes = [0x50, 0x4e, 0x52, 0x31]; // "PNR1"
  const fullFrame = [...magicBytes, msgType, ...lenBytes, ...payloadBytes, ...crcBytes];

  document.getElementById("outType").textContent = toHexBytes([msgType]);
  document.getElementById("outLen").textContent = toHexBytes(lenBytes);
  document.getElementById("outCrc").textContent = toHexBytes(crcBytes);
  document.getElementById("outTotalBytes").textContent = fullFrame.length;
  document.getElementById("outHex").textContent = toHexBytes(fullFrame);
}

labMsgType.addEventListener("change", updateFrameLab);
labPayload.addEventListener("input", updateFrameLab);
updateFrameLab();

// --------------------------------------------------------------------
// 8. Copy Email, Counters, Scroll Reveal & Background Canvas
// --------------------------------------------------------------------
const toast = document.getElementById("toast");
document.getElementById("copyEmailBtn").addEventListener("click", (e) => {
  const email = e.currentTarget.dataset.email;
  navigator.clipboard.writeText(email).then(() => {
    toast.textContent = `Copied ${email}!`;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.querySelectorAll("[data-target]").forEach((el) => {
          if (el.dataset.done) return;
          el.dataset.done = "1";
          const target = parseInt(el.dataset.target, 10);
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 24));
          const timer = setInterval(() => {
            cur = Math.min(target, cur + step);
            el.textContent = cur;
            if (cur >= target) clearInterval(timer);
          }, 30);
        });
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Subtle particle network background
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(48, Math.floor(window.innerWidth / 28));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45
  }));
}

function drawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const color = isLight ? "37, 99, 235" : "56, 189, 248";

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color}, 0.45)`;
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dist = Math.hypot(p.x - q.x, p.y - q.y);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(${color}, ${0.14 * (1 - dist / 130)})`;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawCanvas);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawCanvas();
