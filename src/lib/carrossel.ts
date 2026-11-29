import { useEffect } from "react";

/* Carrossel de arrastar para o lado (Projetos e Serviços, no celular).

   A rolagem é a nativa do navegador, com "ímã" em cada cartão (CSS
   scroll-snap). Este gancho só acompanha: a cada quadro de rolagem
   escreve no trilho quanto já rolou (--p, de 0 a 1, que move o traço
   escuro com transform) e, quando o cartão visível muda, avisa o
   contador. Só lê scrollLeft / scrollWidth, nada de layout pesado. */
export function useCarrossel(
  lista: React.RefObject<HTMLElement | null>,
  trilho: React.RefObject<HTMLElement | null>,
  n: number,
  setVisivel: (i: number) => void,
) {
  useEffect(() => {
    const el = lista.current;
    const t = trilho.current;
    if (!el || !t) return;
    let quadro = 0;
    let ultimo = 0;

    const atualizar = () => {
      quadro = 0;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
      t.style.setProperty("--p", p.toFixed(4));
      const i = Math.round(p * (n - 1));
      if (i !== ultimo) {
        ultimo = i;
        setVisivel(i);
      }
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };

    el.addEventListener("scroll", pedir, { passive: true });
    const tamanho = new ResizeObserver(pedir);
    tamanho.observe(el);
    return () => {
      el.removeEventListener("scroll", pedir);
      tamanho.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, [lista, trilho, n, setVisivel]);
}
