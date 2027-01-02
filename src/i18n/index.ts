export const locales = ["es", "en", "pt-br"] as const;
export type Locale = (typeof locales)[number];

export const languageNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  "pt-br": "Português",
};

export function resolveLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const base = language.toLowerCase().split(/[-_]/)[0];
    if (base === "es" || base === "en") return base;
    if (base === "pt") return "pt-br";
  }
  return "es";
}

export function pagePath(locale: Locale, company?: string): string {
  const prefix = locale === "es" ? "" : `/${locale}`;
  return company ? `${prefix}/experiencia/${company}` : `${prefix}/home`;
}

export const sections = ["home", "experiences", "projects", "contact"] as const;
export type Section = (typeof sections)[number];
export const contentSections = sections.slice(1) as Exclude<Section, "home">[];

export function sectionPath(locale: Locale, section: Section = "home"): string {
  const prefix = locale === "es" ? "" : `/${locale}`;
  return `${prefix}/${section}`;
}

export function sectionRoute(path: string): { locale: Locale; section: Section } | null {
  const parts = path.split("/").filter(Boolean);
  const locale = parts[0] === "en" || parts[0] === "pt-br" ? parts.shift() as Locale : "es";
  if (parts.length === 0) return { locale, section: "home" };
  if (parts.length === 1 && sections.includes(parts[0] as Section)) {
    return { locale, section: parts[0] as Section };
  }
  return null;
}

const es = {
  home: "Inicio", experience: "Experiencia", projects: "Proyectos", contact: "Contacto",
  language: "Idioma", theme: "Tema", system: "Sistema", light: "Claro", dark: "Oscuro",
  menu: "Menú", download: "Descargar CV", greeting: "Hola, soy Juanma",
  heroBefore: "Soy un desarrollador web con", heroYears: "más de {years} años de experiencia",
  heroAfter: "con React y Next.js. Me gusta crear páginas web con muchas funcionalidades y bonitas interfaces.",
  location: "Buenos Aires, Argentina", available: "Disponible para nuevos desafíos",
  nextContact: "¿Te gustaría ser el siguiente? 😉", more: "Saber más", present: "Actualidad",
  responsibilities: "Responsabilidades", achievements: "Logros", technologies: "Tecnologías utilizadas", careerProgression: "Trayectoria en la empresa",
  viewProject: "Ver proyecto", projectDemo: "Demostración del proyecto", screenshot: "Captura del proyecto",
  contactInfo: "Información de contacto", emailTitle: "Envíame un email", name: "Nombre",
  email: "Email", message: "Mensaje", send: "Enviar mensaje", sent: "¡Mensaje enviado con éxito!",
  sendError: "No se pudo enviar el mensaje. Intenta de nuevo o contáctame por otro medio.",
  copied: "¡Copiado al portapapeles!", copyError: "Error al copiar el texto", copy: "Copiar al portapapeles",
  downloadError: "Error al descargar el CV", made: "Hecho con", by: "por",
  signature: "Firma de Juanma Ibarzabal", description: "Portfolio de Juanma Ibarzabal Salles, desarrollador frontend. Hecho con Astro.",
  portfolio: "Portfolio", experiencePage: "Experiencia en",
  projectDescriptions: [
    "Desafío de Aerolab para el puesto de Frontend Developer, realizado con Next.js, TypeScript y CSS Modules.",
    "Clásico juego de buscaminas desarrollado con React, CSS y TypeScript.",
    "Buscador de GIFs con estilo neón, realizado con Next.js y TypeScript. La demo está temporalmente inactiva.",
    "Desafío de DevOff. Pokédex desarrollada con React, Chakra UI y la API de PokéAPI.",
  ],
};

export type Messages = typeof es;

export const messages: Record<Locale, Messages> = {
  es,
  en: {
    home: "Home", experience: "Experience", projects: "Projects", contact: "Contact",
    language: "Language", theme: "Theme", system: "System", light: "Light", dark: "Dark",
    menu: "Menu", download: "Download CV", greeting: "Hi, I'm Juanma",
    heroBefore: "I'm a web developer with", heroYears: "over {years} years of experience",
    heroAfter: "with React and Next.js. I enjoy building feature-rich websites with beautiful interfaces.",
    location: "Buenos Aires, Argentina", available: "Open to new opportunities",
    nextContact: "Would you like to be next? 😉", more: "Learn more", present: "Present",
    responsibilities: "Responsibilities", achievements: "Achievements", technologies: "Technologies used", careerProgression: "Career progression",
    viewProject: "View project", projectDemo: "Project demonstration", screenshot: "Project screenshot",
    contactInfo: "Contact information", emailTitle: "Email me", name: "Name",
    email: "Email", message: "Message", send: "Send message", sent: "Message sent successfully!",
    sendError: "The message could not be sent. Try again or contact me another way.",
    copied: "Copied to clipboard!", copyError: "Could not copy text", copy: "Copy to clipboard",
    downloadError: "Could not download the CV", made: "Made with", by: "by",
    signature: "Signature of Juanma Ibarzabal", description: "Juanma Ibarzabal Salles's portfolio, frontend developer. Built with Astro.",
    portfolio: "Portfolio", experiencePage: "Experience at",
    projectDescriptions: [
      "Aerolab frontend developer challenge, built with Next.js, TypeScript and CSS Modules.",
      "A classic Minesweeper game built with React, CSS and TypeScript.",
      "A neon-themed GIF search app built with Next.js and TypeScript. The demo is temporarily unavailable.",
      "A DevOff challenge. A Pokédex built with React, Chakra UI and the PokéAPI.",
    ],
  },
  "pt-br": {
    home: "Início", experience: "Experiência", projects: "Projetos", contact: "Contato",
    language: "Idioma", theme: "Tema", system: "Sistema", light: "Claro", dark: "Escuro",
    menu: "Menu", download: "Baixar CV", greeting: "Olá, sou o Juanma",
    heroBefore: "Sou desenvolvedor web com", heroYears: "mais de {years} anos de experiência",
    heroAfter: "com React e Next.js. Gosto de criar sites com muitos recursos e interfaces bonitas.",
    location: "Buenos Aires, Argentina", available: "Disponível para novos desafios",
    nextContact: "Quer ser o próximo? 😉", more: "Saiba mais", present: "Atualmente",
    responsibilities: "Responsabilidades", achievements: "Conquistas", technologies: "Tecnologias utilizadas", careerProgression: "Trajetória na empresa",
    viewProject: "Ver projeto", projectDemo: "Demonstração do projeto", screenshot: "Captura do projeto",
    contactInfo: "Informações de contato", emailTitle: "Envie um e-mail", name: "Nome",
    email: "E-mail", message: "Mensagem", send: "Enviar mensagem", sent: "Mensagem enviada com sucesso!",
    sendError: "Não foi possível enviar a mensagem. Tente novamente ou entre em contato por outro meio.",
    copied: "Copiado para a área de transferência!", copyError: "Não foi possível copiar o texto", copy: "Copiar",
    downloadError: "Não foi possível baixar o CV", made: "Feito com", by: "por",
    signature: "Assinatura de Juanma Ibarzabal", description: "Portfólio de Juanma Ibarzabal Salles, desenvolvedor frontend. Feito com Astro.",
    portfolio: "Portfólio", experiencePage: "Experiência em",
    projectDescriptions: [
      "Desafio da Aerolab para desenvolvedor frontend, feito com Next.js, TypeScript e CSS Modules.",
      "Jogo clássico de Campo Minado feito com React, CSS e TypeScript.",
      "Buscador de GIFs com estilo neon feito com Next.js e TypeScript. A demonstração está temporariamente indisponível.",
      "Desafio da DevOff. Pokédex feita com React, Chakra UI e a PokéAPI.",
    ],
  },
};
