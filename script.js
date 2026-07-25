/* =========================================================
   Dimuth Neranjana+ — Portfolio interactions
   ========================================================= */

/* ---------- Data ---------- */
const SKILLS = [
  { icon: "code-2",image: "images.jpg", title: "Programming", items: [
    { name: "Python", level: 80 }, { name: "Java", level: 74 },  {name: "html" , level: 90}, { name: "CSS" , level: 88}
  ]},
  { icon: "database",image: "images.png", title: "Data Base", items: [
    { name: "MY SQL", level: 70 },
  ]},
  { icon: "bar-chart-3", image: "hacker.jpg", title: "Ethical Hacking", items: [
    { name: "Kali", level: 85 }, { name: "Metasploitable", level: 78 }, 
  ]},
  { icon: "wrench", image: "tool.png", title: "Tools", items: [
    { name: "Git & GitHub", level: 88 }, {name: "MATLAB" , level: 68},{ name: "VS Code", level: 90 }, { name: "Sublimetext", level: 90 }
  ]},
];

const PROJECTS = [
  { title: "To-Do-List Devolopment", desc: "Devoloped a simple To-Do-List application using 'Tkinter'", tech: ["Python","Tkinter"], accent: "a1", icon: "activity", image: "Screenshot 2026-07-24 145413.png"},
  { title: "Basice Python Calculater",   desc: "Devoloped a basice python calculater", tech: ["Python for loops","Python while loop"], accent: "a2", icon: "line-chart", image: "pycal.jpg" },
  { title: "Hospital Management System",desc: "Devoloping a hospital management system for university project.", tech: ["java","MY SQL","Spring Boot"], accent: "a3", icon: "bar-chart-3", image: "HMS.webp" },
  { title: "Tinkercad Project",desc: "A sensor system using arduno ", tech: ["Arduno"], accent: "a4", icon: "brain", image: "Screenshot 2026-07-24 145738.png" },
  { title: "Research on 'Financial cybercrime and mitigation methods'",    desc: "An academic research on Financial cybercrime and mitigation methods", tech: ["Chroma","OpenAI"], accent: "a6", icon: "cpu", image: "cyber.jpg" },
];

const EXPERIENCE = [
  { role: "To-Do-List Application Devolopment", org: "Application Devolopment", body: "An application for store and manage task to compleate them before deadline date using an a simple application" },
];

const CERTS = [
  { name: "Google Data Analytics", org: "Coursera", year: "2024" },
];

const TESTIMONIALS = [
  { name: "Dr. Meera Iyer", role: "Professor, IIIT", body: "Succesfuly exploit windows 10,7 and metasploitable using kali by the guide of diploma lectures ", initials: "" },
];

const BARS = [42, 55, 48, 62, 71, 58, 76, 83, 79, 88, 92, 96];
const LINE = [24, 28, 26, 34, 40, 38, 45, 52, 49, 58, 66, 72];

const TYPING_WORDS = [
  "Vulnerability Scanning ",
  "Malware Analysis",
  "Threat Analysis",
  "Pentesting",
  "Web App Exploitation",
];

// Chatbot functionality
const chatToggleBtn = document.getElementById("chatToggleBtn");
const chatBox = document.getElementById("chatBox");
const chatCloseBtn = document.getElementById("chatCloseBtn");
const chatSendBtn = document.getElementById("chatSendBtn");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

chatToggleBtn.addEventListener("click", () => chatBox.classList.toggle("hidden"));
chatCloseBtn.addEventListener("click", () => chatBox.classList.add("hidden"));

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  // Add User Message
  chatMessages.innerHTML += `<div class="msg user">${text}</div>`;
  chatInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Simple automated reply rules
  setTimeout(() => {
    let reply = "Thanks for reaching out! You can also email me directly at dimuthneranjana079@gmail.com.";
    const lower = text.toLowerCase();
    
    if (lower.includes("hello") || lower.includes("hi")) {
      reply = "Hello! How can I help you regarding my portfolio or projects?";
    } else if (lower.includes("project") || lower.includes("python")) {
      reply = "You can check out my Python & Tkinter projects in the 'Selected Work' section above!";
    } else if (lower.includes("contact") || lower.includes("hire")) {
      reply = "Feel free to submit the contact form or send me an email!";
    }

    chatMessages.innerHTML += `<div class="msg bot">${reply}</div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 600);
}

chatSendBtn.addEventListener("click", sendMessage);
chatInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const iconHTML = (name) => `<i class="icon" data-l="${name}"></i>`;

/* ---------- Render dynamic sections ---------- */
function renderSkills() {
  $("#skillsGrid").innerHTML = SKILLS.map((g) => `
    <div class="glass skill-card reveal">
      <div class="skill-head">
        <!-- We target the existing .ico-badge span -->
        <span class="ico-badge">
          <!-- Localized Change: We check if g.image exists, and put the <img> tag INSIDE the span -->
          ${g.image ? `<img src="${g.image}" alt="${g.title}" class="badge-icon-img" />` : iconHTML(g.icon)}
        </span>
        <h3>${g.title}</h3>
      </div>
      <div class="skill-list">
        ${g.items.map(s => `
          <div class="skill-row">
            <div class="row-top"><span>${s.name}</span><span>${s.level}%</span></div>
            <div class="bar"><i data-level="${s.level}"></i></div>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}
function renderProjects() {
  $("#projectsGrid").innerHTML = PROJECTS.map((p) => `
    <article class="glass project reveal">
      <div class="project-cover ${p.accent}">
        ${p.image ? `<img src="${p.image}" alt="${p.title}" class="project-img" />` : iconHTML(p.icon)}
        <span class="project-tag">Case study</span>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="chips">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
        <div class="project-links">
          <a href="#">${iconHTML("github")} GitHub</a>
          <span class="sep">·</span>
          <a href="#">${iconHTML("external-link")} Live Demo</a>
        </div>
      </div>
    </article>
  `).join("");
}

function renderExperience() {
  $("#expList").innerHTML = EXPERIENCE.map((e) => `
    <div class="glass exp-item reveal">
      <div class="exp-item-inner">
        <span class="ico-badge">${iconHTML("briefcase")}</span>
        <div style="min-width:0;flex:1">
          <div class="exp-head">
            <h3>${e.role}</h3>
            <span class="period">${e.period}</span>
          </div>
          <div class="org">${e.org}</div>
          <p>${e.body}</p>
        </div>
      </div>
    </div>
  `).join("");

  $("#certsGrid").innerHTML = CERTS.map((c) => `
    <div class="glass cert reveal">
      <div class="cert-top">
        <div>
          <div class="cert-name">${c.name}</div>
          <div class="cert-org">${c.org}</div>
        </div>
        <span class="cert-badge">${iconHTML("graduation-cap")}</span>
      </div>
      <div class="year">Issued ${c.year}</div>
    </div>
  `).join("");
}

function renderTestimonials() {
  $("#tstGrid").innerHTML = TESTIMONIALS.map((t) => `
    <figure class="glass tst reveal">
      <div class="stars">${"★★★★★".split("").map(s => `<span>${s}</span>`).join("")}</div>
      <blockquote>"${t.body}"</blockquote>
      <figcaption>
        <span class="avatar">${t.initials}</span>
        <span>
          <span class="name">${t.name}</span><br>
          <span class="role">${t.role}</span>
        </span>
      </figcaption>
    </figure>
  `).join("");
}

function renderCharts() {
  $("#bars").innerHTML = BARS.map(v => `<div style="height:0" data-h="${v}"></div>`).join("");
  const pts = LINE.map((v, i) => `${(i * 200) / (LINE.length - 1)},${110 - v}`).join(" ");
  $("#linePath").setAttribute("points", pts);
  $("#lineFill").setAttribute("points", `0,110 ${pts} 200,110`);
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ---------- Animated counters ---------- */
function initCounters() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const to = +el.dataset.count;
      const suffix = el.dataset.suffix || "";
      const dur = 1600;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(to * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  $$("[data-count]").forEach((el) => io.observe(el));
}

/* ---------- Progress bars + bars chart on-view fill ---------- */
function initProgressFills() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      $$(".bar > i", e.target).forEach((b) => {
        b.style.width = b.dataset.level + "%";
      });
      io.unobserve(e.target);
    });
  }, { threshold: 0.25 });
  $$(".skill-card").forEach((el) => io.observe(el));

  const barsIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      $$("#bars > div").forEach((b) => { b.style.height = b.dataset.h + "%"; });
      barsIO.unobserve(e.target);
    });
  }, { threshold: 0.25 });
  const bars = $("#bars"); if (bars) barsIO.observe(bars);
}

/* ---------- Typing effect ---------- */
function initTyping() {
  const el = $("#typing");
  let i = 0, text = "", deleting = false;
  const tick = () => {
    const cur = TYPING_WORDS[i % TYPING_WORDS.length];
    if (!deleting) {
      text = cur.slice(0, text.length + 1);
      el.textContent = text;
      if (text === cur) { setTimeout(() => { deleting = true; tick(); }, 1400); return; }
      setTimeout(tick, 80);
    } else {
      text = cur.slice(0, text.length - 1);
      el.textContent = text;
      if (text === "") { deleting = false; i++; setTimeout(tick, 200); return; }
      setTimeout(tick, 40);
    }
  };
  tick();
}

/* ---------- Navbar scroll + progress + mobile menu ---------- */
function initNavbar() {
  const nav = $("#navbar");
  const bar = $("#progressBar");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 12);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = h > 0 ? (window.scrollY / h) * 100 + "%" : "0%";
    $("#backToTop").classList.toggle("show", window.scrollY > 600);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const btn = $("#menuBtn");
  btn.addEventListener("click", () => nav.classList.toggle("nav-open"));
  $$(".nav-links a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("nav-open")));
  $("#backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Mouse-follow glow ---------- */
function initMouseGlow() {
  const el = $("#mouseGlow");
  if (!el || window.matchMedia("(max-width: 860px)").matches) return;
  window.addEventListener("mousemove", (e) => {
    el.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(0,212,255,0.08), transparent 40%)`;
  });
}

/* ---------- Particles background ---------- */
function initParticles() {
  const canvas = $("#particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0;
  const mouse = { x: -9999, y: -9999 };

  const resize = () => {
    const p = canvas.parentElement;
    W = p.clientWidth; H = p.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const count = Math.max(40, Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 22000)));
  const parts = Array.from({ length: count }, () => ({
    x: Math.random() * 1200, y: Math.random() * 700,
    vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.6 + 0.5,
  }));

  window.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
  });
  window.addEventListener("mouseleave", () => { mouse.x = -9999; mouse.y = -9999; });

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    for (let i = 0; i < parts.length; i++) {
      const a = parts[i];
      for (let j = i + 1; j < parts.length; j++) {
        const b = parts[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx*dx + dy*dy;
        if (d2 < 14400) {
          const alpha = 1 - Math.sqrt(d2) / 120;
          ctx.strokeStyle = `rgba(79,140,255,${alpha * 0.35})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const mdx = a.x - mouse.x, mdy = a.y - mouse.y;
      const md2 = mdx*mdx + mdy*mdy;
      if (md2 < 25600) {
        const alpha = 1 - Math.sqrt(md2) / 160;
        ctx.strokeStyle = `rgba(0,212,255,${alpha * 0.6})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = "rgba(0,212,255,0.9)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  draw();
}

/* ---------- Contact form ---------- */
function initForm() {
  const f = $("#contactForm");
  if (!f) return;
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = f.querySelector("button");
    const old = btn.innerHTML;
    btn.innerHTML = 'Sent ✓';
    btn.disabled = true;
    setTimeout(() => { btn.innerHTML = old; btn.disabled = false; f.reset(); }, 1800);
  });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  renderSkills();
  renderProjects();
  renderExperience();
  renderTestimonials();
  renderCharts();
  initNavbar();
  initTyping();
  initReveal();
  initCounters();
  initProgressFills();
  initMouseGlow();
  initParticles();
  initForm();
});
