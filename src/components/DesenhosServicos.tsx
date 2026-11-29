import { useEffect, useRef, useState } from "react";
import {
  Bot,
  CalendarDays,
  FileText,
  Gem,
  Glasses,
  LayoutGrid,
  Lock,
  MousePointer2,
  Plus,
  Search,
  Settings,
  Shirt,
  ShoppingBag,
  Star,
  Users,
  Watch,
} from "lucide-react";
import type { Conteudo } from "@/content/tipos";
import { IconeWhatsapp } from "./Icones";

/* ─────────────────────────────────────────────────────────────────────────────
   DESENHOS DOS CARTÕES DE SERVIÇOS

   Cada serviço ganha uma "tela" desenhada só com blocos, linhas e ícones,
   numa janela de navegador, para a pessoa bater o olho e entender:
   • Sites e landing pages: uma página com menu, chamada, botões, imagem e
     destaques, e o mesmo site num celular ao lado (funciona em qualquer
     tela).
   • Catálogos: busca, sacola, categorias e a vitrine de produtos com preço
     e botão de adicionar; o botão do WhatsApp flutuando (o pedido vai
     por lá).
   • Sistemas sob medida: um painel com menu lateral, números do dia e a
     lista de pedidos, cada um com o seu status.
   • SEO e performance: a busca do Google com o seu site em 1º, com
     estrelas (dados estruturados), e a nota 100 de velocidade.
   • Robôs para WhatsApp: uma conversa de exemplo, como no WhatsApp Web
     (o contato do robô logo abaixo da barra do navegador). As mensagens
     aparecem uma de cada vez e, antes de cada resposta do robô, os "..."
     de digitando. No celular, a miniatura é pequena demais para ler
     letra: o texto dos balões vira uma linha, como nos outros desenhos.
   O que importa fica no alto e à esquerda (é a parte que aparece no
   cartão; o resto sai pela borda). Sem imagens: só HTML e CSS, leve.

   No computador (com mouse), os desenhos reagem (styles.css, "Desenhos
   dos serviços: interações"): cada botão cresce e cada item sobe quando
   o mouse passa por cima; e, com o mouse no cartão, a cena "acontece":
   um cursor entra e clica no botão do site, o celular se inclina, a
   sacola e o 1º lugar pulsam, o pedido pendente é aprovado e as estrelas
   piscam. Só transform, opacity e cor; nada roda sozinho, só com o
   mouse. No celular, nada disso.
   A exceção é a conversa do robô: ela toca uma vez quando o cartão
   aparece na tela (também no celular) e, no computador, repete quando o
   mouse entra no cartão depois de ela terminar. Com "reduzir movimento",
   já aparece inteira.
   ──────────────────────────────────────────────────────────────────────── */

type Id = Conteudo["servicos"]["itens"][number]["id"];
type Conversa = NonNullable<Conteudo["servicos"]["itens"][number]["conversa"]>;

const linha = "block rounded-full";

/** barra de cima da janela: as três bolinhas e o endereço com cadeado */
function Janela() {
  return (
    <span className="flex h-7 shrink-0 items-center gap-1.5 border-b border-ink/[0.07] bg-[#fcfbf8] px-3">
      <span className="size-[6px] rounded-full bg-ink/15" />
      <span className="size-[6px] rounded-full bg-ink/15" />
      <span className="size-[6px] rounded-full bg-ink/15" />
      <span className="ml-3 flex h-[15px] w-36 items-center gap-1.5 rounded-full bg-ink/[0.05] px-2">
        <Lock className="size-2 text-ink/40" />
        <span className={`${linha} h-1 w-20 bg-ink/15`} />
      </span>
    </span>
  );
}

export function DesenhoServico({ id, conversa }: { id: Id; conversa?: Conversa }) {
  return (
    <>
      <Janela />
      {id === "sites" && <Site />}
      {id === "catalogos" && <Catalogo />}
      {id === "sistemas" && <Sistema />}
      {id === "seo" && <Seo />}
      {id === "whatsapp" && conversa && <Robo conversa={conversa} />}
    </>
  );
}

/* ── Sites e landing pages ── */
function Site() {
  return (
    <span className="relative block px-4 pt-3">
      {/* menu */}
      <span className="flex items-center gap-2.5">
        <span className="size-4 rounded-[5px] bg-accent" />
        <span className={`${linha} h-1.5 w-10 bg-ink/40`} />
        <span className="ml-auto flex items-center gap-2.5 pr-[5.5rem]">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className={`${linha} h-1 w-6 bg-ink/15`} />
          ))}
          <span className="d-botao h-4 w-12 rounded-full bg-accent/90" />
        </span>
      </span>
      {/* chamada principal + imagem */}
      <span className="mt-4 grid grid-cols-[1.15fr_1fr] gap-4 pr-[5.5rem]">
        <span className="block pt-1">
          <span className="block h-2.5 w-[92%] rounded-[3px] bg-ink/75" />
          <span className="mt-1.5 block h-2.5 w-[68%] rounded-[3px] bg-ink/75" />
          <span className={`${linha} mt-3 h-1.5 w-[88%] bg-ink/15`} />
          <span className={`${linha} mt-1 h-1.5 w-[64%] bg-ink/15`} />
          <span className="relative mt-3 flex gap-1.5">
            <span className="d-botao d-cta h-5 w-16 rounded-full bg-accent" />
            <span className="d-botao h-5 w-14 rounded-full ring-1 ring-ink/20" />
            {/* o cursor que entra e "clica" no botão (só com o mouse no cartão) */}
            <span className="d-cursor">
              <MousePointer2 className="size-3.5 fill-ink text-white" />
            </span>
          </span>
        </span>
        <span className="d-imagem relative block h-[5.5rem] overflow-hidden rounded-lg bg-gradient-to-br from-accent/25 to-accent/[0.06]">
          <span className="d-sol absolute top-3 right-4 size-3 rounded-full bg-white/90" />
          <span className="d-monte-1 absolute bottom-0 left-[6%] h-12 w-20 bg-accent/30 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
          <span className="d-monte-2 absolute bottom-0 left-[38%] h-16 w-24 bg-accent/45 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
        </span>
      </span>
      {/* destaques */}
      <span className="mt-4 grid grid-cols-3 gap-2 pr-[5.5rem]">
        {[0, 1, 2].map((k) => (
          <span key={k} className="d-item block rounded-lg bg-ink/[0.03] p-2">
            <span className="block size-4 rounded-full bg-accent/15" />
            <span className={`${linha} mt-2 h-1.5 w-4/5 bg-ink/30`} />
            <span className={`${linha} mt-1 h-1 w-3/5 bg-ink/12`} />
          </span>
        ))}
      </span>

      {/* o mesmo site no celular */}
      <span className="d-celular absolute top-2 right-4 block w-[4.4rem] rounded-[0.95rem] bg-[#16161a] p-[3px] shadow-[0_14px_28px_-12px_rgb(21_20_18/0.45)]">
        <span className="relative block h-[8.6rem] overflow-hidden rounded-[0.8rem] bg-white px-2 pt-3.5">
          <span className="absolute top-[3px] left-1/2 h-[7px] w-6 -translate-x-1/2 rounded-full bg-[#16161a]" />
          <span className="flex items-center justify-between">
            <span className="size-2.5 rounded-[3px] bg-accent" />
            <span className="flex flex-col gap-[2px]">
              <span className="h-[1.5px] w-2.5 bg-ink/40" />
              <span className="h-[1.5px] w-2.5 bg-ink/40" />
            </span>
          </span>
          <span className="mt-2.5 block h-1.5 w-[90%] rounded-[2px] bg-ink/75" />
          <span className="mt-1 block h-1.5 w-[70%] rounded-[2px] bg-ink/75" />
          <span className={`${linha} mt-2 h-1 w-[85%] bg-ink/15`} />
          <span className="mt-2 block h-3 w-[70%] rounded-full bg-accent" />
          <span className="mt-2 block h-9 rounded-md bg-gradient-to-br from-accent/25 to-accent/[0.06]" />
        </span>
      </span>
    </span>
  );
}

/* ── Catálogos online ── */
const PRODUTOS = [
  { Icone: Shirt, cor: "#eef1fb", preco: "89" },
  { Icone: Watch, cor: "#fbf1e4", preco: "249" },
  { Icone: Glasses, cor: "#eaf6ef", preco: "129" },
  { Icone: Gem, cor: "#f8ecf2", preco: "59" },
  { Icone: Shirt, cor: "#fbf1e4", preco: "99" },
  { Icone: Watch, cor: "#eef1fb", preco: "199" },
  { Icone: Glasses, cor: "#f8ecf2", preco: "149" },
  { Icone: Gem, cor: "#eaf6ef", preco: "79" },
];

function Catalogo() {
  return (
    <span className="relative block px-4 pt-3">
      {/* busca e sacola */}
      <span className="flex items-center gap-2">
        <span className="d-busca flex h-6 flex-1 items-center gap-2 rounded-md bg-ink/[0.05] px-2">
          <Search className="size-3 text-ink/40" />
          <span className={`${linha} h-1 w-20 bg-ink/15`} />
        </span>
        <span className="relative grid size-6 shrink-0 place-items-center rounded-md bg-ink/[0.05]">
          <ShoppingBag className="size-3 text-ink/55" />
          <span className="d-pop absolute -top-1 -right-1 grid size-3 place-items-center rounded-full bg-accent text-[7px] leading-none font-semibold text-white">
            2
          </span>
        </span>
      </span>
      {/* categorias */}
      <span className="mt-2.5 flex gap-1.5">
        <span className="h-4 w-10 rounded-full bg-ink/80" />
        <span className="d-chip h-4 w-12 rounded-full bg-ink/[0.06]" />
        <span className="d-chip h-4 w-14 rounded-full bg-ink/[0.06]" />
        <span className="d-chip h-4 w-11 rounded-full bg-ink/[0.06]" />
      </span>
      {/* vitrine */}
      <span className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(4.7rem,1fr))] gap-2.5">
        {PRODUTOS.map(({ Icone, cor, preco }, k) => (
          <span key={k} className="d-item d-produto block rounded-lg bg-white p-1.5 ring-1 ring-ink/[0.07]">
            <span className="grid aspect-square place-items-center rounded-md" style={{ background: cor }}>
              <Icone className="size-5 text-ink/30" />
            </span>
            <span className={`${linha} mt-1.5 h-1 w-4/5 bg-ink/25`} />
            <span className="mt-1.5 flex items-center justify-between">
              <span className="text-[8px] leading-none font-semibold text-ink/75 tabular-nums">R$ {preco}</span>
              <span className="d-botao grid size-3.5 place-items-center rounded-full bg-accent text-white">
                <Plus className="size-2.5" />
              </span>
            </span>
          </span>
        ))}
      </span>
      {/* o pedido vai pelo WhatsApp */}
      <span className="d-zap absolute top-[6.4rem] right-5 grid size-9 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_22px_-8px_rgb(37_211_102/0.7)]">
        <IconeWhatsapp className="size-[18px]" />
      </span>
    </span>
  );
}

/* ── Sistemas sob medida ── */
const STATUS = [
  { fundo: "#e6f5ec", ponto: "#1f9d5c", largura: "w-11" },
  { fundo: "#fcf1de", ponto: "#d48a12", largura: "w-12" },
  { fundo: "#e6f5ec", ponto: "#1f9d5c", largura: "w-11" },
  { fundo: "color-mix(in srgb, var(--color-accent) 12%, white)", ponto: "var(--color-accent)", largura: "w-10" },
];

function Sistema() {
  const menu = [LayoutGrid, CalendarDays, Users, FileText, Settings];
  return (
    <span className="flex">
      {/* menu lateral */}
      <span className="block w-[5.6rem] shrink-0 border-r border-ink/[0.06] bg-[#fcfbf8] p-2.5">
        <span className="mb-3 flex items-center gap-1.5 px-1">
          <span className="size-3.5 rounded-[4px] bg-accent" />
          <span className={`${linha} h-1.5 w-9 bg-ink/40`} />
        </span>
        {menu.map((Icone, k) => (
          <span
            key={k}
            className={`mb-1 flex items-center gap-1.5 rounded-md px-1.5 py-1.5 ${k === 1 ? "bg-accent/10" : "d-menu"}`}
          >
            <Icone className={`size-3 shrink-0 ${k === 1 ? "text-accent" : "text-ink/35"}`} />
            <span className={`${linha} h-1 ${k === 1 ? "w-9 bg-accent/50" : "w-8 bg-ink/15"}`} />
          </span>
        ))}
      </span>
      {/* painel */}
      <span className="block min-w-0 flex-1 p-3">
        <span className="flex items-center justify-between">
          <span className={`${linha} h-2 w-20 bg-ink/55`} />
          <span className="d-botao flex h-5 items-center gap-1 rounded-md bg-accent px-2 text-white">
            <Plus className="size-2.5" />
            <span className="h-1 w-6 rounded-full bg-white/80" />
          </span>
        </span>
        {/* números do dia */}
        <span className="mt-3 grid grid-cols-3 gap-2">
          {["24", "8", "3"].map((n, k) => (
            <span key={k} className="d-item block rounded-lg bg-white p-2 ring-1 ring-ink/[0.07]">
              <span className={`${linha} h-1 w-8 bg-ink/15`} />
              <span className="mt-1.5 block text-[12px] leading-none font-semibold text-ink/80 tabular-nums">{n}</span>
            </span>
          ))}
        </span>
        {/* pedidos */}
        <span className="mt-2.5 block">
          {STATUS.map((s, k) => (
            <span key={k} className="d-linha -mx-1 flex items-center gap-2 rounded-md border-t border-ink/[0.06] px-1 py-[7px]">
              <span className="size-4 shrink-0 rounded-full bg-ink/[0.07]" />
              <span className="block min-w-0 flex-1">
                <span className={`${linha} h-1.5 w-3/5 bg-ink/30`} />
                <span className={`${linha} mt-1 h-1 w-2/5 bg-ink/12`} />
              </span>
              <span
                className={`flex h-3.5 ${s.largura} shrink-0 items-center gap-1 rounded-full px-1.5 ${k === 1 ? "d-pendente" : ""}`}
                style={{ background: s.fundo }}
              >
                <span className="size-[5px] shrink-0 rounded-full" style={{ background: s.ponto }} />
                <span className="h-[3px] flex-1 rounded-full" style={{ background: s.ponto, opacity: 0.45 }} />
              </span>
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}

/* ── SEO e performance ── */
function Seo() {
  return (
    <span className="relative block p-3.5">
      {/* busca */}
      <span className="d-busca flex h-7 items-center gap-2 rounded-full bg-white px-3 shadow-[0_2px_8px_-2px_rgb(21_20_18/0.12)] ring-1 ring-ink/[0.08]">
        <Search className="size-3 text-accent" />
        <span className={`${linha} h-1.5 w-28 bg-ink/30`} />
      </span>
      {/* resultados: o seu em 1º, com estrelas */}
      <span className="mt-3 block pr-[5.6rem]">
        <span className="d-item relative block rounded-lg bg-[color-mix(in_srgb,var(--color-accent)_5%,white)] p-2.5 ring-1 ring-accent/20">
          <span className="d-pop absolute top-2 right-2 grid h-4 place-items-center rounded-full bg-accent px-1.5 text-[8px] leading-none font-semibold text-white">
            1º
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-full bg-accent" />
            <span className={`${linha} h-1 w-20 bg-ink/25`} />
          </span>
          <span className={`${linha} mt-1.5 h-2 w-[80%] bg-accent/80`} />
          <span className="mt-1.5 flex items-center gap-[2px]">
            {[0, 1, 2, 3, 4].map((k) => (
              <span key={k} className="d-estrela block" style={{ "--i": k } as React.CSSProperties}>
                <Star className="size-2.5 fill-[#f2b01e] text-[#f2b01e]" />
              </span>
            ))}
            <span className={`${linha} ml-1 h-1 w-10 bg-ink/15`} />
          </span>
          <span className={`${linha} mt-1.5 h-1 w-[92%] bg-ink/12`} />
        </span>
        {[0, 1].map((k) => (
          <span key={k} className="d-linha mt-2 block rounded-lg px-2.5 py-1">
            <span className="flex items-center gap-1.5">
              <span className="size-3 rounded-full bg-ink/12" />
              <span className={`${linha} h-1 w-16 bg-ink/15`} />
            </span>
            <span className={`${linha} mt-1.5 h-1.5 w-[70%] bg-ink/25`} />
            <span className={`${linha} mt-1 h-1 w-[88%] bg-ink/10`} />
          </span>
        ))}
      </span>
      {/* nota de velocidade */}
      <span className="d-item absolute top-[3.1rem] right-3.5 block w-[4.8rem] rounded-xl bg-white p-2 text-center shadow-[0_10px_24px_-12px_rgb(21_20_18/0.35)] ring-1 ring-ink/[0.07]">
        <span className="relative mx-auto block size-12">
          <svg viewBox="0 0 36 36" className="size-12 -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e3f4ea" strokeWidth="3.2" />
            <circle cx="18" cy="18" r="15.5" fill="#f3fbf6" stroke="#1f9d5c" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-[13px] font-semibold text-[#1f9d5c] tabular-nums">
            100
          </span>
        </span>
        <span className={`${linha} mx-auto mt-2 h-1 w-10 bg-ink/15`} />
        <span className="mt-2 flex justify-center gap-1">
          {[0, 1, 2].map((k) => (
            <span key={k} className="size-[6px] rounded-full bg-[#1f9d5c]" />
          ))}
        </span>
      </span>
    </span>
  );
}

/* ── Robôs para WhatsApp ── */
// tempos da conversa (ms)
const INICIO = 350; // depois que o cartão aparece, até a 1ª mensagem
const ENTRE = 900; // entre a resposta do robô e a próxima mensagem do cliente
const PENSA = 450; // depois da mensagem do cliente, até o robô começar a digitar
const DIGITANDO = 1100; // quanto tempo os "..." ficam antes da resposta

function Robo({ conversa }: { conversa: Conversa }) {
  const raiz = useRef<HTMLSpanElement>(null);
  const total = conversa.mensagens.length;
  // quantas mensagens estão à vista (sem JS, todas) e se o robô está digitando
  const [vistas, setVistas] = useState(total);
  const [digitando, setDigitando] = useState(false);

  useEffect(() => {
    const el = raiz.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers: number[] = [];
    let tocando = false;
    const depois = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const limpar = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };

    // monta a conversa do zero: o cliente manda, o robô "digita" e responde
    const tocar = () => {
      io.disconnect();
      limpar();
      tocando = true;
      setVistas(0);
      setDigitando(false);
      let t = INICIO;
      conversa.mensagens.forEach((m, i) => {
        if (m.de === "robo") {
          t += PENSA;
          depois(t, () => setDigitando(true));
          t += DIGITANDO;
          depois(t, () => {
            setDigitando(false);
            setVistas(i + 1);
          });
        } else {
          if (i > 0) t += ENTRE;
          depois(t, () => setVistas(i + 1));
        }
      });
      depois(t, () => (tocando = false));
    };

    // começa vazia e toca quando o desenho aparece na tela
    setVistas(0);
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && tocar(), { threshold: 0.6 });
    io.observe(el);
    // computador: o mouse entrando no cartão repete a conversa (se ela já acabou)
    const cartao = el.closest(".bento-link");
    const entrar = (e: Event) => {
      if ((e as PointerEvent).pointerType === "mouse" && !tocando) tocar();
    };
    cartao?.addEventListener("pointerenter", entrar);
    return () => {
      limpar();
      io.disconnect();
      cartao?.removeEventListener("pointerenter", entrar);
    };
  }, [conversa]);

  const balao = "d-msg max-w-[85%] rounded-[10px] px-2.5 py-1 text-[10px] leading-[1.35]";
  const doRobo = "self-start rounded-bl-[3px] bg-white text-ink/80 ring-1 ring-ink/[0.06]";
  return (
    // a altura toda menos a barra do navegador (h-7), para o fundo do chat ir até o pé
    <span ref={raiz} className="flex h-[calc(100%-1.75rem)] flex-col">
      {/* o contato do robô, logo abaixo da barra (como no WhatsApp Web) */}
      <span className="flex h-[22px] shrink-0 items-center gap-1.5 border-b border-ink/[0.06] bg-white px-3.5">
        <span className="grid size-[15px] place-items-center rounded-full bg-accent/10 text-accent">
          <Bot className="size-[9px]" />
        </span>
        <span className="text-[9px] leading-none font-semibold text-ink/80">
          <span className="d-chat-texto">{conversa.nome}</span>
          <span aria-hidden className="d-chat-linha w-14" />
        </span>
        <span className="flex items-center gap-1 text-[8px] leading-none text-[#1f9d5c]">
          <span className="size-[5px] rounded-full bg-[#1f9d5c]" />
          <span className="d-chat-texto">{conversa.status}</span>
        </span>
        <IconeWhatsapp className="ml-auto size-[11px] text-[#25D366]" />
      </span>
      {/* a conversa: o cliente à direita, o robô à esquerda */}
      <span className="flex flex-1 flex-col gap-1 bg-[#f7f5f0] px-3.5 pt-1.5">
        {conversa.mensagens.slice(0, vistas).map((m, i) => (
          <span
            key={i}
            className={`${balao} ${m.de === "cliente" ? "self-end rounded-br-[3px] bg-[#dcf4dd] text-ink/85" : doRobo}`}
          >
            <span className="d-chat-texto">{m.texto}</span>
            {/* no celular, uma linha no lugar do texto (do tamanho da frase) */}
            <span aria-hidden className="d-chat-linha" style={{ width: Math.min(150, 24 + m.texto.length * 3.2) }} />
          </span>
        ))}
        {digitando && (
          <span className={`d-msg d-digitando flex items-center gap-[3px] rounded-[10px] px-2.5 py-2 ${doRobo}`}>
            <span />
            <span />
            <span />
          </span>
        )}
      </span>
    </span>
  );
}
