import { createFileRoute } from "@tanstack/react-router";
import { Pagina } from "@/components/Pagina";
import { en } from "@/content/en";
import { seo } from "@/lib/site";

export const Route = createFileRoute("/en")({
  head: () => seo({ ...en.meta, caminho: "/en", lang: "en" }),
  component: () => <Pagina c={en} />,
});
