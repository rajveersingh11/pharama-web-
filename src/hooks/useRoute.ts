import { useCallback, useEffect, useState } from "react";
import type { PageRoute } from "../types/pharmacy";

const HASH_TO_ROUTE: Record<string, PageRoute> = {
  "": "home",
  "#": "home",
  "#/": "home",
  "#/home": "home",
  "#/license": "license",
  "#/stock": "stock",
  "#/counter-qr": "qr",
  "#/contact": "contact",
  "#/admin": "admin",
};

const ROUTE_TO_HASH: Record<PageRoute, string> = {
  home: "#/",
  license: "#/license",
  stock: "#/stock",
  qr: "#/counter-qr",
  contact: "#/contact",
  admin: "#/admin",
};

function readRouteFromHash(): PageRoute {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.toLowerCase();
  return HASH_TO_ROUTE[hash] ?? "home";
}

export function useRoute() {
  const [route, setRoute] = useState<PageRoute>(() => readRouteFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readRouteFromHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((next: PageRoute) => {
    const targetHash = ROUTE_TO_HASH[next];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return { route, navigate };
}
