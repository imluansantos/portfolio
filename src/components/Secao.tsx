import type { ReactNode } from "react";
import { Rico } from "./Rico";

/* Molde de todas as seções abaixo da Hero, para a página ter um ritmo só:
   um fio fino no topo, o rótulo numerado na coluna da esquerda (3 de 12)
   e o conteúdo na da direita (9 de 12), sempre com o mesmo alinhamento,
   o mesmo espaçamento e o mesmo tamanho de título.

   Ao entrar na tela: o fio se desenha da esquerda para a direita, o
   rótulo aparece e o título sobe de dentro de uma "janela" (styles.css).

   `CabecalhoCentral` é o mesmo rótulo + título, centralizados no
   computador, para seções-vitrine que montam o próprio layout (Projetos). */

const classeRotulo = (escuro?: boolean) =>
  `revelar flex items-baseline gap-2.5 text-[0.82rem] font-medium ${escuro ? "text-paper/55" : "text-mute"}`;
const classeTitulo =
  "titulo-revelar max-w-3xl text-[clamp(1.95rem,4.2vw,3.9rem)] leading-[1] font-semibold tracking-[-0.042em] text-balance";
const enfase = (escuro?: boolean) => `text-[1.08em] ${escuro ? "text-accent-soft" : ""}`;

export function Secao({
  id,
  numero,
  rotulo,
  titulo,
  escuro,
  children,
}: {
  id: string;
  numero: string;
  rotulo: string;
  titulo: string;
  escuro?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="moldura scroll-mt-16 py-11 md:py-24">
      <div className="relative grid gap-y-3 pt-5 md:grid-cols-12 md:gap-x-8 md:gap-y-6 md:pt-8">
        {!escuro && <span aria-hidden className="linha-desenhar absolute inset-x-0 top-0 h-px bg-line" />}

        <p className={`${classeRotulo(escuro)} md:col-span-3`} style={{ "--atraso": "150ms" } as React.CSSProperties}>
          <span className="font-serif text-[1.1rem] italic">({numero})</span>
          {rotulo}
        </p>

        <div className="md:col-span-9">
          <h2 className={classeTitulo} style={{ "--atraso": "100ms" } as React.CSSProperties}>
            <Rico texto={titulo} classeEnfase={enfase(escuro)} />
          </h2>
          <div className="mt-7 md:mt-14">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function CabecalhoCentral({
  numero,
  rotulo,
  titulo,
  texto,
}: {
  numero: string;
  rotulo: string;
  titulo: string;
  /** linha curta opcional embaixo do título */
  texto?: string;
}) {
  return (
    <div className="grid gap-y-2 md:gap-y-5 lg:justify-items-center lg:text-center">
      <p className={classeRotulo()} style={{ "--atraso": "150ms" } as React.CSSProperties}>
        <span className="font-serif text-[1.1rem] italic">({numero})</span>
        {rotulo}
      </p>
      <h2 className={classeTitulo} style={{ "--atraso": "100ms" } as React.CSSProperties}>
        <Rico texto={titulo} classeEnfase={enfase()} />
      </h2>
      {texto && (
        <p
          className="revelar mt-1 max-w-xl text-[1rem] leading-relaxed text-balance text-mute md:mt-0 md:text-[1.08rem]"
          style={{ "--atraso": "250ms" } as React.CSSProperties}
        >
          {texto}
        </p>
      )}
    </div>
  );
}
