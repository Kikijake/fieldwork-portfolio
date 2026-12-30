export type ZayosHotspot = {
  id: string;
  label: string;
  markerLabel: string;
  title: string;
  body: string;
  evidence: string;
  x: number;
  y: number;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export const zayosHotspots: ZayosHotspot[] = [
  {
    id: "wakeups",
    label: "Order activity",
    markerLabel: "Order activity wake-ups",
    title: "Order activity, woken by events",
    body:
      "The worker no longer depends on a one-second poll of order activity. PostgreSQL LISTEN/NOTIFY wakes it when there is work, with durable backlog recovery, bounded batches and retry/backoff around the path.",
    evidence:
      "Notify mode is configuration-dependent. This describes the implemented path, not a production benchmark.",
    x: 48,
    y: 66,
  },
  {
    id: "inbox",
    label: "Inbox state",
    markerLabel: "Inbox state and updates",
    title: "Inbox state that settles",
    body:
      "Zustand on the client and TanStack Query on the server, with socket snapshots, request coalescing and abort handling. In a deterministic regression fixture, 20 legacy conversation updates produced one detail refresh.",
    evidence:
      "Controlled regression fixture, not a claim of production-wide savings.",
    x: 36,
    y: 84,
  },
  {
    id: "billing",
    label: "Subscriptions",
    markerLabel: "Subscription scheduling",
    title: "Subscription work in bounded batches",
    body:
      "The scheduler narrows work with due-only SQL predicates and partial expression indexes, then processes 100-record keyset batches and rechecks eligibility inside the transaction.",
    evidence:
      "The batch cap and query shape are structural; no latency or index-usage improvement is claimed.",
    x: 84,
    y: 82,
  },
  {
    id: "lists",
    label: "Shared lists",
    markerLabel: "Shared list patterns",
    title: "One shape for lists and caches",
    body:
      "Customers, orders, products and deliveries share cursor-friendly list envelopes, domain query modules, debounced searches and mutation invalidation. Conversation history adds virtualized rendering and incremental loading.",
    evidence:
      "Shared patterns across four domain list surfaces; no measured payload or render-time delta is claimed.",
    x: 47,
    y: 42,
  },
];

export const tokenationPillars = [
  {
    title: "Storefront",
    detail: "React 19, Vite, HeroUI and TanStack Query — catalog, cart, checkout and customer account flows.",
  },
  {
    title: "Core API",
    detail: "Express 5 and TypeScript on Prisma/PostgreSQL, with WebSockets, JWT and Google OAuth 2.0.",
  },
  {
    title: "Admin dashboard",
    detail: "Separate role-based workspace for orders, inventory, vouchers, wallets, finance and analytics.",
  },
] as const;

export const projectLinks: Record<"zayos" | "tokenation" | "tdwh" | "greenParadise", ProjectLink> = {
  zayos: { label: "zayos.com.mm", href: "https://zayos.com.mm/" },
  tokenation: { label: "tokenation.shop", href: "https://www.tokenation.shop/" },
  tdwh: { label: "thadarwinthtallogistics.com", href: "https://www.thadarwinthtallogistics.com/" },
  greenParadise: { label: "greenparadisetravellaos.com", href: "https://greenparadisetravellaos.com/" },
};
