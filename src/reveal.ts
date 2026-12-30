/**
 * Scroll reveals, used as a ref: <section ref={reveal}>.
 *
 * Content is visible by default. Only elements below the fold are hidden, only by this script, and
 * only when it can also bring them back. styles.css holds the motion ("Scroll reveals").
 */
const firstSeen = new Map<string, number>();
let observer: IntersectionObserver | undefined;
let observerWorks = false;

const show = (element: Element) => {
  element.setAttribute("data-reveal", "shown");
  observer?.unobserve(element);
};

const showAll = () => document.querySelectorAll('[data-reveal="waiting"]').forEach(show);

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      observerWorks = true;
      for (const { isIntersecting, boundingClientRect, target } of entries) {
        // Also show anything already scrolled past, for example after a jump link.
        if (isIntersecting || boundingClientRect.bottom < 0) show(target);
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  return observer;
}

export function reveal(element: HTMLElement | null) {
  if (!element || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Each page reveals once per visit, so going back never replays it.
  const now = performance.now();
  const seen = firstSeen.get(window.location.pathname) ?? now;
  firstSeen.set(window.location.pathname, seen);
  if (now - seen > 1000) return;

  if (element.getBoundingClientRect().top < window.innerHeight * 0.88) return;

  element.setAttribute("data-reveal", "waiting");
  getObserver().observe(element);
  // An observer always reports once straight away. If it hasn't, show everything.
  window.setTimeout(() => {
    if (!observerWorks) showAll();
  }, 1500);

  return () => observer?.unobserve(element);
}
