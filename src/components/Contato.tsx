import type { Conteudo } from "@/content/tipos";
import { CANAIS, NOME, linkWhatsapp, type Canal } from "@/lib/site";
import { IconeCanal, IconeWhatsapp } from "./Icones";
import { Rico } from "./Rico";
import FinalCtaBanner from "./ui/final-cta-banner";
import { PERSIANAS } from "@/lib/acento";

/* ─────────────────────────────────────────────────────────────────────────────
   CONTATO — banner final (Final CTA Banner, do 21st.dev)

   O cartão escuro com as persianas de gradiente que reagem ao mouse (e a
   uma "onda" no clique), só no computador; no celular elas só balançam.
   No lugar dos dois botões do original:
   • os ícones de contato: e-mail, Instagram e WhatsApp (o WhatsApp na
     cor de destaque, como o botão principal do original);
   • separados por um fio, os botões com nome: LinkedIn e GitHub.
   As persianas e o botão do WhatsApp usam o azul do site (persianas em
   lib/acento.ts). Embaixo do cartão, o rodapé do site.
   O cartão vai de ponta a ponta da tela, com a mesma margem nos lados e
   embaixo (px-5 / sm:px-6 = mt e pb do rodapé).
   Links e usuários em src/lib/site.ts (CANAIS e WHATSAPP); textos em
   pt.ts / en.ts (contato).
   ──────────────────────────────────────────────────────────────────────── */

const canal = (id: Canal["id"]) => CANAIS.find((x) => x.id === id)!;

export function Contato({ c }: { c: Conteudo }) {
  const t = c.contato;
  const email = canal("email");
  const instagram = canal("instagram");
  const redes = [canal("linkedin"), canal("github")];

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="scroll-mt-16 px-5 pt-11 pb-5 sm:px-6 sm:pb-6 md:pt-24">
      <div className="revelar">
        <FinalCtaBanner
          id="contato-titulo"
          eyebrow={t.chamada}
          heading={<Rico texto={t.titulo} />}
          body={t.texto}
          gradientColors={PERSIANAS}
        >
          {/* ícones de contato */}
          <div className="fcb-icones">
            <a
              href={email.href ?? undefined}
              className="fcb-icone"
              aria-label={`${t.canais.email}: ${email.valor}`}
              title={email.valor}
            >
              <IconeCanal id="email" className="size-[1.25em]" />
            </a>
            <a
              href={instagram.href ?? undefined}
              target="_blank"
              rel="noopener"
              className="fcb-icone"
              aria-label={`${t.canais.instagram}: ${instagram.valor}`}
              title={instagram.valor}
            >
              <IconeCanal id="instagram" className="size-[1.25em]" />
            </a>
            <a
              href={linkWhatsapp(c.whatsapp.mensagem)}
              target="_blank"
              rel="noopener"
              className="fcb-icone fcb-icone--destaque"
              aria-label={c.whatsapp.rotulo}
              title={c.whatsapp.rotulo}
            >
              <IconeWhatsapp className="size-[1.25em]" />
            </a>
          </div>

          <span aria-hidden className="fcb-divisor" />

          {/* LinkedIn e GitHub, com nome */}
          <div className="fcb-redes">
            {redes.map((r) => (
              <a key={r.id} href={r.href ?? undefined} target="_blank" rel="noopener" className="fcb-rede">
                <IconeCanal id={r.id} className="size-[1.25em]" />
                {t.canais[r.id]}
              </a>
            ))}
          </div>
        </FinalCtaBanner>
      </div>

      {/* rodapé, em grade:
          • computador: três colunas (o nome e a frase à esquerda, o status no
            meio, o © e o "voltar ao topo" à direita);
          • tablet: duas linhas de duas colunas, alinhadas pelas pontas;
          • celular: um embaixo do outro.
          As pontas se alinham com as bordas do cartão de cima e o status
          fica no centro exato dele (o botão flutuante do WhatsApp some
          quando o rodapé aparece, então não precisa de folga). */}
      <footer className="mt-5 grid gap-y-1.5 px-1 text-[0.8rem] leading-[1.5] text-mute sm:mt-6 sm:grid-cols-2 sm:items-center sm:gap-x-8 sm:gap-y-2 lg:grid-cols-3">
        <p className="flex flex-wrap items-baseline gap-x-1.5">
          <span aria-label={NOME} className="inline-flex items-baseline gap-[0.22em] text-ink">
            <span aria-hidden className="text-[0.9rem] font-semibold tracking-[-0.04em]">
              {NOME.split(" ")[0]}
            </span>
            <span aria-hidden className="font-serif text-[0.96rem] italic">
              {NOME.split(" ").slice(1).join(" ")}
            </span>
          </span>
          <span aria-hidden>·</span>
          {/* "e muito café" sai na serifada itálica, no azul de destaque */}
          <span>
            <Rico texto={c.rodape.feito} classeEnfase="text-[1.08em] text-accent" />
          </span>
        </p>

        {/* status: só um ponto verde pequeno e o texto, no mesmo tom do rodapé */}
        <p className="flex items-center gap-2 sm:justify-self-end lg:justify-self-center">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-[#1f9d5c]" />
          {c.rodape.status}
        </p>

        <div className="flex flex-col gap-y-1.5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:col-span-1 lg:justify-end lg:gap-x-6">
          <p>
            © {new Date().getFullYear()}. {c.rodape.direitos}
          </p>
          <a href="#topo" className="link-sublinhado self-start hover:text-ink sm:self-auto">
            {c.rodape.topo} ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
