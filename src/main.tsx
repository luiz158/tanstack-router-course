import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import type { User } from "./types";
import { flushSync } from "react-dom";

const router = createRouter({
  routeTree,
  notFoundMode: "fuzzy",
  defaultPreload: "intent",
  // defaultPreloadDelay: 1000,
  defaultNotFoundComponent: () => <div>Default Not Found</div>,
  context: {
    user: null,
    login: () => {},
    logout: () => {},
  },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function App() {
  const [user, setUser] = useState<User | null>({ id: "1", name: "Test" });
  async function login(user: User) {
    flushSync(() => {
      setUser(user);
    });
    router.invalidate();
  }
  function logout() {
    flushSync(() => {
      setUser(null);
    });
    router.invalidate();
  }
  return <RouterProvider router={router} context={{ user, login, logout }} />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
