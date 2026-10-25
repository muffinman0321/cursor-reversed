var WVr,
  jUp,
  $Up,
  qst,
  HUp = L({
    "VoiceCallTranscript.js"() {
      "use strict";

      E(), Za(), Fgp(), m8p(), qFa(), Ob(), n$(), nL(), xd(), WVr = {
        panel: {
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kZKoxP: "ui-5yr21d",
          kAzted: "ui-2lwn1j",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        empty: {
          kSGwAc: "ui-amitd3",
          $$css: !0
        },
        pending: t => [{
          kZKoxP: t != null ? "ui-16ye13r" : t,
          $$css: !0
        }, {
          "--x-height": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }]
      }, jUp = ink(function (e) {
        const n = ITn(11),
          {
            turn: i
          } = e,
          r = i.speaker;
        let s;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
          0: {},
          1: {
            className: "ui-1qt0s3j"
          }
        }, n[0] = s) : s = n[0];
        const o = s[(i.speaker !== "user") << 0];
        let a;
        n[1] !== i ? (a = lnk(i), n[1] = i, n[2] = a) : a = n[2];
        let l;
        n[3] !== a ? (l = npe(ost, {
          row: a
        }), n[3] = a, n[4] = l) : l = n[4];
        let c;
        n[5] !== o || n[6] !== l ? (c = npe("div", {
          ...o,
          children: l
        }), n[5] = o, n[6] = l, n[7] = c) : c = n[7];
        let u;
        return n[8] !== c || n[9] !== i.speaker ? (u = npe("div", {
          className: "ui-9f619 ui-1g424wj ui-vueqy4 ui-10zawnr ui-1l6g0p1 ui-1hzamyx",
          "data-speaker": r,
          children: c
        }), n[8] = c, n[9] = i.speaker, n[10] = u) : u = n[10], u;
      }), $Up = {
        className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-2lwn1j"
      }, qst = {
        Panel: rnk,
        NothingSaid: snk,
        Turns: onk,
        Empty: ank,
        Turn: jUp,
        PendingTurn: cnk,
        scrollerProps: $Up
      };
    }
  });
import { jsx as YGe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createContext as unk, useContext as dnk, useEffect as hnk, createElement as pnk } from "./react-runtime/react/esm-index-production.js";
import { c as GVr } from "./react-runtime/react/esm-compiler-runtime-production.js";
function mnk(t) {
  return Number.isFinite(t) ? zUp.format(new Date(t)).replace(/\u202f/g, " ") : void 0;
}
function fnk(t) {
  const e = GVr(6),
    {
      turn: n
    } = t,
    i = dnk(s4a);
  let r, s;
  e[0] !== i || e[1] !== n.pendingChunk ? (r = () => i?.(n.pendingChunk), s = [i, n.pendingChunk], e[0] = i, e[1] = n.pendingChunk, e[2] = r, e[3] = s) : (r = e[2], s = e[3]), hnk(r, s);
  let o;
  return e[4] !== n.estimatePx ? (o = YGe(qst.PendingTurn, {
    heightPx: n.estimatePx
  }), e[4] = n.estimatePx, e[5] = o) : o = e[5], o;
}
function gnk(t, e, n) {
  const i = `turn-${e}`;
  return n8p(t) ? {
    id: i,
    version: `pending:${t.estimatePx}`,
    estimatePx: t.estimatePx,
    render: () => YGe(fnk, {
      turn: t
    })
  } : {
    id: i,
    version: t.text,
    estimatePx: n(t),
    render: () => YGe(qst.Turn, {
      turn: t
    })
  };
}
function WUp(t, e) {
  return t.map((n, i) => {
    let r = o4a.get(n);
    r === void 0 && (r = new Map(), o4a.set(n, r));
    let s = r.get(i);
    return s === void 0 && (s = gnk(n, i, e), r.set(i, s)), s;
  });
}
function GUp(t) {
  const e = GVr(10),
    {
      turns: n,
      onPendingChunkVisible: i,
      onLinkClick: r,
      assistantMarkdownPlugins: s,
      estimateTurnPx: o,
      renderPlane: a
    } = t;
  let l;
  e[0] !== o || e[1] !== n ? (l = WUp(n, o), e[0] = o, e[1] = n, e[2] = l) : l = e[2];
  const c = l;
  let u;
  return e[3] !== s || e[4] !== r || e[5] !== i || e[6] !== a || e[7] !== c || e[8] !== n.length ? (u = YGe(qst.Turns, {
    children: n.length === 0 ? YGe(qst.Empty, {}) : YGe(lHt, {
      ...(s === void 0 ? {} : {
        assistantMarkdownPlugins: s
      }),
      messageLayout: "default",
      onLinkClick: r,
      children: YGe(s4a, {
        value: i,
        children: a({
          rows: c,
          label: "Voice chat transcript",
          scroller: qst.scrollerProps
        })
      })
    })
  }), e[3] = s, e[4] = r, e[5] = i, e[6] = a, e[7] = c, e[8] = n.length, e[9] = u) : u = e[9], u;
}
function qUp(t) {
  const e = GVr(25);
  let n, i, r, s, o, a, l;
  e[0] !== t ? ({
    source: a,
    agentId: n,
    callId: r,
    appearance: i,
    onCopyTranscriptId: s,
    unavailable: l,
    ...o
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7]);
  let c;
  e[8] !== n || e[9] !== r ? (c = {
    agentId: n,
    callId: r
  }, e[8] = n, e[9] = r, e[10] = c) : c = e[10];
  const u = hFa(a, c),
    d = pFa(a, u);
  let h;
  e[11] !== u ? (h = u && mnk(u.startedAtMs), e[11] = u, e[12] = h) : h = e[12];
  const p = h;
  if (u === void 0 || d === void 0 || p === void 0) return l;
  const f = d.phase === "ended",
    g = `${n}/${r}`;
  let _;
  e[13] !== u || e[14] !== o || e[15] !== a || e[16] !== f || e[17] !== g ? (_ = pnk(vnk, {
    ...o,
    ended: f,
    header: u,
    key: g,
    source: a
  }), e[13] = u, e[14] = o, e[15] = a, e[16] = f, e[17] = g, e[18] = _) : _ = e[18];
  let b;
  return e[19] !== i || e[20] !== s || e[21] !== p || e[22] !== d || e[23] !== _ ? (b = YGe(qst.Panel, {
    appearance: i,
    onCopyTranscriptId: s,
    startedLabel: p,
    status: d,
    children: _
  }), e[19] = i, e[20] = s, e[21] = p, e[22] = d, e[23] = _, e[24] = b) : b = e[24], b;
}
function vnk(t) {
  const e = GVr(10);
  let n, i, r, s;
  e[0] !== t ? ({
    source: s,
    header: i,
    ended: n,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const {
    entries: o,
    loadChunk: a
  } = i8p(s, i);
  if (n && o.length === 0) {
    let c;
    return e[5] === Symbol.for("react.memo_cache_sentinel") ? (c = YGe(qst.NothingSaid, {}), e[5] = c) : c = e[5], c;
  }
  let l;
  return e[6] !== o || e[7] !== a || e[8] !== r ? (l = YGe(GUp, {
    ...r,
    onPendingChunkVisible: a,
    turns: o
  }), e[6] = o, e[7] = a, e[8] = r, e[9] = l) : l = e[9], l;
}
var zUp,
  s4a,
  o4a,
  _nk = L({
    "VoiceCallTranscriptView.js"() {
      "use strict";

      E(), yO(), HUp(), a8p(), zUp = new Intl.DateTimeFormat(void 0, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: !0
      }), s4a = unk(void 0), o4a = new WeakMap();
    }
  });
import { jsx as Jz, jsxs as a4a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zst } from "./react-runtime/react/esm-compiler-runtime-production.js";
function VUp(t) {
  const e = zst(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Jz("div", {
    "data-component": "empty-state-root",
    className: "ui-98rzlu ui-5yr21d ui-2lwn1j ui-euugli ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-l56j7k ui-1rea2x4 ui-j2grvh ui-mw8u6f ui-9f619 ui-2b8uid ui-1oot3zn",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function KUp(t) {
  const e = zst(5),
    {
      children: n,
      variant: i
    } = t,
    r = i === void 0 ? "default" : i;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-1pwdyn5 ui-1vatr1o ui-2lah0s ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1lbmi28"
    },
    1: {
      className: "ui-2lah0s ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1lbmi28 ui-1niwmkg ui-f2gx5w ui-9f619 ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1m7fhj7"
    }
  }, e[0] = s) : s = e[0];
  const o = s[(r === "tab") << 0];
  let a;
  return e[1] !== n || e[2] !== o || e[3] !== r ? (a = Jz("div", {
    "data-component": "empty-state-icon",
    "data-variant": r,
    ...o,
    children: n
  }), e[1] = n, e[2] = o, e[3] = r, e[4] = a) : a = e[4], a;
}
function YUp(t) {
  const e = zst(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Jz("div", {
    "data-component": "empty-state-header",
    className: "ui-h8yej3 ui-euugli ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-137clkk",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function XUp(t) {
  const e = zst(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Jz(Jt, {
    as: "p",
    color: "primary",
    "data-component": "empty-state-title",
    rootStyle: qVr.text,
    size: "md",
    weight: "medium",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function QUp(t) {
  const e = zst(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Jz(Jt, {
    as: "p",
    color: "secondary",
    "data-component": "empty-state-description",
    rootStyle: qVr.text,
    size: "md",
    weight: "regular",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function ZUp(t) {
  const e = zst(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Jz("div", {
    "data-component": "empty-state-content",
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1a02dak ui-ehausa",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function bnk(t) {
  const e = zst(19),
    {
      body: n,
      cta: i,
      icon: r,
      iconVariant: s,
      title: o
    } = t,
    a = s === void 0 ? "default" : s,
    l = typeof r == "string" ? r : void 0;
  let c;
  e[0] !== r || e[1] !== l ? (c = l !== void 0 ? Jz($t, {
    color: "tertiary",
    name: l,
    size: "lg"
  }) : r, e[0] = r, e[1] = l, e[2] = c) : c = e[2];
  const u = c;
  let d;
  e[3] !== a || e[4] !== u ? (d = u === void 0 ? null : Jz(KUp, {
    variant: a,
    children: u
  }), e[3] = a, e[4] = u, e[5] = d) : d = e[5];
  let h;
  e[6] !== o ? (h = o === void 0 ? null : Jz(XUp, {
    children: o
  }), e[6] = o, e[7] = h) : h = e[7];
  let p;
  e[8] !== n ? (p = Jz(QUp, {
    children: n
  }), e[8] = n, e[9] = p) : p = e[9];
  let f;
  e[10] !== h || e[11] !== p ? (f = a4a(YUp, {
    children: [h, p]
  }), e[10] = h, e[11] = p, e[12] = f) : f = e[12];
  let g;
  e[13] !== i ? (g = i === void 0 ? null : Jz(ZUp, {
    children: Jz(Fn, {
      disabled: i.disabled,
      onClick: i.onClick,
      size: "md",
      variant: "outline",
      children: i.label
    })
  }), e[13] = i, e[14] = g) : g = e[14];
  let _;
  return e[15] !== d || e[16] !== f || e[17] !== g ? (_ = a4a(VUp, {
    children: [d, f, g]
  }), e[15] = d, e[16] = f, e[17] = g, e[18] = _) : _ = e[18], _;
}
function ynk(t) {
  const e = zst(2);
  let n;
  return e[0] !== t ? (n = Jz(QW.Root, {
    "data-component": "empty-state-card",
    rootStyle: qVr.card,
    children: Jz(yp, {
      ...t
    })
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function iJ(t) {
  const e = zst(8),
    {
      ariaLabel: n,
      label: i
    } = t,
    r = n ?? i;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Jz(CB, {
    indeterminate: !0,
    size: 16
  }), e[0] = s) : s = e[0];
  let o;
  e[1] !== r ? (o = Jz(yp.Icon, {
    children: Jz("span", {
      "aria-label": r,
      "aria-live": "polite",
      role: "status",
      children: s
    })
  }), e[1] = r, e[2] = o) : o = e[2];
  let a;
  e[3] !== i ? (a = i === void 0 ? null : Jz(yp.Header, {
    children: Jz(yp.Description, {
      children: Jz("span", {
        "aria-hidden": "true",
        children: i
      })
    })
  }), e[3] = i, e[4] = a) : a = e[4];
  let l;
  return e[5] !== o || e[6] !== a ? (l = a4a(yp.Root, {
    children: [o, a]
  }), e[5] = o, e[6] = a, e[7] = l) : l = e[7], l;
}
var qVr,
  yp,
  JUp = L({
    "empty-state.js"() {
      "use strict";

      E(), Ob(), xd(), Sw(), qRa(), hvi(), qVr = {
        text: {
          kzqmXN: "ui-h8yej3",
          kHjlTd: "ui-j0a0fe",
          kN2L0X: "ui-1w2vvpw",
          $$css: !0
        },
        card: {
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-g7h5cd",
          kWkggS: "ui-1ua6jya",
          kLZC3w: "ui-2kampu",
          k26BEO: "ui-hnkhp4",
          kL6WhQ: "ui-1jfuf7k",
          kaZRDh: "ui-1l09f48",
          kaIpWk: "ui-1pkpdue",
          $$css: !0
        }
      }, yp = Object.assign(bnk, {
        Root: VUp,
        Icon: KUp,
        Header: YUp,
        Title: XUp,
        Description: QUp,
        Content: ZUp
      });
    }
  });
import { jsx as ejp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Snk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tjp() {
  const t = Snk(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = ejp("div", {
    className: "ui-9f619 ui-5yr21d ui-1n6jgo6",
    "data-component": "voice-call-transcript-panel",
    children: ejp(yp, {
      body: "This call's transcript is no longer available.",
      icon: "waveform",
      iconVariant: "tab",
      title: "Transcript unavailable"
    })
  }), t[0] = e) : e = t[0], e;
}
var knk = L({
  "VoiceCallTranscriptUnavailable.js"() {
    "use strict";

    E(), JUp();
  }
});
import { jsx as Wwt, jsxs as l4a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wnk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Cnk } from "./react-runtime/react/esm-index-production.js";
function c4a(t) {
  const e = wnk(21),
    {
      visible: n,
      title: i,
      body: r,
      confirmLabel: s,
      dontShowAgainLabel: o,
      onConfirm: a,
      onDismissForever: l
    } = t,
    c = s === void 0 ? "Got It" : s,
    u = o === void 0 ? "Don't show again" : o,
    [d, h] = Cnk(!1);
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = Wwt(gi.HeaderLeading, {
    children: Wwt(gi.HeaderIcon, {
      children: Wwt($t, {
        color: "secondary",
        name: "info",
        size: "base"
      })
    })
  }), e[0] = p) : p = e[0];
  let f;
  e[1] !== i ? (f = Wwt(gi.HeaderTitle, {
    children: i
  }), e[1] = i, e[2] = f) : f = e[2];
  let g;
  e[3] !== r ? (g = r ? Wwt(gi.HeaderDescription, {
    children: r
  }) : null, e[3] = r, e[4] = g) : g = e[4];
  let _;
  e[5] !== f || e[6] !== g ? (_ = l4a(gi.Header, {
    children: [p, l4a(gi.HeaderContent, {
      children: [f, g]
    })]
  }), e[5] = f, e[6] = g, e[7] = _) : _ = e[7];
  const b = d ? l : a;
  let y;
  e[8] !== c || e[9] !== b ? (y = Wwt(Fn, {
    onClick: b,
    variant: "primary",
    children: c
  }), e[8] = c, e[9] = b, e[10] = y) : y = e[10];
  let S;
  e[11] !== d || e[12] !== u ? (S = Wwt(gi.FooterCheckbox, {
    checked: d,
    onCheckedChange: h,
    children: u
  }), e[11] = d, e[12] = u, e[13] = S) : S = e[13];
  let k;
  e[14] !== y || e[15] !== S ? (k = Wwt(gi.Footer, {
    primaryAction: y,
    tertiaryAction: S
  }), e[14] = y, e[15] = S, e[16] = k) : k = e[16];
  let w;
  return e[17] !== k || e[18] !== _ || e[19] !== n ? (w = l4a(gi.Root, {
    visible: n,
    children: [_, k]
  }), e[17] = k, e[18] = _, e[19] = n, e[20] = w) : w = e[20], w;
}
var Tnk = L({
  "WarningConfirmTray.js"() {
    "use strict";

    E(), yWt(), xd(), Sw();
  }
});
import { c as Enk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ink(t, e) {
  const n = e.defaultView?.Element;
  return !!(n && t instanceof n);
}
function u4a({
  fallbackContextElement: t,
  range: e
}) {
  const n = e.cloneRange(),
    i = n.getBoundingClientRect(),
    r = n.getClientRects()[0],
    s = i.width > 0 || i.height > 0 ? i : r ?? void 0;
  if (!s) return null;
  const o = n.commonAncestorContainer;
  return {
    contextElement: Ink(o, t.ownerDocument) ? o : o.parentElement ?? t,
    getBoundingClientRect: () => {
      const l = n.getBoundingClientRect();
      return l.width > 0 || l.height > 0 ? l : n.getClientRects()[0] ?? s;
    }
  };
}
function TSi(t) {
  const e = Enk(24),
    {
      anchor: n,
      collisionPadding: i,
      offset: r,
      placement: s
    } = t,
    o = i === void 0 ? 8 : i,
    a = r === void 0 ? 8 : r,
    l = s === void 0 ? "top" : s;
  let c;
  e[0] !== a ? (c = uhi(a), e[0] = a, e[1] = c) : c = e[1];
  const u = l === "top" ? "bottom" : "top";
  let d;
  e[2] !== u ? (d = hhi({
    fallbackPlacements: [u]
  }), e[2] = u, e[3] = d) : d = e[3];
  let h;
  e[4] !== o ? (h = dhi({
    padding: o
  }), e[4] = o, e[5] = h) : h = e[5];
  let p;
  e[6] !== c || e[7] !== d || e[8] !== h ? (p = [c, d, h], e[6] = c, e[7] = d, e[8] = h, e[9] = p) : p = e[9];
  const f = n !== null;
  let g;
  e[10] !== l || e[11] !== p || e[12] !== f ? (g = {
    middleware: p,
    open: f,
    placement: l,
    strategy: "fixed",
    transform: !1,
    whileElementsMounted: S1n
  }, e[10] = l, e[11] = p, e[12] = f, e[13] = g) : g = e[13];
  const {
    refs: _,
    floatingStyles: b,
    isPositioned: y
  } = kpi(g);
  let S, k;
  e[14] !== n || e[15] !== _ ? (S = () => (_.setPositionReference(n), () => _.setPositionReference(null)), k = [n, _], e[14] = n, e[15] = _, e[16] = S, e[17] = k) : (S = e[16], k = e[17]), zkn(S, k);
  const w = y ? "visible" : "hidden";
  let T;
  e[18] !== b || e[19] !== w ? (T = {
    ...b,
    visibility: w
  }, e[18] = b, e[19] = w, e[20] = T) : T = e[20];
  let I;
  return e[21] !== _.setFloating || e[22] !== T ? (I = {
    floatingRef: _.setFloating,
    floatingStyle: T
  }, e[21] = _.setFloating, e[22] = T, e[23] = I) : I = e[23], I;
}
var xnk = L({
  "use-virtual-anchor-position.js"() {
    "use strict";

    E(), W6(), r7r(), k1n(), Oit();
  }
});
import { c as Ank } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Rnk } from "./react-runtime/react/esm-index-production.js";
function Pnk(t) {
  const e = Ank(5),
    n = t === void 0 ? 2e3 : t,
    [i, r] = Rnk(!1);
  let s;
  e[0] !== n ? (s = l => {
    navigator.clipboard.writeText(l).then(() => {
      r(!0), setTimeout(() => r(!1), n);
    }).catch(Mnk);
  }, e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a;
  return e[2] !== i || e[3] !== o ? (a = {
    copied: i,
    copyToClipboard: o
  }, e[2] = i, e[3] = o, e[4] = a) : a = e[4], a;
}
function Mnk() {}
var Dnk = L({
  "useCopyToClipboard.js"() {
    "use strict";

    E();
  }
});
import { useRef as njp, useInsertionEffect as Nnk } from "./react-runtime/react/esm-index-production.js";
function Lnk(t) {
  return (...e) => t.current(...e);
}
function u$(t) {
  const e = njp(t);
  Nnk(() => {
    e.current = t;
  });
  const n = njp(void 0);
  return n.current ?? (n.current = Lnk(e)), n.current;
}
var ijp = L({
  "use-stable-callback.js"() {
    "use strict";

    E();
  }
});
import { c as Onk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Fnk } from "./react-runtime/react/esm-index-production.js";
function ESi(t, e) {
  const n = Onk(7);
  let i;
  n[0] !== e ? (i = e === void 0 ? {} : e, n[0] = e, n[1] = i) : i = n[1];
  const {
      enabled: r,
      targetRef: s
    } = i,
    o = r === void 0 ? !0 : r,
    a = u$(t);
  let l, c;
  n[2] !== o || n[3] !== a || n[4] !== s ? (l = () => {
    if (!o) return;
    const u = s?.current?.ownerDocument.defaultView ?? window,
      d = h => {
        h.key !== "Escape" || h.defaultPrevented || h.metaKey || h.ctrlKey || h.altKey || (h.preventDefault(), a());
      };
    return u.addEventListener("keydown", d), () => {
      u.removeEventListener("keydown", d);
    };
  }, c = [o, a, s], n[2] = o, n[3] = a, n[4] = s, n[5] = l, n[6] = c) : (l = n[5], c = n[6]), Fnk(l, c);
}
var Bnk = L({
  "use-dismiss-on-escape.js"() {
    "use strict";

    E(), ijp();
  }
});
import { useRef as d4a, useEffect as Unk } from "./react-runtime/react/esm-index-production.js";
function rjp(t) {
  const e = d4a({
      isDragging: !1,
      didDrag: !1,
      startX: 0,
      startY: 0,
      startTime: 0,
      scrollLeft: 0,
      velX: 0,
      pointerId: 0,
      momentumId: null,
      overscrollX: 0,
      resetTransitionTimeout: null
    }),
    n = () => {
      const g = t.current;
      return g ? g.scrollWidth > g.clientWidth : !1;
    },
    i = d4a(() => {}),
    r = d4a(g => {
      i.current(g);
    }).current;
  Unk(() => () => {
    window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r);
  }, [r]);
  const s = () => {
      e.current.momentumId !== null && (cancelAnimationFrame(e.current.momentumId), e.current.momentumId = null);
    },
    o = () => {
      const g = t.current;
      if (!g) return;
      const _ = e.current;
      g.scrollLeft += _.velX, _.velX *= cjp, Math.abs(_.velX) > ujp ? _.momentumId = requestAnimationFrame(o) : _.momentumId = null;
    },
    a = () => {
      s(), e.current.momentumId = requestAnimationFrame(o);
    },
    l = g => {
      const _ = e.current;
      _.resetTransitionTimeout !== null && (window.clearTimeout(_.resetTransitionTimeout), _.resetTransitionTimeout = null), g.style.transition = "";
    },
    c = () => {
      const g = t.current;
      if (!g) return 0;
      g.style.transition = ljp, g.style.transform = "";
      const _ = e.current;
      return _.resetTransitionTimeout !== null && window.clearTimeout(_.resetTransitionTimeout), _.resetTransitionTimeout = window.setTimeout(() => {
        _.resetTransitionTimeout = null;
        const b = t.current;
        b && (b.style.transition = "");
      }, ajp), 0;
    },
    u = (g, _, b) => {
      const y = g.scrollWidth - g.clientWidth;
      let S = b;
      l(g);
      const k = w => {
        const T = -w / ojp;
        return g.style.transform = `translateX(${T}px)`, T;
      };
      return _ < 0 ? (g.scrollLeft = 0, S = k(_)) : _ > y ? (g.scrollLeft = y, S = k(_ - y)) : (g.scrollLeft = _, S = 0, c()), S;
    },
    d = g => {
      const _ = t.current;
      !_ || !_.hasPointerCapture(g.pointerId) || _.releasePointerCapture(g.pointerId);
    },
    h = g => {
      if (g.pointerType !== "mouse" || g.button !== 0 || g.ctrlKey || g.metaKey || g.shiftKey || g.altKey || !n()) return;
      const _ = t.current;
      if (!_) return;
      g.preventDefault();
      const b = e.current;
      b.isDragging = !0, b.didDrag = !1, b.startX = g.pageX, b.startY = g.pageY, b.startTime = Date.now(), b.scrollLeft = _.scrollLeft, b.pointerId = g.pointerId, s(), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r);
    },
    p = g => {
      const _ = e.current,
        b = t.current;
      if (!_.isDragging || !b || g.pointerId !== _.pointerId || !n()) return;
      g.preventDefault(), !_.didDrag && jnk(g.pageX, g.pageY, _.startX, _.startY, _.startTime) && (b.setPointerCapture(g.pointerId), _.didDrag = !0);
      const y = g.pageX - _.startX,
        S = b.scrollLeft,
        k = _.scrollLeft - y;
      _.overscrollX = u(b, k, _.overscrollX), _.velX = b.scrollLeft - S;
    },
    f = g => {
      const _ = e.current;
      if (!_.isDragging || g.pointerId !== _.pointerId) return;
      window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), _.didDrag && g.preventDefault(), _.isDragging = !1, _.overscrollX = c();
      const b = t.current;
      if (b && (d(g), _.didDrag)) {
        const y = S => {
          S.preventDefault(), S.stopImmediatePropagation();
        };
        b.addEventListener("click", y, {
          capture: !0,
          once: !0
        }), window.setTimeout(() => {
          b.removeEventListener("click", y, {
            capture: !0
          });
        }, djp), _.didDrag = !1;
      }
      a();
    };
  return i.current = f, {
    props: {
      onPointerDown: h,
      onPointerMove: p,
      onLostPointerCapture: f
    },
    didDrag: () => e.current.didDrag,
    hasOverflow: n
  };
}
function jnk(t, e, n, i, r) {
  const s = Math.abs(t - n),
    o = Math.abs(e - i),
    a = Date.now() - r;
  return s > h4a || o > h4a || a > sjp;
}
var h4a,
  sjp,
  ojp,
  ajp,
  ljp,
  cjp,
  ujp,
  djp,
  $nk = L({
    "use-drag-scroll.js"() {
      "use strict";

      E(), h4a = 2, sjp = 50, ojp = 5, ajp = 200, ljp = "transform 0.2s cubic-bezier(0.23, 1, 0.32, 1)", cjp = .9, ujp = .5, djp = 100;
    }
  });
import { c as Hnk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Wnk(t, e) {
  const n = Hnk(2);
  let i;
  n[0] !== e ? (i = {
    onOverflowOnce: e
  }, n[0] = e, n[1] = i) : i = n[1];
  const {
    ref: r
  } = rjr(t, i);
  return r;
}
var Gnk = L({
  "useOverflowDetection.js"() {
    "use strict";

    E(), yxa();
  }
});
import { useRef as qnk, useMemo as znk, useCallback as hjp, useSyncExternalStore as Vnk } from "./react-runtime/react/esm-index-production.js";
function Knk(t, e) {
  if (e.light.includes(t)) return "light";
  if (e.dark.includes(t)) return "dark";
}
function Ynk(t, e) {
  if (typeof document > "u" || !t) return e.fallback;
  let n = t;
  for (; n;) {
    const i = n.getAttribute("data-theme");
    if (i) return Knk(i, e.dataThemes) ?? e.fallback;
    const r = n.classList;
    if (e.classNames.light.some(s => r.contains(s))) return "light";
    if (e.classNames.dark.some(s => r.contains(s))) return "dark";
    n = n.parentElement;
  }
  return e.fallback;
}
function Xnk() {
  return function (e) {
    if (typeof document > "u") return () => {};
    const n = new MutationObserver(e),
      i = new MutationObserver(e);
    return n.observe(document.body, {
      attributes: !0,
      attributeFilter: ["data-theme", "class"],
      subtree: !0
    }), i.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["data-theme", "class"]
    }), () => {
      n.disconnect(), i.disconnect();
    };
  };
}
function pjp({
  elementRef: t,
  mapping: e
}) {
  const n = qnk(null),
    i = t ?? n,
    r = znk(() => Xnk(), []),
    s = hjp(() => Ynk(i.current, e), [i, e]),
    o = hjp(() => e.fallback, [e.fallback]);
  return Vnk(r, s, o);
}
var mjp = L({
  "useThemeType.js"() {
    "use strict";

    E();
  }
});
import { jsx as fjp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Qnk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function gjp(t) {
  const e = Qnk(9);
  let n, i, r;
  e[0] !== t ? ({
    size: i,
    title: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? 24 : i,
    o = r === void 0 ? "Anthropic" : r;
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = fjp("path", {
    d: "M17.304 3.541h-3.672l6.696 16.918h3.672zm-10.608 0L0 20.459h3.744l1.37-3.553h7.005l1.369 3.553h3.744L10.536 3.541zm-.371 10.478L8.92 7.752l2.596 6.267z"
  }), e[4] = a) : a = e[4];
  let l;
  return e[5] !== n || e[6] !== s || e[7] !== o ? (l = fjp("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    fill: "currentColor",
    ...n,
    children: a
  }), e[5] = n, e[6] = s, e[7] = o, e[8] = l) : l = e[8], l;
}
var Znk = L({
  "AnthropicIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as vjp, jsxs as Jnk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as eik } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tik(t) {
  const e = eik(10);
  let n, i, r;
  e[0] !== t ? ({
    size: i,
    title: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? 24 : i,
    o = r === void 0 ? "Atlassian" : r;
  let a, l;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = vjp("path", {
    fill: "#0052CC",
    d: "M15.13 24h8.166a.702.702 0 0 0 .628-1.017S12.932.924 12.655.375c-.248-.497-.881-.506-1.2.005V.379c-5.733 9.066-.398 16.341 3.047 23.227a.702.702 0 0 0 .628.394z"
  }), l = vjp("path", {
    fill: "#0052CC",
    d: "M5.972 11.211.075 22.977a.704.704 0 0 0 .628 1.017h8.203a.675.675 0 0 0 .628-.394c1.777-3.647.708-9.202-2.4-12.52-.362-.384-.924-.361-1.162.131z"
  }), e[4] = a, e[5] = l) : (a = e[4], l = e[5]);
  let c;
  return e[6] !== n || e[7] !== s || e[8] !== o ? (c = Jnk("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    ...n,
    children: [a, l]
  }), e[6] = n, e[7] = s, e[8] = o, e[9] = c) : c = e[9], c;
}
var nik = L({
  "AtlassianIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as _jp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as iik } from "./react-runtime/react/esm-compiler-runtime-production.js";
function rik(t) {
  const e = iik(12);
  let n, i, r, s;
  e[0] !== t ? ({
    size: i,
    title: r,
    variant: s,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = i === void 0 ? 24 : i,
    a = r === void 0 ? "Azure DevOps" : r,
    c = (s === void 0 ? "monochrome" : s) === "brand" ? "#0078D4" : "currentColor";
  let u;
  e[5] !== c ? (u = _jp("path", {
    fill: c,
    d: "M0 8.877L2.247 5.91l8.405-3.416V.022l7.37 5.393L2.966 8.338v8.225L0 15.707zm24-4.45v14.651l-5.753 4.9-9.303-3.39V25l-5.978-7.318 15.057 1.762V5.087z"
  }), e[5] = c, e[6] = u) : u = e[6];
  let d;
  return e[7] !== n || e[8] !== o || e[9] !== u || e[10] !== a ? (d = _jp("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: o,
    height: o,
    role: "img",
    "aria-label": a,
    ...n,
    children: u
  }), e[7] = n, e[8] = o, e[9] = u, e[10] = a, e[11] = d) : d = e[11], d;
}
var sik = L({
  "AzureDevOpsIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as RGt, jsxs as bjp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as oik } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as aik } from "./react-runtime/react/esm-index-production.js";
function lik(t) {
  const e = oik(26);
  let n, i, r, s;
  e[0] !== t ? ({
    size: i,
    title: r,
    variant: s,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = i === void 0 ? 24 : i,
    a = r === void 0 ? "Bitbucket" : r,
    l = s === void 0 ? "monochrome" : s,
    c = aik();
  let u;
  if (e[5] !== c) {
    let f;
    e[7] === Symbol.for("react.memo_cache_sentinel") ? (f = /[^a-zA-Z0-9_-]/g, e[7] = f) : f = e[7], u = c.replace(f, ""), e[5] = c, e[6] = u;
  } else u = e[6];
  const d = `bitbucket-icon-${u}`;
  if (l === "brand") {
    let f, g;
    e[8] === Symbol.for("react.memo_cache_sentinel") ? (f = RGt("stop", {
      offset: "18%",
      stopColor: "#0052CC"
    }), g = RGt("stop", {
      offset: "100%",
      stopColor: "#2684FF"
    }), e[8] = f, e[9] = g) : (f = e[8], g = e[9]);
    let _;
    e[10] !== d ? (_ = RGt("defs", {
      children: bjp("linearGradient", {
        id: d,
        x1: "108.633%",
        x2: "46.927%",
        y1: "13.818%",
        y2: "78.776%",
        children: [f, g]
      })
    }), e[10] = d, e[11] = _) : _ = e[11];
    let b;
    e[12] === Symbol.for("react.memo_cache_sentinel") ? (b = RGt("path", {
      fillRule: "evenodd",
      clipRule: "evenodd",
      fill: "#2684FF",
      d: "M8.308 0A8.202 8.202 0 0 0 .106 9.516l34.819 211.373a11.155 11.155 0 0 0 10.909 9.31h167.04a8.202 8.202 0 0 0 8.201-6.89l34.82-213.752a8.202 8.202 0 0 0-8.203-9.514Zm146.616 152.768h-53.315l-14.436-75.42h80.67Z"
    }), e[12] = b) : b = e[12];
    const y = `url(#${d})`;
    let S;
    e[13] !== y ? (S = RGt("path", {
      fill: y,
      d: "M244.61 77.242h-76.916l-12.909 75.36h-53.272l-62.902 74.663a11.105 11.105 0 0 0 7.171 2.704H212.73a8.196 8.196 0 0 0 8.196-6.884Z"
    }), e[13] = y, e[14] = S) : S = e[14];
    let k;
    return e[15] !== n || e[16] !== o || e[17] !== S || e[18] !== _ || e[19] !== a ? (k = bjp("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "-1 -14 258 258",
      width: o,
      height: o,
      role: "img",
      "aria-label": a,
      ...n,
      children: [_, b, S]
    }), e[15] = n, e[16] = o, e[17] = S, e[18] = _, e[19] = a, e[20] = k) : k = e[20], k;
  }
  let h;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (h = RGt("path", {
    d: "M1.91733 2C1.65757 2 1.46275 2.23811 1.50604 2.47623L3.25941 13.2129C3.3027 13.4943 3.54083 13.6892 3.82224 13.6892H12.3077C12.5025 13.6892 12.6757 13.5376 12.719 13.3428L14.4939 2.49787C14.5373 2.23811 14.3424 2.02165 14.0827 2.02165L1.91733 2ZM9.36376 9.74947H6.65792L5.94357 5.91804H10.0348L9.36376 9.74947Z",
    fill: "currentColor"
  }), e[21] = h) : h = e[21];
  let p;
  return e[22] !== n || e[23] !== o || e[24] !== a ? (p = RGt("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    width: o,
    height: o,
    role: "img",
    "aria-label": a,
    ...n,
    children: h
  }), e[22] = n, e[23] = o, e[24] = a, e[25] = p) : p = e[25], p;
}
var cik = L({
  "BitbucketIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as p4a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as uik } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as dik } from "./react-runtime/react/esm-index-production.js";
function hik(t) {
  const e = uik(17);
  let n, i, r, s, o;
  e[0] !== t ? ({
    size: i,
    themeTypeMapping: o,
    title: r,
    variant: s,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = i === void 0 ? 24 : i,
    l = r === void 0 ? "Datadog" : r,
    c = s === void 0 ? "monochrome" : s,
    u = dik(null);
  let d;
  e[6] !== o ? (d = {
    elementRef: u,
    mapping: o
  }, e[6] = o, e[7] = d) : d = e[7];
  const p = pjp(d) === "dark",
    f = c === "brand" ? p ? "var(--cursor-icon-primary)" : "#632CA6" : "currentColor",
    g = p ? Sjp : yjp;
  let _;
  e[8] !== f || e[9] !== p || e[10] !== g ? (_ = p ? p4a("path", {
    d: g,
    fill: f
  }) : p4a("path", {
    fillRule: "evenodd",
    clipRule: "evenodd",
    d: g,
    fill: f
  }), e[8] = f, e[9] = p, e[10] = g, e[11] = _) : _ = e[11];
  let b;
  return e[12] !== n || e[13] !== a || e[14] !== _ || e[15] !== l ? (b = p4a("svg", {
    ref: u,
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: a,
    height: a,
    fill: "none",
    role: "img",
    "aria-label": l,
    ...n,
    children: _
  }), e[12] = n, e[13] = a, e[14] = _, e[15] = l, e[16] = b) : b = e[16], b;
}