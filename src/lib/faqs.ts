/** Answers support inline **bold** and [label](href). */
export type Faq = { q: string; a: string[] };
export type FaqGroup = { title?: string; items: Faq[] };

export type FaqCta = {
  eyebrow?: string;
  heading: string;
  text: string;
  label: string;
  /** Internal path the button links to. Omit when the page supplies its own action. */
  to?: "/contact" | "/founder-sprint";
  tone: "light" | "dark";
};

export type FaqContent = {
  eyebrow: string;
  /** Rendered as `before <em>em</em> after`. */
  title: { before: string; em: string; after?: string };
  intro: string;
  groups: FaqGroup[];
  cta: FaqCta;
};

const FUNDING_GUARANTEE: Faq = {
  q: "Do you guarantee I will get funded?",
  a: [
    "No. Nobody honest can. What we guarantee is a deck that answers every investor question, a plan you can execute on your own, and numbers you can defend. The funding decision belongs to investors.",
  ],
};

const OUTSIDE_KATHMANDU: Faq = {
  q: "Can I do this if I am not in Kathmandu?",
  a: [
    "Yes. All sessions happen over Zoom or Google Meet. We have worked with founders in Pokhara, Biratnagar, Birgunj, and the diaspora.",
  ],
};

const NEED_PRODUCT: Faq = {
  q: "Do I need a product already?",
  a: [
    "No. Pre-product founders are welcome. We build the deck and plan around your idea, market, and team. No imaginary traction required.",
  ],
};

const NON_TECHNICAL: Faq = {
  q: "What if I am not a technical founder?",
  a: [
    "That is fine. Some of our best work is with founders who do not code. Our job is to translate the vision into the language investors speak.",
  ],
};

const INVEST_IN_STARTUPS: Faq = {
  q: "Do you invest in the startups you work with?",
  a: [
    "Sometimes. Our involvement can include capital, resources, or both. The structure depends on the stage and what the venture needs.",
  ],
};

const INVESTOR_INTROS: Faq = {
  q: "Will you introduce me to investors?",
  a: [
    "We do not promise specific introductions we cannot control. What we do promise is a feature in our Founder Portfolio, a showcase we share in investor conversations we have. When someone asks what is being built in Nepal, your name is on the list.",
  ],
};

const TERM_SHEETS: Faq = {
  q: "Do you help with term sheet negotiation?",
  a: [
    "For partners in our venture building program, yes. We sit in on the conversations and help you understand what you are signing.",
  ],
};

const REFUND_ITEMS: Faq[] = [
  {
    q: "What is the refund policy?",
    a: [
      "Full refund after the first session, no questions asked. Within 24 hours of the Day 1 call, if you feel this is not for you, we refund the full amount. No forms. No friction.",
    ],
  },
  {
    q: "What if I change my mind after the first session?",
    a: [
      "Once work has commenced beyond the first session, refunds are not provided. This is because we commit real team time, custom design work, and strategic effort. It is not a template delivery.",
    ],
  },
  {
    q: "What if I cancel before the sprint starts?",
    a: [
      "If you cancel before the Day 1 call happens, you get a full refund minus a 5% administrative processing fee.",
    ],
  },
  {
    q: "What if I am not happy with the deliverables?",
    a: [
      "We include two rounds of revisions on the deck and one revision on the GTM plan. If the deliverables do not match the scope we agreed on, we will keep working until they do. If we still cannot get there, we will refund on a case-by-case basis.",
    ],
  },
  {
    q: "How long does a refund take?",
    a: ["Approved refunds are processed within 7 working days. Money returns to the original payment method."],
  },
  {
    q: "How do I request a refund?",
    a: [
      "Email **hello@mcubeventure.com** with the subject line “Refund Request.” Include your booking reference and a short note about what happened. We respond within 48 hours.",
    ],
  },
];

export const homeFaq: FaqContent = {
  eyebrow: "Questions",
  title: { before: "Answers founders ", em: "actually", after: " ask for." },
  intro: "Straight answers to what founders ask us most. No fine print. No hedging.",
  groups: [
    {
      items: [
        {
          q: "What is Mcube Venture?",
          a: [
            "Mcube Venture is a Nepal-based venture studio and investment firm. We partner with founders from idea to scale, combining operational support with patient capital. We do not just advise. We build alongside founders, taking real ownership in the ventures we help create.",
          ],
        },
        {
          q: "What makes Mcube Venture different from an accelerator or incubator?",
          a: [
            "Accelerators run short programs with mentorship and demo days. Incubators provide workspace and a light support system. We do neither. We embed in the business. We work on product, strategy, go-to-market, and fundraising with the founding team, sometimes for years. We take equity because we take risk.",
          ],
        },
        {
          q: "Who do you typically work with?",
          a: [
            "Four groups. Idea-stage founders who need a team to build with. Early-stage startups that need execution help. Investors and family offices looking for market insight in Nepal. And founders from outside Nepal who want to enter the local market with a partner who understands it.",
          ],
        },
        {
          q: "Do you only work with tech startups?",
          a: [
            "No. We have worked with healthtech, fintech, D2C brands, agritech, edtech, and services businesses. The common thread is not the sector. It is the founder, the problem, and the clarity of the plan.",
          ],
        },
        {
          q: "How much equity do you take?",
          a: [
            "It depends on the level of involvement, the stage of the venture, and the risk we take on. Early-stage co-building partnerships usually involve 10% to 30%. We are founder-friendly. We want founders to stay motivated and retain meaningful ownership.",
          ],
        },
        {
          q: "Do you invest money as well?",
          a: [
            "In some partnerships, yes. In others, our contribution is operational. The structure depends on what the venture needs and where we can add the most value.",
          ],
        },
        FUNDING_GUARANTEE,
        OUTSIDE_KATHMANDU,
        NEED_PRODUCT,
        NON_TECHNICAL,
        INVEST_IN_STARTUPS,
        INVESTOR_INTROS,
        TERM_SHEETS,
      ],
    },
  ],
  cta: {
    heading: "Still have questions?",
    text: "Reach us on WhatsApp or email. We answer within a few hours during business days.",
    label: "Pitch Your Idea",
    to: "/founder-sprint",
    tone: "light",
  },
};

export const founderSprintFaq: FaqContent = {
  eyebrow: "Founder Sprint · FAQ",
  title: { before: "Everything about the ", em: "21-day", after: " sprint." },
  intro:
    "Straight answers about the program, the process, and the refund policy. No fine print. No hedging.",
  groups: [
    {
      title: "The Program",
      items: [
        {
          q: "What is the Founder Sprint?",
          a: [
            "A 21-day program for founders who want to get investor-ready. It includes an investor pitch deck, a go-to-market plan, three strategy sessions, a financial model, and a feature in our Founder Portfolio showcase.",
          ],
        },
        {
          q: "Who is this program for?",
          a: [
            "Founders who are pre-product, early-product, or running out of runway. About half of the founders who join are pre-product. The other half are post-launch but have not raised yet. What matters is that you are serious and you are willing to work.",
          ],
        },
        {
          q: "Who is this NOT for?",
          a: [
            "Founders who want someone else to do the work for them. Founders who are not willing to sit in sessions and make decisions. And founders who are looking for guaranteed funding. We cannot and will not promise that.",
          ],
        },
        {
          q: "What is the timeline?",
          a: [
            "21 days. Day 1 is a deep dive call. Day 7 is the first deck draft. Day 14 is the GTM workshop. Day 21 is final delivery. You need about 12 hours total across the three weeks.",
          ],
        },
        {
          q: "What do I walk away with?",
          a: [
            "An investor pitch deck (18 to 22 slides). A 90-day go-to-market plan. Three strategy sessions. A financial model in Excel. A 60-second pitch script. And a spot in our Founder Portfolio showcase.",
          ],
        },
        FUNDING_GUARANTEE,
      ],
    },
    { title: "Eligibility", items: [OUTSIDE_KATHMANDU, NEED_PRODUCT, NON_TECHNICAL] },
    { title: "Refunds & Guarantees", items: REFUND_ITEMS },
  ],
  cta: {
    eyebrow: "Ready when you are",
    heading: "Book your slot for the next cohort.",
    text: "Only 5 founders per month. Confirmed within 4 hours during business days.",
    label: "Start the Founder Sprint",
    tone: "dark",
  },
};

export const servicesFaq: FaqContent = {
  eyebrow: "Investment & Partnerships",
  title: { before: "How we work with ", em: "founders." },
  intro:
    "Straight answers about capital, introductions, due diligence, and what a partnership with Mcube Venture actually looks like.",
  groups: [
    { title: "Investment", items: [INVEST_IN_STARTUPS, INVESTOR_INTROS] },
    {
      title: "Deal Support",
      items: [
        {
          q: "Can you help me with due diligence?",
          a: [
            "Yes, for ventures we are partnering with. We help prepare the cap table, the financials, and the legal documents that investors will ask to see.",
          ],
        },
        TERM_SHEETS,
      ],
    },
    {
      title: "Fit & Geography",
      items: [
        {
          q: "What if my startup is not based in Nepal?",
          a: [
            "You are welcome to apply, but our expertise is rooted in the Nepali market. If you are building for Nepal from abroad, we are a good fit. If you are building for another market, we might not be the right partner.",
          ],
        },
      ],
    },
  ],
  cta: {
    eyebrow: "Ready to talk",
    heading: "Bring us your venture.",
    text: "Send a short note about what you are building and where you need support. We respond within one business day.",
    label: "Pitch Your Idea",
    to: "/founder-sprint",
    tone: "dark",
  },
};

export const paymentsFaq: FaqContent = {
  eyebrow: "Payment & Refunds",
  title: { before: "Everything about ", em: "paying", after: " and getting a refund." },
  intro:
    "Straight answers about the fee, the payment methods, and the refund policy. No hidden charges. No fine print.",
  groups: [
    {
      title: "Pricing",
      items: [
        {
          q: "How much does the Founder Sprint cost?",
          a: [
            "Rs 24,976 plus 13% VAT. Total payable is **Rs 28,223**. The full breakdown is shown at checkout. No hidden fees.",
          ],
        },
        {
          q: "Is the price negotiable?",
          a: [
            "No. The price is what it is. We keep it low enough for a serious founder to afford, high enough that we can do real work. If Rs 28,223 feels expensive, it means you probably need the funding more, not less.",
          ],
        },
        {
          q: "Do you offer discounts?",
          a: [
            "We offer referral credits. If a founder you refer books the Founder Sprint, you both get Rs 3,000 off your next engagement with us. We also sometimes run early-bird pricing. Follow our Instagram or join our WhatsApp broadcast to hear about it first.",
          ],
        },
      ],
    },
    {
      title: "Payment",
      items: [
        {
          q: "When do I need to pay?",
          a: [
            "Full payment is required upfront to secure your slot. We work with five founders per month, and slots fill quickly. Payment confirms your place in the current cohort.",
          ],
        },
        {
          q: "How do I pay?",
          a: [
            "We accept eSewa, Khalti, ConnectIPS, and bank transfer to NIC Asia, Nabil, or Global IME. International card payments are accepted via Stripe. Every payment generates a proper VAT invoice.",
          ],
        },
        {
          q: "Will I get a VAT invoice?",
          a: [
            "Yes. Every payment comes with a VAT-compliant invoice from our PAN-registered company. If you need it addressed to a specific company name, let us know at checkout.",
          ],
        },
        {
          q: "Can I pay in installments?",
          a: [
            "No. The Founder Sprint requires full upfront payment to secure your slot. This keeps the program logistics simple and ensures every founder who joins is committed from day one.",
            "If the timing is not right, message us on WhatsApp. We can hold your place in a future cohort, but every confirmed booking is paid in full before the sprint begins.",
          ],
        },
      ],
    },
    { title: "Refunds & Guarantees", items: REFUND_ITEMS },
  ],
  cta: {
    eyebrow: "Ready to secure your slot",
    heading: "Pay upfront. Start building in 21 days.",
    text: "Only 5 founders per month. Full refund available within 24 hours of the first session.",
    label: "Book the Founder Sprint",
    to: "/founder-sprint",
    tone: "dark",
  },
};

export function faqJsonLd(content: FaqContent) {
  const strip = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.groups.flatMap((g) =>
      g.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.map(strip).join(" ") },
      })),
    ),
  });
}
