export type ScenarioType = "sip" | "emi" | "compound";

export interface ScenarioPage {
  slug: string;
  type: ScenarioType;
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

const sipAmounts = [2000, 5000, 10000, 15000, 25000, 50000];
const sipYears = [5, 10, 15, 20];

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
  ...compoundScenarios,
];

export function getScenarioBySlug(slug: string): ScenarioPage | undefined {
  return SCENARIOS.find((s) => s.slug === slug);
}
