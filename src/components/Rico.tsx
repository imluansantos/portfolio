import { Fragment } from "react";

/* Texto com ênfase: o que estiver entre *asteriscos* nos arquivos de
   conteúdo vira a serifada itálica (Instrument Serif), o toque de detalhe
   do site. Ex.: "Sobre *mim*". */

export const CLASSE_ENFASE = "font-serif font-normal italic normal-case tracking-[-0.01em]";

/** Separa o texto em trechos normais e trechos em ênfase. */
export function partes(texto: string) {
  return texto.split("*").map((t, i) => ({ t, enfase: i % 2 === 1 })).filter((p) => p.t);
}

export function Rico({ texto, classeEnfase = "" }: { texto: string; classeEnfase?: string }) {
  return (
    <>
      {partes(texto).map((p, i) =>
        p.enfase ? (
          <em key={i} className={`${CLASSE_ENFASE} ${classeEnfase}`}>
            {p.t}
          </em>
        ) : (
          <Fragment key={i}>{p.t}</Fragment>
        ),
      )}
    </>
  );
}
