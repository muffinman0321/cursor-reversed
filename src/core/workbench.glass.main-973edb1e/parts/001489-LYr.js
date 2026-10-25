function LYr(t, e, n) {
  const i = Math.min(1, Math.max(0, n));
  return {
    r: Math.round(t.r * (1 - i) + e.r * i),
    g: Math.round(t.g * (1 - i) + e.g * i),
    b: Math.round(t.b * (1 - i) + e.b * i),
    a: 1
  };
}
function AYp(t, e, n) {
  const i = c$(t.editor),
    r = c$(t[e]);
  return Omk(i, r, n / 100);
}
function Qwe(t) {
  return `var(--cursor-${$z(t)})`;
}
function Fmk(t) {
  const e = t.inset ? "inset " : "",
    n = `${t.x}px ${t.y}px ${t.blur}px ${t.spread}px`;
  return "literalColor" in t ? `${e}${n} ${t.literalColor}` : "shadowToken" in t ? `${e}${n} ${Qwe(t.shadowToken)}` : `${e}${n} color-mix(in srgb, ${Qwe("shadowPrimary")} ${t.primaryMixPercent}%, transparent)`;
}
function RYp(t) {
  return t.map(e => Fmk(e)).join(", ");
}
function E7a(t) {
  switch (t.op) {
    case "mixTransparent":
    case "mixTransparentOverlay":
      return `color-mix(in srgb, ${Qwe(t.ref)} ${t.percent}%, transparent)`;
    case "mixTwo":
      return `color-mix(in srgb, ${Qwe(t.k1)} ${t.p1}%, ${Qwe(t.k2)})`;
    case "mixTwoOklab":
      return `color-mix(in oklab, ${Qwe(t.k1)} ${t.p1}%, ${Qwe(t.k2)})`;
    case "mixWhiteRef":
      return `color-mix(in srgb, ${Qwe(t.ref)} ${t.colorPercent}%, white)`;
    case "mixBlackRef":
      return `color-mix(in srgb, ${Qwe(t.ref)} ${t.colorPercent}%, black)`;
    case "mixBlackChrome":
      return `color-mix(in srgb, oklch(0 0 0) ${t.blackPercent}%, ${Qwe("chrome")})`;
    case "mixBlack":
      return `color-mix(in srgb, oklch(0 0 0) ${t.blackPercent}%, transparent)`;
    case "mixWhite":
      return `color-mix(in srgb, oklch(1 0 0) ${t.whitePercent}%, transparent)`;
    case "ref":
      return t.fadePercent !== void 0 ? `color-mix(in srgb, ${Qwe(t.ref)} ${t.fadePercent}%, transparent)` : Qwe(t.ref);
    case "shadow":
      return RYp(t.candidates);
    case "mixTransparentAlpha":
      return `color-mix(in srgb, ${Qwe(t.key)} ${t.percent}%, transparent)`;
    default:
      return t;
  }
}
function PYp(t, e, n) {
  switch (t.op) {
    case "mixTransparent":
      {
        if (Eki(t.ref)) return AYp(e, t.ref, t.percent);
        const i = n.get(t.ref);
        if (!i) throw new Error(`cursor semantic: missing ref "${t.ref}"`);
        const r = Math.min(1, Math.max(0, t.percent / 100));
        return {
          r: i.r,
          g: i.g,
          b: i.b,
          a: i.a * r
        };
      }
    case "mixTransparentOverlay":
      {
        if (Eki(t.ref)) {
          const s = c$(e[t.ref]),
            o = Math.min(1, Math.max(0, t.percent / 100));
          return {
            r: s.r,
            g: s.g,
            b: s.b,
            a: s.a * o
          };
        }
        const i = n.get(t.ref);
        if (!i) throw new Error(`cursor semantic: missing ref "${t.ref}"`);
        const r = Math.min(1, Math.max(0, t.percent / 100));
        return {
          r: i.r,
          g: i.g,
          b: i.b,
          a: i.a * r
        };
      }
    case "mixTwo":
      {
        const i = c$(e[t.k1]),
          r = c$(e[t.k2]);
        return LYr(r, i, t.p1 / 100);
      }
    case "mixTwoOklab":
      {
        const i = c$(e[t.k1]),
          r = c$(e[t.k2]);
        return k8p(r, i, t.p1 / 100);
      }
    case "mixWhiteRef":
      {
        const i = c$(e[t.ref]);
        return LYr({
          r: 255,
          g: 255,
          b: 255,
          a: 1
        }, i, t.colorPercent / 100);
      }
    case "mixBlackRef":
      {
        const i = c$(e[t.ref]);
        return LYr({
          r: 0,
          g: 0,
          b: 0,
          a: 1
        }, i, t.colorPercent / 100);
      }
    case "mixBlackChrome":
      {
        const i = c$(e.chrome);
        return LYr(i, {
          r: 0,
          g: 0,
          b: 0,
          a: 1
        }, t.blackPercent / 100);
      }
    case "mixBlack":
      return {
        r: 0,
        g: 0,
        b: 0,
        a: Math.min(100, Math.max(0, t.blackPercent)) / 100
      };
    case "mixWhite":
      return {
        r: 255,
        g: 255,
        b: 255,
        a: Math.min(100, Math.max(0, t.whitePercent)) / 100
      };
    case "ref":
      {
        if (t.fadePercent !== void 0) {
          if (!Eki(t.ref)) throw new Error(`cursor semantic: ref with fadePercent requires core ref, got "${t.ref}"`);
          const r = e[t.ref];
          if (typeof r != "string") throw new Error(`cursor semantic: ref with fadePercent: ${t.ref} must be a CSS color`);
          const s = c$(r),
            o = Math.min(100, Math.max(0, t.fadePercent)) / 100;
          return {
            r: s.r,
            g: s.g,
            b: s.b,
            a: o
          };
        }
        if (Eki(t.ref)) return c$(e[t.ref]);
        const i = n.get(t.ref);
        if (!i) throw new Error(`cursor semantic: missing ref "${t.ref}"`);
        return {
          ...i,
          a: i.a
        };
      }
    case "shadow":
      throw new Error("cursor semantic: cannot evaluate shadow to RGBA");
    case "mixTransparentAlpha":
      return {
        ...AYp(e, t.key, t.percent),
        a: t.alpha
      };
    default:
      return t;
  }
}
function I7a(t) {
  const e = DYr[t];
  return Object.entries(MYr).map(([n, i]) => ({
    name: $z(n),
    expr: e[n] ?? i
  }));
}
function MYp(t) {
  const e = HGt(t),
    n = DYr[e],
    i = new Map();
  for (const [r, s] of Object.entries(MYr)) {
    const o = n[r] ?? s;
    o.op !== "shadow" && i.set(r, PYp(o, t, i));
  }
  return i;
}
function Iki(t) {
  const e = I7a(t),
    n = [];
  for (const {
    name: i,
    expr: r
  } of e) n.push(`	--cursor-${i}: ${E7a(r)};`);
  return n;
}
var xki = L({
  "semantic-evaluate.js"() {
    "use strict";

    E(), ykt(), _Tn(), NYr(), C7a();
  }
});
function Bmk(t) {
  return `--vscode-${t.replace(/\./g, "-")}`;
}
function DYp() {
  const t = [":root {"];
  for (const e of sJ) {
    const n = Aki[e],
      i = $z(e);
    t.push(`  --cursor-${i}: var(${Bmk(n)});`);
  }
  return t.push("}"), t.join(`
`);
}
function OYr(t, e) {
  const n = Iki(e).join(`
`);
  return `${t} {
${n}
}`;
}
function NYp() {
  return `${[DYp(), OYr(LYp, "dark"), OYr(OYp, "light"), OYr(FYp, "darkHighContrast"), OYr(BYp, "lightHighContrast")].join(`

`)}
`;
}