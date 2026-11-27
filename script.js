const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const navLinks = [...document.querySelectorAll(".nav-link")];
const cursorGlow = document.getElementById("cursorGlow");
const modal = document.getElementById("projectModal");
const modalPanel = modal.querySelector(".modal-panel");
const toast = document.getElementById("toast");
let lastFocusedElement = null;
let toastTimer = 0;
const profileImageData = {
  src: "assets/images/profile/profile.webp",
  alt: "Portrait of Heinz Maxielle M. Bautista"
};

const projectData = [
  {
    id: "compostguard",
    title: "CompostGuard",
    categories: ["iot", "mobile"],
    categoryLabel: "IoT / Mobile / Capstone",
    description: "An IoT-based composting system that combines environmental monitoring, automated actuator control, real-time sensor data, and mobile application integration.",
    technologies: ["Flutter", "Dart", "ESP32", "Firebase", "C++"],
    projectType: "Group capstone project",
    artClass: "art-compost",
    screenshot: "assets/images/projects/compostguard/monitor-dashboard.webp",
    screenshotAlt: "CompostGuard mobile dashboard showing compost progress and live sensor monitoring",
    screenshots: [
      { src: "assets/images/projects/compostguard/monitor-dashboard.webp", alt: "CompostGuard mobile dashboard showing compost progress and live sensor monitoring", caption: "Sensor monitoring and compost progress" },
      { src: "assets/images/projects/compostguard/actuator-controls.webp", alt: "CompostGuard actuator controls for the mixer motor, fan, and water pump", caption: "Actuator controls" },
      { src: "assets/images/projects/compostguard/camera-monitoring.webp", alt: "CompostGuard visual monitoring screen with camera stream controls", caption: "Camera monitoring" },
      { src: "assets/images/projects/compostguard/system-status.webp", alt: "CompostGuard system screen showing machine status and device management", caption: "System status" }
    ],
    repositoryUrl: null,
    liveUrl: null,
    contributions: null
  },
  {
    id: "repoxplore",
    title: "RepoXplore",
    categories: ["web"],
    categoryLabel: "Full-Stack Web / Academic Research",
    description: "A full-stack web application for organizing, uploading, reviewing, searching, and accessing academic research documents.",
    technologies: ["Next.js", "React", "Laravel", "PHP", "PostgreSQL"],
    projectType: null,
    artClass: "art-repo",
    screenshot: "assets/images/projects/repoxplore/research-browse-search.webp",
    screenshotAlt: "RepoXplore research browsing page with search and academic filters",
    screenshots: [
      { src: "assets/images/projects/repoxplore/research-browse-search.webp", alt: "RepoXplore research browsing page with search and academic filters", caption: "Research browsing and search" },
      { src: "assets/images/projects/repoxplore/research-detail-question.webp", alt: "RepoXplore test research detail showing a source-linked question and answer", caption: "Research detail and source-linked question" },
      { src: "assets/images/projects/repoxplore/student-dashboard-test.webp", alt: "RepoXplore student workspace displaying a clearly labelled test research record", caption: "Student workspace test record" }
    ],
    repositoryUrl: null,
    liveUrl: null,
    contributions: null
  },
  {
    id: "skydrive",
    title: "Skydrive Garage V3",
    categories: ["web"],
    categoryLabel: "Full-Stack Web / Personal",
    description: "A motorcycle maintenance and diagnostics application developed to manage service records, maintenance schedules, installed components, OEM parts references, and diagnostic cases.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "PHP", "MariaDB", "PWA"],
    projectType: "Personal project",
    artClass: "art-skydrive",
    screenshot: "assets/images/projects/skydrive-garage/diagnostics-test-case.webp",
    screenshotAlt: "Skydrive Garage V3 diagnostics interface displaying a QA browser test case",
    screenshots: [
      { src: "assets/images/projects/skydrive-garage/diagnostics-test-case.webp", alt: "Skydrive Garage V3 diagnostics interface displaying a QA browser test case", caption: "Diagnostics QA test case" }
    ],
    repositoryUrl: null,
    liveUrl: null,
    contributions: null
  },
  {
    id: "bowlandbrew",
    title: "Bowl & Brew FoodHub",
    categories: ["web"],
    categoryLabel: "Web / POS / Inventory",
    description: "A café management system that integrates order processing, point-of-sale transactions, inventory tracking, recipe-based stock deductions, and sales reporting.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    projectType: null,
    artClass: "art-pos",
    screenshot: "assets/images/projects/bowl-and-brew/demo-dashboard.webp",
    screenshotAlt: "Bowl and Brew FoodHub demonstration dashboard with sales, kitchen, and stock summaries",
    screenshots: [
      { src: "assets/images/projects/bowl-and-brew/demo-dashboard.webp", alt: "Bowl and Brew FoodHub demonstration dashboard with sales, kitchen, and stock summaries", caption: "Authorized demonstration dashboard" },
      { src: "assets/images/projects/bowl-and-brew/staff-sign-in.webp", alt: "Bowl and Brew FoodHub staff sign-in page", caption: "Public staff sign-in page" }
    ],
    repositoryUrl: null,
    liveUrl: "https://bowl-and-brew.onrender.com",
    contributions: null
  }
];

function renderProjectArt(project) {
  const art = {
    compostguard: '<span class="art-label">ESP32</span><span class="art-ring"></span><span class="art-grid"></span>',
    repoxplore: '<span class="repo-search"></span><span class="repo-line"></span><span class="repo-line short"></span><span class="repo-card"></span>',
    skydrive: '<span class="garage-wheel wheel-one"></span><span class="garage-wheel wheel-two"></span><span class="garage-frame"></span><span class="garage-line"></span>',
    bowlandbrew: '<span class="pos-screen"></span><span class="pos-bar"></span><span class="pos-block one"></span><span class="pos-block two"></span><span class="pos-block three"></span>'
  };

  return art[project.id] || "";
}

function projectLinks(project, className) {
  const links = [];

  if (project.repositoryUrl) {
    links.push(`<a class="${className}" href="${project.repositoryUrl}" target="_blank" rel="noreferrer">Repository <span>↗</span></a>`);
  }

  if (project.liveUrl) {
    links.push(`<a class="${className}" href="${project.liveUrl}" target="_blank" rel="noreferrer">Live demo <span>↗</span></a>`);
  }

  return links.join("");
}

function renderProjects() {
  const grid = document.getElementById("projectGrid");

  grid.innerHTML = projectData.map((project, index) => {
    const screenshot = project.screenshot
      ? `<img class="project-image" src="${project.screenshot}" alt="${project.screenshotAlt || `${project.title} project screenshot`}" loading="lazy">`
      : "";

    return `
    <article class="project-card tilt-card reveal" data-category="${project.categories.join(" ")}" data-project="${project.id}">
      <div class="project-top">
        <span class="project-no">${String(index + 1).padStart(2, "0")}</span>
        <span class="project-type">${project.categoryLabel}</span>
      </div>
      <div class="project-art ${project.artClass}">
        ${screenshot}
        <div class="project-fallback" aria-hidden="true"${project.screenshot ? " hidden" : ""}>${renderProjectArt(project)}</div>
      </div>
      <div class="project-content">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tags">
          ${project.technologies.map(technology => `<span>${technology}</span>`).join("")}
        </div>
        <div class="project-actions">
          <button class="project-open" type="button">View project <span>↗</span></button>
          ${projectLinks(project, "project-link")}
        </div>
      </div>
    </article>
  `;
  }).join("");

  grid.querySelectorAll(".project-image").forEach(image => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    }, { once: true });
  });

  document.getElementById("projectCount").textContent =
    String(projectData.length).padStart(2, "0");
}

renderProjects();

function initializeProfileImage() {
  const image = document.getElementById("profileImage");
  const placeholder = document.getElementById("profilePlaceholder");

  if (!profileImageData.src) return;

  image.alt = profileImageData.alt;
  image.addEventListener("load", () => {
    image.hidden = false;
    placeholder.hidden = true;
  }, { once: true });
  image.addEventListener("error", () => {
    image.hidden = true;
    placeholder.hidden = false;
  }, { once: true });
  image.src = profileImageData.src;
}

initializeProfileImage();

/* THEME */
const savedTheme = localStorage.getItem("heinz-theme");
body.classList.toggle("light", savedTheme !== "dark");

function updateThemeIcon() {
  const isLight = body.classList.contains("light");
  themeIcon.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-pressed", String(!isLight));
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  themeToggle.title = isLight ? "Switch to dark theme" : "Switch to light theme";
}
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem(
    "heinz-theme",
    body.classList.contains("light") ? "light" : "dark"
  );
  updateThemeIcon();
});

/* MOBILE NAV */
function closeNavigation() {
  menuBtn.classList.remove("active");
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Open navigation");
}

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  nav.classList.toggle("open");
  const isOpen = nav.classList.contains("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    closeNavigation();
  });
});

/* CURSOR GLOW */
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
let cursorFrame = 0;
let cursorX = -500;
let cursorY = -500;

function updateCursorPosition() {
  cursorGlow.style.setProperty("--cursor-x", `${cursorX}px`);
  cursorGlow.style.setProperty("--cursor-y", `${cursorY}px`);
  cursorFrame = 0;
}

window.addEventListener("pointermove", event => {
  if (reducedMotionQuery.matches || !finePointerQuery.matches) return;

  cursorX = event.clientX;
  cursorY = event.clientY;

  if (!cursorFrame) {
    cursorFrame = requestAnimationFrame(updateCursorPosition);
  }
}, { passive: true });

/* REVEAL */
const revealElements = [
  ...document.querySelectorAll(".reveal:not(.hero-copy):not(.hero-visual)")
];

function showRevealElement(element) {
  element.classList.remove("reveal-pending");
  element.classList.add("visible");
}

if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
  revealElements.forEach(showRevealElement);
} else {
  revealElements.forEach(element => element.classList.add("reveal-pending"));

  const revealFallback = window.setTimeout(() => {
    revealElements.forEach(showRevealElement);
  }, 8000);

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          showRevealElement(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });

      if (!document.querySelector(".reveal-pending")) {
        window.clearTimeout(revealFallback);
      }
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(element => revealObserver.observe(element));
}

/* ACTIVE NAV */
const sections = [...document.querySelectorAll("main section[id]")];

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      navLinks.forEach(link => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  },
  { threshold: 0.45 }
);

sections.forEach(section => {
  sectionObserver.observe(section);
});

/* PROJECT FILTERS */
const filterBtns = [...document.querySelectorAll(".filter-btn")];
const projectCards = [...document.querySelectorAll(".project-card")];

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      card.classList.toggle(
        "hidden",
        filter !== "all" &&
          !card.dataset.category.split(" ").includes(filter)
      );
    });
  });
});

/* 3D CARD HOVER */
const tiltCards = [...document.querySelectorAll(".tilt-card")];

tiltCards.forEach(card => {
  card.addEventListener("pointermove", e => {
    if (reducedMotionQuery.matches || !finePointerQuery.matches) return;

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const strength = Number(card.dataset.tiltStrength || 5);

    const rotateY =
      ((x - centerX) / centerX) * strength;

    const rotateX =
      -((y - centerY) / centerY) * strength;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-7px)
    `;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

/* MAGNETIC BUTTONS */
document.querySelectorAll(".magnetic").forEach(button => {
  button.addEventListener("pointermove", e => {
    if (reducedMotionQuery.matches || !finePointerQuery.matches) return;

    const rect = button.getBoundingClientRect();

    const x =
      e.clientX -
      rect.left -
      rect.width / 2;

    const y =
      e.clientY -
      rect.top -
      rect.height / 2;

    button.style.transform = `
      translate(${x * 0.06}px, ${y * 0.06}px)
      translateY(-2px)
    `;
  });

  button.addEventListener("pointerleave", () => {
    button.style.transform = "";
  });
});

function resetPointerEffects() {
  if (cursorFrame) {
    cancelAnimationFrame(cursorFrame);
    cursorFrame = 0;
  }

  cursorGlow.style.setProperty("--cursor-x", "-500px");
  cursorGlow.style.setProperty("--cursor-y", "-500px");
  tiltCards.forEach(card => { card.style.transform = ""; });
  document.querySelectorAll(".magnetic").forEach(button => {
    button.style.transform = "";
  });
}

reducedMotionQuery.addEventListener("change", event => {
  if (event.matches) resetPointerEffects();
});

finePointerQuery.addEventListener("change", event => {
  if (!event.matches) resetPointerEffects();
});

/* PROJECT MODAL */
function openProject(projectKey) {
  const data = projectData.find(project => project.id === projectKey);

  if (!data) return;

  document.getElementById("modalIndex").textContent =
    `PROJECT ${String(projectData.indexOf(data) + 1).padStart(2, "0")}`;

  document.getElementById("modalTitle").textContent =
    data.title;

  document.getElementById("modalDescription").textContent =
    data.description;

  document.getElementById("modalDetails").textContent =
    data.projectType || data.categoryLabel;

  const tagsWrap =
    document.getElementById("modalTags");

  tagsWrap.innerHTML = "";

  data.technologies.forEach(tag => {
    const span = document.createElement("span");
    span.textContent = tag;
    tagsWrap.appendChild(span);
  });

  const gallerySection = document.getElementById("modalGallerySection");
  const gallery = document.getElementById("modalGallery");
  gallery.replaceChildren();

  if (data.screenshots?.length) {
    data.screenshots.forEach(screenshot => {
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      const caption = document.createElement("figcaption");

      image.src = screenshot.src;
      image.alt = screenshot.alt;
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => figure.remove(), { once: true });
      caption.textContent = screenshot.caption;
      figure.append(image, caption);
      gallery.appendChild(figure);
    });
    gallerySection.hidden = false;
  } else {
    gallerySection.hidden = true;
  }

  document.getElementById("modalLinks").innerHTML =
    projectLinks(data, "btn btn-ghost");

  lastFocusedElement = document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");

  requestAnimationFrame(() => {
    modal.querySelector(".modal-close").focus();
  });
}

function closeModal() {
  if (!modal.classList.contains("open")) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");

  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
  lastFocusedElement = null;
}

function modalFocusableElements() {
  return [...modalPanel.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter(element => !element.hidden);
}

projectCards.forEach(card => {
  card.addEventListener("click", e => {
    if (
      e.target.closest(".project-open") ||
      !e.target.closest("button, a")
    ) {
      openProject(card.dataset.project);
    }
  });
});

document
  .querySelectorAll("[data-close-modal]")
  .forEach(el => {
    el.addEventListener("click", closeModal);
  });

window.addEventListener("keydown", event => {
  if (modal.classList.contains("open")) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key === "Tab") {
      const focusable = modalFocusableElements();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first) {
        event.preventDefault();
        modalPanel.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    return;
  }

  if (event.key === "Escape" && nav.classList.contains("open")) {
    event.preventDefault();
    closeNavigation();
    menuBtn.focus();
  }
});

/* GITHUB REPOSITORIES */
const githubUsername = "bautistaheinzmaxielle-dot";
const githubApiUrl = `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6&type=owner`;
const githubCacheKey = `github-repositories-${githubUsername}`;
const githubCacheDuration = 30 * 60 * 1000;
const githubGrid = document.getElementById("githubGrid");
const githubStatus = document.getElementById("githubStatus");
const githubRetry = document.getElementById("githubRetry");

function setRepositoryState(message, state = "ready") {
  githubStatus.textContent = message;
  githubStatus.dataset.state = state;
  githubGrid.setAttribute("aria-busy", String(state === "loading"));
  githubRetry.disabled = state === "loading";
}

function safeGitHubUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "github.com"
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function normalizeRepository(repository) {
  if (!repository || typeof repository !== "object") return null;

  const name = typeof repository.name === "string"
    ? repository.name.trim()
    : "";
  const url = safeGitHubUrl(repository.html_url);
  const updatedAt = new Date(repository.updated_at);

  if (!name || !url || Number.isNaN(updatedAt.getTime())) return null;

  return {
    name,
    description: typeof repository.description === "string"
      ? repository.description.trim()
      : "",
    language: typeof repository.language === "string"
      ? repository.language.trim()
      : "",
    url,
    updatedAt: updatedAt.toISOString()
  };
}

function readGitHubCache() {
  try {
    const cache = JSON.parse(localStorage.getItem(githubCacheKey));

    if (
      !cache ||
      typeof cache.timestamp !== "number" ||
      !Array.isArray(cache.repositories)
    ) return null;

    const repositories = cache.repositories
      .map(normalizeRepository)
      .filter(Boolean);

    return {
      timestamp: cache.timestamp,
      repositories
    };
  } catch {
    return null;
  }
}

function writeGitHubCache(repositories) {
  try {
    localStorage.setItem(githubCacheKey, JSON.stringify({
      timestamp: Date.now(),
      repositories: repositories.map(repository => ({
        name: repository.name,
        description: repository.description,
        language: repository.language,
        html_url: repository.url,
        updated_at: repository.updatedAt
      }))
    }));
  } catch {
    // The repository list can still render when storage is unavailable.
  }
}

function createRepositoryCard(repository) {
  const article = document.createElement("article");
  article.className = "repository-card reveal visible";

  const title = document.createElement("h3");
  title.textContent = repository.name;

  const description = document.createElement("p");
  description.textContent = repository.description || "No description provided.";

  const meta = document.createElement("div");
  meta.className = "repository-meta";

  const language = document.createElement("span");
  language.textContent = repository.language || "Language not specified";

  const updated = document.createElement("time");
  updated.dateTime = repository.updatedAt;
  updated.textContent = `Updated ${new Intl.DateTimeFormat("en-PH", {
    dateStyle: "medium"
  }).format(new Date(repository.updatedAt))}`;

  const link = document.createElement("a");
  link.className = "repository-link";
  link.href = repository.url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = "View repository ↗";

  meta.append(language, updated);
  article.append(title, description, meta, link);
  return article;
}

function renderRepositories(repositories, source = "live") {
  githubGrid.replaceChildren();

  if (!repositories.length) {
    setRepositoryState("No public repositories are available to display.", "empty");
    return;
  }

  const fragment = document.createDocumentFragment();
  repositories.forEach(repository => {
    fragment.appendChild(createRepositoryCard(repository));
  });
  githubGrid.appendChild(fragment);

  const suffix = source === "cache" ? " Cached results are being shown." : "";
  setRepositoryState(`${repositories.length} public repositories loaded.${suffix}`);
}

function rateLimitMessage(response) {
  const resetValue = Number(response.headers.get("x-ratelimit-reset"));

  if (Number.isFinite(resetValue) && resetValue > 0) {
    const resetTime = new Intl.DateTimeFormat("en-PH", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(resetValue * 1000));
    return `GitHub's public API rate limit was reached. Try again after ${resetTime}.`;
  }

  return "GitHub's public API rate limit was reached. Please try again later.";
}

async function loadGitHubRepositories({ force = false, fetcher = fetch } = {}) {
  const cache = readGitHubCache();
  const cacheIsFresh = cache && Date.now() - cache.timestamp < githubCacheDuration;

  if (!force && cacheIsFresh) {
    renderRepositories(cache.repositories, "cache");
    return;
  }

  githubGrid.replaceChildren();
  setRepositoryState("Loading public repositories…", "loading");

  try {
    const response = await fetcher(githubApiUrl, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28"
      }
    });

    if (response.status === 403 || response.status === 429) {
      throw new Error(rateLimitMessage(response));
    }

    if (!response.ok) {
      throw new Error(`GitHub repositories are unavailable (HTTP ${response.status}).`);
    }

    const payload = await response.json();
    if (!Array.isArray(payload)) {
      throw new Error("GitHub returned an unexpected response.");
    }

    const repositories = payload
      .map(normalizeRepository)
      .filter(Boolean)
      .slice(0, 6);

    writeGitHubCache(repositories);
    renderRepositories(repositories);
  } catch (error) {
    const message = error instanceof Error
      ? error.message
      : "GitHub repositories could not be loaded.";
    setRepositoryState(message, "error");
  }
}

githubRetry.addEventListener("click", () => {
  loadGitHubRepositories({ force: true });
});

loadGitHubRepositories();

/* CONTACT FORM */
const contactForm = document.getElementById("contactForm");
const contactFormStatus = document.getElementById("contactFormStatus");
const contactFields = [
  {
    input: document.getElementById("contactName"),
    error: document.getElementById("contactNameError"),
    emptyMessage: "Please enter your name."
  },
  {
    input: document.getElementById("contactEmail"),
    error: document.getElementById("contactEmailError"),
    emptyMessage: "Please enter your email address."
  },
  {
    input: document.getElementById("contactMessage"),
    error: document.getElementById("contactMessageError"),
    emptyMessage: "Please enter a message."
  }
];

function validateContactField(field) {
  const value = field.input.value.trim();
  let message = "";

  if (!value) {
    message = field.emptyMessage;
  } else if (
    field.input.type === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  ) {
    message = "Please enter a valid email address.";
  }

  field.input.setCustomValidity(message);
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  field.error.textContent = message;
  return !message;
}

contactFields.forEach(field => {
  field.input.addEventListener("input", () => {
    validateContactField(field);
    contactFormStatus.textContent = "";
    contactFormStatus.classList.remove("success");
  });
});

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const isValid = contactFields
    .map(validateContactField)
    .every(Boolean);

  if (!isValid) {
    contactFormStatus.textContent = "Please correct the highlighted fields.";
    contactFormStatus.classList.remove("success");
    contactFields.find(field => !field.input.validity.valid)?.input.focus();
    return;
  }

  contactForm.reset();
  contactFields.forEach(field => {
    field.input.setCustomValidity("");
    field.input.setAttribute("aria-invalid", "false");
    field.error.textContent = "";
  });
  contactFormStatus.classList.remove("success");
  void contactFormStatus.offsetWidth;
  contactFormStatus.textContent =
    "Message validated successfully. For direct inquiries, please contact me via email.";
  contactFormStatus.classList.add("success");
});

/* COPY EMAIL */
document
  .getElementById("copyEmail")
  .addEventListener("click", async () => {
    const email =
      "bautistaheinzmaxielle@gmail.com";
    let copied = false;

    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.readOnly = true;
      ta.setAttribute("aria-hidden", "true");
      ta.style.position = "fixed";
      ta.style.opacity = "0";

      document.body.appendChild(ta);

      ta.select();
      copied = document.execCommand("copy");

      ta.remove();
    }

    window.clearTimeout(toastTimer);
    toast.classList.remove("show");
    toast.textContent = "";

    requestAnimationFrame(() => {
      toast.textContent = copied
        ? "Email address copied to the clipboard."
        : "The email address could not be copied.";
      toast.classList.add("show");

      toastTimer = window.setTimeout(() => {
        toast.classList.remove("show");
      }, 1800);
    });
  });
