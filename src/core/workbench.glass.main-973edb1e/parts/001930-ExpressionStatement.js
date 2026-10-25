fa(lLf, {
  collectUserAttachedVideoPathsFromComposer: () => uLf,
  processClientSubagentVideoAttachments: () => io0
});
function cLf(t) {
  return t.dataOrBlobId?.case === void 0;
}
function Qs0(t) {
  return t === uu.NO_TRAINING || t === uu.USAGE_DATA_TRAINING_ALLOWED || t === uu.USAGE_CODEBASE_TRAINING_ALLOWED;
}
function Zs0(t) {
  return t.getDynamicConfigParam("gemini_video_attachment_config", "inlineMaxBytes", {
    disableExposureLog: !1
  }) ?? Obl;
}
function Js0(t) {
  return t.getDynamicConfigParam("gemini_video_attachment_config", "signedUrlMaxBytes", {
    disableExposureLog: !1
  }) ?? hLf;
}
function eo0(t) {
  return `${t} bytes (${Math.round(t / 1024 / 1024)}MB)`;
}
function to0(t) {
  return t instanceof Error ? t.name : typeof t;
}
function uLf(t) {
  const e = new Set();
  for (const n of t) if (!(n.type !== qr.HUMAN || n.isSimulatedMsg === !0)) for (const i of n.context?.selectedVideos ?? []) {
    const r = i.path?.trim();
    r && e.add(r);
  }
  return [...e];
}
async function dLf(t, e) {
  try {
    return (await t.realpath(st.file(e))).fsPath;
  } catch {
    return;
  }
}
async function no0(t) {
  const e = t.attachmentPath.trim();
  if (!e) return;
  try {
    if (!(await t.fileService.stat(st.file(e))).isFile) return;
  } catch {
    return;
  }
  const n = await dLf(t.fileService, e);
  if (n) {
    for (const i of t.allowedPrefixes) {
      let r;
      try {
        r = (await t.fileService.realpath(st.file(i))).fsPath;
      } catch {
        r = i;
      }
      if (d$e(qN(n), qN(r), Fbl, yS)) return n;
    }
    for (const i of t.userAttachedVideoPaths) {
      const r = await dLf(t.fileService, i.trim());
      if (r && dyr(n, r, Fbl)) return n;
    }
  }
}
async function io0(t) {
  const {
    selectedContext: e,
    conversationId: n
  } = t;
  if (e === void 0) return;
  const i = e.selectedVideos ?? [];
  if (i.filter(cLf).length === 0) return e;
  const s = t.everythingProviderService.onlyLocalProvider,
    o = t.subagentType === "videoReview" || t.subagentType === "watchVideo",
    c = (o || t.experimentService.checkFeatureGate("agent_video_signed_url_uploads", {
      disableExposureLog: !0
    })) && Qs0(t.privacyMode) && s !== void 0 ? o || t.experimentService.checkFeatureGate("agent_video_signed_url_uploads", {
      disableExposureLog: !1
    }) : !1,
    u = c ? void 0 : Zs0(t.experimentService),
    d = (await Promise.all(i.map(async h => {
      if (!cLf(h)) return h;
      let p;
      try {
        if (!h.path || !h.mimeType) throw new Error("Video attachment is missing path or mime type");
        const f = await no0({
          fileService: t.fileService,
          attachmentPath: h.path,
          allowedPrefixes: t.allowedPrefixes,
          userAttachedVideoPaths: t.userAttachedVideoPaths
        });
        if (f === void 0) throw new Error("Video attachment path is not trusted");
        const g = st.file(f),
          _ = await t.fileService.stat(g),
          b = c ? o ? pLf : Js0(t.experimentService) : u ?? Obl;
        if (_.size > b) throw new Error(`Video exceeds maximum size of ${eo0(b)}`);
        if (c) {
          const k = await t.agentClientService.getSignedUrlForAttachedMedia(t.ctx, {
              conversationId: n,
              mimeType: h.mimeType,
              contentLengthBytes: _.size
            }),
            w = await s.runCommand(iJa.UploadToSignedUrl, {
              filePath: f,
              putUrl: k.putUrl,
              postUrl: k.postUrl,
              postFields: k.postFields,
              mimeType: h.mimeType
            });
          if (w?.success === !0 && w.fallbackUsed && w.putFailure !== void 0 && t.structuredLogService.warn("background_composer", "Attached media PUT failed; POST fallback succeeded", {
            conversationId: n,
            mimeType: h.mimeType,
            uploadMethod: "PUT",
            uploadHttpStatus: w.putFailure.httpStatus,
            uploadS3ErrorCode: w.putFailure.s3ErrorCode
          }), w?.success !== !0) {
            const T = w?.postFailure;
            throw p = T !== void 0 ? {
              method: "POST",
              ...T
            } : {
              method: "PUT",
              ...w?.putFailure
            }, new Error("Attached media upload command did not complete");
          }
          return new Ksi({
            ...h,
            path: f,
            dataOrBlobId: {
              case: "signedUrl",
              value: new d$o({
                url: k.getUrl,
                key: k.key,
                expiresAtUnixMs: k.expiresAtUnixMs,
                refreshAfterUnixMs: k.refreshAfterUnixMs,
                conversationId: n
              })
            }
          });
        }
        const S = (await t.fileService.readFile(g)).value.buffer.slice();
        return new Ksi({
          ...h,
          path: f,
          dataOrBlobId: {
            case: "data",
            value: S
          }
        });
      } catch (f) {
        if (t.structuredLogService.warn("background_composer", o ? "Failed to process Gemini video-subagent attachment" : "Failed to process subagent video attachment; continuing without it", {
          conversationId: n,
          mimeType: h.mimeType,
          useSignedUrl: c,
          errorType: to0(f),
          uploadMethod: p?.method,
          uploadHttpStatus: p?.httpStatus,
          uploadS3ErrorCode: p?.s3ErrorCode
        }), o) throw t.notificationService.warn("Couldn't process a video attachment."), f instanceof Error && f.message.startsWith("Video exceeds maximum size") ? f : new Error("Failed to process video attachment");
        t.notificationService.warn("Couldn't process a video attachment. Continuing without it.");
        return;
      }
    }))).filter(h => h !== void 0);
  return new Xse({
    ...e,
    selectedVideos: d
  });
}
var Obl,
  hLf,
  pLf,
  Fbl,
  mLf = L({
    "subagentClientVideoAttachments.js"() {
      "use strict";

      E(), fW(), aI(), ju(), JR(), Gl(), Ri(), Sn(), Hm(), Obl = 15 * 1024 * 1024, hLf = 15 * 1024 * 1024, pLf = 1024 * 1024 * 1024, Fbl = !n_;
    }
  }),
  fLf = {};
fa(fLf, {
  ISubagentComposerService: () => Zze
});
var Zze,
  N2n = L({
    "subagentComposerServiceInterface.js"() {
      "use strict";

      E(), kt(), Zze = Qn("subagentComposerService");
    }
  });
function Ghs(t, e) {
  return t.checkFeatureGate(_Lf, {
    disableExposureLog: e?.disableExposureLog ?? !1
  });
}
async function gLf(t) {
  if (!Ghs(t.experimentService, {
    disableExposureLog: !0
  })) return;
  const e = t.parentConversationId?.trim() ?? "";
  if (e.length !== 0) return t.commandService.executeCommand(abd, {
    parentConversationId: e,
    childConversationId: t.childConversationId,
    registerLocalShellMounts: t.registerLocalShellMounts
  });
}
async function vLf(t) {
  Ghs(t.experimentService, {
    disableExposureLog: !0
  }) && (await t.commandService.executeCommand(lbd, {
    childConversationId: t.childConversationId
  }));
}
async function ro0(t) {
  if (!Ghs(t.experimentService, {
    disableExposureLog: !0
  })) return;
  const e = t.agentIds.map(n => n.trim()).filter(n => n.length > 0);
  e.length !== 0 && (await t.commandService.executeCommand(cbd, {
    agentIds: e
  }));
}
function so0(t) {
  const e = t.trim();
  return e.length > 0 ? [e] : [];
}
var _Lf,
  bLf = L({
    "agentStoreSubagentMount.js"() {
      "use strict";

      E(), _a(), _Lf = "agent_store_sync_client";
    }
  });
function yLf(t) {
  if (!t || Ras(t.additionalData)) return !1;
  const e = t.additionalData?.status;
  return !(e !== void 0 && kLf.has(e) || !axi(t) && t.status !== void 0 && wLf.has(t.status));
}
function SLf() {
  return {
    status: "cancelled",
    additionalData: {
      status: "cancelled",
      terminationReason: "aborted",
      backgroundCompletionStatus: "aborted"
    }
  };
}
var kLf,
  wLf,
  oo0 = L({
    "subagentHostRestartInterruption.js"() {
      "use strict";

      E(), rle(), kLf = new Set(["success", "error", "cancelled", "skipped", "rejected"]), wLf = new Set(["completed", "cancelled", "error"]);
    }
  }),
  CLf,
  ao0 = L({
    "cloudAgentStreamReadTimeout.js"() {
      "use strict";

      E(), CLf = class {
        async readNext(t) {
          let e;
          const n = new Promise((i, r) => {
            e = r, this.timeoutReject = r;
          });
          try {
            return await Promise.race([t.next(), n]);
          } finally {
            this.timeoutReject === e && (this.timeoutReject = void 0);
          }
        }
        reject(t) {
          const e = this.timeoutReject;
          return e === void 0 ? !1 : (this.timeoutReject = void 0, e(t), !0);
        }
      };
    }
  });
function TLf(t) {
  if (t.length === 0) return {
    preFetchedBlobIds: []
  };
  const e = qyk(t);
  return e === void 0 ? {
    preFetchedBlobIds: Array.from(t)
  } : {
    preFetchedBlobIds: [],
    preFetchedBlobFilter: new gKa(Vyk(e))
  };
}
var ELf = L({
  "cloudAgentBlobPrefetchRequest.js"() {
    "use strict";

    E(), zo(), Hu();
  }
});
function lo0(t) {
  if (t.type !== qr.HUMAN) return !1;
  const e = t.grouping;
  return e?.isSteer === !0 || e?.hasEventNotification === !0 || e?.simulatedMsgReason === Ou.SUBSCRIPTION || e?.simulatedMsgReason === Ou.BACKGROUND_TASK_COMPLETION || e?.simulatedMessageMetadataSuppressUIDisplay === !0 ? !1 : e?.isSimulatedMsg !== !0 ? !0 : e.isRenderable === !1 ? !1 : e.isPlanExecution === !0 || e.hasContextualGitActionRichText === !0;
}
function ILf(t) {
  let e = 0;
  for (const n of t) lo0(n) && (e += 1);
  return e;
}
function xLf(t) {
  if (!(t.pageSize <= 0 || t.userMessageTurnCount > 0 || t.currentLimit >= t.availableTurns)) return Math.min(t.currentLimit + t.pageSize, t.availableTurns);
}
async function ALf(t) {
  let e = t.currentLimit,
    n = t.hydrated,
    i = xLf({
      currentLimit: e,
      pageSize: t.pageSize,
      availableTurns: t.availableTurns,
      userMessageTurnCount: ILf(n.conversationHeaders)
    });
  for (; i !== void 0;) e = i, n = await t.populate(e, n), i = xLf({
    currentLimit: e,
    pageSize: t.pageSize,
    availableTurns: t.availableTurns,
    userMessageTurnCount: ILf(n.conversationHeaders)
  });
  return {
    limit: e,
    hydrated: n
  };
}
function RLf(t, e = {
  disableExposureLog: !1
}) {
  const n = t?.getDynamicConfig(NLf, e)?.maxTurns;
  if (!(typeof n != "number" || !Number.isInteger(n) || n <= 0)) return n;
}
function PLf(t) {
  return t === void 0 ? {} : {
    maxTurnsToPrefetch: t
  };
}
function co0(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function MLf(t) {
  const {
      turns: e,
      floor: n,
      limit: i,
      oldestLoadedTurnBlobId: r
    } = t,
    s = Math.min(Math.max(n, 0), e.length),
    o = Math.max(s, e.length - i);
  if (r === void 0) return o;
  for (let a = s; a < e.length; a++) if (co0(e[a], r)) return Math.min(a, o);
  return o;
}
function DLf(t, e, n, i) {
  const r = e[i];
  if (r === void 0) {
    delete t.turnWindowLoadedStart;
    return;
  }
  t.turnWindowLoadedStart = {
    turnBlobId: r,
    omitsConversationStart: i > n,
    turnsBefore: i - n
  }, t.promptTurns?.resume();
}
function Bbl(t, e, n) {
  const i = t.turnWindowLimit;
  if (i === void 0) return;
  const r = MLf({
    turns: e,
    floor: n,
    limit: i,
    oldestLoadedTurnBlobId: t.turnWindowLoadedStart?.turnBlobId
  });
  return DLf(t, e, n, r), Array.from({
    length: e.length - r
  }, (s, o) => r + o);
}
function uo0(t) {
  const e = MLf({
      turns: t.turns,
      floor: t.floor,
      limit: t.previousLimit,
      oldestLoadedTurnBlobId: t.oldestLoadedTurnBlobId
    }),
    n = Math.max(Math.min(Math.max(t.floor, 0), t.turns.length), e - (t.nextLimit - t.previousLimit));
  return n >= e ? [] : Array.from({
    length: e - n
  }, (i, r) => n + r);
}
function do0(t) {
  return t.isVisible && t.viewportHeightPx > 0 && t.scrollTopPx < 2 * t.viewportHeightPx;
}
function ho0(t) {
  return Math.min(3e4, 1e3 * 2 ** Math.max(0, t - 1));
}
var NLf,
  LLf,
  s2i = L({
    "cloudConversationTurnWindow.js"() {
      "use strict";

      E(), Su(), ju(), NLf = "cloud_agent_stream_conversation_turn_window", LLf = 2;
    }
  });
function po0(t) {
  switch (t) {
    case "create":
      return {
        count: ULf,
        duration: jLf
      };
    case "followup_submit":
      return {
        count: $Lf,
        duration: HLf
      };
  }
}
function OLf(t) {
  if (t !== void 0) return tr[t];
}
function Ubl(t) {
  if (t instanceof Ts) {
    let e;
    try {
      const n = t.findDetails(Mb).at(0)?.details;
      e = n?.detail?.trim() || n?.title?.trim() || void 0;
    } catch {}
    return e !== void 0 && !t.message.includes(e) ? `${t.message}: ${e}` : t.message;
  }
  return t instanceof Error ? t.message : String(t);
}
function L2n(t) {
  if (t.userInitiated === !0) return hU("user_abort", "user", void 0, !0);
  if (t.error instanceof Ts) {
    const e = vo0(t.errorDetail);
    if (e.productDenialReason !== void 0) return hU("product_denial", "none", t.error.code, !1, {
      errorDetailsCode: e.errorDetailsCode,
      productDenialReason: e.productDenialReason,
      scmFailureReason: e.scmFailureReason
    });
    switch (t.error.code) {
      case tr.Canceled:
        return t.signalAborted === !0 ? hU("client_cancel", "client", t.error.code, !1, e) : hU("backend_cancel", "backend", t.error.code, !1, e);
      case tr.Unknown:
        return hU("rpc_unknown", "none", t.error.code, !1, e);
      case tr.InvalidArgument:
        return hU("invalid_argument", "none", t.error.code, !1, e);
      case tr.DeadlineExceeded:
        return hU("timeout", "none", t.error.code, !1, e);
      case tr.NotFound:
        return hU("not_found", "none", t.error.code, !1, e);
      case tr.AlreadyExists:
        return hU("already_exists", "none", t.error.code, !1, e);
      case tr.PermissionDenied:
        return hU("permission_denied", "none", t.error.code, !1, e);
      case tr.ResourceExhausted:
        return hU("resource_exhausted", "none", t.error.code, !1, e);
      case tr.FailedPrecondition:
        return hU("failed_precondition", "none", t.error.code, !1, e);
      case tr.Aborted:
        return hU("aborted", "none", t.error.code, !1, e);
      case tr.OutOfRange:
        return hU("out_of_range", "none", t.error.code, !1, e);
      case tr.Unimplemented:
        return hU("unimplemented", "none", t.error.code, !1, e);
      case tr.Internal:
        return hU("internal", "none", t.error.code, !1, e);
      case tr.Unavailable:
        return hU("unavailable", "none", t.error.code, !1, e);
      case tr.DataLoss:
        return hU("data_loss", "none", t.error.code, !1, e);
      case tr.Unauthenticated:
        return hU("unauthenticated", "none", t.error.code, !1, e);
    }
    return hU("unknown", "unknown", t.error.code, !1, e);
  }
  return t.signalAborted === !0 || Ra(t.error) || fo0(t.error) ? hU("client_cancel", "client") : go0(t.error) ? hU("timeout", "none") : hU("unknown", "unknown");
}
function FLf(t, e) {
  if (e instanceof Ts && e.findDetails(Mb).at(0)?.details?.isRetryable === !1) return !1;
  switch (t.outcome) {
    case "client_cancel":
    case "backend_cancel":
    case "unavailable":
      return !0;
    case "internal":
      return e instanceof Ts && (e.rawMessage.includes(ETd) || e.rawMessage.includes($bl) || e.message.includes($bl));
    default:
      return !1;
  }
}
function mo0(t) {
  switch (t) {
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
function jbl(t) {
  return t instanceof Ts ? {
    connectErrorCode: t.code,
    connectErrorCodeName: OLf(t.code)
  } : t instanceof Error ? {
    errorName: t.name
  } : t !== void 0 ? {
    errorType: typeof t
  } : {};
}
function fo0(t) {
  return t instanceof Error && t.name === "AbortError";
}
function go0(t) {
  return t instanceof Error && (t.name === "TimeoutError" || /\bTimed out\b|\btimeout\b/i.test(t.message));
}
function hU(t, e, n, i = !1, r) {
  return {
    outcome: t,
    cancellationSource: e,
    connectErrorCode: n,
    connectErrorCodeName: OLf(n),
    isUserInitiated: i,
    ...(r?.errorDetailsCode !== void 0 ? {
      errorDetailsCode: r.errorDetailsCode,
      errorDetailsCodeName: ko[r.errorDetailsCode]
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
function vo0(t) {
  return t === void 0 ? {} : {
    errorDetailsCode: t.error,
    ...(BLf(t) !== void 0 ? {
      productDenialReason: BLf(t)
    } : {}),
    ..._o0(t)
  };
}
function BLf(t) {
  switch (t?.error) {
    case ko.CUSTOM_MESSAGE:
      return bo0(t.details?.title);
    case ko.RATE_LIMITED:
    case ko.RATE_LIMITED_CHANGEABLE:
    case ko.FREE_USER_USAGE_LIMIT:
    case ko.PRO_USER_USAGE_LIMIT:
    case ko.USAGE_PRICING_REQUIRED:
    case ko.USAGE_PRICING_REQUIRED_CHANGEABLE:
      return "included_usage_exhausted";
    case ko.NOT_HIGH_ENOUGH_PERMISSIONS:
    case ko.PRO_USER_ONLY:
      return "billing_or_permission_required";
    case ko.MODEL_BLOCKED:
      return "model_blocked";
    default:
      return;
  }
}
function _o0(t) {
  const e = t?.details?.additionalInfo?.scmProvider,
    n = t?.details?.additionalInfo?.scmFailureReason;
  return {
    ...(e ? {
      scmProvider: e
    } : {}),
    ...(n ? {
      scmFailureReason: n
    } : {})
  };
}
function bo0(t) {
  switch (t) {
    case "Upgrade to run Cloud Agents":
      return "cloud_agent_pro_trial_denied";
    case "Upgrade to Ultra for more Cloud Agents":
      return "cloud_agent_plan_limit";
    default:
      return;
  }
}
var ULf,
  jLf,
  $Lf,
  HLf,
  $bl,
  Hbl = L({
    "cloudAgentLifecycleObservability.js"() {
      "use strict";

      E(), Gd(), qu(), ba(), bi(), ULf = "cloud_agent.create", jLf = "cloud_agent.create.duration_ms", $Lf = "cloud_agent.followup_submit", HLf = "cloud_agent.followup_submit.duration_ms", $bl = "REFUSED_STREAM";
    }
  });
function WLf(t) {
  const e = [t.rawMessage, t.message];
  try {
    for (const n of t.findDetails(Mb)) {
      const i = n.details?.title?.trim(),
        r = n.details?.detail?.trim();
      i && e.push(i), r && e.push(r);
    }
  } catch {}
  return e.join(" ").toLowerCase();
}
function yo0(t) {
  return t.code !== tr.NotFound ? !1 : WLf(t).includes("conversation stream not available");
}
function So0(t) {
  if (t instanceof Ts && yo0(t)) return !1;
  if (Kaf(t)) return !0;
  if (!(t instanceof Ts) || t.code !== tr.Aborted) return !1;
  const e = WLf(t);
  return e.includes("deleted") || e.includes("not found") || e.includes("not active") || e.includes("archived") || e.includes("killed");
}
function RG(t) {
  let e = "";
  for (let n = 0; n < t.length; n++) e += VLf[t[n]];
  return e;
}
function GLf(t) {
  const {
    viewerAuthId: e,
    participantsByUserId: n
  } = t;
  return i => {
    if (i.authId === void 0 || e === void 0 || i.authId === e) return;
    const r = i.userId !== void 0 ? n?.get(i.userId) : void 0,
      s = r?.displayName ?? r?.email;
    return s !== void 0 && s.length > 0 ? s : void 0;
  };
}
function Wbl(t) {
  return t === Oh.ERROR || t === Oh.ARCHIVED || t === Oh.EXPIRED;
}
function ko0(t, e) {
  let n = !1;
  return {
    resolve: i => {
      n || (n = !0, t(i));
    },
    reject: i => {
      n || (n = !0, e(i));
    }
  };
}
function qLf(t, e) {
  const n = e !== void 0 && e.length > 0 ? e : void 0,
    i = t.blobId;
  if (!(t.observed && (i === void 0 && n === void 0 || i !== void 0 && n !== void 0 && RG(i) === RG(n)))) return {
    observed: !0,
    blobId: n
  };
}