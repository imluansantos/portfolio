/* Formato do conteúdo de cada idioma. pt.ts e en.ts seguem este molde,
   então o TypeScript avisa se faltar algum texto num dos dois.
   Em qualquer texto, o que estiver entre *asteriscos* sai na serifada
   itálica (Instrument Serif). */

export type Projeto = {
  /** chave das imagens em src/data/projetos.ts */
  id: "bella-vista" | "all-frames";
  nome: string;
  ano: string;
  resumo: string;
  href: string | null;
  /** estudo de caso, aberto ao clicar no projeto */
  caso: Caso;
};

export type Caso = {
  /** linhas da ficha técnica, abaixo do título */
  ficha: { rotulo: string; valor: string }[];
  /** o problema que o cliente tinha */
  desafio: string;
  /** como foi resolvido (parágrafo de abertura) */
  solucao: string;
  /** as decisões principais, uma por item */
  decisoes: { titulo: string; texto: string }[];
  /** números do resultado. `valor` começando com número sobe contando ao
      aparecer; `unidade` sai ao lado, na serifada; `titulo` diz o que o
      número mede e `texto` explica por que importa para o cliente. */
  resultados: { valor: string; unidade?: string; titulo: string; texto: string }[];
  /** fonte ou data das medições, em letra miúda abaixo dos números */
  notaResultados?: string;
  /** depoimento do cliente, mostrado na entrega; `null` esconde */
  depoimento: { texto: string; nome: string; cargo: string } | null;
  /** no lugar do depoimento, para projeto feito para mim mesmo */
  proprio?: { titulo: string; texto: string };
};

export type Conteudo = {
  lang: "pt-BR" | "en";
  meta: { titulo: string; descricao: string };
  idioma: { atual: string; outro: string; href: string; rotulo: string };
  nav: { id: string; rotulo: string }[];
  hero: {
    /** digitada na abertura e depois fixa no cabeçalho, ao lado da logo */
    saudacao: string;
    linha: string;
    titulo: string;
    texto: string;
    ctaProjetos: string;
    cta: string;
    /** texto que gira em volta do retrato */
    anel: string;
  };
  projetos: {
    rotulo: string;
    titulo: string;
    /** linha curta embaixo do título */
    subtitulo: string;
    verProjeto: string;
    emBreve: string;
    /** rótulo curto que segue o mouse sobre a vitrine */
    abrir: string;
    itens: Projeto[];
    /** rótulos da tela do estudo de caso */
    caso: {
      rotulo: string;
      desafio: string;
      solucao: string;
      resultado: string;
      depoimento: string;
      proprio: string;
      visitar: string;
      fechar: string;
      proximo: string;
      /** navegador "ao vivo" dentro do estudo de caso */
      navegar: string;
      navegarDica: string;
      carregando: string;
      parar: string;
      computador: string;
      celular: string;
    };
  };
  sobre: {
    rotulo: string;
    titulo: string;
    /** o que fica embaixo do nome, no retrato */
    cargo: string;
    /** texto alternativo da foto */
    foto: string;
    /** parágrafo que "acende" palavra por palavra ao rolar */
    texto: string;
    /** dica ao lado da foto: no computador (mouse) e no toque */
    dica: { mouse: string; toque: string };
    /** nome do botão da foto, para leitor de tela */
    virar: string;
    /** verso do cartão (aparece quando a foto vira): um cartão de
        apresentação em dois lobos. Em cima, no azul, o título e uma
        frase; embaixo, a ficha (rótulo em mono, fio em cima) e o botão
        para os projetos. */
    cartao: {
      /** *asteriscos* = serifada itálica na cor de destaque */
      titulo: string;
      texto: string;
      itens: {
        titulo: string;
        /** *asteriscos* = serifada itálica na cor de destaque */
        texto: string;
        /** linha pequena e cinza embaixo do texto */
        nota?: string;
        /** não quebra: a letra diminui para caber numa linha */
        umaLinha?: boolean;
      }[];
      /** botão que leva à seção de projetos */
      cta: string;
    };
  };
  servicos: {
    rotulo: string;
    titulo: string;
    intro: string;
    /** os 5 cartões do bento: os 2 primeiros em cima, os 3 últimos embaixo.
        O print de cada um fica em src/data/servicos.ts (pelo id). */
    itens: {
      id: "sites" | "catalogos" | "sistemas" | "seo" | "whatsapp";
      /** linha pequena acima do nome */
      chamada: string;
      /** nome; o trecho entre *asteriscos* sai na serifada itálica */
      titulo: string;
      texto: string;
      /** só no robô de WhatsApp: a conversa de exemplo do desenho, com o
          nome e o status do contato. `de` diz quem fala: o cliente (à
          direita) ou o robô (à esquerda, com os "..." antes) */
      conversa?: {
        nome: string;
        status: string;
        mensagens: { de: "cliente" | "robo"; texto: string }[];
      };
    }[];
  };
  contato: {
    rotulo: string;
    /** linha pequena acima do título, no banner */
    chamada: string;
    titulo: string;
    texto: string;
    canais: Record<"email" | "instagram" | "whatsapp" | "github" | "linkedin", string>;
  };
  rodape: {
    /** frase depois do nome; *asteriscos* = serifada itálica no azul */
    feito: string;
    /** ao lado de um ponto verde */
    status: string;
    direitos: string;
    topo: string;
  };
  /** botão flutuante do WhatsApp: mensagem que já vem escrita e o nome do botão */
  whatsapp: { mensagem: string; rotulo: string };
};
