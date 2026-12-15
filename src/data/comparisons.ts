export interface ComparisonRow {
  feature: string;
  optionA: string;
  optionB: string;
}

export interface ComparisonPage {
  slug: string;
  title: string;
  optionAName: string;
  optionBName: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  rows: ComparisonRow[];
  bestForA: string[];
  bestForB: string[];
  verdict: string;
  relatedCalculatorSlug: string;
}

export const COMPARISONS: ComparisonPage[] = [
  {
    slug: "sip-vs-fd",
    title: "SIP (Mutual Funds) vs Fixed Deposit (FD)",
    optionAName: "SIP (Equity Mutual Funds)",
    optionBName: "Fixed Deposit (FD)",
    category: "Investing",
    seoTitle: "SIP vs FD — Which Gives Better Returns & Tax Efficiency?",
    seoDescription:
      "Detailed comparison between Systematic Investment Plan (SIP) and Bank Fixed Deposit (FD) across returns, risk, liquidity, and taxation.",
    summary:
      "SIPs invest systematically in market-linked mutual funds for long-term wealth creation, while FDs offer guaranteed fixed returns with minimal risk.",
    rows: [
      { feature: "Expected Annual Return", optionA: "10% – 14% (Market-linked)", optionB: "6.5% – 7.75% (Fixed)" },
      { feature: "Risk Level", optionA: "Moderate to High (Short term)", optionB: "Very Low (Bank insured)" },
      { feature: "Inflation Protection", optionA: "Beats inflation over 5+ years", optionB: "Often barely matches inflation" },
      { feature: "Taxation", optionA: "LTCG 12.5% above ₹1.25L/yr", optionB: "Taxed at your income slab rate" },
      { feature: "Liquidity", optionA: "1–3 business days (except ELSS)", optionB: "Instant (with 0.5–1% penalty)" },
      { feature: "Minimum Investment", optionA: "₹500 / month", optionB: "₹1,000 – ₹10,000 lump sum" },
    ],
    bestForA: [
      "Long-term goals (5+ years) like retirement, home down payment, or wealth building",
      "Investors in the 20%–30% tax bracket seeking tax-efficient compounding",
      "Monthly salaried or creator income earners investing regularly",
    ],
    bestForB: [
      "Emergency funds and short-term goals under 2–3 years",
      "Retirees or conservative investors needing guaranteed capital safety",
    ],
    verdict:
      "Use FDs for your 6-month emergency fund and short-term goals, and use SIPs for any goal 5+ years away to beat inflation.",
    relatedCalculatorSlug: "sip-calculator",
  },
  {
    slug: "mutual-funds-vs-etfs",
    title: "Mutual Funds vs ETFs (Exchange-Traded Funds)",
    optionAName: "Mutual Funds",
    optionBName: "ETFs",
    category: "Investing",
    seoTitle: "Mutual Funds vs ETFs — Fees, Liquidity & Taxation Compared",
    seoDescription:
      "Compare Mutual Funds vs ETFs on expense ratios, trading flexibility, automatic SIPs, and long-term investor suitability.",
    summary:
      "Both pool investor money into diversified baskets of stocks or bonds, but differ in how they are bought, priced, and managed.",
    rows: [
      { feature: "How You Buy", optionA: "End-of-day NAV via fund house/app", optionB: "Real-time on stock exchange (Demat)" },
      { feature: "Expense Ratio", optionA: "0.2% – 1.5% (Index vs Active)", optionB: "0.03% – 0.25% (Usually lower)" },
      { feature: "Automated SIPs", optionA: "Built-in & seamless", optionB: "Requires broker-level SIP support" },
      { feature: "Minimum Investment", optionA: "₹100 – ₹500 (fractional units)", optionB: "Price of 1 whole unit/share" },
      { feature: "Intraday Trading", optionA: "Not available", optionB: "Available during market hours" },
    ],
    bestForA: [
      "Hands-off monthly SIP investors who don't want to track market prices",
      "Investors without a Demat/brokerage account",
    ],
    bestForB: [
      "Cost-conscious investors wanting ultra-low expense ratios",
      "Traders who want live intraday pricing and limit orders",
    ],
    verdict:
      "For automated monthly investing, index Mutual Funds are effortless. For lump-sum investing with the lowest fees, ETFs win.",
    relatedCalculatorSlug: "compound-interest-calculator",
  },
  {
    slug: "home-loan-vs-renting",
    title: "Buying with a Home Loan vs Renting & Investing",
    optionAName: "Buying (Home Loan)",
    optionBName: "Renting + Investing Difference",
    category: "Loans & Debt",
    seoTitle: "Home Loan vs Renting — Financial Math & 20-Year Comparison",
    seoDescription:
      "Should you buy a house on EMI or rent and invest the difference in SIPs? Compare EMI cost, appreciation, and opportunity cost.",
    summary:
      "Buying builds home equity and emotional stability, while renting keeps capital liquid and lets you invest the EMI-minus-rent surplus.",
    rows: [
      { feature: "Monthly Outflow", optionA: "High EMI (mostly interest early on)", optionB: "Lower rent (2–3% of property value)" },
      { feature: "Down Payment", optionA: "20% upfront + stamp duty/registration", optionB: "1–3 months refundable deposit" },
      { feature: "Wealth Driver", optionA: "Property appreciation (6–9% avg)", optionB: "Equity SIP compounding (11–13% avg)" },
      { feature: "Maintenance & Tax", optionA: "Owner pays repairs & property tax", optionB: "Landlord handles major repairs" },
      { feature: "Mobility", optionA: "Low (selling takes months)", optionB: "High (easy to relocate)" },
    ],
    bestForA: [
      "Families planning to live in the same city for 10+ years",
      "Buyers whose EMI is close to comparable rent (low price-to-rent ratio)",
    ],
    bestForB: [
      "Young professionals or creators who may relocate within 5 years",
      "Cities where rental yield is under 3% and property prices are stretched",
    ],
    verdict:
      "If you'll stay <7 years or rent is under 3% of property price, renting + investing the surplus in SIPs usually wins mathematically.",
    relatedCalculatorSlug: "emi-calculator",
  },
  {
    slug: "old-vs-new-tax-regime",
    title: "Old Tax Regime vs New Tax Regime (India)",
    optionAName: "New Tax Regime (Default)",
    optionBName: "Old Tax Regime",
    category: "Business & Tax",
    seoTitle: "Old vs New Tax Regime — Slabs, Deductions & Which Saves More",
    seoDescription:
      "Compare India's Old vs New Income Tax Regime across tax slabs, Section 80C/80D deductions, HRA, and standard deduction.",
    summary:
      "The New Regime offers lower slab rates with minimal paperwork, while the Old Regime rewards heavy tax-saving investments and home loan deductions.",
    rows: [
      { feature: "Tax Slab Rates", optionA: "Lower, wider slabs", optionB: "Higher rates (20% & 30% kick in early)" },
      { feature: "Section 80C (₹1.5L) & 80D", optionA: "Not allowed", optionB: "Allowed" },
      { feature: "HRA & Home Loan Interest", optionA: "Not allowed", optionB: "Allowed (up to ₹2L on self-occupied)" },
      { feature: "Standard Deduction", optionA: "₹75,000 (Salaried)", optionB: "₹50,000 (Salaried)" },
      { feature: "Paperwork / Proofs", optionA: "Almost zero", optionB: "Requires investment & rent receipts" },
    ],
    bestForA: [
      "Freelancers, creators, and salaried earners with deductions under ₹3.5–4 Lakh",
      "Anyone wanting simple tax filing without locking money in 80C products",
    ],
    bestForB: [
      "Homeowners paying ₹2L+ interest + full 80C + 80D + high HRA",
    ],
    verdict:
      "For most earners without a big home loan and HRA, the New Tax Regime saves more tax with zero lock-ins.",
    relatedCalculatorSlug: "gst-vat-calculator",
  },
  {
    slug: "freelance-vs-full-time-salary",
    title: "Freelancing / Creator Income vs Full-Time Salary",
    optionAName: "Freelancing / Consulting",
    optionBName: "Full-Time Salaried Job",
    category: "Creator & Career",
    seoTitle: "Freelancing vs Full-Time Salary — True Hourly Rate & Tax Math",
    seoDescription:
      "Compare freelance consulting income vs full-time employment after accounting for unpaid leave, health insurance, taxes, and upside.",
    summary:
      "A ₹15L freelance income is not equal to a ₹15L salary — freelancers must price in benefits, downtime, and business expenses, but enjoy uncapped upside.",
    rows: [
      { feature: "Income Predictability", optionA: "Variable (feast or famine)", optionB: "Fixed monthly paycheck" },
      { feature: "Earning Ceiling", optionA: "Uncapped (multiple clients/retainers)", optionB: "Capped by annual appraisals" },
      { feature: "Benefits & Paid Leave", optionA: "None (must price into hourly rate)", optionB: "PF, health insurance, paid PTO" },
      { feature: "Tax Deductions", optionA: "Can deduct laptop, software, rent, gear", optionB: "Limited to standard deduction" },
    ],
    bestForA: [
      "Skilled specialists, video editors, developers, and creators with client pipelines",
    ],
    bestForB: [
      "Early-career professionals building savings and emergency cushions",
    ],
    verdict:
      "When transitioning to freelance, set your rate at least 1.4x–1.6x your equivalent salaried hourly pay to cover downtime and benefits.",
    relatedCalculatorSlug: "freelance-rate-calculator",
  },
  {
    slug: "index-funds-vs-active-funds",
    title: "Index Funds vs Actively Managed Mutual Funds",
    optionAName: "Index Funds (Passive)",
    optionBName: "Active Mutual Funds",
    category: "Investing",
    seoTitle: "Index Funds vs Active Mutual Funds — Fees & Long-Term Performance",
    seoDescription:
      "Compare passive index funds (Nifty 50 / S&P 500) against actively managed mutual funds on fees, manager risk, and 10-year returns.",
    summary:
      "Index funds simply mirror a market benchmark at rock-bottom cost, while active funds charge higher fees hoping to beat the index.",
    rows: [
      { feature: "Expense Ratio", optionA: "0.05% – 0.25%", optionB: "0.60% – 1.80%" },
      { feature: "Manager Risk", optionA: "Zero (rules-based)", optionB: "High (depends on fund manager calls)" },
      { feature: "10-Year Outperformance", optionA: "Matches market 100% of the time", optionB: "70%+ fail to beat index after fees" },
      { feature: "Simplicity", optionA: "Buy & forget for decades", optionB: "Requires periodic performance review" },
    ],
    bestForA: [
      "Long-term core portfolio (Nifty 50, S&P 500, Total Market)",
    ],
    bestForB: [
      "Targeted small-cap or niche sectors where inefficiency still exists",
    ],
    verdict:
      "Make low-cost Index Funds 70–80% of your core portfolio; only use active funds selectively in small/mid-cap buckets.",
    relatedCalculatorSlug: "sip-calculator",
  },
  {
    slug: "personal-loan-vs-credit-card-emi",
    title: "Personal Loan vs Credit Card EMI",
    optionAName: "Personal Loan",
    optionBName: "Credit Card EMI",
    category: "Loans & Debt",
    seoTitle: "Personal Loan vs Credit Card EMI — Interest Rates & Hidden Fees",
    seoDescription:
      "Compare Personal Loans vs Credit Card EMIs across interest rates, GST on interest, processing fees, and credit score impact.",
    summary:
      "Both are unsecured borrowing options, but their interest costs and impact on your credit utilization ratio differ sharply.",
    rows: [
      { feature: "Typical Interest Rate", optionA: "10.5% – 16% p.a.", optionB: "14% – 24% p.a. (+ 18% GST on interest)" },
      { feature: "Credit Limit Impact", optionA: "Does not block card limit", optionB: "Blocks credit limit until paid off" },
      { feature: "Approval Speed", optionA: "1–3 days (pre-approved faster)", optionB: "Instant at checkout" },
      { feature: "Best Tenure", optionA: "12 to 60 months", optionB: "3 to 12 months (No-Cost EMI offers)" },
    ],
    bestForA: [
      "Larger expenses over ₹1 Lakh needing 1–4 years to repay",
    ],
    bestForB: [
      "True 3–6 month No-Cost EMI purchases where merchant absorbs interest",
    ],
    verdict:
      "Only use Credit Card EMI for genuine No-Cost offers under 6 months; for anything larger or longer, a Personal Loan is far cheaper.",
    relatedCalculatorSlug: "emi-calculator",
  },
  {
    slug: "roth-ira-vs-401k",
    title: "Roth IRA vs 401(k) — Retirement Accounts Compared",
    optionAName: "Roth IRA",
    optionBName: "Traditional 401(k)",
    category: "Investing",
    seoTitle: "Roth IRA vs 401(k) — Tax Rules, Contribution Limits & Strategy",
    seoDescription:
      "Compare Roth IRA vs 401(k) on upfront vs retirement tax treatment, employer match, contribution limits, and withdrawal flexibility.",
    summary:
      "401(k)s offer employer matching and higher contribution limits with pre-tax savings, while Roth IRAs grow 100% tax-free for retirement.",
    rows: [
      { feature: "Tax Advantage", optionA: "Tax-free withdrawals in retirement", optionB: "Upfront tax deduction now" },
      { feature: "Employer Match", optionA: "None (individual account)", optionB: "Often 3% – 6% free employer match" },
      { feature: "Investment Choices", optionA: "Almost any stock, ETF, or fund", optionB: "Limited to employer plan menu" },
      { feature: "Early Withdrawal", optionA: "Contributions withdrawable anytime", optionB: "10% penalty + tax before 59½" },
    ],
    bestForA: [
      "Young earners expecting to be in a higher tax bracket later in life",
    ],
    bestForB: [
      "Employees whose company offers a 401(k) match (free 100% return)",
    ],
    verdict:
      "Contribute to your 401(k) up to the full employer match first, then max out a Roth IRA, then return to the 401(k).",
    relatedCalculatorSlug: "compound-interest-calculator",
  },
];

export function getComparisonBySlug(slug: string): ComparisonPage | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
