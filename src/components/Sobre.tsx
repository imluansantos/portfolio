import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCw } from "lucide-react";
import type { Conteudo } from "@/content/tipos";
import { CANAIS, NOME } from "@/lib/site";
import { Rico, partes } from "./Rico";
import { CabecalhoCentral } from "./Secao";
import { IconeCanal } from "./Icones";
import retrato from "@/assets/retrato.webp";
import retratoSm from "@/assets/retrato-sm.webp";
import retratoForma from "@/assets/retrato-forma.png";

/* ─────────────────────────────────────────────────────────────────────────────
   SOBRE — texto que acende

   Segue a linguagem da seção Projetos: título centralizado e um conteúdo
   que reage à rolagem.
   • À esquerda, o retrato: a foto recortada dentro da forma na cor de destaque (dois
     quadrados arredondados com uma "cintura"), o nome, o cargo e os links.
     No celular e no tablet, a foto fica menor e o nome, o cargo e os
     links vão ao lado dela (a foto inteira cabe na tela junto com eles).
   • A foto é a frente de um cartão de apresentação que vira (styles.css,
     "cartão que vira"). Com o mouse em cima, ele vira da direita para a
     esquerda (só no computador; no celular e no tablet, só clicando) e
     mostra o verso, em duas cores divididas na cintura: em
     cima, no azul de destaque (a mesma cor da forma atrás da foto), o
     cargo e uma frase, em letra clara; embaixo, no papel, a ficha
     (formação, experiência e tecnologias) e o botão "Ver projetos". O
     mouse saindo, ele volta. Clicar fixa o verso
     (o mouse saindo não desvira); clicar de novo volta para a foto. No
     toque, cada toque vira. Uma etiqueta embaixo da foto avisa ("Passe o
     mouse" no computador / "Clique no card" no celular e no tablet). No celular, o cartão inteiro (foto +
     nome) vira.
   • À direita, o parágrafo: as palavras começam apagadas e vão ganhando
     tinta conforme a pessoa rola; os trechos em *asteriscos* saem na
     serifada itálica, na cor de destaque. Fica centrado na altura do
     retrato.

   A página nunca trava: o bloco rola normal e as palavras acendem enquanto
   o parágrafo sobe pela tela (começam quando ele entra pelo pé da tela e
   terminam quando ele chega perto do meio). Com "reduzir movimento", o
   texto já aparece inteiro.
   ──────────────────────────────────────────────────────────────────────── */

const REDES = CANAIS.filter((canal) => canal.id === "linkedin" || canal.id === "instagram").reverse();

/** Estado do cartão: virado com o mouse em cima (só mouse, e só no
    layout de computador, a partir de 64rem: no celular e no tablet ele
    vira só com clique ou toque, nunca ao rolar a página com o cursor
    passando por cima) ou fixado com clique. Clicar quando ele está virado só pelo mouse fixa o verso;
    clicar quando está fixado volta para a foto, e o mouse em cima só vira
    de novo depois de sair e entrar outra vez. */
function useVirar() {
  const [fixo, setFixo] = useState(false);
  const [sobre, setSobre] = useState(false);
  const [segura, setSegura] = useState(false);
  const virado = fixo || (sobre && !segura);
  return {
    virado,
    alternar: () => {
      if (fixo) {
        setFixo(false);
        setSegura(true);
      } else {
        setFixo(true);
        setSegura(false);
      }
    },
    entrar: (e: React.PointerEvent) =>
      e.pointerType === "mouse" && matchMedia("(min-width: 64rem)").matches && setSobre(true),
    sair: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setSobre(false);
      setSegura(false);
    },
  };
}

/** Altura do cartão: o verso fica por cima da frente, fora do fluxo, e
    pode ser mais alto que ela (no celular, bem mais). Ao virar, a altura
    acompanha a face que aparece, em transição (styles.css: cresce antes
    de o verso aparecer e encolhe depois de ele sumir), para o texto de
    baixo descer/subir suave em vez de pular. Com a foto, a altura volta a
    ser a natural (sem JS, ela já é a da foto: nada pula ao carregar). */
function useAltura(virado: boolean) {
  const corpo = useRef<HTMLDivElement>(null);
  const frente = useRef<HTMLDivElement>(null);
  const verso = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = corpo.current;
    const f = frente.current;
    const v = verso.current;
    if (!el || !f || !v) return;
    // o verso nunca é menor que a frente (no computador, cobre a foto toda)
    const alvo = () => {
      v.style.minHeight = `${f.offsetHeight}px`;
      return virado ? v.offsetHeight : f.offsetHeight;
    };
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const de = el.offsetHeight;
    const para = alvo();
    if (de === para || parado) {
      el.style.height = virado ? `${para}px` : "";
    } else {
      el.style.height = `${de}px`;
      void el.offsetHeight; // aplica a altura de partida antes de animar
      el.style.height = `${para}px`;
    }
    const fim = (e: TransitionEvent) => {
      if (e.target === el && e.propertyName === "height" && !virado) el.style.height = "";
    };
    // tela mudou de tamanho: com o verso à mostra, acompanha a altura dele
    const ro = new ResizeObserver(() => {
      const a = alvo();
      if (virado) el.style.height = `${a}px`;
    });
    ro.observe(f);
    ro.observe(v);
    el.addEventListener("transitionend", fim);
    return () => {
      ro.disconnect();
      el.removeEventListener("transitionend", fim);
    };
  }, [virado]);

  return { corpo, frente, verso };
}

/** Contorno do verso: a mesma forma da foto (dois quadrados arredondados
    empilhados, com a "cintura" côncava dos dois lados), desenhada no
    tamanho do cartão. As medidas são as da forma da foto
    (retrato-forma.png: raio 0,24, sobreposição 0,012 e concordância 0,085
    da largura); fora do 4:5 (celular e tablet), a medida base é o lado
    menor, para os cantos e a cintura não esticarem. */
function formaCartao(w: number, h: number) {
  const u = Math.min(w, h / 1.25);
  const r = 0.24 * u;
  const o = 0.012 * u;
  const f = 0.085 * u;
  const m = h / 2;
  const ya = m - (r - o); // centro do canto de baixo do quadrado de cima
  const yb = m + (r - o); // centro do canto de cima do quadrado de baixo
  const cx = r - Math.sqrt((r + f) ** 2 - (r - o) ** 2); // centro da curva da cintura
  // onde a curva da cintura encontra os cantos
  const k = f / (r + f);
  const tx = cx + (r - cx) * k;
  const tya = m + (ya - m) * k;
  const tyb = m + (yb - m) * k;
  const n = (v: number) => Math.round(v * 100) / 100;
  const arco = (raio: number, horario: 0 | 1, x: number, y: number) =>
    `A${n(raio)} ${n(raio)} 0 0 ${horario} ${n(x)} ${n(y)}`;
  const inteira = [
    `M${n(r)} 0H${n(w - r)}`,
    arco(r, 1, w, r),
    `V${n(ya)}`,
    arco(r, 1, w - tx, tya),
    arco(f, 0, w - tx, tyb),
    arco(r, 1, w, yb),
    `V${n(h - r)}`,
    arco(r, 1, w - r, h),
    `H${n(r)}`,
    arco(r, 1, 0, h - r),
    `V${n(yb)}`,
    arco(r, 1, tx, tyb),
    arco(f, 0, tx, tya),
    arco(r, 1, 0, ya),
    `V${n(r)}`,
    arco(r, 1, r, 0),
    "Z",
  ].join("");
  // a metade de cima (o azul): o mesmo contorno até o ponto mais fundo da
  // cintura dos dois lados, fechado por uma reta na altura da cintura
  const fundo = cx + f; // ponto mais fundo da cintura, a partir da borda
  const cima = [
    `M${n(r)} 0H${n(w - r)}`,
    arco(r, 1, w, r),
    `V${n(ya)}`,
    arco(r, 1, w - tx, tya),
    arco(f, 0, w - fundo, m),
    `H${n(fundo)}`,
    arco(f, 0, tx, tya),
    arco(r, 1, 0, ya),
    `V${n(r)}`,
    arco(r, 1, r, 0),
    "Z",
  ].join("");
  return { inteira, cima };
}

/** Redesenha o contorno do verso sempre que ele muda de tamanho (só mexe
    nos atributos do SVG, sem renderizar o React de novo): o papel claro,
    inteiro, e por cima a metade azul, até a cintura. */
function useForma(verso: React.RefObject<HTMLDivElement | null>) {
  const forma = useRef<SVGPathElement>(null);
  useEffect(() => {
    const v = verso.current;
    const p = forma.current;
    const svg = p?.ownerSVGElement;
    if (!v || !p || !svg) return;
    const desenhar = () => {
      const w = v.offsetWidth;
      const h = v.offsetHeight;
      if (!w || !h) return;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const { inteira, cima } = formaCartao(w, h);
      p.setAttribute("d", inteira);
      svg.querySelector(".cartao-papel-cima")?.setAttribute("d", cima);
    };
    desenhar();
    const ro = new ResizeObserver(desenhar);
    ro.observe(v);
    return () => ro.disconnect();
  }, [verso]);
  return forma;
}

/** nome, cargo e links (no celular, dentro da frente do cartão; no
    computador, embaixo dele) */
function Legenda({ c, className }: { c: Conteudo; className: string }) {
  return (
    <div className={className}>
      <span className="block text-[1.35rem] leading-tight font-semibold tracking-[-0.03em] sm:text-[1.45rem]">{NOME}</span>
      <span className="mt-1 block text-[0.9rem] text-mute lg:mt-1.5 lg:text-[0.92rem]">{c.sobre.cargo}</span>
      {/* no celular, -ml alinha o desenho do ícone com o texto */}
      <span className="mt-2.5 -ml-2.5 flex gap-1 lg:mt-4 lg:ml-0 lg:justify-center">
        {REDES.map((canal) => (
          <a
            key={canal.id}
            href={canal.href ?? undefined}
            target="_blank"
            rel="me noopener"
            aria-label={c.contato.canais[canal.id]}
            className="grid size-10 place-items-center rounded-full text-ink transition-colors duration-300 hover:text-accent"
          >
            <IconeCanal id={canal.id} className="size-[1.3rem]" />
          </a>
        ))}
      </span>
    </div>
  );
}

export function Sobre({ c }: { c: Conteudo }) {
  const paragrafo = useRef<HTMLParagraphElement>(null);
  const cartao = useVirar();
  const altura = useAltura(cartao.virado);
  const forma = useForma(altura.verso);
  const v = c.sobre.cartao;

  const palavras = separarPalavras(c.sobre.texto);

  useAcender(paragrafo);

  return (
    <section id="sobre" className="moldura scroll-mt-16 py-11 md:py-24">
      <div className="relative pt-5 md:pt-8">
        <span aria-hidden className="linha-desenhar absolute inset-x-0 top-0 h-px bg-line" />

        <div>
          <div className="mx-auto max-w-[74rem]">
            <CabecalhoCentral numero="01" rotulo={c.sobre.rotulo} titulo={c.sobre.titulo} />

            <div className="mt-7 grid items-center gap-x-14 gap-y-8 md:mt-12 lg:mt-14 lg:grid-cols-12">
              {/* ── retrato: cartão que vira ── */}
              <div className="revelar w-full lg:col-span-4 lg:mx-auto lg:max-w-[21rem]">
                <div
                  className="cartao-virar"
                  data-virado={cartao.virado ? "" : undefined}
                  onPointerEnter={cartao.entrar}
                  onPointerLeave={cartao.sair}
                  // clicar em qualquer ponto vira (menos nos links do celular)
                  onClick={(e) => !(e.target as Element).closest("a") && cartao.alternar()}
                >
                  <div ref={altura.corpo} className="cartao-corpo">
                    {/* frente: a foto (e, no celular, o nome ao lado) */}
                    <div ref={altura.frente} className="cartao-frente flex items-center gap-5 sm:gap-8 lg:block">
                      <button
                        type="button"
                        aria-pressed={cartao.virado}
                        aria-label={c.sobre.virar}
                        className="cartao-foto relative block aspect-[4/5] w-[44%] max-w-[12rem] shrink-0 lg:w-full lg:max-w-none"
                      >
                        {/* a forma é pintada com a cor de destaque e a foto
                            recortada fica por cima */}
                        <span
                          aria-hidden
                          className="absolute inset-0 bg-accent"
                          style={{
                            maskImage: `url(${retratoForma})`,
                            WebkitMaskImage: `url(${retratoForma})`,
                            maskSize: "100% 100%",
                            WebkitMaskSize: "100% 100%",
                          }}
                        />
                        <img
                          src={retrato}
                          srcSet={`${retratoSm} 400w, ${retrato} 640w`}
                          sizes="(min-width: 1024px) 336px, (min-width: 640px) 192px, 44vw"
                          width={640}
                          height={800}
                          alt={c.sobre.foto}
                          loading="lazy"
                          decoding="async"
                          className="relative block aspect-[4/5] w-full"
                        />
                        {/* etiqueta: avisa que o cartão vira */}
                        <span aria-hidden className="cartao-dica">
                          <RotateCw className="size-3 shrink-0" />
                          <span className="dica-mouse">{c.sobre.dica.mouse}</span>
                          <span className="dica-toque">{c.sobre.dica.toque}</span>
                        </span>
                      </button>
                      <Legenda c={c} className="min-w-0 lg:hidden" />
                    </div>

                    {/* verso: o cartão de apresentação em dois lobos, um em
                        cada metade da forma: o de cima azul, o de baixo papel */}
                    <div ref={altura.verso} className="cartao-verso" aria-hidden={!cartao.virado}>
                      {/* o papel do cartão, com o mesmo recorte da foto */}
                      <svg aria-hidden className="cartao-papel">
                        <defs>
                          <linearGradient id="cartao-papel-tom" x1="0" y1="0" x2="0.35" y2="1">
                            <stop offset="0" stopColor="#fefdfb" />
                            <stop offset="1" stopColor="#f6f2ea" />
                          </linearGradient>
                        </defs>
                        <path ref={forma} />
                        {/* a metade de cima, até a cintura, no azul */}
                        <path className="cartao-papel-cima" />
                      </svg>
                      {/* lobo de cima: identidade, em letra clara sobre o azul */}
                      <div className="min-w-0 self-center text-paper">
                        <p className="text-[1.32rem] leading-[1.06] font-semibold tracking-[-0.038em] text-balance">
                          {/* a ênfase num azul bem claro (o claro do destaque, clareado) */}
                          <Rico
                            texto={v.titulo}
                            classeEnfase="text-[1.1em] text-[color-mix(in_srgb,var(--color-accent-soft)_50%,white)]"
                          />
                        </p>
                        <p className="mt-2 max-w-[34rem] text-[0.78rem] leading-[1.45] text-pretty text-paper/90">{v.texto}</p>
                      </div>

                      {/* lobo de baixo: a ficha (rótulo em mono, fio em cima) */}
                      <div className="min-w-0 self-center">
                        <dl>
                          {v.itens.map((item) => (
                            <div key={item.titulo} className="cartao-ficha">
                              <dt className="font-mono text-[0.54rem] leading-[1.25] font-medium tracking-[0.16em] text-ink/60 uppercase">
                                {item.titulo}
                              </dt>
                              <dd
                                className={`mt-0.5 leading-[1.35] text-ink/85 ${item.umaLinha ? "cartao-linha" : "text-[0.76rem] text-pretty"}`}
                              >
                                {/* a ênfase (ex.: "2+ anos") é a mesma serifada azul do título */}
                                <Rico texto={item.texto} classeEnfase="text-[1.15em] leading-none text-accent" />
                                {item.nota && <span className="block text-[0.66rem] text-ink/60">{item.nota}</span>}
                              </dd>
                            </div>
                          ))}
                        </dl>
                        <div className="mt-2 flex justify-center">
                          {/* com a foto à mostra, o botão fica fora do Tab */}
                          <a href="#projetos" tabIndex={cartao.virado ? undefined : -1} className="cartao-cta">
                            {v.cta}
                            <ArrowRight aria-hidden className="size-3 shrink-0" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <Legenda c={c} className="mt-6 hidden text-center lg:block" />
              </div>

              {/* ── texto que acende ── */}
              <div className="lg:col-span-8">
                <p
                  ref={paragrafo}
                  className="sobre-texto text-[clamp(1.12rem,2vw,1.95rem)] leading-[1.42] font-medium tracking-[-0.02em] text-pretty lg:leading-[1.38]"
                  style={{ "--n": palavras.length } as React.CSSProperties}
                >
                  {palavras.map((p, i) => (
                    <Fragment key={i}>
                      {p.espaco && " "}
                      <span
                        className={`palavra ${p.enfase ? "font-serif text-[1.08em] font-normal tracking-[-0.01em] text-accent italic" : ""}`}
                        style={{ "--i": i } as React.CSSProperties}
                      >
                        {p.t}
                      </span>
                    </Fragment>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Quebra o texto em palavras, guardando quais estão em *ênfase* e se havia
    espaço antes de cada uma (a vírgula logo depois de um trecho em ênfase
    continua grudada nele). */
function separarPalavras(texto: string) {
  const palavras: { t: string; enfase: boolean; espaco: boolean }[] = [];
  let espacoPendente = false;
  for (const parte of partes(texto)) {
    for (const m of parte.t.matchAll(/(\s*)(\S+)/g)) {
      palavras.push({
        t: m[2]!,
        enfase: parte.enfase,
        espaco: palavras.length > 0 && (m[1]!.length > 0 || espacoPendente),
      });
      espacoPendente = false;
    }
    espacoPendente = /\s$/.test(parte.t);
  }
  return palavras;
}

/** Calcula quanto do parágrafo já "acendeu" (0 a 1) e escreve em --p:
    0 quando o topo dele entra pelo pé da tela (90% da altura), 1 quando
    ele sobe meia tela. Só lê a posição do parágrafo, uma vez por quadro e
    só quando a página rola. */
function useAcender(paragrafo: React.RefObject<HTMLParagraphElement | null>) {
  useEffect(() => {
    const p = paragrafo.current;
    if (!p) return;

    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    let quadro = 0;
    let ultimo = "";

    const atualizar = () => {
      quadro = 0;
      const vh = window.innerHeight;
      const progresso = reduzir.matches ? 1 : (vh * 0.9 - p.getBoundingClientRect().top) / (vh * 0.5);
      const valor = Math.min(1, Math.max(0, progresso)).toFixed(3);
      if (valor !== ultimo) {
        ultimo = valor;
        p.style.setProperty("--p", valor);
      }
    };

    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };

    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    reduzir.addEventListener("change", pedir);
    atualizar();

    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      reduzir.removeEventListener("change", pedir);
    };
  }, [paragrafo]);
}
