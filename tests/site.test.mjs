import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { locales, pagePath, sections, sectionPath } from "../src/i18n/index.ts";
import { experiences } from "../src/data/experiences.ts";

test("all generated pages link to their localized equivalents", () => {
  for (const company of [undefined, ...Object.keys(experiences)]) {
    for (const locale of locales) {
      const path = pagePath(locale, company);
      const file = new URL("../dist" + (path === "/" ? "" : path) + "/index.html", import.meta.url);
      const html = readFileSync(file, "utf8");
      assert.ok(html.includes(`<html lang="${locale}"`), path);
      assert.ok(html.includes(`rel="canonical" href="https://www.ibarzabal.ar${path}"`), path);
      for (const other of locales) {
        const alternate = pagePath(other, company);
        assert.ok(html.includes(`href="${alternate}"`), `${path} → ${alternate}`);
        assert.ok(html.includes(`hreflang="${other}"`), `${path} → ${other}`);
      }
    }
  }
});

test("section routes are generated with matching language links and canonicals", () => {
  for (const section of sections) {
    for (const locale of locales) {
      const path = sectionPath(locale, section);
      const html = readFileSync(new URL("../dist" + path + "/index.html", import.meta.url), "utf8");
      assert.ok(html.includes(`<html lang="${locale}"`), path);
      assert.ok(html.includes(`rel="canonical" href="https://www.ibarzabal.ar${path}"`), path);
      for (const other of locales) {
        assert.ok(html.includes(`href="${sectionPath(other, section)}" lang="${other}"`), path);
        assert.ok(html.includes(`hreflang="${other}" href="https://www.ibarzabal.ar${sectionPath(other, section)}"`), path);
      }
    }
  }
});

test("Mercado Libre roles share a detail page and show career progression", () => {
  for (const locale of locales) {
    const home = readFileSync(new URL(`../dist${sectionPath(locale, "home")}/index.html`, import.meta.url), "utf8");
    const detailPath = pagePath(locale, "mercadoLibre");
    assert.ok(home.split(`href="${detailPath}"`).length - 1 >= 2, locale);
    const detail = readFileSync(new URL(`../dist${detailPath}/index.html`, import.meta.url), "utf8");
    assert.ok(detail.includes("2026"), locale);
    assert.ok(detail.includes("multi-tenant") || detail.includes("multi-tenancy"), locale);
  }
});
