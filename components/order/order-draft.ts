import type {
  BudgetBracketId,
  DesignTierId,
  DisplayCurrency,
  OrderIntegrationId,
  ProjectTypeId,
  TimelineTierId,
} from '@/config/pricing.config';

export const STEPS = [1, 2, 3, 4, 5] as const;
export type OrderStep = (typeof STEPS)[number];
export const LAST_STEP = 5;

export type OrderDraft = {
  step: OrderStep;
  projectType: ProjectTypeId;
  designTier: DesignTierId;
  integrations: OrderIntegrationId[];
  timeline: TimelineTierId;
  budgetBracket: BudgetBracketId;
  currency: DisplayCurrency;
  name: string;
  company: string;
  contactChannel: 'telegram' | 'email' | 'phone';
  contactValue: string;
  email: string;
  notes: string;
  referenceCase: string;
};

export const EMPTY_DRAFT: OrderDraft = {
  step: 1,
  projectType: 'landing-page',
  designTier: 'interactive',
  integrations: ['seo-analytics'],
  timeline: 'standard',
  budgetBracket: 'unsure',
  currency: 'USD',
  name: '',
  company: '',
  contactChannel: 'telegram',
  contactValue: '',
  email: '',
  notes: '',
  referenceCase: '',
};

/*
 * The draft survives a reload, but not the tab. Storage can be full, blocked or
 * hold broken data. In each case the form simply works without it.
 */
const STORAGE_KEY = 'farrux-order-draft-v1';

export function loadDraft(): Partial<OrderDraft> {
  try {
    return JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? '{}');
  } catch {
    return {};
  }
}

export function saveDraft(draft: OrderDraft): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // See above.
  }
}

export function clearDraft(): void {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // See above.
  }
}
