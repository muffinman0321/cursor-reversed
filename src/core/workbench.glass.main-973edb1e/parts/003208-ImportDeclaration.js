import { c as yQT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function SQT(t, e) {
  return t.length === e.length && t.every((n, i) => n.id === e[i].id);
}
function kQT(t, e, n, i) {
  const r = t.migrationTargetInputsVersion;
  let s = kNc.get(r);
  s === void 0 && (s = new WeakMap(), kNc.set(r, s));
  const o = i ?? xQ_,
    a = s.get(o);
  if (a !== void 0) return a;
  const l = c => {
    const u = new Pt();
    return u.add(r.onChange(c)), u.add(e.agents.onChange(c)), u.add(n.getFeatureGateProperty(pTs).event(c)), i !== void 0 && u.add(i.onChange(c)), u;
  };
  return s.set(o, l), l;
}
function QWi(t, e) {
  const n = yQT(10),
    i = Qe(Kce),
    r = Qe(oa),
    s = Qe(Pr),
    o = t?.privateWorkerId;
  let a;
  n[0] !== r || n[1] !== s || n[2] !== i || n[3] !== o ? (a = kQT(i, r, s, o), n[0] = r, n[1] = s, n[2] = i, n[3] = o, n[4] = a) : a = n[4];
  let l;
  n[5] !== e || n[6] !== i || n[7] !== t ? (l = () => !e || t === void 0 ? IQ_ : i.getMigrationTargetsForAgent(t), n[5] = e, n[6] = i, n[7] = t, n[8] = l) : l = n[8];
  let c;
  return n[9] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    isEqual: SQT
  }, n[9] = c) : c = n[9], Lp(a, l, c);
}
var IQ_,
  xQ_,
  kNc,
  ZWi = L({
    "use-agent-migration-targets.react.js"() {
      "use strict";

      E(), Ve(), ul(), bs(), C1e(), kme(), Yn(), w_(), IQ_ = [], xQ_ = {}, kNc = new WeakMap();
    }
  });
import { createContext as wQT, use as CQT } from "./react-runtime/react/esm-index-production.js";
function AQ_() {
  const t = CQT(trn);
  if (t === void 0) throw new Error("useMainBotAgent needs a MainBotAgentProvider above it");
  return t;
}
var trn,
  nrn = L({
    "main-bot-agent-context.react.js"() {
      "use strict";

      E(), trn = wQT(void 0);
    }
  });
function pWs() {
  let t = () => {};
  const e = new Promise(n => {
    t = n;
  });
  return {
    promise: mWs(e),
    settle: t
  };
}
function mWs(t) {
  const e = Object.assign(t, {
    status: "pending"
  });
  return t.then(n => {
    Object.assign(e, {
      status: "fulfilled",
      value: n
    });
  }, n => {
    Object.assign(e, {
      status: "rejected",
      reason: n
    });
  }), e;
}
var JWi = L({
  "tracked-promise.js"() {
    "use strict";

    E();
  }
});
function RQ_(t) {
  switch (t.kind) {
    case "message":
    case "send-message":
    case "notice":
      return t.replyTo;
    case "tool-call":
    case "auto-review-approval":
    case "event":
    case "unknown":
    case "omitted":
      return;
  }
}
function PQ_(t) {
  const e = new Set(),
    n = [];
  for (let i = t.length - 1; i >= 0; i -= 1) {
    const {
      entry: r,
      entryId: s
    } = t[i];
    if (r.kind !== "message") continue;
    if (r.fromAgent !== void 0) {
      e.add(r.fromAgent.id);
      continue;
    }
    const o = r.toAgent;
    o === void 0 || o.kind !== UQ_ || r.suppressed || e.has(o.id) || (e.add(o.id), n.push({
      id: o.id,
      name: o.name,
      since: s
    }));
  }
  return n.reverse();
}
function wNc(t) {
  for (let e = t.length - 1; e >= 0; e -= 1) {
    const {
      entry: n
    } = t[e];
    if ((n.kind === "message" || n.kind === "send-message") && n.requestId !== void 0) return n.requestId;
  }
}
function opt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function lfe(t) {
  return typeof t == "string" ? t : void 0;
}
function MQ_(t) {
  return typeof t == "number" && Number.isFinite(t) ? t : void 0;
}
function DQ_(t) {
  if (!(!opt(t) || typeof t.id != "string" || typeof t.name != "string")) return {
    id: t.id,
    name: t.name,
    kind: lfe(t.kind)
  };
}
function TQT(t) {
  const {
    author: e,
    fromUser: n,
    channelSender: i
  } = t;
  if (opt(e) && e.kind === "slack_user" && typeof e.name == "string") return {
    name: `${e.name} (Slack)`
  };
  if (opt(n) && typeof n.name == "string") return {
    name: n.name
  };
  if (typeof i == "string") return {
    name: `${i} (Slack)`
  };
}
function EQT(t) {
  if (!(typeof t.role != "string" || typeof t.content != "string")) return {
    kind: "message",
    role: t.role,
    content: t.content,
    richText: lfe(t.richText),
    clientNonce: lfe(t.clientNonce),
    fromAgent: DQ_(t.fromAgent),
    toAgent: DQ_(t.toAgent),
    fromPerson: TQT(t),
    suppressed: typeof t.suppressed == "string",
    isStreaming: t.isStreaming === !0,
    timestampMs: MQ_(t.timestampMs),
    replyTo: lfe(t.replyTo),
    ...(t.branched === !0 ? {
      branched: !0
    } : {}),
    ...NQ_(t)
  };
}
function NQ_(t) {
  const e = lfe(t.requestId);
  return e === void 0 ? {} : {
    requestId: e
  };
}
function IQT(t) {
  const e = t.message;
  if (!opt(e)) return;
  const n = MQ_(t.timestampMs),
    i = t.streaming === !0,
    r = {
      replyTo: lfe(t.replyTo),
      ...(t.branched === !0 ? {
        branched: !0
      } : {}),
      ...NQ_(t)
    };
  if (e.type === "text" && typeof e.content == "string") return {
    kind: "send-message",
    text: e.content,
    streaming: i,
    timestampMs: n,
    ...r
  };
  if (e.type === "attachment" && typeof e.url == "string") return {
    kind: "send-message",
    text: lfe(e.alt) ?? lfe(e.file_name) ?? e.url,
    attachmentUrl: e.url,
    streaming: i,
    timestampMs: n,
    ...r
  };
  if (e.type === "auto-review-approval" && opt(e.approval)) return {
    kind: "auto-review-approval",
    toolName: xQT(e.approval),
    timestampMs: n
  };
}
function xQT(t) {
  const e = t.summaryCopy;
  if (opt(e) && e.kind === "mcp" && opt(e.params)) {
    const i = lfe(e.params.toolName) ?? lfe(e.params.serverDisplayName);
    if (i !== void 0) return i;
  }
  const n = lfe(t.surface);
  return n === void 0 ? "Tool" : HQ_[n] ?? n;
}
function AQT(t) {
  if (!(typeof t.name != "string" || typeof t.status != "string")) return {
    kind: "tool-call",
    name: t.name,
    status: t.status,
    summary: lfe(t.summary)
  };
}
function RQT(t) {
  if (!opt(t)) return "event";
  const e = lfe(t.type) ?? "event";
  switch (e) {
    case "name-changed":
      return typeof t.to == "string" ? `Renamed to ${t.to}` : e;
    case "channel-connected":
      return typeof t.label == "string" ? `Connected ${t.label}` : e;
    case "channel-disconnected":
      return typeof t.label == "string" ? `Disconnected ${t.label}` : e;
    case "automation-changed":
      return typeof t.automationName == "string" && typeof t.action == "string" ? `Routine ${t.automationName} ${t.action}` : e;
    default:
      return e;
  }
}
function PQT(t, e) {
  let n;
  try {
    n = JSON.parse($Q_.decode(e));
  } catch {
    return {
      kind: "unknown",
      entryKind: t
    };
  }
  if (!opt(n)) return {
    kind: "unknown",
    entryKind: t
  };
  const i = lfe(n.kind) ?? t;
  let r;
  switch (i) {
    case "message":
      r = EQT(n);
      break;
    case "send-message":
      r = IQT(n);
      break;
    case "tool-call":
      r = AQT(n);
      break;
    case "notice":
      r = typeof n.text == "string" ? {
        kind: "notice",
        text: n.text,
        replyTo: lfe(n.replyTo)
      } : void 0;
      break;
    case "event":
      r = {
        kind: "event",
        summary: RQT(n.event)
      };
      break;
    default:
      r = void 0;
  }
  return r ?? {
    kind: "unknown",
    entryKind: i
  };
}
function MQT(t) {
  return t.bodyOmitted ? jQ_ : t.body === void 0 ? {
    kind: "unknown",
    entryKind: t.entryKind
  } : PQT(t.entryKind, t.body);
}
function fWs(t) {
  const e = Number(t.seq);
  return {
    seq: e,
    updatedSeq: Number(t.updatedSeq),
    entryId: t.entryId ?? `seq:${e}`,
    entry: MQT(t)
  };
}
function LQ_(t) {
  return t !== "pending";
}
function DQT(t) {
  switch (t) {
    case zDn.INTERNAL:
      return "internal";
    case zDn.TIMEOUT:
      return "timeout";
    case zDn.USAGE_LIMIT:
      return "usage-limit";
    case zDn.RATE_LIMIT:
      return "rate-limit";
    default:
      return "unknown";
  }
}
function NQT(t) {
  const e = t.errorDetails;
  if (e?.error === ko.HOOKS_BLOCKED) return e.details?.additionalInfo[WQ_] === "unavailable" ? "policy-unavailable" : "policy-blocked";
}
function LQT(t) {
  return t.errorDetails?.error === ko.UNSUPPORTED_REGION ? "region-unsupported" : void 0;
}
function OQ_(t) {
  return {
    turnId: t.turnId,
    code: NQT(t) ?? LQT(t) ?? DQT(t.code),
    failedAtMs: Number(t.failedAtMs)
  };
}
function FQ_(t, e, n) {
  const i = e.live.filter(s => s.agentId === n);
  if (!e.snapshot && i.length === 0) return;
  const r = new Map(e.snapshot ? [] : t);
  for (const s of i) r.set(s.sessionId, s);
  return r;
}
function OQT(t) {
  return t.length > CNc.length && t.startsWith(CNc);
}
function BQ_(t, e) {
  const n = [...t].filter(([i]) => !OQT(i)).sort(([i], [r]) => i < r ? -1 : i > r ? 1 : 0);
  for (const [, i] of n) {
    const r = FQT(i, e);
    if (r.working) return r;
  }
  return GQ_;
}
function FQT(t, e) {
  const n = Number(t.updatedAtMs),
    i = Number(t.staleAfterMs),
    r = n > 0 && i > 0 && e - n > i,
    s = t.isRunning && !r,
    o = t.activity?.kind,
    a = s && (o === "thinking" || o === "tool") ? o : void 0,
    l = a === "tool" ? t.activity?.tool : void 0,
    c = a === "tool" ? t.activity?.detail : void 0;
  return {
    working: (t.isRunning || t.hasRunningSubagents) && !r,
    activity: a,
    ...(l === void 0 || l === "" ? {} : {
      tool: l
    }),
    ...(c === void 0 || c === "" ? {} : {
      toolDetail: c
    }),
    retrying: s && t.isRetrying,
    updatedAtMs: n,
    staleAfterMs: i
  };
}
var UQ_,
  jQ_,
  $Q_,
  HQ_,
  WQ_,
  GQ_,
  CNc,
  irn = L({
    "grok-bot-transcript-entry.js"() {
      "use strict";

      E(), CSs(), qu(), UQ_ = "cloud-agent", jQ_ = {
        kind: "omitted"
      }, $Q_ = new TextDecoder(), HQ_ = {
        host_shell: "Shell",
        box_shell: "Shell",
        mcp: "MCP tool",
        computer: "Computer use",
        automation_write: "Automations",
        cloud_agent: "Cloud agent",
        subagent: "Subagent",
        feedback: "Feedback",
        bot_share: "Bot share"
      }, WQ_ = "inferenceHookOutcome", GQ_ = {
        working: !1,
        activity: void 0,
        retrying: !1,
        updatedAtMs: 0,
        staleAfterMs: 0
      }, CNc = "group:";
    }
  });
import { c as BQT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as UQT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jQT(t) {
  const e = BQT(3),
    {
      agent: n,
      message: i
    } = t;
  let r;
  return e[0] !== n.name || e[1] !== i ? (r = UQT(Avi, {
    agentName: n.name,
    loading: !1,
    message: i,
    toolCase: "sendToAgentToolCall"
  }), e[0] = n.name, e[1] = i, e[2] = r) : r = e[2], r;
}
var $QT = L({
  "main-bot-agent-message-line.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function HQT(t) {
  let e = TNc.get(t);
  return e === void 0 && (e = `data:image/svg+xml,${encodeURIComponent(zQ_(qQ_[t]))}`, TNc.set(t, e)), e;
}
var qQ_,
  zQ_,
  TNc,
  WQT = L({
    "main-bot-default-still.js"() {
      "use strict";

      E(), qQ_ = {
        light: "#000000",
        dark: "#FFFFFF"
      }, zQ_ = t => `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="17.067 17.067 64 64"><svg xmlns="http://www.w3.org/2000/svg" id="grok-bot-still" width="98.13333333333334" height="98.13333333333334" viewBox="0 0 98.13333333333334 98.13333333333334"><path d="M78.51 49.07A29.44 29.44 0 0 0 49.07 19.63A29.44 29.44 0 0 0 19.63 49.07A29.44 29.44 0 0 0 49.07 78.51A29.44 29.44 0 0 0 78.51 49.07ZM57.66 45.12L57.89 44.7L58.06 44.28L58.16 43.95L58.22 43.62L58.25 43.16L58.22 42.67L58.13 42.21L58 41.78L57.82 41.38L57.6 41L56.9 39.89L56.43 39.16L55.72 38.07L55.23 37.36L54.5 36.31L54.01 35.62L53.27 34.61L52.78 33.95L52.52 33.63L52.22 33.34L51.88 33.07L51.49 32.83L51.33 32.75L51.04 32.62L50.6 32.48L50.26 32.4L49.91 32.36L49.44 32.34L49.13 32.35L48.95 32.37L48.49 32.46L48.07 32.59L47.67 32.76L47.31 32.97L46.97 33.21L46.66 33.5L46.38 33.82L46.14 34.2L46.03 34.41L45.91 34.73L45.8 35.14L45.78 35.27L45.76 35.51L45.75 35.75L45.8 36.2L45.93 36.72L46.04 36.99L46.24 37.35L46.47 37.68L47.2 38.68L47.69 39.36L48.42 40.4L48.9 41.1L49.63 42.17L50.11 42.9L50.82 43.99L51.29 44.73L51.54 45.1L51.82 45.44L52.15 45.75L52.52 46.04L52.93 46.28L53.2 46.4L53.6 46.54L54.17 46.66L54.43 46.69L54.69 46.7L55.16 46.67L55.6 46.58L56.01 46.45L56.4 46.27L56.75 46.05L57.08 45.78L57.39 45.47L57.66 45.12ZM68.47 39.71L68.85 39.83L69.19 39.9L69.5 39.92L69.79 39.89L70.06 39.81L70.3 39.69L70.52 39.53L70.72 39.31L70.88 39.04L70.96 38.87L71.02 38.7L71.1 38.26L71.12 37.93L71.11 37.68L71.06 37.27L70.97 36.85L70.84 36.44L70.68 36.04L70.49 35.65L70.08 34.88L69.44 33.75L68.99 33.01L68.29 31.93L67.8 31.23L67.04 30.21L66.51 29.54L65.69 28.59L65.4 28.28L65.09 27.98L64.84 27.77L64.36 27.41L63.94 27.15L63.7 27.02L63.46 26.9L63.34 26.84L62.92 26.68L62.59 26.57L62.37 26.52L61.97 26.45L61.61 26.42L61.29 26.44L61 26.49L60.74 26.58L60.52 26.71L60.32 26.87L60.17 27.07L60.12 27.16L60.06 27.32L60 27.59L59.99 27.81L60.01 28.04L60.08 28.36L60.16 28.58L60.21 28.71L60.38 29.06L60.59 29.39L60.83 29.71L61.1 30.03L61.64 30.67L62.43 31.65L62.94 32.33L63.68 33.38L64.15 34.09L64.84 35.19L65.27 35.94L65.9 37.09L66.11 37.48L66.34 37.85L66.61 38.22L66.91 38.57L67.26 38.91L67.6 39.19L67.86 39.38L68.12 39.53L68.47 39.71Z" fill="${t}" fill-rule="evenodd"/></svg></svg>`, TNc = new Map();
    }
  }),
  i8e,
  gWs = L({
    "main-bot-mark.js"() {
      "use strict";

      E(), i8e = {
        shape: "blob",
        color: "black"
      };
    }
  });
import { c as VQ_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { use as GQT, useState as qQT, useSyncExternalStore as KQ_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as ENc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YQ_() {
  return KQ_(YsE, KsE);
}
function vWs(t) {
  const e = VQ_(8),
    {
      size: n
    } = t,
    i = GQT(trn)?.look ?? i8e,
    r = yNs() ?? "light",
    s = YQ_(),
    o = i.shape === i8e.shape && i.color === i8e.color;
  let a;
  e[0] !== o || e[1] !== i || e[2] !== s || e[3] !== r ? (a = o || s === void 0 ? HQT(r) : s.mainBotStillUrl(i, r), e[0] = o, e[1] = i, e[2] = s, e[3] = r, e[4] = a) : a = e[4];
  const l = a;
  let c;
  return e[5] !== n || e[6] !== l ? (c = ENc("img", {
    className: "glass-1lliihq glass-2lah0s",
    alt: "",
    "aria-hidden": !0,
    "data-component": "grok-mark",
    draggable: !1,
    height: n,
    src: l,
    width: n
  }), e[5] = n, e[6] = l, e[7] = c) : c = e[7], c;
}
function zQT(t) {
  const e = VQ_(8),
    {
      size: n,
      pointer: i
    } = t,
    r = YQ_(),
    s = aK();
  let o;
  e[0] !== i.point ? (o = () => i.point !== void 0, e[0] = i.point, e[1] = o) : o = e[1];
  const a = KQ_(i.subscribe, o),
    [l, c] = qQT(!1);
  if (a && !l && c(!0), r === void 0 || s || !(l || a)) {
    let d;
    return e[2] !== n ? (d = ENc(vWs, {
      size: n
    }), e[2] = n, e[3] = d) : d = e[3], d;
  }
  let u;
  return e[4] !== r.MainBotLiveMark || e[5] !== i || e[6] !== n ? (u = ENc(r.MainBotLiveMark, {
    pointer: i,
    size: n
  }), e[4] = r.MainBotLiveMark, e[5] = i, e[6] = n, e[7] = u) : u = e[7], u;
}
var _Ws = L({
  "grok-mark.react.js"() {
    "use strict";

    E(), X$(), lK(), nrn(), WQT(), GGs(), gWs();
  }
});
import { c as VQT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as eGi, jsxs as XQ_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function INc() {
  const t = VQT(2);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = eGi("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k",
    children: eGi(vWs, {
      size: QQ_
    })
  }), t[0] = e) : e = t[0];
  let n;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = eGi("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-2lwn1j",
    "data-component": "main-bot-intro",
    children: XQ_(yp.Root, {
      children: [e, XQ_(yp.Header, {
        children: [eGi(yp.Title, {
          children: xNc
        }), eGi(yp.Description, {
          children: ANc
        })]
      })]
    })
  }), t[1] = n) : n = t[1], n;
}
var xNc,
  ANc,
  QQ_,
  RNc = L({
    "main-bot-intro.react.js"() {
      "use strict";

      E(), Rt(), _Ws(), zie(), xNc = ok, ANc = "Your always-on teammate.", QQ_ = 40;
    }
  });
import { createContext as KQT, useContext as YQT } from "./react-runtime/react/esm-index-production.js";
function XQT() {
  return YQT(bWs);
}
var ZQ_,
  bWs,
  yWs = L({
    "main-bot-plane-navigation.js"() {
      "use strict";

      E(), ZQ_ = {
        revealRow: () => !1,
        scrollToBottom: () => {}
      }, bWs = KQT(ZQ_);
    }
  });
import { c as QQT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as rrn, jsxs as ZQT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SWs(t) {
  switch (t.status) {
    case "loading":
      return "Replying to a message that is loading";
    case "unavailable":
      return "Replying to an earlier message";
    case "loaded":
      {
        const e = t.author ?? kWs;
        return t.text === void 0 ? `Replying to ${e}` : `Replying to ${e}: ${t.text}`;
      }
  }
}
function PNc(t) {
  const e = QQT(34),
    {
      quote: n,
      bubbleStyle: i
    } = t,
    r = XQT(),
    {
      targetRowId: s
    } = n;
  let o;
  e[0] !== n ? (o = SWs(n), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== n.author || e[3] !== n.status ? (l = n.status === "loading" ? rrn(tGe, {
    color: "inherit",
    children: MNc
  }) : n.author ?? kWs, e[2] = n.author, e[3] = n.status, e[4] = l) : l = e[4];
  const c = l;
  let u;
  e[5] !== c ? (u = rrn(eV.Title, {
    children: rrn(Jt, {
      size: "inherit",
      weight: "medium",
      children: c
    })
  }), e[5] = c, e[6] = u) : u = e[6];
  let d;
  e[7] !== n.status || e[8] !== n.text ? (d = n.status === "loaded" && n.text !== void 0 ? rrn(eV.Description, {
    children: n.text
  }) : null, e[7] = n.status, e[8] = n.text, e[9] = d) : d = e[9];
  let h;
  e[10] !== u || e[11] !== d ? (h = ZQT(eV.Content, {
    children: [u, d]
  }), e[10] = u, e[11] = d, e[12] = h) : h = e[12];
  const p = h;
  let f;
  e[13] !== n.entryId || e[14] !== n.status ? (f = {
    "data-main-bot-reply-card": "",
    "data-reply-to": n.entryId,
    "data-reply-status": n.status
  }, e[13] = n.entryId, e[14] = n.status, e[15] = f) : f = e[15];
  const g = f;
  if (s === void 0) {
    let S;
    e[16] !== i ? (S = [wWs.root, i], e[16] = i, e[17] = S) : S = e[17];
    let k;
    return e[18] !== p || e[19] !== g || e[20] !== a || e[21] !== S ? (k = rrn(eV.Root, {
      ...g,
      "aria-label": a,
      role: "note",
      stylexStyles: S,
      children: p
    }), e[18] = p, e[19] = g, e[20] = a, e[21] = S, e[22] = k) : k = e[22], k;
  }
  let _;
  e[23] !== r || e[24] !== s ? (_ = rrn("button", {
    onClick: () => r.revealRow(s),
    type: "button"
  }), e[23] = r, e[24] = s, e[25] = _) : _ = e[25];
  let b;
  e[26] !== i ? (b = [wWs.root, wWs.jumpable, i], e[26] = i, e[27] = b) : b = e[27];
  let y;
  return e[28] !== p || e[29] !== g || e[30] !== a || e[31] !== _ || e[32] !== b ? (y = rrn(eV.Root, {
    ...g,
    "aria-label": a,
    render: _,
    stylexStyles: b,
    children: p
  }), e[28] = p, e[29] = g, e[30] = a, e[31] = _, e[32] = b, e[33] = y) : y = e[33], y;
}
var kWs,
  MNc,
  wWs,
  tGi = L({
    "main-bot-reply-card.react.js"() {
      "use strict";

      E(), Rt(), yWs(), kWs = "Earlier message", MNc = "Loading message", wWs = {
        root: {
          kzqmXN: "glass-wm46vg",
          kAzted: "glass-65nank",
          k1C7PZ: "glass-1o1pmfc",
          kUOVxO: "glass-k5gmn8",
          k8WAf4: "glass-12ffz05",
          kWkggS: "glass-cq4si4",
          $$css: !0
        },
        jumpable: {
          kkrTdU: "glass-1ypdohk",
          kWkggS: "glass-cq4si4 glass-1iuyybk",
          $$css: !0
        }
      };
    }
  });
import { c as M3e } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as c6, jsxs as JQT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JQ_(t) {
  const e = M3e(5),
    n = kdt(),
    i = Gm(n?.agents) ?? lZ_;
  let r;
  if (e[0] !== i || e[1] !== t) {
    let s;
    e[3] !== t ? (s = o => o.id === t, e[3] = t, e[4] = s) : s = e[4], r = i.find(s), e[0] = i, e[1] = t, e[2] = r;
  } else r = e[2];
  return r;
}
function DNc(t) {
  return ([...t.trim()][0] ?? "?").toUpperCase();
}
function NNc(t) {
  const e = M3e(4),
    {
      name: n
    } = t;
  let i;
  e[0] !== n ? (i = DNc(n), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i ? (r = c6(rG, {
    alt: "",
    fallback: i,
    size: "md"
  }), e[2] = i, e[3] = r) : r = e[3], r;
}
function eZT(t) {
  const e = M3e(3),
    {
      header: n,
      name: i
    } = t,
    r = vFn(n);
  let s;
  return e[0] !== r || e[1] !== i ? (s = r === void 0 ? c6(NNc, {
    name: i
  }) : c6(Lne, {
    size: rZ_,
    value: r
  }), e[0] = r, e[1] = i, e[2] = s) : s = e[2], s;
}
function eZ_(t) {
  const e = M3e(12),
    {
      sender: n,
      header: i
    } = t;
  let r;
  e[0] !== n.name ? (r = c6(to, {
    title: n.name
  }), e[0] = n.name, e[1] = r) : r = e[1];
  let s;
  e[2] !== i || e[3] !== n.name ? (s = i === void 0 ? c6(NNc, {
    name: n.name
  }) : c6(eZT, {
    header: i,
    name: n.name
  }), e[2] = i, e[3] = n.name, e[4] = s) : s = e[4];
  let o;
  e[5] !== n.id || e[6] !== n.name || e[7] !== s ? (o = c6("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k",
    "aria-label": n.name,
    "data-component": "main-bot-sender-avatar",
    "data-sender": "project",
    "data-sender-id": n.id,
    role: "img",
    children: s
  }), e[5] = n.id, e[6] = n.name, e[7] = s, e[8] = o) : o = e[8];
  let a;
  return e[9] !== r || e[10] !== o ? (a = c6(Cs, {
    content: r,
    children: o
  }), e[9] = r, e[10] = o, e[11] = a) : a = e[11], a;
}
function tZT(t) {
  const e = M3e(3),
    {
      sender: n
    } = t,
    i = JQ_(n.id);
  let r;
  return e[0] !== i || e[1] !== n ? (r = c6(eZ_, {
    header: i,
    sender: n
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function LNc(t) {
  const e = M3e(3),
    {
      sender: n
    } = t;
  if (n !== void 0) {
    let r;
    return e[0] !== n ? (r = c6(tZT, {
      sender: n
    }), e[0] = n, e[1] = r) : r = e[1], r;
  }
  let i;
  return e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = c6("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k",
    "data-component": "main-bot-sender-avatar",
    "data-sender": "main-bot",
    children: c6(vWs, {
      size: iZ_
    })
  }), e[2] = i) : i = e[2], i;
}
function tZ_(t) {
  const e = M3e(4),
    {
      name: n,
      colorId: i
    } = t,
    r = i === void 0 || i === "default" ? void 0 : A_i[i];
  let s;
  return e[0] !== i || e[1] !== n || e[2] !== r ? (s = c6(Jt, {
    color: "secondary",
    "data-sender-color": i,
    rootStyle: r,
    size: "sm",
    weight: "medium",
    children: n
  }), e[0] = i, e[1] = n, e[2] = r, e[3] = s) : s = e[3], s;
}
function nZT(t) {
  const e = M3e(3),
    {
      header: n,
      name: i
    } = t,
    s = vFn(n)?.colorId;
  let o;
  return e[0] !== i || e[1] !== s ? (o = c6(tZ_, {
    colorId: s,
    name: i
  }), e[0] = i, e[1] = s, e[2] = o) : o = e[2], o;
}
function iZT(t) {
  const e = M3e(3),
    {
      sender: n
    } = t,
    i = JQ_(n.id);
  let r;
  return e[0] !== i || e[1] !== n.name ? (r = i === void 0 ? c6(tZ_, {
    name: n.name
  }) : c6(nZT, {
    header: i,
    name: n.name
  }), e[0] = i, e[1] = n.name, e[2] = r) : r = e[2], r;
}
function rZT(t) {
  const e = M3e(3),
    {
      header: n,
      name: i
    } = t,
    r = vFn(n);
  let s;
  return e[0] !== r || e[1] !== i ? (s = r === void 0 ? DNc(i) : c6(Lne, {
    size: sZ_,
    value: r
  }), e[0] = r, e[1] = i, e[2] = s) : s = e[2], s;
}
function sZT(t) {
  const e = M3e(3),
    {
      header: n,
      name: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = n === void 0 ? DNc(i) : c6(rZT, {
    header: n,
    name: i
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function oZT(t) {
  return t.kind === "main-bot" ? ok : t.name;
}
function aZT(t) {
  return t.kind === "project";
}
function nZ_({
  withMainBot: t,
  projects: e,
  roomPx: n
}) {
  const i = t ? 0 : 1;
  let r = Math.min(e, aZ_);
  for (; r > i && !(((t ? 1 : 0) + r + (r < e ? 1 : 0) - 1) * oZ_ <= n);) r -= 1;
  return r;
}
function lZT(t) {
  const e = M3e(32),
    {
      agents: n,
      roomPx: i
    } = t,
    [r] = n;
  if (r !== void 0 && n.length === 1) {
    let _;
    return e[0] !== r ? (_ = r.kind === "main-bot" ? c6(LNc, {}) : c6(eZ_, {
      header: r.header,
      sender: r
    }), e[0] = r, e[1] = _) : _ = e[1], _;
  }
  const s = r?.kind === "main-bot";
  let o, a, l, c, u, d, h;
  if (e[2] !== n || e[3] !== i || e[4] !== s) {
    const _ = n.filter(aZT),
      b = nZ_({
        withMainBot: s,
        projects: _.length,
        roomPx: i
      });
    a = _.length - b, o = Cs;
    let y;
    e[12] !== n ? (y = n.map(oZT).join(", "), e[12] = n, e[13] = y) : y = e[13], e[14] !== y ? (h = c6(to, {
      title: y
    }), e[14] = y, e[15] = h) : h = e[15], l = "glass-3nfvp2 glass-15zctf7 glass-6s0dn4 glass-2lah0s", c = "main-bot-working-avatars", e[16] !== s ? (u = s ? c6(LNc, {}) : null, e[16] = s, e[17] = u) : u = e[17];
    let S;
    e[18] !== s ? (S = (k, w) => c6("span", {
      "data-sender-id": k.id,
      ...{
        0: {},
        1: {
          className: "glass-3nfvp2 glass-1bxrdft glass-19wb5d7"
        }
      }[!!(s || w > 0) << 0],
      children: c6(rG, {
        alt: k.name,
        fallback: c6(sZT, {
          header: k.header,
          name: k.name
        }),
        size: "md"
      })
    }, k.id), e[18] = s, e[19] = S) : S = e[19], d = _.slice(0, b).map(S), e[2] = n, e[3] = i, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h;
  } else o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11];
  let p;
  e[20] !== a ? (p = a > 0 ? c6("span", {
    className: "glass-3nfvp2 glass-1bxrdft glass-19wb5d7",
    "data-component": "main-bot-working-count",
    children: c6(rG, {
      alt: "",
      fallback: `+${a}`,
      size: "md"
    })
  }) : null, e[20] = a, e[21] = p) : p = e[21];
  let f;
  e[22] !== l || e[23] !== c || e[24] !== u || e[25] !== d || e[26] !== p ? (f = JQT("span", {
    className: l,
    "data-component": c,
    children: [u, d, p]
  }), e[22] = l, e[23] = c, e[24] = u, e[25] = d, e[26] = p, e[27] = f) : f = e[27];
  let g;
  return e[28] !== o || e[29] !== h || e[30] !== f ? (g = c6(o, {
    content: h,
    children: f
  }), e[28] = o, e[29] = h, e[30] = f, e[31] = g) : g = e[31], g;
}
var iZ_,
  rZ_,
  sZ_,
  oZ_,
  aZ_,
  lZ_,
  CWs = L({
    "main-bot-sender-avatar.react.js"() {
      "use strict";

      E(), Rt(), C6s(), CL(), kd(), _Ws(), zie(), iZ_ = 20, rZ_ = 18, sZ_ = 12, oZ_ = 18, aZ_ = 3, lZ_ = [];
    }
  });
import { c as cZT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as nGi, jsxs as cZ_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uZT(t) {
  const e = cZT(10),
    {
      name: n,
      text: i,
      quote: r
    } = t;
  let s;
  e[0] !== n ? (s = cZ_("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
    children: [nGi(NNc, {
      name: n
    }), nGi(Jt, {
      size: "sm",
      weight: "medium",
      children: n
    })]
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] !== r ? (o = r === void 0 ? null : nGi("div", {
    className: "glass-euugli glass-4q8mmk",
    "data-agent-transcript-message-header": "",
    children: nGi(PNc, {
      quote: r
    })
  }), e[2] = r, e[3] = o) : o = e[3];
  let a;
  e[4] !== i ? (a = nGi(hT, {
    children: i
  }), e[4] = i, e[5] = a) : a = e[5];
  let l;
  return e[6] !== s || e[7] !== o || e[8] !== a ? (l = cZ_("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx",
    "data-component": "main-bot-peer-row",
    children: [s, o, a]
  }), e[6] = s, e[7] = o, e[8] = a, e[9] = l) : l = e[9], l;
}
var dZT = L({
  "main-bot-peer-row.react.js"() {
    "use strict";

    E(), Rt(), tGi(), CWs();
  }
});
import { c as hZT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as srn, jsxs as pZT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ONc(t) {
  return `${t}: not supported`;
}
function uZ_(t) {
  const e = hZT(5),
    {
      toolName: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = srn(Bd.HeaderLeading, {
    children: srn(Bd.HeaderIcon, {
      color: "secondary",
      children: srn($t, {
        "aria-hidden": !0,
        name: "shield-x",
        size: "sm"
      })
    })
  }), e[0] = i) : i = e[0];
  let r;
  e[1] !== n ? (r = ONc(n), e[1] = n, e[2] = r) : r = e[2];
  let s;
  return e[3] !== r ? (s = srn("div", {
    "data-component": "main-bot-unsupported-card",
    role: "note",
    children: srn(Bd.Root, {
      children: pZT(Bd.Header, {
        paddingBottom: !0,
        variant: "flat",
        children: [i, srn(Bd.HeaderContent, {
          children: srn(Bd.HeaderTitle, {
            children: r
          })
        })]
      })
    })
  }), e[3] = r, e[4] = s) : s = e[4], s;
}
var FNc = L({
  "main-bot-unsupported-card.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function dZ_(t) {
  switch (t.kind) {
    case "human":
    case "assistantMarkdown":
      return !0;
    case "hostRow":
      return t.entry.subtype === "main-bot-peer";
    default:
      return !1;
  }
}
function hZ_(t) {
  return t.entryId !== void 0 && dZ_(t.row);
}
function BNc(t) {
  return t?.kind === "human";
}
function pZ_(t) {
  return t?.kind === "assistantMarkdown";
}
function mZ_(t) {
  return t.map((e, n) => {
    if (!BNc(e)) return e;
    const i = t[n - 1],
      r = BNc(i) && i.delivery === void 0,
      s = BNc(t[n + 1]) && e.delivery === void 0;
    return !r && !s ? e : {
      ...e,
      humanBubbleConnections: {
        above: r,
        below: s
      }
    };
  });
}
function fZ_(t, e) {
  return pZ_(t) && t.sender?.id === e;
}
function gZ_(t) {
  return t.map((e, n) => {
    if (!pZ_(e)) return e;
    const i = e.sender?.id,
      r = fZ_(t[n - 1], i),
      s = fZ_(t[n + 1], i);
    return !r && !s ? e : {
      ...e,
      sentBubbleConnections: {
        above: r,
        below: s
      }
    };
  });
}
var UNc,
  TWs = L({
    "main-bot-transcript-row-model.js"() {
      "use strict";

      E(), UNc = "main-bot-agent-message";
    }
  });
import { jsx as Q7n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mZT({
  tool: t,
  toolDetail: e
}) {
  switch (t) {
    case "WebSearch":
      return e === void 0 ? `${ok} is searching the web` : `${ok} is searching the web for ${e}`;
    case "WebFetch":
      return e === void 0 ? `${ok} is reading the web` : `${ok} is reading ${e}`;
    case "Read":
      return e === void 0 ? `${ok} is reading a file` : `${ok} is reading ${e}`;
    case "Shell":
    case "AwaitShell":
      return `${ok} is running a command`;
    case "GenerateImage":
      return `${ok} is generating an image`;
    default:
      return `${ok} is using a tool`;
  }
}
function fZT(t) {
  return t.retrying ? `${ok} is retrying` : t.activity === "tool" ? mZT(t) : `${ok} is thinking`;
}
function vZ_(t) {
  return {
    action: fZT(t),
    loading: !0,
    priority: t.activity === "tool" ? "running" : "generating"
  };
}
function gZT(t, e) {
  const n = e.map(i => ({
    kind: "project",
    ...i
  }));
  return t === void 0 ? n : [kZ_, ...n];
}
function vZT(t) {
  return {
    action: t,
    loading: !0,
    priority: "running"
  };
}
function _ZT(t, e) {
  const n = e.map(s => s.name),
    i = t === void 0 ? n : [ok, ...n];
  if (i.length === 1) return `${i[0]} is working`;
  if (i.length <= wZ_) return `${i.join(" and ")} are working`;
  const r = `${e.length} Projects`;
  return t === void 0 ? `${r} are working` : `${ok} and ${r} are working`;
}
function bZT(t, e) {
  return t !== void 0 && e.length === 0 ? vZ_(t) : vZT(_ZT(t, e));
}
function jNc(t, e) {
  return {
    status: bZT(t, e),
    agents: gZT(t, e)
  };
}
function _Z_({
  bubbleId: t,
  subtype: e,
  title: n,
  onRetry: i
}) {
  return {
    kind: "hostRow",
    id: t,
    sourceIds: [t],
    subtype: e,
    content: Q7n(khf, {
      error: {
        kind: "terminal",
        title: n,
        ...(i === void 0 ? {} : {
          onRetry: i
        })
      }
    })
  };
}
function iGi({
  bubbleId: t,
  action: e,
  isStreaming: n
}) {
  return {
    kind: "statusLine",
    id: t,
    sourceIds: [t],
    action: e,
    ...(n === !0 ? {
      isStreaming: n
    } : {})
  };
}
function $Nc({
  bubbleId: t,
  text: e,
  richText: n,
  hidden: i
}) {
  return {
    kind: "human",
    id: t,
    sourceIds: [t],
    message: {
      text: e,
      ...(n === void 0 ? {} : {
        richText: n
      })
    },
    ...(i === void 0 ? {} : {
      hidden: i
    })
  };
}
function HNc({
  bubbleId: t,
  markdown: e,
  isStreaming: n
}) {
  return {
    kind: "assistantMarkdown",
    id: t,
    sourceIds: [t],
    markdown: e,
    isStreaming: n
  };
}
function yZT({
  bubbleId: t,
  name: e,
  text: n,
  quote: i
}) {
  return {
    kind: "hostRow",
    id: t,
    sourceIds: [t],
    subtype: "main-bot-peer",
    content: Q7n(uZT, {
      name: e,
      quote: i,
      text: n
    })
  };
}
function SZT({
  bubbleId: t,
  agent: e,
  text: n
}) {
  return {
    kind: "hostRow",
    id: t,
    sourceIds: [t],
    subtype: UNc,
    content: Q7n(jQT, {
      agent: e,
      message: n
    })
  };
}
function bZ_(t) {
  return t.kind === "agent";
}
function WNc(t) {
  if (t.kind !== "message" || t.suppressed || t.toAgent !== void 0) return;
  const e = t.fromAgent;
  return e?.kind === CZ_ ? {
    id: e.id,
    name: e.name
  } : void 0;
}
function GNc(t) {
  return t.kind !== "message" ? !0 : t.suppressed ? !1 : t.toAgent === void 0 || bZ_(t.toAgent);
}
function kZT(t) {
  return t.kind !== "message" ? !1 : t.suppressed || t.fromAgent === void 0 && t.toAgent === void 0 && t.fromPerson === void 0 && t.role !== "assistant";
}
function wZT(t, e, n) {
  switch (e.kind) {
    case "message":
      {
        if (e.suppressed) return [$Nc({
          bubbleId: t,
          text: e.content,
          richText: e.richText,
          hidden: !0
        })];
        if (e.toAgent !== void 0) return bZ_(e.toAgent) ? [SZT({
          bubbleId: t,
          agent: e.toAgent,
          text: e.content
        })] : [];
        if (WNc(e) !== void 0) return [HNc({
          bubbleId: t,
          markdown: e.content,
          isStreaming: e.isStreaming
        })];
        const i = e.fromAgent?.name ?? e.fromPerson?.name;
        return i !== void 0 ? [yZT({
          bubbleId: t,
          name: i,
          text: e.content,
          quote: n
        })] : e.role === "assistant" ? [HNc({
          bubbleId: t,
          markdown: e.content,
          isStreaming: e.isStreaming
        })] : [$Nc({
          bubbleId: t,
          text: e.content,
          richText: e.richText
        })];
      }
    case "send-message":
      return [HNc({
        bubbleId: t,
        markdown: e.attachmentUrl === void 0 || e.attachmentUrl === e.text ? e.text : `${e.text}

${e.attachmentUrl}`,
        isStreaming: e.streaming
      })];
    case "tool-call":
      {
        const i = LQ_(e.status);
        return [{
          kind: "toolPlaceholder",
          id: t,
          sourceIds: [t],
          label: e.name,
          detail: e.summary ?? "",
          toolName: e.name,
          labelNamesTool: !0,
          reason: "not-converted",
          isStreaming: !i,
          hasError: e.status === "failed"
        }];
      }
    case "auto-review-approval":
      return [{
        kind: "hostRow",
        id: t,
        sourceIds: [t],
        subtype: "main-bot-unsupported",
        content: Q7n(uZ_, {
          toolName: e.toolName
        })
      }];
    case "notice":
      return [iGi({
        bubbleId: t,
        action: e.text
      })];
    case "event":
      return [iGi({
        bubbleId: t,
        action: e.summary
      })];
    case "unknown":
      return [iGi({
        bubbleId: t,
        action: "Unsupported entry"
      })];
    case "omitted":
      return [iGi({
        bubbleId: t,
        action: "Loading message",
        isStreaming: !0
      })];
  }
}