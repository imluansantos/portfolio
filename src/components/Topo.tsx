import { useEffect, useRef, useState } from "react";
import type { Conteudo } from "@/content/tipos";

/* Cabeçalho fixo e mínimo: à esquerda, a saudação ("Olá, sou o Luan."),
   que também leva de volta ao topo; à direita, o menu e o idioma. Na
   abertura, a saudação chega voando da Hero e o menu e o idioma entram um
   de cada vez (styles.css, "Abertura"). `mix-blend-difference` inverte a
   cor sozinho: escuro sobre o papel, claro sobre o bloco escuro do contato.

   Fundo de vidro: depois que a Hero sai da tela (no celular, assim que
   a pessoa começa a rolar), uma faixa de papel
   translúcido e desfocado aparece por trás do cabeçalho, para o texto da
   página não se misturar com o menu. É um elemento separado (sem o
   mix-blend), bem leve, com um fio fino embaixo. Sobre o bloco escuro do
   contato, o vidro fica escuro e acompanha a largura do bloco. */
export function Topo({ c }: { c: Conteudo }) {
  const cabecalho = useRef<HTMLElement>(null);
  const [vidro, setVidro] = useState<"nenhum" | "claro" | "escuro">("nenhum");
  const [altura, setAltura] = useState(64);
  const [lados, setLados] = useState({ esquerda: 0, direita: 0 });

  useEffect(() => {
    let quadro = 0;
    const atualizar = () => {
      quadro = 0;
      const h = cabecalho.current?.offsetHeight ?? 64;
      setAltura(h);
      const hero = document.getElementById("topo");
      const fimHero = hero ? hero.offsetTop + hero.offsetHeight : window.innerHeight;
      // celular: o vidro aparece assim que a pessoa começa a rolar (a Hero é
      // alta e o texto passa por baixo do menu logo de cara); computador:
      // só depois que a Hero sai da tela
      const celular = window.matchMedia("(max-width: 767px)").matches;
      const passouHero = celular ? window.scrollY > 8 : window.scrollY + h > fimHero - 8;
      const escuro = document.querySelector<HTMLElement>("[data-escuro]")?.getBoundingClientRect();
      const sobreEscuro = escuro ? escuro.top <= h / 2 : false;
      setVidro(!passouHero ? "nenhum" : sobreEscuro ? "escuro" : "claro");
      setLados(
        sobreEscuro && escuro
          ? { esquerda: escuro.left, direita: document.documentElement.clientWidth - escuro.right }
          : { esquerda: 0, direita: 0 },
      );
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
    <>
      {/* fundo de vidro (atrás do cabeçalho) */}
      <div
        aria-hidden
        className={`pointer-events-none fixed top-0 z-40 border-b backdrop-blur-xl backdrop-saturate-150 transition-[opacity,background-color,border-color] duration-500 ${
          vidro === "escuro" ? "rounded-t-[1.75rem] border-paper/10 bg-ink/65 md:rounded-t-[2.5rem]" : "border-line bg-paper/70"
        } ${vidro === "nenhum" ? "opacity-0" : "opacity-100"}`}
        style={{ height: altura, left: lados.esquerda, right: lados.direita }}
      />

      <header ref={cabecalho} className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="moldura flex h-15 items-center justify-between text-[0.82rem] font-medium">
          {/* a saudação. Na abertura, ela chega aqui voando da Hero
              (Hero.tsx, useAbertura) */}
          <a href="#topo" className="transition-opacity duration-300 hover:opacity-70">
            <span data-saudacao-destino className="inline-block origin-top-left text-[0.95rem] font-normal whitespace-nowrap">
              {c.hero.saudacao}
            </span>
          </a>

          <div className="flex items-center gap-10">
            <nav aria-label={c.lang === "en" ? "Main" : "Principal"} className="hidden md:block">
              <ul className="flex gap-8">
                {c.nav.map((item, i) => (
                  <li key={item.id} className="topo-item" style={{ "--i": i + 1 } as React.CSSProperties}>
                    <a href={`#${item.id}`} className="link-sublinhado">
                      {item.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href={c.idioma.href}
              hrefLang={c.lang === "en" ? "pt-BR" : "en"}
              className="topo-item group flex items-center gap-1.5"
              style={{ "--i": c.nav.length + 1 } as React.CSSProperties}
            >
              <span>{c.idioma.atual}</span>
              <span aria-hidden className="opacity-40">
                /
              </span>
              <span className="opacity-50 transition-opacity group-hover:opacity-100">{c.idioma.outro}</span>
              <span className="sr-only">{c.idioma.rotulo}</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
