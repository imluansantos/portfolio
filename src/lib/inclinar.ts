import { useEffect } from "react";

/* Cartões que inclinam em 3D com o mouse (inspirado no Tilted Card do
   React Bits), feito para rodar liso até em notebook fraco:

   • Só liga em computador com mouse (e a partir do tablet), e nunca com
     "reduzir movimento". No toque, nada roda.
   • Um único ouvinte para a lista toda (delegação), não um por cartão.
   • A posição do cartão é lida uma vez quando o mouse entra nele (e de
     novo só se a página rolou); a cada movimento só se faz conta.
   • A animação roda num único requestAnimationFrame, só enquanto algum
     cartão está se mexendo; parou, desliga. Cada quadro escreve só
     `transform` em 3 elementos do cartão que está se mexendo: o cartão
     (gira e cresce um pouco), o texto (anda mais, parece flutuar na
     frente) e o desenho (anda um pouco para o lado oposto, parece estar
     atrás). Nada de cor, brilho ou sombra muda.
   • `will-change` só enquanto o cartão se mexe; parado, volta a ser uma
     camada comum (nítida).
   O cartão precisa de três peças, achadas pelos seletores: o que gira, o
   texto e o desenho. */

type Opcoes = {
  /** cada cartão (o elemento sob o mouse) */
  cartao: string;
  /** dentro do cartão: o que gira, o texto (frente) e o desenho (fundo) */
  corpo: string;
  frente: string;
  fundo: string;
  /** inclinação máxima, em graus */
  amplitude?: number;
  /** quanto o cartão cresce com o mouse em cima */
  escala?: number;
};

type Estado = {
  rx: number;
  ry: number;
  s: number;
  alvoRx: number;
  alvoRy: number;
  alvoS: number;
  corpo: HTMLElement;
  frente: HTMLElement | null;
  fundo: HTMLElement | null;
};

export function useInclinar(lista: React.RefObject<HTMLElement | null>, o: Opcoes) {
  const { cartao, corpo, frente, fundo, amplitude = 6, escala = 1.02 } = o;

  useEffect(() => {
    const el = lista.current;
    if (!el) return;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 48rem)");
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");

    const estados = new Map<HTMLElement, Estado>();
    let ativo: HTMLElement | null = null;
    let caixa: DOMRect | null = null;
    let quadro = 0;
    let ultimo = 0;

    const aplicar = (e: Estado) => {
      e.corpo.style.transform = `perspective(1100px) rotateX(${e.rx.toFixed(2)}deg) rotateY(${e.ry.toFixed(2)}deg) scale(${e.s.toFixed(4)})`;
      // -1 a 1: para que lado o cartão está virado
      const px = e.ry / amplitude;
      const py = -e.rx / amplitude;
      // o texto ainda cresce um pouco com o mouse em cima: "sai" do cartão
      const perto = (e.s - 1) / (escala - 1 || 1);
      if (e.frente)
        e.frente.style.transform = `translate3d(${(px * 9).toFixed(2)}px, ${(py * 6).toFixed(2)}px, 0) scale(${(1 + 0.03 * perto).toFixed(4)})`;
      if (e.fundo) e.fundo.style.transform = `translate3d(${(px * -6).toFixed(2)}px, ${(py * -5).toFixed(2)}px, 0)`;
    };
    const limpar = (e: Estado) => {
      e.corpo.style.transform = "";
      e.corpo.style.willChange = "";
      if (e.frente) e.frente.style.transform = "";
      if (e.fundo) e.fundo.style.transform = "";
    };

    const passo = (agora: number) => {
      quadro = 0;
      const dt = Math.min(0.05, (agora - ultimo) / 1000 || 1 / 60);
      ultimo = agora;
      // suavização exponencial (~ 90 ms para chegar perto do alvo),
      // igual em 60 ou 144 Hz
      const k = 1 - Math.exp(-dt * 11);
      let mexendo = false;
      for (const [c, e] of estados) {
        e.rx += (e.alvoRx - e.rx) * k;
        e.ry += (e.alvoRy - e.ry) * k;
        e.s += (e.alvoS - e.s) * k;
        const parado =
          Math.abs(e.alvoRx - e.rx) < 0.02 && Math.abs(e.alvoRy - e.ry) < 0.02 && Math.abs(e.alvoS - e.s) < 0.0005;
        if (parado) {
          e.rx = e.alvoRx;
          e.ry = e.alvoRy;
          e.s = e.alvoS;
        }
        if (parado && c !== ativo) {
          // voltou para o lugar: tira tudo (fica uma camada comum)
          limpar(e);
          estados.delete(c);
          continue;
        }
        aplicar(e);
        if (!parado) mexendo = true;
      }
      if (mexendo) quadro = requestAnimationFrame(passo);
    };
    const pedir = () => {
      if (quadro) return;
      ultimo = performance.now();
      quadro = requestAnimationFrame(passo);
    };

    const estadoDe = (c: HTMLElement) => {
      let e = estados.get(c);
      if (!e) {
        const corpoEl = c.querySelector<HTMLElement>(corpo);
        if (!corpoEl) return null;
        corpoEl.style.willChange = "transform";
        e = {
          rx: 0,
          ry: 0,
          s: 1,
          alvoRx: 0,
          alvoRy: 0,
          alvoS: 1,
          corpo: corpoEl,
          frente: c.querySelector<HTMLElement>(frente),
          fundo: c.querySelector<HTMLElement>(fundo),
        };
        estados.set(c, e);
      }
      return e;
    };

    const soltar = () => {
      if (!ativo) return;
      const e = estados.get(ativo);
      if (e) {
        e.alvoRx = 0;
        e.alvoRy = 0;
        e.alvoS = 1;
      }
      ativo = null;
      caixa = null;
      pedir();
    };

    const aoMover = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse") return;
      const c = (ev.target as Element).closest<HTMLElement>(cartao);
      if (!c || !el.contains(c)) return soltar();
      if (c !== ativo) {
        soltar();
        ativo = c;
        caixa = null;
      }
      // a posição do cartão: lida só quando o mouse entra (ou a página rolou)
      if (!caixa) caixa = c.getBoundingClientRect();
      const e = estadoDe(c);
      if (!e) return;
      const nx = Math.max(-1, Math.min(1, ((ev.clientX - caixa.left) / caixa.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((ev.clientY - caixa.top) / caixa.height) * 2 - 1));
      e.alvoRx = -ny * amplitude;
      e.alvoRy = nx * amplitude;
      e.alvoS = escala;
      pedir();
    };
    const aoRolar = () => {
      caixa = null;
    };

    let ligado = false;
    const ligar = () => {
      const deve = mouse.matches && !reduzir.matches;
      if (deve === ligado) return;
      ligado = deve;
      if (deve) {
        el.addEventListener("pointermove", aoMover, { passive: true });
        el.addEventListener("pointerleave", soltar);
        window.addEventListener("scroll", aoRolar, { passive: true });
      } else {
        el.removeEventListener("pointermove", aoMover);
        el.removeEventListener("pointerleave", soltar);
        window.removeEventListener("scroll", aoRolar);
        cancelAnimationFrame(quadro);
        quadro = 0;
        estados.forEach(limpar);
        estados.clear();
        ativo = null;
      }
    };
    ligar();
    mouse.addEventListener("change", ligar);
    reduzir.addEventListener("change", ligar);

    return () => {
      mouse.removeEventListener("change", ligar);
      reduzir.removeEventListener("change", ligar);
      // desliga tudo
      el.removeEventListener("pointermove", aoMover);
      el.removeEventListener("pointerleave", soltar);
      window.removeEventListener("scroll", aoRolar);
      cancelAnimationFrame(quadro);
      estados.forEach(limpar);
      estados.clear();
    };
  }, [lista, cartao, corpo, frente, fundo, amplitude, escala]);
}
