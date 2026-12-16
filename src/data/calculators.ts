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
];

export function getCalculatorBySlug(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}
