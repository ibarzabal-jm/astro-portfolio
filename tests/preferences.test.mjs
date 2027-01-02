import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { runInNewContext } from "node:vm";
import { locales, messages, pagePath, resolveLocale, sectionPath, sectionRoute } from "../src/i18n/index.ts";
import { parseTheme, resolveTheme } from "../src/i18n/preferences.ts";

const layout = readFileSync(new URL("../src/layouts/Layout.astro", import.meta.url), "utf8");
const scripts = [...layout.matchAll(/<script is:inline>([\s\S]*?)<\/script>/g)].map(match => match[1]);

function bootstrap({ saved = {}, dark = false, languages = ["es"], path = "/", blocked = false } = {}) {
  const dataset = {};
  let redirect;
  const context = {
    document: { documentElement: { dataset } },
    localStorage: { getItem(key) { if (blocked) throw Error("Unavailable"); return saved[key] ?? null; } },
    matchMedia: () => ({ matches: dark }),
    navigator: { languages, language: languages[0] },
    location: { pathname: path, search: "?test=1", hash: "#projects", replace: value => { redirect = value; } },
  };
  scripts.forEach(script => runInNewContext(script, context));
  return { dataset, redirect };
}

test("locale resolution and equivalent paths", () => {
  assert.equal(resolveLocale(["fr-FR", "pt-PT"]), "pt-br");
  assert.equal(resolveLocale(["en-US", "es"]), "en");
  assert.equal(resolveLocale(["fr"]), "es");
  assert.equal(pagePath("es"), "/home");
  assert.equal(pagePath("en", "cruce"), "/en/experiencia/cruce");
  assert.equal(pagePath("pt-br"), "/pt-br/home");
  assert.equal(sectionPath("en"), "/en/home");
  assert.deepEqual(sectionRoute("/en/home"), { locale: "en", section: "home" });
  assert.deepEqual(sectionRoute("/en"), { locale: "en", section: "home" });
  assert.deepEqual(sectionRoute("/"), { locale: "es", section: "home" });
  assert.equal(sectionPath("en", "projects"), "/en/projects");
  assert.deepEqual(sectionRoute("/pt-br/experiences/"), { locale: "pt-br", section: "experiences" });
  assert.deepEqual(sectionRoute("/contact"), { locale: "es", section: "contact" });
  assert.equal(sectionRoute("/en/experiencia/cruce"), null);
  for (const locale of locales) {
    assert.equal(messages[locale].projectDescriptions.length, 4);
    assert.deepEqual(Object.keys(messages[locale]).sort(), Object.keys(messages.es).sort());
  }
});

test("theme modes retain the system preference and legacy choices", () => {
  assert.equal(parseTheme("invalid"), "system");
  assert.equal(parseTheme("dark"), "dark");
  assert.equal(resolveTheme("system", true), "dark");
  assert.equal(resolveTheme("system", false), "light");
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("dark", false), "dark");
});

test("head scripts resolve before paint and respect direct routes", () => {
  assert.deepEqual(bootstrap({ dark: true }).dataset, { themeMode: "system", theme: "dark" });
  assert.deepEqual(bootstrap({ dark: true, saved: { theme: "light" } }).dataset,
    { themeMode: "light", theme: "light" });
  assert.equal(bootstrap({ languages: ["pt-PT"] }).redirect, "/pt-br/home?test=1#projects");
  assert.equal(bootstrap({ languages: ["en-US"], saved: { "portfolio-locale": "es" } }).redirect, undefined);
  assert.equal(bootstrap({ path: "/en/experiencia/cruce", languages: ["es"] }).redirect, undefined);
  assert.equal(bootstrap({ blocked: true, dark: true }).dataset.theme, "dark");
});
