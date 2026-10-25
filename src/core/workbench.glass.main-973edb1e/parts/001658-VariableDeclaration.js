var Tpe,
  uL,
  vPe,
  mX,
  onf,
  anf,
  IS,
  lnf,
  cnf,
  unf,
  dnf,
  Ttl,
  hnf,
  pnf,
  Ois,
  Etl,
  Itl,
  mnf,
  xtl,
  Atl,
  fnf,
  Rtl,
  gnf,
  Sxn = L({
    "errors.ts"() {
      "use strict";

      E(), TE(), qu(), Gd(), Qtf(), Tpe = class extends Error {
        constructor(t, e = {}) {
          super(t), Object.setPrototypeOf(this, new.target.prototype), this.cause = e.cause, this.requestId = e.requestId, this.displayInfo = e.displayInfo, this.isTransport = e.isTransport;
        }
        get name() {
          return this.kind;
        }
      }, uL = class extends Tpe {
        get kind() {
          return "RetriableError";
        }
      }, vPe = class extends Tpe {
        constructor(t, e, n = {}) {
          super(t, n), this.action = e;
        }
        get kind() {
          return "ActionRequiredError";
        }
      }, mX = class extends Tpe {
        get kind() {
          return "NonRetriableError";
        }
      }, onf = class extends mX {
        constructor(t) {
          const e = `This turn's step limit (${t}) needs an in-process agent loop; the network client cannot send it.`;
          super(e, {
            displayInfo: {
              title: "Step limit not supported",
              detail: e,
              isRetryable: !1
            }
          }), this.maxSteps = t;
        }
      }, anf = class extends mX {
        constructor(t, e = {}) {
          const n = `The model "${t}" is not supported. Please choose a different model.`;
          super(n, {
            ...e,
            displayInfo: {
              ...e.displayInfo,
              title: "Unsupported Model",
              detail: n,
              isRetryable: !1
            }
          }), this.modelName = t;
        }
        get kind() {
          return "IncompatibleModelError";
        }
      }, IS = class extends Tpe {
        get kind() {
          return "CancelledError";
        }
      }, lnf = new Set([ko.NOT_LOGGED_IN, ko.AGENT_REQUIRES_LOGIN, ko.AUTH_TOKEN_NOT_FOUND, ko.AUTH_TOKEN_EXPIRED, ko.INVALID_AUTH_ID, ko.UNAUTHORIZED, ko.GITHUB_NO_USER_CREDENTIALS, ko.GITHUB_USER_NO_ACCESS]), cnf = new Set([ko.FREE_USER_USAGE_LIMIT, ko.FREE_USER_RATE_LIMIT_EXCEEDED, ko.PRO_USER_ONLY, ko.PRO_USER_USAGE_LIMIT, ko.PRO_USER_RATE_LIMIT_EXCEEDED, ko.RATE_LIMITED, ko.RATE_LIMITED_CHANGEABLE, ko.GENERIC_RATE_LIMIT_EXCEEDED]), unf = new Set([ko.USAGE_PRICING_REQUIRED, ko.USAGE_PRICING_REQUIRED_CHANGEABLE]), dnf = new Set([ko.BAD_API_KEY, ko.BAD_USER_API_KEY, ko.OUTDATED_CLIENT]), Ttl = new Set([ko.USER_ABORTED_REQUEST, ko.DEBOUNCED]), hnf = new Set([ko.CUSTOM_MESSAGE]), pnf = new Map([[tr.PermissionDenied, "Permission Denied"]]), Ois = ["NGHTTP2", "ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "EPIPE", "socket hang up", "Premature close", "UND_ERR_SOCKET", "ERR_STREAM", "protocol error", "http/2 stream", "ERR_HTTP2_SESSION_ERROR", "Session closed with error code", "connection aborted"], Etl = new Set(["ENOTFOUND", "EAI_AGAIN", "EAI_FAIL", "ENODATA", "ESERVFAIL", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ECONNABORTED"]), Itl = new RegExp(`\\b(${[...Etl].join("|")})\\b`), mnf = ["IMAGE_TOO_LARGE", "MAX_TOKENS", "CONVERSATION_TOO_LONG", "CONTENT_POLICY", "DEPRECATED", "MAX_MODE_REQUIRED", "MODEL_NO_LONGER_SUPPORTED", "UNSUPPORTED_REGION", "OUTDATED_CLIENT"], xtl = "x-cursor-inference-request-error-type", Atl = "AgentWebSocketDeliveryAmbiguousError", fnf = "SummaryPlaceholderRejectedError", Rtl = "Out of disk space. Free some space and try again.", gnf = 13;
    }
  }),
  iEi,
  Ptl,
  vnf = L({
    "exec-controller.ts"() {
      "use strict";

      E(), Ef(), Zse(), zo(), hr(), Gd(), iEi = class extends Error {
        constructor(t) {
          super(t), this.name = "LostConnection";
        }
      }, Ptl = class {
        constructor(t, e, n) {
          this.serverStream = t, this.clientStream = e, this.controlledExecManager = n;
        }
        async run(t) {
          var e = [];
          try {
            const r = wde(e, Oy(t.withName("ClientExecController.run"))),
              s = [];
            try {
              for await (const o of this.serverStream) {
                if (gz(o, hvn)) {
                  this.controlledExecManager.handleControlMessage(o);
                  continue;
                }
                const a = (async () => {
                  var l = [];
                  try {
                    let d, h;
                    if (o.spanContext) {
                      const g = o.spanContext;
                      d = lZa({
                        traceId: g.traceId,
                        spanId: g.spanId,
                        traceFlags: g.traceFlags ?? 1
                      }, "exec.handle", t), h = Wae(d);
                    } else d = t;
                    const p = wde(l, h ? new cZa(d, h) : void 0),
                      f = this.controlledExecManager.handle(d, o);
                    for await (const g of f) await this.clientStream.write(g);
                  } catch (d) {
                    var c = d,
                      u = !0;
                  } finally {
                    Yxe(l, c, u);
                  }
                })();
                s.push(a);
              }
              await Promise.all(s);
            } catch (o) {
              if (o instanceof Ts && o.rawMessage === "protocol error: missing EndStreamResponse") throw new iEi(o.message);
              if (o instanceof Ts && o.code === tr.Aborted) {
                const a = o.cause;
                if (a instanceof Error && "code" in a && typeof a.code == "string" && a.code.includes("ERR_STREAM_WRITE_AFTER_END")) throw new iEi(o.message);
              } else {
                if (o instanceof mCe) throw new iEi(o.message);
                if (o instanceof Ts && o.code === tr.Internal) {
                  const a = o.cause;
                  if (a instanceof Error && a.message.includes("NGHTTP2_PROTOCOL_ERROR")) throw new iEi(o.message);
                }
              }
              throw o;
            }
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            Yxe(e, n, i);
          }
        }
      };
    }
  }),
  Fis,
  _nf,
  bnf,
  Mtl,
  ynf = L({
    "interaction-controller.ts"() {
      "use strict";

      E(), TP(), Ef(), Su(), Fis = sie("ClientInteractionController"), _nf = new Set(["askQuestionInteractionQuery", "switchModeRequestQuery", "mcpAuthRequestQuery", "connectScmRequestQuery"]), bnf = "The client could not show this request to the user", Mtl = class {
        constructor(t, e, n, i) {
          this.interactionStream = t, this.interactionListener = e, this.queryResponseStream = n, this.stallSuspender = i, this.pendingHumanQueries = 0;
        }
        async run(t) {
          var e = [];
          try {
            t = wde(e, Oy(t.withName("ClientInteractionController.run"))).ctx;
            let s = Promise.resolve(),
              o;
            for await (const a of this.interactionStream) {
              const l = () => a.case === "interactionQuery" ? this.handleInteractionQuery(t, a.value) : this.handleInteractionUpdate(t, a.value);
              s = s.then(l).catch(c => {
                Fis.error(t, "Error handling interaction message", c, {
                  messageCase: a.case
                }), o ??= c;
              });
            }
            if (await s, o !== void 0) throw o;
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            Yxe(e, n, i);
          }
        }
        async handleInteractionUpdate(t, e) {
          await this.interactionListener.sendUpdate(t, e);
        }
        handleInteractionQuery(t, e) {
          const n = e.query.case !== void 0 && _nf.has(e.query.case);
          let i = !1;
          const r = () => {
            !n || i || (i = !0, this.pendingHumanQueries--, this.pendingHumanQueries === 0 && this.stallSuspender?.setPaused(!1));
          };
          n && (this.pendingHumanQueries++, this.pendingHumanQueries === 1 && this.stallSuspender?.setPaused(!0)), (async () => this.interactionListener.query(t, e))().catch(s => {
            const o = xef(e, bnf);
            if (!(o instanceof iO)) throw s;
            return Fis.error(t, "Error handling interaction query; answering with a fail-closed response", {
              queryCase: e.query.case,
              error: s
            }), o;
          }).then(s => (r(), this.queryResponseStream.write(s))).catch(s => {
            Fis.error(t, "Error handling interaction query", s);
          }).finally(r);
        }
      };
    }
  });
async function WMk(t, e) {
  let n;
  try {
    n = await t(e.signal);
  } catch (i) {
    throw e.isCanceled() ? new IS("User aborted request") : new mX("Failed to mint LLM Gateway credential", {
      cause: i instanceof Error ? i : void 0,
      requestId: e.requestId
    });
  }
  if (n === void 0) throw new mX("LLM Gateway credential minter returned no credential", {
    requestId: e.requestId
  });
  if (n.bearerToken.trim() === "") throw new mX("LLM Gateway credential minter returned an empty bearer token", {
    requestId: e.requestId
  });
  return new noi({
    bearerToken: n.bearerToken
  });
}
var GMk = L({
  "llm-gateway-credential.ts"() {
    "use strict";

    E(), Su(), Sxn();
  }
});
function qMk(t) {
  return t === void 0 ? [] : [t.rulesBlobId, t.skillsBlobId, t.subagentsBlobId, t.mcpsBlobId];
}
async function zMk({
  requestContext: t,
  mode: e,
  maxBlobBytes: n,
  maxInlineDynamicBytes: i
}) {
  const r = v2k(t);
  let s;
  if (e === "ref_only" && (s = r.dynamicContext.toBinary().byteLength, s > i)) return;
  const o = r.rules.toBinary(),
    a = r.skills.toBinary(),
    l = r.subagents.toBinary(),
    c = r.mcps.toBinary(),
    u = o.byteLength + a.byteLength + l.byteLength + c.byteLength;
  if (u > n) return;
  const [d, h, p, f] = await Promise.all([Spe(o), Spe(a), Spe(l), Spe(c)]),
    g = [{
      blobId: d,
      blobData: o
    }, {
      blobId: h,
      blobData: a
    }, {
      blobId: p,
      blobData: l
    }, {
      blobId: f,
      blobData: c
    }],
    _ = new l$o({
      rulesBlobId: d,
      rulesByteLength: o.byteLength,
      skillsBlobId: h,
      skillsByteLength: a.byteLength,
      subagentsBlobId: p,
      subagentsByteLength: l.byteLength,
      mcpsBlobId: f,
      mcpsByteLength: c.byteLength,
      dynamicContext: e === "ref_only" ? r.dynamicContext : void 0
    });
  return e === "dual" ? {
    kind: "dual",
    inlineContext: t,
    byteLength: u,
    parts: _
  } : {
    kind: "ref_only",
    stagedBlobs: g,
    byteLength: u,
    parts: _,
    dynamicByteLength: s
  };
}
var VMk = L({
  "request-context-encoder.ts"() {
    "use strict";

    E(), uie(), TE(), Ote();
  }
});
function Snf(t) {
  switch (t.action.case) {
    case "userMessageAction":
    case "subscriptionNotificationAction":
    case "resumeAction":
    case "executePlanAction":
      return t.action.value;
    default:
      return;
  }
}
async function KMk({
  ctx: t,
  resources: e,
  notesSessionId: n
}) {
  const r = await e.get(gPe).execute(t, new Utt({
      notesSessionId: n
    })),
    s = r.result.case === "success" ? r.result.value.requestContext : void 0;
  if (s === void 0) throw new Error(`Failed to compute request context: ${r.result.case}`);
  return s;
}
async function YMk({
  ctx: t,
  action: e,
  resources: n,
  blobStore: i,
  mode: r,
  maxBlobBytes: s,
  maxInlineDynamicBytes: o = rEi,
  notesSessionId: a
}) {
  const l = performance.now(),
    c = Snf(e);
  if (c === void 0) return {
    kind: "not_applicable"
  };
  if (r === "legacy") return e.requestContextParts = void 0, {
    kind: "legacy"
  };
  if (e.requestContextParts !== void 0) {
    const g = qMk(e.requestContextParts),
      _ = c.requestContext !== void 0,
      b = g.length > 0 && i.hasAll(g);
    if (_ || b) {
      const y = e.requestContextParts;
      return r === "ref_only" && _ && b && y?.dynamicContext !== void 0 && (c.requestContext = void 0), {
        kind: "already_prepared"
      };
    }
  }
  e.requestContextParts = void 0;
  const u = c.requestContext === void 0,
    d = c.requestContext ?? (await KMk({
      ctx: t,
      resources: n,
      notesSessionId: a
    })),
    h = Math.min(Math.max(0, s), Hzt),
    p = await zMk({
      requestContext: d,
      mode: r,
      maxBlobBytes: h,
      maxInlineDynamicBytes: Math.min(Math.max(0, o), h)
    });
  if (p === void 0) return c.requestContext = d, e.requestContextParts = void 0, Bis.increment(t, 1, {
    mode: r,
    outcome: "oversized"
  }), {
    kind: "oversized"
  };
  if (p.kind === "ref_only" && !i.seedAll(p.stagedBlobs)) return c.requestContext = d, e.requestContextParts = void 0, Bis.increment(t, 1, {
    mode: r,
    outcome: "transient_budget_exceeded"
  }), {
    kind: "transient_budget_exceeded"
  };
  c.requestContext = p.kind === "dual" ? p.inlineContext : void 0, e.requestContextParts = p.parts;
  const f = p.byteLength;
  return Bis.increment(t, 1, {
    mode: r,
    outcome: u ? "hydrated" : "inline"
  }), wnf.histogram(t, f, {
    mode: r
  }), Cnf.histogram(t, performance.now() - l, {
    mode: r
  }), {
    kind: "prepared",
    byteLength: f,
    hydrated: u,
    rulesByteLength: p.parts.rulesByteLength,
    skillsByteLength: p.parts.skillsByteLength,
    subagentsByteLength: p.parts.subagentsByteLength,
    mcpsByteLength: p.parts.mcpsByteLength,
    dynamicByteLength: p.kind === "ref_only" ? p.dynamicByteLength : void 0
  };
}
var Hzt,
  rEi,
  knf,
  Bis,
  wnf,
  Cnf,
  Tnf,
  Enf = L({
    "request-context-blob.ts"() {
      "use strict";

      E(), uie(), TE(), SCe(), Ote(), zo(), VMk(), Hzt = 15 * 1024 * 1024, rEi = 1 * 1024 * 1024, knf = 4 * Hzt, Bis = ype("agent_client.request_context_blob.prepared", {
        description: "Prepared RequestContext blob references"
      }), wnf = O4("agent_client.request_context_blob.bytes", {
        description: "Serialized RequestContext bytes staged by the client"
      }), Cnf = O4("agent_client.request_context_blob.preparation_ms", {
        description: "Time to hydrate, serialize, and hash RequestContext"
      }), Tnf = class {
        constructor(t, e = knf) {
          this.parent = t, this.maxTransientBytes = e, this.transientBlobs = new Map(), this.persistedBlobIds = new Set(), this.transientBytes = 0;
        }
        seed(t, e) {
          return this.seedAll([{
            blobId: t,
            blobData: e
          }]);
        }
        seedAll(t) {
          const e = new Map();
          for (const {
            blobId: i,
            blobData: r
          } of t) e.set(av(i), r.byteLength);
          let n = this.transientBytes;
          for (const [i, r] of e) n -= this.transientBlobs.get(i)?.byteLength ?? 0, n += r;
          if (n > this.maxTransientBytes) return !1;
          for (const {
            blobId: i,
            blobData: r
          } of t) this.transientBlobs.set(av(i), r);
          return this.transientBytes = n, !0;
        }
        has(t) {
          return this.transientBlobs.has(av(t));
        }
        hasAll(t) {
          return t.every(e => this.has(e));
        }
        async getBlob(t, e) {
          const n = av(e),
            i = this.transientBlobs.get(n);
          return i === void 0 ? await this.parent.getBlob(t, e) : i;
        }
        async persistForRemoteRead(t, e) {
          const n = av(e),
            i = this.transientBlobs.get(n);
          i === void 0 || this.persistedBlobIds.has(n) || (await b0k(() => this.parent.setBlob(t, e, i), 2), this.persistedBlobIds.add(n));
        }
        async setBlob(t, e, n) {
          await this.parent.setBlob(t, e, n);
        }
        async setBlobLocallyOnly(t, e, n) {
          await this.parent.setBlobLocallyOnly(t, e, n);
        }
        async flush(t) {
          await this.parent.flush(t);
        }
      };
    }
  });
function Wzt(t) {
  return t !== void 0 && Number.isFinite(t) && Number.isInteger(t);
}
function fJ(t, e, n) {
  Wzt(n) && (t[e] = n);
}
function Inf(t) {
  let e = 0,
    n = 0;
  for (const i of t) {
    const r = i.type?.type.case;
    r === "agentFetched" ? n += 1 : (r === "global" || r === "fileGlobbed") && (e += 1);
  }
  return {
    alwaysApplied: e,
    agentRequested: n
  };
}
function Dtl(t) {
  let e = 0;
  for (const n of t) e += n.content.length;
  return e;
}
function xnf(t) {
  let e = 0,
    n = 0;
  for (const i of Object.values(t)) e += 1, n += i.length;
  return {
    count: e,
    chars: n
  };
}
function Anf(t) {
  let e = 0;
  for (const n of t.gitRepos) e += n.status.length;
  return e;
}
function XMk(t) {
  const e = xnf(t.fileContents);
  return Dtl(t.rules) + Dtl(t.nonFileRules) + (t.cloudRule?.length ?? 0) + Dtl(t.agentSkills) + e.chars + Anf(t);
}
function Rnf(t, e) {
  const {
      rulesByteLength: n,
      skillsByteLength: i
    } = t,
    {
      subagentsByteLength: r,
      mcpsByteLength: s
    } = t;
  if (!Wzt(n) || !Wzt(i) || !Wzt(r) || !Wzt(s)) return;
  const o = e?.dynamicByteLength;
  return {
    bytes: n + i + r + s + (o ?? 0),
    bytesSource: "blob_parts",
    rulesBytes: n,
    skillsBytes: i,
    mcpBytes: s,
    subagentsBytes: r,
    ...(Wzt(o) ? {
      dynamicBytes: o
    } : {})
  };
}
function QMk({
  prepared: t,
  parts: e
}) {
  if (t.kind === "prepared") return Rnf(t, {
    dynamicByteLength: t.dynamicByteLength
  });
  if (t.kind === "already_prepared" && e !== void 0) return Rnf(e);
}
function ZMk({
  requestContext: t,
  byteSnapshot: e
}) {
  const n = {};
  if (e !== void 0 && Wzt(e.bytes) ? (n.bytes = e.bytes, n.bytes_source = e.bytesSource, fJ(n, "rules_bytes", e.rulesBytes), fJ(n, "skills_bytes", e.skillsBytes), fJ(n, "mcp_bytes", e.mcpBytes), fJ(n, "subagents_bytes", e.subagentsBytes), fJ(n, "dynamic_bytes", e.dynamicBytes), fJ(n, "file_contents_bytes", e.fileContentsBytes)) : t !== void 0 && (n.bytes = XMk(t), n.bytes_source = "estimate_chars"), t !== void 0) {
    const i = t.rules,
      r = t.nonFileRules,
      s = Inf(i),
      o = Inf(r),
      a = xnf(t.fileContents);
    fJ(n, "rule_count", i.length + r.length), fJ(n, "always_applied_rule_count", s.alwaysApplied + o.alwaysApplied), fJ(n, "agent_requested_rule_count", s.agentRequested + o.agentRequested), fJ(n, "skill_count", t.agentSkills.length), fJ(n, "mcp_server_count", t.mcpInstructions.length), fJ(n, "mcp_tool_count", t.tools.length), fJ(n, "custom_subagent_count", t.customSubagents.length), fJ(n, "git_repo_count", t.gitRepos.length), fJ(n, "git_status_chars", Anf(t)), fJ(n, "file_contents_count", a.count), t.env !== void 0 && fJ(n, "workspace_folder_count", t.env.workspacePaths.length), t.hooksConfig !== void 0 && fJ(n, "hook_count", t.hooksConfig.configuredSteps.length);
  }
  return Object.keys(n).length === 0 ? void 0 : n;
}
var Pnf = L({
  "request-context-outcome.ts"() {
    "use strict";

    E();
  }
});
function Mnf(t) {
  return typeof t == "string" && Dnf.includes(t);
}
function JMk(t) {
  const e = [],
    n = new Set();
  let i = t;
  for (; typeof i == "object" && i !== null && !n.has(i);) n.add(i), e.push(i), i = "cause" in i ? i.cause : void 0;
  return e;
}
function eDk(t) {
  const e = t.message;
  return typeof e == "string" ? e : "";
}
function tDk(t) {
  return t instanceof Error && (t.name === "AbortError" || t.name === Atl);
}
function nDk(t) {
  return t instanceof Error && t.isTransport === !0;
}
function iDk(t, e = {}) {
  const n = JMk(t);
  if (n.some(l => Nnf in l)) return "append_fatal";
  const i = n.map(eDk),
    r = l => i.some(c => c.includes(l)),
    s = PMk(t),
    o = e.transportMode === void 0;
  if (o && s === tr.Unavailable && r(Lnf)) return "alpn_failure";
  if ((o || e.transportMode === Fnf) && s === tr.Unavailable && r(Onf)) return "poll_seqno_gap";
  const a = i.map(l => Bnf.exec(l)?.[1]).find(l => l !== void 0);
  return o && s === tr.Unknown && a === "464" ? "http_464" : o && s === tr.Unimplemented && a === "404" ? "http_404_unimplemented" : s === tr.DeadlineExceeded && DMk(t) === ko.TIMEOUT ? "idle_deadline" : o && s === tr.Unknown && r(Unf) ? "stream_closed_early" : inf(t) || nDk(t) || n.some(tDk) ? "socket_reset" : "other";
}
var Dnf,
  Nnf,
  Lnf,
  Onf,
  Fnf,
  Bnf,
  Unf,
  Ntl = L({
    "transport-failure-kind.ts"() {
      "use strict";

      E(), qu(), Gd(), Sxn(), Dnf = ["alpn_failure", "poll_seqno_gap", "append_fatal", "http_464", "http_404_unimplemented", "socket_reset", "stream_closed_early", "idle_deadline", "stall", "other"], Nnf = "cursorBidiAppendFatal", Lnf = "ALPN protocol failed to negotiate", Onf = "Unexpected seqno", Fnf = "http1_poll", Bnf = /\bHTTP (\d{3})\b/, Unf = "unsupported content type null";
    }
  });
function rDk(t, e) {
  const n = Gnf[t];
  return n === "by_signature" ? inf(e) : n === "transport";
}
function sDk(t) {
  return t.some(e => e !== "stall_detector") ? "owner" : t.includes("stall_detector") ? "stall_detector" : "none";
}
function oDk(t, e, n = $nf) {
  return {
    serverCap: n.serverCap,
    transportCap: t.isRunningInTest === !0 ? Math.min(n.transportCap, Hnf) : n.transportCap,
    endless: e.endlessRetries,
    retryAllInference: t.retryAllInferenceErrors === !0
  };
}
function aDk(t, e, n) {
  return e.stalled ? "stall" : e.userStop ? "other" : iDk(t, n);
}
function lDk(t) {
  return {
    action: "retry",
    countAsServerError: !1,
    countAsTransportError: !0,
    transportFailureKind: t
  };
}
function jnf(t) {
  return {
    action: "retry",
    countAsServerError: !0,
    countAsTransportError: !1,
    transportFailureKind: t
  };
}
function cDk(t, e, n) {
  const i = n.attemptRequestId,
    r = e.endless === !0,
    s = n.retriesEnabled || r;
  let o = t instanceof Tpe ? t : btl(t, {
    requestId: i
  });
  const a = o instanceof IS && (n.abortOrigin === "owner" || $Mk(o)),
    l = n.abortOrigin === "stall_detector" && !a && (o instanceof IS || o instanceof uL),
    c = n.abortOrigin === "owner" && o instanceof uL && Ctl(o),
    u = aDk(t, {
      stalled: l,
      userStop: a || c
    }, {
      transportMode: n.attemptTransportMode
    }),
    d = (f, g = {}) => ({
      action: "throw",
      error: f,
      ...g,
      transportFailureKind: u
    }),
    h = (f, g) => s ? !r && n.transportErrorRetries >= e.transportCap ? d(f(), {
      countAsTransportError: !0
    }) : lDk(u) : d(g(), {
      countAsTransportError: !0
    }),
    p = () => ({
      cause: o.cause,
      requestId: i,
      transportErrorRetries: n.transportErrorRetries,
      connectCode: o.displayInfo?.connectCode
    });
  if (l) {
    if (s && n.stallRetryElapsedMs !== void 0 && n.stallRetryElapsedMs >= Wnf) return d(wtl(p()), {
      countAsTransportError: !0
    });
    const f = h(() => wtl(p()), () => wtl({
      ...p(),
      transportErrorRetries: void 0
    }));
    return f.action === "retry" ? {
      ...f,
      stall: !0
    } : f;
  }
  return o instanceof IS && !a && Ctl(o) && (o = new uL(o.message, {
    cause: o.cause,
    requestId: i,
    displayInfo: o.displayInfo,
    isTransport: !0
  })), c ? d(new IS(o.message, {
    cause: o.cause,
    requestId: i,
    displayInfo: o.displayInfo
  })) : e.retryAllInference === !0 && (o instanceof vPe || o instanceof mX) && HMk(o) ? !r && n.serverErrorRetries >= e.serverCap ? d(o) : jnf(u) : o instanceof IS || o instanceof vPe || o instanceof mX ? d(o) : o instanceof uL && (o.isTransport === !0 || rDk(u, o) || n.abortOrigin !== "owner" && Ctl(o)) ? h(() => UMk(p()), () => o) : s ? !r && n.serverErrorRetries >= e.serverCap ? d(jMk({
    classified: o,
    requestId: i,
    serverErrorRetries: n.serverErrorRetries
  })) : jnf(u) : d(o);
}
var $nf,
  Hnf,
  Wnf,
  Gnf,
  qnf = L({
    "retry-policy.ts"() {
      "use strict";

      E(), Sxn(), Ntl(), $nf = {
        serverCap: 3,
        transportCap: 10
      }, Hnf = 2, Wnf = 180 * 1e3, Gnf = {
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
function uDk(t) {
  return new nTr({
    mcpTools: t.map(e => ({
      name: e.name,
      providerIdentifier: e.providerIdentifier,
      toolName: e.toolName,
      description: e.description,
      inputSchema: e.inputSchema ? Lj.fromJson(e.inputSchema) : void 0,
      outputSchemaJson: e.outputSchema !== void 0 ? JSON.stringify(e.outputSchema) : void 0
    }))
  });
}
var znf = L({
  "mcp-tools-proto.ts"() {
    "use strict";

    E(), ryt(), hr();
  }
});
function dDk(t) {
  const e = t.lingerMs ?? Vnf;
  return new Promise(n => {
    let i = !1;
    const r = o => {
        i || (i = !0, clearTimeout(s), n(o));
      },
      s = setTimeout(() => r("linger_timed_out"), e);
    t.done.then(() => r("stream_ended"), () => r("stream_ended"));
  });
}
var Vnf,
  hDk = L({
    "soft-cancel-linger.ts"() {
      "use strict";

      E(), Vnf = 6e3;
    }
  });
function Knf(t) {
  const e = jis(t);
  if (e !== void 0) return Math.min(Math.max(Math.round(e), 0), Znf);
}
function pDk(t, e) {
  const n = jis(t?.failTimeoutMs) ?? Xnf,
    i = n > 0 && e?.isRunningInTest !== !0 ? Math.max(n, Qnf) : n,
    r = jis(t?.advisoryTimeoutMs),
    s = r !== void 0 && r > 0 && (i <= 0 || r < i) ? r : void 0;
  return {
    failThresholdMs: i,
    advisoryThresholdMs: s
  };
}
function Ynf(t) {
  return t === "nal" || t === "local_loop" || t === "module";
}