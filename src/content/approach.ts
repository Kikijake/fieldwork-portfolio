export type ProcessStep = {
  number: string;
  title: string;
  body: string;
  detail: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Start with the real problem",
    body:
      "Talk to the people who know the business. Turn a rough ask into a clear problem, real constraints and a definition of done.",
    detail: "Requirements · product direction · scope",
  },
  {
    number: "02",
    title: "Write it down before building",
    body:
      "Shape the approach into architecture notes, implementation specs and acceptance criteria. That written context is the first piece of engineering.",
    detail: "Specifications · data shapes · edge cases",
  },
  {
    number: "03",
    title: "Build with agents, not blind",
    body:
      "I work with OpenCode and Codex CLI, project guidelines, MCP and LSP. Agents move fast when the context is precise and the boundaries are explicit. I stay accountable for the result.",
    detail: "Agent orchestration · context engineering · code review",
  },
  {
    number: "04",
    title: "Test the behaviour that matters",
    body:
      "Jest, Playwright and deterministic fixtures, not vibes. I want evidence for the behaviour I changed, including the awkward failure paths and recovery cases.",
    detail: "Regression tests · API tests · browser checks",
  },
  {
    number: "05",
    title: "Ship, watch and tend",
    body:
      "Nginx, PM2, Docker, CI/CD and careful migrations. The work does not end at merge; I stay close to production and leave things clearer for the next person.",
    detail: "Deployments · operations · documentation",
  },
];
