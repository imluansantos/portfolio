import { useEffect } from "react";
import type { Conteudo } from "@/content/tipos";
import { Topo } from "./Topo";
import { Hero } from "./Hero";
import { Projetos } from "./Projetos";
import { Sobre } from "./Sobre";
import { Servicos } from "./Servicos";
import { Contato } from "./Contato";
import { Progresso } from "./Progresso";
import { BotaoWhatsapp } from "./BotaoWhatsapp";
import { iniciarRolagemSuave, rolarAte } from "@/lib/rolagem";

/* A página inteira (é a mesma em PT e EN; só o conteúdo muda). */
export function Pagina({ c }: { c: Conteudo }) {
  useRevelar();
  useEffect(() => iniciarRolagemSuave(), []);
  useRolagemSemHash();
  return (
    <>
      <Topo c={c} />
      <main>
        <Hero c={c} />
        <Sobre c={c} />
        <Servicos c={c} />
        <Projetos c={c} />
        <Contato c={c} />
      </main>
      <BotaoWhatsapp c={c} />
      <Progresso />
      <div aria-hidden className="grao" />
    </>
  );
}

/** Mostra cada `.revelar` quando ele entra na tela (uma vez só). */
function useRevelar() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(
      ":is(.revelar, .titulo-revelar, .linha-desenhar, .imagem-revelar):not(.visivel)",
    );
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visivel"));
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("visivel");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Links de seção (#projetos, #contato...) rolam até a seção sem deixar o
   "#" no endereço. Se a página abrir com um "#" (link antigo ou
   compartilhado), rola até a seção e limpa o endereço também. */
function useRolagemSemHash() {
  useEffect(() => {
    const ir = (id: string) => rolarAte(id === "topo" ? null : document.getElementById(id));
    const limpar = () =>
      history.replaceState(history.state, "", window.location.pathname + window.location.search);

    const aoClicar = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!link) return;
      const id = link.getAttribute("href")!.slice(1);
      if (!id) return;
      e.preventDefault();
      ir(id);
      if (window.location.hash) limpar();
    };

    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1));
      limpar();
      requestAnimationFrame(() => ir(id));
    }
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, []);
}
