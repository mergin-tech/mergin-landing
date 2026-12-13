import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeBudgetUtilisation,
  computeCashFlowProjection,
  computeInvoiceTotals,
  formatCents,
} from './financialCalculations.ts';

test('formatCents formats positive, negative, and signed currency cleanly', () => {
  assert.equal(formatCents(1842050), '$18,420.50');
  assert.equal(formatCents(-4900), '-$49.00');
  assert.equal(formatCents(320000, true), '+$3,200.00');
});

test('computeInvoiceTotals calculates subtotal, discount, tax, and total in integer cents', () => {
  const totals = computeInvoiceTotals(
    [
      {
        id: '1',
        title: 'Design System Document',
        description: 'Component usage and accessibility rules',
        quantity: 1,
        unitCents: 120000,
      },
      {
        id: '2',
        title: 'Component Library Build',
        description: 'Production React primitives',
        quantity: 1,
        unitCents: 200000,
      },
    ],
    0,
    0,
  );
  assert.equal(totals.subtotalCents, 320000);
  assert.equal(totals.totalCents, 320000);
});

test('computeCashFlowProjection applies 10% conservative buffer to outflows and excludes receivables', () => {
  const baseline = computeCashFlowProjection({
    recordedBalanceCents: 1842050,
    confirmedReceiptsCents: 725000,
    outstandingReceivablesCents: 549000,
    baseSevenDayOutflowsCents: 21400,
    baseThirtyDayOutflowsCents: 60300,
    horizon: 30,
    scenario: 'baseline',
  });
  assert.equal(baseline.scheduledOutflowsCents, 60300);
  assert.equal(baseline.projectedBalanceCents, 1781750);

  const conservative = computeCashFlowProjection({
    recordedBalanceCents: 1842050,
    confirmedReceiptsCents: 725000,
    outstandingReceivablesCents: 549000,
    baseSevenDayOutflowsCents: 21400,
    baseThirtyDayOutflowsCents: 60300,
    horizon: 30,
    scenario: 'conservative',
  });
  assert.equal(conservative.scheduledOutflowsCents, 66330);
  assert.equal(conservative.projectedBalanceCents, 1775720);
});

test('computeBudgetUtilisation enforces 80% and 100% thresholds', () => {
  assert.equal(computeBudgetUtilisation(121820, 260000).status, 'On track');
  assert.equal(computeBudgetUtilisation(79200, 80000).status, 'Near limit');
  assert.equal(computeBudgetUtilisation(81000, 80000).status, 'Over limit');
});
