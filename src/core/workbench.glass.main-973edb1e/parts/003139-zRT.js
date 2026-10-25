function zRT(t) {
  const e = xjs(10),
    {
      previewCache: n,
      index: i,
      fallbackLabel: r
    } = t;
  let s;
  e[0] !== i || e[1] !== n ? (s = () => n.getUnloaded(i), e[0] = i, e[1] = n, e[2] = s) : s = e[2];
  const o = Ajs(n.subscribe, s),
    a = o?.prompt || r;
  let l;
  e[3] !== a ? (l = p1e(o8_, {
    prompt: a
  }), e[3] = a, e[4] = l) : l = e[4];
  let c;
  e[5] !== o ? (c = o?.reply === void 0 ? null : p1e("p", {
    className: "glass-1ghz6dp glass-1wm8ruf glass-spwq11 glass-j0a0fe glass-104kibb glass-1ua5tub glass-1gzmk7r glass-b3r6kr glass-4b2ntj",
    children: o.reply
  }), e[5] = o, e[6] = c) : c = e[6];
  let u;
  return e[7] !== l || e[8] !== c ? (u = s8_("div", {
    className: "glass-78zum5 glass-dt5ytf glass-nz9w4z glass-1jkqq1h",
    children: [l, c]
  }), e[7] = l, e[8] = c, e[9] = u) : u = e[9], u;
}
var a8_,
  W2c,
  G2c,
  l8_,
  VRT = L({
    "conversation-minimap-dash.react.js"() {
      "use strict";

      E(), Rt(), nf(), qn(), r8_(), a8_ = {
        "glass--default-marker": "glass--default-marker",
        $$css: !0
      }, W2c = "--minimap-hover-index", G2c = {
        dash: {
          "--minimap-distance": "glass-1es2f65",
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kzqmXN: "glass-1tjytax",
          kZKoxP: "glass-vipqoc",
          kogj98: "glass-1ghz6dp",
          kmVPX3: "glass-1717udv",
          kZCmMZ: "glass-z1gdkr",
          ksu8eU: "glass-ng3xce",
          kWkggS: "glass-jbqb8w",
          kkrTdU: "glass-1ypdohk",
          kI3sdo: "glass-1a2a7pz",
          ktR8K2: "glass-1u9q23r",
          $$css: !0
        },
        dashIndex: t => [{
          "--minimap-index": String(t) != null ? "glass-1digctm" : String(t),
          $$css: !0
        }, {
          "--x---minimap-index": String(t) != null ? String(t) : void 0
        }]
      }, l8_ = HRT(function (e) {
        const n = xjs(27),
          {
            turn: i,
            index: r,
            current: s,
            tabbable: o,
            previewing: a,
            previewCache: l,
            source: c,
            onSelect: u
          } = e,
          d = `Message ${r + 1}`;
        let h;
        n[0] !== r || n[1] !== d || n[2] !== l || n[3] !== c || n[4] !== i ? (h = i === void 0 ? p1e(zRT, {
          fallbackLabel: d,
          index: r,
          previewCache: l
        }) : p1e(qRT, {
          fallbackLabel: d,
          previewCache: l,
          source: c,
          turn: i
        }), n[0] = r, n[1] = d, n[2] = l, n[3] = c, n[4] = i, n[5] = h) : h = n[5];
        const p = i?.rowId ?? `unloaded:${r}`,
          f = s ? "location" : void 0,
          g = `Go to message ${r + 1}`,
          _ = a ? GRT : void 0;
        let b;
        n[6] !== r || n[7] !== u ? (b = P => {
          P.detail === 0 && u(r);
        }, n[6] = r, n[7] = u, n[8] = b) : b = n[8];
        const y = o ? 0 : -1;
        let S;
        n[9] !== r ? (S = Ma(a8_, G2c.dash, G2c.dashIndex(r)), n[9] = r, n[10] = S) : S = n[10];
        let k;
        n[11] === Symbol.for("react.memo_cache_sentinel") ? (k = {
          0: {
            className: "glass-1vnnqqr glass-2tmxiw glass-47corl glass-h2p6ru glass-1yuyxj6 glass-bmeihd glass-2lah0s glass-xrbq2n glass-4wkmsb glass-7pq1vu glass-6tor67"
          },
          1: {
            className: "glass-1vnnqqr glass-2tmxiw glass-47corl glass-2lah0s glass-xrbq2n glass-4wkmsb glass-7pq1vu glass-6tor67 glass-1gsaa2a"
          }
        }, n[11] = k) : k = n[11];
        const w = k[!!s << 0];
        let T;
        n[12] !== w ? (T = p1e("span", {
          ...w
        }), n[12] = w, n[13] = T) : T = n[13];
        let I;
        n[14] !== r || n[15] !== T || n[16] !== f || n[17] !== g || n[18] !== _ || n[19] !== b || n[20] !== y || n[21] !== S ? (I = p1e("button", {
          "aria-current": f,
          "aria-label": g,
          "data-minimap-index": r,
          ref: _,
          onClick: b,
          tabIndex: y,
          type: "button",
          ...S,
          children: T
        }), n[14] = r, n[15] = T, n[16] = f, n[17] = g, n[18] = _, n[19] = b, n[20] = y, n[21] = S, n[22] = I) : I = n[22];
        let A;
        return n[23] !== h || n[24] !== I || n[25] !== p ? (A = p1e(jGt.Trigger, {
          content: h,
          contentKey: p,
          children: I
        }), n[23] = h, n[24] = I, n[25] = p, n[26] = A) : A = n[26], A;
      }, WRT);
    }
  });
function KRT(t) {
  if (t.content.kind !== "transcript" || t.content.row.kind !== "human") return !1;
  const e = t.content.row.entry;
  return e.steer !== !0 && e.subscriptionEvent === void 0 && e.message.eventNotification !== !0;
}
function q2c(t, e) {
  let n = 0,
    i = t.length;
  for (; n < i;) {
    const r = n + i >> 1;
    t[r] < e ? n = r + 1 : i = r;
  }
  return n;
}
function YRT(t, e, n) {
  let i = 0;
  for (; i < t.length && t[i] === n[i];) i++;
  let r = t.length,
    s = n.length;
  for (; r > i && s > i && t[r - 1] === n[s - 1];) r--, s--;
  const o = q2c(e, i),
    a = q2c(e, r),
    l = new Int32Array(s - i);
  let c = 0;
  for (let h = i; h < s; h++) KRT(n[h]) && (l[c++] = h);
  const u = new Int32Array(o + c + e.length - a);
  u.set(e.subarray(0, o)), u.set(l.subarray(0, c), o);
  let d = o + c;
  for (let h = a; h < e.length; h++) u[d++] = e[h] + s - r;
  return u;
}
function c8_({
  rows: t,
  prompts: e
}, n) {
  const i = e[n];
  if (i === void 0) return;
  let r;
  for (let s = (e[n + 1] ?? t.length) - 1; s > i; s--) {
    const o = t[s];
    if (o.content.kind === "transcript" && o.content.row.kind === "assistantMarkdown") {
      r = o;
      break;
    }
  }
  return {
    rowId: t[i].rowId,
    bubbleId: t[i].bubbleIds[0],
    replyRowId: r?.rowId,
    replyBubbleId: r?.bubbleIds[0]
  };
}
function XRT(t, e, n, i) {
  let r = 0;
  return s => {
    const o = ++r,
      a = () => {
        const l = t(),
          c = c8_(l, s - l.turnsBefore);
        return c !== void 0 && e(c.rowId), c !== void 0;
      };
    a() || n(s).then(l => l && o === r && a(), i);
  };
}
function QRT(t, e) {
  let n;
  return () => {
    const i = t(),
      r = i === n?.rows ? n.prompts : YRT(n?.rows ?? [], n?.prompts ?? new Int32Array(0), i),
      s = n === void 0 || i[r[0]]?.rowId !== n.rows[n.prompts[0]]?.rowId,
      o = e.turnsBefore(s ? void 0 : n?.windowStart);
    return i === n?.rows && o.count === n.turnsBefore && o.windowStart === n.windowStart || (n = {
      rows: i,
      prompts: r,
      turnsBefore: o.count,
      windowStart: o.windowStart
    }), n;
  };
}
function ZRT(t, e) {
  const n = e - Math.floor(o7n / 2);
  return Math.min(Math.max(n, 0), Math.max(0, t - o7n));
}
function u8_(t, e, n) {
  const i = Math.floor((e - t.originY) / Math.max(1, t.pitch));
  return Math.min(Math.max(t.windowStart + i, 0), n - 1);
}
function JRT(t) {
  if (t.index < t.windowStart) return t.index;
  const e = t.windowStart + o7n;
  return t.index >= e ? t.index - o7n + 1 : t.windowStart;
}
var o7n,
  e2T = L({
    "conversation-minimap-turns.js"() {
      "use strict";

      E(), o7n = 31;
    }
  }),
  d8_ = {};
fa(d8_, {
  ConversationMinimapRail: () => i2T
});
import { c as t2T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as n2T, useSyncExternalStore as z2c } from "./react-runtime/react/esm-index-production.js";
import { jsx as Rjs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function i2T(t) {
  const e = t2T(82),
    {
      session: n
    } = t,
    {
      source: i,
      history: r
    } = n;
  let s;
  e[0] !== i ? (s = () => i.getStructureRows(), e[0] = i, e[1] = s) : s = e[1];
  let o;
  e[2] !== r || e[3] !== s ? (o = QRT(s, r), e[2] = r, e[3] = s, e[4] = o) : o = e[4];
  const a = o;
  let l;
  e[5] !== r || e[6] !== i ? (l = ge => {
    const _e = i.subscribeRows(ge),
      Ee = r.subscribeTurnsBefore(ge);
    return () => {
      _e(), Ee();
    };
  }, e[5] = r, e[6] = i, e[7] = l) : l = e[7];
  const u = z2c(l, a),
    {
      turnsBefore: d
    } = u,
    h = d + u.prompts.length;
  let p;
  e[8] !== r || e[9] !== i ? (p = $RT(i, r, Sr), e[8] = r, e[9] = i, e[10] = p) : p = e[10];
  const f = p;
  let g;
  e[11] !== n.planeHandle ? (g = () => n.planeHandle.getSnapshot() !== void 0, e[11] = n.planeHandle, e[12] = g) : g = e[12];
  const _ = z2c(n.planeHandle.subscribe, g);
  let b;
  e[13] !== n.currentRowId || e[14] !== i ? (b = () => {
    const ge = n.currentRowId.getSnapshot();
    return ge === void 0 ? void 0 : i.getStructureRowIndex(ge);
  }, e[13] = n.currentRowId, e[14] = i, e[15] = b) : b = e[15];
  const y = z2c(n.currentRowId.subscribe, b),
    [S, k] = n2T(),
    w = y === void 0 ? -1 : q2c(u.prompts, y + 1) - 1,
    T = w === -1 ? -1 : d + w,
    I = T === -1 ? d : T;
  let A;
  e[16] !== I || e[17] !== S || e[18] !== h ? (A = S ? JRT(S) : ZRT(h, I), e[16] = I, e[17] = S, e[18] = h, e[19] = A) : A = e[19];
  const P = A,
    M = Math.min(h, P + o7n);
  let N;
  if (e[20] !== u || e[21] !== d || e[22] !== M || e[23] !== P) {
    let ge;
    e[25] !== u || e[26] !== d || e[27] !== P ? (ge = (_e, Ee) => c8_(u, P + Ee - d), e[25] = u, e[26] = d, e[27] = P, e[28] = ge) : ge = e[28], N = Array.from({
      length: Math.max(0, M - P)
    }, ge), e[20] = u, e[21] = d, e[22] = M, e[23] = P, e[24] = N;
  } else N = e[24];
  const O = N;
  let U;
  e[29] !== n.planeHandle ? (U = ge => n.planeHandle.getSnapshot()?.scrollTo({
    kind: "row",
    rowKey: ge,
    edgeOffsetPx: 0
  }), e[29] = n.planeHandle, e[30] = U) : U = e[30];
  let j;
  e[31] !== r ? (j = ge => r.ensureTurnLoaded(ge), e[31] = r, e[32] = j) : j = e[32];
  let $;
  e[33] !== a || e[34] !== j || e[35] !== U ? ($ = XRT(a, U, j, Sr), e[33] = a, e[34] = j, e[35] = U, e[36] = $) : $ = e[36];
  const H = $;
  let W;
  e[37] !== P ? (W = ge => {
    const _e = ge.target,
      Ee = GHi(_e);
    if (!ge.isPrimary || ge.button !== 0 || !Vc(_e) || Ee === void 0) return;
    ge.preventDefault(), ge.currentTarget.setPointerCapture(ge.pointerId), s7n(ge.currentTarget, Ee);
    const ye = _e.offsetHeight;
    k({
      pointerId: ge.pointerId,
      originY: _e.getBoundingClientRect().top - (Ee - P) * ye,
      pitch: ye,
      windowStart: P,
      index: Ee
    });
  }, e[37] = P, e[38] = W) : W = e[38];
  const z = W;
  let K;
  e[39] !== r || e[40] !== f || e[41] !== P || e[42] !== O ? (K = () => {
    r.loadsPreviewBodies() && f.fill(O.filter(o2T));
    const ge = O.flatMap((_e, Ee) => _e === void 0 ? [P + Ee] : []);
    ge.length > 0 && f.fillUnloaded(ge);
  }, e[39] = r, e[40] = f, e[41] = P, e[42] = O, e[43] = K) : K = e[43];
  const G = K;
  let Y;
  e[44] !== G || e[45] !== f ? (Y = () => {
    f.retryFailedUnloaded(), G();
  }, e[44] = G, e[45] = f, e[46] = Y) : Y = e[46];
  const Q = Y;
  let X;
  e[47] !== G || e[48] !== S || e[49] !== h ? (X = ge => {
    if (S?.pointerId !== ge.pointerId) {
      const Ee = GHi(ge.target);
      Ee !== void 0 && s7n(ge.currentTarget, Ee), G();
      return;
    }
    const _e = u8_(S, ge.clientY, h);
    s7n(ge.currentTarget, _e), _e !== S.index && k({
      ...S,
      index: _e
    }), G();
  }, e[47] = G, e[48] = S, e[49] = h, e[50] = X) : X = e[50];
  const ee = X,
    te = s2T;
  let ie;
  e[51] !== G || e[52] !== f ? (ie = ge => {
    s7n(ge.currentTarget, GHi(ge.target)), ge.currentTarget.contains(ge.relatedTarget) || f.retryFailedUnloaded(), G();
  }, e[51] = G, e[52] = f, e[53] = ie) : ie = e[53];
  const re = ie,
    se = r2T;
  let oe;
  e[54] !== H || e[55] !== S || e[56] !== h ? (oe = ge => {
    if (S?.pointerId !== ge.pointerId) return;
    k(void 0), H(u8_(S, ge.clientY, h));
    const _e = ge.currentTarget.ownerDocument.activeElement;
    Vc(_e) && ge.currentTarget.contains(_e) && _e.blur();
  }, e[54] = H, e[55] = S, e[56] = h, e[57] = oe) : oe = e[57];
  const le = oe;
  let ce;
  e[58] !== S?.pointerId ? (ce = ge => {
    S?.pointerId === ge.pointerId && k(void 0);
  }, e[58] = S?.pointerId, e[59] = ce) : ce = e[59];
  const ae = ce;
  let de;
  e[60] !== H || e[61] !== h ? (de = ge => {
    const _e = ge.key === "ArrowDown" ? 1 : ge.key === "ArrowUp" ? -1 : 0,
      Ee = ge.target,
      ye = GHi(Ee),
      Te = ye === void 0 ? -1 : ye + _e;
    if (_e === 0 || !Vc(Ee) || Te < 0 || Te >= h) return;
    ge.preventDefault(), H(Te);
    const Ce = _e === 1 ? Ee.nextElementSibling : Ee.previousElementSibling;
    Vc(Ce) && Ce.focus();
  }, e[60] = H, e[61] = h, e[62] = de) : de = e[62];
  const ue = de;
  if (!_ || h === 0) return null;
  const pe = S?.index ?? T;
  let me;
  e[63] === Symbol.for("react.memo_cache_sentinel") ? (me = {
    open: 0,
    close: 0
  }, e[63] = me) : me = e[63];
  let fe;
  e[64] !== I || e[65] !== H || e[66] !== pe || e[67] !== f || e[68] !== S?.index || e[69] !== i || e[70] !== P || e[71] !== O ? (fe = O.map((ge, _e) => {
    const Ee = P + _e;
    return Rjs(l8_, {
      current: Ee === pe,
      index: Ee,
      onSelect: H,
      previewing: Ee === S?.index,
      previewCache: f,
      source: i,
      tabbable: Ee === I,
      turn: ge
    }, ge?.rowId ?? `unloaded:${Ee}`);
  }), e[64] = I, e[65] = H, e[66] = pe, e[67] = f, e[68] = S?.index, e[69] = i, e[70] = P, e[71] = O, e[72] = fe) : fe = e[72];
  let be;
  return e[73] !== re || e[74] !== ue || e[75] !== z || e[76] !== Q || e[77] !== ee || e[78] !== le || e[79] !== ae || e[80] !== fe ? (be = Rjs(bne, {
    delay: me,
    children: Rjs(jGt, {
      offset: 0,
      placement: "right-start",
      sameAxisOnly: !0,
      children: Rjs("div", {
        "aria-label": "Conversation minimap",
        "aria-orientation": "vertical",
        "data-component": "conversation-minimap",
        onBlur: se,
        onFocus: re,
        onKeyDown: ue,
        onLostPointerCapture: ae,
        onPointerCancel: ae,
        onPointerDown: z,
        onPointerEnter: Q,
        onPointerLeave: te,
        onPointerMove: ee,
        onPointerUp: le,
        role: "toolbar",
        className: "glass-10l6tqk glass-1o0tod glass-wa60dl glass-1cb1t30 glass-1tnnvj glass-y3jwiz glass-5ve5x3 glass-87ps6o",
        children: fe
      })
    })
  }), e[73] = re, e[74] = ue, e[75] = z, e[76] = Q, e[77] = ee, e[78] = le, e[79] = ae, e[80] = fe, e[81] = be) : be = e[81], be;
}
function r2T(t) {
  const e = t.currentTarget;
  !e.contains(t.relatedTarget) && !e.matches(":hover") && s7n(e, void 0);
}
function s2T(t) {
  const e = t.currentTarget,
    n = e.ownerDocument.activeElement;
  s7n(e, e.contains(n) ? GHi(n) : void 0);
}
function o2T(t) {
  return t !== void 0;
}
var a2T = L({
  "conversation-minimap-rail.react.js"() {
    "use strict";

    E(), Rt(), qn(), bi(), VRT(), r8_(), e2T();
  }
});
import { c as l2T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { lazy as c2T, Suspense as u2T } from "./react-runtime/react/esm-index-production.js";
import { jsx as Pjs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function d2T(t) {
  const e = l2T(4),
    {
      session: n
    } = t,
    i = _l("conversation_table_of_contents"),
    r = _7("showConversationMinimap") === !0;
  let s;
  return e[0] !== i || e[1] !== n || e[2] !== r ? (s = i && r ? Pjs("div", {
    className: "glass-10l6tqk glass-10no89f glass-u96u03 glass-1xermqc glass-12h1iku glass-47corl",
    children: Pjs("div", {
      className: "glass-1lliihq glass-a1riml glass-67bb7w",
      children: Pjs(u2T, {
        fallback: null,
        children: Pjs(h8_, {
          session: n
        })
      })
    })
  }) : null, e[0] = i, e[1] = n, e[2] = r, e[3] = s) : s = e[3], s;
}
var h8_,
  h2T = L({
    "conversation-minimap.react.js"() {
      "use strict";

      E(), pu(), uee(), h8_ = c2T(async () => ({
        default: (await Promise.resolve().then(() => (a2T(), d8_))).ConversationMinimapRail
      }));
    }
  });
function p2T(t) {
  const e = _l(eDe);
  return QQg(e ? t : void 0, lXv);
}
var m2T = L({
  "glass-realtime-voice-call-card.react.js"() {
    "use strict";

    E(), pu(), WG(), JQg(), j7i();
  }
});
function p8_(t) {
  const e = V2c.get(t);
  if (e !== void 0) return e;
  const n = m8_++;
  return V2c.set(t, n), n;
}
var V2c,
  m8_,
  f8_ = L({
    "workspace-instance-remount-key.js"() {
      "use strict";

      E(), V2c = new WeakMap(), m8_ = 0;
    }
  });
function f2T({
  composerMaxWidthPx: t,
  contentPaddingPx: e,
  hasTopContent: n,
  topContentInsetPx: i,
  bottomOverscroll: r
}) {
  const s = `${t}px`;
  return {
    hasTopContentAttribute: n ? !0 : void 0,
    rootStyle: {
      "--composer-max-width": s,
      "--composer-messages-padding-inline": `${e}px`,
      "--composer-messages-bottom-overscroll": `${r}px`,
      "--agent-conversation-composer-top-inset": `${i}px`
    },
    viewportStyle: {
      "--composer-max-width": s
    }
  };
}
function K2c(t, e) {
  return `${t}:${e}`;
}
function g2T({
  createdFromBackgroundAgentBcId: t,
  useProjectWorkGrouping: e,
  projectHumanBubbleLane: n
}) {
  return {
    className: t !== void 0 && t.length > 0 ? "composer-messages-container cloud-no-entry-animations" : "composer-messages-container",
    projectSendMessageLayout: e || n ? "" : void 0
  };
}
function v2T({
  filledBubbleEnabled: t,
  enableStickyHumanMessages: e
}) {
  if (!t) return;
  const n = uCa({
    maxWidth: `${hsc}px`
  });
  return e ? {
    "--conversation-bubble-max-width": n
  } : {
    "--conversation-bubble-max-width": n,
    "--conversation-bubble-radius": dwe.radius
  };
}
var g8_ = L({
  "agent-conversation-composer-layout.js"() {
    "use strict";

    E(), Rt(), v2t();
  }
});
import { c as _2T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as b2T, useState as y2T } from "./react-runtime/react/esm-index-production.js";
function S2T(t) {
  const e = new Pt();
  let n,
    i = !1;
  const r = ujv(() => n);
  return e.add(r), {
    remountKey: K2c(t.workspaceRemountKey, t.source),
    findLifecycle: r,
    isDisposed: () => i,
    setViewport: s => {
      n = s;
    },
    dispose: () => {
      i || (i = !0, r.findPort.controller.hide(!1), e.dispose());
    }
  };
}
function k2T(t) {
  return Mjs.get(t)?.(), () => {
    let e = !1;
    Mjs.set(t, () => {
      e = !0;
    }), queueMicrotask(() => {
      Mjs.delete(t), e || t.dispose();
    });
  };
}
function w2T(t, e) {
  const n = _2T(15);
  let i;
  n[0] !== e || n[1] !== t ? (i = K2c(t, e), n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  let s;
  n[3] !== r || n[4] !== e || n[5] !== t ? (s = () => ({
    identity: r,
    chrome: S2T({
      workspaceRemountKey: t,
      source: e
    })
  }), n[3] = r, n[4] = e, n[5] = t, n[6] = s) : s = n[6];
  const o = s,
    [a, l] = y2T(o);
  (a.identity !== r || a.chrome.isDisposed()) && l(o());
  let c;
  n[7] !== a.chrome ? (c = () => k2T(a.chrome), n[7] = a.chrome, n[8] = c) : c = n[8];
  let u;
  n[9] !== a ? (u = [a], n[9] = a, n[10] = u) : u = n[10], b2T(c, u);
  let d;
  return n[11] !== r || n[12] !== a.chrome || n[13] !== a.identity ? (d = a.identity === r && !a.chrome.isDisposed() ? a.chrome : void 0, n[11] = r, n[12] = a.chrome, n[13] = a.identity, n[14] = d) : d = n[14], d;
}
var Mjs,
  C2T = L({
    "agent-conversation-composer-chrome.react.js"() {
      "use strict";

      E(), Ve(), g8_(), djv(), Mjs = new WeakMap();
    }
  });
import { c as v8_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as qHi, useEffectEvent as T2T, useLayoutEffect as PXe, useRef as V7e, useState as a7n } from "./react-runtime/react/esm-index-production.js";
import { createPortal as _8_ } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as pDt, jsxs as b8_, Fragment as E2T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function I2T(t, e, n) {
  return t?.composerId === e && t.remountKey === n ? t.session : void 0;
}
function x2T(t, e, n) {
  const i = v8_(8);
  let r;
  i[0] !== e || i[1] !== n || i[2] !== t?.session.source ? (r = () => {
    n.current = e, t?.session.source.setHostCards(e);
  }, i[0] = e, i[1] = n, i[2] = t?.session.source, i[3] = r) : r = i[3];
  let s;
  i[4] !== e || i[5] !== n || i[6] !== t ? (s = [e, n, t], i[4] = e, i[5] = n, i[6] = t, i[7] = s) : s = i[7], PXe(r, s);
}
function A2T(t, e) {
  return t === void 0 ? void 0 : e;
}
function y8_(t, e) {
  return t === void 0 ? null : e;
}
function R2T(t, e) {
  const n = t.nativeEvent;
  if (e == null || n.defaultPrevented || n.hardCodedStopper === !0 || Q3.getInstance().getValidatedData([oSi]) !== null) return !1;
  t.preventDefault(), t.stopPropagation();
  const i = new DragEvent(n.type, n);
  return i.hardCodedStopper = !0, e.dispatchEvent(i), n.stopImmediatePropagation(), !0;
}
function P2T(t) {
  if (t.getAttribute("data-cloud-conversation-start-hole") === "true" || t.querySelector("[data-cloud-conversation-start-hole='true']") !== null) return null;
  const e = t.querySelector(".virtualized-composer-messages-row[data-index='0']");
  if (e === null) return null;
  const i = e.querySelector("[data-react-transcript-row-kind]") ?? e.querySelector(":scope > *");
  if (i === null) return null;
  const r = i.querySelector(":scope > [data-composer-transcript-head-host]");
  if (r !== null) return r;
  const s = i.ownerDocument.createElement("div");
  return s.setAttribute("data-composer-transcript-head-host", ""), i.insertBefore(s, i.firstChild), s;
}
function M2T(t) {
  return t?.data.status ?? "none";
}
function D2T(t) {
  const e = t?.data.createdFromBackgroundAgent?.bcId;
  return e === void 0 || e.length === 0 ? void 0 : e;
}
function N2T(t) {
  return t === void 0 ? !1 : zgl({
    composer: t.data
  }).useProjectWorkGrouping;
}
function S8_(t, e, n) {
  const i = t.composerDataHandle,
    r = UB(i);
  return {
    composerHeader: {
      type: "head",
      composerId: i.composerId,
      name: r?.name,
      createdAt: r?.createdAt ?? t.header.createdAt,
      forceMode: r?.forceMode ?? "edit",
      firstUnreadBubbleId: e
    },
    composerDataHandle: i,
    options: {
      backgroundComposerData: t.backgroundComposerData,
      agentReference: t,
      ...n
    }
  };
}
function L2T(t) {
  const e = v8_(65),
    {
      composerChrome: n,
      composerId: i,
      composerMaxWidthPx: r,
      composerStatus: s,
      contentKey: o,
      contentPaddingPx: a,
      floatingContent: l,
      hasTopContent: c,
      bottomOverscroll: u,
      remountKey: d,
      renderHostCard: h,
      session: p,
      createdFromBackgroundAgentBcId: f,
      useProjectWorkGrouping: g,
      projectHumanBubbleLane: _,
      enableStickyHumanMessages: b,
      getPaneDropForwardTarget: y,
      onViewportChange: S,
      onViewportHostChange: k,
      topContent: w,
      topContentInsetPx: T,
      topContentRef: I
    } = t,
    [A, P] = a7n(null),
    M = Ucc(RTt);
  let N;
  e[0] !== u || e[1] !== r || e[2] !== a || e[3] !== c || e[4] !== T ? (N = f2T({
    composerMaxWidthPx: r,
    contentPaddingPx: a,
    hasTopContent: c,
    topContentInsetPx: T,
    bottomOverscroll: u
  }), e[0] = u, e[1] = r, e[2] = a, e[3] = c, e[4] = T, e[5] = N) : N = e[5];
  const O = N;
  let U;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (U = {
    0: {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-6ikm8r glass-10wlt62 glass-1n2onr6"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-6ikm8r glass-10wlt62 glass-1n2onr6 glass-1i047f8 glass-ho9fv8"
    }
  }, e[6] = U) : U = e[6];
  const j = U[!!c << 0];
  let $;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-2lwn1j glass-b3r6kr glass-1n2onr6"
  }, e[7] = $) : $ = e[7];
  const H = $;
  let W;
  e[8] !== f || e[9] !== _ || e[10] !== g ? (W = g2T({
    createdFromBackgroundAgentBcId: f,
    useProjectWorkGrouping: g,
    projectHumanBubbleLane: _
  }), e[8] = f, e[9] = _, e[10] = g, e[11] = W) : W = e[11];
  const z = W,
    K = _l("glass_project_filled_user_bubble");
  let G;
  e[12] !== y ? (G = fe => {
    y?.() != null && fe.preventDefault();
  }, e[12] = y, e[13] = G) : G = e[13];
  const Y = G;
  let Q;
  e[14] !== y ? (Q = fe => {
    R2T(fe, y?.());
  }, e[14] = y, e[15] = Q) : Q = e[15];
  const X = Q,
    ee = `monaco-workbench ${j.className ?? ""}`;
  let te, ie;
  e[16] !== M ? (te = () => M.set(!0), ie = fe => {
    fe.currentTarget.contains(fe.relatedTarget) || M.set(!1);
  }, e[16] = M, e[17] = te, e[18] = ie) : (te = e[17], ie = e[18]);
  let re;
  e[19] !== S ? (re = fe => {
    S(fe), P(fe);
  }, e[19] = S, e[20] = re) : re = e[20];
  let se;
  e[21] !== j.style || e[22] !== O.rootStyle ? (se = {
    ...j.style,
    ...O.rootStyle
  }, e[21] = j.style, e[22] = O.rootStyle, e[23] = se) : se = e[23];
  let oe;
  e[24] !== c || e[25] !== w || e[26] !== I ? (oe = c ? pDt("div", {
    ref: I,
    className: "glass-10l6tqk glass-13vifvy glass-u96u03 glass-3m8u43 glass-1tnnvj glass-47corl",
    children: w
  }) : null, e[24] = c, e[25] = w, e[26] = I, e[27] = oe) : oe = e[27];
  let le;
  e[28] !== O.viewportStyle ? (le = {
    ...H.style,
    ...O.viewportStyle
  }, e[28] = O.viewportStyle, e[29] = le) : le = e[29];
  let ce;
  e[30] !== i || e[31] !== b || e[32] !== K || e[33] !== z || e[34] !== h || e[35] !== p ? (ce = p === void 0 ? null : pDt("div", {
    className: z.className,
    "data-component": "agent-conversation-composer-host",
    "data-project-send-message-layout": z.projectSendMessageLayout,
    style: {
      ...v2T({
        filledBubbleEnabled: K,
        enableStickyHumanMessages: b
      }),
      flexGrow: 1,
      height: "100%",
      minHeight: 0,
      width: "100%"
    },
    children: pDt(VQg, {
      renderHostCard: h,
      session: p
    }, i)
  }), e[30] = i, e[31] = b, e[32] = K, e[33] = z, e[34] = h, e[35] = p, e[36] = ce) : ce = e[36];
  let ae;
  e[37] !== k || e[38] !== d || e[39] !== le || e[40] !== ce ? (ae = pDt("div", {
    className: `agent-conversation-composer__viewport monaco-workbench ${H.className ?? ""}`,
    "data-component": "agent-conversation-composer-viewport",
    ref: k,
    style: le,
    children: ce
  }, d), e[37] = k, e[38] = d, e[39] = le, e[40] = ce, e[41] = ae) : ae = e[41];
  let de;
  e[42] !== n || e[43] !== p ? (de = p !== void 0 && n === "conversation" ? pDt(d2T, {
    session: p
  }) : null, e[42] = n, e[43] = p, e[44] = de) : de = e[44];
  const ue = A !== null;
  let pe;
  e[45] !== A || e[46] !== o || e[47] !== ue ? (pe = pDt(zb_, {
    contentKey: o,
    enabled: ue,
    hostElement: A,
    pinnedChromeSelector: k8_
  }), e[45] = A, e[46] = o, e[47] = ue, e[48] = pe) : pe = e[48];
  let me;
  return e[49] !== n || e[50] !== s || e[51] !== l || e[52] !== O.hasTopContentAttribute || e[53] !== Y || e[54] !== X || e[55] !== re || e[56] !== se || e[57] !== oe || e[58] !== ae || e[59] !== de || e[60] !== pe || e[61] !== ee || e[62] !== te || e[63] !== ie ? (me = b8_("div", {
    className: ee,
    "data-component": "agent-conversation-composer",
    "data-composer-chrome": n,
    "data-composer-status": s,
    "data-has-top-content": O.hasTopContentAttribute,
    onFocus: te,
    onBlur: ie,
    onDragOver: Y,
    onDrop: X,
    ref: re,
    style: se,
    tabIndex: -1,
    children: [oe, ae, l, de, pe]
  }), e[49] = n, e[50] = s, e[51] = l, e[52] = O.hasTopContentAttribute, e[53] = Y, e[54] = X, e[55] = re, e[56] = se, e[57] = oe, e[58] = ae, e[59] = de, e[60] = pe, e[61] = ee, e[62] = te, e[63] = ie, e[64] = me) : me = e[64], me;
}
function Y2c({
  agentReference: t,
  remountKeyWorkspace: e,
  composerMaxWidthPx: n,
  contentPaddingPx: i,
  enableStickyHumanMessages: r = !0,
  projectHumanBubbleLane: s = !1,
  overlayHeight: o = 0,
  bottomOverscroll: a = 0,
  topContent: l,
  headContent: c,
  floatingContent: u,
  firstUnreadBubbleId: d,
  sidecar: h,
  getPaneDropForwardTarget: p,
  composerHandleReactive: f,
  onInitialVisibleContentReady: g,
  releaseWorkspaceMaterializationOnReady: _ = !1,
  onScrolledToBottomChange: b,
  chatSwitchTraceAgentId: y,
  scrollRestoreStore: S,
  streamUiTelemetryHost: k,
  composerChrome: w = "conversation"
}) {
  const T = Op(qev),
    {
      hostCards: I,
      renderHostCard: A
    } = p2T(t.header.id),
    P = hVw(),
    M = T2T(() => {
      t.isDisposed || (g?.(), _ && P(), y !== void 0 && ZFv(y));
    }),
    N = qHi(Ue => {
      y === void 0 || t.isDisposed || kqw(y, Ue);
    }, [t, y]),
    O = y !== void 0 || g !== void 0 || _,
    U = y === void 0 ? void 0 : N,
    j = V7e(null),
    [$, H] = a7n(0),
    W = V7e(null),
    [z, K] = a7n(),
    G = p8_(e),
    Y = K2c(G, t.header.source),
    Q = I2T(z, t.composerDataHandle.composerId, Y),
    X = V7e(I);
  x2T(z, I, X);
  const [ee, te] = a7n(null),
    ie = V7e(null),
    re = y8_(Q, ie.current),
    se = y8_(Q, ee),
    oe = h != null,
    le = l != null,
    ce = c != null,
    [ae, de] = a7n(null),
    [ue, pe] = a7n(0);
  PXe(() => {
    if (!ae) {
      pe(0);
      return;
    }
    const Ue = () => {
      yDe(ae) && pe(ae.offsetHeight);
    };
    Ue();
    const Pe = new ResizeObserver(Ue);
    return Pe.observe(ae), () => Pe.disconnect();
  }, [ae]);
  const me = V7e(o);
  me.current = o;
  const fe = V7e(a);
  fe.current = a;
  const be = V7e(b);
  be.current = b;
  const ge = V7e(t);
  ge.current = t;
  const _e = V7e(d);
  _e.current = d;
  const Ee = V7e(p);
  Ee.current = p;
  const ye = qHi(() => Ee.current?.() ?? null, []),
    Te = qHi(Ue => {
      ie.current = Ue ?? null, H(Pe => Pe + 1);
    }, []),
    Ce = Qe(_n),
    De = zl(t.composerDataHandle, M2T),
    Re = zl(t.composerDataHandle, D2T),
    Me = zl(t.composerDataHandle, N2T),
    Fe = w2T(G, t.header.source),
    we = V7e(void 0),
    $e = A2T(Q, t.composerDataHandle.composerId);
  PXe(() => {
    $e === void 0 || Fe === void 0 || Fe.findLifecycle.findPort.refreshSearch();
  }, [$e, Fe]);
  const Le = qHi(Ue => {
    we.current = Ue ?? void 0, Fe?.setViewport(Ue ?? void 0);
  }, [Fe]);
  PXe(() => {
    Fe?.setViewport(we.current);
  }, [Fe]);
  const qe = qHi(Ue => {
    W.current = Ue;
  }, []);
  return PXe(() => {
    const Ue = W.current;
    if (Ue === null) {
      te(null);
      return;
    }
    const Pe = () => {
      te(ce ? P2T(Ue) : null);
    };
    if (Pe(), !ce) return;
    const Oe = Ue.ownerDocument.defaultView?.MutationObserver;
    if (Oe === void 0) return;
    const Je = new Oe(Pe);
    return Je.observe(Ue, {
      childList: !0,
      subtree: !0
    }), () => Je.disconnect();
  }, [ce, $, Q]), PXe(() => {
    if (Fe === void 0) return;
    const Ue = S8_(ge.current, _e.current, {
        switchModeAcceptKeybinding: {
          label: T
        },
        enableStickyHumanMessages: r,
        projectHumanBubbleLane: s,
        setStandaloneSidecarContainer: Te,
        reportInitialVisibleContentReady: O ? () => M() : void 0,
        reportVisibleContentDisturbance: U,
        scrollRestoreStore: S,
        streamUiTelemetryHost: k
      }),
      Pe = FRT(Ce, Ue, {
        find: Fe.findLifecycle.findPort,
        initialOverlayHeight: me.current,
        hasSidecar: oe,
        ownerDocument: we.current?.ownerDocument,
        onSession: Je => {
          if (Je === void 0) {
            K(void 0);
            return;
          }
          Je.source.setHostCards(X.current), K({
            composerId: ge.current.composerDataHandle.composerId,
            remountKey: Fe.remountKey,
            session: Je
          });
        }
      });
    Pe.onScrolledToBottomChange((Je, it) => {
      be.current?.(Je, it);
    }), j.current = Pe;
    const Oe = CIT(f, Pe);
    return () => {
      Oe.dispose(), j.current = null, ie.current = null;
    };
  }, [Fe, f, Ce]), PXe(() => {
    const Ue = j.current;
    if (!Ue) return;
    const Pe = S8_(t, d, {
      switchModeAcceptKeybinding: {
        label: T
      },
      enableStickyHumanMessages: r,
      projectHumanBubbleLane: s,
      setStandaloneSidecarContainer: Te,
      reportInitialVisibleContentReady: O ? () => M() : void 0,
      reportVisibleContentDisturbance: U,
      scrollRestoreStore: S,
      streamUiTelemetryHost: k
    });
    Ue.setComposerSource(Pe), Ue.setOverlayHeight(me.current), Ue.setBottomOverscroll(fe.current);
  }, [t, r, d, Te, s, O, S, k, T, U]), PXe(() => {
    j.current?.setHasSidecar(oe);
  }, [oe]), PXe(() => {
    j.current?.setOverlayHeight(o);
  }, [o]), PXe(() => {
    j.current?.setBottomOverscroll(a);
  }, [a]), b8_(E2T, {
    children: [pDt(L2T, {
      composerChrome: w,
      composerId: t.composerDataHandle.composerId,
      composerMaxWidthPx: n,
      composerStatus: De,
      contentKey: t.header.id,
      contentPaddingPx: i,
      floatingContent: u,
      hasTopContent: le,
      bottomOverscroll: a,
      remountKey: Y,
      renderHostCard: A,
      session: Q,
      createdFromBackgroundAgentBcId: Re,
      useProjectWorkGrouping: Me,
      projectHumanBubbleLane: s,
      enableStickyHumanMessages: r,
      getPaneDropForwardTarget: ye,
      onViewportChange: Le,
      onViewportHostChange: qe,
      topContent: l,
      topContentInsetPx: ue,
      topContentRef: de
    }), oe && re ? _8_(h, re) : null, ce && se ? _8_(pDt("div", {
      "data-component": "agent-conversation-transcript-head",
      className: "glass-9f619 glass-1ypq7y9 glass-19ghmv3 glass-1vo6pt1",
      children: c
    }), se) : null]
  });
}
var k8_,
  X2c = L({
    "agent-conversation-composer.react.js"() {
      "use strict";

      E(), Rt(), kt(), F4(), pJ(), KQg(), hlt(), KTe(), BRT(), Bm(), o5n(), o6(), bYe(), pu(), Uk(), NHi(), Yn(), zf(), h2T(), m2T(), f8_(), C2T(), g8_(), Kb_(), k8_ = ":scope > [data-component='agent-conversation-top-overlay'], [data-sticky-boundary='true'] > [data-human-row]";
    }
  });
import { c as w8_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as O2T, useEffectEvent as F2T, useLayoutEffect as B2T, useState as U2T } from "./react-runtime/react/esm-index-production.js";
function C8_(t, e, n) {
  const i = w8_(15),
    {
      displaced: r,
      enabled: s
    } = n,
    o = Qe(F2t),
    a = O2T(TYe),
    l = s && !a,
    c = F2T(e);
  let u;
  i[0] !== r ? (u = () => new aa(r), i[0] = r, i[1] = u) : u = i[1];
  const [d] = U2T(u);
  let h, p;
  i[2] !== r || i[3] !== d ? (h = () => {
    d.set(r);
  }, p = [r, d], i[2] = r, i[3] = d, i[4] = h, i[5] = p) : (h = i[4], p = i[5]), B2T(h, p);
  let f;
  i[6] !== o || i[7] !== d || i[8] !== c || i[9] !== l ? (f = (_, b) => {
    l && b.add(o.registerTarget({
      priority: () => c(),
      isAvailable: () => !d.value,
      isVisible: () => _.findController.getSnapshot().visible,
      onDidChange: y => bS(_.findController.onDidChangeSnapshot(y), d.onChange(() => y())),
      show: _.findController.reveal,
      hide: _.findController.hide,
      next: _.findController.findNext,
      previous: _.findController.findPrevious
    }));
  }, i[6] = o, i[7] = d, i[8] = c, i[9] = l, i[10] = f) : f = i[10];
  let g;
  i[11] !== o || i[12] !== d || i[13] !== l ? (g = [o, d, l], i[11] = o, i[12] = d, i[13] = l, i[14] = g) : g = i[14], l2c(t, f, g);
}
function T8_(t, e, n) {
  const i = w8_(2);
  let r;
  i[0] !== e ? (r = () => {
    const o = e.current,
      a = Qr(o);
    return Dlc({
      kind: "overlay",
      windowHasFocus: a.document.hasFocus(),
      focusWithinTarget: o?.contains(a.document.activeElement) === !0
    });
  }, i[0] = e, i[1] = r) : r = i[1], C8_(t, r, n);
}
var Q2c = L({
  "use-chat-find-target.react.js"() {
    "use strict";

    E(), qn(), Ve(), Ug(), NHi(), Yn(), LNs(), Ddt();
  }
});
import { c as j2T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as $2T, useState as H2T } from "./react-runtime/react/esm-index-production.js";
import { jsx as bin, jsxs as W2T } from "./react-runtime/react/esm-jsx-runtime-production.js";