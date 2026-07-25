/* =========================================================
   Aarav Sharma — Portfolio
   Futuristic AI dark theme
   ========================================================= */

:root {
  --bg: #0B1020;
  --bg-2: #0f1530;
  --fg: #E8ECF7;
  --muted: #8a95b3;
  --electric: #4F8CFF;
  --cyan: #00D4FF;
  --border: rgba(255,255,255,0.10);
  --card: rgba(255,255,255,0.03);
  --radius: 14px;
  --radius-lg: 20px;
  --font-sans: "Inter", system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  --font-display: "Space Grotesk", var(--font-sans);
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  line-height: 1.55;
  background-image:
    radial-gradient(ellipse 80% 60% at 10% -10%, rgba(79,140,255,0.18), transparent 60%),
    radial-gradient(ellipse 60% 50% at 90% 10%, rgba(0,212,255,0.12), transparent 60%),
    radial-gradient(ellipse 70% 60% at 50% 100%, rgba(79,140,255,0.10), transparent 60%);
  background-attachment: fixed;
  overflow-x: hidden;
}

h1,h2,h3,h4 { font-family: var(--font-display); letter-spacing: -0.02em; margin: 0; }
p { margin: 0 0 1rem; color: var(--muted); }
p strong { color: var(--fg); font-weight: 600; }
a { color: inherit; text-decoration: none; }
ul, ol { margin: 0; padding: 0; list-style: none; }
img { max-width: 100%; display: block; }

::selection { background: rgba(79,140,255,0.4); color: white; }

.container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
.section { padding: 96px 0; position: relative; }
.gradient {
  background: linear-gradient(135deg, #4F8CFF 0%, #00D4FF 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.glass {
  background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  backdrop-filter: blur(14px) saturate(140%);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}
.glow-ring {
  box-shadow:
    0 0 0 1px rgba(79,140,255,0.35),
    0 10px 40px -10px rgba(0,212,255,0.35),
    inset 0 1px 0 rgba(255,255,255,0.06);
}
.grid-bg {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(79,140,255,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(79,140,255,0.08) 1px, transparent 1px);
  background-size: 40px 40px;
  -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 40%, black, transparent 80%);
  mask-image: radial-gradient(ellipse 60% 50% at 50% 40%, black, transparent 80%);
  opacity: .6;
  pointer-events: none;
}
.muted { color: var(--muted); }
.small { font-size: 12px; }
.cyan { color: var(--cyan); }
.icon { font-family: "lucide"; font-style: normal; font-size: 1em; line-height: 1; }

/* ========== Navbar ========== */
#navbar {
  position: fixed; inset: 0 0 auto 0; z-index: 50;
  transition: background .3s ease, backdrop-filter .3s ease, border-color .3s ease;
  border-bottom: 1px solid transparent;
}
#navbar.scrolled {
  background: rgba(11,16,32,0.7);
  backdrop-filter: blur(18px);
  border-bottom-color: var(--border);
}
.nav-inner {
  max-width: 1200px; margin: 0 auto; padding: 16px 24px;
  display: flex; align-items: center; justify-content: space-between;
}
.logo { display: inline-flex; align-items: center; gap: 10px; }
.logo-mark {
  width: 36px; height: 36px; display: grid; place-items: center;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--electric), var(--cyan));
  color: #0B1020;
}
.logo-mark .icon { font-size: 16px; }
.logo-text { font-family: var(--font-display); font-weight: 600; font-size: 18px; }

.nav-links { display: flex; align-items: center; gap: 4px; }
.nav-links a {
  padding: 8px 14px; border-radius: 999px;
  font-size: 14px; color: var(--muted);
  transition: color .2s, background .2s;
}
.nav-links a:hover { color: var(--fg); background: rgba(255,255,255,0.05); }

.menu-btn {
  display: none;
  width: 40px; height: 40px; border-radius: 10px;
  background: rgba(255,255,255,0.05); border: 1px solid var(--border);
  color: var(--fg); cursor: pointer;
}

.scroll-progress { height: 2px; background: transparent; }
#progressBar {
  height: 100%; width: 0%;
  background: linear-gradient(90deg, var(--electric), var(--cyan), var(--electric));
  transition: width .1s linear;
}

/* Mobile menu */
.nav-open .nav-links {
  display: flex; flex-direction: column; align-items: stretch;
  position: absolute; top: 100%; left: 0; right: 0;
  background: rgba(11,16,32,0.95); backdrop-filter: blur(18px);
  border-top: 1px solid var(--border); padding: 12px 24px; gap: 4px;
}
.nav-open .nav-links a { padding: 12px 14px; border-radius: 10px; }

@media (max-width: 860px) {
  .nav-links { display: none; }
  .menu-btn { display: inline-grid; place-items: center; }
}

/* ========== Buttons ========== */
.btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 20px; border-radius: 999px;
  font-weight: 600; font-size: 14px; cursor: pointer;
  border: 1px solid transparent;
  transition: transform .2s ease, background .2s, border-color .2s, color .2s;
}
.btn-sm { padding: 8px 16px; font-size: 13px; }
.btn-primary {
  background: linear-gradient(135deg, var(--electric), var(--cyan));
  color: #0B1020;
}
.btn-primary:hover { transform: scale(1.03); }
.btn-ghost {
  background: rgba(255,255,255,0.05);
  border-color: rgba(255,255,255,0.12);
  color: var(--fg);
}
.btn-ghost:hover { background: rgba(255,255,255,0.10); }
.btn-plain { background: transparent; color: var(--muted); }
.btn-plain:hover { color: var(--fg); }

/* ========== Mouse glow ========== */
#mouseGlow {
  position: fixed; inset: 0; z-index: 30; pointer-events: none;
  background: radial-gradient(600px circle at -400px -400px, rgba(0,212,255,0.08), transparent 40%);
}
@media (max-width: 860px) { #mouseGlow { display: none; } }

/* ========== HERO ========== */
.hero {
  position: relative; overflow: hidden; padding: 128px 0 96px;
}
#particles { position: absolute; inset: 0; width: 100%; height: 100%; }
.hero-grid {
  position: relative; z-index: 2;
  display: grid; grid-template-columns: 1.15fr 1fr; gap: 48px; align-items: center;
}
@media (max-width: 900px) { .hero-grid { grid-template-columns: 1fr; gap: 40px; } .hero { padding: 112px 0 72px; } }

.chip {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 6px 12px; border-radius: 999px;
  background: rgba(255,255,255,0.04);
  border: 1px solid var(--border);
  font-size: 12px; color: var(--muted);
  backdrop-filter: blur(10px);
}
.ping { position: relative; width: 8px; height: 8px; }
.ping span:first-child {
  position: absolute; inset: 0; border-radius: 50%; background: var(--cyan);
  opacity: .75; animation: ping 1.6s cubic-bezier(0,0,.2,1) infinite;
}
.ping span:last-child {
  position: relative; display: block; width: 8px; height: 8px;
  border-radius: 50%; background: var(--cyan);
}
@keyframes ping { 75%, 100% { transform: scale(2.2); opacity: 0; } }

.hero-title {
  margin-top: 24px;
  font-size: clamp(36px, 5.5vw, 64px);
  font-weight: 700; line-height: 1.05;
}
.hero-sub {
  margin-top: 18px; font-size: clamp(16px, 2vw, 20px); color: var(--muted);
}
.caret {
  display: inline-block; width: 2px; height: 1em;
  vertical-align: -3px; background: var(--cyan);
  margin-left: 2px; animation: blink 1s step-end infinite;
}
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

.hero-body { margin-top: 20px; max-width: 560px; }

.hero-cta { margin-top: 28px; display: flex; flex-wrap: wrap; gap: 12px; }
.hero-links {
  margin-top: 32px; display: flex; flex-wrap: wrap; gap: 24px;
  font-size: 14px; color: var(--muted);
}
.hero-links a { display: inline-flex; align-items: center; gap: 8px; transition: color .2s; }
.hero-links a:hover { color: var(--fg); }
.hero-links span { display: inline-flex; align-items: center; gap: 8px; }

/* Hero visual */
.hero-visual { position: relative; }
.orbit {
  position: relative; aspect-ratio: 1/1; max-width: 420px; margin: 0 auto;
}
.ring { position: absolute; border: 1px solid var(--border); border-radius: 50%; }
.ring-1 { inset: 0; }
.ring-2 { inset: 24px; }
.ring-3 { inset: 48px; animation: pulseGlow 3s ease-in-out infinite; }
@keyframes pulseGlow {
  0%,100%{ box-shadow: 0 0 20px rgba(79,140,255,0.3); }
  50%{ box-shadow: 0 0 40px rgba(0,212,255,0.5); }
}
.portrait {
  position: absolute; inset: 15%; border-radius: 50%;
  display: grid; place-items: center;
  background:
    linear-gradient(135deg, rgba(79,140,255,0.2), transparent 50%, rgba(0,212,255,0.25)),
    rgba(255,255,255,0.04);
  border: 1px solid var(--border);
  overflow: hidden;
}
.portrait span { font-family: var(--font-display); font-size: 64px; font-weight: 700; }
.float-badge {
  position: absolute; transform: translate(-50%,-50%);
  padding: 8px 12px; border-radius: 12px;
  background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
  backdrop-filter: blur(10px);
  border: 1px solid var(--border);
  font-size: 12px; font-weight: 500;
  box-shadow: 0 8px 24px rgba(0,0,0,0.35);
  animation: floatY 6s ease-in-out infinite;
}
.float-badge::before {
  content: ""; display: inline-block; width: 6px; height: 6px;
  border-radius: 50%; background: var(--cyan); margin-right: 6px;
  vertical-align: 1px;
}
@keyframes floatY { 0%,100%{ transform: translate(-50%,-50%);} 50%{ transform: translate(-50%,calc(-50% - 12px));} }

/* ========== Section header ========== */
.section-header { max-width: 640px; }
.eyebrow {
  display: inline-flex; padding: 4px 12px; border-radius: 999px;
  background: rgba(255,255,255,0.04);
  border: 1px solid var(--border);
  color: var(--cyan);
  font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
  backdrop-filter: blur(10px);
}
.eyebrow.inline { padding: 2px 0; background: transparent; border: 0; }
.section-title {
  margin-top: 16px;
  font-size: clamp(28px, 4vw, 44px);
  font-weight: 700;
}

/* ========== ABOUT ========== */
.about-grid { margin-top: 56px; display: grid; grid-template-columns: 1fr 1.1fr; gap: 40px; }
@media (max-width: 900px) { .about-grid { grid-template-columns: 1fr; } }
.card { padding: 32px; }

.stats {
  margin-top: 32px; display: grid; grid-template-columns: repeat(2,1fr); gap: 14px;
}
.stat {
  padding: 16px; border-radius: 14px;
  background: var(--card); border: 1px solid var(--border);
}
.stat-num { font-family: var(--font-display); font-size: 32px; font-weight: 700; }
.stat-label { margin-top: 4px; font-size: 12px; color: var(--muted); }

.timeline { position: relative; padding-left: 0; }
.timeline::before {
  content: ""; position: absolute; left: 20px; top: 8px; bottom: 8px; width: 1px;
  background: linear-gradient(180deg, var(--electric), var(--cyan), transparent);
}
.timeline li { position: relative; padding: 0 0 32px 56px; }
.timeline li:last-child { padding-bottom: 0; }
.dot {
  position: absolute; left: 8px; top: 6px; width: 28px; height: 28px;
  display: grid; place-items: center; border-radius: 50%;
  background: var(--bg); box-shadow: 0 0 20px rgba(79,140,255,0.5), 0 0 0 2px var(--electric);
}
.dot::after {
  content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--cyan);
}
.year { font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--cyan); }
.t-title { margin-top: 4px; font-family: var(--font-display); font-size: 18px; font-weight: 600; }
.t-org { font-size: 14px; color: var(--muted); }
.timeline li p { margin-top: 8px; font-size: 14px; }

/* ========== SKILLS ========== */
.skills-grid {
  margin-top: 56px;
  display: grid; grid-template-columns: repeat(3,1fr); gap: 20px;
}
@media (max-width: 900px) { .skills-grid { grid-template-columns: repeat(2,1fr); } }
@media (max-width: 600px) { .skills-grid { grid-template-columns: 1fr; } }
.skill-card {
  padding: 24px; position: relative; overflow: hidden;
  transition: transform .3s, border-color .3s;
}
.badge-icon-img {
  max-width: 100%;   /* localized image size limit */
  max-height: 100%;  /* localized image size limit */
  object-fit: contain; /* localized centering and scaling */
  display: block; /* localized block element for centering */
}
.skill-card:hover { transform: translateY(-4px); border-color: rgba(79,140,255,0.4); }
.skill-card::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit;
  background: linear-gradient(135deg, rgba(79,140,255,0.1), transparent 50%, rgba(0,212,255,0.1));
  opacity: 0; transition: opacity .3s; pointer-events: none;
}
.skill-card:hover::after { opacity: 1; }
.skill-head { display: flex; align-items: center; gap: 12px; }
.ico-badge {
  width: 40px; height: 40px; border-radius: 12px;
  display: grid; place-items: center;
  background: linear-gradient(135deg, rgba(79,140,255,0.25), rgba(0,212,255,0.25));
  color: var(--cyan);
}
.skill-card h3 { font-size: 18px; font-weight: 600; }
.skill-list { margin-top: 20px; display: flex; flex-direction: column; gap: 16px; }
.skill-row .row-top { display: flex; justify-content: space-between; font-size: 14px; }
.skill-row .row-top span:last-child { color: var(--muted); }
.bar {
  margin-top: 6px; height: 6px; border-radius: 999px;
  background: rgba(255,255,255,0.05); overflow: hidden;
}
.bar > i {
  display: block; height: 100%; width: 0;
  background: linear-gradient(90deg, var(--electric), var(--cyan));
  border-radius: inherit;
  transition: width 1.4s ease-out;
}

/* ========== PROJECTS ========== */
.projects-grid {
  margin-top: 56px;
  display: grid; grid-template-columns: repeat(3,1fr); gap: 24px;
}
@media (max-width: 900px) { .projects-grid { grid-template-columns: repeat(2,1fr); } }
@media (max-width: 600px) { .projects-grid { grid-template-columns: 1fr; } }
.project {
  display: flex; flex-direction: column;
  overflow: hidden;
  transition: transform .3s, border-color .3s;
}
/* Base transition for smooth hovering animation */
.project {
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

/* Hover state: lifts card, brightens border, adds cyan cyan/blue glow */
.project:hover {
  transform: translateY(-8px) scale(1.01); /* Lifts the card up slightly */
  border-color: rgba(0, 212, 255, 0.5);   /* Changes border color to neon cyan */
  box-shadow: 
    0 12px 30px -10px rgba(0, 212, 255, 0.35), /* Outer cyan glow */
    0 0 15px 2px rgba(79, 140, 255, 0.2);       /* Soft inner blue glow */
}

/* Smooth zoom-in effect for the project image when card is hovered */
.project:hover .project-img {
  transform: scale(1.05);
}

.project-cover {
  overflow: hidden; /* Clips the zoomed image within the rounded top corners */
}

.project-img {
  transition: transform 0.4s ease; /* Smooth image scaling */
}
.project:hover { transform: translateY(-4px); border-color: rgba(79,140,255,0.4); }
.project-cover {
  position: relative; height: 180px; overflow: hidden;
  display: grid; place-items: center;
}
.project-cover.a1 { background: linear-gradient(135deg, #4F8CFF, #00D4FF); }
.project-cover.a2 { background: linear-gradient(135deg, #00D4FF, #4F8CFF); }
.project-cover.a3 { background: linear-gradient(135deg, #4F8CFF, #7C3AED); }
.project-cover.a4 { background: linear-gradient(135deg, #00D4FF, #22D3EE); }
.project-cover.a5 { background: linear-gradient(135deg, #4F8CFF, #06B6D4); }
.project-cover.a6 { background: linear-gradient(135deg, #00D4FF, #4F8CFF); }
.project-cover::before {
  content: ""; position: absolute; inset: 0; opacity: .4;
  background-image:
    linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px);
  background-size: 24px 24px;
}
.project-cover .icon {
  font-size: 44px; color: rgba(255,255,255,0.95);
  filter: drop-shadow(0 0 20px rgba(255,255,255,0.4));
  transition: transform .5s;
}
.project:hover .project-cover .icon { transform: scale(1.1); }
.project-tag {
  position: absolute; left: 12px; bottom: 10px;
  padding: 2px 8px; border-radius: 999px;
  background: rgba(0,0,0,0.4); backdrop-filter: blur(6px);
  font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase;
  color: rgba(255,255,255,0.85);
}
.project-body { padding: 24px; display: flex; flex-direction: column; flex: 1; }
.project-body h3 { font-size: 18px; font-weight: 600; }
.project-body p { margin: 8px 0 0; font-size: 14px; }
.chips { margin-top: 16px; display: flex; flex-wrap: wrap; gap: 6px; }
.chips span {
  padding: 4px 10px; border-radius: 999px;
  border: 1px solid var(--border); background: rgba(255,255,255,0.05);
  font-size: 11px; color: rgba(232,236,247,0.85);
}
.project-links {
  margin-top: 24px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.05);
  display: flex; align-items: center; gap: 12px; font-size: 14px;
}
.project-links a { display: inline-flex; align-items: center; gap: 6px; transition: color .2s; }
.project-links a:hover { color: var(--cyan); }
.project-links .sep { color: rgba(255,255,255,0.15); }

/* ========== EXPERIENCE ========== */
.exp-grid { margin-top: 56px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
@media (max-width: 900px) { .exp-grid { grid-template-columns: 1fr; } }
.exp-col { display: flex; flex-direction: column; gap: 20px; }
.exp-item { padding: 24px; transition: border-color .2s; }
.exp-item:hover { border-color: rgba(79,140,255,0.4); }
.exp-item-inner { display: flex; gap: 16px; }
.exp-item h3 { font-family: var(--font-display); font-size: 18px; font-weight: 600; }
.exp-item .period { font-size: 12px; color: var(--cyan); }
.exp-item .org { font-size: 14px; color: var(--muted); }
.exp-item p { margin-top: 8px; font-size: 14px; }
.exp-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; }

.cert-head { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
.cert-head h3 { font-size: 20px; font-weight: 600; }
.certs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
@media (max-width: 600px) { .certs-grid { grid-template-columns: 1fr; } }
.cert {
  padding: 20px; transition: transform .2s, border-color .2s;
}
.cert:hover { transform: translateY(-2px); border-color: rgba(79,140,255,0.4); }
.cert-top { display: flex; justify-content: space-between; gap: 12px; }
.cert-name { font-weight: 500; }
.cert-org { font-size: 12px; color: var(--muted); }
.cert-badge {
  width: 36px; height: 36px; border-radius: 50%;
  display: grid; place-items: center;
  background: var(--bg); color: var(--cyan);
  box-shadow: 0 0 0 2px rgba(79,140,255,0.6);
  transition: box-shadow .2s;
}
.cert:hover .cert-badge { box-shadow: 0 0 0 2px var(--cyan); }
.cert .year {
  margin-top: 16px; font-size: 11px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--cyan);
}

/* ========== DASHBOARD ========== */
.dash { margin-top: 56px; padding: 28px; }
.dash-head {
  display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
}
.dash-title { font-family: var(--font-display); font-size: 20px; font-weight: 600; }
.status { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; color: var(--muted); }
.dot-pulse { width: 8px; height: 8px; border-radius: 50%; background: #34d399; animation: pulse 1.6s ease-in-out infinite; }
@keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:.4;} }

.kpis { margin-top: 24px; display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; }
@media (max-width: 900px) { .kpis { grid-template-columns: repeat(2,1fr); } }
.kpi {
  padding: 20px; border-radius: 16px;
  background: var(--card); border: 1px solid var(--border);
}
.kpi-label { font-size: 12px; color: var(--muted); }
.kpi-value {
  margin-top: 6px; display: flex; align-items: baseline; gap: 8px;
  font-family: var(--font-display); font-size: 30px; font-weight: 700;
}
.trend { font-size: 12px; font-family: var(--font-sans); font-weight: 500; }
.trend.up { color: var(--cyan); }
.trend.down { color: #34d399; }

.charts { margin-top: 20px; display: grid; grid-template-columns: 2fr 1fr; gap: 16px; }
@media (max-width: 900px) { .charts { grid-template-columns: 1fr; } }
.chart-card {
  padding: 20px; border-radius: 16px;
  background: var(--card); border: 1px solid var(--border);
}
.chart-head { display: flex; justify-content: space-between; font-size: 14px; }
.bars { margin-top: 24px; display: flex; align-items: flex-end; gap: 8px; height: 160px; }
.bars > div {
  flex: 1; border-radius: 4px 4px 0 0;
  background: linear-gradient(180deg, var(--cyan), var(--electric));
  transition: height 1.2s ease-out;
}
.line-chart { margin-top: 12px; width: 100%; height: 120px; }
.chart-card .small { margin-top: 8px; }



/* ========== CONTACT ========== */
.contact-grid { margin-top: 56px; margin-bottom: 24px; display: grid; grid-template-columns: 1fr 1.1fr; gap: 32px; }
@media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr; } }
.contact-list { margin-top: 24px; display: flex; flex-direction: column; gap: 14px; font-size: 14px; }
.contact-list li { display: flex; align-items: center; gap: 12px; }
.c-ico {
  width: 36px; height: 36px; border-radius: 10px;
  display: grid; place-items: center;
  background: rgba(255,255,255,0.04); border: 1px solid var(--border);
  color: var(--cyan);
}
.socials { margin-top: 32px; display: flex; gap: 12px; }
.social {
  width: 44px; height: 44px; border-radius: 12px;
  display: grid; place-items: center;
  background: var(--card); border: 1px solid var(--border);
  color: var(--muted);
  transition: color .2s, border-color .2s, box-shadow .2s;
}
.social:hover {
  color: var(--cyan);
  border-color: rgba(79,140,255,0.5);
  box-shadow: 0 0 24px rgba(0,212,255,0.35);
}

form.card label { display: block; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); margin-bottom: 16px; }
form.card input, form.card textarea {
  margin-top: 8px; width: 100%;
  padding: 12px 16px; border-radius: 12px;
  background: rgba(255,255,255,0.03);
  border: 1px solid var(--border);
  color: var(--fg); font: inherit; font-size: 14px; text-transform: none; letter-spacing: normal;
  outline: none; transition: border-color .2s, box-shadow .2s;
}
form.card input:focus, form.card textarea:focus {
  border-color: rgba(79,140,255,0.6);
  box-shadow: 0 0 0 3px rgba(79,140,255,0.2);
}
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
@media (max-width: 600px) { .form-row { grid-template-columns: 1fr; } }
form.card button { margin-top: 8px; }

/* ========== FOOTER ========== */
footer { border-top: 1px solid var(--border); margin-top: 40px; }
.footer-grid {
  padding: 48px 24px; display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 32px;
}
@media (max-width: 700px) { .footer-grid { grid-template-columns: 1fr; } }
.footer-list { margin-top: 12px; display: flex; flex-direction: column; gap: 8px; font-size: 14px; }
.footer-list a { color: rgba(232,236,247,0.8); transition: color .2s; }
.footer-list a:hover { color: var(--cyan); }
.footer-bar {
  padding: 20px 24px; border-top: 1px solid rgba(255,255,255,0.05);
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;
  font-size: 12px; color: var(--muted);
}

/* ========== Back to top ========== */
#backToTop {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4F8CFF, #00D4FF);
  border: none;
  color: #0B1020;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 15px rgba(0, 212, 255, 0.4);
  transition: transform 0.2s ease, opacity 0.3s ease;
  z-index: 99;
}

#backToTop:hover {
  transform: translateY(-4px) scale(1.08);
  box-shadow: 0 6px 20px rgba(0, 212, 255, 0.6);
}

.arrow-up {
  font-size: 22px;
  font-weight: bold;
  line-height: 1;
}
/* ========== Reveal on scroll ========== */
.reveal {
  opacity: 0; transform: translateY(24px);
  transition: opacity .7s ease, transform .7s ease;
}
.reveal.in { opacity: 1; transform: translateY(0); }

/* Floating Chatbot Layout */
.chatbot-container {
  position: fixed;
  bottom: 90px; /* Sits above the Back-To-Top button */
  right: 30px;
  z-index: 1000;
}

.chat-toggle-btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #00D4FF, #4F8CFF);
  border: none;
  font-size: 22px;
  color: #fff;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 212, 255, 0.4);
}

.chat-box {
  position: absolute;
  bottom: 60px;
  right: 0;
  width: 300px;
  height: 380px;
  background: #0d1322;
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
}

.chat-box.hidden {
  display: none;
}

.chat-header {
  background: rgba(255, 255, 255, 0.05);
  padding: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.chat-header button {
  background: none;
  border: none;
  color: #fff;
  font-size: 20px;
  cursor: pointer;
}

.chat-messages {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
}

.msg {
  padding: 8px 12px;
  border-radius: 8px;
  max-width: 80%;
}

.msg.bot {
  background: rgba(79, 140, 255, 0.2);
  align-self: flex-start;
  color: #e0e0e0;
}

.msg.user {
  background: #00D4FF;
  color: #000;
  align-self: flex-end;
  font-weight: 500;
}

.chat-input-area {
  display: flex;
  padding: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.chat-input-area input {
  flex: 1;
  padding: 8px;
  background: #080c14;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  color: #fff;
  outline: none;
}

.chat-input-area button {
  margin-left: 6px;
  padding: 8px 12px;
  background: #4F8CFF;
  border: none;
  border-radius: 6px;
  color: #fff;
  cursor: pointer;
}
