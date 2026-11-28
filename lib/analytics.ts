'use client';

export type TelemetryEventName =
  | 'hero_order_cta_click'
  | 'work_case_open'
  | 'service_page_open'
  | 'order_step_advance'
  | 'order_submit_success'
  | 'order_submit_error'
  | 'locale_switch'
  | 'command_palette_open';

export function trackEvent(
  event: TelemetryEventName,
  props?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  try {
    const win = window as Window & {
      va?: (action: string, payload?: Record<string, unknown>) => void;
    };
    win.va?.('event', { name: event, ...props });
  } catch {
    // Non-fatal analytics guard
  }
}
