import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// routeTree.gen.ts é gerado sozinho pelo TanStack Start ao rodar `npm run dev`.
export const getRouter = () =>
  createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
