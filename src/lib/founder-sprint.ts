export const SPRINT_PRICE = {
  subtotal: 24976,
  vat: 3247,
  total: 28223,
  firstInstallment: 14111,
  secondInstallment: 14112,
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

export const sprintFaqs = [
  {
    q: "Why Rs 24,976? Why not cheaper?",
    a: "It's roughly one month of runway. That's intentional. You're going to spend this month's money on something: another month of guessing, or a deck and a plan that change the conversation. Agencies in Kathmandu charge Rs 1.5 to 2.5 lakh for similar scope. We're priced so a serious founder can afford it without dying.",
  },
  {
    q: "What if I don't have a product yet?",
    a: "You're our ideal client. About half the founders we work with are pre-product. We build the deck and GTM plan around your idea, market, and team, not imaginary traction. Investors fund clarity and vision, not just metrics.",
  },
  {
    q: "How do I pay?",
    a: "eSewa, Khalti, ConnectIPS, or bank transfer (NIC Asia, Nabil, Global IME). You'll get a proper VAT invoice from our PAN-registered company. 50% upfront, 50% on delivery.",
  },
  {
    q: "How much time do I need to commit?",
    a: "About 12 hours across 21 days. Three strategy calls (90 min each) and async reviews over WhatsApp or email. We do the heavy lifting.",
  },
  {
    q: "What if I'm not satisfied?",
    a: "Full refund after the first session, no questions asked. We'd rather lose the fee than deliver something you don't believe in. Our reputation in the Nepali startup ecosystem matters more than one project.",
  },
  {
    q: "Do you guarantee funding?",
    a: "No, and please walk away from anyone who does. What we guarantee is a deck that answers every investor question, a plan you can execute without us, and numbers you can defend. The funding decision is theirs, not ours.",
  },
  {
    q: "Can you work with non-tech founders?",
    a: "Yes. Some of our best work is with founders who don't code. We translate your vision into the language investors speak. That's the entire point.",
  },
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
] as const;

export type SprintPaymentMethod = (typeof sprintPaymentMethods)[number]["id"];

type TermsBlock = { p?: string; highlight?: string; list?: string[] };

export const sprintTerms: { heading: string; blocks: TermsBlock[] }[] = [
  {
    heading: "1. Service Description",
    blocks: [
      { p: "The Service includes:" },
      {
        list: [
          "An investor-ready pitch deck (18 to 22 slides) custom designed for your business.",
          "A go-to-market plan with a 90-day launch roadmap.",
          "Three (3) one-on-one strategy sessions (90 minutes each).",
          "A financial model in Excel.",
          "Feature in our Founder Portfolio showcase (optional, subject to your consent).",
        ],
      },
      {
        p: "The Service is delivered over a period of 21 calendar days from the date of the initial Discovery Call.",
      },
    ],
  },
  {
    heading: "2. Fees, Payment, and VAT",
    blocks: [
      {
        highlight:
          "Total Service Fee: Rs 24,976 (excluding VAT). VAT @ 13% = Rs 3,247. Total payable: Rs 28,223.",
      },
      {
        list: [
          "Payment is split 50/50: Rs 14,111 is due upon booking to commence the Service, and Rs 14,112 is due upon delivery of the final deliverables.",
          "Accepted payment methods: eSewa, Khalti, ConnectIPS, and bank transfer to NIC Asia, Nabil, or Global IME.",
          "A VAT-compliant tax invoice will be issued for every payment received, in accordance with the Inland Revenue Department (IRD) requirements of Nepal.",
          "All payments are to be made in Nepalese Rupees (NPR).",
        ],
      },
    ],
  },
  {
    heading: "3. Refund and Cancellation Policy",
    blocks: [
      { p: "We stand behind our work. Our refund policy is as follows:" },
      {
        list: [
          "Full Refund Window: If you are not satisfied after the first strategy session (Discovery Call), you may request a full refund of the amount paid within 24 hours of that session. No questions asked.",
          "After First Session: Once work has commenced beyond the first session, refunds are not provided. This is because the Service involves significant time, custom resources, and intellectual effort from our team.",
          "Partial Refund: If you cancel before the Discovery Call takes place, you are eligible for a full refund minus a 5% administrative processing fee.",
          "Non-Refundable Conditions: Refunds will not be issued for dissatisfaction with deliverables after they have been reviewed and approved by you, or if you fail to provide necessary information or participate in scheduled sessions.",
          "Refund Processing: Approved refunds will be processed within 7 working days to the original payment method.",
        ],
      },
      {
        p: 'All refund requests must be submitted in writing via email to hello@mcubeventure.com with the subject line "Refund Request."',
      },
    ],
  },
  {
    heading: "4. Client Responsibilities",
    blocks: [
      {
        list: [
          "You agree to provide accurate, complete, and timely information about your business, market, and financials as required for the Service.",
          "You agree to attend the three scheduled strategy sessions. Rescheduling must be requested at least 24 hours in advance.",
          "You acknowledge that the quality and outcome of the Service depend significantly on your active participation and the accuracy of information provided.",
          "You are responsible for obtaining any necessary permissions or licenses for content you provide to us (e.g., logos, images, proprietary data).",
        ],
      },
    ],
  },
  {
    heading: "5. Intellectual Property",
    blocks: [
      {
        list: [
          "All deliverables produced specifically for you (pitch deck, GTM plan, financial model) are your property upon full payment.",
          "Our underlying methodologies, templates, frameworks, and pre-existing tools remain the intellectual property of mcubeventure.com.",
          "We reserve the right to feature the completed work (anonymized or with your consent) in our portfolio, case studies, and marketing materials.",
        ],
      },
    ],
  },
  {
    heading: "6. No Guarantee of Funding",
    blocks: [
      {
        p: "mcubeventure.com provides consulting and preparation services. We do not guarantee that you will secure investment, funding, or any specific business outcome. The decision to invest rests solely with third-party investors and is beyond our control. We make no representations or warranties regarding funding outcomes.",
      },
    ],
  },
  {
    heading: "7. Limitation of Liability",
    blocks: [
      {
        list: [
          "To the maximum extent permitted by law, our total liability arising from or related to the Service shall not exceed the total fees paid by you for the Service.",
          "We shall not be liable for any indirect, incidental, consequential, or punitive damages, including but not limited to loss of profits, loss of business opportunity, or loss of data.",
          "We are not responsible for decisions made by investors or for any business outcomes resulting from the use of our deliverables.",
        ],
      },
    ],
  },
  {
    heading: "8. Confidentiality",
    blocks: [
      {
        list: [
          "We will treat all non-public business information you share with us as confidential and will not disclose it to third parties without your consent, except as required by law.",
          "You agree to keep confidential any proprietary methodologies, templates, or frameworks shared by us during the Service.",
        ],
      },
    ],
  },
  {
    heading: "9. Data Privacy",
    blocks: [
      {
        list: [
          "We collect and process personal information (name, email, phone, company details) solely for the purpose of delivering the Service and communicating with you.",
          "In accordance with the Electronic Transactions Act, 2063 and the Privacy Act, 2075 of Nepal, we will not share your personal information with third parties except as required to process payments or as required by law.",
          "You have the right to access, amend, or request deletion of your personal data by contacting us.",
          "Payment transactions are processed through third-party gateways (eSewa, Khalti) and are subject to their respective privacy policies.",
        ],
      },
    ],
  },
  {
    heading: "10. Grievance Redressal",
    blocks: [
      { p: "If you have any complaints or concerns regarding the Service, please contact us at:" },
      { list: ["Email: hello@mcubeventure.com", "Address: Kathmandu, Nepal"] },
      { p: "We will acknowledge your complaint within 48 hours and aim to resolve it within 7 working days." },
    ],
  },
  {
    heading: "11. Governing Law and Dispute Resolution",
    blocks: [
      {
        list: [
          "These Terms shall be governed by and construed in accordance with the laws of Nepal.",
          "Any dispute arising out of or in connection with these Terms shall first be attempted to be resolved through good-faith negotiations.",
          "If negotiation fails, the dispute shall be subject to the exclusive jurisdiction of the courts of Kathmandu, Nepal.",
        ],
      },
    ],
  },
  {
    heading: "12. Modifications",
    blocks: [
      {
        p: "We reserve the right to modify these Terms at any time. Changes will be effective upon posting to our website. Your continued use of the Service after such changes constitutes acceptance of the modified Terms.",
      },
    ],
  },
];
