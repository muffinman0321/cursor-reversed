rc(N6h, {
  collectUserAttachedVideoPathsFromComposer: () => F6h,
  processClientSubagentVideoAttachments: () => $L_
});
function O6h(e) {
  return e.dataOrBlobId?.case === void 0;
}
function LL_(e) {
  return e === bl.NO_TRAINING || e === bl.USAGE_DATA_TRAINING_ALLOWED || e === bl.USAGE_CODEBASE_TRAINING_ALLOWED;
}
function NL_(e) {
  return e.getDynamicConfigParam("gemini_video_attachment_config", "inlineMaxBytes", {
    disableExposureLog: !1
  }) ?? PLo;
}
function OL_(e) {
  return e.getDynamicConfigParam("gemini_video_attachment_config", "signedUrlMaxBytes", {
    disableExposureLog: !1
  }) ?? U6h;
}
function FL_(e) {
  return `${e} bytes (${Math.round(e / 1024 / 1024)}MB)`;
}
function BL_(e) {
  return e instanceof Error ? e.name : typeof e;
}
function F6h(e) {
  const t = new Set();
  for (const n of e) if (!(n.type !== kr.HUMAN || n.isSimulatedMsg === !0)) for (const i of n.context?.selectedVideos ?? []) {
    const r = i.path?.trim();
    r && t.add(r);
  }
  return [...t];
}
async function B6h(e, t) {
  try {
    return (await e.realpath(Ae.file(t))).fsPath;
  } catch {
    return;
  }
}
async function UL_(e) {
  const t = e.attachmentPath.trim();
  if (!t) return;
  try {
    if (!(await e.fileService.stat(Ae.file(t))).isFile) return;
  } catch {
    return;
  }
  const n = await B6h(e.fileService, t);
  if (n) {
    for (const i of e.allowedPrefixes) {
      let r;
      try {
        r = (await e.fileService.realpath(Ae.file(i))).fsPath;
      } catch {
        r = i;
      }
      if (tMe(yM(n), yM(r), LLo, hS)) return n;
    }
    for (const i of e.userAttachedVideoPaths) {
      const r = await B6h(e.fileService, i.trim());
      if (r && Gts(n, r, LLo)) return n;
    }
  }
}
async function $L_(e) {
  const {
    selectedContext: t,
    conversationId: n
  } = e;
  if (t === void 0) return;
  const i = t.selectedVideos ?? [];
  if (i.filter(O6h).length === 0) return t;
  const s = e.everythingProviderService.onlyLocalProvider,
    o = e.subagentType === "videoReview" || e.subagentType === "watchVideo",
    l = (o || e.experimentService.checkFeatureGate("agent_video_signed_url_uploads", {
      disableExposureLog: !0
    })) && LL_(e.privacyMode) && s !== void 0 ? o || e.experimentService.checkFeatureGate("agent_video_signed_url_uploads", {
      disableExposureLog: !1
    }) : !1,
    u = l ? void 0 : NL_(e.experimentService),
    h = (await Promise.all(i.map(async p => {
      if (!O6h(p)) return p;
      let g;
      try {
        if (!p.path || !p.mimeType) throw new Error("Video attachment is missing path or mime type");
        const f = await UL_({
          fileService: e.fileService,
          attachmentPath: p.path,
          allowedPrefixes: e.allowedPrefixes,
          userAttachedVideoPaths: e.userAttachedVideoPaths
        });
        if (f === void 0) throw new Error("Video attachment path is not trusted");
        const v = Ae.file(f),
          b = await e.fileService.stat(v),
          y = l ? o ? $6h : OL_(e.experimentService) : u ?? PLo;
        if (b.size > y) throw new Error(`Video exceeds maximum size of ${FL_(y)}`);
        if (l) {
          const x = await e.agentClientService.getSignedUrlForAttachedMedia(e.ctx, {
              conversationId: n,
              mimeType: p.mimeType,
              contentLengthBytes: b.size
            }),
            A = await s.runCommand(efo.UploadToSignedUrl, {
              filePath: f,
              putUrl: x.putUrl,
              postUrl: x.postUrl,
              postFields: x.postFields,
              mimeType: p.mimeType
            });
          if (A?.success === !0 && A.fallbackUsed && A.putFailure !== void 0 && e.structuredLogService.warn("background_composer", "Attached media PUT failed; POST fallback succeeded", {
            conversationId: n,
            mimeType: p.mimeType,
            uploadMethod: "PUT",
            uploadHttpStatus: A.putFailure.httpStatus,
            uploadS3ErrorCode: A.putFailure.s3ErrorCode
          }), A?.success !== !0) {
            const M = A?.postFailure;
            throw g = M !== void 0 ? {
              method: "POST",
              ...M
            } : {
              method: "PUT",
              ...A?.putFailure
            }, new Error("Attached media upload command did not complete");
          }
          return new JNn({
            ...p,
            path: f,
            dataOrBlobId: {
              case: "signedUrl",
              value: new WJs({
                url: x.getUrl,
                key: x.key,
                expiresAtUnixMs: x.expiresAtUnixMs,
                refreshAfterUnixMs: x.refreshAfterUnixMs,
                conversationId: n
              })
            }
          });
        }
        const E = (await e.fileService.readFile(v)).value.buffer.slice();
        return new JNn({
          ...p,
          path: f,
          dataOrBlobId: {
            case: "data",
            value: E
          }
        });
      } catch (f) {
        if (e.structuredLogService.warn("background_composer", o ? "Failed to process Gemini video-subagent attachment" : "Failed to process subagent video attachment; continuing without it", {
          conversationId: n,
          mimeType: p.mimeType,
          useSignedUrl: l,
          errorType: BL_(f),
          uploadMethod: g?.method,
          uploadHttpStatus: g?.httpStatus,
          uploadS3ErrorCode: g?.s3ErrorCode
        }), o) throw e.notificationService.warn("Couldn't process a video attachment."), f instanceof Error && f.message.startsWith("Video exceeds maximum size") ? f : new Error("Failed to process video attachment");
        e.notificationService.warn("Couldn't process a video attachment. Continuing without it.");
        return;
      }
    }))).filter(p => p !== void 0);
  return new Ste({
    ...t,
    selectedVideos: h
  });
}
var PLo,
  U6h,
  $6h,
  LLo,
  H6h = W({
    "subagentClientVideoAttachments.js"() {
      "use strict";

      I(), PG(), $I(), Nu(), wI(), ga(), qn(), Qt(), qp(), PLo = 15 * 1024 * 1024, U6h = 15 * 1024 * 1024, $6h = 1024 * 1024 * 1024, LLo = !ff;
    }
  }),
  W6h = {};
rc(W6h, {
  ISubagentComposerService: () => Zit
});
var Zit,
  jrr = W({
    "subagentComposerServiceInterface.js"() {
      "use strict";

      I(), nt(), Zit = vn("subagentComposerService");
    }
  });
function Vrr(e, t) {
  return e.checkFeatureGate(V6h, {
    disableExposureLog: t?.disableExposureLog ?? !1
  });
}
async function G6h(e) {
  if (!Vrr(e.experimentService, {
    disableExposureLog: !0
  })) return;
  const t = e.parentConversationId?.trim() ?? "";
  if (t.length !== 0) return e.commandService.executeCommand(acl, {
    parentConversationId: t,
    childConversationId: e.childConversationId,
    registerLocalShellMounts: e.registerLocalShellMounts
  });
}
async function j6h(e) {
  Vrr(e.experimentService, {
    disableExposureLog: !0
  }) && (await e.commandService.executeCommand(ccl, {
    childConversationId: e.childConversationId
  }));
}
async function HL_(e) {
  if (!Vrr(e.experimentService, {
    disableExposureLog: !0
  })) return;
  const t = e.agentIds.map(n => n.trim()).filter(n => n.length > 0);
  t.length !== 0 && (await e.commandService.executeCommand(lcl, {
    agentIds: t
  }));
}
function WL_(e) {
  const t = e.trim();
  return t.length > 0 ? [t] : [];
}
var V6h,
  q6h = W({
    "agentStoreSubagentMount.js"() {
      "use strict";

      I(), Sc(), V6h = "agent_store_sync_client";
    }
  });
function z6h(e) {
  if (!e || Y0o(e.additionalData)) return !1;
  const t = e.additionalData?.status;
  return !(t !== void 0 && Y6h.has(t) || !K0o(e) && e.status !== void 0 && X6h.has(e.status));
}
function K6h() {
  return {
    status: "cancelled",
    additionalData: {
      status: "cancelled",
      terminationReason: "aborted",
      backgroundCompletionStatus: "aborted"
    }
  };
}
var Y6h,
  X6h,
  GL_ = W({
    "subagentHostRestartInterruption.js"() {
      "use strict";

      I(), lit(), Y6h = new Set(["success", "error", "cancelled", "skipped", "rejected"]), X6h = new Set(["completed", "cancelled", "error"]);
    }
  }),
  Z6h,
  jL_ = W({
    "cloudAgentStreamReadTimeout.js"() {
      "use strict";

      I(), Z6h = class {
        async readNext(e) {
          let t;
          const n = new Promise((i, r) => {
            t = r, this.timeoutReject = r;
          });
          try {
            return await Promise.race([e.next(), n]);
          } finally {
            this.timeoutReject === t && (this.timeoutReject = void 0);
          }
        }
        reject(e) {
          const t = this.timeoutReject;
          return t === void 0 ? !1 : (this.timeoutReject = void 0, t(e), !0);
        }
      };
    }
  });
function Q6h(e) {
  if (e.length === 0) return {
    preFetchedBlobIds: []
  };
  const t = rGv(e);
  return t === void 0 ? {
    preFetchedBlobIds: Array.from(e)
  } : {
    preFetchedBlobIds: [],
    preFetchedBlobFilter: new iho(oGv(t))
  };
}
var J6h = W({
  "cloudAgentBlobPrefetchRequest.js"() {
    "use strict";

    I(), Il(), Rp();
  }
});
function VL_(e) {
  if (e.type !== kr.HUMAN) return !1;
  const t = e.grouping;
  return t?.isSteer === !0 || t?.hasEventNotification === !0 || t?.simulatedMsgReason === Jp.SUBSCRIPTION || t?.simulatedMsgReason === Jp.BACKGROUND_TASK_COMPLETION || t?.simulatedMessageMetadataSuppressUIDisplay === !0 ? !1 : t?.isSimulatedMsg !== !0 ? !0 : t.isRenderable === !1 ? !1 : t.isPlanExecution === !0 || t.hasContextualGitActionRichText === !0;
}
function e4h(e) {
  let t = 0;
  for (const n of e) VL_(n) && (t += 1);
  return t;
}
function t4h(e) {
  if (!(e.pageSize <= 0 || e.userMessageTurnCount > 0 || e.currentLimit >= e.availableTurns)) return Math.min(e.currentLimit + e.pageSize, e.availableTurns);
}
async function n4h(e) {
  let t = e.currentLimit,
    n = e.hydrated,
    i = t4h({
      currentLimit: t,
      pageSize: e.pageSize,
      availableTurns: e.availableTurns,
      userMessageTurnCount: e4h(n.conversationHeaders)
    });
  for (; i !== void 0;) t = i, n = await e.populate(t, n), i = t4h({
    currentLimit: t,
    pageSize: e.pageSize,
    availableTurns: e.availableTurns,
    userMessageTurnCount: e4h(n.conversationHeaders)
  });
  return {
    limit: t,
    hydrated: n
  };
}
function i4h(e, t = {
  disableExposureLog: !1
}) {
  const n = e?.getDynamicConfig(a4h, t)?.maxTurns;
  if (!(typeof n != "number" || !Number.isInteger(n) || n <= 0)) return n;
}
function r4h(e) {
  return e === void 0 ? {} : {
    maxTurnsToPrefetch: e
  };
}
function qL_(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function s4h(e) {
  const {
      turns: t,
      floor: n,
      limit: i,
      oldestLoadedTurnBlobId: r
    } = e,
    s = Math.min(Math.max(n, 0), t.length),
    o = Math.max(s, t.length - i);
  if (r === void 0) return o;
  for (let a = s; a < t.length; a++) if (qL_(t[a], r)) return Math.min(a, o);
  return o;
}
function o4h(e, t, n, i) {
  const r = t[i];
  if (r === void 0) {
    delete e.turnWindowLoadedStart;
    return;
  }
  e.turnWindowLoadedStart = {
    turnBlobId: r,
    omitsConversationStart: i > n,
    turnsBefore: i - n
  }, e.promptTurns?.resume();
}
function NLo(e, t, n) {
  const i = e.turnWindowLimit;
  if (i === void 0) return;
  const r = s4h({
    turns: t,
    floor: n,
    limit: i,
    oldestLoadedTurnBlobId: e.turnWindowLoadedStart?.turnBlobId
  });
  return o4h(e, t, n, r), Array.from({
    length: t.length - r
  }, (s, o) => r + o);
}
function zL_(e) {
  const t = s4h({
      turns: e.turns,
      floor: e.floor,
      limit: e.previousLimit,
      oldestLoadedTurnBlobId: e.oldestLoadedTurnBlobId
    }),
    n = Math.max(Math.min(Math.max(e.floor, 0), e.turns.length), t - (e.nextLimit - e.previousLimit));
  return n >= t ? [] : Array.from({
    length: t - n
  }, (i, r) => n + r);
}
function KL_(e) {
  return e.isVisible && e.viewportHeightPx > 0 && e.scrollTopPx < 2 * e.viewportHeightPx;
}
function YL_(e) {
  return Math.min(3e4, 1e3 * 2 ** Math.max(0, e - 1));
}
var a4h,
  c4h,
  c4n = W({
    "cloudConversationTurnWindow.js"() {
      "use strict";

      I(), Md(), Nu(), a4h = "cloud_agent_stream_conversation_turn_window", c4h = 2;
    }
  });
function XL_(e) {
  switch (e) {
    case "create":
      return {
        count: h4h,
        duration: p4h
      };
    case "followup_submit":
      return {
        count: m4h,
        duration: g4h
      };
  }
}
function l4h(e) {
  if (e !== void 0) return ps[e];
}
function OLo(e) {
  if (e instanceof Wo) {
    let t;
    try {
      const n = e.findDetails(Mb).at(0)?.details;
      t = n?.detail?.trim() || n?.title?.trim() || void 0;
    } catch {}
    return t !== void 0 && !e.message.includes(t) ? `${e.message}: ${t}` : e.message;
  }
  return e instanceof Error ? e.message : String(e);
}
function RKt(e) {
  if (e.userInitiated === !0) return _B("user_abort", "user", void 0, !0);
  if (e.error instanceof Wo) {
    const t = eN_(e.errorDetail);
    if (t.productDenialReason !== void 0) return _B("product_denial", "none", e.error.code, !1, {
      errorDetailsCode: t.errorDetailsCode,
      productDenialReason: t.productDenialReason,
      scmFailureReason: t.scmFailureReason
    });
    switch (e.error.code) {
      case ps.Canceled:
        return e.signalAborted === !0 ? _B("client_cancel", "client", e.error.code, !1, t) : _B("backend_cancel", "backend", e.error.code, !1, t);
      case ps.Unknown:
        return _B("rpc_unknown", "none", e.error.code, !1, t);
      case ps.InvalidArgument:
        return _B("invalid_argument", "none", e.error.code, !1, t);
      case ps.DeadlineExceeded:
        return _B("timeout", "none", e.error.code, !1, t);
      case ps.NotFound:
        return _B("not_found", "none", e.error.code, !1, t);
      case ps.AlreadyExists:
        return _B("already_exists", "none", e.error.code, !1, t);
      case ps.PermissionDenied:
        return _B("permission_denied", "none", e.error.code, !1, t);
      case ps.ResourceExhausted:
        return _B("resource_exhausted", "none", e.error.code, !1, t);
      case ps.FailedPrecondition:
        return _B("failed_precondition", "none", e.error.code, !1, t);
      case ps.Aborted:
        return _B("aborted", "none", e.error.code, !1, t);
      case ps.OutOfRange:
        return _B("out_of_range", "none", e.error.code, !1, t);
      case ps.Unimplemented:
        return _B("unimplemented", "none", e.error.code, !1, t);
      case ps.Internal:
        return _B("internal", "none", e.error.code, !1, t);
      case ps.Unavailable:
        return _B("unavailable", "none", e.error.code, !1, t);
      case ps.DataLoss:
        return _B("data_loss", "none", e.error.code, !1, t);
      case ps.Unauthenticated:
        return _B("unauthenticated", "none", e.error.code, !1, t);
    }
    return _B("unknown", "unknown", e.error.code, !1, t);
  }
  return e.signalAborted === !0 || Ia(e.error) || QL_(e.error) ? _B("client_cancel", "client") : JL_(e.error) ? _B("timeout", "none") : _B("unknown", "unknown");
}
function u4h(e, t) {
  if (t instanceof Wo && t.findDetails(Mb).at(0)?.details?.isRetryable === !1) return !1;
  switch (e.outcome) {
    case "client_cancel":
    case "backend_cancel":
    case "unavailable":
      return !0;
    case "internal":
      return t instanceof Wo && (t.rawMessage.includes(p8c) || t.rawMessage.includes(BLo) || t.message.includes(BLo));
    default:
      return !1;
  }
}
function ZL_(e) {
  switch (e) {
    case "success":
    case "user_abort":
    case "client_cancel":
      return "info";
    case "backend_cancel":
    case "timeout":
    case "not_found":
    case "already_exists":
    case "permission_denied":
    case "unauthenticated":
    case "invalid_argument":
    case "failed_precondition":
    case "aborted":
    case "out_of_range":
    case "unimplemented":
    case "resource_exhausted":
    case "unavailable":
    case "product_denial":
    case "rpc_unknown":
      return "warn";
    case "internal":
    case "data_loss":
    case "unknown":
      return "error";
  }
}
function FLo(e) {
  return e instanceof Wo ? {
    connectErrorCode: e.code,
    connectErrorCodeName: l4h(e.code)
  } : e instanceof Error ? {
    errorName: e.name
  } : e !== void 0 ? {
    errorType: typeof e
  } : {};
}
function QL_(e) {
  return e instanceof Error && e.name === "AbortError";
}
function JL_(e) {
  return e instanceof Error && (e.name === "TimeoutError" || /\bTimed out\b|\btimeout\b/i.test(e.message));
}
function _B(e, t, n, i = !1, r) {
  return {
    outcome: e,
    cancellationSource: t,
    connectErrorCode: n,
    connectErrorCodeName: l4h(n),
    isUserInitiated: i,
    ...(r?.errorDetailsCode !== void 0 ? {
      errorDetailsCode: r.errorDetailsCode,
      errorDetailsCodeName: uo[r.errorDetailsCode]
    } : {}),
    ...(r?.productDenialReason !== void 0 ? {
      productDenialReason: r.productDenialReason
    } : {}),
    ...(r?.scmProvider !== void 0 ? {
      scmProvider: r.scmProvider
    } : {}),
    ...(r?.scmFailureReason !== void 0 ? {
      scmFailureReason: r.scmFailureReason
    } : {})
  };
}
function eN_(e) {
  return e === void 0 ? {} : {
    errorDetailsCode: e.error,
    ...(d4h(e) !== void 0 ? {
      productDenialReason: d4h(e)
    } : {}),
    ...tN_(e)
  };
}
function d4h(e) {
  switch (e?.error) {
    case uo.CUSTOM_MESSAGE:
      return nN_(e.details?.title);
    case uo.RATE_LIMITED:
    case uo.RATE_LIMITED_CHANGEABLE:
    case uo.FREE_USER_USAGE_LIMIT:
    case uo.PRO_USER_USAGE_LIMIT:
    case uo.USAGE_PRICING_REQUIRED:
    case uo.USAGE_PRICING_REQUIRED_CHANGEABLE:
      return "included_usage_exhausted";
    case uo.NOT_HIGH_ENOUGH_PERMISSIONS:
    case uo.PRO_USER_ONLY:
      return "billing_or_permission_required";
    case uo.MODEL_BLOCKED:
      return "model_blocked";
    default:
      return;
  }
}
function tN_(e) {
  const t = e?.details?.additionalInfo?.scmProvider,
    n = e?.details?.additionalInfo?.scmFailureReason;
  return {
    ...(t ? {
      scmProvider: t
    } : {}),
    ...(n ? {
      scmFailureReason: n
    } : {})
  };
}
function nN_(e) {
  switch (e) {
    case "Upgrade to run Cloud Agents":
      return "cloud_agent_pro_trial_denied";
    case "Upgrade to Ultra for more Cloud Agents":
      return "cloud_agent_plan_limit";
    default:
      return;
  }
}
var h4h,
  p4h,
  m4h,
  g4h,
  BLo,
  ULo = W({
    "cloudAgentLifecycleObservability.js"() {
      "use strict";

      I(), fm(), Su(), xo(), ii(), h4h = "cloud_agent.create", p4h = "cloud_agent.create.duration_ms", m4h = "cloud_agent.followup_submit", g4h = "cloud_agent.followup_submit.duration_ms", BLo = "REFUSED_STREAM";
    }
  });
function f4h(e) {
  const t = [e.rawMessage, e.message];
  try {
    for (const n of e.findDetails(Mb)) {
      const i = n.details?.title?.trim(),
        r = n.details?.detail?.trim();
      i && t.push(i), r && t.push(r);
    }
  } catch {}
  return t.join(" ").toLowerCase();
}
function iN_(e) {
  return e.code !== ps.NotFound ? !1 : f4h(e).includes("conversation stream not available");
}
function rN_(e) {
  if (e instanceof Wo && iN_(e)) return !1;
  if (dc_(e)) return !0;
  if (!(e instanceof Wo) || e.code !== ps.Aborted) return !1;
  const t = f4h(e);
  return t.includes("deleted") || t.includes("not found") || t.includes("not active") || t.includes("archived") || t.includes("killed");
}
function k4(e) {
  let t = "";
  for (let n = 0; n < e.length; n++) t += y4h[e[n]];
  return t;
}
function v4h(e) {
  const {
    viewerAuthId: t,
    participantsByUserId: n
  } = e;
  return i => {
    if (i.authId === void 0 || t === void 0 || i.authId === t) return;
    const r = i.userId !== void 0 ? n?.get(i.userId) : void 0,
      s = r?.displayName ?? r?.email;
    return s !== void 0 && s.length > 0 ? s : void 0;
  };
}
function $Lo(e) {
  return e === _d.ERROR || e === _d.ARCHIVED || e === _d.EXPIRED;
}
function sN_(e, t) {
  let n = !1;
  return {
    resolve: i => {
      n || (n = !0, e(i));
    },
    reject: i => {
      n || (n = !0, t(i));
    }
  };
}
function _4h(e, t) {
  const n = t !== void 0 && t.length > 0 ? t : void 0,
    i = e.blobId;
  if (!(e.observed && (i === void 0 && n === void 0 || i !== void 0 && n !== void 0 && k4(i) === k4(n)))) return {
    observed: !0,
    blobId: n
  };
}