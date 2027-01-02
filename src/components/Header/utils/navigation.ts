import { locales, sectionPath, sectionRoute, sections, type Locale, type Section } from "../../../i18n";
import { closeSidebar } from "./sidebar";

let cleanup: (() => void) | undefined;

export function initializeNavigation() {
  cleanup?.();
  const route = sectionRoute(location.pathname);
  if (!route) return;
  const { locale } = route;
  const elements = sections.map(id => document.getElementById(id)).filter(
    (element): element is HTMLElement => !!element
  );
  if (elements.length !== sections.length) return;

  let active: Section = route.section;
  let locked = false;
  let timer: number | undefined;
  let frame: number | undefined;
  let measureFrame: number | undefined;
  let commitTimer: number | undefined;
  let disposed = false;
  const links = document.querySelectorAll<HTMLAnchorElement>("[data-section-link]");
  const localeLinks = document.querySelectorAll<HTMLAnchorElement>("[data-locale-link]");
  const header = document.querySelector("header");
  let positions: number[] = [];
  let marker = 0;
  let maxScroll = 0;
  let pending: Section | undefined;

  function sync(section: Section) {
    active = section;
    const path = sectionPath(locale, section);
    if (location.pathname !== path || location.hash) {
      history.replaceState(history.state, "", path + location.search);
    }
    links.forEach(link => {
      const selected = sectionRoute(link.pathname)?.section === section;
      link.classList.toggle("active", selected);
      if (selected) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    localeLinks.forEach(link => {
      link.href = sectionPath(link.dataset.localeLink as Locale, section);
    });
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = new URL(path, canonical.href).href;
      document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonical.href);
      document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach(link => {
        const lang = link.hreflang === "x-default" ? "es" : link.hreflang as Locale;
        if (locales.includes(lang)) link.href = new URL(sectionPath(lang, section), canonical.href).href;
      });
    }
  }

  // Measure only when layout changes. Scrolling uses cached document offsets.
  function measure() {
    measureFrame = undefined;
    if (disposed) return;
    const y = window.scrollY;
    positions = elements.map(element => element.getBoundingClientRect().top + y);
    marker = (header?.offsetHeight ?? 0) + window.innerHeight * 0.25;
    maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    onScroll();
  }
  function scheduleMeasure() {
    if (measureFrame === undefined) measureFrame = requestAnimationFrame(measure);
  }
  function commit(section: Section) {
    window.clearTimeout(commitTimer);
    pending = undefined;
    sync(section);
  }
  function update() {
    frame = undefined;
    if (disposed || locked || !positions.length) return;
    const y = window.scrollY;
    let current = elements[0];
    for (let index = 0; index < positions.length; index++) {
      if (positions[index] <= y + marker) current = elements[index];
    }
    if (y >= maxScroll - 2) {
      current = elements[elements.length - 1];
    }
    const section = current.id as Section;
    if (section === active) {
      window.clearTimeout(commitTimer);
      pending = undefined;
    } else if (section !== pending) {
      pending = section;
      window.clearTimeout(commitTimer);
      // Avoid rewriting history and metadata for sections crossed in a fast scroll.
      commitTimer = window.setTimeout(() => commit(section), 120);
    }
  }

  function settle() {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      locked = false;
      update();
    }, 180);
  }
  function onScroll() {
    if (locked) { settle(); return; }
    if (frame === undefined) frame = requestAnimationFrame(update);
  }
  function goTo(section: Section) {
    locked = true;
    commit(section);
    document.getElementById(section)?.scrollIntoView({
      behavior: "instant",
      block: "start",
    });
    settle();
  }
  function onClick(event: MouseEvent) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>("[data-section-link]") : null;
    if (!link) return;
    const target = sectionRoute(link.pathname);
    if (!target || target.locale !== locale) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    closeSidebar();
    goTo(target.section);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", scheduleMeasure);
  const observer = new ResizeObserver(scheduleMeasure);
  observer.observe(document.body);
  elements.forEach(element => observer.observe(element));
  window.addEventListener("load", scheduleMeasure);
  document.fonts.ready.then(() => { if (!disposed) scheduleMeasure(); });
  measure();
  document.addEventListener("click", onClick, true);
  cleanup = () => {
    disposed = true;
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", scheduleMeasure);
    window.removeEventListener("load", scheduleMeasure);
    observer.disconnect();
    document.removeEventListener("click", onClick, true);
    window.clearTimeout(timer);
    window.clearTimeout(commitTimer);
    if (frame !== undefined) cancelAnimationFrame(frame);
    if (measureFrame !== undefined) cancelAnimationFrame(measureFrame);
  };

  const legacy = location.hash.slice(1) as Section;
  if (sections.includes(legacy)) goTo(legacy);
  else if (route.section !== "home") goTo(route.section);
  else { sync("home"); onScroll(); }
}

document.addEventListener("astro:before-swap", () => {
  cleanup?.();
  closeSidebar();
});
