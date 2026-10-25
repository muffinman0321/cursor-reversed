var V4i,
  KTu,
  YTu,
  eet,
  VNv = W({
    "VoiceCallTranscript.js"() {
      "use strict";

      I(), Ac(), Cuu(), F1u(), uTu(), mw(), $$(), pF(), ip(), V4i = {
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
        pending: e => [{
          kZKoxP: e != null ? "ui-16ye13r" : e,
          $$css: !0
        }, {
          "--x-height": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e)
        }]
      }, KTu = BNv(function (t) {
        const n = Y$t(11),
          {
            turn: i
          } = t,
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
        n[1] !== i ? (a = GNv(i), n[1] = i, n[2] = a) : a = n[2];
        let c;
        n[3] !== a ? (c = cte(_St, {
          row: a
        }), n[3] = a, n[4] = c) : c = n[4];
        let l;
        n[5] !== o || n[6] !== c ? (l = cte("div", {
          ...o,
          children: c
        }), n[5] = o, n[6] = c, n[7] = l) : l = n[7];
        let u;
        return n[8] !== l || n[9] !== i.speaker ? (u = cte("div", {
          className: "ui-9f619 ui-1g424wj ui-vueqy4 ui-10zawnr ui-1l6g0p1 ui-1hzamyx",
          "data-speaker": r,
          children: l
        }), n[8] = l, n[9] = i.speaker, n[10] = u) : u = n[10], u;
      }), YTu = {
        className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-2lwn1j"
      }, eet = {
        Panel: UNv,
        NothingSaid: $Nv,
        Turns: HNv,
        Empty: WNv,
        Turn: KTu,
        PendingTurn: jNv,
        scrollerProps: YTu
      };
    }
  });
import { jsx as qPe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createContext as qNv, useContext as zNv, useEffect as KNv, createElement as YNv } from "./react-runtime/react/esm-index-production.js";
import { c as q4i } from "./react-runtime/react/esm-compiler-runtime-production.js";
function XNv(e) {
  return Number.isFinite(e) ? XTu.format(new Date(e)).replace(/\u202f/g, " ") : void 0;
}
function ZNv(e) {
  const t = q4i(6),
    {
      turn: n
    } = e,
    i = zNv(H8s);
  let r, s;
  t[0] !== i || t[1] !== n.pendingChunk ? (r = () => i?.(n.pendingChunk), s = [i, n.pendingChunk], t[0] = i, t[1] = n.pendingChunk, t[2] = r, t[3] = s) : (r = t[2], s = t[3]), KNv(r, s);
  let o;
  return t[4] !== n.estimatePx ? (o = qPe(eet.PendingTurn, {
    heightPx: n.estimatePx
  }), t[4] = n.estimatePx, t[5] = o) : o = t[5], o;
}
function QNv(e, t, n) {
  const i = `turn-${t}`;
  return lLv(e) ? {
    id: i,
    version: `pending:${e.estimatePx}`,
    estimatePx: e.estimatePx,
    render: () => qPe(ZNv, {
      turn: e
    })
  } : {
    id: i,
    version: e.text,
    estimatePx: n(e),
    render: () => qPe(eet.Turn, {
      turn: e
    })
  };
}
function JNv(e, t) {
  return e.map((n, i) => {
    let r = W8s.get(n);
    r === void 0 && (r = new Map(), W8s.set(n, r));
    let s = r.get(i);
    return s === void 0 && (s = QNv(n, i, t), r.set(i, s)), s;
  });
}
function e2v(e) {
  const t = q4i(10),
    {
      turns: n,
      onPendingChunkVisible: i,
      onLinkClick: r,
      assistantMarkdownPlugins: s,
      estimateTurnPx: o,
      renderPlane: a
    } = e;
  let c;
  t[0] !== o || t[1] !== n ? (c = JNv(n, o), t[0] = o, t[1] = n, t[2] = c) : c = t[2];
  const l = c;
  let u;
  return t[3] !== s || t[4] !== r || t[5] !== i || t[6] !== a || t[7] !== l || t[8] !== n.length ? (u = qPe(eet.Turns, {
    children: n.length === 0 ? qPe(eet.Empty, {}) : qPe(LNs, {
      ...(s === void 0 ? {} : {
        assistantMarkdownPlugins: s
      }),
      messageLayout: "default",
      onLinkClick: r,
      children: qPe(H8s, {
        value: i,
        children: a({
          rows: l,
          label: "Voice chat transcript",
          scroller: eet.scrollerProps
        })
      })
    })
  }), t[3] = s, t[4] = r, t[5] = i, t[6] = a, t[7] = l, t[8] = n.length, t[9] = u) : u = t[9], u;
}
function t2v(e) {
  const t = q4i(25);
  let n, i, r, s, o, a, c;
  t[0] !== e ? ({
    source: a,
    agentId: n,
    callId: r,
    appearance: i,
    onCopyTranscriptId: s,
    unavailable: c,
    ...o
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7]);
  let l;
  t[8] !== n || t[9] !== r ? (l = {
    agentId: n,
    callId: r
  }, t[8] = n, t[9] = r, t[10] = l) : l = t[10];
  const u = E1u(a, l),
    h = I1u(a, u);
  let p;
  t[11] !== u ? (p = u && XNv(u.startedAtMs), t[11] = u, t[12] = p) : p = t[12];
  const g = p;
  if (u === void 0 || h === void 0 || g === void 0) return c;
  const f = h.phase === "ended",
    v = `${n}/${r}`;
  let b;
  t[13] !== u || t[14] !== o || t[15] !== a || t[16] !== f || t[17] !== v ? (b = YNv(n2v, {
    ...o,
    ended: f,
    header: u,
    key: v,
    source: a
  }), t[13] = u, t[14] = o, t[15] = a, t[16] = f, t[17] = v, t[18] = b) : b = t[18];
  let y;
  return t[19] !== i || t[20] !== s || t[21] !== g || t[22] !== h || t[23] !== b ? (y = qPe(eet.Panel, {
    appearance: i,
    onCopyTranscriptId: s,
    startedLabel: g,
    status: h,
    children: b
  }), t[19] = i, t[20] = s, t[21] = g, t[22] = h, t[23] = b, t[24] = y) : y = t[24], y;
}
function n2v(e) {
  const t = q4i(10);
  let n, i, r, s;
  t[0] !== e ? ({
    source: s,
    header: i,
    ended: n,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const {
    entries: o,
    loadChunk: a
  } = dLv(s, i);
  if (n && o.length === 0) {
    let l;
    return t[5] === Symbol.for("react.memo_cache_sentinel") ? (l = qPe(eet.NothingSaid, {}), t[5] = l) : l = t[5], l;
  }
  let c;
  return t[6] !== o || t[7] !== a || t[8] !== r ? (c = qPe(e2v, {
    ...r,
    onPendingChunkVisible: a,
    turns: o
  }), t[6] = o, t[7] = a, t[8] = r, t[9] = c) : c = t[9], c;
}
var XTu,
  H8s,
  W8s,
  i2v = W({
    "VoiceCallTranscriptView.js"() {
      "use strict";

      I(), yN(), VNv(), M1u(), XTu = new Intl.DateTimeFormat(void 0, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: !0
      }), H8s = qNv(void 0), W8s = new WeakMap();
    }
  });
import { jsx as MG, jsxs as G8s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as tet } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ZTu(e) {
  const t = tet(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = MG("div", {
    "data-component": "empty-state-root",
    className: "ui-98rzlu ui-5yr21d ui-2lwn1j ui-euugli ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-l56j7k ui-1rea2x4 ui-j2grvh ui-mw8u6f ui-9f619 ui-2b8uid ui-1oot3zn",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function QTu(e) {
  const t = tet(5),
    {
      children: n,
      variant: i
    } = e,
    r = i === void 0 ? "default" : i;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-1pwdyn5 ui-1vatr1o ui-2lah0s ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1lbmi28"
    },
    1: {
      className: "ui-2lah0s ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1lbmi28 ui-1niwmkg ui-f2gx5w ui-9f619 ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1m7fhj7"
    }
  }, t[0] = s) : s = t[0];
  const o = s[(r === "tab") << 0];
  let a;
  return t[1] !== n || t[2] !== o || t[3] !== r ? (a = MG("div", {
    "data-component": "empty-state-icon",
    "data-variant": r,
    ...o,
    children: n
  }), t[1] = n, t[2] = o, t[3] = r, t[4] = a) : a = t[4], a;
}
function JTu(e) {
  const t = tet(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = MG("div", {
    "data-component": "empty-state-header",
    className: "ui-h8yej3 ui-euugli ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-137clkk",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function eEu(e) {
  const t = tet(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = MG($s, {
    as: "p",
    color: "primary",
    "data-component": "empty-state-title",
    rootStyle: j8s.text,
    size: "md",
    weight: "medium",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function tEu(e) {
  const t = tet(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = MG($s, {
    as: "p",
    color: "secondary",
    "data-component": "empty-state-description",
    rootStyle: j8s.text,
    size: "md",
    weight: "regular",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function nEu(e) {
  const t = tet(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = MG("div", {
    "data-component": "empty-state-content",
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1a02dak ui-ehausa",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function r2v(e) {
  const t = tet(19),
    {
      body: n,
      cta: i,
      icon: r,
      iconVariant: s,
      title: o
    } = e,
    a = s === void 0 ? "default" : s,
    c = typeof r == "string" ? r : void 0;
  let l;
  t[0] !== r || t[1] !== c ? (l = c !== void 0 ? MG(ki, {
    color: "tertiary",
    name: c,
    size: "lg"
  }) : r, t[0] = r, t[1] = c, t[2] = l) : l = t[2];
  const u = l;
  let h;
  t[3] !== a || t[4] !== u ? (h = u === void 0 ? null : MG(QTu, {
    variant: a,
    children: u
  }), t[3] = a, t[4] = u, t[5] = h) : h = t[5];
  let p;
  t[6] !== o ? (p = o === void 0 ? null : MG(eEu, {
    children: o
  }), t[6] = o, t[7] = p) : p = t[7];
  let g;
  t[8] !== n ? (g = MG(tEu, {
    children: n
  }), t[8] = n, t[9] = g) : g = t[9];
  let f;
  t[10] !== p || t[11] !== g ? (f = G8s(JTu, {
    children: [p, g]
  }), t[10] = p, t[11] = g, t[12] = f) : f = t[12];
  let v;
  t[13] !== i ? (v = i === void 0 ? null : MG(nEu, {
    children: MG(Sr, {
      disabled: i.disabled,
      onClick: i.onClick,
      size: "md",
      variant: "outline",
      children: i.label
    })
  }), t[13] = i, t[14] = v) : v = t[14];
  let b;
  return t[15] !== h || t[16] !== f || t[17] !== v ? (b = G8s(ZTu, {
    children: [h, f, v]
  }), t[15] = h, t[16] = f, t[17] = v, t[18] = b) : b = t[18], b;
}
function iEu(e) {
  const t = tet(8),
    {
      ariaLabel: n,
      label: i
    } = e,
    r = n ?? i;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = MG(kde, {
    indeterminate: !0,
    size: 16
  }), t[0] = s) : s = t[0];
  let o;
  t[1] !== r ? (o = MG(t4.Icon, {
    children: MG("span", {
      "aria-label": r,
      "aria-live": "polite",
      role: "status",
      children: s
    })
  }), t[1] = r, t[2] = o) : o = t[2];
  let a;
  t[3] !== i ? (a = i === void 0 ? null : MG(t4.Header, {
    children: MG(t4.Description, {
      children: MG("span", {
        "aria-hidden": "true",
        children: i
      })
    })
  }), t[3] = i, t[4] = a) : a = t[4];
  let c;
  return t[5] !== o || t[6] !== a ? (c = G8s(t4.Root, {
    children: [o, a]
  }), t[5] = o, t[6] = a, t[7] = c) : c = t[7], c;
}
var j8s,
  t4,
  rEu = W({
    "empty-state.js"() {
      "use strict";

      I(), mw(), ip(), pw(), dFi(), j8s = {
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
      }, t4 = Object.assign(r2v, {
        Root: ZTu,
        Icon: QTu,
        Header: JTu,
        Title: eEu,
        Description: tEu,
        Content: nEu
      });
    }
  });
import { jsx as sEu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as s2v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function o2v() {
  const e = s2v(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = sEu("div", {
    className: "ui-9f619 ui-5yr21d ui-1n6jgo6",
    "data-component": "voice-call-transcript-panel",
    children: sEu(t4, {
      body: "This call's transcript is no longer available.",
      icon: "waveform",
      iconVariant: "tab",
      title: "Transcript unavailable"
    })
  }), e[0] = t) : t = e[0], t;
}
var a2v = W({
  "VoiceCallTranscriptUnavailable.js"() {
    "use strict";

    I(), rEu();
  }
});
import { jsx as net, jsxs as V8s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as c2v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as l2v } from "./react-runtime/react/esm-index-production.js";
function u2v(e) {
  const t = c2v(21),
    {
      visible: n,
      title: i,
      body: r,
      confirmLabel: s,
      dontShowAgainLabel: o,
      onConfirm: a,
      onDismissForever: c
    } = e,
    l = s === void 0 ? "Got It" : s,
    u = o === void 0 ? "Don't show again" : o,
    [h, p] = l2v(!1);
  let g;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (g = net(Ah.HeaderLeading, {
    children: net(Ah.HeaderIcon, {
      children: net(ki, {
        color: "secondary",
        name: "info",
        size: "base"
      })
    })
  }), t[0] = g) : g = t[0];
  let f;
  t[1] !== i ? (f = net(Ah.HeaderTitle, {
    children: i
  }), t[1] = i, t[2] = f) : f = t[2];
  let v;
  t[3] !== r ? (v = r ? net(Ah.HeaderDescription, {
    children: r
  }) : null, t[3] = r, t[4] = v) : v = t[4];
  let b;
  t[5] !== f || t[6] !== v ? (b = V8s(Ah.Header, {
    children: [g, V8s(Ah.HeaderContent, {
      children: [f, v]
    })]
  }), t[5] = f, t[6] = v, t[7] = b) : b = t[7];
  const y = h ? c : a;
  let w;
  t[8] !== l || t[9] !== y ? (w = net(Sr, {
    onClick: y,
    variant: "primary",
    children: l
  }), t[8] = l, t[9] = y, t[10] = w) : w = t[10];
  let E;
  t[11] !== h || t[12] !== u ? (E = net(Ah.FooterCheckbox, {
    checked: h,
    onCheckedChange: p,
    children: u
  }), t[11] = h, t[12] = u, t[13] = E) : E = t[13];
  let x;
  t[14] !== w || t[15] !== E ? (x = net(Ah.Footer, {
    primaryAction: w,
    tertiaryAction: E
  }), t[14] = w, t[15] = E, t[16] = x) : x = t[16];
  let A;
  return t[17] !== x || t[18] !== b || t[19] !== n ? (A = V8s(Ah.Root, {
    visible: n,
    children: [b, x]
  }), t[17] = x, t[18] = b, t[19] = n, t[20] = A) : A = t[20], A;
}
var d2v = W({
  "WarningConfirmTray.js"() {
    "use strict";

    I(), L7t(), ip(), pw();
  }
});
import { useRef as oEu, useInsertionEffect as h2v } from "./react-runtime/react/esm-index-production.js";
function p2v(e) {
  return (...t) => e.current(...t);
}
function LMn(e) {
  const t = oEu(e);
  h2v(() => {
    t.current = e;
  });
  const n = oEu(void 0);
  return n.current ?? (n.current = p2v(t)), n.current;
}
var m2v = W({
  "use-stable-callback.js"() {
    "use strict";

    I();
  }
});
import { jsx as aEu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as g2v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function f2v(e) {
  const t = g2v(9);
  let n, i, r;
  t[0] !== e ? ({
    size: i,
    title: r,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = i === void 0 ? 24 : i,
    o = r === void 0 ? "Anthropic" : r;
  let a;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (a = aEu("path", {
    d: "M17.304 3.541h-3.672l6.696 16.918h3.672zm-10.608 0L0 20.459h3.744l1.37-3.553h7.005l1.369 3.553h3.744L10.536 3.541zm-.371 10.478L8.92 7.752l2.596 6.267z"
  }), t[4] = a) : a = t[4];
  let c;
  return t[5] !== n || t[6] !== s || t[7] !== o ? (c = aEu("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    fill: "currentColor",
    ...n,
    children: a
  }), t[5] = n, t[6] = s, t[7] = o, t[8] = c) : c = t[8], c;
}
var v2v = W({
  "AnthropicIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as cEu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _2v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function lEu(e) {
  const t = _2v(9);
  let n, i, r;
  t[0] !== e ? ({
    size: i,
    title: r,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = i === void 0 ? 24 : i,
    o = r === void 0 ? "Grok Bot" : r;
  let a;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (a = cEu("path", {
    d: z8s,
    fillRule: "evenodd"
  }), t[4] = a) : a = t[4];
  let c;
  return t[5] !== n || t[6] !== s || t[7] !== o ? (c = cEu("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: q8s,
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    fill: "currentColor",
    ...n,
    children: a
  }), t[5] = n, t[6] = s, t[7] = o, t[8] = c) : c = t[8], c;
}
var uEu,
  dEu,
  hEu,
  z4i,
  q8s,
  z8s,
  pEu,
  K4i,
  K8s,
  b2v,
  y2v = W({
    "GrokBotIcon.js"() {
      "use strict";

      I(), uEu = "M228.541 114.228C228.541 130.133 225.184 145.994 218.738 160.534C212.674 174.217 203.904 186.669 193.065 196.988C155.933 232.34 99.497 238.596 55.5255 212.24C45.097 205.99 35.6851 198.072 27.7451 188.866C19.1926 178.953 12.3686 167.569 7.65781 155.351C2.60712 142.264 0 128.257 0 114.228C0 98.3219 3.35751 82.4611 9.80315 67.9215C15.8672 54.2382 24.6377 41.7862 35.4767 31.4668C72.6081 -3.88483 129.044 -10.1413 173.016 16.2153C183.444 22.4653 192.856 30.3829 200.796 39.5896C209.349 49.5018 216.173 60.8859 220.883 73.1037C225.934 86.1906 228.541 100.198 228.541 114.228Z", dEu = "M130.36 45.98L132.71 46.19L134.98 46.81L137.11 47.83L138.97 49.28L140.47 51.09L141.68 53.12L142.73 55.23L143.76 57.36L144.78 59.49L145.79 61.62L146.79 63.76L147.76 65.91L148.71 68.07L149.63 70.25L150.52 72.43L151.37 74.63L151.99 76.91L152.10 79.26L151.64 81.57L150.59 83.68L149.04 85.45L147.10 86.78L144.90 87.62L142.56 87.93L140.22 87.71L137.98 86.99L135.93 85.82L134.17 84.24L132.78 82.34L131.69 80.25L130.77 78.08L129.87 75.89L128.94 73.72L128.00 71.56L127.03 69.40L126.05 67.26L125.05 65.12L124.03 62.99L122.93 60.90L121.87 58.79L121.03 56.59L120.72 54.26L121.10 51.93L122.15 49.83L123.75 48.10L125.76 46.89L128.01 46.19Z", hEu = "M176.61 37.08L178.72 37.59L180.70 38.48L182.52 39.65L184.20 41.03L185.71 42.59L187.03 44.31L188.20 46.14L189.26 48.03L190.27 49.96L191.26 51.89L192.23 53.84L193.16 55.80L194.05 57.78L194.92 59.77L195.74 61.78L196.53 63.80L197.27 65.84L197.97 67.90L198.47 70.01L198.63 72.18L198.40 74.33L197.58 76.33L195.95 77.72L193.83 78.08L191.71 77.65L189.76 76.69L188.03 75.38L186.53 73.82L185.28 72.05L184.25 70.13L183.40 68.14L182.63 66.11L181.87 64.07L181.07 62.05L180.25 60.04L179.39 58.05L178.49 56.07L177.57 54.10L176.61 52.15L175.62 50.22L174.59 48.31L173.53 46.41L172.54 44.48L171.86 42.42L171.76 40.26L172.62 38.30L174.45 37.19Z", z4i = 228.541, q8s = `0 0 ${z4i} ${z4i}`, z8s = `${uEu} ${dEu} ${hEu}`, pEu = 20, K4i = pEu, K8s = z4i + K4i * 2, b2v = `${-K4i} ${-K4i} ${K8s} ${K8s}`;
    }
  });
import { jsxs as S2v, jsx as X$t, Fragment as k2v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as w2v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function C2v(e) {
  const t = w2v(14);
  let n, i, r, s;
  t[0] !== e ? ({
    size: i,
    title: r,
    variant: s,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = i === void 0 ? 24 : i,
    a = r === void 0 ? "Google" : r,
    l = (s === void 0 ? "monochrome" : s) === "brand",
    u = l ? "10 10 20 20" : "0 0 24 24",
    h = l ? void 0 : "currentColor";
  let p;
  t[5] !== l ? (p = l ? S2v(k2v, {
    children: [X$t("path", {
      d: "M29.6 20.2273C29.6 19.5182 29.5364 18.8364 29.4182 18.1818H20V22.05H25.3818C25.15 23.3 24.4455 24.3591 23.3864 25.0682V27.5773H26.6182C28.5091 25.8364 29.6 23.2727 29.6 20.2273Z",
      fill: "#4285F4"
    }), X$t("path", {
      d: "M20 30C22.7 30 24.9636 29.1045 26.6181 27.5773L23.3863 25.0682C22.4909 25.6682 21.3454 26.0227 20 26.0227C17.3954 26.0227 15.1909 24.2636 14.4045 21.9H11.0636V24.4909C12.7091 27.7591 16.0909 30 20 30Z",
      fill: "#34A853"
    }), X$t("path", {
      d: "M14.4045 21.9C14.2045 21.3 14.0909 20.6591 14.0909 20C14.0909 19.3409 14.2045 18.7 14.4045 18.1V15.5091H11.0636C10.3864 16.8591 10 18.3864 10 20C10 21.6136 10.3864 23.1409 11.0636 24.4909L14.4045 21.9Z",
      fill: "#FBBC04"
    }), X$t("path", {
      d: "M20 13.9773C21.4681 13.9773 22.7863 14.4818 23.8227 15.4727L26.6909 12.6045C24.9591 10.9909 22.6954 10 20 10C16.0909 10 12.7091 12.2409 11.0636 15.5091L14.4045 18.1C15.1909 15.7364 17.3954 13.9773 20 13.9773Z",
      fill: "#E94235"
    })]
  }) : X$t("path", {
    d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
  }), t[5] = l, t[6] = p) : p = t[6];
  let g;
  return t[7] !== n || t[8] !== o || t[9] !== u || t[10] !== h || t[11] !== p || t[12] !== a ? (g = X$t("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: u,
    width: o,
    height: o,
    role: "img",
    "aria-label": a,
    fill: h,
    ...n,
    children: p
  }), t[7] = n, t[8] = o, t[9] = u, t[10] = h, t[11] = p, t[12] = a, t[13] = g) : g = t[13], g;
}
var T2v = W({
  "GoogleIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as mEu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as E2v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function I2v(e) {
  const t = E2v(9);
  let n, i, r;
  t[0] !== e ? ({
    size: i,
    title: r,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = i === void 0 ? 24 : i,
    o = r === void 0 ? "OpenAI" : r;
  let a;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (a = mEu("path", {
    d: "M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"
  }), t[4] = a) : a = t[4];
  let c;
  return t[5] !== n || t[6] !== s || t[7] !== o ? (c = mEu("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    fill: "currentColor",
    ...n,
    children: a
  }), t[5] = n, t[6] = s, t[7] = o, t[8] = c) : c = t[8], c;
}
var x2v = W({
  "OpenAIIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as gEu, jsxs as A2v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as R2v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function M2v(e) {
  const t = R2v(4);
  let n, i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = gEu("path", {
    d: "M4.75 2.25v5.5a3.25 3.25 0 0 0 6.5 0v-5.5",
    stroke: "currentColor",
    strokeWidth: "1.2",
    strokeLinecap: "round"
  }), i = gEu("path", {
    d: "M3.75 13.25h8.5",
    stroke: "currentColor",
    strokeWidth: "1.2",
    strokeLinecap: "round"
  }), t[0] = n, t[1] = i) : (n = t[0], i = t[1]);
  let r;
  return t[2] !== e ? (r = A2v("svg", {
    width: "1em",
    height: "1em",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    ...e,
    children: [n, i]
  }), t[2] = e, t[3] = r) : r = t[3], r;
}
var D2v = W({
  "TextUnderlineIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as fEu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as P2v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function L2v(e) {
  const t = P2v(9);
  let n, i, r;
  t[0] !== e ? ({
    size: i,
    title: r,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = i === void 0 ? 24 : i,
    o = r === void 0 ? "xAI" : r;
  let a;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (a = fEu("path", {
    d: "M3 3l7.5 9L3 21h2.25l6-7.2L17.25 21H21l-7.5-9L21 3h-2.25l-6 7.2L6.75 3z"
  }), t[4] = a) : a = t[4];
  let c;
  return t[5] !== n || t[6] !== s || t[7] !== o ? (c = fEu("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    fill: "currentColor",
    ...n,
    children: a
  }), t[5] = n, t[6] = s, t[7] = o, t[8] = c) : c = t[8], c;
}
var N2v = W({
  "XAIIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as YX, jsxs as ukt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vEu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Y8s, useRef as _Eu, useEffect as O2v } from "./react-runtime/react/esm-index-production.js";
function F2v({
  instruction: e
}) {
  return e ? [ehe.description, ehe.instructionDescription] : ehe.description;
}
function B2v() {
  return ehe.instructionBody;
}
function U2v() {
  return ehe.footer;
}
function $2v() {
  return ehe.trailingActions;
}
function H2v() {
  return ehe.doubleConfirm;
}
function W2v() {
  return ehe.doubleConfirmHint;
}
function G2v() {
  return ehe.doubleConfirmKeyword;
}
function j2v(e) {
  return e?.variant === "secondary" ? {
    tone: e.tone,
    variant: "secondary"
  } : {
    tone: e?.tone ?? "accent",
    variant: "primary"
  };
}
function Y4i(e) {
  const t = vEu(25),
    {
      action: n,
      actionType: i,
      buttonProps: r,
      buttonRef: s,
      helpers: o,
      doubleConfirmText: a,
      doubleConfirmInput: c,
      isAnyLoading: l,
      isSelfLoading: u,
      kbs: h
    } = e;
  if (!n) return null;
  const g = a != null && a !== "" && i === "destructive" && c !== a;
  let f;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (f = qr({
    rootClass: "ui-alert-dialog-action",
    stylexStyles: ehe.actionLoading
  }), t[0] = f) : f = t[0];
  const v = f;
  let b;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "ui-10l6tqk ui-wa60dl ui-1nrll8i ui-11lhmoz"
  }, t[1] = b) : b = t[1];
  const y = b;
  let w;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    0: {},
    1: {
      className: "ui-g01cxk"
    }
  }, t[2] = w) : w = t[2];
  const E = w[!!u << 0],
    x = u || void 0,
    A = u || void 0,
    M = g || l;
  let D;
  t[3] !== n || t[4] !== o || t[5] !== g ? (D = async () => {
    if (!g) {
      if (!n.action) {
        o.dismiss();
        return;
      }
      try {
        const H = n.action(o);
        H instanceof Promise && (await H);
      } catch (H) {
        const B = H;
        throw o.setIsLoading(!1), B;
      }
    }
  }, t[3] = n, t[4] = o, t[5] = g, t[6] = D) : D = t[6];
  let L;
  t[7] !== u ? (L = u && YX(ki, {
    className: y.className,
    style: y.style,
    name: "loading"
  }), t[7] = u, t[8] = L) : L = t[8];
  let O;
  t[9] !== n.label || t[10] !== E.className || t[11] !== E.style ? (O = YX("span", {
    className: E.className,
    style: E.style,
    children: n.label
  }), t[9] = n.label, t[10] = E.className, t[11] = E.style, t[12] = O) : O = t[12];
  let F;
  return t[13] !== v.className || t[14] !== v.style || t[15] !== r || t[16] !== s || t[17] !== h || t[18] !== x || t[19] !== A || t[20] !== M || t[21] !== D || t[22] !== L || t[23] !== O ? (F = ukt(Sr, {
    ...r,
    className: v.className,
    style: v.style,
    "data-loading": x,
    "aria-busy": A,
    disabled: M,
    kbs: h,
    ref: s,
    onClick: D,
    size: "md",
    children: [L, O]
  }), t[13] = v.className, t[14] = v.style, t[15] = r, t[16] = s, t[17] = h, t[18] = x, t[19] = A, t[20] = M, t[21] = D, t[22] = L, t[23] = O, t[24] = F) : F = t[24], F;
}
function V2v() {
  return null;
}