function xFa(t) {
  const e = htk(t);
  return Object.fromEntries(ySi.map(n => [n.key, dtk(n.hue, n.role, n.level, e)]));
}
function mtk(t) {
  return xFa(t);
}
function AFa(t) {
  const e = xFa("light"),
    n = xFa(t);
  return Object.fromEntries(ySi.flatMap(i => {
    const r = n[i.key];
    return r === void 0 || ptk(e[i.key] ?? r, r) ? [] : [[i.key, r]];
  }));
}
var xVr,
  RFa,
  D8p,
  bTn,
  yTn,
  N8p,
  PFa,
  L8p,
  AVr,
  ySi,
  MFa,
  O8p,
  DFa = L({
    "semantic-ladders.js"() {
      "use strict";

      E(), IFa(), xVr = {
        red: "red",
        orange: "orange",
        yellow: "yellow",
        green: "green",
        cyan: "cyan",
        blue: "blue",
        magenta: "magenta",
        purple: "violet"
      }, RFa = ttk(xVr), D8p = ["added", "modified", "removed", "untracked"], bTn = {
        added: "green",
        modified: "yellow",
        removed: "red",
        untracked: "cyan"
      }, yTn = "blue", N8p = ["danger", "success", "warning"], PFa = {
        danger: "red",
        success: "green",
        warning: "yellow"
      }, L8p = {
        danger: "danger",
        success: "success",
        warning: "warn"
      }, AVr = ["primary", "secondary", "tertiary", "quaternary"], ySi = [...ntk(), ...itk(), ...rtk(), ...stk()], MFa = {
        all: {
          border: {
            primary: 56,
            secondary: 32,
            tertiary: 20,
            quaternary: 12
          }
        },
        hue: {
          text: {
            primary: 100,
            secondary: 78,
            tertiary: 64,
            quaternary: 40
          },
          icon: {
            primary: 100,
            secondary: 70,
            tertiary: 56,
            quaternary: 32
          },
          bg: {
            primary: 100,
            secondary: 12,
            tertiary: 8,
            quaternary: 6,
            quinary: 4
          }
        },
        git: {
          text: {
            primary: 100,
            secondary: 78,
            tertiary: 64,
            quaternary: 40
          },
          icon: {
            primary: 100,
            secondary: 70,
            tertiary: 56,
            quaternary: 32
          },
          bg: {
            primary: 100,
            secondary: 24,
            tertiary: 12,
            quaternary: 8
          }
        },
        accent: {
          text: {
            secondary: 78,
            tertiary: 64,
            quaternary: 40
          },
          icon: {
            secondary: 70,
            tertiary: 56,
            quaternary: 32
          },
          bg: {
            secondary: 24,
            tertiary: 12,
            quaternary: 8,
            quinary: 4
          }
        },
        status: {
          text: {
            primary: 100,
            secondary: 78,
            tertiary: 64,
            quaternary: 40
          },
          icon: {
            primary: 100,
            secondary: 70,
            tertiary: 56,
            quaternary: 32
          },
          bg: {
            primary: 100,
            secondary: 20,
            tertiary: 18,
            quaternary: 10,
            quinary: 8
          }
        }
      }, O8p = {
        added: {
          border: {
            primary: 92
          }
        },
        removed: {
          border: {
            primary: 92
          }
        }
      };
    }
  }),
  STn,
  NFa = L({
    "dark.js"() {
      "use strict";

      E(), STn = {
        name: "dark",
        appearance: "dark",
        highContrast: !1,
        sidebar: "oklch(0.209 0 0)",
        chrome: "oklch(0.191 0 0)",
        editor: "oklch(0.209 0 0)",
        base: "oklch(0.955 0 0)",
        accent: "oklch(0.681 0.131 252.629)",
        accentForegroundBright: "oklch(0.681 0.131 252.629)",
        onPrimary: "oklch(0.226 0.013 264.284)",
        brand: "oklch(0.652 0.214 37.99)",
        focus: "oklch(0.955 0 0)",
        success: "oklch(0.638 0.129 153.739)",
        successFill: "oklch(0.638 0.129 153.739)",
        successFillHover: "oklch(0.638 0.129 153.739)",
        successFillPressed: "oklch(0.638 0.129 153.739)",
        successFillBright: "oklch(0.638 0.129 153.739)",
        successForeground: "oklch(0.638 0.129 153.739)",
        successForegroundHover: "oklch(0.638 0.129 153.739)",
        successForegroundBright: "oklch(0.638 0.129 153.739)",
        warn: "oklch(0.811 0.118 71.255)",
        warnFill: "oklch(0.811 0.118 71.255)",
        warnFillHover: "oklch(0.811 0.118 71.255)",
        warnFillPressed: "oklch(0.811 0.118 71.255)",
        warnFillBright: "oklch(0.811 0.118 71.255)",
        warnForeground: "oklch(0.811 0.118 71.255)",
        warnForegroundHover: "oklch(0.811 0.118 71.255)",
        warnForegroundBright: "oklch(0.811 0.118 71.255)",
        danger: "oklch(0.628 0.194 8.387)",
        dangerFill: "oklch(0.628 0.194 8.387)",
        dangerFillHover: "oklch(0.628 0.194 8.387)",
        dangerFillPressed: "oklch(0.628 0.194 8.387)",
        dangerFillBright: "oklch(0.628 0.194 8.387)",
        dangerForeground: "oklch(0.628 0.194 8.387)",
        dangerForegroundHover: "oklch(0.628 0.194 8.387)",
        dangerForegroundBright: "oklch(0.628 0.194 8.387)",
        added: "oklch(0.713 0.094 155.438)",
        addedForegroundBright: "oklch(0.713 0.094 155.438)",
        modified: "oklch(0.811 0.118 71.255)",
        modifiedForegroundBright: "oklch(0.811 0.118 71.255)",
        removed: "oklch(0.712 0.177 12.651)",
        removedForegroundBright: "oklch(0.712 0.177 12.651)",
        untracked: "oklch(0.775 0.062 217.469)",
        untrackedForegroundBright: "oklch(0.775 0.062 217.469)",
        terminalAnsiBlack: "oklch(0.26 0 0)",
        terminalAnsiRed: "oklch(0.712 0.177 12.651)",
        terminalAnsiYellow: "oklch(0.712 0.125 71.923)",
        terminalAnsiGreen: "oklch(0.638 0.129 153.739)",
        terminalAnsiCyan: "oklch(0.775 0.062 217.469)",
        terminalAnsiBlue: "oklch(0.697 0.059 248.687)",
        terminalAnsiMagenta: "oklch(0.692 0.062 332.665)",
        terminalAnsiWhite: "oklch(0.955 0 0)",
        terminalAnsiBrightBlack: "oklch(0.955 0 0 / 0.6)",
        terminalAnsiBrightRed: "oklch(0.712 0.177 12.651)",
        terminalAnsiBrightYellow: "oklch(0.811 0.118 71.255)",
        terminalAnsiBrightGreen: "oklch(0.713 0.094 155.438)",
        terminalAnsiBrightCyan: "oklch(0.775 0.062 217.469)",
        terminalAnsiBrightBlue: "oklch(0.713 0.056 247.764)",
        terminalAnsiBrightMagenta: "oklch(0.692 0.062 332.665)",
        terminalAnsiBrightWhite: "oklch(0.955 0 0)",
        red: "oklch(0.712 0.177 12.651)",
        redFill: "oklch(0.712 0.177 12.651)",
        redFillHover: "oklch(0.712 0.177 12.651)",
        redFillPressed: "oklch(0.712 0.177 12.651)",
        redFillBright: "oklch(0.712 0.177 12.651)",
        redForeground: "oklch(0.712 0.177 12.651)",
        redForegroundHover: "oklch(0.712 0.177 12.651)",
        redForegroundBright: "oklch(0.712 0.177 12.651)",
        orange: "oklch(0.693 0.096 38.241)",
        orangeFill: "oklch(0.693 0.096 38.241)",
        orangeFillHover: "oklch(0.693 0.096 38.241)",
        orangeFillPressed: "oklch(0.693 0.096 38.241)",
        orangeFillBright: "oklch(0.693 0.096 38.241)",
        orangeForeground: "oklch(0.693 0.096 38.241)",
        orangeForegroundHover: "oklch(0.693 0.096 38.241)",
        orangeForegroundBright: "oklch(0.693 0.096 38.241)",
        yellow: "oklch(0.811 0.118 71.255)",
        yellowFill: "oklch(0.811 0.118 71.255)",
        yellowFillHover: "oklch(0.811 0.118 71.255)",
        yellowFillPressed: "oklch(0.811 0.118 71.255)",
        yellowFillBright: "oklch(0.811 0.118 71.255)",
        yellowForeground: "oklch(0.811 0.118 71.255)",
        yellowForegroundHover: "oklch(0.811 0.118 71.255)",
        yellowForegroundBright: "oklch(0.811 0.118 71.255)",
        green: "oklch(0.638 0.129 153.739)",
        greenFill: "oklch(0.638 0.129 153.739)",
        greenFillHover: "oklch(0.638 0.129 153.739)",
        greenFillPressed: "oklch(0.638 0.129 153.739)",
        greenFillBright: "oklch(0.638 0.129 153.739)",
        greenForeground: "oklch(0.638 0.129 153.739)",
        greenForegroundHover: "oklch(0.638 0.129 153.739)",
        greenForegroundBright: "oklch(0.638 0.129 153.739)",
        cyan: "oklch(0.697 0.059 248.687)",
        cyanFill: "oklch(0.697 0.059 248.687)",
        cyanFillHover: "oklch(0.697 0.059 248.687)",
        cyanFillPressed: "oklch(0.697 0.059 248.687)",
        cyanFillBright: "oklch(0.697 0.059 248.687)",
        cyanForeground: "oklch(0.697 0.059 248.687)",
        cyanForegroundHover: "oklch(0.697 0.059 248.687)",
        cyanForegroundBright: "oklch(0.697 0.059 248.687)",
        blue: "oklch(0.74 0.101 251.884)",
        blueFill: "oklch(0.74 0.101 251.884)",
        blueFillHover: "oklch(0.74 0.101 251.884)",
        blueFillPressed: "oklch(0.74 0.101 251.884)",
        blueFillBright: "oklch(0.74 0.101 251.884)",
        blueForeground: "oklch(0.74 0.101 251.884)",
        blueForegroundHover: "oklch(0.74 0.101 251.884)",
        blueForegroundBright: "oklch(0.74 0.101 251.884)",
        magenta: "oklch(0.692 0.062 332.665)",
        magentaFill: "oklch(0.692 0.062 332.665)",
        magentaFillHover: "oklch(0.692 0.062 332.665)",
        magentaFillPressed: "oklch(0.692 0.062 332.665)",
        magentaFillBright: "oklch(0.692 0.062 332.665)",
        magentaForeground: "oklch(0.692 0.062 332.665)",
        magentaForegroundHover: "oklch(0.692 0.062 332.665)",
        magentaForegroundBright: "oklch(0.692 0.062 332.665)",
        purple: "oklch(0.679 0.156 286.998)",
        purpleFill: "oklch(0.679 0.156 286.998)",
        purpleFillHover: "oklch(0.679 0.156 286.998)",
        purpleFillPressed: "oklch(0.679 0.156 286.998)",
        purpleFillBright: "oklch(0.679 0.156 286.998)",
        purpleForeground: "oklch(0.679 0.156 286.998)",
        purpleForegroundHover: "oklch(0.679 0.156 286.998)",
        purpleForegroundBright: "oklch(0.679 0.156 286.998)",
        brown: "oklch(0.657 0.065 63.061)",
        brownFill: "oklch(0.657 0.065 63.061)",
        brownFillHover: "oklch(0.657 0.065 63.061)",
        brownFillPressed: "oklch(0.657 0.065 63.061)",
        brownFillBright: "oklch(0.657 0.065 63.061)",
        brownForeground: "oklch(0.657 0.065 63.061)",
        brownForegroundHover: "oklch(0.657 0.065 63.061)",
        brownForegroundBright: "oklch(0.657 0.065 63.061)",
        diffAddedLineBackground: "oklch(0.638 0.129 153.739 / 0.2)",
        diffAddedTextBackground: "oklch(0.638 0.129 153.739 / 0.133)",
        diffRemovedLineBackground: "oklch(0.5 0.2 9.842 / 0.2)",
        diffRemovedTextBackground: "oklch(0.5 0.2 9.842 / 0.133)"
      };
    }
  }),
  kTn,
  LFa = L({
    "light.js"() {
      "use strict";

      E(), kTn = {
        name: "light",
        appearance: "light",
        highContrast: !1,
        sidebar: "oklch(0.964 0 0)",
        chrome: "oklch(0.979 0 0)",
        editor: "oklch(0.991 0 0)",
        base: "oklch(0.191 0 0)",
        accent: "oklch(0.561 0.137 249.943)",
        accentForegroundBright: "oklch(0.561 0.137 249.943)",
        onPrimary: "oklch(0.991 0 0)",
        brand: "oklch(0.652 0.214 37.99)",
        focus: "oklch(0.561 0.137 249.943)",
        success: "oklch(0.479 0.116 156.327)",
        successFill: "oklch(0.479 0.116 156.327)",
        successFillHover: "oklch(0.479 0.116 156.327)",
        successFillPressed: "oklch(0.479 0.116 156.327)",
        successFillBright: "oklch(0.479 0.116 156.327)",
        successForeground: "oklch(0.479 0.116 156.327)",
        successForegroundHover: "oklch(0.479 0.116 156.327)",
        successForegroundBright: "oklch(0.479 0.116 156.327)",
        warn: "oklch(0.567 0.123 69.543)",
        warnFill: "oklch(0.567 0.123 69.543)",
        warnFillHover: "oklch(0.567 0.123 69.543)",
        warnFillPressed: "oklch(0.567 0.123 69.543)",
        warnFillBright: "oklch(0.567 0.123 69.543)",
        warnForeground: "oklch(0.567 0.123 69.543)",
        warnForegroundHover: "oklch(0.567 0.123 69.543)",
        warnForegroundBright: "oklch(0.567 0.123 69.543)",
        danger: "oklch(0.518 0.196 14.313)",
        dangerFill: "oklch(0.518 0.196 14.313)",
        dangerFillHover: "oklch(0.518 0.196 14.313)",
        dangerFillPressed: "oklch(0.518 0.196 14.313)",
        dangerFillBright: "oklch(0.518 0.196 14.313)",
        dangerForeground: "oklch(0.518 0.196 14.313)",
        dangerForegroundHover: "oklch(0.518 0.196 14.313)",
        dangerForegroundBright: "oklch(0.518 0.196 14.313)",
        added: "oklch(0.479 0.116 156.327)",
        addedForegroundBright: "oklch(0.479 0.116 156.327)",
        modified: "oklch(0.567 0.123 69.543)",
        modifiedForegroundBright: "oklch(0.567 0.123 69.543)",
        removed: "oklch(0.518 0.196 14.313)",
        removedForegroundBright: "oklch(0.518 0.196 14.313)",
        untracked: "oklch(0.487 0.077 204.607)",
        untrackedForegroundBright: "oklch(0.487 0.077 204.607)",
        terminalAnsiBlack: "oklch(0.191 0 0)",
        terminalAnsiRed: "oklch(0.518 0.196 14.313)",
        terminalAnsiYellow: "oklch(0.503 0.109 69.936)",
        terminalAnsiGreen: "oklch(0.479 0.116 156.327)",
        terminalAnsiCyan: "oklch(0.487 0.077 204.607)",
        terminalAnsiBlue: "oklch(0.497 0.143 250.703)",
        terminalAnsiMagenta: "oklch(0.449 0.176 345.345)",
        terminalAnsiWhite: "oklch(0.991 0 0)",
        terminalAnsiBrightBlack: "oklch(0.191 0 0 / 0.741)",
        terminalAnsiBrightRed: "oklch(0.582 0.178 13.604)",
        terminalAnsiBrightYellow: "oklch(0.567 0.123 69.543)",
        terminalAnsiBrightGreen: "oklch(0.542 0.133 155.45)",
        terminalAnsiBrightCyan: "oklch(0.552 0.068 203.209)",
        terminalAnsiBrightBlue: "oklch(0.561 0.137 249.943)",
        terminalAnsiBrightMagenta: "oklch(0.577 0.154 343.697)",
        terminalAnsiBrightWhite: "oklch(1 0 0)",
        red: "oklch(0.518 0.196 14.313)",
        redFill: "oklch(0.518 0.196 14.313)",
        redFillHover: "oklch(0.518 0.196 14.313)",
        redFillPressed: "oklch(0.518 0.196 14.313)",
        redFillBright: "oklch(0.518 0.196 14.313)",
        redForeground: "oklch(0.518 0.196 14.313)",
        redForegroundHover: "oklch(0.518 0.196 14.313)",
        redForegroundBright: "oklch(0.518 0.196 14.313)",
        orange: "oklch(0.576 0.183 39.534)",
        orangeFill: "oklch(0.576 0.183 39.534)",
        orangeFillHover: "oklch(0.576 0.183 39.534)",
        orangeFillPressed: "oklch(0.576 0.183 39.534)",
        orangeFillBright: "oklch(0.576 0.183 39.534)",
        orangeForeground: "oklch(0.576 0.183 39.534)",
        orangeForegroundHover: "oklch(0.576 0.183 39.534)",
        orangeForegroundBright: "oklch(0.576 0.183 39.534)",
        yellow: "oklch(0.567 0.123 69.543)",
        yellowFill: "oklch(0.567 0.123 69.543)",
        yellowFillHover: "oklch(0.567 0.123 69.543)",
        yellowFillPressed: "oklch(0.567 0.123 69.543)",
        yellowFillBright: "oklch(0.567 0.123 69.543)",
        yellowForeground: "oklch(0.567 0.123 69.543)",
        yellowForegroundHover: "oklch(0.567 0.123 69.543)",
        yellowForegroundBright: "oklch(0.567 0.123 69.543)",
        green: "oklch(0.479 0.116 156.327)",
        greenFill: "oklch(0.479 0.116 156.327)",
        greenFillHover: "oklch(0.479 0.116 156.327)",
        greenFillPressed: "oklch(0.479 0.116 156.327)",
        greenFillBright: "oklch(0.479 0.116 156.327)",
        greenForeground: "oklch(0.479 0.116 156.327)",
        greenForegroundHover: "oklch(0.479 0.116 156.327)",
        greenForegroundBright: "oklch(0.479 0.116 156.327)",
        cyan: "oklch(0.487 0.077 204.607)",
        cyanFill: "oklch(0.487 0.077 204.607)",
        cyanFillHover: "oklch(0.487 0.077 204.607)",
        cyanFillPressed: "oklch(0.487 0.077 204.607)",
        cyanFillBright: "oklch(0.487 0.077 204.607)",
        cyanForeground: "oklch(0.487 0.077 204.607)",
        cyanForegroundHover: "oklch(0.487 0.077 204.607)",
        cyanForegroundBright: "oklch(0.487 0.077 204.607)",
        blue: "oklch(0.561 0.137 249.943)",
        blueFill: "oklch(0.561 0.137 249.943)",
        blueFillHover: "oklch(0.561 0.137 249.943)",
        blueFillPressed: "oklch(0.561 0.137 249.943)",
        blueFillBright: "oklch(0.561 0.137 249.943)",
        blueForeground: "oklch(0.561 0.137 249.943)",
        blueForegroundHover: "oklch(0.561 0.137 249.943)",
        blueForegroundBright: "oklch(0.561 0.137 249.943)",
        magenta: "oklch(0.449 0.176 345.345)",
        magentaFill: "oklch(0.449 0.176 345.345)",
        magentaFillHover: "oklch(0.449 0.176 345.345)",
        magentaFillPressed: "oklch(0.449 0.176 345.345)",
        magentaFillBright: "oklch(0.449 0.176 345.345)",
        magentaForeground: "oklch(0.449 0.176 345.345)",
        magentaForegroundHover: "oklch(0.449 0.176 345.345)",
        magentaForegroundBright: "oklch(0.449 0.176 345.345)",
        purple: "oklch(0.572 0.154 287.656)",
        purpleFill: "oklch(0.572 0.154 287.656)",
        purpleFillHover: "oklch(0.572 0.154 287.656)",
        purpleFillPressed: "oklch(0.572 0.154 287.656)",
        purpleFillBright: "oklch(0.572 0.154 287.656)",
        purpleForeground: "oklch(0.572 0.154 287.656)",
        purpleForegroundHover: "oklch(0.572 0.154 287.656)",
        purpleForegroundBright: "oklch(0.572 0.154 287.656)",
        brown: "oklch(0.459 0.068 62.329)",
        brownFill: "oklch(0.459 0.068 62.329)",
        brownFillHover: "oklch(0.459 0.068 62.329)",
        brownFillPressed: "oklch(0.459 0.068 62.329)",
        brownFillBright: "oklch(0.459 0.068 62.329)",
        brownForeground: "oklch(0.459 0.068 62.329)",
        brownForegroundHover: "oklch(0.459 0.068 62.329)",
        brownForegroundBright: "oklch(0.459 0.068 62.329)",
        diffAddedLineBackground: "oklch(0.663 0.162 155.537 / 0.141)",
        diffAddedTextBackground: "oklch(0.666 0.162 155.968 / 0.22)",
        diffRemovedLineBackground: "oklch(0.703 0.192 13.697 / 0.22)",
        diffRemovedTextBackground: "oklch(0.703 0.192 13.697 / 0.341)"
      };
    }
  });
function OFa(t) {
  return [Number.parseInt(t.slice(1, 3), 16), Number.parseInt(t.slice(3, 5), 16), Number.parseInt(t.slice(5, 7), 16)];
}
function FFa(t) {
  return Math.round(t).toString(16).padStart(2, "0");
}
function ftk(t, e) {
  const n = DVr[e] / 255,
    i = e < 400 ? 255 : 0,
    [r, s, o] = OFa($Fa[t]).map(a => a * n + i * (1 - n));
  return `#${FFa(r)}${FFa(s)}${FFa(o)}`;
}
function gtk(t, e) {
  const [n, i, r] = OFa(t),
    s = Number((DVr[e] / 255).toFixed(4));
  return `rgba(${n}, ${i}, ${r}, ${s})`;
}
function F8p(t) {
  return Object.fromEntries(jFa.map(e => [e, Object.fromEntries(SSi.map(n => [n, t(e, n)]))]));
}
function RVr(t, e) {
  if (e >= 100) return t;
  const [n, i, r] = OFa(t);
  return `rgba(${n}, ${i}, ${r}, ${e / 100})`;
}
function jwt(t, e) {
  return V_e[t][NVr[e]];
}
function PVr(t, e, n, i) {
  const r = TFa(n, i, e),
    s = n === "text" || n === "icon" ? jwt(t, e) : V_e[t][$wt];
  return RVr(s, r);
}
function MVr(t, e) {
  const n = SSi.indexOf(t) + e,
    i = SSi[n];
  if (i === void 0) throw new Error(`newColors: no rung ${e} steps from ${t}`);
  return i;
}
function B8p(t) {
  const e = WFa[t];
  return V_e[CTn[t]][MVr($wt, e)];
}
function U8p(t, e) {
  return _Fe(k8p(c$(t), c$(e), V8p / 100));
}
function j8p(t, e) {
  const n = WFa[t],
    i = MVr($wt, n),
    r = e === "light" || z8p.has(t);
  return V_e[CTn[t]][MVr(i, r ? 1 : -1)];
}
function vtk(t, e) {
  return U8p(B8p(t), j8p(t, e));
}
function $8p(t, e) {
  const n = NVr[e];
  return U8p(V_e[t][n], V_e[t][MVr(n, e === "light" ? 1 : -1)]);
}
function _tk(t) {
  const e = {
    "button-primary-font-weight": "500",
    "button-monochrome-hover-background": "color-mix(in srgb, var(--cursor-text-primary) 50%, var(--cursor-text-secondary))"
  };
  for (const n of ["primary", ...kSi]) e[`button-${n}-label-shadow`] = GFa.has(n) ? "none" : K8p;
  e["control-accent-hover-foreground"] = $8p("blue", t);
  for (const n of kSi) e[`control-${n}-hover-foreground`] = $8p(CTn[n], t);
  return e;
}
function btk(t, e) {
  return GFa.has(t) ? V_e[CTn[t]][q8p] : HFa[e];
}
function ytk(t) {
  switch (t) {
    case "accent":
      return yTn;
    case "added":
    case "modified":
    case "removed":
    case "untracked":
      return bTn[t];
    case "danger":
    case "success":
    case "warning":
      return PFa[t];
    default:
      return xVr[t];
  }
}
function BFa(t) {
  const e = t.appearance,
    n = s => jwt(s, e),
    i = s => V_e[s][$wt],
    r = (s, o) => RVr(i(s), o);
  return {
    ...t,
    accent: n("blue"),
    accentForegroundBright: n("blue"),
    onPrimary: HFa[e],
    focus: i("blue"),
    success: n("green"),
    successFill: i("green"),
    successFillHover: n("green"),
    successFillPressed: n("green"),
    successFillBright: i("green"),
    successForeground: n("green"),
    successForegroundHover: n("green"),
    successForegroundBright: n("green"),
    warn: n("yellow"),
    warnFill: i("yellow"),
    warnFillHover: n("yellow"),
    warnFillPressed: n("yellow"),
    warnFillBright: i("yellow"),
    warnForeground: n("yellow"),
    warnForegroundHover: n("yellow"),
    warnForegroundBright: n("yellow"),
    danger: n("red"),
    dangerFill: i("red"),
    dangerFillHover: n("red"),
    dangerFillPressed: n("red"),
    dangerFillBright: i("red"),
    dangerForeground: n("red"),
    dangerForegroundHover: n("red"),
    dangerForegroundBright: n("red"),
    added: n("green"),
    addedForegroundBright: n("green"),
    modified: n("yellow"),
    modifiedForegroundBright: n("yellow"),
    removed: n("red"),
    removedForegroundBright: n("red"),
    untracked: n("cyan"),
    untrackedForegroundBright: n("cyan"),
    red: n("red"),
    redFill: i("red"),
    redFillHover: n("red"),
    redFillPressed: n("red"),
    redFillBright: i("red"),
    redForeground: n("red"),
    redForegroundHover: n("red"),
    redForegroundBright: n("red"),
    orange: n("orange"),
    orangeFill: i("orange"),
    orangeFillHover: n("orange"),
    orangeFillPressed: n("orange"),
    orangeFillBright: i("orange"),
    orangeForeground: n("orange"),
    orangeForegroundHover: n("orange"),
    orangeForegroundBright: n("orange"),
    yellow: n("yellow"),
    yellowFill: i("yellow"),
    yellowFillHover: n("yellow"),
    yellowFillPressed: n("yellow"),
    yellowFillBright: i("yellow"),
    yellowForeground: n("yellow"),
    yellowForegroundHover: n("yellow"),
    yellowForegroundBright: n("yellow"),
    green: n("green"),
    greenFill: i("green"),
    greenFillHover: n("green"),
    greenFillPressed: n("green"),
    greenFillBright: i("green"),
    greenForeground: n("green"),
    greenForegroundHover: n("green"),
    greenForegroundBright: n("green"),
    cyan: n("cyan"),
    cyanFill: i("cyan"),
    cyanFillHover: n("cyan"),
    cyanFillPressed: n("cyan"),
    cyanFillBright: i("cyan"),
    cyanForeground: n("cyan"),
    cyanForegroundHover: n("cyan"),
    cyanForegroundBright: n("cyan"),
    blue: n("blue"),
    blueFill: i("blue"),
    blueFillHover: n("blue"),
    blueFillPressed: n("blue"),
    blueFillBright: i("blue"),
    blueForeground: n("blue"),
    blueForegroundHover: n("blue"),
    blueForegroundBright: n("blue"),
    magenta: n("magenta"),
    magentaFill: i("magenta"),
    magentaFillHover: n("magenta"),
    magentaFillPressed: n("magenta"),
    magentaFillBright: i("magenta"),
    magentaForeground: n("magenta"),
    magentaForegroundHover: n("magenta"),
    magentaForegroundBright: n("magenta"),
    purple: n("violet"),
    purpleFill: i("violet"),
    purpleFillHover: n("violet"),
    purpleFillPressed: n("violet"),
    purpleFillBright: i("violet"),
    purpleForeground: n("violet"),
    purpleForegroundHover: n("violet"),
    purpleForegroundBright: n("violet"),
    brown: n("brown"),
    brownFill: i("brown"),
    brownFillHover: n("brown"),
    brownFillPressed: n("brown"),
    brownFillBright: i("brown"),
    brownForeground: n("brown"),
    brownForegroundHover: n("brown"),
    brownForegroundBright: n("brown"),
    terminalAnsiRed: n("red"),
    terminalAnsiYellow: n("yellow"),
    terminalAnsiGreen: n("green"),
    terminalAnsiCyan: n("cyan"),
    terminalAnsiBlue: n("blue"),
    terminalAnsiMagenta: n("magenta"),
    terminalAnsiBrightRed: i("red"),
    terminalAnsiBrightYellow: i("yellow"),
    terminalAnsiBrightGreen: i("green"),
    terminalAnsiBrightCyan: i("cyan"),
    terminalAnsiBrightBlue: i("blue"),
    terminalAnsiBrightMagenta: i("magenta"),
    diffAddedLineBackground: r("green", xGt.addedLine),
    diffAddedTextBackground: r("green", xGt.addedText),
    diffRemovedLineBackground: r("red", xGt.removedLine),
    diffRemovedTextBackground: r("red", xGt.removedText)
  };
}
function Stk(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function ktk(t) {
  return Object.fromEntries(Object.entries(t).map(([e, n]) => [$z(e), n]));
}
function wtk(t) {
  return Q8p.has(t) ? !0 : ySi.some(e => e.key === t);
}
function Ctk(t) {
  const e = {};
  for (const i of ySi) e[i.key] = PVr(ytk(i.hue), t, i.role, i.level);
  const n = (i, r) => PVr(yTn, t, i, r);
  e.textAccent = n("text", "primary"), e.iconAccentPrimary = n("icon", "primary"), e.bgAccent = n("bg", "primary"), e.bgAccentHover = jwt(yTn, t), e.bgGitAddedHover = jwt(bTn.added, t), e.bgGitModifiedHover = jwt(bTn.modified, t), e.bgGitRemovedHover = jwt(bTn.removed, t), e.bgGitUntrackedHover = jwt(bTn.untracked, t), e.editorSelectionBackground = PVr(yTn, t, "bg", "secondary"), e.bgDiffInserted = RVr(V_e.green[$wt], xGt.addedLine), e.bgDiffRemoved = RVr(V_e.red[$wt], xGt.removedLine);
  for (const i of ["primary", ...kSi]) {
    const r = Stk(i);
    e[`button${r}Background`] = B8p(i), e[`button${r}Foreground`] = btk(i, t), e[`button${r}HoverBackground`] = vtk(i, t), e[`button${r}ActiveBackground`] = j8p(i, t);
  }
  return e;
}
function UFa(t) {
  const e = Ctk(t),
    n = {};
  for (const [i, r] of Object.entries(e)) wtk(i) && (n[i] = r);
  return ktk(n);
}
function H8p(t, e) {
  const n = _tk(t);
  return [...bSi(UFa(t), e), ...Object.keys(n).sort((i, r) => i.localeCompare(r)).map(i => `${e}--cursor-${i}: ${n[i]};`)];
}
var jFa,
  SSi,
  $Fa,
  DVr,
  V_e,
  W8p,
  G8p,
  NVr,
  $wt,
  wTn,
  xGt,
  HFa,
  CTn,
  WFa,
  GFa,
  q8p,
  z8p,
  V8p,
  K8p,
  kSi,
  Y8p,
  X8p,
  Q8p,
  Z8p = L({
    "new-colors.js"() {
      "use strict";

      E(), ykt(), _Tn(), IVr(), IFa(), DFa(), NFa(), LFa(), jFa = ["brown", "red", "orange", "yellow", "green", "cyan", "blue", "violet", "magenta", "gray"], SSi = [100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700], $Fa = {
        brown: "#97683d",
        red: "#ff263c",
        orange: "#ff6700",
        yellow: "#ff9800",
        green: "#00c972",
        cyan: "#00bca6",
        blue: "#1084fe",
        violet: "#9159fe",
        magenta: "#ff309b",
        gray: "#777777"
      }, DVr = {
        100: 10,
        150: 23,
        200: 43,
        250: 79,
        300: 135,
        350: 199,
        400: 255,
        450: 194,
        500: 130,
        550: 82,
        600: 51,
        650: 36,
        700: 15
      }, V_e = F8p(ftk), W8p = F8p((t, e) => gtk($Fa[t], e)), G8p = {
        light: q2e(kTn.editor).toLowerCase(),
        dark: q2e(STn.editor).toLowerCase()
      }, NVr = {
        light: 450,
        dark: 350
      }, $wt = 400, wTn = {
        text: ["primary", "secondary", "tertiary", "quaternary"],
        icon: ["primary", "secondary", "tertiary", "quaternary"],
        bg: ["primary", "secondary", "tertiary", "quaternary", "quinary"],
        stroke: ["primary", "secondary", "tertiary", "quaternary"]
      }, xGt = {
        addedLine: 14,
        addedText: 18,
        removedLine: 10,
        removedText: 16
      }, HFa = {
        light: "#fcfcfc",
        dark: "#f0f0f0"
      }, CTn = {
        primary: yTn,
        ...PFa
      }, WFa = {
        primary: 0,
        danger: 0,
        success: 1,
        warning: 0
      }, GFa = new Set(["warning"]), q8p = 650, z8p = new Set(["success"]), V8p = 50, K8p = "0px 1px 2px rgba(0, 0, 0, 0.1)", kSi = ["danger", "success", "warning"], Y8p = ["primary", "secondary", "tertiary", "quaternary", "quinary"], X8p = ["iconAccentPrimary", "bgAccent", "bgAccentHover", "bgGitAddedHover", "bgGitModifiedHover", "bgGitRemovedHover", "bgGitUntrackedHover", "editorSelectionBackground", "buttonPrimaryBackground", "buttonPrimaryHoverBackground", "buttonPrimaryActiveBackground", "buttonDangerBackground", "buttonDangerForeground", "buttonDangerHoverBackground", "buttonDangerActiveBackground", "buttonSuccessBackground", "buttonSuccessForeground", "buttonSuccessHoverBackground", "buttonSuccessActiveBackground", "buttonWarningBackground", "buttonWarningForeground", "buttonWarningHoverBackground", "buttonWarningActiveBackground"], Q8p = new Set(X8p);
    }
  });
function J8p(t) {
  return eUp[t];
}
function LVr(t) {
  return tUp.vars(J8p(t));
}
var eUp,
  tUp,
  qFa = L({
    "voice-call-palette.js"() {
      "use strict";

      E(), Z8p(), eUp = {
        light: {
          agentInk: V_e.cyan[400],
          hangUp: "#e72e3b",
          onColor: "#ffffff",
          ink: "#1c1c1c",
          hairline: "#1c1c1c14",
          controlBorder: "#1c1c1c1f"
        },
        dark: {
          agentInk: V_e.cyan[400],
          hangUp: "#cf2b35",
          onColor: "#f5f5f5",
          ink: "#f5f5f5",
          hairline: "#f5f5f50f",
          controlBorder: "#f5f5f51a"
        }
      }, tUp = {
        vars: t => [{
          "--voice-call-agent-ink": t.agentInk != null ? "ui-13n03z3" : t.agentInk,
          "--voice-call-hang-up": t.hangUp != null ? "ui-1feqyxe" : t.hangUp,
          "--voice-call-on-color": t.onColor != null ? "ui-y65m0f" : t.onColor,
          "--voice-call-ink": t.ink != null ? "ui-1pqeqqh" : t.ink,
          "--voice-call-hairline": t.hairline != null ? "ui-14g0cyf" : t.hairline,
          "--voice-call-control-border": t.controlBorder != null ? "ui-1qlv9h9" : t.controlBorder,
          $$css: !0
        }, {
          "--x---voice-call-agent-ink": t.agentInk != null ? t.agentInk : void 0,
          "--x---voice-call-hang-up": t.hangUp != null ? t.hangUp : void 0,
          "--x---voice-call-on-color": t.onColor != null ? t.onColor : void 0,
          "--x---voice-call-ink": t.ink != null ? t.ink : void 0,
          "--x---voice-call-hairline": t.hairline != null ? t.hairline : void 0,
          "--x---voice-call-control-border": t.controlBorder != null ? t.controlBorder : void 0
        }]
      };
    }
  });
function nUp(t, {
  rawLevel: e,
  timestamp: n,
  deltaMs: i
}) {
  if (t === null) return {
    floor: Math.min(e, OVr),
    startedAt: n
  };
  const s = n - t.startedAt < aUp ? OVr : Math.min(OVr, t.floor + rUp * i / 1e3);
  return {
    floor: Math.min(e, s),
    startedAt: t.startedAt
  };
}
function iUp({
  rawLevel: t,
  floor: e
}) {
  return Math.max(0, t - e - sUp) * oUp;
}
var rUp,
  sUp,
  oUp,
  aUp,
  OVr,
  lUp = L({
    "VoiceWaveform.adaptiveFloor.js"() {
      "use strict";

      E(), rUp = .05, sUp = .03, oUp = 3, aUp = 300, OVr = .45;
    }
  });
function zFa(t, e, n) {
  const i = e / 2;
  if (t <= 0 || i <= 0) return {
    binStart: 0,
    binEnd: 0
  };
  const r = n?.minHz ?? cUp,
    s = n?.maxHz ?? VFa,
    o = r * t / i,
    a = Math.max(0, n?.minRound === "ceil" ? Math.ceil(o) : Math.floor(o)),
    l = Math.min(t - 1, Math.ceil(s * t / i));
  return l < a ? {
    binStart: 0,
    binEnd: t - 1
  } : {
    binStart: a,
    binEnd: l
  };
}
function Ttk(t, e, n) {
  let i = 0,
    r = 0;
  for (let s = e; s <= n; s++) {
    const o = (t[s] ?? 0) / 255;
    i += o * o, r++;
  }
  return r > 0 ? Math.sqrt(i / r) : 0;
}
function Etk(t, e, n, i) {
  const r = n - e + 1;
  if (i <= 0 || r <= 0) return [];
  const s = [];
  for (let o = 0; o < i; o++) {
    const a = e + Math.floor(o * r / i),
      l = e + Math.floor((o + 1) * r / i) - 1,
      c = Math.max(a, l);
    let u = 0,
      d = 0;
    for (let h = a; h <= c; h++) u += (t[h] ?? 0) / 255, d++;
    s.push(d > 0 ? u / d : 0);
  }
  return s;
}
function Itk(t, e) {
  const n = e > t ? hUp : pUp;
  return t * (1 - n) + e * n;
}
function xtk({
  rawLevel: t,
  floor: e,
  noiseFloor: n,
  sensitivity: i
}) {
  const r = n === "adaptive" ? iUp({
    rawLevel: t,
    floor: e
  }) * i : Math.max(0, t - KFa) * dUp * i;
  return Math.min(1, r);
}
function Atk(t, {
  bins: e,
  frequencyBinCount: n,
  sampleRate: i,
  numBars: r,
  sensitivity: s,
  noiseFloor: o,
  timestamp: a,
  deltaMs: l
}) {
  const {
      binStart: c,
      binEnd: u
    } = zFa(n, i),
    d = zFa(n, i, {
      minHz: uUp,
      maxHz: VFa,
      minRound: "ceil"
    }),
    h = d.binStart > u ? c : d.binStart,
    p = Etk(e, h, u, r),
    f = Ttk(e, c, u);
  let g = t?.floor ?? null;
  o === "adaptive" && (g = nUp(g, {
    rawLevel: f,
    timestamp: a,
    deltaMs: l
  }));
  const _ = g?.floor ?? KFa,
    b = t !== null && t.levels.length === p.length ? t.levels : null,
    y = p.map((S, k) => {
      const w = xtk({
        rawLevel: S,
        floor: _,
        noiseFloor: o,
        sensitivity: s
      });
      return b === null ? w : Itk(b[k] ?? 0, w);
    });
  return {
    floor: g,
    levels: y
  };
}
var cUp,
  VFa,
  uUp,
  KFa,
  dUp,
  hUp,
  pUp,
  Rtk = L({
    "VoiceWaveform.spectrum.js"() {
      "use strict";

      E(), lUp(), cUp = 280, VFa = 6e3, uUp = 1e3, KFa = .24, dUp = 2.2, hUp = .32, pUp = .12;
    }
  });
function Ptk(t) {
  let e = null;
  const n = r => {
      r.transition = r.transition.catch(() => {}).then(async () => {
        if (!(r !== e || r.context.state === "closed")) {
          if (r.leases > 0) {
            r.context.state !== "running" && (await r.context.resume());
            return;
          }
          r.context.state === "running" && (await r.context.suspend());
        }
      }).catch(() => {});
    },
    i = () => {
      if (e !== null && e.context.state !== "closed") return e;
      const r = t(),
        s = {
          context: r,
          leases: 0,
          transition: Promise.resolve()
        };
      return r.addEventListener("statechange", () => n(s)), e = s, s;
    };
  return {
    acquire: () => {
      const r = i();
      r.leases += 1, n(r);
      let s = !1;
      return {
        context: r.context,
        release: () => {
          s || (s = !0, r.leases -= 1, n(r));
        }
      };
    }
  };
}
function Mtk() {
  return mUp.acquire();
}
var mUp,
  Dtk = L({
    "VoiceAudioContext.js"() {
      "use strict";

      E(), mUp = Ptk(() => new AudioContext());
    }
  });
import { jsx as fUp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ntk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as z2e, useEffect as FVr } from "./react-runtime/react/esm-index-production.js";
function Ltk(t, e, n) {
  return e.style.color = n, t.ownerDocument.defaultView?.getComputedStyle(e).color ?? "rgb(128, 128, 128)";
}
function BVr(t, e, n, i) {
  t.globalCompositeOperation = "destination-out";
  const r = t.createLinearGradient(0, 0, i, 0);
  r.addColorStop(0, "rgba(0, 0, 0, 1)"), r.addColorStop(1, "rgba(0, 0, 0, 0)"), t.fillStyle = r, t.fillRect(0, 0, i, n);
  const s = t.createLinearGradient(e - i, 0, e, 0);
  s.addColorStop(0, "rgba(0, 0, 0, 0)"), s.addColorStop(1, "rgba(0, 0, 0, 1)"), t.fillStyle = s, t.fillRect(e - i, 0, i, n), t.globalCompositeOperation = "source-over";
}