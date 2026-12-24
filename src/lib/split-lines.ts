/**
 * Copies a title line by line, exactly where the browser wrapped it, so the lines can move on their own.
 * The title itself is only hidden: its size never changes and no text jumps at the start or the end.
 * (GSAP's SplitText re-wraps while it splits. It merged balanced lines into one wide line and broke them again afterwards.)
 */
export function splitLines(title: HTMLElement) {
  // Words, also cut at hyphens, because a line can end there
  const words: { range: Range; rect: DOMRect }[] = [];
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    for (const match of (node.nodeValue ?? "").matchAll(/[^\s\-–]*[\-–]|[^\s\-–]+/g)) {
      const range = document.createRange();
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const rect = range.getBoundingClientRect();
      if (rect.width) words.push({ range, rect });
    }
  }

  const rows: { first: Range; last: Range; top: number; height: number }[] = [];
  for (const { range, rect } of words) {
    const row = rows.at(-1);
    if (row && Math.abs(rect.top - row.top) < row.height / 2) row.last = range;
    else rows.push({ first: range, last: range, top: rect.top, height: rect.height });
  }

  const overlay = document.createElement("span");
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.cssText = "position:absolute;inset:0;visibility:visible;pointer-events:none";

  const lines = rows.map(({ first, last }) => {
    const range = document.createRange();
    range.setStart(first.startContainer, first.startOffset);
    range.setEnd(last.endContainer, last.endOffset);
    let content: Node = range.cloneContents();
    // A line that lies inside a styled span needs a copy of that span around it
    for (let el: Node | null = range.commonAncestorContainer; el && el !== title; el = el.parentNode) {
      if (!(el instanceof Element)) continue;
      const wrapper = el.cloneNode(false);
      wrapper.appendChild(content);
      content = wrapper;
    }
    const line = document.createElement("span");
    line.className = "split-line block";
    line.appendChild(content);
    const mask = document.createElement("span");
    mask.className = "line-mask";
    mask.style.cssText = "position:absolute;left:0;top:0;width:max-content;white-space:nowrap";
    mask.appendChild(line);
    overlay.appendChild(mask);
    return { line, mask, target: first.getBoundingClientRect() };
  });

  const position = title.style.position;
  if (getComputedStyle(title).position === "static") title.style.position = "relative";
  const originals = title.getAnimations({ subtree: true });
  title.appendChild(overlay);

  // Lay every copy exactly over its original
  const offsets = lines.map(({ line, target }) => {
    const text = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    let node = text.nextNode();
    while (node && !node.nodeValue?.trim()) node = text.nextNode();
    const range = document.createRange();
    if (node) {
      const start = (node.nodeValue ?? "").search(/\S/);
      range.setStart(node, start);
      range.setEnd(node, start + 1);
    }
    const copy = range.getBoundingClientRect();
    return { left: target.left - copy.left, top: target.top - copy.top };
  });
  lines.forEach(({ mask }, i) => {
    mask.style.left = `${offsets[i].left}px`;
    mask.style.top = `${offsets[i].top}px`;
  });

  // Moving gradients stay in step with the hidden original
  for (const copy of overlay.getAnimations({ subtree: true })) {
    const original = originals.find((a) => a instanceof CSSAnimation && copy instanceof CSSAnimation && a.animationName === copy.animationName);
    if (original) copy.startTime = original.startTime;
  }
  title.style.visibility = "hidden";

  return {
    lines: lines.map(({ line }) => line),
    revert() {
      overlay.remove();
      title.style.visibility = "";
      title.style.position = position;
    },
  };
}
