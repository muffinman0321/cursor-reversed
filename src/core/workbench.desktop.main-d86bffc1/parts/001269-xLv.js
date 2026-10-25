function xLv(e) {
  const t = e.trim(),
    n = t.toLowerCase();
  if (t.startsWith("#")) return p8s(t);
  if (n === "transparent") return {
    r: 0,
    g: 0,
    b: 0,
    a: 0
  };
  if (Object.hasOwn(F4i, n)) return p8s(F4i[n]);
  const i = TLv(t),
    r = i === null ? null : ILv(i);
  if (r === null) throw new Error(`Unsupported CSS color: ${e}`);
  return r;
}
function G1u(e) {
  const t = xLv(e);
  return wLv(t.a) ? kLv(t) : $1u(t);
}
function ALv(e) {
  const {
      h: t,
      s: n,
      l: i
    } = e,
    r = (h, p, g) => (g < 0 && (g += 1), g > 1 && (g -= 1), g < 1 / 6 ? h + (p - h) * 6 * g : g < 1 / 2 ? p : g < 2 / 3 ? h + (p - h) * (2 / 3 - g) * 6 : h);
  if (n === 0) return `#${Math.round(i * 255).toString(16).padStart(2, "0").repeat(3)}`;
  const s = i < .5 ? i * (1 + n) : i + n - i * n,
    o = 2 * i - s,
    a = t / 360,
    c = Math.round(r(o, s, a + 1 / 3) * 255),
    l = Math.round(r(o, s, a) * 255),
    u = Math.round(r(o, s, a - 1 / 3) * 255);
  return `#${c.toString(16).padStart(2, "0")}${l.toString(16).padStart(2, "0")}${u.toString(16).padStart(2, "0")}`;
}
var j1u,
  g8s,
  f8s,
  V1u,
  v8s,
  RLv,
  MLv = W({
    "color-rgba.js"() {
      "use strict";

      I(), SLv(), j1u = /^([a-z]+)\(([^()]*)\)$/i, g8s = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i, f8s = {
        "": 1,
        deg: 1,
        grad: .9,
        rad: 180 / Math.PI,
        turn: 360
      }, V1u = .5 / 255, v8s = {
        rgb: "rgb",
        rgba: "rgb",
        hsl: "hsl",
        hsla: "hsl",
        oklab: "oklab",
        oklch: "oklch"
      }, RLv = new Map(Object.entries(F4i).reverse().map(([e, t]) => [t, e]));
    }
  });
function DLv(e, t, n) {
  const i = q1u[n];
  if (e === "bg") return i.bg[t];
  if (t === "quinary") throw new Error("mixOpacityPercent: quinary is a bg-only level");
  return i[e][t];
}
var q1u,
  PLv = W({
    "mix-opacity.js"() {
      "use strict";

      I(), q1u = {
        light: {
          text: {
            primary: 100,
            secondary: 84,
            tertiary: 72,
            quaternary: 52
          },
          icon: {
            primary: 92,
            secondary: 70,
            tertiary: 52,
            quaternary: 32
          },
          bg: {
            primary: 100,
            secondary: 20,
            tertiary: 18,
            quaternary: 10,
            quinary: 8
          },
          border: {
            primary: 92,
            secondary: 56,
            tertiary: 42,
            quaternary: 12
          }
        },
        dark: {
          text: {
            primary: 100,
            secondary: 78,
            tertiary: 60,
            quaternary: 40
          },
          icon: {
            primary: 92,
            secondary: 70,
            tertiary: 52,
            quaternary: 32
          },
          bg: {
            primary: 100,
            secondary: 20,
            tertiary: 16,
            quaternary: 8,
            quinary: 8
          },
          border: {
            primary: 92,
            secondary: 56,
            tertiary: 42,
            quaternary: 28
          }
        }
      };
    }
  });
function LLv(e) {
  return Object.keys(e);
}
function lkt(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function rB(e, t, n, i) {
  return {
    key: e,
    hue: t,
    role: n,
    level: i
  };
}
function NLv() {
  return z1u.flatMap(e => {
    const t = lkt(e);
    return [...B4i.flatMap(n => {
      const i = lkt(n);
      return [rB(`text${t}${i}`, e, "text", n), rB(`icon${t}${i}`, e, "icon", n), rB(`bg${t}${i}`, e, "bg", n), rB(`stroke${t}${i}`, e, "border", n)];
    }), rB(`bg${t}Quinary`, e, "bg", "quinary")];
  });
}
function OLv() {
  return K1u.flatMap(e => {
    const t = lkt(e);
    return [...B4i.flatMap(n => {
      const i = lkt(n);
      return [rB(`textGit${t}${i}`, e, "text", n), rB(`iconGit${t}${i}`, e, "icon", n), rB(`bgGit${t}${i}`, e, "bg", n)];
    }), rB(`strokeGit${t}`, e, "border", "primary"), rB(`strokeGit${t}Secondary`, e, "border", "secondary")];
  });
}
function FLv() {
  return [...["secondary", "tertiary", "quaternary"].flatMap(t => {
    const n = lkt(t);
    return [rB(`textAccent${n}`, "accent", "text", t), rB(`iconAccent${n}`, "accent", "icon", t), rB(`bgAccent${n}`, "accent", "bg", t), rB(`strokeAccent${n}`, "accent", "border", t)];
  }), rB("bgAccentQuinary", "accent", "bg", "quinary"), rB("strokeAccent", "accent", "border", "primary")];
}
function BLv() {
  return X1u.flatMap(e => {
    const t = lkt(e);
    return [...B4i.flatMap(n => {
      const i = lkt(n);
      return [rB(`text${t}${i}`, e, "text", n), rB(`icon${t}${i}`, e, "icon", n)];
    }), rB(`bg${t}Primary`, e, "bg", "primary"), rB(`bg${t}Secondary`, e, "bg", "secondary"), rB(`bg${t}Tertiary`, e, "bg", "tertiary"), rB(`bg${t}Quaternary`, e, "bg", "quaternary"), rB(`bg${t}Quinary`, e, "bg", "quinary")];
  });
}
function ULv(e) {
  switch (e) {
    case "accent":
      return "accent";
    case "added":
    case "modified":
    case "removed":
    case "untracked":
      return "git";
    case "danger":
    case "success":
    case "warning":
      return "status";
    default:
      return "hue";
  }
}
function $Lv(e, t, n, i) {
  return J1u[e]?.[t]?.[n] ?? k8s[ULv(e)][t]?.[n] ?? k8s.all[t]?.[n] ?? DLv(t, n, i);
}
function HLv(e, t) {
  switch (e) {
    case "text":
      return "Foreground";
    case "icon":
      return "ForegroundBright";
    case "border":
      return "Fill";
    case "bg":
      return t === "primary" ? "Fill" : "FillBright";
  }
}
function WLv(e) {
  return Object.hasOwn(y8s, e);
}
function GLv(e, t, n) {
  const i = HLv(t, n);
  return e === "danger" || e === "success" || e === "warning" ? `${Q1u[e]}${i}` : WLv(e) ? `${e}${i}` : i === "ForegroundBright" ? `${e}ForegroundBright` : e;
}
function jLv(e, t, n, i) {
  const r = $Lv(e, t, n, i),
    s = GLv(e, t, n);
  return r >= 100 ? {
    op: "ref",
    ref: s
  } : {
    op: "mixTransparent",
    ref: s,
    percent: r
  };
}
function VLv(e) {
  return e === "dark" || e === "darkHighContrast" ? "dark" : "light";
}
function qLv(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function _8s(e) {
  const t = VLv(e);
  return Object.fromEntries(S8s.map(n => [n.key, jLv(n.hue, n.role, n.level, t)]));
}
function zLv(e) {
  return _8s(e);
}
function b8s(e) {
  const t = _8s("light"),
    n = _8s(e);
  return Object.fromEntries(S8s.flatMap(i => {
    const r = n[i.key];
    return r === void 0 || qLv(t[i.key] ?? r, r) ? [] : [[i.key, r]];
  }));
}
var y8s,
  z1u,
  K1u,
  Y1u,
  X1u,
  Z1u,
  Q1u,
  B4i,
  S8s,
  k8s,
  J1u,
  eTu = W({
    "semantic-ladders.js"() {
      "use strict";

      I(), PLv(), y8s = {
        red: "red",
        orange: "orange",
        yellow: "yellow",
        green: "green",
        cyan: "cyan",
        blue: "blue",
        magenta: "magenta",
        purple: "violet"
      }, z1u = LLv(y8s), K1u = ["added", "modified", "removed", "untracked"], Y1u = "blue", X1u = ["danger", "success", "warning"], Z1u = {
        danger: "red",
        success: "green",
        warning: "yellow"
      }, Q1u = {
        danger: "danger",
        success: "success",
        warning: "warn"
      }, B4i = ["primary", "secondary", "tertiary", "quaternary"], S8s = [...NLv(), ...OLv(), ...FLv(), ...BLv()], k8s = {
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
      }, J1u = {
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
  tTu,
  KLv = W({
    "dark.js"() {
      "use strict";

      I(), tTu = {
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
  nTu,
  YLv = W({
    "light.js"() {
      "use strict";

      I(), nTu = {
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
function iTu(e) {
  return [Number.parseInt(e.slice(1, 3), 16), Number.parseInt(e.slice(3, 5), 16), Number.parseInt(e.slice(5, 7), 16)];
}
function w8s(e) {
  return Math.round(e).toString(16).padStart(2, "0");
}
function XLv(e, t) {
  const n = T8s[t] / 255,
    i = t < 400 ? 255 : 0,
    [r, s, o] = iTu(C8s[e]).map(a => a * n + i * (1 - n));
  return `#${w8s(r)}${w8s(s)}${w8s(o)}`;
}
function ZLv(e, t) {
  const [n, i, r] = iTu(e),
    s = Number((T8s[t] / 255).toFixed(4));
  return `rgba(${n}, ${i}, ${r}, ${s})`;
}
function rTu(e) {
  return Object.fromEntries(sTu.map(t => [t, Object.fromEntries(oTu.map(n => [n, e(t, n)]))]));
}
var sTu,
  oTu,
  C8s,
  T8s,
  E8s,
  QLv,
  JLv,
  eNv,
  aTu,
  tNv,
  nNv = W({
    "new-colors.js"() {
      "use strict";

      I(), MLv(), eTu(), KLv(), YLv(), sTu = ["brown", "red", "orange", "yellow", "green", "cyan", "blue", "violet", "magenta", "gray"], oTu = [100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700], C8s = {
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
      }, T8s = {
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
      }, E8s = rTu(XLv), QLv = rTu((e, t) => ZLv(C8s[e], t)), JLv = {
        light: G1u(nTu.editor).toLowerCase(),
        dark: G1u(tTu.editor).toLowerCase()
      }, eNv = {
        primary: Y1u,
        ...Z1u
      }, aTu = ["iconAccentPrimary", "bgAccent", "bgAccentHover", "bgGitAddedHover", "bgGitModifiedHover", "bgGitRemovedHover", "bgGitUntrackedHover", "editorSelectionBackground", "buttonPrimaryBackground", "buttonPrimaryHoverBackground", "buttonPrimaryActiveBackground", "buttonDangerBackground", "buttonDangerForeground", "buttonDangerHoverBackground", "buttonDangerActiveBackground", "buttonSuccessBackground", "buttonSuccessForeground", "buttonSuccessHoverBackground", "buttonSuccessActiveBackground", "buttonWarningBackground", "buttonWarningForeground", "buttonWarningHoverBackground", "buttonWarningActiveBackground"], tNv = new Set(aTu);
    }
  });
function iNv(e) {
  return cTu[e];
}
function I8s(e) {
  return lTu.vars(iNv(e));
}
var cTu,
  lTu,
  uTu = W({
    "voice-call-palette.js"() {
      "use strict";

      I(), nNv(), cTu = {
        light: {
          agentInk: E8s.cyan[400],
          hangUp: "#e72e3b",
          onColor: "#ffffff",
          ink: "#1c1c1c",
          hairline: "#1c1c1c14",
          controlBorder: "#1c1c1c1f"
        },
        dark: {
          agentInk: E8s.cyan[400],
          hangUp: "#cf2b35",
          onColor: "#f5f5f5",
          ink: "#f5f5f5",
          hairline: "#f5f5f50f",
          controlBorder: "#f5f5f51a"
        }
      }, lTu = {
        vars: e => [{
          "--voice-call-agent-ink": e.agentInk != null ? "ui-13n03z3" : e.agentInk,
          "--voice-call-hang-up": e.hangUp != null ? "ui-1feqyxe" : e.hangUp,
          "--voice-call-on-color": e.onColor != null ? "ui-y65m0f" : e.onColor,
          "--voice-call-ink": e.ink != null ? "ui-1pqeqqh" : e.ink,
          "--voice-call-hairline": e.hairline != null ? "ui-14g0cyf" : e.hairline,
          "--voice-call-control-border": e.controlBorder != null ? "ui-1qlv9h9" : e.controlBorder,
          $$css: !0
        }, {
          "--x---voice-call-agent-ink": e.agentInk != null ? e.agentInk : void 0,
          "--x---voice-call-hang-up": e.hangUp != null ? e.hangUp : void 0,
          "--x---voice-call-on-color": e.onColor != null ? e.onColor : void 0,
          "--x---voice-call-ink": e.ink != null ? e.ink : void 0,
          "--x---voice-call-hairline": e.hairline != null ? e.hairline : void 0,
          "--x---voice-call-control-border": e.controlBorder != null ? e.controlBorder : void 0
        }]
      };
    }
  });
function dTu(e, {
  rawLevel: t,
  timestamp: n,
  deltaMs: i
}) {
  if (e === null) return {
    floor: Math.min(t, U4i),
    startedAt: n
  };
  const s = n - e.startedAt < fTu ? U4i : Math.min(U4i, e.floor + pTu * i / 1e3);
  return {
    floor: Math.min(t, s),
    startedAt: e.startedAt
  };
}
function hTu({
  rawLevel: e,
  floor: t
}) {
  return Math.max(0, e - t - mTu) * gTu;
}
var pTu,
  mTu,
  gTu,
  fTu,
  U4i,
  vTu = W({
    "VoiceWaveform.adaptiveFloor.js"() {
      "use strict";

      I(), pTu = .05, mTu = .03, gTu = 3, fTu = 300, U4i = .45;
    }
  });
function x8s(e, t, n) {
  const i = t / 2;
  if (e <= 0 || i <= 0) return {
    binStart: 0,
    binEnd: 0
  };
  const r = n?.minHz ?? _Tu,
    s = n?.maxHz ?? A8s,
    o = r * e / i,
    a = Math.max(0, n?.minRound === "ceil" ? Math.ceil(o) : Math.floor(o)),
    c = Math.min(e - 1, Math.ceil(s * e / i));
  return c < a ? {
    binStart: 0,
    binEnd: e - 1
  } : {
    binStart: a,
    binEnd: c
  };
}
function rNv(e, t, n) {
  let i = 0,
    r = 0;
  for (let s = t; s <= n; s++) {
    const o = (e[s] ?? 0) / 255;
    i += o * o, r++;
  }
  return r > 0 ? Math.sqrt(i / r) : 0;
}
function sNv(e, t, n, i) {
  const r = n - t + 1;
  if (i <= 0 || r <= 0) return [];
  const s = [];
  for (let o = 0; o < i; o++) {
    const a = t + Math.floor(o * r / i),
      c = t + Math.floor((o + 1) * r / i) - 1,
      l = Math.max(a, c);
    let u = 0,
      h = 0;
    for (let p = a; p <= l; p++) u += (e[p] ?? 0) / 255, h++;
    s.push(h > 0 ? u / h : 0);
  }
  return s;
}
function oNv(e, t) {
  const n = t > e ? STu : kTu;
  return e * (1 - n) + t * n;
}
function aNv({
  rawLevel: e,
  floor: t,
  noiseFloor: n,
  sensitivity: i
}) {
  const r = n === "adaptive" ? hTu({
    rawLevel: e,
    floor: t
  }) * i : Math.max(0, e - R8s) * yTu * i;
  return Math.min(1, r);
}
function cNv(e, {
  bins: t,
  frequencyBinCount: n,
  sampleRate: i,
  numBars: r,
  sensitivity: s,
  noiseFloor: o,
  timestamp: a,
  deltaMs: c
}) {
  const {
      binStart: l,
      binEnd: u
    } = x8s(n, i),
    h = x8s(n, i, {
      minHz: bTu,
      maxHz: A8s,
      minRound: "ceil"
    }),
    p = h.binStart > u ? l : h.binStart,
    g = sNv(t, p, u, r),
    f = rNv(t, l, u);
  let v = e?.floor ?? null;
  o === "adaptive" && (v = dTu(v, {
    rawLevel: f,
    timestamp: a,
    deltaMs: c
  }));
  const b = v?.floor ?? R8s,
    y = e !== null && e.levels.length === g.length ? e.levels : null,
    w = g.map((E, x) => {
      const A = aNv({
        rawLevel: E,
        floor: b,
        noiseFloor: o,
        sensitivity: s
      });
      return y === null ? A : oNv(y[x] ?? 0, A);
    });
  return {
    floor: v,
    levels: w
  };
}
var _Tu,
  A8s,
  bTu,
  R8s,
  yTu,
  STu,
  kTu,
  lNv = W({
    "VoiceWaveform.spectrum.js"() {
      "use strict";

      I(), vTu(), _Tu = 280, A8s = 6e3, bTu = 1e3, R8s = .24, yTu = 2.2, STu = .32, kTu = .12;
    }
  });
function uNv(e) {
  let t = null;
  const n = r => {
      r.transition = r.transition.catch(() => {}).then(async () => {
        if (!(r !== t || r.context.state === "closed")) {
          if (r.leases > 0) {
            r.context.state !== "running" && (await r.context.resume());
            return;
          }
          r.context.state === "running" && (await r.context.suspend());
        }
      }).catch(() => {});
    },
    i = () => {
      if (t !== null && t.context.state !== "closed") return t;
      const r = e(),
        s = {
          context: r,
          leases: 0,
          transition: Promise.resolve()
        };
      return r.addEventListener("statechange", () => n(s)), t = s, s;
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
function dNv() {
  return wTu.acquire();
}
var wTu,
  hNv = W({
    "VoiceAudioContext.js"() {
      "use strict";

      I(), wTu = uNv(() => new AudioContext());
    }
  });
import { jsx as CTu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as pNv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Q_e, useEffect as $4i } from "./react-runtime/react/esm-index-production.js";
function mNv(e, t, n) {
  return t.style.color = n, e.ownerDocument.defaultView?.getComputedStyle(t).color ?? "rgb(128, 128, 128)";
}
function H4i(e, t, n, i) {
  e.globalCompositeOperation = "destination-out";
  const r = e.createLinearGradient(0, 0, i, 0);
  r.addColorStop(0, "rgba(0, 0, 0, 1)"), r.addColorStop(1, "rgba(0, 0, 0, 0)"), e.fillStyle = r, e.fillRect(0, 0, i, n);
  const s = e.createLinearGradient(t - i, 0, t, 0);
  s.addColorStop(0, "rgba(0, 0, 0, 0)"), s.addColorStop(1, "rgba(0, 0, 0, 1)"), e.fillStyle = s, e.fillRect(t - i, 0, i, n), e.globalCompositeOperation = "source-over";
}