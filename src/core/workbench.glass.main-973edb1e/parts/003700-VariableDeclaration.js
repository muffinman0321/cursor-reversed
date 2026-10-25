var Azb = 2e3,
  Rzb = 15,
  Yux = {
    x: 16,
    y: 16
  },
  $Hn = {
    root: {
      kVAEAm: "glass-ixxii4",
      kY2c9j: "glass-18ivbjn",
      kWkggS: "glass-59yu97",
      k6WDB: "glass-vn2z4z",
      kEafiO: "glass-178xt8z",
      kWqL5O: "glass-s1s249",
      kt9PQ7: "glass-so031l",
      kZ1KPB: "glass-e0pwq",
      kPef9Z: "glass-13fuv20",
      kSWEuD: "glass-32b0ac",
      kfdmCh: "glass-1q0q8m5",
      k4WBpm: "glass-19ypqd9",
      kLZC3w: "glass-1aeic0j",
      k26BEO: "glass-141kqco",
      kL6WhQ: "glass-17fyfba",
      kaZRDh: "glass-1arpupx",
      kaIpWk: "glass-1m7fhj7",
      kLKAdn: "glass-13ly8rp",
      kpe85a: "glass-1jkygx",
      kGO01o: "glass-1xlntvz",
      kE3dHu: "glass-1o7kk3e",
      kkrTdU: "glass-1jm3nie glass-ch2mbi",
      kfSwDN: "glass-87ps6o",
      k7Eaqz: "glass-5w4yej",
      kGVxlE: "glass-yspowk",
      $$css: !0
    },
    offset: (t, e) => [{
      kbCHJM: t != null ? "glass-gq9j65" : t,
      k87sOh: e != null ? "glass-jbys53" : e,
      $$css: !0
    }, {
      "--x-left": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
      "--x-top": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e)
    }],
    total: {
      kMv6JI: "glass-mpsg8l",
      kGuDYH: "glass-wsyq91",
      k63SB2: "glass-1v8v64w",
      kLWn49: "glass-o5v014",
      kb6lSQ: "glass-1roq8pg",
      $$css: !0
    },
    totalOk: {
      kMwMTN: "glass-zb45o6",
      $$css: !0
    },
    totalWarning: {
      kMwMTN: "glass-2qcprk",
      $$css: !0
    },
    totalBad: {
      kMwMTN: "glass-mutu6v",
      $$css: !0
    }
  };
function Xux() {
  const t = Vux(26),
    [e, n] = vou(0);
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = [], t[0] = i) : i = t[0];
  const [r, s] = vou(i),
    [o, a] = vou(Yux),
    l = xzb(null);
  let c;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (c = [], t[1] = c) : c = t[1];
  const u = xzb(c);
  let d, h;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (d = () => {
    const M = function () {
      const U = ZhI();
      if (!U) {
        u.current = [], n(0), s([]);
        return;
      }
      const j = u.current;
      j.push({
        total: U.totalRetained,
        byClass: new Map(U.retainedByClass)
      }), j.length > Rzb && j.shift();
      let $;
      for (const H of j) (!$ || H.total < $.total) && ($ = H);
      n($?.total ?? 0), s($ ? Array.from($.byClass.entries()).sort(Zux).slice(0, 8) : []);
    };
    M();
    const N = setInterval(M, Azb);
    return () => clearInterval(N);
  }, h = [], t[2] = d, t[3] = h) : (d = t[2], h = t[3]), Kux(d, h);
  let p;
  t[4] !== o.x || t[5] !== o.y ? (p = M => {
    M.preventDefault(), M.stopPropagation(), M.target instanceof HTMLElement && (M.target.setPointerCapture(M.pointerId), l.current = {
      startX: M.clientX,
      startY: M.clientY,
      originX: o.x,
      originY: o.y
    });
  }, t[4] = o.x, t[5] = o.y, t[6] = p) : p = t[6];
  const f = p;
  let g;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (g = M => {
    const N = l.current;
    N && a({
      x: N.originX + (M.clientX - N.startX),
      y: N.originY + (M.clientY - N.startY)
    });
  }, t[7] = g) : g = t[7];
  const _ = g;
  let b;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    l.current = null;
  }, t[8] = b) : b = t[8];
  const y = b,
    S = e === 0 ? "ok" : e < 100 ? "warning" : "bad";
  let k;
  t[9] !== o.x || t[10] !== o.y ? (k = Ma($Hn.root, $Hn.offset(o.x, o.y)), t[9] = o.x, t[10] = o.y, t[11] = k) : k = t[11];
  let w;
  t[12] !== S ? (w = Ma($Hn.total, S === "ok" ? $Hn.totalOk : S === "warning" ? $Hn.totalWarning : $Hn.totalBad), t[12] = S, t[13] = w) : w = t[13];
  let T;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (T = uto("span", {
    className: "glass-y5h43f glass-1yl5bsf glass-197sbye glass-bac8wx",
    "data-slot": "label",
    children: [" ", "leaked (min/", Rzb * Azb / 1e3, "s)"]
  }), t[14] = T) : T = t[14];
  let I;
  t[15] !== S || t[16] !== w || t[17] !== e ? (I = uto("div", {
    ...w,
    "data-severity": S,
    "data-slot": "total",
    children: [e, T]
  }), t[15] = S, t[16] = w, t[17] = e, t[18] = I) : I = t[18];
  let A;
  t[19] !== r ? (A = r.length > 0 && _ou("div", {
    className: "glass-1mdx765 glass-78zum5 glass-dt5ytf glass-5cdhqx",
    "data-slot": "classes",
    children: r.map(Qux)
  }), t[19] = r, t[20] = A) : A = t[20];
  let P;
  return t[21] !== f || t[22] !== I || t[23] !== A || t[24] !== k ? (P = uto("div", {
    ...k,
    "data-component": "leaked-disposables-overlay",
    onPointerDown: f,
    onPointerMove: _,
    onPointerUp: y,
    children: [I, A]
  }), t[21] = f, t[22] = I, t[23] = A, t[24] = k, t[25] = P) : P = t[25], P;
}
function Qux(t) {
  const [e, n] = t;
  return uto("div", {
    className: "glass-78zum5 glass-1qughib glass-ehausa glass-mpsg8l glass-1k6wstc glass-37zpob glass-19aaqeu",
    "data-slot": "row",
    children: [_ou("span", {
      className: "glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1f0l55g",
      "data-slot": "name",
      children: e || "(anonymous)"
    }), _ou("span", {
      className: "glass-13ebx5f glass-2lah0s",
      "data-slot": "count",
      children: n
    })]
  }, e);
}
function Zux(t, e) {
  return e[1] - t[1];
}
E(), Rt(), A_(), ym(), Rs(), X$(), bYe();
import { c as Jux } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as edx, useEffectEvent as tdx, useRef as ndx, useState as idx } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), R_(), qn(), Ns(), Ve(), Ri(), zx(), gdt(), X$(), Dp(), Yn();
import { c as rdx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as sdx } from "./react-runtime/react/esm-index-production.js";
var Pzb = '[data-component="glass-in-app-menubar"]',
  Mzb = "rgba(0, 0, 0, 0)";
function Dzb(t) {
  for (const e of t) {
    const n = e?.trim();
    if (n) try {
      return q2e(n);
    } catch {}
  }
}
function odx(t) {
  const e = Ut.getComputedStyle(t.documentElement),
    n = t.querySelector(Pzb),
    i = n ? Ut.getComputedStyle(n) : void 0,
    r = Dzb([i?.backgroundColor, e.getPropertyValue("--vscode-sideBar-background"), e.getPropertyValue("--vscode-editor-background")]),
    s = Dzb([e.getPropertyValue("--vscode-menu-foreground"), e.getPropertyValue("--vscode-foreground"), i?.color]);
  return !r || !s ? null : {
    backgroundColor: r,
    foregroundColor: s,
    height: Math.max(1, Math.round(n ? n.getBoundingClientRect().height : X9i * E8(Ut)))
  };
}
function adx(t, e) {
  const n = odx(t);
  return n ? e ? {
    backgroundColor: Mzb,
    foregroundColor: Mzb,
    height: n.height
  } : n : null;
}
function Nzb(t) {
  const e = rdx(5),
    n = Qe(iu),
    i = Uac();
  let r, s;
  e[0] !== n || e[1] !== i || e[2] !== t ? (r = () => {
    if (!La) return;
    const o = fD(Ut),
      a = new Pt(),
      l = () => {
        const u = adx(Ut.document, t);
        u && n.executeCommand(S_l, {
          targetWindowId: o,
          backgroundColor: u.backgroundColor,
          foregroundColor: u.foregroundColor,
          height: u.height
        });
      };
    l(), a.add(i.onDidChangeThemeType(l)), a.add(i.onDidChangeColorBucket(l)), a.add(GAe(l));
    const c = Ut.document.querySelector(Pzb);
    if (c && typeof Ut.ResizeObserver == "function") {
      const u = new Ut.ResizeObserver(l);
      u.observe(c), a.add({
        dispose: () => u.disconnect()
      });
    }
    return () => a.dispose();
  }, s = [n, i, t], e[0] = n, e[1] = i, e[2] = t, e[3] = r, e[4] = s) : (r = e[3], s = e[4]), sdx(r, s);
}
Yn(), E(), Ns();
import { c as Lzb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as bou, useState as ldx } from "./react-runtime/react/esm-index-production.js";
E(), E(), SE(), SE();
var iLt = "welcome-splash",
  oan = "early",
  cdx = 180,
  udx = "welcome-splash-early",
  ddx = "welcome-splash-early-stylesheet",
  you = "--welcome-splash-early-bg",
  Mr2 = `
html.welcome-splash-early,
html.welcome-splash-early body {
	background-color: var(${you});
	margin: 0;
	padding: 0;
}
[data-component="${iLt}"][data-splash-source="${oan}"] {
	position: fixed;
	inset: 0;
	z-index: 10000;
	display: flex;
	align-items: center;
	justify-content: center;
	pointer-events: none;
	opacity: 1;
	will-change: opacity;
}
[data-component="${iLt}"][data-splash-source="${oan}"] .welcome-splash-early-background {
	position: absolute;
	inset: 0;
	background-color: var(${you});
}
[data-component="${iLt}"][data-splash-source="${oan}"] .welcome-splash-early-logo-container {
	position: relative;
	z-index: 1;
	width: 60px;
	height: 69px;
}
[data-component="${iLt}"][data-splash-source="${oan}"] .welcome-splash-early-logo {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	object-fit: contain;
	pointer-events: none;
	user-select: none;
}
[data-component="${iLt}"][data-splash-source="${oan}"][data-splash-bucket="light"] .welcome-splash-early-logo {
	filter: invert(1);
}
[data-component="${iLt}"][data-splash-source="${oan}"] .welcome-splash-early-logo-glass {
	opacity: 0;
}
`;
function Ozb(t) {
  return t.querySelector(`[data-component="${iLt}"][data-splash-source="${oan}"]`);
}
function hdx(t) {
  return t.querySelector(`[data-component="${iLt}"]:not([data-splash-source])`);
}
var Sou, kou;
function pdx(t) {
  Sou !== void 0 && (t.defaultView?.clearTimeout(Sou), Sou = void 0);
}
function Fzb(t) {
  const e = t.documentElement;
  e.classList.remove(udx), e.style.removeProperty(you), t.body && t.body.style.removeProperty("background-color"), t.querySelector("style.initialShellColors")?.remove(), t.getElementById(ddx)?.remove();
}
function mdx(t, e) {
  if (pdx(t), kou !== void 0) return;
  const n = Ozb(t),
    i = e?.fadeMs ?? 0;
  if (!n) {
    Fzb(t), performance.mark("glass/didRemoveEarlyStartupSplash");
    return;
  }
  const r = () => {
    kou = void 0, Ozb(t)?.remove(), Fzb(t), performance.mark("glass/didRemoveEarlyStartupSplash");
  };
  if (i <= 0) {
    r();
    return;
  }
  const s = t.defaultView;
  if (!s) {
    r();
    return;
  }
  n.style.transition = `opacity ${i}ms ease-out`, n.offsetWidth, n.style.opacity = "0", kou = s.setTimeout(r, i);
}
function fdx(t) {
  const n = hdx(t)?.getAttribute("data-splash-phase") === "opaque";
  mdx(t, {
    fadeMs: n ? 0 : cdx
  });
}
S9e();
function Bzb(t, e) {
  return (t.defaultView?.requestAnimationFrame.bind(t.defaultView) ?? requestAnimationFrame)(e);
}
function Uzb(t) {
  globalThis.performance.getEntriesByName(y9e).length > 0 || Bzb(t, () => {
    Bzb(t, () => {
      globalThis.performance.getEntriesByName(y9e).length > 0 || (globalThis.performance.mark(y9e), fdx(t));
    });
  });
}
function jzb() {
  const t = Lzb(1);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = [], t[0] = e) : e = t[0], bou(gdx, e);
}
function gdx() {
  Uzb(Ut.document);
}
var wou = new Set();
function vdx() {
  globalThis.performance.mark(sye);
  for (const t of [...wou]) t();
}
function _dx() {
  const t = Lzb(6),
    [e, n] = ldx(bdx);
  let i, r;
  t[0] !== e ? (i = () => {
    if (e) return;
    const a = () => n(!0);
    return wou.add(a), globalThis.performance.getEntriesByName(sye).length > 0 && n(!0), () => {
      wou.delete(a);
    };
  }, r = [e], t[0] = e, t[1] = i, t[2] = r) : (i = t[1], r = t[2]), bou(i, r);
  let s, o;
  return t[3] !== e ? (s = () => {
    e && Uzb(Ut.document);
  }, o = [e], t[3] = e, t[4] = s, t[5] = o) : (s = t[4], o = t[5]), bou(s, o), e;
}
function bdx() {
  return globalThis.performance.getEntriesByName(sye).length > 0;
}
Cu(), E();
import { c as ydx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as $zb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Sdx = "M.61621 6.43836c0-3.50869 2.23066-5.4743 5.49005-5.4743h3.91414v2.09026H6.23091c-1.99579 0-3.35255 1.13895-3.35255 3.38404 0 2.2451 1.35676 3.38404 3.35255 3.38404h3.78949v2.0903H6.10626c-3.25939 0-5.49005-1.99582-5.49005-5.47434ZM12.0472 8.41982V.96549h2.1834v7.00164c0 1.35676.702 1.83964 1.8554 1.83964h1.3095c1.139 0 1.8554-.48288 1.8554-1.83964V.96549h2.1677v7.47008c0 2.35533-1.5588 3.47723-3.6648 3.47723h-2.0273c-2.1205 0-3.6806-1.1232-3.6806-3.49298h.0013ZM23.7734.96549h6.4716c2.2149 0 3.3223 1.18487 3.3223 3.08749 0 1.21636-.5773 2.19917-1.4971 2.46422.9513.10891 1.404.79517 1.404 1.62182v3.77378H31.275V8.65338c0-.57734-.1719-.9828-.9513-.9828h-4.3511v4.24222h-2.1992V.96548Zm6.1763 4.66338c.9986 0 1.404-.53011 1.404-1.30952 0-.84241-.4054-1.29379-1.4341-1.29379h-3.9457v2.60463h3.9772l-.0014-.00132ZM35.5162 9.83815h6.0359c.7334 0 1.2006-.40545 1.2006-1.13895 0-.76367-.4829-1.06022-1.2479-1.1232l-3.0416-.23356c-1.9183-.1404-3.2278-1.10746-3.2278-3.16623 0-2.04302 1.4499-3.21214 3.3525-3.21214h5.9729v2.07451h-5.8482c-.8424 0-1.2794.40545-1.2794 1.1232 0 .74793.4684 1.06022 1.2951 1.13895l3.0875.21781c1.8869.14041 3.1347 1.13895 3.1347 3.15048 0 1.93408-1.3252 3.24368-3.2436 3.24368h-6.1921V9.83815h.0014ZM46.0576 6.42277c0-3.32237 2.4013-5.64488 5.6147-5.64488h.0315c3.2122 0 5.6305 2.32382 5.6305 5.64488 0 3.3368-2.417 5.67633-5.6305 5.67633h-.0315c-3.2121 0-5.6147-2.33953-5.6147-5.67633Zm5.6305 3.55593c1.98 0 3.4312-1.404 3.4312-3.54018 0-2.12044-1.4499-3.54019-3.4312-3.54019-1.9656 0-3.4156 1.41975-3.4156 3.54019 0 2.13618 1.45 3.54018 3.4156 3.54018ZM59.0635.96549h6.4715c2.2149 0 3.3224 1.18487 3.3224 3.08749 0 1.21636-.5774 2.19917-1.4972 2.46422.9513.10891 1.404.79517 1.404 1.62182v3.77378h-2.1991V8.65338c0-.57734-.1719-.9828-.9514-.9828h-4.3511v4.24222h-2.1991V.96548Zm6.1763 4.66338c.9985 0 1.404-.53011 1.404-1.30952 0-.84241-.4055-1.29379-1.4342-1.29379H61.264v2.60463h3.9771l-.0013-.00132Z";
function kdx(t) {
  const e = ydx(7);
  let n, i;
  e[0] !== t ? ({
    color: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = i === void 0 ? "primary" : i;
  let s;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (s = $zb("path", {
    d: Sdx
  }), e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== n ? (o = $zb("svg", {
    "aria-hidden": !0,
    className: "glass-1lliihq glass-2lah0s glass-1a6rlst glass-14atkfc glass-lvsv26 glass-47corl glass-117rol3 glass-1k0cpkx glass-6s7x1n glass-6jiu21",
    "data-color": r,
    fill: "currentColor",
    focusable: "false",
    preserveAspectRatio: "xMidYMid meet",
    viewBox: "0 0 69 13",
    xmlns: "http://www.w3.org/2000/svg",
    ...n,
    children: s
  }), e[4] = r, e[5] = n, e[6] = o) : o = e[6], o;
}
cTc(), E(), Rt(), Ja(), s_(), I9i(), Yn(), zf(), Dp(), Cu();
import { c as wdx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Hzb } from "./react-runtime/react/esm-index-production.js";
import { jsx as aan, jsxs as cJi } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Cou = {
    heading: {
      kogj98: "glass-1ghz6dp",
      k9WMMc: "glass-2b8uid",
      $$css: !0
    },
    fieldLabel: {
      kogj98: "glass-1ghz6dp",
      k9WMMc: "glass-dpxx8g",
      $$css: !0
    }
  },
  Cdx = "dev-ultra",
  Tdx = _en.map(t => ({
    label: t.settingsButtonTitle.replace(/ Login$/, ""),
    value: t.mode
  })),
  Edx = new Map(_en.map(t => [t.mode, t.workbenchCommandId]));
function Idx() {
  const t = wdx(25),
    e = Qe(iu),
    n = Qe(Lc),
    i = Qe(Fv),
    r = Qe(ia),
    [s, o] = Hzb(Cdx),
    [a, l] = Hzb(!1),
    c = zl(r, Rdx);
  let u;
  t[0] !== c ? (u = c1f(c), t[0] = c, t[1] = u) : u = t[1];
  const d = u;
  let h;
  t[2] !== i.namingMap ? (h = Object.entries(i.namingMap).filter(Adx).map(xdx), t[2] = i.namingMap, t[3] = h) : h = t[3];
  const p = h;
  let f;
  t[4] !== i.namingMap ? (f = A => {
    A !== null && i.namingMap[A]?.();
  }, t[4] = i.namingMap, t[5] = f) : f = t[5];
  const g = f;
  let _;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (_ = A => {
    A !== null && o(A);
  }, t[6] = _) : _ = t[6];
  const b = _;
  let y;
  t[7] !== e || t[8] !== n || t[9] !== s ? (y = () => {
    const A = Edx.get(s);
    A !== void 0 && (l(!0), e.executeCommand(A).catch(P => {
      n.error("Failed to start dev auto-login flow", P);
    }).finally(() => {
      l(!1);
    }));
  }, t[7] = e, t[8] = n, t[9] = s, t[10] = y) : y = t[10];
  const S = y;
  let k;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (k = aan(Jt, {
    as: "p",
    color: "secondary",
    rootStyle: Cou.heading,
    size: "sm",
    weight: "semibold",
    children: "DEV ONLY"
  }), t[11] = k) : k = t[11];
  let w;
  t[12] !== p || t[13] !== c || t[14] !== g || t[15] !== a ? (w = p.length > 0 ? cJi("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-11twubx glass-h8yej3",
    children: [aan(Jt, {
      as: "p",
      color: "secondary",
      rootStyle: Cou.fieldLabel,
      size: "sm",
      children: "Backend"
    }), aan(F1, {
      "aria-label": "Backend server",
      disabled: a,
      hug: !1,
      matchAnchorWidth: !0,
      onValueChange: g,
      options: p,
      placeholder: "Select backend...",
      placement: "bottom-start",
      size: "md",
      value: c ?? null,
      variant: "outline"
    })]
  }) : null, t[12] = p, t[13] = c, t[14] = g, t[15] = a, t[16] = w) : w = t[16];
  let T;
  t[17] !== S || t[18] !== a || t[19] !== s || t[20] !== d ? (T = d ? cJi("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-11twubx glass-h8yej3",
    children: [aan(Jt, {
      as: "p",
      color: "secondary",
      rootStyle: Cou.fieldLabel,
      size: "sm",
      children: "Quick login"
    }), cJi("div", {
      className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-ehausa glass-h8yej3",
      children: [aan("div", {
        className: "glass-1iyjqo2 glass-s83m0k glass-euugli",
        children: aan(F1, {
          "aria-label": "Dev login type",
          disabled: a,
          hug: !1,
          matchAnchorWidth: !0,
          onValueChange: b,
          options: Tdx,
          placeholder: "Select login type...",
          placement: "bottom-start",
          size: "md",
          value: s,
          variant: "outline"
        })
      }), cJi(Fn, {
        "aria-busy": a || void 0,
        disabled: a,
        onClick: S,
        size: "md",
        variant: "outline",
        children: [a ? aan(Ig, {
          "aria-hidden": !0,
          indeterminate: !0,
          size: "xs",
          variant: "ring"
        }) : null, a ? "Logging in..." : "Log In"]
      })]
    })]
  }) : null, t[17] = S, t[18] = a, t[19] = s, t[20] = d, t[21] = T) : T = t[21];
  let I;
  return t[22] !== w || t[23] !== T ? (I = cJi("div", {
    "data-component": "logged-out-dev-only-section",
    className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-9f619 glass-h8yej3 glass-uv54rz glass-gwa8ej glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-1oot3zn glass-178xt8z glass-13fuv20 glass-1aeic0j glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1m7fhj7",
    children: [k, w, T]
  }), t[22] = w, t[23] = T, t[24] = I) : I = t[24], I;
}
function xdx(t) {
  const [e] = t;
  return {
    label: e,
    value: e
  };
}
function Adx(t) {
  const [, e] = t;
  return typeof e == "function";
}
function Rdx(t) {
  return t.applicationUserPersistentStorage.cursorCreds.credentialsDisplayName;
}
import { jsx as z8e, jsxs as dto } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Pdx = 4e3,
  Mdx = 200,
  qmt = {
    revealItem: {
      kSiTet: "glass-g01cxk",
      k1ekBW: "glass-19991ni",
      kIyJzY: "glass-ofcydl",
      kAMwcw: "glass-6tor67",
      $$css: !0
    },
    headline: {
      kSGwAc: "glass-kh2ocl",
      k9WMMc: "glass-2b8uid",
      $$css: !0
    },
    headlineVisible: {
      kSiTet: "glass-1hc1fzr",
      kIr0Dl: "glass-jm8ld8 glass-hj7x8a",
      $$css: !0
    },
    action: {
      kzqmXN: "glass-h8yej3",
      kB7OPa: "glass-9f619",
      $$css: !0
    },
    loginActionVisible: {
      kSiTet: "glass-1hc1fzr",
      kIr0Dl: "glass-2p8vrm glass-hj7x8a",
      $$css: !0
    },
    signupActionVisible: {
      kSiTet: "glass-1hc1fzr",
      kIr0Dl: "glass-1sjolth glass-hj7x8a",
      $$css: !0
    }
  };
function Ddx() {
  const t = Jux(49);
  jzb();
  const e = Qe(ts),
    n = Qe(Lc);
  Nzb(!1);
  const i = ure(),
    [r, s] = idx(!1),
    o = ndx(void 0);
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = () => {
    o.current !== void 0 && (clearTimeout(o.current), o.current = void 0), s(!0);
  }, t[0] = a) : a = t[0];
  const l = a;
  let c;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (c = () => {
    l();
  }, t[1] = c) : c = t[1];
  const u = tdx(c);
  let d;
  t[2] !== u ? (d = () => (o.current = setTimeout(() => {
    o.current = void 0, u();
  }, Pdx), () => {
    o.current !== void 0 && (clearTimeout(o.current), o.current = void 0);
  }), t[2] = u, t[3] = d) : d = t[3];
  let h;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (h = [], t[4] = h) : h = t[4], edx(d, h);
  let p;
  t[5] !== e || t[6] !== n ? (p = () => {
    e.signup().catch(ie => {
      n.error("Failed to start signup flow", ie);
    });
  }, t[5] = e, t[6] = n, t[7] = p) : p = t[7];
  const f = p;
  let g;
  t[8] !== e || t[9] !== n ? (g = () => {
    e.login("login").catch(ie => {
      n.error("Failed to start login flow", ie);
    });
  }, t[8] = e, t[9] = n, t[10] = g) : g = t[10];
  const _ = g;
  let b;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    fallback: !1
  }, t[11] = b) : b = t[11];
  const y = Bcc(ch, b),
    S = i === "dark";
  let k;
  t[12] !== S ? (k = z8e("div", {
    className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-l56j7k glass-h8yej3",
    children: z8e(qCp, {
      colorTint: "#FFF",
      isDark: S,
      onShaderReady: l,
      width: Mdx
    })
  }), t[12] = S, t[13] = k) : k = t[13];
  const w = !r,
    T = r ? "true" : "false";
  let I;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (I = {
    0: {
      className: "glass-78zum5 glass-l56j7k glass-h8yej3 glass-1vnbkiq glass-g01cxk glass-19991ni glass-ofcydl glass-6tor67"
    },
    1: {
      className: "glass-78zum5 glass-l56j7k glass-h8yej3 glass-1vnbkiq glass-19991ni glass-ofcydl glass-6tor67 glass-1hc1fzr glass-5w5eug glass-hj7x8a"
    }
  }, t[14] = I) : I = t[14];
  const A = I[!!r << 0];
  let P;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (P = z8e(kdx, {
    color: "primary"
  }), t[15] = P) : P = t[15];
  let M;
  t[16] !== A ? (M = z8e("div", {
    ...A,
    children: P
  }), t[16] = A, t[17] = M) : M = t[17];
  const N = r && qmt.headlineVisible;
  let O;
  t[18] !== N ? (O = z8e(Jt, {
    as: "h1",
    color: "primary",
    rootStyle: [qmt.headline, qmt.revealItem, N],
    size: "3xl",
    children: "The best way to code with AI"
  }), t[18] = N, t[19] = O) : O = t[19];
  const U = r && qmt.loginActionVisible;
  let j;
  t[20] !== U ? (j = [qmt.action, qmt.revealItem, U], t[20] = U, t[21] = j) : j = t[21];
  let $;
  t[22] !== _ || t[23] !== j ? ($ = z8e(Fn, {
    onClick: _,
    rootStyle: j,
    size: "xl",
    variant: "primary",
    children: "Log In"
  }), t[22] = _, t[23] = j, t[24] = $) : $ = t[24];
  const H = r && qmt.signupActionVisible;
  let W;
  t[25] !== H ? (W = [qmt.action, qmt.revealItem, H], t[25] = H, t[26] = W) : W = t[26];
  let z;
  t[27] !== f || t[28] !== W ? (z = z8e(Fn, {
    onClick: f,
    rootStyle: W,
    size: "xl",
    variant: "secondary",
    children: "Sign Up"
  }), t[27] = f, t[28] = W, t[29] = z) : z = t[29];
  let K;
  t[30] !== $ || t[31] !== z ? (K = dto("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-amitd3 glass-h8yej3 glass-azqhv0 glass-1v259wf glass-ehausa",
    children: [$, z]
  }), t[30] = $, t[31] = z, t[32] = K) : K = t[32];
  let G;
  t[33] !== y ? (G = y && Rl.developmentTooling ? z8e(Idx, {}) : null, t[33] = y, t[34] = G) : G = t[34];
  let Y;
  t[35] !== T || t[36] !== M || t[37] !== O || t[38] !== K || t[39] !== G || t[40] !== w ? (Y = dto("div", {
    "aria-hidden": w,
    "data-visible": T,
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-h8yej3 glass-10ha4xm glass-2b8uid glass-lshs6z glass-144q8a1 glass-47corl glass-1lxcfhq",
    children: [M, O, K, G]
  }), t[35] = T, t[36] = M, t[37] = O, t[38] = K, t[39] = G, t[40] = w, t[41] = Y) : Y = t[41];
  let Q;
  t[42] !== Y || t[43] !== k ? (Q = dto("div", {
    className: "glass-1n2onr6 glass-1ja2u2z glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-9f619 glass-h8yej3 glass-euugli glass-2lwn1j",
    children: [k, Y]
  }), t[42] = Y, t[43] = k, t[44] = Q) : Q = t[44];
  let X;
  t[45] === Symbol.for("react.memo_cache_sentinel") ? (X = z8e("div", {
    "aria-hidden": !0,
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-u96u03 glass-htitgo glass-12tj2o0 glass-67bb7w glass-avu8j0"
  }), t[45] = X) : X = t[45];
  let ee;
  t[46] === Symbol.for("react.memo_cache_sentinel") ? (ee = z8e("div", {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-zkaem6",
    children: z8e(lTc, {})
  }), t[46] = ee) : ee = t[46];
  let te;
  return t[47] !== Q ? (te = dto("div", {
    "data-component": "logged-out-glass-screen",
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-1ja2u2z glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-9f619 glass-euugli glass-2lwn1j glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687 glass-387qg6 glass-lvsv26",
    children: [Q, X, ee]
  }), t[47] = Q, t[48] = te) : te = t[48], te;
}
E(), Awn(), lK();
import { c as Ndx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Wzb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Gzb(t) {
  const e = Ndx(4),
    {
      children: n
    } = t,
    i = aK(),
    r = i ? "always" : "never";
  let s;
  return e[0] !== n || e[1] !== i || e[2] !== r ? (s = Wzb(q2S, {
    features: owp,
    strict: !0,
    children: Wzb(Z2S, {
      reducedMotion: r,
      skipAnimations: i,
      children: n
    })
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s) : s = e[3], s;
}
E(), Rs(), Yn(), Ame();
import { c as Ldx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Odx } from "./react-runtime/react/esm-index-production.js";
function Fdx() {
  const t = Ldx(3),
    e = Qe(ts);
  let n, i;
  return t[0] !== e ? (n = () => {
    const r = Bdx;
    e.addLoginChangedListener(r);
    const s = e.onDidChangeTeamIds(r);
    return () => {
      e.removeLoginChangedListener(r), s.dispose();
    };
  }, i = [e], t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]), Odx(n, i), null;
}
function Bdx() {
  Y80();
}
E(), ul(), gv(), aRs(), GG(), kd(), Yn(), w_();
import { c as Udx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as qzb } from "./react-runtime/react/esm-index-production.js";
E(), Ve(), Un(), kt(), xS(), E(), Xn(), Ve(), wVg(), Ime();
var jdx = 15e3,
  $dx = class extends at {
    constructor(t) {
      super(), this.services = t, this.state = {
        repoUrls: [],
        visible: !1
      }, this.refreshTimer = this._register(new ei()), this._register(iUl(() => this.rewarm())), this._register(t.adminSettingsService.onDidChange(() => this.rewarm())), this._register(t.cloudEnvironmentTemplateService.data.onChange(() => this.rewarm()));
    }
    update(t) {
      this.state = t, this.rewarm();
    }
    rewarm() {
      if (!this.state.visible || this.state.repoUrls.length === 0) {
        this.refreshTimer.clear();
        return;
      }
      this.warmOnceUserPreferencesAreKnown();
    }
    async warmOnceUserPreferencesAreKnown() {
      !QV0() && (await K8l(this.services.aiService), this._store.isDisposed) || this.warm();
    }
    warm() {
      if (this.refreshTimer.clear(), !this.state.visible || this.state.repoUrls.length === 0) return;
      const {
        githubNodeIds: t,
        missingGithubNodeId: e
      } = rK0({
        ...this.services,
        repoUrls: this.state.repoUrls
      });
      if (e && this.loadCatalogOncePerAuthEpoch(), t.length === 0) return;
      const n = Date.now(),
        i = Math.min(...t.map(r => {
          const s = WV0(r);
          return s === void 0 ? tEs : s - n;
        }));
      this.refreshTimer.value = $l(() => this.rewarm(), i > 0 ? i : jdx);
    }
    loadCatalogOncePerAuthEpoch() {
      const t = this.services.cloudEnvironmentTemplateService.data.value;
      this.catalogLoadRequestedAuthEpoch === t.gitRepoAuthEpoch || t.gitRepoFetchFailedAuthEpoch === t.gitRepoAuthEpoch || (this.catalogLoadRequestedAuthEpoch = t.gitRepoAuthEpoch, this.services.cloudEnvironmentTemplateService.refreshGitRepoEnvironmentTemplates().catch(() => {}));
    }
  };
jc(), Jy(), bs();
var zzb = gl("glassPullRequestPortalLinkWarmupService"),
  Tou = class extends at {
    constructor(t, e, n, i) {
      super(), this._warmer = this._register(new $dx({
        aiService: t,
        adminSettingsService: e,
        experimentService: n,
        cloudEnvironmentTemplateService: i
      }));
    }
    update(t) {
      this._warmer.update(t);
    }
  };
Tou = Ae([F(0, Ql), F(1, fb), F(2, Pr), F(3, $1)], Tou), Cn(zzb, Tou, 1, 1);
function Hdx() {
  const t = Udx(13),
    e = Qe(zzb),
    n = Qe(Jp),
    i = Qe(oa);
  let r;
  t[0] !== n ? (r = () => n.getActiveAgentId(), t[0] = n, t[1] = r) : r = t[1];
  const s = r,
    o = Lp(n.onDidChangeActiveAgentId, s),
    a = Gm(i.agents);
  let l;
  t[2] !== o || t[3] !== a ? (l = a?.find(_ => _.id === o), t[2] = o, t[3] = a, t[4] = l) : l = t[4];
  const c = l,
    {
      repoUrls: u
    } = G$(c),
    d = oRs();
  let h, p;
  t[5] !== u || t[6] !== d || t[7] !== e ? (h = () => {
    e.update({
      repoUrls: u,
      visible: d
    });
  }, p = [u, d, e], t[5] = u, t[6] = d, t[7] = e, t[8] = h, t[9] = p) : (h = t[8], p = t[9]), qzb(h, p);
  let f, g;
  return t[10] !== e ? (f = () => () => e.update({
    repoUrls: [],
    visible: !1
  }), g = [e], t[10] = e, t[11] = f, t[12] = g) : (f = t[11], g = t[12]), qzb(f, g), null;
}
E(), ux(), ym();
import { c as Vzb } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt(), Ve(), ym(), Wut();
import { useCallback as Kzb, useEffect as Wdx, useLayoutEffect as Yzb, useMemo as Gdx, useRef as qdx, useState as Xzb } from "./react-runtime/react/esm-index-production.js";
import zdx from "./react-runtime/react-dom/esm-client-production.js";
E(), qn(), Ve();
function Qzb(t, e) {
  const n = new Pt(),
    i = "data-private-inference-hard-stop-inert",
    r = new Map(),
    s = () => {
      for (const o of t.children) {
        const a = o;
        a !== e && (r.has(a) || r.set(a, {
          inert: a.getAttribute("inert"),
          ariaHidden: a.getAttribute("aria-hidden")
        }), a.setAttribute("inert", ""), a.setAttribute("aria-hidden", "true"), a.setAttribute(i, "true"));
      }
    };
  return s(), n.add(aoe.observe(t, n, {
    childList: !0
  })(s)), n.add(On(() => {
    for (const [o, a] of r) a.inert === null ? o.removeAttribute("inert") : o.setAttribute("inert", a.inert), a.ariaHidden === null ? o.removeAttribute("aria-hidden") : o.setAttribute("aria-hidden", a.ariaHidden), o.removeAttribute(i);
  })), n;
}
import { jsx as nZe, jsxs as Eou } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Vdx({
  hardStopService: t,
  instructionsUrl: e,
  openExternal: n,
  quit: i
}) {
  const r = YO(t.quitPending),
    [s, o] = Xzb(!1),
    [a, l] = Xzb(),
    c = qdx(!0),
    u = eBb(e);
  Wdx(() => () => {
    c.current = !1;
  }, []);
  const d = Kzb(() => {
      t.beginQuit() && i().catch(() => t.endQuit());
    }, [t, i]),
    h = Kzb(() => {
      u === void 0 || s || (o(!0), l(void 0), (async () => {
        try {
          const p = await n(u);
          c.current && !p && l(J9b);
        } catch {
          c.current && l(J9b);
        } finally {
          c.current && o(!1);
        }
      })());
    }, [s, n, u]);
  return Eou(xr, {
    "aria-label": Z9b,
    onOpenChange: () => {},
    open: !r,
    size: "lg",
    children: [nZe(xr.Header, {
      children: Eou("div", {
        "data-private-inference-hard-stop-dialog": "true",
        children: [nZe(xr.Title, {
          children: Z9b
        }), nZe(xr.Description, {
          children: oLI
        }), a !== void 0 ? nZe("div", {
          "aria-live": "polite",
          role: "alert",
          children: a
        }) : null]
      })
    }), Eou(xr.Footer, {
      children: [u !== void 0 ? nZe(Fn, {
        "aria-busy": s,
        disabled: s,
        onClick: h,
        onKeyDown: p => {
          (p.key === "Enter" || p.key === " ") && (p.altKey || p.ctrlKey || p.metaKey || p.shiftKey) && (p.preventDefault(), p.stopPropagation());
        },
        variant: "outline",
        children: s ? "Opening instructions\u2026" : aLI
      }) : null, nZe(Fn, {
        onClick: d,
        onKeyDown: p => {
          (p.key === "Enter" || p.key === " ") && (p.altKey || p.ctrlKey || p.metaKey || p.shiftKey) && (p.preventDefault(), p.stopPropagation());
        },
        variant: "primary",
        children: lLI
      })]
    })]
  });
}
function Zzb({
  ...t
}) {
  return Rl.localMode ? null : nZe(Kdx, {
    ...t
  });
}
function Kdx({
  hardStopService: t,
  openExternal: e,
  quit: n,
  targetWindow: i
}) {
  const r = YO(t.state),
    s = YO(t.quitPending),
    o = tBb(r),
    a = o && !s,
    l = Gdx(() => {
      const c = i.document.createElement("div");
      return c.dataset.privateInferenceHardStopPortalRoot = "true", c;
    }, [i]);
  return Yzb(() => (i.document.body.appendChild(l), () => {
    l.remove();
  }), [l, i]), Yzb(() => {
    if (!a) return;
    const c = Qzb(i.document.body, l),
      u = d => {
        d.composedPath().includes(l) || (d.preventDefault(), d.stopImmediatePropagation());
      };
    return i.addEventListener("keydown", u, !0), i.addEventListener("keyup", u, !0), () => {
      i.removeEventListener("keydown", u, !0), i.removeEventListener("keyup", u, !0), c.dispose();
    };
  }, [l, i, a]), o ? nZe(mF, {
    root: l,
    children: nZe(Vdx, {
      hardStopService: t,
      instructionsUrl: r.instructionsUrl,
      openExternal: e,
      quit: n
    }, r.instructionsUrl ?? "without-instructions")
  }) : null;
}
function Ydx(t) {
  if (Rl.localMode) return at.None;
  const e = t.targetWindow.document.createElement("div");
  e.dataset.privateInferenceHardStopHost = "true", e.style.display = "contents", t.targetWindow.document.body.appendChild(e);
  const n = zdx.createRoot(e);
  n.render(nZe(Zzb, {
    ...t
  }));
  let i = !1;
  return On(() => {
    i || (i = !0, e.remove(), queueMicrotask(() => n.unmount()));
  });
}
Yn(), Bb();
import { jsx as Jzb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eVb(t) {
  const e = Vzb(4);
  let n;
  if (e[0] !== t ? ({
    ...n
  } = t, e[0] = t, e[1] = n) : n = e[1], Rl.localMode) return null;
  let i;
  return e[2] !== n ? (i = Jzb(Xdx, {
    ...n
  }), e[2] = n, e[3] = i) : i = e[3], i;
}
function Xdx(t) {
  const e = Vzb(9),
    {
      targetWindow: n
    } = t,
    i = Qe(mJs),
    r = Qe($C),
    s = Qe(eb);
  let o;
  e[0] !== r ? (o = () => r.quit(), e[0] = r, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== s ? (l = d => s.open(d, {
    fromUserGesture: !0,
    openExternal: !0,
    skipValidation: !0
  }), e[2] = s, e[3] = l) : l = e[3];
  const c = l;
  let u;
  return e[4] !== i || e[5] !== c || e[6] !== a || e[7] !== n ? (u = Jzb(Zzb, {
    hardStopService: i,
    openExternal: c,
    quit: a,
    targetWindow: n
  }), e[4] = i, e[5] = c, e[6] = a, e[7] = n, e[8] = u) : u = e[8], u;
}
E(), ym(), uI();
import { c as tVb } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt(), Ve(), ym(), Wut();
import { useCallback as nVb, useLayoutEffect as iVb, useMemo as Qdx } from "./react-runtime/react/esm-index-production.js";
import Zdx from "./react-runtime/react-dom/esm-client-production.js";
E();
var rVb = "Restart required",
  Jdx = "Restart Cursor",
  ehx = "Undo";
function thx(t, e) {
  return e ? t === "enabled" ? "Restart Cursor to finish turning off Private Inference." : "Restart Cursor to finish turning on Private Inference." : t === "enabled" ? "Your team admin has disabled Private Inference. Restart Cursor to apply the change." : "Your team admin has enabled Private Inference. Restart Cursor to apply the change.";
}
import { jsx as zmt, jsxs as Iou } from "./react-runtime/react/esm-jsx-runtime-production.js";