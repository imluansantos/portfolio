/* Dados fixos do site. */

export const SITE_URL = "https://imluansantos.com.br";

export const NOME = "Luan Santos";

// WhatsApp do botão flutuante (só números, com 55 e DDD).
export const WHATSAPP = "5554996409552";

/** Link do WhatsApp já com a mensagem escrita. */
export const linkWhatsapp = (mensagem: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

// E-mail de contato (fica visível no site).
export const EMAIL = "luansantosrvd@gmail.com";

/* Canais da seção de Contato, na ordem em que aparecem.
   `valor` é o que fica escrito; `href`, para onde o link leva.
   Com `href: null`, o canal aparece apagado e sem link. */
export type Canal = { id: "email" | "instagram" | "github" | "linkedin"; valor: string; href: string | null };

export const CANAIS: Canal[] = [
  { id: "email", valor: EMAIL, href: `mailto:${EMAIL}` },
  { id: "instagram", valor: "@_luansantosz", href: "https://www.instagram.com/_luansantosz/" },
  { id: "github", valor: "@imluansantos", href: "https://github.com/imluansantos" },
  { id: "linkedin", valor: "in/luansantosrvd", href: "https://www.linkedin.com/in/luansantosrvd/" },
];

/** Dados estruturados (schema.org, JSON-LD): quem é o Luan e o serviço que
    ele presta, para o Google entender a página (nome, cidade, contato e
    redes). Vão no <head> de cada idioma. */
function dadosEstruturados(descricao: string, lang: "pt-BR" | "en") {
  const en = lang === "en";
  const endereco = {
    "@type": "PostalAddress",
    addressLocality: "Bento Gonçalves",
    addressRegion: "RS",
    addressCountry: "BR",
  };
  const redes = CANAIS.filter((c) => c.id !== "email" && c.href).map((c) => c.href!);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#luan`,
        name: NOME,
        url: SITE_URL,
        jobTitle: en ? "Front-end developer" : "Desenvolvedor front-end",
        email: EMAIL,
        telephone: `+${WHATSAPP}`,
        address: endereco,
        sameAs: redes,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#servico`,
        name: en ? `${NOME} · Websites & Web Systems` : `${NOME} · Sites e Sistemas Web`,
        description: descricao,
        url: SITE_URL,
        image: `${SITE_URL}/og.jpg`,
        email: EMAIL,
        telephone: `+${WHATSAPP}`,
        address: endereco,
        areaServed: en ? "Brazil" : "Brasil",
        founder: { "@id": `${SITE_URL}/#luan` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        url: SITE_URL,
        name: NOME,
        inLanguage: ["pt-BR", "en"],
      },
    ],
  };
}

/** Meta tags de uma página (título, descrição, canonical, hreflang, Open
    Graph e dados estruturados). A imagem de compartilhamento é a
    public/og.jpg (print da Hero, 1200×630). */
export function seo({
  titulo,
  descricao,
  caminho,
  lang,
}: {
  titulo: string;
  descricao: string;
  caminho: "/" | "/en";
  lang: "pt-BR" | "en";
}) {
  const url = `${SITE_URL}${caminho === "/" ? "" : caminho}`;
  const imagem = `${SITE_URL}/og.jpg`;
  return {
    meta: [
      { title: titulo },
      { name: "description", content: descricao },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: NOME },
      { property: "og:locale", content: lang === "en" ? "en_US" : "pt_BR" },
      { property: "og:title", content: titulo },
      { property: "og:description", content: descricao },
      { property: "og:url", content: url },
      { property: "og:image", content: imagem },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: titulo },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: titulo },
      { name: "twitter:description", content: descricao },
      { name: "twitter:image", content: imagem },
      { "script:ld+json": dadosEstruturados(descricao, lang) },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "pt-BR", href: SITE_URL },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/en` },
      { rel: "alternate", hrefLang: "x-default", href: SITE_URL },
    ],
  };
}
