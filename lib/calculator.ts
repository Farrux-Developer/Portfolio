export type SolutionTypeId = 'promo' | 'ecommerce' | 'saas' | 'design-system';
export type ComplexityId = 'minimalist' | 'interactive' | 'immersive';
export type PageScaleId = 'landing' | 'small' | 'medium' | 'portal';
export type AddonId = 'i18n' | 'cms' | 'payments' | 'seo';

export interface CalculatorInput {
  solutionType: SolutionTypeId;
  complexity: ComplexityId;
  pageScale: PageScaleId;
  addons: AddonId[];
}

export interface CalculatorEstimate {
  totalUsd: number;
  estimatedWeeks: number;
  workingDays: number;
}

const SOLUTION_BASE_USD: Record<SolutionTypeId, number> = {
  promo: 2500,
  ecommerce: 4200,
  saas: 5800,
  'design-system': 3600,
};

const SOLUTION_BASE_WEEKS: Record<SolutionTypeId, number> = {
  promo: 3,
  ecommerce: 5,
  saas: 6,
  'design-system': 4,
};

const COMPLEXITY_MULTIPLIER: Record<ComplexityId, number> = {
  minimalist: 1.0,
  interactive: 1.25,
  immersive: 1.55,
};

const COMPLEXITY_EXTRA_WEEKS: Record<ComplexityId, number> = {
  minimalist: 0,
  interactive: 1,
  immersive: 2,
};

const PAGE_SCALE_USD: Record<PageScaleId, number> = {
  landing: 0,
  small: 900,
  medium: 1900,
  portal: 3400,
};

const PAGE_SCALE_WEEKS: Record<PageScaleId, number> = {
  landing: 0,
  small: 1,
  medium: 2,
  portal: 4,
};

const ADDON_USD: Record<AddonId, number> = {
  i18n: 450,
  cms: 850,
  payments: 750,
  seo: 600,
};

const ADDON_WEEKS: Record<AddonId, number> = {
  i18n: 0.5,
  cms: 1,
  payments: 1,
  seo: 0.5,
};

export function calculateEstimate(input: CalculatorInput): CalculatorEstimate {
  const base = SOLUTION_BASE_USD[input.solutionType];
  const scaleAdd = PAGE_SCALE_USD[input.pageScale];
  const multiplier = COMPLEXITY_MULTIPLIER[input.complexity];
  const uniqueAddons = Array.from(new Set(input.addons));
  const addonsCost = uniqueAddons.reduce((sum, id) => sum + ADDON_USD[id], 0);

  const totalUsd = Math.round((base + scaleAdd) * multiplier + addonsCost);

  const rawWeeks =
    SOLUTION_BASE_WEEKS[input.solutionType] +
    COMPLEXITY_EXTRA_WEEKS[input.complexity] +
    PAGE_SCALE_WEEKS[input.pageScale] +
    uniqueAddons.reduce((sum, id) => sum + ADDON_WEEKS[id], 0);

  const estimatedWeeks = Math.max(2, Math.round(rawWeeks));
  const workingDays = estimatedWeeks * 5;

  return {
    totalUsd,
    estimatedWeeks,
    workingDays,
  };
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
