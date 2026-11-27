const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const navLinks = [...document.querySelectorAll(".nav-link")];
const cursorGlow = document.getElementById("cursorGlow");
const modal = document.getElementById("projectModal");
const toast = document.getElementById("toast");

const projectData = {
  compostguard: {
    index: "PROJECT 01",
    title: "CompostGuard",
    description:
      "An IoT-based compost monitoring and automation project designed to connect environmental sensing, remote monitoring, and hardware control in one working system.",
    tags: ["ESP32", "ESP32-CAM", "Firebase", "Flutter", "Sensors", "IoT"],
    focus:
      "End-to-end integration: sensor data, Firebase communication, mobile monitoring, actuator control, and physical hardware planning."
  },
  repoxplore: {
    index: "PROJECT 02",
    title: "RepoXplore",
    description:
      "A research repository web application for organizing academic papers with uploading, metadata, search, browsing, reviewer approval, and repository management.",
    tags: ["Laravel", "PostgreSQL", "Next.js", "MUI", "PWA"],
    focus:
      "Full-stack web architecture, database-backed workflows, authentication, CRUD, research discovery, and offline-ready planning."
  },
  bowlandbrew: {
    index: "PROJECT 03",
    title: "Bowl & Brew FoodHub",
    description:
      "A café point-of-sale and management system covering customer orders, inventory, suppliers, products, employees, receipts, and reporting.",
    tags: ["PHP", "MySQL", "POS", "Inventory", "CRUD"],
    focus:
      "Business workflow modeling, stock-aware transactions, role-based operations, database integration, and reporting."
  },
  sarisari: {
    index: "PROJECT 04",
    title: "Sari-Sari Store Manager",
    description:
      "A Flutter-based store management application built as a practical mobile project for organizing small-store operations and data.",
    tags: ["Flutter", "Dart", "Mobile UI"],
    focus:
      "Mobile application structure, interface design, forms, records, and practical business-process modeling."
  },
  arduino: {
    index: "PROJECT 05",
    title: "Simple Arduino Projects",
    description:
      "A collection of small Arduino builds used to practice microcontroller programming, sensor input, output control, and simple embedded-system logic.",
    tags: ["Arduino", "C/C++", "Sensors", "Electronics"],
    focus:
      "Basic embedded programming, hardware wiring, sensors, outputs, and hands-on prototyping."
  }
};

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
        filter !== "all" && card.dataset.category !== filter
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
  const data = projectData[projectKey];

  if (!data) return;

  document.getElementById("modalIndex").textContent =
    data.index;

  document.getElementById("modalTitle").textContent =
    data.title;

  document.getElementById("modalDescription").textContent =
    data.description;

  document.getElementById("modalFocus").textContent =
    data.focus;

  const tagsWrap =
    document.getElementById("modalTags");

  tagsWrap.innerHTML = "";

  data.tags.forEach(tag => {
    const span = document.createElement("span");
    span.textContent = tag;
    tagsWrap.appendChild(span);
  });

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