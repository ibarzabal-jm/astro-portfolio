import { experiences } from "../data/experiences";
import type { Locale } from "./index";

type Company = keyof typeof experiences;
type Copy = Pick<(typeof experiences)[Company],
  "shortDescription" | "longDescription" | "responsibilities" | "achievements">;

const translated: Record<Exclude<Locale, "es">, Record<Company, Copy>> = {
  en: {
    mercadoLibre: {
      shortDescription: "Taking on a new challenge at one of Latin America's largest companies.",
      longDescription: "I develop and maintain a CRM used by more than 25,000 customer experience representatives. I also collaborate on the design and implementation of its administration app and the orchestration of participating microfrontends.",
      responsibilities: [
        "Develop and maintain the CRM for more than 25,000 CX representatives.",
        "Collaborate on the design and development of the administration app and its microfrontend orchestration.",
      ],
      achievements: ["Delivered major features for the CRM administration app.", "Delivered the CRM search system."],
    },
    inventa: {
      shortDescription: "I started by helping build a B2B marketplace and later led the frontend of the Order Management back office using Next.js 12 and TypeScript. I also learned Portuguese and used it daily with my colleagues.",
      longDescription: `I started at Inventa building a B2B marketplace for Brazilian companies registered with a CNPJ. My initial role focused on creating a functional, efficient platform for business customers.<br><br>
      I later led the creation and improvement of several back offices, primarily the frontend of <b>Order Management</b>. We built order listings and tracking, item updates for shortages, and cancellation and reopening workflows. I also implemented commission changes and detailed payment breakdowns for buyers and sellers, including shipping costs. We added internal comments to help the operations team communicate about orders. We developed modules for managing shipping companies and reviewing and approving payments flagged for fraud, including the reasons for each review.<br><br>
      One important feature was the disputes module. Buyers could submit claims about their orders, sellers could accept or reject them, and the internal team could resolve disputes in the buyer's favor. We made the module reusable across projects.<br><br>
      Alongside Order Management, I worked on <b>Sales Agent</b> and <b>Vendors Portal</b>, covering disputes, returns, tax invoices, delivery receipts and commission breakdowns. I also helped keep order tracking consistent with the marketplace.<br><br>
      Once Order Management was stable, I joined <b>Finance</b> and worked on payment and overdue balance views, credit systems, and payments to sellers and sales agents.<br><br>
      Working in English at first and eventually entirely in Portuguese motivated me to learn the language. I was able to participate fully in meetings and contribute to the team.`,
      responsibilities: [
        "Provide technical leadership for Order Management.",
        "Implement features shared across the company's frontend applications.",
        "Collaborate with an international team in English and Portuguese.",
        "Support production tickets and resolve incidents in Jira.",
        "Participate in the company's frontend developers guild.",
      ],
      achievements: [
        "Led frontend development for Order Management.",
        "Learned to speak Portuguese.",
        "Built a reusable disputes component used in Backoffice, Marketplace, Vendors Portal and Sales Agent.",
        "Learned Brazil's financial and banking systems without prior experience.",
        "Used TanStack Query to improve data management and application performance.",
      ],
    },
    cruce: {
      shortDescription: "My first IT role involved developing, supporting and improving B2C stores on VTEX. Over time I led projects and worked directly with clients.",
      longDescription: `Cruce, or e-cruce, was my first formal role in web development. I created, maintained and developed B2C e-commerce sites using VTEX before VTEX IO launched.<br><br>
      I mainly used <b>React</b> and <b>CSS Modules</b>, as well as <b>Handlebars</b> and <b>Vanilla JavaScript</b> for checkout and email notifications. I implemented features such as CMS-editable offer and image carousels, shopping cart customization, menus, routes, product details and paginated product listings.<br><br>
      I helped improve five stores: <b>Tienda NAP</b>, <b>Farmacias del Pueblo</b>, <b>ADT</b>, <b>ADT Chile</b> and <b>TV Compras</b>. I improved performance, refactored code, rewrote features and adapted the CMS for clients. I also worked directly with clients to understand their needs, discuss feasibility, estimate development time and deliver the expected results.<br><br>
      This experience strengthened my technical skills and confidence in client communication and project management, marking the start of my web development career.`,
      responsibilities: [
        "Develop and maintain B2C online stores.",
        "Implement responsive designs and improve performance.",
        "Manage projects and communicate directly with clients.",
        "Integrate APIs and third-party services.",
        "Support and resolve production incidents.",
      ],
      achievements: [
        "Supported more than five B2C online stores.",
        "Improved loading times, accessibility and performance.",
        "Led the migration of a store from React classes to React Hooks.",
      ],
    },
  },
  "pt-br": {
    mercadoLibre: {
      shortDescription: "Um novo desafio em uma das maiores empresas da América Latina.",
      longDescription: "Desenvolvo e mantenho um CRM usado por mais de 25 mil representantes de experiência do cliente. Também colaboro no desenho e na implementação do aplicativo de administração e na orquestração dos microfrontends participantes.",
      responsibilities: [
        "Desenvolver e manter o CRM para mais de 25 mil representantes de CX.",
        "Colaborar no desenho e desenvolvimento do aplicativo de administração e na orquestração de microfrontends.",
      ],
      achievements: ["Entreguei funcionalidades importantes para o administrador do CRM.", "Entreguei o sistema de busca do CRM."],
    },
    inventa: {
      shortDescription: "Comecei ajudando no desenvolvimento de um marketplace B2B e depois liderei o frontend do backoffice de Order Management com Next.js 12 e TypeScript. Com o tempo, aprendi português e passei a usá-lo diariamente com meus colegas.",
      longDescription: `Comecei na Inventa desenvolvendo um marketplace B2B para empresas brasileiras com CNPJ. Meu papel inicial era criar uma plataforma funcional e eficiente para o setor empresarial.<br><br>
      Depois, liderei a criação e a melhoria de vários backoffices, principalmente o frontend de <b>Order Management</b>. Desenvolvemos listagem e acompanhamento de pedidos, atualização de itens em falta e fluxos de cancelamento e reabertura. Também implementei a alteração de comissões e detalhes dos pagamentos de compradores e vendedores, incluindo o frete. Adicionamos comentários internos para facilitar a comunicação da equipe. Criamos módulos de gestão de transportadoras e de revisão e aprovação de pagamentos sinalizados por fraude, com os motivos de cada revisão.<br><br>
      Uma funcionalidade importante foi o módulo de disputas. Compradores podiam abrir reclamações sobre pedidos, vendedores podiam aceitá-las ou rejeitá-las e a equipe interna podia decidir a favor do comprador. O módulo foi criado para ser reutilizado em outros projetos.<br><br>
      Além de Order Management, trabalhei em <b>Sales Agent</b> e <b>Vendors Portal</b>, com disputas, devoluções, notas fiscais, comprovantes de entrega e comissões. Também ajudei a manter o acompanhamento dos pedidos consistente com o marketplace.<br><br>
      Quando Order Management ficou estável, passei para <b>Finance</b> e trabalhei na visualização de pagamentos e atrasos, no sistema de crédito e na gestão de pagamentos a vendedores e agentes de vendas.<br><br>
      No início trabalhávamos em inglês, mas a transição para o português me motivou a aprender o idioma. Assim, pude participar plenamente das reuniões e contribuir com a equipe.`,
      responsibilities: [
        "Liderança técnica no projeto de Order Management.",
        "Implementação de funcionalidades compartilhadas pelos frontends da empresa.",
        "Colaboração com uma equipe internacional em inglês e português.",
        "Suporte a chamados de produção e resolução de incidentes no Jira.",
        "Participação na guilda de desenvolvedores frontend da empresa.",
      ],
      achievements: [
        "Liderei o desenvolvimento do frontend de Order Management.",
        "Aprendi a falar português.",
        "Criei um componente reutilizável de disputas usado em Backoffice, Marketplace, Vendors Portal e Sales Agent.",
        "Aprendi sobre o sistema financeiro e bancário brasileiro sem experiência prévia.",
        "Usei TanStack Query para melhorar a gestão de dados e o desempenho da aplicação.",
      ],
    },
    cruce: {
      shortDescription: "Meu primeiro trabalho em TI envolveu desenvolver, dar suporte e evoluir lojas B2C na VTEX. Com o tempo, liderei projetos e me comuniquei diretamente com clientes.",
      longDescription: `Cruce, ou e-cruce, foi minha primeira oportunidade formal no desenvolvimento web. Criei, mantive e desenvolvi sites de comércio eletrônico B2C usando a VTEX antes do lançamento da VTEX IO.<br><br>
      Trabalhei principalmente com <b>React</b> e <b>CSS Modules</b>, além de <b>Handlebars</b> e <b>JavaScript puro</b> no checkout e nas notificações por e-mail. Implementei carrosséis de ofertas e imagens editáveis pelo CMS, personalização do carrinho, menus, rotas, detalhes de produtos e listagens paginadas.<br><br>
      Ajudei a melhorar cinco lojas, <b>Tienda NAP</b>, <b>Farmacias del Pueblo</b>, <b>ADT</b>, <b>ADT Chile</b> e <b>TV Compras</b>. Otimizei o desempenho, refatorei código, reescrevi funcionalidades e adaptei o CMS para os clientes. Também conversei diretamente com eles para entender necessidades, discutir viabilidade, estimar prazos e entregar os resultados esperados.<br><br>
      Essa experiência fortaleceu minhas habilidades técnicas e minha confiança na comunicação com clientes e na gestão de projetos, marcando o início da minha carreira em desenvolvimento web.`,
      responsibilities: [
        "Desenvolvimento e manutenção de lojas virtuais B2C.",
        "Implementação de designs responsivos e otimização de desempenho.",
        "Gestão de projetos e comunicação direta com clientes.",
        "Integração de APIs e serviços de terceiros.",
        "Suporte e resolução de incidentes de produção.",
      ],
      achievements: [
        "Dei suporte a mais de cinco lojas virtuais B2C.",
        "Melhorei os tempos de carregamento, a acessibilidade e o desempenho.",
        "Liderei a migração de uma loja de classes React para React Hooks.",
      ],
    },
  },
};

const roles: Record<Locale, Record<Company, string>> = {
  es: {
    mercadoLibre: "Ingeniero de software",
    inventa: "Ingeniero de software frontend",
    cruce: "Desarrollador frontend",
  },
  en: {
    mercadoLibre: "Software Engineer",
    inventa: "Frontend Software Engineer",
    cruce: "Frontend Developer",
  },
  "pt-br": {
    mercadoLibre: "Engenheiro de software",
    inventa: "Engenheiro de software frontend",
    cruce: "Desenvolvedor frontend",
  },
};

export function getExperience(company: Company, locale: Locale) {
  const original = experiences[company];
  const copy = locale === "es" ? original : { ...original, ...translated[locale][company] };
  return { ...copy, title: roles[locale][company] };
}
