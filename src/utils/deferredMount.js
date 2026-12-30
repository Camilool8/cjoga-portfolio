import { startTransition } from "react";

// Scheduler behind <DeferredSection>. Projects, Certifications and the
// terminal chapter are the heaviest DOM on the page (live tiles, UI
// shots, a second canvas), all below the fold. Mounted in the first
// commit they made one ~200ms task on a throttled phone. Over a
// prerendered page they mount one at a time once the browser is idle
// instead, each in a placeholder that holds its prerendered height, so
// nothing below moves and a link to #contact or a restored scroll
// position still lands where it should. Without a snapshot (dev, or the
// prerender run itself) they mount immediately.

const DEFERRED_IDS = ["projects", "certifications", "terminal-promo"];
const INTENT = ["scroll", "keydown", "hashchange"];

let heights = null;
let hurried = false;
let scheduled = false;
const queue = [];

const idle = (fn) =>
  window.requestIdleCallback
    ? window.requestIdleCallback(fn, { timeout: 1000 })
    : window.setTimeout(fn, 200);

// Two frames: the section just mounted has been laid out and painted.
const nextFrame = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn));

// How far a placeholder is from the viewport, in pixels (0 = on screen).
function distance({ id }) {
  const box = document.getElementById(id)?.getBoundingClientRect();
  if (!box) return Infinity;
  return Math.max(0, box.top - window.innerHeight, -box.bottom);
}

function schedule() {
  if (scheduled || !queue.length) return;
  scheduled = true;
  if (hurried) nextFrame(pump);
  else idle(pump);
}

function pump() {
  scheduled = false;
  if (!queue.length) return;
  // The section the visitor will reach first goes first.
  const dist = queue.map(distance);
  const [next] = queue.splice(dist.indexOf(Math.min(...dist)), 1);
  startTransition(next.mount);
  schedule();
}

// Any sign the visitor is heading down the page: stop waiting for idle
// time and mount the rest back to back, still one per frame pair. They
// used to mount together here, which put the page's three heaviest
// commits into the first frame of the first scroll.
function hurry() {
  hurried = true;
  INTENT.forEach((e) => window.removeEventListener(e, hurry));
  scheduled = false;
  schedule();
}

// Called by main.jsx before React replaces the prerendered snapshot.
export function captureDeferredHeights(rootEl) {
  if (!rootEl.firstElementChild || window.location.hash) return;
  heights = {};
  DEFERRED_IDS.forEach((id) => {
    heights[id] = document.getElementById(id)?.offsetHeight || 0;
  });
  INTENT.forEach((e) => window.addEventListener(e, hurry, { passive: true }));
}

// The height to hold for `id`, or 0 when it should mount right away.
export function deferredHeight(id) {
  return hurried ? 0 : heights?.[id] || 0;
}

export function scheduleMount(id, mount) {
  queue.push({ id, mount });
  schedule();
}
