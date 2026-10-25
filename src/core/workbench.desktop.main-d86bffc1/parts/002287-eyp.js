eyp = W({
    "visualizationKitRuntime.js"() {
      "use strict";

      I(), _pr(), Qbp = `
/* Host tooltip and Lucide runtime chrome. */
.vis-tooltip {
  position: fixed;
  z-index: 50;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: max-content;
  max-width: min(260px, var(--tooltip-available-width, calc(100vw - 16px)), calc(100vw - 16px));
  max-height: min(var(--tooltip-available-height, calc(100vh - 10px)), calc(100vh - 10px));
  padding: 8px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  color: var(--popover-foreground);
  background: var(--popover);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-sans);
  font-size: var(--font-size-small);
  line-height: var(--line-height-normal);
  overflow: auto;
  overflow-wrap: break-word;
  white-space: normal;
  pointer-events: none;
  user-select: none;
}

/* Fragments often position their tooltip absolutely; fixed keeps it from ever
 * growing the document, which the height bridge would turn into a taller iframe. */
.vis-chart-tooltip {
  position: fixed !important;
}

.vis-tooltip-context {
  margin-bottom: 4px;
  color: var(--tertiary-foreground);
}

.vis-tooltip-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
}

.vis-tooltip-label {
  color: var(--muted-foreground);
}

.vis-tooltip-value {
  color: var(--foreground);
  font-weight: var(--font-weight-medium);
  font-variant-numeric: tabular-nums;
}

svg.lucide {
  display: block;
  width: 16px !important;
  height: 16px !important;
  flex: none;
  margin: 0 !important;
  stroke-width: 1.6;
}
`, Jbp = `
/**
 * Trusted guest runtime for inline visualizations.
 * Handles tooltips and Lucide icons.
 * Fragment scripts must not depend on document.currentScript.
 */
(() => {
  function ensureTooltipEl() {
    let el = document.querySelector(".vis-tooltip[data-host-tooltip]");
    if (el) return el;
    el = document.createElement("div");
    el.className = "vis-tooltip";
    el.setAttribute("data-host-tooltip", "");
    el.setAttribute("role", "tooltip");
    el.hidden = true;
    document.body.appendChild(el);
    return el;
  }

  function positionTooltip(anchor, tooltip) {
    const rect = anchor.getBoundingClientRect();
    const pad = 8;
    const gap = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const spaceBelow = Math.max(0, vh - rect.bottom - pad - gap);
    const spaceAbove = Math.max(0, rect.top - pad - gap);
    const placeBelow = rect.top < 80 || spaceAbove < tooltip.offsetHeight + gap;
    const availableHeight = placeBelow ? spaceBelow : spaceAbove;
    const availableWidth = Math.max(0, vw - pad * 2);
    tooltip.style.setProperty("--tooltip-available-width", \`\${Math.floor(availableWidth)}px\`);
    tooltip.style.setProperty("--tooltip-available-height", \`\${Math.floor(availableHeight)}px\`);

    const tipRect = tooltip.getBoundingClientRect();
    let top = placeBelow ? rect.bottom + gap : rect.top - tipRect.height - gap;
    top = Math.max(pad, Math.min(top, vh - tipRect.height - pad));
    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(pad, Math.min(left, vw - tipRect.width - pad));
    tooltip.style.top = \`\${Math.round(top)}px\`;
    tooltip.style.left = \`\${Math.round(left)}px\`;
  }

  function bindTooltips() {
    const tooltip = ensureTooltipEl();
    let timer = null;

    const hide = () => {
      if (timer) clearTimeout(timer);
      timer = null;
      tooltip.hidden = true;
      tooltip.textContent = "";
      tooltip.style.top = "";
      tooltip.style.left = "";
      tooltip.style.removeProperty("--tooltip-available-width");
      tooltip.style.removeProperty("--tooltip-available-height");
    };

    const show = (anchor) => {
      const text = anchor.getAttribute("data-tooltip");
      if (!text) return;
      const label = anchor.getAttribute("data-tooltip-label");
      const value = anchor.getAttribute("data-tooltip-value");
      if (label || value) {
        const row = document.createElement("div");
        row.className = "vis-tooltip-row";
        if (label) {
          const labelNode = document.createElement("span");
          labelNode.className = "vis-tooltip-label";
          labelNode.textContent = label;
          row.appendChild(labelNode);
        }
        if (value) {
          const valueNode = document.createElement("span");
          valueNode.className = "vis-tooltip-value";
          valueNode.textContent = value;
          row.appendChild(valueNode);
        }
        tooltip.replaceChildren(row);
      } else {
        tooltip.textContent = text;
      }
      tooltip.hidden = false;
      positionTooltip(anchor, tooltip);
      const id = \`host-tooltip-\${Math.random().toString(36).slice(2, 9)}\`;
      tooltip.id = id;
      anchor.setAttribute("aria-describedby", id);
    };

    // Pointer moves between children of one anchor fire over/out pairs;
    // ignore them so the tooltip neither hides nor restarts its delay.
    const staysWithinAnchor = (event, anchor) => {
      const related = event.relatedTarget;
      return (
        related instanceof Element && related.closest("[data-tooltip]") === anchor
      );
    };

    document.addEventListener("pointerover", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("[data-tooltip]");
      if (!anchor) return;
      if (staysWithinAnchor(event, anchor)) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => show(anchor), 250);
    });

    document.addEventListener("pointerout", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("[data-tooltip]");
      if (!anchor) return;
      if (staysWithinAnchor(event, anchor)) return;
      hide();
    });

    document.addEventListener("focusin", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("[data-tooltip]");
      if (anchor) show(anchor);
    });

    document.addEventListener("focusout", () => hide());

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") hide();
    });
  }

  // While the pointer is over the chart, the host draws the visible chart
  // tooltip over the chat as plain text, so it can extend past the frame. The
  // in-frame copy is clipped rather than hidden so assistive technology still
  // reads it. Publishing runs after the fragment's own pointer handlers have
  // filled, moved, or hidden its tooltip.
  function bindChartTooltips() {
    const frameInstanceId = new URLSearchParams(location.search).get("frameInstanceId");
    let pointer = null;
    let lastPosted = "";

    // Visible means it paints and sits within a frame's size of the frame, however
    // the fragment chose to hide it: just past an edge is still shown by the host,
    // parked far off screen is hidden.
    const isVisible = (tooltip) => {
      if (!tooltip.checkVisibility({ opacityProperty: true, visibilityProperty: true })) {
        return false;
      }
      const rect = tooltip.getBoundingClientRect();
      const w = window.innerWidth;
      const h = window.innerHeight;
      return (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.right > -w &&
        rect.bottom > -h &&
        rect.left < w * 2 &&
        rect.top < h * 2
      );
    };

    const text = (node) => (node ? node.textContent || "" : "").replace(/\\s+/g, " ").trim();

    const publish = () => {
      const tooltips = Array.from(document.querySelectorAll(".vis-chart-tooltip"));
      const tooltip = pointer ? tooltips.find(isVisible) : undefined;
      for (const each of tooltips) {
        const clip = each === tooltip ? "inset(50%)" : "";
        if (each.style.clipPath !== clip) each.style.clipPath = clip;
      }
      let content = null;
      if (tooltip) {
        // Legend toggles hide a series' row in place, so copy only the rows shown.
        const rowNodes = Array.from(tooltip.querySelectorAll(".vis-tooltip-row"));
        const rows = rowNodes
          .filter((row) => row.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
          .map((row) => {
            const label = row.querySelector(".vis-tooltip-label");
            const value = row.querySelector(".vis-tooltip-value");
            return label || value
              ? { label: text(label), value: text(value) }
              : { label: text(row), value: "" };
          });
        const context = tooltip.querySelector(".vis-tooltip-context");
        content = {
          x: pointer.x,
          y: pointer.y,
          context: (context || rowNodes.length > 0) ? text(context) : text(tooltip),
          rows,
        };
      }
      const serialized = JSON.stringify(content);
      if (serialized === lastPosted) return;
      lastPosted = serialized;
      window.parent.postMessage(
        { type: "${THo}", frameInstanceId, tooltip: content },
        "*",
      );
    };

    document.addEventListener(
      "pointermove",
      (event) => {
        pointer = { x: event.clientX, y: event.clientY };
      },
      { capture: true, passive: true },
    );
    document.addEventListener("pointermove", publish, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => {
      pointer = null;
      publish();
    });
    // Fragments also hide or refill their tooltip without a pointer event: on a
    // timer, from a frame callback, or with a CSS fade that ends later.
    const republish = () => {
      if (pointer) publish();
    };
    document.addEventListener("transitionend", republish);
    new MutationObserver(republish).observe(document.body, {
      attributes: true,
      characterData: true,
      childList: true,
      subtree: true,
    });
  }

  function createIconSvg(name) {
    const paths = {
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
      alert:
        '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
      chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
      refresh:
        '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
      settings:
        '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
      plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
      minus: '<path d="M5 12h14"/>',
      "chevron-down": '<path d="m6 9 6 6 6-6"/>',
      "chevron-up": '<path d="m18 15-6-6-6 6"/>',
      "chevron-left": '<path d="m15 18-6-6 6-6"/>',
      "chevron-right": '<path d="m9 18 6-6-6-6"/>',
      copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
      download:
        '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
      upload:
        '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
      mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
      user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      users:
        '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      calendar:
        '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
      clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
      star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      heart:
        '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
      home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
      file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
      folder:
        '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
      image:
        '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
      play: '<polygon points="6 3 20 12 6 21 6 3"/>',
      pause:
        '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
      trash:
        '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
      pencil:
        '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
      lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    };
    const inner = paths[name] || paths.info;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.6");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.classList.add("lucide");
    svg.innerHTML = inner;
    return svg;
  }

  function hydrateIcons() {
    document.querySelectorAll("[data-lucide]").forEach((node) => {
      if (!(node instanceof Element)) return;
      if (node.querySelector("svg.lucide")) return;
      const name = node.getAttribute("data-lucide") || "info";
      node.replaceChildren(createIconSvg(name));
    });
  }

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (href === "" || href.startsWith("#")) event.preventDefault();
  });

  bindTooltips();
  bindChartTooltips();
  hydrateIcons();
})();
`.trim();
    }
  }),
  typ,
  nyp,
  iyp = W({
    "visualizationKitCharts.js"() {
      "use strict";

      I(), typ = `
/* Agent-facing chart styles; loaded last. */
.vis-chart-figure {
  position: relative;
  box-sizing: border-box;
  display: flex;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  background: transparent;
}

.vis-chart {
  display: block;
  overflow: hidden;
  width: 100%;
  height: clamp(280px, 48vw, 400px);
}

.vis-chart-text,
.vis-chart text {
  font-family: var(--font-sans);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
}

.vis-chart .vis-axis text {
  fill: var(--foreground);
  font-size: 11px;
}

.vis-chart .vis-axis-label {
  fill: var(--muted-foreground);
  font-size: 12px;
}

.vis-chart .vis-axis line {
  fill: none;
  stroke: var(--border);
  stroke-width: 1px;
}

.vis-chart .vis-grid-x,
.vis-chart .vis-grid-y {
  fill: none;
  stroke: var(--border);
  stroke-width: 1px;
}

.vis-chart .vis-grid-y {
  stroke-dasharray: none;
}

.vis-chart :is(.vis-reference-guide, .vis-hover-guide) {
  fill: none;
  stroke: var(--muted-foreground);
  stroke-width: 1px;
}

.vis-chart .vis-reference-guide {
  stroke-dasharray: 4 3;
  opacity: 0.7;
}

.vis-chart .vis-hover-guide {
  stroke-dasharray: 2 3;
  opacity: 0.5;
}

.vis-chart .vis-axis .vis-domain {
  display: none;
}

.vis-chart .vis-mark:not([fill]):not(.vis-line) {
  fill: var(--tone, var(--foreground));
}

.vis-chart .vis-mark {
  stroke: none;
}

.vis-chart .vis-mark.vis-segment-gap {
  stroke: var(--background);
  stroke-width: 2px;
}

.vis-chart :is(line, path, polyline, circle, rect) {
  stroke-width: 1px;
}

.vis-chart line.vis-mark {
  fill: none;
}

/* A line has no enclosed area, so its stroke is the mark itself, not a
 * border; line.vis-mark keeps its tone stroke (dumbbell connectors, stored
 * fragments) while .vis-mark's stroke: none keeps filled shapes border-free. */
.vis-chart line.vis-mark:not([stroke]),
.vis-chart :is(line, path).vis-line:not([stroke]) {
  stroke: var(--tone, var(--foreground));
}

.vis-chart path.vis-mark.vis-line,
.vis-chart path.vis-line {
  fill: none;
}

.vis-chart :is(line, path).vis-data-series {
  stroke-width: 1.5px;
}

.vis-chart .vis-mark.vis-tone-secondary:not([fill]):not(.vis-line) {
  fill: var(--tone-secondary, var(--tone, var(--foreground)));
}

.vis-chart .vis-mark.vis-tone-tertiary:not([fill]):not(.vis-line) {
  fill: var(--tone-tertiary, var(--tone, var(--foreground)));
}

.vis-chart :is(line, path).vis-line.vis-tone-secondary:not([stroke]) {
  stroke: var(--tone-secondary, var(--tone, var(--foreground)));
}

.vis-chart :is(line, path).vis-line.vis-tone-tertiary:not([stroke]) {
  stroke: var(--tone-tertiary, var(--tone, var(--foreground)));
}

.vis-chart .vis-track {
  fill: var(--muted);
  stroke: none;
}

.vis-chart :is(line, path).vis-track {
  fill: none;
  stroke: var(--border);
  stroke-width: 1px;
}

.vis-chart .vis-selection-guide {
  fill: none;
  stroke: var(--muted-foreground);
  stroke-width: 1px;
  stroke-dasharray: 2 3;
  opacity: 0.5;
}

.vis-chart :is([data-chart-hover-guide], [data-chart-hover-marker]) {
  pointer-events: none;
}

.vis-chart .vis-label:not([fill]) {
  fill: var(--tone, var(--muted-foreground));
  font-size: 12px;
}

.vis-chart text.vis-stat-value {
  font-family: var(--font-mono);
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-medium);
  font-variant-numeric: tabular-nums;
  fill: var(--foreground);
}

.vis-chart :is(.vis-mark, .vis-label).vis-fg-60 {
  opacity: 0.6;
}

.vis-chart :is(.vis-mark, .vis-label).vis-fg-30 {
  opacity: 0.3;
}

.vis-chart .vis-fill-20:not(.vis-line) {
  fill: var(--tone, var(--foreground));
  fill-opacity: 0.2;
}

.vis-chart-meta {
  display: flex;
  width: 100%;
  min-width: 0;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
}

.vis-chart-meta-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  width: 100%;
  min-width: 0;
}

.vis-chart-meta-copy h3 {
  margin: 0;
  font-size: 15px;
  font-weight: var(--font-weight-medium);
  line-height: 24px;
  letter-spacing: 0;
}

.vis-chart-meta-copy > :is(span, small, p) {
  margin: 0;
  color: var(--muted-foreground);
  font-size: 13px;
  line-height: 18px;
  letter-spacing: 0;
}

.vis-chart-meta > h3 {
  flex: 1 0 100%;
  margin: 0;
}

.vis-chart-meta > h3 + :is(.vis-text-small, small, p) {
  flex: 1 1 200px;
  margin: 0;
}

.vis-chart-meta .vis-legend {
  width: 100%;
  margin-left: 0;
}

.vis-chart-meta + .vis-chart {
  margin-top: 12px;
}

.vis-column > .vis-chart-meta + .vis-chart {
  margin-top: 0;
}

.vis-chart-figure > .vis-chart-meta + .vis-chart {
  margin-top: 0;
}

.vis-section-stack > .vis-chart-meta + .vis-chart {
  margin-top: -8px;
}

.vis-chart + .vis-legend {
  margin-top: 16px;
}

.vis-column > .vis-chart + .vis-legend {
  margin-top: 4px;
}

.vis-section-stack > .vis-chart + .vis-legend {
  margin-top: -8px;
}

.vis-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 8px 14px;
  max-width: 100%;
  min-width: 0;
}

.vis-legend-item,
.vis-legend > span {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 6px;
  color: var(--muted-foreground);
  font-family: var(--font-sans);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  line-height: 18px;
}

button.vis-legend-item {
  appearance: none;
  padding: 0;
  border: 0;
  color: var(--muted-foreground);
  background: transparent;
  cursor: pointer;
}

button.vis-legend-item[aria-pressed="false"] {
  color: var(--tertiary-foreground);
}

button.vis-legend-item[aria-pressed="false"] .vis-swatch {
  opacity: 0.3;
}

button.vis-legend-item:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

.vis-swatch {
  display: block;
  width: 10px;
  height: 10px;
  flex: none;
  border-radius: 3px;
  color: inherit;
  background: var(--tone, var(--foreground));
  opacity: var(--tone-opacity, 1);
}

.vis-swatch.vis-fill-20 {
  background: var(--tone, var(--foreground));
  opacity: 0.2;
}

.vis-swatch.vis-tone-secondary {
  background: var(--tone-secondary, var(--tone, var(--foreground)));
}

.vis-swatch.vis-tone-tertiary {
  background: var(--tone-tertiary, var(--tone, var(--foreground)));
}

`, nyp = `
/**
 * Host chart helpers for agent D3 fragments.
 * Injected before the fragment so window.chart exists when agent scripts run.
 * Requires global d3 when calling frame() or band().
 */
(() => {
  const DEFAULT_MARGIN = { top: 16, right: 16, bottom: 48, left: 56 };
  const GRID_PAD = 12;
  const MIN_SIZE = 32;
  const BAND_PADDING = 0.2;
  const AXIS_LABEL_MARGIN = 80;
  const AXIS_TICK_MARGIN = 40;
  const BAR_MAX = 32;
  const BAR_GAP = 4;

  function resolveNode(target) {
    return target && typeof target.node === "function" ? target.node() : target;
  }

  function readSize(node) {
    node = resolveNode(node);
    if (!node || typeof node.getBoundingClientRect !== "function") {
      return { width: 0, height: 0 };
    }
    const width = Math.round(node.getBoundingClientRect().width);
    const height = Math.round(node.getBoundingClientRect().height);
    if (width < MIN_SIZE || height < MIN_SIZE) return { width: 0, height: 0 };
    return { width, height };
  }

  // Size for draw, gated on width only. A diagram container is empty until its
  // first paint, so it has a width but no height; gating on height would mean
  // draw never paints into it. Charts get their height from host CSS.
  function readDrawSize(node) {
    node = resolveNode(node);
    if (!node || typeof node.getBoundingClientRect !== "function") {
      return { width: 0, height: 0 };
    }
    const rect = node.getBoundingClientRect();
    const width = Math.round(rect.width);
    if (width < MIN_SIZE) return { width: 0, height: 0 };
    return { width, height: Math.round(rect.height) };
  }

  function requireD3(method) {
    if (typeof d3 === "undefined") {
      throw new Error(\`chart.\${method} requires d3\`);
    }
  }

  function band(domain, range) {
    requireD3("band");
    const scale = d3.scaleBand().domain(domain).padding(BAND_PADDING);
    if (range) scale.range(range);
    return scale;
  }

  function labelMargin(labels, options) {
    const opts = options || {};
    const min = opts.min ?? DEFAULT_MARGIN.left;
    const max = opts.max ?? 200;
    const charWidth = opts.charWidth ?? 7;
    const padding = opts.padding ?? 24;
    const longest = Array.from(labels || []).reduce(
      (length, label) => Math.max(length, String(label).length),
      0,
    );
    return Math.min(max, Math.max(min, longest * charWidth + padding));
  }

  function isBand(scale) {
    return typeof scale.bandwidth === "function";
  }

  function gridCenters(scale) {
    if (isBand(scale)) {
      return scale.domain().map((value) => (scale(value) ?? 0) + scale.bandwidth() / 2);
    }
    if (typeof scale.ticks === "function") {
      return scale.ticks();
    }
    return scale.domain();
  }

  // Grid ticks must match the axis: explicit values win, arrays passed as
  // the count option are values, and only then does the scale generate them.
  function gridDomainValues(scale, options, prefix) {
    const tickValues = options[\`\${prefix}TickValues\`];
    if (Array.isArray(tickValues)) return tickValues;
    const ticks = options[\`\${prefix}Ticks\`];
    if (Array.isArray(ticks)) return ticks;
    if (typeof scale.ticks === "function" && !isBand(scale)) return scale.ticks(ticks);
    return null;
  }

  function applyAxisOptions(axis, options, prefix) {
    const ticks = options[\`\${prefix}Ticks\`];
    const tickValues = options[\`\${prefix}TickValues\`];
    const format = options[\`\${prefix}Format\`] ?? options[\`\${prefix}TickFormat\`];
    // A tick array passed as the count option means explicit tick values.
    if (Array.isArray(ticks)) axis.tickValues(ticks);
    else if (ticks != null) axis.ticks(ticks);
    if (tickValues != null) axis.tickValues(tickValues);
    if (format != null) axis.tickFormat(format);
    const customize = options[\`\${prefix}Axis\`];
    if (typeof customize === "function") customize(axis);
    return axis;
  }

  // D3's axis generator writes class="domain"; alias it for the kit CSS.
  function markAxisDomain(axis) {
    axis.select("path.domain").classed("vis-domain", true);
  }

  function frame(node, options) {
    requireD3("frame");
    node = resolveNode(node);
    const opts = options || {};
    const { width, height } = readSize(node);
    if (!width) return null;

    // One-dimensional plots (beeswarm, strip) disable an axis and skip its
    // scale; substitute a stub so positioning helpers still work.
    let x = opts.x ?? opts.xScale;
    let y = opts.y ?? opts.yScale;
    const xStubbed = !x && opts.xAxis === false;
    const yStubbed = !y && opts.yAxis === false;
    if (xStubbed) x = d3.scaleLinear();
    if (yStubbed) y = d3.scaleLinear();
    if (!x || !y) throw new Error("chart.frame requires x and y scales");

    const authoredMargin = opts.margin || {};
    const margin = Object.assign({}, DEFAULT_MARGIN, authoredMargin);
    if (opts.xAxis === false && !opts.xLabel && authoredMargin.bottom == null) {
      margin.bottom = DEFAULT_MARGIN.top;
    }
    if (opts.yAxis === false && !opts.yLabel && authoredMargin.left == null) {
      margin.left = DEFAULT_MARGIN.right;
    }
    if (opts.xLabel) margin.bottom = Math.max(margin.bottom, AXIS_LABEL_MARGIN);
    if (opts.yLabel) margin.left = Math.max(margin.left, AXIS_LABEL_MARGIN);
    // Host tick text extends ~35px past the plot edge; smaller margins clip.
    if (opts.xAxis !== false) margin.bottom = Math.max(margin.bottom, AXIS_TICK_MARGIN);
    if (opts.yAxis !== false) margin.left = Math.max(margin.left, AXIS_TICK_MARGIN);
    if (opts.yAxis !== false && isBand(y)) {
      const probe = d3.select(node).append("g").attr("class", "vis-axis");
      const text = probe.append("text");
      const format = opts.yFormat ?? opts.yTickFormat ?? String;
      const widest = d3.max(y.domain(), (label) => text.text(format(label)).node().getComputedTextLength()) ?? 0;
      probe.remove();
      // 24px matches the y axis tickPadding below, 4px keeps labels off the svg edge, and a y title takes 24px more.
      margin.left = Math.max(margin.left, Math.min(Math.ceil(widest) + (opts.yLabel ? 52 : 28), width / 2));
    }
    x.range([margin.left, width - margin.right]);
    y.range(
      isBand(y) ? [margin.top, height - margin.bottom] : [height - margin.bottom, margin.top],
    );

    const svg = d3.select(node);
    const x0 = margin.left;
    const x1 = width - margin.right;
    const y0 = margin.top;
    const y1 = height - margin.bottom;
    const drawGrid = opts.grid !== false;
    // Band axes carry their own visual rhythm; default their gridlines off.
    // Horizontal plots (linear x, band y) get vertical value grids by default,
    // matching yGrid on vertical plots. Two-dimensional plots stay yGrid-only.
    const drawXGrid =
      drawGrid &&
      !xStubbed &&
      (opts.xGrid === undefined ? !isBand(x) && isBand(y) : opts.xGrid !== false);
    const drawYGrid =
      drawGrid && !yStubbed && (opts.yGrid === undefined ? !isBand(y) : opts.yGrid !== false);

    if (drawYGrid) {
      const yValues = gridDomainValues(y, opts, "y");
      for (const value of yValues ?? gridCenters(y)) {
        const py = isBand(y) ? (yValues ? (y(value) ?? 0) + y.bandwidth() / 2 : value) : y(value);
        svg
          .append("line")
          .attr("class", "vis-grid-y")
          .attr("x1", x0 - GRID_PAD)
          .attr("x2", x1 + GRID_PAD)
          .attr("y1", py)
          .attr("y2", py);
      }

      if (isBand(y)) {
        svg
          .append("line")
          .attr("class", "vis-grid-y")
          .attr("x1", x0 - GRID_PAD)
          .attr("x2", x1 + GRID_PAD)
          .attr("y1", y1)
          .attr("y2", y1);
      }
    }

    if (drawXGrid) {
      const xValues = gridDomainValues(x, opts, "x");
      for (const value of xValues ?? gridCenters(x)) {
        const px = isBand(x) ? (xValues ? (x(value) ?? 0) + x.bandwidth() / 2 : value) : x(value);
        svg
          .append("line")
          .attr("class", "vis-grid-x")
          .attr("x1", px)
          .attr("x2", px)
          .attr("y1", y0 - GRID_PAD)
          .attr("y2", y1 + GRID_PAD);
      }
    }

    let xAxis = null;
    let yAxis = null;
    if (opts.xAxis !== false) {
      const xAxisGenerator = applyAxisOptions(
        d3.axisBottom(x).tickSize(0).tickPadding(24),
        opts,
        "x",
      );
      xAxis = svg
        .append("g")
        .attr("class", "vis-axis vis-x")
        .attr("transform", \`translate(0,\${y1})\`)
        .call(xAxisGenerator);
      markAxisDomain(xAxis);
    }
    if (opts.yAxis !== false) {
      const yAxisGenerator = applyAxisOptions(
        d3.axisLeft(y).tickSize(0).tickPadding(24),
        opts,
        "y",
      );
      yAxis = svg
        .append("g")
        .attr("class", "vis-axis vis-y")
        .attr("transform", \`translate(\${x0},0)\`)
        .call(yAxisGenerator);
      markAxisDomain(yAxis);
    }
    if (opts.xLabel) {
      svg
        .append("text")
        .attr("class", "vis-axis-label vis-x")
        .attr("x", (x0 + x1) / 2)
        .attr("y", height - 8)
        .attr("text-anchor", "middle")
        .text(opts.xLabel);
    }
    if (opts.yLabel) {
      svg
        .append("text")
        .attr("class", "vis-axis-label vis-y")
        .attr("x", -(y0 + y1) / 2)
        .attr("y", 12)
        .attr("text-anchor", "middle")
        .attr("transform", "rotate(-90)")
        .text(opts.yLabel);
    }

    const bounds = { x0, x1, y0, y1 };
    return { width, height, margin, x, y, x0, x1, y0, y1, bounds, xAxis, yAxis };
  }

  function draw(node, paint) {
    node = resolveNode(node);
    let lastW = 0;
    let frame = 0;
    const run = () => {
      const box = readDrawSize(node);
      // Repaint on width change only. The first paint into an empty container
      // gives it a height, which would otherwise trigger a second, identical paint.
      if (!box.width || box.width === lastW) return;
      lastW = box.width;
      paint(box);
    };
    const schedule = () => {
      if (frame) return;
      if (typeof requestAnimationFrame !== "function") {
        run();
        return;
      }
      frame = requestAnimationFrame(() => {
        frame = 0;
        run();
      });
    };
    run();
    if (typeof ResizeObserver === "function") {
      new ResizeObserver(schedule).observe(node);
    }
    return () => {
      lastW = 0;
      schedule();
    };
  }

  // Only these members form the supported API; other helpers and constants stay internal.
  window.chart = {
    draw,
    frame,
    band,
    labelMargin,
    DEFAULT_MARGIN,
    GRID_PAD,
    BAND_PADDING,
    BAR_MAX,
    BAR_GAP,
  };
})();
`.trim();
    }
  }),
  ryp,
  syp,
  xnb = W({
    "visualizationKit.js"() {
      "use strict";

      I(), zbp(), Ybp(), Zbp(), eyp(), iyp(), zbp(), Ybp(), Zbp(), eyp(), iyp(), ryp = `${qbp}
${Kbp}
${Xbp}
${Qbp}
${typ}`, syp = `
(() => {
  const isRange = (el) =>
    el instanceof HTMLInputElement &&
    el.type === "range" &&
    el.classList.contains("vis-form-range");
  const sync = (el) => {
    if (!isRange(el)) {
      return;
    }
    const min = Number(el.min === "" ? 0 : el.min);
    const max = Number(el.max === "" ? 100 : el.max);
    const value = Number(el.value);
    const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;
    el.style.setProperty("--value", pct + "%");
  };
  const syncAll = (root) => {
    root.querySelectorAll("input.vis-form-range[type='range']").forEach(sync);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => syncAll(document), {
      once: true,
    });
  } else {
    syncAll(document);
  }
  document.addEventListener(
    "input",
    (event) => {
      sync(event.target);
    },
    true
  );
  document.addEventListener(
    "change",
    (event) => {
      sync(event.target);
    },
    true
  );
})();
`.trim();
    }
  }),
  oyp = {}