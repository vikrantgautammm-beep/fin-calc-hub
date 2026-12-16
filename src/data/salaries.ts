export interface SalaryScenario {
  slug: string;
  lpa: number;
  annualCtc: number;
  title: string;
  seoTitle: string;
  seoDescription: string;
}

const LPA_VALUES = [
  4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 25, 28, 30, 35, 40, 45, 50,
];

export const SALARIES: SalaryScenario[] = LPA_VALUES.map((lpa) => ({
  slug: `${lpa}-lpa-in-hand-salary`,
  lpa,
  annualCtc: lpa * 100000,
  title: `${lpa} LPA In-Hand Salary (Monthly Take-Home FY 2025-26)`,
  seoTitle: `${lpa} LPA In-Hand Salary Per Month — New vs Old Tax Regime | RupeeMetric`,
  seoDescription: `Calculate exact monthly in-hand take-home salary for a ${lpa} LPA CTC package in India after income tax (FY 2025-26 New Regime), 87A rebate, and EPF.`,
}));

export function getSalaryBySlug(slug: string): SalaryScenario | undefined {
  return SALARIES.find((s) => s.slug === slug);
}
