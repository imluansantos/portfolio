import { Lenis } from "./lenis/lenis";

/* Rolagem suave da página (Lenis).
   O código do Lenis fica dentro do projeto, em ./lenis (licença MIT), então
   não precisa instalar nada.

   A roda do mouse e o touchpad deixam de "pular" e passam a deslizar, com
   uma desaceleração longa no fim (1,2 s). No celular a rolagem continua a
   nativa do aparelho. Com "reduzir movimento" ligado no sistema, nada muda.

   A página continua rolando de verdade (window.scrollY muda a cada quadro),
   então tudo o que depende da rolagem (pilha de Projetos, texto do Sobre,
   cabeçalho, barra de progresso) segue funcionando igual. */

let lenis: Lenis | null = null;

export function iniciarRolagemSuave() {
  if (lenis || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    syncTouch: false,
    autoRaf: true,
    // dentro do estudo de caso (<dialog>) a rolagem é a nativa da janela dele
    prevent: (no) => no.nodeName === "DIALOG",
  });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

/** Rola até um elemento (ou ao topo, com `null`), suave quando possível. */
export function rolarAte(alvo: HTMLElement | null) {
  if (lenis) {
    lenis.scrollTo(alvo ?? 0);
    return;
  }
  const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (alvo) alvo.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "start" });
  else window.scrollTo({ top: 0, behavior: suave ? "smooth" : "auto" });
}

/** Para a rolagem da página (ex.: estudo de caso aberto) e volta depois. */
export function pausarRolagem(pausar: boolean) {
  if (pausar) lenis?.stop();
  else lenis?.start();
}
