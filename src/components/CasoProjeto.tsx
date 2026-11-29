import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { ArrowRight, ArrowUpRight, Lock, Monitor, MousePointer2, Smartphone, X } from "lucide-react";
import type { Conteudo, Projeto } from "@/content/tipos";
import { CAPA, PREVIA } from "@/data/projetos";
import { pausarRolagem } from "@/lib/rolagem";
import { Rico } from "./Rico";
import { MessageLoading } from "./ui/message-loading";

export type CasoApi = { abrir: (id: Projeto["id"]) => void };
type Fase = "fechado" | "aberto" | "fechando";

const SELETOR_ANIMADOS = ":is(.revelar, .titulo-revelar, .linha-desenhar, .imagem-revelar):not(.visivel)";
const semMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const dois = (n: number) => String(n).padStart(2, "0");
const atraso = (ms: number) => ({ "--atraso": `${ms}ms` }) as React.CSSProperties;
const LARGURA = "mx-auto w-full max-w-[76rem] px-5 sm:px-8";

export function CasoProjeto({ c, ref }: { c: Conteudo; ref?: Ref<CasoApi> }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const rolagem = useRef<HTMLDivElement>(null);
  const progresso = useRef<HTMLSpanElement>(null);
  const folha = useRef<HTMLDivElement>(null);
  const arraste = useRef<{ y: number; t: number; dy: number } | null>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const origem = useRef<HTMLElement | null>(null);
  const [id, setId] = useState<Projeto["id"] | null>(null);
  const [fase, setFase] = useState<Fase>("fechado");
  const [trocando, setTrocando] = useState(false);

  const itens = c.projetos.itens;
  const indice = itens.findIndex((p) => p.id === id);
  const projeto = indice >= 0 ? itens[indice] : null;
  const proximo = indice >= 0 && itens.length > 1 ? itens[(indice + 1) % itens.length] : null;
  const abrir = useCallback((novo: Projeto["id"]) => {
    const d = dialogo.current;
    if (!d || d.open) return;
    origem.current = document.activeElement as HTMLElement | null;
    setId(novo);
    const raiz = document.documentElement;
    raiz.style.setProperty("--barra", `${window.innerWidth - raiz.clientWidth}px`);
    raiz.style.setProperty("--origem-y", `${window.scrollY + window.innerHeight / 2}px`);
    raiz.classList.add("caso-aberto");
    pausarRolagem(true);
    d.showModal();
    history.pushState({ ...history.state, caso: novo }, "", window.location.href);
    requestAnimationFrame(() => requestAnimationFrame(() => setFase("aberto")));
  }, []);

  const encerrar = useCallback(() => {
    const d = dialogo.current;
    if (!d || !d.open) return;
    setFase("fechando");
    document.documentElement.classList.remove("caso-aberto");
    pausarRolagem(false);
    window.setTimeout(
      () => {
        d.close();
        if (folha.current) folha.current.style.cssText = "";
        setFase("fechado");
        setId(null);
        origem.current?.focus({ preventScroll: true });
      },
      semMovimento() ? 0 : 520,
    );
  }, []);

  const fechar = useCallback(() => {
    if (history.state?.caso) history.back();
    else encerrar();
  }, [encerrar]);

  useImperativeHandle(ref, () => ({ abrir }), [abrir]);

  useEffect(() => {
    const aoPedir = (e: Event) => abrir((e as CustomEvent<Projeto["id"]>).detail);
    window.addEventListener("abrir-caso", aoPedir);
    return () => window.removeEventListener("abrir-caso", aoPedir);
  }, [abrir]);

  useEffect(() => {
    const aoVoltar = () => {
      if (dialogo.current?.open && !history.state?.caso) encerrar();
    };
    window.addEventListener("popstate", aoVoltar);
    return () => window.removeEventListener("popstate", aoVoltar);
  }, [encerrar]);

  const irPara = (novo: Projeto["id"]) => {
    if (semMovimento()) {
      setId(novo);
      rolagem.current?.scrollTo({ top: 0 });
    } else {
      setTrocando(true);
      window.setTimeout(() => {
        setId(novo);
        rolagem.current?.scrollTo({ top: 0 });
        setTrocando(false);
      }, 320);
    }
    history.replaceState({ ...history.state, caso: novo }, "", window.location.href);
  };


  useEffect(() => {
    if (fase !== "aberto" || trocando) return;
    titulo.current?.focus({ preventScroll: true });
    const raiz = rolagem.current;
    if (!raiz) return;
    const els = raiz.querySelectorAll<HTMLElement>(SELETOR_ANIMADOS);
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("visivel");
            io.unobserve(e.target);
          }
        }
      },
      { root: raiz, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    atualizarProgresso();
    return () => io.disconnect();
  }, [fase, id, trocando]);

  const atualizarProgresso = () => {
    const r = rolagem.current;
    const barra = progresso.current;
    if (!r || !barra) return;
    const max = r.scrollHeight - r.clientHeight;
    barra.style.transform = `scaleX(${max > 0 ? r.scrollTop / max : 0})`;
  };

  const aoTocar = (e: React.TouchEvent) => {
    if (fase !== "aberto") return;
    arraste.current = { y: e.touches[0]!.clientY, t: performance.now(), dy: 0 };
    if (folha.current) folha.current.style.transition = "none";
  };
  const aoArrastar = (e: React.TouchEvent) => {
    const a = arraste.current;
    const f = folha.current;
    if (!a || !f) return;
    a.dy = Math.max(0, e.touches[0]!.clientY - a.y) * 0.9;
    f.style.transform = `translateY(${a.dy}px)`;
  };
  const aoSoltar = () => {
    const a = arraste.current;
    const f = folha.current;
    arraste.current = null;
    if (!a || !f) return;
    const rapido = a.dy / Math.max(1, performance.now() - a.t) > 0.6;
    if (a.dy > 120 || (rapido && a.dy > 40)) {
      f.style.transition = "transform .42s cubic-bezier(0.32, 0.72, 0, 1)";
      f.style.transform = "translateY(102%)";
      fechar();
    } else {
      f.style.transition = "transform .5s cubic-bezier(0.16, 1, 0.3, 1)";
      f.style.transform = "";
      window.setTimeout(() => {
        if (f) f.style.transition = "";
      }, 500);
    }
  };

  /* ── marcação ──────────────────────────────────────────────────────── */

  const t = c.projetos.caso;
  const caso = projeto?.caso;

  return (
    <dialog
      ref={dialogo}
      data-estado={fase}
      aria-labelledby="caso-titulo"
      className="caso"
      onCancel={(e) => {
        e.preventDefault();
        fechar();
      }}
    >
      <div aria-hidden className="caso-fundo" onClick={fechar} />

      <div ref={folha} className="caso-folha">
        <div
          className="relative z-10 shrink-0 touch-none border-b border-line sm:touch-auto"
          onTouchStart={aoTocar}
          onTouchMove={aoArrastar}
          onTouchEnd={aoSoltar}
          onTouchCancel={aoSoltar}
        >
          <span aria-hidden className="mx-auto mt-2 block h-1 w-9 rounded-full bg-ink/15 sm:hidden" />
          <div className={`${LARGURA} flex h-12 items-center justify-between gap-4 sm:h-14 md:h-16`}>
            <p className="flex min-w-0 items-baseline gap-2.5 text-[0.82rem] font-medium text-mute">
              <span className="font-serif text-[1.1rem] italic">({dois(indice + 1)})</span>
              <span className="hidden sm:inline">{t.rotulo}</span>
              <span aria-hidden className="hidden text-ink/25 sm:inline">
                /
              </span>
              <span className="truncate text-ink">{projeto?.nome}</span>
            </p>
            <div className="flex shrink-0 items-center gap-7">
              {projeto?.href && (
                <a
                  href={projeto.href}
                  target="_blank"
                  rel="noopener"
                  className="link-sublinhado hidden items-center gap-1 text-[0.85rem] font-medium md:inline-flex"
                >
                  {t.visitar}
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              )}
              <button type="button" onClick={fechar} className="group flex items-center gap-3 text-[0.85rem] font-medium">
                <span className="hidden sm:inline">{t.fechar}</span>
                <span className="grid size-9 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper sm:size-10">
                  <X aria-hidden className="size-4 transition-transform duration-500 ease-(--ease-expo) group-hover:rotate-90" />
                </span>
                <span className="sr-only sm:hidden">{t.fechar}</span>
              </button>
            </div>
          </div>
          <span
            ref={progresso}
            aria-hidden
            className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <div
          ref={rolagem}
          data-rolagem
          onScroll={atualizarProgresso}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
        >
          {projeto && caso && (
            <div
              key={projeto.id}
              className={`transition-opacity duration-300 ${trocando ? "opacity-0" : "opacity-100"}`}
            >
              <header className={`${LARGURA} grid gap-8 pt-8 sm:pt-12 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pt-16`}>
                <div className="lg:col-span-7">
                  <p className="revelar flex items-center gap-3 text-[0.82rem] text-mute" style={atraso(200)}>
                    <span aria-hidden className="h-px w-8 bg-ink/30" />
                    {t.rotulo} · {projeto.ano}
                  </p>
                  <h2
                    id="caso-titulo"
                    ref={titulo}
                    tabIndex={-1}
                    className="titulo-revelar mt-4 text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.95] font-semibold tracking-[-0.05em] text-balance outline-none sm:mt-5"
                    style={atraso(260)}
                  >
                    {projeto.nome}
                  </h2>
                  <p
                    className="revelar mt-4 max-w-xl text-[clamp(1.02rem,1.4vw,1.25rem)] leading-snug text-ink/70 sm:mt-5"
                    style={atraso(380)}
                  >
                    {projeto.resumo}
                  </p>
                </div>

                <dl className="border-t border-line lg:col-span-5">
                  {caso.ficha.map((f, i) => (
                    <div
                      key={f.rotulo}
                      className="revelar flex items-baseline justify-between gap-6 border-b border-line py-3"
                      style={atraso(440 + i * 70)}
                    >
                      <dt className="shrink-0 font-serif text-[1.02rem] text-mute italic">{f.rotulo}</dt>
                      <dd className="text-right text-[0.92rem] font-medium">{f.valor}</dd>
                    </div>
                  ))}
                </dl>
              </header>

              {projeto.href && (
                <div className={`${LARGURA} mt-8 sm:mt-10 lg:mt-12`}>
                  <Navegador projeto={projeto} t={t} />
                </div>
              )}

              <section className={`${LARGURA} pt-14 sm:pt-16 md:pt-24`}>
                <div className="relative grid gap-10 pt-6 md:grid-cols-2 md:gap-14 md:pt-8">
                  <span aria-hidden className="linha-desenhar absolute inset-x-0 top-0 h-px bg-line" />
                  <div>
                    <Rotulo numero="01" texto={t.desafio} />
                    <p className="titulo-revelar mt-4 text-[clamp(1.25rem,2.1vw,1.8rem)] leading-[1.25] font-medium tracking-[-0.025em] text-pretty md:mt-5">
                      <Rico texto={caso.desafio} classeEnfase="sublinhar text-[1.07em] text-accent" />
                    </p>
                  </div>
                  <div>
                    <Rotulo numero="02" texto={t.solucao} />
                    <p className="revelar mt-4 text-[1rem] leading-relaxed text-ink/75 md:mt-5 md:text-[1.08rem]">
                      <Rico texto={caso.solucao} classeEnfase="text-[1.08em] text-ink" />
                    </p>
                  </div>
                </div>

                <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
                  {caso.decisoes.map((d, i) => (
                    <li key={d.titulo} className="revelar relative py-4 sm:py-5" style={atraso((i % 4) * 80)}>
                      <span aria-hidden className="linha-desenhar absolute inset-x-0 top-0 h-px bg-ink/70" />
                      <span className="font-serif text-[1rem] text-accent italic">{dois(i + 1)}</span>
                      <h3 className="mt-2 text-[1.05rem] leading-snug font-semibold tracking-[-0.02em]">{d.titulo}</h3>
                      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink/65">{d.texto}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className={`${LARGURA} pt-14 pb-10 sm:pt-16 md:pt-24 md:pb-16`}>
                <div className="relative pt-6 md:pt-8">
                  <span aria-hidden className="linha-desenhar absolute inset-x-0 top-0 h-px bg-line" />
                  <Rotulo numero="03" texto={t.resultado} />

                  {caso.resultados.length > 0 && (
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-3 md:mt-8">
                      {caso.resultados.map((r, i) => (
                        <li
                          key={r.titulo}
                          className="revelar grid grid-cols-[minmax(0,6.5rem)_1fr] gap-x-4 border-t border-line py-5 sm:block sm:border-t-0 sm:py-0"
                          style={atraso(i * 110)}
                        >
                          <p className="flex flex-col items-start gap-1 leading-none sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2 sm:gap-y-0">
                            <span className="text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.9] font-semibold tracking-[-0.055em] tabular-nums">
                              <Numero valor={r.valor} />
                            </span>
                            {r.unidade && (
                              <span className="font-serif text-[clamp(1.1rem,1.6vw,1.45rem)] text-accent italic">
                                {r.unidade}
                              </span>
                            )}
                          </p>
                          <div className="sm:mt-4">
                            <h3 className="text-[1rem] leading-snug font-semibold tracking-[-0.02em]">{r.titulo}</h3>
                            <p className="mt-1 text-[0.9rem] leading-relaxed text-ink/65">{r.texto}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                  {caso.notaResultados && (
                    <p className="revelar mt-6 flex items-center gap-3 text-[0.78rem] text-mute">
                      <span aria-hidden className="h-px w-6 bg-ink/25" />
                      {caso.notaResultados}
                    </p>
                  )}

                  {(caso.depoimento || caso.proprio) && (
                    <figure className="revelar relative mt-10 overflow-hidden rounded-[1.25rem] bg-sand/55 px-6 py-8 sm:px-10 sm:py-11 md:mt-14 md:rounded-[1.75rem] md:px-14 md:py-14">
                      <p className="flex items-baseline gap-2.5 text-[0.82rem] font-medium text-mute">
                        <span aria-hidden className="h-px w-6 self-center bg-ink/25" />
                        {caso.depoimento ? t.depoimento : t.proprio}
                      </p>
                      {caso.depoimento ? (
                        <>
                          <span
                            aria-hidden
                            className="pointer-events-none absolute top-2 right-5 font-serif text-[9rem] leading-none text-accent/25 select-none sm:right-10 sm:text-[12rem]"
                          >
                            ”
                          </span>
                          <blockquote className="relative mt-5 max-w-4xl font-serif text-[clamp(1.35rem,2.4vw,2.15rem)] leading-[1.22] text-ink italic text-pretty md:mt-7">
                            <p>“{caso.depoimento.texto}”</p>
                          </blockquote>
                          <figcaption className="mt-6 flex items-start gap-3.5 md:mt-8">
                            <span aria-hidden className="mt-[0.62rem] h-px w-8 shrink-0 bg-ink/30" />
                            <span className="leading-tight">
                              <span className="block text-[0.98rem] font-semibold tracking-[-0.01em]">
                                {caso.depoimento.nome}
                              </span>
                              <span className="mt-0.5 block text-[0.85rem] text-mute">{caso.depoimento.cargo}</span>
                            </span>
                          </figcaption>
                        </>
                      ) : (
                        <>
                          <p className="mt-5 font-serif text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.1] text-ink italic md:mt-7">
                            {caso.proprio!.titulo}
                          </p>
                          <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink/70">{caso.proprio!.texto}</p>
                        </>
                      )}
                    </figure>
                  )}
                </div>
              </section>

              {/* ── próximo projeto ── */}
              {proximo && (
                <div className="px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-4 sm:pb-4">
                  <button
                    type="button"
                    onClick={() => irPara(proximo.id)}
                    className="group block w-full overflow-hidden rounded-[1.5rem] bg-ink text-left text-paper md:rounded-[2rem]"
                  >
                    <span className={`${LARGURA} grid items-center gap-6 py-9 sm:gap-8 sm:py-12 md:grid-cols-12 md:py-14`}>
                      <span className="block md:col-span-7">
                        <span className="flex items-baseline gap-2.5 text-[0.82rem] font-medium text-paper/55">
                          <span className="font-serif text-[1.1rem] italic">({dois(itens.indexOf(proximo) + 1)})</span>
                          {t.proximo}
                        </span>
                        <span className="mt-4 flex items-center gap-4 text-[clamp(2rem,4.6vw,4.2rem)] leading-[0.95] font-semibold tracking-[-0.045em]">
                          {proximo.nome}
                          <ArrowRight
                            aria-hidden
                            className="size-[0.55em] shrink-0 text-accent-soft transition-transform duration-700 ease-(--ease-expo) group-hover:translate-x-3"
                          />
                        </span>
                        <span className="mt-4 block max-w-md text-[0.95rem] leading-relaxed text-paper/60">
                          {proximo.resumo}
                        </span>
                      </span>
                      {PREVIA[proximo.id] && (
                        <span className="block overflow-hidden rounded-lg md:col-span-5">
                          <img
                            src={PREVIA[proximo.id]!}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[1.4s] ease-(--ease-expo) group-hover:scale-[1.04]"
                          />
                        </span>
                      )}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div aria-hidden className="grao" />
    </dialog>
  );
}

/** Rótulo numerado de cada parte: "(01) O desafio". */
function Rotulo({ numero, texto }: { numero: string; texto: string }) {
  return (
    <p className="revelar flex items-baseline gap-2.5 text-[0.82rem] font-medium text-mute">
      <span className="font-serif text-[1.1rem] italic">({numero})</span>
      {texto}
    </p>
  );
}

/** Navegador ao vivo.
    • Parado: janela compacta com o print do site como capa e o botão
      "Navegar no site". Nada do site é baixado.
    • Navegando: o site de verdade carrega num iframe (com a capa por baixo
      e os três pontos de carregamento por cima até ele ficar pronto) e a
      janela cresce até quase a altura da tela. Os pontos ficam de
      propósito um pouco mais na tela: no mínimo ~1,1 s ao todo e ~0,45 s
      depois que o site terminou de carregar, para a troca não piscar. Dá para alternar entre computador e
      celular, abrir em outra aba ou parar (descarrega o site).
    O iframe e a capa já têm o tamanho da janela aberta: ao crescer, a
    janela só recorta menos deles, então o site não é redimensionado a
    cada quadro da animação (styles.css, `.navegador-*`). */
function Navegador({ projeto, t }: { projeto: Projeto; t: Conteudo["projetos"]["caso"] }) {
  const [ativo, setAtivo] = useState(false);
  const [pronto, setPronto] = useState(false);
  const [modo, setModo] = useState<"computador" | "celular">("computador");
  const href = projeto.href!;
  const dominio = new URL(href).host.replace(/^www\./, "");
  // quando a pessoa clicou em navegar e o temporizador que segura os pontos
  const inicio = useRef(0);
  const espera = useRef(0);

  const iniciar = () => {
    window.clearTimeout(espera.current);
    inicio.current = performance.now();
    setPronto(false);
    setAtivo(true);
  };
  const parar = () => {
    window.clearTimeout(espera.current);
    setAtivo(false);
    setPronto(false);
    setModo("computador");
  };
  // o site carregou: os pontos ainda ficam um pouco (mínimo de ~1,1 s desde
  // o clique e ~0,45 s depois do carregamento) antes de o site aparecer
  const carregou = () => {
    const passou = performance.now() - inicio.current;
    window.clearTimeout(espera.current);
    espera.current = window.setTimeout(() => setPronto(true), Math.max(1100 - passou, 450));
  };
  useEffect(() => () => window.clearTimeout(espera.current), []);

  return (
    <div
      className="navegador revelar overflow-hidden rounded-xl bg-[#e8e1d4] shadow-[0_40px_80px_-45px_rgb(40_30_20/0.55)] ring-1 ring-line sm:rounded-2xl"
      style={atraso(520)}
    >
      {/* barra do navegador */}
      <div className="relative flex h-11 items-center gap-3 border-b border-line px-3 sm:h-12 sm:px-4">
        <span aria-hidden className="hidden items-center gap-1.5 sm:flex">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full bg-ink/15" />
          ))}
        </span>
        <span className="mx-auto flex h-7 max-w-[20rem] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-paper/70 px-3 text-[0.72rem] text-mute sm:flex-none sm:px-5 sm:text-[0.75rem]">
          <Lock aria-hidden className="size-3 shrink-0" />
          <span className="truncate">{dominio}</span>
        </span>
        <span className="flex items-center gap-1 sm:min-w-[4.5rem] sm:justify-end">
          {ativo && (
            <>
              <span className="mr-1 hidden items-center gap-0.5 rounded-md bg-paper/70 p-0.5 md:flex">
                <BotaoModo ativo={modo === "computador"} onClick={() => setModo("computador")} rotulo={t.computador}>
                  <Monitor aria-hidden className="size-3.5" />
                </BotaoModo>
                <BotaoModo ativo={modo === "celular"} onClick={() => setModo("celular")} rotulo={t.celular}>
                  <Smartphone aria-hidden className="size-3.5" />
                </BotaoModo>
              </span>
              <button
                type="button"
                onClick={parar}
                aria-label={t.parar}
                title={t.parar}
                className="grid size-7 place-items-center rounded-md text-ink/70 transition-colors hover:bg-paper/70 hover:text-ink"
              >
                <X aria-hidden className="size-4" />
              </button>
            </>
          )}
          {!ativo && (
            <a
              href={href}
              target="_blank"
              rel="noopener"
              aria-label={t.visitar}
              title={t.visitar}
              className="grid size-7 place-items-center rounded-md text-ink/70 transition-colors hover:bg-paper/70 hover:text-ink"
            >
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          )}
        </span>
      </div>

      {/* tela */}
      <div className="navegador-tela" data-ativo={ativo ? "" : undefined}>
        <img
          src={CAPA[projeto.id].src}
          srcSet={CAPA[projeto.id].srcSet}
          sizes="(min-width: 1216px) 1152px, 94vw"
          alt=""
          decoding="async"
          className={`navegador-camada object-cover object-top transition-opacity duration-500 ${ativo && pronto ? "opacity-0" : ""}`}
        />

        {ativo && (
          <div className={`navegador-camada ${modo === "celular" ? "grid place-items-center bg-[#ddd4c4] py-4" : ""}`}>
            <iframe
              src={href}
              title={`${projeto.nome} (${dominio})`}
              onLoad={carregou}
              // o site roda à vontade, mas não consegue tirar a pessoa do portfólio
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="strict-origin-when-cross-origin"
              className={`bg-white transition-opacity duration-500 ${pronto ? "opacity-100" : "opacity-0"} ${
                modo === "celular"
                  ? "h-full w-[390px] max-w-full rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgb(40_30_20/0.6)] ring-1 ring-ink/10"
                  : "h-full w-full"
              }`}
            />
          </div>
        )}

        {/* carregando: a capa escurece e os três pontos aparecem no meio */}
        {ativo && !pronto && (
          <span
            role="status"
            className="navegador-espera pointer-events-none absolute inset-0 z-[1] grid place-items-center bg-ink/25"
          >
            <span className="grid h-12 w-[4.5rem] place-items-center rounded-full bg-paper text-accent shadow-[0_20px_40px_-18px_rgb(0_0_0/0.6)]">
              <MessageLoading className="size-8" />
            </span>
            <span className="sr-only">{t.carregando}</span>
          </span>
        )}

        {/* capa: escurece um pouco e chama para navegar */}
        {!ativo && (
          <button
            type="button"
            onClick={iniciar}
            className="group absolute inset-0 z-[1] grid place-items-center bg-gradient-to-t from-ink/55 via-ink/15 to-transparent text-left transition-colors duration-500 hover:from-ink/45"
          >
            <span className="flex items-center gap-3 rounded-full bg-paper py-2 pr-5 pl-2 text-ink shadow-[0_20px_40px_-18px_rgb(0_0_0/0.6)] transition-transform duration-500 ease-(--ease-expo) group-hover:-translate-y-0.5">
              <span className="grid size-9 place-items-center rounded-full bg-ink text-paper transition-colors duration-300 group-hover:bg-accent">
                <MousePointer2 aria-hidden className="size-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.92rem] font-semibold">{t.navegar}</span>
                <span className="hidden text-[0.75rem] text-mute sm:block">{t.navegarDica}</span>
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

function BotaoModo({
  ativo,
  onClick,
  rotulo,
  children,
}: {
  ativo: boolean;
  onClick: () => void;
  rotulo: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      title={rotulo}
      className={`flex h-6 items-center gap-1.5 rounded px-2 text-[0.72rem] font-medium transition-colors ${
        ativo ? "bg-ink text-paper" : "text-ink/60 hover:text-ink"
      }`}
    >
      {children}
      {rotulo}
    </button>
  );
}

/** Número que sobe contando (0 → valor) quando aparece. "100", "3 semanas" etc. */
function Numero({ valor }: { valor: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const m = valor.match(/^(\d+)(.*)$/);
    if (!el || !m || semMovimento()) return;
    const alvo = Number(m[1]);
    const resto = m[2];
    el.textContent = `0${resto}`;
    let quadro = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        const inicio = performance.now();
        const duracao = 1500;
        const passo = (agora: number) => {
          const k = Math.min(1, (agora - inicio) / duracao);
          el.textContent = `${Math.round(alvo * (1 - Math.pow(1 - k, 4)))}${resto}`;
          if (k < 1) quadro = requestAnimationFrame(passo);
        };
        quadro = requestAnimationFrame(passo);
      },
      { root: el.closest("[data-rolagem]"), threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, [valor]);
  return <span ref={ref}>{valor}</span>;
}
