/**
 * Smoothly scrolls to a section on the page without adding `#hash` to the URL bar.
 * Clears any stale URL hash via `replaceState` so the clean root URL is preserved.
 */
export function scrollToSection(sectionId: string): void {
  if (typeof window === "undefined") return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

  if (sectionId === "home") {
    window.scrollTo({ top: 0, behavior });
  } else {
    document.getElementById(sectionId)?.scrollIntoView({ behavior });
  }

  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }
}
