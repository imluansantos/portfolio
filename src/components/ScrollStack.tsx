import {
  Children,
  Fragment,
  isValidElement,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

/* ─────────────────────────────────────────────────────────────────────────────
   PILHA DE CARTÕES (adaptada do ScrollStack, do React Bits)

   Cada cartão gruda no topo da tela (position: sticky) um pouco abaixo do
   anterior; quando o próximo sobe por cima, os de baixo encolhem de leve e
   escurecem, formando a pilha. Tudo é calculado a partir da rolagem da
   própria página, quadro a quadro, só quando ela muda.

   Diferenças em relação ao original:
   • usa só a rolagem da janela e não mexe nela: sem rolagem suave forçada
     nem "snap" (a página rola do jeito que o visitante está acostumado);
   • `stackPosition` aceita qualquer medida CSS (ex.: "max(5rem, 20vh)") e
     pode ser trocada por breakpoint com a variável CSS `--pilha-topo` (que
     enxerga `--pilha-altura`, a altura do maior cartão, e `--pilha-degraus`,
     o quanto a pilha cresce para baixo — dá para centralizar a pilha);
     a altura real é lida do próprio cartão;
   • em telas baixas (celular), a pilha sobe o quanto for preciso para o
     cartão caber inteiro acima do botão do WhatsApp, senão o rodapé dele
     (com os botões) ficaria escondido embaixo do próximo cartão;
   • aceita um `cabecalho` (o título da seção) que pode ficar grudado logo
     acima da pilha e sair junto com ela: o trilho dele termina exatamente
     onde a pilha completa termina, então os dois soltam no mesmo instante.
     Quando ele gruda é decidido no CSS de quem usa (ver `.pilha-projetos`
     em styles.css); sem essa regra, ele só fica em cima, no fluxo normal;
   • cartões de alturas diferentes (ex.: um resumo com uma linha a mais no
     celular) soltam todos juntos: a margem de baixo de cada um é ajustada
     pela diferença de altura, senão o mais alto subia antes da hora;
   • sem inclinação, rotação nem desfoque, para ficar discreto;
   • com "reduzir movimento" ligado no sistema, os cartões não encolhem.
   ──────────────────────────────────────────────────────────────────────── */

type Props = {
  children?: ReactNode;
  /** título que acompanha a pilha (opcional) */
  cabecalho?: ReactNode;
  className?: string;
  /** espaço entre um cartão e o próximo antes de empilhar (px) */
  itemDistance?: number;
  /** quanto de cada cartão de baixo continua aparecendo na pilha (px);
      pode ser trocado por breakpoint com a variável CSS `--pilha-passo` */
  itemStackDistance?: number;
  /** distância do topo da tela onde o primeiro cartão gruda (medida CSS) */
  stackPosition?: string;
  /** quanto cada cartão encolhe por cartão que passa por cima */
  itemScale?: number;
  /** menor escala possível */
  baseScale?: number;
  /** quanto cada cartão escurece por cartão que passa por cima (0 a 1) */
  dimAmount?: number;
  /** quanto a pilha completa fica parada antes de seguir com a página
      (px ou medida CSS, ex.: "40vh") */
  holdDistance?: number | string;
  /** espaço livre mínimo entre o último cartão e o pé da tela (px); também
      pode vir da variável CSS `--pilha-folga` */
  bottomClearance?: number;
};

type Ajustes = Required<
  Omit<Props, "children" | "cabecalho" | "className" | "stackPosition" | "bottomClearance">
>;

export function ScrollStackItem({
  children,
  className = "",
  style,
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`relative origin-top will-change-transform ${className}`} style={style}>
      {children}
      {/* véu que escurece o cartão conforme outros sobem por cima */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-ink opacity-[var(--pilha-veu,0)]"
      />
    </div>
  );
}

export function ScrollStack({
  children,
  cabecalho,
  className = "",
  itemDistance = 100,
  itemStackDistance = 24,
  stackPosition = "15vh",
  itemScale = 0.04,
  baseScale = 0.85,
  dimAmount = 0.12,
  holdDistance = 160,
  bottomClearance = 72,
}: Props) {
  const raiz = useRef<HTMLDivElement>(null);
  const titulo = useRef<HTMLDivElement>(null);
  const interno = useRef<HTMLDivElement>(null);
  const fim = useRef<HTMLDivElement>(null);
  const ajustes = useRef<Ajustes | null>(null);
  const agendar = useRef<(() => void) | null>(null);
  const itens = Children.toArray(children);

  // guarda os ajustes atuais e recalcula se algum mudar
  useLayoutEffect(() => {
    ajustes.current = { itemDistance, itemStackDistance, itemScale, baseScale, dimAmount, holdDistance };
    agendar.current?.();
  });

  useLayoutEffect(() => {
    const base = raiz.current;
    const dentro = interno.current;
    const final = fim.current;
    if (!base || !dentro || !final) return;

    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const escrito = new Map<string, string>();
    let quadro = 0;

    // só mexe no DOM quando o valor muda
    const escrever = (chave: string, valor: string, aplicar: (v: string) => void) => {
      if (escrito.get(chave) === valor) return false;
      escrito.set(chave, valor);
      aplicar(valor);
      return true;
    };

    const atualizar = () => {
      quadro = 0;
      const a = ajustes.current;
      const vagas = Array.from(dentro.children).filter((el): el is HTMLElement =>
        el.hasAttribute("data-pilha"),
      );
      if (!a || !vagas.length) return;

      const parada = typeof a.holdDistance === "number" ? `${a.holdDistance}px` : a.holdDistance;
      escrever("fim", parada, (v) => (final.style.height = v));

      // a altura do maior cartão (e a do título) entra no cálculo do topo
      // (ver `top` abaixo); se mudou, o layout muda junto, então mede de
      // novo no próximo quadro
      const alturas = vagas.map((v) => v.offsetHeight);
      const mudouCartao = escrever("altura", `${Math.max(...alturas)}px`, (v) =>
        base.style.setProperty("--pilha-altura", v),
      );
      const mudouTitulo = escrever("titulo", `${titulo.current?.offsetHeight ?? 0}px`, (v) =>
        base.style.setProperty("--cab-altura", v),
      );
      // degrau entre um cartão e o próximo, já em pixels (pode vir do CSS)
      const passo =
        vagas.length > 1
          ? parseFloat(getComputedStyle(vagas[1]!).top) - parseFloat(getComputedStyle(vagas[0]!).top)
          : a.itemStackDistance;
      const ultimo = alturas[alturas.length - 1]!;
      const mudouUltimo = escrever("ultimo", `${ultimo}px`, (v) => base.style.setProperty("--pilha-ultimo", v));

      // todos os cartões soltam no mesmo instante: a borda de baixo de cada
      // um (com a margem) tem de coincidir com a do último já empilhado.
      // O vão antes de cada cartão compensa a margem, para a distância entre
      // eles continuar sendo `itemDistance`.
      const vaos = Array.from(dentro.children).filter((el): el is HTMLElement => el.hasAttribute("data-pilha-vao"));
      let mudouMargem = false;
      const margem = (i: number) => (vagas.length - 1 - i) * passo + ultimo - alturas[i]!;
      vagas.forEach((vaga, i) => {
        mudouMargem = escrever(`mb${i}`, `${margem(i)}px`, (v) => (vaga.style.marginBottom = v)) || mudouMargem;
        const vao = vaos[i - 1];
        if (!vao) return;
        const d = a.itemDistance - margem(i - 1);
        mudouMargem = escrever(`va${i}`, `${Math.max(0, d)}px`, (v) => (vao.style.height = v)) || mudouMargem;
        mudouMargem = escrever(`vt${i}`, `${Math.min(0, d)}px`, (v) => (vao.style.marginTop = v)) || mudouMargem;
      });

      if (mudouCartao || mudouTitulo || mudouUltimo || mudouMargem) {
        pedir();
        return;
      }

      // onde o primeiro cartão gruda, já em pixels
      const topoPilha = parseFloat(getComputedStyle(vagas[0]!).top) || 0;
      const topos = vagas.map((v) => v.getBoundingClientRect().top);

      // "profundidade" de cada cartão = quanto dos de cima já o cobriram
      const profundidade = vagas.map(() => 0);
      for (let j = 1; j < vagas.length; j++) {
        const grudaAnterior = topoPilha + (j - 1) * passo;
        const inicio = grudaAnterior + alturas[j - 1]!;
        const percurso = Math.max(1, inicio - grudaAnterior - passo);
        const cobre = Math.min(1, Math.max(0, (inicio - topos[j]!) / percurso));
        for (let i = 0; i < j; i++) profundidade[i]! += cobre;
      }

      const veuPasso = Math.min(Math.max(a.dimAmount, 0), 1);
      vagas.forEach((vaga, i) => {
        const cartao = vaga.firstElementChild as HTMLElement | null;
        if (!cartao) return;
        const p = profundidade[i]!;
        const escala = reduzir.matches ? 1 : Math.max(Math.min(a.baseScale, 1), 1 - p * a.itemScale);
        const veu = 1 - Math.pow(1 - veuPasso, p);
        escrever(`t${i}`, p < 0.0005 || escala === 1 ? "" : `scale(${escala.toFixed(4)})`, (v) => {
          cartao.style.transform = v;
        });
        escrever(`v${i}`, veu.toFixed(3), (v) => cartao.style.setProperty("--pilha-veu", v));
      });
    };

    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };

    const observador = new ResizeObserver(pedir);
    observador.observe(dentro);
    if (titulo.current) observador.observe(titulo.current);
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    agendar.current = pedir;
    atualizar();

    return () => {
      cancelAnimationFrame(quadro);
      observador.disconnect();
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      agendar.current = null;
    };
  }, []);

  const passoCss = `var(--pilha-passo, ${itemStackDistance}px)`;
  return (
    <div
      ref={raiz}
      className={`relative ${className}`}
      style={
        {
          "--pilha-degraus": `calc(${itens.length - 1} * ${passoCss})`,
          // onde o primeiro cartão gruda: o topo pedido, a não ser que a
          // pilha inteira não caiba na tela (100svh = altura com as barras
          // do navegador à mostra)
          "--pilha-topo-final": `min(var(--pilha-topo, ${stackPosition}), 100svh - var(--pilha-altura, 0px) - var(--pilha-folga, ${bottomClearance}px) - var(--pilha-degraus))`,
        } as CSSProperties
      }
    >
      {cabecalho && (
        <div className="pilha-trilho">
          <div ref={titulo} className="pilha-cabecalho">
            {cabecalho}
          </div>
        </div>
      )}
      <div ref={interno} className="pilha-interno relative">
        {itens.map((item, i) => {
          const vao = itemDistance - (itens.length - i) * itemStackDistance;
          return (
            <Fragment key={isValidElement(item) ? (item.key ?? i) : i}>
              {i > 0 && (
                <div data-pilha-vao="" aria-hidden style={{ height: Math.max(0, vao), marginTop: Math.min(0, vao) }} />
              )}
              <div
                data-pilha=""
                className="sticky"
                style={{
                  top: `calc(var(--pilha-topo-final) + ${i} * ${passoCss})`,
                  marginBottom: (itens.length - 1 - i) * itemStackDistance,
                  zIndex: i + 1,
                }}
              >
                {item}
              </div>
            </Fragment>
          );
        })}
        <div ref={fim} aria-hidden />
      </div>
    </div>
  );
}
