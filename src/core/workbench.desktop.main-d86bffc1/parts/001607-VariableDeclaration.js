var Foe,
  HM,
  xbe,
  nH,
  plh,
  mlh,
  vb,
  glh,
  flh,
  vlh,
  _lh,
  Ubo,
  blh,
  ylh,
  IXi,
  $bo,
  Hbo,
  Slh,
  Wbo,
  Gbo,
  klh,
  jbo,
  wlh,
  AVt = W({
    "errors.ts"() {
      "use strict";

      I(), E1(), Su(), fm(), rlh(), Foe = class extends Error {
        constructor(e, t = {}) {
          super(e), Object.setPrototypeOf(this, new.target.prototype), this.cause = t.cause, this.requestId = t.requestId, this.displayInfo = t.displayInfo, this.isTransport = t.isTransport;
        }
        get name() {
          return this.kind;
        }
      }, HM = class extends Foe {
        get kind() {
          return "RetriableError";
        }
      }, xbe = class extends Foe {
        constructor(e, t, n = {}) {
          super(e, n), this.action = t;
        }
        get kind() {
          return "ActionRequiredError";
        }
      }, nH = class extends Foe {
        get kind() {
          return "NonRetriableError";
        }
      }, plh = class extends nH {
        constructor(e) {
          const t = `This turn's step limit (${e}) needs an in-process agent loop; the network client cannot send it.`;
          super(t, {
            displayInfo: {
              title: "Step limit not supported",
              detail: t,
              isRetryable: !1
            }
          }), this.maxSteps = e;
        }
      }, mlh = class extends nH {
        constructor(e, t = {}) {
          const n = `The model "${e}" is not supported. Please choose a different model.`;
          super(n, {
            ...t,
            displayInfo: {
              ...t.displayInfo,
              title: "Unsupported Model",
              detail: n,
              isRetryable: !1
            }
          }), this.modelName = e;
        }
        get kind() {
          return "IncompatibleModelError";
        }
      }, vb = class extends Foe {
        get kind() {
          return "CancelledError";
        }
      }, glh = new Set([uo.NOT_LOGGED_IN, uo.AGENT_REQUIRES_LOGIN, uo.AUTH_TOKEN_NOT_FOUND, uo.AUTH_TOKEN_EXPIRED, uo.INVALID_AUTH_ID, uo.UNAUTHORIZED, uo.GITHUB_NO_USER_CREDENTIALS, uo.GITHUB_USER_NO_ACCESS]), flh = new Set([uo.FREE_USER_USAGE_LIMIT, uo.FREE_USER_RATE_LIMIT_EXCEEDED, uo.PRO_USER_ONLY, uo.PRO_USER_USAGE_LIMIT, uo.PRO_USER_RATE_LIMIT_EXCEEDED, uo.RATE_LIMITED, uo.RATE_LIMITED_CHANGEABLE, uo.GENERIC_RATE_LIMIT_EXCEEDED]), vlh = new Set([uo.USAGE_PRICING_REQUIRED, uo.USAGE_PRICING_REQUIRED_CHANGEABLE]), _lh = new Set([uo.BAD_API_KEY, uo.BAD_USER_API_KEY, uo.OUTDATED_CLIENT]), Ubo = new Set([uo.USER_ABORTED_REQUEST, uo.DEBOUNCED]), blh = new Set([uo.CUSTOM_MESSAGE]), ylh = new Map([[ps.PermissionDenied, "Permission Denied"]]), IXi = ["NGHTTP2", "ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "EPIPE", "socket hang up", "Premature close", "UND_ERR_SOCKET", "ERR_STREAM", "protocol error", "http/2 stream", "ERR_HTTP2_SESSION_ERROR", "Session closed with error code", "connection aborted"], $bo = new Set(["ENOTFOUND", "EAI_AGAIN", "EAI_FAIL", "ENODATA", "ESERVFAIL", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ECONNABORTED"]), Hbo = new RegExp(`\\b(${[...$bo].join("|")})\\b`), Slh = ["IMAGE_TOO_LARGE", "MAX_TOKENS", "CONVERSATION_TOO_LONG", "CONTENT_POLICY", "DEPRECATED", "MAX_MODE_REQUIRED", "MODEL_NO_LONGER_SUPPORTED", "UNSUPPORTED_REGION", "OUTDATED_CLIENT"], Wbo = "x-cursor-inference-request-error-type", Gbo = "AgentWebSocketDeliveryAmbiguousError", klh = "SummaryPlaceholderRejectedError", jbo = "Out of disk space. Free some space and try again.", wlh = 13;
    }
  }),
  N3n,
  Vbo,
  Clh = W({
    "exec-controller.ts"() {
      "use strict";

      I(), Np(), uZ(), Il(), yi(), fm(), N3n = class extends Error {
        constructor(e) {
          super(e), this.name = "LostConnection";
        }
      }, Vbo = class {
        constructor(e, t, n) {
          this.serverStream = e, this.clientStream = t, this.controlledExecManager = n;
        }
        async run(e) {
          var t = [];
          try {
            const r = YJ(t, qv(e.withName("ClientExecController.run"))),
              s = [];
            try {
              for await (const o of this.serverStream) {
                if (zU(o, ZGt)) {
                  this.controlledExecManager.handleControlMessage(o);
                  continue;
                }
                const a = (async () => {
                  var c = [];
                  try {
                    let h, p;
                    if (o.spanContext) {
                      const v = o.spanContext;
                      h = ego({
                        traceId: v.traceId,
                        spanId: v.spanId,
                        traceFlags: v.traceFlags ?? 1
                      }, "exec.handle", e), p = mZ(h);
                    } else h = e;
                    const g = YJ(c, p ? new tgo(h, p) : void 0),
                      f = this.controlledExecManager.handle(h, o);
                    for await (const v of f) await this.clientStream.write(v);
                  } catch (h) {
                    var l = h,
                      u = !0;
                  } finally {
                    kfe(c, l, u);
                  }
                })();
                s.push(a);
              }
              await Promise.all(s);
            } catch (o) {
              if (o instanceof Wo && o.rawMessage === "protocol error: missing EndStreamResponse") throw new N3n(o.message);
              if (o instanceof Wo && o.code === ps.Aborted) {
                const a = o.cause;
                if (a instanceof Error && "code" in a && typeof a.code == "string" && a.code.includes("ERR_STREAM_WRITE_AFTER_END")) throw new N3n(o.message);
              } else {
                if (o instanceof Ehe) throw new N3n(o.message);
                if (o instanceof Wo && o.code === ps.Internal) {
                  const a = o.cause;
                  if (a instanceof Error && a.message.includes("NGHTTP2_PROTOCOL_ERROR")) throw new N3n(o.message);
                }
              }
              throw o;
            }
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            kfe(t, n, i);
          }
        }
      };
    }
  }),
  xXi,
  Tlh,
  Elh,
  qbo,
  Ilh = W({
    "interaction-controller.ts"() {
      "use strict";

      I(), YD(), Np(), Md(), xXi = $q("ClientInteractionController"), Tlh = new Set(["askQuestionInteractionQuery", "switchModeRequestQuery", "mcpAuthRequestQuery", "connectScmRequestQuery"]), Elh = "The client could not show this request to the user", qbo = class {
        constructor(e, t, n, i) {
          this.interactionStream = e, this.interactionListener = t, this.queryResponseStream = n, this.stallSuspender = i, this.pendingHumanQueries = 0;
        }
        async run(e) {
          var t = [];
          try {
            e = YJ(t, qv(e.withName("ClientInteractionController.run"))).ctx;
            let s = Promise.resolve(),
              o;
            for await (const a of this.interactionStream) {
              const c = () => a.case === "interactionQuery" ? this.handleInteractionQuery(e, a.value) : this.handleInteractionUpdate(e, a.value);
              s = s.then(c).catch(l => {
                xXi.error(e, "Error handling interaction message", l, {
                  messageCase: a.case
                }), o ??= l;
              });
            }
            if (await s, o !== void 0) throw o;
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            kfe(t, n, i);
          }
        }
        async handleInteractionUpdate(e, t) {
          await this.interactionListener.sendUpdate(e, t);
        }
        handleInteractionQuery(e, t) {
          const n = t.query.case !== void 0 && Tlh.has(t.query.case);
          let i = !1;
          const r = () => {
            !n || i || (i = !0, this.pendingHumanQueries--, this.pendingHumanQueries === 0 && this.stallSuspender?.setPaused(!1));
          };
          n && (this.pendingHumanQueries++, this.pendingHumanQueries === 1 && this.stallSuspender?.setPaused(!0)), (async () => this.interactionListener.query(e, t))().catch(s => {
            const o = Aah(t, Elh);
            if (!(o instanceof qD)) throw s;
            return xXi.error(e, "Error handling interaction query; answering with a fail-closed response", {
              queryCase: t.query.case,
              error: s
            }), o;
          }).then(s => (r(), this.queryResponseStream.write(s))).catch(s => {
            xXi.error(e, "Error handling interaction query", s);
          }).finally(r);
        }
      };
    }
  });
async function nr_(e, t) {
  let n;
  try {
    n = await e(t.signal);
  } catch (i) {
    throw t.isCanceled() ? new vb("User aborted request") : new nH("Failed to mint LLM Gateway credential", {
      cause: i instanceof Error ? i : void 0,
      requestId: t.requestId
    });
  }
  if (n === void 0) throw new nH("LLM Gateway credential minter returned no credential", {
    requestId: t.requestId
  });
  if (n.bearerToken.trim() === "") throw new nH("LLM Gateway credential minter returned an empty bearer token", {
    requestId: t.requestId
  });
  return new a2n({
    bearerToken: n.bearerToken
  });
}
var ir_ = W({
  "llm-gateway-credential.ts"() {
    "use strict";

    I(), Md(), AVt();
  }
});
function rr_(e) {
  return e === void 0 ? [] : [e.rulesBlobId, e.skillsBlobId, e.subagentsBlobId, e.mcpsBlobId];
}
async function sr_({
  requestContext: e,
  mode: t,
  maxBlobBytes: n,
  maxInlineDynamicBytes: i
}) {
  const r = At_(e);
  let s;
  if (t === "ref_only" && (s = r.dynamicContext.toBinary().byteLength, s > i)) return;
  const o = r.rules.toBinary(),
    a = r.skills.toBinary(),
    c = r.subagents.toBinary(),
    l = r.mcps.toBinary(),
    u = o.byteLength + a.byteLength + c.byteLength + l.byteLength;
  if (u > n) return;
  const [h, p, g, f] = await Promise.all([Poe(o), Poe(a), Poe(c), Poe(l)]),
    v = [{
      blobId: h,
      blobData: o
    }, {
      blobId: p,
      blobData: a
    }, {
      blobId: g,
      blobData: c
    }, {
      blobId: f,
      blobData: l
    }],
    b = new BJs({
      rulesBlobId: h,
      rulesByteLength: o.byteLength,
      skillsBlobId: p,
      skillsByteLength: a.byteLength,
      subagentsBlobId: g,
      subagentsByteLength: c.byteLength,
      mcpsBlobId: f,
      mcpsByteLength: l.byteLength,
      dynamicContext: t === "ref_only" ? r.dynamicContext : void 0
    });
  return t === "dual" ? {
    kind: "dual",
    inlineContext: e,
    byteLength: u,
    parts: b
  } : {
    kind: "ref_only",
    stagedBlobs: v,
    byteLength: u,
    parts: b,
    dynamicByteLength: s
  };
}
var or_ = W({
  "request-context-encoder.ts"() {
    "use strict";

    I(), _Z(), E1(), Mq();
  }
});
function xlh(e) {
  switch (e.action.case) {
    case "userMessageAction":
    case "subscriptionNotificationAction":
    case "resumeAction":
    case "executePlanAction":
      return e.action.value;
    default:
      return;
  }
}
async function ar_({
  ctx: e,
  resources: t,
  notesSessionId: n
}) {
  const r = await t.get(Ibe).execute(e, new I8e({
      notesSessionId: n
    })),
    s = r.result.case === "success" ? r.result.value.requestContext : void 0;
  if (s === void 0) throw new Error(`Failed to compute request context: ${r.result.case}`);
  return s;
}
async function cr_({
  ctx: e,
  action: t,
  resources: n,
  blobStore: i,
  mode: r,
  maxBlobBytes: s,
  maxInlineDynamicBytes: o = O3n,
  notesSessionId: a
}) {
  const c = performance.now(),
    l = xlh(t);
  if (l === void 0) return {
    kind: "not_applicable"
  };
  if (r === "legacy") return t.requestContextParts = void 0, {
    kind: "legacy"
  };
  if (t.requestContextParts !== void 0) {
    const v = rr_(t.requestContextParts),
      b = l.requestContext !== void 0,
      y = v.length > 0 && i.hasAll(v);
    if (b || y) {
      const w = t.requestContextParts;
      return r === "ref_only" && b && y && w?.dynamicContext !== void 0 && (l.requestContext = void 0), {
        kind: "already_prepared"
      };
    }
  }
  t.requestContextParts = void 0;
  const u = l.requestContext === void 0,
    h = l.requestContext ?? (await ar_({
      ctx: e,
      resources: n,
      notesSessionId: a
    })),
    p = Math.min(Math.max(0, s), g0t),
    g = await sr_({
      requestContext: h,
      mode: r,
      maxBlobBytes: p,
      maxInlineDynamicBytes: Math.min(Math.max(0, o), p)
    });
  if (g === void 0) return l.requestContext = h, t.requestContextParts = void 0, AXi.increment(e, 1, {
    mode: r,
    outcome: "oversized"
  }), {
    kind: "oversized"
  };
  if (g.kind === "ref_only" && !i.seedAll(g.stagedBlobs)) return l.requestContext = h, t.requestContextParts = void 0, AXi.increment(e, 1, {
    mode: r,
    outcome: "transient_budget_exceeded"
  }), {
    kind: "transient_budget_exceeded"
  };
  l.requestContext = g.kind === "dual" ? g.inlineContext : void 0, t.requestContextParts = g.parts;
  const f = g.byteLength;
  return AXi.increment(e, 1, {
    mode: r,
    outcome: u ? "hydrated" : "inline"
  }), Rlh.histogram(e, f, {
    mode: r
  }), Mlh.histogram(e, performance.now() - c, {
    mode: r
  }), {
    kind: "prepared",
    byteLength: f,
    hydrated: u,
    rulesByteLength: g.parts.rulesByteLength,
    skillsByteLength: g.parts.skillsByteLength,
    subagentsByteLength: g.parts.subagentsByteLength,
    mcpsByteLength: g.parts.mcpsByteLength,
    dynamicByteLength: g.kind === "ref_only" ? g.dynamicByteLength : void 0
  };
}
var g0t,
  O3n,
  Alh,
  AXi,
  Rlh,
  Mlh,
  Dlh,
  Plh = W({
    "request-context-blob.ts"() {
      "use strict";

      I(), _Z(), E1(), Mhe(), Mq(), Il(), or_(), g0t = 15 * 1024 * 1024, O3n = 1 * 1024 * 1024, Alh = 4 * g0t, AXi = Ete("agent_client.request_context_blob.prepared", {
        description: "Prepared RequestContext blob references"
      }), Rlh = O2("agent_client.request_context_blob.bytes", {
        description: "Serialized RequestContext bytes staged by the client"
      }), Mlh = O2("agent_client.request_context_blob.preparation_ms", {
        description: "Time to hydrate, serialize, and hash RequestContext"
      }), Dlh = class {
        constructor(e, t = Alh) {
          this.parent = e, this.maxTransientBytes = t, this.transientBlobs = new Map(), this.persistedBlobIds = new Set(), this.transientBytes = 0;
        }
        seed(e, t) {
          return this.seedAll([{
            blobId: e,
            blobData: t
          }]);
        }
        seedAll(e) {
          const t = new Map();
          for (const {
            blobId: i,
            blobData: r
          } of e) t.set(av(i), r.byteLength);
          let n = this.transientBytes;
          for (const [i, r] of t) n -= this.transientBlobs.get(i)?.byteLength ?? 0, n += r;
          if (n > this.maxTransientBytes) return !1;
          for (const {
            blobId: i,
            blobData: r
          } of e) this.transientBlobs.set(av(i), r);
          return this.transientBytes = n, !0;
        }
        has(e) {
          return this.transientBlobs.has(av(e));
        }
        hasAll(e) {
          return e.every(t => this.has(t));
        }
        async getBlob(e, t) {
          const n = av(t),
            i = this.transientBlobs.get(n);
          return i === void 0 ? await this.parent.getBlob(e, t) : i;
        }
        async persistForRemoteRead(e, t) {
          const n = av(t),
            i = this.transientBlobs.get(n);
          i === void 0 || this.persistedBlobIds.has(n) || (await fVv(() => this.parent.setBlob(e, t, i), 2), this.persistedBlobIds.add(n));
        }
        async setBlob(e, t, n) {
          await this.parent.setBlob(e, t, n);
        }
        async setBlobLocallyOnly(e, t, n) {
          await this.parent.setBlobLocallyOnly(e, t, n);
        }
        async flush(e) {
          await this.parent.flush(e);
        }
      };
    }
  });
function f0t(e) {
  return e !== void 0 && Number.isFinite(e) && Number.isInteger(e);
}
function UG(e, t, n) {
  f0t(n) && (e[t] = n);
}
function Llh(e) {
  let t = 0,
    n = 0;
  for (const i of e) {
    const r = i.type?.type.case;
    r === "agentFetched" ? n += 1 : (r === "global" || r === "fileGlobbed") && (t += 1);
  }
  return {
    alwaysApplied: t,
    agentRequested: n
  };
}
function zbo(e) {
  let t = 0;
  for (const n of e) t += n.content.length;
  return t;
}
function Nlh(e) {
  let t = 0,
    n = 0;
  for (const i of Object.values(e)) t += 1, n += i.length;
  return {
    count: t,
    chars: n
  };
}
function Olh(e) {
  let t = 0;
  for (const n of e.gitRepos) t += n.status.length;
  return t;
}
function lr_(e) {
  const t = Nlh(e.fileContents);
  return zbo(e.rules) + zbo(e.nonFileRules) + (e.cloudRule?.length ?? 0) + zbo(e.agentSkills) + t.chars + Olh(e);
}
function Flh(e, t) {
  const {
      rulesByteLength: n,
      skillsByteLength: i
    } = e,
    {
      subagentsByteLength: r,
      mcpsByteLength: s
    } = e;
  if (!f0t(n) || !f0t(i) || !f0t(r) || !f0t(s)) return;
  const o = t?.dynamicByteLength;
  return {
    bytes: n + i + r + s + (o ?? 0),
    bytesSource: "blob_parts",
    rulesBytes: n,
    skillsBytes: i,
    mcpBytes: s,
    subagentsBytes: r,
    ...(f0t(o) ? {
      dynamicBytes: o
    } : {})
  };
}
function ur_({
  prepared: e,
  parts: t
}) {
  if (e.kind === "prepared") return Flh(e, {
    dynamicByteLength: e.dynamicByteLength
  });
  if (e.kind === "already_prepared" && t !== void 0) return Flh(t);
}
function dr_({
  requestContext: e,
  byteSnapshot: t
}) {
  const n = {};
  if (t !== void 0 && f0t(t.bytes) ? (n.bytes = t.bytes, n.bytes_source = t.bytesSource, UG(n, "rules_bytes", t.rulesBytes), UG(n, "skills_bytes", t.skillsBytes), UG(n, "mcp_bytes", t.mcpBytes), UG(n, "subagents_bytes", t.subagentsBytes), UG(n, "dynamic_bytes", t.dynamicBytes), UG(n, "file_contents_bytes", t.fileContentsBytes)) : e !== void 0 && (n.bytes = lr_(e), n.bytes_source = "estimate_chars"), e !== void 0) {
    const i = e.rules,
      r = e.nonFileRules,
      s = Llh(i),
      o = Llh(r),
      a = Nlh(e.fileContents);
    UG(n, "rule_count", i.length + r.length), UG(n, "always_applied_rule_count", s.alwaysApplied + o.alwaysApplied), UG(n, "agent_requested_rule_count", s.agentRequested + o.agentRequested), UG(n, "skill_count", e.agentSkills.length), UG(n, "mcp_server_count", e.mcpInstructions.length), UG(n, "mcp_tool_count", e.tools.length), UG(n, "custom_subagent_count", e.customSubagents.length), UG(n, "git_repo_count", e.gitRepos.length), UG(n, "git_status_chars", Olh(e)), UG(n, "file_contents_count", a.count), e.env !== void 0 && UG(n, "workspace_folder_count", e.env.workspacePaths.length), e.hooksConfig !== void 0 && UG(n, "hook_count", e.hooksConfig.configuredSteps.length);
  }
  return Object.keys(n).length === 0 ? void 0 : n;
}
var Blh = W({
  "request-context-outcome.ts"() {
    "use strict";

    I();
  }
});
function Ulh(e) {
  return typeof e == "string" && $lh.includes(e);
}
function hr_(e) {
  const t = [],
    n = new Set();
  let i = e;
  for (; typeof i == "object" && i !== null && !n.has(i);) n.add(i), t.push(i), i = "cause" in i ? i.cause : void 0;
  return t;
}
function pr_(e) {
  const t = e.message;
  return typeof t == "string" ? t : "";
}
function mr_(e) {
  return e instanceof Error && (e.name === "AbortError" || e.name === Gbo);
}
function gr_(e) {
  return e instanceof Error && e.isTransport === !0;
}
function fr_(e, t = {}) {
  const n = hr_(e);
  if (n.some(c => Hlh in c)) return "append_fatal";
  const i = n.map(pr_),
    r = c => i.some(l => l.includes(c)),
    s = ji_(e),
    o = t.transportMode === void 0;
  if (o && s === ps.Unavailable && r(Wlh)) return "alpn_failure";
  if ((o || t.transportMode === jlh) && s === ps.Unavailable && r(Glh)) return "poll_seqno_gap";
  const a = i.map(c => Vlh.exec(c)?.[1]).find(c => c !== void 0);
  return o && s === ps.Unknown && a === "464" ? "http_464" : o && s === ps.Unimplemented && a === "404" ? "http_404_unimplemented" : s === ps.DeadlineExceeded && qi_(e) === uo.TIMEOUT ? "idle_deadline" : o && s === ps.Unknown && r(qlh) ? "stream_closed_early" : ulh(e) || gr_(e) || n.some(mr_) ? "socket_reset" : "other";
}
var $lh,
  Hlh,
  Wlh,
  Glh,
  jlh,
  Vlh,
  qlh,
  Kbo = W({
    "transport-failure-kind.ts"() {
      "use strict";

      I(), Su(), fm(), AVt(), $lh = ["alpn_failure", "poll_seqno_gap", "append_fatal", "http_464", "http_404_unimplemented", "socket_reset", "stream_closed_early", "idle_deadline", "stall", "other"], Hlh = "cursorBidiAppendFatal", Wlh = "ALPN protocol failed to negotiate", Glh = "Unexpected seqno", jlh = "http1_poll", Vlh = /\bHTTP (\d{3})\b/, qlh = "unsupported content type null";
    }
  });
function vr_(e, t) {
  const n = Zlh[e];
  return n === "by_signature" ? ulh(t) : n === "transport";
}
function _r_(e) {
  return e.some(t => t !== "stall_detector") ? "owner" : e.includes("stall_detector") ? "stall_detector" : "none";
}
function br_(e, t, n = Klh) {
  return {
    serverCap: n.serverCap,
    transportCap: e.isRunningInTest === !0 ? Math.min(n.transportCap, Ylh) : n.transportCap,
    endless: t.endlessRetries,
    retryAllInference: e.retryAllInferenceErrors === !0
  };
}
function yr_(e, t, n) {
  return t.stalled ? "stall" : t.userStop ? "other" : fr_(e, n);
}
function Sr_(e) {
  return {
    action: "retry",
    countAsServerError: !1,
    countAsTransportError: !0,
    transportFailureKind: e
  };
}
function zlh(e) {
  return {
    action: "retry",
    countAsServerError: !0,
    countAsTransportError: !1,
    transportFailureKind: e
  };
}
function kr_(e, t, n) {
  const i = n.attemptRequestId,
    r = t.endless === !0,
    s = n.retriesEnabled || r;
  let o = e instanceof Foe ? e : Pbo(e, {
    requestId: i
  });
  const a = o instanceof vb && (n.abortOrigin === "owner" || er_(o)),
    c = n.abortOrigin === "stall_detector" && !a && (o instanceof vb || o instanceof HM),
    l = n.abortOrigin === "owner" && o instanceof HM && Bbo(o),
    u = yr_(e, {
      stalled: c,
      userStop: a || l
    }, {
      transportMode: n.attemptTransportMode
    }),
    h = (f, v = {}) => ({
      action: "throw",
      error: f,
      ...v,
      transportFailureKind: u
    }),
    p = (f, v) => s ? !r && n.transportErrorRetries >= t.transportCap ? h(f(), {
      countAsTransportError: !0
    }) : Sr_(u) : h(v(), {
      countAsTransportError: !0
    }),
    g = () => ({
      cause: o.cause,
      requestId: i,
      transportErrorRetries: n.transportErrorRetries,
      connectCode: o.displayInfo?.connectCode
    });
  if (c) {
    if (s && n.stallRetryElapsedMs !== void 0 && n.stallRetryElapsedMs >= Xlh) return h(Fbo(g()), {
      countAsTransportError: !0
    });
    const f = p(() => Fbo(g()), () => Fbo({
      ...g(),
      transportErrorRetries: void 0
    }));
    return f.action === "retry" ? {
      ...f,
      stall: !0
    } : f;
  }
  return o instanceof vb && !a && Bbo(o) && (o = new HM(o.message, {
    cause: o.cause,
    requestId: i,
    displayInfo: o.displayInfo,
    isTransport: !0
  })), l ? h(new vb(o.message, {
    cause: o.cause,
    requestId: i,
    displayInfo: o.displayInfo
  })) : t.retryAllInference === !0 && (o instanceof xbe || o instanceof nH) && tr_(o) ? !r && n.serverErrorRetries >= t.serverCap ? h(o) : zlh(u) : o instanceof vb || o instanceof xbe || o instanceof nH ? h(o) : o instanceof HM && (o.isTransport === !0 || vr_(u, o) || n.abortOrigin !== "owner" && Bbo(o)) ? p(() => Qi_(g()), () => o) : s ? !r && n.serverErrorRetries >= t.serverCap ? h(Ji_({
    classified: o,
    requestId: i,
    serverErrorRetries: n.serverErrorRetries
  })) : zlh(u) : h(o);
}
var Klh,
  Ylh,
  Xlh,
  Zlh,
  Qlh = W({
    "retry-policy.ts"() {
      "use strict";

      I(), AVt(), Kbo(), Klh = {
        serverCap: 3,
        transportCap: 10
      }, Ylh = 2, Xlh = 180 * 1e3, Zlh = {
        alpn_failure: "server",
        poll_seqno_gap: "server",
        append_fatal: "by_signature",
        http_464: "server",
        http_404_unimplemented: "server",
        socket_reset: "transport",
        stream_closed_early: "server",
        idle_deadline: "server",
        stall: "transport",
        other: "server"
      };
    }
  });
function wr_(e) {
  return new tGi({
    mcpTools: e.map(t => ({
      name: t.name,
      providerIdentifier: t.providerIdentifier,
      toolName: t.toolName,
      description: t.description,
      inputSchema: t.inputSchema ? KU.fromJson(t.inputSchema) : void 0,
      outputSchemaJson: t.outputSchema !== void 0 ? JSON.stringify(t.outputSchema) : void 0
    }))
  });
}
var Jlh = W({
  "mcp-tools-proto.ts"() {
    "use strict";

    I(), att(), yi();
  }
});
function Cr_(e) {
  const t = e.lingerMs ?? euh;
  return new Promise(n => {
    let i = !1;
    const r = o => {
        i || (i = !0, clearTimeout(s), n(o));
      },
      s = setTimeout(() => r("linger_timed_out"), t);
    e.done.then(() => r("stream_ended"), () => r("stream_ended"));
  });
}
var euh,
  Tr_ = W({
    "soft-cancel-linger.ts"() {
      "use strict";

      I(), euh = 6e3;
    }
  });
function tuh(e) {
  const t = MXi(e);
  if (t !== void 0) return Math.min(Math.max(Math.round(t), 0), suh);
}
function Er_(e, t) {
  const n = MXi(e?.failTimeoutMs) ?? iuh,
    i = n > 0 && t?.isRunningInTest !== !0 ? Math.max(n, ruh) : n,
    r = MXi(e?.advisoryTimeoutMs),
    s = r !== void 0 && r > 0 && (i <= 0 || r < i) ? r : void 0;
  return {
    failThresholdMs: i,
    advisoryThresholdMs: s
  };
}
function nuh(e) {
  return e === "nal" || e === "local_loop" || e === "module";
}