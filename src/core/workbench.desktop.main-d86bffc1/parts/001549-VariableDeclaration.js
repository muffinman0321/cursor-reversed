var bKi,
  iQd,
  rQd,
  sQd,
  oQd,
  aQd,
  IKv = W({
    "controlled.ts"() {
      "use strict";

      I(), Np(), Mhe(), eQd(), LFn(), bKi = $q("ControlledKvManager"), iQd = 50, rQd = 100, sQd = O2("agent_kv.controlled.get_blob.duration_ms", {
        description: "Duration of ControlledKvManager getBlob operations in milliseconds"
      }), oQd = O2("agent_kv.controlled.set_blob.duration_ms", {
        description: "Duration of ControlledKvManager setBlob operations in milliseconds"
      }), aQd = class {
        constructor(e, t, n, i = {}) {
          this.serverStream = e, this.clientStream = t, this.blobStore = n, this.options = i;
        }
        async run(e) {
          var t = [];
          try {
            const s = YJ(t, qv(e.withName("ControlledKvManager.run"))).ctx,
              o = new Set(),
              a = c => {
                o.add(c), c.finally(() => {
                  o.delete(c);
                });
              };
            try {
              for await (const c of this.serverStream) {
                const l = performance.now(),
                  u = Date.now();
                switch (c.message.case) {
                  case "getBlobArgs":
                    {
                      const h = c.message.value.blobId;
                      a((async () => {
                        const p = tQd(c.spanContext, "ControlledKvManager.getBlob", s);
                        try {
                          await this.options.beforeGetBlob?.(p, h);
                          const g = await this.blobStore.getBlob(p, h);
                          await this.clientStream.write(new Xjt({
                            id: c.id,
                            message: {
                              case: "getBlobResult",
                              value: {
                                blobData: g ? sgo(g) : void 0
                              }
                            }
                          }));
                        } catch (g) {
                          bKi.error(p, "Error handling getBlob", g);
                          const f = g instanceof Error ? g.message : String(g);
                          try {
                            await this.clientStream.write(new Xjt({
                              id: c.id,
                              message: {
                                case: "getBlobResult",
                                value: {
                                  blobData: void 0,
                                  error: {
                                    message: f
                                  }
                                }
                              }
                            }));
                          } catch (v) {
                            bKi.error(p, "Error writing failed getBlobResult", v);
                          }
                        } finally {
                          const g = performance.now() - l;
                          sQd.histogram(p, g), nQd(p, "ControlledKvManager.getBlob", iQd, u, g);
                        }
                      })());
                      break;
                    }
                  case "setBlobArgs":
                    {
                      const h = c.message.value.blobId,
                        p = c.message.value.blobData;
                      a((async () => {
                        const g = tQd(c.spanContext, "ControlledKvManager.setBlob", s);
                        try {
                          await this.blobStore.setBlob(g, h, p), await this.clientStream.write(new Xjt({
                            id: c.id,
                            message: {
                              case: "setBlobResult",
                              value: {
                                error: void 0
                              }
                            }
                          }));
                        } catch (f) {
                          const v = f instanceof Error ? f.message : String(f);
                          try {
                            await this.clientStream.write(new Xjt({
                              id: c.id,
                              message: {
                                case: "setBlobResult",
                                value: {
                                  error: {
                                    message: v
                                  }
                                }
                              }
                            }));
                          } catch (b) {
                            bKi.error(g, "Error writing setBlobResult", b);
                          }
                        } finally {
                          const f = performance.now() - l;
                          oQd.histogram(g, f), nQd(g, "ControlledKvManager.setBlob", rQd, u, f);
                        }
                      })());
                      break;
                    }
                }
              }
            } finally {
              await Promise.allSettled(o);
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
  xKv,
  AKv,
  RKv,
  MKv,
  cQd = W({
    "writethrough-middleware.ts"() {
      "use strict";

      I(), Np(), Mhe(), xKv = $q("@anysphere/agent-kv"), AKv = O2("agent_kv.writethrough.get_blob.duration_ms", {
        description: "Duration of WritethroughBlobStore getBlob operations in milliseconds"
      }), RKv = O2("agent_kv.writethrough.set_blob.duration_ms", {
        description: "Duration of WritethroughBlobStore setBlob operations in milliseconds"
      }), MKv = O2("agent_kv.writethrough.flush.duration_ms", {
        description: "Duration of WritethroughBlobStore flush operations in milliseconds"
      });
    }
  }),
  DKv,
  lQd = W({
    "typed-blob-store.ts"() {
      "use strict";

      I(), cQd(), DKv = Symbol.for("anysphere.blobMetadataCallback");
    }
  }),
  PKv,
  LKv,
  NKv,
  OKv,
  FKv,
  BKv = W({
    "reference.ts"() {
      "use strict";

      I(), Np(), Mhe(), qZd(), $Zd(), LFn(), PFn(), lQd(), PKv = $q("@anysphere/agent-kv:reference"), LKv = 512 * 1024, NKv = Ete("agent_kv.lazy_reference.cache_miss", {
        description: "Number of large or slow LazyReference cache misses that require loading and deserializing a blob",
        labelNames: ["blob_type"]
      }), OKv = O2("agent_kv.lazy_reference.deserialize_bytes", {
        description: "Blob byte size loaded on a large or slow LazyReference deserialize cache miss",
        labelNames: ["blob_type"]
      }), FKv = O2("agent_kv.lazy_reference.deserialize_ms", {
        description: "Time spent deserializing a blob on a large or slow LazyReference cache miss",
        labelNames: ["blob_type"]
      });
    }
  }),
  UKv,
  $Kv,
  HKv,
  WKv,
  GKv,
  jKv,
  VKv = W({
    "retry-blob-store.ts"() {
      "use strict";

      I(), Np(), Mhe(), UKv = $q("RetryBlobStore"), $Kv = Ete("agent_kv.retry.retries", {
        description: "Number of RetryBlobStore retry attempts (one per re-issued operation, not counting the first try)",
        labelNames: ["operation", "outcome"]
      }), HKv = O2("agent_kv.retry.get_blob.duration_ms", {
        description: "Duration of RetryBlobStore getBlob operations in milliseconds"
      }), WKv = O2("agent_kv.retry.set_blob.duration_ms", {
        description: "Duration of RetryBlobStore setBlob operations in milliseconds"
      }), GKv = O2("agent_kv.retry.set_blob_locally_only.duration_ms", {
        description: "Duration of RetryBlobStore setBlobLocallyOnly operations in milliseconds"
      }), jKv = O2("agent_kv.retry.flush.duration_ms", {
        description: "Duration of RetryBlobStore flush operations in milliseconds"
      });
    }
  }),
  E1 = W({
    "index.ts"() {
      I(), pKv(), $Zd(), qZd(), LFn(), EKv(), IKv(), BKv(), VKv(), PFn(), FZd(), lQd(), cQd();
    }
  }),
  pg,
  Sbe,
  OCt,
  cT,
  KD,
  kF,
  Wq,
  lgo,
  FG,
  n7e = W({
    "toolCallHumanReviewTypes.js"() {
      "use strict";

      I(), pg = (e => (e.NONE = "None", e.REQUESTED = "Requested", e.DONE = "Done", e))(pg || {}), Sbe = (e => (e.EDIT = "edit", e.TERMINAL = "terminal", e.MCP = "mcp", e.PLAN = "plan", e.WEB_FETCH = "web_fetch", e))(Sbe || {}), OCt = (e => (e.USER = "user", e.ALLOWLIST = "allowlist", e.FULL_AUTO = "full_auto", e.NONE = "none", e))(OCt || {}), cT = (e => (e.RUN = "run", e.SKIP = "skip", e.ALLOWLIST_COMMANDS = "allowlistCommands", e.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", e))(cT || {}), KD = (e => (e.RUN = "run", e.SKIP = "skip", e.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", e.ALLOWLIST_TOOL = "allowlistTool", e))(KD || {}), kF = (e => (e.ACCEPT = "accept", e.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", e.SKIP = "skip", e.SWITCH_TO_DEFAULT_AGENT_MODE = "switchToDefaultAgentMode", e.ACCEPT_AND_ALLOW_FOLDER = "acceptAndAllowFolder", e))(kF || {}), Wq = (e => (e.NONE = "none", e.APPROVE = "approve", e.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", e.EDIT = "edit", e))(Wq || {}), lgo = (e => (e.USER = "user", e.ALLOWLIST = "allowlist", e.FULL_AUTO = "full_auto", e.NONE = "none", e))(lgo || {}), FG = (e => (e.RUN = "run", e.SKIP = "skip", e.ALLOWLIST_DOMAIN = "allowlistDomain", e))(FG || {});
    }
  });
function ycC(e) {
  return e;
}
function qKv(e) {
  return e && e.detailedLines.length > 0 ? new EM({
    ...e,
    contents: ""
  }) : e;
}
function zKv(e) {
  return e && !e.contents && e.detailedLines.length > 0 ? new EM({
    ...e,
    contents: e.detailedLines.map(t => t.text).join(`
`)
  }) : e;
}
function uQd(e) {
  return e.map(t => new _F({
    ...t,
    codeBlock: qKv(t.codeBlock)
  }));
}
function dQd(e) {
  return e.map(t => new _F({
    ...t,
    codeBlock: zKv(t.codeBlock)
  }));
}
function hQd(e, t) {
  const n = e.tool,
    i = () => {
      switch (n) {
        case ct.RUN_TERMINAL_COMMAND_V2:
          return {
            params: e.params ? V1e.fromJsonString(e.params) : void 0,
            result: e.result ? Iq.fromJsonString(e.result) : void 0
          };
        case ct.READ_SEMSEARCH_FILES:
          {
            const u = e.result ? wHt.fromJsonString(e.result) : void 0;
            return u && (u.codeResults = dQd(u.codeResults)), {
              params: e.params ? kHt.fromJsonString(e.params) : void 0,
              result: u
            };
          }
        case ct.FILE_SEARCH:
          return {
            params: e.params ? TDn.fromJsonString(e.params) : void 0,
            result: e.result ? h8i.fromJsonString(e.result) : void 0
          };
        case ct.EDIT_FILE:
          return {
            params: e.params ? wDn.fromJsonString(e.params) : void 0,
            result: e.result ? d8i.fromJsonString(e.result) : void 0
          };
        case ct.EDIT_FILE_V2:
          return {
            params: e.params ? ute.fromJsonString(e.params) : void 0,
            result: e.result ? QPe.fromJsonString(e.result) : void 0
          };
        case ct.LIST_DIR:
          return {
            params: e.params ? EDn.fromJsonString(e.params) : void 0,
            result: e.result ? IDn.fromJsonString(e.result) : void 0
          };
        case ct.READ_FILE:
          return {
            params: e.params ? xDn.fromJsonString(e.params) : void 0,
            result: e.result ? ADn.fromJsonString(e.result) : void 0
          };
        case ct.RIPGREP_SEARCH:
          return {
            params: e.params ? RDn.fromJsonString(e.params) : void 0,
            result: e.result ? m8i.fromJsonString(e.result) : void 0
          };
        case ct.RIPGREP_RAW_SEARCH:
          return {
            params: e.params ? xkt.fromJsonString(e.params) : void 0,
            result: e.result ? DHt.fromJsonString(e.result) : void 0
          };
        case ct.SEMANTIC_SEARCH_FULL:
          {
            const u = e.result ? THt.fromJsonString(e.result) : void 0;
            return u && (u.codeResults = dQd(u.codeResults)), {
              params: e.params ? CHt.fromJsonString(e.params) : void 0,
              result: u
            };
          }
        case ct.DELETE_FILE:
          return {
            params: e.params ? Ckt.fromJsonString(e.params) : void 0,
            result: e.result ? Tkt.fromJsonString(e.result) : void 0
          };
        case ct.REAPPLY:
          return {
            params: e.params ? SDn.fromJsonString(e.params) : void 0,
            result: e.result ? c8i.fromJsonString(e.result) : void 0
          };
        case ct.UNSPECIFIED:
          return {
            params: void 0,
            result: void 0
          };
        case ct.FETCH_RULES:
          return {
            params: e.params ? kDn.fromJsonString(e.params) : void 0,
            result: e.result ? l8i.fromJsonString(e.result) : void 0
          };
        case ct.WEB_SEARCH:
          return {
            params: e.params ? Ekt.fromJsonString(e.params) : void 0,
            result: e.result ? Ikt.fromJsonString(e.result) : void 0
          };
        case ct.WEB_FETCH:
          return {
            params: e.params ? bet.fromJsonString(e.params) : void 0,
            result: e.result ? UHt.fromJsonString(e.result) : void 0
          };
        case ct.MCP:
          return {
            params: e.params ? IHt.fromJsonString(e.params) : void 0,
            result: e.result ? NDn.fromJsonString(e.result) : void 0
          };
        case ct.GET_MCP_TOOLS:
          return {
            params: e.params ? RHt.fromJsonString(e.params) : void 0,
            result: e.result ? UDn.fromJsonString(e.result) : void 0
          };
        case ct.SEARCH_SYMBOLS:
          return {
            params: e.params ? $Dn.fromJsonString(e.params) : void 0,
            result: e.result ? T8i.fromJsonString(e.result) : void 0
          };
        case ct.BACKGROUND_COMPOSER_FOLLOWUP:
          return {
            params: e.params ? HDn.fromJsonString(e.params) : void 0,
            result: e.result ? E8i.fromJsonString(e.result) : void 0
          };
        case ct.KNOWLEDGE_BASE:
          return {
            params: e.params ? WDn.fromJsonString(e.params) : void 0,
            result: e.result ? I8i.fromJsonString(e.result) : void 0
          };
        case ct.FETCH_PULL_REQUEST:
          return {
            params: e.params ? GDn.fromJsonString(e.params) : void 0,
            result: e.result ? x8i.fromJsonString(e.result) : void 0
          };
        case ct.DEEP_SEARCH:
          return {
            params: e.params ? jDn.fromJsonString(e.params) : void 0,
            result: e.result ? R8i.fromJsonString(e.result) : void 0
          };
        case ct.FIX_LINTS:
          return {
            params: e.params ? qDn.fromJsonString(e.params) : void 0,
            result: e.result ? D8i.fromJsonString(e.result) : void 0
          };
        case ct.READ_LINTS:
          return {
            params: e.params ? MHt.fromJsonString(e.params) : void 0,
            result: e.result ? zDn.fromJsonString(e.result) : void 0
          };
        case ct.CREATE_DIAGRAM:
          return {
            params: e.params ? VDn.fromJsonString(e.params) : void 0,
            result: e.result ? M8i.fromJsonString(e.result) : void 0
          };
        case ct.GO_TO_DEFINITION:
          return {
            params: e.params ? EHt.fromJsonString(e.params) : void 0,
            result: e.result ? DDn.fromJsonString(e.result) : void 0
          };
        case ct.TASK:
        case ct.AWAIT_TASK:
          return {
            params: void 0,
            result: void 0
          };
        case ct.TODO_READ:
          return {
            params: e.params ? tPn.fromJsonString(e.params) : void 0,
            result: e.result ? B8i.fromJsonString(e.result) : void 0
          };
        case ct.TODO_WRITE:
          return {
            params: e.params ? Akt.fromJsonString(e.params) : void 0,
            result: e.result ? QUe.fromJsonString(e.result) : void 0
          };
        case ct.LIST_DIR_V2:
          return {
            params: e.params ? LHt.fromJsonString(e.params) : void 0,
            result: e.result ? NHt.fromJsonString(e.result) : void 0
          };
        case ct.READ_FILE_V2:
          return {
            params: e.params ? Rkt.fromJsonString(e.params) : void 0,
            result: e.result ? JPe.fromJsonString(e.result) : void 0
          };
        case ct.GLOB_FILE_SEARCH:
          return {
            params: e.params ? OHt.fromJsonString(e.params) : void 0,
            result: e.result ? nPn.fromJsonString(e.result) : void 0
          };
        case ct.LIST_MCP_RESOURCES:
          return {
            params: e.params ? xHt.fromJsonString(e.params) : void 0,
            result: e.result ? ODn.fromJsonString(e.result) : void 0
          };
        case ct.READ_MCP_RESOURCE:
          return {
            params: e.params ? AHt.fromJsonString(e.params) : void 0,
            result: e.result ? FDn.fromJsonString(e.result) : void 0
          };
        case ct.CREATE_PLAN:
          return {
            params: e.params ? vet.fromJsonString(e.params) : void 0,
            result: e.result ? Mkt.fromJsonString(e.result) : void 0
          };
        case ct.READ_PROJECT:
          return {
            params: e.params ? iPn.fromJsonString(e.params) : void 0,
            result: e.result ? W8i.fromJsonString(e.result) : void 0
          };
        case ct.UPDATE_PROJECT:
          return {
            params: e.params ? rPn.fromJsonString(e.params) : void 0,
            result: e.result ? G8i.fromJsonString(e.result) : void 0
          };
        case ct.TASK_V2:
          return {
            params: e.params ? XUe.fromJsonString(e.params) : void 0,
            result: e.result ? ZUe.fromJsonString(e.result) : void 0
          };
        case ct.CALL_MCP_TOOL:
          return {
            params: e.params ? BDn.fromJsonString(e.params) : void 0,
            result: e.result ? C8i.fromJsonString(e.result) : void 0
          };
        case ct.APPLY_AGENT_DIFF:
          return {
            params: e.params ? SHt.fromJsonString(e.params) : void 0,
            result: e.result ? hDn.fromJsonString(e.result) : void 0
          };
        case ct.ASK_QUESTION:
          return {
            params: e.params ? tbe.fromJsonString(e.params) : void 0,
            result: e.result ? dte.fromJsonString(e.result) : void 0
          };
        case ct.SWITCH_MODE:
          return {
            params: e.params ? _et.fromJsonString(e.params) : void 0,
            result: e.result ? FHt.fromJsonString(e.result) : void 0
          };
        case ct.GENERATE_IMAGE:
          return {
            params: e.params ? mHt.fromJsonString(e.params) : void 0,
            result: e.result ? KUe.fromJsonString(e.result) : void 0
          };
        case ct.COMPUTER_USE:
          return {
            params: e.params ? Dkt.fromJsonString(e.params) : void 0,
            result: e.result ? BHt.fromJsonString(e.result) : void 0
          };
        case ct.WRITE_SHELL_STDIN:
          return {
            params: e.params ? zUe.fromJsonString(e.params) : void 0,
            result: e.result ? bkt.fromJsonString(e.result) : void 0
          };
        case ct.RECORD_SCREEN:
          return {
            params: e.params ? pet.fromJsonString(e.params) : void 0,
            result: e.result ? pHt.fromJsonString(e.result) : void 0
          };
        case ct.REPORT_BUGFIX_RESULTS:
          return {
            params: e.params ? $Ht.fromJsonString(e.params) : void 0,
            result: e.result ? z8i.fromJsonString(e.result) : void 0
          };
        case ct.AI_ATTRIBUTION:
          return {
            params: e.params ? RHs.fromJsonString(e.params) : void 0,
            result: e.result ? zUi.fromJsonString(e.result) : void 0
          };
        case ct.MCP_AUTH:
          return {
            params: e.params ? yet.fromJsonString(e.params) : void 0,
            result: e.result ? uoe.fromJsonString(e.result) : void 0
          };
        case ct.CONNECT_SCM:
          return {
            params: e.params ? Pkt.fromJsonString(e.params) : void 0,
            result: e.result ? aPn.fromJsonString(e.result) : void 0
          };
        case ct.AWAIT:
          return {
            params: void 0,
            result: void 0
          };
        case ct.REFLECT:
          return {
            params: void 0,
            result: void 0
          };
        case ct.SEND_TO_USER:
          return {
            params: void 0,
            result: void 0
          };
        default:
          throw new Error(`Parsing unknown tool: ${n}`);
      }
    },
    {
      params: r,
      result: s
    } = (() => {
      try {
        return i();
      } catch (u) {
        return t?.warn("[composer] Failed to decode persisted tool params/result; preserving bubble identity", n, e.toolCallId, u), {
          params: void 0,
          result: void 0
        };
      }
    })();
  let o;
  if (e.toolCallBinary) try {
    const u = iN(e.toolCallBinary);
    o = ng.fromBinary(u.buffer);
  } catch (u) {
    t?.warn("Failed to deserialize toolCall from binary:", u);
  }
  const {
      toolCallBinary: a,
      ...c
    } = e,
    l = {
      ...c,
      params: r,
      result: s,
      error: e.error ? loe.fromJsonString(e.error) : void 0,
      toolCall: o
    };
  if (n === ct.TASK_V2 && l.additionalData) {
    const u = l.additionalData;
    if (u.composerData) {
      const h = typeof u.composerData == "string" ? qYv(u.composerData) : BKi(u.composerData);
      if (h.conversationMap) {
        const p = {};
        for (const [g, f] of Object.entries(h.conversationMap)) {
          const v = typeof f == "string" ? JSON.parse(f) : f;
          p[g] = FKi(v, t);
        }
        h.conversationMap = p;
      }
      u.composerData = h;
    }
  }
  return l;
}
function pQd(e, t) {
  e.status === "loading" && (e.status = "cancelled");
  const n = fQd(e, {
    forStorage: !1,
    logService: t
  });
  return e.params = n.params, e.result = n.result, e.additionalData = n.additionalData, e.toolCall = n.toolCall, e;
}
function mQd(e) {
  if (e?.result.case !== "content") return !1;
  for (const t of e.result.value.matches) for (const n of t.matches) if (n.content) return !0;
  return !1;
}
function gQd(e) {
  if (e?.result.case === "content") for (const t of e.result.value.matches) for (const n of t.matches) n.content && (n.content = "");
}
function yKi(e) {
  if (e.tool.case !== "grepToolCall") return e;
  const t = e.tool.value;
  if (t.result?.result.case !== "success") return e;
  const n = t.result.result.value;
  if (!(Object.values(n.workspaceResults).some(mQd) || mQd(n.activeEditorResult))) return e;
  const r = e.clone(),
    s = r.tool.value;
  if (s.result?.result.case !== "success") return e;
  const o = s.result.result.value;
  for (const a of Object.values(o.workspaceResults)) gQd(a);
  return gQd(o.activeEditorResult), r;
}
function KKv(e) {
  let t = dgo.get(e);
  return t === void 0 && (t = e.toJsonString().length, dgo.set(e, t)), t;
}
function YKv(e) {
  switch (e.tool.case) {
    case "editToolCall":
      {
        if (e.tool.value.result?.result.case === "success") {
          const n = e.clone(),
            i = n.tool.value;
          return i.args && (i.args.streamContent = void 0), i.result?.result.case === "success" && (i.result.result.value.beforeFullFileContent = void 0, i.result.result.value.afterFullFileContent = "", i.result.result.value.diffString = void 0), n;
        }
        return e;
      }
    case "readToolCall":
      {
        const t = e.tool.value;
        if (t.result?.result.case === "success" && t.result.result.value.output.case === "content") {
          const i = e.clone(),
            s = i.tool.value.result.result.value;
          return s.output = {
            case: "content",
            value: ""
          }, i;
        }
        return e;
      }
    case "grepToolCall":
      return yKi(e);
    case "mcpToolCall":
      {
        const t = e.tool.value;
        if (t.result?.result.case === "success") {
          const n = t.result.result.value,
            i = n.structuredContent;
          if (i !== void 0 && KKv(i) > vQd) {
            n.structuredContent = void 0;
            try {
              return e.clone();
            } finally {
              n.structuredContent = i;
            }
          }
        }
        return e;
      }
    case "shellToolCall":
      {
        const t = e.tool.value;
        if (t.result?.result.case === "success" || t.result?.result.case === "failure") {
          const n = t.result.result.value;
          if (n.outputLocation !== void 0 && (n.stdout !== "" || n.stderr !== "" || n.interleavedOutput !== void 0)) {
            const i = e.clone(),
              r = i.tool.value;
            return (r.result?.result.case === "success" || r.result?.result.case === "failure") && (r.result.result.value.stdout = "", r.result.result.value.stderr = "", r.result.result.value.interleavedOutput = void 0), i;
          }
        }
        return e;
      }
    default:
      return e;
  }
}
function fQd(e, t) {
  const n = t?.forStorage ?? !0,
    i = t?.logService,
    r = {
      ...e
    },
    s = r.tool;
  switch (s) {
    case ct.RUN_TERMINAL_COMMAND_V2:
      if (r.additionalData !== void 0) {
        const o = r.additionalData.status;
        if (!(r.additionalData.reviewData?.status === pg.REQUESTED) && (o === "pending" || o === "loading" || o === "running")) {
          const u = r.additionalData.reviewData;
          r.additionalData = {
            ...r.additionalData,
            status: "cancelled",
            ...(u ? {
              reviewData: {
                ...u,
                status: pg.NONE
              }
            } : {})
          };
        }
      }
      break;
    case ct.READ_SEMSEARCH_FILES:
      if (r.result) {
        const o = r.result;
        r.result = new wHt({
          ...o,
          allFiles: [],
          codeResults: n ? uQd(o.codeResults) : o.codeResults
        });
      }
      break;
    case ct.SEMANTIC_SEARCH_FULL:
      if (r.result) {
        const o = r.result;
        r.result = new THt({
          ...o,
          allFiles: [],
          codeResults: n ? uQd(o.codeResults) : o.codeResults
        });
      }
      break;
    case ct.READ_FILE:
      r.result && (r.result = new ADn({
        ...r.result,
        fullFileContents: void 0
      }));
      break;
    case ct.READ_FILE_V2:
      n && r.status === "completed" && r.result && (r.result = new JPe({
        ...r.result,
        contents: void 0
      }));
      break;
    case ct.MCP:
      if (r.additionalData !== void 0) {
        const o = r.additionalData.status;
        if (o === "pending" || o === "loading" || o === "running") {
          const a = r.additionalData.reviewData;
          r.additionalData = {
            ...r.additionalData,
            status: "cancelled",
            ...(a ? {
              reviewData: {
                ...a,
                status: pg.NONE
              }
            } : {})
          };
        }
      }
      break;
    case ct.GET_MCP_TOOLS:
      break;
    case ct.RIPGREP_RAW_SEARCH:
      if (r.result) {
        const o = r.result,
          a = ugo(o, r.params);
        a && (r.result = void 0, r.additionalData = a);
      }
      r.toolCall && (r.toolCall = yKi(r.toolCall));
      break;
    case ct.LIST_DIR_V2:
      if (r.result) {
        const o = r.result,
          a = XKv(o);
        a && (r.result = void 0, r.additionalData = a);
      }
      break;
    case ct.EDIT_FILE:
    case ct.EDIT_FILE_V2:
      {
        const o = r;
        if (o.additionalData !== void 0) {
          const a = o.additionalData.reviewData;
          a?.status === pg.REQUESTED && (o.additionalData = {
            ...o.additionalData,
            reviewData: {
              ...a,
              status: pg.NONE
            }
          });
        }
        break;
      }
    case ct.LIST_DIR:
    case ct.RIPGREP_SEARCH:
    case ct.FILE_SEARCH:
    case ct.DELETE_FILE:
    case ct.REAPPLY:
    case ct.FETCH_RULES:
    case ct.WEB_SEARCH:
    case ct.WEB_FETCH:
    case ct.SEARCH_SYMBOLS:
    case ct.BACKGROUND_COMPOSER_FOLLOWUP:
    case ct.KNOWLEDGE_BASE:
    case ct.FETCH_PULL_REQUEST:
    case ct.DEEP_SEARCH:
    case ct.FIX_LINTS:
    case ct.TASK:
    case ct.AWAIT_TASK:
    case ct.READ_LINTS:
    case ct.CREATE_DIAGRAM:
    case ct.GO_TO_DEFINITION:
    case ct.TODO_READ:
    case ct.TODO_WRITE:
    case ct.GLOB_FILE_SEARCH:
    case ct.CREATE_PLAN:
    case ct.READ_PROJECT:
    case ct.UPDATE_PROJECT:
    case ct.TASK_V2:
    case ct.ASK_QUESTION:
    case ct.SWITCH_MODE:
    case ct.LIST_MCP_RESOURCES:
    case ct.READ_MCP_RESOURCE:
    case ct.CALL_MCP_TOOL:
    case ct.APPLY_AGENT_DIFF:
    case ct.UNSPECIFIED:
    case ct.GENERATE_IMAGE:
    case ct.COMPUTER_USE:
    case ct.WRITE_SHELL_STDIN:
    case ct.RECORD_SCREEN:
    case ct.REPORT_BUGFIX_RESULTS:
    case ct.AI_ATTRIBUTION:
    case ct.MCP_AUTH:
    case ct.CONNECT_SCM:
    case ct.AWAIT:
    case ct.REFLECT:
    case ct.SEND_TO_USER:
      break;
    default:
      throw new Error(`Parsing unknown tool: ${s}`);
  }
  if (n && r.toolCall) try {
    const a = YKv(r.toolCall).toBinary(),
      c = vx(Ai.wrap(a));
    r.toolCallBinary = c, delete r.toolCall;
  } catch (o) {
    i?.warn("Failed to serialize toolCall to binary:", o);
  }
  return r;
}
function ugo(e, t) {
  if (e.result?.case !== "success") return;
  const n = e.result.value,
    i = [];
  let r = 0,
    s = 0;
  for (const [o, a] of Object.entries(n.workspaceResults)) if (a.result?.case === "count") {
    const c = a.result.value;
    r += c.totalFiles, s += c.totalMatches;
    for (const l of c.counts.slice(0, 20 - i.length)) {
      if (i.length >= 20) break;
      i.push({
        uri: l.file,
        matchCount: l.count
      });
    }
  } else if (a.result?.case === "files") {
    const c = a.result.value;
    r += c.totalFiles, s += c.totalFiles;
    for (const l of c.files?.slice(0, 20 - i.length) ?? []) {
      if (i.length >= 20) break;
      i.push({
        uri: l,
        matchCount: 1
      });
    }
    for (const l of c.filesWithMeta?.slice(0, 20 - i.length) ?? []) {
      if (i.length >= 20) break;
      i.push({
        uri: l.file,
        matchCount: 1
      });
    }
  } else if (a.result?.case === "content") {
    const c = a.result.value;
    r += c.matches.length, s += c.totalMatchedLines;
    for (const l of c.matches.slice(0, 20 - i.length)) {
      if (i.length >= 20) break;
      i.push({
        uri: l.file,
        matchCount: l.matches.length
      });
    }
  }
  if (n.activeEditorResult) {
    const o = n.activeEditorResult;
    if (o.result?.case === "count") {
      const a = o.result.value;
      r += a.totalFiles, s += a.totalMatches;
    } else if (o.result?.case === "files") {
      const a = o.result.value;
      r += a.totalFiles, s += a.totalFiles;
    } else if (o.result?.case === "content") {
      const a = o.result.value;
      r += a.matches.length, s += a.totalMatchedLines;
    }
  }
  return {
    isPruned: !0,
    pattern: n.pattern,
    path: n.path || void 0,
    outputMode: n.outputMode,
    totalFiles: r,
    totalMatches: s,
    topFiles: i
  };
}
function XKv(e) {
  const t = e.directoryTreeRoot;
  if (!t) return;
  const n = [];
  let i = 0,
    r = 0;
  function s(c) {
    if (c) {
      i += c.childrenDirs?.length ?? 0, r += c.childrenFiles?.length ?? 0;
      for (const l of c.childrenDirs ?? []) s(l);
    }
  }
  s(t);
  const o = {
      ...t.fullSubtreeExtensionCounts
    },
    a = 100;
  for (const c of t.childrenDirs ?? []) {
    if (n.length >= a) break;
    n.push({
      path: c.absPath,
      isDir: !0,
      numFiles: c.numFiles
    });
  }
  for (const c of t.childrenFiles ?? []) {
    if (n.length >= a) break;
    n.push({
      path: `${t.absPath}/${c.name}`,
      isDir: !1
    });
  }
  return {
    isPruned: !0,
    rootPath: t.absPath,
    totalDirs: i,
    totalFiles: r,
    topEntries: n,
    extensionCounts: o
  };
}
var vQd,
  dgo,
  SKi = W({
    "serializeToolformerBubbleData.js"() {
      "use strict";

      I(), uu(), Su(), QX(), Md(), pDn(), het(), met(), MHs(), ykt(), Fo(), ent(), n7e(), vQd = 256 * 1024, dgo = new WeakMap();
    }
  });
function Zjt(e) {
  return e.lastUpdatedAt ?? e.createdAt ?? 0;
}
function _Qd(e) {
  return e.isArchived === !0;
}
function bQd(e) {
  return e.isArchived === !1;
}
function yQd(e, t) {
  const n = _Qd(e),
    i = _Qd(t);
  if (i && !n && !bQd(e)) return !1;
  if (n && !i && !bQd(t)) return !0;
  const r = Zjt(e),
    s = Zjt(t);
  return r !== s ? r > s : n !== i ? n : !0;
}
var SQd = W({
  "stickyArchiveRowMerge.js"() {
    "use strict";

    I();
  }
});
function hgo(e) {
  if (!e) return null;
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  const n = CQd.safeParse(t);
  return n.success ? n.data : null;
}
function ZKv(e) {
  const t = [];
  for (const n of e.allComposers) {
    const i = TQd.safeParse(n);
    if (!i.success) continue;
    const r = i.data;
    t.push({
      ...n,
      type: "head",
      composerId: r.composerId,
      createdAt: r.createdAt,
      forceMode: r.forceMode ?? "edit"
    });
  }
  return t;
}
function kQd(e, t) {
  return yQd(e, t);
}
function Qjt(...e) {
  const t = new Map(),
    n = i => {
      const r = t.get(i.composerId);
      if (!r) {
        t.set(i.composerId, i);
        return;
      }
      kQd(i, r) && t.set(i.composerId, i);
    };
  for (const i of e) for (const r of i) n(r);
  return Array.from(t.values()).sort((i, r) => Zjt(r) - Zjt(i));
}
function pgo(e, t) {
  return e.filter(n => n.workspaceIdentifier?.id === t.id);
}
function wQd(e, t, n) {
  return e.map(i => {
    const r = i.workspaceIdentifier;
    return {
      ...i,
      workspaceIdentifier: r === void 0 || n(r) ? t : r
    };
  });
}
function QKv(e) {
  return e.isBestOfNSubcomposer ? !1 : !!(typeof e.composerId == "string" && e.composerId.startsWith("task-") || e.subagentInfo?.parentComposerId);
}
function Jjt(e) {
  return {
    pk: e.composerId,
    columns: {
      workspaceId: e.workspaceIdentifier?.id ?? null,
      createdAt: e.createdAt ?? null,
      lastUpdatedAt: e.lastUpdatedAt ?? null,
      isArchived: e.isArchived ? 1 : 0,
      isSubagent: QKv(e) ? 1 : 0,
      recency: e.lastUpdatedAt ?? e.createdAt ?? 0,
      checkpointAt: e.conversationCheckpointLastUpdatedAt ?? null,
      subagentTypeName: e.subagentInfo?.subagentTypeName ?? ""
    },
    value: JSON.stringify(e)
  };
}
function STe(e) {
  const t = [];
  for (const n of e) try {
    t.push(JSON.parse(n));
  } catch {}
  return t;
}