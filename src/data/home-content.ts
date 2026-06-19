import type { BentoItem, IntegrationSlide, NavItem, UseCaseCard } from "@/types/devin";

export const navItems: NavItem[] = [
  {
    label: "Product",
    children: [
      { label: "Devin Cloud", href: "https://devin.ai/cloud" },
      { label: "Devin Desktop", href: "https://devin.ai/desktop" },
      { label: "Devin CLI", href: "https://devin.ai/cli" },
      { label: "Devin Review", href: "https://devin.ai/review" },
      { label: "Devin Windows VM", href: "https://devin.ai/windows" },
    ],
  },
  {
    label: "Solutions",
    children: [
      { label: "Government", href: "https://devin.ai/government" },
      { label: "Partners", href: "https://devin.ai/solutions/partners" },
    ],
  },
  { label: "Customers", href: "https://devin.ai/customers" },
  {
    label: "Resources",
    children: [
      { label: "Docs", href: "https://docs.devin.ai/" },
      { label: "Community", href: "https://devin.ai/community" },
      { label: "Devin University", href: "https://devin.ai/resources/university" },
      { label: "Blog", href: "https://devin.ai/blog" },
      { label: "Cognition Blog", href: "https://cognition.ai/blog" },
      { label: "Careers", href: "https://cognition.ai/careers" },
      { label: "Security", href: "https://devin.ai/security" },
    ],
  },
  { label: "Pricing", href: "https://devin.ai/pricing" },
];

export const headerCtas = [
  { label: "Contact sales", href: "https://www.cognition.ai/get-started#company", variant: "ghost" as const },
  { label: "Download", href: "https://devin.ai/download", variant: "ghost" as const },
  { label: "Try Devin", href: "https://app.devin.ai/signup", variant: "primary" as const },
];

export const useCaseCards: UseCaseCard[] = [
  {
    title: "PR review & visual QA",
    bullets: [
      "Automatically identify and resolve bugs",
      "Visual QA with full browser and desktop use",
      "Intelligently organize code diffs for review",
    ],
    link: "Learn about Devin Review",
    href: "https://app.devin.ai/review",
    image: "/assets/images/home-hero/hero_usecase_2.webp",
    wide: true,
  },
  {
    title: "Documentation",
    bullets: [
      "Auto-generate documentation and system diagrams for legacy codebases.",
      "Comprehensive visibility into systems that your team hasn't built.",
    ],
    link: "Learn more about DeepWiki >",
    href: "https://deepwiki.com/",
  },
  {
    title: "Code migration + refactors",
    bullets: [
      "Assign a fleet of agents to migrate all repos in parallel",
      "Accelerate all modernizations — COBOL, .NET, Talend, legacy ETL, and more.",
      "Complete audibility at each step.",
    ],
  },
  {
    title: "Scheduled chores and application development",
    bullets: [
      "Schedule daily QA and release notes",
      "Continuously review and address user feedback",
      "Maintain documentation",
    ],
    image: "/assets/images/home-hero/hero_usecase_1.webp",
    wide: true,
  },
  {
    title: "Issue triage + bug fixing",
    bullets: [
      "Investigate Datadog incidents immediately",
      "Intelligently route Slack bug reports",
      "Automatically fix CI failures",
    ],
    image: "/assets/images/home-hero/hero_usecase_3.webp",
    wide: true,
  },
  {
    title: "And many others",
    bullets: [
      "Automated ticket resolution",
      "Unit and E2E testing",
      "Performance optimization",
      "Web research and scraping",
      "Repetitive browser task automation",
    ],
  },
];

export const bentoItems: BentoItem[] = [
  {
    title: "Learns your codebase & picks up tribal knowledge",
    image: "/images/astro/card01.jj8teAfb.png",
    screenshot: "/images/astro/bento-mobile01.CYhdgRBV.png",
  },
  {
    title: "Works where your team works",
    description:
      "Ask Devin to triage Datadog incidents, route Slack messages, and tackle Linear tickets. Or automate entirely using the Devin API and Devin Automations.",
    image: "/images/astro/card03-line.DAtBnR3W.png",
    screenshot: "/images/astro/work-team-collaborate.DUTTDeCn.png",
  },
  {
    title: "Multi-week, multi-repo projects",
    description:
      "Devin can spin up a team of Devins for large tasks. Devin gets better over time by reading past session trajectories.",
    image: "/images/astro/card03-line-03.B6ZD_32F.png",
    screenshot: "/images/astro/bento03.BnRibJnj.png",
  },
];

export const integrationSlides: IntegrationSlide[] = [
  {
    title: "GitHub",
    description:
      "Devin ships PRs the way your team does — picking up review feedback and CI results to get each PR approved and merged.",
    image: "/assets/images/integration01.png",
  },
  {
    title: "Linear",
    description: "Assign Devin tickets directly in Linear, or add a Devin label.",
    image: "/assets/images/integration03.png",
  },
  {
    title: "Slack and Teams",
    description:
      "Tag Devin in any conversation to surface relevant context, dig into issues, or turn discussions directly into PRs.",
    image: "/assets/images/integration02.png",
  },
];

export const integrationTools = [
  "Confluence", "Airtable", "Segment", "Asana", "Notion", "Stripe", "AWS",
  "GitHub", "Datadog", "Linear", "Databricks", "Slack", "Google Drive",
  "Sentry", "PostgreSQL", "Azure", "Snowflake", "MongoDB",
];

export const footerLinks = [
  { label: "Privacy policy", href: "https://www.cognition.ai/pages/privacy-policy" },
  { label: "Terms of service", href: "https://www.cognition.ai/pages/terms-of-service" },
  { label: "Your privacy choices", href: "https://devin.ai/privacy-choices" },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/cognition-ai-labs/" },
  { label: "X (Twitter)", href: "https://x.com/cognition" },
];
