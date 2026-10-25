var nns,
  NKm,
  LKm,
  OKm,
  FKm,
  BKm,
  xTk = L({
    "controlled.ts"() {
      "use strict";

      E(), Ef(), SCe(), PKm(), uTi(), nns = sie("ControlledKvManager"), NKm = 50, LKm = 100, OKm = O4("agent_kv.controlled.get_blob.duration_ms", {
        description: "Duration of ControlledKvManager getBlob operations in milliseconds"
      }), FKm = O4("agent_kv.controlled.set_blob.duration_ms", {
        description: "Duration of ControlledKvManager setBlob operations in milliseconds"
      }), BKm = class {
        constructor(t, e, n, i = {}) {
          this.serverStream = t, this.clientStream = e, this.blobStore = n, this.options = i;
        }
        async run(t) {
          var e = [];
          try {
            const s = wde(e, Oy(t.withName("ControlledKvManager.run"))).ctx,
              o = new Set(),
              a = l => {
                o.add(l), l.finally(() => {
                  o.delete(l);
                });
              };
            try {
              for await (const l of this.serverStream) {
                const c = performance.now(),
                  u = Date.now();
                switch (l.message.case) {
                  case "getBlobArgs":
                    {
                      const d = l.message.value.blobId;
                      a((async () => {
                        const h = MKm(l.spanContext, "ControlledKvManager.getBlob", s);
                        try {
                          await this.options.beforeGetBlob?.(h, d);
                          const p = await this.blobStore.getBlob(h, d);
                          await this.clientStream.write(new ZIn({
                            id: l.id,
                            message: {
                              case: "getBlobResult",
                              value: {
                                blobData: p ? pZa(p) : void 0
                              }
                            }
                          }));
                        } catch (p) {
                          nns.error(h, "Error handling getBlob", p);
                          const f = p instanceof Error ? p.message : String(p);
                          try {
                            await this.clientStream.write(new ZIn({
                              id: l.id,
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
                          } catch (g) {
                            nns.error(h, "Error writing failed getBlobResult", g);
                          }
                        } finally {
                          const p = performance.now() - c;
                          OKm.histogram(h, p), DKm(h, "ControlledKvManager.getBlob", NKm, u, p);
                        }
                      })());
                      break;
                    }
                  case "setBlobArgs":
                    {
                      const d = l.message.value.blobId,
                        h = l.message.value.blobData;
                      a((async () => {
                        const p = MKm(l.spanContext, "ControlledKvManager.setBlob", s);
                        try {
                          await this.blobStore.setBlob(p, d, h), await this.clientStream.write(new ZIn({
                            id: l.id,
                            message: {
                              case: "setBlobResult",
                              value: {
                                error: void 0
                              }
                            }
                          }));
                        } catch (f) {
                          const g = f instanceof Error ? f.message : String(f);
                          try {
                            await this.clientStream.write(new ZIn({
                              id: l.id,
                              message: {
                                case: "setBlobResult",
                                value: {
                                  error: {
                                    message: g
                                  }
                                }
                              }
                            }));
                          } catch (_) {
                            nns.error(p, "Error writing setBlobResult", _);
                          }
                        } finally {
                          const f = performance.now() - c;
                          FKm.histogram(p, f), DKm(p, "ControlledKvManager.setBlob", LKm, u, f);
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
            Yxe(e, n, i);
          }
        }
      };
    }
  }),
  ATk,
  RTk,
  PTk,
  MTk,
  UKm = L({
    "writethrough-middleware.ts"() {
      "use strict";

      E(), Ef(), SCe(), ATk = sie("@anysphere/agent-kv"), RTk = O4("agent_kv.writethrough.get_blob.duration_ms", {
        description: "Duration of WritethroughBlobStore getBlob operations in milliseconds"
      }), PTk = O4("agent_kv.writethrough.set_blob.duration_ms", {
        description: "Duration of WritethroughBlobStore setBlob operations in milliseconds"
      }), MTk = O4("agent_kv.writethrough.flush.duration_ms", {
        description: "Duration of WritethroughBlobStore flush operations in milliseconds"
      });
    }
  }),
  DTk,
  jKm = L({
    "typed-blob-store.ts"() {
      "use strict";

      E(), UKm(), DTk = Symbol.for("anysphere.blobMetadataCallback");
    }
  }),
  NTk,
  LTk,
  OTk,
  FTk,
  BTk,
  UTk = L({
    "reference.ts"() {
      "use strict";

      E(), Ef(), SCe(), wKm(), vKm(), uTi(), cTi(), jKm(), NTk = sie("@anysphere/agent-kv:reference"), LTk = 512 * 1024, OTk = ype("agent_kv.lazy_reference.cache_miss", {
        description: "Number of large or slow LazyReference cache misses that require loading and deserializing a blob",
        labelNames: ["blob_type"]
      }), FTk = O4("agent_kv.lazy_reference.deserialize_bytes", {
        description: "Blob byte size loaded on a large or slow LazyReference deserialize cache miss",
        labelNames: ["blob_type"]
      }), BTk = O4("agent_kv.lazy_reference.deserialize_ms", {
        description: "Time spent deserializing a blob on a large or slow LazyReference cache miss",
        labelNames: ["blob_type"]
      });
    }
  }),
  jTk,
  $Tk,
  HTk,
  WTk,
  GTk,
  qTk,
  zTk = L({
    "retry-blob-store.ts"() {
      "use strict";

      E(), Ef(), SCe(), jTk = sie("RetryBlobStore"), $Tk = ype("agent_kv.retry.retries", {
        description: "Number of RetryBlobStore retry attempts (one per re-issued operation, not counting the first try)",
        labelNames: ["operation", "outcome"]
      }), HTk = O4("agent_kv.retry.get_blob.duration_ms", {
        description: "Duration of RetryBlobStore getBlob operations in milliseconds"
      }), WTk = O4("agent_kv.retry.set_blob.duration_ms", {
        description: "Duration of RetryBlobStore setBlob operations in milliseconds"
      }), GTk = O4("agent_kv.retry.set_blob_locally_only.duration_ms", {
        description: "Duration of RetryBlobStore setBlobLocallyOnly operations in milliseconds"
      }), qTk = O4("agent_kv.retry.flush.duration_ms", {
        description: "Duration of RetryBlobStore flush operations in milliseconds"
      });
    }
  }),
  TE = L({
    "index.ts"() {
      E(), mTk(), vKm(), wKm(), uTi(), ITk(), xTk(), UTk(), zTk(), cTi(), mKm(), jKm(), UKm();
    }
  }),
  fv,
  hPe,
  _zt,
  EA,
  xO,
  OB,
  aie,
  vZa,
  dJ,
  Dqe = L({
    "toolCallHumanReviewTypes.js"() {
      "use strict";

      E(), fv = (t => (t.NONE = "None", t.REQUESTED = "Requested", t.DONE = "Done", t))(fv || {}), hPe = (t => (t.EDIT = "edit", t.TERMINAL = "terminal", t.MCP = "mcp", t.PLAN = "plan", t.WEB_FETCH = "web_fetch", t))(hPe || {}), _zt = (t => (t.USER = "user", t.ALLOWLIST = "allowlist", t.FULL_AUTO = "full_auto", t.NONE = "none", t))(_zt || {}), EA = (t => (t.RUN = "run", t.SKIP = "skip", t.ALLOWLIST_COMMANDS = "allowlistCommands", t.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", t))(EA || {}), xO = (t => (t.RUN = "run", t.SKIP = "skip", t.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", t.ALLOWLIST_TOOL = "allowlistTool", t))(xO || {}), OB = (t => (t.ACCEPT = "accept", t.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", t.SKIP = "skip", t.SWITCH_TO_DEFAULT_AGENT_MODE = "switchToDefaultAgentMode", t.ACCEPT_AND_ALLOW_FOLDER = "acceptAndAllowFolder", t))(OB || {}), aie = (t => (t.NONE = "none", t.APPROVE = "approve", t.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", t.EDIT = "edit", t))(aie || {}), vZa = (t => (t.USER = "user", t.ALLOWLIST = "allowlist", t.FULL_AUTO = "full_auto", t.NONE = "none", t))(vZa || {}), dJ = (t => (t.RUN = "run", t.SKIP = "skip", t.ALLOWLIST_DOMAIN = "allowlistDomain", t))(dJ || {});
    }
  });
function xKA(t) {
  return t;
}
function VTk(t) {
  return t && t.detailedLines.length > 0 ? new VN({
    ...t,
    contents: ""
  }) : t;
}
function KTk(t) {
  return t && !t.contents && t.detailedLines.length > 0 ? new VN({
    ...t,
    contents: t.detailedLines.map(e => e.text).join(`
`)
  }) : t;
}
function $Km(t) {
  return t.map(e => new Z9({
    ...e,
    codeBlock: VTk(e.codeBlock)
  }));
}
function HKm(t) {
  return t.map(e => new Z9({
    ...e,
    codeBlock: KTk(e.codeBlock)
  }));
}
function WKm(t, e) {
  const n = t.tool,
    i = () => {
      switch (n) {
        case St.RUN_TERMINAL_COMMAND_V2:
          return {
            params: t.params ? s6e.fromJsonString(t.params) : void 0,
            result: t.result ? Nte.fromJsonString(t.result) : void 0
          };
        case St.READ_SEMSEARCH_FILES:
          {
            const u = t.result ? ugn.fromJsonString(t.result) : void 0;
            return u && (u.codeResults = HKm(u.codeResults)), {
              params: t.params ? cgn.fromJsonString(t.params) : void 0,
              result: u
            };
          }
        case St.FILE_SEARCH:
          return {
            params: t.params ? Sri.fromJsonString(t.params) : void 0,
            result: t.result ? oCr.fromJsonString(t.result) : void 0
          };
        case St.EDIT_FILE:
          return {
            params: t.params ? bri.fromJsonString(t.params) : void 0,
            result: t.result ? sCr.fromJsonString(t.result) : void 0
          };
        case St.EDIT_FILE_V2:
          return {
            params: t.params ? zde.fromJsonString(t.params) : void 0,
            result: t.result ? U$e.fromJsonString(t.result) : void 0
          };
        case St.LIST_DIR:
          return {
            params: t.params ? kri.fromJsonString(t.params) : void 0,
            result: t.result ? wri.fromJsonString(t.result) : void 0
          };
        case St.READ_FILE:
          return {
            params: t.params ? Cri.fromJsonString(t.params) : void 0,
            result: t.result ? Tri.fromJsonString(t.result) : void 0
          };
        case St.RIPGREP_SEARCH:
          return {
            params: t.params ? Eri.fromJsonString(t.params) : void 0,
            result: t.result ? lCr.fromJsonString(t.result) : void 0
          };
        case St.RIPGREP_RAW_SEARCH:
          return {
            params: t.params ? SBt.fromJsonString(t.params) : void 0,
            result: t.result ? bgn.fromJsonString(t.result) : void 0
          };
        case St.SEMANTIC_SEARCH_FULL:
          {
            const u = t.result ? hgn.fromJsonString(t.result) : void 0;
            return u && (u.codeResults = HKm(u.codeResults)), {
              params: t.params ? dgn.fromJsonString(t.params) : void 0,
              result: u
            };
          }
        case St.DELETE_FILE:
          return {
            params: t.params ? vBt.fromJsonString(t.params) : void 0,
            result: t.result ? _Bt.fromJsonString(t.result) : void 0
          };
        case St.REAPPLY:
          return {
            params: t.params ? vri.fromJsonString(t.params) : void 0,
            result: t.result ? nCr.fromJsonString(t.result) : void 0
          };
        case St.UNSPECIFIED:
          return {
            params: void 0,
            result: void 0
          };
        case St.FETCH_RULES:
          return {
            params: t.params ? _ri.fromJsonString(t.params) : void 0,
            result: t.result ? iCr.fromJsonString(t.result) : void 0
          };
        case St.WEB_SEARCH:
          return {
            params: t.params ? bBt.fromJsonString(t.params) : void 0,
            result: t.result ? yBt.fromJsonString(t.result) : void 0
          };
        case St.WEB_FETCH:
          return {
            params: t.params ? Xbt.fromJsonString(t.params) : void 0,
            result: t.result ? Egn.fromJsonString(t.result) : void 0
          };
        case St.MCP:
          return {
            params: t.params ? mgn.fromJsonString(t.params) : void 0,
            result: t.result ? Pri.fromJsonString(t.result) : void 0
          };
        case St.GET_MCP_TOOLS:
          return {
            params: t.params ? vgn.fromJsonString(t.params) : void 0,
            result: t.result ? Lri.fromJsonString(t.result) : void 0
          };
        case St.SEARCH_SYMBOLS:
          return {
            params: t.params ? Ori.fromJsonString(t.params) : void 0,
            result: t.result ? bCr.fromJsonString(t.result) : void 0
          };
        case St.BACKGROUND_COMPOSER_FOLLOWUP:
          return {
            params: t.params ? Fri.fromJsonString(t.params) : void 0,
            result: t.result ? yCr.fromJsonString(t.result) : void 0
          };
        case St.KNOWLEDGE_BASE:
          return {
            params: t.params ? Bri.fromJsonString(t.params) : void 0,
            result: t.result ? SCr.fromJsonString(t.result) : void 0
          };
        case St.FETCH_PULL_REQUEST:
          return {
            params: t.params ? Uri.fromJsonString(t.params) : void 0,
            result: t.result ? kCr.fromJsonString(t.result) : void 0
          };
        case St.DEEP_SEARCH:
          return {
            params: t.params ? jri.fromJsonString(t.params) : void 0,
            result: t.result ? CCr.fromJsonString(t.result) : void 0
          };
        case St.FIX_LINTS:
          return {
            params: t.params ? Hri.fromJsonString(t.params) : void 0,
            result: t.result ? ECr.fromJsonString(t.result) : void 0
          };
        case St.READ_LINTS:
          return {
            params: t.params ? _gn.fromJsonString(t.params) : void 0,
            result: t.result ? Wri.fromJsonString(t.result) : void 0
          };
        case St.CREATE_DIAGRAM:
          return {
            params: t.params ? $ri.fromJsonString(t.params) : void 0,
            result: t.result ? TCr.fromJsonString(t.result) : void 0
          };
        case St.GO_TO_DEFINITION:
          return {
            params: t.params ? pgn.fromJsonString(t.params) : void 0,
            result: t.result ? xri.fromJsonString(t.result) : void 0
          };
        case St.TASK:
        case St.AWAIT_TASK:
          return {
            params: void 0,
            result: void 0
          };
        case St.TODO_READ:
          return {
            params: t.params ? Qri.fromJsonString(t.params) : void 0,
            result: t.result ? MCr.fromJsonString(t.result) : void 0
          };
        case St.TODO_WRITE:
          return {
            params: t.params ? kBt.fromJsonString(t.params) : void 0,
            result: t.result ? Ptt.fromJsonString(t.result) : void 0
          };
        case St.LIST_DIR_V2:
          return {
            params: t.params ? Sgn.fromJsonString(t.params) : void 0,
            result: t.result ? kgn.fromJsonString(t.result) : void 0
          };
        case St.READ_FILE_V2:
          return {
            params: t.params ? wBt.fromJsonString(t.params) : void 0,
            result: t.result ? j$e.fromJsonString(t.result) : void 0
          };
        case St.GLOB_FILE_SEARCH:
          return {
            params: t.params ? wgn.fromJsonString(t.params) : void 0,
            result: t.result ? Zri.fromJsonString(t.result) : void 0
          };
        case St.LIST_MCP_RESOURCES:
          return {
            params: t.params ? fgn.fromJsonString(t.params) : void 0,
            result: t.result ? Mri.fromJsonString(t.result) : void 0
          };
        case St.READ_MCP_RESOURCE:
          return {
            params: t.params ? ggn.fromJsonString(t.params) : void 0,
            result: t.result ? Dri.fromJsonString(t.result) : void 0
          };
        case St.CREATE_PLAN:
          return {
            params: t.params ? Kbt.fromJsonString(t.params) : void 0,
            result: t.result ? CBt.fromJsonString(t.result) : void 0
          };
        case St.READ_PROJECT:
          return {
            params: t.params ? Jri.fromJsonString(t.params) : void 0,
            result: t.result ? OCr.fromJsonString(t.result) : void 0
          };
        case St.UPDATE_PROJECT:
          return {
            params: t.params ? esi.fromJsonString(t.params) : void 0,
            result: t.result ? FCr.fromJsonString(t.result) : void 0
          };
        case St.TASK_V2:
          return {
            params: t.params ? Att.fromJsonString(t.params) : void 0,
            result: t.result ? Rtt.fromJsonString(t.result) : void 0
          };
        case St.CALL_MCP_TOOL:
          return {
            params: t.params ? Nri.fromJsonString(t.params) : void 0,
            result: t.result ? _Cr.fromJsonString(t.result) : void 0
          };
        case St.APPLY_AGENT_DIFF:
          return {
            params: t.params ? lgn.fromJsonString(t.params) : void 0,
            result: t.result ? lri.fromJsonString(t.result) : void 0
          };
        case St.ASK_QUESTION:
          return {
            params: t.params ? BAe.fromJsonString(t.params) : void 0,
            result: t.result ? Vde.fromJsonString(t.result) : void 0
          };
        case St.SWITCH_MODE:
          return {
            params: t.params ? Ybt.fromJsonString(t.params) : void 0,
            result: t.result ? Cgn.fromJsonString(t.result) : void 0
          };
        case St.GENERATE_IMAGE:
          return {
            params: t.params ? tgn.fromJsonString(t.params) : void 0,
            result: t.result ? Itt.fromJsonString(t.result) : void 0
          };
        case St.COMPUTER_USE:
          return {
            params: t.params ? TBt.fromJsonString(t.params) : void 0,
            result: t.result ? Tgn.fromJsonString(t.result) : void 0
          };
        case St.WRITE_SHELL_STDIN:
          return {
            params: t.params ? Ett.fromJsonString(t.params) : void 0,
            result: t.result ? hBt.fromJsonString(t.result) : void 0
          };
        case St.RECORD_SCREEN:
          return {
            params: t.params ? Gbt.fromJsonString(t.params) : void 0,
            result: t.result ? egn.fromJsonString(t.result) : void 0
          };
        case St.REPORT_BUGFIX_RESULTS:
          return {
            params: t.params ? Ign.fromJsonString(t.params) : void 0,
            result: t.result ? $Cr.fromJsonString(t.result) : void 0
          };
        case St.AI_ATTRIBUTION:
          return {
            params: t.params ? K9o.fromJsonString(t.params) : void 0,
            result: t.result ? $wr.fromJsonString(t.result) : void 0
          };
        case St.MCP_AUTH:
          return {
            params: t.params ? Qbt.fromJsonString(t.params) : void 0,
            result: t.result ? Sve.fromJsonString(t.result) : void 0
          };
        case St.CONNECT_SCM:
          return {
            params: t.params ? EBt.fromJsonString(t.params) : void 0,
            result: t.result ? isi.fromJsonString(t.result) : void 0
          };
        case St.AWAIT:
          return {
            params: void 0,
            result: void 0
          };
        case St.REFLECT:
          return {
            params: void 0,
            result: void 0
          };
        case St.SEND_TO_USER:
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
        return e?.warn("[composer] Failed to decode persisted tool params/result; preserving bubble identity", n, t.toolCallId, u), {
          params: void 0,
          result: void 0
        };
      }
    })();
  let o;
  if (t.toolCallBinary) try {
    const u = P3(t.toolCallBinary);
    o = Xm.fromBinary(u.buffer);
  } catch (u) {
    e?.warn("Failed to deserialize toolCall from binary:", u);
  }
  const {
      toolCallBinary: a,
      ...l
    } = t,
    c = {
      ...l,
      params: r,
      result: s,
      error: t.error ? yve.fromJsonString(t.error) : void 0,
      toolCall: o
    };
  if (n === St.TASK_V2 && c.additionalData) {
    const u = c.additionalData;
    if (u.composerData) {
      const d = typeof u.composerData == "string" ? YEk(u.composerData) : kns(u.composerData);
      if (d.conversationMap) {
        const h = {};
        for (const [p, f] of Object.entries(d.conversationMap)) {
          const g = typeof f == "string" ? JSON.parse(f) : f;
          h[p] = Sns(g, e);
        }
        d.conversationMap = h;
      }
      u.composerData = d;
    }
  }
  return c;
}
function GKm(t, e) {
  t.status === "loading" && (t.status = "cancelled");
  const n = VKm(t, {
    forStorage: !1,
    logService: e
  });
  return t.params = n.params, t.result = n.result, t.additionalData = n.additionalData, t.toolCall = n.toolCall, t;
}
function qKm(t) {
  if (t?.result.case !== "content") return !1;
  for (const e of t.result.value.matches) for (const n of e.matches) if (n.content) return !0;
  return !1;
}
function zKm(t) {
  if (t?.result.case === "content") for (const e of t.result.value.matches) for (const n of e.matches) n.content && (n.content = "");
}
function ins(t) {
  if (t.tool.case !== "grepToolCall") return t;
  const e = t.tool.value;
  if (e.result?.result.case !== "success") return t;
  const n = e.result.result.value;
  if (!(Object.values(n.workspaceResults).some(qKm) || qKm(n.activeEditorResult))) return t;
  const r = t.clone(),
    s = r.tool.value;
  if (s.result?.result.case !== "success") return t;
  const o = s.result.result.value;
  for (const a of Object.values(o.workspaceResults)) zKm(a);
  return zKm(o.activeEditorResult), r;
}
function YTk(t) {
  let e = bZa.get(t);
  return e === void 0 && (e = t.toJsonString().length, bZa.set(t, e)), e;
}
function XTk(t) {
  switch (t.tool.case) {
    case "editToolCall":
      {
        if (t.tool.value.result?.result.case === "success") {
          const n = t.clone(),
            i = n.tool.value;
          return i.args && (i.args.streamContent = void 0), i.result?.result.case === "success" && (i.result.result.value.beforeFullFileContent = void 0, i.result.result.value.afterFullFileContent = "", i.result.result.value.diffString = void 0), n;
        }
        return t;
      }
    case "readToolCall":
      {
        const e = t.tool.value;
        if (e.result?.result.case === "success" && e.result.result.value.output.case === "content") {
          const i = t.clone(),
            s = i.tool.value.result.result.value;
          return s.output = {
            case: "content",
            value: ""
          }, i;
        }
        return t;
      }
    case "grepToolCall":
      return ins(t);
    case "mcpToolCall":
      {
        const e = t.tool.value;
        if (e.result?.result.case === "success") {
          const n = e.result.result.value,
            i = n.structuredContent;
          if (i !== void 0 && YTk(i) > KKm) {
            n.structuredContent = void 0;
            try {
              return t.clone();
            } finally {
              n.structuredContent = i;
            }
          }
        }
        return t;
      }
    case "shellToolCall":
      {
        const e = t.tool.value;
        if (e.result?.result.case === "success" || e.result?.result.case === "failure") {
          const n = e.result.result.value;
          if (n.outputLocation !== void 0 && (n.stdout !== "" || n.stderr !== "" || n.interleavedOutput !== void 0)) {
            const i = t.clone(),
              r = i.tool.value;
            return (r.result?.result.case === "success" || r.result?.result.case === "failure") && (r.result.result.value.stdout = "", r.result.result.value.stderr = "", r.result.result.value.interleavedOutput = void 0), i;
          }
        }
        return t;
      }
    default:
      return t;
  }
}
function VKm(t, e) {
  const n = e?.forStorage ?? !0,
    i = e?.logService,
    r = {
      ...t
    },
    s = r.tool;
  switch (s) {
    case St.RUN_TERMINAL_COMMAND_V2:
      if (r.additionalData !== void 0) {
        const o = r.additionalData.status;
        if (!(r.additionalData.reviewData?.status === fv.REQUESTED) && (o === "pending" || o === "loading" || o === "running")) {
          const u = r.additionalData.reviewData;
          r.additionalData = {
            ...r.additionalData,
            status: "cancelled",
            ...(u ? {
              reviewData: {
                ...u,
                status: fv.NONE
              }
            } : {})
          };
        }
      }
      break;
    case St.READ_SEMSEARCH_FILES:
      if (r.result) {
        const o = r.result;
        r.result = new ugn({
          ...o,
          allFiles: [],
          codeResults: n ? $Km(o.codeResults) : o.codeResults
        });
      }
      break;
    case St.SEMANTIC_SEARCH_FULL:
      if (r.result) {
        const o = r.result;
        r.result = new hgn({
          ...o,
          allFiles: [],
          codeResults: n ? $Km(o.codeResults) : o.codeResults
        });
      }
      break;
    case St.READ_FILE:
      r.result && (r.result = new Tri({
        ...r.result,
        fullFileContents: void 0
      }));
      break;
    case St.READ_FILE_V2:
      n && r.status === "completed" && r.result && (r.result = new j$e({
        ...r.result,
        contents: void 0
      }));
      break;
    case St.MCP:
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
                status: fv.NONE
              }
            } : {})
          };
        }
      }
      break;
    case St.GET_MCP_TOOLS:
      break;
    case St.RIPGREP_RAW_SEARCH:
      if (r.result) {
        const o = r.result,
          a = _Za(o, r.params);
        a && (r.result = void 0, r.additionalData = a);
      }
      r.toolCall && (r.toolCall = ins(r.toolCall));
      break;
    case St.LIST_DIR_V2:
      if (r.result) {
        const o = r.result,
          a = QTk(o);
        a && (r.result = void 0, r.additionalData = a);
      }
      break;
    case St.EDIT_FILE:
    case St.EDIT_FILE_V2:
      {
        const o = r;
        if (o.additionalData !== void 0) {
          const a = o.additionalData.reviewData;
          a?.status === fv.REQUESTED && (o.additionalData = {
            ...o.additionalData,
            reviewData: {
              ...a,
              status: fv.NONE
            }
          });
        }
        break;
      }
    case St.LIST_DIR:
    case St.RIPGREP_SEARCH:
    case St.FILE_SEARCH:
    case St.DELETE_FILE:
    case St.REAPPLY:
    case St.FETCH_RULES:
    case St.WEB_SEARCH:
    case St.WEB_FETCH:
    case St.SEARCH_SYMBOLS:
    case St.BACKGROUND_COMPOSER_FOLLOWUP:
    case St.KNOWLEDGE_BASE:
    case St.FETCH_PULL_REQUEST:
    case St.DEEP_SEARCH:
    case St.FIX_LINTS:
    case St.TASK:
    case St.AWAIT_TASK:
    case St.READ_LINTS:
    case St.CREATE_DIAGRAM:
    case St.GO_TO_DEFINITION:
    case St.TODO_READ:
    case St.TODO_WRITE:
    case St.GLOB_FILE_SEARCH:
    case St.CREATE_PLAN:
    case St.READ_PROJECT:
    case St.UPDATE_PROJECT:
    case St.TASK_V2:
    case St.ASK_QUESTION:
    case St.SWITCH_MODE:
    case St.LIST_MCP_RESOURCES:
    case St.READ_MCP_RESOURCE:
    case St.CALL_MCP_TOOL:
    case St.APPLY_AGENT_DIFF:
    case St.UNSPECIFIED:
    case St.GENERATE_IMAGE:
    case St.COMPUTER_USE:
    case St.WRITE_SHELL_STDIN:
    case St.RECORD_SCREEN:
    case St.REPORT_BUGFIX_RESULTS:
    case St.AI_ATTRIBUTION:
    case St.MCP_AUTH:
    case St.CONNECT_SCM:
    case St.AWAIT:
    case St.REFLECT:
    case St.SEND_TO_USER:
      break;
    default:
      throw new Error(`Parsing unknown tool: ${s}`);
  }
  if (n && r.toolCall) try {
    const a = XTk(r.toolCall).toBinary(),
      l = e2(Ar.wrap(a));
    r.toolCallBinary = l, delete r.toolCall;
  } catch (o) {
    i?.warn("Failed to serialize toolCall to binary:", o);
  }
  return r;
}
function _Za(t, e) {
  if (t.result?.case !== "success") return;
  const n = t.result.value,
    i = [];
  let r = 0,
    s = 0;
  for (const [o, a] of Object.entries(n.workspaceResults)) if (a.result?.case === "count") {
    const l = a.result.value;
    r += l.totalFiles, s += l.totalMatches;
    for (const c of l.counts.slice(0, 20 - i.length)) {
      if (i.length >= 20) break;
      i.push({
        uri: c.file,
        matchCount: c.count
      });
    }
  } else if (a.result?.case === "files") {
    const l = a.result.value;
    r += l.totalFiles, s += l.totalFiles;
    for (const c of l.files?.slice(0, 20 - i.length) ?? []) {
      if (i.length >= 20) break;
      i.push({
        uri: c,
        matchCount: 1
      });
    }
    for (const c of l.filesWithMeta?.slice(0, 20 - i.length) ?? []) {
      if (i.length >= 20) break;
      i.push({
        uri: c.file,
        matchCount: 1
      });
    }
  } else if (a.result?.case === "content") {
    const l = a.result.value;
    r += l.matches.length, s += l.totalMatchedLines;
    for (const c of l.matches.slice(0, 20 - i.length)) {
      if (i.length >= 20) break;
      i.push({
        uri: c.file,
        matchCount: c.matches.length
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
function QTk(t) {
  const e = t.directoryTreeRoot;
  if (!e) return;
  const n = [];
  let i = 0,
    r = 0;
  function s(l) {
    if (l) {
      i += l.childrenDirs?.length ?? 0, r += l.childrenFiles?.length ?? 0;
      for (const c of l.childrenDirs ?? []) s(c);
    }
  }
  s(e);
  const o = {
      ...e.fullSubtreeExtensionCounts
    },
    a = 100;
  for (const l of e.childrenDirs ?? []) {
    if (n.length >= a) break;
    n.push({
      path: l.absPath,
      isDir: !0,
      numFiles: l.numFiles
    });
  }
  for (const l of e.childrenFiles ?? []) {
    if (n.length >= a) break;
    n.push({
      path: `${e.absPath}/${l.name}`,
      isDir: !1
    });
  }
  return {
    isPruned: !0,
    rootPath: e.absPath,
    totalDirs: i,
    totalFiles: r,
    topEntries: n,
    extensionCounts: o
  };
}
var KKm,
  bZa,
  rns = L({
    "serializeToolformerBubbleData.js"() {
      "use strict";

      E(), Lu(), qu(), Vse(), Su(), cri(), Wbt(), qbt(), Y9o(), pBt(), za(), mTt(), Dqe(), KKm = 256 * 1024, bZa = new WeakMap();
    }
  });
function JIn(t) {
  return t.lastUpdatedAt ?? t.createdAt ?? 0;
}
function YKm(t) {
  return t.isArchived === !0;
}
function XKm(t) {
  return t.isArchived === !1;
}
function QKm(t, e) {
  const n = YKm(t),
    i = YKm(e);
  if (i && !n && !XKm(t)) return !1;
  if (n && !i && !XKm(e)) return !0;
  const r = JIn(t),
    s = JIn(e);
  return r !== s ? r > s : n !== i ? n : !0;
}
var ZKm = L({
  "stickyArchiveRowMerge.js"() {
    "use strict";

    E();
  }
});
function yZa(t) {
  if (!t) return null;
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return null;
  }
  const n = tYm.safeParse(e);
  return n.success ? n.data : null;
}
function ZTk(t) {
  const e = [];
  for (const n of t.allComposers) {
    const i = nYm.safeParse(n);
    if (!i.success) continue;
    const r = i.data;
    e.push({
      ...n,
      type: "head",
      composerId: r.composerId,
      createdAt: r.createdAt,
      forceMode: r.forceMode ?? "edit"
    });
  }
  return e;
}
function JKm(t, e) {
  return QKm(t, e);
}
function exn(...t) {
  const e = new Map(),
    n = i => {
      const r = e.get(i.composerId);
      if (!r) {
        e.set(i.composerId, i);
        return;
      }
      JKm(i, r) && e.set(i.composerId, i);
    };
  for (const i of t) for (const r of i) n(r);
  return Array.from(e.values()).sort((i, r) => JIn(r) - JIn(i));
}
function SZa(t, e) {
  return t.filter(n => n.workspaceIdentifier?.id === e.id);
}
function eYm(t, e, n) {
  return t.map(i => {
    const r = i.workspaceIdentifier;
    return {
      ...i,
      workspaceIdentifier: r === void 0 || n(r) ? e : r
    };
  });
}
function JTk(t) {
  return t.isBestOfNSubcomposer ? !1 : !!(typeof t.composerId == "string" && t.composerId.startsWith("task-") || t.subagentInfo?.parentComposerId);
}
function txn(t) {
  return {
    pk: t.composerId,
    columns: {
      workspaceId: t.workspaceIdentifier?.id ?? null,
      createdAt: t.createdAt ?? null,
      lastUpdatedAt: t.lastUpdatedAt ?? null,
      isArchived: t.isArchived ? 1 : 0,
      isSubagent: JTk(t) ? 1 : 0,
      recency: t.lastUpdatedAt ?? t.createdAt ?? 0,
      checkpointAt: t.conversationCheckpointLastUpdatedAt ?? null,
      subagentTypeName: t.subagentInfo?.subagentTypeName ?? ""
    },
    value: JSON.stringify(t)
  };
}
function pbe(t) {
  const e = [];
  for (const n of t) try {
    e.push(JSON.parse(n));
  } catch {}
  return e;
}