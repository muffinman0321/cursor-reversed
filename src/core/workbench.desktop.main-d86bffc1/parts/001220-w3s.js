function w3s(e) {
  const t = Pov(16),
    {
      content: n,
      className: i,
      editorClassName: r,
      mentionChipResolve: s,
      onMentionChipAction: o,
      isMentionChipClickable: a,
      onMentionChipContextMenu: c,
      wrapMentionChip: l,
      onCommandChipClick: u,
      isCommandChipClickable: h,
      onLinkClick: p
    } = e,
    g = S7l();
  let f;
  t[0] !== g ? (f = g ? (x, A) => {
    g(A, mNi(x)) && x.preventDefault();
  } : void 0, t[0] = g, t[1] = f) : f = t[1];
  const b = p ?? f;
  let y;
  t[2] !== n ? (y = Mlu(n), t[2] = n, t[3] = y) : y = t[3];
  const w = y;
  if (w === null) return null;
  let E;
  return t[4] !== i || t[5] !== w || t[6] !== r || t[7] !== b || t[8] !== h || t[9] !== a || t[10] !== s || t[11] !== u || t[12] !== o || t[13] !== c || t[14] !== l ? (E = Dov(Rov, {
    doc: w,
    className: i,
    editorClassName: r,
    mentionChipResolve: s,
    onMentionChipAction: o,
    isMentionChipClickable: a,
    onMentionChipContextMenu: c,
    wrapMentionChip: l,
    onCommandChipClick: u,
    isCommandChipClickable: h,
    onLinkClick: b
  }), t[4] = i, t[5] = w, t[6] = r, t[7] = b, t[8] = h, t[9] = a, t[10] = s, t[11] = u, t[12] = o, t[13] = c, t[14] = l, t[15] = E) : E = t[15], E;
}
function Lov(e) {
  return Mlu(e) !== null;
}
var Dlu = W({
  "PromptInputTipTapReadOnly.js"() {
    "use strict";

    I(), fNi(), Mov();
  }
});
import { jsx as lUe, jsxs as Nov } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Plu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Oov } from "./react-runtime/react/esm-index-production.js";
function Fov(e = {}) {
  return [xPe.root, _Vf(e), e.hug === !0 && xPe.rootHug];
}
function Bov(e = {}) {
  return [Qeu({
    interactive: !0,
    ...e
  }), xPe.card];
}
function Uov() {
  return xPe.content;
}
function $ov(e) {
  return [xPe.text, e && xPe.textFallback];
}
function Hov() {
  return xPe.richText;
}
function Wov() {
  return xPe.toggle;
}
function Gov(e) {
  const t = Plu(55),
    {
      message: n,
      connectedAbove: i,
      connectedBelow: r,
      hug: s
    } = e,
    o = i === void 0 ? !1 : i,
    a = r === void 0 ? !1 : r,
    c = s === void 0 ? !1 : s,
    [l, u] = Oov(!1),
    {
      ref: h,
      isOverflowing: p
    } = crv(Llu),
    g = n.richText && Lov(n.richText) ? n.richText : void 0;
  let f;
  t[0] !== n.fallback ? (f = qov(n.fallback), t[0] = n.fallback, t[1] = f) : f = t[1];
  const v = f;
  let b;
  t[2] !== n.text ? (b = n.text.trim().length > 0 ? urv(n.text) : void 0, t[2] = n.text, t[3] = b) : b = t[3];
  const y = b,
    w = n.fallback?.kind === "tooLong",
    E = w ? void 0 : g,
    x = w ? void 0 : y;
  let A;
  t[4] !== n.attachments ? (A = n.attachments ?? [], t[4] = n.attachments, t[5] = A) : A = t[5];
  const M = A,
    {
      userMessageActions: D
    } = HE(),
    L = D?.onOpenAttachment,
    O = !!(E || x || v);
  if (!O && M.length === 0) return null;
  const F = p && !l;
  let H;
  t[6] !== o || t[7] !== a || t[8] !== c ? (H = Pn(Fov({
    connectedAbove: o,
    connectedBelow: a,
    hug: c
  })), t[6] = o, t[7] = a, t[8] = c, t[9] = H) : H = t[9];
  const B = H;
  let G;
  t[10] !== o || t[11] !== a || t[12] !== c ? (G = Pn(Bov({
    connectedAbove: o,
    connectedBelow: a,
    hug: c
  })), t[10] = o, t[11] = a, t[12] = c, t[13] = G) : G = t[13];
  const j = G;
  let q;
  t[14] !== F ? (q = Pn(Uov(), F && xPe.contentFaded), t[14] = F, t[15] = q) : q = t[15];
  const z = q;
  let Y;
  t[16] === Symbol.for("react.memo_cache_sentinel") ? (Y = Pn(Wov()), t[16] = Y) : Y = t[16];
  const Z = Y,
    X = !x && !E;
  let K;
  t[17] !== v || t[18] !== x || t[19] !== E || t[20] !== X ? (K = lUe(Vov, {
    fallbackText: v,
    plainText: x,
    richText: E,
    isFallback: X
  }), t[17] = v, t[18] = x, t[19] = E, t[20] = X, t[21] = K) : K = t[21];
  const Q = K,
    te = o ? "" : void 0,
    ee = a ? "" : void 0,
    ne = c ? "" : void 0;
  let oe;
  t[22] !== n.sender ? (oe = n.sender !== void 0 && lUe(bau, {
    sender: n.sender
  }), t[22] = n.sender, t[23] = oe) : oe = t[23];
  let ce;
  t[24] !== M || t[25] !== L ? (ce = L === void 0 ? void 0 : me => L(M, me), t[24] = M, t[25] = L, t[26] = ce) : ce = t[26];
  let le;
  t[27] !== M || t[28] !== ce ? (le = lUe(fau, {
    attachments: M,
    onOpen: ce
  }), t[27] = M, t[28] = ce, t[29] = le) : le = t[29];
  let ue;
  t[30] !== z || t[31] !== h || t[32] !== O || t[33] !== l || t[34] !== Q || t[35] !== F ? (ue = O && (l ? lUe(n0, {
    maxHeight: Nlu,
    allowScrollChaining: !0,
    topFadeSize: 16,
    bottomFadeSize: 16,
    children: Q
  }) : lUe("div", {
    className: z.className,
    style: z.style,
    "data-faded": F ? "true" : void 0,
    ref: h,
    children: Q
  })), t[30] = z, t[31] = h, t[32] = O, t[33] = l, t[34] = Q, t[35] = F, t[36] = ue) : ue = t[36];
  let de;
  t[37] !== l || t[38] !== p || t[39] !== Z ? (de = p && lUe(Sr, {
    className: Z.className,
    style: Z.style,
    variant: "text",
    size: "sm",
    onClick: () => u(jov),
    children: l ? "Show less" : "Show more"
  }), t[37] = l, t[38] = p, t[39] = Z, t[40] = de) : de = t[40];
  let pe;
  t[41] !== j.className || t[42] !== j.style || t[43] !== te || t[44] !== ee || t[45] !== ne || t[46] !== oe || t[47] !== le || t[48] !== ue || t[49] !== de ? (pe = Nov("div", {
    className: j.className,
    "data-agent-transcript-human-bubble": "",
    "data-connected-above": te,
    "data-connected-below": ee,
    "data-hug": ne,
    style: j.style,
    children: [oe, le, ue, de]
  }), t[41] = j.className, t[42] = j.style, t[43] = te, t[44] = ee, t[45] = ne, t[46] = oe, t[47] = le, t[48] = ue, t[49] = de, t[50] = pe) : pe = t[50];
  let fe;
  return t[51] !== B.className || t[52] !== B.style || t[53] !== pe ? (fe = lUe("div", {
    className: B.className,
    style: B.style,
    children: pe
  }), t[51] = B.className, t[52] = B.style, t[53] = pe, t[54] = fe) : fe = t[54], fe;
}
function jov(e) {
  return !e;
}
function Vov(e) {
  const t = Plu(15),
    {
      fallbackText: n,
      isFallback: i,
      plainText: r,
      richText: s
    } = e,
    {
      userMessageActions: o
    } = HE();
  if (s) {
    let p;
    t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = Pn(Hov()), t[0] = p) : p = t[0];
    const g = p,
      f = o?.onMentionChipAction,
      v = o?.isMentionChipClickable,
      b = o?.onCommandChipClick,
      y = o?.isCommandChipClickable;
    let w;
    return t[1] !== s || t[2] !== g.className || t[3] !== f || t[4] !== v || t[5] !== b || t[6] !== y ? (w = lUe(w3s, {
      className: g.className,
      content: s,
      onMentionChipAction: f,
      isMentionChipClickable: v,
      onCommandChipClick: b,
      isCommandChipClickable: y
    }), t[1] = s, t[2] = g.className, t[3] = f, t[4] = v, t[5] = b, t[6] = y, t[7] = w) : w = t[7], w;
  }
  let a;
  t[8] !== i ? (a = Pn($ov(i)), t[8] = i, t[9] = a) : a = t[9];
  const c = a,
    l = i ? "true" : void 0,
    u = r ?? n;
  let h;
  return t[10] !== l || t[11] !== u || t[12] !== c.className || t[13] !== c.style ? (h = lUe("div", {
    className: c.className,
    style: c.style,
    "data-fallback": l,
    children: u
  }), t[10] = l, t[11] = u, t[12] = c.className, t[13] = c.style, t[14] = h) : h = t[14], h;
}
function qov(e) {
  switch (e?.kind) {
    case void 0:
      return;
    case "empty":
      return "Empty message...";
    case "tooLong":
      return "Message is too long to display";
    case "images":
      return `Using ${e.count === 1 ? "image" : `${e.count} images`}`;
    case "videos":
      return `Using ${e.count === 1 ? "video" : `${e.count} videos`}`;
    case "terminalSelections":
      return "Using terminal selections";
    default:
      {
        const t = e;
        throw new Error(`Unhandled user message fallback: ${t}`);
      }
  }
}
var xPe,
  Llu,
  Nlu,
  zov = W({
    "UserMessageBox.js"() {
      "use strict";

      I(), Ac(), lrv(), pw(), RM(), qau(), Dlu(), yN(), vau(), n3i(), yau(), xPe = {
        root: {
          kWkggS: "ui-1ua6jya",
          $$css: !0
        },
        rootHug: {
          kzqmXN: "ui-eq5yr9",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          koQZXg: "ui-8x9d4c",
          $$css: !0
        },
        card: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1o7kk3e",
          kMwMTN: "ui-1wd3ewq",
          kGuDYH: "ui-n99oxs",
          kLWn49: "ui-1bcdmom",
          $$css: !0
        },
        content: {
          kskxy: "ui-lrnmfh",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        contentFaded: {
          kAExgp: "ui-10f206",
          kX1K2I: "ui-d7zoxt",
          $$css: !0
        },
        text: {
          khDVqt: "ui-126k92a",
          kTgw9: "ui-13faqbe",
          $$css: !0
        },
        textFallback: {
          kMwMTN: "ui-19aaqeu",
          kfSwDN: "ui-87ps6o",
          $$css: !0
        },
        richText: {
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        toggle: {
          keoZOQ: "ui-1gslohp",
          koQZXg: "ui-1mazlvb",
          $$css: !0
        }
      }, Llu = 72, Nlu = 300;
    }
  });
import { useRef as GBi, useState as Kov, useLayoutEffect as Yov } from "./react-runtime/react/esm-index-production.js";
function Xov(e) {
  const {
      availableWidth: t,
      itemWidths: n,
      gap: i,
      triggerWidth: r
    } = e,
    s = n.length;
  let o = 0;
  for (let a = 0; a < s; a += 1) o += n[a] + (a > 0 ? i : 0);
  if (e.alwaysReserveTrigger && (o += (s > 0 ? i : 0) + r), o <= t) return s;
  for (let a = s - 1; a >= 0; a -= 1) {
    let c = r;
    for (let l = 0; l < a; l += 1) c += n[l] + i;
    if (c <= t) return a;
  }
  return 0;
}
function Zov(e) {
  const {
      itemsKey: t,
      triggerWidth: n,
      alwaysReserveTrigger: i = !1
    } = e,
    r = GBi(null),
    s = GBi(null),
    o = GBi(n);
  o.current = n;
  const a = GBi(i);
  a.current = i;
  const [c, l] = Kov({
    key: t,
    visibleCount: Number.POSITIVE_INFINITY
  });
  return c.key !== t && l({
    key: t,
    visibleCount: Number.POSITIVE_INFINITY
  }), Yov(() => {
    const u = r.current;
    if (!u) return;
    const h = u.parentElement ?? u;
    if (s.current?.key !== t) {
      const v = Array.from(u.querySelectorAll(":scope > [data-measure]"));
      if (v.length === 0) return;
      const b = getComputedStyle(u);
      s.current = {
        key: t,
        items: v.map(y => y.offsetWidth),
        gap: parseFloat(b.gap) || 0
      };
    }
    const p = () => {
      const v = s.current;
      if (!v) return;
      const b = Xov({
        availableWidth: h.clientWidth,
        itemWidths: v.items,
        gap: v.gap,
        triggerWidth: o.current,
        alwaysReserveTrigger: a.current
      });
      l(y => y.visibleCount === b ? y : {
        ...y,
        visibleCount: b
      });
    };
    if (p(), typeof ResizeObserver > "u") return;
    let g;
    const f = new ResizeObserver(() => {
      g !== void 0 && cancelAnimationFrame(g), g = requestAnimationFrame(() => {
        g = void 0, p();
      });
    });
    return f.observe(h), () => {
      f.disconnect(), g !== void 0 && cancelAnimationFrame(g);
    };
  }, [t]), {
    containerRef: r,
    visibleCount: c.visibleCount
  };
}
var Qov = W({
  "useTrailingCollapsibleOverflow.js"() {
    "use strict";

    I();
  }
});
function C7t(e, t) {
  return t ? `${e} ago` : e;
}
function Olu(e, {
  includeSeconds: t = !1,
  includeAgo: n = !1,
  longDateAfterDays: i,
  nowLabel: r = "now"
} = {}) {
  if (typeof e == "string") return e;
  const s = Math.max(0, Math.floor((Date.now() - e.getTime()) / 1e3));
  if (s < C3s) return t ? C7t(`${s}s`, n) : r;
  if (s < T3s) return C7t(`${Math.floor(s / C3s)}m`, n);
  if (s < CAn) return C7t(`${Math.floor(s / T3s)}h`, n);
  const o = Math.floor(s / CAn);
  return i !== void 0 && o >= i ? e.toLocaleDateString([], {
    month: "short",
    day: "numeric"
  }) : s < E3s ? C7t(`${o}d`, n) : s < I3s ? C7t(`${Math.floor(s / E3s)}mo`, n) : C7t(`${Math.floor(s / I3s)}y`, n);
}
var C3s,
  T3s,
  CAn,
  E3s,
  I3s,
  Flu = W({
    "relative-time.js"() {
      "use strict";

      I(), C3s = 60, T3s = 3600, CAn = 86400, E3s = 30 * CAn, I3s = 365 * CAn;
    }
  });
import { jsx as Jov } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as eav } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as tav, useContext as nav } from "./react-runtime/react/esm-index-production.js";
function iav(e) {
  const t = eav(3),
    {
      value: n,
      children: i
    } = e;
  let r;
  return t[0] !== i || t[1] !== n ? (r = Jov(x3s.Provider, {
    value: n,
    children: i
  }), t[0] = i, t[1] = n, t[2] = r) : r = t[2], r;
}
function Blu() {
  return nav(x3s);
}
var x3s,
  A3s = W({
    "turn-feedback-context.js"() {
      "use strict";

      I(), x3s = tav(void 0);
    }
  });
function rav(e, t) {
  if (!t) return [...e];
  const n = [];
  let i;
  if (e[0]?.kind !== "timeBoundary") for (const r of e) {
    const s = jBi(r.sourceIds, t);
    if (s !== void 0) {
      n.push({
        kind: "timeBoundary",
        rowId: `time-boundary:${r.rowId}`,
        sourceIds: [],
        timestampMs: s
      });
      break;
    }
  }
  for (const r of e) {
    if (r.kind === "timeBoundary") {
      n.push(r), i = r.timestampMs;
      continue;
    }
    if (sav(r)) {
      const o = T7t(r.sourceIds, t);
      o !== void 0 && i !== void 0 && o - i > Hlu && n.push({
        kind: "timeBoundary",
        rowId: `time-boundary:${r.rowId}`,
        sourceIds: [],
        timestampMs: o
      }), n.push(r);
      const a = T7t(r.sourceIds, t);
      a !== void 0 && (i = a);
      continue;
    }
    n.push(r);
    const s = T7t(r.sourceIds, t);
    s !== void 0 && (i = s);
  }
  return n;
}
function sav(e) {
  return e.kind === "notification" || e.kind === "subscriptionEvents" || e.kind === "human" && !HX(e);
}
function jBi(e, t) {
  if (!t || e.length === 0) return;
  let n;
  for (const i of e) {
    const r = t.get(i)?.startMs;
    r !== void 0 && (n = n === void 0 ? r : Math.min(n, r));
  }
  return n;
}
function R3s(e, t, n) {
  const i = jBi(e, n),
    r = M3s(T7t(t, n), Ulu(e, n));
  if (i === void 0 || r === void 0) return;
  const s = r - i;
  return s > 0 ? s : void 0;
}
function oav(e, t, n) {
  const i = [{
    sourceIds: [],
    wakeMs: void 0
  }];
  for (const s of e) cav(s) ? i.push({
    sourceIds: [],
    wakeMs: T7t(s.sourceIds, n)
  }) : i[i.length - 1].sourceIds.push(...s.sourceIds);
  const r = [];
  for (let s = 0; s < i.length; s += 1) {
    const o = i[s],
      a = o.wakeMs ?? jBi(o.sourceIds, n),
      c = s === i.length - 1,
      l = c && t !== void 0 ? t : o.sourceIds,
      u = T7t(l, n),
      h = aav(Ulu(o.sourceIds, n), c ? void 0 : i[s + 1]?.wakeMs),
      p = M3s(u, h);
    a === void 0 || p === void 0 || p - a > 0 && r.push({
      startMs: a,
      endMs: p
    });
  }
  return r;
}
function VBi(e) {
  const t = e.filter(r => Number.isFinite(r.startMs) && Number.isFinite(r.endMs) && r.endMs >= r.startMs).sort((r, s) => r.startMs - s.startMs);
  let n = 0,
    i;
  for (const r of t) {
    const s = i === void 0 ? r.startMs : Math.max(r.startMs, i);
    r.endMs > s && (n += r.endMs - s), i = i === void 0 ? r.endMs : Math.max(i, r.endMs);
  }
  return n > 0 ? n : void 0;
}
function aav(e, t) {
  if (!(e === void 0 || t !== void 0 && e > t)) return e;
}
function M3s(e, t) {
  return e === void 0 ? t : t === void 0 ? e : Math.max(e, t);
}
function Ulu(e, t) {
  if (!t) return;
  let n;
  for (const i of e) n = M3s(n, t.get(i)?.completedAtMs);
  return n;
}
function $lu(e, t) {
  if (t) for (const n of e) {
    const i = t.get(n)?.routedModelLabel;
    if (i !== void 0 && i.length > 0) return i;
  }
}
function cav(e) {
  return e.kind === "subscriptionEvents" || gBi(e);
}
function T7t(e, t) {
  if (!t || e.length === 0) return;
  let n;
  for (const i of e) {
    const r = t.get(i)?.startMs;
    r !== void 0 && (n = n === void 0 ? r : Math.max(n, r));
  }
  return n;
}
function D3s(e) {
  const t = Math.ceil(e / 1e3);
  if (e < 1e3) return "1s";
  if (t < 60) return `${t}s`;
  if (t >= 3600) {
    const r = Math.floor(t / 3600),
      s = Math.floor(t % 3600 / 60);
    return s > 0 ? `${r}h ${s}m` : `${r}h`;
  }
  const n = Math.floor(t / 60),
    i = t % 60;
  return i > 0 ? `${n}m ${i}s` : `${n}m`;
}
var Hlu,
  TAn = W({
    "turn-work-timing.js"() {
      "use strict";

      I(), Lde(), Hlu = 3600 * 1e3;
    }
  });
import { jsx as lav } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as uav } from "./react-runtime/react/esm-compiler-runtime-production.js";
function EAn(e) {
  const t = uav(7);
  let n, i;
  t[0] !== e ? ({
    pressed: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const r = n ? "secondary" : "ghost";
  let s;
  return t[3] !== n || t[4] !== i || t[5] !== r ? (s = lav(SUt, {
    ...i,
    pressed: n,
    variant: r
  }), t[3] = n, t[4] = i, t[5] = r, t[6] = s) : s = t[6], s;
}
var P3s = W({
  "PriorityToggleIconButton.js"() {
    "use strict";

    I(), kUt();
  }
});
import { c as dav } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Wlu, useEffect as hav } from "./react-runtime/react/esm-index-production.js";
function bJe() {
  const e = dav(5),
    t = Wlu(!0),
    n = Wlu(void 0);
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = () => {
    n.current !== void 0 && (clearTimeout(n.current), n.current = void 0);
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = (u, h) => {
    t.current && (r(), n.current = setTimeout(() => {
      n.current = void 0, u();
    }, h));
  }, e[1] = s) : s = e[1];
  const o = s;
  let a, c;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = () => (t.current = !0, () => {
    t.current = !1, r();
  }), c = [r], e[2] = a, e[3] = c) : (a = e[2], c = e[3]), hav(a, c);
  let l;
  return e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    cancel: r,
    schedule: o
  }, e[4] = l) : l = e[4], l;
}
var IAn = W({
  "use-timeout.js"() {
    "use strict";

    I();
  }
});
import { c as pav } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as mav } from "./react-runtime/react/esm-index-production.js";
function L3s(e) {
  const t = pav(8);
  let n;
  t[0] !== e ? (n = e === void 0 ? {} : e, t[0] = e, t[1] = n) : n = t[1];
  const {
      durationMs: i
    } = n,
    r = i === void 0 ? Glu : i,
    [s, o] = mav(!1),
    {
      schedule: a
    } = bJe();
  let c;
  t[2] !== r || t[3] !== a ? (c = () => {
    o(!0), a(() => {
      o(!1);
    }, r);
  }, t[2] = r, t[3] = a, t[4] = c) : c = t[4];
  const l = c;
  let u;
  return t[5] !== s || t[6] !== l ? (u = [s, l], t[5] = s, t[6] = l, t[7] = u) : u = t[7], u;
}
var Glu,
  jlu = W({
    "use-success-indicator.js"() {
      "use strict";

      I(), IAn(), Glu = 2e3;
    }
  });
import { jsxs as yJe, Fragment as Vlu, jsx as qS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as SJe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as N3s, useEffect as gav } from "./react-runtime/react/esm-index-production.js";
function qlu(e) {
  return Olu(new Date(e), Zlu);
}
function fav(e) {
  return Qlu.format(new Date(e)).replace(/\u202f/g, " ");
}
function vav(e) {
  return e === void 0 || e <= 0 ? void 0 : `Worked for ${D3s(e)}`;
}
function _av(e) {
  const t = SJe(36),
    {
      row: n
    } = e,
    {
      getTurnActions: i
    } = HE(),
    r = Blu();
  if (!i) return null;
  let s, o, a;
  t[0] !== i || t[1] !== n.continuationHumanBubbleIds || t[2] !== n.finalBubbleId || t[3] !== n.humanBubbleId || t[4] !== n.isLastTurn || t[5] !== n.turnBubbleIds || t[6] !== n.workDurationMs ? (s = i({
    humanBubbleId: n.humanBubbleId,
    continuationHumanBubbleIds: n.continuationHumanBubbleIds,
    finalBubbleId: n.finalBubbleId,
    turnBubbleIds: n.turnBubbleIds,
    isLastTurn: n.isLastTurn,
    workDurationMs: n.workDurationMs
  }), o = s.moreSections.filter(bav), a = s.timestampTitle ?? (s.timestampMs === void 0 ? void 0 : fav(s.timestampMs)), t[0] = i, t[1] = n.continuationHumanBubbleIds, t[2] = n.finalBubbleId, t[3] = n.humanBubbleId, t[4] = n.isLastTurn, t[5] = n.turnBubbleIds, t[6] = n.workDurationMs, t[7] = s, t[8] = o, t[9] = a) : (s = t[7], o = t[8], a = t[9]);
  const c = a;
  let l;
  t[10] !== s.timestampSubtitle || t[11] !== n.workDurationMs ? (l = s.timestampSubtitle ?? vav(n.workDurationMs), t[10] = s.timestampSubtitle, t[11] = n.workDurationMs, t[12] = l) : l = t[12];
  const u = l,
    h = c !== void 0 && (s.timestampMs !== void 0 || s.timestampLabel !== void 0),
    p = r?.promptLabel !== void 0 ? r : void 0,
    g = p === void 0 ? r : void 0,
    v = s.copyMessage !== void 0 || s.replyToTurn !== void 0 || s.forkChat !== void 0 || g !== void 0 || o.length > 0 || h;
  if (!v && r === void 0) return null;
  let b;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (b = qr({
    rootClass: "agent-transcript-turn-actions",
    stylexStyles: [kJe.bar]
  }), t[13] = b) : b = t[13];
  let y;
  t[14] !== v || t[15] !== p ? (y = p ? yJe(Vlu, {
    children: [qS($s, {
      ...qr({
        rootClass: "agent-transcript-turn-actions-feedback-ask-label",
        stylexStyles: [kJe.feedbackAskLabel]
      }),
      color: "tertiary",
      size: "md",
      children: p.promptLabel
    }), qS(N4t, {
      delay: xAn,
      children: qS("div", {
        ...qr({
          rootClass: "agent-transcript-turn-actions-feedback-ask-buttons",
          stylexStyles: [kJe.feedbackAskButtons]
        }),
        children: qS(O3s, {
          feedback: p
        })
      })
    }), v ? qS("div", {
      "aria-hidden": !0,
      ...qr({
        rootClass: "agent-transcript-turn-actions-feedback-ask-divider",
        stylexStyles: [kJe.feedbackAskDivider]
      })
    }) : null]
  }) : null, t[14] = v, t[15] = p, t[16] = y) : y = t[16];
  let w;
  t[17] !== s.copyMessage || t[18] !== s.forkChat || t[19] !== s.replyToTurn || t[20] !== s.timestampLabel || t[21] !== s.timestampMs || t[22] !== h || t[23] !== v || t[24] !== g || t[25] !== o || t[26] !== n.isLastTurn || t[27] !== u || t[28] !== c ? (w = v ? yJe("div", {
    ...qr({
      rootClass: "agent-transcript-turn-actions-trailing",
      stylexStyles: [kJe.trailingActions]
    }),
    children: [yJe(N4t, {
      delay: xAn,
      children: [g ? qS(O3s, {
        feedback: g
      }) : null, s.copyMessage ? qS(Klu, {
        moreSections: o,
        onCopyMessage: s.copyMessage
      }) : null, s.forkChat ? qS(Cav, {
        onForkChat: s.forkChat
      }) : null, s.replyToTurn ? qS(Ylu, {
        icon: "arrow-bend-up-left",
        onReply: s.replyToTurn
      }) : null]
    }), h ? qS(Tav, {
      alwaysVisible: n.isLastTurn,
      timestampLabel: s.timestampLabel,
      timestampMs: s.timestampMs,
      timestampSubtitle: u,
      timestampTitle: c
    }) : null]
  }) : null, t[17] = s.copyMessage, t[18] = s.forkChat, t[19] = s.replyToTurn, t[20] = s.timestampLabel, t[21] = s.timestampMs, t[22] = h, t[23] = v, t[24] = g, t[25] = o, t[26] = n.isLastTurn, t[27] = u, t[28] = c, t[29] = w) : w = t[29];
  let E;
  t[30] !== y || t[31] !== w ? (E = yJe(LI, {
    iconButtonIconSize: 13,
    iconButtonSize: "md",
    children: [y, w]
  }), t[30] = y, t[31] = w, t[32] = E) : E = t[32];
  let x;
  return t[33] !== b || t[34] !== E ? (x = qS("div", {
    ...b,
    children: E
  }), t[33] = b, t[34] = E, t[35] = x) : x = t[35], x;
}
function bav(e) {
  return e.items.length > 0;
}
function O3s(e) {
  const t = SJe(35),
    {
      feedback: n,
      thumbsUpTooltipTitle: i,
      thumbsDownTooltipTitle: r
    } = e,
    s = i === void 0 ? "Good Response" : i,
    o = r === void 0 ? "Bad Response" : r;
  if (n.control === "menu") {
    let x;
    t[0] === Symbol.for("react.memo_cache_sentinel") ? (x = qS(cy, {
      title: "Rate Response"
    }), t[0] = x) : x = t[0];
    const A = n.selectedSentiment === null ? "outline" : "filled";
    let M;
    t[1] !== A ? (M = qS(Pi.Trigger, {
      children: qS(Zh, {
        content: x,
        children: qS(rp, {
          "aria-label": "Rate response",
          icon: "thumbs-up-down",
          iconVariant: A,
          tone: "tertiary"
        })
      })
    }), t[1] = A, t[2] = M) : M = t[2];
    let D;
    t[3] !== n || t[4] !== o || t[5] !== s ? (D = qS(Pi.Content, {
      "aria-label": "Response feedback",
      width: "max-content",
      children: qS(zlu, {
        feedback: n,
        thumbsDownLabel: o,
        thumbsUpLabel: s
      })
    }), t[3] = n, t[4] = o, t[5] = s, t[6] = D) : D = t[6];
    let L;
    return t[7] !== M || t[8] !== D ? (L = yJe(Pi, {
      children: [M, D]
    }), t[7] = M, t[8] = D, t[9] = L) : L = t[9], L;
  }
  let a;
  t[10] !== s ? (a = qS(cy, {
    title: s
  }), t[10] = s, t[11] = a) : a = t[11];
  const c = n.selectedSentiment === "up" ? "filled" : "outline";
  let l;
  t[12] !== n ? (l = () => {
    n.onSentiment("up");
  }, t[12] = n, t[13] = l) : l = t[13];
  const u = n.selectedSentiment === "up";
  let h;
  t[14] !== c || t[15] !== l || t[16] !== u ? (h = qS(EAn, {
    "aria-label": "Thumbs up",
    "data-sentiment": "up",
    icon: "thumbs-up",
    iconVariant: c,
    onClick: Sav,
    onPressedChange: l,
    pressed: u,
    tone: "tertiary"
  }), t[14] = c, t[15] = l, t[16] = u, t[17] = h) : h = t[17];
  let p;
  t[18] !== a || t[19] !== h ? (p = qS(Zh, {
    content: a,
    children: h
  }), t[18] = a, t[19] = h, t[20] = p) : p = t[20];
  let g;
  t[21] !== o ? (g = qS(cy, {
    title: o
  }), t[21] = o, t[22] = g) : g = t[22];
  const f = n.selectedSentiment === "down" ? "filled" : "outline";
  let v;
  t[23] !== n ? (v = () => {
    n.onSentiment("down");
  }, t[23] = n, t[24] = v) : v = t[24];
  const b = n.selectedSentiment === "down";
  let y;
  t[25] !== f || t[26] !== v || t[27] !== b ? (y = qS(EAn, {
    "aria-label": "Thumbs down",
    "data-sentiment": "down",
    icon: "thumbs-down",
    iconVariant: f,
    onClick: yav,
    onPressedChange: v,
    pressed: b,
    tone: "tertiary"
  }), t[25] = f, t[26] = v, t[27] = b, t[28] = y) : y = t[28];
  let w;
  t[29] !== y || t[30] !== g ? (w = qS(Zh, {
    content: g,
    children: y
  }), t[29] = y, t[30] = g, t[31] = w) : w = t[31];
  let E;
  return t[32] !== w || t[33] !== p ? (E = yJe(Vlu, {
    children: [p, w]
  }), t[32] = w, t[33] = p, t[34] = E) : E = t[34], E;
}
function yav(e) {
  e.preventDefault(), e.stopPropagation();
}
function Sav(e) {
  e.preventDefault(), e.stopPropagation();
}
function zlu(e) {
  const t = SJe(13),
    {
      feedback: n,
      thumbsUpLabel: i,
      thumbsDownLabel: r
    } = e,
    s = i === void 0 ? "Good Response" : i,
    o = r === void 0 ? "Bad Response" : r;
  let a;
  t[0] !== n ? (a = f => {
    (f === "up" || f === "down") && n.onSentiment(f);
  }, t[0] = n, t[1] = a) : a = t[1];
  const c = n.selectedSentiment ?? "";
  let l;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = qS(ki, {
    name: "thumbs-up"
  }), t[2] = l) : l = t[2];
  let u;
  t[3] !== s ? (u = qS(Pi.RadioItem, {
    closeOnSelect: !0,
    leading: l,
    value: "up",
    children: s
  }), t[3] = s, t[4] = u) : u = t[4];
  let h;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (h = qS(ki, {
    name: "thumbs-down"
  }), t[5] = h) : h = t[5];
  let p;
  t[6] !== o ? (p = qS(Pi.RadioItem, {
    closeOnSelect: !0,
    leading: h,
    value: "down",
    children: o
  }), t[6] = o, t[7] = p) : p = t[7];
  let g;
  return t[8] !== a || t[9] !== c || t[10] !== u || t[11] !== p ? (g = yJe(Pi.RadioGroup, {
    "aria-label": "Response feedback",
    onValueChange: a,
    value: c,
    children: [u, p]
  }), t[8] = a, t[9] = c, t[10] = u, t[11] = p, t[12] = g) : g = t[12], g;
}
function Klu(e) {
  const t = SJe(20),
    {
      moreSections: n,
      onCopyMessage: i
    } = e,
    [r, s] = L3s(),
    [o, a] = N3s(null),
    c = n.length > 0;
  let l;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = qS(cy, {
    title: "Copy Message"
  }), t[0] = l) : l = t[0];
  const u = r ? "Copied" : "Copy message";
  let h;
  t[1] !== i || t[2] !== s ? (h = E => {
    E && (s(), i());
  }, t[1] = i, t[2] = s, t[3] = h) : h = t[3];
  let p;
  t[4] !== c ? (p = c ? E => {
    E.preventDefault(), E.stopPropagation(), a({
      x: E.clientX,
      y: E.clientY
    });
  } : void 0, t[4] = c, t[5] = p) : p = t[5];
  let g;
  t[6] !== r || t[7] !== u || t[8] !== h || t[9] !== p ? (g = qS(Zh, {
    content: l,
    children: qS(SUt, {
      "aria-label": u,
      tone: "tertiary",
      icon: "copy",
      onClick: wav,
      onPressedChange: h,
      pressed: r,
      pressedIcon: "check",
      onContextMenu: p
    })
  }), t[6] = r, t[7] = u, t[8] = h, t[9] = p, t[10] = g) : g = t[10];
  const f = g;
  if (!c) return f;
  let v;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (v = E => {
    E || a(null);
  }, t[11] = v) : v = t[11];
  let b;
  t[12] !== n ? (b = n.map(kav), t[12] = n, t[13] = b) : b = t[13];
  let y;
  t[14] !== b ? (y = qS(LX.Content, {
    "aria-label": "Turn actions",
    maxHeight: 180,
    width: "max-content",
    children: b
  }), t[14] = b, t[15] = y) : y = t[15];
  let w;
  return t[16] !== f || t[17] !== o || t[18] !== y ? (w = yJe(LX, {
    onOpenChange: v,
    open: o,
    children: [f, y]
  }), t[16] = f, t[17] = o, t[18] = y, t[19] = w) : w = t[19], w;
}
function kav(e) {
  return qS(Eav, {
    section: e
  }, e.id);
}
function wav(e) {
  e.preventDefault(), e.stopPropagation();
}
function Ylu(e) {
  const t = SJe(7),
    {
      onReply: n,
      icon: i,
      size: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = qS(cy, {
    title: "Reply"
  }), t[0] = s) : s = t[0];
  let o;
  t[1] !== n ? (o = c => {
    c.preventDefault(), c.stopPropagation(), n();
  }, t[1] = n, t[2] = o) : o = t[2];
  let a;
  return t[3] !== i || t[4] !== r || t[5] !== o ? (a = qS(Zh, {
    content: s,
    children: qS(rp, {
      "aria-label": "Reply",
      tone: "tertiary",
      icon: i,
      onClick: o,
      size: r
    })
  }), t[3] = i, t[4] = r, t[5] = o, t[6] = a) : a = t[6], a;
}
function Cav(e) {
  const t = SJe(10),
    {
      onForkChat: n
    } = e,
    [i, r] = N3s(!1);
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = qS(cy, {
    title: "Fork Chat"
  }), t[0] = s) : s = t[0];
  const o = i ? "Forking chat" : "Fork chat";
  let a;
  t[1] !== i ? (a = i ? qS(xx, {
    "aria-hidden": !0,
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : "split", t[1] = i, t[2] = a) : a = t[2];
  let c;
  t[3] !== i || t[4] !== n ? (c = u => {
    if (u.preventDefault(), u.stopPropagation(), i) return;
    const h = n();
    h instanceof Promise && (r(!0), h.finally(() => r(!1)));
  }, t[3] = i, t[4] = n, t[5] = c) : c = t[5];
  let l;
  return t[6] !== o || t[7] !== a || t[8] !== c ? (l = qS(Zh, {
    content: s,
    children: qS(rp, {
      "aria-label": o,
      tone: "tertiary",
      icon: a,
      onClick: c
    })
  }), t[6] = o, t[7] = a, t[8] = c, t[9] = l) : l = t[9], l;
}
function Tav(e) {
  const t = SJe(19),
    {
      alwaysVisible: n,
      timestampLabel: i,
      timestampMs: r,
      timestampSubtitle: s,
      timestampTitle: o
    } = e;
  let a;
  t[0] !== i || t[1] !== r ? (a = () => r !== void 0 ? qlu(r) : i ?? "", t[0] = i, t[1] = r, t[2] = a) : a = t[2];
  const [c, l] = N3s(a);
  let u, h;
  t[3] !== i || t[4] !== r ? (u = () => {
    if (r === void 0) {
      l(i ?? "");
      return;
    }
    const E = () => l(qlu(r));
    E();
    const x = window.setInterval(E, Xlu);
    return () => window.clearInterval(x);
  }, h = [r, i], t[3] = i, t[4] = r, t[5] = u, t[6] = h) : (u = t[5], h = t[6]), gav(u, h);
  const p = r !== void 0 ? c : i ?? c;
  if (!p || !o) return null;
  const g = s ? `Message sent ${o}. ${s}` : `Message sent ${o}`;
  let f;
  t[7] !== s || t[8] !== o ? (f = qS(cy, {
    subtitle: s,
    title: o
  }), t[7] = s, t[8] = o, t[9] = f) : f = t[9];
  const v = n ? null : kJe.timestampReveal;
  let b;
  t[10] !== v ? (b = qr({
    rootClass: "agent-transcript-turn-actions-timestamp",
    stylexStyles: [kJe.timestamp, v]
  }), t[10] = v, t[11] = b) : b = t[11];
  let y;
  t[12] !== g || t[13] !== p || t[14] !== b ? (y = qS($s, {
    ...b,
    "aria-label": g,
    color: "tertiary",
    size: "md",
    children: p
  }), t[12] = g, t[13] = p, t[14] = b, t[15] = y) : y = t[15];
  let w;
  return t[16] !== f || t[17] !== y ? (w = qS(Zh, {
    content: f,
    offset: 0,
    openDelay: 0,
    children: y
  }), t[16] = f, t[17] = y, t[18] = w) : w = t[18], w;
}
function Eav(e) {
  const t = SJe(5),
    {
      section: n
    } = e,
    i = n.title;
  let r;
  t[0] !== n.items ? (r = n.items.map(Iav), t[0] = n.items, t[1] = r) : r = t[1];
  let s;
  return t[2] !== n.title || t[3] !== r ? (s = qS(LX.Section, {
    title: i,
    children: r
  }), t[2] = n.title, t[3] = r, t[4] = s) : s = t[4], s;
}
function Iav(e) {
  return qS(LX.Item, {
    disabled: e.disabled,
    leading: e.icon ? qS(ki, {
      name: e.icon
    }) : void 0,
    onSelect: e.onSelect,
    children: e.label
  }, e.id);
}
var xAn,
  Xlu,
  Zlu,
  Qlu,
  kJe,
  F3s = W({
    "AgentTranscriptTurnActions.js"() {
      "use strict";

      I(), Flu(), yN(), A3s(), TAn(), yh(), mw(), O4t(), xM(), C2(), $$(), pF(), P3s(), ip(), jlu(), kUt(), QLs(), uAn(), xAn = 450, Xlu = 6e4, Zlu = {
        includeAgo: !0,
        nowLabel: "Just now"
      }, Qlu = new Intl.DateTimeFormat(void 0, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: !0
      }), kJe = {
        bar: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          k7Eaqz: "ui-euugli",
          kOIVth: "ui-11twubx",
          "--turn-actions-timestamp-opacity": "ui-11y6kxe",
          $$css: !0
        },
        feedbackAskLabel: {
          khDVqt: "ui-uxw1ft",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          kfSwDN: "ui-87ps6o",
          kwRFfy: "ui-1tlft3r",
          k7Eaqz: "ui-euugli",
          kLWn49: "ui-o5v014",
          $$css: !0
        },
        feedbackAskButtons: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          kOIVth: "ui-11twubx",
          $$css: !0
        },
        feedbackAskDivider: {
          kSGwAc: "ui-kh2ocl",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-1i1rx1s",
          kUOVxO: "ui-a46pd",
          kqGvvJ: "ui-3kytfb",
          kWkggS: "ui-1m4ooaa",
          $$css: !0
        },
        trailingActions: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          k7Eaqz: "ui-euugli",
          kOIVth: "ui-137clkk",
          $$css: !0
        },
        timestamp: {
          kZCmMZ: "ui-v853mj",
          kLWn49: "ui-o5v014",
          kkrTdU: "ui-1ypdohk",
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        timestampReveal: {
          kSiTet: "ui-11zwm6h",
          $$css: !0
        }
      };
    }
  });
import { jsx as bq, jsxs as qBi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xav } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Aav, Fragment as Rav } from "./react-runtime/react/esm-index-production.js";