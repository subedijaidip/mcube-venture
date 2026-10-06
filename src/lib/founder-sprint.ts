export const SPRINT_PRICE = {
  subtotal: 24976,
  vat: 3247,
  total: 28223,
} as const;

export function rs(amount: number) {
  return `Rs ${amount.toLocaleString("en-IN")}`;
}

export const SPRINT_EMAIL = "hello@mcubeventure.com";

export const priceFeatures = [
  "Investor-ready pitch deck, 18 to 22 custom slides",
  "Go-to-market plan, 90-day launch roadmap",
  "3 x 1-on-1 strategy sessions",
  "Financial model in Excel",
  "Featured in our Founder Portfolio",
];

export const empathyQuotes = [
  {
    quote: "I've pitched 12 investors. Eleven said no. One said come back when you have traction.",
    who: "Every first-time founder, eventually",
  },
  {
    quote:
      "My savings are gone. My team hasn't been paid properly in two months. I can't keep asking them to trust me.",
    who: "Founder, 8 months into building",
  },
  {
    quote: "My parents keep asking when I'll get a real job. I don't have an answer that satisfies them.",
    who: "Every Nepali founder, every Sunday",
  },
];

export const sprintProblems = [
  {
    title: "Your deck looks like a school project",
    desc: "Copy-pasted templates, too many words, no clear ask. Investors close the file in 30 seconds.",
  },
  {
    title: "You don't know your numbers",
    desc: "\u201cHow big is the market?\u201d Silence. \u201cWhat's your CAC?\u201d More silence. This kills the meeting.",
  },
  {
    title: "You have no plan beyond the build",
    desc: "Product is ready. Now what? No channel strategy, no launch plan, no path to first 100 customers.",
  },
];

export const sprintDeliverables = [
  {
    no: "01",
    title: "Investor Pitch Deck",
    desc: "18 to 22 slides, custom designed. Built on the exact structure top VCs expect.",
    items: [
      "Narrative arc & story structure",
      "Market sizing (TAM/SAM/SOM)",
      "Custom illustrations & charts",
      "Financial projections slide",
      "Google Slides + PDF + Figma source",
      "60-second verbal pitch script",
      "Objection-handling cheat sheet",
    ],
  },
  {
    no: "02",
    title: "Go-to-Market Plan",
    desc: "A 90-day roadmap that tells you exactly what to do, in what order, and why.",
    items: [
      "ICP & customer persona",
      "Positioning & messaging",
      "Channel strategy (Nepal-specific)",
      "90-day launch roadmap",
      "Content calendar template",
      "Pricing strategy (NPR-ready)",
      "Weekly KPI dashboard",
    ],
  },
];

export const sprintProcess = [
  {
    day: "Day 1",
    title: "Discovery Call",
    desc: "90 minutes. We dig into your business, your numbers, and your ambition. You leave with a clear scope.",
  },
  {
    day: "Day 7",
    title: "Deck First Draft",
    desc: "We build the narrative and first 12 slides. You review, we iterate. Two rounds included.",
  },
  {
    day: "Day 14",
    title: "GTM Workshop",
    desc: "Half-day session. We map your channels, messaging, and 90-day plan together.",
  },
  {
    day: "Day 21",
    title: "Final Delivery",
    desc: "Polished deck, GTM plan, financial model, and pitch script all delivered.",
  },
];

export const sprintOutcomes = [
  "A pitch deck investors actually read",
  "A 90-day plan you can execute alone",
  "Numbers you can defend in any meeting",
  "A 60-second pitch that lands",
  "Confidence to walk into any room",
  "Featured in our Founder Portfolio",
];

export const sprintTestimonials = [
  {
    quote:
      "I'd pitched 8 investors and got zero meetings. After the sprint, I closed Rs 40 lakh in seed funding within 6 weeks. The deck alone changed everything.",
    name: "Sujal Shrestha",
    role: "Founder, FinTech · Kathmandu",
  },
  {
    quote:
      "The GTM plan was the real value. We finally knew which channels to double down on. Our customer acquisition cost dropped by 60% in 3 months.",
    name: "Prerana Maharjan",
    role: "Co-founder, D2C Brand · Lalitpur",
  },
  {
    quote:
      "Best Rs 25,000 I've spent on my business. The team understood the Nepali market, not just generic Silicon Valley advice. Highly recommend.",
    name: "Aayush Thapa",
    role: "Founder, EdTech · Pokhara",
  },
];

export const sprintPromises = [
  "A deck that answers every question an investor will ask",
  "A 90-day plan you can actually execute alone",
  "Numbers you can defend when the room gets quiet",
  "A 60-second pitch that lands",
  "Featured in our Founder Portfolio showcase",
  "Full refund if you're not satisfied after session 1",
];

export const sprintNonPromises = [
  "Guaranteed funding. Nobody honest can promise that.",
  "Specific investor introductions we can't control",
  "Overnight success",
  "A network you didn't have before. We can't fake relationships.",
  "That your business will work. That's your job to prove.",
];

export const sprintStages = [
  "Idea stage: just an idea",
  "MVP: built, not launched",
  "Launched: some users, no revenue",
  "Some revenue: need to grow or raise",
  "Running out of runway: urgent",
];

export const sprintPaymentMethods = [
  { id: "esewa", logo: "eSewa", name: "eSewa Wallet", note: "Instant · most popular" },
  { id: "khalti", logo: "Khalti", name: "Khalti Wallet", note: "Instant · easy refunds" },
  { id: "bank", logo: "₨", name: "Bank Transfer / ConnectIPS", note: "NIC Asia, Nabil, Global IME" },
  { id: "card", logo: "Card", name: "International Card", note: "Visa, Mastercard via Stripe" },
] as const;

export type SprintPaymentMethod = (typeof sprintPaymentMethods)[number]["id"];
