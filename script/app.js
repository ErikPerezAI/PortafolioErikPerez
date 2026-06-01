/* ── Datos ──────────────────────────────────────────────── */
const PROJECTS = [
  {
    name: "Carolina Sosa Seguros",
    desc: "Sitio web profesional desarrollado en equipo para una productora de seguros. Proyecto realizado junto a Lucas Soto y Valentino Michanie.",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "https://carolinasosapas.com.ar/",
    status: "Terminado",
    color: "#00ff66",
  },
];

const STATUS_COLORS = {
  "Terminado": "#ff0000",
  "En producción": "#00ff66",
  "Código abierto": "#a78bfa",
  "Beta v2.0": "#fbbf24",
  "Acceso anticipado": "#f87171",
  "Privado": "#6b7280",
};

const SKILL_GROUPS = [
  {
    label: "Lenguajes",
    icon: "code",
    items: ["JavaScript", "TypeScript", "Python", "Go", "Rust", "SQL", "Bash"],
  },
  {
    label: "Frontend",
    icon: "globe",
    items: [
      "React",
      "Next.js",
      "Vue.js",
      "Tailwind CSS",
      "Framer Motion",
      "WebGL",
      "D3.js",
    ],
  },
  {
    label: "Backend",
    icon: "server",
    items: [
      "Node.js",
      "Express",
      "FastAPI",
      "Go Fiber",
      "GraphQL",
      "REST",
      "gRPC",
    ],
  },
  {
    label: "Datos e Infra",
    icon: "db",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Kafka",
      "TimescaleDB",
      "Elasticsearch",
    ],
  },
  {
    label: "DevOps y Cloud",
    icon: "cpu",
    items: [
      "Docker",
      "Kubernetes",
      "AWS",
      "Terraform",
      "GitHub Actions",
      "Nginx",
      "Linux",
    ],
  },
  {
    label: "Herramientas",
    icon: "layers",
    items: [
      "NeoVim",
      "tmux",
      "Git",
      "Figma",
      "Insomnia",
      "DataGrip",
      "Obsidian",
    ],
  },
];

const SKILL_LOGOS = [
  {
    name: "HTML",
    icon: `<svg viewBox="0 0 24 24"><path d="M4 3h16l-1.5 16-6.5 2.5-6.5-2.5L4 3z"/><path d="M8 8h8M9 12h6M10 16h4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    name: "CSS",
    icon: `<svg viewBox="0 0 24 24"><path d="M4 3h16l-1.5 16-6.5 2.5-6.5-2.5L4 3z"/><path d="M8.5 8.5h7M9 12h6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    name: "JavaScript",
    icon: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9.5 8.5c0 1.5 1 2 2.5 2 .2 0 .4 0 .6-.05M9.5 15.5h2.5c1.5 0 2.5-.8 2.5-2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    name: "Node.js",
    icon: `<svg viewBox="0 0 24 24"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><path d="M9 8.5h6M9 15.5h6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    name: "Python",
    icon: `<svg viewBox="0 0 24 24"><path d="M7 6.5h4.5a2 2 0 0 1 2 2v3.5H7v-5.5z"/><path d="M17 17.5h-4.5a2 2 0 0 1-2-2v-3.5H17v5.5z"/><circle cx="9" cy="7" r="1"/><circle cx="15" cy="17" r="1"/></svg>`,
  },
  {
    name: "Git",
    icon: `<svg viewBox="0 0 24 24"><circle cx="18" cy="6" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="14" cy="18" r="2"/><path d="M8.5 13.5l5-3.5M13.5 9.5l3.5-2.5M10.5 15.5l-3-2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    name:"php",
    icon: `<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="10" ry="6"/><path d="M4 12c0 1.66 4 3 8 3s8-1.34 8-3"/><path d="M4 12V9c0-1.66 4-3 8-3s8 1.34 8 3v3"/></svg>`,
  }
];

/* ── Ayudante para iconos SVG ───────────────────────────── */
const ICONS = {
  code: `<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  globe: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  server: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
  db: `<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  layers: `<svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
};

/* ── Renderizar Proyectos ───────────────────────────────── */
/* ── Renderizar Proyectos ───────────────────────────────── */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = PROJECTS.map(
    (p, i) => `
    <div class="project-card reveal reveal-d${Math.min((i % 3) + 1, 6)}">
      <div class="project-accent-bar" style="background:linear-gradient(90deg,${p.color},transparent)"></div>
      <div class="project-header">
        <div>
          <div class="project-status-row">
            <div class="project-status-dot" style="background:${STATUS_COLORS[p.status] || "#6b7280"}"></div>
            <span class="project-status-lbl" style="color:${STATUS_COLORS[p.status] || "#6b7280"}">${p.status.toUpperCase()}</span>
          </div>
          <div class="project-name">${p.name}</div>
        </div>
        <div class="project-links">
          <a href="${p.github}" target="_blank" rel="noopener noreferrer" title="GitHub">
            <svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
          </a>
          <a href="${p.demo}" target="_blank" rel="noopener noreferrer" title="Demo">
            <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>
      </div>
      <p class="project-desc">${p.desc}</p>
      <div class="project-tags">${p.tags.map((t) => `<span class="project-tag">${t}</span>`).join("")}</div>
    </div>
  `,
  ).join("");
}

/* ── Renderizar Habilidades ─────────────────────────────── */
function renderSkills() {
  const carousel = document.getElementById("skills-carousel");

  const logos = SKILL_LOGOS.map(
    (skill) => `
      <div class="logo-item reveal">
        <div class="logo-shape">${skill.icon}</div>
        <span class="logo-name">${skill.name}</span>
      </div>
    `,
  ).join("");

  carousel.innerHTML = logos + logos;
}

/* ── Efecto de escritura (Typing effect) ────────────────── */
(function () {
  const roles = [
    "Desarrollador",
    "Estudiante de programación",
  ];
  const el = document.getElementById("typed-role");
  let ti = 0,
    ci = 0,
    del = false;

  function tick() {
    const cur = roles[ti];
    if (!del && ci < cur.length) {
      el.textContent = cur.slice(0, ++ci);
      setTimeout(tick, 80);
    } else if (!del && ci === cur.length) {
      del = true;
      setTimeout(tick, 2200);
    } else if (del && ci > 0) {
      el.textContent = cur.slice(0, --ci);
      setTimeout(tick, 38);
    } else {
      del = false;
      ti = (ti + 1) % roles.length;
      setTimeout(tick, 300);
    }
  }
  tick();
})();

/* ── Animación al hacer scroll (Scroll reveal) ──────────── */
function initReveal() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          // Activar barras de competencia
          e.target.querySelectorAll(".prof-bar-fill").forEach((b) => {
            b.style.width = b.dataset.pct + "%";
          });
          obs.unobserve(e.target);
        }
      });
    },
    { rootMargin: "-60px" },
  );

  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

/* ── Rastreador de sección activa ───────────────────────── */

function initActiveTracker() {
  const sections = ["hero", "about", "projects", "contact"];
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    },
    { threshold: 0.3 },
  );

  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });

  function setActive(id) {
    document.querySelectorAll(".sb-nav-btn, .mob-nav-btn").forEach((btn) => {
      const active = btn.dataset.target === id;
      btn.classList.toggle("active", active);
    });
  }
}

/* ── Scroll de navegación ───────────────────────────────── */
function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

document.querySelectorAll(".sb-nav-btn, .mob-nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    scrollTo(btn.dataset.target);
    // Cerrar menú lateral en móviles
    document.getElementById("sidebar").classList.remove("open");
  });
});

/* ── Menú hamburguesa ────────────────────────────────────── */
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

/* ── Formulario de contacto ─────────────────────────────── */
document.getElementById("form-btn").addEventListener("click", () => {
  const name = document.getElementById("f-name").value.trim();
  const email = document.getElementById("f-email").value.trim();
  const msg = document.getElementById("f-msg").value.trim();

  if (!name || !email || !msg) {
    ["f-name", "f-email", "f-msg"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        el.style.borderColor = "#f87171";
        setTimeout(() => (el.style.borderColor = ""), 1800);
      }
    });
    return;
  }

  const btn = document.getElementById("form-btn");
  const success = document.getElementById("form-success");
  btn.style.display = "none";
  success.classList.add("show");

  ["f-name", "f-email", "f-subject", "f-msg"].forEach((id) => {
    document.getElementById(id).value = "";
  });

  setTimeout(() => {
    success.classList.remove("show");
    btn.style.display = "";
  }, 3200);
});

/* ── Año del footer ─────────────────────────────────────── */
document.getElementById("year").textContent = new Date().getFullYear();

/* ── Observador de barras de nivel (pasada extra) ──────── */
/* ── Inicialización ─────────────────────────────────────── */
renderProjects();
renderSkills();
initReveal();
initActiveTracker();