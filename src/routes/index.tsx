import { createFileRoute } from "@tanstack/react-router";
import { Pagina } from "@/components/Pagina";
import { pt } from "@/content/pt";
import { seo } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => seo({ ...pt.meta, caminho: "/", lang: "pt-BR" }),
  component: () => <Pagina c={pt} />,
});
