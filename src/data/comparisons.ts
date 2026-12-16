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
  {
    slug: "ppf-vs-elss",
    title: "PPF (Public Provident Fund) vs ELSS Mutual Funds",
    optionAName: "ELSS (Tax-Saver Mutual Fund)",
    optionBName: "PPF (Public Provident Fund)",
    category: "Investing",
    seoTitle: "PPF vs ELSS — Lock-In, Returns & 80C Tax Benefits Compared",
    seoDescription: "Compare PPF vs ELSS Mutual Funds on 3-year vs 15-year lock-in, historical returns, risk, and tax treatment.",
    summary: "Both qualify for Section 80C deductions under the Old Tax Regime, but ELSS targets higher equity returns with a 3-year lock-in while PPF gives government-backed tax-free interest.",
    rows: [
      { feature: "Lock-In Period", optionA: "3 Years (Shortest in 80C)", optionB: "15 Years" },
      { feature: "Expected Return", optionA: "11% – 14% (Market-linked)", optionB: "7.1% (Govt fixed, tax-free)" },
      { feature: "Maturity Tax", optionA: "LTCG 12.5% above ₹1.25L/yr", optionB: "100% Tax-Free (EEE)" },
      { feature: "Risk", optionA: "Moderate-High (Equity)", optionB: "Zero (Sovereign guarantee)" },
    ],
    bestForA: ["Young earners seeking wealth growth with the shortest 3-year 80C lock-in"],
    bestForB: ["Conservative savers wanting guaranteed tax-free retirement corpus"],
    verdict: "If you are under 40, ELSS builds significantly more wealth over 15 years; use PPF only for the safe debt portion of your portfolio.",
    relatedCalculatorSlug: "sip-calculator",
  },
  {
    slug: "nps-vs-mutual-funds",
    title: "NPS (National Pension System) vs Equity Mutual Funds",
    optionAName: "Equity Mutual Funds",
    optionBName: "NPS (Tier 1)",
    category: "Investing",
    seoTitle: "NPS vs Mutual Funds — Liquidity, Annuity Rules & Tax Comparison",
    seoDescription: "Compare NPS vs Mutual Funds on lock-in until age 60, mandatory 40% annuity rule, expense ratio, and tax savings.",
    summary: "NPS offers ultra-low fees and extra tax benefits, while Mutual Funds give 100% liquidity with zero forced annuity.",
    rows: [
      { feature: "Withdrawal Flexibility", optionA: "100% anytime", optionB: "Locked till age 60; 40% must buy annuity" },
      { feature: "Expense Ratio", optionA: "0.2% – 1.5%", optionB: "0.03% – 0.09% (Lowest)" },
      { feature: "Tax on 60% Lump Sum", optionA: "12.5% LTCG above ₹1.25L", optionB: "100% Tax-Free at 60" },
    ],
    bestForA: ["Investors wanting full control and early retirement flexibility"],
    bestForB: ["Salaried individuals in the 30% slab using employer NPS (80CCD(2))"],
    verdict: "Use Mutual Funds as your primary wealth engine; add NPS only if your employer offers 80CCD(2) corporate tax benefits.",
    relatedCalculatorSlug: "compound-interest-calculator",
  },
  {
    slug: "sip-vs-lumpsum",
    title: "SIP vs Lump Sum Mutual Fund Investing",
    optionAName: "Monthly SIP",
    optionBName: "One-Time Lump Sum",
    category: "Investing",
    seoTitle: "SIP vs Lump Sum — Which Strategy Delivers Better Returns?",
    seoDescription: "Understand when Monthly SIP beats Lump Sum investing and how rupee-cost averaging protects against market crashes.",
    summary: "SIP matches monthly cashflows and averages out market volatility, while Lump Sum puts 100% of your capital to work from Day 1.",
    rows: [
      { feature: "Best For", optionA: "Salaried & monthly earners", optionB: "Bonuses, property sale, or windfalls" },
      { feature: "Market Timing Risk", optionA: "Low (Rupee-cost averaging)", optionB: "High if invested at market peak" },
      { feature: "Time in Market", optionA: "Gradual deployment", optionB: "Immediate 100% compounding" },
    ],
    bestForA: ["Regular monthly investing regardless of market highs or lows"],
    bestForB: ["Long-term 10+ year horizons when deploying a large idle cash sum"],
    verdict: "Never hold cash waiting for a crash — invest monthly income via SIP, and deploy large lump sums via a 6-month STP if markets feel expensive.",
    relatedCalculatorSlug: "lumpsum-calculator",
  },
  {
    slug: "fd-vs-debt-mutual-funds",
    title: "Bank Fixed Deposit (FD) vs Debt Mutual Funds",
    optionAName: "Bank FD",
    optionBName: "Debt Mutual Funds",
    category: "Investing",
    seoTitle: "FD vs Debt Mutual Funds — Returns, Liquidity & Tax Rules",
    seoDescription: "Compare Bank FDs against Liquid and Short-Term Debt Mutual Funds on taxation, TDS, and exit flexibility.",
    summary: "Both target stable, low-risk returns, but differ in TDS rules, compounding, and liquidity.",
    rows: [
      { feature: "Return Predictability", optionA: "Fixed at booking", optionB: "Market-linked (6.5% – 7.8%)" },
      { feature: "TDS Deduction", optionA: "TDS deducted yearly above ₹40k", optionB: "Taxed only when you redeem" },
      { feature: "Partial Withdrawal", optionA: "Breaks whole FD (usually)", optionB: "Withdraw any exact amount" },
    ],
    bestForA: ["Zero-volatility savings and senior citizen higher-rate FDs"],
    bestForB: ["High tax-bracket investors deferring tax until actual withdrawal"],
    verdict: "For parking emergency cash with partial withdrawal needs, Liquid Debt Funds are smoother; for locked guaranteed rates, FDs win.",
    relatedCalculatorSlug: "fd-calculator",
  },
  {
    slug: "term-insurance-vs-ulip",
    title: "Pure Term Life Insurance vs ULIP (Investment + Insurance)",
    optionAName: "Pure Term Plan + Index SIP",
    optionBName: "ULIP Plan",
    category: "Investing",
    seoTitle: "Term Insurance vs ULIP — Why Separating Insurance & Investing Wins",
    seoDescription: "Compare Pure Term Insurance + Mutual Fund SIP against ULIPs on life cover, hidden charges, and 15-year wealth.",
    summary: "ULIPs bundle insurance and investing with higher charges and low cover, while Term Insurance + SIP keeps both crystal clear.",
    rows: [
      { feature: "Life Cover for ₹1,000/mo", optionA: "₹1 Crore+ pure term cover", optionB: "Only ₹1.2L – ₹1.5L cover" },
      { feature: "Charges & Lock-In", optionA: "Transparent, flexible SIP", optionB: "5-yr lock-in + mortality/admin fees" },
      { feature: "15-Year Wealth", optionA: "Significantly higher net corpus", optionB: "Dragged down by charges" },
    ],
    bestForA: ["Almost everyone needing real family protection and high wealth growth"],
    bestForB: ["Very few (only HNI tax-arbitrage below ₹2.5L/yr premium)"],
    verdict: "Always buy a pure Term Insurance plan for protection and invest separately in low-cost Mutual Funds.",
    relatedCalculatorSlug: "sip-calculator",
  },
  {
    slug: "gold-etf-vs-sovereign-gold-bond",
    title: "Gold ETFs vs Sovereign Gold Bonds (SGB)",
    optionAName: "Gold ETFs / Gold Funds",
    optionBName: "Sovereign Gold Bonds (SGB)",
    category: "Investing",
    seoTitle: "Gold ETF vs Sovereign Gold Bond — Interest, Liquidity & Tax",
    seoDescription: "Compare Gold ETFs against Sovereign Gold Bonds on 2.5% annual interest, 8-year maturity tax exemption, and liquidity.",
    summary: "Both track gold prices without physical storage risk, but SGBs add 2.5% yearly interest and tax-free maturity.",
    rows: [
      { feature: "Extra Annual Interest", optionA: "0% (minus 0.5% expense ratio)", optionB: "+2.5% p.a. paid semi-annually" },
      { feature: "Maturity Tax", optionA: "Taxed as capital gains", optionB: "100% Tax-Free after 8 years" },
      { feature: "Anytime Liquidity", optionA: "High on NSE/BSE", optionB: "Lower secondary market volume" },
    ],
    bestForA: ["Short-to-medium term gold allocation or monthly Gold SIPs"],
    bestForB: ["Long-term 8-year gold investors buying on secondary market"],
    verdict: "For 8-year holds, SGBs are unbeatable; for flexible buying and selling anytime, Gold ETFs are effortless.",
    relatedCalculatorSlug: "lumpsum-calculator",
  },
  {
    slug: "car-loan-vs-paying-cash",
    title: "Buying a Car on Loan vs Paying Cash",
    optionAName: "Pay Cash (or Short 3-Yr EMI)",
    optionBName: "5–7 Year Car Loan",
    category: "Loans & Debt",
    seoTitle: "Car Loan vs Cash — Opportunity Cost & Depreciation Math",
    seoDescription: "Should you take a 9% car loan and invest your cash in SIPs, or buy a car outright? See the real math.",
    summary: "A car depreciates 15–20% every year while a car loan charges 9–10% interest — making long car loans expensive.",
    rows: [
      { feature: "Interest Cost", optionA: "₹0", optionB: "9% – 10.5% p.a. (non-deductible)" },
      { feature: "Asset Value", optionA: "Depreciates ~50% in 4 years", optionB: "Depreciates while you still pay EMI" },
      { feature: "Cash Flow", optionA: "Zero monthly burden", optionB: "Fixed monthly EMI for 3–7 years" },
    ],
    bestForA: ["Buyers who have surplus cash beyond their 6-month emergency fund"],
    bestForB: ["Buyers needing mobility for work while preserving emergency cash"],
    verdict: "Follow the 20/4/10 rule: put at least 20% down, keep car loan tenure under 4 years, and never drain your emergency fund.",
    relatedCalculatorSlug: "emi-calculator",
  },
  {
    slug: "sbi-vs-hdfc-home-loan",
    title: "SBI Home Loan vs HDFC Bank Home Loan",
    optionAName: "SBI Home Loan",
    optionBName: "HDFC Bank Home Loan",
    category: "Loans & Debt",
    seoTitle: "SBI vs HDFC Home Loan — Interest Rates, Processing Fees & Speed",
    seoDescription: "Compare SBI vs HDFC Bank Home Loans on floating interest rates, processing charges, legal checks, and prepayment.",
    summary: "SBI and HDFC are India's two largest home lenders — differing slightly on base rates, processing speed, and documentation.",
    rows: [
      { feature: "Typical Floating Rate", optionA: "8.40% – 8.75% p.a.", optionB: "8.60% – 8.95% p.a." },
      { feature: "Prepayment Penalty", optionA: "Zero (Floating)", optionB: "Zero (Floating)" },
      { feature: "Processing Speed", optionA: "7–14 days (thorough legal check)", optionB: "3–7 days (faster doorstep service)" },
    ],
    bestForA: ["Borrowers prioritizing lowest possible interest rate & strict title verification"],
    bestForB: ["Salaried buyers wanting fast digital turnaround and relationship discounts"],
    verdict: "Even a 0.25% rate difference on a ₹50 Lakh, 20-year loan saves over ₹1.8 Lakh in interest — always compare final sanctioned ROI.",
    relatedCalculatorSlug: "loan-prepayment-calculator",
  },
  {
    slug: "step-up-sip-vs-regular-sip",
    title: "Step-Up SIP vs Regular Fixed SIP",
    optionAName: "Step-Up SIP (+10%/year)",
    optionBName: "Regular Fixed SIP",
    category: "Investing",
    seoTitle: "Step-Up SIP vs Regular SIP — How 10% Yearly Increase Doubles Wealth",
    seoDescription: "See how increasing your monthly SIP by just 10% every year dramatically boosts your 15-year and 20-year corpus.",
    summary: "Your salary grows 8–12% every year — a Step-Up SIP increases your investment alongside your income to nearly double long-term wealth.",
    rows: [
      { feature: "Monthly Outflow", optionA: "Increases 10% every year", optionB: "Stays fixed forever" },
      { feature: "15-Year Corpus (₹10k start)", optionA: "~₹83+ Lakh", optionB: "~₹50.5 Lakh" },
      { feature: "Inflation Alignment", optionA: "Matches rising income", optionB: "Real value shrinks over time" },
    ],
    bestForA: ["Salaried & growing creators whose income rises every year"],
    bestForB: ["Fixed-income earners needing predictable monthly outflows"],
    verdict: "Adding a simple 10% annual Step-Up to your SIP is the easiest way to reach ₹1 Crore years faster.",
    relatedCalculatorSlug: "sip-calculator",
  },
  {
    slug: "swp-vs-fixed-deposit",
    title: "SWP (Systematic Withdrawal Plan) vs Fixed Deposit Income",
    optionAName: "Mutual Fund SWP",
    optionBName: "Bank FD Monthly Interest",
    category: "Investing",
    seoTitle: "SWP vs FD for Monthly Income — Tax Efficiency & Corpus Growth",
    seoDescription: "Compare Mutual Fund SWP against Bank FD interest payouts for monthly retirement or passive income.",
    summary: "SWP lets you withdraw a fixed monthly amount while the remaining corpus keeps compounding, and only the gain portion is taxed.",
    rows: [
      { feature: "Taxation", optionA: "Only capital gain portion taxed", optionB: "100% of interest taxed at slab" },
      { feature: "Inflation Protection", optionA: "Corpus can still grow", optionB: "Principal loses purchasing power" },
      { feature: "Capital Safety", optionA: "Market-linked (use hybrid/debt)", optionB: "Guaranteed fixed payout" },
    ],
    bestForA: ["Retirees or creators generating tax-efficient monthly cashflow over 10+ years"],
    bestForB: ["Ultra-conservative savers needing zero market fluctuation"],
    verdict: "Use a mix: keep 2–3 years of expenses in FD/Liquid funds and run an SWP from balanced advantage funds for long-term monthly income.",
    relatedCalculatorSlug: "lumpsum-calculator",
  },
  {
    slug: "credit-card-vs-debit-card",
    title: "Credit Card vs Debit Card — Rewards, Safety & Credit Score",
    optionAName: "Credit Card (Paid in Full)",
    optionBName: "Debit Card / UPI",
    category: "Loans & Debt",
    seoTitle: "Credit Card vs Debit Card — Cashback, Fraud Protection & CIBIL",
    seoDescription: "Compare using a Credit Card responsibly (paid in full monthly) vs a Debit Card across rewards, fraud protection, and CIBIL score.",
    summary: "Used with autopay-in-full, a Credit Card gives 1–5% rewards, 45-day interest-free float, and strong fraud protection while building CIBIL.",
    rows: [
      { feature: "Cashback & Travel Rewards", optionA: "1% – 5% back on spends", optionB: "Minimal to 0%" },
      { feature: "CIBIL Score Impact", optionA: "Builds strong credit history", optionB: "Zero credit score benefit" },
      { feature: "Overspending Risk", optionA: "High if you carry a balance (36% APR)", optionB: "Cannot spend beyond bank balance" },
    ],
    bestForA: ["Disciplined spenders who always pay 100% of the bill before due date"],
    bestForB: ["Anyone trying to strictly control impulse spending"],
    verdict: "If you treat a Credit Card like a Debit Card and pay the full statement every month, it beats Debit Cards on rewards and safety.",
    relatedCalculatorSlug: "emi-calculator",
  },
  {
    slug: "emergency-fund-savings-vs-liquid-fund",
    title: "Savings Account vs Liquid Mutual Fund for Emergency Fund",
    optionAName: "Liquid / Overnight Fund",
    optionBName: "High-Yield Savings Account",
    category: "Investing",
    seoTitle: "Savings Account vs Liquid Fund — Where to Keep Your Emergency Fund",
    seoDescription: "Compare keeping your 6-month emergency fund in a bank savings account vs a Liquid Mutual Fund.",
    summary: "Emergency funds need instant access and safety — splitting between a savings account and an instant-redemption Liquid Fund gives both.",
    rows: [
      { feature: "Typical Return", optionA: "6.5% – 7.2% p.a.", optionB: "2.7% – 7.0% p.a." },
      { feature: "Instant Access", optionA: "Up to ₹50k/day instant; rest T+1", optionB: "100% instant via UPI/ATM" },
      { feature: "Impulse Spend Friction", optionA: "Good (keeps cash out of UPI)", optionB: "Easy to spend accidentally" },
    ],
    bestForA: ["Keeping 70% of your emergency fund separate from daily UPI spending"],
    bestForB: ["Keeping 30% for immediate 24/7 medical or cash emergencies"],
    verdict: "Keep 2 months of expenses in your bank savings account and 4 months in a Liquid Fund or sweep-in FD.",
    relatedCalculatorSlug: "fd-calculator",
  },
];

export function getComparisonBySlug(slug: string): ComparisonPage | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
