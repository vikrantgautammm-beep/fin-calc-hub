export interface CalculatorFAQ {
  q: string;
  a: string;
}

export interface CalculatorMeta {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Investing" | "Loans & Debt" | "Business & Tax" | "Creator & Career";
  description: string;
  seoTitle: string;
  seoDescription: string;
  badge: string;
  formulaSummary: string;
  faqs: CalculatorFAQ[];
  calcMode?:
    | "fd"
    | "emi"
    | "rd"
    | "mis"
    | "ppf"
    | "ssy"
    | "scss";
  defaultRate?: number;
  defaultAmount?: number;
  defaultYears?: number;
  bankSlug?: string;
}

export const CALCULATORS: CalculatorMeta[] = [
  {
    slug: "sip-calculator",
    title: "SIP & Mutual Fund Return Calculator",
    shortTitle: "SIP Calculator",
    category: "Investing",
    badge: "Most Popular",
    description:
      "Calculate your Systematic Investment Plan (SIP) wealth gain, total invested amount, and year-by-year compounding growth.",
    seoTitle: "SIP Calculator — Mutual Fund Return & Wealth Estimator | RupeeMetric",
    seoDescription:
      "Free SIP calculator to estimate mutual fund returns, total investment, and inflation-adjusted wealth with year-by-year breakdown.",
    formulaSummary:
      "FV = P × [((1 + r)^n - 1) / r] × (1 + r), where P is monthly SIP, r is monthly return rate, and n is total months.",
    faqs: [
      {
        q: "How is SIP return calculated?",
        a: "SIP returns use the future value of an annuity formula where each monthly installment compounds for the remaining tenure at the expected monthly rate of return.",
      },
      {
        q: "What is a realistic annual return rate for equity SIPs?",
        a: "Historically, diversified equity mutual funds and index funds have delivered 10% to 14% annualized returns over 10+ year horizons, though returns are market-linked.",
      },
      {
        q: "Can I start a SIP with ₹500 or $50 per month?",
        a: "Yes. Most mutual fund platforms allow starting a SIP with as little as ₹500/month in India or $10–$50/month globally.",
      },
    ],
  },
  {
    slug: "emi-calculator",
    title: "Loan & Mortgage EMI Calculator",
    shortTitle: "EMI Calculator",
    category: "Loans & Debt",
    badge: "High Demand",
    description:
      "Compute exact monthly EMI, total interest payable, and principal-to-interest ratio for home, car, or personal loans.",
    seoTitle: "Loan EMI Calculator — Home, Car & Personal Loan Monthly Payment",
    seoDescription:
      "Calculate your monthly loan EMI, total interest cost, and total repayment amount instantly for home, auto, or personal loans.",
    formulaSummary:
      "EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1], where P is principal, r is monthly interest rate, and n is loan tenure in months.",
    faqs: [
      {
        q: "How can I reduce my loan EMI or total interest?",
        a: "Making one extra EMI prepayment per year or choosing a shorter tenure significantly cuts total interest paid over the life of the loan.",
      },
      {
        q: "Does a longer loan tenure lower my EMI?",
        a: "Yes, a longer tenure lowers your monthly EMI, but it increases the total interest you pay to the lender.",
      },
    ],
  },
  {
    slug: "compound-interest-calculator",
    title: "Compound Interest & Wealth Growth Calculator",
    shortTitle: "Compound Interest",
    category: "Investing",
    badge: "Global RPM",
    description:
      "Model how an initial lump sum plus regular monthly contributions compound over years across any currency.",
    seoTitle: "Compound Interest Calculator — Daily, Monthly & Annual Compounding",
    seoDescription:
      "Free global compound interest calculator with monthly contributions, currency toggle (USD/INR/EUR/GBP), and growth breakdown.",
    formulaSummary:
      "A = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) - 1) / (r/n)]",
    faqs: [
      {
        q: "Why does compounding frequency matter?",
        a: "More frequent compounding (monthly vs. annually) earns interest on previously earned interest sooner, slightly increasing your effective annual yield (APY).",
      },
      {
        q: "What is the Rule of 72?",
        a: "Divide 72 by your annual return rate to estimate how many years it takes to double your money. At 12%, money doubles in roughly 6 years.",
      },
    ],
  },
  {
    slug: "freelance-rate-calculator",
    title: "Freelance & Creator Hourly Rate Calculator",
    shortTitle: "Freelance Rate",
    category: "Creator & Career",
    badge: "Creators",
    description:
      "Find out what hourly or project rate you must charge to hit your target annual income after taxes, expenses, and unpaid time off.",
    seoTitle: "Freelance Hourly Rate Calculator — Set Profitable Client Rates",
    seoDescription:
      "Calculate your ideal freelance hourly rate and day rate factoring in billable hours, business expenses, and tax buffer.",
    formulaSummary:
      "Hourly Rate = (Target Net Income + Annual Expenses) / ((1 - Tax Rate) × Billable Weeks × Billable Hours/Week)",
    faqs: [
      {
        q: "How many billable hours should a freelancer assume per week?",
        a: "Most full-time freelancers bill 25 to 30 hours per week; the rest goes to marketing, client calls, admin, and invoicing.",
      },
      {
        q: "Should I charge hourly or per project?",
        a: "Use your calculated hourly rate as a baseline floor, then quote fixed project prices for experienced deliverables.",
      },
    ],
  },
  {
    slug: "profit-margin-calculator",
    title: "Business Profit Margin & Markup Calculator",
    shortTitle: "Profit Margin",
    category: "Business & Tax",
    badge: "Business",
    description:
      "Instantly calculate gross profit, net profit margin %, markup %, and break-even revenue for products or agency services.",
    seoTitle: "Profit Margin & Markup Calculator — Gross & Net Margin Tool",
    seoDescription:
      "Calculate profit margin percentage, markup percentage, and net profit per unit or project in seconds.",
    formulaSummary:
      "Profit Margin % = ((Revenue - Cost) / Revenue) × 100 | Markup % = ((Revenue - Cost) / Cost) × 100",
    faqs: [
      {
        q: "What is the difference between Profit Margin and Markup?",
        a: "Margin is profit divided by selling price (revenue), while Markup is profit divided by cost. A 50% markup equals a 33.3% profit margin.",
      },
    ],
  },
  {
    slug: "gst-vat-calculator",
    title: "GST & VAT Tax Calculator (Inclusive / Exclusive)",
    shortTitle: "GST / VAT Tax",
    category: "Business & Tax",
    badge: "Daily Use",
    description:
      "Add or remove GST/VAT (5%, 12%, 18%, 28%, or custom %) from any invoice amount with exact CGST/SGST split.",
    seoTitle: "GST & VAT Calculator — Add or Remove Tax from Invoice Amount",
    seoDescription:
      "Free GST and VAT calculator to compute tax-inclusive and tax-exclusive amounts, CGST/SGST split, and net invoice totals.",
    formulaSummary:
      "Add Tax: Total = Amount × (1 + Rate/100) | Remove Tax: Base = Total / (1 + Rate/100)",
    faqs: [
      {
        q: "How do I extract GST from a GST-inclusive price?",
        a: "Divide the total inclusive price by (1 + GST Rate / 100) to get the base price. The difference is the GST amount.",
      },
    ],
  },
  {
    slug: "salary-to-hourly-calculator",
    title: "Salary to Hourly & Monthly Paycheck Converter",
    shortTitle: "Salary Converter",
    category: "Creator & Career",
    badge: "Career",
    description:
      "Convert any annual salary into equivalent monthly, bi-weekly, weekly, daily, and hourly pay — adjusted for working hours and holidays.",
    seoTitle: "Salary to Hourly Calculator — Annual to Monthly & Daily Pay",
    seoDescription:
      "Convert annual salary to hourly, daily, weekly, and monthly pay instantly with customizable work hours per week.",
    formulaSummary:
      "Hourly Pay = Annual Salary / (Hours per Week × Weeks per Year)",
    faqs: [
      {
        q: "How many working hours are in a standard year?",
        a: "A standard 40-hour work week across 52 weeks equals 2,080 working hours per year.",
      },
    ],
  },
  {
    slug: "youtube-earnings-calculator",
    title: "YouTube AdSense & Sponsorship Revenue Calculator",
    shortTitle: "YT Revenue",
    category: "Creator & Career",
    badge: "Creators",
    description:
      "Estimate monthly and yearly YouTube AdSense earnings from daily views and RPM, plus potential brand sponsorship revenue.",
    seoTitle: "YouTube Money Calculator — Estimate AdSense RPM & Monthly Earnings",
    seoDescription:
      "Calculate estimated YouTube earnings based on daily views, niche RPM, and monthly sponsorship deals.",
    formulaSummary:
      "Monthly AdSense = (Daily Views × 30 / 1,000) × RPM",
    faqs: [
      {
        q: "What is the difference between CPM and RPM on YouTube?",
        a: "CPM is what advertisers pay per 1,000 ad impressions. RPM is what you actually earn per 1,000 total video views after YouTube's 45% revenue share.",
      },
    ],
  },
  {
    slug: "income-tax-calculator",
    title: "India Income Tax Calculator (New vs Old Regime)",
    shortTitle: "Income Tax",
    category: "Business & Tax",
    badge: "FY 25-26",
    description:
      "Compare your exact tax liability and monthly in-hand salary under India's New Tax Regime vs Old Tax Regime.",
    seoTitle: "Income Tax Calculator India — New vs Old Regime In-Hand Salary | RupeeMetric",
    seoDescription:
      "Calculate income tax, 87A rebate, 4% cess, and monthly in-hand take-home pay under New vs Old Tax Regime.",
    formulaSummary:
      "New Regime: ₹75,000 Standard Deduction + 0% up to ₹12L taxable (87A rebate) | Old Regime: ₹50,000 Std Deduction + 80C up to ₹1.5L",
    faqs: [
      {
        q: "Is income up to ₹12 Lakh tax-free in the New Regime?",
        a: "Yes, for salaried individuals, after the ₹75,000 standard deduction, income up to ₹12.75 Lakh has zero tax due to Section 87A rebate.",
      },
      {
        q: "When is the Old Tax Regime still better?",
        a: "Only if you claim large deductions (HRA + ₹2L Home Loan Interest + ₹1.5L 80C + 80D) totaling ₹4 Lakh or more.",
      },
    ],
  },
  {
    slug: "fd-calculator",
    title: "Fixed Deposit (FD) Maturity & Interest Calculator",
    shortTitle: "FD Calculator",
    category: "Investing",
    badge: "Safe Returns",
    description:
      "Calculate exact Fixed Deposit maturity value and quarterly compounded interest earned across any bank tenure.",
    seoTitle: "FD Calculator — Bank Fixed Deposit Maturity & Interest Estimator | RupeeMetric",
    seoDescription:
      "Free Fixed Deposit (FD) calculator using quarterly compounding to compute maturity amount and total interest earned.",
    formulaSummary: "Maturity = P × (1 + r / 4)^(4 × t), compounded quarterly.",
    faqs: [
      {
        q: "How do Indian banks compound Fixed Deposit interest?",
        a: "Most Indian banks (SBI, HDFC, ICICI, Axis) compound Fixed Deposit interest quarterly (4 times a year).",
      },
    ],
  },
  {
    slug: "lumpsum-calculator",
    title: "Lump Sum Mutual Fund Return Calculator",
    shortTitle: "Lump Sum",
    category: "Investing",
    badge: "Wealth",
    description:
      "Project how a one-time lump sum investment compounds over 1 to 30 years at your expected annual return rate.",
    seoTitle: "Lump Sum Calculator — One-Time Mutual Fund Return Estimator | RupeeMetric",
    seoDescription:
      "Calculate future value and wealth gain on a one-time lump sum investment in mutual funds or index funds.",
    formulaSummary: "FV = P × (1 + r)^t, where P is one-time investment and t is years.",
    faqs: [
      {
        q: "Lump Sum vs SIP: which is better?",
        a: "Lump sum works well when investing a windfall over 7+ years, while SIPs reduce timing risk for monthly income earners.",
      },
    ],
  },
  {
    slug: "loan-prepayment-calculator",
    title: "Home Loan Prepayment & Interest Savings Calculator",
    shortTitle: "Loan Prepayment",
    category: "Loans & Debt",
    badge: "Save Lakhs",
    description:
      "See how paying just a little extra every month slashes years off your home loan and saves lakhs in bank interest.",
    seoTitle: "Loan Prepayment Calculator — Save Interest & Reduce Tenure | RupeeMetric",
    seoDescription:
      "Calculate exact interest saved and months shaved off your home or personal loan by making extra monthly prepayments.",
    formulaSummary:
      "Simulated month-by-month amortization with extra principal payment applied directly to reduce balance.",
    faqs: [
      {
        q: "Is there a penalty for floating-rate home loan prepayment in India?",
        a: "No. RBI rules prohibit banks and HFCs from charging prepayment penalties on floating-rate home loans for individual borrowers.",
      },
    ],
  },
  // === 9 Dedicated Bank & Post Office FD Calculators ===
  ...[
    { slug: "axis", name: "Axis Bank", rate: 7.2 },
    { slug: "sbi", name: "SBI", rate: 7.0 },
    { slug: "hdfc", name: "HDFC Bank", rate: 7.25 },
    { slug: "icici", name: "ICICI Bank", rate: 7.25 },
    { slug: "kotak", name: "Kotak Mahindra Bank", rate: 7.4 },
    { slug: "pnb", name: "PNB", rate: 7.25 },
    { slug: "bob", name: "Bank of Baroda", rate: 7.15 },
    { slug: "canara", name: "Canara Bank", rate: 7.25 },
    { slug: "post-office", name: "Post Office TD", rate: 7.5 },
  ].map((b) => ({
    slug: `${b.slug}-fd-calculator`,
    title: `${b.name} FD Calculator (2026 Interest Rates & Maturity)`,
    shortTitle: `${b.name} FD`,
    category: "Investing" as const,
    badge: `${b.rate}% p.a.`,
    calcMode: "fd" as const,
    defaultRate: b.rate,
    defaultAmount: 100000,
    defaultYears: 5,
    bankSlug: b.slug,
    description: `Calculate exact ${b.name} Fixed Deposit maturity amount and quarterly compounded interest at ${b.rate}% p.a.`,
    seoTitle: `${b.name} FD Calculator (2026): Check ${b.rate}% Interest & Maturity | RupeeMetric`,
    seoDescription: `Free ${b.name} FD Calculator with ${b.rate}% p.a. benchmark rate. Compute exact Fixed Deposit maturity value and interest earned for 1 to 10 years.`,
    formulaSummary: `Maturity = P × (1 + ${b.rate}/400)^(4 × t), compounded quarterly.`,
    faqs: [
      {
        q: `What is the current ${b.name} FD interest rate in 2026?`,
        a: `This calculator defaults to ${b.name}'s ${b.rate}% p.a. benchmark general FD rate. You can adjust the slider to match senior citizen rates or special tenure schemes.`,
      },
      {
        q: `How much interest will ₹1 Lakh earn in ${b.name} FD for 5 years?`,
        a: `At ${b.rate}% p.a. compounded quarterly, ₹1,00,000 matures to ₹${Math.round(100000 * Math.pow(1 + b.rate / 400, 20)).toLocaleString("en-IN")} in 5 years.`,
      },
    ],
  })),
  // === 5 Post Office Savings Scheme Calculators ===
  {
    slug: "post-office-rd-calculator",
    title: "Post Office RD Calculator (Recurring Deposit 2026)",
    shortTitle: "Post Office RD",
    category: "Investing",
    badge: "6.7% Govt",
    calcMode: "rd",
    defaultRate: 6.7,
    defaultAmount: 5000,
    defaultYears: 5,
    description: "Calculate exact 5-year Post Office Recurring Deposit (RD) maturity amount and quarterly compounded interest at 6.7% p.a.",
    seoTitle: "Post Office RD Calculator (2026): 6.7% Interest & 5-Year Maturity | RupeeMetric",
    seoDescription: "Calculate Post Office Recurring Deposit maturity value and total interest at the official 6.7% p.a. quarterly compounded rate.",
    formulaSummary: "Quarterly compounding applied to each monthly installment over 5 years (60 months).",
    faqs: [
      {
        q: "What is the Post Office RD interest rate in 2026?",
        a: "Post Office Recurring Deposit offers 6.7% p.a. compounded quarterly, backed by the Government of India.",
      },
    ],
  },
  {
    slug: "post-office-mis-calculator",
    title: "Post Office MIS Calculator (Monthly Income Scheme 2026)",
    shortTitle: "Post Office MIS",
    category: "Investing",
    badge: "7.4% Govt",
    calcMode: "mis",
    defaultRate: 7.4,
    defaultAmount: 900000,
    defaultYears: 5,
    description: "Calculate guaranteed monthly pension/payout from Post Office Monthly Income Scheme (POMIS) at 7.4% p.a.",
    seoTitle: "Post Office MIS Calculator (2026): Monthly Payout @ 7.4% p.a. | RupeeMetric",
    seoDescription: "Check exact monthly income and 5-year total interest from Post Office Monthly Income Scheme (single max ₹9L, joint max ₹15L).",
    formulaSummary: "Monthly Payout = (Deposit × Interest Rate / 100) / 12.",
    faqs: [
      {
        q: "How much monthly income do you get on ₹9 Lakh in Post Office MIS?",
        a: "At 7.4% p.a., the maximum single deposit of ₹9,00,000 pays ₹5,550 every month for 5 years.",
      },
    ],
  },
  {
    slug: "ppf-calculator",
    title: "PPF Calculator (Public Provident Fund 2026)",
    shortTitle: "PPF Calculator",
    category: "Investing",
    badge: "7.1% Tax-Free",
    calcMode: "ppf",
    defaultRate: 7.1,
    defaultAmount: 150000,
    defaultYears: 15,
    description: "Calculate tax-free 15-year PPF maturity corpus and yearly compounded interest at 7.1% p.a. (EEE exempt).",
    seoTitle: "PPF Calculator (2026): 15-Year Tax-Free Maturity @ 7.1% | RupeeMetric",
    seoDescription: "Free Public Provident Fund (PPF) calculator for 15-year maturity value, total deposit, and tax-free interest at 7.1% p.a.",
    formulaSummary: "Compounded annually over 15 years (max deposit ₹1.5 Lakh per financial year).",
    faqs: [
      {
        q: "How much does ₹1.5 Lakh/year grow to in PPF after 15 years?",
        a: "At 7.1% p.a., depositing ₹1,50,000 every year for 15 years (₹22.5L total) grows to ₹40,68,209 — 100% tax-free.",
      },
    ],
  },
  {
    slug: "ssy-calculator",
    title: "Sukanya Samriddhi Yojana (SSY) Calculator (2026)",
    shortTitle: "SSY Calculator",
    category: "Investing",
    badge: "8.2% Tax-Free",
    calcMode: "ppf",
    defaultRate: 8.2,
    defaultAmount: 100000,
    defaultYears: 21,
    description: "Estimate tax-free Sukanya Samriddhi Yojana maturity corpus at 8.2% p.a. for your daughter's education and future.",
    seoTitle: "SSY Calculator (2026): Sukanya Samriddhi Maturity @ 8.2% | RupeeMetric",
    seoDescription: "Calculate Sukanya Samriddhi Yojana (SSY) maturity amount and tax-free interest at the official 8.2% p.a. government rate.",
    formulaSummary: "Yearly compounding at 8.2% p.a. with EEE tax-free status.",
    faqs: [
      {
        q: "What is the SSY interest rate in 2026?",
        a: "Sukanya Samriddhi Yojana offers 8.2% p.a. compounded annually with 100% tax-free maturity proceeds.",
      },
    ],
  },
  {
    slug: "scss-calculator",
    title: "SCSS Calculator (Senior Citizen Savings Scheme 2026)",
    shortTitle: "SCSS Calculator",
    category: "Investing",
    badge: "8.2% Govt",
    calcMode: "scss",
    defaultRate: 8.2,
    defaultAmount: 1500000,
    defaultYears: 5,
    description: "Calculate quarterly pension payouts and 5-year total interest from Senior Citizen Savings Scheme (max ₹30L) at 8.2% p.a.",
    seoTitle: "SCSS Calculator (2026): Quarterly Interest @ 8.2% p.a. | RupeeMetric",
    seoDescription: "Free Senior Citizen Savings Scheme (SCSS) calculator showing quarterly payouts and 5-year total interest up to ₹30 Lakh.",
    formulaSummary: "Quarterly Payout = (Deposit × 8.2%) / 4.",
    faqs: [
      {
        q: "What is the maximum deposit allowed in SCSS?",
        a: "Senior citizens (60+) can invest up to ₹30 Lakh in SCSS, earning 8.2% p.a. paid quarterly.",
      },
    ],
  },
  // === 5 Dedicated Bank Home Loan EMI Calculators ===
  ...[
    { slug: "sbi", name: "SBI", rate: 8.5 },
    { slug: "hdfc", name: "HDFC Bank", rate: 8.75 },
    { slug: "icici", name: "ICICI Bank", rate: 8.75 },
    { slug: "axis", name: "Axis Bank", rate: 8.8 },
    { slug: "kotak", name: "Kotak Mahindra", rate: 8.7 },
  ].map((b) => ({
    slug: `${b.slug}-home-loan-emi-calculator`,
    title: `${b.name} Home Loan EMI Calculator (2026 Rates)`,
    shortTitle: `${b.name} Home Loan`,
    category: "Loans & Debt" as const,
    badge: `${b.rate}% p.a.`,
    calcMode: "emi" as const,
    defaultRate: b.rate,
    defaultAmount: 3000000,
    defaultYears: 20,
    bankSlug: b.slug,
    description: `Compute monthly EMI, total interest, and principal split for ${b.name} Home Loans at ${b.rate}% p.a.`,
    seoTitle: `${b.name} Home Loan EMI Calculator (2026) @ ${b.rate}% | RupeeMetric`,
    seoDescription: `Calculate exact ${b.name} Home Loan monthly EMI and total interest cost across 5 to 30 year tenures.`,
    formulaSummary: `EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1], starting at ${b.rate}% p.a.`,
    faqs: [
      {
        q: `What is the ${b.name} Home Loan interest rate in 2026?`,
        a: `This calculator defaults to ${b.name}'s ${b.rate}% p.a. benchmark floating home loan rate. You can adjust the slider to match your credit-score-based offer.`,
      },
    ],
  })),
];

export function getCalculatorBySlug(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}
