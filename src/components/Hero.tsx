import { useEffect, useId, useRef } from "react";
import { ArrowDown } from "lucide-react";
import type { Conteudo } from "@/content/tipos";
import { Rico } from "./Rico";
import avatar from "@/assets/avatar.webp";
import avatarSm from "@/assets/avatar-sm.webp";

/* Hero editorial e assimétrica: à esquerda, a frase de apresentação (com
   a serifada itálica nos trechos-chave) e as chamadas; à direita, o retrato
   (avatar diante de um círculo de areia, com um selo de texto girando em
   volta).

   Abertura (inspirada no "Henry", do 21st.dev): ao carregar, a saudação
   ("Olá, sou o Luan.") é digitada grande (no celular, acima do texto; do
   tablet para cima, no meio da tela), com o cursor piscando. A digitação é
   só CSS (os quadros saem de quadrosDigitacao, já no HTML do servidor),
   então começa no primeiro instante, sem esperar o JavaScript. Quando ela
   termina, o JS espera meio segundo e faz a saudação voar e encaixar no
   canto esquerdo do cabeçalho (Topo.tsx, [data-saudacao-destino]). Só
   então aparecem o menu (um item de cada vez) e o conteúdo da Hero (linha
   por linha).
   Quem controla é o atributo data-abertura do <html> (routes/__root.tsx
   e styles.css, "Abertura"). Com "reduzir movimento", recarregando a
   página no meio dela ou voltando ao site pouco tempo depois, a saudação
   já começa no cabeçalho. */
export function Hero({ c }: { c: Conteudo }) {
  const intro = useAbertura();
  const saudacao = c.hero.saudacao;
  return (
    <section id="topo" className="moldura relative flex min-h-svh flex-col pt-24 pb-6 md:pt-28">
      <div className="grid flex-1 items-center gap-6 md:grid-cols-12 md:gap-8">
        <div className="relative order-2 md:order-1 md:col-span-7">
          {/* a saudação sendo digitada: só aparece com o <html> em
              data-abertura="digitando" (styles.css, "Abertura") e some quando
              encaixa no cabeçalho */}
          <style dangerouslySetInnerHTML={{ __html: quadrosDigitacao(saudacao) }} />
          <span
            ref={intro}
            aria-hidden
            className="hero-saudacao"
            style={{ "--n": saudacao.length } as React.CSSProperties}
          >
            <span className="hero-saudacao-texto">{saudacao}</span>
            <span className="hero-cursor" />
          </span>
          <p className="entrar flex items-center gap-3 text-[0.82rem] text-mute">
            <span aria-hidden className="h-px w-8 bg-ink/30" />
            {c.hero.linha}
          </p>
          <h1
            className="entrar mt-6 text-[clamp(2.7rem,6.2vw,6.4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance"
            style={{ "--atraso": "80ms" } as React.CSSProperties}
          >
            <Rico texto={c.hero.titulo} classeEnfase="text-[1.07em] leading-[0.9]" />
          </h1>
          <p
            className="entrar mt-7 max-w-md text-[1.05rem] leading-relaxed text-ink/70"
            style={{ "--atraso": "180ms" } as React.CSSProperties}
          >
            {c.hero.texto}
          </p>
          <div
            className="entrar mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
            style={{ "--atraso": "260ms" } as React.CSSProperties}
          >
            <a
              href="#projetos"
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-3.5 pr-5 pl-6 text-[0.9rem] font-medium text-paper transition-colors duration-300 hover:bg-accent"
            >
              {c.hero.ctaProjetos}
              <ArrowDown
                aria-hidden
                className="size-4 transition-transform duration-500 ease-(--ease-expo) group-hover:translate-y-0.5"
              />
            </a>
            <a href="#sobre" className="link-sublinhado text-[0.95rem] font-medium">
              {c.hero.cta}
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 md:col-span-5">
          <Retrato c={c} />
        </div>
      </div>
    </section>
  );
}

/** Avatar diante do círculo de areia, com o selo de texto girando. */
function Retrato({ c }: { c: Conteudo }) {
  const ref = useParallax();
  const idAnel = useId();
  return (
    <div
      className="entrar relative mx-auto aspect-square w-[min(100%,19rem)] sm:w-[min(100%,24rem)] md:w-[min(100%,34rem)]"
      style={{ "--atraso": "150ms" } as React.CSSProperties}
    >
      <div aria-hidden className="absolute inset-[11%] rounded-full bg-sand" />

      <svg aria-hidden viewBox="0 0 200 200" className="girar absolute inset-0 h-full w-full text-ink/60">
        <defs>
          <path id={idAnel} d="M100,100 m-93,0 a93,93 0 1,1 186,0 a93,93 0 1,1 -186,0" />
        </defs>
        <text className="fill-current text-[6.6px] font-medium tracking-[0.3em] uppercase">
          <textPath href={`#${idAnel}`} textLength="580" lengthAdjust="spacing">
            {c.hero.anel}
          </textPath>
        </text>
      </svg>

      <div ref={ref} className="absolute inset-x-[17%] top-[6%] bottom-[9%] will-change-transform">
        <img
          src={avatar}
          srcSet={`${avatarSm} 600w, ${avatar} 1100w`}
          sizes="(min-width: 768px) 26rem, 15rem"
          alt={c.lang === "en" ? "3D illustration of Luan Santos" : "Ilustração 3D de Luan Santos"}
          width={1100}
          height={1407}
          fetchPriority="high"
          className="flutuar h-full w-full object-contain object-bottom drop-shadow-[0_28px_30px_rgb(60_40_20/0.22)]"
        />
      </div>
    </div>
  );
}

/** Desloca o avatar alguns pixels na direção do mouse, com suavização. */
function useParallax() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let alvoX = 0;
    let alvoY = 0;
    let x = 0;
    let y = 0;
    let quadro = 0;

    const mover = (e: PointerEvent) => {
      alvoX = (e.clientX / window.innerWidth - 0.5) * 2;
      alvoY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!quadro) quadro = requestAnimationFrame(passo);
    };
    const passo = () => {
      x += (alvoX - x) * 0.06;
      y += (alvoY - y) * 0.06;
      el.style.transform = `translate3d(${x * 14}px, ${y * 8}px, 0) rotate(${x * 1.6}deg)`;
      quadro = Math.abs(alvoX - x) + Math.abs(alvoY - y) > 0.001 ? requestAnimationFrame(passo) : 0;
    };

    window.addEventListener("pointermove", mover, { passive: true });
    return () => {
      window.removeEventListener("pointermove", mover);
      cancelAnimationFrame(quadro);
    };
  }, []);
  return ref;
}

/* Os quadros da digitação: meio segundo parado e depois uma letra por vez,
   com intervalos um pouco irregulares (75 a 135 ms) e um respiro depois de
   vírgula e ponto, como alguém digitando. A largura do texto cresce de 1ch
   em 1ch (a fonte é mono, toda letra tem a mesma largura). Os intervalos
   são fixos, e não sorteados, para o HTML do servidor e o do navegador
   saírem iguais. */
const ESPERA_DIGITACAO = 500;
function quadrosDigitacao(texto: string) {
  const tempos: number[] = [];
  let agora = ESPERA_DIGITACAO;
  for (let i = 0; i < texto.length; i++) {
    tempos.push(agora);
    agora += 75 + ((i * 37) % 61) + (/[,.]/.test(texto[i]!) ? 200 : 0);
  }
  const total = tempos[tempos.length - 1] ?? ESPERA_DIGITACAO;
  const quadros = tempos.map((ms, i) => `${+((ms / total) * 100).toFixed(3)}%{width:${i + 1}ch}`).join("");
  return `@keyframes digitar{0%{width:0}${quadros}}.hero-saudacao-texto{animation-duration:${total}ms}`;
}

/** O encaixe da abertura: quando a digitação (CSS) termina, espera meio
    segundo e faz a saudação voar até o lugar dela no cabeçalho: mede onde
    ela está e onde vai ficar, e anima o texto do cabeçalho do tamanho e da
    posição grandes até o lugar dele (só transform). Se o JS chegar
    atrasado, com a digitação já pronta, o encaixe sai na hora. */
function useAbertura() {
  const intro = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const raiz = document.documentElement;
    if (raiz.dataset.abertura !== "digitando") return;
    // recarregou no meio da página: pula a abertura
    if (window.scrollY > window.innerHeight * 0.3) {
      raiz.dataset.abertura = "pronta";
      return;
    }
    const texto = intro.current?.querySelector<HTMLElement>(".hero-saudacao-texto");
    let ativo = true;
    let timer = 0;

    const encaixar = () => {
      if (!ativo || raiz.dataset.abertura !== "digitando") return;
      const para = document.querySelector<HTMLElement>("[data-saudacao-destino]");
      if (!texto || !para) {
        raiz.dataset.abertura = "pronta";
        return;
      }
      const a = texto.getBoundingClientRect();
      const b = para.getBoundingClientRect();
      raiz.dataset.abertura = "encaixando";
      para.animate(
        [
          { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})` },
          { transform: "none" },
        ],
        { duration: 1100, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
      );
    };

    const digitacao = texto?.getAnimations?.()[0];
    const terminou = digitacao ? digitacao.finished.then(() => undefined, () => undefined) : Promise.resolve();
    void terminou.then(() => {
      if (ativo) timer = window.setTimeout(encaixar, 550);
    });
    return () => {
      ativo = false;
      window.clearTimeout(timer);
    };
  }, []);

  return intro;
}
