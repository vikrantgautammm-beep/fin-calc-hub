export type ScenarioType = "sip" | "emi" | "compound" | "fd" | "lumpsum";

export interface ScenarioPage {
  slug: string;
  type: ScenarioType;
  bankName?: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  currency: "INR" | "USD";
  amount: number;
  annualRate: number;
  years: number;
  initialPrincipal?: number;
  highlightNote: string;
}

const sipAmounts = [500, 1000, 2000, 3000, 5000, 7500, 10000, 15000, 25000, 50000];
const sipYears = [3, 5, 10, 15, 20, 25];

const sipScenarios: ScenarioPage[] = sipAmounts.flatMap((amount) =>
  sipYears.map((years) => ({
    slug: `${amount}-sip-for-${years}-years`,
    type: "sip" as const,
    title: `₹${amount.toLocaleString("en-IN")}/Month SIP for ${years} Years`,
    seoTitle: `₹${amount.toLocaleString("en-IN")} Monthly SIP for ${years} Years — Returns & Maturity Value`,
    seoDescription: `Calculate exact maturity value, total invested amount, and wealth gained for a ₹${amount.toLocaleString("en-IN")} monthly SIP over ${years} years at 12% p.a.`,
    currency: "INR" as const,
    amount,
    annualRate: 12,
    years,
    highlightNote: `Assumes a 12% annualized equity mutual fund return compounded monthly over ${years} years.`,
  }))
);

const emiAmounts = [
  { val: 500000, label: "5-lakh", display: "₹5 Lakh" },
  { val: 1000000, label: "10-lakh", display: "₹10 Lakh" },
  { val: 2500000, label: "25-lakh", display: "₹25 Lakh" },
  { val: 5000000, label: "50-lakh", display: "₹50 Lakh" },
  { val: 10000000, label: "1-crore", display: "₹1 Crore" },
];
const emiYears = [5, 10, 15, 20];

const emiScenarios: ScenarioPage[] = emiAmounts.flatMap((loan) =>
  emiYears.map((years) => ({
    slug: `${loan.label}-loan-emi-for-${years}-years`,
    type: "emi" as const,
    title: `${loan.display} Loan EMI for ${years} Years`,
    seoTitle: `${loan.display} Loan EMI for ${years} Years — Monthly Payment & Interest Breakdown`,
    seoDescription: `Find the exact monthly EMI, total interest payable, and principal breakdown for a ${loan.display} loan over ${years} years at 8.75% p.a.`,
    currency: "INR" as const,
    amount: loan.val,
    annualRate: 8.75,
    years,
    highlightNote: `Calculated at a typical 8.75% p.a. floating interest rate over ${years * 12} monthly installments.`,
  }))
);

const banks = [
  { slug: "sbi", name: "SBI", rate: 8.5 },
  { slug: "hdfc", name: "HDFC Bank", rate: 8.75 },
  { slug: "icici", name: "ICICI Bank", rate: 8.75 },
  { slug: "axis", name: "Axis Bank", rate: 8.8 },
  { slug: "kotak", name: "Kotak Mahindra", rate: 8.7 },
];
const bankLoanAmounts = [
  { val: 2000000, label: "20-lakh", display: "₹20 Lakh" },
  { val: 3000000, label: "30-lakh", display: "₹30 Lakh" },
  { val: 5000000, label: "50-lakh", display: "₹50 Lakh" },
  { val: 10000000, label: "1-crore", display: "₹1 Crore" },
];
const bankYears = [10, 15, 20, 25];

const bankEmiScenarios: ScenarioPage[] = banks.flatMap((bank) =>
  bankLoanAmounts.flatMap((loan) =>
    bankYears.map((years) => ({
      slug: `${bank.slug}-home-loan-${loan.label}-for-${years}-years`,
      type: "emi" as const,
      bankName: bank.name,
      title: `${bank.name} ${loan.display} Home Loan EMI (${years} Years)`,
      seoTitle: `${bank.name} ${loan.display} Home Loan EMI for ${years} Years @ ${bank.rate}%`,
      seoDescription: `Check monthly EMI, total interest payable, and amortization summary for a ${bank.name} ${loan.display} home loan over ${years} years at ${bank.rate}% p.a.`,
      currency: "INR" as const,
      amount: loan.val,
      annualRate: bank.rate,
      years,
      highlightNote: `Estimated using ${bank.name}'s ${bank.rate}% p.a. home loan benchmark rate across ${years * 12} EMIs.`,
    }))
  )
);

const lumpAmounts = [
  { val: 100000, label: "1-lakh", display: "₹1 Lakh" },
  { val: 200000, label: "2-lakh", display: "₹2 Lakh" },
  { val: 500000, label: "5-lakh", display: "₹5 Lakh" },
  { val: 1000000, label: "10-lakh", display: "₹10 Lakh" },
  { val: 2500000, label: "25-lakh", display: "₹25 Lakh" },
];
const lumpYears = [5, 10, 15, 20];

const lumpsumScenarios: ScenarioPage[] = lumpAmounts.flatMap((l) =>
  lumpYears.map((years) => ({
    slug: `${l.label}-lumpsum-for-${years}-years`,
    type: "lumpsum" as const,
    title: `${l.display} Lump Sum Investment for ${years} Years`,
    seoTitle: `${l.display} Lump Sum Mutual Fund Return for ${years} Years @ 12%`,
    seoDescription: `Calculate how a one-time ${l.display} lump sum investment grows over ${years} years at 12% annualized mutual fund returns.`,
    currency: "INR" as const,
    amount: l.val,
    annualRate: 12,
    years,
    highlightNote: `Assumes 12% CAGR equity compounding on a one-time ${l.display} investment.`,
  }))
);

const fdYears = [1, 3, 5, 10];
const fdScenarios: ScenarioPage[] = lumpAmounts.flatMap((l) =>
  fdYears.map((years) => ({
    slug: `${l.label}-fd-for-${years}-years`,
    type: "fd" as const,
    title: `${l.display} Fixed Deposit (FD) for ${years} ${years === 1 ? "Year" : "Years"}`,
    seoTitle: `${l.display} FD Maturity & Interest for ${years} Years @ 7.1% p.a.`,
    seoDescription: `Calculate exact Fixed Deposit maturity value and interest earned on ${l.display} for ${years} years at 7.1% quarterly compounding.`,
    currency: "INR" as const,
    amount: l.val,
    annualRate: 7.1,
    years,
    highlightNote: `Calculated at 7.1% p.a. bank FD rate with standard quarterly compounding.`,
  }))
);

const usdAmounts = [500, 1000, 2000, 5000];
const usdYears = [10, 20, 30];

const compoundScenarios: ScenarioPage[] = usdAmounts.flatMap((amount) =>
  usdYears.map((years) => ({
    slug: `${amount}-monthly-investment-for-${years}-years`,
    type: "compound" as const,
    title: `$${amount.toLocaleString("en-US")}/Month Compounded for ${years} Years`,
    seoTitle: `$${amount.toLocaleString("en-US")} Monthly Compound Interest for ${years} Years (10% Return)`,
    seoDescription: `See how investing $${amount.toLocaleString("en-US")} per month grows over ${years} years at a 10% annual return with monthly compounding.`,
    currency: "USD" as const,
    amount,
    annualRate: 10,
    years,
    initialPrincipal: amount * 10,
    highlightNote: `Includes a $${(amount * 10).toLocaleString("en-US")} starting balance and 10% annualized S&P 500 historical average return.`,
  }))
);

export const SCENARIOS: ScenarioPage[] = [
  ...sipScenarios,
  ...emiScenarios,
  ...bankEmiScenarios,
  ...lumpsumScenarios,
  ...fdScenarios,
  ...compoundScenarios,
];

export function getScenarioBySlug(slug: string): ScenarioPage | undefined {
  return SCENARIOS.find((s) => s.slug === slug);
}
