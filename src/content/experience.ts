export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  summary: string[];
  context?: string;
};

export const experience: ExperienceEntry[] = [
  {
    company: "KME Solutions",
    role: "Mid-Level Full Stack Software Engineer",
    period: "Jul 2026 – Present",
    context: "ZayOS product team · Client engagement: Blue Ocean Operating Management",
    summary: [
      "Build order, inventory, payment, delivery and subscription billing workflows for ZayOS, plus Messenger and Telegram integrations for unified customer conversations.",
      "Replaced one-second order-activity polling with PostgreSQL LISTEN/NOTIFY wake-ups, durable recovery and bounded processing batches; improved inbox state handling and subscription scheduling.",
      "On the Blue Ocean Operating Management engagement, recover failed UPG promotional mobile top-ups and support ATOM, U9, Mytel and MPT across operator, gateway and portal layers.",
      "Mentor two junior developers, review and approve pull requests, and manage deployments, database migrations and Linux/Nginx/PM2 infrastructure.",
    ],
  },
  {
    company: "K-Win Technologies",
    role: "Full Stack Developer & Assistant Team Lead",
    period: "Aug 2025 – Jun 2026",
    summary: [
      "Developed REST APIs for learning management, aesthetic clinic CMS/POS and Wedding POS systems, including transaction handling and logging.",
      "Promoted to Assistant Team Lead; coordinated and mentored 4–5 junior and mid-level developers, reviewed code and assigned tasks.",
      "Built and maintained Jenkins, Docker and GitHub Actions CI/CD pipelines, including Suzuki deployment, and managed production servers.",
    ],
  },
  {
    company: "Blue Ocean Operating Management",
    role: "Full Stack Developer",
    period: "May 2025 – Jun 2025",
    summary: [
      "Integrated enterprise SMS and Viber services using NestJS, and contributed to ATOM subscription-based value-added services.",
      "Deployed and supported live applications on MCloud, AWS EC2 and DigitalOcean.",
    ],
  },
  {
    company: "Zote by Focus Innovation",
    role: "Full Stack Developer",
    period: "Mar 2024 – Apr 2025",
    summary: [
      "Built REST APIs and frontend integrations for an agent-driven product distribution platform with transactional sales, discounts, bonuses and free-of-charge distribution.",
      "Designed relational databases and implemented probability-based lucky draws, reporting APIs and dynamic image generation features.",
    ],
  },
];
