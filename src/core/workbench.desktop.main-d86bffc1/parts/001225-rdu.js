function rdu(e) {
  if (!e) return;
  if (e.kind === "toolPlaceholder") return sdu(e);
  if (e.step.type === "tool-call" && e.step.approval?.status === "pending") return bSt("Waiting for approval", "blocking", e.sourceIds, {
    detail: odu(e.step.toolCallVm, e.lane, e.step.mcpToolDisplay)
  });
  const t = e.step.type === "tool-call" && e.step.toolCallVm.case === "taskToolCall" ? e.step.toolCallVm.subagentPendingApproval : void 0;
  if (t !== void 0) return bSt(t.kind === "question" ? "Waiting for response" : "Waiting for approval", "blocking", e.sourceIds, t.summary === void 0 ? {} : {
    detail: t.summary
  });
  if (e.isStreaming === !0 || e.step.status === "generating") switch (e.step.type) {
    case "thinking":
      return bSt("Thinking", "generating", e.sourceIds);
    case "tool-call":
      {
        const i = e.step.toolCallVm;
        if (i?.case === "askQuestionToolCall" && i.isSettled) return;
        const r = i?.case === "awaitToolCall" ? i : void 0,
          s = r !== void 0 ? {
            vm: r,
            ...(e.step.startedAtMs === void 0 ? {} : {
              startedAtMs: e.step.startedAtMs
            })
          } : void 0;
        return bSt(odu(i, e.lane, e.step.mcpToolDisplay), "running", e.sourceIds, s === void 0 ? {} : {
          awaitCountdown: s
        });
      }
    default:
      {
        const i = e.step;
        throw new Error(`Unhandled activity step: ${i}`);
      }
  }
}
function sdu(e) {
  if (e.reason === "unsupported-interactive") return bSt("Waiting for response", "blocking", e.sourceIds, {
    detail: e.label
  });
  if (e.isStreaming === !0) return bSt(Huv(e), "running", e.sourceIds);
}
function a5i(e, t) {
  if (!(!e.visible && !t)) return bSt(e.message ?? "Planning next moves", "planning", [], {
    ...(e.canCancel ? {
      canCancel: !0
    } : {}),
    ...(e.canViewOutput ? {
      canViewOutput: !0
    } : {}),
    ...(e.messageUpdatesInPlace ? {
      updatesInPlace: !0
    } : {}),
    ...(e.isReconnecting ? {
      isReconnecting: !0
    } : {})
  });
}
function bSt(e, t, n, i = {}) {
  return {
    action: e,
    loading: !0,
    priority: t,
    sourceIds: n,
    ...i
  };
}
function Huv(e) {
  return Wuv(e) ? "Waiting for subagent" : e.lane ? adu(e.lane) : `Running ${e.label.toLowerCase()}`;
}
function odu(e, t, n) {
  return e?.case === "taskToolCall" ? (e.agentTool === void 0 ? void 0 : s2s(e.agentTool)?.loading) ?? "Waiting for subagent" : n ? n.loading : (e ? a2s({
    vm: e,
    loading: !0
  }) : void 0) ?? adu(t);
}
function Wuv(e) {
  return e.label === "Task";
}
function adu(e) {
  switch (e) {
    case "shell":
      return "Running shell command";
    case "fileChange":
      return cdu;
    case "browser":
      return "Using browser";
    case "waiting":
      return "Waiting";
    case "default":
    case void 0:
      return "Running tool";
    default:
      {
        const t = e;
        throw new Error(`Unhandled activity lane: ${t}`);
      }
  }
}
var cdu,
  dBs,
  hBs,
  Guv = W({
    "tail-status-from-rows.js"() {
      "use strict";

      I(), j8t(), oev(), xde(), Lde(), Quu(), edu(), cdu = "Editing file", dBs = {
        visible: !1,
        canCancel: !1,
        canViewOutput: !1
      }, hBs = {
        blocking: 3,
        running: 2,
        generating: 1,
        planning: 0
      };
    }
  });
function GX(e) {
  return {
    kind: "settled-measured",
    stateKey: e
  };
}
function x7t(e) {
  return {
    kind: "monotonic-streaming",
    stateKey: e
  };
}
function ldu(e) {
  switch (e.kind) {
    case "human":
      {
        const {
            sender: t,
            attachments: n
          } = e.entry.message,
          i = (n ?? []).map(r => r.kind).join(",");
        return GX(`${t === void 0 ? "" : "sender"}:${i}`);
      }
    case "subscriptionEvents":
      return GX(`subscription-events:${e.events.length}`);
    case "assistantMarkdown":
      return e.entry.isStreaming === !0 ? x7t("streaming") : GX("");
    case "activity":
      {
        const t = e.entry.step;
        if (t.type === "thinking") return e.entry.isStreaming === !0 ? x7t("thinking:streaming") : GX("thinking");
        const n = `tool:${t.status}:${t.error === !0 ? "error" : "ok"}:${t.approval === void 0 ? "none" : t.approval.status}`;
        return t.status === "generating" ? x7t(n) : GX(n);
      }
    case "activityGroup":
      {
        const t = `group:${e.isStreaming ? "streaming" : "settled"}:${e.isActiveTail === !0 ? "tail" : "body"}`;
        return e.isStreaming ? x7t(t) : GX(t);
      }
    case "toolPlaceholder":
      {
        const t = `placeholder:${e.entry.isStreaming === !0 ? "streaming" : "settled"}:${e.entry.hasError === !0 ? "error" : "ok"}`;
        return e.entry.isStreaming === !0 ? x7t(t) : GX(t);
      }
    case "hostRow":
      return GX(e.entry.geometryKey ?? "");
    case "statusLine":
      return e.entry.isStreaming === !0 ? x7t("status:streaming") : GX("status");
    case "tailStatus":
      return GX(`tail:${e.status.priority}:${e.status.action}`);
    case "workInProgressHeader":
      return GX("");
    case "workGroup":
      return GX(`work-group:${e.state.kind}:${e.defaultOpen === !0 ? "default-open" : "default-folded"}`);
    case "timeBoundary":
    case "unreadDivider":
      return GX("");
    case "turnActions":
      return GX(e.isPending === !0 ? "pending" : "");
    case "endOfTurnSummary":
      return GX(e.isPending === !0 ? "pending" : "");
    case "notification":
      return GX(`notification:${e.collapsedRows.length > 0 ? "expandable" : "compact"}`);
    default:
      {
        const t = e;
        throw new TypeError(`unhandled transcript row geometry: ${JSON.stringify(t)}`);
      }
  }
}
var juv = W({
  "transcript-geometry.js"() {
    "use strict";

    I();
  }
});
function Vuv(e, t) {
  return e.kind === "human" && (t.steersPin || e.entry.steer !== !0) && e.entry.hidden !== !0 && e.entry.message.eventNotification !== !0;
}
function quv(e, t) {
  return dAn(e, t) && e.entry.loadFailed !== !0 && e.entry.reservedMinHeight === void 0 && e.entry.markdown.trim().length === 0;
}
function zuv(e, t) {
  const {
    isRowOpen: n,
    needsMemberLoad: i
  } = t;
  if (udu.has(e.kind)) return [];
  if (e.kind === "activityGroup") return n(e.rowId) || !hAn(e) ? [...e.sourceIds] : i === void 0 ? [] : e.sourceIds.filter(r => i(r));
  if (e.kind === "notification") {
    if (n(e.rowId)) return [...e.sourceIds];
    const r = new Set(e.collapsedRows.flatMap(s => [...s.sourceIds]));
    return e.sourceIds.filter(s => !r.has(s));
  }
  return [...e.sourceIds];
}
function Kuv(e) {
  return e.kind === "workGroup" && e.defaultOpen === !0;
}
function Yuv(e, t, n) {
  switch (e.kind) {
    case "human":
      return e.entry.message.eventNotification === !0 ? t.singleLinePx : t.humanPx;
    case "assistantMarkdown":
      return e.entry.isStreaming === !0 ? t.assistantMarkdownPx : Math.max(t.assistantMarkdownPx, n ?? e.entry.reservedMinHeight ?? 0);
    case "activity":
      return e.entry.step.type === "thinking" ? t.thinkingPx : t.toolPx;
    case "activityGroup":
      return hAn(e) ? t.singleLinePx : 0;
    case "notification":
    case "subscriptionEvents":
    case "tailStatus":
    case "toolPlaceholder":
    case "workInProgressHeader":
      return t.singleLinePx;
    case "workGroup":
      return t.workGroupHeaderPx;
    case "hostRow":
    case "statusLine":
      return t.hostRowPx;
    case "timeBoundary":
      return uuu;
    case "unreadDivider":
      return puu;
    case "turnActions":
      return G3s;
    case "endOfTurnSummary":
      return W3s;
    default:
      {
        const i = e;
        throw new TypeError(`Unhandled transcript row height estimate: ${JSON.stringify(i)}`);
      }
  }
}
var udu,
  Xuv = W({
    "transcript-row-policies.js"() {
      "use strict";

      I(), pAn(), duu(), guu(), Lde(), RAn(), udu = new Set(["workGroup", "subscriptionEvents", "turnActions", "endOfTurnSummary", "timeBoundary", "unreadDivider"]);
    }
  });
function Zuv({
  finalText: e,
  turnBubbleIds: t,
  getFallbackText: n
}) {
  if (e.trim().length > 0) return e;
  for (let i = t.length - 1; i >= 0; i -= 1) {
    const r = n(t[i]);
    if (r !== void 0 && r.trim().length > 0) return r;
  }
  return e;
}
function Quv({
  conversationTurnIndex: e,
  continuationTurnIndices: t = []
}) {
  if (!(!ddu(e) || !t.every(ddu))) return Math.max(e, ...t) + 1;
}
function ddu(e) {
  return e !== void 0 && Number.isInteger(e) && e >= 0;
}
var Juv = W({
    "turn-action-rules.js"() {
      "use strict";

      I();
    }
  }),
  hdu,
  pdu,
  G_e,
  mdu,
  gdu,
  edv = W({
    "turn-feedback-controller.js"() {
      "use strict";

      I(), hdu = Object.defineProperty, pdu = (e, t, n) => t in e ? hdu(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, G_e = (e, t, n) => pdu(e, typeof t != "symbol" ? t + "" : t, n), mdu = {
        selectedSentiment: null,
        modalOpen: !1
      }, gdu = class {
        constructor(e) {
          this.deps = e, G_e(this, "request"), G_e(this, "interactionRequest"), G_e(this, "draftSentiment", null), G_e(this, "feedbackSubmitted", !1), G_e(this, "modalShown", !1), G_e(this, "snapshot", mdu), G_e(this, "listeners", new Set()), G_e(this, "shownRequestIds", new Set()), G_e(this, "pendingInlineShownTimeouts", new Map()), G_e(this, "subscribe", t => (this.listeners.add(t), () => {
            this.listeners.delete(t);
          })), G_e(this, "getSnapshot", () => this.snapshot);
        }
        dispose() {
          for (const e of this.pendingInlineShownTimeouts.values()) clearTimeout(e);
          this.pendingInlineShownTimeouts.clear();
        }
        syncRequest(e) {
          if (this.request?.requestId === e.requestId) {
            this.request = e;
            return;
          }
          this.flushPendingDraft(), this.request = e, this.resetDraft(), this.emitChange();
        }
        clearRequest() {
          this.request !== void 0 && (this.flushPendingDraft(), this.request = void 0, this.resetDraft(), this.emitChange());
        }
        markShown(e, t) {
          if (!this.shownRequestIds.has(e)) {
            if (t === "inline") {
              if (this.pendingInlineShownTimeouts.has(e)) return;
              this.pendingInlineShownTimeouts.set(e, setTimeout(() => {
                this.pendingInlineShownTimeouts.delete(e), this.shownRequestIds.add(e), this.deps.trackShown(e, t);
              }, 0));
              return;
            }
            clearTimeout(this.pendingInlineShownTimeouts.get(e)), this.pendingInlineShownTimeouts.delete(e), this.shownRequestIds.add(e), this.deps.trackShown(e, t);
          }
        }
        onSentiment(e) {
          if (this.request !== void 0) {
            if (this.draftSentiment === e) {
              const t = this.interactionRequest ?? this.request;
              this.resetDraft(), this.deps.reportRetract(t), this.emitChange();
              return;
            }
            this.draftSentiment = e, this.interactionRequest = this.request, this.feedbackSubmitted = !1, this.modalShown = !0, this.emitChange();
          }
        }
        onModalSubmit(e) {
          this.request !== void 0 && (this.draftSentiment = e.sentiment, this.reportOnce(e.sentiment, e), this.modalShown = !1, this.deps.notifySubmitted(), this.emitChange());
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
            for (const e of this.listeners) e();
          }
        }
        resetDraft() {
          this.draftSentiment = null, this.interactionRequest = void 0, this.feedbackSubmitted = !1, this.modalShown = !1;
        }
        flushPendingDraft() {
          if (this.request !== void 0 && this.draftSentiment !== null && !this.feedbackSubmitted) {
            const e = this.interactionRequest ?? this.request;
            this.deps.submitFeedback({
              requestId: e.requestId,
              sentiment: this.draftSentiment,
              canonicalModelName: e.canonicalModelName,
              variant: e.variant
            });
          }
        }
        reportOnce(e, t) {
          if (this.request === void 0 || this.feedbackSubmitted) return;
          const n = this.interactionRequest ?? this.request,
            i = this.deps.submitFeedback({
              requestId: n.requestId,
              sentiment: e,
              canonicalModelName: n.canonicalModelName,
              variant: n.variant,
              details: t
            });
          this.feedbackSubmitted = !0, i !== void 0 && Promise.resolve(i).then(r => {
            r || this.onSubmissionRefused(n.requestId, e);
          });
        }
        onSubmissionRefused(e, t) {
          this.draftSentiment !== t || (this.interactionRequest ?? this.request)?.requestId !== e || (this.resetDraft(), this.emitChange());
        }
      };
    }
  });
function fdu(e, t) {
  return e.prominent === t.prominent && e.control === t.control && e.promptLabel === t.promptLabel && (e.request === t.request || !e.prominent && e.request.requestId === t.request.requestId);
}
var tdv = W({
  "turn-feedback-request.js"() {
    "use strict";

    I();
  }
});
function vdu(e) {
  if (_du(e.humanStartedAtMs)) return e.humanStartedAtMs;
  if (!_du(e.recordedEndMs)) return;
  const t = e.recordedEndMs - (e.recordedDurationMs ?? 0);
  return t > 0 ? t : e.recordedEndMs;
}
function _du(e) {
  return e !== void 0 && Number.isFinite(e) && e > 0;
}
var ndv = W({
  "untimed-step-clock.js"() {
    "use strict";

    I();
  }
});
import { c as idv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as rdv, useSyncExternalStore as sdv, useEffect as bdu } from "./react-runtime/react/esm-index-production.js";
function odv(e) {
  const t = idv(24),
    {
      deps: n,
      resolution: i,
      trackImpression: r
    } = e;
  let s;
  t[0] !== n ? (s = () => new gdu(n), t[0] = n, t[1] = s) : s = t[1];
  const [o] = rdv(s),
    {
      selectedSentiment: a,
      modalOpen: c
    } = sdv(o.subscribe, o.getSnapshot, o.getSnapshot);
  let l, u;
  t[2] !== o ? (l = () => () => {
    o.clearRequest(), o.dispose();
  }, u = [o], t[2] = o, t[3] = l, t[4] = u) : (l = t[3], u = t[4]), bdu(l, u);
  const h = i?.request.requestId,
    p = i?.request.canonicalModelName,
    g = i?.prominent === !0 ? "prominent" : "inline";
  let f, v;
  t[5] !== p || t[6] !== o || t[7] !== h || t[8] !== r || t[9] !== g ? (f = () => {
    h !== void 0 ? (o.syncRequest({
      requestId: h,
      canonicalModelName: p,
      variant: g
    }), r && o.markShown(h, g)) : o.clearRequest();
  }, v = [o, h, p, r, g], t[5] = p, t[6] = o, t[7] = h, t[8] = r, t[9] = g, t[10] = f, t[11] = v) : (f = t[10], v = t[11]), bdu(f, v);
  let b;
  t[12] !== o || t[13] !== i || t[14] !== a ? (b = i === void 0 ? void 0 : {
    selectedSentiment: a,
    promptLabel: i.promptLabel,
    control: i.control,
    onSentiment: A => o.onSentiment(A)
  }, t[12] = o, t[13] = i, t[14] = a, t[15] = b) : b = t[15];
  const y = b;
  let w;
  t[16] !== o || t[17] !== c || t[18] !== i || t[19] !== a ? (w = c && i !== void 0 && a !== null ? {
    request: i.request,
    selectedSentiment: a,
    onClose: () => o.onModalClose(),
    onSubmit: A => o.onModalSubmit(A)
  } : void 0, t[16] = o, t[17] = c, t[18] = i, t[19] = a, t[20] = w) : w = t[20];
  const E = w;
  let x;
  return t[21] !== y || t[22] !== E ? (x = {
    contextValue: y,
    dialog: E
  }, t[21] = y, t[22] = E, t[23] = x) : x = t[23], x;
}
var adv = W({
  "use-turn-feedback-controller.js"() {
    "use strict";

    I(), edv();
  }
});
function I1e(e, t) {
  if (e === void 0) return;
  const n = e.replace(/<[^>\r\n]*>/gu, " ").replace(/\s+/gu, " ").trim();
  if (n.length !== 0) return n.length <= t ? n : `${n.slice(0, t - 1).trimEnd()}\u2026`;
}
function c5i(e) {
  if (e === void 0) return !1;
  const t = e.trim().replace(/\.$/u, "");
  return Ldu.has(t);
}
function pBs(e) {
  const t = e.replace(/^(?:GitHub|Linear|Origin|Slack)\s+(?=[a-z])/u, "");
  return t.length > 0 ? t : e;
}
function cdv(e) {
  return e.replace(/^(review comment|review|comment)(?= (?:\([^)]+\) )?on #\d+)/iu, t => `${t.charAt(0).toUpperCase()}${t.slice(1).toLowerCase()}`);
}
function ydu(e) {
  const t = /^#\d+\s+[a-z_]+$/u.test(e) ? e.replace(/_/gu, " ") : e;
  return cdv(t);
}
function ldv(e) {
  const t = /^(?:review )?comment on (#\d+)$/iu.exec(e);
  if (t?.[1] !== void 0) return {
    kind: "comment",
    pr: t[1]
  };
  const n = /^review on (#\d+)$/iu.exec(e);
  if (n?.[1] !== void 0) return {
    kind: "review",
    pr: n[1]
  };
}
function udv({
  kind: e,
  pr: t,
  sender: n
}) {
  const i = e === "review" ? `${n} reviewed ${t}` : `${n} commented on ${t}`;
  return I1e(i, ySt) ?? i;
}
function Sdu(e) {
  return e?.startsWith(u5i) === !0 || e?.startsWith(_Bs) === !0;
}
function l5i(e) {
  const t = I1e(e?.title, ySt);
  return t?.startsWith(u5i) === !0 ? `${_Bs}${t.slice(u5i.length)}` : t;
}
function ddv(e) {
  const t = e.trim().toLowerCase();
  return Ndu.some(n => t.startsWith(n));
}
function kdu(e) {
  const t = e?.trim();
  if (t) try {
    const n = new URL(t),
      i = n.hostname.toLowerCase();
    return n.protocol !== "https:" || i !== "slack.com" && !i.endsWith(".slack.com") || n.username !== "" || n.password !== "" ? void 0 : n.toString();
  } catch {
    return;
  }
}
function hdv(e, t) {
  const n = X1f(t);
  if (n?.provider !== "origin" || e.port !== "") return !1;
  const i = e.pathname.endsWith("/") ? e.pathname.slice(0, -1) : e.pathname;
  return i === `/pr/${n.owner}/${n.repo}/${n.prNumber}` || i === `/codebase/${n.owner}/${n.repo}/pull/${n.prNumber}`;
}
function pdv(e, t, n) {
  if (e.protocol !== "https:" || e.username !== "" || e.password !== "") return !1;
  const i = e.hostname.toLowerCase();
  switch (n) {
    case "github":
      return i === "github.com";
    case "linear":
      return i === "linear.app" || i.endsWith(".linear.app");
    case "origin":
      return hdv(e, t);
    default:
      return !1;
  }
}
function wdu(e, t) {
  if (t === void 0 || t === "slack") return kdu(e);
  const n = e?.trim();
  if (n) try {
    const i = new URL(n);
    return pdv(i, n, t) ? i.toString() : void 0;
  } catch {
    return;
  }
}
function Cdu(e) {
  return e.replace(/&quot;/gu, '"').replace(/&lt;/gu, "<").replace(/&gt;/gu, ">").replace(/&amp;/gu, "&");
}
function Tdu(e, t) {
  if (e === void 0) return;
  const n = e.indexOf(gBs);
  return n === -1 ? void 0 : {
    payload: e.slice(n + gBs.length),
    source: t
  };
}
function Edu(e) {
  if (e === void 0) return [];
  const t = /<system_notification\b([^>]*)>([\s\S]*?)<\/system_notification>/giu,
    n = [];
  for (const i of e.matchAll(t)) {
    const r = new Map(),
      s = i[1],
      o = /\s([A-Za-z_:][A-Za-z0-9_:.-]*)="([^"]*)"/gu;
    for (const c of s.matchAll(o)) r.set(c[1], Cdu(c[2]));
    const a = r.get("source")?.toLowerCase();
    a === void 0 || !Pdu.has(a) || n.push({
      body: Cdu(i[2]),
      attributes: r,
      notificationSource: a
    });
  }
  return n;
}
function Idu(e, t) {
  const n = e?.get("action")?.trim();
  return n !== void 0 && n.length > 0 ? n : /^#\d+\s+([a-z_]+)$/u.exec(t?.trim() ?? "")?.[1];
}
function xdu(e) {
  return e !== void 0 ? {
    action: e
  } : {};
}
function mdv(e) {
  const t = [...Edu(e.text), ...Edu(e.subagentSystemReminder)],
    n = ydv(t, e.metadata);
  if (n !== void 0) return n;
  const i = [Tdu(e.text, "text"), Tdu(e.subagentSystemReminder, "systemReminder")].filter(c => c !== void 0);
  for (const c of i) {
    const l = Sdv(c, e.metadata);
    if (l !== void 0) return l;
  }
  const r = l5i(e.metadata),
    s = mBs(e.metadata);
  if (r === void 0 && s === void 0) return;
  const o = Adu(e.metadata, void 0),
    a = r !== void 0 ? ydu(pBs(r)) : o === "slack" && s !== void 0 ? `Message in ${s}` : s ?? Rdu(o);
  return {
    ...(o !== void 0 ? {
      source: o
    } : {}),
    headline: a,
    ...LAn(void 0, e.metadata),
    ...xdu(Idu(void 0, e.metadata?.title))
  };
}
function mBs(e) {
  return I1e(e?.displayLabel, ySt);
}
function LAn(e, t) {
  const n = wdu(t?.resourceUrl, t?.source),
    i = wdu(t?.url, t?.source),
    r = n ?? i ?? e;
  return r !== void 0 ? {
    url: r
  } : {};
}
function gdv(e) {
  switch (e) {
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
function Adu(e, t) {
  if (e?.source !== void 0) return e.source;
  if (t !== void 0) return t;
  if (Sdu(e?.title)) return "subscription";
}
function Rdu(e) {
  switch (e) {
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
      return fBs;
  }
}
function Mdu(e) {
  const t = I1e(e.attributes.get("sender"), ySt),
    n = I1e(e.body, A7t);
  return {
    sender: t,
    detail: c5i(e.body) ? void 0 : n,
    hasBodyOrBoilerplate: n !== void 0
  };
}
function fdv(e) {
  for (const t of e) {
    const n = kdu(t.attributes.get("url"));
    if (n !== void 0) return n;
  }
}
function vdv(e, t) {
  const n = e.map(i => t.includeSender && i.sender !== void 0 && i.detail !== void 0 ? `${i.sender}: ${i.detail}` : i.detail).filter(i => i !== void 0);
  return n.length === 0 ? void 0 : I1e(n.join(", "), A7t);
}
function Ddu(e) {
  if (e.metadataTitle !== void 0 && /^\d+\s/u.test(e.metadataTitle)) {
    const t = e.metadataTitle.replace(/\bSlack\s+/u, "");
    return e.channel !== void 0 ? `${t} in ${e.channel}` : t;
  }
  return e.sender !== void 0 ? e.channel !== void 0 ? `${e.sender} in ${e.channel}` : `Message from ${e.sender}` : e.metadataTitle !== void 0 && !vBs.has(e.metadataTitle) ? pBs(e.metadataTitle) : e.channel !== void 0 ? `Message in ${e.channel}` : fBs;
}
function _dv(e, t) {
  const n = fdv(e),
    i = l5i(t),
    r = mBs(t);
  if (e.length === 1) {
    const {
      sender: u,
      detail: h,
      hasBodyOrBoilerplate: p
    } = Mdu(e[0]);
    return !p && u === void 0 ? void 0 : {
      source: "slack",
      headline: Ddu({
        sender: u,
        channel: r,
        metadataTitle: i
      }),
      ...(h !== void 0 ? {
        detail: h
      } : {}),
      ...LAn(n, t)
    };
  }
  const s = e.map(Mdu),
    o = [...new Set(s.map(u => u.sender).filter(u => u !== void 0))],
    a = r !== void 0 ? ` in ${r}` : "",
    c = o.length === 1 ? `${e.length} messages from ${o[0]}${a}` : `${e.length} new messages${a}`,
    l = vdv(s, {
      includeSender: o.length !== 1
    });
  return {
    source: "slack",
    headline: c,
    ...(l !== void 0 ? {
      detail: l
    } : {}),
    ...LAn(n, t)
  };
}
function bdv(e, t) {
  const n = e[0],
    i = Adu(t, gdv(n.notificationSource)),
    r = l5i(t),
    s = c5i(n.body) ? void 0 : I1e(n.body, A7t);
  if (s === void 0 && r === void 0) return;
  const o = r ?? Rdu(i),
    a = s !== void 0 && (vBs.has(o) || Sdu(o)),
    c = ydu(pBs(o)),
    l = i === "github" ? I1e(n.attributes.get("sender"), ySt) : void 0,
    u = i === "github" ? ldv(c) : void 0,
    h = a ? s : u !== void 0 && l !== void 0 ? udv({
      kind: u.kind,
      pr: u.pr,
      sender: l
    }) : c,
    p = a || u !== void 0 ? void 0 : s !== void 0 && l !== void 0 ? I1e(`${l}: ${s}`, A7t) : s;
  return {
    ...(i !== void 0 ? {
      source: i
    } : {}),
    headline: h,
    ...(p !== void 0 ? {
      detail: p
    } : {}),
    ...LAn(void 0, t),
    ...xdu(Idu(n.attributes, t?.title))
  };
}
function ydv(e, t) {
  return e.length === 0 ? void 0 : e.every(i => i.notificationSource === "slack") ? _dv(e, t) : bdv(e, t);
}
function Sdv(e, t) {
  const n = e.payload.split(/\r?\n/gu).map(a => a.trim());
  let i,
    r = -1;
  for (let a = 0; a < n.length; a += 1) {
    const c = n[a];
    if (/^from:/iu.test(c)) i = I1e(c.slice(5), ySt);else if (/^message:/iu.test(c)) {
      r = a + 1;
      break;
    }
  }
  const s = r >= 0 ? n.slice(r) : e.source === "text" ? n.filter(a => !/^(?:from|message):/iu.test(a) && !c5i(a)) : [],
    o = I1e(s.filter(a => a.length > 0 && !/^<\/?[a-z_][^>]*>$/iu.test(a) && !ddv(a)).join(" "), A7t);
  if (!(o === void 0 && i === void 0 && !n.some(c5i))) return {
    source: "slack",
    headline: Ddu({
      sender: i,
      channel: mBs(t),
      metadataTitle: l5i(t)
    }),
    ...(o !== void 0 ? {
      detail: o
    } : {}),
    ...LAn(void 0, t)
  };
}
var gBs,
  fBs,
  ySt,
  A7t,
  Pdu,
  vBs,
  Ldu,
  Ndu,
  u5i,
  _Bs,
  kdv = W({
    "subscription-event-display.js"() {
      "use strict";

      I(), Z1f(), gBs = "Slack subscription event:", fBs = "Slack message", ySt = 120, A7t = 280, Pdu = new Set(["slack", "github", "linear", "origin", "timer"]), vBs = new Set(["Linear issue created", "Linear issue status changed", "GitHub event", "Linear event", "Origin event", "Slack message", "Subscription event"]), Ldu = new Set(["A subscribed pull request changed. Use the linked PR for details if needed", "A new message was posted in a subscribed Slack channel or thread", "A subscribed GitHub event was received", "A subscribed Linear event was received", "A subscribed Origin event was received", "A subscription event was received", "A scheduled timer fired"]), Ndu = ["routing key:", "subscription id:", "team id:", "channel id:", "thread id:", "thread ts:", "message id:", "message ts:"], u5i = "Scheduled: ", _Bs = "Timer: ";
    }
  });
import { jsx as NAn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wdv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Cdv(e) {
  const t = wdv(42),
    {
      step: n,
      index: i,
      generating: r,
      renderStep: s,
      onFileClick: o,
      onUrlClick: a,
      onNestedToolExpand: c,
      defaultExpanded: l
    } = e;
  switch (n.type) {
    case "assistant-message":
      {
        const u = `msg-${i}`;
        let h;
        t[0] !== n.message ? (h = NAn(jtu, {
          message: n.message
        }), t[0] = n.message, t[1] = h) : h = t[1];
        let p;
        return t[2] !== u || t[3] !== h ? (p = NAn("div", {
          "data-message-role": "ai",
          "data-message-kind": "assistant",
          children: h
        }, u), t[2] = u, t[3] = h, t[4] = p) : p = t[4], p;
      }
    case "tool-call":
      {
        const u = n.status === "generating" && r !== !1;
        let h;
        t[5] !== u || t[6] !== n.error || t[7] !== n.toolCallVm ? (h = !u && (n.error === !0 || KQe(n.toolCallVm)), t[5] = u, t[6] = n.error, t[7] = n.toolCallVm, t[8] = h) : h = t[8];
        const p = h,
          g = u ? "loading" : p ? "error" : "completed",
          f = p ? "true" : void 0;
        let v;
        t[9] !== c || t[10] !== n.callId ? (v = c ? () => c(n.callId) : void 0, t[9] = c, t[10] = n.callId, t[11] = v) : v = t[11];
        let b;
        t[12] !== l || t[13] !== p || t[14] !== u || t[15] !== o || t[16] !== a || t[17] !== s || t[18] !== n.approval || t[19] !== n.approvalReason || t[20] !== n.backgroundNudgeDelayMs || t[21] !== n.callId || t[22] !== n.editToolCallDisplay || t[23] !== n.mcpToolDisplay || t[24] !== n.onSendToBackground || t[25] !== n.showBackgroundNudge || t[26] !== n.startedAtMs || t[27] !== n.subagentConversation || t[28] !== n.toolCallVm || t[29] !== v ? (b = NAn(Vsu, {
          toolCallVm: n.toolCallVm,
          callId: n.callId,
          loading: u,
          startedAtMs: n.startedAtMs,
          hasError: p,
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
          onNestedToolExpand: v,
          defaultExpanded: l
        }), t[12] = l, t[13] = p, t[14] = u, t[15] = o, t[16] = a, t[17] = s, t[18] = n.approval, t[19] = n.approvalReason, t[20] = n.backgroundNudgeDelayMs, t[21] = n.callId, t[22] = n.editToolCallDisplay, t[23] = n.mcpToolDisplay, t[24] = n.onSendToBackground, t[25] = n.showBackgroundNudge, t[26] = n.startedAtMs, t[27] = n.subagentConversation, t[28] = n.toolCallVm, t[29] = v, t[30] = b) : b = t[30];
        let y;
        return t[31] !== n.callId || t[32] !== g || t[33] !== f || t[34] !== b ? (y = NAn("div", {
          "data-message-role": "ai",
          "data-message-kind": "tool",
          "data-tool-call-id": n.callId,
          "data-tool-status": g,
          "data-tool-has-error": f,
          children: b
        }, n.callId), t[31] = n.callId, t[32] = g, t[33] = f, t[34] = b, t[35] = y) : y = t[35], y;
      }
    case "thinking":
      {
        const u = `think-${i}`,
          h = n.status === "generating" && r !== !1;
        let p;
        return t[36] !== n.parseHeaders || t[37] !== n.thinking || t[38] !== n.thinkingDurationMs || t[39] !== u || t[40] !== h ? (p = NAn(Qtu, {
          thinking: n.thinking,
          durationMs: n.thinkingDurationMs,
          parseHeaders: n.parseHeaders,
          loading: h
        }, u), t[36] = n.parseHeaders, t[37] = n.thinking, t[38] = n.thinkingDurationMs, t[39] = u, t[40] = h, t[41] = p) : p = t[41], p;
      }
    default:
      return n;
  }
}
var Tdv = W({
  "UiStepRenderer.js"() {
    "use strict";

    I(), c3i(), F2s(), Ksu(), xde();
  }
});
import { jsx as d5i, jsxs as Edv, Fragment as Idv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xdv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Adv(e) {
  const t = xdv(28),
    {
      steps: n,
      loading: i,
      showSimulatedThinking: r,
      simulatedThinkingMessage: s,
      simulatedThinkingWaitSeconds: o,
      showLoadingPreview: a,
      showFileChangeStats: c,
      options: l,
      stepGap: u,
      onFileClick: h,
      onUrlClick: p,
      copyToClipboard: g,
      stopShellCommand: f,
      conversationDensity: v
    } = e,
    {
      richLinkPresentationProvider: b
    } = HE();
  let y;
  t[0] !== v || t[1] !== l ? (y = v !== void 0 ? {
    ...l,
    conversationDensity: v
  } : l, t[0] = v, t[1] = l, t[2] = y) : y = t[2];
  const w = y;
  let E;
  t[3] !== i || t[4] !== h || t[5] !== p ? (E = (L, O, F) => d5i(Cdv, {
    step: L,
    index: O,
    generating: i,
    renderStep: E,
    onFileClick: h,
    onUrlClick: p,
    onNestedToolExpand: F?.onNestedToolExpand,
    defaultExpanded: L.type === "tool-call" && F?.expandedToolCallId === L.callId
  }), t[3] = i, t[4] = h, t[5] = p, t[6] = E) : E = t[6];
  let x;
  t[7] !== o ? (x = o !== void 0 ? Edv(Idv, {
    children: [d5i(W2s, {
      size: "inherit",
      value: o
    }), "s"]
  }) : void 0, t[7] = o, t[8] = x) : x = t[8];
  const A = x;
  let M;
  t[9] !== w || t[10] !== i || t[11] !== E || t[12] !== c || t[13] !== a || t[14] !== r || t[15] !== A || t[16] !== s || t[17] !== u || t[18] !== n ? (M = d5i(Anu, {
    steps: n,
    loading: i,
    showSimulatedThinking: r,
    simulatedThinkingMessage: s,
    simulatedThinkingDetails: A,
    showLoadingPreview: a,
    showFileChangeStats: c,
    options: w,
    stepGap: u,
    renderStep: E
  }), t[9] = w, t[10] = i, t[11] = E, t[12] = c, t[13] = a, t[14] = r, t[15] = A, t[16] = s, t[17] = u, t[18] = n, t[19] = M) : M = t[19];
  const D = M;
  if (g || h || p || f || v != null) {
    let L;
    return t[20] !== v || t[21] !== g || t[22] !== D || t[23] !== h || t[24] !== p || t[25] !== b || t[26] !== f ? (L = d5i(LNs, {
      copyToClipboard: g,
      onFileClick: h,
      onUrlClick: p,
      stopShellCommand: f,
      conversationDensity: v,
      richLinkPresentationProvider: b,
      children: D
    }), t[20] = v, t[21] = g, t[22] = D, t[23] = h, t[24] = p, t[25] = b, t[26] = f, t[27] = L) : L = t[27], L;
  }
  return D;
}
var Rdv = W({
    "UiStepGroupedSteps.js"() {
      "use strict";

      I(), yN(), Rnu(), Tdv(), fnu();
    }
  }),
  Odu,
  Mdv = W({
    "file-tree-drag-data.js"() {
      "use strict";

      I(), nTn(), Odu = tTn("file-tree-item", () => LCs({
        filePath: "string",
        isDirectory: "boolean"
      }));
    }
  });
function Ddv(e) {
  return [h5i, R7t.base, BZe.border, e.visible ? R7t.visible : null, e.motion === "suppressed" ? R7t.motionSuppressed : null];
}
function Pdv() {
  return R7t.motionSuppressed;
}
function Ldv() {
  return R7t.scrollArea;
}
function Ndv() {
  return {
    root: OAn.root,
    header: OAn.header,
    title: OAn.title,
    options: OAn.options
  };
}
function Odv() {
  return {
    root: [h5i, MPe.root],
    badge: MPe.badge,
    radioIndicator: MPe.radioIndicator,
    content: MPe.content,
    description: MPe.description,
    children: MPe.children,
    label: MPe.label,
    labelSuffix: MPe.labelSuffix,
    input: MPe.input
  };
}
function Fdv() {
  return {
    root: M7t.root,
    rootTertiaryOnly: M7t.rootTertiaryOnly,
    tertiary: M7t.tertiary,
    tertiaryOnly: M7t.tertiaryOnly,
    primary: M7t.primary
  };
}
function Bdv() {
  return Bdu.root;
}
function Fdu() {
  return {
    root: [h5i, Fde.root],
    content: Fde.content,
    leading: Fde.leading,
    label: Fde.label,
    labelInlineDescription: Fde.labelInlineDescription,
    main: Fde.main,
    description: Fde.description,
    input: Fde.input,
    trailingIcon: Fde.trailingIcon,
    status: Fde.status,
    trailing: Fde.trailing,
    meta: Fde.meta
  };
}