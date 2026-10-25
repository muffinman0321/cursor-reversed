const ct = Ce(K, e => new N(e, Oe("fetchArgs"), Be("fetchResult")), (e, t) => {
          t.register(new P(e, qe("fetchArgs"), De("fetchResult")));
        }),
        lt = Ce(Q, e => new N(e, Oe("gitDiffRequest"), Be("gitDiffResponse")), (e, t) => {
          t.register(new P(e, qe("gitDiffRequest"), De("gitDiffResponse")));
        }),
        ut = Ce(X, e => new N(e, Oe("grepArgs"), Be("grepResult")), (e, t) => {
          t.register(new P(e, qe("grepArgs"), De("grepResult")));
        });
      var dt = r(91022),
        pt = r(70355);
      const mt = Ce(Z, e => new N(e, Oe("executeHookArgs"), Be("executeHookResult")), (e, t) => {
        t.register(new P(e, qe("executeHookArgs"), De("executeHookResult")));
      });
      class ht {
        constructor(e) {
          this.hookExecutor = e;
        }
        hasFailClosedHooksForStep(e, t) {
          return this.hookExecutor.hasFailClosedHooksForStep?.(e, t) ?? !1;
        }
        async execute(e, t) {
          const r = t.request;
          if (!r) return new g.S1({
            response: void 0
          });
          switch (r.request.case) {
            case "preCompact":
              {
                const e = r.request.value,
                  t = {
                    conversation_id: e.conversationId ?? "",
                    generation_id: e.generationId ?? "",
                    model: e.model ?? "",
                    ...(0, dt.U4)(e),
                    trigger: "manual" === e.trigger ? "manual" : "auto",
                    context_usage_percent: e.contextUsagePercent,
                    context_tokens: Number(e.contextTokens),
                    context_window_size: Number(e.contextWindowSize),
                    message_count: e.messageCount,
                    messages_to_compact: e.messagesToCompact,
                    is_first_compaction: e.isFirstCompaction
                  },
                  n = await this.hookExecutor.executeHookForStep(dt._E.preCompact, t);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "preCompact",
                      value: new pt.$_({
                        userMessage: n?.user_message
                      })
                    }
                  })
                });
              }
            case "subagentStart":
              {
                const e = r.request.value,
                  t = {
                    conversation_id: e.conversationId ?? "",
                    generation_id: e.generationId ?? "",
                    model: e.model ?? "",
                    ...(0, dt.U4)(e),
                    subagent_id: e.subagentId,
                    subagent_type: e.subagentType,
                    task: e.task,
                    parent_conversation_id: e.parentConversationId,
                    tool_call_id: e.toolCallId,
                    subagent_model: e.subagentModel,
                    is_parallel_worker: e.isParallelWorker,
                    git_branch: e.gitBranch
                  },
                  n = await this.hookExecutor.executeHookForStep(dt._E.subagentStart, t);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "subagentStart",
                      value: new pt.W0({
                        permission: n?.permission,
                        userMessage: n?.user_message,
                        additionalContext: n?.additional_context
                      })
                    }
                  })
                });
              }
            case "subagentStop":
              {
                const e = r.request.value,
                  t = {
                    conversation_id: e.conversationId ?? "",
                    generation_id: e.generationId ?? "",
                    model: e.model ?? "",
                    ...(0, dt.U4)(e),
                    subagent_id: e.subagentId,
                    subagent_type: e.subagentType,
                    status: e.status,
                    duration_ms: Number(e.durationMs),
                    summary: e.summary,
                    parent_conversation_id: e.parentConversationId,
                    message_count: e.messageCount,
                    tool_call_count: e.toolCallCount,
                    error_message: e.errorMessage,
                    modified_files: e.modifiedFiles,
                    git_branch: e.gitBranch,
                    loop_count: e.loopCount ?? 0,
                    task: e.task,
                    description: e.description,
                    ...(e.childConversationId ? {
                      child_conversation_id: e.childConversationId
                    } : {})
                  },
                  n = await this.hookExecutor.executeHookForStep(dt._E.subagentStop, t);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "subagentStop",
                      value: new pt.AH({
                        followupMessage: n?.followup_message,
                        additionalContext: n?.additional_context
                      })
                    }
                  })
                });
              }
            case "beforeSubmitPrompt":
              {
                const e = r.request.value,
                  t = await this.hookExecutor.executeHookForStep(dt._E.beforeSubmitPrompt, {
                    conversation_id: e.conversationId ?? "",
                    generation_id: e.generationId ?? "",
                    model: e.model ?? "",
                    ...(0, dt.U4)(e),
                    prompt: e.prompt,
                    attachments: (n = e.attachments, n.flatMap(e => "file" === e.type || "rule" === e.type ? [{
                      type: e.type,
                      file_path: e.filePath
                    }] : [])),
                    composer_mode: e.composerMode
                  });
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "beforeSubmitPrompt",
                      value: new pt.u1({
                        continue: t?.continue,
                        userMessage: t?.user_message,
                        additionalContext: t?.additional_context
                      })
                    }
                  })
                });
              }
            case "afterAgentResponse":
              {
                const e = r.request.value;
                return await this.hookExecutor.executeHookForStep(dt._E.afterAgentResponse, {
                  conversation_id: e.conversationId ?? "",
                  generation_id: e.generationId ?? "",
                  model: e.model ?? "",
                  ...(0, dt.U4)(e),
                  text: e.text,
                  input_tokens: void 0 !== e.inputTokens ? Number(e.inputTokens) : void 0,
                  output_tokens: void 0 !== e.outputTokens ? Number(e.outputTokens) : void 0,
                  cache_read_tokens: void 0 !== e.cacheReadTokens ? Number(e.cacheReadTokens) : void 0,
                  cache_write_tokens: void 0 !== e.cacheWriteTokens ? Number(e.cacheWriteTokens) : void 0
                }), new g.S1({
                  response: new g.w5({
                    response: {
                      case: "afterAgentResponse",
                      value: new pt.FW()
                    }
                  })
                });
              }
            case "afterAgentThought":
              {
                const e = r.request.value;
                return await this.hookExecutor.executeHookForStep(dt._E.afterAgentThought, {
                  conversation_id: e.conversationId ?? "",
                  generation_id: e.generationId ?? "",
                  model: e.model ?? "",
                  ...(0, dt.U4)(e),
                  text: e.text,
                  duration_ms: void 0 !== e.durationMs ? Number(e.durationMs) : void 0
                }), new g.S1({
                  response: new g.w5({
                    response: {
                      case: "afterAgentThought",
                      value: new pt.H()
                    }
                  })
                });
              }
            case "stop":
              {
                const e = r.request.value,
                  t = await this.hookExecutor.executeHookForStep(dt._E.stop, {
                    conversation_id: e.conversationId ?? "",
                    generation_id: e.generationId ?? "",
                    model: e.model ?? "",
                    ...(0, dt.U4)(e),
                    status: e.status,
                    loop_count: e.loopCount,
                    input_tokens: void 0 !== e.inputTokens ? Number(e.inputTokens) : void 0,
                    output_tokens: void 0 !== e.outputTokens ? Number(e.outputTokens) : void 0,
                    cache_read_tokens: void 0 !== e.cacheReadTokens ? Number(e.cacheReadTokens) : void 0,
                    cache_write_tokens: void 0 !== e.cacheWriteTokens ? Number(e.cacheWriteTokens) : void 0
                  });
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "stop",
                      value: new pt.rT({
                        followupMessage: t?.followup_message
                      })
                    }
                  })
                });
              }
            case "preToolUse":
              {
                const e = r.request.value,
                  t = e.toolInput ? e.toolInput.toJson() : {},
                  n = {
                    conversation_id: e.conversationId ?? "",
                    generation_id: e.generationId ?? "",
                    model: e.model ?? "",
                    ...(0, dt.U4)(e),
                    ...(e.parentToolCallId ? {
                      parent_tool_call_id: e.parentToolCallId
                    } : {}),
                    tool_name: e.toolName,
                    tool_input: t,
                    tool_use_id: e.toolUseId,
                    cwd: e.cwd
                  },
                  s = await this.hookExecutor.executeHookForStep(dt._E.preToolUse, n);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "preToolUse",
                      value: new pt.Wn({
                        permission: s?.permission,
                        userMessage: s?.user_message,
                        agentMessage: s?.agent_message,
                        updatedInput: s?.updated_input ? JSON.stringify(s.updated_input) : void 0,
                        additionalContext: s?.additional_context
                      })
                    }
                  })
                });
              }
            case "postToolUse":
              {
                const e = r.request.value,
                  t = e.toolInput ? e.toolInput.toJson() : {},
                  n = {
                    conversation_id: e.conversationId ?? "",
                    generation_id: e.generationId ?? "",
                    model: e.model ?? "",
                    ...(0, dt.U4)(e),
                    ...(e.parentToolCallId ? {
                      parent_tool_call_id: e.parentToolCallId
                    } : {}),
                    tool_name: e.toolName,
                    tool_input: t,
                    tool_output: e.toolOutput,
                    duration: Number(e.durationMs),
                    tool_use_id: e.toolUseId,
                    cwd: e.cwd
                  },
                  s = await this.hookExecutor.executeHookForStep(dt._E.postToolUse, n);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "postToolUse",
                      value: new pt.uB({
                        additionalContext: s?.additional_context
                      })
                    }
                  })
                });
              }
            case "postToolUseFailure":
              {
                const e = r.request.value,
                  t = e.toolInput ? e.toolInput.toJson() : {},
                  n = {
                    conversation_id: e.conversationId ?? "",
                    generation_id: e.generationId ?? "",
                    model: e.model ?? "",
                    ...(0, dt.U4)(e),
                    ...(e.parentToolCallId ? {
                      parent_tool_call_id: e.parentToolCallId
                    } : {}),
                    tool_name: e.toolName,
                    tool_input: t,
                    error_message: e.errorMessage,
                    failure_type: e.failureType,
                    duration: Number(e.durationMs),
                    tool_use_id: e.toolUseId,
                    is_interrupt: e.isInterrupt
                  },
                  s = await this.hookExecutor.executeHookForStep(dt._E.postToolUseFailure, n);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "postToolUseFailure",
                      value: new pt.U1({
                        additionalContext: s?.additional_context
                      })
                    }
                  })
                });
              }
            default:
              return new g.S1({
                response: void 0
              });
          }
          var n;
        }
      }
      (0, at.cF)(Symbol("execHookConversationId"), void 0), (0, at.cF)(Symbol("execHookGenerationId"), void 0), (0, at.cF)(Symbol("execHookModel"), void 0);
      const ft = (0, at.cF)(Symbol("execHookWorkspaceRoots"), void 0),
        gt = Ce(te, e => new N(e, Oe("lsArgs"), Be("lsResult")), (e, t) => {
          t.register(new P(e, qe("lsArgs"), De("lsResult")));
        }),
        yt = "cursor-ide-browser",
        wt = "cursor-dev-control",
        vt = "custom-user-tools",
        _t = new Set(["cursor-app-control", "cursor-backend-control", "cursor-browser-extension", yt, wt, vt, "fsd", "cursor-subscriptions", "cursor-cloud", "suggestions", "Cursor Slack Tools", "Cursor Automation Tools"]);
      function bt(e) {
        return !_t.has(e);
      }
      const St = new Set([wt, yt]);
      function kt(e) {
        if (void 0 !== e && 0 !== Object.keys(e).length) try {
          return JSON.stringify(e);
        } catch {
          return;
        }
      }
      function xt(e) {
        return {
          name: e.toolName,
          description: e.description,
          arguments: e.inputSchema,
          outputSchema: e.outputSchema,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId
        };
      }
      function Et(e) {
        if (void 0 !== e) try {
          return JSON.parse(e);
        } catch {
          return;
        }
      }
      function It(e) {
        return Et(e.inputSchemaJson) ?? e.inputSchema?.toJson();
      }
      function Tt(e) {
        if ("object" != typeof e || null === e) return !1;
        const t = e;
        return "function" == typeof t.getSnapshot && "function" == typeof t.getAllSnapshots && "function" == typeof t.onDidChange;
      }
      var Ct;
      function Pt(e) {
        return void 0 === e || void 0 === e.serverIdentifiers;
      }
      function At(...e) {
        const [t, r] = e;
        return e.length < 2 ? t : Pt(r) ? {
          serverIdentifiers: void 0,
          reason: t?.reason ?? r?.reason
        } : void 0 === t ? r : Pt(t) ? {
          serverIdentifiers: void 0,
          reason: t.reason ?? r?.reason
        } : {
          serverIdentifiers: [...new Set([...(t.serverIdentifiers ?? []), ...(r?.serverIdentifiers ?? [])])],
          reason: t.reason ?? r?.reason
        };
      }
      function Rt(e) {
        if ("object" != typeof e || null === e) return !1;
        const t = e;
        return ["getTools", "getToolSet", "getClients", "getClient", "getInstructions", "getToolsForServers"].every(e => "function" == typeof t[e]);
      }
      function Mt(e) {
        return Rt(e) && "function" == typeof e.onDidChange;
      }
      function Jt(e) {
        switch (e) {
          case "needsAuth":
            return "This MCP server requires authentication before its tools can be used.";
          case "error":
            return "This MCP server failed during live tool discovery. Its tools are unavailable until the connection is fixed.";
          case "loading":
            return "This MCP server is still loading; tools may not be available yet.";
          default:
            return;
        }
      }
      function Ot(e) {
        switch (e.kind) {
          case "ready":
            return "connected";
          case "requires_authentication":
            return "needsAuth";
          case "error":
            return "error";
          default:
            return "loading";
        }
      }
      !function (e) {
        e.Snapshots = "cursor_mcp_lease_snapshot_store", e.Status = "cursor_mcp_lease_server_status", e.Settings = "cursor_mcp_lease_settings", e.Providers = "cursor_mcp_lease_providers", e.Unknown = "cursor_mcp_lease_unknown";
      }(Ct || (Ct = {}));
      const Bt = Ce(ne, e => new N(e, Oe("mcpArgs"), Be("mcpResult")), (e, t) => {
          t.register(new P(e, qe("mcpArgs"), De("mcpResult")));
        }),
        Dt = Ce(ee, e => new N(e, Oe("listMcpResourcesExecArgs"), Be("listMcpResourcesExecResult")), (e, t) => {
          t.register(new P(e, qe("listMcpResourcesExecArgs"), De("listMcpResourcesExecResult")));
        }),
        qt = Ce(he, e => new N(e, Oe("readMcpResourceExecArgs"), Be("readMcpResourceExecResult")), (e, t) => {
          t.register(new P(e, qe("readMcpResourceExecArgs"), De("readMcpResourceExecResult")));
        }),
        Nt = Ce(se, e => new N(e, Oe("mcpStateExecArgs"), Be("mcpStateExecResult")), (e, t) => {
          t.register(new P(e, qe("mcpStateExecArgs"), De("mcpStateExecResult")));
        });
      var Ft = r(88107);
      const Ut = Ce(re, e => new N(e, Oe("mcpAllowlistPrecheckArgs"), Be("mcpAllowlistPrecheckResult")), (e, t) => {
        t.register(new P(e, qe("mcpAllowlistPrecheckArgs"), De("mcpAllowlistPrecheckResult")));
      });
      function Lt(e) {
        try {
          const t = JSON.parse(e);
          return "string" == typeof t.name && t.name.length > 0 ? t.name : "string" == typeof t.toolName && t.toolName.length > 0 ? t.toolName : void 0;
        } catch {
          return;
        }
      }
      var $t = r(20941),
        jt = r(11197),
        Gt = r(88623),
        zt = r(90066),
        Wt = r(65716),
        Ht = r(13342);
      const Kt = new TextEncoder();
      async function Vt(e) {
        const t = Kt.encode(e),
          r = await crypto.subtle.digest("SHA-256", t);
        return {
          sha256: [...new Uint8Array(r)].map(e => e.toString(16).padStart(2, "0")).join(""),
          bytes: t.byteLength
        };
      }
      class Yt {
        constructor(e) {
          this.inner = e;
        }
        async execute(e, t, r) {
          if (!0 !== t.digestOnly) return this.inner.execute(e, t, r);
          const n = new Gt.a2({
            ...t,
            digestOnly: void 0
          });
          return async function (e) {
            if ("success" !== e.result.case) return e;
            const t = e.result.value;
            if ("content" !== t.output.case) return e;
            const {
              sha256: r,
              bytes: n
            } = await Vt(t.output.value);
            return new Gt.sV({
              result: {
                case: "success",
                value: new Gt.mE({
                  ...t,
                  output: {
                    case: void 0
                  },
                  outputBlobId: void 0,
                  sha256: r,
                  sizeBytes: BigInt(n)
                })
              }
            });
          }(await this.inner.execute(e, n, r));
        }
      }
      const Qt = Ce(me, e => new N(e, Oe("readArgs"), Be("readResult")), (e, t) => {
          t.register(new P(e, qe("readArgs"), De("readResult")));
        }),
        Xt = Ce(ge, e => new N(e, Oe("redactedReadArgs"), Be("redactedReadResult")), (e, t) => {
          t.register(new P(e, qe("redactedReadArgs"), De("redactedReadResult")));
        }),
        Zt = "$file:",
        er = $t.p;
      function tr(e) {
        if ("string" != typeof e || !e.startsWith(Zt)) return;
        const t = e.slice(6);
        return (0, zt.Z1)(t) ? t : void 0;
      }
      function rr(e) {
        const t = new Set(),
          r = e => {
            const n = tr(e);
            void 0 !== n ? t.add(n) : Array.isArray(e) ? e.forEach(r) : null !== e && "object" == typeof e && Object.values(e).forEach(r);
          };
        return r(e), [...t];
      }
      const nr = (0, f.Pu)("mcp.symbolic_args.expansion", {
          description: "Outcome of late-binding $file:/abs/path MCP argument expansion at the executor boundary",
          labelNames: ["route", "outcome"]
        }),
        sr = (0, f.v5)("mcp.symbolic_args.bytes", {
          description: "Total bytes substituted into one MCP tool call by $file:/abs/path arguments",
          labelNames: ["route"]
        }),
        or = (0, f.Pu)("mcp.symbolic_args.describe", {
          description: "Per-file $file:/abs/path describe reads: `vm_digest` when the read executor hashed the file where it lives, `outdated_executor` when it returned the text instead (it predates $file: expansion, so the call is refused)",
          labelNames: ["source"]
        }),
        ir = (0, f.v5)("mcp.symbolic_args.paths", {
          description: "Number of distinct $file:/abs/path arguments expanded in one MCP tool call",
          labelNames: ["route"]
        });
      function ar(e, t, r) {
        return {
          kind: e,
          message: `Could not resolve the symbolic argument "${Zt}${t}": ${r} A string argument of the form "${Zt}/absolute/path" is replaced with that file's contents before the tool runs; pass the literal text instead if you did not intend that.`
        };
      }
      class cr extends Error {
        constructor(e) {
          super(e.message), this.failure = e;
        }
      }
      async function lr(e, t, r, n, s, {
        maxFileBytes: o = er,
        maxTotalBytes: i = 16777216
      }) {
        if (t.length > 4) throw new cr(ar("too_many", t[4] ?? "", `at most 4 symbolic arguments may be used in one call (${t.length} given). Split the call or pass paths to tools that accept them.`));
        const a = r();
        if (void 0 === a) throw new cr(ar("no_read_executor", t[0] ?? "", "this environment cannot read files on behalf of a tool call."));
        const c = await (0, Wt.xb)(t, t => async function (e, t, r, n, s, o) {
          const i = await t.execute(e, new Gt.a2({
            path: r,
            toolCallId: n,
            ...(o ? {
              digestOnly: !0
            } : {})
          }));
          switch (i.result.case) {
            case "success":
              {
                const t = i.result.value,
                  n = o && void 0 !== t.sha256 && void 0 !== t.sizeBytes ? {
                    sha256: t.sha256,
                    bytes: Number(t.sizeBytes)
                  } : void 0;
                if (void 0 === n && "content" !== t.output.case) throw new cr(ar("not_text", r, "the file is not a text file."));
                if (o && (or.increment(e, 1, {
                  source: void 0 !== n ? "vm_digest" : "outdated_executor"
                }), void 0 === n)) throw new cr(ar("outdated_executor", r, "the computer that would run this tool has an older tool runner that cannot substitute files. Read the file and pass its contents instead."));
                const a = "content" === t.output.case ? t.output.value : void 0,
                  {
                    sha256: c,
                    bytes: l
                  } = n ?? (await Vt(a ?? ""));
                if (t.truncated || l > s) throw new cr(ar("too_large", r, `the file is too large to inline (${Number(t.fileSize) || l} bytes; at most ${s} bytes per file may be substituted). Pass the path to a tool that accepts one, or read a range of it.`));
                return {
                  content: a,
                  bytes: l,
                  sha256: c
                };
              }
            case "fileNotFound":
              throw new cr(ar("not_found", r, "the file does not exist."));
            case "permissionDenied":
              throw new cr(ar("permission_denied", r, "reading it was not permitted."));
            case "rejected":
              throw new cr(ar("rejected", r, `${i.result.value.reason || "the read was rejected"}. Only files the Read tool can read without approval can be substituted; read it with Read instead.`));
            case "invalidFile":
              throw new cr(ar("not_text", r, "the file cannot be read as text."));
            case "error":
              throw new cr(ar("read_error", r, i.result.value.error));
            default:
              throw new cr(ar("read_error", r, "the read returned no result."));
          }
        }(e, a, t, n, o, s), {
          max: 4
        });
        let l = 0;
        for (const [e, r] of c) if (l += r.bytes, l > i) throw new cr(ar("over_budget", e, `together the ${t.length} symbolic arguments exceed the ${i} bytes that may be substituted per call. Pass paths to tools that accept them instead.`));
        return c;
      }
      function ur(e, t) {
        return e instanceof cr ? e.failure : ar("read_error", t, e instanceof Error ? e.message : String(e));
      }
      async function dr(e, {
        paths: t,
        getReadExecutor: r,
        toolCallId: n,
        ...s
      }) {
        const o = [...new Set(t)];
        try {
          const t = await lr(e, o, r, n, !0, s);
          return nr.increment(e, 1, {
            route: "review",
            outcome: "described"
          }), {
            kind: "described",
            descriptors: o.map(e => {
              const r = t.get(e);
              return new jt.n({
                path: e,
                sha256: r?.sha256 ?? "",
                sizeBytes: BigInt(r?.bytes ?? 0)
              });
            })
          };
        } catch (t) {
          const r = ur(t, o[0] ?? "");
          return nr.increment(e, 1, {
            route: "review",
            outcome: r.kind
          }), {
            kind: "failed",
            failure: r
          };
        }
      }
      async function pr(e, t, {
        route: r,
        getReadExecutor: n,
        ...s
      }) {
        if (0 === t.symbolicPathArguments.length) return {
          kind: "none"
        };
        const o = new Map(t.symbolicPathArguments.map(e => [e.path, e])),
          i = [...o.keys()],
          a = t => (nr.increment(e, 1, {
            route: r,
            outcome: t.kind
          }), {
            kind: "failed",
            failure: t,
            result: new jt.iz({
              result: {
                case: "error",
                value: new jt.Nh({
                  error: t.message
                })
              }
            })
          });
        let c;
        try {
          c = await lr(e, i, n, t.toolCallId, !1, s);
        } catch (e) {
          return a(ur(e, i[0] ?? ""));
        }
        let l = 0;
        for (const [e, t] of c) {
          l += t.bytes;
          const r = o.get(e);
          if (r?.sha256 !== t.sha256) return a(ar("content_changed", e, `the file changed after the call was reviewed (${r?.sizeBytes ?? 0} bytes then, ${t.bytes} bytes now), so its new contents were not sent. Re-run the call to review the current contents.`));
        }
        const u = new Map([...c].map(([e, t]) => [e, t.content ?? ""])),
          d = function (e, t) {
            const r = e => {
              const n = tr(e);
              return void 0 !== n ? t.get(n) ?? e : Array.isArray(e) ? e.map(r) : null !== e && "object" == typeof e ? Object.fromEntries(Object.entries(e).map(([e, t]) => [e, r(t)])) : e;
            };
            return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, r(t)]));
          }(Object.fromEntries(Object.entries(t.args).map(([e, t]) => [e, t.toJson()])), u),
          p = t.clone();
        return p.args = Object.fromEntries(Object.entries(d).map(([e, t]) => [e, Ht.Value.fromJson(t)])), p.symbolicPathArguments = [], p.argumentsRepaired = !1, nr.increment(e, 1, {
          route: r,
          outcome: "expanded"
        }), sr.record(e, l, {
          route: r
        }), ir.record(e, i.length, {
          route: r
        }), {
          kind: "expanded",
          expansion: {
            args: p,
            files: [...c].map(([e, t]) => ({
              path: e,
              bytes: t.bytes
            })),
            paths: i.length,
            bytes: l
          }
        };
      }
      const mr = /\b413\b|payload too large|request entity too large|body.*too large|too large.*body|ECONNRESET|EPIPE|socket hang up|max(?:imum)? (?:body|payload|request|content) (?:size|length)/i;
      function hr(e, t, r, n) {
        return mr.test(t) ? (nr.increment(e, 1, {
          route: n,
          outcome: "server_rejected_body"
        }), `${t}\n\nThe request carried ${r.bytes} bytes of file contents substituted from ${r.paths} "${Zt}/abs/path" argument(s), and the server appears to have rejected the request body as too large. Do not retry the same call: pass a smaller file or a range of it, or use a tool that accepts a path or upload instead.`) : t;
      }
      function fr(e) {
        return e.files.map(e => `"${Zt}${e.path}" was replaced with the contents of ${e.path} (${e.bytes} bytes) before the call.`).join("\n");
      }
      class gr {
        constructor(e, t) {
          this.inner = e, this.getReadExecutor = t;
        }
        isBackendRouted(e) {
          return this.inner.isBackendRouted?.(e) ?? !1;
        }
        async execute(e, t, r) {
          if (0 === t.symbolicPathArguments.length) return this.inner.execute(e, t, r);
          const n = await pr(e, t, {
            route: "local",
            getReadExecutor: this.getReadExecutor
          });
          if ("none" === n.kind) return this.inner.execute(e, t, r);
          if ("failed" === n.kind) return n.result;
          let s;
          try {
            s = await this.inner.execute(e, n.expansion.args, r);
          } catch (t) {
            throw t instanceof Error && (t.message = hr(e, t.message, n.expansion, "local")), t;
          }
          return function (e, t, r, n) {
            const s = t.clone();
            return "success" === s.result.case ? s.result.value.content.push(new jt._Z({
              content: {
                case: "text",
                value: new jt.zN({
                  text: fr(r)
                })
              }
            })) : "error" === s.result.case && (s.result.value.error = hr(e, s.result.value.error, r, n)), s;
          }(e, s, n.expansion, "local");
        }
      }
      const yr = Ce(oe, e => new N(e, Oe("miniSweAgentBashArgs"), Be("miniSweAgentBashResult")), (e, t) => {
          t.register(new P(e, qe("miniSweAgentBashArgs"), De("miniSweAgentBashResult")));
        }),
        wr = Ce(ie, e => new N(e, Oe("piBashArgs"), Be("piBashResult")), (e, t) => {
          t.register(new P(e, qe("piBashArgs"), De("piBashResult")));
        }),
        vr = Ce(ae, e => new N(e, Oe("piEditArgs"), Be("piEditResult")), (e, t) => {
          t.register(new P(e, qe("piEditArgs"), De("piEditResult")));
        }),
        _r = Ce(ce, e => new N(e, Oe("piFindArgs"), Be("piFindResult")), (e, t) => {
          t.register(new P(e, qe("piFindArgs"), De("piFindResult")));
        }),
        br = Ce(le, e => new N(e, Oe("piGrepArgs"), Be("piGrepResult")), (e, t) => {
          t.register(new P(e, qe("piGrepArgs"), De("piGrepResult")));
        }),
        Sr = Ce(ue, e => new N(e, Oe("piLsArgs"), Be("piLsResult")), (e, t) => {
          t.register(new P(e, qe("piLsArgs"), De("piLsResult")));
        }),
        kr = Ce(de, e => new N(e, Oe("piReadArgs"), Be("piReadResult")), (e, t) => {
          t.register(new P(e, qe("piReadArgs"), De("piReadResult")));
        }),
        xr = Ce(pe, e => new N(e, Oe("piWriteArgs"), Be("piWriteResult")), (e, t) => {
          t.register(new P(e, qe("piWriteArgs"), De("piWriteResult")));
        });
      var Er = r(44498),
        Ir = r(19260),
        Tr = r(62671),
        Cr = r(19950);
      const Pr = Ce(ve, e => new N(e, Oe("shellArgs"), Be("shellResult")), (e, t) => {
          t.register(new P(e, qe("shellArgs"), De("shellResult")));
        }),
        Ar = Ce(_e, e => new F(e, Oe("shellStreamArgs"), Be("shellStream")), (e, t) => {
          t.register(new A(e, qe("shellStreamArgs"), De("shellStream")));
        }),
        Rr = Ce(Ie, e => new N(e, Oe("writeArgs"), Be("writeResult")), (e, t) => {
          t.register(new P(e, qe("writeArgs"), De("writeResult")));
        });
      function Mr(e, t) {
        return new Tr.jn({
          command: t.command ?? "",
          workingDirectory: t.workingDirectory ?? "",
          error: e,
          isReadonly: !0
        });
      }
      function Jr(e) {
        return {
          execute: async (t, r) => new Tr.W4({
            result: {
              case: "permissionDenied",
              value: Mr(e, r)
            }
          })
        };
      }
      function Or(e) {
        return {
          async *execute(t, r) {
            yield new Tr.FI({
              event: {
                case: "permissionDenied",
                value: Mr(e, r)
              }
            });
          }
        };
      }
      function Br(e) {
        return {
          execute: async (t, r) => new Er.Lt({
            result: {
              case: "permissionDenied",
              value: Mr(e, r)
            }
          })
        };
      }
      function Dr(e) {
        return {
          execute: async (t, r) => new Cr.v3({
            result: {
              case: "permissionDenied",
              value: new Cr.U7({
                path: r.path,
                error: e,
                isReadonly: !0
              })
            }
          })
        };
      }
      function qr(e) {
        return {
          execute: async (t, r) => new Ir.Pi({
            result: {
              case: "permissionDenied",
              value: new Ir.QG({
                path: r.path,
                clientVisibleError: e,
                isReadonly: !0
              })
            }
          })
        };
      }
      function Nr(e) {
        return {
          execute: async (t, r) => new jt.iz({
            result: {
              case: "permissionDenied",
              value: new jt.HQ({
                error: `${e} Tool: ${r.name}`,
                isReadonly: !0
              })
            }
          })
        };
      }
      function Fr(e) {
        return {
          execute: async (t, r) => new Er.nt({
            result: {
              case: "error",
              value: new Er.Gv({
                error: e
              })
            }
          })
        };
      }
      function Ur(e) {
        const t = [[Rr, Dr(e.errorMessage)], [ot, qr(e.errorMessage)], [Bt, Nr(e.errorMessage)]];
        return e.wrapShell && t.push([Pr, Jr(e.errorMessage)], [Ar, Or(e.errorMessage)], [We, Br(e.errorMessage)]), e.includeWriteBackgroundShellStdin && t.push([He, Fr(e.errorMessage)]), t;
      }
      function Lr(e, t) {
        return new Me(e, Ur({
          errorMessage: "This operation is not allowed in readonly mode. The subagent was launched with readonly: true, which restricts write operations.",
          wrapShell: t,
          includeWriteBackgroundShellStdin: !1
        }));
      }
      function $r(e) {
        return new Je(e, Ur({
          errorMessage: "This operation is not allowed in readonly mode. The subagent was launched with readonly: true, which restricts shell, write, delete, and MCP operations.",
          wrapShell: !0,
          includeWriteBackgroundShellStdin: !0
        }));
      }