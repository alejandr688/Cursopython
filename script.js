const phoneNumber = "525572485537";
const message = [
  "Hola, quiero informacion del Curso de Python desde Cero + Introduccion al Analisis de Datos.",
  "Me interesa inscribirme para el inicio del 10 de agosto de 2026.",
].join(" ");

const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener";
});

const progress = document.createElement("div");
progress.className = "scroll-progress";
progress.setAttribute("aria-hidden", "true");
document.body.prepend(progress);

const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
};

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-links a[href]").forEach((link) => {
  const href = link.getAttribute("href");
  if (href === currentPage || (currentPage === "index.html" && href === "index.html")) {
    link.classList.add("is-active");
  }
});

const revealTargets = document.querySelectorAll(
  [
    ".info-strip article",
    ".section-heading",
    ".topics-grid article",
    ".example-grid article",
    ".include-list span",
    ".image-band img",
    ".final-cta",
    ".lesson-card",
    ".program-card",
    ".deliverable-card",
    ".tool-card",
    ".contact-panel",
    ".wide-example",
    ".price-summary div",
    ".syllabus-stats article",
    ".syllabus-showcase article",
  ].join(",")
);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

revealTargets.forEach((element, index) => {
  element.classList.add("reveal", `stagger-${(index % 4) + 1}`);
});

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  revealTargets.forEach((element) => observer.observe(element));
}
