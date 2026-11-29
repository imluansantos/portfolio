import { HeadContent, Outlet, Scripts, createRootRoute, useLocation } from "@tanstack/react-router";
import type { ReactNode } from "react";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#f2eee6" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // só os pesos usados: Inter Tight 400/500/600 e Instrument Serif normal e itálica
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap",
      },
      // Courier Prime só com as letras da saudação ("Olá, sou o Luan." e
      // "Hi, I’m Luan."): um arquivo de poucos KB. Se mudar a saudação em
      // pt.ts ou en.ts, acrescente aqui as letras novas.
      {
        rel: "stylesheet",
        href: `https://fonts.googleapis.com/css2?family=Courier+Prime&text=${encodeURIComponent("Olá,souLanHiI’m. ")}&display=swap`,
      },
      // favicon: o "L" da marca, em tinta (#151412) e papel
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: Outlet,
  notFoundComponent: NaoEncontrada,
});

/* Abertura (Hero.tsx, useAbertura): antes de a página aparecer, marca o
   <html> com data-abertura="digitando" para o conteúdo da Hero e o menu
   começarem escondidos enquanto a saudação é digitada. Só na página
   inicial, sem "#" no endereço, sem "reduzir movimento" e só se a pessoa
   ficou um tempo fora do site (AUSENCIA_ABERTURA): o navegador guarda a
   hora da última passagem (ao abrir e ao sair de qualquer página), então
   recarregar, trocar de idioma ou voltar logo depois não repete. Para ver
   de novo enquanto mexe no site, ponha ?abertura no endereço. Se o JS não
   carregar, em 6 s tudo aparece do mesmo jeito. */
const AUSENCIA_ABERTURA = 30 * 60 * 1000; // 30 min
const SCRIPT_ABERTURA = `(function(){try{var d=document.documentElement,p=location.pathname,k="luan-abertura",agora=Date.now(),ultima=0;try{ultima=+localStorage.getItem(k)||0;localStorage.setItem(k,String(agora));addEventListener("pagehide",function(){try{localStorage.setItem(k,String(Date.now()))}catch(e){}})}catch(e){}if(p!=="/"&&p!=="/en"&&p!=="/en/")return;if(agora-ultima<${AUSENCIA_ABERTURA}&&!/[?&]abertura\\b/.test(location.search))return;if(location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.dataset.abertura="digitando";setTimeout(function(){if(d.dataset.abertura==="digitando")d.dataset.abertura="pronta"},6000)}catch(e){}})();`;

const SEM_JS =
  ".revelar,.titulo-revelar,.linha-desenhar,.imagem-revelar,.imagem-revelar>*,.fio-descer{opacity:1;transform:none;clip-path:none}";

function RootShell({ children }: { children: ReactNode }) {
  // idioma do <html> segue o endereço: /en em inglês, o resto em português
  const { pathname } = useLocation();
  const lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt-BR";
  return (
    // o script da abertura mexe no <html> antes do React: sem aviso de diferença
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_ABERTURA }} />
        {/* sem JavaScript, as seções aparecem direto (sem a animação de entrada) */}
        <noscript dangerouslySetInnerHTML={{ __html: `<style>${SEM_JS}</style>` }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function NaoEncontrada() {
  return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <div>
        <p className="font-serif text-2xl text-mute italic">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
          Página não encontrada
        </h1>
        <a href="/" className="link-sublinhado mt-8 inline-block text-sm text-ink/70">
          Voltar para o início
        </a>
      </div>
    </main>
  );
}
