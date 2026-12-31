const PROJECTS = [
  {
    id: 0,
    name: "FRESHMART",
    category: "WEB",
    domainLabel: "FULL-STACK • POS • SECURITY",
    subtitle: "Grocery Storefront & POS System",
    status: "LIVE",
    description:
      "Full-stack e-commerce storefront and point-of-sale (POS) system with real-time inventory tracking across 100+ simulated product SKUs, Razorpay payment integration, parameterized PostgreSQL/Supabase queries, and CSP headers reducing manual stock-reconciliation steps by 40%.",
    stack: [
      "Python",
      "Flask",
      "JavaScript",
      "PostgreSQL",
      "Supabase",
      "Razorpay",
      "REST APIs",
      "Parameterized Queries",
      "CSP",
      "XSS/SQLi Hardening",
      "Vercel"
    ],
    liveUrl: "https://retailer-website.vercel.app/",
    githubUrl: "https://github.com/Dhanuxh266/Retailer_Website",
    githubLabel: "GITHUB REPOSITORY ↗"
  },
  {
    id: 1,
    name: "GYM AUTOMATION",
    category: "WEB",
    domainLabel: "FULL-STACK • AUTOMATION • RBAC",
    subtitle: "IronPulse — QR Attendance & Membership Lifecycle Platform",
    status: "LIVE",
    description:
      "Full-stack gym management platform featuring automated QR-code attendance check-ins and membership lifecycle tracking for 100+ member records with zero manual logbook errors, secured with password-hashed role-based access control and session validation backed by PostgreSQL/Supabase.",
    stack: [
      "Python",
      "Flask",
      "PostgreSQL",
      "Supabase",
      "JavaScript",
      "HTML5",
      "CSS3",
      "QR Attendance",
      "RBAC",
      "Password Hashing",
      "Session Validation",
      "Vercel"
    ],
    liveUrl: "https://ironpulse-gym-fitness.vercel.app/",
    githubUrl: "https://github.com/Dhanuxh266/gym_pulse_setup",
    githubLabel: "GITHUB REPOSITORY ↗"
  },
  {
    id: 2,
    name: "MEGHDRISHTI",
    category: "AI",
    domainLabel: "WEB • AI/ML • FLASK",
    subtitle: "AI-Powered Panchayat-Level Weather Intelligence & Early Warning System",
    status: "LIVE",
    description:
      "Delivers localized weather intelligence and early warning insights at the panchayat level by combining Flask backend services, interactive Leaflet/OpenStreetMap visualizations, and machine learning risk analytics.",
    stack: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Random Forest",
      "XGBoost",
      "Leaflet",
      "OpenStreetMap",
      "REST APIs",
      "PostgreSQL/SQLite",
      "Vercel"
    ],
    liveUrl: "https://meghdrishti-nine.vercel.app",
    githubUrl: "https://github.com/DHANUXH266"
  },
  {
    id: 3,
    name: "BLUSH AND BUFF",
    category: "WEB",
    domainLabel: "FRONTEND • UI/UX • SECURITY",
    subtitle: "Responsive Beauty Service Web Platform",
    status: "LIVE",
    description:
      "Responsive web platform crafted with clean UI/UX, client-side validation, Content Security Policy (CSP) and web security practices, and direct WhatsApp integration.",
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Web Design",
      "UI/UX",
      "Client-Side Validation",
      "CSP",
      "Web Security",
      "WhatsApp Integration",
      "Vercel",
      "Git"
    ],
    liveUrl: "https://blush-and-buff.vercel.app/",
    githubUrl: "https://github.com/DHANUXH266"
  },
  {
    id: 4,
    name: "SMARTPROCTOR",
    category: "AI",
    domainLabel: "COMPUTER VISION • PYTHON",
    subtitle: "AI-Based Exam Monitoring System",
    status: "BUILD",
    description:
      "Real-time exam monitoring system using computer vision and object detection pipelines to assist with proctoring workflows through a desktop PyQt6 interface.",
    stack: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "YOLOv8",
      "Ultralytics",
      "PyQt6",
      "NumPy",
      "Computer Vision",
      "Object Detection"
    ],
    liveUrl: "",
    fallbackBadge: "DESKTOP / LOCAL PYTHON APP",
    githubUrl: "https://github.com/DHANUXH266"
  }
];

const APPROACH_NOTES = [
  "RESPONSIVE & CLEAR UI: Building clean, mobile-friendly interfaces in HTML, CSS, JavaScript, and Flask that prioritize readability and fast interactions.",
  "DATA & ML PIPELINES: Pairing structured SQL/SQLAlchemy data layers with Scikit-learn, Random Forest, XGBoost, and OpenCV/MediaPipe/YOLOv8.",
  "DEFENSIVE WEB SECURITY: Applying input validation, Content Security Policy (CSP), secure headers, password hashing, and role-based access control.",
  "MENTORING & CLARITY: Drawing on 4+ years of teaching experience to document systems clearly, debug methodically, and communicate with teams."
];

let activeProjectId = 0;
let activeFilter = "ALL";

const workIndexList = document.getElementById("workIndexList");
const inspectorIndex = document.getElementById("inspectorIndex");
const inspectorDomain = document.getElementById("inspectorDomain");
const inspectorTitle = document.getElementById("inspectorTitle");
const inspectorSubtitle = document.getElementById("inspectorSubtitle");
const inspectorDesc = document.getElementById("inspectorDesc");
const inspectorStack = document.getElementById("inspectorStack");
const inspectorActions = document.getElementById("inspectorActions");

function isSafeExternalUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  try {
    const parsed = new URL(rawUrl, window.location.origin);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function createExternalLink(href, label) {
  const link = document.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "action-link";
  link.textContent = label;
  return link;
}

function formatProjectIndex(project) {
  const position = PROJECTS.findIndex((p) => p.id === project.id) + 1;
  const current = String(Math.max(position, 1)).padStart(2, "0");
  const total = String(PROJECTS.length).padStart(2, "0");
  return `PROJECT ${current} / ${total}`;
}

function renderInspector(project) {
  if (!project) return;

  inspectorIndex.textContent = formatProjectIndex(project);
  inspectorDomain.textContent = project.domainLabel;
  inspectorTitle.textContent = project.name;
  inspectorSubtitle.textContent = project.subtitle;
  inspectorDesc.textContent = project.description;

  inspectorStack.replaceChildren();
  project.stack.forEach((tech) => {
    const chip = document.createElement("span");
    chip.className = "stack-chip";
    chip.textContent = tech;
    inspectorStack.appendChild(chip);
  });

  inspectorActions.replaceChildren();
  if (isSafeExternalUrl(project.liveUrl)) {
    inspectorActions.appendChild(createExternalLink(project.liveUrl, "VISIT LIVE DEPLOYMENT ↗"));
  } else {
    const buildBadge = document.createElement("span");
    buildBadge.className = "stack-chip";
    buildBadge.textContent = project.fallbackBadge || "LOCAL / IN-PROGRESS BUILD";
    inspectorActions.appendChild(buildBadge);
  }

  if (isSafeExternalUrl(project.githubUrl)) {
    inspectorActions.appendChild(
      createExternalLink(project.githubUrl, project.githubLabel || "GITHUB @DHANUXH266 ↗")
    );
  }
}

function renderWorkTable() {
  const filtered =
    activeFilter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  if (!filtered.some((p) => p.id === activeProjectId) && filtered.length > 0) {
    activeProjectId = filtered[0].id;
  }

  workIndexList.replaceChildren();

  filtered.forEach((project) => {
    const li = document.createElement("li");
    li.className = project.id === activeProjectId ? "work-row active" : "work-row";
    li.dataset.id = String(project.id);
    li.tabIndex = 0;
    li.setAttribute("role", "button");

    const nameSpan = document.createElement("span");
    nameSpan.className = "work-row-name";
    nameSpan.textContent = project.name;

    const metaSpan = document.createElement("span");
    metaSpan.className = "work-row-meta";
    metaSpan.textContent = project.domainLabel;

    const statusSpan = document.createElement("span");
    statusSpan.className = "work-row-status";
    statusSpan.textContent = project.status;

    li.append(nameSpan, metaSpan, statusSpan);

    const selectRow = () => {
      activeProjectId = project.id;
      const selected = PROJECTS.find((p) => p.id === activeProjectId);
      if (selected) {
        renderInspector(selected);
        renderWorkTable();
      }
    };

    li.addEventListener("click", selectRow);
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectRow();
      }
    });

    workIndexList.appendChild(li);
  });

  const current = PROJECTS.find((p) => p.id === activeProjectId) || filtered[0];
  if (current) {
    renderInspector(current);
  }
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter || "ALL";
    renderWorkTable();
  });
});

document.querySelectorAll(".preview-card[data-select-project]").forEach((card) => {
  const triggerSelect = () => {
    activeProjectId = Number(card.dataset.selectProject);
    activeFilter = "ALL";
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === "ALL");
    });
    renderWorkTable();
    const workEl = document.getElementById("work");
    if (workEl) {
      workEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  card.addEventListener("click", triggerSelect);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerSelect();
    }
  });
});

const processDetailBar = document.getElementById("processDetailBar");
const processCards = document.querySelectorAll(".process-card");

processCards.forEach((card) => {
  const selectPillar = () => {
    const idx = Number(card.dataset.pillar);
    processCards.forEach((c) => {
      const isSelected = c === card;
      c.classList.toggle("is-selected", isSelected);
      c.setAttribute("aria-pressed", String(isSelected));
    });
    if (processDetailBar) {
      processDetailBar.textContent = APPROACH_NOTES[idx] || "";
    }
  };

  card.addEventListener("click", selectPillar);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectPillar();
    }
  });
});

const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyStatus = document.getElementById("copyStatus");
if (copyEmailBtn && copyStatus) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "";
    try {
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = "COPIED TO CLIPBOARD";
    } catch {
      copyStatus.textContent = email;
    }
    setTimeout(() => {
      copyStatus.textContent = "";
    }, 2500);
  });
}

renderWorkTable();

/* =========================================================
   SKILLS ACCORDION (DESKTOP HOVER + MOBILE TAP + BLUR)
   ========================================================= */
const skillsAccordion = document.getElementById("skillsAccordion");

if (skillsAccordion) {
  const skillRows = Array.from(skillsAccordion.querySelectorAll(".skill-row"));
  let hoveredSkillIdx = null;
  let pinnedSkillIdx = null;
  let lastPointerType = "";

  function syncSkillsAccordion() {
    const activeIdx = hoveredSkillIdx !== null ? hoveredSkillIdx : pinnedSkillIdx;
    skillsAccordion.classList.toggle("has-active", activeIdx !== null);

    skillRows.forEach((row, idx) => {
      const isActive = idx === activeIdx;
      row.classList.toggle("is-active", isActive);
      const trigger = row.querySelector(".skill-trigger");
      if (trigger) {
        trigger.setAttribute("aria-expanded", String(isActive));
      }
    });
  }

  skillRows.forEach((row, idx) => {
    const trigger = row.querySelector(".skill-trigger");
    if (!trigger) return;

    row.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      hoveredSkillIdx = idx;
      syncSkillsAccordion();
    });

    row.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      if (hoveredSkillIdx === idx) {
        hoveredSkillIdx = null;
        syncSkillsAccordion();
      }
    });

    trigger.addEventListener("pointerdown", (e) => {
      lastPointerType = e.pointerType || "";
    });

    trigger.addEventListener("click", () => {
      if (lastPointerType === "mouse") {
        if (pinnedSkillIdx === idx) {
          pinnedSkillIdx = null;
          hoveredSkillIdx = null;
        } else {
          pinnedSkillIdx = idx;
        }
      } else {
        pinnedSkillIdx = pinnedSkillIdx === idx ? null : idx;
        hoveredSkillIdx = null;
      }

      lastPointerType = "";
      syncSkillsAccordion();
    });
  });

  skillsAccordion.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
    if (hoveredSkillIdx !== null) {
      hoveredSkillIdx = null;
      syncSkillsAccordion();
    }
  });

  document.addEventListener("click", (e) => {
    if (pinnedSkillIdx !== null && !skillsAccordion.contains(e.target)) {
      pinnedSkillIdx = null;
      hoveredSkillIdx = null;
      syncSkillsAccordion();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && (pinnedSkillIdx !== null || hoveredSkillIdx !== null)) {
      pinnedSkillIdx = null;
      hoveredSkillIdx = null;
      syncSkillsAccordion();
    }
  });
}

/* =========================================================
   HEADER SCROLL STATE & MOBILE MENU DRAWER
   ========================================================= */
const siteHeader = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.querySelectorAll(".desktop-nav .nav-link[data-section]");
const trackedSections = Array.from(navLinks)
  .map((link) => document.getElementById(link.dataset.section))
  .filter(Boolean);

function updateSiteHeader() {
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", window.scrollY > 36);
  }

  const scrollMarker = window.scrollY + window.innerHeight * 0.32;
  let currentId = "";

  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollMarker) {
      currentId = sec.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === currentId);
  });
}

function setMobileMenuState(open) {
  if (!menuToggle || !mobileMenu) return;
  mobileMenu.classList.toggle("open", open);
  menuToggle.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  mobileMenu.setAttribute("aria-hidden", String(!open));
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("open");
    setMobileMenuState(!isOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuState(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
      setMobileMenuState(false);
    }
  });
}

window.addEventListener("scroll", updateSiteHeader, { passive: true });
updateSiteHeader();
