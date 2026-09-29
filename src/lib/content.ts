import type { ServiceIconId } from "@/components/service-icon";

export type Service = {
  icon: ServiceIconId;
  name: string;
  summary: string;
  detail: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    icon: "venture-building",
    name: "Venture Building",
    summary: "Turn a promising idea into a validated product and practical business model.",
    detail: "Turn the idea into something people can use.",
    bullets: ["Opportunity assessment", "Customer and market research", "Strategy and roadmap", "Execution support", "Measurement and learning"],
  },
  {
    icon: "go-to-market",
    name: "Launch & Go-to-Market",
    summary: "Connect your audience, offer, message and channels for early traction.",
    detail: "Enter the market with a plan.",
    bullets: ["Opportunity assessment", "Customer and market research", "Strategy and roadmap", "Execution support", "Measurement and learning"],
  },
  {
    icon: "venture-deals",
    name: "Venture Deals",
    summary: "Build investor readiness, sharpen the narrative and approach fundraising with focus.",
    detail: "Prepare for serious capital conversations.",
    bullets: ["Opportunity assessment", "Customer and market research", "Strategy and roadmap", "Execution support", "Measurement and learning"],
  },
  {
    icon: "market-entry",
    name: "Market Entry",
    summary: "Enter Nepal or selected markets with context, research and partnerships.",
    detail: "Understand the market before entering it.",
    bullets: ["Opportunity assessment", "Customer and market research", "Strategy and roadmap", "Execution support", "Measurement and learning"],
  },
  {
    icon: "investment-strategy",
    name: "Investment Strategy",
    summary: "Assess opportunities with clearer market, founder and portfolio insight.",
    detail: "Better decisions begin with sharper context.",
    bullets: ["Opportunity assessment", "Customer and market research", "Strategy and roadmap", "Execution support", "Measurement and learning"],
  },
  {
    icon: "mentorship",
    name: "Mentorship & Advisory",
    summary: "Get direct perspective on product, team, growth and capital.",
    detail: "Perspective beyond templates.",
    bullets: ["Opportunity assessment", "Customer and market research", "Strategy and roadmap", "Execution support", "Measurement and learning"],
  },
];

export const engagementModels = [
  { no: "01", name: "Focused sprint", desc: "A defined engagement for validation, launch planning or investor readiness." },
  { no: "02", name: "Venture build partnership", desc: "A hands-on collaboration from concept towards launch and growth." },
  { no: "03", name: "Ongoing advisory", desc: "Consistent strategic support for founders or investors." },
  { no: "04", name: "Strategic investment", desc: "Selective participation where team and opportunity fit our direction." },
];

export const processSteps = [
  { no: "01", name: "Understand", desc: "Frame the problem and opportunity." },
  { no: "02", name: "Validate", desc: "Test the assumptions that matter." },
  { no: "03", name: "Build", desc: "Create the venture and its MVP." },
  { no: "04", name: "Launch", desc: "Reach the right early market." },
  { no: "05", name: "Grow & raise", desc: "Strengthen traction and readiness." },
];

export const journeySteps = [
  {
    no: "01",
    art: "onboarding",
    name: "Founder Onboarding",
    desc: "We get to know you, the problem and the market, then agree on where we can help most.",
  },
  {
    no: "02",
    art: "strategy",
    name: "Validation & Strategy",
    desc: "Test the assumptions that matter and shape a clear model, roadmap and plan.",
  },
  {
    no: "03",
    art: "build",
    name: "Build & Launch",
    desc: "Create the MVP, sharpen the offer and take it to the right early market.",
  },
  {
    no: "04",
    art: "growth",
    name: "Growth & Capital",
    desc: "Strengthen traction and investor readiness with patient, founder-first support.",
  },
] as const;

export const audiences = [
  { no: "01", name: "Idea-stage founders", desc: "You see a meaningful problem and need the right team to test the solution." },
  { no: "02", name: "Early-stage startups", desc: "You need stronger execution, traction or investor readiness." },
  { no: "03", name: "Investors & partners", desc: "You want local insight and a sharper view of venture opportunities." },
  { no: "04", name: "Market entrants", desc: "You need research, positioning and partnerships in a new market." },
];

export const values = [
  { no: "01", name: "Operators, not observers", desc: "We work inside the venture — building, testing and shipping beside you." },
  { no: "02", name: "Evidence over opinion", desc: "Decisions follow what customers show us, not what feels impressive in a room." },
  { no: "03", name: "Depth over volume", desc: "Fewer ventures, held closer, for longer. Focus is our advantage." },
  { no: "04", name: "Built for markets that matter", desc: "We build for Nepal and markets like it, where real problems deserve real solutions." },
];

export const whyNepal = [
  { no: "01", name: "Constraints sharpen thinking", desc: "Limited capital forces better prioritisation and earlier proof." },
  { no: "02", name: "Markets that others overlook", desc: "Problems here are real, underserved and ready for thoughtful ventures." },
  { no: "03", name: "Lessons that travel", desc: "What works here is built to scale into similar markets." },
  { no: "04", name: "Community over competition", desc: "A growing ecosystem means every venture we build strengthens the whole." },
];

export type PortfolioItem = {
  cat: "Health-tech" | "Open call";
  name: string;
  stage: string;
  desc: string;
  featured?: boolean;
  tags: string[];
};

export const portfolioFilters = ["All", "Health-tech", "Open call"] as const;

export const portfolioItems: PortfolioItem[] = [
  {
    cat: "Health-tech",
    name: "Momions",
    stage: "Launching soon",
    desc: "A maternal health platform designed around mothers and families in Nepal.",
    featured: true,
    tags: ["Strategy", "Product", "Brand", "Go-to-market"],
  },
  {
    cat: "Open call",
    name: "Your venture could be next",
    stage: "Now reviewing",
    desc: "We are evaluating thoughtful ideas with committed founders in Nepal and beyond.",
    tags: ["Strategy", "Product", "Brand", "Go-to-market"],
  },
];

export const portfolioCriteria = [
  { no: "01", text: "A real, clearly understood problem" },
  { no: "02", text: "A committed and coachable team" },
  { no: "03", text: "Evidence customers need a better solution" },
  { no: "04", text: "A practical path to market" },
  { no: "05", text: "Potential for sustainable growth and impact" },
];

export type InsightPost = {
  category: string;
  title: string;
  readTime: string;
  excerpt?: string;
};

export const featuredInsight = {
  tag: "FEATURED INSIGHT",
  title: "An idea is not yet a venture.",
  summary: "What to validate before you build, and how the right questions save months of work.",
  body: [
    "A concept becomes a venture when its most important assumptions have been tested. Before building, speak to the people experiencing the problem, examine how they solve it today and identify what would motivate them to change.",
    "Validation is not about collecting compliments. It is about gathering evidence that can change a product decision.",
  ],
};

export const insightPosts: InsightPost[] = [
  {
    category: "Product & validation",
    title: "Before You Build an MVP, Answer These Seven Questions",
    readTime: "6 min read",
  },
  {
    category: "Fundraising",
    title: "What Makes a Startup Investor-Ready?",
    readTime: "7 min read",
  },
  {
    category: "Go-to-market",
    title: "Go-to-Market Is More Than Marketing",
    readTime: "5 min read",
  },
  {
    category: "Nepal ecosystem",
    title: "Building in Nepal: Constraints That Can Become Advantages",
    readTime: "8 min read",
  },
  {
    category: "Venture building",
    title: "When Should a Founder Seek a Venture Studio Partner?",
    readTime: "6 min read",
  },
  {
    category: "Portfolio story",
    title: "The Momions Build Story: Starting With Motherhood",
    readTime: "5 min read",
  },
];
