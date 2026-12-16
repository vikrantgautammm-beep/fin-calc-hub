export interface GuideSection {
  heading: string;
  body: string;
}

export interface FinanceGuide {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  sections: GuideSection[];
  relatedCalculatorSlug: string;
}

export const GUIDES: FinanceGuide[] = [
  {
    slug: "how-to-close-home-loan-early",
    title: "How to Close a 20-Year Home Loan in Under 10 Years",
    category: "Loans & Debt",
    readTime: "4 min read",
    seoTitle: "How to Close a 20-Year Home Loan in 10 Years — 3 Proven Tricks | RupeeMetric",
    seoDescription: "Learn how paying 1 extra EMI per year or increasing your EMI by 5% annually cuts your 20-year home loan in half and saves lakhs in bank interest.",
    intro: "On a ₹50 Lakh home loan at 8.75% over 20 years, you end up paying over ₹56 Lakh in interest alone — more than the loan itself. Fortunately, RBI mandates zero prepayment penalty on floating-rate home loans for individuals.",
    sections: [
      {
        heading: "1. The 'One Extra EMI Per Year' Rule",
        body: "Simply paying 13 EMIs a year instead of 12 (by putting your annual bonus toward principal) cuts a 20-year loan down to roughly 16 years and saves over ₹11 Lakh in interest.",
      },
      {
        heading: "2. Increase Your EMI by 5% Every Year",
        body: "As your salary or freelance income rises each year, bumping your EMI up by just 5% annually shrinks a 20-year tenure to ~11.5 years without straining your monthly budget.",
      },
      {
        heading: "3. Prepay Aggressively in the First 5 Years",
        body: "During the first 5 years of a home loan, 75–85% of your EMI goes purely toward interest. Every ₹1 Lakh prepaid in Year 1 saves nearly ₹3 Lakh in future interest.",
      },
    ],
    relatedCalculatorSlug: "loan-prepayment-calculator",
  },
  {
    slug: "new-vs-old-tax-regime-fy-2025-26",
    title: "New vs Old Tax Regime (FY 2025-26): Which Saves You More?",
    category: "Business & Tax",
    readTime: "5 min read",
    seoTitle: "New vs Old Tax Regime FY 2025-26 — Breakeven Deductions Guide | RupeeMetric",
    seoDescription: "Exact breakeven math for FY 2025-26 New Tax Regime (₹12L tax-free limit) vs Old Tax Regime with 80C, HRA, and home loan deductions.",
    intro: "With the FY 2025-26 budget raising the Section 87A rebate threshold to ₹12 Lakh taxable income (₹12.75 Lakh gross for salaried earners), the New Tax Regime is now the clear winner for most taxpayers.",
    sections: [
      {
        heading: "Who Should Pick the New Tax Regime?",
        body: "If your annual income is under ₹12.75 Lakh (salaried) or your total eligible deductions (80C + 80D + HRA + Home Loan Interest) are below ₹4–4.5 Lakh, the New Regime saves more tax with zero lock-in investments.",
      },
      {
        heading: "When Does the Old Regime Still Win?",
        body: "Only if you earn ₹18–25+ Lakh AND simultaneously claim full ₹1.5L under 80C, ₹2L home loan interest, ₹50k NPS, ₹25k–50k health insurance, and substantial HRA.",
      },
      {
        heading: "Freelancers & Creators Note",
        body: "Creators and freelancers can also evaluate Section 44ADA (presumptive taxation, declaring 50% of gross receipts up to ₹75 Lakh as profit) before applying New Regime slabs.",
      },
    ],
    relatedCalculatorSlug: "income-tax-calculator",
  },
  {
    slug: "sip-strategy-for-beginners-india",
    title: "How to Build Your First ₹1 Crore Portfolio with Monthly SIPs",
    category: "Investing",
    readTime: "5 min read",
    seoTitle: "How to Reach ₹1 Crore with SIP — Exact Monthly Math & Strategy | RupeeMetric",
    seoDescription: "Discover how long it takes to reach ₹1 Crore with ₹10,000, ₹15,000, and ₹25,000 monthly SIPs, and why Step-Up SIPs cut years off your goal.",
    intro: "Reaching ₹1 Crore sounds intimidating until you see how compounding accelerates after Year 7. Consistency and annual step-ups matter far more than picking the 'number one' fund.",
    sections: [
      {
        heading: "The Time vs Amount Trade-Off",
        body: "At 12% annualized returns, a ₹15,000 monthly SIP reaches ₹1 Crore in ~16.5 years. A ₹25,000 monthly SIP gets you there in ~13.5 years, while ₹10,000/month takes ~20 years.",
      },
      {
        heading: "Keep Your Core Simple: 2–3 Funds Max",
        body: "Over-diversifying across 10 mutual funds creates overlap and average returns. A clean core of a Nifty 50 Index Fund (60–70%) plus a Flexi-Cap or Mid-Cap fund (30–40%) is plenty.",
      },
      {
        heading: "Use the 10% Annual Step-Up",
        body: "Increasing your SIP by just 10% every year as your income grows cuts 4 to 5 years off your ₹1 Crore timeline.",
      },
    ],
    relatedCalculatorSlug: "sip-calculator",
  },
  {
    slug: "freelancer-pricing-guide-india",
    title: "How Freelancers & Creators Should Price Their Hourly and Project Rates",
    category: "Creator & Career",
    readTime: "4 min read",
    seoTitle: "Freelancer & Creator Pricing Guide — Calculate Your True Rate | RupeeMetric",
    seoDescription: "Stop undercharging clients. Learn how to factor in non-billable hours, taxes, software, and gear when setting freelance rates.",
    intro: "The biggest mistake new freelancers and video editors make is dividing their desired monthly salary by 160 hours. In reality, you only bill 25–30 hours a week — the rest goes to client acquisition, revisions, and admin.",
    sections: [
      {
        heading: "Account for 48 Billable Weeks (Not 52)",
        body: "Always subtract 4 weeks for illness, holidays, and dry spells. That leaves roughly 1,200 to 1,400 true billable hours per year.",
      },
      {
        heading: "Add a 25–30% Overhead & Tax Buffer",
        body: "Unlike salaried employees, freelancers pay for their own laptop, software subscriptions, internet, health insurance, and taxes.",
      },
      {
        heading: "Transition from Hourly to Retainers",
        body: "Use your calculated hourly rate as an internal floor, then quote fixed monthly retainers or per-deliverable packages so efficiency rewards you instead of cutting your pay.",
      },
    ],
    relatedCalculatorSlug: "freelance-rate-calculator",
  },
  {
    slug: "emergency-fund-blueprint",
    title: "The 6-Month Emergency Fund Blueprint: Where to Keep It",
    category: "Investing",
    readTime: "3 min read",
    seoTitle: "6-Month Emergency Fund Guide — Savings vs Sweep-In FD vs Liquid Fund | RupeeMetric",
    seoDescription: "Learn how much emergency fund you need and how to split it across bank accounts, sweep-in FDs, and Liquid Mutual Funds.",
    intro: "Before starting aggressive equity SIPs or taking big loans, every earner needs a 6-month emergency buffer so a medical bill or dry month never forces you to sell investments at a loss.",
    sections: [
      {
        heading: "How Much Is Enough?",
        body: "Calculate your essential monthly survival expenses (rent, groceries, EMIs, utilities — not vacations) and multiply by 6 (or 9 if you are a freelancer/creator with variable income).",
      },
      {
        heading: "The 20 / 40 / 40 Split",
        body: "Keep 20% in your regular savings account for instant UPI access, 40% in an auto-sweep FD, and 40% in an instant-redemption Liquid Mutual Fund.",
      },
    ],
    relatedCalculatorSlug: "fd-calculator",
  },
  {
    slug: "gst-invoicing-basics-creators-freelancers",
    title: "GST Basics for Indian Freelancers, Agencies & YouTubers",
    category: "Business & Tax",
    readTime: "4 min read",
    seoTitle: "GST Guide for Freelancers & YouTubers — 18% Rate & LUT Explained | RupeeMetric",
    seoDescription: "Understand the ₹20 Lakh GST threshold, 18% service GST calculation, and 0% export LUT rules for AdSense and international clients.",
    intro: "Whether you earn from brand sponsorships, freelance retainers, or Google AdSense, understanding GST thresholds saves you from surprise penalties.",
    sections: [
      {
        heading: "The ₹20 Lakh Threshold",
        body: "In most Indian states, service providers must register for GST once aggregate annual turnover crosses ₹20 Lakh (₹10 Lakh in special category states).",
      },
      {
        heading: "0% GST on Foreign Clients & AdSense (LUT)",
        body: "Income from Google AdSense (Singapore/US) or international clients qualifies as Export of Services — you can file a free Letter of Undertaking (LUT) on the GST portal to charge 0% GST.",
      },
      {
        heading: "Inclusive vs Exclusive Invoices",
        body: "Always clarify in your brand contract whether your quote is '+ 18% GST' (exclusive) or 'all-inclusive' before raising the invoice.",
      },
    ],
    relatedCalculatorSlug: "gst-vat-calculator",
  },
];

export function getGuideBySlug(slug: string): FinanceGuide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
