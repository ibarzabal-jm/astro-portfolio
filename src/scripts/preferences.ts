import { locales, type Locale } from "../i18n";
import { parseTheme, resolveTheme } from "../i18n/preferences";

const media = window.matchMedia("(prefers-color-scheme: dark)");
let mode = parseTheme(document.documentElement.dataset.themeMode ?? null);
function applyTheme(root: HTMLElement) {
  root.dataset.themeMode = mode;
  root.dataset.theme = resolveTheme(mode, media.matches);
}
function syncControls() {
  document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach(button => {
    button.setAttribute("aria-pressed", String(document.documentElement.dataset.theme === "dark"));
  });
}
function selectTheme(value: string | undefined) {
  mode = parseTheme(value ?? null);
  try { localStorage.setItem("theme", mode); } catch { /* Storage may be unavailable. */ }
  applyTheme(document.documentElement);
  syncControls();
}
media.addEventListener("change", () => {
  if (mode === "system") {
    applyTheme(document.documentElement);
    syncControls();
  }
});
document.addEventListener("astro:before-swap", event => {
  const next = (event as Event & { newDocument: Document }).newDocument;
  applyTheme(next.documentElement);
});
document.addEventListener("astro:page-load", syncControls);
document.addEventListener("click", event => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  document.querySelectorAll<HTMLDetailsElement>(".language-picker[open]")
    .forEach(picker => { if (!picker.contains(target)) picker.open = false; });
  if (target.closest("[data-theme-toggle]")) {
    selectTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    return;
  }
  const link = target.closest<HTMLAnchorElement>("[data-locale-link]");
  if (!link) return;
  const locale = link.dataset.localeLink as Locale;
  if (!locales.includes(locale)) return;
  try { localStorage.setItem("portfolio-locale", locale); } catch { /* Navigation still works. */ }
  link.hash = location.hash;
  link.search = location.search;
  link.closest("details")?.removeAttribute("open");
}, true);
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !(event.target instanceof Element)) return;
  const picker = event.target.closest<HTMLDetailsElement>(".language-picker[open]");
  if (!picker) return;
  picker.open = false;
  picker.querySelector<HTMLElement>("summary")?.focus();
});
syncControls();
