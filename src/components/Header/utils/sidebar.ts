export function toggleSidebar() {
  const hamburger = document.querySelector(".hamburger");
  const sidebar = document.querySelector(".sidebar");
  const body = document.body;

  hamburger?.classList.toggle("active");
  sidebar?.classList.toggle("active");
  hamburger?.setAttribute("aria-expanded", String(sidebar?.classList.contains("active") ?? false));
  sidebar?.toggleAttribute("inert", !sidebar.classList.contains("active"));
  body.classList.toggle("no-scroll");
}

export function closeSidebar() {
  const hamburger = document.querySelector(".hamburger");
  const sidebar = document.querySelector(".sidebar");
  const body = document.body;

  body.classList.remove("no-scroll");
  hamburger?.classList.remove("active");
  sidebar?.classList.remove("active");
  sidebar?.setAttribute("inert", "");
  hamburger?.setAttribute("aria-expanded", "false");
  sidebar?.querySelectorAll("details[open]").forEach(details => details.removeAttribute("open"));
}

document.addEventListener("keydown", event => {
  if (event.target instanceof Element && event.target.closest("details[open]")) return;
  if (event.key === "Escape" && document.querySelector(".sidebar.active")) {
    closeSidebar();
    document.querySelector<HTMLElement>(".hamburger")?.focus();
  }
});
window.matchMedia("(min-width: 1024px)").addEventListener("change", event => {
  if (event.matches) closeSidebar();
});

export function initializeSidebar() {
  const hamburger = document.querySelector(".hamburger");
  if (hamburger) {
    hamburger.addEventListener("click", toggleSidebar);
  }
}
