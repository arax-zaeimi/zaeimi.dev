import type { ImageMetadata } from 'astro';
import orrHome from '../assets/shots/orrery/home.png';
import orrFlows from '../assets/shots/orrery/flows.png';
import orrMonitoring from '../assets/shots/orrery/monitoring.png';
import orrMcp from '../assets/shots/orrery/mcp.png';
import pkbToday from '../assets/shots/peekaboo/today.png';
import pkbGrowth from '../assets/shots/peekaboo/growth.png';
import pkbHealth from '../assets/shots/peekaboo/health.png';
import mcnHome from '../assets/shots/mycoolnurse/home.png';
import mcnWard from '../assets/shots/mycoolnurse/ward.png';
import mcnCase from '../assets/shots/mycoolnurse/case.png';
import mcnLibrary from '../assets/shots/mycoolnurse/library.png';
import mcnCoop from '../assets/shots/mycoolnurse/coop.png';
import mcnChat from '../assets/shots/mycoolnurse/chat.png';

// Everything the site says lives here. Edit this file to update the portfolio;
// a push to main rebuilds and publishes it (see README.md).

export const site = {
  url: 'https://arax.zaeimi.dev',
  name: 'Arax Zaeimi',
  fullName: 'Mohammadmahdi (Arax) Zaeimi',
  legalName: 'Mohammadmahdi Zaeimi',
  role: 'Backend & AI Engineer',
  location: 'Ottawa, Ontario, Canada',
  title: 'Arax Zaeimi | Backend & AI Engineer in Ottawa (C#, .NET, Azure, AI Agents)',
  description:
    'Senior software engineer with 10+ years building scalable backend and cloud-native systems in C#, .NET and Azure, and the AI agents that run engineering operations: MCP, LLM assistants and agent orchestration.',
  keywords: [
    'Arax Zaeimi', 'Mohammadmahdi Zaeimi', 'Backend Engineer', 'AI Engineer', 'Senior Software Engineer',
    'C#', '.NET', 'Azure', 'AI Agents', 'Model Context Protocol', 'MCP', 'Semantic Kernel', 'Ottawa',
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/mmzaeimi',
    github: 'https://github.com/arax-zaeimi',
  },
  githubUser: 'arax-zaeimi',
};

export const hero = {
  eyebrow: 'Backend & AI Engineer · Ottawa, Canada',
  headline: ['I build the backend systems', 'and the AI agents that run them.'],
  intro:
    '10+ years designing scalable, cloud-native platforms in C#, .NET and Azure. Today I build AI agents for engineering operations, from LLM-powered assistants and autonomous production monitoring to orchestrating AI coding agents over the Model Context Protocol, with least-privilege guardrails built in.',
};

export const stats = [
  { value: '10+', label: 'years building backend and cloud systems' },
  { value: '3×', label: 'faster sprint delivery with my AI coding-agent orchestrator' },
  { value: '200+', label: 'external APIs on one multi-tenant integration platform' },
  { value: '4,000+', label: 'payments a day through a fintech platform I designed' },
];

/** A screenshot of the real app. Put new ones in src/assets/shots/<project>/ and import them above. */
export type Shot = { src: ImageMetadata; alt: string; caption: string };

export type Work = {
  kicker: string;
  title: string;
  summary: string;
  points: string[];
  stack: string[];
  metric?: { value: string; label: string };
  links?: { label: string; href: string }[];
  note?: string;
  shots?: Shot[];
  shotsNote?: string;
  accent: 'cyan' | 'violet' | 'amber' | 'rose' | 'green';
};

export const work: Work[] = [
  {
    kicker: 'AI agents · Orchestration',
    title: 'Orrery: an orchestrator for AI coding agents',
    summary:
      'A self-hosted platform where AI coding agents take sprint work items from implementation through self-review, pull requests and testing to release, pausing for a human whenever it matters.',
    points: [
      'Picks up work from Azure DevOps, Jira, GitHub, GitLab and Linear; each run works in its own isolated git worktree.',
      'MCP gateway with short-lived per-run tokens, read-only policies (write-tool detection, single-statement SQL validation), approval for staging and production writes, and an audit trail of every tool call.',
      'Runs GitHub Copilot CLI, Claude Code, Codex and Gemini over the Agent Client Protocol, plus any OpenAI-compatible API (Azure AI Foundry, OpenAI, Anthropic, Ollama).',
      'Daily monitoring report of Datadog errors and Dependabot/Snyk findings with agent-suggested fixes, posted to Microsoft Teams or Slack.',
    ],
    stack: ['TypeScript', 'Node.js', 'Fastify', 'React', 'MCP', 'ACP', 'SQLite', 'Docker', 'Vitest', 'Playwright'],
    metric: { value: '3 weeks → 1', label: 'a full sprint delivered in a week' },
    note: 'Source available on request',
    shots: [
      { src: orrHome, alt: 'Orrery home: agents running, items waiting on you, open pull requests, monthly spend and a sprint pipeline from plan to release', caption: 'Mission control: every work item from plan to release' },
      { src: orrFlows, alt: 'Orrery flow for a user story: implement, PR review, test locally and merge for each task, then deploy to staging, with auto-pilot and auto-merge', caption: 'Flows: agents take each task from code to merge, step by step' },
      { src: orrMonitoring, alt: 'Orrery daily monitoring report: incident summary, findings and dependency vulnerabilities across services', caption: 'Daily monitoring: incidents, findings and fixes, written by an agent' },
      { src: orrMcp, alt: 'Orrery MCP servers: databases per environment with read-only production, plus Azure DevOps, GitHub, Datadog and Atlassian', caption: 'MCP gateway: per-environment tools with read-only production' },
    ],
    shotsNote: 'Screens from Orrery’s built-in demo mode, with a fictitious team and data.',
    accent: 'violet',
  },
  {
    kicker: 'AI agents · Operations',
    title: 'AI operations assistant and autonomous production monitoring',
    summary:
      'One conversational interface over production data, and an agent that triages production errors on its own: it investigates root causes, finds the responsible team, writes the report and notifies them.',
    points: [
      'Built on .NET, Semantic Kernel and AG-UI with custom MCP servers for SQL Server, PostgreSQL, Datadog, GitHub and Confluence.',
      'Secured by design: super-admin-only access, MCP-level blocks on data-modifying operations, read-only database connections and least-privilege Datadog and GitHub access.',
      'Proposed and presented the solution to engineering leadership, and led AI enablement workshops on LLMs, Copilot, agentic workflows and MCP.',
    ],
    stack: ['.NET', 'C#', 'Semantic Kernel', 'AG-UI', 'MCP', 'SQL Server', 'PostgreSQL', 'Datadog'],
    metric: { value: '30–60 min', label: 'of investigation saved per engineer, every day' },
    note: 'Built at Sherweb',
    accent: 'cyan',
  },
  {
    kicker: 'Platform engineering',
    title: 'Multi-tenant integration platform for 200+ external APIs',
    summary:
      'Modernized legacy .NET services into a modular, cloud-native, multi-tenant platform that integrates more than two hundred external APIs.',
    points: [
      'Streaming-based processing across API integrations cut memory use by 40%.',
      'Messaging and background work with MassTransit and Hangfire on Azure AKS, App Service and Functions, with secrets in Key Vault.',
    ],
    stack: ['C#', '.NET 8', 'PostgreSQL', 'MassTransit', 'Hangfire', 'Docker', 'Azure AKS', 'Key Vault'],
    metric: { value: '−40%', label: 'memory across API integrations' },
    note: 'Built at Sherweb',
    accent: 'green',
  },
  {
    kicker: 'Fintech',
    title: 'Payment platform for US and Canadian lenders',
    summary:
      'Designed and built a payment platform processing more than 4,000 transactions a day across EFT, Interac and Visa Direct.',
    points: [
      'Secured with Microsoft Entra ID, Azure AD B2C and OAuth 2.0; integrated Dynamics 365 Business Central through REST/OData and custom AL extensions.',
      'Modernized legacy apps and SQL Server databases, added Azure CI/CD and automated 30+ operational tasks with C# and Hangfire.',
    ],
    stack: ['C#', '.NET 6', 'Banking APIs', 'Entra ID', 'OAuth 2.0', 'SQL Server', 'Hangfire'],
    metric: { value: '4,000+', label: 'transactions a day' },
    note: 'Built at Kapital Solutions (Kapcharge)',
    accent: 'amber',
  },
];

export type SideProject = {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  live?: string;
  repo?: string;
  shots?: Shot[];
  shotsNote?: string;
  accent: 'cyan' | 'violet' | 'amber' | 'rose' | 'green';
};

// Live side projects, each on its own subdomain of zaeimi.dev.
export const sideProjects: SideProject[] = [
  {
    name: 'Peekaboo',
    tagline: 'A privacy-first baby monitor and baby log',
    description:
      'Turns any spare phone or tablet into a baby screen and monitor, with the family log, growth charts, milestones and vaccine schedule in one calm place, made for parents who are not technical.',
    highlights: [
      'Video and sound go device to device, end-to-end encrypted over WebRTC; the server only introduces devices.',
      'Baby log encrypted at rest; optional AI insights send only an anonymous summary.',
      'English and Persian; deployed with Docker, Caddy and Terraform on AWS through GitHub Actions and OIDC.',
    ],
    stack: ['TypeScript', 'Node.js', 'WebRTC', 'Docker', 'Terraform', 'AWS'],
    live: 'https://peekaboo.zaeimi.dev',
    repo: 'https://github.com/arax-zaeimi/peekaboo',
    shots: [
      { src: pkbToday, alt: 'Peekaboo Today screen for a four-month-old: one-tap feed, sleep and diaper logging, time since last feed and the next nap window', caption: 'Today' },
      { src: pkbGrowth, alt: 'Peekaboo growth chart: weight plotted on the WHO percentile bands, 51st percentile', caption: 'Growth' },
      { src: pkbHealth, alt: 'Peekaboo Health screen: Ontario routine vaccine schedule with visits marked as given', caption: 'Health' },
    ],
    shotsNote: 'A test family with sample records; real families’ data never leaves their account.',
    accent: 'rose',
  },
  {
    name: 'MyCoolNurse',
    tagline: 'A 3D clinical-judgment game for nurses',
    description:
      'Nurses work a shift of AI-written patients who change with every decision, at a difficulty that adapts from student to critical-care expert, alone or with friends covering the same unit. Clinical facts trace to official sources.',
    highlights: [
      'Live AI cases with server-side adaptive difficulty and a switchable LLM engine (Claude or OpenAI).',
      'Co-op shifts for up to six nurses over WebSockets, with team chat, walkie-talkie voice and AI-moderated messages.',
      'Admin dashboard that keeps AI spend in check: daily and monthly budgets, per-feature caps and a cheaper fallback model past the warning line.',
      'Serverless on AWS: Lambda, API Gateway (HTTP and WebSocket), DynamoDB, Cognito, S3 and CloudFront, all in Terraform. The 3D ward (Three.js) plays on phones, tablets and laptops.',
    ],
    stack: ['TypeScript', 'Three.js', 'Vite', 'WebSockets', 'AWS Lambda', 'DynamoDB', 'Terraform'],
    live: 'https://mycoolnurse.zaeimi.dev',
    repo: 'https://github.com/arax-zaeimi/mycoolnurse',
    shots: [
      { src: mcnHome, alt: 'MyCoolNurse home: the 3D nurse character, tonight’s drug buddy and the game modes', caption: 'Home' },
      { src: mcnWard, alt: 'MyCoolNurse 3D ward: the nurse on a medical-surgical unit with a new patient arriving in bed 1', caption: 'The ward' },
      { src: mcnCase, alt: 'MyCoolNurse AI-written patient case: a 74-year-old on post-op day 3, with the previous nurse’s report', caption: 'AI patient' },
      { src: mcnCoop, alt: 'MyCoolNurse co-op shift: two nurses in teal and berry scrubs on a medical-surgical unit, with the team strip, shift code and invite button', caption: 'Co-op shift' },
      { src: mcnChat, alt: 'MyCoolNurse team chat during a co-op shift: quick replies, a message from a teammate and a report button', caption: 'Team chat' },
      { src: mcnLibrary, alt: 'MyCoolNurse drug library: 212 drugs with high-alert flags, interactions and Canadian brands', caption: 'Drug library' },
    ],
    shotsNote: 'Home, ward, patient and library are from the live site, where the AI wrote the patient during the shift. The co-op screens come from a local test server with two test nurses and a sample patient.',
    accent: 'cyan',
  },
];

export type Job = {
  role: string;
  company: string;
  place: string;
  start: string;
  end: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Sherweb',
    place: 'Remote',
    start: 'Feb 2024',
    end: 'Present',
    points: [
      'Built an orchestrator for AI coding agents that takes work items from implementation through review and testing to release; with it, my team delivered a 3-week sprint in 1 week.',
      'Designed an AI operations assistant (.NET, Semantic Kernel, AG-UI, custom MCP servers) over SQL Server, PostgreSQL, Datadog and GitHub, and presented it to engineering leadership.',
      'Developed an autonomous production-monitoring agent that triages errors, finds root causes and notifies the responsible teams, saving an estimated 30–60 minutes per engineer daily.',
      'Championed AI-first engineering and led enablement workshops on LLMs, GitHub Copilot, agentic workflows and MCP.',
      'Modernized legacy services into a cloud-native, multi-tenant integration platform for 200+ external APIs, and cut memory use by 40% with streaming.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Kapital Solutions (Kapcharge)',
    place: 'Québec · Hybrid',
    start: 'Jul 2022',
    end: 'Feb 2024',
    points: [
      'Designed and developed a fintech payment platform processing 4,000+ daily transactions for US and Canadian lenders (EFT, Interac, Visa Direct).',
      'Secured applications with Microsoft Entra ID, Azure AD B2C and OAuth 2.0; integrated Dynamics 365 Business Central.',
      'Automated 30+ operational tasks, built Azure CI/CD, and mentored junior and intermediate engineers.',
    ],
  },
  {
    role: 'Software Engineer (Contract)',
    company: 'Mavencode',
    place: 'Québec · Remote',
    start: 'Apr 2021',
    end: 'Dec 2021',
    points: [
      'Built .NET backend APIs and automated infrastructure across AWS, Azure and GCP with Terraform.',
      'Implemented Kubernetes deployments and GitOps CI/CD with Argo CD, Flux, GitHub Actions, Helm and Kustomize.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Bluebitsoft',
    place: 'Tehran',
    start: 'May 2019',
    end: 'Nov 2020',
    points: [
      'Developed distributed microservices (C#, .NET Core, PostgreSQL, RabbitMQ, Docker) and a multithreaded data import system.',
      'Migrated infrastructure to Azure, cutting infrastructure costs by 40%.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Navaar Audiobooks',
    place: 'Tehran',
    start: 'May 2017',
    end: 'May 2019',
    points: [
      'Improved audiobook streaming speed by 65% by optimizing database operations and content delivery (C#, MinIO).',
      'Moved infrastructure from on-premises to the cloud, cutting costs by 35%.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'ANO Systems',
    place: 'Tehran',
    start: 'Jul 2012',
    end: 'Feb 2017',
    points: [
      'Built enterprise applications (C#, .NET, Oracle) generating 90,000 documents a day, on infrastructure supporting 20,000 concurrent users.',
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'AI & Agents', items: ['AI Agents', 'Agentic Workflows', 'LLMs', 'Model Context Protocol', 'Semantic Kernel', 'AG-UI', 'Agent Client Protocol', 'Azure AI Foundry', 'GitHub Copilot'] },
  { group: 'Languages & Frameworks', items: ['C#', '.NET 10', 'TypeScript', 'Node.js', 'Python', 'Blazor', 'React', 'Fastify'] },
  { group: 'Cloud & DevOps', items: ['Azure (AKS, Functions, Container Apps, App Service, Key Vault)', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'Argo CD', 'GitHub Actions', 'Azure DevOps'] },
  { group: 'Messaging & Jobs', items: ['RabbitMQ', 'MassTransit', 'Sagas', 'Hangfire'] },
  { group: 'Data & Observability', items: ['SQL Server', 'PostgreSQL', 'Redis', 'Cosmos DB', 'SQLite', 'Datadog', 'Serilog'] },
  { group: 'Quality & Practice', items: ['xUnit', 'NUnit', 'Moq', 'Vitest', 'Playwright', 'SonarQube', 'Snyk', 'REST', 'OAuth 2.0', 'SOLID', 'Agile/Scrum', 'Mentoring'] },
];

export const education = [
  {
    degree: 'MSc, Quality Systems Engineering (IT)',
    school: 'Concordia University',
    place: 'Montréal, Québec',
    years: '2020 – 2023',
    note: 'Research on mobility-on-demand: a simulation and visualization platform for ride-hailing services, combining software and machine learning.',
  },
  {
    degree: 'Bachelor of Software Engineering',
    school: 'Allameh Mohaddes Nouri University',
    place: 'Nour, Iran',
    years: '2008 – 2012',
  },
];

export const languages = [
  { name: 'English', level: 'Full professional' },
  { name: 'Persian', level: 'Native' },
  { name: 'French', level: 'Elementary' },
];
