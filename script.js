/* ============================================================================
   THE ROYAL PEN PORTFOLIO
   Edit PROFILE below to personalize your name, handle, links, and email.
   ============================================================================ */

const PROFILE = {
  name: "Dev",
  fullName: "Dev Bansal",
  brand: "dev",
  email: "bansaldev2007@gmail.com",
  contactFormEmail: "appdevtrial2007@gmail.com",
  github: "https://github.com/Dev124421",
  linkedin: "https://www.linkedin.com/in/dev-bansal-726694378/",
  instagram: "https://www.instagram.com/devbansal_08/",
  year: 2026
};

const PROJECTS = [
  {
    id: "inkora",
    title: "Inkora",
    tag: "Android · Firebase",
    categories: ["android"],
    desc: "Native Kotlin publishing & blogging app built with Firebase Authentication, Cloud Firestore CRUD & Cloudinary media storage.",
    fullDesc:
      "Inkora is a full-stack Android writing and blogging platform built in native Kotlin. Users can authenticate securely, create, edit, browse, and delete posts in real time, and attach cover photos and avatars seamlessly.",
    highlights: [
      "Complete CRUD workflow backed by Cloud Firestore and Firebase Authentication.",
      "Media uploads (cover photos & profile avatars) powered by Cloudinary integration.",
      "Clean, distraction-free reading and publishing flow in native Android."
    ],
    stack: ["Kotlin", "Firebase Auth", "Cloud Firestore", "Cloudinary"],
    github: "https://github.com/Dev124421/Inkora",
    previewHtml: `
      <div class="mock mock-inkora">
        <span class="mock-badge">Inkora · Kotlin</span>
        <div class="mock-heading">Write, publish &amp;<br/>share stories.</div>
        <div class="mock-pills">
          <i>Auth</i><i>CRUD</i><i>Firestore</i><i>Media</i>
        </div>
      </div>
    `
  },
  {
    id: "smart-community",
    title: "Smart Community",
    tag: "Real-Time + AI",
    categories: ["android", "ai"],
    desc: "Real-time community chat platform with channels, DMs, invite links, React/Node/WebSockets & FastAPI AI-assisted moderation.",
    fullDesc:
      "A Discord-inspired real-time communication platform where users create or join communities with invite links, chat in channels, group chats, and DMs, share files, react, reply, and mention members—supported by an AI moderation service that flags toxic messages while keeping humans in the final loop.",
    highlights: [
      "Multi-stack platform combining a Kotlin mobile app, React web frontend, Node.js + WebSocket backend, and Python FastAPI ML service.",
      "Real-time channels, DMs, group chats, reactions, replies, mentions & file sharing.",
      "AI-powered toxicity flagging service with human-in-the-loop moderator review."
    ],
    stack: ["Kotlin", "JavaScript", "Node.js", "WebSockets", "Python", "FastAPI"],
    github: "https://github.com/Dev124421/smart-community",
    previewHtml: `
      <div class="mock mock-smart">
        <span class="mock-badge"># community · live</span>
        <div class="mock-chat-bubble">welcome via invite link!</div>
        <div class="mock-chat-bubble me">WebSocket synced ✓</div>
        <div class="mock-chat-bubble">AI mod: message cleared</div>
      </div>
    `
  },
  {
    id: "fittrack",
    title: "FitTrack",
    tag: "Web App",
    categories: ["web"],
    desc: "Multi-page fitness & productivity web app with a summary dashboard, water tracker, habit graphs, Pomodoro timer, tasks & sleep log.",
    fullDesc:
      "FitTrack is a clean, multi-page fitness and wellness tracker built with HTML5, CSS3, and modular Vanilla JavaScript. It combines daily overview metrics, habit tracking, task management, and sleep/wellness logging into one lightweight browser app.",
    highlights: [
      "4 focused pages: Home Dashboard, Tasks, Habits, and Wellness/Sleep tracker.",
      "Includes water tracker, habit graph, daily quote generator, and built-in Pomodoro timer.",
      "Zero external frameworks—hand-written HTML, CSS, and well-commented JavaScript (fit.js)."
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/Dev124421/FitTrack",
    previewHtml: `
      <div class="mock mock-fittrack">
        <span class="mock-badge">FitTrack · Dashboard</span>
        <div class="mock-bars">
          <span style="height:38%"></span><span style="height:64%"></span><span style="height:82%"></span>
          <span style="height:56%"></span><span style="height:94%"></span><span style="height:76%"></span>
          <span style="height:100%"></span>
        </div>
        <div class="mock-heading">Habits · Tasks · Sleep</div>
      </div>
    `
  },
  {
    id: "bmi-calculator",
    title: "BMI Calculator",
    tag: "Android Utility",
    categories: ["android"],
    desc: "Working Kotlin Android utility featuring an instant BMI calculator paired with a built-in currency converter.",
    fullDesc:
      "A practical native Kotlin Android app combining two everyday utilities in one lightweight package: an interactive Body Mass Index (BMI) calculator with instant classification and a fast currency converter.",
    highlights: [
      "Built natively in Kotlin with clean input handling and responsive layout.",
      "Instant BMI calculation alongside real-time result categorization.",
      "Bundled with a working currency converter inside the same app."
    ],
    stack: ["Kotlin", "Android", "XML"],
    github: "https://github.com/Dev124421/Dev_Kotlin_Task_2",
    previewHtml: `
      <div class="mock mock-bmi">
        <span class="mock-badge">Kotlin Utility</span>
        <div class="mock-bmi-gauge">
          <strong>22.4</strong>
          <span>Normal BMI</span>
        </div>
        <div class="mock-pills">
          <i>BMI Calc</i><i>Currency Converter</i>
        </div>
      </div>
    `
  }
];

/* ----------------------------------------------------------------------------
   1. Populate Profile Info & Project Cards
   ---------------------------------------------------------------------------- */

function applyProfile() {
  const brand = document.getElementById("nav-brand");
  if (brand) brand.innerHTML = `${PROFILE.brand}<span class="brand-dot">.</span>`;

  const heroName = document.getElementById("hero-name");
  if (heroName) heroName.textContent = PROFILE.name.toLowerCase();

  const aboutName = document.getElementById("about-name");
  if (aboutName) aboutName.textContent = PROFILE.fullName;

  const contactLabel = document.getElementById("contact-btn-label");
  if (contactLabel) contactLabel.textContent = `say hi to ${PROFILE.name.toLowerCase()}`;

  const footerCopy = document.getElementById("footer-copy");
  if (footerCopy) footerCopy.textContent = `© ${PROFILE.year} ${PROFILE.fullName} · built with HTML, CSS & JS`;

  const gh = document.getElementById("link-github");
  if (gh) gh.href = PROFILE.github;

  const li = document.getElementById("link-linkedin");
  if (li) li.href = PROFILE.linkedin;

  const ig = document.getElementById("link-instagram");
  if (ig) ig.href = PROFILE.instagram;
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("work-grid");
  if (!grid) return;

  const filtered = filter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.categories.includes(filter));

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card" data-project-id="${p.id}" role="button" tabindex="0">
        <div class="card-preview">${p.previewHtml}</div>
        <div class="card-meta">
          <h3 class="card-title">${p.title}</h3>
          <span class="card-tag">${p.tag}</span>
        </div>
        <p class="card-desc">${p.desc}</p>
        <div class="card-stack">
          ${p.stack.slice(0, 4).map((s) => `<span>${s}</span>`).join("")}
        </div>
        <div class="card-footer">
          <a href="${p.github}" class="card-repo-link" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>
          <span class="card-more">Details →</span>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-repo-link")) return;
      openProjectModal(card.dataset.projectId);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(card.dataset.projectId);
      }
    });
  });
}

/* ----------------------------------------------------------------------------
   2. Hero Pen-Writing Animation (Traces "portfolio" stroke by stroke)
   ---------------------------------------------------------------------------- */

const royalPenEl = document.getElementById("royal-pen");
const paperPage = document.getElementById("paper-page");

let introComplete = false;
let isDoodling = false;
let scrollThreadLength = 0;
let currentScrollDist = 0;
let targetScrollDist = 0;
let markItems = [];
let lastPenX = 0;
let lastPenY = 0;

function svgPointToPage(svg, x, y) {
  const pt = svg.createSVGPoint();
  pt.x = x;
  pt.y = y;
  const ctm = svg.getScreenCTM();
  if (!ctm) return { x: 0, y: 0 };
  const screenPt = pt.matrixTransform(ctm);
  const pageRect = paperPage.getBoundingClientRect();
  return {
    x: screenPt.x - pageRect.left,
    y: screenPt.y - pageRect.top
  };
}

function placePen(x, y, angleDeg = -52) {
  if (!royalPenEl) return;
  royalPenEl.classList.add("visible");
  royalPenEl.style.transform = `translate3d(${x}px, ${y - 22}px, 0) rotate(${angleDeg}deg)`;
}

function playHeroIntro() {
  const strokeIds = [
    "hw-p1", "hw-p2", "hw-o1", "hw-r", "hw-t1", "hw-f1",
    "hw-o2", "hw-l", "hw-i", "hw-o3", "hw-tbar", "hw-fbar", "hw-idot",
    "hw-tail-link"
  ];
  const heroSvg = document.getElementById("hero-word-svg");
  const strokes = strokeIds
    .map((id) => document.getElementById(id))
    .filter(Boolean)
    .map((el) => {
      const len = el.getTotalLength();
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
      return { el, len };
    });

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !heroSvg) {
    strokes.forEach((s) => (s.el.style.strokeDashoffset = "0"));
    revealHeroText();
    introComplete = true;
    buildScrollPath();
    updateScrollTarget();
    return;
  }

  document.getElementById("hero-intro")?.classList.add("visible");

  const totalLen = strokes.reduce((sum, s) => sum + s.len, 0);
  const duration = 2250;
  const start = performance.now();

  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    let remaining = eased * totalLen;
    let activePt = null;

    for (const s of strokes) {
      if (remaining >= s.len) {
        s.el.style.strokeDashoffset = "0";
        remaining -= s.len;
      } else if (remaining > 0) {
        s.el.style.strokeDashoffset = `${s.len - remaining}`;
        const p = s.el.getPointAtLength(remaining);
        activePt = svgPointToPage(heroSvg, p.x, p.y);
        remaining = 0;
      } else {
        s.el.style.strokeDashoffset = `${s.len}`;
      }
    }

    if (activePt && !isDoodling && window.scrollY < 40) {
      const vx = activePt.x - lastPenX;
      const tilt = Math.max(-14, Math.min(14, vx * 0.6));
      placePen(activePt.x, activePt.y, -54 + tilt);
      lastPenX = activePt.x;
      lastPenY = activePt.y;
    }

    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      revealHeroText();
      introComplete = true;
      buildScrollPath();
      updateScrollTarget();
    }
  }

  requestAnimationFrame(tick);
}

function revealHeroText() {
  document.getElementById("hero-intro")?.classList.add("visible");
  document.querySelector(".hero-tagline")?.classList.add("visible");
  document.querySelector(".hero-subcopy")?.classList.add("visible");
  document.querySelector(".hero-actions")?.classList.add("visible");
}

/* ----------------------------------------------------------------------------
   3. Continuous Scroll-Driven Ink Path (Recomputed from real DOM positions)
   ---------------------------------------------------------------------------- */

function elRectOnPage(el) {
  const r = el.getBoundingClientRect();
  const pr = paperPage.getBoundingClientRect();
  return {
    left: r.left - pr.left,
    right: r.right - pr.left,
    top: r.top - pr.top,
    bottom: r.bottom - pr.top,
    width: r.width,
    height: r.height,
    cx: r.left - pr.left + r.width / 2,
    cy: r.top - pr.top + r.height / 2
  };
}

function createMarkPath(svg, d, color = "#2a2c34", width = 1.6) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", color);
  path.setAttribute("stroke-width", width);
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  svg.appendChild(path);
  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length}`;
  path.style.strokeDashoffset = `${length}`;
  return { el: path, length };
}

function buildScrollPath() {
  const threadSvg = document.getElementById("ink-thread-svg");
  const threadPath = document.getElementById("ink-thread-path");
  const marksSvg = document.getElementById("ink-marks-svg");
  const heroSvg = document.getElementById("hero-word-svg");
  if (!threadSvg || !threadPath || !marksSvg || !heroSvg) return;

  const pageW = paperPage.scrollWidth;
  const pageH = paperPage.scrollHeight;
  threadSvg.setAttribute("viewBox", `0 0 ${pageW} ${pageH}`);
  marksSvg.setAttribute("viewBox", `0 0 ${pageW} ${pageH}`);
  marksSvg.innerHTML = "";
  markItems = [];

  const isMobile = window.innerWidth < 720;

  const start = svgPointToPage(heroSvg, 326, 232);
  const about = elRectOnPage(document.getElementById("about-heading"));
  const chips = elRectOnPage(document.getElementById("skill-chips"));
  const procHead = elRectOnPage(document.getElementById("process-heading"));
  const s1 = elRectOnPage(document.getElementById("step-num-1"));
  const s2 = elRectOnPage(document.getElementById("step-num-2"));
  const s3 = elRectOnPage(document.getElementById("step-num-3"));
  const s4 = elRectOnPage(document.getElementById("step-num-4"));
  const workHead = elRectOnPage(document.getElementById("work-heading"));
  const contactHead = elRectOnPage(document.getElementById("contact-heading"));
  const contactPill = elRectOnPage(document.getElementById("contact-pill"));
  const heartAnchor = elRectOnPage(document.getElementById("heart-anchor"));

  const dParts = [`M ${start.x.toFixed(1)} ${start.y.toFixed(1)}`];

  if (isMobile) {
    const mx = 18;
    dParts.push(
      `C ${start.x - 10} ${start.y + 90}, ${mx} ${about.top - 90}, ${mx} ${about.top + 30}`,
      `L ${mx} ${chips.bottom + 20}`,
      `C ${mx} ${procHead.top - 40}, ${s1.cx - 32} ${procHead.top - 10}, ${s1.cx - 30} ${s1.cy}`,
      `L ${mx} ${s4.cy + 140}`,
      `C ${mx} ${workHead.top - 40}, ${workHead.left + 10} ${workHead.top - 25}, ${workHead.left + 14} ${workHead.top + 8}`,
      `C ${mx} ${workHead.bottom + 40}, ${mx} ${contactHead.top - 60}, ${contactHead.left + 14} ${contactHead.cy}`,
      `C ${contactPill.left - 18} ${contactPill.cy}, ${contactPill.right + 18} ${contactPill.bottom + 14}, ${heartAnchor.cx} ${heartAnchor.cy}`
    );
  } else {
    const heroSweepY = start.y + 220;
    const aboutRightX = Math.min(pageW - 90, about.right + 120);
    const loopX = Math.max(52, about.left - 54);

    dParts.push(
      `C ${start.x - 95} ${start.y + 110}, ${start.x - 20} ${heroSweepY}, ${about.left + 160} ${about.top - 78}`,
      `C ${aboutRightX} ${about.top - 115}, ${aboutRightX} ${about.bottom + 18}, ${about.left + 110} ${chips.top - 26}`,
      `C ${about.left + 20} ${chips.top - 12}, ${loopX} ${chips.cy + 42}, ${loopX + 26} ${chips.bottom + 40}`,
      `C ${loopX + 46} ${chips.bottom + 36}, ${loopX + 54} ${chips.bottom + 6}, ${loopX + 28} ${chips.bottom + 10}`,
      `C ${loopX + 8} ${chips.bottom + 14}, ${loopX + 18} ${chips.bottom + 72}, ${procHead.left - 34} ${procHead.top + 28}`,
      `C ${procHead.left + 140} ${procHead.top - 52}, ${procHead.right + 40} ${procHead.bottom + 36}, ${s1.cx - 32} ${s1.cy - 28}`,
      `C ${s1.cx + 120} ${s1.cy + 85}, ${s2.cx - 190} ${s2.cy - 90}, ${s2.cx - 30} ${s2.cy - 12}`,
      `C ${s2.cx + 90} ${s2.cy + 110}, ${s3.cx + 150} ${s3.cy - 120}, ${s3.cx - 28} ${s3.cy + 8}`,
      `C ${s3.cx + 120} ${s3.cy + 110}, ${s4.cx - 210} ${s4.cy - 95}, ${s4.cx - 30} ${s4.cy + 6}`,
      `C ${s4.cx + 85} ${s4.cy + 130}, ${workHead.left - 90} ${workHead.top - 70}, ${workHead.left - 34} ${workHead.top + 26}`,
      `C ${workHead.left + 120} ${workHead.bottom + 18}, ${workHead.right + 80} ${workHead.bottom + 18}, ${pageW * 0.72} ${workHead.bottom + 36}`,
      `C ${pageW * 0.86} ${contactHead.top - 180}, ${pageW * 0.24} ${contactHead.top - 135}, ${contactHead.left - 34} ${contactHead.top + 66}`,
      `C ${contactHead.left - 62} ${contactHead.cy + 34}, ${contactPill.left - 110} ${contactPill.cy + 20}, ${contactPill.left - 12} ${contactPill.bottom + 20}`,
      `C ${contactPill.cx} ${contactPill.bottom + 30}, ${contactPill.right + 16} ${contactPill.bottom + 24}, ${contactPill.right + 16} ${contactPill.cy}`,
      `C ${contactPill.right + 16} ${contactPill.top - 22}, ${contactPill.right + 56} ${contactPill.top + 10}, ${heartAnchor.cx} ${heartAnchor.cy - 4}`
    );
  }

  threadPath.setAttribute("d", dParts.join(" "));
  scrollThreadLength = threadPath.getTotalLength();
  threadPath.style.strokeDasharray = `${scrollThreadLength}`;
  threadPath.style.strokeDashoffset = `${Math.max(0, scrollThreadLength - currentScrollDist)}`;

  [s1, s2, s3, s4].forEach((s) => {
    const r = 28;
    const circleD = `M ${s.cx - r} ${s.cy - 4} C ${s.cx - r} ${s.cy - r - 5}, ${s.cx + r + 2} ${s.cy - r - 2}, ${s.cx + r + 1} ${s.cy + 1} C ${s.cx + r} ${s.cy + r + 4}, ${s.cx - r + 2} ${s.cy + r + 5}, ${s.cx - r + 2} ${s.cy + 2}`;
    const item = createMarkPath(marksSvg, circleD, "#2a2c34", 1.55);
    markItems.push({ ...item, triggerY: s.cy });
  });

  document.querySelectorAll(".project-card").forEach((card) => {
    const cr = elRectOnPage(card);
    const x = cr.right - 22;
    const y = cr.top + 6;
    const checkD = `M ${x - 8} ${y - 2} L ${x - 1} ${y + 9} L ${x + 14} ${y - 16}`;
    const item = createMarkPath(marksSvg, checkD, "#1b2b8a", 2.1);
    markItems.push({ ...item, triggerY: cr.top + 40 });
  });

  const hx = heartAnchor.cx;
  const hy = heartAnchor.cy;
  const heartD = `M ${hx} ${hy + 12} C ${hx - 18} ${hy + 1}, ${hx - 16} ${hy - 15}, ${hx - 4} ${hy - 12} C ${hx - 1} ${hy - 11}, ${hx} ${hy - 7}, ${hx} ${hy - 5} C ${hx} ${hy - 7}, ${hx + 1} ${hy - 11}, ${hx + 4} ${hy - 12} C ${hx + 16} ${hy - 15}, ${hx + 18} ${hy + 1}, ${hx} ${hy + 12} Z`;
  const heartItem = createMarkPath(marksSvg, heartD, "#1b2b8a", 2.0);
  markItems.push({ ...heartItem, triggerY: hy - 12, isFinalHeart: true });
}

function updateScrollTarget() {
  const scrollY = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.max(0, Math.min(1, scrollY / maxScroll));

  if (scrollY < 24) {
    targetScrollDist = 0;
  } else {
    targetScrollDist = Math.min(scrollThreadLength, Math.pow(progress, 0.96) * scrollThreadLength);
  }

  document.getElementById("site-nav")?.classList.toggle("scrolled", scrollY > 40);

  const sections = ["about", "skills", "work", "contact"];
  let active = "";
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.48) {
      active = id;
    }
  }
  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${active}`);
  });
}

function animateScrollPen() {
  const threadPath = document.getElementById("ink-thread-path");

  if (introComplete && scrollThreadLength > 0 && threadPath) {
    const delta = targetScrollDist - currentScrollDist;
    currentScrollDist += delta * 0.14;
    if (Math.abs(delta) < 0.2) currentScrollDist = targetScrollDist;

    threadPath.style.strokeDashoffset = `${Math.max(0, scrollThreadLength - currentScrollDist)}`;

    if (!isDoodling && window.scrollY >= 24) {
      const pt = threadPath.getPointAtLength(currentScrollDist);
      const ahead = threadPath.getPointAtLength(Math.min(scrollThreadLength, currentScrollDist + 8));
      const dx = ahead.x - pt.x;
      const tilt = Math.max(-14, Math.min(14, dx * 1.1));
      placePen(pt.x, pt.y, -52 + tilt);
    } else if (!isDoodling && window.scrollY < 24) {
      const heroSvg = document.getElementById("hero-word-svg");
      if (heroSvg) {
        const restPt = svgPointToPage(heroSvg, 326, 232);
        placePen(restPt.x, restPt.y, -54);
      }
    }

    const revealLineY = window.scrollY + window.innerHeight * 0.72;
    const isNearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 60;
    for (const m of markItems) {
      const shouldShow = m.isFinalHeart
        ? currentScrollDist >= scrollThreadLength * 0.94 || isNearBottom
        : revealLineY >= m.triggerY;
      const targetOffset = shouldShow ? 0 : m.length;
      const cur = parseFloat(m.el.style.strokeDashoffset || m.length);
      const next = cur + (targetOffset - cur) * 0.14;
      m.el.style.strokeDashoffset = `${Math.abs(next - targetOffset) < 0.5 ? targetOffset : next}`;
    }
  }

  requestAnimationFrame(animateScrollPen);
}

/* ----------------------------------------------------------------------------
   4. Reveal-on-Scroll Handwritten Headings
   ---------------------------------------------------------------------------- */

function initInkReveals() {
  const headings = document.querySelectorAll(".reveal-ink");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("inked");
        } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
          entry.target.classList.remove("inked");
        }
      });
    },
    { threshold: 0.25 }
  );
  headings.forEach((h) => io.observe(h));
}

/* ----------------------------------------------------------------------------
   5. Interactive Freehand Royal-Blue Doodle Canvas in Hero
   ---------------------------------------------------------------------------- */

function initDoodleCanvas() {
  const canvas = document.getElementById("doodle-canvas");
  const hero = document.getElementById("hero");
  const clearBtn = document.getElementById("clear-doodle-btn");
  if (!canvas || !hero) return;

  const ctx = canvas.getContext("2d");
  let lastX = 0;
  let lastY = 0;
  let hasInk = false;

  function resizeCanvas() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const prev = hasInk ? canvas.toDataURL() : null;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#1b2b8a";
    if (prev) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, rect.width, rect.height);
      img.src = prev;
    }
  }

  function pointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function startDraw(e) {
    if (e.target.closest("button, a")) return;
    isDoodling = true;
    const p = pointerPos(e);
    lastX = p.x;
    lastY = p.y;
    canvas.setPointerCapture?.(e.pointerId);
    ctx.beginPath();
    ctx.fillStyle = "#1b2b8a";
    ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
    ctx.fill();
    placePen(p.x, p.y, -50);
    if (!hasInk) {
      hasInk = true;
      if (clearBtn) clearBtn.hidden = false;
    }
  }

  function moveDraw(e) {
    if (!isDoodling) return;
    const p = pointerPos(e);
    const dist = Math.hypot(p.x - lastX, p.y - lastY);
    ctx.strokeStyle = "#1b2b8a";
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = Math.max(1.5, Math.min(3.4, 3.2 - dist * 0.04));
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();

    const tilt = Math.max(-16, Math.min(16, (p.x - lastX) * 0.9));
    placePen(p.x, p.y, -50 + tilt);
    lastX = p.x;
    lastY = p.y;
  }

  function endDraw() {
    if (!isDoodling) return;
    isDoodling = false;
  }

  canvas.addEventListener("pointerdown", startDraw);
  canvas.addEventListener("pointermove", moveDraw);
  window.addEventListener("pointerup", endDraw);
  window.addEventListener("pointercancel", endDraw);

  clearBtn?.addEventListener("click", () => {
    const rect = hero.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    hasInk = false;
    clearBtn.hidden = true;
    showToast("Paper wiped clean.");
  });

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
}

/* ----------------------------------------------------------------------------
   6. Modals, Filters, Email Copy & Toast
   ---------------------------------------------------------------------------- */

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function openProjectModal(projectId) {
  const p = PROJECTS.find((item) => item.id === projectId);
  if (!p) return;

  document.getElementById("modal-preview").innerHTML = p.previewHtml;
  document.getElementById("modal-category").textContent = p.tag.toUpperCase();
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-tagline").textContent = p.desc;
  document.getElementById("modal-desc").textContent = p.fullDesc;
  document.getElementById("modal-highlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
  document.getElementById("modal-stack").innerHTML = p.stack.map((s) => `<span class="chip">${s}</span>`).join("");
  document.getElementById("modal-github").href = p.github;

  document.getElementById("project-modal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  document.getElementById("project-modal").hidden = true;
  document.getElementById("contact-modal").hidden = true;
  document.body.style.overflow = "";
}

function copyEmail() {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(PROFILE.email).then(
      () => showToast(`Copied ${PROFILE.email}`),
      () => showToast(`Email: ${PROFILE.email}`)
    );
  } else {
    showToast(`Email: ${PROFILE.email}`);
  }
}

function initUIControls() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
      requestAnimationFrame(() => {
        buildScrollPath();
        updateScrollTarget();
      });
    });
  });

  document.querySelectorAll("[data-open-contact]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("contact-modal").hidden = false;
      document.body.style.overflow = "hidden";
    });
  });
  document.getElementById("modal-close")?.addEventListener("click", closeAllModals);
  document.querySelectorAll("[data-close-modal], [data-close-contact]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  document.getElementById("copy-email-btn")?.addEventListener("click", copyEmail);
  document.getElementById("modal-copy-email")?.addEventListener("click", copyEmail);

  document.getElementById("contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent(`Portfolio note from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${PROFILE.contactFormEmail}?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
    form.reset();
    closeAllModals();
  });
}

/* ----------------------------------------------------------------------------
   Boot Sequence
   ---------------------------------------------------------------------------- */

window.addEventListener("DOMContentLoaded", () => {
  applyProfile();
  renderProjects("all");
  initUIControls();
  initDoodleCanvas();
  initInkReveals();

  window.addEventListener("scroll", updateScrollTarget, { passive: true });
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildScrollPath();
      updateScrollTarget();
    }, 120);
  });

  const start = () => {
    playHeroIntro();
    requestAnimationFrame(animateScrollPen);
  };
  if (document.fonts?.ready) {
    document.fonts.ready.then(start);
  } else {
    setTimeout(start, 200);
  }
});
