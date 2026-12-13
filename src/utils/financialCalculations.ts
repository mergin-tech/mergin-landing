export interface InvoiceLineItem {
  id: string;
  title: string;
  description: string;
  quantity: number;
  unitCents: number;
}

export interface InvoiceTotals {
  subtotalCents: number;
  taxCents: number;
  discountCents: number;
  totalCents: number;
}

export function formatCents(cents: number, includeSign = false): string {
  const abs = Math.abs(cents);
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(abs / 100);

  if (cents < 0) return `-${formatted}`;
  if (includeSign && cents > 0) return `+${formatted}`;
  return formatted;
}

export function computeInvoiceTotals(
  items: InvoiceLineItem[],
  taxRatePercent = 0,
  discountCents = 0,
): InvoiceTotals {
  const subtotalCents = items.reduce(
    (sum, item) => sum + Math.round(item.quantity * item.unitCents),
    0,
  );
  const clampedDiscount = Math.max(0, Math.min(discountCents, subtotalCents));
  const taxableCents = subtotalCents - clampedDiscount;
  const taxCents = Math.round((taxableCents * taxRatePercent) / 100);
  const totalCents = taxableCents + taxCents;

  return {
    subtotalCents,
    taxCents,
    discountCents: clampedDiscount,
    totalCents,
  };
}

export type CashFlowHorizon = 7 | 30;
export type CashFlowScenario = 'baseline' | 'conservative';

export interface CashFlowProjection {
  recordedBalanceCents: number;
  confirmedReceiptsCents: number;
  scheduledOutflowsCents: number;
  projectedBalanceCents: number;
  outstandingReceivablesCents: number;
  bufferPercent: number;
}

export function computeCashFlowProjection(params: {
  recordedBalanceCents: number;
  confirmedReceiptsCents: number;
  outstandingReceivablesCents: number;
  baseSevenDayOutflowsCents: number;
  baseThirtyDayOutflowsCents: number;
  horizon: CashFlowHorizon;
  scenario: CashFlowScenario;
}): CashFlowProjection {
  const baseOutflow =
    params.horizon === 7 ? params.baseSevenDayOutflowsCents : params.baseThirtyDayOutflowsCents;
  const bufferPercent = params.scenario === 'conservative' ? 10 : 0;
  const scheduledOutflowsCents = Math.round(baseOutflow * (1 + bufferPercent / 100));
  const projectedBalanceCents = params.recordedBalanceCents - scheduledOutflowsCents;

  return {
    recordedBalanceCents: params.recordedBalanceCents,
    confirmedReceiptsCents: params.confirmedReceiptsCents,
    scheduledOutflowsCents,
    projectedBalanceCents,
    outstandingReceivablesCents: params.outstandingReceivablesCents,
    bufferPercent,
  };
}

export type BudgetStatus = 'On track' | 'Near limit' | 'Over limit';

export function computeBudgetUtilisation(spentCents: number, limitCents: number): {
  percent: number;
  remainingCents: number;
  status: BudgetStatus;
} {
  if (limitCents <= 0) {
    return { percent: 0, remainingCents: 0, status: 'On track' };
  }
  const percent = Math.round((spentCents / limitCents) * 1000) / 10;
  const remainingCents = limitCents - spentCents;
  let status: BudgetStatus = 'On track';
  if (percent >= 100) {
    status = 'Over limit';
  } else if (percent >= 80) {
    status = 'Near limit';
  }
  return { percent, remainingCents, status };
}
