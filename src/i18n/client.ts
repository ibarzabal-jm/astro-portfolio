import { messages, locales, type Locale } from "./index";

export function clientMessages() {
  const lang = document.documentElement.lang as Locale;
  return messages[locales.includes(lang) ? lang : "es"];
}
