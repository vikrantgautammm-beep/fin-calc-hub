export type CurrencyCode = "INR" | "USD" | "EUR" | "GBP";

const CURRENCY_LOCALES: Record<CurrencyCode, { locale: string; symbol: string }> = {
  INR: { locale: "en-IN", symbol: "₹" },
  USD: { locale: "en-US", symbol: "$" },
  EUR: { locale: "de-DE", symbol: "€" },
  GBP: { locale: "en-GB", symbol: "£" },
};

export function formatMoney(amount: number, currency: CurrencyCode = "INR"): string {
  const cfg = CURRENCY_LOCALES[currency];
  return new Intl.NumberFormat(cfg.locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export interface YearlyPoint {
  year: number;
  invested: number;
  value: number;
  gain: number;
}

export function calculateSIP(monthlyAmount: number, annualRate: number, years: number) {
  const months = Math.max(1, Math.round(years * 12));
  const r = annualRate / 100 / 12;
  const invested = monthlyAmount * months;

  let maturity = 0;
  if (r === 0) {
    maturity = invested;
  } else {
    maturity = monthlyAmount * (((Math.pow(1 + r, months) - 1) / r) * (1 + r));
  }

  const schedule: YearlyPoint[] = [];
  for (let y = 1; y <= years; y++) {
    const m = y * 12;
    const inv = monthlyAmount * m;
    const val = r === 0 ? inv : monthlyAmount * (((Math.pow(1 + r, m) - 1) / r) * (1 + r));
    schedule.push({ year: y, invested: Math.round(inv), value: Math.round(val), gain: Math.round(val - inv) });
  }

  return {
    invested: Math.round(invested),
    maturity: Math.round(maturity),
    gain: Math.round(maturity - invested),
    schedule,
  };
}

export function calculateEMI(principal: number, annualRate: number, years: number) {
  const months = Math.max(1, Math.round(years * 12));
  const r = annualRate / 100 / 12;
  let emi = 0;
  if (r === 0) {
    emi = principal / months;
  } else {
    const factor = Math.pow(1 + r, months);
    emi = (principal * r * factor) / (factor - 1);
  }
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  return {
    emi: Math.round(emi),
    principal: Math.round(principal),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
    months,
  };
}

export function calculateCompound(
  initialPrincipal: number,
  monthlyContribution: number,
  annualRate: number,
  years: number
) {
  const r = annualRate / 100 / 12;
  const schedule: YearlyPoint[] = [];

  for (let y = 1; y <= years; y++) {
    const m = y * 12;
    const invested = initialPrincipal + monthlyContribution * m;
    let value = invested;
    if (r > 0) {
      const growthP = initialPrincipal * Math.pow(1 + r, m);
      const growthPMT = monthlyContribution * ((Math.pow(1 + r, m) - 1) / r);
      value = growthP + growthPMT;
    }
    schedule.push({
      year: y,
      invested: Math.round(invested),
      value: Math.round(value),
      gain: Math.round(value - invested),
    });
  }

  const last = schedule[schedule.length - 1] ?? {
    invested: initialPrincipal,
    value: initialPrincipal,
    gain: 0,
  };

  return {
    invested: last.invested,
    maturity: last.value,
    gain: last.gain,
    schedule,
  };
}

export function calculateFD(principal: number, annualRate: number, years: number) {
  const n = 4; // quarterly compounding (standard Indian bank FD)
  const maturity = principal * Math.pow(1 + annualRate / 100 / n, n * years);
  return {
    invested: Math.round(principal),
    maturity: Math.round(maturity),
    gain: Math.round(maturity - principal),
  };
}

export function calculateLumpsum(principal: number, annualRate: number, years: number) {
  const maturity = principal * Math.pow(1 + annualRate / 100, years);
  return {
    invested: Math.round(principal),
    maturity: Math.round(maturity),
    gain: Math.round(maturity - principal),
  };
}

export function calculateNewRegimeTax(annualIncome: number) {
  // FY 2025-26 New Tax Regime (salaried standard deduction ₹75,000)
  const taxable = Math.max(0, annualIncome - 75000);
  const slabs = [
    { limit: 400000, rate: 0 },
    { limit: 800000, rate: 0.05 },
    { limit: 1200000, rate: 0.1 },
    { limit: 1600000, rate: 0.15 },
    { limit: 2000000, rate: 0.2 },
    { limit: 2400000, rate: 0.25 },
    { limit: Infinity, rate: 0.3 },
  ];
  let tax = 0;
  let prev = 0;
  for (const s of slabs) {
    if (taxable > prev) {
      tax += (Math.min(taxable, s.limit) - prev) * s.rate;
      prev = s.limit;
    }
  }
  // Rebate u/s 87A if taxable income <= 12,00,000
  if (taxable <= 1200000) tax = 0;
  const cess = tax * 0.04;
  const totalTax = Math.round(tax + cess);
  return {
    taxable: Math.round(taxable),
    totalTax,
    inHandAnnual: Math.round(annualIncome - totalTax),
    inHandMonthly: Math.round((annualIncome - totalTax) / 12),
  };
}

export function calculateOldRegimeTax(annualIncome: number, deductions80C: number) {
  const taxable = Math.max(0, annualIncome - 50000 - Math.min(150000, deductions80C));
  let tax = 0;
  if (taxable > 1000000) {
    tax += (taxable - 1000000) * 0.3 + 112500;
  } else if (taxable > 500000) {
    tax += (taxable - 500000) * 0.2 + 12500;
  } else if (taxable > 250000) {
    tax += (taxable - 250000) * 0.05;
  }
  if (taxable <= 500000) tax = 0;
  const totalTax = Math.round(tax * 1.04);
  return {
    taxable: Math.round(taxable),
    totalTax,
    inHandAnnual: Math.round(annualIncome - totalTax),
    inHandMonthly: Math.round((annualIncome - totalTax) / 12),
  };
}

export function calculatePrepaymentSavings(
  principal: number,
  annualRate: number,
  years: number,
  extraMonthly: number
) {
  const base = calculateEMI(principal, annualRate, years);
  const r = annualRate / 100 / 12;
  let balance = principal;
  let monthsWithExtra = 0;
  let totalInterestWithExtra = 0;

  while (balance > 0.5 && monthsWithExtra < years * 12) {
    const interest = balance * r;
    const payment = Math.min(balance + interest, base.emi + extraMonthly);
    balance = balance + interest - payment;
    totalInterestWithExtra += interest;
    monthsWithExtra++;
  }

  return {
    baseEmi: base.emi,
    baseInterest: base.totalInterest,
    newInterest: Math.round(totalInterestWithExtra),
    interestSaved: Math.max(0, Math.round(base.totalInterest - totalInterestWithExtra)),
    monthsSaved: Math.max(0, base.months - monthsWithExtra),
    newMonths: monthsWithExtra,
  };
}

export function calculateRD(monthlyDeposit: number, annualRate: number, years: number) {
  // Post Office / Indian Bank RD: quarterly compounding on each monthly deposit
  const months = Math.max(1, Math.round(years * 12));
  const r = annualRate / 100 / 4;
  let maturity = 0;
  for (let i = 1; i <= months; i++) {
    const quartersRemaining = (months - i + 1) / 3;
    maturity += monthlyDeposit * Math.pow(1 + r, quartersRemaining);
  }
  const invested = monthlyDeposit * months;
  return {
    invested: Math.round(invested),
    maturity: Math.round(maturity),
    gain: Math.round(maturity - invested),
  };
}

export function calculatePPF(yearlyDeposit: number, annualRate = 7.1, years = 15) {
  let balance = 0;
  const r = annualRate / 100;
  for (let y = 1; y <= years; y++) {
    balance = (balance + yearlyDeposit) * (1 + r);
  }
  const invested = yearlyDeposit * years;
  return {
    invested: Math.round(invested),
    maturity: Math.round(balance),
    gain: Math.round(balance - invested),
  };
}

export function calculateMIS(deposit: number, annualRate = 7.4) {
  const monthlyIncome = (deposit * (annualRate / 100)) / 12;
  const yearlyIncome = deposit * (annualRate / 100);
  return {
    deposit: Math.round(deposit),
    monthlyIncome: Math.round(monthlyIncome),
    yearlyIncome: Math.round(yearlyIncome),
    fiveYearInterest: Math.round(yearlyIncome * 5),
  };
}

export function calculateSCSS(deposit: number, annualRate = 8.2) {
  const quarterlyIncome = (deposit * (annualRate / 100)) / 4;
  const yearlyIncome = deposit * (annualRate / 100);
  return {
    deposit: Math.round(deposit),
    quarterlyIncome: Math.round(quarterlyIncome),
    yearlyIncome: Math.round(yearlyIncome),
    fiveYearInterest: Math.round(yearlyIncome * 5),
  };
}
