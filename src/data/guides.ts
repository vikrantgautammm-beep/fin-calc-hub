export interface GuideSection {
  heading: string;
  body: string;
  points?: string[];
}

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideFAQ {
  q: string;
  a: string;
}

export interface FinanceGuide {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  keyTakeaway: string;
  sections: GuideSection[];
  table?: GuideTable;
  faqs: GuideFAQ[];
  relatedCalculatorSlug: string;
  relatedCalculatorLabel: string;
}

export const GUIDES: FinanceGuide[] = [
  {
    slug: "how-to-close-home-loan-early",
    title: "How to Close a 20-Year Home Loan in Under 10 Years",
    category: "Loans & Debt",
    readTime: "6 min read",
    seoTitle: "How to Close a 20-Year Home Loan in 10 Years — Exact Math & Strategy | RupeeMetric",
    seoDescription:
      "Learn how paying 1 extra EMI per year, stepping up your EMI by 5%, and early prepayments cut a 20-year home loan in half and save lakhs in interest.",
    intro:
      "On a ₹50 Lakh home loan at 8.75% over 20 years, your monthly EMI is ₹44,186 — and over the full tenure you pay ₹56,04,539 in interest alone, which is more than the original loan! Fortunately, RBI prohibits banks and housing finance companies from charging any prepayment penalty on floating-rate home loans for individual borrowers.",
    keyTakeaway:
      "Paying just 1 extra EMI every year plus a 5% annual EMI step-up turns a 20-year home loan into a ~10.5-year loan and saves over ₹24 Lakh in interest.",
    sections: [
      {
        heading: "1. Understand Why Early Years Matter Most",
        body: "Home loans use a reducing-balance amortization schedule. During the first 5 years of a 20-year loan, roughly 75% to 82% of every EMI goes purely toward interest — only 18% to 25% reduces your actual loan principal.",
        points: [
          "Year 1 on a ₹50L loan @ 8.75%: ~₹4.34L interest vs only ~₹96k principal paid.",
          "Every ₹1 Lakh prepaid in Year 1 eliminates nearly ₹3 Lakh in future compounded interest.",
          "Always instruct your bank to reduce TENURE (not EMI) when making a prepayment.",
        ],
      },
      {
        heading: "2. The '13th EMI' Strategy (Pain-Free Prepayment)",
        body: "Instead of paying 12 EMIs a year, make one additional EMI-equivalent principal payment every 12 months using your annual bonus, tax refund, or freelance windfall. Because you only stretch once a year, your monthly household budget stays untouched.",
      },
      {
        heading: "3. The 5% Annual Step-Up EMI Rule",
        body: "Most salaried professionals and growing creators see an 8%–12% income increase every year. Increasing your monthly EMI by just 5% each year (for example, ₹44,186 → ₹46,395 in Year 2) accelerates principal payoff dramatically without sacrificing lifestyle.",
      },
      {
        heading: "4. Watch Your Repo Rate Spread & Refinance When Needed",
        body: "Banks often offer lower floating rates to new borrowers while keeping older customers 0.5%–1.0% higher. Once a year, check your bank's current repo-linked rate and request a rate conversion (usually a small flat fee of ₹3,000–₹5,000) if your rate is 0.50%+ above market.",
      },
    ],
    table: {
      caption: "₹50 Lakh Home Loan @ 8.75% — Comparison of Payoff Strategies",
      headers: ["Strategy", "Effective Tenure", "Total Interest Paid", "Approx. Savings"],
      rows: [
        ["Standard 20-Yr EMI (₹44,186/mo)", "20 Years", "₹56.05 Lakh", "₹0 (Baseline)"],
        ["1 Extra EMI Every Year", "~16.2 Years", "₹44.20 Lakh", "~₹11.85 Lakh"],
        ["5% Annual EMI Step-Up", "~12.0 Years", "₹31.80 Lakh", "~₹24.25 Lakh"],
        ["1 Extra EMI + 5% Step-Up", "~10.4 Years", "₹27.10 Lakh", "~₹28.95 Lakh"],
      ],
    },
    faqs: [
      {
        q: "Should I reduce tenure or reduce EMI after a home loan prepayment?",
        a: "Always choose to reduce tenure. Reducing tenure maximizes interest savings and closes your loan years earlier.",
      },
      {
        q: "Should I prepay my home loan or invest in a mutual fund SIP?",
        a: "If your loan rate is above 8.5% and you want guaranteed risk-free savings, prepaying makes strong sense. If your horizon is 12+ years and you are comfortable with equity volatility, splitting surplus 50/50 between prepayment and index SIPs balances safety and growth.",
      },
    ],
    relatedCalculatorSlug: "loan-prepayment-calculator",
    relatedCalculatorLabel: "Calculate Your Exact Prepayment Savings",
  },
  {
    slug: "new-vs-old-tax-regime-fy-2025-26",
    title: "New vs Old Tax Regime (FY 2025-26): Exact Breakeven Guide",
    category: "Business & Tax",
    readTime: "6 min read",
    seoTitle: "New vs Old Tax Regime FY 2025-26 — Slabs, 87A Rebate & Breakeven | RupeeMetric",
    seoDescription:
      "Detailed comparison of India's FY 2025-26 New Tax Regime (₹12L tax-free rebate) vs Old Tax Regime with real examples for ₹12L, ₹18L, and ₹25L CTC.",
    intro:
      "With the FY 2025-26 budget raising the Section 87A rebate threshold to ₹12 Lakh of taxable income (₹12.75 Lakh gross salary after the ₹75,000 standard deduction), India's default New Tax Regime now beats the Old Tax Regime for the vast majority of salaried employees and freelancers.",
    keyTakeaway:
      "If your annual gross salary is up to ₹12.75 Lakh, your tax is ₹0 in the New Regime. Even at ₹18–₹25 Lakh, you need ₹4.5–₹8 Lakh in deductions for the Old Regime to win.",
    sections: [
      {
        heading: "1. FY 2025-26 New Tax Regime Slabs",
        body: "The New Regime offers wider, lower slabs with zero compulsory lock-in investments and almost no paperwork.",
        points: [
          "₹0 to ₹4,00,000: Nil (0%)",
          "₹4,00,001 to ₹8,00,000: 5%",
          "₹8,00,001 to ₹12,00,000: 10% (fully rebated u/s 87A for taxable income ≤ ₹12L)",
          "₹12,00,001 to ₹16,00,000: 15%",
          "₹16,00,001 to ₹20,00,000: 20%",
          "₹20,00,001 to ₹24,00,000: 25%",
          "Above ₹24,00,000: 30% (+ 4% Health & Education Cess)",
        ],
      },
      {
        heading: "2. When Does the Old Tax Regime Still Win?",
        body: "The Old Regime allows deductions under Section 80C (₹1.5L), 80D (health insurance ₹25k–₹1L), HRA (house rent allowance), NPS 80CCD(1B) (₹50k), and Section 24(b) home loan interest (₹2L). However, because its 30% slab kicks in at just ₹10 Lakh, you need very large combined deductions to beat the New Regime.",
      },
      {
        heading: "3. Smart Option for Freelancers & Creators (Section 44ADA)",
        body: "Independent consultants, software engineers, designers, and eligible digital professionals with gross receipts up to ₹75 Lakh can use Section 44ADA presumptive taxation — declaring 50% of gross receipts as taxable profit with minimal bookkeeping, and then applying the New Regime slabs on that reduced profit.",
      },
    ],
    table: {
      caption: "Estimated Tax Comparison (New vs Old Regime — FY 2025-26)",
      headers: ["Annual Salary", "New Regime Tax", "Old Regime (₹1.5L 80C)", "Old Regime (₹4.5L Ded.)"],
      rows: [
        ["₹10,00,000", "₹0", "₹75,400", "₹13,000"],
        ["₹12,00,000", "₹0", "₹1,17,000", "₹54,600"],
        ["₹15,00,000", "₹97,500", "₹2,02,800", "₹1,17,000"],
        ["₹20,00,000", "₹1,92,400", "₹3,58,800", "₹2,65,200"],
        ["₹30,00,000", "₹4,75,800", "₹6,70,800", "₹5,77,200"],
      ],
    },
    faqs: [
      {
        q: "Can I switch between the New and Old Tax Regime every year?",
        a: "Salaried individuals without business income can switch every financial year while filing their ITR. Business owners and freelancers opting out of the New Regime can generally switch back only once.",
      },
      {
        q: "Is the ₹75,000 standard deduction available to freelancers?",
        a: "No. Standard deduction applies only to salaried employees and pensioners. Freelancers instead deduct actual business expenses or use Section 44ADA.",
      },
    ],
    relatedCalculatorSlug: "income-tax-calculator",
    relatedCalculatorLabel: "Compare Your Exact Tax in Both Regimes",
  },
  {
    slug: "sip-strategy-for-beginners-india",
    title: "How to Build Your First ₹1 Crore Portfolio with Monthly SIPs",
    category: "Investing",
    readTime: "6 min read",
    seoTitle: "How to Reach ₹1 Crore with SIP — Timeline, Funds & Step-Up Strategy | RupeeMetric",
    seoDescription:
      "Step-by-step guide to building ₹1 Crore using monthly SIPs in India. Compare ₹5k, ₹10k, ₹15k, and ₹25k SIP timelines plus the 10% Step-Up multiplier.",
    intro:
      "Reaching ₹1 Crore sounds intimidating when you look at your first year's account statement — but compounding works exponentially. On a 12% annualized SIP, more than half of your final wealth is generated in the last 5 to 6 years of the journey.",
    keyTakeaway:
      "You don't need to pick 'multibagger' stocks to hit ₹1 Crore. A disciplined ₹15,000 monthly SIP with a 10% annual Step-Up reaches ₹1 Crore in roughly 13 years at 12% p.a.",
    sections: [
      {
        heading: "1. Understand the Three Levers of Wealth",
        body: "Every SIP outcome depends on three variables: monthly amount (how much you invest), annual return rate (asset allocation), and time (years invested). Of the three, time and annual step-ups are completely in your control.",
      },
      {
        heading: "2. Keep Your Portfolio Simple (2–3 Funds Maximum)",
        body: "Many beginners collect 8–12 mutual funds that hold the exact same top stocks (HDFC Bank, ICICI, Infosys, Reliance). That creates overlap without reducing risk.",
        points: [
          "Core (60%–70%): Low-cost Nifty 50 Index Fund (direct plan, expense ratio ~0.10%–0.20%).",
          "Growth (20%–30%): Diversified Flexi-Cap or Nifty Next 50 / Mid-Cap fund.",
          "Stability (10%–20%): Arbitrage fund, PPF, or Short-Duration Debt fund for downturn rebalancing.",
        ],
      },
      {
        heading: "3. Direct Plans vs Regular Plans",
        body: "Always choose 'Direct — Growth' plans instead of 'Regular' plans. Regular plans charge an extra 0.5%–1.0% hidden annual commission that silently eats ₹8–₹15 Lakh from a 20-year ₹1 Crore portfolio.",
      },
      {
        heading: "4. Don't Pause SIPs During Market Corrections",
        body: "When the Nifty falls 10%–20%, your monthly SIP automatically buys more units at lower prices (rupee-cost averaging). Investors who keep SIPs running during downturns capture the steepest rebounds.",
      },
    ],
    table: {
      caption: "Time to Reach ₹1 Crore at 12% Annualized Return",
      headers: ["Starting Monthly SIP", "Regular Fixed SIP", "With 10% Yearly Step-Up", "Years Saved"],
      rows: [
        ["₹5,000 / month", "25 Years", "19 Years", "6 Years"],
        ["₹10,000 / month", "20 Years", "15 Years", "5 Years"],
        ["₹15,000 / month", "17 Years", "13 Years", "4 Years"],
        ["₹25,000 / month", "14 Years", "11 Years", "3 Years"],
        ["₹50,000 / month", "10 Years", "8 Years", "2 Years"],
      ],
    },
    faqs: [
      {
        q: "Is 12% annual return realistic for equity SIPs in India?",
        a: "Over 10+ year rolling horizons, broad Indian equity indices like the Nifty 50 have historically delivered roughly 11% to 13% annualized returns, though short-term years fluctuate widely.",
      },
      {
        q: "Which date is best for a monthly SIP?",
        a: "Historical studies show virtually zero long-term difference between the 1st, 10th, or 25th of a month. The best date is 2–3 days after your salary credits so investing happens automatically before discretionary spending.",
      },
    ],
    relatedCalculatorSlug: "sip-calculator",
    relatedCalculatorLabel: "Simulate Your ₹1 Crore SIP Plan",
  },
  {
    slug: "freelancer-pricing-guide-india",
    title: "How Freelancers & Creators Should Price Their Hourly and Project Rates",
    category: "Creator & Career",
    readTime: "5 min read",
    seoTitle: "Freelancer & Creator Pricing Guide — Calculate Your True Hourly Rate | RupeeMetric",
    seoDescription:
      "Stop undercharging clients. Learn how to factor in non-billable hours, taxes, software, and equipment when setting freelance and video editing rates.",
    intro:
      "The biggest mistake new freelancers, developers, designers, and video editors make is dividing their desired monthly salary by 160 hours. In real freelance work, you can only bill roughly 25 to 30 hours per week — the rest goes into client outreach, discovery calls, invoicing, revisions, and learning.",
    keyTakeaway:
      "Your freelance hourly floor should be at least 1.5× to 1.8× your equivalent salaried hourly pay to cover unpaid leave, software, gear, and tax buffers.",
    sections: [
      {
        heading: "1. Calculate Real Annual Billable Hours",
        body: "Start with 48 working weeks per year (leaving 4 weeks for illness, family holidays, and slow client months). At 25 billable hours per week, you have 1,200 true billable hours per year — not 2,080.",
      },
      {
        heading: "2. Bake in Business Overhead & Taxes",
        body: "Unlike full-time employees, you pay out of pocket for laptops, editing suites (Adobe/Figma/Cloud), high-speed internet, health insurance, and tax compliance.",
        points: [
          "List every yearly software, AI tool, and hardware depreciation cost.",
          "Set aside 20%–30% of gross receipts in a separate tax savings account.",
          "Price in GST registration requirements once annual turnover crosses ₹20 Lakh.",
        ],
      },
      {
        heading: "3. Move from Hourly Billing to Value-Based Retainers",
        body: "Once you know your minimum hourly floor, quote fixed project fees or monthly retainers. Retainers give predictable recurring revenue and reward you for getting faster at your craft.",
      },
    ],
    table: {
      caption: "Freelance Rate Benchmark Formula (1,200 Billable Hrs/Yr, 20% Tax Buffer)",
      headers: ["Target Net Income", "Annual Overhead", "Gross Revenue Needed", "Minimum Hourly Rate"],
      rows: [
        ["₹8,00,000 / yr", "₹1,00,000", "₹11,25,000", "₹938 / hr"],
        ["₹15,00,000 / yr", "₹1,50,000", "₹20,62,500", "₹1,719 / hr"],
        ["₹25,00,000 / yr", "₹2,50,000", "₹34,37,500", "₹2,865 / hr"],
      ],
    },
    faqs: [
      {
        q: "Should freelancers charge upfront deposits?",
        a: "Yes. Standard practice is 50% upfront to book the project slot and 50% on final watermark-free delivery.",
      },
    ],
    relatedCalculatorSlug: "freelance-rate-calculator",
    relatedCalculatorLabel: "Calculate Your Minimum Hourly Rate",
  },
  {
    slug: "emergency-fund-blueprint",
    title: "The 6-Month Emergency Fund Blueprint: Where to Keep It Safely",
    category: "Investing",
    readTime: "4 min read",
    seoTitle: "6-Month Emergency Fund Guide — Savings vs Sweep-In FD vs Liquid Fund | RupeeMetric",
    seoDescription:
      "Learn how to size your emergency fund and split it across savings accounts, sweep-in FDs, and Liquid Mutual Funds for instant safety and solid returns.",
    intro:
      "Before starting aggressive equity SIPs or upgrading your car, every earner needs a dedicated emergency buffer. Without one, a sudden hospital bill, laptop breakdown, or dry client month forces you to redeem stocks at a loss or swipe a 36% APR credit card.",
    keyTakeaway:
      "Salaried professionals need 6 months of essential survival expenses; freelancers and creators with variable income should build 9 to 12 months.",
    sections: [
      {
        heading: "1. Calculate Essential Monthly Expenses (Not Full Income)",
        body: "Only count non-negotiable costs: rent, groceries, utilities, existing loan EMIs, insurance premiums, and school fees. Leave out dining, shopping, and travel.",
      },
      {
        heading: "2. The 20 / 40 / 40 Liquidity Split",
        body: "Never keep 100% of your emergency fund in equity or locked tax-saver FDs. Split it across three safe buckets:",
        points: [
          "20% in a separate Bank Savings Account (instant 24/7 UPI & ATM access).",
          "40% in an Auto-Sweep Fixed Deposit (earns FD rates with zero penalty friction).",
          "40% in an Instant-Redemption Liquid Mutual Fund (up to ₹50,000/day instant payout, rest T+1).",
        ],
      },
    ],
    table: {
      caption: "Where to Park Your Emergency Fund Compared",
      headers: ["Instrument", "Typical Yield", "Access Speed", "Ideal Share"],
      rows: [
        ["Savings Account", "2.7% – 6.0% p.a.", "Instant (UPI/ATM)", "20%"],
        ["Auto-Sweep Bank FD", "6.5% – 7.2% p.a.", "Instant", "40%"],
        ["Liquid Mutual Fund", "6.5% – 7.1% p.a.", "Instant (up to ₹50k) / T+1", "40%"],
      ],
    },
    faqs: [
      {
        q: "Can I use a credit card instead of an emergency fund?",
        a: "No. Credit cards are helpful short-term payment rails, not savings. If you cannot pay the full statement in 30 days, credit card interest crosses 36%–42% per year.",
      },
    ],
    relatedCalculatorSlug: "fd-calculator",
    relatedCalculatorLabel: "Calculate Your FD Emergency Buffer",
  },
  {
    slug: "gst-invoicing-basics-creators-freelancers",
    title: "GST Basics for Indian Freelancers, Agencies & YouTubers",
    category: "Business & Tax",
    readTime: "5 min read",
    seoTitle: "GST Guide for Freelancers & YouTubers — ₹20L Limit, 18% Rate & LUT | RupeeMetric",
    seoDescription:
      "Clear guide to the ₹20 Lakh GST threshold, 18% service invoicing, and 0% GST export LUT rules for Google AdSense and international clients.",
    intro:
      "Whether you earn from brand sponsorships, editing retainers, consulting, or Google AdSense, crossing the GST threshold without registering can trigger steep penalties. Here is the clean, plain-English overview every Indian freelancer and creator should know.",
    keyTakeaway:
      "Indian service providers must register for GST above ₹20 Lakh annual turnover — and can charge 0% GST on AdSense and foreign client income by filing a free LUT online.",
    sections: [
      {
        heading: "1. When Is GST Registration Mandatory?",
        body: "For most Indian states, service providers must register once total aggregate turnover crosses ₹20 Lakh in a financial year (₹10 Lakh in special category states). Total turnover includes both domestic brand deals and international/AdSense receipts.",
      },
      {
        heading: "2. 0% GST on Google AdSense & Foreign Clients (LUT)",
        body: "Payments received in convertible foreign exchange from abroad (such as Google AdSense Singapore/US or US freelance clients) qualify as Export of Services — which is zero-rated (0% GST). File a free Letter of Undertaking (LUT) on the GST portal at the start of every financial year.",
      },
      {
        heading: "3. Always Clarify Inclusive vs Exclusive Quotes",
        body: "On domestic Indian brand deals, 18% GST applies. If you quote ₹50,000 'all-inclusive', ₹7,627 goes to GST and you only keep ₹42,373. Always write '₹50,000 + 18% GST as applicable' on contracts and invoices.",
      },
    ],
    table: {
      caption: "GST Treatment by Income Type for Creators & Freelancers",
      headers: ["Income Source", "GST Rate", "Notes"],
      rows: [
        ["Indian Brand Sponsorship", "18% (9% CGST + 9% SGST or 18% IGST)", "Charge extra on invoice"],
        ["Google AdSense (Foreign Entity)", "0% (Export of Services)", "File free annual LUT"],
        ["US/UK/EU Freelance Client", "0% (Zero-Rated Export)", "Receive payment in forex with FIRC"],
      ],
    },
    faqs: [
      {
        q: "How do I extract GST from an inclusive invoice amount?",
        a: "Divide the total invoice value by 1.18 (for 18% GST) to get the base value. The difference between total and base is the GST amount.",
      },
    ],
    relatedCalculatorSlug: "gst-vat-calculator",
    relatedCalculatorLabel: "Calculate Inclusive & Exclusive GST",
  },
  // === 4 NEW HIGH-DEMAND ADSENSE-GRADE GUIDES ===
  {
    slug: "post-office-schemes-guide-2026",
    title: "Post Office Saving Schemes Guide 2026: FD, RD, MIS, PPF, SSY & SCSS",
    category: "Investing",
    readTime: "7 min read",
    seoTitle: "Post Office Schemes 2026 — Latest Interest Rates (FD, RD, MIS, PPF, SSY, SCSS) | RupeeMetric",
    seoDescription:
      "Compare all major Indian Post Office small savings schemes in 2026 across interest rates, lock-in period, minimum deposit, and tax benefits.",
    intro:
      "Government-backed India Post savings schemes remain one of the safest fixed-income options for Indian families, retirees, and conservative savers. Because every rupee carries sovereign backing, there is zero bank-default risk — and several schemes beat private bank FD rates.",
    keyTakeaway:
      "For guaranteed monthly income pick MIS (7.4%); for senior citizens pick SCSS (8.2%); for tax-free daughter education corpus pick SSY (8.2%); and for tax-free 15-year wealth pick PPF (7.1%).",
    sections: [
      {
        heading: "1. Post Office Time Deposit (FD) — 1 to 5 Years",
        body: "Works just like a bank Fixed Deposit with quarterly compounding. The 5-year Post Office Time Deposit (TD) offers roughly 7.5% p.a. and qualifies for Section 80C deduction under the Old Tax Regime.",
      },
      {
        heading: "2. Post Office RD & MIS for Monthly Habits & Income",
        body: "Post Office Recurring Deposit (RD) lets you deposit every month for 5 years at 6.7% p.a. compounded quarterly. Post Office Monthly Income Scheme (MIS) flips that around: deposit up to ₹9 Lakh (single) or ₹15 Lakh (joint) at 7.4% p.a. and receive a guaranteed monthly payout.",
      },
      {
        heading: "3. Tax-Free EEE Champions: PPF & Sukanya Samriddhi (SSY)",
        body: "Both Public Provident Fund (7.1%) and Sukanya Samriddhi Yojana (8.2%) enjoy Exempt-Exempt-Exempt (EEE) status — your yearly deposit, earned interest, and final maturity amount are all completely tax-free under the Old Regime rules, and interest remains tax-free under the New Regime as well.",
      },
      {
        heading: "4. Senior Citizen Savings Scheme (SCSS) — 8.2% Quarterly Payout",
        body: "Open to residents aged 60+ (or 55+ retiring early under specified conditions), SCSS allows deposits up to ₹30 Lakh for 5 years (extendable by 3 years) with guaranteed interest credited every quarter.",
      },
    ],
    table: {
      caption: "India Post Small Savings Schemes Overview (2026 Benchmark Rates)",
      headers: ["Scheme", "Interest Rate", "Tenure / Lock-In", "Max Limit", "Tax Status"],
      rows: [
        ["5-Year Time Deposit (FD)", "7.5% p.a.", "5 Years", "No Limit", "80C (Old) / Interest taxable"],
        ["Recurring Deposit (RD)", "6.7% p.a.", "5 Years", "No Limit", "Interest taxable"],
        ["Monthly Income Scheme (MIS)", "7.4% p.a.", "5 Years", "₹9L Single / ₹15L Joint", "Interest taxable"],
        ["PPF", "7.1% p.a.", "15 Years", "₹1.5L / year", "100% Tax-Free (EEE)"],
        ["Sukanya Samriddhi (SSY)", "8.2% p.a.", "21 Years", "₹1.5L / year", "100% Tax-Free (EEE)"],
        ["Senior Citizen (SCSS)", "8.2% p.a.", "5 Years", "₹30 Lakh", "Interest taxable (TDS rules)"],
      ],
    },
    faqs: [
      {
        q: "Are Post Office schemes safer than bank FDs?",
        a: "Yes. Bank FDs are insured up to ₹5 Lakh per bank per depositor by DICGC, whereas Post Office small savings schemes carry a 100% sovereign guarantee from the Government of India.",
      },
    ],
    relatedCalculatorSlug: "post-office-fd-calculator",
    relatedCalculatorLabel: "Open Post Office FD Calculator",
  },
  {
    slug: "mutual-fund-taxation-india",
    title: "Mutual Fund Taxation in India: LTCG 12.5% & STCG 20% Explained",
    category: "Business & Tax",
    readTime: "6 min read",
    seoTitle: "Mutual Fund Taxation India 2026 — LTCG 12.5%, STCG 20% & ₹1.25L Exemption | RupeeMetric",
    seoDescription:
      "Simple guide to how equity, index, hybrid, and debt mutual funds are taxed in India, including the ₹1.25 Lakh LTCG exemption and tax-loss harvesting.",
    intro:
      "Understanding mutual fund taxes helps you keep more of your hard-earned returns. You only pay tax when you actually redeem (sell) units — never on unrealized gains sitting in your portfolio.",
    keyTakeaway:
      "Equity mutual fund gains held over 12 months qualify for ₹1.25 Lakh tax-free profit every financial year, and gains above that are taxed at 12.5% LTCG.",
    sections: [
      {
        heading: "1. Equity Mutual Funds & Index Funds (≥65% Indian Equity)",
        body: "Holding period determines whether your gain is short-term or long-term:",
        points: [
          "STCG (Held ≤ 12 months): Flat 20% tax on gains.",
          "LTCG (Held > 12 months): First ₹1.25 Lakh gain per financial year is 0% tax; excess taxed at 12.5%.",
          "Each monthly SIP installment has its own separate 12-month holding clock (FIFO rule).",
        ],
      },
      {
        heading: "2. Debt & Liquid Mutual Funds",
        body: "Debt mutual funds acquired after April 2023 are taxed at your applicable income tax slab rate regardless of holding period. However, unlike bank FDs, tax is deferred until the year you actually redeem.",
      },
      {
        heading: "3. Legal Tax-Saving Tip: Annual Tax-Gain Harvesting",
        body: "Every March, if you have equity units held over 12 months with unrealized gains under ₹1.25 Lakh, you can redeem and immediately re-buy the same fund. This resets your purchase price higher legally and saves up to ₹15,625 in future LTCG tax every single year.",
      },
    ],
    table: {
      caption: "Mutual Fund Capital Gains Tax Summary (India)",
      headers: ["Fund Category", "Short-Term Holding", "STCG Tax", "Long-Term Tax"],
      rows: [
        ["Equity / Index / ELSS", "≤ 12 Months", "20%", "12.5% above ₹1.25L/yr"],
        ["Debt / Liquid Funds", "Any Period", "Income Slab Rate", "Income Slab Rate"],
        ["Arbitrage Funds", "≤ 12 Months", "20%", "12.5% above ₹1.25L/yr"],
      ],
    },
    faqs: [
      {
        q: "Do I have to pay tax every year on my ongoing SIP?",
        a: "No. Mutual fund growth compounds tax-deferred. Tax applies only in the financial year when you sell/redeem units.",
      },
    ],
    relatedCalculatorSlug: "lumpsum-calculator",
    relatedCalculatorLabel: "Estimate Your Long-Term Fund Corpus",
  },
  {
    slug: "how-to-improve-cibil-score-750",
    title: "How to Reach a 750+ CIBIL Score Fast (Proven Checklist)",
    category: "Loans & Debt",
    readTime: "5 min read",
    seoTitle: "How to Improve CIBIL Score to 750+ Fast — 5 Proven Rules | RupeeMetric",
    seoDescription:
      "Learn how payment history, 30% credit utilization, and smart credit card habits help you cross 750+ CIBIL score and unlock lower home loan interest rates.",
    intro:
      "A 750+ CIBIL score is more than a vanity number — on a ₹50 Lakh, 20-year home loan, a 0.50% lower interest rate awarded to high-score borrowers saves over ₹3.7 Lakh in pure interest.",
    keyTakeaway:
      "On-time full bill payments (35% weight) and keeping credit card utilization below 30% (30% weight) drive roughly two-thirds of your entire CIBIL score.",
    sections: [
      {
        heading: "1. Never Miss a Due Date (Enable Full Autopay)",
        body: "Even a single 30-day late payment can drop your score by 60–90 points and stay on your credit report for 36 months. Set up auto-debit for at least the Total Amount Due.",
      },
      {
        heading: "2. Keep Credit Utilization Below 30% (Ideally Under 10%)",
        body: "If your credit card limit is ₹1,00,000 and you spend ₹80,000 before the statement date, bureaus see 80% utilization — even if you pay it off later. Pay down part of the balance before the bill generates to keep reported utilization low.",
      },
      {
        heading: "3. Avoid Applying for Multiple Loans/Cards Together",
        body: "Every new loan or credit card application triggers a hard inquiry. Space out new credit applications by at least 4–6 months.",
      },
      {
        heading: "4. Keep Your Oldest No-Fee Credit Card Active",
        body: "Closing your oldest card shortens your credit age and reduces your total available credit limit (raising utilization overnight). Put one small recurring subscription on it instead.",
      },
    ],
    table: {
      caption: "Impact of CIBIL Score on a ₹50 Lakh, 20-Year Home Loan",
      headers: ["CIBIL Score Range", "Typical Loan Rate", "Monthly EMI", "20-Yr Interest"],
      rows: [
        ["780 – 900 (Excellent)", "8.40% p.a.", "₹43,075", "₹53.38 Lakh"],
        ["740 – 779 (Good)", "8.65% p.a.", "₹43,868", "₹55.28 Lakh"],
        ["680 – 739 (Fair)", "9.10% p.a.", "₹45,308", "₹58.74 Lakh"],
      ],
    },
    faqs: [
      {
        q: "Does checking my own CIBIL score reduce it?",
        a: "No. Checking your own score is a 'soft inquiry' and has zero negative impact on your credit score.",
      },
    ],
    relatedCalculatorSlug: "emi-calculator",
    relatedCalculatorLabel: "Compare EMI at Different Interest Rates",
  },
  {
    slug: "home-loan-tax-benefits-india",
    title: "Home Loan Tax Benefits in India: Section 24(b), 80C & New Regime Rules",
    category: "Loans & Debt",
    readTime: "5 min read",
    seoTitle: "Home Loan Tax Benefits India 2026 — Section 24(b), 80C & Let-Out Property Rules | RupeeMetric",
    seoDescription:
      "Complete guide to claiming home loan principal and interest tax deductions under Old vs New Tax Regime in FY 2025-26.",
    intro:
      "One of the most common questions homebuyers ask is whether a home loan still saves income tax after the New Tax Regime became default. The answer depends on whether the property is self-occupied or rented out.",
    keyTakeaway:
      "Under the Old Regime, a self-occupied home loan gives up to ₹2 Lakh (interest) + ₹1.5 Lakh (principal) in deductions. Under the New Regime, interest deduction applies only to let-out (rented) property.",
    sections: [
      {
        heading: "1. Section 24(b) — Interest Deduction (Up to ₹2 Lakh)",
        body: "Under the Old Tax Regime, you can deduct up to ₹2,00,000 per year of home loan interest paid on a self-occupied property (provided construction completed within 5 years of taking the loan).",
      },
      {
        heading: "2. Section 80C — Principal Repayment (Up to ₹1.5 Lakh)",
        body: "Under the Old Regime, the principal portion of your EMI, plus stamp duty and registration fees paid in the year of purchase, qualify under Section 80C's overall ₹1.5 Lakh annual cap.",
      },
      {
        heading: "3. Joint Home Loan Doubles Family Deductions",
        body: "If you and your spouse are both co-owners and co-borrowers contributing to the EMI, each can independently claim up to ₹2 Lakh interest and ₹1.5 Lakh principal under the Old Regime — up to ₹7 Lakh combined.",
      },
    ],
    table: {
      caption: "Home Loan Deductions: Old vs New Tax Regime",
      headers: ["Tax Benefit", "Old Tax Regime", "New Tax Regime"],
      rows: [
        ["Interest — Self-Occupied (Sec 24b)", "Up to ₹2,00,000 / yr", "Not Allowed"],
        ["Principal Repayment (Sec 80C)", "Up to ₹1,50,000 / yr", "Not Allowed"],
        ["Interest — Rented Property (Sec 24b)", "Allowed against rental income", "Allowed up to rental income"],
      ],
    },
    faqs: [
      {
        q: "Should I take a home loan just to save income tax?",
        a: "Never. Paying ₹100 in bank interest to save ₹30 in tax is still a ₹70 net loss. Claim tax deductions as a bonus on a home you genuinely need.",
      },
    ],
    relatedCalculatorSlug: "sbi-home-loan-emi-calculator",
    relatedCalculatorLabel: "Check Your Home Loan EMI & Interest",
  },
];

export function getGuideBySlug(slug: string): FinanceGuide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
