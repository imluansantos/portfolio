import { useEffect, useRef } from "react";

/* Fio de 2px, na cor de destaque, no topo da tela que acompanha a leitura da página
   (de 0 a 100% da rolagem). Discreto: só aparece depois que a pessoa
   começa a rolar. */
export function Progresso() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let quadro = 0;
    const atualizar = () => {
      quadro = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      el.style.transform = `scaleX(${p})`;
      el.style.opacity = p > 0.01 ? "1" : "0";
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      cancelAnimationFrame(quadro);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-accent opacity-0 transition-opacity duration-500"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
