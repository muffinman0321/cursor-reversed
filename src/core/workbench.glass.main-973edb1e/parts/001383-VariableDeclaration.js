var uwS = L({
    "turn-action-rules.js"() {
      "use strict";

      E();
    }
  }),
  t_p,
  n_p,
  P2e,
  i_p,
  cRa,
  r_p = L({
    "turn-feedback-controller.js"() {
      "use strict";

      E(), t_p = Object.defineProperty, n_p = (t, e, n) => e in t ? t_p(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, P2e = (t, e, n) => n_p(t, typeof e != "symbol" ? e + "" : e, n), i_p = {
        selectedSentiment: null,
        modalOpen: !1
      }, cRa = class {
        constructor(t) {
          this.deps = t, P2e(this, "request"), P2e(this, "interactionRequest"), P2e(this, "draftSentiment", null), P2e(this, "feedbackSubmitted", !1), P2e(this, "modalShown", !1), P2e(this, "snapshot", i_p), P2e(this, "listeners", new Set()), P2e(this, "shownRequestIds", new Set()), P2e(this, "pendingInlineShownTimeouts", new Map()), P2e(this, "subscribe", e => (this.listeners.add(e), () => {
            this.listeners.delete(e);
          })), P2e(this, "getSnapshot", () => this.snapshot);
        }
        dispose() {
          for (const t of this.pendingInlineShownTimeouts.values()) clearTimeout(t);
          this.pendingInlineShownTimeouts.clear();
        }
        syncRequest(t) {
          if (this.request?.requestId === t.requestId) {
            this.request = t;
            return;
          }
          this.flushPendingDraft(), this.request = t, this.resetDraft(), this.emitChange();
        }
        clearRequest() {
          this.request !== void 0 && (this.flushPendingDraft(), this.request = void 0, this.resetDraft(), this.emitChange());
        }
        markShown(t, e) {
          if (!this.shownRequestIds.has(t)) {
            if (e === "inline") {
              if (this.pendingInlineShownTimeouts.has(t)) return;
              this.pendingInlineShownTimeouts.set(t, setTimeout(() => {
                this.pendingInlineShownTimeouts.delete(t), this.shownRequestIds.add(t), this.deps.trackShown(t, e);
              }, 0));
              return;
            }
            clearTimeout(this.pendingInlineShownTimeouts.get(t)), this.pendingInlineShownTimeouts.delete(t), this.shownRequestIds.add(t), this.deps.trackShown(t, e);
          }
        }
        onSentiment(t) {
          if (this.request !== void 0) {
            if (this.draftSentiment === t) {
              const e = this.interactionRequest ?? this.request;
              this.resetDraft(), this.deps.reportRetract(e), this.emitChange();
              return;
            }
            this.draftSentiment = t, this.interactionRequest = this.request, this.feedbackSubmitted = !1, this.modalShown = !0, this.emitChange();
          }
        }
        onModalSubmit(t) {
          this.request !== void 0 && (this.draftSentiment = t.sentiment, this.reportOnce(t.sentiment, t), this.modalShown = !1, this.deps.notifySubmitted(), this.emitChange());
        }
        onModalClose() {
          this.request !== void 0 && (this.deps.trackDismissed(this.request.requestId), this.draftSentiment !== null && this.reportOnce(this.draftSentiment), this.modalShown = !1, this.emitChange());
        }
        emitChange() {
          if (!(this.snapshot.selectedSentiment === this.draftSentiment && this.snapshot.modalOpen === this.modalShown)) {
            this.snapshot = {
              selectedSentiment: this.draftSentiment,
              modalOpen: this.modalShown
            };
            for (const t of this.listeners) t();
          }
        }
        resetDraft() {
          this.draftSentiment = null, this.interactionRequest = void 0, this.feedbackSubmitted = !1, this.modalShown = !1;
        }
        flushPendingDraft() {
          if (this.request !== void 0 && this.draftSentiment !== null && !this.feedbackSubmitted) {
            const t = this.interactionRequest ?? this.request;
            this.deps.submitFeedback({
              requestId: t.requestId,
              sentiment: this.draftSentiment,
              canonicalModelName: t.canonicalModelName,
              variant: t.variant
            });
          }
        }
        reportOnce(t, e) {
          if (this.request === void 0 || this.feedbackSubmitted) return;
          const n = this.interactionRequest ?? this.request,
            i = this.deps.submitFeedback({
              requestId: n.requestId,
              sentiment: t,
              canonicalModelName: n.canonicalModelName,
              variant: n.variant,
              details: e
            });
          this.feedbackSubmitted = !0, i !== void 0 && Promise.resolve(i).then(r => {
            r || this.onSubmissionRefused(n.requestId, t);
          });
        }
        onSubmissionRefused(t, e) {
          this.draftSentiment !== e || (this.interactionRequest ?? this.request)?.requestId !== t || (this.resetDraft(), this.emitChange());
        }
      };
    }
  });
function uRa(t, e) {
  return t.prominent === e.prominent && t.control === e.control && t.promptLabel === e.promptLabel && (t.request === e.request || !t.prominent && t.request.requestId === e.request.requestId);
}
var dwS = L({
  "turn-feedback-request.js"() {
    "use strict";

    E();
  }
});
function dRa(t) {
  if (s_p(t.humanStartedAtMs)) return t.humanStartedAtMs;
  if (!s_p(t.recordedEndMs)) return;
  const e = t.recordedEndMs - (t.recordedDurationMs ?? 0);
  return e > 0 ? e : t.recordedEndMs;
}
function s_p(t) {
  return t !== void 0 && Number.isFinite(t) && t > 0;
}
var hwS = L({
  "untimed-step-clock.js"() {
    "use strict";

    E();
  }
});
import { c as pwS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as mwS, useSyncExternalStore as fwS, useEffect as o_p } from "./react-runtime/react/esm-index-production.js";
function a_p(t) {
  const e = pwS(24),
    {
      deps: n,
      resolution: i,
      trackImpression: r
    } = t;
  let s;
  e[0] !== n ? (s = () => new cRa(n), e[0] = n, e[1] = s) : s = e[1];
  const [o] = mwS(s),
    {
      selectedSentiment: a,
      modalOpen: l
    } = fwS(o.subscribe, o.getSnapshot, o.getSnapshot);
  let c, u;
  e[2] !== o ? (c = () => () => {
    o.clearRequest(), o.dispose();
  }, u = [o], e[2] = o, e[3] = c, e[4] = u) : (c = e[3], u = e[4]), o_p(c, u);
  const d = i?.request.requestId,
    h = i?.request.canonicalModelName,
    p = i?.prominent === !0 ? "prominent" : "inline";
  let f, g;
  e[5] !== h || e[6] !== o || e[7] !== d || e[8] !== r || e[9] !== p ? (f = () => {
    d !== void 0 ? (o.syncRequest({
      requestId: d,
      canonicalModelName: h,
      variant: p
    }), r && o.markShown(d, p)) : o.clearRequest();
  }, g = [o, d, h, r, p], e[5] = h, e[6] = o, e[7] = d, e[8] = r, e[9] = p, e[10] = f, e[11] = g) : (f = e[10], g = e[11]), o_p(f, g);
  let _;
  e[12] !== o || e[13] !== i || e[14] !== a ? (_ = i === void 0 ? void 0 : {
    selectedSentiment: a,
    promptLabel: i.promptLabel,
    control: i.control,
    onSentiment: w => o.onSentiment(w)
  }, e[12] = o, e[13] = i, e[14] = a, e[15] = _) : _ = e[15];
  const b = _;
  let y;
  e[16] !== o || e[17] !== l || e[18] !== i || e[19] !== a ? (y = l && i !== void 0 && a !== null ? {
    request: i.request,
    selectedSentiment: a,
    onClose: () => o.onModalClose(),
    onSubmit: w => o.onModalSubmit(w)
  } : void 0, e[16] = o, e[17] = l, e[18] = i, e[19] = a, e[20] = y) : y = e[20];
  const S = y;
  let k;
  return e[21] !== b || e[22] !== S ? (k = {
    contextValue: b,
    dialog: S
  }, e[21] = b, e[22] = S, e[23] = k) : k = e[23], k;
}
var gwS = L({
  "use-turn-feedback-controller.js"() {
    "use strict";

    E(), r_p();
  }
});
function X5e(t, e) {
  if (t === void 0) return;
  const n = t.replace(/<[^>\r\n]*>/gu, " ").replace(/\s+/gu, " ").trim();
  if (n.length !== 0) return n.length <= e ? n : `${n.slice(0, e - 1).trimEnd()}\u2026`;
}
function t$r(t) {
  if (t === void 0) return !1;
  const e = t.trim().replace(/\.$/u, "");
  return k_p.has(e);
}
function hRa(t) {
  const e = t.replace(/^(?:GitHub|Linear|Origin|Slack)\s+(?=[a-z])/u, "");
  return e.length > 0 ? e : t;
}
function vwS(t) {
  return t.replace(/^(review comment|review|comment)(?= (?:\([^)]+\) )?on #\d+)/iu, e => `${e.charAt(0).toUpperCase()}${e.slice(1).toLowerCase()}`);
}
function l_p(t) {
  const e = /^#\d+\s+[a-z_]+$/u.test(t) ? t.replace(/_/gu, " ") : t;
  return vwS(e);
}
function _wS(t) {
  const e = /^(?:review )?comment on (#\d+)$/iu.exec(t);
  if (e?.[1] !== void 0) return {
    kind: "comment",
    pr: e[1]
  };
  const n = /^review on (#\d+)$/iu.exec(t);
  if (n?.[1] !== void 0) return {
    kind: "review",
    pr: n[1]
  };
}
function bwS({
  kind: t,
  pr: e,
  sender: n
}) {
  const i = t === "review" ? `${n} reviewed ${e}` : `${n} commented on ${e}`;
  return X5e(i, XHt) ?? i;
}
function c_p(t) {
  return t?.startsWith(i$r) === !0 || t?.startsWith(_Ra) === !0;
}
function n$r(t) {
  const e = X5e(t?.title, XHt);
  return e?.startsWith(i$r) === !0 ? `${_Ra}${e.slice(i$r.length)}` : e;
}
function ywS(t) {
  const e = t.trim().toLowerCase();
  return w_p.some(n => e.startsWith(n));
}
function u_p(t) {
  const e = t?.trim();
  if (e) try {
    const n = new URL(e),
      i = n.hostname.toLowerCase();
    return n.protocol !== "https:" || i !== "slack.com" && !i.endsWith(".slack.com") || n.username !== "" || n.password !== "" ? void 0 : n.toString();
  } catch {
    return;
  }
}
function SwS(t, e) {
  const n = K91(e);
  if (n?.provider !== "origin" || t.port !== "") return !1;
  const i = t.pathname.endsWith("/") ? t.pathname.slice(0, -1) : t.pathname;
  return i === `/pr/${n.owner}/${n.repo}/${n.prNumber}` || i === `/codebase/${n.owner}/${n.repo}/pull/${n.prNumber}`;
}
function kwS(t, e, n) {
  if (t.protocol !== "https:" || t.username !== "" || t.password !== "") return !1;
  const i = t.hostname.toLowerCase();
  switch (n) {
    case "github":
      return i === "github.com";
    case "linear":
      return i === "linear.app" || i.endsWith(".linear.app");
    case "origin":
      return SwS(t, e);
    default:
      return !1;
  }
}
function pRa(t, e) {
  if (e === void 0 || e === "slack") return u_p(t);
  const n = t?.trim();
  if (n) try {
    const i = new URL(n);
    return kwS(i, n, e) ? i.toString() : void 0;
  } catch {
    return;
  }
}
function d_p(t) {
  return t.replace(/&quot;/gu, '"').replace(/&lt;/gu, "<").replace(/&gt;/gu, ">").replace(/&amp;/gu, "&");
}
function h_p(t, e) {
  if (t === void 0) return;
  const n = t.indexOf(fRa);
  return n === -1 ? void 0 : {
    payload: t.slice(n + fRa.length),
    source: e
  };
}
function p_p(t) {
  if (t === void 0) return [];
  const e = /<system_notification\b([^>]*)>([\s\S]*?)<\/system_notification>/giu,
    n = [];
  for (const i of t.matchAll(e)) {
    const r = new Map(),
      s = i[1],
      o = /\s([A-Za-z_:][A-Za-z0-9_:.-]*)="([^"]*)"/gu;
    for (const l of s.matchAll(o)) r.set(l[1], d_p(l[2]));
    const a = r.get("source")?.toLowerCase();
    a === void 0 || !S_p.has(a) || n.push({
      body: d_p(i[2]),
      attributes: r,
      notificationSource: a
    });
  }
  return n;
}
function m_p(t, e) {
  const n = t?.get("action")?.trim();
  return n !== void 0 && n.length > 0 ? n : /^#\d+\s+([a-z_]+)$/u.exec(e?.trim() ?? "")?.[1];
}
function f_p(t) {
  return t !== void 0 ? {
    action: t
  } : {};
}
function g_p(t) {
  const e = [...p_p(t.text), ...p_p(t.subagentSystemReminder)],
    n = xwS(e, t.metadata);
  if (n !== void 0) return n;
  const i = [h_p(t.text, "text"), h_p(t.subagentSystemReminder, "systemReminder")].filter(l => l !== void 0);
  for (const l of i) {
    const c = AwS(l, t.metadata);
    if (c !== void 0) return c;
  }
  const r = n$r(t.metadata),
    s = mRa(t.metadata);
  if (r === void 0 && s === void 0) return;
  const o = v_p(t.metadata, void 0),
    a = r !== void 0 ? l_p(hRa(r)) : o === "slack" && s !== void 0 ? `Message in ${s}` : s ?? __p(o);
  return {
    ...(o !== void 0 ? {
      source: o
    } : {}),
    headline: a,
    ...Y_i(void 0, t.metadata),
    ...f_p(m_p(void 0, t.metadata?.title))
  };
}
function mRa(t) {
  return X5e(t?.displayLabel, XHt);
}
function Y_i(t, e) {
  const n = pRa(e?.resourceUrl, e?.source),
    i = pRa(e?.url, e?.source),
    r = n ?? i ?? t;
  return r !== void 0 ? {
    url: r
  } : {};
}
function wwS(t) {
  switch (t) {
    case "slack":
      return "slack";
    case "github":
      return "github";
    case "linear":
      return "linear";
    case "origin":
      return "origin";
    case "timer":
      return "subscription";
    default:
      return;
  }
}
function v_p(t, e) {
  if (t?.source !== void 0) return t.source;
  if (e !== void 0) return e;
  if (c_p(t?.title)) return "subscription";
}
function __p(t) {
  switch (t) {
    case "github":
      return "GitHub event";
    case "linear":
      return "Linear event";
    case "origin":
      return "Origin event";
    case "subscription":
      return "Subscription event";
    case "slack":
    case void 0:
      return gRa;
  }
}
function b_p(t) {
  const e = X5e(t.attributes.get("sender"), XHt),
    n = X5e(t.body, awn);
  return {
    sender: e,
    detail: t$r(t.body) ? void 0 : n,
    hasBodyOrBoilerplate: n !== void 0
  };
}
function CwS(t) {
  for (const e of t) {
    const n = u_p(e.attributes.get("url"));
    if (n !== void 0) return n;
  }
}
function TwS(t, e) {
  const n = t.map(i => e.includeSender && i.sender !== void 0 && i.detail !== void 0 ? `${i.sender}: ${i.detail}` : i.detail).filter(i => i !== void 0);
  return n.length === 0 ? void 0 : X5e(n.join(", "), awn);
}
function y_p(t) {
  if (t.metadataTitle !== void 0 && /^\d+\s/u.test(t.metadataTitle)) {
    const e = t.metadataTitle.replace(/\bSlack\s+/u, "");
    return t.channel !== void 0 ? `${e} in ${t.channel}` : e;
  }
  return t.sender !== void 0 ? t.channel !== void 0 ? `${t.sender} in ${t.channel}` : `Message from ${t.sender}` : t.metadataTitle !== void 0 && !vRa.has(t.metadataTitle) ? hRa(t.metadataTitle) : t.channel !== void 0 ? `Message in ${t.channel}` : gRa;
}
function EwS(t, e) {
  const n = CwS(t),
    i = n$r(e),
    r = mRa(e);
  if (t.length === 1) {
    const {
      sender: u,
      detail: d,
      hasBodyOrBoilerplate: h
    } = b_p(t[0]);
    return !h && u === void 0 ? void 0 : {
      source: "slack",
      headline: y_p({
        sender: u,
        channel: r,
        metadataTitle: i
      }),
      ...(d !== void 0 ? {
        detail: d
      } : {}),
      ...Y_i(n, e)
    };
  }
  const s = t.map(b_p),
    o = [...new Set(s.map(u => u.sender).filter(u => u !== void 0))],
    a = r !== void 0 ? ` in ${r}` : "",
    l = o.length === 1 ? `${t.length} messages from ${o[0]}${a}` : `${t.length} new messages${a}`,
    c = TwS(s, {
      includeSender: o.length !== 1
    });
  return {
    source: "slack",
    headline: l,
    ...(c !== void 0 ? {
      detail: c
    } : {}),
    ...Y_i(n, e)
  };
}
function IwS(t, e) {
  const n = t[0],
    i = v_p(e, wwS(n.notificationSource)),
    r = n$r(e),
    s = t$r(n.body) ? void 0 : X5e(n.body, awn);
  if (s === void 0 && r === void 0) return;
  const o = r ?? __p(i),
    a = s !== void 0 && (vRa.has(o) || c_p(o)),
    l = l_p(hRa(o)),
    c = i === "github" ? X5e(n.attributes.get("sender"), XHt) : void 0,
    u = i === "github" ? _wS(l) : void 0,
    d = a ? s : u !== void 0 && c !== void 0 ? bwS({
      kind: u.kind,
      pr: u.pr,
      sender: c
    }) : l,
    h = a || u !== void 0 ? void 0 : s !== void 0 && c !== void 0 ? X5e(`${c}: ${s}`, awn) : s;
  return {
    ...(i !== void 0 ? {
      source: i
    } : {}),
    headline: d,
    ...(h !== void 0 ? {
      detail: h
    } : {}),
    ...Y_i(void 0, e),
    ...f_p(m_p(n.attributes, e?.title))
  };
}
function xwS(t, e) {
  return t.length === 0 ? void 0 : t.every(i => i.notificationSource === "slack") ? EwS(t, e) : IwS(t, e);
}
function AwS(t, e) {
  const n = t.payload.split(/\r?\n/gu).map(a => a.trim());
  let i,
    r = -1;
  for (let a = 0; a < n.length; a += 1) {
    const l = n[a];
    if (/^from:/iu.test(l)) i = X5e(l.slice(5), XHt);else if (/^message:/iu.test(l)) {
      r = a + 1;
      break;
    }
  }
  const s = r >= 0 ? n.slice(r) : t.source === "text" ? n.filter(a => !/^(?:from|message):/iu.test(a) && !t$r(a)) : [],
    o = X5e(s.filter(a => a.length > 0 && !/^<\/?[a-z_][^>]*>$/iu.test(a) && !ywS(a)).join(" "), awn);
  if (!(o === void 0 && i === void 0 && !n.some(t$r))) return {
    source: "slack",
    headline: y_p({
      sender: i,
      channel: mRa(e),
      metadataTitle: n$r(e)
    }),
    ...(o !== void 0 ? {
      detail: o
    } : {}),
    ...Y_i(void 0, e)
  };
}
var fRa,
  gRa,
  XHt,
  awn,
  S_p,
  vRa,
  k_p,
  w_p,
  i$r,
  _Ra,
  RwS = L({
    "subscription-event-display.js"() {
      "use strict";

      E(), Y91(), fRa = "Slack subscription event:", gRa = "Slack message", XHt = 120, awn = 280, S_p = new Set(["slack", "github", "linear", "origin", "timer"]), vRa = new Set(["Linear issue created", "Linear issue status changed", "GitHub event", "Linear event", "Origin event", "Slack message", "Subscription event"]), k_p = new Set(["A subscribed pull request changed. Use the linked PR for details if needed", "A new message was posted in a subscribed Slack channel or thread", "A subscribed GitHub event was received", "A subscribed Linear event was received", "A subscribed Origin event was received", "A subscription event was received", "A scheduled timer fired"]), w_p = ["routing key:", "subscription id:", "team id:", "channel id:", "thread id:", "thread ts:", "message id:", "message ts:"], i$r = "Scheduled: ", _Ra = "Timer: ";
    }
  });
import { jsx as X_i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as PwS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function C_p(t) {
  const e = PwS(42),
    {
      step: n,
      index: i,
      generating: r,
      renderStep: s,
      onFileClick: o,
      onUrlClick: a,
      onNestedToolExpand: l,
      defaultExpanded: c
    } = t;
  switch (n.type) {
    case "assistant-message":
      {
        const u = `msg-${i}`;
        let d;
        e[0] !== n.message ? (d = X_i(E8r, {
          message: n.message
        }), e[0] = n.message, e[1] = d) : d = e[1];
        let h;
        return e[2] !== u || e[3] !== d ? (h = X_i("div", {
          "data-message-role": "ai",
          "data-message-kind": "assistant",
          children: d
        }, u), e[2] = u, e[3] = d, e[4] = h) : h = e[4], h;
      }
    case "tool-call":
      {
        const u = n.status === "generating" && r !== !1;
        let d;
        e[5] !== u || e[6] !== n.error || e[7] !== n.toolCallVm ? (d = !u && (n.error === !0 || nGe(n.toolCallVm)), e[5] = u, e[6] = n.error, e[7] = n.toolCallVm, e[8] = d) : d = e[8];
        const h = d,
          p = u ? "loading" : h ? "error" : "completed",
          f = h ? "true" : void 0;
        let g;
        e[9] !== l || e[10] !== n.callId ? (g = l ? () => l(n.callId) : void 0, e[9] = l, e[10] = n.callId, e[11] = g) : g = e[11];
        let _;
        e[12] !== c || e[13] !== h || e[14] !== u || e[15] !== o || e[16] !== a || e[17] !== s || e[18] !== n.approval || e[19] !== n.approvalReason || e[20] !== n.backgroundNudgeDelayMs || e[21] !== n.callId || e[22] !== n.editToolCallDisplay || e[23] !== n.mcpToolDisplay || e[24] !== n.onSendToBackground || e[25] !== n.showBackgroundNudge || e[26] !== n.startedAtMs || e[27] !== n.subagentConversation || e[28] !== n.toolCallVm || e[29] !== g ? (_ = X_i(yIa, {
          toolCallVm: n.toolCallVm,
          callId: n.callId,
          loading: u,
          startedAtMs: n.startedAtMs,
          hasError: h,
          approval: n.approval,
          approvalReason: n.approvalReason,
          editToolCallDisplay: n.editToolCallDisplay,
          mcpToolDisplay: n.mcpToolDisplay,
          subagentConversation: n.subagentConversation,
          renderStep: s,
          showBackgroundNudge: n.showBackgroundNudge,
          backgroundNudgeDelayMs: n.backgroundNudgeDelayMs,
          onSendToBackground: n.onSendToBackground,
          onFileClick: o,
          onUrlClick: a,
          onNestedToolExpand: g,
          defaultExpanded: c
        }), e[12] = c, e[13] = h, e[14] = u, e[15] = o, e[16] = a, e[17] = s, e[18] = n.approval, e[19] = n.approvalReason, e[20] = n.backgroundNudgeDelayMs, e[21] = n.callId, e[22] = n.editToolCallDisplay, e[23] = n.mcpToolDisplay, e[24] = n.onSendToBackground, e[25] = n.showBackgroundNudge, e[26] = n.startedAtMs, e[27] = n.subagentConversation, e[28] = n.toolCallVm, e[29] = g, e[30] = _) : _ = e[30];
        let b;
        return e[31] !== n.callId || e[32] !== p || e[33] !== f || e[34] !== _ ? (b = X_i("div", {
          "data-message-role": "ai",
          "data-message-kind": "tool",
          "data-tool-call-id": n.callId,
          "data-tool-status": p,
          "data-tool-has-error": f,
          children: _
        }, n.callId), e[31] = n.callId, e[32] = p, e[33] = f, e[34] = _, e[35] = b) : b = e[35], b;
      }
    case "thinking":
      {
        const u = `think-${i}`,
          d = n.status === "generating" && r !== !1;
        let h;
        return e[36] !== n.parseHeaders || e[37] !== n.thinking || e[38] !== n.thinkingDurationMs || e[39] !== u || e[40] !== d ? (h = X_i(bTa, {
          thinking: n.thinking,
          durationMs: n.thinkingDurationMs,
          parseHeaders: n.parseHeaders,
          loading: d
        }, u), e[36] = n.parseHeaders, e[37] = n.thinking, e[38] = n.thinkingDurationMs, e[39] = u, e[40] = d, e[41] = h) : h = e[41], h;
      }
    default:
      return n;
  }
}
var T_p = L({
  "UiStepRenderer.js"() {
    "use strict";

    E(), Wvi(), R8r(), SIa(), E_e();
  }
});
import { jsx as r$r, jsxs as MwS, Fragment as DwS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NwS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function E_p(t) {
  const e = NwS(28),
    {
      steps: n,
      loading: i,
      showSimulatedThinking: r,
      simulatedThinkingMessage: s,
      simulatedThinkingWaitSeconds: o,
      showLoadingPreview: a,
      showFileChangeStats: l,
      options: c,
      stepGap: u,
      onFileClick: d,
      onUrlClick: h,
      copyToClipboard: p,
      stopShellCommand: f,
      conversationDensity: g
    } = t,
    {
      richLinkPresentationProvider: _
    } = VI();
  let b;
  e[0] !== g || e[1] !== c ? (b = g !== void 0 ? {
    ...c,
    conversationDensity: g
  } : c, e[0] = g, e[1] = c, e[2] = b) : b = e[2];
  const y = b;
  let S;
  e[3] !== i || e[4] !== d || e[5] !== h ? (S = (A, P, M) => r$r(C_p, {
    step: A,
    index: P,
    generating: i,
    renderStep: S,
    onFileClick: d,
    onUrlClick: h,
    onNestedToolExpand: M?.onNestedToolExpand,
    defaultExpanded: A.type === "tool-call" && M?.expandedToolCallId === A.callId
  }), e[3] = i, e[4] = d, e[5] = h, e[6] = S) : S = e[6];
  let k;
  e[7] !== o ? (k = o !== void 0 ? MwS(DwS, {
    children: [r$r(N8r, {
      size: "inherit",
      value: o
    }), "s"]
  }) : void 0, e[7] = o, e[8] = k) : k = e[8];
  const w = k;
  let T;
  e[9] !== y || e[10] !== i || e[11] !== S || e[12] !== l || e[13] !== a || e[14] !== r || e[15] !== w || e[16] !== s || e[17] !== u || e[18] !== n ? (T = r$r(RTa, {
    steps: n,
    loading: i,
    showSimulatedThinking: r,
    simulatedThinkingMessage: s,
    simulatedThinkingDetails: w,
    showLoadingPreview: a,
    showFileChangeStats: l,
    options: y,
    stepGap: u,
    renderStep: S
  }), e[9] = y, e[10] = i, e[11] = S, e[12] = l, e[13] = a, e[14] = r, e[15] = w, e[16] = s, e[17] = u, e[18] = n, e[19] = T) : T = e[19];
  const I = T;
  if (p || d || h || f || g != null) {
    let A;
    return e[20] !== g || e[21] !== p || e[22] !== I || e[23] !== d || e[24] !== h || e[25] !== _ || e[26] !== f ? (A = r$r(lHt, {
      copyToClipboard: p,
      onFileClick: d,
      onUrlClick: h,
      stopShellCommand: f,
      conversationDensity: g,
      richLinkPresentationProvider: _,
      children: I
    }), e[20] = g, e[21] = p, e[22] = I, e[23] = d, e[24] = h, e[25] = _, e[26] = f, e[27] = A) : A = e[27], A;
  }
  return I;
}
var LwS = L({
  "UiStepGroupedSteps.js"() {
    "use strict";

    E(), yO(), PTa(), T_p(), ETa();
  }
});
import { jsx as Q5e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Z5e } from "./react-runtime/react/esm-compiler-runtime-production.js";
function OwS(t) {
  const e = Z5e(2);
  let n;
  return e[0] !== t ? (n = Q5e("div", {
    ...t,
    "data-component": "breadcrumb-hover-card-content",
    className: "ui-78zum5 ui-h8yej3 ui-euugli ui-dt5ytf"
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function FwS(t) {
  const e = Z5e(2);
  let n;
  return e[0] !== t ? (n = Q5e("div", {
    ...t,
    "data-component": "breadcrumb-hover-card-header",
    className: "ui-78zum5 ui-6s0dn4 ui-6o92jg ui-m52zbw ui-nftvhb ui-5wifs ui-a2o6f3"
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function BwS(t) {
  const e = Z5e(5),
    {
      active: n,
      children: i
    } = t,
    r = n === void 0 ? !1 : n,
    s = r ? "primary" : "secondary",
    o = r ? "medium" : "regular",
    a = r || void 0;
  let l;
  return e[0] !== i || e[1] !== s || e[2] !== o || e[3] !== a ? (l = Q5e(Jt, {
    color: s,
    weight: o,
    rootStyle: s$r.tab,
    "data-active": a,
    "data-component": "breadcrumb-hover-card-tab",
    children: i
  }), e[0] = i, e[1] = s, e[2] = o, e[3] = a, e[4] = l) : l = e[4], l;
}
function UwS(t) {
  const e = Z5e(2);
  let n;
  return e[0] !== t ? (n = Q5e("div", {
    ...t,
    "data-component": "breadcrumb-hover-card-actions",
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-8x9d4c"
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function jwS(t) {
  const e = Z5e(8);
  let n, i;
  e[0] !== t ? ({
    emphasized: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = i === void 0 ? !1 : i,
    s = r || void 0;
  let o;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-16bvwqk ui-1a6rlst ui-1i4c3av ui-19aaqeu"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-16bvwqk ui-1a6rlst ui-1i4c3av ui-19aaqeu ui-3xjy4b"
    }
  }, e[3] = o) : o = e[3];
  const a = o[!!r << 0];
  let l;
  return e[4] !== n || e[5] !== s || e[6] !== a ? (l = Q5e("span", {
    ...n,
    "data-component": "breadcrumb-hover-card-action",
    "data-emphasized": s,
    ...a
  }), e[4] = n, e[5] = s, e[6] = a, e[7] = l) : l = e[7], l;
}
function $wS(t) {
  const e = Z5e(2);
  let n;
  return e[0] !== t ? (n = Q5e("div", {
    ...t,
    "data-component": "breadcrumb-hover-card-task-list",
    className: "ui-78zum5 ui-dt5ytf ui-5cdhqx ui-5wifs"
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function HwS(t) {
  const e = Z5e(8);
  let n, i;
  e[0] !== t ? ({
    state: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = i === "completed" || i === "pending";
  let s;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy ui-13ly8rp ui-1jkygx ui-1xlntvz ui-1o7kk3e ui-euugli"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy ui-13ly8rp ui-1jkygx ui-1xlntvz ui-1o7kk3e ui-euugli ui-ti2d7y"
    }
  }, e[3] = s) : s = e[3];
  const o = s[!!r << 0];
  let a;
  return e[4] !== n || e[5] !== i || e[6] !== o ? (a = Q5e("div", {
    ...n,
    "data-component": "breadcrumb-hover-card-task-row",
    "data-state": i,
    ...o
  }), e[4] = n, e[5] = i, e[6] = o, e[7] = a) : a = e[7], a;
}
function WwS(t) {
  const e = Z5e(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Q5e(Jt, {
    color: "primary",
    truncate: !0,
    rootStyle: s$r.taskLabel,
    "data-component": "breadcrumb-hover-card-task-label",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function GwS(t) {
  const e = Z5e(2);
  let n;
  return e[0] !== t ? (n = Q5e("div", {
    "aria-hidden": "true",
    ...t,
    "data-component": "breadcrumb-hover-card-separator",
    className: "ui-jyxbwm ui-h8yej3 ui-8897o3"
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function qwS(t) {
  const e = Z5e(2);
  let n;
  return e[0] !== t ? (n = Q5e("div", {
    ...t,
    "data-component": "breadcrumb-hover-card-footer",
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-oyc9vk ui-1fg0g13 ui-2lprc ui-1tajz9i"
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function zwS(t) {
  const e = Z5e(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Q5e(Jt, {
    color: "secondary",
    truncate: !0,
    rootStyle: s$r.footerText,
    "data-component": "breadcrumb-hover-card-footer-text",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var s$r,
  I_p,
  VwS = L({
    "BreadcrumbHoverCard.js"() {
      "use strict";

      E(), Ob(), s$r = {
        tab: {
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        taskLabel: {
          k7Eaqz: "ui-euugli",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          $$css: !0
        },
        footerText: {
          k7Eaqz: "ui-euugli",
          $$css: !0
        }
      }, I_p = {
        Content: OwS,
        Header: FwS,
        Tab: BwS,
        Actions: UwS,
        Action: jwS,
        TaskList: $wS,
        TaskRow: HwS,
        TaskLabel: WwS,
        Separator: GwS,
        Footer: qwS,
        FooterText: zwS
      };
    }
  });
import { jsx as ast, jsxs as KwS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as QHt } from "./react-runtime/react/esm-compiler-runtime-production.js";
function YwS() {
  return _Ge.navRoot;
}
function XwS(t) {
  return [_Ge.list, t.compound ? _Ge.listCompound : null];
}
function QwS() {
  return _Ge.item;
}
function ZwS() {
  return _Ge.link;
}
function JwS() {
  return _Ge.page;
}
function eCS() {
  return _Ge.separator;
}
function tCS() {
  return _Ge.ellipsis;
}
function nCS() {
  return _Ge.srOnly;
}
function bRa(t) {
  const e = QHt(11);
  let n, i, r;
  e[0] !== t ? ({
    className: n,
    style: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] !== n || e[5] !== r ? (s = yr({
    rootClass: "ui-breadcrumb__root",
    stylexStyles: YwS(),
    className: n,
    style: r
  }), e[4] = n, e[5] = r, e[6] = s) : s = e[6];
  const o = s;
  let a;
  return e[7] !== o.className || e[8] !== o.style || e[9] !== i ? (a = ast("nav", {
    "aria-label": "breadcrumb",
    ...i,
    className: o.className,
    style: o.style
  }), e[7] = o.className, e[8] = o.style, e[9] = i, e[10] = a) : a = e[10], a;
}
function yRa(t) {
  const e = QHt(13);
  let n, i, r, s;
  e[0] !== t ? ({
    className: n,
    style: r,
    compound: s,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = s === void 0 ? !1 : s;
  let a;
  e[5] !== n || e[6] !== o || e[7] !== r ? (a = yr({
    rootClass: "ui-breadcrumb__list",
    stylexStyles: XwS({
      compound: o
    }),
    className: n,
    style: r
  }), e[5] = n, e[6] = o, e[7] = r, e[8] = a) : a = e[8];
  const l = a;
  let c;
  return e[9] !== l.className || e[10] !== l.style || e[11] !== i ? (c = ast("ol", {
    ...i,
    className: l.className,
    style: l.style
  }), e[9] = l.className, e[10] = l.style, e[11] = i, e[12] = c) : c = e[12], c;
}
function o$r(t) {
  const e = QHt(11);
  let n, i, r;
  e[0] !== t ? ({
    className: n,
    style: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] !== n || e[5] !== r ? (s = yr({
    rootClass: "ui-breadcrumb__item",
    stylexStyles: QwS(),
    className: n,
    style: r
  }), e[4] = n, e[5] = r, e[6] = s) : s = e[6];
  const o = s;
  let a;
  return e[7] !== o.className || e[8] !== o.style || e[9] !== i ? (a = ast("li", {
    ...i,
    className: o.className,
    style: o.style
  }), e[7] = o.className, e[8] = o.style, e[9] = i, e[10] = a) : a = e[10], a;
}
function iCS(t) {
  const e = QHt(11);
  let n, i, r;
  e[0] !== t ? ({
    className: n,
    style: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] !== n || e[5] !== r ? (s = yr({
    rootClass: "ui-breadcrumb__link",
    stylexStyles: ZwS(),
    className: n,
    style: r
  }), e[4] = n, e[5] = r, e[6] = s) : s = e[6];
  const o = s;
  let a;
  return e[7] !== o.className || e[8] !== o.style || e[9] !== i ? (a = ast("a", {
    ...i,
    className: o.className,
    style: o.style
  }), e[7] = o.className, e[8] = o.style, e[9] = i, e[10] = a) : a = e[10], a;
}
function rCS(t) {
  const e = QHt(11);
  let n, i, r;
  e[0] !== t ? ({
    className: n,
    style: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] !== n || e[5] !== r ? (s = yr({
    rootClass: "ui-breadcrumb__page",
    stylexStyles: JwS(),
    className: n,
    style: r
  }), e[4] = n, e[5] = r, e[6] = s) : s = e[6];
  const o = s;
  let a;
  return e[7] !== o.className || e[8] !== o.style || e[9] !== i ? (a = ast("span", {
    "aria-current": "page",
    ...i,
    className: o.className,
    style: o.style
  }), e[7] = o.className, e[8] = o.style, e[9] = i, e[10] = a) : a = e[10], a;
}
function sCS(t) {
  const e = QHt(15);
  let n, i, r, s;
  e[0] !== t ? ({
    children: n,
    className: i,
    style: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  let o;
  e[5] !== i || e[6] !== s ? (o = yr({
    rootClass: "ui-breadcrumb__separator",
    stylexStyles: eCS(),
    className: i,
    style: s
  }), e[5] = i, e[6] = s, e[7] = o) : o = e[7];
  const a = o;
  let l;
  e[8] !== n ? (l = n ?? ast($t, {
    color: "tertiary",
    name: "chevron-right",
    size: 10
  }), e[8] = n, e[9] = l) : l = e[9];
  let c;
  return e[10] !== a.className || e[11] !== a.style || e[12] !== r || e[13] !== l ? (c = ast("li", {
    "aria-hidden": "true",
    role: "presentation",
    ...r,
    className: a.className,
    style: a.style,
    children: l
  }), e[10] = a.className, e[11] = a.style, e[12] = r, e[13] = l, e[14] = c) : c = e[14], c;
}
function oCS(t) {
  const e = QHt(14);
  let n, i, r;
  e[0] !== t ? ({
    className: n,
    style: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] !== n || e[5] !== r ? (s = yr({
    rootClass: "ui-breadcrumb__ellipsis",
    stylexStyles: tCS(),
    className: n,
    style: r
  }), e[4] = n, e[5] = r, e[6] = s) : s = e[6];
  const o = s;
  let a;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (a = yn(nCS()), e[7] = a) : a = e[7];
  const l = a;
  let c, u;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (c = ast($t, {
    color: "tertiary",
    name: "ellipsis",
    size: 12
  }), u = ast("span", {
    className: l.className,
    style: l.style,
    children: "More"
  }), e[8] = c, e[9] = u) : (c = e[8], u = e[9]);
  let d;
  return e[10] !== o.className || e[11] !== o.style || e[12] !== i ? (d = KwS("span", {
    "aria-hidden": "true",
    role: "presentation",
    ...i,
    className: o.className,
    style: o.style,
    children: [c, u]
  }), e[10] = o.className, e[11] = o.style, e[12] = i, e[13] = d) : d = e[13], d;
}