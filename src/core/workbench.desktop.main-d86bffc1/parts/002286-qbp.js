qbp,
  zbp = W({
    "visualizationKitCore.js"() {
      "use strict";

      I(), qbp = `
/* Core visualization contract; loaded first. */
html {
  color-scheme: light;
  background: transparent;
}

html[data-theme="dark"] {
  color-scheme: dark;
}

body {
  color-scheme: inherit;

  /* Public author color tokens. */
  --background: var(--ui-editor);
  --foreground: var(--ui-base);
  --card: var(--ui-editor);
  --card-foreground: var(--foreground);
  --primary: var(--blue);
  --primary-foreground: light-dark(
    oklch(0.991 0 0),
    oklch(0.226 0.013 264.284)
  );
  --muted: color-mix(in srgb, var(--ui-base) 8%, transparent);
  --muted-foreground: color-mix(in srgb, var(--ui-base) 74%, transparent);
  --tertiary-foreground: color-mix(in srgb, var(--ui-base) 48%, transparent);
  --accent: color-mix(in srgb, var(--primary) 12%, transparent);
  --accent-foreground: var(--primary);
  --brown: var(--brown-primary);
  --red: var(--red-primary);
  --orange: var(--orange-primary);
  --yellow: var(--yellow-primary);
  --green: var(--green-primary);
  --cyan: var(--cyan-primary);
  --blue: var(--blue-primary);
  --purple: var(--purple-primary);
  --magenta: var(--magenta-primary);
  --success: var(--green);
  --warning: var(--yellow);
  --danger: var(--red);
  --border: color-mix(in srgb, var(--ui-base) 12%, transparent);

  /* Internal implementation tokens. These are not part of the author contract. */

  /* Chart palette ramps. Each hue has an opaque editorial ramp. */
  --brown-primary: #916031;
  --brown-secondary: #c8b098;
  --brown-tertiary: #e9dfd6;
  --red-primary: #dc322f;
  --red-secondary: #ed9897;
  --red-tertiary: #f8d6d5;
  --orange-primary: #ed4c00;
  --orange-secondary: #f6a57f;
  --orange-tertiary: #fbdbcc;
  --yellow-primary: #a88d02;
  --yellow-secondary: #d3c680;
  --yellow-tertiary: #eee8cc;
  --green-primary: #2c9f28;
  --green-secondary: #95cf93;
  --green-tertiary: #d5ecd4;
  --cyan-primary: #31a8bf;
  --cyan-secondary: #98d3df;
  --cyan-tertiary: #d6eef2;
  --blue-primary: #2268ff;
  --blue-secondary: #90b3ff;
  --blue-tertiary: #d3e1ff;
  --purple-primary: #8c89e7;
  --purple-secondary: #c5c4f3;
  --purple-tertiary: #e8e7fa;
  --magenta-primary: #ec77bf;
  --magenta-secondary: #f5bbdf;
  --magenta-tertiary: #fbe4f2;
  --ui-base: light-dark(oklch(0.191 0 0), oklch(0.955 0 0));
  --ui-editor: light-dark(oklch(0.991 0 0), oklch(0.209 0 0));
  --popover: var(--ui-editor);
  --popover-foreground: var(--foreground);
  --secondary-foreground: var(--foreground);
  --hover: var(--muted);
  --primary-hover: color-mix(in srgb, var(--foreground) 80%, transparent);
  --destructive: var(--danger);
  --success-soft: color-mix(in srgb, var(--success) 12%, transparent);
  --warning-soft: color-mix(in srgb, var(--warning) 12%, transparent);
  --danger-soft: color-mix(in srgb, var(--danger) 12%, transparent);
  --border-success: color-mix(in srgb, var(--success) 32%, transparent);
  --border-warning: color-mix(in srgb, var(--warning) 32%, transparent);
  --border-danger: color-mix(in srgb, var(--danger) 32%, transparent);
  --ring: var(--blue);
  --font-sans: -apple-system, system-ui, "Segoe UI", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --font-size-base: 14px;
  --font-size-normal: var(--font-size-base);
  --font-size-small: 12px;
  --font-size-h1: 22px;
  --font-size-h2: 18px;
  --font-size-h3: 16px;
  --font-size-h4: 14px;
  --font-size-h5: 14px;
  --font-size-h6: 12px;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 590;
  --font-weight-heading: 500;
  --line-height-normal: 22px;
  --line-height-small: 16px;
  --prose-block-gap-top: 4px;
  --prose-block-gap-bottom: 8px;
  --prose-heading-gap: 24px;
  --prose-list-gap: 4px;
  --prose-list-indent: 24px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-full: 9999px;
  --control-h: 32px;
  --input-h: 36px;
  --control-px: 12px;
  --shadow-sm: 0 1px 2px -1px rgb(0 0 0 / 8%);
  --checkmark-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 17 17'%3E%3Cpath d='M12.8961 3.64101C13.1297 3.41418 13.4984 3.37523 13.7779 3.56581C14.0571 3.75635 14.1554 4.11331 14.0299 4.41347L13.9615 4.53847L7.71151 13.7045C7.59411 13.8767 7.4063 13.9877 7.19881 14.0072C6.99136 14.0267 6.78564 13.9533 6.63826 13.806L2.88826 10.056L2.79842 9.9457C2.6192 9.67407 2.64927 9.30496 2.88826 9.06581C3.12738 8.82669 3.49647 8.79676 3.76815 8.97597L3.8785 9.06581L7.03084 12.2182L12.8053 3.74941L12.8961 3.64101Z'/%3E%3C/svg%3E");
}

html[data-theme="dark"] body {
  --brown-secondary: #493019;
  --brown-tertiary: #1d130a;
  --red-secondary: #6e1918;
  --red-tertiary: #2c0a09;
  --orange-secondary: #772600;
  --orange-tertiary: #2f0f00;
  --yellow-secondary: #544701;
  --yellow-tertiary: #221c00;
  --green-secondary: #165014;
  --green-tertiary: #092008;
  --cyan-secondary: #195460;
  --cyan-tertiary: #0a2226;
  --blue-secondary: #113480;
  --blue-tertiary: #071533;
  --purple-secondary: #464574;
  --purple-tertiary: #1c1b2e;
  --magenta-secondary: #763c60;
  --magenta-tertiary: #2f1826;
}


* {
  box-sizing: border-box;
}

[hidden] {
  display: none !important;
}

svg {
  display: block;
  max-width: 100%;
  height: auto;
}

:where(svg text:not([fill])) {
  fill: currentColor;
}

[data-lucide] {
  stroke-width: 1.6;
}

a {
  color: color-mix(in srgb, var(--primary) 80%, var(--foreground) 20%);
  cursor: pointer;
  font-weight: var(--font-weight-medium);
  text-decoration: none;
  text-underline-offset: 2px;
}

a:is(:hover, :focus-visible) {
  text-decoration-line: underline;
  text-decoration-style: dashed;
  text-decoration-thickness: 0.5px;
}

:is(h1, h2, h3, h4, h5, h6) {
  margin: 0 0 8px;
  text-wrap: balance;
}

:is(h1, h2, h3):not(:first-child) {
  margin-top: var(--prose-heading-gap);
}

:is(h4, h5, h6):not(:first-child) {
  margin-top: 16px;
}

h1 {
  font-size: var(--font-size-h1);
  font-weight: var(--font-weight-heading);
  line-height: 1.15;
  letter-spacing: -0.02em;
}

h2 {
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-heading);
  line-height: 1.25;
  letter-spacing: -0.01em;
}

h3 {
  font-size: var(--font-size-h3);
  font-weight: var(--font-weight-heading);
  line-height: 1.35;
}

h4 {
  font-size: var(--font-size-h4);
  font-weight: var(--font-weight-medium);
  line-height: 1.4;
}

h5 {
  font-size: var(--font-size-h5);
  font-weight: var(--font-weight-medium);
  line-height: 1.4;
}

h6 {
  color: var(--muted-foreground);
  font-size: var(--font-size-h6);
  font-weight: var(--font-weight-medium);
  line-height: 1.4;
}

:is(p, ul, ol) {
  margin-top: var(--prose-block-gap-top);
  margin-bottom: var(--prose-block-gap-bottom);
}

:is(p, ul, ol):first-child {
  margin-top: 0;
}

:is(p, ul, ol):last-child {
  margin-bottom: 0;
}

:is(ul, ol) {
  padding-inline-start: var(--prose-list-indent);
}

ul {
  list-style-type: disc;
}

ul ul {
  list-style-type: circle;
}

ul ul ul {
  list-style-type: square;
}

ol {
  list-style-type: decimal;
}

ol ol {
  list-style-type: lower-alpha;
}

ol ol ol {
  list-style-type: lower-roman;
}

li {
  margin: 0;
  padding: 0;
  word-break: break-word;
}

li + li {
  margin-top: var(--prose-list-gap);
}

li > :is(ul, ol) {
  margin-top: var(--prose-list-gap);
  margin-bottom: var(--prose-list-gap);
}

li > p {
  margin: 0;
}

:is(b, strong) {
  font-weight: var(--font-weight-medium);
}

th {
  font-weight: var(--font-weight-semibold);
}

code:not(pre code) {
  display: inline;
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  corner-shape: superellipse(1.5);
  color: var(--foreground);
  background: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.92em;
  font-weight: var(--font-weight-normal);
  overflow-wrap: anywhere;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  word-break: break-word;
}

.vis-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(max(180px, 24%), 1fr));
  gap: 8px;
}

.vis-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.vis-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.vis-section-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.vis-center {
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  min-width: 0;
  align-items: center;
  justify-content: center;
  text-align: center;
}

:is(small, .vis-text-small) {
  font-size: var(--font-size-small);
  line-height: var(--line-height-small);
}

.vis-text-muted {
  color: var(--muted-foreground);
}

.vis-text-tertiary {
  color: var(--tertiary-foreground);
}

.vis-text-warning {
  color: var(--warning);
}

.vis-text-destructive {
  color: var(--destructive);
}

.vis-text-end {
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.vis-text-center {
  text-align: center;
}

.vis-text-nowrap {
  white-space: nowrap;
}

.vis-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
`.trim();
    }
  }),
  Kbp,
  Ybp = W({
    "visualizationKitForms.js"() {
      "use strict";

      I(), Kbp = `
/* Agent-facing form controls; loaded after visualize.css. */
.vis-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}

.vis-controls > .vis-form-label,
.vis-form-label:has(> .vis-form-value) {
  display: grid;
  min-width: min(100%, 260px);
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 0;
}

.vis-controls > .vis-form-label {
  flex: 1 1 280px;
}

.vis-form-label:has(> .vis-form-value) {
  width: 100%;
}

:is(.vis-controls > .vis-form-label, .vis-form-label:has(> .vis-form-value))
  > :is(.vis-form-control, .vis-form-range, .vis-form-select, .vis-toggle-group) {
  grid-column: 1 / -1;
}

.vis-controls.vis-column {
  align-items: stretch;
  flex-wrap: nowrap;
}

.vis-controls.vis-column > .vis-form-label {
  width: 100%;
  flex: 0 0 auto;
}

.vis-btn,
.vis-form-item > input[type="checkbox"],
.vis-form-item > input[type="radio"],
.vis-form-control,
.vis-form-range,
.vis-form-select {
  font: inherit;
}

.vis-btn {
  appearance: button;
  display: inline-flex;
  inline-size: fit-content;
  max-inline-size: 100%;
  min-height: var(--control-h);
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 0;
  padding: 0 var(--control-px);
  -webkit-app-region: no-drag;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  corner-shape: superellipse(1.5);
  color: var(--secondary-foreground);
  background: transparent;
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  white-space: nowrap;
  user-select: none;
  -webkit-font-smoothing: antialiased;
  transition: transform 80ms ease;
}

.vis-btn:not(:disabled):active {
  transform: scale(0.98);
}

.vis-btn:is(.vis-btn-block, .vis-btn-tile) {
  inline-size: 100%;
}

.vis-btn.vis-btn-tile {
  min-width: 0;
  overflow-wrap: anywhere;
  white-space: normal;
}

.vis-btn:not(.vis-btn-primary, .vis-btn-tile):is(
  [aria-pressed="true"],
  [aria-selected="true"]
) {
  border-color: transparent;
  color: var(--primary-foreground);
  background: var(--foreground);
}

.vis-btn.vis-btn-tile:is([aria-pressed="true"], [aria-selected="true"]) {
  border-color: var(--primary);
  box-shadow: inset 0 0 0 1px var(--primary);
}

a.vis-btn {
  cursor: pointer;
  text-decoration: none;
}

.vis-btn:not(:disabled):hover {
  background: var(--hover);
}

.vis-btn-primary {
  border-color: transparent;
  color: var(--primary-foreground);
  background: var(--foreground);
  background-clip: padding-box;
}

.vis-btn-primary .vis-text-muted {
  color: color-mix(in srgb, var(--primary-foreground) 50%, transparent);
}

.vis-btn-primary:not(:disabled):hover {
  background: var(--primary-hover);
  background-clip: padding-box;
}

.vis-btn-ghost {
  border-color: transparent;
  color: var(--muted-foreground);
  background: transparent;
}

.vis-btn-ghost:not(:disabled):hover {
  color: var(--foreground);
  background: var(--hover);
}

:is(.vis-btn, .vis-form-control, .vis-form-select, .vis-form-range):disabled {
  cursor: not-allowed;
  opacity: 0.4;
}

.vis-btn-icon {
  aspect-ratio: 1 / 1;
  width: var(--control-h);
  min-width: var(--control-h);
  inline-size: var(--control-h);
  padding: 0;
}

.vis-form-label {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 8px;
  color: var(--foreground);
}

.vis-form-value {
  color: var(--foreground);
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  text-align: end;
}

:is(.vis-form-control, .vis-form-select) {
  display: block;
  width: 100%;
  min-height: var(--input-h);
  outline: none;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  corner-shape: superellipse(1.5);
  color: var(--foreground);
}

.vis-form-control {
  padding: 0 var(--control-px);
  background: var(--card);
}

.vis-form-control::placeholder {
  color: var(--tertiary-foreground);
}

.vis-form-control[type="file"] {
  padding: 0;
  overflow: hidden;
  color: var(--tertiary-foreground);
  cursor: pointer;
}

.vis-form-control[type="file"]::file-selector-button {
  height: calc(var(--input-h) - 2px);
  margin-right: 8px;
  padding: 0 8px;
  border: 0;
  border-right: 1px solid var(--border);
  color: var(--secondary-foreground);
  background: var(--muted);
  cursor: inherit;
  font: inherit;
}

.vis-form-control[type="file"]:not(:disabled):hover::file-selector-button {
  background: var(--hover);
}

textarea.vis-form-control {
  height: auto;
  min-height: 72px;
  padding: 8px var(--control-px);
  resize: vertical;
}

.vis-form-select {
  appearance: none;
  margin: 0;
  padding: 0 32px 0 var(--control-px);
  background-color: var(--card);
  background-image:
    linear-gradient(45deg, transparent 50%, var(--muted-foreground) 50%),
    linear-gradient(135deg, var(--muted-foreground) 50%, transparent 50%);
  background-position:
    calc(100% - 14px) 50%,
    calc(100% - 10px) 50%;
  background-repeat: no-repeat;
  background-size: 4px 4px;
  cursor: default;
}

.vis-form-select:has(> option[value=""]:checked) {
  color: var(--tertiary-foreground);
}

.vis-form-select option {
  color: var(--foreground);
}

.vis-form-select:not(:disabled):hover {
  background-color: var(--hover);
}

:is(.vis-form-control, .vis-form-select):focus-visible {
  border-color: var(--ring);
}

.vis-form-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.vis-form-item > input[type="checkbox"],
.vis-form-item > input[type="radio"] {
  appearance: none;
  width: 16px;
  height: 16px;
  flex: none;
  margin: 0;
  border: 1px solid var(--border);
  color: var(--primary-foreground);
  background-color: transparent;
  cursor: default;
  transition:
    background-color 150ms,
    border-color 150ms,
    box-shadow 150ms;
}

.vis-form-item > input[type="checkbox"] {
  border-radius: var(--radius-sm);
  corner-shape: superellipse(1.5);
  background-color: var(--muted);
  box-shadow: var(--shadow-sm);
}

.vis-form-item > input[type="checkbox"]:checked {
  border-color: var(--foreground);
  background-color: var(--foreground);
}

.vis-form-item > input[type="checkbox"]:not(.vis-switch):checked::before {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--primary-foreground);
  content: "";
  mask: var(--checkmark-image) center / 12px 12px no-repeat;
}

.vis-form-item > input[type="radio"] {
  border-radius: var(--radius-full);
  background-color: var(--muted);
  box-shadow: var(--shadow-sm);
}

.vis-form-item
  > input:is([type="checkbox"], [type="radio"]):not(:disabled):not(:checked):hover {
  background-color: var(--card);
}

.vis-form-item > input[type="radio"]:checked {
  border: 2px solid var(--foreground);
  background:
    radial-gradient(circle, var(--primary-foreground) 0 3.5px, transparent 4px),
    var(--foreground);
}

.vis-form-item > input[type="checkbox"]:disabled,
.vis-form-item > input[type="radio"]:disabled {
  cursor: not-allowed;
  pointer-events: none;
}

.vis-form-item > input[type="checkbox"]:disabled + label,
.vis-form-item > input[type="radio"]:disabled + label {
  cursor: not-allowed;
}

.vis-form-item > label {
  color: var(--foreground);
  cursor: default;
}

.vis-form-item > input[type="checkbox"].vis-switch {
  position: relative;
  width: 32px;
  height: 20px;
  border: 0;
  border-radius: var(--radius-full);
  corner-shape: round;
  background-color: var(--muted);
  box-shadow: none;
  transition: background-color 200ms cubic-bezier(0, 0, 0.2, 1);
}

.vis-form-item > input[type="checkbox"].vis-switch::before {
  position: absolute;
  top: 50%;
  left: 0;
  display: block;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border: 1px solid light-dark(var(--primary-foreground), var(--foreground));
  border-radius: var(--radius-full);
  corner-shape: round;
  background-color: light-dark(var(--primary-foreground), var(--foreground));
  box-shadow: var(--shadow-sm);
  content: "";
  mask: none;
  -webkit-mask: none;
  transform: translate(2px, -50%);
  transition: transform 200ms cubic-bezier(0, 0, 0.2, 1);
}

.vis-form-item > input[type="checkbox"].vis-switch:not(:disabled):not(:checked):hover {
  background-color: var(--muted);
}

.vis-form-item > input[type="checkbox"].vis-switch:checked {
  border-color: var(--foreground);
  background-color: var(--foreground);
}

.vis-form-item > input[type="checkbox"].vis-switch:checked::before {
  width: 16px;
  height: 16px;
  background-color: var(--primary-foreground);
  mask: none;
  -webkit-mask: none;
  transform: translate(14px, -50%);
}

.vis-form-item > input[type="checkbox"].vis-switch:focus-visible {
  outline: 0;
  box-shadow: 0 0 0 2px var(--ring);
}

.vis-form-item > input[type="checkbox"].vis-switch:disabled,
.vis-form-item > input[type="checkbox"].vis-switch:disabled + label {
  cursor: not-allowed;
  opacity: 0.6;
}

.vis-form-range {
  appearance: none;
  display: block;
  width: 100%;
  height: 8px;
  flex: 1;
  margin: 0;
  padding: 0;
  outline: none;
  border: 0;
  overflow: visible;
  accent-color: var(--foreground);
  background: transparent;
}

.vis-form-range::-webkit-slider-runnable-track {
  height: 6px;
  border: 0;
  border-radius: 3px;
  background: linear-gradient(
    to right,
    var(--foreground) 0 var(--value, 0%),
    var(--muted) var(--value, 0%) 100%
  );
}

.vis-form-range::-webkit-slider-thumb {
  appearance: none;
  position: relative;
  z-index: 1;
  width: 16px;
  height: 16px;
  margin-top: -5px;
  border: 0;
  border-radius: 8px;
  background: var(--foreground);
  box-shadow: 0 0 0 2px var(--background);
}

.vis-form-range:focus-visible::-webkit-slider-thumb {
  box-shadow:
    0 0 0 2px var(--background),
    0 0 0 4px var(--ring);
}

.vis-btn:focus-visible,
.vis-form-item > input[type="checkbox"]:focus-visible,
.vis-form-item > input[type="radio"]:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
`.trim();
    }
  }),
  Xbp,
  Zbp = W({
    "visualizationKitComponents.js"() {
      "use strict";

      I(), Xbp = `
/* Agent-facing components; loaded after form controls. */
:is(.vis-card, .vis-alert, .vis-snippet, .vis-code-block) {
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--card);
}

:is(.vis-card, .vis-snippet) {
  corner-shape: superellipse(1.5);
  color: var(--card-foreground);
}

.vis-card {
  min-width: 0;
  padding: 16px;
  overflow: hidden;
  overflow-wrap: break-word;
}

.vis-card:has(> :is(.vis-table-responsive, .vis-table)) {
  padding: 0;
}

.vis-card-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
}

.vis-stat-card {
  display: flex;
  min-width: 0;
  flex: 1 1 0;
  flex-direction: column;
  gap: 4px;
}

.vis-card.vis-stat-card {
  justify-content: flex-start;
}

.vis-stat-label {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-size-small);
  line-height: var(--line-height-small);
}

.vis-stat-value {
  display: block;
  font-family: var(--font-mono);
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-medium);
  font-variant-numeric: tabular-nums;
  line-height: 1.25;
}

.vis-table-responsive {
  width: 100%;
  overflow-x: auto;
}

.vis-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  color: var(--foreground);
  font: inherit;
  text-align: start;
}

.vis-table :is(th, td) {
  padding: 8px 12px;
  overflow-wrap: anywhere;
  border: 0;
  text-align: start;
  vertical-align: middle;
  white-space: normal;
}

.vis-table.vis-table-sm :is(th, td) {
  padding: 6px 10px;
}

.vis-table .vis-text-nowrap {
  white-space: nowrap;
}

.vis-table thead th {
  min-height: 40px;
  box-shadow: inset 0 -1px 0 var(--border);
  color: var(--muted-foreground);
  font-weight: var(--font-weight-normal);
}

.vis-table tbody.vis-striped tr:nth-child(even) {
  background: var(--card);
}

.vis-table tbody tr:not(:last-child) :is(th, td),
.vis-table tbody.vis-bordered tr:not(:last-child) :is(th, td) {
  box-shadow: inset 0 -1px 0 var(--border);
}

.vis-table tbody.vis-interactive tr {
  cursor: pointer;
}

.vis-table tbody.vis-interactive tr:hover {
  background: var(--card);
}

.vis-table tfoot :is(th, td) {
  border-top: 1px solid var(--border);
  background: transparent;
  font-weight: var(--font-weight-medium);
}

.vis-table :is(.vis-text-end, [align="right"]) {
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.vis-table :is(.vis-text-center, [align="center"]) {
  text-align: center;
}

.vis-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 2px 8px;
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  color: var(--tone-text, var(--tone, var(--foreground)));
  background: var(--tone-bg, transparent);
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-normal);
  line-height: 1;
  opacity: var(--tone-opacity, 1);
  vertical-align: baseline;
  white-space: nowrap;
}

.vis-badge:is(.vis-accent, .vis-success, .vis-warn, .vis-danger, .vis-inverted) {
  border-color: transparent;
}

.vis-progress {
  display: flex;
  height: 6px;
  overflow: hidden;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--muted);
}

.vis-progress-bar {
  height: 100%;
  flex-shrink: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--foreground);
}

.vis-progress-segmented > .vis-progress-bar {
  border-radius: 0;
}

.vis-progress-segmented > .vis-progress-bar:first-child {
  border-start-start-radius: var(--radius-full);
  border-end-start-radius: var(--radius-full);
}

.vis-progress-segmented > .vis-progress-bar:last-child {
  border-start-end-radius: var(--radius-full);
  border-end-end-radius: var(--radius-full);
}

hr {
  height: 1px;
  margin: 8px 0;
  border: 0;
  background: var(--border);
}

.vis-separator-vertical {
  align-self: stretch;
  width: 1px;
  flex: none;
  background: var(--border);
}

.vis-collapsible {
  border-bottom: 1px solid var(--border);
}

.vis-collapsible > summary {
  display: flex;
  min-height: var(--control-h);
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  cursor: pointer;
  font-size: var(--font-size-h4);
  font-weight: var(--font-weight-medium);
  list-style: none;
  user-select: none;
}

.vis-collapsible > summary::-webkit-details-marker {
  display: none;
}

.vis-collapsible > summary::after {
  color: var(--muted-foreground);
  content: "+";
  font-weight: var(--font-weight-normal);
}

.vis-collapsible[open] > summary::after {
  content: "\u2212";
}

.vis-collapsible > :not(summary) {
  padding-bottom: 12px;
}

.vis-tabs {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  row-gap: 12px;
}

.vis-tabs.vis-secondary {
  column-gap: 8px;
}

.vis-tabs.vis-secondary > input:checked + label {
  border-color: transparent;
  color: var(--primary-foreground);
  background: var(--foreground);
  background-clip: padding-box;
}

.vis-tabs.vis-secondary > input:checked + label:hover {
  background: var(--primary-hover);
  background-clip: padding-box;
}

.vis-tabs > input,
.vis-toggle-group > input {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.vis-tabs > input:focus-visible + label,
.vis-toggle-group > input:focus-visible + label {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}

.vis-tabs > label {
  order: 1;
}

.vis-tabs:not(.vis-secondary) > label {
  appearance: none;
  display: inline-flex;
  min-height: var(--control-h);
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0 var(--control-px);
  border: 0;
  border-bottom: 1px solid var(--border);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  color: var(--muted-foreground);
  background: transparent;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  box-shadow: inset 0 -2px 0 transparent;
}

.vis-tabs:not(.vis-secondary) > input:not(:checked) + label:hover {
  color: var(--foreground);
}

.vis-tabs:not(.vis-secondary) > input:checked + label {
  color: var(--foreground);
  box-shadow: inset 0 -2px 0 var(--foreground);
}

.vis-tabs:not(.vis-secondary)::after {
  display: block;
  order: 1;
  flex: 1 1 auto;
  min-width: 0;
  border-bottom: 1px solid var(--border);
  content: "";
  pointer-events: none;
}

.vis-tabs > .vis-card {
  display: none;
  order: 2;
  width: 100%;
}

.vis-tabs > input:checked + label + .vis-card {
  display: block;
}

.vis-alert {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-color: var(--tone-border, var(--border));
  color: var(--tone-text, var(--tone, var(--foreground)));
  background: var(--tone-bg, var(--card));
  opacity: var(--tone-opacity, 1);
}

.vis-alert > p {
  margin: 0;
  min-width: 0;
}

.vis-alert [data-lucide] {
  flex: none;
  color: inherit;
}

/* Tone utilities only set internal properties. Visual components consume them. */
.vis-fg {
  --tone: var(--foreground);
}

.vis-fg-60 {
  --tone: var(--foreground);
  --tone-opacity: 0.6;
}

.vis-fg-30 {
  --tone: var(--foreground);
  --tone-opacity: 0.3;
}

.vis-accent {
  --tone: var(--accent-foreground);
  --tone-bg: var(--accent);
  --tone-border: color-mix(in srgb, var(--primary) 32%, transparent);
}

.vis-success {
  --tone: var(--success);
  --tone-bg: var(--success-soft);
  --tone-border: var(--border-success);
}

.vis-warn {
  --tone: var(--warning);
  --tone-bg: var(--warning-soft);
  --tone-border: var(--border-warning);
}

.vis-danger {
  --tone: var(--danger);
  --tone-bg: var(--danger-soft);
  --tone-border: var(--border-danger);
}

.vis-inverted {
  --tone: var(--foreground);
  --tone-bg: var(--foreground);
  --tone-text: var(--background);
}

.vis-brown {
  --tone: var(--brown-primary);
  --tone-secondary: var(--brown-secondary);
  --tone-tertiary: var(--brown-tertiary);
}

.vis-blue {
  --tone: var(--blue-primary);
  --tone-secondary: var(--blue-secondary);
  --tone-tertiary: var(--blue-tertiary);
}

.vis-orange {
  --tone: var(--orange-primary);
  --tone-secondary: var(--orange-secondary);
  --tone-tertiary: var(--orange-tertiary);
}

.vis-yellow {
  --tone: var(--yellow-primary);
  --tone-secondary: var(--yellow-secondary);
  --tone-tertiary: var(--yellow-tertiary);
}

.vis-green {
  --tone: var(--green-primary);
  --tone-secondary: var(--green-secondary);
  --tone-tertiary: var(--green-tertiary);
}

.vis-red {
  --tone: var(--red-primary);
  --tone-secondary: var(--red-secondary);
  --tone-tertiary: var(--red-tertiary);
}

.vis-purple {
  --tone: var(--purple-primary);
  --tone-secondary: var(--purple-secondary);
  --tone-tertiary: var(--purple-tertiary);
}

.vis-cyan {
  --tone: var(--cyan-primary);
  --tone-secondary: var(--cyan-secondary);
  --tone-tertiary: var(--cyan-tertiary);
}

.vis-magenta {
  --tone: var(--magenta-primary);
  --tone-secondary: var(--magenta-secondary);
  --tone-tertiary: var(--magenta-tertiary);
}

/* Category surfaces and chart marks share opaque editorial ramp roles. */
:is(.vis-brown, .vis-blue, .vis-orange, .vis-yellow, .vis-green, .vis-red, .vis-purple, .vis-cyan, .vis-magenta) {
  --tone-fill: var(--tone-tertiary);
  --tone-border: var(--tone-secondary);
  --tone-title: color-mix(in srgb, var(--tone) 55%, var(--foreground));
  --tone-detail: color-mix(in srgb, var(--tone) 60%, var(--foreground));
}

.vis-category-surface {
  border-color: var(--tone-border, var(--border));
  color: var(--tone-title, var(--foreground));
  background: var(--tone-fill, var(--card));
}

.vis-category-surface .vis-text-muted {
  color: var(--tone-detail, var(--muted-foreground));
}

svg g.vis-category-surface > :is(rect, circle, ellipse, polygon) {
  fill: var(--tone-fill, var(--card));
  stroke: var(--tone-border, var(--border));
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}

svg g.vis-category-surface > text {
  fill: var(--tone-title, var(--foreground));
}

svg g.vis-category-surface > text.vis-text-muted {
  fill: var(--tone-detail, var(--muted-foreground));
}

.vis-toggle-group {
  position: relative;
  display: inline-flex;
  width: fit-content;
  min-height: var(--input-h);
  max-width: 100%;
  flex: none;
  flex-wrap: wrap;
  gap: 2px;
  padding: 4px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--card);
}

.vis-toggle-group > label {
  display: inline-flex;
  min-height: calc(var(--input-h) - 10px);
  align-items: center;
  padding: 0 var(--control-px);
  border-radius: calc(var(--radius-md) - 2px);
  color: var(--muted-foreground);
  cursor: pointer;
}

.vis-toggle-group > input:checked + label {
  color: var(--foreground);
  background: var(--muted);
}

.vis-spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid var(--border);
  border-top-color: var(--foreground);
  border-radius: var(--radius-full);
  animation: visualize-spin 0.7s linear infinite;
}

.vis-status {
  display: block;
  width: 6px;
  height: 6px;
  flex: none;
  border: 0;
  border-radius: var(--radius-full);
  color: inherit;
  background: var(--tone, var(--muted-foreground));
  opacity: var(--tone-opacity, 1);
}

.vis-gauge {
  --value: 0;
  --gauge-size: 72px;
  --gauge-stroke: 4px;
  position: relative;
  display: grid;
  width: var(--gauge-size);
  height: var(--gauge-size);
  min-width: var(--gauge-size);
  min-height: var(--gauge-size);
  place-items: center;
  flex: none;
  color: var(--muted-foreground);
  font-size: var(--font-size-normal);
  font-weight: var(--font-weight-medium);
  font-variant-numeric: tabular-nums;
  line-height: 1;
  opacity: var(--tone-opacity, 1);
}

.vis-gauge::before {
  position: absolute;
  inset: 0;
  border-radius: var(--radius-full);
  background: conic-gradient(
    var(--tone, var(--foreground)) calc(var(--value) * 1%),
    var(--muted) 0
  );
  mask: radial-gradient(
    farthest-side,
    transparent calc(100% - var(--gauge-stroke) - 1px),
    #000 calc(100% - var(--gauge-stroke))
  );
  pointer-events: none;
  content: "";
}

.vis-gauge.vis-small {
  --gauge-size: 48px;
  font-size: var(--font-size-small);
}

.vis-gauge.vis-large {
  --gauge-size: 96px;
  font-size: var(--font-size-h4);
}

.vis-snippet {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: fit-content;
  max-width: 100%;
  min-width: 0;
  flex: none;
  padding: 8px 12px;
  font-family: var(--font-mono);
  font-size: var(--font-size-small);
  line-height: 18px;
}

.vis-snippet-prompt {
  flex: none;
  color: var(--muted-foreground);
  user-select: none;
}

.vis-snippet code,
.vis-code-block pre code {
  display: block;
  min-width: 0;
  padding: 0;
  border-radius: 0;
  color: var(--foreground);
  background: transparent;
  font: inherit;
  font-weight: var(--font-weight-normal);
  overflow-wrap: anywhere;
}

.vis-code-block {
  margin: 0;
  overflow: hidden;
}

.vis-code-block > figcaption {
  padding: 8px 12px;
  border-bottom: 1px solid var(--border);
  color: var(--muted-foreground);
  font-size: var(--font-size-small);
  line-height: var(--line-height-small);
}

.vis-code-block pre {
  margin: 0;
  padding: 12px;
  overflow: auto;
  font-family: var(--font-mono);
  font-size: var(--font-size-small);
  line-height: 20px;
}

@keyframes visualize-spin {
  to {
    transform: rotate(1turn);
  }
}
`.trim();
    }
  }),
  Qbp,
  Jbp