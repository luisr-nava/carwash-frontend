import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import type { RouterContext } from "./routes/__root";
const isAuthenticated =
  typeof window !== "undefined" && !!localStorage.getItem("token");

export const router = createRouter({
  routeTree,
  context: {
    auth: { isAuthenticated },
  } satisfies RouterContext,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

