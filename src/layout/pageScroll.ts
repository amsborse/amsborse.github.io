/** Instant native scroll helper so in-page jumps feel immediate with zero loop overhead. */
export function glideTo(target: HTMLElement | null) {
  if (!target) return;
  target.scrollIntoView?.({ behavior: "auto", block: "start" });
}
