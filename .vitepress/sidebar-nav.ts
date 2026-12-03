import type { DefaultTheme } from "vitepress";

const VUE: DefaultTheme.NavItemWithLink[] = [
  {
    text: "Vue Basic",
    link: "/vue/vue-basic",
  },
  {
    text: "Component Comm",
    link: "/vue/component-comm",
  },
  {
    text: "Vue Router",
    link: "/vue/vue-router",
  },
  {
    text: "Pinia",
    link: "/vue/pinia",
  },
  {
    text: "Vue Pro",
    link: "/vue/vue-pro",
  },
];

const REACT: DefaultTheme.NavItemWithLink[] = [
  { text: "React", link: "/react/react" },
  { text: "React Router", link: "/react/react-router" },
  { text: "Zustand", link: "/react/zustand" },
  { text: "Nextjs", link: "/react/nextjs" },
];

const FRONTEND: DefaultTheme.NavItemWithLink[] = [
  { text: "HTML", link: "/frontend/html" },
  { text: "JS/TS", link: "/frontend/js-ts" },
  { text: "CSS Basic", link: "/frontend/css-basic" },
  { text: "CSS Pro", link: "/frontend/css-pro" },
  { text: "Web API", link: "/frontend/web-api" },
  { text: "Vite", link: "/frontend/vite" },
  { text: "Tools", link: "/frontend/tools" },
];

const NODEJS: DefaultTheme.NavItemWithLink[] = [
  { text: "NodeJS Basic", link: "/nodejs/nodejs-basic" },
  { text: "Express", link: "/nodejs/express" },
  { text: "NestJS", link: "/nodejs/nestjs" },
];

const DATABASE: DefaultTheme.NavItemWithLink[] = [
  { text: "MySQL", link: "/database/mysql" },
  { text: "MongoDB", link: "/database/mongodb" },
  { text: "Redis", link: "/database/redis" },
];

const GENERAL: DefaultTheme.NavItemWithLink[] = [
  { text: "Linux", link: "/general/linux" },
  { text: "Network", link: "/general/network" },
  { text: "Network Basic", link: "/general/network-basic" },
  { text: "DNS", link: "/general/dns" },
  { text: "Python", link: "/general/python" },
  { text: "Algorithm", link: "/general/algorithm" },
  { text: "Git", link: "/general/git" },
  { text: "Test", link: "/general/test" },
  { text: "Docker", link: "/general/docker" },
];

const TECH_RADAR: DefaultTheme.SidebarItem[] = [
  { text: "Overview", link: "/tech-radar/" },
  {
    text: "December 2026",
    collapsed: false,
    items: [
      {
        text: "12-03 · Docker VMM, Ergo & Protein Evolution",
        link: "/tech-radar/2026-12-03",
      },
      {
        text: "12-02 · Credential Daemon, Aerial Sense & BehaviorPilot",
        link: "/tech-radar/2026-12-02",
      },
      {
        text: "12-01 · Hy3D, Daily Images & Multicloud Assessment",
        link: "/tech-radar/2026-12-01",
      },
    ],
  },
  {
    text: "November 2026",
    collapsed: true,
    items: [
      {
        text: "11-30 · OpenCode Mobile, Nuitka & Java Trust",
        link: "/tech-radar/2026-11-30",
      },
      {
        text: "11-29 · Firefox MCP, OTel Metrics & Hera",
        link: "/tech-radar/2026-11-29",
      },
      {
        text: "11-27 · Proxmox Identity, Screen Fixes & Microgravity",
        link: "/tech-radar/2026-11-27",
      },
      {
        text: "11-26 · Ladybird Alpha, Siren & Linux Desktop",
        link: "/tech-radar/2026-11-26",
      },
      {
        text: "11-25 · CSS Randomness, Lambda Timeouts & DragonCam",
        link: "/tech-radar/2026-11-25",
      },
      {
        text: "11-24 · Claude Ship, Inference Privacy & Frostbite",
        link: "/tech-radar/2026-11-24",
      },
      {
        text: "11-23 · Agent Evaluation, System Recovery & Antarctic Observations",
        link: "/tech-radar/2026-11-23",
      },
      {
        text: "11-22 · Inkling Mini, Onlook & EarthCARE ATLAS",
        link: "/tech-radar/2026-11-22",
      },
      {
        text: "11-21 · Runtime Patches, Theia & One Light-Day",
        link: "/tech-radar/2026-11-21",
      },
      {
        text: "11-20 · PostgreSQL 19, PHP 8.6 & FrontierML",
        link: "/tech-radar/2026-11-20",
      },
      {
        text: "11-19 · Lens CLI, Cloud Silicon & Verified Quantum Research",
        link: "/tech-radar/2026-11-19",
      },
      {
        text: "11-18 · GPT-6.2, Navigation Timing & Terra",
        link: "/tech-radar/2026-11-18",
      },
      {
        text: "11-17 · Parallel Rust, E4S & Tropical Ice",
        link: "/tech-radar/2026-11-17",
      },
      {
        text: "11-16 · Tool Lockfiles, Secret Replication & AlphaGenome",
        link: "/tech-radar/2026-11-16",
      },
      {
        text: "11-15 · Spend Caps, Hydrogen & Gravitational Lenses",
        link: "/tech-radar/2026-11-15",
      },
      {
        text: "11-14 · Kitesurf, Scan Policies & Landsat",
        link: "/tech-radar/2026-11-14",
      },
      {
        text: "11-13 · Git Security, Vite Funding & Exoplanets",
        link: "/tech-radar/2026-11-13",
      },
      {
        text: "11-11 · .NET 11, Carbon Access & NATS Graduation",
        link: "/tech-radar/2026-11-11",
      },
      {
        text: "11-10 · Robotics SDK, OS Integrity & Language Maps",
        link: "/tech-radar/2026-11-10",
      },
      {
        text: "11-09 · Local Devices, App Publishing & Lunar Rover Reuse",
        link: "/tech-radar/2026-11-09",
      },
      {
        text: "11-08 · Libghostty, Skill Scanning & Review APIs",
        link: "/tech-radar/2026-11-08",
      },
      {
        text: "11-07 · Dynamic Schedules, SSH Updates & Landing Navigation",
        link: "/tech-radar/2026-11-07",
      },
      {
        text: "11-06 · Agent Context, Inference Proofs & CPU Efficiency",
        link: "/tech-radar/2026-11-06",
      },
      {
        text: "11-05 · Hy4, Release Testing & QGIS",
        link: "/tech-radar/2026-11-05",
      },
      {
        text: "11-04 · Fedora, Cross-Platform 3D & Storm Observations",
        link: "/tech-radar/2026-11-04",
      },
      {
        text: "11-03 · Desktop Agents, Extension Security & Solar Measurements",
        link: "/tech-radar/2026-11-03",
      },
    ],
  },
  {
    text: "October 2026",
    collapsed: true,
    items: [
      {
        text: "10-30 · OpenCode Goals, Reachability & Lucy",
        link: "/tech-radar/2026-10-30",
      },
      {
        text: "10-29 · Agentic Workflows, Zephyr & Navigation Satellites",
        link: "/tech-radar/2026-10-29",
      },
      {
        text: "10-28 · LFM3, Firefox 159 & Genie 4",
        link: "/tech-radar/2026-10-28",
      },
      {
        text: "10-27 · Brotli Updates, User-Scoped MCP & Autumn from Space",
        link: "/tech-radar/2026-10-27",
      },
      {
        text: "10-26 · Async Agents, OBS & Open Chiplets",
        link: "/tech-radar/2026-10-26",
      },
      {
        text: "10-25 · Kimi K3.1, Agent Skills & Dragonfly",
        link: "/tech-radar/2026-10-25",
      },
      {
        text: "10-24 · Enterprise Apps, KeePassXC & 3D Lidar",
        link: "/tech-radar/2026-10-24",
      },
      {
        text: "10-23 · Formal Verification, Feature Flags & Photonics",
        link: "/tech-radar/2026-10-23",
      },
      {
        text: "10-22 · Sandbox Trust, Model APIs & AI Ultrasound",
        link: "/tech-radar/2026-10-22",
      },
      {
        text: "10-21 · WordPress Beta, Security Patches & Space Relay",
        link: "/tech-radar/2026-10-21",
      },
      {
        text: "10-20 · TorchNeuron, Forecasting & Night Lights",
        link: "/tech-radar/2026-10-20",
      },
      {
        text: "10-19 · RTX Spark, SPACE & Interpretability",
        link: "/tech-radar/2026-10-19",
      },
      {
        text: "10-18 · Agent Memory, CJK Search & Quantum Circuits",
        link: "/tech-radar/2026-10-18",
      },
      {
        text: "10-17 · Beam, License Checks & Martian Moons",
        link: "/tech-radar/2026-10-17",
      },
      {
        text: "10-16 · Actions Locks, AI Optimization & Phone Migration",
        link: "/tech-radar/2026-10-16",
      },
      {
        text: "10-15 · curl, SVN & Deep Review",
        link: "/tech-radar/2026-10-15",
      },
      {
        text: "10-14 · MCP, Secret Detection & Mars Navigation",
        link: "/tech-radar/2026-10-14",
      },
      {
        text: "10-13 · Muse Wonder, Maia & Zig Templates",
        link: "/tech-radar/2026-10-13",
      },
      {
        text: "10-12 · DNS Rollover & Shared AI",
        link: "/tech-radar/2026-10-12",
      },
      {
        text: "10-11 · Deno & Multimodal Decisions",
        link: "/tech-radar/2026-10-11",
      },
      {
        text: "10-10 · Open Models & Shared Patches",
        link: "/tech-radar/2026-10-10",
      },
      {
        text: "10-09 · Agent Sandboxes & Space Metrology",
        link: "/tech-radar/2026-10-09",
      },
      {
        text: "10-08 · Mistral Preview & OpenGrid",
        link: "/tech-radar/2026-10-08",
      },
      {
        text: "10-07 · Stacked PRs & DNS Trust",
        link: "/tech-radar/2026-10-07",
      },
      {
        text: "10-06 · Staged Publishing & Privacy",
        link: "/tech-radar/2026-10-06",
      },
      {
        text: "10-05 · AI Workspaces & Toolchains",
        link: "/tech-radar/2026-10-05",
      },
    ],
  },
];

const sidebar = {
  "/vue/": VUE,
  "/react/": REACT,
  "/frontend/": FRONTEND,
  "/nodejs/": NODEJS,
  "/database/": DATABASE,
  "/general/": GENERAL,
  "/tech-radar/": TECH_RADAR,
};

const nav: DefaultTheme.NavItem[] = [
  { text: "Home", link: "/" },
  { text: "Tech Radar", link: "/tech-radar/", activeMatch: "^/tech-radar/" },
  {
    text: "Vue",
    items: VUE,
    activeMatch: "^/vue/",
  },
  {
    text: "React",
    items: REACT,
    activeMatch: "^/react/",
  },
  {
    text: "FrontEnd",
    items: FRONTEND,
    activeMatch: "^/frontend/",
  },
  {
    text: "NodeJS",
    items: NODEJS,
    activeMatch: "^/nodejs/",
  },
  {
    text: "Database",
    items: DATABASE,
    activeMatch: "^/database/",
  },
  {
    text: "General",
    items: GENERAL,
    activeMatch: "^/general/",
  },
];

export { nav, sidebar };
