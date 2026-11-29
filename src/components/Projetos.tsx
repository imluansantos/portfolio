import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Conteudo, Projeto } from "@/content/tipos";
import { CELULAR, NOTEBOOK } from "@/data/projetos";
import { Aparelhos } from "./Aparelhos";
import { CabecalhoCentral } from "./Secao";
import { CasoProjeto, type CasoApi } from "./CasoProjeto";

/* ─────────────────────────────────────────────────────────────────────────────
   PROJETOS — vitrine

   Um cartão grande por projeto: lado a lado no computador (ocupando a
   largura toda da página) e um embaixo do outro no celular.
   • Em cima, uma linha discreta: o número e o ano à esquerda, o escopo à
     direita (em letra de máquina, como as chamadas de Serviços).
   • No meio, o site no notebook e no iPhone (Aparelhos.tsx), grandes.
   • Embaixo, separado por um fio: o nome e o resumo, e os caminhos (ver
     o estudo de caso e visitar o site).
   • O cartão inteiro abre o estudo de caso; "Visitar o site" abre o site.
   • Passar o mouse: o notebook sobe um pouco e o iPhone sobe mais (como se
     estivesse mais perto), o contorno do cartão acende, aparece uma
     sombra suave e a seta do botão enche na cor de destaque.
   • Leve: tudo é CSS (só transform, cor e sombra animam); os prints já vêm
     no tamanho certo e carregam sob demanda.
   ──────────────────────────────────────────────────────────────────────── */

const dois = (n: number) => String(n).padStart(2, "0");

export function Projetos({ c }: { c: Conteudo }) {
  const caso = useRef<CasoApi>(null);
  const itens = c.projetos.itens;
  const abrir = (id: Projeto["id"]) => caso.current?.abrir(id);

  return (
    <section className="moldura py-11 md:py-24">
      {/* os links "Ver projetos" (e o menu) param aqui: o rótulo "(03)
          Projetos" logo abaixo do cabeçalho e os cartões inteiros na tela */}
      <div id="projetos" className="relative scroll-mt-[3.5rem] pt-5 md:scroll-mt-[2.75rem] md:pt-8">
        <span aria-hidden className="linha-desenhar absolute inset-x-0 top-0 h-px bg-line" />
        <CabecalhoCentral
          numero="03"
          rotulo={c.projetos.rotulo}
          titulo={c.projetos.titulo}
          texto={c.projetos.subtitulo}
        />

        <ul className="vitrine mt-9 md:mt-12 lg:mt-14">
          {itens.map((p, i) => (
            <li
              key={p.id}
              className="projeto-item revelar"
              style={{ "--atraso": `${150 + i * 120}ms` } as React.CSSProperties}
            >
              <article className="projeto">
              {/* o cartão inteiro é o botão (o texto fica por cima, sem pegar clique) */}
              <button
                type="button"
                className="projeto-botao"
                onClick={() => abrir(p.id)}
                aria-haspopup="dialog"
                aria-label={`${p.nome}: ${c.projetos.verProjeto}`}
              />

              <div className="projeto-topo">
                <p className="flex items-baseline gap-2 text-[0.82rem] text-mute">
                  <span className="font-serif text-[1.05rem] italic">({dois(i + 1)})</span>
                  <span className="tabular-nums">{p.ano}</span>
                </p>
                <p className="font-mono text-[0.62rem] font-medium tracking-[0.16em] text-mute uppercase md:text-[0.66rem]">
                  {p.caso.ficha[1]?.valor}
                </p>
              </div>

              <div aria-hidden className="projeto-midia">
                <Aparelhos
                  computador={NOTEBOOK[p.id]}
                  celular={CELULAR[p.id]}
                  tamanhos="(min-width: 768px) 430px, 76vw"
                  tamanhosCelular="(min-width: 768px) 110px, 64px"
                />
              </div>

              <div className="projeto-texto">
                <div className="min-w-0">
                  <h3 className="text-[1.7rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-ink md:text-[clamp(1.6rem,2.3vw,2.35rem)]">
                    {p.nome}
                  </h3>
                  <p className="mt-2.5 max-w-[30rem] text-[0.95rem] leading-relaxed text-ink/65">{p.resumo}</p>
                </div>

                <div className="projeto-acoes">
                  <span aria-hidden className="projeto-cta">
                    {c.projetos.verProjeto}
                    <span className="projeto-cta-seta">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </span>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener"
                      className="projeto-link link-sublinhado text-[0.88rem] text-mute transition-colors duration-300 hover:text-ink"
                    >
                      {c.projetos.caso.visitar} ↗
                    </a>
                  )}
                </div>
              </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <CasoProjeto c={c} ref={caso} />
    </section>
  );
}
