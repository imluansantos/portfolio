import bellaHome from "@/assets/projetos/bella-home.webp";
import bellaHomeG from "@/assets/projetos/bella-home-1440.webp";
import allframesHome from "@/assets/projetos/allframes-home.webp";
import allframesHomeG from "@/assets/projetos/allframes-home-1440.webp";
import bellaNote360 from "@/assets/projetos/bella-note-360.webp";
import bellaNote640 from "@/assets/projetos/bella-note-640.webp";
import bellaNote960 from "@/assets/projetos/bella-note-960.webp";
import bellaCel120 from "@/assets/projetos/bella-celular-120.webp";
import bellaCel200 from "@/assets/projetos/bella-celular-200.webp";
import bellaCel320 from "@/assets/projetos/bella-celular-320.webp";
import allframesNote360 from "@/assets/projetos/allframes-note-360.webp";
import allframesNote640 from "@/assets/projetos/allframes-note-640.webp";
import allframesNote960 from "@/assets/projetos/allframes-note-960.webp";
import allframesCel120 from "@/assets/projetos/allframes-celular-120.webp";
import allframesCel200 from "@/assets/projetos/allframes-celular-200.webp";
import allframesCel320 from "@/assets/projetos/allframes-celular-320.webp";
import type { Projeto } from "@/content/tipos";

/* Imagens de cada projeto (prints das páginas, 16:10).
   • PREVIA: a miniatura da lista de projetos no celular (880px).
   • CAPA: o print no computador, grande: capa do navegador no estudo de
     caso e o leque de Serviços (880px e 1440px).
   • NOTEBOOK: o mesmo print, já reduzido para a tela do notebook dos
     cartões de Projetos (360, 640 e 960px). Reduzir antes (com nitidez)
     deixa a miniatura limpa; reduzido pelo navegador, o texto miúdo do
     print fica serrilhado.
   • CELULAR: o print da primeira tela no celular (com a barra de status e
     a do Safari), já reduzido para o iPhone dos cartões (120, 200 e
     320px, proporção da tela do iPhone). null: sem print; o cartão mostra
     só o notebook. */

type Id = Projeto["id"];

export const PREVIA: Record<Id, string | null> = {
  "bella-vista": bellaHome,
  "all-frames": allframesHome,
};

export const CAPA: Record<Id, { src: string; srcSet: string }> = {
  "bella-vista": { src: bellaHomeG, srcSet: `${bellaHome} 880w, ${bellaHomeG} 1440w` },
  "all-frames": { src: allframesHomeG, srcSet: `${allframesHome} 880w, ${allframesHomeG} 1440w` },
};

type Imagem = { src: string; srcSet: string };
const tamanhos = (a: string, b: string, c: string, wa: number, wb: number, wc: number): Imagem => ({
  src: b,
  srcSet: `${a} ${wa}w, ${b} ${wb}w, ${c} ${wc}w`,
});

export const NOTEBOOK: Record<Id, Imagem> = {
  "bella-vista": tamanhos(bellaNote360, bellaNote640, bellaNote960, 360, 640, 960),
  "all-frames": tamanhos(allframesNote360, allframesNote640, allframesNote960, 360, 640, 960),
};

export const CELULAR: Record<Id, Imagem | null> = {
  "bella-vista": tamanhos(bellaCel120, bellaCel200, bellaCel320, 120, 200, 320),
  "all-frames": tamanhos(allframesCel120, allframesCel200, allframesCel320, 120, 200, 320),
};
