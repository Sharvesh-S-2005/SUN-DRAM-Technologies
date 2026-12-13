/**
 * Persistent, route-independent background: pure black, nothing else. Renders once in the root layout so it doesn't
 * flash between page navigations.
 */
export function Background() {
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-black" />;
}
