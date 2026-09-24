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
