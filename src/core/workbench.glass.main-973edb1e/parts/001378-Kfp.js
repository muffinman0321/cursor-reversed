function Kfp(t) {
  const {
      itemsKey: e,
      triggerWidth: n,
      alwaysReserveTrigger: i = !1
    } = t,
    r = Pjr(null),
    s = Pjr(null),
    o = Pjr(n);
  o.current = n;
  const a = Pjr(i);
  a.current = i;
  const [l, c] = sSS({
    key: e,
    visibleCount: Number.POSITIVE_INFINITY
  });
  return l.key !== e && c({
    key: e,
    visibleCount: Number.POSITIVE_INFINITY
  }), oSS(() => {
    const u = r.current;
    if (!u) return;
    const d = u.parentElement ?? u;
    if (s.current?.key !== e) {
      const g = Array.from(u.querySelectorAll(":scope > [data-measure]"));
      if (g.length === 0) return;
      const _ = getComputedStyle(u);
      s.current = {
        key: e,
        items: g.map(b => b.offsetWidth),
        gap: parseFloat(_.gap) || 0
      };
    }
    const h = () => {
      const g = s.current;
      if (!g) return;
      const _ = aSS({
        availableWidth: d.clientWidth,
        itemWidths: g.items,
        gap: g.gap,
        triggerWidth: o.current,
        alwaysReserveTrigger: a.current
      });
      c(b => b.visibleCount === _ ? b : {
        ...b,
        visibleCount: _
      });
    };
    if (h(), typeof ResizeObserver > "u") return;
    let p;
    const f = new ResizeObserver(() => {
      p !== void 0 && cancelAnimationFrame(p), p = requestAnimationFrame(() => {
        p = void 0, h();
      });
    });
    return f.observe(d), () => {
      f.disconnect(), p !== void 0 && cancelAnimationFrame(p);
    };
  }, [e]), {
    containerRef: r,
    visibleCount: l.visibleCount
  };
}
var Yfp = L({
  "useTrailingCollapsibleOverflow.js"() {
    "use strict";

    E();
  }
});
function J0n(t, e) {
  return e ? `${t} ago` : t;
}
function ewn(t, {
  includeSeconds: e = !1,
  includeAgo: n = !1,
  longDateAfterDays: i,
  nowLabel: r = "now"
} = {}) {
  if (typeof t == "string") return t;
  const s = Math.max(0, Math.floor((Date.now() - t.getTime()) / 1e3));
  if (s < dAa) return e ? J0n(`${s}s`, n) : r;
  if (s < hAa) return J0n(`${Math.floor(s / dAa)}m`, n);
  if (s < D_i) return J0n(`${Math.floor(s / hAa)}h`, n);
  const o = Math.floor(s / D_i);
  return i !== void 0 && o >= i ? t.toLocaleDateString([], {
    month: "short",
    day: "numeric"
  }) : s < pAa ? J0n(`${o}d`, n) : s < mAa ? J0n(`${Math.floor(s / pAa)}mo`, n) : J0n(`${Math.floor(s / mAa)}y`, n);
}
var dAa,
  hAa,
  D_i,
  pAa,
  mAa,
  Xfp = L({
    "relative-time.js"() {
      "use strict";

      E(), dAa = 60, hAa = 3600, D_i = 86400, pAa = 30 * D_i, mAa = 365 * D_i;
    }
  });
import { jsx as lSS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cSS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as uSS, useContext as dSS } from "./react-runtime/react/esm-index-production.js";
function Qfp(t) {
  const e = cSS(3),
    {
      value: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = lSS(gAa.Provider, {
    value: n,
    children: i
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function fAa() {
  return dSS(gAa);
}
var gAa,
  vAa = L({
    "turn-feedback-context.js"() {
      "use strict";

      E(), gAa = uSS(void 0);
    }
  });
function hSS(t, e) {
  if (!e) return [...t];
  const n = [];
  let i;
  if (t[0]?.kind !== "timeBoundary") for (const r of t) {
    const s = Mjr(r.sourceIds, e);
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
  for (const r of t) {
    if (r.kind === "timeBoundary") {
      n.push(r), i = r.timestampMs;
      continue;
    }
    if (pSS(r)) {
      const o = twn(r.sourceIds, e);
      o !== void 0 && i !== void 0 && o - i > egp && n.push({
        kind: "timeBoundary",
        rowId: `time-boundary:${r.rowId}`,
        sourceIds: [],
        timestampMs: o
      }), n.push(r);
      const a = twn(r.sourceIds, e);
      a !== void 0 && (i = a);
      continue;
    }
    n.push(r);
    const s = twn(r.sourceIds, e);
    s !== void 0 && (i = s);
  }
  return n;
}
function pSS(t) {
  return t.kind === "notification" || t.kind === "subscriptionEvents" || t.kind === "human" && !Dne(t);
}
function Mjr(t, e) {
  if (!e || t.length === 0) return;
  let n;
  for (const i of t) {
    const r = e.get(i)?.startMs;
    r !== void 0 && (n = n === void 0 ? r : Math.min(n, r));
  }
  return n;
}
function Djr(t, e, n) {
  const i = Mjr(t, n),
    r = _Aa(twn(e, n), Zfp(t, n));
  if (i === void 0 || r === void 0) return;
  const s = r - i;
  return s > 0 ? s : void 0;
}
function mSS(t, e, n) {
  const i = [{
    sourceIds: [],
    wakeMs: void 0
  }];
  for (const s of t) gSS(s) ? i.push({
    sourceIds: [],
    wakeMs: twn(s.sourceIds, n)
  }) : i[i.length - 1].sourceIds.push(...s.sourceIds);
  const r = [];
  for (let s = 0; s < i.length; s += 1) {
    const o = i[s],
      a = o.wakeMs ?? Mjr(o.sourceIds, n),
      l = s === i.length - 1,
      c = l && e !== void 0 ? e : o.sourceIds,
      u = twn(c, n),
      d = fSS(Zfp(o.sourceIds, n), l ? void 0 : i[s + 1]?.wakeMs),
      h = _Aa(u, d);
    a === void 0 || h === void 0 || h - a > 0 && r.push({
      startMs: a,
      endMs: h
    });
  }
  return r;
}
function N_i(t) {
  const e = t.filter(r => Number.isFinite(r.startMs) && Number.isFinite(r.endMs) && r.endMs >= r.startMs).sort((r, s) => r.startMs - s.startMs);
  let n = 0,
    i;
  for (const r of e) {
    const s = i === void 0 ? r.startMs : Math.max(r.startMs, i);
    r.endMs > s && (n += r.endMs - s), i = i === void 0 ? r.endMs : Math.max(i, r.endMs);
  }
  return n > 0 ? n : void 0;
}
function fSS(t, e) {
  if (!(t === void 0 || e !== void 0 && t > e)) return t;
}
function _Aa(t, e) {
  return t === void 0 ? e : e === void 0 ? t : Math.max(t, e);
}
function Zfp(t, e) {
  if (!e) return;
  let n;
  for (const i of t) n = _Aa(n, e.get(i)?.completedAtMs);
  return n;
}
function Jfp(t, e) {
  if (e) for (const n of t) {
    const i = e.get(n)?.routedModelLabel;
    if (i !== void 0 && i.length > 0) return i;
  }
}
function gSS(t) {
  return t.kind === "subscriptionEvents" || XUr(t);
}
function twn(t, e) {
  if (!e || t.length === 0) return;
  let n;
  for (const i of t) {
    const r = e.get(i)?.startMs;
    r !== void 0 && (n = n === void 0 ? r : Math.max(n, r));
  }
  return n;
}
function bAa(t) {
  const e = Math.ceil(t / 1e3);
  if (t < 1e3) return "1s";
  if (e < 60) return `${e}s`;
  if (e >= 3600) {
    const r = Math.floor(e / 3600),
      s = Math.floor(e % 3600 / 60);
    return s > 0 ? `${r}h ${s}m` : `${r}h`;
  }
  const n = Math.floor(e / 60),
    i = e % 60;
  return i > 0 ? `${n}m ${i}s` : `${n}m`;
}
var egp,
  L_i = L({
    "turn-work-timing.js"() {
      "use strict";

      E(), kwe(), egp = 3600 * 1e3;
    }
  });
import { jsx as vSS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _SS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function D_e(t) {
  const e = _SS(7);
  let n, i;
  e[0] !== t ? ({
    pressed: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = n ? "secondary" : "ghost";
  let s;
  return e[3] !== n || e[4] !== i || e[5] !== r ? (s = vSS(s2e, {
    ...i,
    pressed: n,
    variant: r
  }), e[3] = n, e[4] = i, e[5] = r, e[6] = s) : s = e[6], s;
}
var Njr = L({
  "PriorityToggleIconButton.js"() {
    "use strict";

    E(), qjt();
  }
});
import { c as bSS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as tgp, useEffect as ySS } from "./react-runtime/react/esm-index-production.js";
function Q8() {
  const t = bSS(5),
    e = tgp(!0),
    n = tgp(void 0);
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = () => {
    n.current !== void 0 && (clearTimeout(n.current), n.current = void 0);
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = (u, d) => {
    e.current && (r(), n.current = setTimeout(() => {
      n.current = void 0, u();
    }, d));
  }, t[1] = s) : s = t[1];
  const o = s;
  let a, l;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (a = () => (e.current = !0, () => {
    e.current = !1, r();
  }), l = [r], t[2] = a, t[3] = l) : (a = t[2], l = t[3]), ySS(a, l);
  let c;
  return t[4] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    cancel: r,
    schedule: o
  }, t[4] = c) : c = t[4], c;
}
var O_i = L({
  "use-timeout.js"() {
    "use strict";

    E();
  }
});
import { c as SSS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as kSS } from "./react-runtime/react/esm-index-production.js";
function nwn(t) {
  const e = SSS(8);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  const {
      durationMs: i
    } = n,
    r = i === void 0 ? ngp : i,
    [s, o] = kSS(!1),
    {
      schedule: a
    } = Q8();
  let l;
  e[2] !== r || e[3] !== a ? (l = () => {
    o(!0), a(() => {
      o(!1);
    }, r);
  }, e[2] = r, e[3] = a, e[4] = l) : l = e[4];
  const c = l;
  let u;
  return e[5] !== s || e[6] !== c ? (u = [s, c], e[5] = s, e[6] = c, e[7] = u) : u = e[7], u;
}
var ngp,
  igp = L({
    "use-success-indicator.js"() {
      "use strict";

      E(), O_i(), ngp = 2e3;
    }
  });
import { jsxs as W0t, Fragment as rgp, jsx as Cw } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as G0t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as yAa, useEffect as wSS } from "./react-runtime/react/esm-index-production.js";
function sgp(t) {
  return ewn(new Date(t), ugp);
}
function TSS(t) {
  return dgp.format(new Date(t)).replace(/\u202f/g, " ");
}
function ESS(t) {
  return t === void 0 || t <= 0 ? void 0 : `Worked for ${bAa(t)}`;
}
function ogp(t) {
  const e = G0t(36),
    {
      row: n
    } = t,
    {
      getTurnActions: i
    } = VI(),
    r = fAa();
  if (!i) return null;
  let s, o, a;
  e[0] !== i || e[1] !== n.continuationHumanBubbleIds || e[2] !== n.finalBubbleId || e[3] !== n.humanBubbleId || e[4] !== n.isLastTurn || e[5] !== n.turnBubbleIds || e[6] !== n.workDurationMs ? (s = i({
    humanBubbleId: n.humanBubbleId,
    continuationHumanBubbleIds: n.continuationHumanBubbleIds,
    finalBubbleId: n.finalBubbleId,
    turnBubbleIds: n.turnBubbleIds,
    isLastTurn: n.isLastTurn,
    workDurationMs: n.workDurationMs
  }), o = s.moreSections.filter(ISS), a = s.timestampTitle ?? (s.timestampMs === void 0 ? void 0 : TSS(s.timestampMs)), e[0] = i, e[1] = n.continuationHumanBubbleIds, e[2] = n.finalBubbleId, e[3] = n.humanBubbleId, e[4] = n.isLastTurn, e[5] = n.turnBubbleIds, e[6] = n.workDurationMs, e[7] = s, e[8] = o, e[9] = a) : (s = e[7], o = e[8], a = e[9]);
  const l = a;
  let c;
  e[10] !== s.timestampSubtitle || e[11] !== n.workDurationMs ? (c = s.timestampSubtitle ?? ESS(n.workDurationMs), e[10] = s.timestampSubtitle, e[11] = n.workDurationMs, e[12] = c) : c = e[12];
  const u = c,
    d = l !== void 0 && (s.timestampMs !== void 0 || s.timestampLabel !== void 0),
    h = r?.promptLabel !== void 0 ? r : void 0,
    p = h === void 0 ? r : void 0,
    g = s.copyMessage !== void 0 || s.replyToTurn !== void 0 || s.forkChat !== void 0 || p !== void 0 || o.length > 0 || d;
  if (!g && r === void 0) return null;
  let _;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (_ = yr({
    rootClass: "agent-transcript-turn-actions",
    stylexStyles: [q0t.bar]
  }), e[13] = _) : _ = e[13];
  let b;
  e[14] !== g || e[15] !== h ? (b = h ? W0t(rgp, {
    children: [Cw(Jt, {
      ...yr({
        rootClass: "agent-transcript-turn-actions-feedback-ask-label",
        stylexStyles: [q0t.feedbackAskLabel]
      }),
      color: "tertiary",
      size: "md",
      children: h.promptLabel
    }), Cw(bne, {
      delay: iwn,
      children: Cw("div", {
        ...yr({
          rootClass: "agent-transcript-turn-actions-feedback-ask-buttons",
          stylexStyles: [q0t.feedbackAskButtons]
        }),
        children: Cw(Ljr, {
          feedback: h
        })
      })
    }), g ? Cw("div", {
      "aria-hidden": !0,
      ...yr({
        rootClass: "agent-transcript-turn-actions-feedback-ask-divider",
        stylexStyles: [q0t.feedbackAskDivider]
      })
    }) : null]
  }) : null, e[14] = g, e[15] = h, e[16] = b) : b = e[16];
  let y;
  e[17] !== s.copyMessage || e[18] !== s.forkChat || e[19] !== s.replyToTurn || e[20] !== s.timestampLabel || e[21] !== s.timestampMs || e[22] !== d || e[23] !== g || e[24] !== p || e[25] !== o || e[26] !== n.isLastTurn || e[27] !== u || e[28] !== l ? (y = g ? W0t("div", {
    ...yr({
      rootClass: "agent-transcript-turn-actions-trailing",
      stylexStyles: [q0t.trailingActions]
    }),
    children: [W0t(bne, {
      delay: iwn,
      children: [p ? Cw(Ljr, {
        feedback: p
      }) : null, s.copyMessage ? Cw(kAa, {
        moreSections: o,
        onCopyMessage: s.copyMessage
      }) : null, s.forkChat ? Cw(agp, {
        onForkChat: s.forkChat
      }) : null, s.replyToTurn ? Cw(wAa, {
        icon: "arrow-bend-up-left",
        onReply: s.replyToTurn
      }) : null]
    }), d ? Cw(lgp, {
      alwaysVisible: n.isLastTurn,
      timestampLabel: s.timestampLabel,
      timestampMs: s.timestampMs,
      timestampSubtitle: u,
      timestampTitle: l
    }) : null]
  }) : null, e[17] = s.copyMessage, e[18] = s.forkChat, e[19] = s.replyToTurn, e[20] = s.timestampLabel, e[21] = s.timestampMs, e[22] = d, e[23] = g, e[24] = p, e[25] = o, e[26] = n.isLastTurn, e[27] = u, e[28] = l, e[29] = y) : y = e[29];
  let S;
  e[30] !== b || e[31] !== y ? (S = W0t(yw, {
    iconButtonIconSize: 13,
    iconButtonSize: "md",
    children: [b, y]
  }), e[30] = b, e[31] = y, e[32] = S) : S = e[32];
  let k;
  return e[33] !== _ || e[34] !== S ? (k = Cw("div", {
    ..._,
    children: S
  }), e[33] = _, e[34] = S, e[35] = k) : k = e[35], k;
}
function ISS(t) {
  return t.items.length > 0;
}
function Ljr(t) {
  const e = G0t(35),
    {
      feedback: n,
      thumbsUpTooltipTitle: i,
      thumbsDownTooltipTitle: r
    } = t,
    s = i === void 0 ? "Good Response" : i,
    o = r === void 0 ? "Bad Response" : r;
  if (n.control === "menu") {
    let k;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (k = Cw(to, {
      title: "Rate Response"
    }), e[0] = k) : k = e[0];
    const w = n.selectedSentiment === null ? "outline" : "filled";
    let T;
    e[1] !== w ? (T = Cw(mn.Trigger, {
      children: Cw(Cs, {
        content: k,
        children: Cw(co, {
          "aria-label": "Rate response",
          icon: "thumbs-up-down",
          iconVariant: w,
          tone: "tertiary"
        })
      })
    }), e[1] = w, e[2] = T) : T = e[2];
    let I;
    e[3] !== n || e[4] !== o || e[5] !== s ? (I = Cw(mn.Content, {
      "aria-label": "Response feedback",
      width: "max-content",
      children: Cw(SAa, {
        feedback: n,
        thumbsDownLabel: o,
        thumbsUpLabel: s
      })
    }), e[3] = n, e[4] = o, e[5] = s, e[6] = I) : I = e[6];
    let A;
    return e[7] !== T || e[8] !== I ? (A = W0t(mn, {
      children: [T, I]
    }), e[7] = T, e[8] = I, e[9] = A) : A = e[9], A;
  }
  let a;
  e[10] !== s ? (a = Cw(to, {
    title: s
  }), e[10] = s, e[11] = a) : a = e[11];
  const l = n.selectedSentiment === "up" ? "filled" : "outline";
  let c;
  e[12] !== n ? (c = () => {
    n.onSentiment("up");
  }, e[12] = n, e[13] = c) : c = e[13];
  const u = n.selectedSentiment === "up";
  let d;
  e[14] !== l || e[15] !== c || e[16] !== u ? (d = Cw(D_e, {
    "aria-label": "Thumbs up",
    "data-sentiment": "up",
    icon: "thumbs-up",
    iconVariant: l,
    onClick: ASS,
    onPressedChange: c,
    pressed: u,
    tone: "tertiary"
  }), e[14] = l, e[15] = c, e[16] = u, e[17] = d) : d = e[17];
  let h;
  e[18] !== a || e[19] !== d ? (h = Cw(Cs, {
    content: a,
    children: d
  }), e[18] = a, e[19] = d, e[20] = h) : h = e[20];
  let p;
  e[21] !== o ? (p = Cw(to, {
    title: o
  }), e[21] = o, e[22] = p) : p = e[22];
  const f = n.selectedSentiment === "down" ? "filled" : "outline";
  let g;
  e[23] !== n ? (g = () => {
    n.onSentiment("down");
  }, e[23] = n, e[24] = g) : g = e[24];
  const _ = n.selectedSentiment === "down";
  let b;
  e[25] !== f || e[26] !== g || e[27] !== _ ? (b = Cw(D_e, {
    "aria-label": "Thumbs down",
    "data-sentiment": "down",
    icon: "thumbs-down",
    iconVariant: f,
    onClick: xSS,
    onPressedChange: g,
    pressed: _,
    tone: "tertiary"
  }), e[25] = f, e[26] = g, e[27] = _, e[28] = b) : b = e[28];
  let y;
  e[29] !== b || e[30] !== p ? (y = Cw(Cs, {
    content: p,
    children: b
  }), e[29] = b, e[30] = p, e[31] = y) : y = e[31];
  let S;
  return e[32] !== y || e[33] !== h ? (S = W0t(rgp, {
    children: [h, y]
  }), e[32] = y, e[33] = h, e[34] = S) : S = e[34], S;
}
function xSS(t) {
  t.preventDefault(), t.stopPropagation();
}
function ASS(t) {
  t.preventDefault(), t.stopPropagation();
}
function SAa(t) {
  const e = G0t(13),
    {
      feedback: n,
      thumbsUpLabel: i,
      thumbsDownLabel: r
    } = t,
    s = i === void 0 ? "Good Response" : i,
    o = r === void 0 ? "Bad Response" : r;
  let a;
  e[0] !== n ? (a = f => {
    (f === "up" || f === "down") && n.onSentiment(f);
  }, e[0] = n, e[1] = a) : a = e[1];
  const l = n.selectedSentiment ?? "";
  let c;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (c = Cw($t, {
    name: "thumbs-up"
  }), e[2] = c) : c = e[2];
  let u;
  e[3] !== s ? (u = Cw(mn.RadioItem, {
    closeOnSelect: !0,
    leading: c,
    value: "up",
    children: s
  }), e[3] = s, e[4] = u) : u = e[4];
  let d;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (d = Cw($t, {
    name: "thumbs-down"
  }), e[5] = d) : d = e[5];
  let h;
  e[6] !== o ? (h = Cw(mn.RadioItem, {
    closeOnSelect: !0,
    leading: d,
    value: "down",
    children: o
  }), e[6] = o, e[7] = h) : h = e[7];
  let p;
  return e[8] !== a || e[9] !== l || e[10] !== u || e[11] !== h ? (p = W0t(mn.RadioGroup, {
    "aria-label": "Response feedback",
    onValueChange: a,
    value: l,
    children: [u, h]
  }), e[8] = a, e[9] = l, e[10] = u, e[11] = h, e[12] = p) : p = e[12], p;
}
function kAa(t) {
  const e = G0t(20),
    {
      moreSections: n,
      onCopyMessage: i
    } = t,
    [r, s] = nwn(),
    [o, a] = yAa(null),
    l = n.length > 0;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = Cw(to, {
    title: "Copy Message"
  }), e[0] = c) : c = e[0];
  const u = r ? "Copied" : "Copy message";
  let d;
  e[1] !== i || e[2] !== s ? (d = S => {
    S && (s(), i());
  }, e[1] = i, e[2] = s, e[3] = d) : d = e[3];
  let h;
  e[4] !== l ? (h = l ? S => {
    S.preventDefault(), S.stopPropagation(), a({
      x: S.clientX,
      y: S.clientY
    });
  } : void 0, e[4] = l, e[5] = h) : h = e[5];
  let p;
  e[6] !== r || e[7] !== u || e[8] !== d || e[9] !== h ? (p = Cw(Cs, {
    content: c,
    children: Cw(s2e, {
      "aria-label": u,
      tone: "tertiary",
      icon: "copy",
      onClick: PSS,
      onPressedChange: d,
      pressed: r,
      pressedIcon: "check",
      onContextMenu: h
    })
  }), e[6] = r, e[7] = u, e[8] = d, e[9] = h, e[10] = p) : p = e[10];
  const f = p;
  if (!l) return f;
  let g;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (g = S => {
    S || a(null);
  }, e[11] = g) : g = e[11];
  let _;
  e[12] !== n ? (_ = n.map(RSS), e[12] = n, e[13] = _) : _ = e[13];
  let b;
  e[14] !== _ ? (b = Cw(vl.Content, {
    "aria-label": "Turn actions",
    maxHeight: 180,
    width: "max-content",
    children: _
  }), e[14] = _, e[15] = b) : b = e[15];
  let y;
  return e[16] !== f || e[17] !== o || e[18] !== b ? (y = W0t(vl, {
    onOpenChange: g,
    open: o,
    children: [f, b]
  }), e[16] = f, e[17] = o, e[18] = b, e[19] = y) : y = e[19], y;
}
function RSS(t) {
  return Cw(MSS, {
    section: t
  }, t.id);
}
function PSS(t) {
  t.preventDefault(), t.stopPropagation();
}
function wAa(t) {
  const e = G0t(7),
    {
      onReply: n,
      icon: i,
      size: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Cw(to, {
    title: "Reply"
  }), e[0] = s) : s = e[0];
  let o;
  e[1] !== n ? (o = l => {
    l.preventDefault(), l.stopPropagation(), n();
  }, e[1] = n, e[2] = o) : o = e[2];
  let a;
  return e[3] !== i || e[4] !== r || e[5] !== o ? (a = Cw(Cs, {
    content: s,
    children: Cw(co, {
      "aria-label": "Reply",
      tone: "tertiary",
      icon: i,
      onClick: o,
      size: r
    })
  }), e[3] = i, e[4] = r, e[5] = o, e[6] = a) : a = e[6], a;
}
function agp(t) {
  const e = G0t(10),
    {
      onForkChat: n
    } = t,
    [i, r] = yAa(!1);
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Cw(to, {
    title: "Fork Chat"
  }), e[0] = s) : s = e[0];
  const o = i ? "Forking chat" : "Fork chat";
  let a;
  e[1] !== i ? (a = i ? Cw(Ig, {
    "aria-hidden": !0,
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : "split", e[1] = i, e[2] = a) : a = e[2];
  let l;
  e[3] !== i || e[4] !== n ? (l = u => {
    if (u.preventDefault(), u.stopPropagation(), i) return;
    const d = n();
    d instanceof Promise && (r(!0), d.finally(() => r(!1)));
  }, e[3] = i, e[4] = n, e[5] = l) : l = e[5];
  let c;
  return e[6] !== o || e[7] !== a || e[8] !== l ? (c = Cw(Cs, {
    content: s,
    children: Cw(co, {
      "aria-label": o,
      tone: "tertiary",
      icon: a,
      onClick: l
    })
  }), e[6] = o, e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
function lgp(t) {
  const e = G0t(19),
    {
      alwaysVisible: n,
      timestampLabel: i,
      timestampMs: r,
      timestampSubtitle: s,
      timestampTitle: o
    } = t;
  let a;
  e[0] !== i || e[1] !== r ? (a = () => r !== void 0 ? sgp(r) : i ?? "", e[0] = i, e[1] = r, e[2] = a) : a = e[2];
  const [l, c] = yAa(a);
  let u, d;
  e[3] !== i || e[4] !== r ? (u = () => {
    if (r === void 0) {
      c(i ?? "");
      return;
    }
    const S = () => c(sgp(r));
    S();
    const k = window.setInterval(S, cgp);
    return () => window.clearInterval(k);
  }, d = [r, i], e[3] = i, e[4] = r, e[5] = u, e[6] = d) : (u = e[5], d = e[6]), wSS(u, d);
  const h = r !== void 0 ? l : i ?? l;
  if (!h || !o) return null;
  const p = s ? `Message sent ${o}. ${s}` : `Message sent ${o}`;
  let f;
  e[7] !== s || e[8] !== o ? (f = Cw(to, {
    subtitle: s,
    title: o
  }), e[7] = s, e[8] = o, e[9] = f) : f = e[9];
  const g = n ? null : q0t.timestampReveal;
  let _;
  e[10] !== g ? (_ = yr({
    rootClass: "agent-transcript-turn-actions-timestamp",
    stylexStyles: [q0t.timestamp, g]
  }), e[10] = g, e[11] = _) : _ = e[11];
  let b;
  e[12] !== p || e[13] !== h || e[14] !== _ ? (b = Cw(Jt, {
    ..._,
    "aria-label": p,
    color: "tertiary",
    size: "md",
    children: h
  }), e[12] = p, e[13] = h, e[14] = _, e[15] = b) : b = e[15];
  let y;
  return e[16] !== f || e[17] !== b ? (y = Cw(Cs, {
    content: f,
    offset: 0,
    openDelay: 0,
    children: b
  }), e[16] = f, e[17] = b, e[18] = y) : y = e[18], y;
}
function MSS(t) {
  const e = G0t(5),
    {
      section: n
    } = t,
    i = n.title;
  let r;
  e[0] !== n.items ? (r = n.items.map(DSS), e[0] = n.items, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n.title || e[3] !== r ? (s = Cw(vl.Section, {
    title: i,
    children: r
  }), e[2] = n.title, e[3] = r, e[4] = s) : s = e[4], s;
}
function DSS(t) {
  return Cw(vl.Item, {
    disabled: t.disabled,
    leading: t.icon ? Cw($t, {
      name: t.icon
    }) : void 0,
    onSelect: t.onSelect,
    children: t.label
  }, t.id);
}
var iwn,
  cgp,
  ugp,
  dgp,
  q0t,
  CAa = L({
    "AgentTranscriptTurnActions.js"() {
      "use strict";

      E(), Xfp(), yO(), vAa(), L_i(), Zu(), Ob(), Cjt(), uR(), tL(), n$(), nL(), Njr(), xd(), igp(), qjt(), fvi(), N0t(), iwn = 450, cgp = 6e4, ugp = {
        includeAgo: !0,
        nowLabel: "Just now"
      }, dgp = new Intl.DateTimeFormat(void 0, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: !0
      }), q0t = {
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
import { jsx as One, jsxs as Ojr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NSS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as LSS, Fragment as OSS } from "./react-runtime/react/esm-index-production.js";
function FSS(t) {
  const e = NSS(52),
    {
      context: n
    } = t,
    {
      getTurnActions: i
    } = VI(),
    r = fAa(),
    [s, o] = LSS(!1);
  let a, l;
  e[0] !== n || e[1] !== i ? (a = i?.(n), l = a?.moreSections.filter(WSS) ?? [], e[0] = n, e[1] = i, e[2] = a, e[3] = l) : (a = e[2], l = e[3]);
  const c = l,
    u = a !== void 0 && a.timestampTitle !== void 0 && (a.timestampMs !== void 0 || a.timestampLabel !== void 0);
  let d;
  if (e[4] !== a || e[5] !== c) {
    if (d = [], a?.copyMessage) {
      const O = a.copyMessage;
      let U;
      e[7] !== O || e[8] !== c ? (U = One(kAa, {
        moreSections: c,
        onCopyMessage: O
      }), e[7] = O, e[8] = c, e[9] = U) : U = e[9];
      let j;
      e[10] === Symbol.for("react.memo_cache_sentinel") ? (j = One($t, {
        name: "copy"
      }), e[10] = j) : j = e[10];
      let $;
      e[11] !== O ? ($ = One(mn.Item, {
        leading: j,
        onSelect: O,
        children: "Copy Message"
      }), e[11] = O, e[12] = $) : $ = e[12];
      let H;
      e[13] !== U || e[14] !== $ ? (H = {
        id: "copy",
        inline: U,
        menuItems: $
      }, e[13] = U, e[14] = $, e[15] = H) : H = e[15], d.push(H);
    }
    if (a?.replyToMessage) {
      const O = a.replyToMessage;
      let U;
      e[16] !== O ? (U = One(wAa, {
        icon: "arrow-u-up-left",
        onReply: O,
        size: "sm"
      }), e[16] = O, e[17] = U) : U = e[17];
      let j;
      e[18] === Symbol.for("react.memo_cache_sentinel") ? (j = One($t, {
        name: "arrow-u-up-left"
      }), e[18] = j) : j = e[18];
      let $;
      e[19] !== O ? ($ = One(mn.Item, {
        leading: j,
        onSelect: O,
        children: "Reply"
      }), e[19] = O, e[20] = $) : $ = e[20];
      let H;
      e[21] !== U || e[22] !== $ ? (H = {
        id: "reply",
        inline: U,
        menuItems: $
      }, e[21] = U, e[22] = $, e[23] = H) : H = e[23], d.push(H);
    }
    e[4] = a, e[5] = c, e[6] = d;
  } else d = e[6];
  const h = a?.forkChat !== void 0 || r !== void 0 || c.length > 0 || u;
  let p;
  e[24] !== d ? (p = d.map(HSS), e[24] = d, e[25] = p) : p = e[25];
  const f = p.join("|");
  let g;
  e[26] !== h || e[27] !== f ? (g = {
    itemsKey: f,
    triggerWidth: hgp,
    alwaysReserveTrigger: h
  }, e[26] = h, e[27] = f, e[28] = g) : g = e[28];
  const {
    containerRef: _,
    visibleCount: b
  } = Kfp(g);
  if (d.length === 0 && !h) return null;
  let y;
  e[29] !== d || e[30] !== b ? (y = d.slice(0, b), e[29] = d, e[30] = b, e[31] = y) : y = e[31];
  const S = y;
  let k;
  e[32] !== S.length || e[33] !== d ? (k = d.slice(S.length), e[32] = S.length, e[33] = d, e[34] = k) : k = e[34];
  const w = k;
  let T;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (T = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-137clkk ui-euugli ui-eq5yr9 ui-193iq5w ui-b3r6kr ui-x9f8cm"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-137clkk ui-euugli ui-eq5yr9 ui-193iq5w ui-b3r6kr ui-1hc1fzr"
    }
  }, e[35] = T) : T = e[35];
  const I = T[!!s << 0];
  let A;
  e[36] !== S ? (A = S.map($SS), e[36] = S, e[37] = A) : A = e[37];
  let P;
  e[38] !== a || e[39] !== r || e[40] !== w || e[41] !== h || e[42] !== u || e[43] !== c ? (P = w.length > 0 || h ? Ojr(mn, {
    onOpenChange: o,
    children: [One(mn.Trigger, {
      children: One(co, {
        "aria-label": "More message actions",
        tone: "tertiary",
        icon: "ellipsis",
        size: "sm"
      })
    }), Ojr(mn.Content, {
      "aria-label": "Message actions",
      width: "max-content",
      children: [Ojr(mn.Section, {
        title: u ? a?.timestampTitle : void 0,
        children: [w.map(jSS), a?.forkChat ? One(mn.Item, {
          leading: One($t, {
            name: "split"
          }),
          onSelect: a.forkChat,
          children: "Fork Chat"
        }) : null, r !== void 0 ? One(SAa, {
          feedback: r
        }) : null]
      }), c.map(BSS)]
    })]
  }) : null, e[38] = a, e[39] = r, e[40] = w, e[41] = h, e[42] = u, e[43] = c, e[44] = P) : P = e[44];
  let M;
  e[45] !== P || e[46] !== A ? (M = Ojr(bne, {
    delay: iwn,
    children: [A, P]
  }), e[45] = P, e[46] = A, e[47] = M) : M = e[47];
  let N;
  return e[48] !== _ || e[49] !== M || e[50] !== I ? (N = One("div", {
    ref: _,
    ...I,
    "data-sent-message-actions": "",
    children: M
  }), e[48] = _, e[49] = M, e[50] = I, e[51] = N) : N = e[51], N;
}
function BSS(t) {
  return One(mn.Section, {
    title: t.title,
    children: t.items.map(USS)
  }, t.id);
}
function USS(t) {
  return One(mn.Item, {
    disabled: t.disabled,
    leading: t.icon ? One($t, {
      name: t.icon
    }) : void 0,
    onSelect: t.onSelect,
    children: t.label
  }, t.id);
}
function jSS(t) {
  return One(OSS, {
    children: t.menuItems
  }, t.id);
}
function $SS(t) {
  return One("div", {
    "data-measure": "",
    className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-137clkk",
    children: t.inline
  }, t.id);
}
function HSS(t) {
  return t.id;
}
function WSS(t) {
  return t.items.length > 0;
}
var hgp,
  GSS = L({
    "AgentTranscriptSentMessageActions.js"() {
      "use strict";

      E(), Yfp(), yO(), CAa(), vAa(), xd(), n$(), nL(), Cjt(), hgp = 20;
    }
  });
import { jsx as pgp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qSS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Fjr(t) {
  const e = qSS(9);
  let n, i, r;
  e[0] !== t ? ({
    size: i,
    title: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? 24 : i,
    o = r === void 0 ? "Cursor" : r;
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = pgp("path", {
    fill: "currentColor",
    d: "M48.0226 13.2547L25.6601 0.311786C24.942 -0.103929 24.0559 -0.103929 23.3378 0.311786L0.976347 13.2547C0.372691 13.6041 0 14.2503 0 14.9502V41.0498C0 41.7496 0.372691 42.3958 0.976347 42.7453L23.3389 55.6882C24.057 56.1039 24.943 56.1039 25.6611 55.6882L48.0237 42.7453C48.6273 42.3958 49 41.7496 49 41.0498V14.9502C49 14.2503 48.6273 13.6041 48.0237 13.2547H48.0226ZM46.6179 15.9964L25.0302 53.4802C24.8842 53.7328 24.4989 53.6296 24.4989 53.337V28.793C24.4989 28.3026 24.2375 27.849 23.8134 27.6027L2.61094 15.3312C2.35898 15.1849 2.46186 14.7987 2.75372 14.7987H45.9292C46.5423 14.7987 46.9255 15.4649 46.619 15.9974L46.6179 15.9964Z"
  }), e[4] = a) : a = e[4];
  let l;
  return e[5] !== n || e[6] !== s || e[7] !== o ? (l = pgp("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 49 56",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    ...n,
    children: a
  }), e[5] = n, e[6] = s, e[7] = o, e[8] = l) : l = e[8], l;
}
var mgp = L({
  "CursorIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as fgp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zSS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Bjr(t) {
  const e = zSS(13);
  let n, i, r, s;
  e[0] !== t ? ({
    size: i,
    title: r,
    variant: s,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = i === void 0 ? 24 : i,
    a = r === void 0 ? "Linear" : r,
    c = (s === void 0 ? "monochrome" : s) === "brand",
    u = c ? void 0 : "currentColor",
    d = c ? "#5E6AD2" : void 0;
  let h;
  e[5] !== d ? (h = fgp("path", {
    d: "M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z",
    fill: d
  }), e[5] = d, e[6] = h) : h = e[6];
  let p;
  return e[7] !== n || e[8] !== o || e[9] !== u || e[10] !== h || e[11] !== a ? (p = fgp("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: o,
    height: o,
    fill: u,
    role: "img",
    "aria-label": a,
    ...n,
    children: h
  }), e[7] = n, e[8] = o, e[9] = u, e[10] = h, e[11] = a, e[12] = p) : p = e[12], p;
}
var ggp = L({
  "LinearIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as Ujr, jsxs as VSS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as KSS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function jjr(t) {
  const e = KSS(22);
  let n, i, r, s;
  e[0] !== t ? ({
    size: i,
    title: r,
    variant: s,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = i === void 0 ? 24 : i,
    a = r === void 0 ? "Slack" : r,
    c = (s === void 0 ? "monochrome" : s) === "brand",
    u = c ? void 0 : "currentColor",
    d = c ? "#E01E5A" : void 0;
  let h;
  e[5] !== d ? (h = Ujr("path", {
    d: "M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80z",
    fill: d
  }), e[5] = d, e[6] = h) : h = e[6];
  const p = c ? "#36C5F0" : void 0;
  let f;
  e[7] !== p ? (f = Ujr("path", {
    d: "M47 27c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.5 39.7.6 47 .6c7.3 0 13.2 5.9 13.2 13.2V27H47zm0 6.7c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H13.9C6.6 60.1.7 54.2.7 46.9c0-7.3 5.9-13.2 13.2-13.2H47z",
    fill: p
  }), e[7] = p, e[8] = f) : f = e[8];
  const g = c ? "#2EB67D" : void 0;
  let _;
  e[9] !== g ? (_ = Ujr("path", {
    d: "M99.9 46.9c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.9V46.9zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V13.8C66.9 6.5 72.8.6 80.1.6c7.3 0 13.2 5.9 13.2 13.2v33.1z",
    fill: g
  }), e[9] = g, e[10] = _) : _ = e[10];
  const b = c ? "#ECB22E" : void 0;
  let y;
  e[11] !== b ? (y = Ujr("path", {
    d: "M80.1 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8h13.2zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33.1c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80.1z",
    fill: b
  }), e[11] = b, e[12] = y) : y = e[12];
  let S;
  return e[13] !== n || e[14] !== o || e[15] !== _ || e[16] !== y || e[17] !== u || e[18] !== h || e[19] !== f || e[20] !== a ? (S = VSS("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 127 127",
    width: o,
    height: o,
    fill: u,
    role: "img",
    "aria-label": a,
    ...n,
    children: [h, f, _, y]
  }), e[13] = n, e[14] = o, e[15] = _, e[16] = y, e[17] = u, e[18] = h, e[19] = f, e[20] = a, e[21] = S) : S = e[21], S;
}
var vgp = L({
  "SlackIcon.js"() {
    "use strict";

    E();
  }
});