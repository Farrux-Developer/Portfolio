/* A slow page must not freeze the screen: after this long it changes without animation. */
const LONGEST_WAIT = 450;

let latest: ViewTransition | undefined;
let pageIsReady: (() => void) | undefined;

/** The project whose screens fly to their place on the next page. */
let flying: string | undefined;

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
 *
 * With the address of the next page, the screens of a project grow into its case
 * study, and shrink back into their card on the way out.
 */
export function runPageTransition(navigate: () => void, to = ''): void {
  if (!canAnimateViews()) {
    navigate();
    return;
  }

  const { dataset } = document.documentElement;
  dataset.navigating = '';

  land();
  const project = to && (projectIn(to) ?? projectIn(window.location.pathname));
  if (project && liftOff(project)) flying = project;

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
    if (transition !== latest) return;
    delete dataset.navigating;
    land();
  });
}

export function finishPageTransition(): void {
  if (flying) {
    /* They are already built, so they skip their own opening animation. */
    liftOff(flying)?.setAttribute('data-arrived', '');
  }
  pageIsReady?.();
  pageIsReady = undefined;
}

/** "/ru/work/kinora" → "kinora" */
export function projectIn(path: string): string | undefined {
  return path.match(/\/work\/([^/?#]+)/)?.[1];
}

/** Marks a project's screens for motion.css, if the visitor can see them. */
function liftOff(project: string): Element | undefined {
  const screens = [...document.querySelectorAll(`[data-project="${project}"]`)].find(
    (element) => {
      const { top, bottom } = element.getBoundingClientRect();
      return bottom > 0 && top < window.innerHeight;
    }
  );
  screens?.setAttribute('data-flying', '');
  return screens;
}

function land() {
  flying = undefined;
  document
    .querySelectorAll('[data-flying]')
    .forEach((element) => element.removeAttribute('data-flying'));
}
