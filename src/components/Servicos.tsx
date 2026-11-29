import { useRef } from "react";
import type { Conteudo } from "@/content/tipos";
import { PRINT_SERVICO } from "@/data/servicos";
import { Rico } from "./Rico";
import { DesenhoServico } from "./DesenhosServicos";
import { useInclinar } from "@/lib/inclinar";

/* ─────────────────────────────────────────────────────────────────────────────
   SERVIÇOS — bento (inspirado no Bento Grid Dark do 21st.dev)

   Cinco cartões claros: dois largos em cima e três embaixo, com os cantos
   de fora bem arredondados e os de dentro quase retos (o bloco todo lê
   como uma peça só). Cada cartão tem, em cima, o print de projetos meus
   e, embaixo, a chamada, o nome e a descrição, com o fundo clareando por
   cima do print (no computador, também desfocando).
   • Em cada um, um desenho da ideia do serviço numa janela de navegador
     que sai pela borda (DesenhosServicos.tsx): o site com a versão de
     celular, a vitrine de produtos, o painel com pedidos, a busca do
     Google com a nota de velocidade e a conversa com o robô no WhatsApp
     (as mensagens aparecem uma de cada vez). Dá para trocar por um print
     de verdade em src/data/servicos.ts.
   • O cartão não é clicável (não leva a outra página nem ao WhatsApp): é
     só para ler e, no computador, brincar com o mouse.
   • Passar o mouse (computador): o cartão inclina em 3D seguindo o mouse,
     o texto flutua na frente e o desenho fica atrás (lib/inclinar.ts), sem
     brilho nem mudança de cor; e o desenho reage (DesenhosServicos.tsx).
   • Celular: os cinco aparecem de uma vez, um embaixo do outro, em linhas
     compactas: o desenho em miniatura à esquerda e o texto à direita.
     Tablet: duas colunas, o último cartão ocupa a linha.
   • Leve: só CSS (transform, cor e sombra); o desfoque atrás do texto só
     existe em computador; os prints carregam sob demanda, no tamanho certo.
   Prints em src/data/servicos.ts; textos em pt.ts / en.ts (servicos).
   ──────────────────────────────────────────────────────────────────────── */

export function Servicos({ c }: { c: Conteudo }) {
  const s = c.servicos;
  const lista = useRef<HTMLUListElement>(null);
  // computador com mouse: o cartão inclina em 3D, o texto flutua na frente
  // e o desenho fica atrás (lib/inclinar.ts)
  useInclinar(lista, {
    cartao: ".bento-cartao",
    corpo: ".bento-link",
    frente: ".bento-texto-conteudo",
    fundo: ".bento-quadro",
  });

  return (
    <section id="servicos" className="moldura scroll-mt-16 py-11 md:py-24">
      <div className="relative pt-5 md:pt-8">
        <span aria-hidden className="linha-desenhar absolute inset-x-0 top-0 h-px bg-line" />

        <div className="mx-auto max-w-[74rem]">
          {/* cabeçalho: rótulo e título à esquerda, a frase de apoio à direita */}
          <header className="grid gap-y-3 md:gap-y-5 lg:grid-cols-12 lg:items-end lg:gap-x-8">
            <div className="lg:col-span-7">
              <p
                className="revelar flex items-baseline gap-2.5 text-[0.82rem] font-medium text-mute"
                style={{ "--atraso": "150ms" } as React.CSSProperties}
              >
                <span className="font-serif text-[1.1rem] italic">(02)</span>
                {s.rotulo}
              </p>
              <h2
                className="titulo-revelar mt-3 text-[clamp(1.95rem,4.2vw,3.9rem)] leading-[1] font-semibold tracking-[-0.042em] md:mt-5"
                style={{ "--atraso": "100ms" } as React.CSSProperties}
              >
                <Rico texto={s.titulo} classeEnfase="text-[1.08em]" />
              </h2>
            </div>
            <p
              className="revelar max-w-sm text-[1rem] leading-relaxed text-ink/65 lg:col-span-5 lg:justify-self-end lg:pb-1.5 lg:text-[1.05rem]"
              style={{ "--atraso": "250ms" } as React.CSSProperties}
            >
              {s.intro}
            </p>
          </header>

          <ul ref={lista} className="bento mt-7 md:mt-12">
            {s.itens.map((item, i) => {
              const prints = PRINT_SERVICO[item.id] ?? [];
              return (
                <li
                  key={item.id}
                  className="bento-cartao revelar"
                  style={{ "--atraso": `${120 + i * 80}ms` } as React.CSSProperties}
                >
                  <div className="bento-link">
                    {/* print do projeto (ou o desenho da ideia) */}
                    <div aria-hidden className="bento-midia">
                      {prints[0] ? (
                        <span className="bento-quadro">
                          <img
                            src={prints[0].src}
                            srcSet={prints[0].srcSet}
                            sizes="(min-width: 1024px) 760px, (min-width: 768px) 600px, 200px"
                            alt=""
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                          />
                        </span>
                      ) : (
                        <span className={`bento-quadro bento-quadro--desenho bento-quadro--${item.id}`}>
                          <DesenhoServico id={item.id} conversa={item.conversa} />
                        </span>
                      )}
                    </div>

                    <div className="bento-texto">
                      {/* o texto anda junto com a inclinação (parece estar na frente) */}
                      <div className="bento-texto-conteudo">
                        <p className="font-mono text-[0.58rem] font-medium tracking-[0.16em] text-mute uppercase md:text-[0.66rem]">
                          {item.chamada}
                        </p>
                        <h3 className="mt-1.5 text-[1.15rem] leading-[1.08] font-semibold tracking-[-0.035em] text-ink md:mt-2.5 md:text-[1.4rem] lg:text-[1.6rem]">
                          <Rico texto={item.titulo} classeEnfase="text-[1.08em] text-accent" />
                        </h3>
                        <p className="mt-1 max-w-[33rem] text-[0.8rem] leading-[1.45] text-ink/65 md:mt-2 md:text-[0.9rem] md:leading-relaxed">
                          {item.texto}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
