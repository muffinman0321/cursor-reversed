function dLc(t) {
  const e = uJT(59),
    {
      conversations: n,
      transcript: i,
      projection: r,
      navigationRef: s,
      composer: o,
      onRetry: a,
      onFocusIn: l,
      onReply: c
    } = t,
    u = d4n(!0),
    d = hJT(null),
    [h, p] = pJT(0),
    f = YAt(),
    g = k7l(),
    {
      links: _,
      projectArtifacts: b
    } = n;
  let y;
  e[0] !== f || e[1] !== _ || e[2] !== g ? (y = {
    copyToClipboard: f,
    ..._,
    onUrlClick: g
  }, e[0] = f, e[1] = _, e[2] = g, e[3] = y) : y = e[3];
  const S = y;
  let k;
  e[4] !== S || e[5] !== f || e[6] !== b ? (k = Q => ({
    ...S,
    assistantMarkdownComponents: b.markdownComponentsFor(Q, f),
    preprocessAssistantMarkdown: Plf
  }), e[4] = S, e[5] = f, e[6] = b, e[7] = k) : k = e[7];
  const w = k;
  let T;
  e[8] !== l ? (T = Q => {
    Q.currentTarget.contains(Q.relatedTarget) || l();
  }, e[8] = l, e[9] = T) : T = e[9];
  const I = T;
  let A, P, M, N, O, U, j, $, H, W, z;
  e[10] !== h || e[11] !== S || e[12] !== I || e[13] !== u || e[14] !== s || e[15] !== c || e[16] !== a || e[17] !== w || e[18] !== r || e[19] !== i ? (P = Ma(hLc.composer, hLc.composerMaxWidth(u)), z = "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-h8yej3 glass-1n2onr6", M = "main-bot-conversation", N = I, e[31] !== h || e[32] !== S || e[33] !== u || e[34] !== s || e[35] !== c || e[36] !== a || e[37] !== w || e[38] !== r || e[39] !== i ? (O = apt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-h8yej3",
    "data-component": "main-bot-transcript",
    children: i === void 0 ? apt(uLc, {
      bottomInsetPx: h
    }) : apt(dJT, {
      fallback: apt(uLc, {
        bottomInsetPx: h
      }),
      children: apt(MWs, {
        value: a,
        children: apt(sLc, {
          value: w,
          children: apt(lJT, {
            bottomInsetPx: h,
            conversation: S,
            initialReplay: i.initialReplay,
            maxWidthPx: u,
            navigationRef: s,
            onReply: c,
            projection: r,
            status: i.status
          })
        })
      })
    })
  }), e[31] = h, e[32] = S, e[33] = u, e[34] = s, e[35] = c, e[36] = a, e[37] = w, e[38] = r, e[39] = i, e[40] = O) : O = e[40], A = d6s, j = fJT, $ = !1, e[41] === Symbol.for("react.memo_cache_sentinel") ? (H = Q => p(Q.inputHeight), e[41] = H) : H = e[41], W = d, U = pi(YHi, P.className), e[10] = h, e[11] = S, e[12] = I, e[13] = u, e[14] = s, e[15] = c, e[16] = a, e[17] = w, e[18] = r, e[19] = i, e[20] = A, e[21] = P, e[22] = M, e[23] = N, e[24] = O, e[25] = U, e[26] = j, e[27] = $, e[28] = H, e[29] = W, e[30] = z) : (A = e[20], P = e[21], M = e[22], N = e[23], O = e[24], U = e[25], j = e[26], $ = e[27], H = e[28], W = e[29], z = e[30]);
  let K;
  e[42] !== o || e[43] !== P.style || e[44] !== U ? (K = apt("div", {
    className: U,
    "data-component": "main-bot-composer",
    ref: d,
    style: P.style,
    children: o
  }), e[42] = o, e[43] = P.style, e[44] = U, e[45] = K) : K = e[45];
  let G;
  e[46] !== A || e[47] !== K || e[48] !== j || e[49] !== $ || e[50] !== H || e[51] !== W ? (G = apt(A, {
    getHeaderElement: j,
    hasHeaderContent: $,
    onMeasurement: H,
    rootRef: W,
    children: K
  }), e[46] = A, e[47] = K, e[48] = j, e[49] = $, e[50] = H, e[51] = W, e[52] = G) : G = e[52];
  let Y;
  return e[53] !== M || e[54] !== N || e[55] !== O || e[56] !== G || e[57] !== z ? (Y = mJT("div", {
    className: z,
    "data-component": M,
    onFocus: N,
    children: [O, G]
  }), e[53] = M, e[54] = N, e[55] = O, e[56] = G, e[57] = z, e[58] = Y) : Y = e[58], Y;
}
function fJT() {
  return null;
}
var hLc,
  BJ_ = L({
    "main-bot-conversation-view.react.js"() {
      "use strict";

      E(), lp(), Rt(), nf(), Ltn(), vKe(), $7i(), K7e(), cJT(), oLc(), hLc = {
        composer: {
          "--agent-panel-followup-sidecar-track-width": "glass-3jl835",
          kB7OPa: "glass-9f619",
          kzqmXN: "glass-h8yej3",
          kUOVxO: "glass-vueqy4",
          kanfag: "glass-1wtr5i7",
          k9g6sI: "glass-12h1iku",
          $$css: !0
        },
        composerMaxWidth: t => [{
          ks0D6T: t != null ? "glass-f68679" : t,
          $$css: !0
        }, {
          "--x-maxWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }]
      };
    }
  });
import { c as gJT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as vJT } from "./react-runtime/react/esm-index-production.js";
function UJ_(t, e) {
  const n = gJT(4);
  let i, r;
  n[0] !== t || n[1] !== e ? (i = () => {
    if (e) return b6i(OWs, "main", {
      agentId: OWs,
      focus: () => t.current?.focus(),
      isFocused: () => t.current?.editor?.isFocused === !0
    }, Qr(t.current?.getDropTargetElement()));
  }, r = [t, e], n[0] = t, n[1] = e, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), vJT(i, r);
}
function _JT(t) {
  const e = mEs(OWs, t);
  return e?.focus(), e !== void 0;
}
var OWs,
  pLc = L({
    "main-bot-prompt-target.react.js"() {
      "use strict";

      E(), qn(), nce(), OWs = "glass-main-bot-composer";
    }
  });
import { c as bJT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as jJ_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mLc(t) {
  return t.status === "loaded" && t.author !== void 0 ? `Reply to ${t.author}` : "Reply to an earlier message";
}
function $J_(t) {
  const e = bJT(5),
    {
      quote: n,
      onCancel: i
    } = t;
  let r;
  e[0] !== n ? (r = SWs(n), e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = jJ_(uk.CompactVisible, {
    "data-component": "main-bot-reply-badge",
    children: jJ_(DD, {
      className: "ui-prompt-input-mode-chip",
      closeLabel: BWs,
      color: "blue",
      icon: "arrow-u-up-left",
      labelStyle: HJ_.label,
      onClose: i,
      title: r,
      variant: "filled",
      children: FWs
    })
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
var FWs,
  BWs,
  UWs,
  HJ_,
  fLc = L({
    "main-bot-reply-badge.react.js"() {
      "use strict";

      E(), Rt(), tGi(), FWs = "Reply", BWs = "Cancel reply", UWs = "Reply canceled", HJ_ = {
        label: {
          k1xSpc: "glass-t0psk2 glass-c33vno",
          $$css: !0
        }
      };
    }
  });
import { c as yJT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as lGi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SJT() {
  const t = yJT(33),
    e = z3p(),
    n = e.variant === "compact" || e.variant === "dynamic-island";
  let i, r, s, o, a, l, c, u, d, h;
  if (t[0] !== e.isExpanded || t[1] !== e.variant || t[2] !== n) {
    r = Ma(Dwt({
      variant: e.variant,
      isExpanded: e.isExpanded,
      size: "md",
      state: "disabled",
      color: void 0
    })), i = Cs, t[13] === Symbol.for("react.memo_cache_sentinel") ? (c = lGi(to, {
      title: gLc
    }), t[13] = c) : c = t[13], u = 6, d = "top", h = !0;
    let y;
    t[14] === Symbol.for("react.memo_cache_sentinel") ? (y = {
      0: {
        className: "glass-78zum5 glass-t0e3qv"
      },
      1: {
        className: "glass-78zum5 glass-t0e3qv glass-o1ph6p"
      }
    }, t[14] = y) : y = t[14], a = y[!!n << 0], l = "main-bot-submit-loading", s = gLc, o = pi("ui-prompt-input-submit-button", r.className, "glass-47corl"), t[0] = e.isExpanded, t[1] = e.variant, t[2] = n, t[3] = i, t[4] = r, t[5] = s, t[6] = o, t[7] = a, t[8] = l, t[9] = c, t[10] = u, t[11] = d, t[12] = h;
  } else i = t[3], r = t[4], s = t[5], o = t[6], a = t[7], l = t[8], c = t[9], u = t[10], d = t[11], h = t[12];
  let p;
  t[15] !== r.style ? (p = {
    ...r.style
  }, t[15] = r.style, t[16] = p) : p = t[16];
  let f;
  t[17] === Symbol.for("react.memo_cache_sentinel") ? (f = lGi(Ig, {
    className: "glass-1wd3ewq",
    indeterminate: !0,
    size: "sm"
  }), t[17] = f) : f = t[17];
  let g;
  t[18] !== s || t[19] !== o || t[20] !== p ? (g = lGi("button", {
    "aria-label": s,
    className: o,
    "data-size": "md",
    "data-state": "disabled",
    disabled: !0,
    style: p,
    type: "button",
    children: f
  }), t[18] = s, t[19] = o, t[20] = p, t[21] = g) : g = t[21];
  let _;
  t[22] !== g || t[23] !== a || t[24] !== l ? (_ = lGi("span", {
    ...a,
    "data-component": l,
    children: g
  }), t[22] = g, t[23] = a, t[24] = l, t[25] = _) : _ = t[25];
  let b;
  return t[26] !== i || t[27] !== _ || t[28] !== c || t[29] !== u || t[30] !== d || t[31] !== h ? (b = lGi(i, {
    content: c,
    offset: u,
    placement: d,
    sameAxisOnly: h,
    children: _
  }), t[26] = i, t[27] = _, t[28] = c, t[29] = u, t[30] = d, t[31] = h, t[32] = b) : b = t[32], b;
}
var gLc,
  kJT = L({
    "main-bot-submit-loading.react.js"() {
      "use strict";

      E(), Rt(), nf(), gLc = "Loading conversation\u2026";
    }
  });
import { c as WJ_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as wJT, useRef as CJT, useState as GJ_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as urn, jsxs as vLc, Fragment as TJT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function EJT(t, e) {
  const n = WJ_(4);
  let i, r;
  n[0] !== t || n[1] !== e ? (i = () => {
    e && t.current?.focus();
  }, r = [t, e], n[0] = t, n[1] = e, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), wJT(i, r);
}
function qJ_(t) {
  return t.text === "" && t.mentions.length === 0;
}
function zJ_(t) {
  return t.map(({
    position: e,
    ...n
  }) => n);
}
function IJT(t) {
  const e = WJ_(50),
    {
      promptInputRef: n,
      draftRef: i,
      visible: r,
      ready: s,
      isRunning: o,
      isSubmitPending: a,
      band: l,
      onSubmit: c,
      onStop: u,
      reply: d
    } = t;
  EJT(n, r);
  const h = CJT(!1);
  UJ_(n, r);
  const p = d?.quote,
    [f, g] = GJ_(""),
    [_, b] = GJ_(p?.entryId);
  p?.entryId !== _ && (b(p?.entryId), p !== void 0 && g(""));
  let y;
  e[0] !== d ? (y = () => {
    d?.cancel(), g(UWs);
  }, e[0] = d, e[1] = y) : y = e[1];
  const S = y,
    k = p === void 0 ? void 0 : S;
  let w;
  e[2] !== p ? (w = p === void 0 ? _Lc : mLc(p), e[2] = p, e[3] = w) : w = e[3];
  const T = w,
    I = qZ_(n);
  let A;
  e[4] !== I ? (A = I === void 0 ? void 0 : {
    mention: I,
    surfaceStyle: VJ_.traySurface
  }, e[4] = I, e[5] = A) : A = e[5];
  const P = A;
  let M;
  e[6] !== i || e[7] !== c || e[8] !== s ? (M = ie => {
    s && c(ie) && (i.current = bLc);
  }, e[6] = i, e[7] = c, e[8] = s, e[9] = M) : M = e[9];
  const N = M;
  let O;
  e[10] !== i || e[11] !== n ? (O = ie => {
    h.current && (i.current = {
      ...i.current,
      text: (n.current?.getTextWithoutMentions() ?? ie).trimStart()
    });
  }, e[10] = i, e[11] = n, e[12] = O) : O = e[12];
  const U = O;
  let j;
  e[13] !== i ? (j = ie => {
    h.current && (i.current = {
      ...i.current,
      mentions: zJ_(ie)
    });
  }, e[13] = i, e[14] = j) : j = e[14];
  const $ = j;
  let H;
  e[15] !== i || e[16] !== n ? (H = () => {
    h.current = !0, qJ_(i.current) || n.current?.seedContent(i.current);
  }, e[15] = i, e[16] = n, e[17] = H) : H = e[17];
  const W = H;
  let z;
  e[18] !== T || e[19] !== U || e[20] !== $ || e[21] !== W || e[22] !== k ? (z = urn(uk.Editor, {
    ariaLabel: T,
    autoFocus: !0,
    onBackspaceAtStart: k,
    onChange: U,
    onEditorReady: W,
    onMentionsChange: $,
    placeholder: _Lc
  }), e[18] = T, e[19] = U, e[20] = $, e[21] = W, e[22] = k, e[23] = z) : z = e[23];
  let K;
  e[24] !== S || e[25] !== p ? (K = p === void 0 ? null : urn($J_, {
    onCancel: S,
    quote: p
  }), e[24] = S, e[25] = p, e[26] = K) : K = e[26];
  let G;
  e[27] !== K ? (G = urn(uk.Toolbar.Left, {
    children: K
  }), e[27] = K, e[28] = G) : G = e[28];
  let Y;
  e[29] !== a || e[30] !== s ? (Y = urn(uk.Toolbar.Right, {
    children: s ? urn(uk.SubmitButton, {
      hasContent: a ? !1 : void 0,
      tooltipPlacement: "top",
      tooltipShortcut: "Enter",
      tooltipTitle: "Send"
    }) : urn(SJT, {})
  }), e[29] = a, e[30] = s, e[31] = Y) : Y = e[31];
  let Q;
  e[32] !== G || e[33] !== Y ? (Q = vLc(uk.Toolbar, {
    children: [G, Y]
  }), e[32] = G, e[33] = Y, e[34] = Q) : Q = e[34];
  let X;
  e[35] !== N || e[36] !== o || e[37] !== u || e[38] !== n || e[39] !== P || e[40] !== Q || e[41] !== z || e[42] !== k ? (X = vLc(uk, {
    focusTreatment: "highlight",
    isRunning: o,
    mentionChipResolve: sGi,
    onEscape: k,
    onStop: u,
    onSubmit: N,
    ref: n,
    stylexStyles: c7n,
    suggestionSlots: P,
    variant: "compact",
    children: [z, Q]
  }), e[35] = N, e[36] = o, e[37] = u, e[38] = n, e[39] = P, e[40] = Q, e[41] = z, e[42] = k, e[43] = X) : X = e[43];
  let ee;
  e[44] !== f ? (ee = urn("div", {
    className: "glass-10l6tqk glass-1i1rx1s glass-jm9jq1 glass-b3r6kr glass-zpqnlu glass-uxw1ft",
    "aria-live": "polite",
    "data-component": "main-bot-reply-announcement",
    role: "status",
    children: f
  }), e[44] = f, e[45] = ee) : ee = e[45];
  let te;
  return e[46] !== l || e[47] !== X || e[48] !== ee ? (te = vLc(TJT, {
    children: [l, X, ee]
  }), e[46] = l, e[47] = X, e[48] = ee, e[49] = te) : te = e[49], te;
}
var _Lc,
  VJ_,
  bLc,
  yLc = L({
    "main-bot-prompt-composer.react.js"() {
      "use strict";

      E(), Rt(), K7e(), zie(), pLc(), eLc(), fLc(), kJT(), _Lc = `Message ${ok}`, VJ_ = {
        traySurface: {
          kWkggS: "glass-1va4qhv",
          $$css: !0
        }
      }, bLc = {
        text: "",
        mentions: []
      };
    }
  });
function xJT(t) {
  switch (t.kind) {
    case "send-message":
      return t.streaming;
    case "message":
      return t.isStreaming;
    case "tool-call":
    case "auto-review-approval":
    case "notice":
    case "event":
    case "unknown":
    case "omitted":
      return !1;
  }
}
function AJT(t, e) {
  switch (t.kind) {
    case "row":
      return `row:${e}:${t.row.updatedSeq}:${t.row.entry.kind}`;
    case "pending-send":
      return t.send.failure === void 0 ? `pending:${t.send.state}` : `pending:${t.send.state}:${t.send.failure}`;
    case "send-notice":
      return `notice:${t.notice.text}`;
    case "turn-failure":
      return t.failure.retry === void 0 ? `failure:${t.failure.code}` : `failure:${t.failure.code}:retry`;
    case "working":
      {
        const {
          status: n,
          agents: i
        } = jNc(t.live, t.projects);
        return `working:${n.priority}:${n.action}:${i.map(RJT).join(",")}`;
      }
    case "reconnecting":
      return "reconnecting";
    case "intro":
      return "intro";
  }
}
function RJT(t) {
  return t.kind === "main-bot" ? t.kind : t.id;
}
function PJT(t) {
  switch (t.kind) {
    case "row":
      return t.row;
    case "pending-send":
      return t.send;
    case "send-notice":
      return t.notice;
    case "turn-failure":
      return t.failure;
    case "working":
      return t.projects;
    case "reconnecting":
      return reb;
    case "intro":
      return seb;
  }
}
function MJT(t) {
  switch (t.state) {
    case "unconfirmed":
    case "retrying":
      return {
        kind: "sending"
      };
    case "failed":
      return {
        kind: "failed",
        messageId: t.messageId,
        reason: t.failure ?? ""
      };
    case "sending":
    case "accepted":
    case "pending":
      return;
  }
}
function DJT(t, e, n, i) {
  const r = {
      rowId: t.id,
      sourceIds: t.sourceIds
    },
    s = e === void 0 ? {} : {
      quote: e
    };
  switch (t.kind) {
    case "human":
      return t.hidden === !0 ? void 0 : {
        kind: "human",
        ...r,
        entry: t,
        ...s,
        ...(n === void 0 ? {} : {
          delivery: n
        })
      };
    case "assistantMarkdown":
      return {
        kind: "assistantMarkdown",
        ...r,
        entry: t,
        ...s,
        ...(i === void 0 ? {} : {
          sender: i
        })
      };
    case "hostRow":
      return {
        kind: "hostRow",
        ...r,
        entry: t
      };
    case "statusLine":
      return {
        kind: "statusLine",
        ...r,
        entry: t
      };
    case "toolPlaceholder":
      return {
        kind: "toolPlaceholder",
        ...r,
        entry: t
      };
    default:
      return;
  }
}
function NJT(t, e) {
  if (t.kind === "working") return [{
    kind: "tailStatus",
    rowId: t.bubbleId,
    sourceIds: [t.bubbleId],
    ...jNc(t.live, t.projects)
  }];
  const n = t.kind === "pending-send" ? MJT(t.send) : void 0,
    i = [],
    r = t.kind === "row" ? WNc(t.row.entry) : void 0;
  for (const s of yZ_(t, e)) {
    const o = s.id === t.bubbleId,
      a = DJT(s, o ? e : void 0, n, o ? r : void 0);
    a !== void 0 && i.push(a);
  }
  return i;
}
function drn(t) {
  let e = 0;
  for (const n of t.split(`
`)) {
    if (n.trim() === "") continue;
    const i = VCi(n, gQa);
    if (i !== void 0) return i;
    if (e += 1, e >= ieb) break;
  }
}
function LJT(t) {
  const e = t.split(/[?#]/)[0].split("/").filter(n => n !== "").at(-1);
  if (!(e === void 0 || e === "")) try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function OJT(t) {
  const {
    entry: e
  } = t;
  switch (e.kind) {
    case "message":
      {
        const n = e.fromAgent?.name ?? e.fromPerson?.name;
        return n !== void 0 ? {
          author: n,
          text: drn(e.content)
        } : e.toAgent !== void 0 ? {
          author: ok,
          text: drn(e.content)
        } : {
          author: e.role === "assistant" ? ok : "You",
          text: drn(e.content)
        };
      }
    case "send-message":
      return {
        author: ok,
        text: e.attachmentUrl !== void 0 && e.attachmentUrl === e.text ? LJT(e.attachmentUrl) : drn(e.text)
      };
    case "notice":
      return {
        author: ok,
        text: drn(e.text)
      };
    case "event":
      return {
        author: ok,
        text: drn(e.summary)
      };
    case "tool-call":
      return {
        author: ok,
        text: e.name
      };
    case "auto-review-approval":
      return {
        author: ok,
        text: ONc(e.toolName)
      };
    case "unknown":
    case "omitted":
      return;
  }
}
function KJ_(t) {
  return {
    entryId: t,
    status: "unavailable",
    targetRowId: void 0,
    author: void 0,
    text: void 0
  };
}
function YJ_(t, e, n) {
  const i = e.get(t);
  if (i === void 0) return {
    quote: KJ_(t),
    key: "missing"
  };
  const r = `${i.updatedSeq}:${i.entry.kind}`,
    s = GNc(i.entry) ? n.get(t) : void 0;
  if (i.entry.kind === "omitted") return {
    quote: {
      entryId: t,
      status: "loading",
      targetRowId: s,
      author: void 0,
      text: void 0
    },
    key: r
  };
  const o = OJT(i);
  return o === void 0 || s === void 0 ? {
    quote: KJ_(t),
    key: r
  } : {
    quote: {
      entryId: t,
      status: "loaded",
      targetRowId: s,
      ...o
    },
    key: r
  };
}
function FJT(t, e, n) {
  const i = PJT(t),
    r = AJT(t, e),
    s = n === void 0 ? r : `${r}|quote:${n.key}`,
    o = kLc.get(i);
  if (o !== void 0 && o.bubbleId === t.bubbleId && o.signature === s) return o.rows;
  const a = [];
  for (const l of NJT(t, n?.quote)) {
    const c = n !== void 0 && l.rowId === t.bubbleId && dZ_(l),
      u = t.kind === "row" && l.rowId === t.bubbleId ? t.row.entryId : void 0;
    a.push({
      id: l.rowId,
      version: s,
      estimatePx: t.kind === "intro" ? eeb : teb[l.kind] + (c ? neb : 0),
      row: l,
      ...(u === void 0 ? {} : {
        entryId: u
      })
    });
  }
  return kLc.set(i, {
    bubbleId: t.bubbleId,
    signature: s,
    rows: a
  }), a;
}
function BJT(t, e) {
  const n = [{
      kind: "intro",
      bubbleId: SLc
    }],
    i = new Set([SLc]);
  let r = !1,
    s = !1;
  const o = [...t.failures].sort((p, f) => p.anchorSeq - f.anchorSeq);
  let a = 0;
  const l = p => {
    for (; a < o.length && o[a].anchorSeq <= p;) {
      const {
        failure: f
      } = o[a];
      n.push({
        kind: "turn-failure",
        bubbleId: `turn-failed:${f.turnId}`,
        failure: f
      }), a += 1;
    }
  };
  for (const p of t.rows) {
    l(p.seq - 1);
    const f = p.entry.kind === "message" && p.entry.clientNonce !== void 0 ? `send:${p.entry.clientNonce}` : p.entryId,
      g = i.has(f) ? `${f}#${p.seq}` : f;
    i.add(g), n.push({
      kind: "row",
      bubbleId: g,
      row: p
    });
    const _ = xJT(p.entry);
    r = r || _, s = s || _ && GNc(p.entry), l(p.seq);
  }
  l(Number.POSITIVE_INFINITY);
  let c = !1;
  for (const p of t.sends) p.kind === "pending" && i.has(`send:${p.messageId}`) || (c = c || p.kind === "pending" && p.state !== "failed", n.push(HJT(p)));
  const u = t.phase === "backoff",
    d = s || u ? void 0 : UJT(t, c),
    h = u ? wLc : e;
  return (d !== void 0 || h.length > 0) && n.push({
    kind: "working",
    bubbleId: ZJ_,
    live: d,
    projects: h
  }), u && n.push({
    kind: "reconnecting",
    bubbleId: JJ_
  }), {
    bubbles: n,
    isGenerating: r || d !== void 0
  };
}
function UJT(t, e) {
  const {
      live: n
    } = t,
    i = n !== void 0 && n.working;
  if (e || jJT(t.rows)) return i ? n : t.turnWaitUntilMs === void 0 ? void 0 : oeb;
  if (!i) return;
  const r = $JT(t.rows);
  return r === void 0 || (r.timestampMs === void 0 ? n.activity === "tool" : t.toolUpdatedAtMs > r.timestampMs) ? n : void 0;
}
function XJ_(t) {
  return t.kind === "message" || t.kind === "send-message" ? t : void 0;
}
function QJ_(t) {
  return t.kind === "send-message" ? !0 : !t.suppressed && t.role === "assistant" && t.toAgent === void 0 && t.fromAgent === void 0 && t.fromPerson === void 0;
}
function jJT(t) {
  const e = [];
  for (let n = t.length - 1; n >= 0; n -= 1) {
    const i = XJ_(t[n].entry);
    if (i === void 0) continue;
    if (QJ_(i)) {
      e.push(i.requestId);
      continue;
    }
    if (i.kind !== "message" || i.suppressed || i.toAgent !== void 0) continue;
    const s = i.fromAgent === void 0 && i.fromPerson === void 0 ? i.requestId : void 0;
    return !e.some(o => o === void 0 || s === void 0 || o === s);
  }
  return !1;
}
function $JT(t) {
  for (let e = t.length - 1; e >= 0; e -= 1) {
    const n = XJ_(t[e].entry);
    if (n !== void 0 && QJ_(n)) return n;
  }
}
function HJT(t) {
  return t.kind === "pending" ? {
    kind: "pending-send",
    bubbleId: `send:${t.messageId}`,
    send: t
  } : {
    kind: "send-notice",
    bubbleId: `send-failed:${t.messageId}`,
    notice: t
  };
}
function jWs(t, e = t.sends, n = wLc) {
  const {
      bubbles: i,
      isGenerating: r
    } = BJT(e === t.sends ? t : {
      ...t,
      sends: e
    }, n),
    s = new Map(),
    o = new Map();
  for (const l of i) l.kind === "row" && !o.has(l.row.entryId) && (s.set(l.row.entryId, l.row), o.set(l.row.entryId, l.bubbleId));
  const a = [];
  for (const l of i) {
    const c = WJT(l),
      u = c === void 0 ? void 0 : YJ_(c, s, o);
    for (const d of FJT(l, t.generation, u)) a.push(d);
  }
  return {
    rows: GJT(a),
    isEmpty: a.length === 1,
    isGenerating: r,
    rowIdByEntryId: o,
    quoteOf: l => YJ_(l, s, o).quote
  };
}
function WJT(t) {
  switch (t.kind) {
    case "row":
      return RQ_(t.row.entry);
    case "pending-send":
      return t.send.replyToId;
    case "send-notice":
    case "turn-failure":
    case "working":
    case "reconnecting":
    case "intro":
      return;
  }
}
function GJT(t) {
  const e = mZ_(gZ_(t.map(n => n.row)));
  return t.map((n, i) => {
    const r = e[i];
    if (r === n.row) return n;
    let s = CLc.get(n);
    s === void 0 && (s = new Map(), CLc.set(n, s));
    const o = qJT(r);
    let a = s.get(o);
    return a === void 0 && (a = {
      ...n,
      row: r
    }, s.set(o, a)), a;
  });
}
function qJT(t) {
  const e = t.kind === "human" ? t.humanBubbleConnections : t.kind === "assistantMarkdown" ? t.sentBubbleConnections : void 0;
  return e === void 0 ? "" : `${e.above}:${e.below}`;
}
var ZJ_,
  JJ_,
  SLc,
  eeb,
  teb,
  neb,
  ieb,
  reb,
  seb,
  kLc,
  wLc,
  oeb,
  CLc,
  TLc = L({
    "main-bot-transcript-rows.js"() {
      "use strict";

      E(), _ts(), zie(), TZ_(), irn(), TWs(), FNc(), ZJ_ = "working", JJ_ = "reconnecting", SLc = "intro", eeb = 168, teb = {
        human: 52,
        assistantMarkdown: 32,
        hostRow: 48,
        statusLine: 29,
        toolPlaceholder: 29,
        tailStatus: 29
      }, neb = 64, ieb = 4, reb = {}, seb = {}, kLc = new WeakMap(), wLc = [], oeb = {
        working: !0,
        activity: "thinking",
        retrying: !1,
        updatedAtMs: 0,
        staleAfterMs: 0
      }, CLc = new WeakMap();
    }
  });
function $Ws(t, e) {
  let n = 0,
    i = t.length - 1;
  for (; n <= i;) {
    const r = n + i >>> 1,
      s = t[r].seq;
    if (s === e) return r;
    s < e ? n = r + 1 : i = r - 1;
  }
  return -(n + 1);
}
function ELc(t, e) {
  if (t.length === 0) return t;
  const n = new Set();
  for (const r of e) r.entry.kind === "message" && r.entry.clientNonce !== void 0 && n.add(r.entry.clientNonce);
  if (n.size === 0) return t;
  const i = t.filter(r => !n.has(r.messageId));
  return i.length === t.length ? t : i;
}
function HWs(t, e) {
  for (let n = t.length - 1; n >= 0; n -= 1) {
    const {
      entry: i
    } = t[n];
    if (i.kind === "message" && i.clientNonce === e) return !0;
  }
  return !1;
}
function zJT(t) {
  return [...t].sort((e, n) => e.seq - n.seq);
}
function aeb(t, e) {
  return t.updatedAtMs <= 0 ? t.staleAfterMs : Math.max(0, t.updatedAtMs + t.staleAfterMs - e);
}
function leb(t, e) {
  return e === 0 || t.generation === e ? t : t.generation === 0 ? {
    ...t,
    generation: e
  } : {
    ...t,
    generation: e,
    sends: ceb(t.sends),
    failures: []
  };
}
function ceb(t) {
  return t.flatMap(e => e.kind === "notice" ? [] : e.state === "failed" || e.state === "retrying" ? [e] : e.unconfirmed === void 0 ? [] : [ueb(WWs(e), e.unconfirmed.error.message)]);
}
function WWs(t) {
  return {
    messageId: t.messageId,
    text: t.text,
    sentAtMs: t.sentAtMs,
    ...(t.richText === void 0 ? {} : {
      richText: t.richText
    }),
    ...(t.replyToId === void 0 ? {} : {
      replyToId: t.replyToId
    })
  };
}
function ueb(t, e) {
  return {
    kind: "pending",
    ...t,
    state: "failed",
    failure: e
  };
}
function VJT(t, e) {
  return Math.max(0, t.expiresAtMs - e);
}
function cGi(t, e, n) {
  const i = t.findIndex(s => s.messageId === e);
  if (i === -1) return [...t, n];
  const r = [...t];
  return r[i] = n, r;
}
function ILc(t, e) {
  switch (e.type) {
    case "replace":
      return e.state;
    case "phase":
      return t.phase === e.phase && t.refusalMessage === e.refusalMessage ? t : {
        ...t,
        phase: e.phase,
        refusalMessage: e.refusalMessage
      };
    case "reset":
      return {
        ...t,
        generation: e.generation,
        rows: [],
        tombstones: GWs,
        sends: ceb(t.sends),
        failures: [],
        turnWaitUntilMs: void 0
      };
    case "rows":
      {
        const n = leb(t, e.generation),
          i = new xLc(n.rows, n.tombstones),
          r = [];
        for (const l of e.entries) i.applyEntry(l) && r.push(l);
        for (const l of e.deletes) i.applyDelete(l);
        const s = i.commit(n),
          o = r.filter(l => $Ws(s.rows, l.seq) >= 0),
          a = ELc(s.sends, o);
        return a === s.sends ? s : {
          ...s,
          sends: a
        };
      }
    case "rehydrated":
      {
        const n = leb(t, e.generation),
          i = zJT(e.rows);
        return {
          ...n,
          rows: i,
          tombstones: GWs,
          sends: ELc(n.sends, i)
        };
      }
    case "body":
      {
        const n = new xLc(t.rows, t.tombstones);
        if (!n.applyBody(e.row)) return t;
        const i = n.commit(t),
          r = ELc(i.sends, [e.row]);
        return r === i.sends ? i : {
          ...i,
          sends: r
        };
      }
    case "turn-failed":
      {
        if (t.failures.some(i => i.failure.turnId === e.failure.turnId)) return t;
        const n = t.rows[t.rows.length - 1];
        return {
          ...t,
          failures: [...t.failures, {
            failure: e.failure,
            anchorSeq: n === void 0 ? 0 : n.seq
          }],
          turnWaitUntilMs: void 0
        };
      }
    case "live-state":
      {
        const {
          live: n
        } = e;
        return {
          ...t,
          live: n,
          turnWaitUntilMs: n.working ? void 0 : t.turnWaitUntilMs,
          toolUpdatedAtMs: n.working && n.activity === "tool" ? Math.max(t.toolUpdatedAtMs, n.updatedAtMs) : t.toolUpdatedAtMs
        };
      }
    case "send-started":
      return {
        ...t,
        turnWaitUntilMs: e.atMs + uGi
      };
    case "turn-wait-ended":
      return t.turnWaitUntilMs === void 0 || e.untilMs !== void 0 && e.untilMs !== t.turnWaitUntilMs ? t : {
        ...t,
        turnWaitUntilMs: void 0
      };
    case "live-stale":
      {
        const {
          live: n
        } = t;
        return n === void 0 || n.updatedAtMs !== e.updatedAtMs || !n.working ? t : {
          ...t,
          live: {
            ...n,
            working: !1,
            activity: void 0,
            retrying: !1
          }
        };
      }
    case "send-retried":
      {
        const n = t.sends.find(r => r.messageId === e.messageId);
        if (n?.kind !== "pending" || n.state !== "failed") return t;
        const i = {
          kind: "pending",
          ...WWs(n),
          state: "retrying"
        };
        return {
          ...t,
          sends: cGi(t.sends, i.messageId, i)
        };
      }
    case "send-settled":
      {
        if (HWs(t.rows, e.send.messageId)) return t;
        const n = e.generation !== 0 && t.generation !== 0 && e.generation !== t.generation ? {
          kind: "notice",
          messageId: e.send.messageId,
          text: ALc
        } : {
          kind: "pending",
          ...e.send,
          state: e.state
        };
        return {
          ...t,
          sends: cGi(t.sends, n.messageId, n)
        };
      }
    case "send-failed":
      {
        if (HWs(t.rows, e.send.messageId)) return t;
        const n = {
          kind: "pending",
          ...e.send,
          state: "failed",
          failure: e.reason
        };
        return {
          ...t,
          sends: cGi(t.sends, n.messageId, n),
          turnWaitUntilMs: void 0
        };
      }
    case "send-unconfirmed":
      {
        if (HWs(t.rows, e.send.messageId)) return t;
        const n = e.generation !== 0 && t.generation !== 0 && e.generation !== t.generation ? ueb(e.send, e.unconfirmed.error.message) : {
          kind: "pending",
          ...e.send,
          state: "unconfirmed",
          unconfirmed: e.unconfirmed
        };
        return {
          ...t,
          sends: cGi(t.sends, n.messageId, n)
        };
      }
    case "send-unconfirmed-expired":
      {
        const n = t.sends.find(r => r.messageId === e.messageId);
        if (n?.kind !== "pending" || n.unconfirmed === void 0 || HWs(t.rows, e.messageId)) return t;
        const i = {
          kind: "pending",
          ...WWs(n),
          state: "failed",
          failure: n.unconfirmed.error.message
        };
        return {
          ...t,
          sends: cGi(t.sends, i.messageId, i),
          turnWaitUntilMs: void 0
        };
      }
  }
}
var GWs,
  J7n,
  xLc,
  ALc,
  RLc,
  uGi,
  hrn = L({
    "main-bot-transcript-state.js"() {
      "use strict";

      E(), GWs = new Map(), J7n = {
        phase: "connecting",
        refusalMessage: void 0,
        generation: 0,
        rows: [],
        tombstones: GWs,
        sends: [],
        failures: [],
        live: void 0,
        turnWaitUntilMs: void 0,
        toolUpdatedAtMs: 0
      }, xLc = class {
        constructor(t, e) {
          this.rows = t, this.tombstones = e;
        }
        get currentRows() {
          return this.nextRows ?? this.rows;
        }
        get currentTombstones() {
          return this.nextTombstones ?? this.tombstones;
        }
        writableRows() {
          return this.nextRows ??= [...this.rows], this.nextRows;
        }
        writableTombstones() {
          return this.nextTombstones ??= new Map(this.tombstones), this.nextTombstones;
        }
        applyEntry(t) {
          const e = this.currentTombstones.get(t.seq);
          if (e !== void 0 && e >= t.updatedSeq) return !1;
          const n = $Ws(this.currentRows, t.seq);
          if (n >= 0) {
            const i = this.currentRows[n];
            if (i.updatedSeq > t.updatedSeq || i.updatedSeq === t.updatedSeq && (i.entry.kind !== "omitted" || t.entry.kind === "omitted")) return !1;
            this.writableRows()[n] = t;
          } else this.writableRows().splice(-(n + 1), 0, t);
          return e !== void 0 && this.writableTombstones().delete(t.seq), !0;
        }
        applyDelete(t) {
          const e = $Ws(this.currentRows, t.seq),
            n = e >= 0 ? this.currentRows[e] : void 0,
            i = this.currentTombstones.get(t.seq);
          return n !== void 0 && n.updatedSeq >= t.updatedSeq || i !== void 0 && i >= t.updatedSeq || (this.writableTombstones().set(t.seq, t.updatedSeq), n === void 0) ? !1 : (this.writableRows().splice(e, 1), !0);
        }
        applyBody(t) {
          if (t.entry.kind === "omitted") return !1;
          const e = this.currentTombstones.get(t.seq);
          if (e !== void 0 && e >= t.updatedSeq) return !1;
          const n = $Ws(this.currentRows, t.seq);
          if (n < 0) return !1;
          const i = this.currentRows[n];
          return i.updatedSeq > t.updatedSeq || i.updatedSeq === t.updatedSeq && i.entry.kind !== "omitted" ? !1 : (this.writableRows()[n] = t, !0);
        }
        commit(t) {
          return this.nextRows === void 0 && this.nextTombstones === void 0 ? t : {
            ...t,
            rows: this.nextRows ?? t.rows,
            tombstones: this.nextTombstones ?? t.tombstones
          };
        }
      }, ALc = "Sent before the transcript was cleared.", RLc = 5e3, uGi = 3e4;
    }
  });
function e8n(t) {
  return t instanceof Ts ? new Error(KJT(t), {
    cause: t
  }) : t instanceof Error ? t : new Error(String(t));
}
function KJT(t) {
  const e = t.findDetails(Mb).at(0)?.details,
    n = e?.detail.trim() ?? "";
  if (n !== "") return n;
  if (IZ_(t)) return PLc;
  const i = t.rawMessage.trim();
  if (i !== "" && i !== "[object Object]" && i !== deb) return i;
  const r = e?.title.trim() ?? "";
  return r !== "" ? r : `The request failed (${YJT(t.code)})`;
}
function YJT(t) {
  return tr[t].replace(/(?<=[a-z])(?=[A-Z])/g, " ").toLowerCase();
}
var PLc,
  deb,
  qWs = L({
    "main-bot-errors.js"() {
      "use strict";

      E(), Gd(), qu(), zie(), XNc(), PLc = `Couldn't reach ${ok}. Check your connection.`, deb = "Error";
    }
  }),
  MLc,
  heb = L({
    "main-bot-transcript-session.js"() {
      "use strict";

      E(), Ve(), JWi(), XNc(), hrn(), MLc = class extends at {
        constructor({
          agentId: t,
          transport: e,
          log: n
        }) {
          super(), this.tail = this._register(new ei()), this.watches = 0, this.state = J7n, this.agentId = t, this.transport = e, this.log = n, this.replay = pWs(), this.initialReplay = this.replay.promise, this.watch();
        }
        reopen() {
          this._store.isDisposed || this.state.phase !== "refused" || this.watch();
        }
        watch() {
          const t = this.watches += 1,
            e = new YNc({
              agentId: this.agentId,
              transport: this.transport,
              dispatch: n => {
                t === this.watches && this.dispatch(n);
              },
              log: this.log,
              onInitialReplay: () => this.replay.settle()
            });
          this.tail.value = e, this.dispatch({
            type: "phase",
            phase: "connecting"
          }), e.start();
        }
        get snapshot() {
          return this.state;
        }
        dispatch(t) {
          this.state = ILc(this.state, t), this.sink?.(t);
        }
        attach(t) {
          return this.sink = t, t({
            type: "replace",
            state: this.state
          }), On(() => {
            this.sink === t && (this.sink = void 0);
          });
        }
        reconnectNow() {
          this.tail.value?.reconnectNow();
        }
        dispose() {
          this.sink = void 0, super.dispose();
        }
      };
    }
  });