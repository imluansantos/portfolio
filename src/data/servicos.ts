import type { Conteudo } from "@/content/tipos";

type Id = Conteudo["servicos"]["itens"][number]["id"];
type Print = { src: string; srcSet: string };

/* Print opcional para os cartões de Serviços (Servicos.tsx). Hoje nenhum
   tem: todos mostram o desenho da ideia (DesenhosServicos.tsx). Para pôr
   um print de verdade num serviço: salve a imagem em src/assets/servicos,
   importe aqui e ponha no id dele ("sites", "catalogos", "sistemas", "seo"
   ou "whatsapp"). Aparece numa janela que sai pela borda do cartão (a
   parte de cima e da esquerda é a que aparece). */
export const PRINT_SERVICO: Partial<Record<Id, Print[]>> = {};
