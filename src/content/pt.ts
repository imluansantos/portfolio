import type { Conteudo } from "./tipos";

/* Textos em português. TODO = ainda falta a informação do Luan.
   *asteriscos* = trecho na serifada itálica. */

export const pt: Conteudo = {
  lang: "pt-BR",
  meta: {
    titulo: "Luan Santos | Desenvolvedor front-end",
    descricao:
      "Desenvolvedor front-end em Bento Gonçalves (RS). Sites e sistemas web feitos do zero, com código próprio, foco em performance e design cuidadoso.",
  },
  idioma: { atual: "PT", outro: "EN", href: "/en", rotulo: "Read in English" },
  nav: [
    { id: "sobre", rotulo: "Sobre" },
    { id: "servicos", rotulo: "Serviços" },
    { id: "projetos", rotulo: "Projetos" },
    { id: "contato", rotulo: "Contato" },
  ],
  hero: {
    // a fonte da saudação só traz estas letras (routes/__root.tsx, Courier Prime)
    saudacao: "Olá, sou o Luan.",
    linha: "Desenvolvedor front-end · Bento Gonçalves, RS",
    titulo: "Desenvolvimento web com foco em *design, performance* e *código próprio.*",
    texto:
      "Design e código escritos à mão. Crio experiências digitais leves, funcionais e fáceis de manter, sem depender de templates prontos.",
    ctaProjetos: "Ver projetos",
    cta: "Sobre mim",
    anel: "Luan Santos · Desenvolvedor front-end · Feito do zero · ",
  },
  projetos: {
    rotulo: "Projetos",
    titulo: "Projetos *selecionados*",
    subtitulo: "Alguns dos trabalhos de que mais me orgulho, cada um feito do zero.",
    verProjeto: "Ver estudo de caso",
    emBreve: "Em breve",
    abrir: "Ver projeto",
    caso: {
      rotulo: "Estudo de caso",
      desafio: "O desafio",
      solucao: "A solução",
      resultado: "A entrega",
      depoimento: "Nas palavras do cliente",
      proprio: "Projeto próprio",
      visitar: "Visitar o site",
      fechar: "Fechar",
      proximo: "Próximo projeto",
      navegar: "Navegar no site",
      navegarDica: "O site de verdade, aqui dentro do portfólio.",
      carregando: "Carregando o site…",
      parar: "Parar de navegar",
      computador: "Computador",
      celular: "Celular",
    },
    itens: [
      {
        id: "bella-vista",
        nome: "Pousada Bella Vista",
        ano: "2026",
        resumo: "Site e sistema de pedidos de reserva para uma pousada no Vale dos Vinhedos.",
        href: "https://pousadabellavista.com.br",
        // TODO (Luan): revisar desafio e solução
        caso: {
          ficha: [
            { rotulo: "Cliente", valor: "Pousada Bella Vista" },
            { rotulo: "Escopo", valor: "Site, reservas e SEO" },
            { rotulo: "Ferramentas", valor: "React · TanStack · Tailwind" },
            { rotulo: "Ano", valor: "2026" },
          ],
          desafio:
            "A pousada precisava de um site à altura da experiência que oferece: mostrar as suítes, o café da manhã e o Vale dos Vinhedos com fotos que dessem vontade de ir, e transformar esse interesse em *pedido de reserva* sem mandar o hóspede para outra plataforma.",
          solucao:
            "Desenhei e programei o site do zero, com uma identidade em vinho e papel que conversa com a região. O coração do projeto é um sistema próprio de pedidos: o hóspede escolhe a suíte e as datas num calendário com a disponibilidade atualizada e envia tudo pelo WhatsApp, já preenchido.",
          decisoes: [
            {
              titulo: "Reserva em 4 etapas",
              texto:
                "Suíte, datas, hóspedes e revisão. A disponibilidade vem de uma planilha que a própria pousada atualiza, e o pedido fica salvo para continuar depois.",
            },
            {
              titulo: "Leve em qualquer tela",
              texto:
                "Imagens em WebP com várias resoluções, carregamento sob demanda e código separado por página.",
            },
            {
              titulo: "Pronto para o Google",
              texto:
                "Título, descrição e imagem de compartilhamento em cada página, sitemap e dados estruturados de hospedagem e de perguntas frequentes.",
            },
            {
              titulo: "Privacidade em dia",
              texto:
                "Aviso de cookies e Google Analytics carregado só depois do aceite, com políticas de privacidade e de cookies próprias.",
            },
          ],
          resultados: [
            {
              valor: "100",
              unidade: "/100",
              titulo: "Desempenho no computador",
              texto: "Nota máxima no PageSpeed, do Google. O site abre na hora, segura o visitante e ganha pontos na busca.",
            },
            {
              valor: "0%",
              unidade: "de comissão",
              titulo: "Reserva direta",
              texto: "O pedido feito pelo site vai direto para o WhatsApp da pousada, sem plataforma no meio cobrando por reserva.",
            },
            {
              valor: "4",
              unidade: "etapas",
              titulo: "Do clique ao pedido",
              texto: "Suíte, datas, hóspedes e revisão. O pedido chega completo, sem idas e vindas para entender o que o hóspede quer.",
            },
          ],
          notaResultados: "Desempenho medido no PageSpeed Insights, em novembro de 2026.",
          depoimento: {
            texto:
              "Antes do site, a pousada só estava nas redes sociais. O Luan foi super atencioso, ouviu minhas ideias e traduziu perfeitamente o estilo da pousada no site. O resultado ficou lindo, fácil de navegar e com a identidade da Pousada Bella Vista em cada detalhe. Recomendo o trabalho dele com certeza!",
            nome: "Natália Schuh",
            cargo: "Proprietária da Pousada Bella Vista",
          },
        },
      },
      {
        id: "all-frames",
        nome: "All Frames Technology",
        ano: "2026",
        resumo: "Site de uma loja de montagem, upgrade e personalização de PCs gamer em Bento Gonçalves.",
        href: "https://allframestechnology.com.br",
        // TODO (Luan): revisar desafio e solução
        caso: {
          ficha: [
            { rotulo: "Cliente", valor: "All Frames Technology" },
            { rotulo: "Escopo", valor: "Site e portfólio de builds" },
            { rotulo: "Prazo", valor: "3 semanas" },
            { rotulo: "Ano", valor: "2026" },
          ],
          desafio:
            "A All Frames nasceu no Instagram e ganhou loja física no Centro de Bento Gonçalves. Faltava um endereço próprio na internet que mostrasse os PCs montados pela equipe, explicasse os serviços e passasse *a confiança de uma loja de verdade* para quem ainda não conhecia a marca.",
          solucao:
            "Criei um site escuro e direto, com cara de bancada gamer, em que os próprios PCs montados são os protagonistas. Cada build ganhou uma página com as peças e o processo, e todos os caminhos levam ao orçamento pelo WhatsApp.",
          decisoes: [
            {
              titulo: "Portfólio de builds",
              texto:
                "Cada PC montado tem uma página com specs e processo, para o cliente ver o nível do trabalho antes de pedir orçamento.",
            },
            {
              titulo: "Serviços sem rodeio",
              texto: "Montagem, reforma e upgrade, personalização e suporte técnico, cada um com foto real da loja.",
            },
            {
              titulo: "Confiança local",
              texto: "Equipe com nome e função, endereço com mapa e depoimentos de clientes da cidade.",
            },
            {
              titulo: "Dúvidas respondidas",
              texto:
                "Perguntas frequentes organizadas por assunto: orçamento e prazos, montagem, pagamento e pós-venda.",
            },
          ],
          resultados: [
            {
              valor: "3",
              unidade: "semanas",
              titulo: "Do zero ao ar",
              texto: "Do primeiro rascunho ao site publicado no domínio da loja, com design e código feitos sob medida.",
            },
            {
              valor: "9",
              unidade: "builds",
              titulo: "Portfólio que vende",
              texto: "Cada PC montado pela equipe tem página própria: o cliente vê o nível do trabalho antes de pedir orçamento.",
            },
            {
              valor: "1",
              unidade: "toque",
              titulo: "Até o orçamento",
              texto: "De qualquer página, um botão leva direto ao WhatsApp da loja, sem formulário no caminho.",
            },
          ],
          depoimento: {
            texto:
              "O site ficou muito top, superou nossas expectativas e todo o processo foi bem rápido, cumprindo com o acordo. Nossa comunicação foi limpa, o que ajudou na entrega dos prazos. A All Frames está totalmente satisfeita com o resultado!",
            nome: "Rai Feil dos Santos",
            cargo: "Sócio da All Frames Technology",
          },
        },
      },
    ],
  },
  sobre: {
    rotulo: "Sobre",
    titulo: "Um pouco *sobre mim*",
    cargo: "Sites e Sistemas Web",
    foto: "Foto de Luan Santos",
    texto:
      "Sou de Bento Gonçalves, na Serra Gaúcha, e crio sites e sistemas web *do zero*, sem modelos prontos. Gosto de interfaces enxutas, tipografia bem resolvida e páginas que *carregam rápido*, porque é isso que faz alguém ficar. Cada projeto sai com código próprio, pensado para durar e fácil de atualizar. Prefiro trabalhar próximo ao cliente, entendendo o negócio antes de desenhar a primeira tela.",
    dica: { mouse: "Passe o mouse", toque: "Clique no card" },
    virar: "Virar o cartão e ver mais sobre mim",
    cartao: {
      titulo: "Desenvolvedor de *Sites & Softwares*",
      texto: "Crio sites e sistemas que abrem rápido e são fáceis de usar, no celular e no computador.",
      itens: [
        {
          titulo: "Formação",
          // espaços fixos ( ): se quebrar, "Sistemas · UCS" desce junto
          texto: "Análise e Desenvolvimento de Sistemas · UCS",
          nota: "Conclusão prevista em 2028",
        },
        { titulo: "Experiência", texto: "*2+ anos* desenvolvendo projetos web" },
        { titulo: "Tecnologias", texto: "TypeScript · React · Tailwind CSS · Node.js", umaLinha: true },
      ],
      cta: "Ver projetos",
    },
  },
  servicos: {
    rotulo: "Serviços",
    titulo: "O que *eu faço*",
    intro: "Do primeiro esboço ao site publicado, com o mesmo cuidado em cada etapa.",
    itens: [
      {
        id: "sites",
        chamada: "Presença online",
        titulo: "Sites e *landing pages*",
        texto: "Interfaces pensadas para a experiência do usuário, com foco em performance e design autoral.",
      },
      {
        id: "catalogos",
        chamada: "Vitrine de produtos",
        titulo: "Catálogos *online*",
        texto:
          "Sistemas de vitrine e catálogo integrados ao WhatsApp, organizados para facilitar a navegação do cliente.",
      },
      {
        id: "sistemas",
        chamada: "Qualquer sistema",
        titulo: "Sistemas *sob medida*",
        texto:
          "Desenvolvimento de soluções específicas para o fluxo do seu negócio. Código próprio, organizado e fácil de dar manutenção.",
      },
      {
        id: "seo",
        chamada: "Google e velocidade",
        titulo: "SEO e *performance*",
        texto:
          "Preocupação com o básico bem feito: meta tags, dados estruturados, sitemap e imagens otimizadas para um carregamento rápido.",
      },
      {
        id: "whatsapp",
        chamada: "Atendimento automático",
        titulo: "Robôs para *WhatsApp*",
        texto:
          "Automação de atendimento para agilizar o contato inicial e organizar a demanda.",
        conversa: {
          nome: "Atendimento",
          status: "online",
          mensagens: [
            { de: "cliente", texto: "Oi! Tem quarto livre no fim de semana?" },
            { de: "robo", texto: "Tem sim! Para quantas pessoas?" },
            { de: "cliente", texto: "Duas, de sexta a domingo." },
            { de: "robo", texto: "Anotado! Já te mando as suítes livres." },
          ],
        },
      },
    ],
  },
  contato: {
    rotulo: "Contato",
    chamada: "Vamos conversar",
    titulo: "Tem uma ideia? *Me chama.*",
    texto: "Me conta sobre o seu projeto. A gente conversa sem compromisso e eu te mando uma proposta por escrito.",
    canais: { email: "E-mail", instagram: "Instagram", whatsapp: "WhatsApp", github: "GitHub", linkedin: "LinkedIn" },
  },
  whatsapp: {
    mensagem: "Olá, Luan! Vi seu portfólio e gostaria de conversar sobre um projeto.",
    rotulo: "Conversar no WhatsApp",
  },
  rodape: {
    feito: "Feito com código próprio *e muito café*",
    status: "Disponível para novos projetos",
    direitos: "Todos os direitos reservados.",
    topo: "Voltar ao topo",
  },
};
