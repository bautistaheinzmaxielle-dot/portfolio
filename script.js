const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const navLinks = [...document.querySelectorAll(".nav-link")];
const cursorGlow = document.getElementById("cursorGlow");
const modal = document.getElementById("projectModal");
const toast = document.getElementById("toast");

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
    screenshot: null,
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
    screenshot: null,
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
    screenshot: null,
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
    screenshot: null,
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

  grid.innerHTML = projectData.map((project, index) => `
    <article class="project-card tilt-card reveal" data-category="${project.categories.join(" ")}" data-project="${project.id}">
      <div class="project-top">
        <span class="project-no">${String(index + 1).padStart(2, "0")}</span>
        <span class="project-type">${project.categoryLabel}</span>
      </div>
      <div class="project-art ${project.artClass}" aria-hidden="true">
        ${renderProjectArt(project)}
      </div>
      <div class="project-content">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tags">
          ${project.technologies.map(technology => `<span>${technology}</span>`).join("")}
        </div>
        <div class="project-actions">
          <button class="project-open">View project <span>↗</span></button>
          ${projectLinks(project, "project-link")}
        </div>
      </div>
    </article>
  `).join("");

  document.getElementById("projectCount").textContent =
    String(projectData.length).padStart(2, "0");
}

renderProjects();

/* THEME */
const savedTheme = localStorage.getItem("heinz-theme");
if (savedTheme === "light") body.classList.add("light");

function updateThemeIcon() {
  themeIcon.textContent = body.classList.contains("light") ? "☾" : "☼";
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
menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  nav.classList.toggle("open");
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    nav.classList.remove("open");
  });
});

/* CURSOR GLOW */
window.addEventListener("pointermove", e => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

/* REVEAL */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(el => {
  revealObserver.observe(el);
});

/* ACTIVE NAV */
const sections = [...document.querySelectorAll("main section[id]")];

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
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
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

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
    if (window.matchMedia("(pointer: coarse)").matches) return;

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
    if (window.matchMedia("(pointer: coarse)").matches) return;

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
      translate(${x * 0.08}px, ${y * 0.08}px)
      translateY(-2px)
    `;
  });

  button.addEventListener("pointerleave", () => {
    button.style.transform = "";
  });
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

  document.getElementById("modalLinks").innerHTML =
    projectLinks(data, "btn btn-ghost");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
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

window.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeModal();
  }
});

/* COPY EMAIL */
document
  .getElementById("copyEmail")
  .addEventListener("click", async () => {
    const email =
      "bautistaheinzmaxielle@gmail.com";

    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;

      document.body.appendChild(ta);

      ta.select();
      document.execCommand("copy");

      ta.remove();
    }

    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 1800);
  });
