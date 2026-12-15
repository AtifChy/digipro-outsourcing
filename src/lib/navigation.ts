export const NAVIGATION_KEY = "digipro:navigate";
export const NAVIGATION_TTL = 15_000;

/**
 * Remember which section a link on another page is heading for, so the
 * destination can follow it like an in-page nav link instead of jumping.
 * Call this from a click handler before the browser navigates.
 */
export function markSectionNavigation(target: string) {
  if (!target) return;
  try {
    sessionStorage.setItem(NAVIGATION_KEY, JSON.stringify({ target, at: Date.now() }));
  } catch {
    // The link still follows its hash when storage is unavailable.
  }
}
