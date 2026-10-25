function vcv(e) {
  const t = wJe(24),
    {
      count: n,
      progressStatus: i,
      tailStatus: r,
      runningTaskStatus: s,
      settledVerb: o,
      duration: a
    } = e,
    c = HE().projectAgentToolRows === !0;
  let l;
  t[0] !== s || t[1] !== r ? (l = r ?? {
    action: s ?? "",
    loading: !0,
    priority: "running"
  }, t[0] = s, t[1] = r, t[2] = l) : l = t[2];
  const {
      statusText: u,
      updatesInPlace: h
    } = sou(l),
    p = o === void 0,
    g = p && i !== void 0,
    f = p ? i ?? u : "",
    v = n === void 0 ? void 0 : "Working",
    b = p ? f.length > 0 || n !== void 0 ? f : "Working" : o;
  let y;
  t[3] !== a || t[4] !== p ? (y = F => buu.has(F) ? uUe(H3s, {
    children: [F, " ", SN("span", {
      "data-slot": "project-work-group-duration-value",
      className: "ui-1e4uaio",
      children: SN(sJe, {
        clipping: "none",
        size: "inherit",
        text: a ?? ""
      })
    })]
  }) : p && F.length > 0 ? SN(Oyt, {
    color: "inherit",
    children: F
  }) : F, t[3] = a, t[4] = p, t[5] = y) : y = t[5];
  const w = y;
  let E;
  t[6] !== n || t[7] !== c || t[8] !== v ? (E = c ? SN(bcv, {
    count: n,
    verb: v
  }) : SN(_cv, {
    count: n,
    verb: v
  }), t[6] = n, t[7] = c, t[8] = v, t[9] = E) : E = t[9];
  const x = p ? "project-work-group-status" : "project-work-group-duration",
    A = p && !g && h;
  let M;
  t[10] !== b || t[11] !== w || t[12] !== A ? (M = SN(sJe, {
    disabled: A,
    renderText: w,
    size: "inherit",
    text: b
  }), t[10] = b, t[11] = w, t[12] = A, t[13] = M) : M = t[13];
  let D;
  t[14] !== a || t[15] !== p ? (D = p || a === void 0 ? null : SN("span", {
    "data-slot": "project-work-group-duration-label",
    className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-6ikm8r ui-10wlt62 ui-zpqnlu ui-jlip5",
    children: ` ${a}`
  }), t[14] = a, t[15] = p, t[16] = D) : D = t[16];
  let L;
  t[17] !== x || t[18] !== M || t[19] !== D ? (L = uUe("span", {
    "data-slot": x,
    className: "ui-euugli",
    children: [M, D]
  }), t[17] = x, t[18] = M, t[19] = D, t[20] = L) : L = t[20];
  let O;
  return t[21] !== E || t[22] !== L ? (O = uUe("span", {
    className: "ui-78zum5 ui-6s0dn4",
    children: [E, L]
  }), t[21] = E, t[22] = L, t[23] = O) : O = t[23], O;
}
function _cv(e) {
  const t = wJe(20),
    {
      count: n,
      verb: i
    } = e,
    r = Scv(n),
    s = n !== void 0,
    o = i === void 0 ? "" : s ? `${n} ${i}` : i;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "ui-wz0xwf ui-131gcsw ui-7hfw76 ui-4wkmsb ui-me8ptd ui-ptf4uz"
    },
    1: {
      className: "ui-wz0xwf ui-7hfw76 ui-4wkmsb ui-me8ptd ui-ptf4uz ui-1y6fwsi"
    }
  }, t[0] = a) : a = t[0];
  const c = a[!!s << 0];
  let l;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-13a6bvl ui-euugli ui-g01cxk ui-19991ni ui-4wkmsb ui-me8ptd ui-ptf4uz"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-13a6bvl ui-euugli ui-19991ni ui-4wkmsb ui-me8ptd ui-ptf4uz ui-1hc1fzr"
    }
  }, t[1] = l) : l = t[1];
  const u = l[!!s << 0];
  let h;
  t[2] !== r ? (h = r === void 0 ? null : uUe("span", {
    className: "ui-3nfvp2 ui-2lah0s",
    children: [SN(sJe, {
      clipping: "none",
      size: "inherit",
      text: r
    }), "\xA0"]
  }), t[2] = r, t[3] = h) : h = t[3];
  let p;
  t[4] !== u || t[5] !== h ? (p = SN("span", {
    ...u,
    children: h
  }), t[4] = u, t[5] = h, t[6] = p) : p = t[6];
  let g;
  t[7] !== c || t[8] !== p ? (g = SN("span", {
    ...c,
    children: p
  }), t[7] = c, t[8] = p, t[9] = g) : g = t[9];
  let f;
  t[10] !== i ? (f = SN(ycv, {
    verb: i
  }), t[10] = i, t[11] = f) : f = t[11];
  let v;
  t[12] !== g || t[13] !== f ? (v = uUe("span", {
    "aria-hidden": !0,
    "data-slot": "project-work-group-action",
    className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-jlip5",
    children: [g, f]
  }), t[12] = g, t[13] = f, t[14] = v) : v = t[14];
  let b;
  t[15] !== o ? (b = SN("span", {
    "data-slot": "project-work-group-action-label",
    className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-6ikm8r ui-10wlt62 ui-zpqnlu ui-jlip5",
    children: o
  }), t[15] = o, t[16] = b) : b = t[16];
  let y;
  return t[17] !== b || t[18] !== v ? (y = uUe(H3s, {
    children: [v, b]
  }), t[17] = b, t[18] = v, t[19] = y) : y = t[19], y;
}
function bcv(e) {
  const t = wJe(6),
    {
      count: n,
      verb: i
    } = e,
    r = i === void 0 ? "" : n === void 0 ? i : `${n} ${i}`;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-jlip5"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-jlip5 ui-ob55sx"
    }
  }, t[0] = s) : s = t[0];
  const o = s[(r.length > 0) << 0];
  let a;
  t[1] !== r ? (a = SN(sJe, {
    clipping: "none",
    size: "inherit",
    text: r
  }), t[1] = r, t[2] = a) : a = t[2];
  let c;
  return t[3] !== o || t[4] !== a ? (c = SN("span", {
    "data-slot": "project-work-group-action",
    ...o,
    children: a
  }), t[3] = o, t[4] = a, t[5] = c) : c = t[5], c;
}
function ycv(e) {
  const t = wJe(16),
    {
      verb: n
    } = e,
    i = fuu(null),
    [r, s] = AAn(void 0);
  let o, a;
  t[0] !== n ? (o = () => {
    if (n === void 0) {
      s(0);
      return;
    }
    const v = i.current;
    if (v === null) return;
    const b = () => {
      const w = v.getBoundingClientRect().width;
      s(w > 0 ? w : void 0);
    };
    if (b(), typeof ResizeObserver > "u") return;
    const y = new ResizeObserver(b);
    return y.observe(v), () => y.disconnect();
  }, a = [n], t[0] = n, t[1] = o, t[2] = a) : (o = t[1], a = t[2]), mcv(o, a);
  let c;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-wz0xwf ui-1eb9911 ui-2lah0s ui-ob55sx ui-2i4xyo ui-4wkmsb ui-me8ptd ui-ptf4uz"
    },
    1: {
      className: "ui-wz0xwf ui-1eb9911 ui-2lah0s ui-2i4xyo ui-4wkmsb ui-me8ptd ui-ptf4uz ui-14z9mp"
    }
  }, t[3] = c) : c = t[3];
  const l = c[(n === void 0) << 0];
  let u;
  t[4] !== l.style || t[5] !== r ? (u = r === void 0 ? l.style : {
    ...l.style,
    width: r
  }, t[4] = l.style, t[5] = r, t[6] = u) : u = t[6];
  let h;
  t[7] !== n ? (h = SN("span", {
    ref: i,
    className: "ui-1azrgbz ui-1lqcxt8 ui-ezivpi ui-lshs6z ui-jlip5",
    children: n
  }), t[7] = n, t[8] = h) : h = t[8];
  const p = n ?? "";
  let g;
  t[9] !== p ? (g = SN("span", {
    className: "ui-1azrgbz ui-3nfvp2 ui-euugli ui-6ikm8r ui-10wlt62",
    children: SN(sJe, {
      clipping: "none",
      size: "inherit",
      text: p
    })
  }), t[9] = p, t[10] = g) : g = t[10];
  let f;
  return t[11] !== l.className || t[12] !== u || t[13] !== h || t[14] !== g ? (f = uUe("span", {
    className: l.className,
    "data-slot": "project-work-group-verb",
    style: u,
    children: [h, g]
  }), t[11] = l.className, t[12] = u, t[13] = h, t[14] = g, t[15] = f) : f = t[15], f;
}
function Scv(e) {
  const t = wJe(3),
    [n, i] = AAn(e);
  let r, s;
  return t[0] !== e ? (r = () => {
    if (e !== void 0) {
      i(e);
      return;
    }
    const o = window.setTimeout(() => i(void 0), ROs * 2);
    return () => window.clearTimeout(o);
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), vuu(r, s), e ?? n;
}
function kcv(e) {
  const t = wJe(3),
    {
      row: n
    } = e,
    i = wcv(n.startMs);
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = qr({
    rootClass: "agent-transcript-work-group",
    stylexStyles: C1e.root
  }), t[0] = r) : r = t[0];
  const s = r;
  let o;
  return t[1] !== i ? (o = SN("div", {
    className: s.className,
    style: s.style,
    children: SN("div", {
      className: "ui-step-group-header",
      children: SN(Qee, {
        action: "Working",
        className: "ui-step-group-collapsible agent-transcript-work-group-collapsible",
        details: i,
        expandable: !1,
        open: !1,
        tabularNums: !0,
        tone: "tertiary"
      })
    })
  }), t[1] = i, t[2] = o) : o = t[2], o;
}
function wcv(e) {
  const t = wJe(5),
    [n, i] = AAn(Ccv);
  let r, s;
  if (t[0] !== e ? (r = () => {
    if (e === void 0) return;
    const c = setInterval(() => i(Date.now()), 1e3);
    return () => clearInterval(c);
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), vuu(r, s), e === void 0) return;
  const o = Math.max(0, n - e);
  let a;
  return t[3] !== o ? (a = D3s(o), t[3] = o, t[4] = a) : a = t[4], `for ${a}`;
}
function Ccv() {
  return Date.now();
}
function Tcv(e) {
  const t = _uu(e);
  return t === void 0 ? void 0 : `for ${t}`;
}
function _uu(e) {
  return e === void 0 ? void 0 : D3s(e);
}
var buu,
  Ecv = W({
    "AgentTranscriptWorkGroup.js"() {
      "use strict";

      I(), zQe(), LFs(), yN(), pAn(), aFs(), TAn(), yh(), P_e(), D3i(), buu = new Set(["Worked", "Initialized project"]);
    }
  });
function XBi(e) {
  return (e.kind === "turnActions" || e.kind === "endOfTurnSummary") && e.isPending === !0;
}
function yuu(e, t) {
  let n = e.length;
  for (; n > 0;) {
    const i = t(e[n - 1]);
    if (i === void 0 || !XBi(i)) break;
    n -= 1;
  }
  return n;
}
function Suu(e, t) {
  if (t.length === 0) return [...e];
  const n = yuu(e, i => i);
  return [...e.slice(0, n), ...t, ...e.slice(n)];
}
var W3s,
  G3s,
  RAn = W({
    "turn-footer-reservation.js"() {
      "use strict";

      I(), W3s = 180, G3s = 36;
    }
  });
import { jsx as Sk, jsxs as Icv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xcv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function kuu(e, {
  markdown: t = !1,
  inset: n = !0,
  toolContentGap: i = !1,
  cardOutdent: r = !1,
  opposedMessageHuman: s = !1,
  stepGap: o,
  minHeight: a,
  messageId: c
} = {}) {
  const l = i && o !== void 0 ? {
      "--step-gap": `${o}px`
    } : void 0,
    u = a !== void 0 && a > 0 ? {
      minHeight: `${a}px`
    } : void 0,
    h = qr({
      rootClass: `agent-transcript-row ${e}`,
      stylexStyles: [E1e.row, n ? E1e.rowInset : null, t ? E1e.rowMarkdown : null, s ? E1e.humanOpposedMessage : null, i ? E1e.toolRowContentGap : null, r && n ? E1e.toolRowCardOutdent : null],
      style: l || u ? {
        ...l,
        ...u
      } : void 0
    });
  return c !== void 0 && c.length > 0 ? {
    ...h,
    "data-message-id": c
  } : h;
}
function wuu(e, {
  activityGroupControl: t,
  workGroupControl: n,
  onBeforeDisclosureChange: i
}) {
  if (e.onActivate !== void 0) return e;
  const r = e.activatesWorkGroup;
  if (r !== void 0 && n !== void 0) return {
    ...e,
    onActivate: () => {
      i?.(), n.onOpenChange({
        kind: "workGroup",
        ...r
      }, !0);
    }
  };
  const s = e.activatesActivityGroup;
  return s !== void 0 && t !== void 0 ? {
    ...e,
    onActivate: () => {
      t.onOpenChange({
        kind: "activityGroup",
        ...s
      }, !0, i ?? (() => {}));
    }
  } : e;
}
function _St(e) {
  const t = xcv(222),
    {
      row: n,
      activityStepGap: i,
      activityGroupControl: r,
      workGroupControl: s,
      notificationControl: o,
      insetRow: a
    } = e,
    c = a === void 0 ? !0 : a,
    l = HE();
  let u;
  t[0] !== n.sourceIds[0] ? (u = (p, g) => kuu(p, {
    ...g,
    messageId: n.sourceIds[0]
  }), t[0] = n.sourceIds[0], t[1] = u) : u = t[1];
  const h = u;
  switch (n.kind) {
    case "human":
      {
        const p = l.messageLayout === "opposed",
          g = n.entry.display;
        let f;
        t[2] !== l || t[3] !== g ? (f = g === void 0 ? void 0 : l.renderHumanRow?.(g), t[2] = l, t[3] = g, t[4] = f) : f = t[4];
        const v = f,
          b = p ? n.humanBubbleConnections : void 0;
        let y;
        t[5] !== v || t[6] !== b?.above || t[7] !== b?.below || t[8] !== g?.presentation || t[9] !== p || t[10] !== n.entry.message ? (y = v == null ? Sk(Gov, {
          connectedAbove: b?.above,
          connectedBelow: b?.below,
          hug: p,
          message: n.entry.message
        }) : g?.presentation === "bare" ? v : Sk(bVf, {
          connectedAbove: b?.above,
          connectedBelow: b?.below,
          hug: p,
          children: v
        }), t[5] = v, t[6] = b?.above, t[7] = b?.below, t[8] = g?.presentation, t[9] = p, t[10] = n.entry.message, t[11] = y) : y = t[11];
        const w = y;
        let E;
        t[12] !== p || t[13] !== h ? (E = h("agent-transcript-row-human", {
          inset: !1,
          opposedMessageHuman: p
        }), t[12] = p, t[13] = h, t[14] = E) : E = t[14];
        let x;
        t[15] !== p ? (x = p ? {
          "data-opposed-message-human": ""
        } : {}, t[15] = p, t[16] = x) : x = t[16];
        let A;
        return t[17] !== w || t[18] !== E || t[19] !== x ? (A = Sk("div", {
          ...E,
          ...x,
          children: w
        }), t[17] = w, t[18] = E, t[19] = x, t[20] = A) : A = t[20], A;
      }
    case "subscriptionEvents":
      {
        const p = l.onSubscriptionEventOpen ?? l.onUrlClick,
          g = l.onLinkTargetContextMenu;
        let f;
        if (t[21] !== g || t[22] !== p || t[23] !== n.events) {
          let E;
          t[25] !== g || t[26] !== p ? (E = x => {
            const A = x.url,
              M = A !== void 0 && p !== void 0 ? () => p(A) : void 0;
            return {
              source: x.source,
              headline: x.headline,
              detail: x.detail,
              ...(M !== void 0 ? {
                onOpen: M
              } : {}),
              ...(A !== void 0 && g !== void 0 ? {
                onContextMenu: D => g(D.nativeEvent, {
                  kind: "url",
                  href: A,
                  open: M
                })
              } : {})
            };
          }, t[25] = g, t[26] = p, t[27] = E) : E = t[27], f = n.events.map(E), t[21] = g, t[22] = p, t[23] = n.events, t[24] = f;
        } else f = t[24];
        const v = f;
        let b;
        t[28] !== c || t[29] !== h ? (b = h("agent-transcript-row-subscription-events", {
          inset: c
        }), t[28] = c, t[29] = h, t[30] = b) : b = t[30];
        let y;
        t[31] !== v ? (y = Sk(auu, {
          events: v
        }), t[31] = v, t[32] = y) : y = t[32];
        let w;
        return t[33] !== b || t[34] !== y ? (w = Sk("div", {
          ...b,
          children: y
        }), t[33] = b, t[34] = y, t[35] = w) : w = t[35], w;
      }
    case "assistantMarkdown":
      {
        const p = l.messageLayout === "opposed";
        if (n.entry.loadFailed === !0) {
          let E;
          t[36] !== c || t[37] !== h ? (E = h("agent-transcript-row-markdown", {
            markdown: !0,
            inset: c
          }), t[36] = c, t[37] = h, t[38] = E) : E = t[38];
          let x;
          t[39] === Symbol.for("react.memo_cache_sentinel") ? (x = Sk(r0, {
            action: "Unable to load this message"
          }), t[39] = x) : x = t[39];
          let A;
          return t[40] !== E ? (A = Sk("div", {
            ...E,
            children: x
          }), t[40] = E, t[41] = A) : A = t[41], A;
        }
        let g;
        t[42] !== l.copyToClipboard || t[43] !== n.entry.isStreaming || t[44] !== n.entry.markdown ? (g = Sk(jtu, {
          message: n.entry.markdown,
          copyText: l.copyToClipboard,
          isStreaming: n.entry.isStreaming,
          allowMermaid: !0
        }), t[42] = l.copyToClipboard, t[43] = n.entry.isStreaming, t[44] = n.entry.markdown, t[45] = g) : g = t[45];
        const f = g,
          v = p ? n.sentBubbleConnections : void 0,
          b = v?.above === !0 && E1e.sentMessageBubbleConnectedAbove,
          y = v?.below === !0 && E1e.sentMessageBubbleConnectedBelow;
        let w;
        if (t[46] !== f || t[47] !== c || t[48] !== p || t[49] !== n.entry.isStreaming || t[50] !== n.entry.markdown || t[51] !== n.entry.reservedMinHeight || t[52] !== n.messageActions || t[53] !== h || t[54] !== v?.above || t[55] !== v?.below || t[56] !== b || t[57] !== y) {
          const E = [E1e.sentMessageBubble, b, y],
            x = n.entry.isStreaming !== !0 && n.entry.markdown.trim().length === 0 ? n.entry.reservedMinHeight : void 0;
          let A;
          t[59] !== c || t[60] !== h || t[61] !== x ? (A = h("agent-transcript-row-markdown", {
            markdown: !0,
            inset: c,
            minHeight: x
          }), t[59] = c, t[60] = h, t[61] = x, t[62] = A) : A = t[62], w = Sk("div", {
            ...A,
            children: p && n.messageActions !== void 0 && n.entry.markdown.trim().length > 0 ? Icv("div", {
              ...{
                0: {
                  className: "ui-78zum5 ui-uk3077 ui-vptqrk ui-euugli ui-1dgz34e ui-n6xul0 ui-1siixho ui-1vo6pt1"
                },
                1: {
                  className: "ui-78zum5 ui-uk3077 ui-vptqrk ui-euugli ui-1vo6pt1 ui-17k20vh"
                }
              }[(n.messageActions.isLatestMessage === !0) << 0],
              children: [Sk("div", {
                "data-connected-above": v?.above === !0 ? "" : void 0,
                "data-connected-below": v?.below === !0 ? "" : void 0,
                "data-sent-message-bubble": "",
                ...Pn(E, E1e.sentMessageBubbleInActionsLine),
                children: f
              }), Sk("div", {
                className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-4h82vs",
                children: Sk(Mav, {
                  context: n.messageActions
                })
              })]
            }) : p ? Sk("div", {
              "data-connected-above": v?.above === !0 ? "" : void 0,
              "data-connected-below": v?.below === !0 ? "" : void 0,
              "data-sent-message-bubble": "",
              ...Pn(E),
              children: f
            }) : f
          }), t[46] = f, t[47] = c, t[48] = p, t[49] = n.entry.isStreaming, t[50] = n.entry.markdown, t[51] = n.entry.reservedMinHeight, t[52] = n.messageActions, t[53] = h, t[54] = v?.above, t[55] = v?.below, t[56] = b, t[57] = y, t[58] = w;
        } else w = t[58];
        return w;
      }
    case "activity":
      {
        const p = n.entry.lane !== "shell" && n.entry.step.type === "tool-call" && n.entry.step.approval?.status !== "pending" && n.entry.step.toolCallVm.case !== "createPlanToolCall";
        let g;
        t[63] !== i || t[64] !== c || t[65] !== h || t[66] !== p ? (g = h("agent-transcript-row-activity", {
          inset: c,
          toolContentGap: !0,
          cardOutdent: p,
          stepGap: i
        }), t[63] = i, t[64] = c, t[65] = h, t[66] = p, t[67] = g) : g = t[67];
        let f;
        t[68] !== n.entry ? (f = Sk(SOs, {
          children: Sk(Gou, {
            defaultExpanded: !1,
            entry: n.entry
          })
        }), t[68] = n.entry, t[69] = f) : f = t[69];
        let v;
        return t[70] !== g || t[71] !== f ? (v = Sk("div", {
          ...g,
          children: f
        }), t[70] = g, t[71] = f, t[72] = v) : v = t[72], v;
      }
    case "activityGroup":
      {
        let p;
        t[73] !== c || t[74] !== h ? (p = h("agent-transcript-row-activity", {
          inset: c
        }), t[73] = c, t[74] = h, t[75] = p) : p = t[75];
        let g;
        t[76] !== r || t[77] !== i || t[78] !== n ? (g = Sk(knv, {
          control: r,
          row: n,
          stepGap: i
        }), t[76] = r, t[77] = i, t[78] = n, t[79] = g) : g = t[79];
        let f;
        return t[80] !== p || t[81] !== g ? (f = Sk("div", {
          ...p,
          children: g
        }), t[80] = p, t[81] = g, t[82] = f) : f = t[82], f;
      }
    case "toolPlaceholder":
      {
        let p;
        t[83] !== i || t[84] !== c || t[85] !== h ? (p = h("agent-transcript-row-tool-placeholder", {
          inset: c,
          toolContentGap: !0,
          stepGap: i
        }), t[83] = i, t[84] = c, t[85] = h, t[86] = p) : p = t[86];
        let g;
        t[87] !== n.entry ? (g = Sk(Vou, {
          entry: n.entry
        }), t[87] = n.entry, t[88] = g) : g = t[88];
        let f;
        return t[89] !== p || t[90] !== g ? (f = Sk("div", {
          ...p,
          children: g
        }), t[89] = p, t[90] = g, t[91] = f) : f = t[91], f;
      }
    case "hostRow":
      {
        const p = c && n.entry.bubbleLane !== !0 && typeof n.entry.content == "string";
        let g;
        t[92] !== h || t[93] !== p ? (g = h("agent-transcript-row-host", {
          inset: p
        }), t[92] = h, t[93] = p, t[94] = g) : g = t[94];
        let f;
        return t[95] !== n.entry.content || t[96] !== n.entry.subtype || t[97] !== g ? (f = Sk("div", {
          ...g,
          "data-host-row-subtype": n.entry.subtype,
          children: n.entry.content
        }), t[95] = n.entry.content, t[96] = n.entry.subtype, t[97] = g, t[98] = f) : f = t[98], f;
      }
    case "statusLine":
      {
        let p;
        t[99] !== c || t[100] !== h ? (p = h("agent-transcript-row-status-line", {
          inset: c
        }), t[99] = c, t[100] = h, t[101] = p) : p = t[101];
        const g = n.entry.isStreaming === !0;
        let f;
        t[102] !== n.entry.action || t[103] !== g ? (f = Sk(r0, {
          action: n.entry.action,
          loading: g
        }), t[102] = n.entry.action, t[103] = g, t[104] = f) : f = t[104];
        let v;
        return t[105] !== p || t[106] !== f ? (v = Sk("div", {
          ...p,
          children: f
        }), t[105] = p, t[106] = f, t[107] = v) : v = t[107], v;
      }
    case "tailStatus":
      {
        let p;
        t[108] !== h ? (p = h("agent-transcript-row-tail-status"), t[108] = h, t[109] = p) : p = t[109];
        let g;
        t[110] !== r || t[111] !== l.onBeforeTranscriptDisclosureChange || t[112] !== n.status || t[113] !== s ? (g = wuu(n.status, {
          activityGroupControl: r,
          workGroupControl: s,
          onBeforeDisclosureChange: l.onBeforeTranscriptDisclosureChange
        }), t[110] = r, t[111] = l.onBeforeTranscriptDisclosureChange, t[112] = n.status, t[113] = s, t[114] = g) : g = t[114];
        let f;
        t[115] !== g ? (f = Sk(oFs, {
          status: g
        }), t[115] = g, t[116] = f) : f = t[116];
        let v;
        return t[117] !== p || t[118] !== f ? (v = Sk("div", {
          ...p,
          children: f
        }), t[117] = p, t[118] = f, t[119] = v) : v = t[119], v;
      }
    case "notification":
      {
        let p;
        t[120] !== l || t[121] !== n.entry.count || t[122] !== n.entry.sourceIds ? (p = n.entry.count === 1 ? l.renderNotificationLine?.({
          sourceIds: n.entry.sourceIds
        }) : void 0, t[120] = l, t[121] = n.entry.count, t[122] = n.entry.sourceIds, t[123] = p) : p = t[123];
        const g = p;
        let f;
        t[124] !== c || t[125] !== h ? (f = h("agent-transcript-row-notification", {
          inset: c
        }), t[124] = c, t[125] = h, t[126] = f) : f = t[126];
        let v;
        t[127] !== i || t[128] !== g ? (v = g === void 0 ? void 0 : Sk("div", {
          ...kuu("agent-transcript-row-activity", {
            inset: !1,
            toolContentGap: !0,
            stepGap: i
          }),
          children: Sk(SOs, {
            children: g
          })
        }), t[127] = i, t[128] = g, t[129] = v) : v = t[129];
        let b;
        t[130] !== i || t[131] !== o || t[132] !== s ? (b = M => Sk(_St, {
          activityStepGap: i,
          insetRow: !1,
          row: M,
          workGroupControl: s,
          notificationControl: o
        }), t[130] = i, t[131] = o, t[132] = s, t[133] = b) : b = t[133];
        let y;
        t[134] !== o || t[135] !== n ? (y = o ? o.isOpen(n) : void 0, t[134] = o, t[135] = n, t[136] = y) : y = t[136];
        let w;
        t[137] !== o || t[138] !== n ? (w = o ? M => o.onOpenChange(n, M) : void 0, t[137] = o, t[138] = n, t[139] = w) : w = t[139];
        let E;
        t[140] !== l || t[141] !== n.sourceIds ? (E = l.onNotificationNavigate && n.sourceIds.length > 0 ? M => l.onNotificationNavigate?.(n.sourceIds, M) : void 0, t[140] = l, t[141] = n.sourceIds, t[142] = E) : E = t[142];
        let x;
        t[143] !== n || t[144] !== v || t[145] !== b || t[146] !== y || t[147] !== w || t[148] !== E ? (x = Sk(Ziv, {
          row: n,
          hostLine: v,
          renderRow: b,
          open: y,
          onOpenChange: w,
          onNavigate: E
        }), t[143] = n, t[144] = v, t[145] = b, t[146] = y, t[147] = w, t[148] = E, t[149] = x) : x = t[149];
        let A;
        return t[150] !== x || t[151] !== f ? (A = Sk("div", {
          ...f,
          children: x
        }), t[150] = x, t[151] = f, t[152] = A) : A = t[152], A;
      }
    case "workGroup":
      {
        let p;
        t[153] !== h ? (p = h("agent-transcript-row-work-group"), t[153] = h, t[154] = p) : p = t[154];
        let g;
        t[155] !== i || t[156] !== o || t[157] !== s ? (g = A => Sk(_St, {
          activityStepGap: i,
          insetRow: !1,
          row: A,
          workGroupControl: s,
          notificationControl: o
        }), t[155] = i, t[156] = o, t[157] = s, t[158] = g) : g = t[158];
        let f;
        t[159] !== n || t[160] !== s ? (f = s ? s.isOpen(n) : void 0, t[159] = n, t[160] = s, t[161] = f) : f = t[161];
        let v;
        t[162] !== n || t[163] !== s ? (v = s ? s.isLoading?.(n) ?? !1 : void 0, t[162] = n, t[163] = s, t[164] = v) : v = t[164];
        const b = s?.childrenVirtualized;
        let y;
        t[165] !== n || t[166] !== s ? (y = s?.hasRenderableChildren?.(n), t[165] = n, t[166] = s, t[167] = y) : y = t[167];
        let w;
        t[168] !== n || t[169] !== s ? (w = s ? A => s.onOpenChange(n, A) : void 0, t[168] = n, t[169] = s, t[170] = w) : w = t[170];
        let E;
        t[171] !== n || t[172] !== g || t[173] !== f || t[174] !== v || t[175] !== b || t[176] !== y || t[177] !== w ? (E = Sk(gcv, {
          row: n,
          renderRow: g,
          open: f,
          loading: v,
          childrenVirtualized: b,
          hasRenderableChildren: y,
          onOpenChange: w
        }), t[171] = n, t[172] = g, t[173] = f, t[174] = v, t[175] = b, t[176] = y, t[177] = w, t[178] = E) : E = t[178];
        let x;
        return t[179] !== E || t[180] !== p ? (x = Sk("div", {
          ...p,
          children: E
        }), t[179] = E, t[180] = p, t[181] = x) : x = t[181], x;
      }
    case "workInProgressHeader":
      {
        let p;
        t[182] !== h ? (p = h("agent-transcript-row-work-in-progress"), t[182] = h, t[183] = p) : p = t[183];
        let g;
        t[184] !== n ? (g = Sk(kcv, {
          row: n
        }), t[184] = n, t[185] = g) : g = t[185];
        let f;
        return t[186] !== p || t[187] !== g ? (f = Sk("div", {
          ...p,
          children: g
        }), t[186] = p, t[187] = g, t[188] = f) : f = t[188], f;
      }
    case "timeBoundary":
      {
        let p;
        t[189] !== h ? (p = h("agent-transcript-row-time-boundary", {
          inset: !1
        }), t[189] = h, t[190] = p) : p = t[190];
        let g;
        t[191] !== n ? (g = Sk(ucv, {
          row: n
        }), t[191] = n, t[192] = g) : g = t[192];
        let f;
        return t[193] !== p || t[194] !== g ? (f = Sk("div", {
          ...p,
          children: g
        }), t[193] = p, t[194] = g, t[195] = f) : f = t[195], f;
      }
    case "unreadDivider":
      {
        let p;
        t[196] !== c || t[197] !== h ? (p = h("agent-transcript-row-unread-divider", {
          inset: c
        }), t[196] = c, t[197] = h, t[198] = p) : p = t[198];
        let g;
        t[199] === Symbol.for("react.memo_cache_sentinel") ? (g = Sk(hcv, {}), t[199] = g) : g = t[199];
        let f;
        return t[200] !== p ? (f = Sk("div", {
          ...p,
          children: g
        }), t[200] = p, t[201] = f) : f = t[201], f;
      }
    case "turnActions":
      {
        let p;
        t[202] !== h ? (p = h("agent-transcript-row-turn-actions", {
          minHeight: G3s
        }), t[202] = h, t[203] = p) : p = t[203];
        const g = n.isPending === !0 ? !0 : void 0;
        let f;
        t[204] !== r || t[205] !== l || t[206] !== n || t[207] !== s ? (f = n.isPending === !0 ? n.tailStatus === void 0 ? null : Sk("div", {
          "data-slot": "turn-actions-tail-status",
          className: "ui-78zum5 ui-dt5ytf ui-l56j7k ui-t6xkjb ui-euugli",
          children: Sk(oFs, {
            status: wuu(n.tailStatus, {
              activityGroupControl: r,
              workGroupControl: s,
              onBeforeDisclosureChange: l.onBeforeTranscriptDisclosureChange
            })
          })
        }) : Sk(_av, {
          row: n
        }), t[204] = r, t[205] = l, t[206] = n, t[207] = s, t[208] = f) : f = t[208];
        let v;
        return t[209] !== p || t[210] !== g || t[211] !== f ? (v = Sk("div", {
          ...p,
          "data-pending": g,
          children: f
        }), t[209] = p, t[210] = g, t[211] = f, t[212] = v) : v = t[212], v;
      }
    case "endOfTurnSummary":
      {
        let p;
        t[213] !== l || t[214] !== n.isPending || t[215] !== n.pairIndex || t[216] !== n.turnBubbleIds ? (p = n.isPending === !0 ? void 0 : l.renderEndOfTurnSummary?.({
          turnBubbleIds: n.turnBubbleIds,
          pairIndex: n.pairIndex
        }), t[213] = l, t[214] = n.isPending, t[215] = n.pairIndex, t[216] = n.turnBubbleIds, t[217] = p) : p = t[217];
        const g = p;
        let f;
        t[218] === Symbol.for("react.memo_cache_sentinel") ? (f = {
          minHeight: `${W3s}px`
        }, t[218] = f) : f = t[218];
        const v = n.isPending === !0 ? !0 : void 0;
        let b;
        return t[219] !== g || t[220] !== v ? (b = Sk("div", {
          className: "agent-transcript-row agent-transcript-row-end-of-turn-summary",
          style: f,
          "data-pending": v,
          children: g
        }), t[219] = g, t[220] = v, t[221] = b) : b = t[221], b;
      }
    default:
      {
        const p = n;
        throw new Error(`Unhandled transcript row kind: ${p}`);
      }
  }
}
var E1e,
  Cuu = W({
    "AgentTranscriptRow.js"() {
      "use strict";

      I(), Ac(), yN(), c3i(), Yse(), zov(), pAn(), n3i(), erv(), Bav(), cuu(), aFs(), duu(), jou(), F3s(), guu(), Ecv(), COs(), zou(), RAn(), yh(), E1e = {
        row: {
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        rowInset: {
          kg3NbH: "ui-198po50",
          $$css: !0
        },
        rowMarkdown: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        humanOpposedMessage: {
          koQZXg: "ui-j2ki9f",
          $$css: !0
        },
        sentMessageBubbleConnectedAbove: {
          kIxVMA: "ui-1njmyyh",
          $$css: !0
        },
        sentMessageBubbleConnectedBelow: {
          kqGeR4: "ui-famn59",
          $$css: !0
        },
        sentMessageBubbleInActionsLine: {
          km5ZXQ: "ui-1yf7rl7",
          ks0D6T: "ui-8sagbx",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        sentMessageBubble: {
          kzqmXN: "ui-eq5yr9",
          kWkggS: "ui-1a2cwn6",
          kaIpWk: "ui-1nrqswy",
          kEafiO: "ui-uozvy8",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-byklpi",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-vvgp0w",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-14p79jd",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kGVxlE: "ui-e8b6fs",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1o7kk3e",
          koQZXg: "ui-1wt8hlc",
          km5ZXQ: "ui-w8v1rk",
          $$css: !0
        },
        toolRowContentGap: {
          "--ui-collapsible-content-gap": "ui-1y2xu63",
          $$css: !0
        },
        toolRowCardOutdent: {
          "--ui-tool-call-card-outdent": "ui-ncnlsq",
          $$css: !0
        }
      };
    }
  });
function Acv({
  rows: e,
  getTranscriptRow: t,
  getRoutedLabel: n
}) {
  for (let i = e.length - 1; i >= 0; i -= 1) {
    const r = t(e[i]);
    if (r === void 0 || r.kind !== "human" || HX(r) || F_e(r)) continue;
    const s = r.sourceIds[0];
    if (s === void 0) return;
    const o = n(s);
    return o === void 0 || o.length === 0 ? void 0 : {
      anchorIndex: i,
      humanSourceId: s,
      label: o
    };
  }
}
function Rcv(e) {
  const t = new Map();
  for (const [n, i] of e) {
    const {
      routedModelLabel: r,
      ...s
    } = i;
    Object.keys(s).length !== 0 && t.set(n, s);
  }
  return t;
}
var Mcv = W({
  "auto-routing-placement.js"() {
    "use strict";

    I(), Lde();
  }
});
function Dcv({
  rows: e,
  anchor: t,
  footerStartIndex: n,
  getTranscriptRow: i,
  getHumanRowIds: r,
  getPairIndex: s
}) {
  const o = (h, p) => {
      const g = h === void 0 ? void 0 : i(h);
      return g !== void 0 && p.includes(g.kind);
    },
    a = (h, p) => {
      let g = h;
      for (; g - 1 > p && o(e[g - 1], ["endOfTurnSummary"]);) g -= 1;
      return g;
    };
  if (t === void 0) {
    const h = a(n, -1),
      p = e[h - 1] ?? e[h];
    return {
      insertIndex: h,
      pairIndex: p === void 0 ? 0 : s(p)
    };
  }
  const c = e.findIndex(h => {
    const p = r(h);
    return p !== void 0 && Lcv(t, p);
  });
  if (c === -1) return;
  const l = s(e[c]);
  let u = c + 1;
  for (; u < n && s(e[u]) === l;) u += 1;
  if (u < n) for (; u - 1 > c && o(e[u - 1], ["timeBoundary", "unreadDivider"]);) u -= 1;
  return {
    insertIndex: a(u, c),
    pairIndex: l
  };
}
function Pcv({
  rows: e,
  cards: t,
  footerStartIndex: n,
  getTranscriptRow: i,
  getHumanRowIds: r,
  getPairIndex: s,
  createRow: o
}) {
  let a = n;
  for (const c of t) {
    const l = Dcv({
      rows: e,
      anchor: c.anchor,
      footerStartIndex: a,
      getTranscriptRow: i,
      getHumanRowIds: r,
      getPairIndex: s
    });
    l !== void 0 && (e.splice(l.insertIndex, 0, o(c, l.pairIndex)), a += 1);
  }
}
function Lcv(e, t) {
  const n = [t.bubbleId, t.serverBubbleId];
  return n.includes(e.bubbleId) || e.serverBubbleId !== void 0 && n.includes(e.serverBubbleId);
}
var Ncv = W({
  "host-card-placement.js"() {
    "use strict";

    I();
  }
});
function Ocv(e, t) {
  const n = [];
  let i = 0;
  for (; i < e.length;) {
    const r = e[i];
    if (!r) {
      i += 1;
      continue;
    }
    if (!j3s(r)) {
      n.push(r), i += 1;
      continue;
    }
    const s = Fcv(e, i, r.entry.taskKind, t);
    n.push(s.header), n.push(...s.visibleRows), i = s.nextIndex;
  }
  return n;
}
function Fcv(e, t, n, i) {
  let r = !1,
    s = !1,
    o = -1,
    a = 0,
    c = t;
  for (; c < e.length && ZBi(e[c], n);) {
    const y = c - t;
    let w = c + 1;
    for (; w < e.length && e[w]?.kind !== "human" && e[w]?.kind !== "notification" && !Wcv(e[w]);) w += 1;
    const E = e.slice(c + 1, w);
    if (i && w >= e.length) {
      s = !0, E.some(Euu) && (o = y + 1), c = w;
      break;
    }
    const x = E.findIndex($cv),
      A = E.some(Euu);
    if (x !== -1 && (a = y + 1), c = x === -1 ? w : c + 1 + x, A && (r = !0, !ZBi(e[c], n))) break;
  }
  const l = e.slice(t, c);
  let u = l.length;
  if (!s && (r || n === "subagent")) {
    const y = fBi(l.slice(a));
    y !== -1 && (u = a + y);
  } else o !== -1 && (u = o);
  const p = l.slice(0, u),
    g = l.slice(u),
    f = Bcv(p, n),
    v = f.filter(j3s);
  return {
    header: v.length === 1 ? Ucv(v[0], f.slice(1)) : Tuu(v, f, n, "group"),
    visibleRows: g,
    nextIndex: c
  };
}
function Bcv(e, t) {
  const n = [];
  let i = 0;
  for (; i < e.length;) {
    const r = e[i];
    if (!ZBi(r, t)) {
      hBi(r) && n.push(r), i += 1;
      continue;
    }
    let s = i + 1;
    for (; s < e.length && ZBi(e[s], t);) s += 1;
    const o = e.slice(i, s);
    n.push(o.length === 1 ? o[0] : Tuu(o, t === "subagent" ? o : [], t, "batch")), i = s;
  }
  return n;
}
function Ucv(e, t) {
  const n = [...e.collapsedRows, ...t];
  return {
    ...e,
    collapsedRows: n,
    sourceIds: Pde([e, ...t])
  };
}
function Tuu(e, t, n, i) {
  const r = e.flatMap(o => [...o.entry.sourceIds]),
    s = `notification:${i}:${r[0]}`;
  return {
    kind: "notification",
    rowId: s,
    entry: {
      kind: "notification",
      id: s,
      sourceIds: r,
      action: "Finished",
      taskKind: n,
      navigable: !1,
      count: e.reduce((o, a) => o + a.entry.count, 0)
    },
    sourceIds: Pde([...e, ...t]),
    collapsedRows: t
  };
}
function j3s(e) {
  return e?.kind === "notification";
}
function Euu(e) {
  return e.kind === "toolPlaceholder" ? !0 : e.kind === "activity" ? e.entry.step.type === "tool-call" : e.kind === "activityGroup" ? e.items.some(Hcv) : !1;
}