function Wmk(t) {
  const e = [];
  for (const n of ["light", "dark", "highContrast"]) {
    const i = X_e[n],
      r = qYp[n],
      s = t(r),
      o = rCt(i),
      a = bSi(o, "	");
    e.push(`${s} {
${a.join(`
`)}
}`), e.push(GYp(s, HGt(i)));
  }
  return e.join(`

`);
}
function Gmk() {
  return Wmk(t => `body.${t}[data-cursor-glass-mode="true"]`);
}
var qYp,
  qmk = L({
    "mode-injection-css.js"() {
      "use strict";

      E(), IVr(), WYp(), NYr(), xki(), $Gt(), qYp = {
        light: "cursor-light",
        dark: "cursor-dark",
        highContrast: "cursor-high-contrast"
      };
    }
  });
function zYp(t) {
  const e = rCt(t),
    n = bSi(e, "  "),
    i = HGt(t),
    r = Iki(i).join(`
`);
  return `:root {
${n.join(`
`)}
}
:root {
${r}
}`;
}
function zmk(t, e) {
  const n = $z(e.replace(/\./g, "-"));
  return `--cursor-${t}-${n}`;
}
function aot(t, e, n, i = "") {
  for (const [r, s] of Object.entries(e)) {
    const o = typeof s == "number" ? `${s}${i}` : s;
    n.push(`  ${zmk(t, r)}: ${o};`);
  }
}
function UYr(t = {}) {
  const e = t.selector ?? ":root",
    n = t.theme ?? x7a,
    i = [`${e} {`];
  for (const {
    key: r,
    cssMid: s
  } of KYp) for (const [o, a] of Object.entries(n[r])) i.push(`  --cursor-${s}-${$z(o)}: ${a};`);
  return aot("duration", PWt, i, "ms"), aot("easing", Vwn, i), aot("spacing", Dwe, i, "px"), aot("radius", TWr, i, "px"), aot("height", EWr, i, "px"), aot("font-size", IWr, i, "px"), aot("line-height", xWr, i, "px"), aot("letter-spacing", LDa, i, "px"), aot("elevation", CWr, i), i.push("}"), i.join(`
`);
}
function Vmk(t) {
  const e = zYp(t.core),
    n = UYr(t.nonColor);
  return `${e}
${n}`;
}
function VYp(t) {
  return `${NYp()}
${UYr(t?.nonColor)}`;
}
var x7a,
  KYp,
  YYp,
  Kmk = L({
    "cursor-token-css.js"() {
      "use strict";

      E(), ykt(), IVr(), UYp(), NYr(), xki(), ODa(), $Gt(), x7a = {
        fontFamily: zwn.fontFamily,
        scrollbar: zwn.scrollbar,
        syntax: zwn.syntax
      }, KYp = [{
        key: "fontFamily",
        cssMid: "font-family"
      }, {
        key: "scrollbar",
        cssMid: "scrollbar"
      }, {
        key: "syntax",
        cssMid: "syntax"
      }], YYp = UYr;
    }
  }),
  XYp,
  Ymk = L({
    "cursor-dark.js"() {
      "use strict";

      E(), XYp = {
        foreground: "oklch(0.919 0 0 / 0.922)",
        editor: "oklch(0.209 0 0)",
        chrome: "oklch(0.191 0 0)",
        sidebar: "oklch(0.191 0 0)",
        elevated: "oklch(0.209 0 0)",
        inputBackground: "oklch(0.919 0 0 / 0.039)",
        foregroundSecondary: "oklch(0.919 0 0 / 0.553)",
        foregroundTertiary: "oklch(0.919 0 0 / 0.369)",
        foregroundQuaternary: "oklch(0.919 0 0 / 0.259)",
        fillPrimary: "oklch(0.919 0 0 / 0.188)",
        fillSecondary: "oklch(0.919 0 0 / 0.118)",
        fillTertiary: "oklch(0.919 0 0 / 0.067)",
        fillQuaternary: "oklch(0.919 0 0 / 0.039)",
        strokePrimary: "oklch(0.919 0 0 / 0.149)",
        strokeSecondary: "oklch(0.919 0 0 / 0.094)",
        strokeTertiary: "oklch(0.919 0 0 / 0.039)",
        red: "oklch(0.628 0.194 8.387)",
        yellow: "oklch(0.811 0.118 71.255)",
        green: "oklch(0.638 0.129 153.739)",
        purple: "oklch(0.692 0.062 332.665)",
        cyan: "oklch(0.697 0.059 248.687)",
        orange: "oklch(0.712 0.125 71.923)",
        diffInserted: "oklch(0.638 0.129 153.739 / 0.2)",
        diffRemoved: "oklch(0.5 0.2 9.842 / 0.2)",
        focusBorder: "oklch(0.919 0 0 / 0.149)",
        listActiveSelection: "oklch(0.919 0 0 / 0.118)",
        listFocus: "oklch(0.919 0 0 / 0.118)",
        shadow: "oklch(0 0 0 / 0.4)",
        buttonBackground: "oklch(0.697 0.059 248.687)",
        buttonForeground: "oklch(0.226 0.013 264.284)",
        buttonHoverBackground: "oklch(0.713 0.056 247.764)",
        buttonSecondaryBackground: "oklch(0.496 0 0)",
        buttonSecondaryForeground: "oklch(0.919 0 0 / 0.922)",
        buttonSecondaryHoverBackground: "oklch(0.603 0 0)",
        syntaxForeground: "oklch(0.919 0 0 / 0.922)",
        syntaxBackground: "oklch(0.209 0 0)",
        syntaxKeyword: "oklch(0.811 0.079 191.639)",
        syntaxString: "oklch(0.769 0.132 329.919)",
        syntaxFunction: "oklch(0.805 0.097 58.138)",
        syntaxNumber: "oklch(0.849 0.086 80.222)",
        syntaxComment: "oklch(0.919 0 0 / 0.369)",
        syntaxConstant: "oklch(0.75 0.128 287.99)",
        syntaxParameter: "oklch(0.878 0.01 286.202)",
        syntaxPunctuation: "oklch(0.878 0.01 286.202)",
        syntaxLink: "oklch(0.799 0.106 249.274)",
        syntaxStringExpression: "oklch(0.769 0.132 329.919)"
      };
    }
  }),
  QYp,
  Xmk = L({
    "cursor-light.js"() {
      "use strict";

      E(), QYp = {
        isLight: !0,
        foreground: "oklch(0.191 0 0 / 0.922)",
        editor: "oklch(0.991 0 0)",
        chrome: "oklch(0.991 0 0)",
        sidebar: "oklch(0.964 0 0)",
        elevated: "oklch(0.991 0 0)",
        inputBackground: "oklch(0.991 0 0)",
        accent: "oklch(0.565 0.098 243.005)",
        brand: "oklch(0.652 0.214 37.99)",
        actionLabel: "oklch(0.991 0 0)",
        success: "oklch(0.565 0.11 164.499)",
        warn: "oklch(0.661 0.121 71.707)",
        danger: "oklch(0.566 0.197 12.263)",
        foregroundSecondary: "oklch(0.191 0 0 / 0.702)",
        foregroundTertiary: "oklch(0.191 0 0 / 0.478)",
        foregroundQuaternary: "oklch(0.191 0 0 / 0.322)",
        fillPrimary: "oklch(0.191 0 0 / 0.2)",
        fillSecondary: "oklch(0.191 0 0 / 0.141)",
        fillTertiary: "oklch(0.191 0 0 / 0.078)",
        fillQuaternary: "oklch(0.191 0 0 / 0.039)",
        strokePrimary: "oklch(0.191 0 0 / 0.2)",
        strokeSecondary: "oklch(0.191 0 0 / 0.122)",
        strokeTertiary: "oklch(0.191 0 0 / 0.051)",
        red: "oklch(0.566 0.197 12.263)",
        orange: "oklch(0.662 0.144 39.487)",
        yellow: "oklch(0.661 0.121 71.707)",
        green: "oklch(0.565 0.11 164.499)",
        cyan: "oklch(0.632 0.11 244.984)",
        blue: "oklch(0.559 0.161 253.748)",
        magenta: "oklch(0.567 0.168 346.061)",
        purple: "oklch(0.7 0.095 290.796)",
        brightRed: "oklch(0.663 0.171 11.43)",
        brightOrange: "oklch(0.662 0.144 39.487)",
        brightYellow: "oklch(0.661 0.121 71.707)",
        brightGreen: "oklch(0.661 0.095 164.062)",
        brightCyan: "oklch(0.662 0.05 214.937)",
        brightBlue: "oklch(0.661 0.086 242.542)",
        brightMagenta: "oklch(0.663 0.145 345.703)",
        added: "oklch(0.565 0.11 164.499)",
        modified: "oklch(0.661 0.121 71.707)",
        removed: "oklch(0.566 0.197 12.263)",
        untracked: "oklch(0.566 0.058 215.865)",
        diffInserted: "oklch(0.565 0.11 164.499 / 0.122)",
        diffInsertedLine: "oklch(0.565 0.11 164.499 / 0.122)",
        diffInsertedText: "oklch(0.565 0.11 164.499 / 0.141)",
        diffRemoved: "oklch(0.566 0.197 12.263 / 0.078)",
        diffRemovedLine: "oklch(0.566 0.197 12.263 / 0.078)",
        diffRemovedText: "oklch(0.566 0.197 12.263 / 0.122)",
        focusBorder: "oklch(0.191 0 0 / 0.149)",
        listActiveSelection: "oklch(0.191 0 0 / 0.078)",
        listFocus: "oklch(0.191 0 0 / 0.2)",
        shadow: "oklch(0.191 0 0 / 0.118)",
        buttonBackground: "oklch(0.565 0.098 243.005)",
        buttonForeground: "oklch(0.991 0 0)",
        buttonHoverBackground: "oklch(0.42 0.102 244.444)",
        buttonSecondaryBackground: "oklch(0.191 0 0 / 0.118)",
        buttonSecondaryForeground: "oklch(0.191 0 0 / 0.922)",
        buttonSecondaryHoverBackground: "oklch(0.191 0 0 / 0.188)",
        syntaxForeground: "oklch(0.191 0 0 / 0.922)",
        syntaxBackground: "oklch(0.991 0 0)",
        syntaxKeyword: "oklch(0.488 0.195 13.082)",
        syntaxString: "oklch(0.7 0.095 290.796)",
        syntaxFunction: "oklch(0.662 0.144 39.487)",
        syntaxNumber: "oklch(0.567 0.168 346.061)",
        syntaxComment: "oklch(0.191 0 0 / 0.678)",
        syntaxConstant: "oklch(0.488 0.102 243.616)",
        syntaxParameter: "oklch(0.191 0 0 / 0.922)",
        syntaxPunctuation: "oklch(0.191 0 0 / 0.922)",
        syntaxLink: "oklch(0.488 0.102 243.616)",
        syntaxStringExpression: "oklch(0.7 0.095 290.796)"
      };
    }
  }),
  A7a,
  Qmk = L({
    "workbench-color-bindings.js"() {
      "use strict";

      E(), A7a = {
        "badge.background": {
          kind: "core",
          key: "untracked"
        },
        "badge.foreground": {
          kind: "core",
          key: "onPrimary"
        },
        "button.background": {
          kind: "core",
          key: "accent"
        },
        "button.foreground": {
          kind: "core",
          key: "onPrimary"
        },
        "button.hoverBackground": {
          kind: "semantic",
          name: "bg-accent-hover",
          alpha: "hex6"
        },
        "button.secondaryHoverBackground": {
          kind: "semantic",
          name: "bg-secondary",
          alpha: "hex6"
        },
        "charts.blue": {
          kind: "core",
          key: "blue"
        },
        "charts.green": {
          kind: "core",
          key: "success"
        },
        "charts.orange": {
          kind: "core",
          key: "orange"
        },
        "charts.purple": {
          kind: "core",
          key: "purple"
        },
        "charts.red": {
          kind: "core",
          key: "danger"
        },
        "charts.yellow": {
          kind: "core",
          key: "warn"
        },
        "commandCenter.activeBackground": {
          kind: "semantic",
          name: "bg-secondary",
          alpha: "hex6"
        },
        "commandCenter.activeBorder": {
          kind: "semantic",
          name: "stroke-primary",
          alpha: "hex6"
        },
        "commandCenter.activeForeground": {
          kind: "semantic",
          name: "text-secondary",
          alpha: "hex6"
        },
        "commandCenter.background": {
          kind: "semantic",
          name: "bg-tertiary",
          alpha: "hex6"
        },
        "commandCenter.border": {
          kind: "semantic",
          name: "stroke-secondary",
          alpha: "hex6"
        },
        "commandCenter.foreground": {
          kind: "semantic",
          name: "text-secondary",
          alpha: "hex6"
        },
        "commandCenter.inactiveBorder": {
          kind: "semantic",
          name: "stroke-secondary",
          alpha: "hex6"
        },
        "commandCenter.inactiveForeground": {
          kind: "semantic",
          name: "text-tertiary",
          alpha: "hex6"
        },
        descriptionForeground: {
          kind: "semantic",
          name: "text-secondary",
          alpha: "hex6"
        },
        "diffEditor.insertedLineBackground": {
          kind: "core",
          key: "diffAddedLineBackground"
        },
        "diffEditor.insertedTextBackground": {
          kind: "core",
          key: "diffAddedTextBackground"
        },
        "diffEditor.removedLineBackground": {
          kind: "core",
          key: "diffRemovedLineBackground"
        },
        "diffEditor.removedTextBackground": {
          kind: "core",
          key: "diffRemovedTextBackground"
        },
        "dropdown.background": {
          kind: "core",
          key: "editor"
        },
        "dropdown.border": {
          kind: "semantic",
          name: "stroke-secondary",
          alpha: "hex6"
        },
        "dropdown.foreground": {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        "editor.background": {
          kind: "core",
          key: "editor"
        },
        "editor.findMatchBackground": {
          kind: "semantic",
          name: "editor-find-match-background",
          alpha: "hex6"
        },
        "editor.findMatchHighlightBackground": {
          kind: "semantic",
          name: "editor-find-match-highlight-background",
          alpha: "hex8"
        },
        "editor.foreground": {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        "editor.inactiveSelectionBackground": {
          kind: "semantic",
          name: "editor-inactive-selection-background",
          alpha: "hex6"
        },
        "editor.lineHighlightBackground": {
          kind: "semantic",
          name: "editor-line-highlight-background",
          alpha: "hex6"
        },
        "editor.selectionBackground": {
          kind: "semantic",
          name: "editor-selection-background",
          alpha: "hex6"
        },
        "editor.selectionHighlightBackground": {
          kind: "semantic",
          name: "editor-selection-highlight-background",
          alpha: "hex8"
        },
        "editorBracketMatch.background": {
          kind: "semantic",
          name: "editor-bracket-match-background",
          alpha: "hex6"
        },
        "editorBracketMatch.border": {
          kind: "semantic",
          name: "editor-bracket-match-border",
          alpha: "hex6"
        },
        "editorCursor.foreground": {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        "editorGutter.background": {
          kind: "core",
          key: "editor"
        },
        "editorIndentGuide.activeBackground1": {
          kind: "semantic",
          name: "editor-indent-guide-active-background",
          alpha: "hex6"
        },
        "editorIndentGuide.background1": {
          kind: "semantic",
          name: "editor-indent-guide-background",
          alpha: "hex6"
        },
        "editorLineNumber.activeForeground": {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        "editorLineNumber.foreground": {
          kind: "semantic",
          name: "text-tertiary",
          alpha: "hex6"
        },
        "editorWarning.foreground": {
          kind: "core",
          key: "warn"
        },
        "editorWhitespace.foreground": {
          kind: "semantic",
          name: "editor-whitespace-foreground",
          alpha: "hex6"
        },
        "editorWidget.background": {
          kind: "semantic",
          name: "editor-widget-background",
          alpha: "hex6"
        },
        "editorWidget.border": {
          kind: "semantic",
          name: "stroke-secondary",
          alpha: "hex6"
        },
        "editorWidget.foreground": {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        errorForeground: {
          kind: "core",
          key: "danger"
        },
        focusBorder: {
          kind: "semantic",
          name: "stroke-focused",
          alpha: "hex8"
        },
        foreground: {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        "gitDecoration.addedResourceForeground": {
          kind: "core",
          key: "added"
        },
        "gitDecoration.deletedResourceForeground": {
          kind: "core",
          key: "removed"
        },
        "gitDecoration.modifiedResourceForeground": {
          kind: "core",
          key: "modified"
        },
        "gitDecoration.untrackedResourceForeground": {
          kind: "core",
          key: "untracked"
        },
        "icon.foreground": {
          kind: "semantic",
          name: "icon-secondary",
          alpha: "hex6"
        },
        "input.background": {
          kind: "core",
          key: "editor"
        },
        "input.border": {
          kind: "semantic",
          name: "stroke-secondary",
          alpha: "hex6"
        },
        "input.foreground": {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        "input.placeholderForeground": {
          kind: "semantic",
          name: "text-quaternary",
          alpha: "hex6"
        },
        "list.activeSelectionBackground": {
          kind: "semantic",
          name: "bg-active",
          alpha: "hex6"
        },
        "list.activeSelectionForeground": {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        "list.focusBackground": {
          kind: "semantic",
          name: "bg-focused",
          alpha: "hex6"
        },
        "list.focusForeground": {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        "list.inactiveSelectionBackground": {
          kind: "semantic",
          name: "bg-tertiary",
          alpha: "hex6"
        },
        "list.inactiveSelectionForeground": {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        "list.warningForeground": {
          kind: "core",
          key: "warn"
        },
        "panel.background": {
          kind: "core",
          key: "editor"
        },
        "panel.border": {
          kind: "semantic",
          name: "stroke-secondary",
          alpha: "hex6"
        },
        "progressBar.background": {
          kind: "core",
          key: "accent"
        },
        "sash.hoverBorder": {
          kind: "semantic",
          name: "stroke-focused",
          alpha: "hex8"
        },
        "scrollbar.shadow": {
          kind: "semantic",
          name: "shadow-primary",
          alpha: "hex8"
        },
        "scrollbarSlider.activeBackground": {
          kind: "semantic",
          name: "scrollbar-thumb-active-background",
          alpha: "hex8"
        },
        "scrollbarSlider.background": {
          kind: "semantic",
          name: "scrollbar-thumb-background",
          alpha: "hex8"
        },
        "scrollbarSlider.hoverBackground": {
          kind: "semantic",
          name: "scrollbar-thumb-hover-background",
          alpha: "hex8"
        },
        "sideBar.background": {
          kind: "core",
          key: "sidebar"
        },
        "terminal.ansiBlack": {
          kind: "core",
          key: "terminalAnsiBlack"
        },
        "terminal.ansiBlue": {
          kind: "core",
          key: "terminalAnsiBlue"
        },
        "terminal.ansiBrightBlack": {
          kind: "core",
          key: "terminalAnsiBrightBlack"
        },
        "terminal.ansiBrightBlue": {
          kind: "core",
          key: "terminalAnsiBrightBlue"
        },
        "terminal.ansiBrightCyan": {
          kind: "core",
          key: "terminalAnsiBrightCyan"
        },
        "terminal.ansiBrightGreen": {
          kind: "core",
          key: "terminalAnsiBrightGreen"
        },
        "terminal.ansiBrightMagenta": {
          kind: "core",
          key: "terminalAnsiBrightMagenta"
        },
        "terminal.ansiBrightRed": {
          kind: "core",
          key: "terminalAnsiBrightRed"
        },
        "terminal.ansiBrightWhite": {
          kind: "core",
          key: "terminalAnsiBrightWhite"
        },
        "terminal.ansiBrightYellow": {
          kind: "core",
          key: "terminalAnsiBrightYellow"
        },
        "terminal.ansiCyan": {
          kind: "core",
          key: "terminalAnsiCyan"
        },
        "terminal.ansiGreen": {
          kind: "core",
          key: "terminalAnsiGreen"
        },
        "terminal.ansiMagenta": {
          kind: "core",
          key: "terminalAnsiMagenta"
        },
        "terminal.ansiRed": {
          kind: "core",
          key: "terminalAnsiRed"
        },
        "terminal.ansiWhite": {
          kind: "core",
          key: "terminalAnsiWhite"
        },
        "terminal.ansiYellow": {
          kind: "core",
          key: "terminalAnsiYellow"
        },
        "terminal.background": {
          kind: "core",
          key: "chrome"
        },
        "terminal.foreground": {
          kind: "semantic",
          name: "text-primary",
          alpha: "hex6"
        },
        "terminal.selectionBackground": {
          kind: "semantic",
          name: "terminal-selection-background",
          alpha: "hex6"
        },
        "testing.iconPassed": {
          kind: "core",
          key: "success"
        },
        "textCodeBlock.background": {
          kind: "semantic",
          name: "text-code-block-background",
          alpha: "hex6"
        },
        "textLink.activeForeground": {
          kind: "core",
          key: "accent"
        },
        "textLink.foreground": {
          kind: "core",
          key: "accent"
        },
        "titleBar.activeBackground": {
          kind: "core",
          key: "chrome"
        },
        "titleBar.activeForeground": {
          kind: "semantic",
          name: "text-secondary",
          alpha: "hex6"
        },
        "titleBar.border": {
          kind: "semantic",
          name: "stroke-secondary",
          alpha: "hex6"
        },
        "titleBar.inactiveBackground": {
          kind: "core",
          key: "chrome"
        },
        "titleBar.inactiveForeground": {
          kind: "semantic",
          name: "text-tertiary",
          alpha: "hex6"
        },
        "toolbar.hoverBackground": {
          kind: "semantic",
          name: "bg-tertiary",
          alpha: "hex6"
        },
        "widget.border": {
          kind: "semantic",
          name: "stroke-secondary",
          alpha: "hex6"
        },
        "widget.shadow": {
          kind: "semantic",
          name: "shadow-primary",
          alpha: "hex8"
        }
      };
    }
  });
function ZYp(t) {
  return `var(--cursor-${t.kind === "core" ? $z(t.key) : t.name})`;
}
function Zmk(t, e, n) {
  if (n.kind === "core") return q2e(t[n.key]);
  const i = e.get(CYp(n.name));
  if (!i) throw new Error(`resolvedColors: missing semantic "${n.name}"`);
  return n.alpha === "hex8" ? gTn(i) : _Fe(i);
}
function sCt(t) {
  const e = MYp(t),
    n = {};
  for (const [i, r] of Object.entries(A7a)) n[i] = Zmk(t, e, r);
  return n;
}
function Jmk() {
  const t = {};
  for (const [e, n] of Object.entries(A7a)) t[e] = ZYp(n);
  return t;
}
var efk = L({
    "resolved-colors.js"() {
      "use strict";

      E(), ykt(), _Tn(), xki(), C7a(), Qmk();
    }
  }),
  Qy,
  Mki,
  JYp,
  tfk = L({
    "portal-website.js"() {
      "use strict";

      E(), Qy = {
        red: "oklch(0.577 0.215 27.325)",
        yellow: "oklch(0.681 0.142 75.834)",
        green: "oklch(0.627 0.17 149.214)",
        purple: "oklch(0.627 0.233 303.9)",
        cyan: "oklch(0.609 0.111 221.723)",
        orange: "oklch(0.646 0.194 41.116)"
      }, Mki = {
        light: {
          primary: "oklch(0 0 0 / 0.15)",
          secondary: "oklch(0 0 0 / 0.1)",
          tertiary: "oklch(0 0 0 / 0.05)"
        },
        dark: {
          primary: "oklch(0 0 0 / 0.4)",
          secondary: "oklch(0 0 0 / 0.3)",
          tertiary: "oklch(0 0 0 / 0.2)"
        }
      }, JYp = {
        text: {
          primary: "var(--color-theme-text-primary)",
          secondary: "var(--color-theme-text-secondary)",
          tertiary: "var(--color-theme-text-tertiary)",
          quaternary: "var(--color-theme-text-quaternary)",
          invert: "var(--color-theme-bg)",
          active: "var(--color-theme-text-primary)",
          focused: "var(--color-theme-text-primary)",
          redPrimary: Qy.red,
          redSecondary: `color-mix(in srgb, ${Qy.red} 68%, transparent)`,
          yellowPrimary: Qy.yellow,
          yellowSecondary: `color-mix(in srgb, ${Qy.yellow} 68%, transparent)`,
          greenPrimary: Qy.green,
          greenSecondary: `color-mix(in srgb, ${Qy.green} 68%, transparent)`,
          magentaPrimary: Qy.purple,
          magentaSecondary: `color-mix(in srgb, ${Qy.purple} 68%, transparent)`,
          cyanPrimary: Qy.cyan,
          cyanSecondary: `color-mix(in srgb, ${Qy.cyan} 68%, transparent)`,
          orangePrimary: Qy.orange,
          orangeSecondary: `color-mix(in srgb, ${Qy.orange} 68%, transparent)`,
          link: "var(--color-theme-accent, oklch(0.565 0.098 243.005))"
        },
        icon: {
          primary: "color-mix(in srgb, var(--color-theme-fg) 92%, transparent)",
          secondary: "color-mix(in srgb, var(--color-theme-fg) 56%, transparent)",
          tertiary: "color-mix(in srgb, var(--color-theme-fg) 40%, transparent)",
          quaternary: "color-mix(in srgb, var(--color-theme-fg) 12%, transparent)",
          redPrimary: `color-mix(in srgb, ${Qy.red} 92%, transparent)`,
          redSecondary: `color-mix(in srgb, ${Qy.red} 60%, transparent)`,
          yellowPrimary: `color-mix(in srgb, ${Qy.yellow} 92%, transparent)`,
          yellowSecondary: `color-mix(in srgb, ${Qy.yellow} 60%, transparent)`,
          greenPrimary: `color-mix(in srgb, ${Qy.green} 92%, transparent)`,
          greenSecondary: `color-mix(in srgb, ${Qy.green} 60%, transparent)`,
          magentaPrimary: `color-mix(in srgb, ${Qy.purple} 92%, transparent)`,
          magentaSecondary: `color-mix(in srgb, ${Qy.purple} 60%, transparent)`,
          cyanPrimary: `color-mix(in srgb, ${Qy.cyan} 92%, transparent)`,
          cyanSecondary: `color-mix(in srgb, ${Qy.cyan} 60%, transparent)`,
          orangePrimary: `color-mix(in srgb, ${Qy.orange} 92%, transparent)`,
          orangeSecondary: `color-mix(in srgb, ${Qy.orange} 60%, transparent)`,
          purplePrimary: `color-mix(in srgb, ${Qy.purple} 92%, transparent)`,
          purpleSecondary: `color-mix(in srgb, ${Qy.purple} 60%, transparent)`,
          accentPrimary: "color-mix(in srgb, var(--color-theme-accent, oklch(0.565 0.098 243.005)) 92%, transparent)",
          accentSecondary: "color-mix(in srgb, var(--color-theme-accent, oklch(0.565 0.098 243.005)) 60%, transparent)"
        },
        bg: {
          primary: "var(--color-theme-bg-primary)",
          secondary: "var(--color-theme-bg-secondary)",
          tertiary: "var(--color-theme-bg-tertiary)",
          quaternary: "var(--color-theme-bg-quaternary)",
          quinary: "var(--bg-quinary)",
          elevated: "var(--color-theme-bg-card)",
          card: "var(--color-theme-bg-card)",
          input: "var(--color-theme-bg-card)",
          chrome: "var(--color-theme-bg-secondary)",
          editor: "var(--color-theme-bg-card)",
          sidebar: "var(--color-theme-bg-secondary)",
          diffInserted: `color-mix(in srgb, ${Qy.green} 15%, transparent)`,
          diffRemoved: `color-mix(in srgb, ${Qy.red} 15%, transparent)`,
          active: "var(--color-theme-bg-secondary)",
          focused: "var(--color-theme-bg-secondary)",
          redPrimary: Qy.red,
          redSecondary: `color-mix(in srgb, ${Qy.red} 12%, transparent)`,
          yellowPrimary: Qy.yellow,
          yellowSecondary: `color-mix(in srgb, ${Qy.yellow} 12%, transparent)`,
          greenPrimary: Qy.green,
          greenSecondary: `color-mix(in srgb, ${Qy.green} 12%, transparent)`,
          magentaPrimary: Qy.purple,
          magentaSecondary: `color-mix(in srgb, ${Qy.purple} 12%, transparent)`,
          cyanPrimary: Qy.cyan,
          cyanSecondary: `color-mix(in srgb, ${Qy.cyan} 12%, transparent)`,
          orangePrimary: Qy.orange,
          orangeSecondary: `color-mix(in srgb, ${Qy.orange} 12%, transparent)`,
          purplePrimary: Qy.purple,
          purpleSecondary: `color-mix(in srgb, ${Qy.purple} 12%, transparent)`,
          purpleTertiary: `color-mix(in srgb, ${Qy.purple} 8%, transparent)`
        },
        stroke: {
          primary: "var(--color-theme-border-primary)",
          secondary: "var(--color-theme-border-secondary)",
          tertiary: "var(--color-theme-border-tertiary)",
          quaternary: "var(--color-theme-border-quaternary)",
          focused: "var(--color-theme-accent)",
          accent: "color-mix(in srgb, var(--color-theme-accent, oklch(0.565 0.098 243.005)) 56%, transparent)",
          redPrimary: `color-mix(in srgb, ${Qy.red} 56%, transparent)`,
          redSecondary: `color-mix(in srgb, ${Qy.red} 32%, transparent)`,
          yellowPrimary: `color-mix(in srgb, ${Qy.yellow} 56%, transparent)`,
          yellowSecondary: `color-mix(in srgb, ${Qy.yellow} 32%, transparent)`,
          greenPrimary: `color-mix(in srgb, ${Qy.green} 56%, transparent)`,
          greenSecondary: `color-mix(in srgb, ${Qy.green} 32%, transparent)`,
          magentaPrimary: `color-mix(in srgb, ${Qy.purple} 56%, transparent)`,
          magentaSecondary: `color-mix(in srgb, ${Qy.purple} 32%, transparent)`,
          cyanPrimary: `color-mix(in srgb, ${Qy.cyan} 56%, transparent)`,
          cyanSecondary: `color-mix(in srgb, ${Qy.cyan} 32%, transparent)`,
          orangePrimary: `color-mix(in srgb, ${Qy.orange} 56%, transparent)`,
          orangeSecondary: `color-mix(in srgb, ${Qy.orange} 32%, transparent)`
        },
        shadow: {
          primary: Mki.light.primary,
          secondary: Mki.light.secondary,
          tertiary: Mki.light.tertiary
        },
        boxShadow: {
          sm: "0 2px 8px 0px var(--cursor-shadow-secondary)",
          base: "0 0 8px 2px var(--cursor-shadow-primary)",
          soft: "0 0 8px 2px var(--cursor-shadow-tertiary)",
          popup: "0 3px 8px var(--cursor-shadow-secondary), 0 2px 5px var(--cursor-shadow-secondary), 0 1px 1px var(--cursor-shadow-secondary)",
          lg: "0 0 4px 0 oklch(1 0 0 / 0.05) inset, 0 0 3px 0 var(--cursor-shadow-secondary), 0 16px 24px 0 var(--cursor-shadow-tertiary)",
          xl: "0 0 4px 0 oklch(1 0 0 / 0.05) inset, 0 0 6px 8px var(--cursor-shadow-secondary), 0 24px 16px 6px var(--cursor-shadow-tertiary)",
          workbench: "var(--color-theme-shadow-card)"
        },
        fontFamily: {
          sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
        },
        scrollbar: {
          verticalSize: "14px",
          horizontalSize: "12px",
          thumbBackground: "color-mix(in srgb, var(--color-theme-fg) 20%, transparent)",
          thumbHoverBackground: "color-mix(in srgb, var(--color-theme-fg) 30%, transparent)",
          thumbActiveBackground: "color-mix(in srgb, var(--color-theme-fg) 40%, transparent)"
        },
        syntax: {
          foreground: "oklch(0.878 0.01 286.202)",
          background: "oklch(0.209 0 0)",
          keyword: "oklch(0.811 0.079 191.639)",
          string: "oklch(0.769 0.132 329.919)",
          function: "oklch(0.805 0.097 58.138)",
          number: "oklch(0.849 0.086 80.222)",
          comment: "oklch(0.565 0.019 250.968)",
          constant: "oklch(0.854 0.131 83.385)",
          parameter: "oklch(0.878 0.01 286.202)",
          punctuation: "oklch(0.878 0.01 286.202)",
          link: "oklch(0.799 0.106 249.274)",
          stringExpression: "oklch(0.769 0.132 329.919)"
        },
        button: {
          background: "var(--color-theme-bg-button, var(--color-theme-bg-primary))",
          foreground: "var(--color-theme-button-text, var(--color-theme-text-inverted))",
          hoverBackground: "var(--color-theme-bg-button-hover, var(--color-theme-fg-02))",
          secondaryBackground: "var(--color-theme-bg-secondary)",
          secondaryForeground: "var(--color-theme-text-primary)",
          secondaryHoverBackground: "var(--color-theme-bg-tertiary)"
        }
      };
    }
  });
function nfk(t) {
  return {
    foreground: t.syntaxForeground,
    background: t.syntaxBackground,
    keyword: t.syntaxKeyword,
    string: t.syntaxString,
    function: t.syntaxFunction,
    number: t.syntaxNumber,
    comment: t.syntaxComment,
    constant: t.syntaxConstant,
    parameter: t.syntaxParameter,
    punctuation: t.syntaxPunctuation,
    link: t.syntaxLink,
    stringExpression: t.syntaxStringExpression,
    tag: t.syntaxKeyword,
    attribute: t.syntaxParameter,
    property: t.syntaxForeground,
    type: t.syntaxConstant,
    variable: t.syntaxForeground,
    class: t.syntaxConstant,
    languageVariable: t.syntaxKeyword,
    constantVariable: t.syntaxConstant
  };
}
var ifk = L({
  "syntax-palette.js"() {
    "use strict";

    E();
  }
});
function eXp(t, e, n) {
  return t === e ? !0 : n === 0 && t.replace(R7a, "") === e.replace(R7a, "");
}