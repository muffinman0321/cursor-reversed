function qZT(t) {
  const e = oGi(8),
    {
      projectId: n,
      children: i
    } = t,
    r = oJ_(sLc);
  let s;
  e[0] !== r || e[1] !== n ? (s = r?.(n), e[0] = r, e[1] = n, e[2] = s) : s = e[2];
  const o = s;
  if (o === void 0) return i;
  let a;
  e[3] !== i ? (a = u6(q8l, {
    children: i
  }), e[3] = i, e[4] = a) : a = e[4];
  let l;
  return e[5] !== o || e[6] !== a ? (l = u6(lHt, {
    ...o,
    children: a
  }), e[5] = o, e[6] = a, e[7] = l) : l = e[7], l;
}
function zZT(t) {
  const e = oGi(33),
    {
      row: n,
      actions: i
    } = t,
    r = n.sentBubbleConnections,
    s = r?.above === !0 && Evi.tuckedTopLeft;
  let o;
  e[0] !== n.quote || e[1] !== s ? (o = lJ_(n.quote, s), e[0] = n.quote, e[1] = s, e[2] = o) : o = e[2];
  const a = o,
    l = n.sender,
    c = r?.above === !0 ? void 0 : l;
  let u;
  e[3] !== n.entry.isStreaming || e[4] !== n.entry.markdown ? (u = u6(frt, {
    generatedChildStyles: fJ_,
    children: u6(E8r, {
      message: n.entry.markdown,
      isStreaming: n.entry.isStreaming,
      allowMermaid: !0
    })
  }), e[3] = n.entry.isStreaming, e[4] = n.entry.markdown, e[5] = u) : u = e[5];
  const d = u,
    h = r?.above === !0 ? "" : void 0,
    p = r?.below === !0 ? "" : void 0,
    f = l?.id;
  let g;
  e[6] !== i || e[7] !== r?.above || e[8] !== r?.below ? (g = Ma($7r({
    side: "start",
    connectedAbove: r?.above === !0,
    connectedBelow: r?.below === !0
  }), cCa(), Yce.sentMessageBubble, Yce.sentMessageBubbleOutdent(dJ_), Yce.sentMessageBubbleProse(mJ_), i !== void 0 && Yce.sentMessageBubbleInLine(hJ_)), e[6] = i, e[7] = r?.above, e[8] = r?.below, e[9] = g) : g = e[9];
  let _;
  e[10] !== a ? (_ = a === void 0 ? null : u6("div", {
    className: "glass-euugli glass-1vnbkiq",
    "data-agent-transcript-message-header": "",
    children: a
  }), e[10] = a, e[11] = _) : _ = e[11];
  let b;
  e[12] !== d || e[13] !== l ? (b = u6("div", {
    className: "glass-nz8xg5 glass-1s40n5t glass-wgcxoh glass-1b2iylo glass-ubc1up glass-1u6efcw",
    "data-main-bot-bubble-text": "",
    children: l === void 0 ? d : u6(qZT, {
      projectId: l.id,
      children: d
    })
  }), e[12] = d, e[13] = l, e[14] = b) : b = e[14];
  let y;
  e[15] !== h || e[16] !== p || e[17] !== f || e[18] !== g || e[19] !== _ || e[20] !== b ? (y = arn("div", {
    "data-connected-above": h,
    "data-connected-below": p,
    "data-sent-message-bubble": "",
    "data-sender-id": f,
    ...g,
    children: [_, b]
  }), e[15] = h, e[16] = p, e[17] = f, e[18] = g, e[19] = _, e[20] = b, e[21] = y) : y = e[21];
  const S = y;
  let k;
  e[22] !== n ? (k = Z7n(n, "agent-transcript-row-markdown", {
    markdown: !0
  }), e[22] = n, e[23] = k) : k = e[23];
  let w;
  e[24] !== c ? (w = c === void 0 ? null : u6("div", {
    className: "glass-78zum5 glass-euugli glass-1qaq26d",
    "data-main-bot-bubble-sender": "",
    children: u6(iZT, {
      sender: c
    })
  }), e[24] = c, e[25] = w) : w = e[25];
  let T;
  e[26] !== i || e[27] !== S ? (T = i === void 0 ? S : arn("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-vptqrk glass-euugli glass-1b06nlb glass-1h1hyic glass-1fxy8a4 glass-1vo6pt1",
    "data-main-bot-message-line": "",
    children: [S, u6("div", {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli glass-15k3wdp",
      "data-main-bot-message-actions": "",
      children: i
    })]
  }), e[26] = i, e[27] = S, e[28] = T) : T = e[28];
  let I;
  return e[29] !== k || e[30] !== w || e[31] !== T ? (I = arn("div", {
    ...k,
    children: [w, T]
  }), e[29] = k, e[30] = w, e[31] = T, e[32] = I) : I = e[32], I;
}
function tLc(t) {
  const e = oGi(34),
    {
      row: n,
      actions: i
    } = t;
  switch (n.kind) {
    case "human":
      {
        let r;
        return e[0] !== i || e[1] !== n ? (r = u6(GZT, {
          actions: i,
          row: n
        }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
      }
    case "assistantMarkdown":
      {
        let r;
        return e[3] !== i || e[4] !== n ? (r = u6(zZT, {
          actions: i,
          row: n
        }), e[3] = i, e[4] = n, e[5] = r) : r = e[5], r;
      }
    case "hostRow":
      {
        let r;
        e[6] !== n ? (r = Z7n(n, "agent-transcript-row-host"), e[6] = n, e[7] = r) : r = e[7];
        let s;
        return e[8] !== n.entry.content || e[9] !== n.entry.subtype || e[10] !== r ? (s = u6("div", {
          ...r,
          "data-host-row-subtype": n.entry.subtype,
          children: n.entry.content
        }), e[8] = n.entry.content, e[9] = n.entry.subtype, e[10] = r, e[11] = s) : s = e[11], s;
      }
    case "statusLine":
      {
        let r;
        e[12] !== n ? (r = Z7n(n, "agent-transcript-row-status-line"), e[12] = n, e[13] = r) : r = e[13];
        const s = n.entry.isStreaming === !0;
        let o;
        e[14] !== n.entry.action || e[15] !== s ? (o = u6(DC, {
          action: n.entry.action,
          loading: s
        }), e[14] = n.entry.action, e[15] = s, e[16] = o) : o = e[16];
        let a;
        return e[17] !== r || e[18] !== o ? (a = u6("div", {
          ...r,
          children: o
        }), e[17] = r, e[18] = o, e[19] = a) : a = e[19], a;
      }
    case "toolPlaceholder":
      {
        let r;
        e[20] !== n ? (r = Z7n(n, "agent-transcript-row-tool-placeholder", {
          toolContentGap: !0
        }), e[20] = n, e[21] = r) : r = e[21];
        let s;
        e[22] !== n.entry ? (s = u6(GUr, {
          entry: n.entry
        }), e[22] = n.entry, e[23] = s) : s = e[23];
        let o;
        return e[24] !== r || e[25] !== s ? (o = u6("div", {
          ...r,
          children: s
        }), e[24] = r, e[25] = s, e[26] = o) : o = e[26], o;
      }
    case "tailStatus":
      {
        let r;
        e[27] !== n ? (r = Z7n(n, "agent-transcript-row-tail-status"), e[27] = n, e[28] = r) : r = e[28];
        let s;
        e[29] !== n.status ? (s = u6(h_i, {
          status: n.status
        }), e[29] = n.status, e[30] = s) : s = e[30];
        let o;
        return e[31] !== r || e[32] !== s ? (o = u6("div", {
          ...r,
          children: s
        }), e[31] = r, e[32] = s, e[33] = o) : o = e[33], o;
      }
    default:
      {
        const r = n;
        throw new Error(`Unhandled transcript row kind: ${r}`);
      }
  }
}
var cJ_,
  uJ_,
  nLc,
  iLc,
  rLc,
  MWs,
  sLc,
  dJ_,
  hJ_,
  pJ_,
  mJ_,
  Yce,
  fJ_,
  oLc = L({
    "main-bot-transcript-row-view.react.js"() {
      "use strict";

      E(), Rt(), nf(), m6i(), Pdv(), v2t(), tGi(), CWs(), rJ_(), cJ_ = {
        kmuXW: "glass-2lah0s",
        k7Eaqz: "glass-euugli",
        kzqmXN: "glass-eq5yr9",
        koQZXg: "glass-8x9d4c",
        $$css: !0
      }, uJ_ = {
        km5ZXQ: "glass-1yf7rl7",
        ks0D6T: "glass-f68679",
        kmuXW: "glass-2lah0s",
        $$css: !0
      }, nLc = "Sending\u2026", iLc = "Not sent:", rLc = "Retry", MWs = sJ_(void 0), sLc = sJ_(void 0), dJ_ = `calc(-1 * ${dwe.paddingInline})`, hJ_ = `calc(${Dwe[5]}px + ${Dwe[2]}px - ${dwe.paddingInline})`, pJ_ = uCa({
        maxWidth: `${hsc}px`,
        clearance: `${Dwe[5] + Dwe[2]}px`
      }), mJ_ = _rp(`${c6v}px`), Yce = {
        sentMessageBubble: {
          kzqmXN: "glass-eq5yr9",
          km5ZXQ: "glass-w8v1rk",
          $$css: !0
        },
        sentMessageBubbleOutdent: t => [{
          koQZXg: t != null ? "glass-1ntlw0l" : t,
          $$css: !0
        }, {
          "--x-marginLeft": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        sentMessageBubbleProse: t => [{
          "--main-bot-bubble-prose-max-width": t != null ? "glass-3spcmj" : t,
          $$css: !0
        }, {
          "--x---main-bot-bubble-prose-max-width": t ?? void 0
        }],
        proseBlock: {
          ks0D6T: "glass-rr7xf0",
          $$css: !0
        },
        humanBubbleInLine: t => [cJ_, {
          ks0D6T: t != null ? "glass-f68679" : t,
          $$css: !0
        }, {
          "--x-maxWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        sentMessageBubbleInLine: t => [uJ_, {
          "--x-maxWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(100% - max(var(--conversation-opposed-inset, 20%), ${t}))`)
        }]
      }, fJ_ = {
        p: Yce.proseBlock,
        h1: Yce.proseBlock,
        h2: Yce.proseBlock,
        h3: Yce.proseBlock,
        h4: Yce.proseBlock,
        h5: Yce.proseBlock,
        h6: Yce.proseBlock,
        ul: Yce.proseBlock,
        ol: Yce.proseBlock,
        blockquote: Yce.proseBlock
      };
    }
  });
import { c as aLc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useImperativeHandle as VZT, useState as aGi } from "./react-runtime/react/esm-index-production.js";
import { jsx as P7, jsxs as DWs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KZT(t) {
  switch (K_i(t).kind) {
    case "monotonic-streaming":
      return N8g();
    case "settled-measured":
      return rCs({
        lateGrowth: "admit"
      });
  }
}
function YZT(t) {
  return t.kind === "human" && t.humanBubbleConnections?.below === !0 || t.kind === "assistantMarkdown" && t.sentBubbleConnections?.below === !0 ? M8l : void 0;
}
function gJ_(t, e) {
  return {
    heightPx: t,
    model: {
      rowId: Jle(lrn),
      kind: CJ_,
      revision: e,
      parts: [{
        kind: "chrome",
        partId: EJ_,
        heightPx: Wie(t)
      }],
      presentation: "content",
      identity: {
        stableIdentity: lrn,
        rowKey: lrn,
        collapseStableKey: lrn,
        bubbleIds: []
      }
    }
  };
}
function XZT(t, e, n, i) {
  const r = Math.max(1, Math.round(t.estimatePx));
  return {
    ...(n === void 0 ? {} : {
      gapAfterPx: Wie(n)
    }),
    rowId: Jle(t.id),
    kind: t.row.kind,
    revision: e,
    parts: [{
      kind: "measured",
      partId: TJ_,
      estimatePx: Yws(r),
      committedPx: Wie(i ?? r),
      policy: KZT(t.row)
    }],
    presentation: "content",
    identity: {
      stableIdentity: t.id,
      rowKey: t.id,
      collapseStableKey: t.id,
      bubbleIds: [t.id]
    }
  };
}
function QZT(t, e) {
  const n = t?.indexOf(Jle(e));
  return n === void 0 ? void 0 : t?.rows[n]?.heightPx;
}
function vJ_(t, e, n, i) {
  if (e === t.rows && n === t.localRevisions) return t;
  const r = new Map();
  let s = e.length !== t.models.length;
  const o = e.map((a, l) => {
    const c = t.mintedById.get(a.id),
      u = K_i(a.row).kind,
      d = YZT(a.row),
      h = n.get(a.id) ?? 0,
      p = c !== void 0 && c.version === a.version && c.estimatePx === a.estimatePx && c.policyKind === u && c.localRevisions === h;
    let f;
    if (p && c.gapAfterPx === d) f = c;else {
      const g = c === void 0 ? JLi(0) : Y4l(c.revision);
      f = {
        version: a.version,
        estimatePx: a.estimatePx,
        policyKind: u,
        gapAfterPx: d,
        localRevisions: h,
        revision: g,
        model: XZT(a, g, d, p ? QZT(i, a.id) : void 0)
      };
    }
    return r.set(a.id, f), f.model !== t.models[l] && (s = !0), f.model;
  });
  return s ? {
    rows: e,
    localRevisions: n,
    mintedById: r,
    models: o
  } : {
    ...t,
    rows: e,
    localRevisions: n
  };
}
function ZZT(t) {
  return new Map([...t.mintedById].map(([e, n]) => [e, n.revision]));
}
function JZT(t, e) {
  return new Map(t).set(e, (t.get(e) ?? 0) + 1);
}
function _J_(t) {
  return {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    transform: `translateY(${t}px)`
  };
}
function eJT(t) {
  const e = aLc(7),
    {
      topPx: n,
      attachRowElements: i
    } = t;
  let r;
  e[0] !== i ? (r = i(lrn), e[0] = i, e[1] = r) : r = e[1];
  const {
    outerRef: s
  } = r;
  let o;
  e[2] !== n ? (o = _J_(n), e[2] = n, e[3] = o) : o = e[3];
  let a;
  return e[4] !== s || e[5] !== o ? (a = P7("div", {
    className: cLc,
    "data-main-bot-plane-tail": "",
    ref: s,
    style: o
  }), e[4] = s, e[5] = o, e[6] = a) : a = e[6], a;
}
function tJT(t) {
  const e = aLc(65),
    {
      model: n,
      topPx: i,
      attachRowElements: r,
      onReply: s,
      enter: o,
      onEntered: a,
      onDisclosureGesture: l,
      stackRoomPx: c
    } = t;
  let u;
  e[0] !== r || e[1] !== n.id ? (u = r(n.id), e[0] = r, e[1] = n.id, e[2] = u) : u = e[2];
  const {
    outerRef: d,
    measurementRef: h
  } = u;
  let p;
  e[3] !== n.id || e[4] !== l ? (p = () => l(n.id), e[3] = n.id, e[4] = l, e[5] = p) : p = e[5];
  const f = p,
    {
      row: g
    } = n,
    _ = g.kind === "human",
    b = g.kind === "tailStatus" ? g : void 0,
    y = g.kind === "assistantMarkdown" ? g : void 0,
    S = y !== void 0 || b !== void 0,
    k = g.kind === "hostRow" && g.entry.subtype === UNc;
  let w, T, I, A, P, M, N, O;
  if (e[6] !== d || e[7] !== k || e[8] !== n || e[9] !== s || e[10] !== g.kind || e[11] !== i) {
    const Q = {
      className: "glass-3wqos0 glass-1q5cpt6 glass-2uakcx"
    };
    w = {
      0: {
        className: "glass-b5jg2q"
      },
      1: {
        className: "glass-b5jg2q glass-1ip810y"
      }
    }[!!k << 0];
    let X;
    e[20] !== n || e[21] !== s ? (X = s !== void 0 && hZ_(n) ? P7(Cs, {
      content: P7(to, {
        title: "Reply"
      }),
      children: P7(co, {
        "aria-label": "Reply",
        icon: "arrow-u-up-left",
        onClick: () => s(n.entryId),
        size: "sm",
        tone: "tertiary"
      })
    }) : void 0, e[20] = n, e[21] = s, e[22] = X) : X = e[22], T = X, A = pi(cLc, Q.className), P = n.id, M = g.kind, N = d;
    let ee;
    e[23] !== i ? (ee = _J_(i), e[23] = i, e[24] = ee) : ee = e[24], e[25] !== ee ? (O = {
      ...ee,
      ...Q.style
    }, e[25] = ee, e[26] = O) : O = e[26], I = pi(NJ_, w.className), e[6] = d, e[7] = k, e[8] = n, e[9] = s, e[10] = g.kind, e[11] = i, e[12] = w, e[13] = T, e[14] = I, e[15] = A, e[16] = P, e[17] = M, e[18] = N, e[19] = O;
  } else w = e[12], T = e[13], I = e[14], A = e[15], P = e[16], M = e[17], N = e[18], O = e[19];
  const U = _ ? "true" : void 0;
  let j;
  e[27] !== w.style ? (j = {
    ...aCs,
    ...w.style
  }, e[27] = w.style, e[28] = j) : j = e[28];
  let $;
  e[29] !== n.id || e[30] !== a ? ($ = () => a(n.id), e[29] = n.id, e[30] = a, e[31] = $) : $ = e[31];
  let H;
  e[32] !== _ || e[33] !== S || e[34] !== T || e[35] !== g || e[36] !== y || e[37] !== c || e[38] !== b ? (H = S ? DWs("div", {
    className: "glass-78zum5 glass-uk3077 glass-wqrd8w",
    children: [DWs("div", {
      ...Ma(Xce.avatarSlot, Xce.avatarSlotOffset(xJ_), b !== void 0 && Xce.avatarSlotBesideLine, b !== void 0 && b.agents.length > 1 && Xce.avatarSlotStacked),
      "data-component": "main-bot-avatar-slot",
      children: [b === void 0 ? null : P7(lZT, {
        agents: b.agents,
        roomPx: c
      }), y === void 0 || y.sentBubbleConnections?.below === !0 ? null : P7(LNc, {
        sender: y.sender
      })]
    }), P7("div", {
      ...Ma(Xce.laneMessage, Xce.laneMessageInset(b === void 0 ? dwe.paddingInline : AJ_)),
      children: P7(tLc, {
        actions: T,
        row: g
      })
    })]
  }) : P7(tLc, {
    actions: _ ? T : void 0,
    row: g
  }), e[32] = _, e[33] = S, e[34] = T, e[35] = g, e[36] = y, e[37] = c, e[38] = b, e[39] = H) : H = e[39];
  let W;
  e[40] !== _ || e[41] !== S || e[42] !== T ? (W = T !== void 0 && !_ && !S ? P7("div", {
    className: "glass-78zum5 glass-13a6bvl glass-an8b9t glass-19991ni glass-7pq1vu glass-6tor67",
    "data-component": "main-bot-row-actions",
    children: T
  }) : null, e[40] = _, e[41] = S, e[42] = T, e[43] = W) : W = e[43];
  let z;
  e[44] !== o || e[45] !== $ || e[46] !== H || e[47] !== W ? (z = DWs(tjr, {
    enter: o,
    onEntered: $,
    children: [H, W]
  }), e[44] = o, e[45] = $, e[46] = H, e[47] = W, e[48] = z) : z = e[48];
  let K;
  e[49] !== f || e[50] !== z ? (K = P7(e0n, {
    onBeforeTranscriptDisclosureChange: f,
    children: z
  }), e[49] = f, e[50] = z, e[51] = K) : K = e[51];
  let G;
  e[52] !== h || e[53] !== j || e[54] !== K || e[55] !== I || e[56] !== U ? (G = P7("div", {
    className: I,
    "data-human-row": U,
    ref: h,
    style: j,
    children: K
  }), e[52] = h, e[53] = j, e[54] = K, e[55] = I, e[56] = U, e[57] = G) : G = e[57];
  let Y;
  return e[58] !== G || e[59] !== A || e[60] !== P || e[61] !== M || e[62] !== N || e[63] !== O ? (Y = P7("div", {
    className: A,
    "data-main-bot-row": P,
    "data-main-bot-row-kind": M,
    ref: N,
    style: O,
    children: G
  }), e[58] = G, e[59] = A, e[60] = P, e[61] = M, e[62] = N, e[63] = O, e[64] = Y) : Y = e[64], Y;
}
function nJT(t, e) {
  return {
    revealRow: n => e.has(n) ? t({
      kind: "smooth",
      target: {
        kind: "row",
        rowId: Jle(n),
        align: "center",
        offsetPx: 0
      },
      origin: "find-in-chat",
      watchdog: {
        kind: "bounded",
        timeoutMs: lLc
      }
    }).kind === "started" : !1,
    scrollToBottom: (n = "smooth") => {
      t(n === "instant" ? {
        kind: "instant",
        target: {
          kind: "bottom"
        },
        origin: "submit"
      } : {
        kind: "smooth",
        target: {
          kind: "bottom"
        },
        origin: "scroll-to-bottom",
        watchdog: {
          kind: "bounded",
          timeoutMs: lLc
        }
      });
    }
  };
}
function bJ_(t) {
  const e = aLc(127),
    {
      rows: n,
      isGenerating: i,
      conversation: r,
      maxWidthPx: s,
      bottomInsetPx: o,
      navigationRef: a,
      onReply: l
    } = t,
    [c, u] = aGi(oJT);
  let d;
  e[0] !== n ? (d = () => new Set(n.map(sJT)), e[0] = n, e[1] = d) : d = e[1];
  const [h, p] = aGi(d),
    [f, g] = aGi(LWs);
  let _;
  e[2] !== n ? (_ = () => vJ_(LJ_, n, LWs, void 0), e[2] = n, e[3] = _) : _ = e[3];
  const [b, y] = aGi(_),
    S = IJ_ + Math.round(o);
  let k;
  e[4] !== S ? (k = () => gJ_(S, JLi(0)), e[4] = S, e[5] = k) : k = e[5];
  const [w, T] = aGi(k);
  w.heightPx !== S && T(gJ_(S, Y4l(w.model.revision)));
  let I;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (I = Tt => g(Gt => JZT(Gt, Tt)), e[6] = I) : I = e[6];
  let A;
  e[7] !== b ? (A = {
    mint: I,
    readLiveRevisions: () => ZZT(b)
  }, e[7] = b, e[8] = A) : A = e[8];
  const P = A;
  let M;
  e[9] !== b.models || e[10] !== w.model ? (M = [...b.models, w.model], e[9] = b.models, e[10] = w.model, e[11] = M) : M = e[11];
  let N;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (N = {
    mode: {
      kind: "pinned-bottom"
    },
    scrollTopPx: 0,
    viewportHeightPx: 0
  }, e[12] = N) : N = e[12];
  const O = i ? "stream-delta" : "hydration";
  let U;
  e[13] !== c || e[14] !== i || e[15] !== M || e[16] !== O ? (U = {
    rows: M,
    epoch: c,
    initialViewport: N,
    config: RJ_,
    overscanRows: r6i,
    isGenerating: i,
    revisionCause: O,
    streamingFollowEligible: i
  }, e[13] = c, e[14] = i, e[15] = M, e[16] = O, e[17] = U) : U = e[17];
  const [j, $] = z70(U, P),
    H = vJ_(b, n, f, j.geometry);
  H !== b && y(H);
  const W = $.scrollElementRef,
    z = $.planeElementRef,
    K = $.rowRefs,
    G = $.navigate,
    Y = $.notifyDisclosureGesture;
  let Q;
  e[18] !== W ? (Q = Tt => {
    if (W(Tt), Tt === null) return;
    const Gt = uUg(Tt);
    u(Gt.read());
    const jt = Gt.subscribe(() => u(Gt.read()));
    return () => {
      jt(), W(null);
    };
  }, e[18] = W, e[19] = Q) : Q = e[19];
  const X = Q;
  let ee;
  e[20] !== z ? (ee = Tt => {
    z(Tt);
  }, e[20] = z, e[21] = ee) : ee = e[21];
  const te = ee;
  let ie;
  e[22] !== K ? (ie = Tt => K(Jle(Tt)), e[22] = K, e[23] = ie) : ie = e[23];
  const re = ie;
  let se;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (se = Tt => {
    p(Gt => Gt.has(Tt) ? Gt : new Set(Gt).add(Tt));
  }, e[24] = se) : se = e[24];
  const oe = se;
  let le;
  e[25] !== n ? (le = new Map(n.map(rJT)), e[25] = n, e[26] = le) : le = e[26];
  const ce = le;
  let ae;
  if (e[27] !== G || e[28] !== n) {
    const Tt = new Set(n.map(iJT));
    ae = nJT(G, Tt), e[27] = G, e[28] = n, e[29] = ae;
  } else ae = e[29];
  const de = ae;
  let ue, pe;
  e[30] !== de ? (ue = () => de, pe = [de], e[30] = de, e[31] = ue, e[32] = pe) : (ue = e[31], pe = e[32]), VZT(a, ue, pe);
  const me = j.geometry.viewport.mode.kind === "pinned-bottom",
    fe = j.geometry.viewport.scrollTopPx <= 0;
  let be, ge, _e, Ee, ye, Te, Ce, De, Re, Me, Fe, we, $e, Le, qe, Ue, Pe, Oe, Je, it;
  if (e[33] !== o || e[34] !== r || e[35] !== c.contentWidthPx || e[36] !== fe || e[37] !== me || e[38] !== s || e[39] !== de || e[40] !== X) {
    const Tt = {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-12h1iku"
      },
      Gt = Ma(Xce.scroll, Xce.scrollBottomInset(o + NWs)),
      jt = Ma(Xce.shell(s));
    _e = {
      className: "glass-1n2onr6 glass-h8yej3"
    }, Ee = Math.max(0, (c.contentWidthPx - s) / 2), ge = lHt, it = r, be = bWs.Provider, Je = de, Ue = pi(rPc, Tt.className), Pe = "main-bot-plane", Oe = Tt.style, Re = `${ok} transcript`, Me = pi(PJ_, Gt.className), Fe = me ? "true" : "false", we = "", $e = fe ? "true" : "false", Le = X, qe = Gt.style, Te = pi(MJ_, jt.className), Ce = "true", De = jt.style, ye = pi(DJ_, _e.className), e[33] = o, e[34] = r, e[35] = c.contentWidthPx, e[36] = fe, e[37] = me, e[38] = s, e[39] = de, e[40] = X, e[41] = be, e[42] = ge, e[43] = _e, e[44] = Ee, e[45] = ye, e[46] = Te, e[47] = Ce, e[48] = De, e[49] = Re, e[50] = Me, e[51] = Fe, e[52] = we, e[53] = $e, e[54] = Le, e[55] = qe, e[56] = Ue, e[57] = Pe, e[58] = Oe, e[59] = Je, e[60] = it;
  } else be = e[41], ge = e[42], _e = e[43], Ee = e[44], ye = e[45], Te = e[46], Ce = e[47], De = e[48], Re = e[49], Me = e[50], Fe = e[51], we = e[52], $e = e[53], Le = e[54], qe = e[55], Ue = e[56], Pe = e[57], Oe = e[58], Je = e[59], it = e[60];
  const rt = `${j.totalSizePx}px`;
  let Ke;
  e[61] !== _e.style || e[62] !== rt ? (Ke = {
    ..._e.style,
    height: rt
  }, e[61] = _e.style, e[62] = rt, e[63] = Ke) : Ke = e[63];
  let nt;
  if (e[64] !== re || e[65] !== h || e[66] !== ce || e[67] !== Y || e[68] !== l || e[69] !== j.rows || e[70] !== Ee) {
    let Tt;
    e[72] !== re || e[73] !== h || e[74] !== ce || e[75] !== Y || e[76] !== l || e[77] !== Ee ? (Tt = Gt => {
      const jt = String(Gt.model.rowId);
      if (jt === lrn) return P7(eJT, {
        attachRowElements: re,
        topPx: Gt.topPx
      }, jt);
      const Ft = ce.get(jt);
      return Ft === void 0 ? null : P7(tJT, {
        attachRowElements: re,
        enter: !h.has(jt),
        model: Ft,
        onDisclosureGesture: Y,
        onEntered: oe,
        onReply: l,
        stackRoomPx: Ft.row.kind === "tailStatus" ? Ee : 0,
        topPx: Gt.topPx
      }, jt);
    }, e[72] = re, e[73] = h, e[74] = ce, e[75] = Y, e[76] = l, e[77] = Ee, e[78] = Tt) : Tt = e[78], nt = j.rows.map(Tt), e[64] = re, e[65] = h, e[66] = ce, e[67] = Y, e[68] = l, e[69] = j.rows, e[70] = Ee, e[71] = nt;
  } else nt = e[71];
  let ze;
  e[79] !== te || e[80] !== ye || e[81] !== Ke || e[82] !== nt ? (ze = P7("div", {
    className: ye,
    ref: te,
    style: Ke,
    children: nt
  }), e[79] = te, e[80] = ye, e[81] = Ke, e[82] = nt, e[83] = ze) : ze = e[83];
  let ct;
  e[84] !== Te || e[85] !== Ce || e[86] !== De || e[87] !== ze ? (ct = P7("div", {
    className: Te,
    "data-react-transcript": Ce,
    style: De,
    children: ze
  }), e[84] = Te, e[85] = Ce, e[86] = De, e[87] = ze, e[88] = ct) : ct = e[88];
  let ht;
  e[89] !== Re || e[90] !== Me || e[91] !== Fe || e[92] !== we || e[93] !== $e || e[94] !== Le || e[95] !== qe || e[96] !== ct ? (ht = P7("div", {
    "aria-label": Re,
    className: Me,
    "data-main-bot-plane-pinned": Fe,
    "data-project-send-message-layout": we,
    "data-scroll-at-top": $e,
    ref: Le,
    style: qe,
    children: ct
  }), e[89] = Re, e[90] = Me, e[91] = Fe, e[92] = we, e[93] = $e, e[94] = Le, e[95] = qe, e[96] = ct, e[97] = ht) : ht = e[97];
  let xe;
  e[98] !== o || e[99] !== me ? (xe = Ma(Xce.scrollToBottom, Xce.scrollToBottomOffset(o + Dwe[3]), me ? Xce.scrollToBottomHidden : Xce.scrollToBottomVisible), e[98] = o, e[99] = me, e[100] = xe) : xe = e[100];
  const lt = me || void 0,
    He = me ? "false" : "true";
  let Ne;
  e[101] === Symbol.for("react.memo_cache_sentinel") ? (Ne = P7(to, {
    title: "Scroll to bottom"
  }), e[101] = Ne) : Ne = e[101];
  let tt;
  e[102] !== de ? (tt = () => de.scrollToBottom(), e[102] = de, e[103] = tt) : tt = e[103];
  const ot = me ? Xce.scrollToBottomButtonHidden : Xce.scrollToBottomButton,
    gt = me ? -1 : void 0;
  let pt;
  e[104] !== tt || e[105] !== ot || e[106] !== gt ? (pt = P7(Cs, {
    content: Ne,
    children: P7(dW_, {
      "aria-label": "Scroll to bottom",
      icon: "arrow-down",
      onClick: tt,
      rootStyle: ot,
      tabIndex: gt
    })
  }), e[104] = tt, e[105] = ot, e[106] = gt, e[107] = pt) : pt = e[107];
  let mt;
  e[108] !== xe || e[109] !== lt || e[110] !== He || e[111] !== pt ? (mt = P7("div", {
    ...xe,
    "aria-hidden": lt,
    "data-component": "main-bot-scroll-to-bottom",
    "data-visible": He,
    children: pt
  }), e[108] = xe, e[109] = lt, e[110] = He, e[111] = pt, e[112] = mt) : mt = e[112];
  let bt;
  e[113] !== Ue || e[114] !== Pe || e[115] !== Oe || e[116] !== ht || e[117] !== mt ? (bt = DWs("div", {
    className: Ue,
    "data-component": Pe,
    style: Oe,
    children: [ht, mt]
  }), e[113] = Ue, e[114] = Pe, e[115] = Oe, e[116] = ht, e[117] = mt, e[118] = bt) : bt = e[118];
  let It;
  e[119] !== be || e[120] !== Je || e[121] !== bt ? (It = P7(be, {
    value: Je,
    children: bt
  }), e[119] = be, e[120] = Je, e[121] = bt, e[122] = It) : It = e[122];
  let Et;
  return e[123] !== ge || e[124] !== it || e[125] !== It ? (Et = P7(ge, {
    ...it,
    children: It
  }), e[123] = ge, e[124] = it, e[125] = It, e[126] = Et) : Et = e[126], Et;
}
function iJT(t) {
  return t.id;
}
function rJT(t) {
  return [t.id, t];
}
function sJT(t) {
  return t.id;
}
function oJT() {
  return m9l(null);
}
var yJ_,
  SJ_,
  kJ_,
  wJ_,
  lLc,
  CJ_,
  lrn,
  TJ_,
  EJ_,
  NWs,
  IJ_,
  xJ_,
  AJ_,
  RJ_,
  Xce,
  PJ_,
  MJ_,
  DJ_,
  cLc,
  NJ_,
  LWs,
  LJ_,
  OJ_ = L({
    "main-bot-plane.react.js"() {
      "use strict";

      E(), Rt(), eOi(), dCs(), nf(), pLn(), pW_(), K7e(), zie(), yWs(), CWs(), TWs(), oLc(), yWs(), yJ_ = {
        "--composer-messages-bottom-inset": "glass-16ga4c6",
        $$css: !0
      }, SJ_ = {
        keTefX: "glass-4lel18",
        kzqmXN: "glass-5lhr3w",
        $$css: !0
      }, kJ_ = 250, wJ_ = 2, lLc = 1200, CJ_ = "tail", lrn = "main-bot:tail", TJ_ = ZLi("body"), EJ_ = ZLi("tail"), NWs = Dwe[6], IJ_ = NWs - xZt, xJ_ = `calc(${dwe.paddingBlock} + 1px + (${H7r.lineHeight} - ${Dwe[5]}px) / 2)`, AJ_ = `calc(${dwe.paddingInline} + 1px)`, RJ_ = {
        nearBottomThresholdPx: P8l,
        userInputWindowMs: kJ_,
        driftTolerancePx: wJ_,
        gapPx: Wie(xZt)
      }, Xce = {
        scroll: {
          kVAEAm: "glass-1n2onr6",
          kORKVm: "glass-1odjw0f",
          kXHlph: "glass-6ikm8r",
          kZKoxP: "glass-5yr21d",
          kSOgLn: "glass-1xzczws",
          $$css: !0
        },
        scrollBottomInset: t => [yJ_, {
          "--x---composer-messages-bottom-inset": `${t}px` != null ? `${t}px` : void 0
        }],
        shell: t => [SJ_, {
          ks0D6T: t != null ? "glass-f68679" : t,
          $$css: !0
        }, {
          "--x-marginInlineStart": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`max(0px, (100cqw - ${t}px) / 2)`),
          "--x-maxWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t),
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(100% - max(0px, (100cqw - ${t}px) / 2))`)
        }],
        laneMessage: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        laneMessageInset: t => [{
          kE3dHu: t != null ? "glass-13e46o5" : t,
          $$css: !0
        }, {
          "--x-paddingLeft": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        avatarSlot: {
          kzqmXN: "glass-16bvwqk",
          kZKoxP: "glass-1a6rlst",
          kmuXW: "glass-2lah0s",
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          $$css: !0
        },
        avatarSlotOffset: t => [{
          k1K539: t != null ? "glass-14fwe3t" : t,
          $$css: !0
        }, {
          "--x-marginBottom": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        avatarSlotBesideLine: {
          k1K539: "glass-1fn8gku",
          $$css: !0
        },
        avatarSlotStacked: {
          kjj79g: "glass-13a6bvl",
          $$css: !0
        },
        scrollToBottomOffset: t => [{
          krVfgx: t != null ? "glass-1nqzi6q" : t,
          $$css: !0
        }, {
          "--x-bottom": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        scrollToBottom: {
          kVAEAm: "glass-10l6tqk",
          kkqhue: "glass-17y0mx6",
          k1xSpc: "glass-78zum5",
          kjj79g: "glass-l56j7k",
          kY2c9j: "glass-1nxvy1v",
          kfzvcC: "glass-47corl",
          k1ekBW: "glass-19991ni",
          kAMwcw: "glass-6tor67",
          $$css: !0
        },
        scrollToBottomVisible: {
          kSiTet: "glass-1hc1fzr",
          kIyJzY: "glass-g3p6pi",
          $$css: !0
        },
        scrollToBottomHidden: {
          kSiTet: "glass-g01cxk",
          kIyJzY: "glass-7pq1vu",
          $$css: !0
        },
        scrollToBottomButton: {
          kfzvcC: "glass-67bb7w",
          $$css: !0
        },
        scrollToBottomButtonHidden: {
          kfzvcC: "glass-47corl",
          $$css: !0
        }
      }, PJ_ = "composer-messages-container virtualized-composer-messages-scroll-container", MJ_ = "virtualized-composer-messages-content-shell", DJ_ = "virtualized-composer-messages-virtual-plane", cLc = "virtualized-composer-messages-row", NJ_ = "virtualized-composer-messages-row-body", LWs = new Map(), LJ_ = {
        rows: [],
        localRevisions: LWs,
        mintedById: new Map(),
        models: []
      };
    }
  });
import { c as FJ_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { use as aJT } from "./react-runtime/react/esm-index-production.js";
import { jsx as DDt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uLc(t) {
  const e = FJ_(5),
    {
      bottomInsetPx: n
    } = t;
  let i;
  e[0] !== n ? (i = Ma(crn.column, crn.clearOfComposer(n)), e[0] = n, e[1] = i) : i = e[1];
  let r;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = DDt(iJ, {
    ariaLabel: "Loading conversation"
  }), e[2] = r) : r = e[2];
  let s;
  return e[3] !== i ? (s = DDt("div", {
    ...i,
    "data-component": "main-bot-loading",
    children: r
  }), e[3] = i, e[4] = s) : s = e[4], s;
}
function lJT(t) {
  const e = FJ_(25),
    {
      initialReplay: n,
      status: i,
      projection: r,
      conversation: s,
      maxWidthPx: o,
      bottomInsetPx: a,
      navigationRef: l,
      onReply: c
    } = t;
  if (aJT(n), i.kind === "refused") {
    let d;
    e[0] !== a ? (d = Ma(crn.column, crn.clearOfComposer(a)), e[0] = a, e[1] = d) : d = e[1];
    const h = `${ok} cannot show this chat: ${i.message}`;
    let p;
    e[2] !== i.reopen ? (p = {
      label: "Try Again",
      onClick: i.reopen
    }, e[2] = i.reopen, e[3] = p) : p = e[3];
    let f;
    e[4] !== h || e[5] !== p ? (f = DDt(yp, {
      body: h,
      cta: p
    }), e[4] = h, e[5] = p, e[6] = f) : f = e[6];
    let g;
    return e[7] !== d || e[8] !== f ? (g = DDt("div", {
      ...d,
      "data-component": "main-bot-refused",
      children: f
    }), e[7] = d, e[8] = f, e[9] = g) : g = e[9], g;
  }
  if (r.isEmpty && i.kind === "reading") {
    let d;
    return e[10] !== a ? (d = DDt(uLc, {
      bottomInsetPx: a
    }), e[10] = a, e[11] = d) : d = e[11], d;
  }
  if (r.isEmpty) {
    let d;
    e[12] !== a ? (d = Ma(crn.column, crn.clearOfComposer(a)), e[12] = a, e[13] = d) : d = e[13];
    let h;
    e[14] === Symbol.for("react.memo_cache_sentinel") ? (h = DDt(INc, {}), e[14] = h) : h = e[14];
    let p;
    return e[15] !== d ? (p = DDt("div", {
      ...d,
      "data-component": "main-bot-empty",
      children: h
    }), e[15] = d, e[16] = p) : p = e[16], p;
  }
  let u;
  return e[17] !== a || e[18] !== s || e[19] !== o || e[20] !== l || e[21] !== c || e[22] !== r.isGenerating || e[23] !== r.rows ? (u = DDt(bJ_, {
    bottomInsetPx: a,
    conversation: s,
    isGenerating: r.isGenerating,
    maxWidthPx: o,
    navigationRef: l,
    onReply: c,
    rows: r.rows
  }), e[17] = a, e[18] = s, e[19] = o, e[20] = l, e[21] = c, e[22] = r.isGenerating, e[23] = r.rows, e[24] = u) : u = e[24], u;
}
var crn,
  cJT = L({
    "main-bot-transcript-list.react.js"() {
      "use strict";

      E(), Rt(), nf(), zie(), RNc(), OJ_(), crn = {
        column: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          kAzted: "glass-2lwn1j",
          kzqmXN: "glass-h8yej3",
          $$css: !0
        },
        clearOfComposer: t => [{
          kGO01o: t != null ? "glass-jqpyvm" : t,
          $$css: !0
        }, {
          "--x-paddingBottom": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }]
      };
    }
  });
import { c as uJT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Suspense as dJT, useRef as hJT, useState as pJT } from "./react-runtime/react/esm-index-production.js";
import { jsx as apt, jsxs as mJT } from "./react-runtime/react/esm-jsx-runtime-production.js";