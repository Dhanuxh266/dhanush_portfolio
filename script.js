const PROJECTS = [
  {
    id: 0,
    name: "FRESHMART",
    category: "WEB",
    domainLabel: "FULL-STACK • POS • SECURITY",
    subtitle: "Grocery Storefront & POS System",
    status: "LIVE",
    metricValue: "100+ SKUS",
    metricNote: "40% FEWER RECONCILIATION STEPS",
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
    metricValue: "50% FASTER",
    metricNote: "ZERO LOGBOOK ERRORS • 100+ MEMBERS",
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
    metricValue: "1,000+ RECORDS",
    metricNote: "SUB-SECOND RISK FORECASTING",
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
    metricValue: "CSP HARDENED",
    metricNote: "DIRECT WHATSAPP BOOKING FLOW",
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
    metricValue: "REAL-TIME CV",
    metricNote: "YOLOV8 + MEDIAPIPE PROCTORING",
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

let activeProjectId = 0;
let activeFilter = "ALL";
let inspectorScrollTimer = null;
let inspectorFrameId = null;
let programmaticScrollUntil = 0;

const workCountEl = document.getElementById("workCount");
const workInspector = document.getElementById("workInspector");
const inspectorInner = document.getElementById("inspectorInner");
const workIndexList = document.getElementById("workIndexList");
const inspectorIndex = document.getElementById("inspectorIndex");
const inspectorStatus = document.getElementById("inspectorStatus");
const inspectorDomain = document.getElementById("inspectorDomain");
const inspectorTitle = document.getElementById("inspectorTitle");
const inspectorSubtitle = document.getElementById("inspectorSubtitle");
const inspectorHighlight = document.getElementById("inspectorHighlight");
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

function createExternalLink(href, label, isPrimary = false) {
  const link = document.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = isPrimary ? "action-link action-primary" : "action-link";
  link.textContent = label;
  return link;
}

function formatProjectIndex(project) {
  const position = PROJECTS.findIndex((p) => p.id === project.id) + 1;
  const current = String(Math.max(position, 1)).padStart(2, "0");
  const total = String(PROJECTS.length).padStart(2, "0");
  return `PROJECT ${current} / ${total}`;
}

function triggerInspectorReveal() {
  if (!inspectorInner) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  if (inspectorFrameId !== null) {
    cancelAnimationFrame(inspectorFrameId);
    inspectorFrameId = null;
  }
  inspectorInner.classList.add("is-entering");
  void inspectorInner.offsetWidth;
  inspectorFrameId = requestAnimationFrame(() => {
    inspectorInner.classList.remove("is-entering");
    inspectorFrameId = null;
  });
}

function renderInspector(project, animate = false) {
  if (!project) return;

  inspectorIndex.textContent = formatProjectIndex(project);
  if (inspectorStatus) {
    const isLive = project.status === "LIVE";
    inspectorStatus.textContent = isLive ? "● LIVE" : "○ BUILD";
    inspectorStatus.classList.toggle("is-live", isLive);
  }
  inspectorDomain.textContent = project.domainLabel;
  inspectorTitle.textContent = project.name;
  inspectorSubtitle.textContent = project.subtitle;

  if (inspectorHighlight) {
    inspectorHighlight.replaceChildren();
    const valSpan = document.createElement("span");
    valSpan.className = "highlight-value";
    valSpan.textContent = project.metricValue || project.status;
    const noteSpan = document.createElement("span");
    noteSpan.className = "highlight-note";
    noteSpan.textContent = project.metricNote || project.domainLabel;
    inspectorHighlight.append(valSpan, noteSpan);
  }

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
    inspectorActions.appendChild(createExternalLink(project.liveUrl, "VISIT LIVE DEPLOYMENT ↗", true));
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

  if (animate) {
    triggerInspectorReveal();
  }
}

function renderWorkTable(animateInspector = false) {
  const filtered =
    activeFilter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  if (workCountEl) {
    const padded = String(filtered.length).padStart(2, "0");
    workCountEl.textContent = `${padded} PROJECT${filtered.length === 1 ? "" : "S"}`;
  }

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

    const numSpan = document.createElement("span");
    numSpan.className = "work-row-num";
    const numPos = PROJECTS.findIndex((p) => p.id === project.id) + 1;
    numSpan.textContent = String(Math.max(numPos, 1)).padStart(2, "0");

    const bodyDiv = document.createElement("div");
    bodyDiv.className = "work-row-body";

    const nameSpan = document.createElement("span");
    nameSpan.className = "work-row-name";
    nameSpan.textContent = project.name;

    const metaSpan = document.createElement("span");
    metaSpan.className = "work-row-meta";
    metaSpan.textContent = `${project.subtitle} • ${project.domainLabel}`;

    bodyDiv.append(nameSpan, metaSpan);

    const endDiv = document.createElement("div");
    endDiv.className = "work-row-end";

    const statusSpan = document.createElement("span");
    const isLive = project.status === "LIVE";
    statusSpan.className = isLive ? "work-row-status is-live" : "work-row-status";
    statusSpan.textContent = isLive ? "● LIVE" : "○ BUILD";

    const arrowSpan = document.createElement("span");
    arrowSpan.className = "work-row-arrow";
    arrowSpan.setAttribute("aria-hidden", "true");
    arrowSpan.textContent = "↗";

    endDiv.append(statusSpan, arrowSpan);
    li.append(numSpan, bodyDiv, endDiv);

    const selectRow = () => {
      activeProjectId = project.id;
      workIndexList.querySelectorAll(".work-row").forEach((row) => {
        row.classList.toggle("active", Number(row.dataset.id) === activeProjectId);
      });

      const isStackedMobile = workInspector && window.innerWidth <= 1024;
      if (isStackedMobile) {
        const rect = workInspector.getBoundingClientRect();
        const needsScroll = rect.top < 56 || rect.top > window.innerHeight * 0.48;
        if (needsScroll) {
          const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          const targetTop = Math.max(0, window.scrollY + rect.top - 72);
          programmaticScrollUntil = Date.now() + 700;
          lastScrollY = targetTop;
          if (inspectorScrollTimer !== null) {
            clearTimeout(inspectorScrollTimer);
          }
          renderInspector(project, false);
          if (inspectorInner && !reduceMotion) {
            inspectorInner.classList.add("is-entering");
          }
          window.scrollTo({
            top: targetTop,
            behavior: reduceMotion ? "auto" : "smooth"
          });
          inspectorScrollTimer = setTimeout(
            () => {
              if (inspectorInner) {
                inspectorInner.classList.remove("is-entering");
              }
              inspectorScrollTimer = null;
            },
            reduceMotion ? 0 : 280
          );
          return;
        }
      }

      renderInspector(project, true);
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
    renderInspector(current, animateInspector);
  }
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter || "ALL";
    renderWorkTable(true);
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
   HOVER + TAP BLUR-REVEAL CONTROLLER (SKILLS & WORKFLOW)
   ========================================================= */
function initBlurRevealGroup(container, itemSelector, triggerSelector) {
  if (!container) return;

  const items = Array.from(container.querySelectorAll(itemSelector));
  let hoveredIdx = null;
  let pinnedIdx = null;
  let lastPointerType = "";

  function syncState() {
    const activeIdx = hoveredIdx !== null ? hoveredIdx : pinnedIdx;
    container.classList.toggle("has-active", activeIdx !== null);

    items.forEach((item, idx) => {
      const isActive = idx === activeIdx;
      item.classList.toggle("is-active", isActive);
      const trigger = item.querySelector(triggerSelector);
      if (trigger) {
        trigger.setAttribute("aria-expanded", String(isActive));
      }
    });
  }

  items.forEach((item, idx) => {
    const trigger = item.querySelector(triggerSelector);
    if (!trigger) return;

    item.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      hoveredIdx = idx;
      syncState();
    });

    item.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      if (hoveredIdx === idx) {
        hoveredIdx = null;
        syncState();
      }
    });

    trigger.addEventListener("pointerdown", (e) => {
      lastPointerType = e.pointerType || "";
    });

    trigger.addEventListener("click", () => {
      if (lastPointerType === "mouse") {
        if (pinnedIdx === idx) {
          pinnedIdx = null;
          hoveredIdx = null;
        } else {
          pinnedIdx = idx;
        }
      } else {
        pinnedIdx = pinnedIdx === idx ? null : idx;
        hoveredIdx = null;
      }

      lastPointerType = "";
      syncState();
    });
  });

  container.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
    if (hoveredIdx !== null) {
      hoveredIdx = null;
      syncState();
    }
  });

  document.addEventListener("click", (e) => {
    if (pinnedIdx !== null && !container.contains(e.target)) {
      pinnedIdx = null;
      hoveredIdx = null;
      syncState();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && (pinnedIdx !== null || hoveredIdx !== null)) {
      pinnedIdx = null;
      hoveredIdx = null;
      syncState();
    }
  });
}

initBlurRevealGroup(document.getElementById("skillsAccordion"), ".skill-row", ".skill-trigger");
initBlurRevealGroup(document.getElementById("workflowTrack"), ".workflow-step", ".workflow-trigger");

/* =========================================================
   HEADER SCROLL STATE & MOBILE MENU DRAWER
   ========================================================= */
const siteHeader = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.querySelectorAll(".desktop-nav .nav-link[data-section]");
const mobileNavLinks = document.querySelectorAll(".mobile-menu .mobile-nav-link[data-section]");
const aboutEl = document.getElementById("about");
const footerEl = document.getElementById("contact");
const footerThanksEl = footerEl ? footerEl.querySelector(".footer-thanks") : null;
const trackedSections = Array.from(navLinks)
  .map((link) => document.getElementById(link.dataset.section))
  .filter(Boolean);

let lastScrollY = window.scrollY;
let headerHideTimer = null;
let headerIslandTimer = null;
let headerDropTimer = null;
let mobileHoldTimer = null;
let mobileHoldUntil = 0;
let headerDirection = "top";

function clearHeaderTimers() {
  if (headerHideTimer !== null) {
    clearTimeout(headerHideTimer);
    headerHideTimer = null;
  }
  if (headerIslandTimer !== null) {
    clearTimeout(headerIslandTimer);
    headerIslandTimer = null;
  }
  if (mobileHoldTimer !== null) {
    clearTimeout(mobileHoldTimer);
    mobileHoldTimer = null;
  }
}

function triggerPillDropAnimation() {
  if (!siteHeader) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;
  siteHeader.classList.remove("is-dropping");
  void siteHeader.offsetWidth;
  siteHeader.classList.add("is-dropping");
  if (headerDropTimer !== null) {
    clearTimeout(headerDropTimer);
  }
  headerDropTimer = setTimeout(() => {
    siteHeader.classList.remove("is-dropping");
    headerDropTimer = null;
  }, 580);
}

function scheduleScrollDownVanish(immediateCircle = false) {
  if (!siteHeader) return;
  clearHeaderTimers();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    siteHeader.classList.remove("is-compact", "is-dropping");
    siteHeader.classList.add("is-island", "is-hidden");
    return;
  }

  const circleDelay = immediateCircle ? 0 : 620;
  const vanishDelay = circleDelay + 380;

  if (immediateCircle) {
    siteHeader.classList.remove("is-compact", "is-dropping");
    siteHeader.classList.add("is-island");
  } else {
    headerIslandTimer = setTimeout(() => {
      siteHeader.classList.remove("is-compact", "is-dropping");
      siteHeader.classList.add("is-island");
      headerIslandTimer = null;
    }, circleDelay);
  }

  headerHideTimer = setTimeout(() => {
    siteHeader.classList.add("is-hidden");
    headerHideTimer = null;
  }, vanishDelay);
}

function isBeforeAboutStart() {
  if (!aboutEl) return false;
  return aboutEl.getBoundingClientRect().top > 120;
}

function isFooterReached() {
  if (!footerEl) return false;
  const target = footerThanksEl || footerEl;
  const rect = target.getBoundingClientRect();
  const footerRect = footerEl.getBoundingClientRect();
  return rect.top <= window.innerHeight * 0.94 && footerRect.bottom > 0;
}

function updateActiveNavIcons() {
  const scrollMarker = window.scrollY + window.innerHeight * 0.34;
  let currentId = trackedSections[0] ? trackedSections[0].id : "top";

  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollMarker) {
      currentId = sec.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === currentId);
  });

  mobileNavLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === currentId);
  });
}

function updateSiteHeader() {
  updateActiveNavIcons();

  if (!siteHeader) return;
  const currentY = window.scrollY;
  const delta = currentY - lastScrollY;
  const menuIsOpen = mobileMenu && mobileMenu.classList.contains("open");

  if (Date.now() < programmaticScrollUntil) {
    lastScrollY = currentY;
    return;
  }

  if (menuIsOpen) {
    clearHeaderTimers();
    mobileHoldUntil = 0;
    headerDirection = "menu";
    siteHeader.classList.remove("is-compact", "is-island", "is-hidden", "is-bottom-dock", "is-dropping");
    siteHeader.classList.toggle("scrolled", currentY > 36);
    lastScrollY = currentY;
    return;
  }

  if (currentY <= 36) {
    clearHeaderTimers();
    mobileHoldUntil = 0;
    headerDirection = "top";
    siteHeader.classList.remove("scrolled", "is-compact", "is-island", "is-hidden", "is-bottom-dock", "is-dropping");
    lastScrollY = currentY;
    return;
  }

  if (isFooterReached()) {
    clearHeaderTimers();
    mobileHoldUntil = 0;
    headerDirection = "footer";
    siteHeader.classList.remove("is-island", "is-hidden", "is-compact", "is-dropping");
    siteHeader.classList.add("scrolled", "is-bottom-dock");
    lastScrollY = currentY;
    return;
  }

  siteHeader.classList.remove("is-bottom-dock");
  siteHeader.classList.add("scrolled");

  if (Date.now() < mobileHoldUntil) {
    siteHeader.classList.remove("is-island", "is-hidden");
    siteHeader.classList.add("is-compact");
    lastScrollY = currentY;
    return;
  }

  if (isBeforeAboutStart()) {
    clearHeaderTimers();
    const wasHidden = siteHeader.classList.contains("is-hidden") || siteHeader.classList.contains("is-island");
    headerDirection = "hero";
    siteHeader.classList.remove("is-island", "is-hidden");
    siteHeader.classList.add("is-compact");
    if (wasHidden) {
      triggerPillDropAnimation();
    }
    lastScrollY = currentY;
    return;
  }

  if (delta > 4 || (delta >= 0 && headerDirection === "hero")) {
    const enteringAboutFromHero = headerDirection === "hero" || headerDirection === "top";
    lastScrollY = currentY;
    if (headerDirection !== "down") {
      headerDirection = "down";
      siteHeader.classList.remove("is-island", "is-hidden");
      siteHeader.classList.add("is-compact");
      scheduleScrollDownVanish(enteringAboutFromHero);
    }
  } else if (delta < -4) {
    lastScrollY = currentY;
    if (headerDirection !== "up") {
      headerDirection = "up";
      clearHeaderTimers();
      const wasHidden = siteHeader.classList.contains("is-hidden") || siteHeader.classList.contains("is-island");
      siteHeader.classList.remove("is-hidden", "is-island");
      siteHeader.classList.add("is-compact");
      if (wasHidden) {
        triggerPillDropAnimation();
      }
    }
  } else if (headerDirection === "top" || headerDirection === "hero" || headerDirection === "footer" || headerDirection === "menu") {
    lastScrollY = currentY;
  }
}

function setMobileMenuState(open) {
  if (!menuToggle || !mobileMenu) return;
  mobileMenu.classList.toggle("open", open);
  menuToggle.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  mobileMenu.setAttribute("aria-hidden", String(!open));

  if (!open && window.scrollY > 36 && !isFooterReached()) {
    clearHeaderTimers();
    mobileHoldUntil = Date.now() + 1000;
    headerDirection = "menu-closed";
    siteHeader.classList.remove("is-island", "is-hidden", "is-bottom-dock");
    siteHeader.classList.add("scrolled", "is-compact");

    mobileHoldTimer = setTimeout(() => {
      mobileHoldTimer = null;
      mobileHoldUntil = 0;
      if (
        !mobileMenu.classList.contains("open") &&
        window.scrollY > 36 &&
        !isBeforeAboutStart() &&
        !isFooterReached() &&
        headerDirection !== "up"
      ) {
        headerDirection = "down";
        scheduleScrollDownVanish(true);
      } else {
        updateSiteHeader();
      }
    }, 1000);
    return;
  }

  updateSiteHeader();
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("open");
    setMobileMenuState(!isOpen);
  });

  mobileMenu.addEventListener("click", (e) => {
    if (e.target === mobileMenu) {
      setMobileMenuState(false);
    }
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
window.addEventListener("resize", updateSiteHeader, { passive: true });
updateSiteHeader();

/* =========================================================
   GLASSMORPHIC FOOTER REVEAL & SUNLIGHT GLARE
   ========================================================= */
const footerGlassStage = document.getElementById("footerGlassStage");

if (footerGlassStage) {
  let burstTimer = null;

  function triggerSunBurst() {
    footerGlassStage.classList.remove("is-glare-burst");
    void footerGlassStage.offsetWidth;
    footerGlassStage.classList.add("is-glare-burst");
    if (burstTimer !== null) {
      clearTimeout(burstTimer);
    }
    burstTimer = setTimeout(() => {
      footerGlassStage.classList.remove("is-glare-burst");
      burstTimer = null;
    }, 1400);
  }

  function setGlareCoords(nx, ny) {
    const xPct = (Math.max(0, Math.min(1, nx)) * 100).toFixed(1) + "%";
    const yPct = (Math.max(0, Math.min(1, ny)) * 100).toFixed(1) + "%";
    const angle = (104 + (nx - 0.5) * 34).toFixed(1) + "deg";
    const tilt = ((nx - 0.5) * 16 - 8).toFixed(1) + "deg";

    footerGlassStage.style.setProperty("--glare-x", xPct);
    footerGlassStage.style.setProperty("--glare-y", yPct);
    footerGlassStage.style.setProperty("--glare-angle", angle);
    footerGlassStage.style.setProperty("--glare-tilt", tilt);
  }

  if ("IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            footerGlassStage.classList.add("is-revealed");
            triggerSunBurst();
            observer.unobserve(footerGlassStage);
          }
        });
      },
      { threshold: 0.12 }
    );
    footerObserver.observe(footerGlassStage);
  } else {
    footerGlassStage.classList.add("is-revealed");
  }

  function updateFooterBackdropFade() {
    if (!footerEl) return;
    const vh = window.innerHeight || 1;
    const sheetTop = footerGlassStage.getBoundingClientRect().top;
    const overlap = Math.max(0, Math.min(1, (vh - sheetTop) / (vh * 0.72)));
    footerEl.style.setProperty("--backdrop-fade", overlap.toFixed(3));
  }

  window.addEventListener("scroll", updateFooterBackdropFade, { passive: true });
  window.addEventListener("resize", updateFooterBackdropFade, { passive: true });
  updateFooterBackdropFade();

  footerGlassStage.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = footerGlassStage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    footerGlassStage.classList.add("is-glaring");
    setGlareCoords(nx, ny);
  });

  footerGlassStage.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
    footerGlassStage.classList.remove("is-glaring");
    setGlareCoords(0.32, 0.44);
  });

  footerGlassStage.addEventListener("click", () => {
    footerGlassStage.classList.add("is-revealed");
    triggerSunBurst();
  });

  footerGlassStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      footerGlassStage.classList.add("is-revealed");
      triggerSunBurst();
    }
  });
}
