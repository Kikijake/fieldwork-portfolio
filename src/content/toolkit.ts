export type ToolkitGroup = {
  name: string;
  note: string;
  items: string[];
};

export const toolkitGroups: ToolkitGroup[] = [
  {
    name: "Frontend",
    note: "Interfaces that stay quick under real data.",
    items: ["React.js", "Next.js", "Vite", "Zustand", "TanStack Query", "Tailwind CSS", "HeroUI", "Material UI", "SCSS"],
  },
  {
    name: "Backend & data",
    note: "Business logic where consistency matters.",
    items: ["Node.js", "NestJS", "Express.js", "Laravel", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "TypeORM", "Mongoose"],
  },
  {
    name: "Architecture",
    note: "Systems that have to talk to each other.",
    items: ["Multi-tenant SaaS", "Omnichannel commerce", "Event-driven architecture", "REST APIs", "WebSockets", "Socket.IO", "Webhooks", "JWT", "OAuth 2.0", "RBAC"],
  },
  {
    name: "Performance",
    note: "Less waiting, fewer wasted requests.",
    items: ["Query optimization", "Indexing", "Caching", "Cursor pagination", "Virtualized rendering", "Request coalescing", "Client/server state"],
  },
  {
    name: "Agentic engineering",
    note: "Practical workflows with a human in the loop.",
    items: ["OpenCode", "Codex CLI", "Agent orchestration", "Context engineering", "Specification-driven development", "MCP", "LSP", "RAG"],
  },
  {
    name: "Quality & delivery",
    note: "From first test to production server.",
    items: ["Jest", "Playwright", "Regression testing", "ESLint", "Linux", "Nginx", "Apache", "PM2", "Docker", "Jenkins", "GitHub Actions", "CI/CD", "AWS", "DigitalOcean", "MCloud"],
  },
];
