/* A slow page must not freeze the screen: after this long it changes without animation. */
const LONGEST_WAIT = 450;

let latest: ViewTransition | undefined;
let pageIsReady: (() => void) | undefined;

/** False for reduced motion, older browsers and pages that loaded without their scripts. */
export function canAnimateViews(): boolean {
  return (
    'startViewTransition' in document &&
    document.documentElement.dataset.motion === 'on'
  );
}

/**
 * Animates a navigation with the browser's View Transitions. `navigate` starts
 * it, and the new page calls finishPageTransition() once it is on screen.
 */
export function runPageTransition(navigate: () => void): void {
  if (!canAnimateViews()) {
    navigate();
    return;
  }

  const { dataset } = document.documentElement;
  dataset.navigating = '';

  const transition = document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        const timeout = window.setTimeout(() => {
          transition.skipTransition();
          resolve();
        }, LONGEST_WAIT);
        pageIsReady = () => {
          window.clearTimeout(timeout);
          resolve();
        };
        navigate();
      })
  );
  latest = transition;

  /* Skipping rejects `ready`. That is expected, not an error. */
  transition.ready.catch(() => {});
  transition.finished.finally(() => {
    /* A second click replaces the first transition, which then ends early. */
    if (transition === latest) delete dataset.navigating;
  });
}

export function finishPageTransition(): void {
  pageIsReady?.();
  pageIsReady = undefined;
}
