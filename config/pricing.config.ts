/* Every choice in the order form. The form, the schema and the prices share these lists. */
export const PROJECT_TYPES = [
  'landing-page',
  'business-website',
  'web-app-dashboard',
  'payments-integration',
  'data-automation',
] as const;
export const DESIGN_TIERS = ['essential', 'interactive', 'flagship-3d'] as const;
export const TIMELINES = ['flexible', 'standard', 'priority'] as const;
export const INTEGRATIONS = [
  'multilang',
  'payme-click',
  'cms-admin',
  'excel-sync',
  'seo-analytics',
  'telegram-bot',
] as const;
export const BUDGET_BRACKETS = [
  'under-1k',
  '1k-3k',
  '3k-7k',
  '7k-plus',
  'unsure',
] as const;
export const CURRENCIES = ['USD', 'UZS'] as const;

export type ProjectTypeId = (typeof PROJECT_TYPES)[number];
export type DesignTierId = (typeof DESIGN_TIERS)[number];
export type TimelineTierId = (typeof TIMELINES)[number];
export type OrderIntegrationId = (typeof INTEGRATIONS)[number];
export type BudgetBracketId = (typeof BUDGET_BRACKETS)[number];
export type DisplayCurrency = (typeof CURRENCIES)[number];

// TODO(owner): Confirm actual USD -> UZS reference rate and base package prices before enabling NEXT_PUBLIC_PRICING_PUBLIC=true.
export const PRICING_CONFIG = {
  usdToUzsRate: Number(process.env.NEXT_PUBLIC_USD_TO_UZS_RATE) || 12850,
  packages: [
    {
      id: 'landing-page' as ProjectTypeId,
      // TODO(owner): Confirm base starting price and delivery days.
      baseUsd: 750,
      baseWeeks: 2,
      fromCase: 'umomax',
    },
    {
      id: 'business-website' as ProjectTypeId,
      baseUsd: 1600,
      baseWeeks: 3,
      fromCase: 'core-code',
    },
    {
      id: 'web-app-dashboard' as ProjectTypeId,
      baseUsd: 3200,
      baseWeeks: 5,
      fromCase: 'kinora',
    },
    {
      id: 'payments-integration' as ProjectTypeId,
      baseUsd: 1900,
      baseWeeks: 3,
      fromCase: 'kinora',
    },
    {
      id: 'data-automation' as ProjectTypeId,
      baseUsd: 2400,
      baseWeeks: 4,
      fromCase: 'repoaudit',
    },
  ],
  designMultipliers: {
    essential: { multiplier: 1.0, extraWeeks: 0 },
    interactive: { multiplier: 1.25, extraWeeks: 1 },
    'flagship-3d': { multiplier: 1.55, extraWeeks: 2 },
  } satisfies Record<DesignTierId, { multiplier: number; extraWeeks: number }>,
  timelineMultipliers: {
    flexible: { multiplier: 1.0, weekFactor: 1.2 },
    standard: { multiplier: 1.0, weekFactor: 1.0 },
    priority: { multiplier: 1.25, weekFactor: 0.7 },
  } satisfies Record<TimelineTierId, { multiplier: number; weekFactor: number }>,
  integrationsUsd: {
    multilang: 350,
    'payme-click': 550,
    'cms-admin': 700,
    'excel-sync': 600,
    'seo-analytics': 400,
    'telegram-bot': 350,
  } satisfies Record<OrderIntegrationId, number>,
  integrationsWeeks: {
    multilang: 0.5,
    'payme-click': 1,
    'cms-admin': 1,
    'excel-sync': 1,
    'seo-analytics': 0.5,
    'telegram-bot': 0.5,
  } satisfies Record<OrderIntegrationId, number>,
} as const;

export interface OrderEstimateInput {
  projectType: ProjectTypeId;
  designTier: DesignTierId;
  timeline: TimelineTierId;
  integrations: OrderIntegrationId[];
}

export interface OrderEstimateOutput {
  totalUsd: number;
  totalUzs: number;
  estimatedWeeks: number;
  workingDays: number;
}

export function calculateOrderEstimate(
  input: OrderEstimateInput
): OrderEstimateOutput {
  const pkg =
    PRICING_CONFIG.packages.find((p) => p.id === input.projectType) ??
    PRICING_CONFIG.packages[0];

  const design = PRICING_CONFIG.designMultipliers[input.designTier];
  const timeline = PRICING_CONFIG.timelineMultipliers[input.timeline];
  const uniqueIntegrations = Array.from(new Set(input.integrations));

  const integrationUsd = uniqueIntegrations.reduce(
    (sum, id) => sum + PRICING_CONFIG.integrationsUsd[id],
    0
  );
  const integrationWeeks = uniqueIntegrations.reduce(
    (sum, id) => sum + PRICING_CONFIG.integrationsWeeks[id],
    0
  );

  const totalUsd = Math.round(
    (pkg.baseUsd * design.multiplier + integrationUsd) * timeline.multiplier
  );
  const totalUzs =
    Math.round((totalUsd * PRICING_CONFIG.usdToUzsRate) / 50000) * 50000;

  const rawWeeks =
    (pkg.baseWeeks + design.extraWeeks + integrationWeeks) *
    timeline.weekFactor;
  const estimatedWeeks = Math.max(1, Math.round(rawWeeks));
  const workingDays = estimatedWeeks * 5;

  return {
    totalUsd,
    totalUzs,
    estimatedWeeks,
    workingDays,
  };
}

export function formatEstimateAmount(
  amountUsd: number,
  currency: DisplayCurrency
): string {
  if (currency === 'UZS') {
    const uzs =
      Math.round((amountUsd * PRICING_CONFIG.usdToUzsRate) / 50000) * 50000;
    return `${new Intl.NumberFormat('ru-RU').format(uzs)} UZS`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amountUsd);
}
