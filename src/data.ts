export interface ProgrammaticPage {
  slug: string;
  file: string;
  title: string;
  description: string;
  category: string;
}

export const programmaticPages: ProgrammaticPage[] = [
  {
    slug: "ai-lead-qualification-hubspot",
    file: "uc-ai-lead-qualification-hubspot.html",
    title: "AI Lead Qualification Agent with HubSpot",
    description:
      "Score every new HubSpot lead against your ICP automatically — checks company fit, role seniority, and enrichment data, updates the CRM, and fires a Slack alert.",
    category: "Sales",
  },
  {
    slug: "ai-lead-enrichment-apollo-to-hubspot",
    file: "uc-ai-lead-enrichment-apollo-to-hubspot.html",
    title: "AI Lead Enrichment from Apollo into HubSpot",
    description:
      "Take a raw prospect list, query Apollo to enrich contacts with funding stage, tech stack, and decision-maker details, then write everything directly into HubSpot.",
    category: "Sales",
  },
  {
    slug: "ai-follow-up-email-agent-gmail-hubspot",
    file: "uc-ai-follow-up-email-agent-gmail-hubspot.html",
    title: "AI Follow-Up Email Agent with Gmail & HubSpot",
    description:
      "Track Gmail threads, detect unanswered follow-ups, auto-generate context-aware drafts — one click to send. Syncs send status back to HubSpot.",
    category: "Sales",
  },
  {
    slug: "ai-proposal-generator-google-docs-hubspot",
    file: "uc-ai-proposal-generator-google-docs-hubspot.html",
    title: "AI Proposal Generator with Google Docs & HubSpot",
    description:
      "Generate full sales proposals in Google Docs from HubSpot deal data — problem statement, ROI table, pricing — then email them to the prospect.",
    category: "Sales",
  },
  {
    slug: "ai-sdr-agent-prospect-enrich-outreach",
    file: "uc-ai-sdr-agent-prospect-enrich-outreach.html",
    title: "AI SDR Agent: Prospect, Enrich and Outreach",
    description:
      "Search Apollo for ICP-matched prospects, enrich each with funding and decision-maker data, add them to Instantly, and create the HubSpot contact — on autopilot.",
    category: "Sales",
  },
  {
    slug: "automate-inbound-lead-response-ai",
    file: "uc-automate-inbound-lead-response-ai.html",
    title: "Automate Inbound Lead Response with AI",
    description:
      "Monitor your inbound Gmail inbox and reply to new leads within 5 minutes — personalised to their enquiry. Creates the HubSpot contact and fires a Slack alert automatically.",
    category: "Sales",
  },
  {
    slug: "automate-sales-meeting-prep-ai",
    file: "uc-automate-sales-meeting-prep-ai.html",
    title: "Automate Sales Meeting Prep with AI",
    description:
      "Pull deal history from HubSpot and company news from Apollo 30 minutes before every sales call, and deliver a structured briefing directly to Slack.",
    category: "Sales",
  },
  {
    slug: "cold-email-apollo-gmail",
    file: "uc-cold-email-apollo-gmail.html",
    title: "Cold Email Outreach with Apollo + Gmail",
    description:
      "Automate personalized cold email outreach using Apollo and Gmail. Research prospects, enrich with funding data, and send custom emails at scale — no code required.",
    category: "Outreach",
  },
  {
    slug: "cold-outreach-campaign-agent-instantly",
    file: "uc-cold-outreach-campaign-agent-instantly.html",
    title: "Cold Outreach Campaign Agent with Instantly",
    description:
      "Find prospects in Apollo, create a segmented lead list, set up the sequence in Instantly, and launch the campaign — all logged to Google Sheets.",
    category: "Outreach",
  },
  {
    slug: "crm-data-entry-hubspot",
    file: "uc-crm-data-entry-hubspot.html",
    title: "Automate CRM Data Entry with AI",
    description:
      "Read your Gmail threads, extract contact details and intent signals, and automatically create or update HubSpot records. No manual CRM entry ever again.",
    category: "CRM",
  },
];

export type TutorialCategory =
  | "Getting Started"
  | "Building"
  | "Integrations"
  | "Deploy & Share"
  | "Optimization";

export interface Tutorial {
  id: number;
  title: string;
  url: string;
  embedSlug: string;
  category: TutorialCategory;
}

const raw: { id: number; title: string; url: string; category: TutorialCategory }[] = [
  { id: 3, title: "How to write your first prompt and build an app from scratch", url: "https://www.tella.tv/video/how-to-build-your-first-ai-agent-with-architect-9rr1", category: "Getting Started" },
  { id: 9, title: "Which use cases work best with Architect", url: "https://www.tella.tv/video/building-ai-agents-with-architect-1vk5", category: "Getting Started" },
  { id: 11, title: "How to iterate the PRD before building agents", url: "https://www.tella.tv/video/how-to-iterate-your-prd-before-building-an-ai-agent-gx8r", category: "Getting Started" },
  { id: 16, title: "How to use the Prompt Library to get started faster", url: "https://www.tella.tv/video/how-to-use-the-architect-prompt-library-f92r", category: "Getting Started" },
  { id: 17, title: 'How to use "What should I build?" for inspiration', url: "https://www.tella.tv/video/getting-started-with-what-should-i-build-d2n9", category: "Getting Started" },

  { id: 6, title: "How to upload a knowledge base to your app", url: "https://www.tella.tv/video/how-to-add-a-knowledge-base-to-your-ai-agent-2jch", category: "Building" },
  { id: 7, title: "How to add database and user authentication to your app", url: "https://www.tella.tv/video/set-up-databases-auth-with-architect-8dwg", category: "Building" },
  { id: 13, title: "How to iterate your app after the first build", url: "https://www.tella.tv/video/iterating-on-your-ai-app-without-code-ailt", category: "Building" },
  { id: 18, title: "How to edit agent instructions directly in Architect + Studio", url: "https://www.tella.tv/video/editing-agent-instructions-in-architect-and-studio-2yow", category: "Building" },
  { id: 19, title: "How to create a voice agent in Architect", url: "https://www.tella.tv/video/building-a-voice-support-agent-in-architect-1-b87z", category: "Building" },

  { id: 5, title: "How to connect tools and integrations (Gmail, Slack, GitHub, Notion etc.)", url: "https://www.tella.tv/video/how-to-connect-third-party-tool-in-architect-9rgr", category: "Integrations" },
  { id: 21, title: "How to do custom integrations beyond the built-in connectors", url: "https://www.tella.tv/video/building-custom-integrations-in-studio-63w8", category: "Integrations" },

  { id: 8, title: "How to share your app with teammates or clients", url: "https://www.tella.tv/video/how-to-share-your-apps-with-teammates-hr0n", category: "Deploy & Share" },
  { id: 14, title: "How to get the GitHub code of your app for manual changes", url: "https://www.tella.tv/video/how-to-connect-github-to-architect-3fzp", category: "Deploy & Share" },
  { id: 15, title: "How to deploy and publish your app with one click", url: "https://www.tella.tv/video/how-to-deploy-the-agent-on-architect-aze8", category: "Deploy & Share" },

  { id: 4, title: "How to enable PII redaction / Responsible AI for your agents", url: "https://www.tella.tv/video/how-to-enable-responsible-ai-in-architect-frql", category: "Optimization" },
  { id: 10, title: "How to debug and fix issues in your Architect-built app", url: "https://www.tella.tv/video/how-to-fix-errors-in-architect-7e20", category: "Optimization" },
  { id: 20, title: "How to test agents using the Agent Simulation Engine in Studio", url: "https://www.tella.tv/video/how-to-test-your-ai-agents-in-architect-studio-gqa6", category: "Optimization" },
  { id: 22, title: "Best practices to keep credit consumption low on Architect", url: "https://www.tella.tv/video/optimize-architect-credits-with-better-prompts-0wvv", category: "Optimization" },
];

export const tutorials: Tutorial[] = raw.map((t) => ({
  ...t,
  embedSlug: t.url.match(/tella\.tv\/video\/([^/?#]+)/)?.[1] ?? "",
}));

export const tutorialCategories: TutorialCategory[] = [
  "Getting Started",
  "Building",
  "Integrations",
  "Deploy & Share",
  "Optimization",
];

export const useCaseCategoryList = ["Sales", "Outreach", "CRM"] as const;

export type LandingCategory = "Comparison" | "Template" | "Audience" | "Topic";

export interface LandingPage {
  slug: string;
  file: string;
  title: string;
  description: string;
  category: LandingCategory;
}

export const landingPages: LandingPage[] = [
  {
    slug: "architect-vs-replit",
    file: "architect-vs-replit.html",
    title: "Architect vs Replit",
    description:
      "Compare the two leading AI app builders side by side — features, agents, no-code capabilities, pricing, and deployment.",
    category: "Comparison",
  },
  {
    slug: "architect-vs-lovable",
    file: "architect-vs-lovable.html",
    title: "Architect vs Lovable",
    description:
      "Compare AI app builders. Features, AI agents, pricing, deployment side by side.",
    category: "Comparison",
  },
  {
    slug: "architect-vs-bubble",
    file: "architect-vs-bubble.html",
    title: "Architect vs Bubble",
    description:
      "AI-native vs visual no-code. Features, AI agents, pricing, scalability side by side.",
    category: "Comparison",
  },
  {
    slug: "architect-vs-retool",
    file: "architect-vs-retool.html",
    title: "Architect vs Retool",
    description:
      "AI-native app building vs low-code internal tools. Features, AI agents, pricing side by side.",
    category: "Comparison",
  },
  {
    slug: "architect-vs-glide",
    file: "architect-vs-glide.html",
    title: "Architect vs Glide",
    description:
      "AI-native apps vs spreadsheet-based development. Features, AI agents, flexibility side by side.",
    category: "Comparison",
  },
  {
    slug: "ai-customer-service-suite-template",
    file: "ai-customer-service-suite-template.html",
    title: "AI Customer Service Suite Template",
    description:
      "Build an AI-powered omnichannel customer service portal with chat, voice, and email agents. Real-time sentiment analysis and auto-routing.",
    category: "Template",
  },
  {
    slug: "erp-template",
    file: "erp-template.html",
    title: "AI ERP Template",
    description:
      "Build an AI-powered ERP system with finance, HR, inventory, and operations modules. No code needed.",
    category: "Template",
  },
  {
    slug: "inventory-management-template",
    file: "inventory-management-template.html",
    title: "AI Inventory Management Template",
    description:
      "Real-time stock tracking, automated reordering, and analytics — all wired up with AI agents.",
    category: "Template",
  },
  {
    slug: "project-tracker-template",
    file: "project-tracker-template.html",
    title: "AI Project Tracker Template",
    description:
      "Task boards, timeline views, resource allocation, and progress analytics — powered by AI.",
    category: "Template",
  },
  {
    slug: "vendor-management-template",
    file: "vendor-management-template.html",
    title: "AI Vendor Management Template",
    description:
      "Supplier scoring, contract tracking, and performance analytics in a single AI-powered portal.",
    category: "Template",
  },
  {
    slug: "enterprise",
    file: "enterprise.html",
    title: "Architect for Enterprise",
    description:
      "Enterprise-grade AI app building at scale. Deploy agents, automate workflows, and build internal tools with security and compliance.",
    category: "Audience",
  },
  {
    slug: "for-founders",
    file: "for-founders.html",
    title: "Architect for Founders",
    description:
      "Ship AI-powered products in minutes, not months. Build complete applications from plain language — no dev team required.",
    category: "Audience",
  },
  {
    slug: "for-product-managers",
    file: "for-product-managers.html",
    title: "Architect for Product Managers",
    description:
      "Ship features without waiting for engineering. Build dashboards, portals, and internal tools from plain language.",
    category: "Audience",
  },
  {
    slug: "vibe-coding",
    file: "vibe-coding.html",
    title: "What is Vibe Coding?",
    description:
      "The AI-first way to build apps — describe what you want, let AI handle the rest. Learn how Architect enables vibe coding.",
    category: "Topic",
  },
];

export const landingCategoryList: LandingCategory[] = [
  "Comparison",
  "Template",
  "Audience",
  "Topic",
];
