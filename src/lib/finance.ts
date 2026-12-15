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
