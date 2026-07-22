/* =========================================================
   Aarav Sharma — Portfolio interactions
   ========================================================= */

/* ---------- Data ---------- */
const SKILLS = [
  { icon: "code-2", title: "Programming", items: [
    { name: "Python", level: 92 }, { name: "R", level: 74 }, { name: "SQL", level: 88 },
  ]},
  { icon: "database", title: "Data Analysis", items: [
    { name: "Pandas", level: 90 }, { name: "NumPy", level: 86 }, { name: "Excel", level: 80 },
  ]},
  { icon: "bar-chart-3", title: "Visualization", items: [
    { name: "Power BI", level: 85 }, { name: "Tableau", level: 78 }, { name: "Matplotlib / Seaborn", level: 88 },
  ]},
  { icon: "brain", title: "Machine Learning", items: [
    { name: "Scikit-learn", level: 87 }, { name: "TensorFlow", level: 76 }, { name: "PyTorch", level: 70 },
  ]},
  { icon: "wrench", title: "Tools", items: [
    { name: "Git & GitHub", level: 88 }, { name: "Jupyter", level: 92 }, { name: "VS Code", level: 90 },
  ]},
  { icon: "cpu", title: "MLOps", items: [
    { name: "Docker", level: 68 }, { name: "FastAPI", level: 72 }, { name: "MLflow", level: 60 },
  ]},
];

const PROJECTS = [
  { title: "Customer Churn Prediction", desc: "Gradient-boosted classifier flagging at-risk telecom subscribers with 91% recall.", tech: ["Python","XGBoost","SHAP","FastAPI"], accent: "a1", icon: "activity" },
  { title: "House Price Prediction",   desc: "Feature-engineered regression pipeline. Top 8% on Kaggle Ames dataset leaderboard.", tech: ["Pandas","Scikit-learn","Optuna"], accent: "a2", icon: "line-chart" },
  { title: "Sales Dashboard Analytics",desc: "Retail KPI cockpit for 40+ stores. Cut manual reporting from 6h to 12min weekly.", tech: ["Power BI","SQL","DAX"], accent: "a3", icon: "bar-chart-3" },
  { title: "Sentiment Analysis System",desc: "BERT-based sentiment classifier serving a live Twitter stream with 94% F1.", tech: ["PyTorch","HuggingFace","Kafka"], accent: "a4", icon: "brain" },
  { title: "Movie Recommendation Engine", desc: "Hybrid CF + content model with a Streamlit UI. Serves recs in under 80ms.", tech: ["Python","Surprise","Streamlit"], accent: "a5", icon: "sparkles" },
  { title: "AI Research Assistant",    desc: "RAG pipeline over 2k arxiv PDFs with citation-grounded answers.", tech: ["LangChain","Chroma","OpenAI"], accent: "a6", icon: "cpu" },
];

const EXPERIENCE = [
  { role: "Data Analytics Intern", org: "Nova Retail Group", period: "May 2025 – Aug 2025", body: "Owned the SKU-level demand dashboard. Built anomaly alerts that surfaced $220k in shrinkage." },
  { role: "Freelance ML Developer", org: "Independent", period: "2024 – Present", body: "Delivered churn, forecasting and NLP tooling for two SaaS startups. Shipped end to end." },
  { role: "Undergraduate Research", org: "IIIT Data Systems Lab", period: "2024 – Present", body: "Working on interpretable tabular deep learning. First-author paper under review." },
];

const CERTS = [
  { name: "Google Data Analytics", org: "Coursera", year: "2024" },
  { name: "IBM Data Science Pro",  org: "Coursera", year: "2024" },
  { name: "ML Specialization",     org: "DeepLearning.AI", year: "2025" },
  { name: "SQL for Data Science",  org: "UC Davis", year: "2023" },
  { name: "TensorFlow Developer",  org: "Google", year: "2025" },
  { name: "Kaggle Expert Tier",    org: "Kaggle", year: "2025" },
];

const TESTIMONIALS = [
  { name: "Dr. Meera Iyer", role: "Professor, IIIT", body: "Aarav approaches problems with rigor and creativity. Rare combination in an undergrad.", initials: "MI" },
  { name: "Rohan Kapoor",   role: "Manager, Nova Retail", body: "Delivered a Power BI cockpit that changed how our stores make decisions daily.", initials: "RK" },
  { name: "Ananya Verma",   role: "Team Lead, Kaggle", body: "Sharp intuition for feature engineering. His notebooks are consistently top-voted.", initials: "AV" },
];

const BARS = [42, 55, 48, 62, 71, 58, 76, 83, 79, 88, 92, 96];
const LINE = [24, 28, 26, 34, 40, 38, 45, 52, 49, 58, 66, 72];

const TYPING_WORDS = [
  "Machine Learning Enthusiast",
  "AI Explorer",
  "Data Storyteller",
  "Kaggle Competitor",
];

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const iconHTML = (name) => `<i class="icon" data-l="${name}"></i>`;

/* ---------- Render dynamic sections ---------- */
function renderSkills() {
  $("#skillsGrid").innerHTML = SKILLS.map((g) => `
    <div class="glass skill-card reveal">
      <div class="skill-head">
        <span class="ico-badge">${iconHTML(g.icon)}</span>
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
        ${iconHTML(p.icon)}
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
