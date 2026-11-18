import { getSiteUrl, SITE } from "@/lib/seo";
import type { ServiceIconId } from "@/components/service-icon";

export type ServicePagePath =
  | "/venture-building"
  | "/launch-gtm"
  | "/venture-deals"
  | "/market-entry"
  | "/investment-strategy"
  | "/mentorship-advisory";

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

export const ventureBuildingPage: ServicePageContent = {
  path: "/venture-building",
  number: "01",
  name: "Venture Building",
  icon: "venture-building",
  visual: "portfolio",
  seo: {
    title: "Venture Building | Mcube Venture",
    description:
      "From the first spark of an idea to a validated product and a business model that can raise capital. We build alongside founders in Nepal.",
  },
  hero: {
    line1: "We don't just fund.",
    line2Before: "We",
    em: "build with you.",
    lede:
      "From the first spark of an idea to a validated product and a business model that can raise capital. We integrate with founders, take real ownership, and work alongside you at every stage.",
    primaryCta: { label: "Build with us", to: "/founder-sprint" },
  },
  stats: [
    { value: "21", unit: "d", label: "From idea to validated plan" },
    { value: "3", unit: "+", label: "Ventures co-built in Nepal" },
    { value: "5", unit: "/mo", label: "Founders we work with, by design" },
  ],
  floats: [
    { label: "Idea validation", value: "Complete", sub: "Week 1 of 21 days", accent: true },
    { label: "Market signal", value: "+340%", sub: "after MVP launch" },
    { label: "Capital readiness", value: "Investor-ready", sub: "deck + model + plan", accent: true },
  ],
  marquee: [
    "Idea Validation",
    "MVP Development",
    "Product-Market Fit",
    "Business Modeling",
    "Go-to-Market",
    "Investor Readiness",
  ],
  gap: {
    title: { before: "A strong idea needs", em: "a team around it." },
    paragraphs: [
      "Between the first spark and a venture that customers use, teams join and investors understand, there are hundreds of decisions. Most founders make them alone, under pressure, with incomplete information.",
      "We help founders make those decisions with clarity, and turn them into progress.",
    ],
  },
  what: {
    tagline: "We don't advise from the sidelines.",
    desc: "We embed in the business. We work on product, strategy, go-to-market, and fundraising with the founding team. Sometimes for months. Sometimes for years.",
    includes: [
      "Idea validation and market research",
      "MVP development and product strategy",
      "Business model and unit economics",
      "Go-to-market and launch strategy",
      "Investor readiness and fundraising prep",
    ],
  },
  process: {
    title: { before: "Your venture journey", em: "begins with us." },
    intro:
      "Every partnership starts the same way: understanding the founder, the problem, and the market. Then we agree on where we can add the most value, and we start building.",
    steps: [
      {
        no: "01",
        name: "Discover & Validate",
        desc: "We pressure-test the idea through customer interviews, market analysis, and competitive research. Nothing gets built until the problem is real and the market is clear.",
      },
      {
        no: "02",
        name: "Design & Build",
        desc: "We design the user experience and build the MVP in focused sprints. Every feature earns its place. Every release gets tested with real users.",
      },
      {
        no: "03",
        name: "Launch & Scale",
        desc: "We take it to market, watch the numbers, and iterate. Once the model works, we help sharpen the story, the deck, and the financials for the next round of capital.",
      },
    ],
    timeline:
      "About 12 hours per month from founders during the build phase. We handle the rest.",
    badge: "Founder-first, always",
  },
  proof: {
    title: { before: "Ventures we've", em: "co-built." },
    intro:
      "We don't talk about what we could do. We show what we've built. Every venture below started as an idea and became a real company with real customers.",
    featured: {
      badge: "Featured Venture",
      title: { before: "Momions: Care that stays", em: "close to you." },
      text: "A maternal health-tech platform designed around the realities of mothers and families in Nepal. From pregnancy tracking to postpartum support, built in one thoughtful experience.",
      tags: ["Healthtech", "Consumer", "Built in 2025", "Launching soon"],
      cta: { label: "Read the build story", to: "/insights/$slug", slug: "momions-build-story" },
    },
    stats: [
      { value: "3", unit: "+", label: "Ventures co-built from idea to launch since 2024" },
      { value: "5", unit: "/mo", label: "Founders we take on each month, by design" },
    ],
  },
  cta: {
    title: { before: "What could your idea", em: "become?" },
    text: "Tell us what you are building, what you have learned, and where you need support. Early conversations are treated with discretion.",
    primary: { label: "Share your idea", to: "/contact" },
    secondary: { label: "Explore the Founder Sprint", to: "/founder-sprint" },
  },
};

export const launchGtmPage: ServicePageContent = {
  path: "/launch-gtm",
  number: "02",
  name: "Launch & Go-to-Market",
  icon: "go-to-market",
  visual: "funnel",
  seo: {
    title: "Launch & Go-to-Market | Mcube Venture",
    description:
      "Build the audience, offer, message, and channels that turn a quiet launch into early traction. Launch playbooks for founders in Nepal.",
  },
  hero: {
    line1: "Launch is not a moment.",
    line2Before: "It's a",
    em: "system.",
    lede:
      "Most Nepali startups launch quietly, wait for customers, and wonder why nothing happens. We build the audience, the offer, the message, and the channels that turn a launch into early traction.",
    primaryCta: { label: "Plan your launch", to: "/founder-sprint" },
  },
  stats: [
    { value: "90", unit: "d", label: "Launch roadmap we build with you" },
    { value: "6", unit: "+", label: "Channels tested per engagement" },
    { value: "3", unit: "/mo", label: "Launch sprints we take on" },
  ],
  floats: [
    { label: "Channel test", value: "Instagram → 340 leads", sub: "Week 3 of 12", accent: true },
    { label: "Conversion rate", value: "8.4%", sub: "landing page → signup" },
    { label: "CAC", value: "Rs 312", sub: "down from Rs 890", accent: true },
  ],
  marquee: [
    "Opportunity Assessment",
    "Customer Research",
    "Channel Strategy",
    "Positioning",
    "Launch Roadmap",
    "Execution Support",
  ],
  gap: {
    title: { before: "Most launches die", em: "in silence." },
    paragraphs: [
      "The product is built. The site is live. The team is ready. And then nothing happens. Not because the product is bad, but because no one knew it existed, and no one had a reason to care.",
      "Launch is not a day. It is a system. We help founders build it.",
    ],
  },
  what: {
    tagline: "Enter the market with a plan.",
    desc: "Connect your audience, offer, message, and channels for early traction. We build the launch playbook and work alongside your team to execute it.",
    includes: [
      "Opportunity assessment",
      "Customer and market research",
      "Strategy and roadmap",
      "Execution support",
      "Measurement and learning",
    ],
  },
  process: {
    title: { before: "From quiet launch to", em: "real traction." },
    intro:
      "Every GTM engagement moves through the same three phases. The timeline varies. The intensity does not. We stay until the numbers move, or until we know why they will not.",
    steps: [
      {
        no: "01",
        name: "Assess & Position",
        desc: "We study the market, the customer, the competitors, and the offer. Then we define the sharpest possible position: who you are for, what you promise, and why you are different.",
      },
      {
        no: "02",
        name: "Build & Test",
        desc: "We select the channels that fit your customer, build the assets needed, and start small experiments. Every test has a clear hypothesis and a measurable outcome.",
      },
      {
        no: "03",
        name: "Scale & Optimize",
        desc: "Once channels prove themselves, we double down. We refine the messaging, optimize the funnel, and build the repeatable system that keeps producing customers.",
      },
    ],
    timeline: "8 to 12 weeks, working alongside your team. We do not disappear after a strategy deck.",
    badge: "Execution, not just advice",
  },
  proof: {
    title: { before: "Launches we've", em: "shipped." },
    intro:
      "Every launch below started with a quiet product and an unclear audience. Here is how they found their first real customers.",
    featured: {
      badge: "Featured Launch",
      title: { before: "Momions: From quiet build to", em: "mother-led growth." },
      text: "A maternal health-tech platform launching in Nepal. We built the positioning around trust and care, tested channels with new mothers in Kathmandu, and shaped a launch roadmap that prioritizes the earliest, most loyal users.",
      tags: ["Healthtech", "Consumer", "Launch Roadmap", "Launching soon"],
      cta: { label: "Read the launch story", to: "/insights/$slug", slug: "momions-build-story" },
    },
    stats: [
      { value: "3", unit: "+", label: "Launches supported since 2024" },
      { value: "6", unit: "+", label: "Channels tested per engagement" },
    ],
  },
  cta: {
    title: { before: "Ready to launch", em: "properly?" },
    text: "Tell us what you are launching, who you are launching it for, and what is standing in the way. We will tell you honestly if we can help.",
    primary: { label: "Start a launch conversation", to: "/contact" },
    secondary: { label: "Explore the Founder Sprint", to: "/founder-sprint" },
  },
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

export const marketEntryPage: ServicePageContent = {
  path: "/market-entry",
  number: "04",
  name: "Market Entry",
  icon: "market-entry",
  visual: "portfolio",
  seo: {
    title: "Market Entry | Mcube Venture",
    description:
      "Enter Nepal or expand from it with research, regulatory mapping, partnerships, and a practical entry roadmap.",
  },
  hero: {
    line1: "New markets don't",
    line2Before: "forgive",
    em: "assumptions.",
    lede:
      "Entering Nepal, or expanding from it, is not just a translation exercise. It is a re-learning. We help founders understand the market, the regulation, the customer, and the partner landscape before they commit.",
    primaryCta: { label: "Plan your entry", to: "/contact" },
  },
  stats: [
    { value: "3", unit: "+", label: "Markets analyzed for entry readiness" },
    { value: "60", unit: "d", label: "From brief to go/no-go recommendation" },
    { value: "100", unit: "%", label: "Regulatory checklist before launch" },
  ],
  floats: [
    { label: "Market sizing", value: "Rs 12.4 Cr SAM", sub: "Nepal · urban digital", accent: true },
    { label: "Regulatory path", value: "PAN + VAT + SSF", sub: "registered for entry" },
    { label: "Local partners", value: "3 shortlisted", sub: "for market launch", accent: true },
  ],
  marquee: [
    "Market Research",
    "Regulatory Mapping",
    "Customer Discovery",
    "Partner Sourcing",
    "Localization",
    "Entry Roadmap",
  ],
  gap: {
    title: { before: "Great products fail", em: "in new markets." },
    paragraphs: [
      "Not because the product is bad. Because what worked in one country does not always work in another. Pricing, channels, regulations, cultural expectations, and buyer behavior shift. Founders who skip this step pay for it, usually in the form of a launch that quietly does nothing.",
      "We map the market before you commit to it.",
    ],
  },
  what: {
    tagline: "Understand the market before entering it.",
    desc: "Enter Nepal or selected markets with context, research, and partnerships. We do not parachute in. We do the groundwork that gives a launch a real chance.",
    includes: [
      "Opportunity assessment",
      "Customer and market research",
      "Strategy and roadmap",
      "Execution support",
      "Measurement and learning",
    ],
  },
  process: {
    title: { before: "From research to", em: "real entry." },
    intro:
      "Whether you are a foreign team entering Nepal or a Nepali team expanding outward, the process is the same. Understand first. Decide second. Move third. In that order.",
    steps: [
      {
        no: "01",
        name: "Research & Assess",
        desc: "We map the market, the customer, the competitors, the regulation, and the price sensitivity. Everything that determines whether entry makes sense, and if so, at what cost.",
      },
      {
        no: "02",
        name: "Design & Partner",
        desc: "We design the entry strategy, localize the offer, and identify the local partners and channels needed to actually reach customers. No entry works alone.",
      },
      {
        no: "03",
        name: "Launch & Learn",
        desc: "We support the first launch, measure what moves, and iterate. Entry is not a single event. It is a controlled sequence of tests, each one informing the next.",
      },
    ],
    timeline:
      "8 to 12 weeks of research and strategy, then ongoing execution support through launch.",
    badge: "Research before revenue",
  },
  proof: {
    title: { before: "Work we've", em: "guided." },
    intro:
      "We do not publish client names without consent. Here is an honest look at the shape of our market entry work, and what it typically delivers.",
    featured: {
      badge: "Featured Work",
      title: { before: "Nepal entry for a regional", em: "healthtech player." },
      text: "A Southeast Asian healthtech company exploring Nepal as a first South Asian market. We mapped the regulatory landscape, sized the addressable segment, and recommended an entry model that minimizes upfront capital while preserving local control.",
      tags: ["Healthtech", "Nepal Entry", "Regulatory Mapping", "Confidential"],
    },
    stats: [
      { value: "3", unit: "+", label: "Market entry engagements completed" },
      { value: "60", unit: "d", label: "From research brief to go/no-go decision" },
    ],
  },
  cta: {
    title: { before: "Considering a", em: "new market?" },
    text: "Tell us where you are now, where you are considering going, and why. We will tell you honestly whether the entry makes sense, and what it would take to get there.",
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

export const mentorshipAdvisoryPage: ServicePageContent = {
  path: "/mentorship-advisory",
  number: "06",
  name: "Mentorship & Advisory",
  icon: "mentorship",
  visual: "funnel",
  seo: {
    title: "Mentorship & Advisory | Mcube Venture",
    description:
      "Direct 1:1 perspective on product, team, growth, and capital. Ongoing advisory for founders who need clarity, not another framework.",
  },
  hero: {
    line1: "Templates are for people",
    line2Before: "who haven't built",
    em: "yet.",
    lede:
      "Founders do not need another framework. They need someone who has been in the room, made the mistakes, and can say the thing that changes the decision. This is direct, ongoing, first-person perspective.",
    primaryCta: { label: "Start a conversation", to: "/contact" },
  },
  stats: [
    { value: "1", unit: ":1", label: "Direct access. No account managers." },
    { value: "90", unit: "d", label: "Structured review cycles with real momentum" },
    { value: "∞", unit: "", label: "Between-session access on WhatsApp" },
  ],
  floats: [
    { label: "Next session", value: "Product strategy", sub: "Tues 2pm · 60 min", accent: true },
    { label: "Action items", value: "3 open", sub: "from last session" },
    { label: "Direct line", value: "Open", sub: "WhatsApp · between sessions", accent: true },
  ],
  marquee: [
    "Product Strategy",
    "Team Building",
    "Growth Decisions",
    "Capital Strategy",
    "Founder Coaching",
    "Board Prep",
  ],
  gap: {
    title: { before: "Founders don't need more", em: "information." },
    paragraphs: [
      "There is no shortage of startup advice. The problem is not access. The problem is that none of it understands your business, your market, your team, or your specific moment.",
      "What changes decisions is a perspective that has been in the room before. That is what we provide.",
    ],
  },
  what: {
    tagline: "Perspective beyond templates.",
    desc: "Get direct perspective on product, team, growth, and capital. Not frameworks. Not case studies. A first-person view of the decisions that actually shape the next six months of your business.",
    includes: [
      "Direct 1:1 advisory sessions",
      "Product and go-to-market review",
      "Team and hiring perspective",
      "Fundraising and capital strategy",
      "Ongoing access between sessions",
    ],
  },
  process: {
    title: { before: "A rhythm, not a", em: "retainer." },
    intro:
      "We do not hide behind deliverables. The value of mentorship is measured by the decisions you make differently, the mistakes you avoid, and the momentum you build between sessions.",
    steps: [
      {
        no: "01",
        name: "Set the Cadence",
        desc: "We agree on a rhythm upfront. Weekly, biweekly, or monthly. The format matches your stage. Early-stage founders usually go weekly. Later-stage founders go biweekly or monthly.",
      },
      {
        no: "02",
        name: "Bring the Real Question",
        desc: "Every session starts with the actual decision on your desk. Not a topic. Not a framework. The real thing you are stuck on. We work through it together and you leave with a clear next step.",
      },
      {
        no: "03",
        name: "Compound the Clarity",
        desc: "Between sessions, you have direct access. Questions, blockers, second opinions. The point is not to have all the answers. The point is to never be stuck alone for long.",
      },
    ],
    timeline:
      "Monthly or biweekly 1:1 sessions, ongoing WhatsApp access, quarterly review of what is working and what needs to change.",
    badge: "Real answers, not frameworks",
  },
  proof: {
    title: { before: "Founders we've", em: "walked with." },
    intro:
      "Mentorship work is quiet by nature. The founder makes the decision. We are the sounding board. Here is the shape of what we do, and how founders describe it.",
    featured: {
      badge: "Founder Voices",
      title: { before: "The questions no one else was asking me to", em: "answer." },
      text: "We do not publish founder testimonials without consent, and most mentorship relationships are private. But the pattern is consistent. Founders come in stuck on a specific decision. They leave with clarity on the next three months of decisions.",
      tags: ["1:1 Advisory", "Founder-Led", "Ongoing", "Confidential"],
    },
    stats: [
      { value: "10", unit: "+", label: "Founders advised 1:1 in the last 12 months" },
      { value: "6", unit: "mo", label: "Average length of an ongoing advisory relationship" },
    ],
  },
  cta: {
    title: { before: "Stuck on something", em: "specific?" },
    text: "Tell us the decision on your desk right now. We will tell you honestly whether we can help, and what the first conversation looks like.",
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
