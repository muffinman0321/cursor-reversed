const it = Te(G, e => new N(e, qe("computerUseArgs"), Oe("computerUseResult")), (e, t) => {
          t.register(new P(e, Ne("computerUseArgs"), De("computerUseResult")));
        }),
        at = Te(z, e => new N(e, qe("conversationSearchArgs"), Oe("conversationSearchResult")), (e, t) => {
          t.register(new P(e, Ne("conversationSearchArgs"), De("conversationSearchResult")));
        }),
        ct = Te(H, e => new N(e, qe("deleteArgs"), Oe("deleteResult")), (e, t) => {
          t.register(new P(e, Ne("deleteArgs"), De("deleteResult")));
        }),
        lt = Te(W, e => new N(e, qe("diagnosticsArgs"), Oe("diagnosticsResult")), (e, t) => {
          t.register(new P(e, Ne("diagnosticsArgs"), De("diagnosticsResult")));
        });
      var ut = r(33002);
      (0, ut.cF)(Symbol("execConversationId"), void 0), (0, ut.cF)(Symbol("execRequestId"), void 0), (0, ut.cF)(Symbol("execBrowserOperationSource"), void 0);
      const dt = Te(K, e => new N(e, qe("fetchArgs"), Oe("fetchResult")), (e, t) => {
          t.register(new P(e, Ne("fetchArgs"), De("fetchResult")));
        }),
        pt = Te(Z, e => new N(e, qe("gitDiffRequest"), Oe("gitDiffResponse")), (e, t) => {
          t.register(new P(e, Ne("gitDiffRequest"), De("gitDiffResponse")));
        }),
        mt = Te(Q, e => new N(e, qe("grepArgs"), Oe("grepResult")), (e, t) => {
          t.register(new P(e, Ne("grepArgs"), De("grepResult")));
        });
      var ht = r(91022),
        ft = r(70355);
      const gt = Te(X, e => new N(e, qe("executeHookArgs"), Oe("executeHookResult")), (e, t) => {
        t.register(new P(e, Ne("executeHookArgs"), De("executeHookResult")));
      });
      class yt {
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
                    ...(0, ht.U4)(e),
                    trigger: "manual" === e.trigger ? "manual" : "auto",
                    context_usage_percent: e.contextUsagePercent,
                    context_tokens: Number(e.contextTokens),
                    context_window_size: Number(e.contextWindowSize),
                    message_count: e.messageCount,
                    messages_to_compact: e.messagesToCompact,
                    is_first_compaction: e.isFirstCompaction
                  },
                  n = await this.hookExecutor.executeHookForStep(ht._E.preCompact, t);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "preCompact",
                      value: new ft.$_({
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
                    ...(0, ht.U4)(e),
                    subagent_id: e.subagentId,
                    subagent_type: e.subagentType,
                    task: e.task,
                    parent_conversation_id: e.parentConversationId,
                    tool_call_id: e.toolCallId,
                    subagent_model: e.subagentModel,
                    is_parallel_worker: e.isParallelWorker,
                    git_branch: e.gitBranch
                  },
                  n = await this.hookExecutor.executeHookForStep(ht._E.subagentStart, t);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "subagentStart",
                      value: new ft.W0({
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
                    ...(0, ht.U4)(e),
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
                  n = await this.hookExecutor.executeHookForStep(ht._E.subagentStop, t);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "subagentStop",
                      value: new ft.AH({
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
                  t = await this.hookExecutor.executeHookForStep(ht._E.beforeSubmitPrompt, {
                    conversation_id: e.conversationId ?? "",
                    generation_id: e.generationId ?? "",
                    model: e.model ?? "",
                    ...(0, ht.U4)(e),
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
                      value: new ft.u1({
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
                return await this.hookExecutor.executeHookForStep(ht._E.afterAgentResponse, {
                  conversation_id: e.conversationId ?? "",
                  generation_id: e.generationId ?? "",
                  model: e.model ?? "",
                  ...(0, ht.U4)(e),
                  text: e.text,
                  input_tokens: void 0 !== e.inputTokens ? Number(e.inputTokens) : void 0,
                  output_tokens: void 0 !== e.outputTokens ? Number(e.outputTokens) : void 0,
                  cache_read_tokens: void 0 !== e.cacheReadTokens ? Number(e.cacheReadTokens) : void 0,
                  cache_write_tokens: void 0 !== e.cacheWriteTokens ? Number(e.cacheWriteTokens) : void 0
                }), new g.S1({
                  response: new g.w5({
                    response: {
                      case: "afterAgentResponse",
                      value: new ft.FW()
                    }
                  })
                });
              }
            case "afterAgentThought":
              {
                const e = r.request.value;
                return await this.hookExecutor.executeHookForStep(ht._E.afterAgentThought, {
                  conversation_id: e.conversationId ?? "",
                  generation_id: e.generationId ?? "",
                  model: e.model ?? "",
                  ...(0, ht.U4)(e),
                  text: e.text,
                  duration_ms: void 0 !== e.durationMs ? Number(e.durationMs) : void 0
                }), new g.S1({
                  response: new g.w5({
                    response: {
                      case: "afterAgentThought",
                      value: new ft.H()
                    }
                  })
                });
              }
            case "stop":
              {
                const e = r.request.value,
                  t = await this.hookExecutor.executeHookForStep(ht._E.stop, {
                    conversation_id: e.conversationId ?? "",
                    generation_id: e.generationId ?? "",
                    model: e.model ?? "",
                    ...(0, ht.U4)(e),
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
                      value: new ft.rT({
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
                    ...(0, ht.U4)(e),
                    ...(e.parentToolCallId ? {
                      parent_tool_call_id: e.parentToolCallId
                    } : {}),
                    tool_name: e.toolName,
                    tool_input: t,
                    tool_use_id: e.toolUseId,
                    cwd: e.cwd
                  },
                  s = await this.hookExecutor.executeHookForStep(ht._E.preToolUse, n);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "preToolUse",
                      value: new ft.Wn({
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
                    ...(0, ht.U4)(e),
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
                  s = await this.hookExecutor.executeHookForStep(ht._E.postToolUse, n);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "postToolUse",
                      value: new ft.uB({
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
                    ...(0, ht.U4)(e),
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
                  s = await this.hookExecutor.executeHookForStep(ht._E.postToolUseFailure, n);
                return new g.S1({
                  response: new g.w5({
                    response: {
                      case: "postToolUseFailure",
                      value: new ft.U1({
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
      (0, ut.cF)(Symbol("execHookConversationId"), void 0), (0, ut.cF)(Symbol("execHookGenerationId"), void 0), (0, ut.cF)(Symbol("execHookModel"), void 0);
      const wt = (0, ut.cF)(Symbol("execHookWorkspaceRoots"), void 0),
        vt = Te(te, e => new N(e, qe("lsArgs"), Oe("lsResult")), (e, t) => {
          t.register(new P(e, Ne("lsArgs"), De("lsResult")));
        }),
        _t = "cursor-ide-browser",
        bt = "cursor-dev-control",
        St = "custom-user-tools",
        kt = new Set(["cursor-app-control", "cursor-backend-control", "cursor-browser-extension", _t, bt, St, "fsd", "cursor-subscriptions", "cursor-cloud", "suggestions", "Cursor Slack Tools", "Cursor Automation Tools"]);
      function It(e) {
        return !kt.has(e);
      }
      const xt = new Set([bt, _t]);
      function Et(e) {
        if (void 0 !== e && 0 !== Object.keys(e).length) try {
          return JSON.stringify(e);
        } catch {
          return;
        }
      }
      function Ct(e) {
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
      function Tt(e) {
        if (void 0 !== e) try {
          return JSON.parse(e);
        } catch {
          return;
        }
      }
      function Pt(e) {
        return Tt(e);
      }
      function At(e) {
        return Tt(e.inputSchemaJson) ?? e.inputSchema?.toJson();
      }
      function Jt(e) {
        if ("object" != typeof e || null === e) return !1;
        const t = e;
        return "function" == typeof t.getSnapshot && "function" == typeof t.getAllSnapshots && "function" == typeof t.onDidChange;
      }
      var Rt;
      function Bt(e) {
        return void 0 === e || void 0 === e.serverIdentifiers;
      }
      function Mt(...e) {
        const [t, r] = e;
        return e.length < 2 ? t : Bt(r) ? {
          serverIdentifiers: void 0,
          reason: t?.reason ?? r?.reason
        } : void 0 === t ? r : Bt(t) ? {
          serverIdentifiers: void 0,
          reason: t.reason ?? r?.reason
        } : {
          serverIdentifiers: [...new Set([...(t.serverIdentifiers ?? []), ...(r?.serverIdentifiers ?? [])])],
          reason: t.reason ?? r?.reason
        };
      }
      function qt(e) {
        return function (e) {
          if ("object" != typeof e || null === e) return !1;
          const t = e;
          return ["getTools", "getToolSet", "getClients", "getClient", "getInstructions", "getToolsForServers"].every(e => "function" == typeof t[e]);
        }(e) && "function" == typeof e.onDidChange;
      }
      function Ot(e) {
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
      function Dt(e) {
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
      }(Rt || (Rt = {}));
      const Nt = Te(ne, e => new N(e, qe("mcpArgs"), Oe("mcpResult")), (e, t) => {
          t.register(new P(e, Ne("mcpArgs"), De("mcpResult")));
        }),
        Ut = Te(ee, e => new N(e, qe("listMcpResourcesExecArgs"), Oe("listMcpResourcesExecResult")), (e, t) => {
          t.register(new P(e, Ne("listMcpResourcesExecArgs"), De("listMcpResourcesExecResult")));
        }),
        Ft = Te(he, e => new N(e, qe("readMcpResourceExecArgs"), Oe("readMcpResourceExecResult")), (e, t) => {
          t.register(new P(e, Ne("readMcpResourceExecArgs"), De("readMcpResourceExecResult")));
        }),
        $t = Te(se, e => new N(e, qe("mcpStateExecArgs"), Oe("mcpStateExecResult")), (e, t) => {
          t.register(new P(e, Ne("mcpStateExecArgs"), De("mcpStateExecResult")));
        });
      var Lt = r(88107);
      const jt = Te(re, e => new N(e, qe("mcpAllowlistPrecheckArgs"), Oe("mcpAllowlistPrecheckResult")), (e, t) => {
        t.register(new P(e, Ne("mcpAllowlistPrecheckArgs"), De("mcpAllowlistPrecheckResult")));
      });
      function Gt(e) {
        try {
          const t = JSON.parse(e);
          return "string" == typeof t.name && t.name.length > 0 ? t.name : "string" == typeof t.toolName && t.toolName.length > 0 ? t.toolName : void 0;
        } catch {
          return;
        }
      }
      var zt = r(20941),
        Ht = r(11197),
        Wt = r(88623),
        Kt = r(90066),
        Vt = r(65716),
        Yt = r(13342);
      const Zt = new TextEncoder();
      async function Qt(e) {
        const t = Zt.encode(e),
          r = await crypto.subtle.digest("SHA-256", t);
        return {
          sha256: [...new Uint8Array(r)].map(e => e.toString(16).padStart(2, "0")).join(""),
          bytes: t.byteLength
        };
      }
      class Xt {
        constructor(e) {
          this.inner = e;
        }
        async execute(e, t, r) {
          if (!0 !== t.digestOnly) return this.inner.execute(e, t, r);
          const n = new Wt.a2({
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
            } = await Qt(t.output.value);
            return new Wt.sV({
              result: {
                case: "success",
                value: new Wt.mE({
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
      const er = Te(me, e => new N(e, qe("readArgs"), Oe("readResult")), (e, t) => {
          t.register(new P(e, Ne("readArgs"), De("readResult")));
        }),
        tr = Te(ge, e => new N(e, qe("redactedReadArgs"), Oe("redactedReadResult")), (e, t) => {
          t.register(new P(e, Ne("redactedReadArgs"), De("redactedReadResult")));
        }),
        rr = "$file:",
        nr = zt.p;
      function sr(e) {
        if ("string" != typeof e || !e.startsWith(rr)) return;
        const t = e.slice(6);
        return (0, Kt.Z1)(t) ? t : void 0;
      }
      function or(e) {
        const t = new Set(),
          r = e => {
            const n = sr(e);
            void 0 !== n ? t.add(n) : Array.isArray(e) ? e.forEach(r) : null !== e && "object" == typeof e && Object.values(e).forEach(r);
          };
        return r(e), [...t];
      }
      const ir = (0, f.Pu)("mcp.symbolic_args.expansion", {
          description: "Outcome of late-binding $file:/abs/path MCP argument expansion at the executor boundary",
          labelNames: ["route", "outcome"]
        }),
        ar = (0, f.v5)("mcp.symbolic_args.bytes", {
          description: "Total bytes substituted into one MCP tool call by $file:/abs/path arguments",
          labelNames: ["route"]
        }),
        cr = (0, f.Pu)("mcp.symbolic_args.describe", {
          description: "Per-file $file:/abs/path describe reads: `vm_digest` when the read executor hashed the file where it lives, `outdated_executor` when it returned the text instead (it predates $file: expansion, so the call is refused)",
          labelNames: ["source"]
        }),
        lr = (0, f.v5)("mcp.symbolic_args.paths", {
          description: "Number of distinct $file:/abs/path arguments expanded in one MCP tool call",
          labelNames: ["route"]
        });
      function ur(e, t, r) {
        return {
          kind: e,
          message: `Could not resolve the symbolic argument "${rr}${t}": ${r} A string argument of the form "${rr}/absolute/path" is replaced with that file's contents before the tool runs; pass the literal text instead if you did not intend that.`
        };
      }
      class dr extends Error {
        constructor(e) {
          super(e.message), this.failure = e;
        }
      }
      async function pr(e, t, r, n, s, {
        maxFileBytes: o = nr,
        maxTotalBytes: i = 16777216
      }) {
        if (t.length > 4) throw new dr(ur("too_many", t[4] ?? "", `at most 4 symbolic arguments may be used in one call (${t.length} given). Split the call or pass paths to tools that accept them.`));
        const a = r();
        if (void 0 === a) throw new dr(ur("no_read_executor", t[0] ?? "", "this environment cannot read files on behalf of a tool call."));
        const c = await (0, Vt.xb)(t, t => async function (e, t, r, n, s, o) {
          const i = await t.execute(e, new Wt.a2({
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
                if (void 0 === n && "content" !== t.output.case) throw new dr(ur("not_text", r, "the file is not a text file."));
                if (o && (cr.increment(e, 1, {
                  source: void 0 !== n ? "vm_digest" : "outdated_executor"
                }), void 0 === n)) throw new dr(ur("outdated_executor", r, "the computer that would run this tool has an older tool runner that cannot substitute files. Read the file and pass its contents instead."));
                const a = "content" === t.output.case ? t.output.value : void 0,
                  {
                    sha256: c,
                    bytes: l
                  } = n ?? (await Qt(a ?? ""));
                if (t.truncated || l > s) throw new dr(ur("too_large", r, `the file is too large to inline (${Number(t.fileSize) || l} bytes; at most ${s} bytes per file may be substituted). Pass the path to a tool that accepts one, or read a range of it.`));
                return {
                  content: a,
                  bytes: l,
                  sha256: c
                };
              }
            case "fileNotFound":
              throw new dr(ur("not_found", r, "the file does not exist."));
            case "permissionDenied":
              throw new dr(ur("permission_denied", r, "reading it was not permitted."));
            case "rejected":
              throw new dr(ur("rejected", r, `${i.result.value.reason || "the read was rejected"}. Only files the Read tool can read without approval can be substituted; read it with Read instead.`));
            case "invalidFile":
              throw new dr(ur("not_text", r, "the file cannot be read as text."));
            case "error":
              throw new dr(ur("read_error", r, i.result.value.error));
            default:
              throw new dr(ur("read_error", r, "the read returned no result."));
          }
        }(e, a, t, n, o, s), {
          max: 4
        });
        let l = 0;
        for (const [e, r] of c) if (l += r.bytes, l > i) throw new dr(ur("over_budget", e, `together the ${t.length} symbolic arguments exceed the ${i} bytes that may be substituted per call. Pass paths to tools that accept them instead.`));
        return c;
      }
      function mr(e, t) {
        return e instanceof dr ? e.failure : ur("read_error", t, e instanceof Error ? e.message : String(e));
      }
      async function hr(e, {
        paths: t,
        getReadExecutor: r,
        toolCallId: n,
        ...s
      }) {
        const o = [...new Set(t)];
        try {
          const t = await pr(e, o, r, n, !0, s);
          return ir.increment(e, 1, {
            route: "review",
            outcome: "described"
          }), {
            kind: "described",
            descriptors: o.map(e => {
              const r = t.get(e);
              return new Ht.n({
                path: e,
                sha256: r?.sha256 ?? "",
                sizeBytes: BigInt(r?.bytes ?? 0)
              });
            })
          };
        } catch (t) {
          const r = mr(t, o[0] ?? "");
          return ir.increment(e, 1, {
            route: "review",
            outcome: r.kind
          }), {
            kind: "failed",
            failure: r
          };
        }
      }
      async function fr(e, t, {
        route: r,
        getReadExecutor: n,
        ...s
      }) {
        if (0 === t.symbolicPathArguments.length) return {
          kind: "none"
        };
        const o = new Map(t.symbolicPathArguments.map(e => [e.path, e])),
          i = [...o.keys()],
          a = t => (ir.increment(e, 1, {
            route: r,
            outcome: t.kind
          }), {
            kind: "failed",
            failure: t,
            result: new Ht.iz({
              result: {
                case: "error",
                value: new Ht.Nh({
                  error: t.message
                })
              }
            })
          });
        let c;
        try {
          c = await pr(e, i, n, t.toolCallId, !1, s);
        } catch (e) {
          return a(mr(e, i[0] ?? ""));
        }
        let l = 0;
        for (const [e, t] of c) {
          l += t.bytes;
          const r = o.get(e);
          if (r?.sha256 !== t.sha256) return a(ur("content_changed", e, `the file changed after the call was reviewed (${r?.sizeBytes ?? 0} bytes then, ${t.bytes} bytes now), so its new contents were not sent. Re-run the call to review the current contents.`));
        }
        const u = new Map([...c].map(([e, t]) => [e, t.content ?? ""])),
          d = function (e, t) {
            const r = e => {
              const n = sr(e);
              return void 0 !== n ? t.get(n) ?? e : Array.isArray(e) ? e.map(r) : null !== e && "object" == typeof e ? Object.fromEntries(Object.entries(e).map(([e, t]) => [e, r(t)])) : e;
            };
            return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, r(t)]));
          }(Object.fromEntries(Object.entries(t.args).map(([e, t]) => [e, t.toJson()])), u),
          p = t.clone();
        return p.args = Object.fromEntries(Object.entries(d).map(([e, t]) => [e, Yt.Value.fromJson(t)])), p.symbolicPathArguments = [], p.argumentsRepaired = !1, ir.increment(e, 1, {
          route: r,
          outcome: "expanded"
        }), ar.record(e, l, {
          route: r
        }), lr.record(e, i.length, {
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
      const gr = /\b413\b|payload too large|request entity too large|body.*too large|too large.*body|ECONNRESET|EPIPE|socket hang up|max(?:imum)? (?:body|payload|request|content) (?:size|length)/i;
      function yr(e, t, r, n) {
        return gr.test(t) ? (ir.increment(e, 1, {
          route: n,
          outcome: "server_rejected_body"
        }), `${t}\n\nThe request carried ${r.bytes} bytes of file contents substituted from ${r.paths} "${rr}/abs/path" argument(s), and the server appears to have rejected the request body as too large. Do not retry the same call: pass a smaller file or a range of it, or use a tool that accepts a path or upload instead.`) : t;
      }
      function wr(e) {
        return e.files.map(e => `"${rr}${e.path}" was replaced with the contents of ${e.path} (${e.bytes} bytes) before the call.`).join("\n");
      }
      class vr {
        constructor(e, t) {
          this.inner = e, this.getReadExecutor = t;
        }
        isBackendRouted(e) {
          return this.inner.isBackendRouted?.(e) ?? !1;
        }
        async execute(e, t, r) {
          if (0 === t.symbolicPathArguments.length) return this.inner.execute(e, t, r);
          const n = await fr(e, t, {
            route: "local",
            getReadExecutor: this.getReadExecutor
          });
          if ("none" === n.kind) return this.inner.execute(e, t, r);
          if ("failed" === n.kind) return n.result;
          let s;
          try {
            s = await this.inner.execute(e, n.expansion.args, r);
          } catch (t) {
            throw t instanceof Error && (t.message = yr(e, t.message, n.expansion, "local")), t;
          }
          return function (e, t, r, n) {
            const s = t.clone();
            return "success" === s.result.case ? s.result.value.content.push(new Ht._Z({
              content: {
                case: "text",
                value: new Ht.zN({
                  text: wr(r)
                })
              }
            })) : "error" === s.result.case && (s.result.value.error = yr(e, s.result.value.error, r, n)), s;
          }(e, s, n.expansion, "local");
        }
      }
      const _r = Te(oe, e => new N(e, qe("miniSweAgentBashArgs"), Oe("miniSweAgentBashResult")), (e, t) => {
          t.register(new P(e, Ne("miniSweAgentBashArgs"), De("miniSweAgentBashResult")));
        }),
        br = Te(ie, e => new N(e, qe("piBashArgs"), Oe("piBashResult")), (e, t) => {
          t.register(new P(e, Ne("piBashArgs"), De("piBashResult")));
        }),
        Sr = Te(ae, e => new N(e, qe("piEditArgs"), Oe("piEditResult")), (e, t) => {
          t.register(new P(e, Ne("piEditArgs"), De("piEditResult")));
        }),
        kr = Te(ce, e => new N(e, qe("piFindArgs"), Oe("piFindResult")), (e, t) => {
          t.register(new P(e, Ne("piFindArgs"), De("piFindResult")));
        }),
        Ir = Te(le, e => new N(e, qe("piGrepArgs"), Oe("piGrepResult")), (e, t) => {
          t.register(new P(e, Ne("piGrepArgs"), De("piGrepResult")));
        }),
        xr = Te(ue, e => new N(e, qe("piLsArgs"), Oe("piLsResult")), (e, t) => {
          t.register(new P(e, Ne("piLsArgs"), De("piLsResult")));
        }),
        Er = Te(de, e => new N(e, qe("piReadArgs"), Oe("piReadResult")), (e, t) => {
          t.register(new P(e, Ne("piReadArgs"), De("piReadResult")));
        }),
        Cr = Te(pe, e => new N(e, qe("piWriteArgs"), Oe("piWriteResult")), (e, t) => {
          t.register(new P(e, Ne("piWriteArgs"), De("piWriteResult")));
        });
      var Tr = r(44498),
        Pr = r(19260),
        Ar = r(62671),
        Jr = r(19950);
      const Rr = Te(ve, e => new N(e, qe("shellArgs"), Oe("shellResult")), (e, t) => {
          t.register(new P(e, Ne("shellArgs"), De("shellResult")));
        }),
        Br = Te(_e, e => new U(e, qe("shellStreamArgs"), Oe("shellStream")), (e, t) => {
          t.register(new A(e, Ne("shellStreamArgs"), De("shellStream")));
        }),
        Mr = Te(Ee, e => new N(e, qe("writeArgs"), Oe("writeResult")), (e, t) => {
          t.register(new P(e, Ne("writeArgs"), De("writeResult")));
        });
      function qr(e, t) {
        return new Ar.jn({
          command: t.command ?? "",
          workingDirectory: t.workingDirectory ?? "",
          error: e,
          isReadonly: !0
        });
      }
      function Or(e) {
        return {
          execute: async (t, r) => new Ar.W4({
            result: {
              case: "permissionDenied",
              value: qr(e, r)
            }
          })
        };
      }
      function Dr(e) {
        return {
          async *execute(t, r) {
            yield new Ar.FI({
              event: {
                case: "permissionDenied",
                value: qr(e, r)
              }
            });
          }
        };
      }
      function Nr(e) {
        return {
          execute: async (t, r) => new Tr.Lt({
            result: {
              case: "permissionDenied",
              value: qr(e, r)
            }
          })
        };
      }
      function Ur(e) {
        return {
          execute: async (t, r) => new Jr.v3({
            result: {
              case: "permissionDenied",
              value: new Jr.U7({
                path: r.path,
                error: e,
                isReadonly: !0
              })
            }
          })
        };
      }
      function Fr(e) {
        return {
          execute: async (t, r) => new Pr.Pi({
            result: {
              case: "permissionDenied",
              value: new Pr.QG({
                path: r.path,
                clientVisibleError: e,
                isReadonly: !0
              })
            }
          })
        };
      }
      function $r(e) {
        return {
          execute: async (t, r) => new Ht.iz({
            result: {
              case: "permissionDenied",
              value: new Ht.HQ({
                error: `${e} Tool: ${r.name}`,
                isReadonly: !0
              })
            }
          })
        };
      }
      function Lr(e) {
        return {
          execute: async (t, r) => new Tr.nt({
            result: {
              case: "error",
              value: new Tr.Gv({
                error: e
              })
            }
          })
        };
      }
      function jr(e) {
        const t = [[Mr, Ur(e.errorMessage)], [ct, Fr(e.errorMessage)], [Nt, $r(e.errorMessage)]];
        return e.wrapShell && t.push([Rr, Or(e.errorMessage)], [Br, Dr(e.errorMessage)], [We, Nr(e.errorMessage)]), e.includeWriteBackgroundShellStdin && t.push([Ke, Lr(e.errorMessage)]), t;
      }