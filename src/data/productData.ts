import type { InvoiceLineItem } from '../utils/financialCalculations.ts';

export interface ProductScreenTab {
  id: string;
  label: string;
  title: string;
  caption: string;
  screenshot: string;
  metrics: Array<{ label: string; value: string; note: string }>;
}

export const PRODUCT_SCREEN_TABS: ProductScreenTab[] = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'Treasury snapshot',
    caption:
      'Recorded balance, settled monthly receipts, outstanding receivables, spending and Sentinel signals reconciled directly against the ledger.',
    screenshot: '/screenshots/dashboard.webp',
    metrics: [
      { label: 'Recorded balance', value: '$18,420.50', note: 'Opening balance + settled ledger' },
      { label: 'Incoming this month', value: '$7,250.00', note: 'Settled receipts · Nov 2026' },
      { label: 'Outstanding receivables', value: '$5,490.00', note: '1 overdue · never counted as cash' },
      { label: 'Monthly expenses', value: '$4,380.20', note: 'Recorded expense entries' },
    ],
  },
  {
    id: 'invoices',
    label: 'Invoices',
    title: 'Invoice operations & PayPal reconciliation',
    caption:
      'Create invoices with integer-cent accuracy, render server-side PDFs, deliver via SMTP or PayPal, and track server-verified settlement timelines.',
    screenshot: '/screenshots/invoices.webp',
    metrics: [
      { label: 'Drafts', value: '$5,550.00', note: '2 drafts · not yet sent' },
      { label: 'Sent · awaiting', value: '$3,090.00', note: '2 invoices outstanding' },
      { label: 'Overdue', value: '$2,400.00', note: '1 past due · collect first' },
      { label: 'Settled this month', value: '$7,250.00', note: '3 paid · Nov 2026' },
    ],
  },
  {
    id: 'transactions',
    label: 'Transactions',
    title: 'Verified transaction ledger',
    caption:
      'Searchable ledger of settled, pending, refunded and failed records with inflow/outflow totals, invoice references and CSV export.',
    screenshot: '/screenshots/transactions.webp',
    metrics: [
      { label: 'Total inflow', value: '$8,150.00', note: '4 settled receipts' },
      { label: 'Total outflow', value: '$4,945.00', note: '16 settled disbursements' },
      { label: 'Net settled', value: '$3,205.00', note: '20 settled records' },
      { label: 'Pending records', value: '0', note: 'All demo ledger rows settled' },
    ],
  },
  {
    id: 'budgets',
    label: 'Budgets',
    title: 'Monthly category budgets',
    caption:
      'Category spending limits calculated server-side from recorded expenses with clear On track, Near limit and Over thresholds.',
    screenshot: '/screenshots/budgets.webp',
    metrics: [
      { label: 'Combined limit', value: '$6,500.00', note: '4 category budgets · Nov 2026' },
      { label: 'Spent against limits', value: '$4,380.20', note: '67.4% of combined limits' },
      { label: 'Remaining', value: '$2,119.80', note: 'Under combined limits' },
      { label: 'Needs attention', value: '2', note: '0 over · 2 near limit (80–99%)' },
    ],
  },
  {
    id: 'cash-flow',
    label: 'Cash Flow',
    title: '7-day and 30-day liquidity scenarios',
    caption:
      'Projects recorded balances against detected recurring outflows under Baseline and Conservative scenarios without treating unpaid invoices as cash.',
    screenshot: '/screenshots/cash-flow.webp',
    metrics: [
      { label: 'Recorded balance', value: '$18,420.50', note: 'Today · Nov 11, 2026' },
      { label: 'Scheduled outflows (30D)', value: '$603.00', note: 'Baseline detected recurring' },
      { label: 'Projected balance (Day 30)', value: '$17,817.50', note: 'Baseline · -$603.00 vs today' },
      { label: 'Unpaid receivables', value: '$5,490.00', note: 'Displayed separately' },
    ],
  },
  {
    id: 'sentinel',
    label: 'Sentinel',
    title: 'Recurring-charge intelligence',
    caption:
      'Surfaces repeating charges once at least three matching ledger observations exist, flagging price increases and overlapping vendors.',
    screenshot: '/screenshots/sentinel.webp',
    metrics: [
      { label: 'Detected recurring spend', value: '$603.00/mo', note: '$7,236.00 annualised' },
      { label: 'Recurring patterns', value: '4', note: 'Min. 3 observations each' },
      { label: 'Open reviews', value: '4', note: 'User decision required' },
      { label: 'Usage telemetry', value: 'Not connected', note: 'No usage claims made' },
    ],
  },
  {
    id: 'copilot',
    label: 'Copilot',
    title: 'Evidence-grounded Finance Copilot',
    caption:
      'Deterministic TypeScript calculates every figure, count and evidence link first; optional AI phrasing explains those verified facts only.',
    screenshot: '/screenshots/copilot.webp',
    metrics: [
      { label: 'Math engine', value: 'Deterministic', note: 'Integer USD cents in TypeScript' },
      { label: 'Record mutations', value: 'Read-only', note: 'Cannot move money or send invoices' },
      { label: 'Evidence links', value: 'Included', note: 'Every answer cites source rows' },
      { label: 'Fallback mode', value: 'Local facts', note: 'Works even without AI key' },
    ],
  },
];

export interface DemoInvoiceSample {
  id: string;
  customer: string;
  email: string;
  issued: string;
  due: string;
  status: 'PAID' | 'DRAFT';
  paypalStatus: string;
  items: InvoiceLineItem[];
  timeline: Array<{ label: string; timestamp: string; detail: string; completed: boolean }>;
}

export const DEMO_INVOICES: Record<'settled' | 'draft', DemoInvoiceSample> = {
  settled: {
    id: 'INV-1054',
    customer: 'Forma Labs',
    email: 'billing@forma.example',
    issued: 'Oct 7, 2026',
    due: 'Nov 6, 2026',
    status: 'PAID',
    paypalStatus: 'Reconciled via server evidence',
    items: [
      {
        id: 'line-1',
        title: 'Design System Document',
        description: 'Component usage and accessibility rules',
        quantity: 1,
        unitCents: 120000,
      },
      {
        id: 'line-2',
        title: 'Component Library Build',
        description: 'Production React primitives',
        quantity: 1,
        unitCents: 200000,
      },
    ],
    timeline: [
      { label: 'Draft created', timestamp: 'Oct 7, 2026 · 10:00 AM', detail: 'Integer totals locked server-side', completed: true },
      { label: 'Sent to customer', timestamp: 'Oct 7, 2026 · 10:02 AM', detail: 'PDF & public payment link generated', completed: true },
      { label: 'Webhook event verified', timestamp: 'Nov 8, 2026 · 10:20 AM', detail: 'INVOICING.INVOICE.PAID signature verified', completed: true },
      { label: 'Ledger reconciled', timestamp: 'Nov 8, 2026 · 10:20 AM', detail: 'Settled +$3,200.00 recorded in ledger', completed: true },
    ],
  },
  draft: {
    id: 'INV-1058',
    customer: 'Forma Labs',
    email: 'billing@forma.example',
    issued: 'Nov 11, 2026',
    due: 'Dec 11, 2026',
    status: 'DRAFT',
    paypalStatus: 'Not sent · awaiting dispatch',
    items: [
      {
        id: 'line-3',
        title: 'Design Architecture Retainer',
        description: 'November product systems sprint',
        quantity: 1,
        unitCents: 300000,
      },
      {
        id: 'line-4',
        title: 'Accessibility Verification Audit',
        description: 'Keyboard & contrast sign-off across core flows',
        quantity: 1,
        unitCents: 150000,
      },
    ],
    timeline: [
      { label: 'Draft created', timestamp: 'Nov 11, 2026 · 09:15 AM', detail: 'Saved locally · no email sent yet', completed: true },
      { label: 'Sent to customer', timestamp: 'Pending dispatch', detail: 'Requires SMTP or PayPal credentials to deliver', completed: false },
      { label: 'Webhook event verified', timestamp: 'Awaiting settlement', detail: 'Browser return alone never marks paid', completed: false },
      { label: 'Ledger reconciled', timestamp: 'Awaiting settlement', detail: 'Excluded from cash balance until settled', completed: false },
    ],
  },
};

export interface DemoTransaction {
  id: string;
  date: string;
  counterparty: string;
  subtitle: string;
  category: string;
  invoiceRef: string;
  direction: 'in' | 'out';
  status: 'Settled' | 'Pending';
  amountCents: number;
}

export const DEMO_TRANSACTIONS: DemoTransaction[] = [
  {
    id: 'tx-1',
    date: 'Nov 8, 2026',
    counterparty: 'Forma Labs',
    subtitle: 'Payment received · INV-1054',
    category: 'Client payments',
    invoiceRef: 'INV-1054',
    direction: 'in',
    status: 'Settled',
    amountCents: 320000,
  },
  {
    id: 'tx-2',
    date: 'Nov 5, 2026',
    counterparty: 'Helio Ventures',
    subtitle: 'Payment received · INV-1050',
    category: 'Client payments',
    invoiceRef: 'INV-1050',
    direction: 'in',
    status: 'Settled',
    amountCents: 280000,
  },
  {
    id: 'tx-3',
    date: 'Nov 4, 2026',
    counterparty: 'CloudDesk Pro',
    subtitle: 'Workspace subscription · +8.9% change',
    category: 'Software',
    invoiceRef: '—',
    direction: 'out',
    status: 'Settled',
    amountCents: -4900,
  },
  {
    id: 'tx-4',
    date: 'Nov 3, 2026',
    counterparty: 'Wren & Field',
    subtitle: 'Payment received · INV-1052',
    category: 'Client payments',
    invoiceRef: 'INV-1052',
    direction: 'in',
    status: 'Settled',
    amountCents: 125000,
  },
  {
    id: 'tx-5',
    date: 'Nov 2, 2026',
    counterparty: 'Amazon Web Services',
    subtitle: 'Cloud hosting · monthly',
    category: 'Software',
    invoiceRef: '—',
    direction: 'out',
    status: 'Settled',
    amountCents: -34000,
  },
  {
    id: 'tx-6',
    date: 'Oct 29, 2026',
    counterparty: 'Figma',
    subtitle: 'Design seats · recurring',
    category: 'Software',
    invoiceRef: '—',
    direction: 'out',
    status: 'Settled',
    amountCents: -7500,
  },
];

export const DEMO_BUDGETS = [
  { id: 'b-1', category: 'Software', spentCents: 121820, limitCents: 260000 },
  { id: 'b-2', category: 'Contractors', spentCents: 185000, limitCents: 250000 },
  { id: 'b-3', category: 'Marketing', spentCents: 79200, limitCents: 80000 },
  { id: 'b-4', category: 'Travel & Ops', spentCents: 52000, limitCents: 60000 },
];

export interface SentinelPattern {
  id: string;
  vendor: string;
  amountCents: number;
  cadence: string;
  observations: number;
  confidence: 'Medium confidence' | 'High confidence';
  signalType: 'Renewal soon' | 'Possible overlap' | 'New pattern' | 'Price change';
  deltaLabel?: string;
  nextExpected: string;
  summary: string;
  observationDates: Array<{ date: string; amountCents: number }>;
}

export const SENTINEL_PATTERNS: SentinelPattern[] = [
  {
    id: 'aws',
    vendor: 'Amazon Web Services',
    amountCents: 34000,
    cadence: 'Monthly',
    observations: 3,
    confidence: 'Medium confidence',
    signalType: 'Renewal soon',
    nextExpected: 'Dec 2, 2026',
    summary:
      'Three matching monthly charges of $340.00 detected. Next charge estimated for 2026-12-02 from the 30-day interval.',
    observationDates: [
      { date: 'Sep 2, 2026', amountCents: 34000 },
      { date: 'Oct 2, 2026', amountCents: 34000 },
      { date: 'Nov 2, 2026', amountCents: 34000 },
    ],
  },
  {
    id: 'global-metrics',
    vendor: 'Global Metrics Hub',
    amountCents: 13900,
    cadence: 'Monthly',
    observations: 3,
    confidence: 'Medium confidence',
    signalType: 'Possible overlap',
    nextExpected: 'Nov 26, 2026',
    summary:
      'Three recurring analytics charges match a similar category profile to other Software subscriptions in your ledger.',
    observationDates: [
      { date: 'Aug 26, 2026', amountCents: 13900 },
      { date: 'Sep 26, 2026', amountCents: 13900 },
      { date: 'Oct 26, 2026', amountCents: 13900 },
    ],
  },
  {
    id: 'figma',
    vendor: 'Figma',
    amountCents: 7500,
    cadence: 'Monthly',
    observations: 3,
    confidence: 'Medium confidence',
    signalType: 'New pattern',
    nextExpected: 'Nov 29, 2026',
    summary:
      'Three matching monthly charges of $75.00 detected. Minimum observation threshold reached; usage data is not connected.',
    observationDates: [
      { date: 'Aug 29, 2026', amountCents: 7500 },
      { date: 'Sep 29, 2026', amountCents: 7500 },
      { date: 'Oct 29, 2026', amountCents: 7500 },
    ],
  },
  {
    id: 'clouddesk',
    vendor: 'CloudDesk Pro',
    amountCents: 4900,
    cadence: 'Monthly',
    observations: 5,
    confidence: 'High confidence',
    signalType: 'Price change',
    deltaLabel: '+8.9%',
    nextExpected: 'Dec 4, 2026',
    summary:
      'Five monthly observations recorded. The most recent charge rose from $45.00 to $49.00 (+8.9%) on Nov 4, 2026.',
    observationDates: [
      { date: 'Sep 4, 2026', amountCents: 4500 },
      { date: 'Oct 4, 2026', amountCents: 4500 },
      { date: 'Nov 4, 2026', amountCents: 4900 },
    ],
  },
];

export interface CopilotScenario {
  id: string;
  question: string;
  headlineFigure: string;
  figureLabel: string;
  answer: string;
  calculationSteps: string[];
  evidenceRefs: Array<{ title: string; detail: string }>;
}

export const COPILOT_SCENARIOS: CopilotScenario[] = [
  {
    id: 'cashflow-outlook-30d',
    question: 'Summarise my 30-day cash-flow outlook.',
    headlineFigure: '$17,817.50',
    figureLabel: 'Projected Day 30 balance (Baseline)',
    answer:
      'Starting from a settled recorded balance of $18,420.50, deducting $603.00 in detected 30-day baseline recurring outflows yields $17,817.50 ($17,757.20 under the conservative +10% buffer). Unpaid receivables of $5,490.00 are tracked separately and excluded from projected cash.',
    calculationSteps: [
      'Recorded balance today: $18,420.50 (settled ledger position only)',
      'Less 30D baseline recurring outflows (4 Sentinel patterns): -$603.00 -> $17,817.50',
      'Conservative (+10%) scenario: -$663.30 -> $17,757.20 · Unpaid receivables ($5,490.00) excluded',
    ],
    evidenceRefs: [
      { title: 'Cash Flow · 30D Baseline', detail: 'Recorded $18,420.50 minus $603.00 scheduled outflows' },
      { title: 'Receivables · Separate track', detail: '$5,490.00 unpaid ($2,400.00 overdue INV-1048)' },
    ],
  },
  {
    id: 'recurring-30d',
    question: 'How much are my recurring expenses over the next 30 days?',
    headlineFigure: '$603.00',
    figureLabel: 'Detected 30-day recurring outflows (Baseline)',
    answer:
      'Based on 4 recurring patterns verified across at least 3 ledger observations each, your baseline recurring outflows over the next 30 days total $603.00 ($663.30 under the conservative +10% buffer).',
    calculationSteps: [
      'Amazon Web Services ($340.00) + Global Metrics Hub ($139.00) + Figma ($75.00) + CloudDesk Pro ($49.00)',
      'Baseline total = 60,300 integer cents ($603.00)',
      'Conservative 10% buffer = 66,330 integer cents ($663.30)',
    ],
    evidenceRefs: [
      { title: 'Sentinel · 4 active patterns', detail: 'Minimum 3 matching ledger observations per vendor' },
      { title: 'Cash Flow · 30D Baseline', detail: 'Projected balance $17,817.50 from $18,420.50 recorded' },
    ],
  },
  {
    id: 'overdue-invoices',
    question: 'Which invoices are overdue?',
    headlineFigure: '$2,400.00',
    figureLabel: '1 overdue receivable · excluded from cash balance',
    answer:
      'One invoice is currently past due: INV-1048 for Acme Studios ($2,400.00), due Nov 1, 2026. Outstanding receivables total $5,490.00 across 3 unpaid invoices and are never counted as available cash.',
    calculationSteps: [
      'Filter invoices where status = OVERDUE -> 1 record (INV-1048)',
      'Overdue sum = $2,400.00; Sent awaiting = $3,090.00',
      'Total unpaid receivables = $5,490.00',
    ],
    evidenceRefs: [
      { title: 'INV-1048 · Acme Studios', detail: 'Due Nov 1, 2026 · $2,400.00' },
      { title: 'Receivables ledger rule', detail: 'Unpaid invoices excluded from recorded cash ($18,420.50)' },
    ],
  },
  {
    id: 'budget-limits',
    question: 'Which budgets are close to their limits?',
    headlineFigure: '2 of 4',
    figureLabel: 'Categories between 80% and 99% utilisation',
    answer:
      'Two November 2026 category budgets are in the Near Limit band (80–99%): Marketing is at 99.0% ($792.00 of $800.00, $8.00 remaining) and Travel & Ops is at 86.7% ($520.00 of $600.00, $80.00 remaining).',
    calculationSteps: [
      'Marketing: 79,200 / 80,000 cents = 99.0% (Near limit)',
      'Travel & Ops: 52,000 / 60,000 cents = 86.7% (Near limit)',
      'Combined spend: $4,380.20 of $6,500.00 (67.4%)',
    ],
    evidenceRefs: [
      { title: 'Marketing budget', detail: '$792.00 spent · $8.00 remaining' },
      { title: 'Travel & Ops budget', detail: '$520.00 spent · $80.00 remaining' },
    ],
  },
  {
    id: 'afford-800',
    question: 'Can we afford an additional $800 expense?',
    headlineFigure: '$17,017.50',
    figureLabel: 'Remaining baseline 30D cash after $800.00',
    answer:
      'Your recorded balance is $18,420.50. After accounting for $603.00 in baseline 30-day recurring outflows and an additional $800.00 expense, projected 30-day cash would be $17,017.50 ($16,957.20 conservative). This does not rely on collecting unpaid receivables.',
    calculationSteps: [
      'Recorded balance: $18,420.50',
      'Less 30D baseline recurring outflows: -$603.00 -> $17,817.50',
      'Less hypothetical expense: -$800.00 -> $17,017.50',
    ],
    evidenceRefs: [
      { title: 'Recorded balance', detail: '$18,420.50 settled in local ledger' },
      { title: 'Cash Flow · 30D Conservative', detail: '$16,957.20 after +10% outflow buffer' },
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-mergin',
    question: 'What is Mergin?',
    answer:
      'Mergin is a unified financial management workspace for small businesses. It brings together business financial overview, invoicing and PayPal payment reconciliation, transaction ledgers, expense tracking, monthly category budgets, 7-day and 30-day cash-flow scenarios, Sentinel recurring-charge intelligence, and an evidence-grounded Finance Copilot.',
  },
  {
    id: 'who-is-it-for',
    question: 'Who is Mergin designed for?',
    answer:
      'Mergin is built for small businesses, independent studios, consultancies and service-led operators who want clear visibility across invoices, recorded ledger activity, budgets and upcoming recurring obligations without switching across disconnected spreadsheets and billing tools.',
  },
  {
    id: 'capabilities',
    question: 'What financial capabilities does Mergin provide?',
    answer:
      'The workspace includes treasury overview metrics, integer-cent invoice drafting with server-side PDF rendering and SMTP email delivery, PayPal invoice creation and webhook reconciliation, a searchable transaction ledger with CSV exports, expense and monthly budget tracking, 7-day and 30-day cash-flow forecasting, Sentinel pattern detection, and a read-only Finance Copilot.',
  },
  {
    id: 'paypal-reconciliation',
    question: 'How does PayPal reconciliation work?',
    answer:
      'PayPal integration requires valid server-side PayPal OAuth and Webhook ID credentials. Returning from a hosted PayPal page only displays a processing state while polling the backend; invoice payment status changes strictly from server-side evidence or signature-verified PayPal webhooks (such as INVOICING.INVOICE.PAID), never from a browser redirect.',
  },
  {
    id: 'sentinel-detection',
    question: 'What does Sentinel actually detect?',
    answer:
      'Sentinel scans your recorded transaction ledger and reports a recurring charge only after at least three matching observations exist. It surfaces confidence levels, price changes and potential vendor overlaps. Because subscription usage telemetry is not connected, Sentinel never claims whether a service is actively used or unused, and review decisions remain yours.',
  },
  {
    id: 'copilot-work',
    question: 'How does the Finance Copilot work?',
    answer:
      'All monetary totals, counts, budget percentages and evidence references are calculated deterministically in TypeScript against your recorded ledger before any optional AI provider phrasing (OpenRouter or Gemini). If no AI provider key is configured, Mergin returns the deterministic factual answer directly. The Copilot cannot move money, send invoices or modify records.',
  },
  {
    id: 'early-access',
    question: 'When will early access become available?',
    answer:
      'Early access invites are being prepared as we finalise onboarding and production readiness. Joining the waitlist registers your interest so we can reach out when access opens, while the open repository and demonstration workspace remain available for evaluation.',
  },
];
