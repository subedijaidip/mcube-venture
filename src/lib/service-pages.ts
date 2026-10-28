import { getSiteUrl, SITE } from "@/lib/seo";
import type { ServiceIconId } from "@/components/service-icon";

export type ServicePagePath = "/venture-deals" | "/investment-strategy";

export type ServiceStat = {
  value: string;
  unit: string;
  label: string;
};

export type ServiceHeading = {
  before: string;
  em: string;
  after?: string;
};

export type ServiceFloat = {
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
};

export type ServiceProofCta =
  | { label: string; to: "/portfolio" }
  | { label: string; to: "/insights/$slug"; slug: string };

export type ServicePageContent = {
  path: ServicePagePath;
  number: string;
  name: string;
  icon: ServiceIconId;
  visual: "funnel" | "portfolio";
  seo: { title: string; description: string };
  hero: {
    line1: string;
    line2Before: string;
    em: string;
    lede: string;
    primaryCta: { label: string; to: "/contact" | "/founder-sprint" };
  };
  stats: ServiceStat[];
  floats: ServiceFloat[];
  marquee: string[];
  gap: {
    title: ServiceHeading;
    paragraphs: string[];
  };
  what: {
    tagline: string;
    desc: string;
    includes: string[];
  };
  process: {
    title: ServiceHeading;
    intro: string;
    steps: { no: string; name: string; desc: string }[];
    timeline: string;
    badge: string;
  };
  proof: {
    title: ServiceHeading;
    intro: string;
    featured: {
      badge: string;
      title: ServiceHeading;
      text: string;
      tags: string[];
      cta?: ServiceProofCta;
    };
    stats: ServiceStat[];
  };
  cta: {
    title: ServiceHeading;
    text: string;
    primary: { label: string; to: "/contact" };
    secondary: { label: string; to: "/founder-sprint" };
  };
};

export const ventureDealsPage: ServicePageContent = {
  path: "/venture-deals",
  number: "03",
  name: "Venture Deals",
  icon: "venture-deals",
  visual: "funnel",
  seo: {
    title: "Venture Deals | Mcube Venture",
    description:
      "Prepare for serious capital conversations. Investor readiness, pitch sharpening, financial modelling, and term sheet support for founders raising in Nepal.",
  },
  hero: {
    line1: "Fundraising is not a lottery.",
    line2Before: "It's a",
    em: "process.",
    lede:
      "Most founders walk into investor meetings with a good business and a bad pitch. We help you sharpen the story, fix the numbers, and approach the room with the clarity that gets a second meeting.",
    primaryCta: { label: "Prepare your raise", to: "/founder-sprint" },
  },
  stats: [
    { value: "21", unit: "d", label: "From messy pitch to investor-ready" },
    { value: "12", unit: "+", label: "Investor archetypes we prep you for" },
    { value: "90", unit: "d", label: "Typical fundraising timeline" },
  ],
  floats: [
    { label: "Pitch narrative", value: "Ready to send", sub: "sharpened in 21 days", accent: true },
    { label: "Financial model", value: "3-year projection", sub: "defensible in any room" },
    { label: "Objection prep", value: "40+ questions", sub: "answered before they ask", accent: true },
  ],
  marquee: [
    "Investor Readiness",
    "Pitch Deck",
    "Financial Modeling",
    "Narrative Design",
    "Term Sheet Prep",
    "Due Diligence",
  ],
  gap: {
    title: { before: "Most fundraises fail", em: "before the first meeting." },
    paragraphs: [
      "Not because the business is bad. Because the founder walked in with a deck that had too many words, numbers they could not defend, and a story that stopped making sense by the third slide.",
      "Investors do not invest in ideas. They invest in clarity. We help you build it.",
    ],
  },
  what: {
    tagline: "Prepare for serious capital conversations.",
    desc: "Build investor readiness, sharpen the narrative, and approach fundraising with focus. We do not promise introductions. We prepare you for the rooms you will walk into.",
    includes: [
      "Investor readiness assessment",
      "Narrative and pitch sharpening",
      "Financial model and projections",
      "Investor targeting and outreach prep",
      "Term sheet and negotiation support",
    ],
  },
  process: {
    title: { before: "From quiet pitch to", em: "serious conversations." },
    intro:
      "Every venture deal engagement moves through the same three phases. We do not promise investor introductions we cannot control. We prepare you so that when the room opens, you are ready.",
    steps: [
      {
        no: "01",
        name: "Sharpen the Story",
        desc: "We rebuild the narrative arc: why this problem, why now, why you. Investors do not remember slides. They remember stories. We make sure yours is impossible to forget.",
      },
      {
        no: "02",
        name: "Build the Package",
        desc: "Pitch deck, financial model, and the data room documents investors ask for. Every number is checked. Every assumption is defended. Nothing gets sent that you cannot stand behind.",
      },
      {
        no: "03",
        name: "Prep the Room",
        desc: "Mock meetings with the questions investors actually ask. Objection-handling scripts. Then ongoing support through diligence and term sheet conversations.",
      },
    ],
    timeline:
      "21-day founder sprint or 3-month partnership. Depends on how close you are to fundraising.",
    badge: "Preparation, not promises",
  },
  proof: {
    title: { before: "Founders we've", em: "prepared." },
    intro:
      "We do not publish funding outcomes because they are not ours to claim. What we do stand behind is every founder who walked into a room more prepared than they were before.",
    featured: {
      badge: "Featured Venture",
      title: { before: "Momions: Investor-ready from", em: "day one." },
      text: "A maternal health-tech venture prepared for the Nepali investment community. We built the narrative, the financial model, and the pitch that shows investors a market they had not looked at seriously before.",
      tags: ["Healthtech", "Consumer", "Investor Prep", "Launching soon"],
      cta: { label: "Read the build story", to: "/insights/$slug", slug: "momions-build-story" },
    },
    stats: [
      { value: "3", unit: "+", label: "Ventures prepared for investor conversations" },
      { value: "21", unit: "d", label: "From messy pitch to investor-ready deck" },
    ],
  },
  cta: {
    title: { before: "Ready to raise", em: "properly?" },
    text: "Tell us where you are in the fundraising process and what is standing in the way. We will tell you honestly if we can help, and what it will take.",
    primary: { label: "Start the conversation", to: "/contact" },
    secondary: { label: "Explore the Founder Sprint", to: "/founder-sprint" },
  },
};

export const investmentStrategyPage: ServicePageContent = {
  path: "/investment-strategy",
  number: "05",
  name: "Investment Strategy",
  icon: "investment-strategy",
  visual: "portfolio",
  seo: {
    title: "Investment Strategy | Mcube Venture",
    description:
      "Investing in Nepal is not a spreadsheet exercise. Thesis development, deal sourcing, founder and market diligence, and portfolio design for investors and family offices.",
  },
  hero: {
    line1: "Capital follows conviction.",
    line2Before: "Conviction follows",
    em: "context.",
    lede:
      "Investing in Nepal is not a spreadsheet exercise. It is a study of the market, the founder, the regulatory reality, and the exit path. We help investors see clearly what they are actually buying into.",
    primaryCta: { label: "Sharpen your thesis", to: "/contact" },
  },
  stats: [
    { value: "6", unit: "dim", label: "Dimensions of diligence we run" },
    { value: "90", unit: "d", label: "Typical diligence cycle per deal" },
    { value: "1", unit: "/mo", label: "Deep-dive investment memos we produce" },
  ],
  floats: [
    { label: "Deal screened", value: "Passed to diligence", sub: "consumer · early-stage", accent: true },
    { label: "Founder check", value: "Ref check complete", sub: "3 references · 2 alumni" },
    { label: "Deal memo", value: "Recommend: Proceed", sub: "with structured terms", accent: true },
  ],
  marquee: [
    "Thesis Development",
    "Deal Sourcing",
    "Founder Diligence",
    "Market Diligence",
    "Portfolio Design",
    "Exit Planning",
  ],
  gap: {
    title: { before: "Most capital fails on", em: "assumption." },
    paragraphs: [
      "Investors enter Nepal with a thesis built for another market. They apply the wrong valuation logic, ask the wrong diligence questions, and miss the market signals that locals see clearly. The result is capital that does not flow where it should.",
      "We bring context to the capital conversation.",
    ],
  },
  what: {
    tagline: "Better decisions begin with sharper context.",
    desc: "Assess opportunities with clearer market, founder, and portfolio insight. We help investors and family offices see the risk and opportunity in Nepal with the same rigor they apply elsewhere.",
    includes: [
      "Investment thesis development",
      "Deal sourcing and screening",
      "Founder and market diligence",
      "Portfolio construction strategy",
      "Exit and follow-on planning",
    ],
  },
  process: {
    title: { before: "From screen to", em: "conviction." },
    intro:
      "We treat every investment decision like a founder would treat a product. Assumptions get tested. Data beats opinions. If the thesis does not hold, we say so before capital moves.",
    steps: [
      {
        no: "01",
        name: "Define the Thesis",
        desc: "Before evaluating deals, we define what you are actually looking for. Sector, stage, geography, ticket size, and the value you bring beyond capital. Thesis first. Deals second.",
      },
      {
        no: "02",
        name: "Diligence Deeply",
        desc: "Market sizing, founder reference checks, financial reality testing, regulatory review, and competitive positioning. Six dimensions. No shortcuts. We tell you what we cannot verify.",
      },
      {
        no: "03",
        name: "Build the Portfolio",
        desc: "Beyond the individual deal, we help you think about portfolio construction, follow-on strategy, and exit scenarios. One good deal is not a portfolio. A resilient portfolio is.",
      },
    ],
    timeline:
      "30 to 90 days per deal, depending on the stage and complexity. Retainers available for ongoing deal flow.",
    badge: "Diligence, not vibes",
  },
  proof: {
    title: { before: "Work we've", em: "guided." },
    intro:
      "Investment work is private by default. The names below are confidential. The rigor is not. Here is the shape of what we deliver, and the outcomes it produces.",
    featured: {
      badge: "Featured Engagement",
      title: { before: "Diligence on a Nepali", em: "consumer platform." },
      text: "A family office considering a first investment in Nepali consumer tech. We ran the full diligence: market sizing, unit economics, founder references, regulatory checks. The recommendation included clear reasons to proceed and clear risks to negotiate on.",
      tags: ["Consumer", "Diligence", "Family Office", "Confidential"],
    },
    stats: [
      { value: "3", unit: "+", label: "Investment diligence engagements completed" },
      { value: "6", unit: "dim", label: "Diligence dimensions per opportunity" },
    ],
  },
  cta: {
    title: { before: "Ready to invest with", em: "context?" },
    text: "Tell us your thesis, your ticket size, and your timeline. We will tell you honestly whether Nepal fits the picture, and what you need to know before committing capital.",
    primary: { label: "Start the conversation", to: "/contact" },
    secondary: { label: "Explore the Founder Sprint", to: "/founder-sprint" },
  },
};

export function serviceJsonLd(page: ServicePageContent) {
  const origin = getSiteUrl();
  const url = `${origin}${page.path}`;

  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: origin },
          { "@type": "ListItem", position: 2, name: "Services", item: `${origin}/services` },
          { "@type": "ListItem", position: 3, name: page.name, item: url },
        ],
      },
      {
        "@type": "Service",
        name: page.name,
        serviceType: page.name,
        description: page.seo.description,
        url,
        areaServed: "Nepal",
        provider: {
          "@type": "Organization",
          name: SITE.name,
          url: origin,
        },
      },
    ],
  });
}
