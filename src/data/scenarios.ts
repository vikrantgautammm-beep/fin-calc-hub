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

const sipAmounts = [
  500, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 7500, 10000, 12000, 15000, 20000, 25000, 50000,
];
const sipYears = [1, 3, 5, 7, 10, 15, 20, 25, 30];

const sipScenarios: ScenarioPage[] = sipAmounts.flatMap((amount) =>
  sipYears.map((years) => ({
    slug: `${amount}-sip-for-${years}-years`,
    type: "sip" as const,
    title: `₹${amount.toLocaleString("en-IN")}/Month SIP for ${years} ${years === 1 ? "Year" : "Years"}`,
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
  { val: 100000, label: "1-lakh", display: "₹1 Lakh" },
  { val: 200000, label: "2-lakh", display: "₹2 Lakh" },
  { val: 300000, label: "3-lakh", display: "₹3 Lakh" },
  { val: 500000, label: "5-lakh", display: "₹5 Lakh" },
  { val: 1000000, label: "10-lakh", display: "₹10 Lakh" },
  { val: 1500000, label: "15-lakh", display: "₹15 Lakh" },
  { val: 2000000, label: "20-lakh", display: "₹20 Lakh" },
  { val: 2500000, label: "25-lakh", display: "₹25 Lakh" },
  { val: 3000000, label: "30-lakh", display: "₹30 Lakh" },
  { val: 4000000, label: "40-lakh", display: "₹40 Lakh" },
  { val: 5000000, label: "50-lakh", display: "₹50 Lakh" },
  { val: 7500000, label: "75-lakh", display: "₹75 Lakh" },
  { val: 10000000, label: "1-crore", display: "₹1 Crore" },
];
const emiYears = [1, 3, 5, 10, 15, 20];

const emiScenarios: ScenarioPage[] = emiAmounts.flatMap((loan) =>
  emiYears.map((years) => ({
    slug: `${loan.label}-loan-emi-for-${years}-years`,
    type: "emi" as const,
    title: `${loan.display} Loan EMI for ${years} ${years === 1 ? "Year" : "Years"}`,
    seoTitle: `${loan.display} Loan EMI for ${years} Years — Monthly Payment & Interest Breakdown`,
    seoDescription: `Find the exact monthly EMI, total interest payable, and principal breakdown for a ${loan.display} loan over ${years} years at 8.75% p.a.`,
    currency: "INR" as const,
    amount: loan.val,
    annualRate: 8.75,
    years,
    highlightNote: `Calculated at a typical 8.75% p.a. floating interest rate over ${years * 12} monthly installments.`,
  }))
);

const homeLoanBanks = [
  { slug: "sbi", name: "SBI", rate: 8.5 },
  { slug: "hdfc", name: "HDFC Bank", rate: 8.75 },
  { slug: "icici", name: "ICICI Bank", rate: 8.75 },
  { slug: "axis", name: "Axis Bank", rate: 8.8 },
  { slug: "kotak", name: "Kotak Mahindra", rate: 8.7 },
  { slug: "bob", name: "Bank of Baroda", rate: 8.4 },
  { slug: "pnb", name: "PNB", rate: 8.45 },
  { slug: "canara", name: "Canara Bank", rate: 8.45 },
];
const homeLoanAmounts = [
  { val: 1000000, label: "10-lakh", display: "₹10 Lakh" },
  { val: 1500000, label: "15-lakh", display: "₹15 Lakh" },
  { val: 2000000, label: "20-lakh", display: "₹20 Lakh" },
  { val: 2500000, label: "25-lakh", display: "₹25 Lakh" },
  { val: 3000000, label: "30-lakh", display: "₹30 Lakh" },
  { val: 4000000, label: "40-lakh", display: "₹40 Lakh" },
  { val: 5000000, label: "50-lakh", display: "₹50 Lakh" },
  { val: 10000000, label: "1-crore", display: "₹1 Crore" },
];
const homeLoanYears = [5, 10, 15, 20, 25];

const bankHomeLoanScenarios: ScenarioPage[] = homeLoanBanks.flatMap((bank) =>
  homeLoanAmounts.flatMap((loan) =>
    homeLoanYears.map((years) => ({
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

const carLoanBanks = [
  { slug: "sbi", name: "SBI", rate: 9.1 },
  { slug: "hdfc", name: "HDFC Bank", rate: 9.4 },
  { slug: "icici", name: "ICICI Bank", rate: 9.45 },
  { slug: "axis", name: "Axis Bank", rate: 9.5 },
];
const carLoanAmounts = [
  { val: 500000, label: "5-lakh", display: "₹5 Lakh" },
  { val: 800000, label: "8-lakh", display: "₹8 Lakh" },
  { val: 1000000, label: "10-lakh", display: "₹10 Lakh" },
  { val: 1500000, label: "15-lakh", display: "₹15 Lakh" },
  { val: 2000000, label: "20-lakh", display: "₹20 Lakh" },
];
const carLoanYears = [3, 4, 5, 7];

const bankCarLoanScenarios: ScenarioPage[] = carLoanBanks.flatMap((bank) =>
  carLoanAmounts.flatMap((loan) =>
    carLoanYears.map((years) => ({
      slug: `${bank.slug}-car-loan-${loan.label}-for-${years}-years`,
      type: "emi" as const,
      bankName: bank.name,
      title: `${bank.name} ${loan.display} Car Loan EMI (${years} Years)`,
      seoTitle: `${bank.name} ${loan.display} Car Loan EMI for ${years} Years @ ${bank.rate}%`,
      seoDescription: `Calculate monthly car loan EMI and total interest for a ${bank.name} ${loan.display} auto loan over ${years} years at ${bank.rate}% p.a.`,
      currency: "INR" as const,
      amount: loan.val,
      annualRate: bank.rate,
      years,
      highlightNote: `Calculated using ${bank.name}'s ${bank.rate}% p.a. car loan rate over ${years * 12} monthly EMIs.`,
    }))
  )
);

const personalLoanBanks = [
  { slug: "sbi", name: "SBI", rate: 11.15 },
  { slug: "hdfc", name: "HDFC Bank", rate: 10.85 },
  { slug: "icici", name: "ICICI Bank", rate: 10.85 },
  { slug: "kotak", name: "Kotak Mahindra", rate: 10.99 },
];
const personalLoanAmounts = [
  { val: 100000, label: "1-lakh", display: "₹1 Lakh" },
  { val: 200000, label: "2-lakh", display: "₹2 Lakh" },
  { val: 300000, label: "3-lakh", display: "₹3 Lakh" },
  { val: 500000, label: "5-lakh", display: "₹5 Lakh" },
  { val: 1000000, label: "10-lakh", display: "₹10 Lakh" },
];
const personalLoanYears = [1, 2, 3, 5];

const bankPersonalLoanScenarios: ScenarioPage[] = personalLoanBanks.flatMap((bank) =>
  personalLoanAmounts.flatMap((loan) =>
    personalLoanYears.map((years) => ({
      slug: `${bank.slug}-personal-loan-${loan.label}-for-${years}-years`,
      type: "emi" as const,
      bankName: bank.name,
      title: `${bank.name} ${loan.display} Personal Loan EMI (${years} ${years === 1 ? "Year" : "Years"})`,
      seoTitle: `${bank.name} ${loan.display} Personal Loan EMI for ${years} Years @ ${bank.rate}%`,
      seoDescription: `Find exact monthly EMI and total interest for a ${bank.name} ${loan.display} personal loan over ${years} years at ${bank.rate}% p.a.`,
      currency: "INR" as const,
      amount: loan.val,
      annualRate: bank.rate,
      years,
      highlightNote: `Calculated using ${bank.name}'s ${bank.rate}% p.a. personal loan rate across ${years * 12} EMIs.`,
    }))
  )
);

const lumpAmounts = [
  { val: 25000, label: "25k", display: "₹25,000" },
  { val: 50000, label: "50k", display: "₹50,000" },
  { val: 100000, label: "1-lakh", display: "₹1 Lakh" },
  { val: 200000, label: "2-lakh", display: "₹2 Lakh" },
  { val: 300000, label: "3-lakh", display: "₹3 Lakh" },
  { val: 500000, label: "5-lakh", display: "₹5 Lakh" },
  { val: 1000000, label: "10-lakh", display: "₹10 Lakh" },
  { val: 1500000, label: "15-lakh", display: "₹15 Lakh" },
  { val: 2500000, label: "25-lakh", display: "₹25 Lakh" },
  { val: 5000000, label: "50-lakh", display: "₹50 Lakh" },
];
const lumpYears = [3, 5, 10, 15, 20, 25];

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

const fdGeneralAmounts = [
  { val: 100000, label: "1-lakh", display: "₹1 Lakh" },
  { val: 200000, label: "2-lakh", display: "₹2 Lakh" },
  { val: 500000, label: "5-lakh", display: "₹5 Lakh" },
  { val: 1000000, label: "10-lakh", display: "₹10 Lakh" },
  { val: 2500000, label: "25-lakh", display: "₹25 Lakh" },
];
const fdYears = [1, 3, 5, 10];
const fdScenarios: ScenarioPage[] = fdGeneralAmounts.flatMap((l) =>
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

const fdBanks = [
  { slug: "sbi", name: "SBI", rate: 7.0 },
  { slug: "hdfc", name: "HDFC Bank", rate: 7.25 },
  { slug: "icici", name: "ICICI Bank", rate: 7.25 },
  { slug: "axis", name: "Axis Bank", rate: 7.2 },
  { slug: "kotak", name: "Kotak Bank", rate: 7.4 },
  { slug: "post-office", name: "Post Office TD", rate: 7.5 },
  { slug: "pnb", name: "PNB", rate: 7.25 },
  { slug: "bob", name: "Bank of Baroda", rate: 7.15 },
  { slug: "canara", name: "Canara Bank", rate: 7.25 },
];
const fdBankAmounts = [
  { val: 10000, label: "10k", display: "₹10,000" },
  { val: 25000, label: "25k", display: "₹25,000" },
  { val: 50000, label: "50k", display: "₹50,000" },
  { val: 100000, label: "1-lakh", display: "₹1 Lakh" },
  { val: 200000, label: "2-lakh", display: "₹2 Lakh" },
  { val: 300000, label: "3-lakh", display: "₹3 Lakh" },
  { val: 500000, label: "5-lakh", display: "₹5 Lakh" },
  { val: 1000000, label: "10-lakh", display: "₹10 Lakh" },
  { val: 1500000, label: "15-lakh", display: "₹15 Lakh" },
  { val: 2500000, label: "25-lakh", display: "₹25 Lakh" },
];
const fdBankYears = [1, 2, 3, 5, 10];

const bankFdScenarios: ScenarioPage[] = fdBanks.flatMap((bank) =>
  fdBankAmounts.flatMap((fd) =>
    fdBankYears.map((years) => ({
      slug: `${bank.slug}-fd-${fd.label}-for-${years}-years`,
      type: "fd" as const,
      bankName: bank.name,
      title: `${bank.name} ${fd.display} FD Maturity (${years} ${years === 1 ? "Year" : "Years"})`,
      seoTitle: `${bank.name} ${fd.display} Fixed Deposit for ${years} Years @ ${bank.rate}%`,
      seoDescription: `Check exact ${bank.name} FD maturity amount and interest earned on ${fd.display} over ${years} years at ${bank.rate}% p.a.`,
      currency: "INR" as const,
      amount: fd.val,
      annualRate: bank.rate,
      years,
      highlightNote: `Calculated at ${bank.name}'s ${bank.rate}% p.a. FD rate with quarterly compounding.`,
    }))
  )
);

const usdAmounts = [100, 250, 500, 1000, 1500, 2000, 3000, 5000];
const usdYears = [5, 10, 15, 20, 30];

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
  ...bankHomeLoanScenarios,
  ...bankCarLoanScenarios,
  ...bankPersonalLoanScenarios,
  ...lumpsumScenarios,
  ...fdScenarios,
  ...bankFdScenarios,
  ...compoundScenarios,
];

export function getScenarioBySlug(slug: string): ScenarioPage | undefined {
  return SCENARIOS.find((s) => s.slug === slug);
}
