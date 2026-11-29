import { useId, useState } from "react";

/* Indicador de carregamento: três pontos que sobem e descem em sequência
   (MessageLoading, do 21st.dev). É um SVG com animação própria (SMIL):
   nada de JavaScript rodando por quadro. Os ids das animações levam um
   sufixo único, para dois indicadores na mesma página não se atrapalharem.
   Com "reduzir movimento", os pontos ficam parados. Cor: a do texto
   (currentColor); tamanho: pela className (padrão 24px). */
function MessageLoading({ className = "size-6" }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [parado] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const a = `pontos-a-${id}`;
  const c = `pontos-c-${id}`;
  const comum = {
    attributeName: "cy",
    calcMode: "spline",
    dur: "0.6s",
    values: "12;6;12",
    keySplines: ".33,.66,.66,1;.33,0,.66,.33",
  } as const;

  return (
    <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="4" cy="12" r="2" fill="currentColor">
        {!parado && <animate id={a} begin={`0;${c}.end+0.25s`} {...comum} />}
      </circle>
      <circle cx="12" cy="12" r="2" fill="currentColor">
        {!parado && <animate begin={`${a}.begin+0.1s`} {...comum} />}
      </circle>
      <circle cx="20" cy="12" r="2" fill="currentColor">
        {!parado && <animate id={c} begin={`${a}.begin+0.2s`} {...comum} />}
      </circle>
    </svg>
  );
}

export { MessageLoading };
