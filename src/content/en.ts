import type { Conteudo } from "./tipos";

/* English copy. Mirrors pt.ts. *asterisks* = serif italic. */

export const en: Conteudo = {
  lang: "en",
  meta: {
    titulo: "Luan Santos | Front-end developer",
    descricao:
      "Front-end developer in Bento Gonçalves, Brazil. Websites and web systems built from scratch, with custom code, a focus on performance and careful design.",
  },
  idioma: { atual: "EN", outro: "PT", href: "/", rotulo: "Ler em português" },
  nav: [
    { id: "sobre", rotulo: "About" },
    { id: "servicos", rotulo: "Services" },
    { id: "projetos", rotulo: "Work" },
    { id: "contato", rotulo: "Contact" },
  ],
  hero: {
    // the greeting font only ships these letters (routes/__root.tsx, Courier Prime)
    saudacao: "Hi, I’m Luan.",
    linha: "Front-end developer · Bento Gonçalves, Brazil",
    titulo: "Web development focused on *design, performance* and *custom code.*",
    texto:
      "Design and code written by hand. I build light, functional digital experiences that are easy to maintain, without relying on ready-made templates.",
    ctaProjetos: "See the work",
    cta: "About me",
    anel: "Luan Santos · Front-end developer · Built from scratch · ",
  },
  projetos: {
    rotulo: "Work",
    titulo: "Selected *work*",
    subtitulo: "A few of the projects I'm proudest of, each one built from scratch.",
    verProjeto: "View case study",
    emBreve: "Coming soon",
    abrir: "View project",
    caso: {
      rotulo: "Case study",
      desafio: "The challenge",
      solucao: "The solution",
      resultado: "The delivery",
      depoimento: "In the client's words",
      proprio: "Own project",
      visitar: "Visit the site",
      fechar: "Close",
      proximo: "Next project",
      navegar: "Browse the site",
      navegarDica: "The real site, right here in the portfolio.",
      carregando: "Loading the site…",
      parar: "Stop browsing",
      computador: "Desktop",
      celular: "Mobile",
    },
    itens: [
      {
        id: "bella-vista",
        nome: "Pousada Bella Vista",
        ano: "2026",
        resumo: "Website and booking request system for a family inn in Brazil's wine valley.",
        href: "https://pousadabellavista.com.br",
        caso: {
          ficha: [
            { rotulo: "Client", valor: "Pousada Bella Vista" },
            { rotulo: "Scope", valor: "Website, booking & SEO" },
            { rotulo: "Tools", valor: "React · TanStack · Tailwind" },
            { rotulo: "Year", valor: "2026" },
          ],
          desafio:
            "The inn needed a website that matched the experience it offers: showing the suites, the breakfast and the wine valley in photos that make you want to go, and turning that interest into a *booking request* without sending guests to another platform.",
          solucao:
            "I designed and built the site from scratch, with a wine-and-paper identity that speaks to the region. At its heart is a custom booking request system: guests pick a suite and dates on a calendar with live availability and send everything over WhatsApp, already filled in.",
          decisoes: [
            {
              titulo: "Booking in 4 steps",
              texto:
                "Suite, dates, guests and review. Availability comes from a spreadsheet the inn updates itself, and the request is saved to finish later.",
            },
            {
              titulo: "Light on any screen",
              texto: "WebP images in several sizes, lazy loading and code split per page.",
            },
            {
              titulo: "Ready for Google",
              texto:
                "Title, description and share image on every page, a sitemap and structured data for lodging and FAQs.",
            },
            {
              titulo: "Privacy done right",
              texto:
                "Cookie notice and Google Analytics loaded only after consent, with its own privacy and cookie policies.",
            },
          ],
          resultados: [
            {
              valor: "100",
              unidade: "/100",
              titulo: "Desktop performance",
              texto: "A perfect score on Google's PageSpeed. The site opens instantly, keeps visitors around and earns points in search.",
            },
            {
              valor: "0%",
              unidade: "commission",
              titulo: "Direct bookings",
              texto: "Requests made on the site go straight to the inn's WhatsApp, with no platform in between charging per booking.",
            },
            {
              valor: "4",
              unidade: "steps",
              titulo: "From click to request",
              texto: "Suite, dates, guests and review. The request arrives complete, with no back-and-forth to figure out what the guest wants.",
            },
          ],
          notaResultados: "Performance measured with PageSpeed Insights, November 2026.",
          depoimento: {
            texto:
              "Before the website, the inn was only on social media. Luan was really attentive, listened to my ideas and translated the inn's style into the site perfectly. The result is beautiful, easy to navigate and carries Pousada Bella Vista's identity in every detail. I definitely recommend his work!",
            nome: "Natália Schuh",
            cargo: "Owner of Pousada Bella Vista",
          },
        },
      },
      {
        id: "all-frames",
        nome: "All Frames Technology",
        ano: "2026",
        resumo: "Website for a gaming PC building, upgrade and custom-build shop in southern Brazil.",
        href: "https://allframestechnology.com.br",
        caso: {
          ficha: [
            { rotulo: "Client", valor: "All Frames Technology" },
            { rotulo: "Scope", valor: "Website & build portfolio" },
            { rotulo: "Timeline", valor: "3 weeks" },
            { rotulo: "Year", valor: "2026" },
          ],
          desafio:
            "All Frames started on Instagram and later opened a shop downtown. It was missing a home of its own online: a place to show the PCs the team builds, explain the services and give newcomers *the confidence of a real store*.",
          solucao:
            "I created a dark, straightforward site with a gaming-bench feel, where the PCs themselves are the stars. Every build got its own page with parts and process, and every path leads to a quote over WhatsApp.",
          decisoes: [
            {
              titulo: "Build portfolio",
              texto: "Each PC has a page with specs and process, so customers see the craft before asking for a quote.",
            },
            {
              titulo: "Services, plainly",
              texto: "Building, upgrades, customisation and tech support, each with a real photo from the shop.",
            },
            {
              titulo: "Local trust",
              texto: "The team with names and roles, an address with a map and reviews from local customers.",
            },
            {
              titulo: "Questions answered",
              texto: "FAQs grouped by topic: quotes and timelines, building, payment and after-sales.",
            },
          ],
          resultados: [
            {
              valor: "3",
              unidade: "weeks",
              titulo: "From scratch to live",
              texto: "From the first sketch to the site live on the shop's domain, with custom design and code.",
            },
            {
              valor: "9",
              unidade: "builds",
              titulo: "A portfolio that sells",
              texto: "Every PC the team builds has its own page, so customers see the craft before asking for a quote.",
            },
            {
              valor: "1",
              unidade: "tap",
              titulo: "To a quote",
              texto: "From any page, one button goes straight to the shop's WhatsApp, with no form in the way.",
            },
          ],
          depoimento: {
            texto:
              "The website turned out great and went beyond our expectations, and the whole process was quick, just as agreed. Our communication was clear, which helped us meet every deadline. All Frames is completely satisfied with the result!",
            nome: "Rai Feil dos Santos",
            cargo: "Partner at All Frames Technology",
          },
        },
      },
    ],
  },
  sobre: {
    rotulo: "About",
    titulo: "A little *about me*",
    cargo: "Websites & Web Systems",
    foto: "Photo of Luan Santos",
    texto:
      "I'm based in Bento Gonçalves, in southern Brazil's wine region, and I build websites and web systems *from scratch*, no templates. I like lean interfaces, well-set type and pages that *load fast*, because that is what makes people stay. Every project ships with its own code, built to last and easy to update. I prefer working close to the client, understanding the business before designing the first screen.",
    dica: { mouse: "Hover to flip", toque: "Click the card" },
    virar: "Flip the card to see more about me",
    cartao: {
      titulo: "*Website & Software* Developer",
      texto: "I build websites and systems that load fast and are easy to use, on phone and computer.",
      itens: [
        {
          titulo: "Education",
          // fixed spaces ( ): if it wraps, "Development · UCS" moves together
          texto: "Systems Analysis and Development · UCS",
          nota: "Expected graduation: 2028",
        },
        { titulo: "Experience", texto: "*2+ years* building web projects" },
        { titulo: "Technologies", texto: "TypeScript · React · Tailwind CSS · Node.js", umaLinha: true },
      ],
      cta: "View projects",
    },
  },
  servicos: {
    rotulo: "Services",
    titulo: "What *I do*",
    intro: "From the first sketch to the published site, with the same care at every step.",
    itens: [
      {
        id: "sites",
        chamada: "Online presence",
        titulo: "Websites & *landing pages*",
        texto: "Interfaces designed around the user experience, with a focus on performance and original design.",
      },
      {
        id: "catalogos",
        chamada: "Product showcase",
        titulo: "Online *catalogs*",
        texto: "Showcase and catalog systems connected to WhatsApp, organized to make browsing easy for customers.",
      },
      {
        id: "sistemas",
        chamada: "Any system",
        titulo: "Custom *systems*",
        texto:
          "Solutions built for your business's specific workflow. Custom code, organized and easy to maintain.",
      },
      {
        id: "seo",
        chamada: "Search & speed",
        titulo: "SEO & *performance*",
        texto:
          "The basics done right: meta tags, structured data, sitemaps and optimized images for fast loading.",
      },
      {
        id: "whatsapp",
        chamada: "Automated support",
        titulo: "*WhatsApp* bots",
        texto:
          "Support automation that speeds up first contact and keeps requests organized.",
        conversa: {
          nome: "Support",
          status: "online",
          mensagens: [
            { de: "cliente", texto: "Hi! Any rooms free this weekend?" },
            { de: "robo", texto: "Yes! For how many guests?" },
            { de: "cliente", texto: "Two, Friday to Sunday." },
            { de: "robo", texto: "Got it! Sending you the free suites." },
          ],
        },
      },
    ],
  },
  contato: {
    rotulo: "Contact",
    chamada: "Let's talk",
    titulo: "Got an idea? *Reach out.*",
    texto: "Tell me about your project. We'll have a no-strings chat and I'll send you a written proposal.",
    canais: { email: "Email", instagram: "Instagram", whatsapp: "WhatsApp", github: "GitHub", linkedin: "LinkedIn" },
  },
  whatsapp: {
    // a mensagem fica em português nas duas versões do site
    mensagem: "Olá, Luan! Vi seu portfólio e gostaria de conversar sobre um projeto.",
    rotulo: "Chat on WhatsApp",
  },
  rodape: {
    feito: "Made with my own code *and lots of coffee*",
    status: "Available for new projects",
    direitos: "All rights reserved.",
    topo: "Back to top",
  },
};
