const rKe = (e, t = "ListMcpResources") => {
          const r = e.get(GW.rn8);
          return {
            toolIdentifier: "LIST_MCP_RESOURCES",
            name: t,
            descriptionGenerator: e => "List available resources from configured MCP servers. Each returned resource will include all standard MCP resource fields plus a 'server' field indicating which server the resource belongs to. MCP resources are _not_ the same as tools, so don't call this function to discover MCP tools.",
            parameters: hi({
              type: "object",
              properties: {
                server: {
                  type: "string",
                  description: "Optional server identifier to filter resources by. If not provided, resources from all servers will be returned."
                }
              },
              required: []
            }),
            render: async (e, t, r) => {
              if (!t) return $c("Unknown error");
              if ("error" === t.result.case) return $c(`Error listing MCP resources: ${t.result.value.error}`);
              if ("rejected" === t.result.case) return $c(`List MCP resources rejected: ${t.result.value.reason}`);
              if ("success" !== t.result.case) return $c("Unknown error");
              const n = t.result.value.resources;
              if (0 === n.length) return $c("No MCP resources found.");
              const o = n.map(e => [`• ${e.name || e.uri}`, e.description ? ` - ${e.description}` : "", ` (${e.server})`, e.mimeType ? ` [${e.mimeType}]` : "", `\n  URI: ${e.uri}`].join("")).join("\n");
              return $c(`Found ${n.length} MCP resource(s):\n${o}`);
            },
            execute: zY(ys.Ik({
              server: ys.Yj().optional()
            }), async (e, t, n, o) => {
              const s = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const i = QVe(s, (0, ph.VI)(e.withName("listMcpResourcesExecute")), !1),
                  a = n,
                  l = new VC.kj({
                    server: a.server
                  }),
                  c = tKe(l);
                return await t.executeToolCall(i.ctx, c, o.toolCallId, async e => {
                  const t = _Y(o.toolCallId),
                    n = await r.execute(e, l, {
                      execId: t,
                      hookContextCollector: o.hookContextCollector
                    }),
                    s = n.result.case;
                  switch (s) {
                    case "success":
                      return n;
                    case "error":
                      {
                        const e = n.result.value.error,
                          t = g4(e);
                        if (void 0 !== t && t !== cY.OTHER_ERROR) throw new FY(t, {
                          error: e,
                          clientVisibleErrorMessage: e,
                          modelVisibleErrorMessage: e
                        });
                        if (u4(e)) throw new FY(cY.UNEXPECTED_ENVIRONMENT, {
                          error: e,
                          clientVisibleErrorMessage: e,
                          modelVisibleErrorMessage: e
                        });
                        throw new Error(e);
                      }
                    case "rejected":
                      throw new UY(n.result.value.reason || "List MCP resources rejected");
                    case void 0:
                      {
                        const e = "List MCP resources executor returned result without case";
                        throw new FY(cY.UNEXPECTED_ENVIRONMENT, {
                          error: e,
                          clientVisibleErrorMessage: e,
                          modelVisibleErrorMessage: "The MCP resources executor returned an empty result. This usually means the client is outdated or incompatible; update the client and retry."
                        });
                      }
                    default:
                      {
                        const e = `Unexpected result case: ${s}`;
                        throw new FY(cY.UNEXPECTED_ENVIRONMENT, {
                          error: e,
                          clientVisibleErrorMessage: e,
                          modelVisibleErrorMessage: e
                        });
                      }
                  }
                }, e => tKe(l, e), o.hookContextCollector);
              } catch (e) {
                s.error = e, s.hasError = !0;
              } finally {
                eKe(s);
              }
            }, tKe(new VC.kj())),
            serializeError: e => {
              if (e instanceof UY) return tKe(new VC.kj(), new VC.kP({
                result: {
                  case: "rejected",
                  value: new VC.Is({
                    reason: e.message
                  })
                }
              }));
              const t = e instanceof FY ? e.modelVisibleErrorMessage : e instanceof Error ? e.message : String(e);
              return tKe(new VC.kj(), new VC.kP({
                result: {
                  case: "error",
                  value: new VC.w2({
                    error: t
                  })
                }
              }));
            }
          };
        },
        nKe = new RegExp(String.raw`(?<!\\)\$(PROMPT_(${VSe})|RESPONSE_([a-zA-Z0-9_-]+))(?![A-Za-z0-9_-])(?:\s*\[\s*(\d*)\s*:\s*(\d*)\s*\])?`, "g"),
        oKe = new RegExp(String.raw`(?<!\\)\$(PROMPT(?!_)|PROMPT_${VSe}|RESPONSE_[a-zA-Z0-9_-]+)(?![A-Za-z0-9_-])`);
      function sKe(e, t, r) {
        if (!(void 0 !== t && "" !== t || void 0 !== r && "" !== r)) return e;
        const n = e.split("\n"),
          o = void 0 !== t && "" !== t ? Math.max(0, parseInt(t, 10) - 1) : 0,
          s = void 0 !== r && "" !== r ? Math.max(0, parseInt(r, 10) - 1) : n.length;
        return n.slice(o, s).join("\n");
      }
      const iKe = "\nresult:\n",
        aKe = "\nresponse:\n",
        lKe = new RegExp(`${Sme}\\n([\\s\\S]*?)\\n${xme}`, "g");
      function cKe(e) {
        return ys.YO(ys.Yj()).optional().describe(`Optional array of file paths to image/video files to attach to your prompt to the ${e}. Use for forwarding relevant user-provided attachments to subagents. DO NOT use for non-user-provided files.`);
      }
      function uKe(e) {
        return new X.Dm_({
          tool: {
            case: "taskToolCall",
            value: e
          }
        });
      }
      function dKe(e) {
        const {
            taskResult: t,
            action: r
          } = e,
          n = t.result;
        switch (n.case) {
          case "error":
            return $c(`${"create" === r ? "Failed to create agent" : "Failed to send prompt to agent"}: ${n.value.error}`);
          case "success":
            {
              const e = n.value.agentId ?? "unknown";
              if (n.value.backgroundReason === q.qL.QUEUED_FOLLOW_UP) return $c(`Failed to send prompt to agent: ${GW.y7k}`);
              const t = n.value.resultSuffix ? ` ${n.value.resultSuffix}` : "";
              return $c("create" === r ? `Created agent with agent_id: ${e}. It is running in the background.${t}` : `Sent the prompt to agent_id: ${e}. It is running in the background.${t}`);
            }
          case void 0:
            return $c("Agent response was empty.");
          default:
            return $c("Unknown agent response.");
        }
      }
      function pKe(e) {
        const t = [];
        for (const r of e.matchAll(lKe)) {
          const e = r[1];
          if (void 0 === e) continue;
          const n = e.indexOf(aKe),
            o = e.indexOf(iKe),
            s = -1 !== n ? n : o,
            i = -1 !== n ? aKe : iKe;
          if (-1 === s) continue;
          const a = e.slice(0, s),
            l = e.slice(s + i.length),
            c = a.split("\n").find(e => e.startsWith("agent_id: "))?.slice(10).trim();
          void 0 !== c && 0 !== c.length && t.push({
            taskId: c,
            resultText: l.trimEnd()
          });
        }
        return t;
      }
      async function hKe(e, t) {
        const r = new Map();
        for (let n = t.turns.length - 1; n >= 0; n--) {
          const o = await t.turns[n].get(e);
          if (!(o instanceof lke)) continue;
          const s = await o.userMessage.get(e);
          if (!0 !== s.isSimulatedMsg || s.simulatedMsgReason !== X.c_h.BACKGROUND_TASK_COMPLETION) continue;
          const i = pKe(s.text.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED));
          for (const e of i) r.has(e.taskId) || r.set(e.taskId, e.resultText);
        }
        return r;
      }
      async function mKe(e) {
        const {
          parentCtx: t,
          prompt: r,
          stateHandler: n
        } = e;
        if (void 0 === n || (o = r, !oKe.test(o))) return r;
        var o;
        return function (e, t) {
          const r = e.replace(/(?<!\\)\$PROMPT(?!_)(?:\s*\[\s*\d*\s*:\s*\d*\s*\])?(?![A-Za-z0-9_-])/g, "[Reference error: deprecated syntax, use $PROMPT_<user_message_id>]");
          return nKe.lastIndex = 0, r.replace(nKe, (e, r, n, o, s, i) => {
            if (void 0 !== n) {
              const e = t.userPromptsById.get(n);
              return void 0 === e ? `[Reference error: no prompt found for user message id ${n}]` : sKe(e, s, i);
            }
            if (void 0 !== o) {
              const e = t.lastSeenSubagentResponses.get(o);
              return void 0 === e ? `[Reference error: no response found for subagent ${o}]` : sKe(e, s, i);
            }
            return "[Reference error: invalid reference syntax]";
          });
        }(r, {
          userPromptsById: await n.getUserPromptTextsByReferenceId(t),
          lastSeenSubagentResponses: await hKe(t, n)
        });
      }
      async function fKe(e) {
        const {
          parentCtx: t,
          stateHandler: r,
          respondingToMessageIds: n,
          preferredThreadId: o
        } = e;
        if (void 0 === r) return {
          matches: [],
          threadId: o
        };
        const s = await r.resolvePromptReferenceUserMessageMatches(t, n);
        return {
          matches: s,
          threadId: await r.resolveCanonicalThreadIdForPromptReferenceMatches(t, s, void 0 !== o ? [o] : [])
        };
      }
      function gKe(e) {
        return "success" === e.result.case ? e.result.value.agentId : void 0;
      }
      async function yKe(e) {
        const {
            parentCtx: t,
            interactionHandler: r,
            meta: n,
            taskArgs: o,
            parentModelInfo: s,
            resourceAccessor: i,
            options: a
          } = e,
          l = await mKe({
            parentCtx: t,
            prompt: o.prompt,
            stateHandler: a.stateHandler
          }),
          c = function (e, t) {
            return t.parentRequestedModelName ?? e.modelName;
          }(s, a),
          u = void 0 !== o.resumeTaskId,
          d = u ? "" : c,
          p = void 0 !== o.resumeTaskId ? a.stateHandler?.restoreSubagentState(t, o.resumeTaskId)?.modelId?.trim() : void 0,
          h = u ? p && p.length > 0 ? p : void 0 : c,
          m = function (e) {
            return new X.dWK({
              description: e.description,
              prompt: e.prompt,
              subagentType: new q._L({
                type: {
                  case: "unspecified",
                  value: new q.p_()
                }
              }),
              model: e.model,
              resume: e.resumeTaskId,
              agentId: e.agentId,
              respondingToMessageIds: e.respondingToMessageIds ?? [],
              mode: e.mode,
              attachments: e.attachments ?? []
            });
          }({
            description: o.description,
            prompt: l,
            respondingToMessageIds: o.respondingToMessageIds,
            model: u ? void 0 : c,
            resumeTaskId: o.resumeTaskId,
            agentId: o.resumeTaskId,
            mode: o.mode,
            attachments: o.attachments
          }),
          f = new X.U4S({
            args: m,
            result: void 0
          });
        return await r.emitPartialToolCall(t, n.toolCallId, uKe(f)), await r.executeToolCall(t, uKe(f), n.toolCallId, async e => {
          if (!0 !== a.useClientSideSubagent) return new X.$$B({
            result: {
              case: "error",
              value: new X.IkE({
                error: "Meta parent agents require client-side subagent execution."
              })
            }
          });
          const t = i.get(GW.ZnQ),
            r = await _De(e, o.attachments ?? [], i, n.toolCallId, {
              resolvedModelId: h,
              privacyMode: a.stateHandler?.getPrivacyMode(),
              attachedMediaUrlProvider: a.attachedMediaUrlProvider,
              conversationId: em(e),
              inlineVideoMaxBytes: a.inlineVideoMaxBytes ?? SK({})
            }),
            s = !Nm(e),
            c = await t.execute(s ? e.with(zh, !0) : e, new GW.Pwd({
              toolCallId: n.toolCallId,
              subagentType: "meta-task-worker",
              modelId: d,
              modelParameters: u ? void 0 : a.parentModelParameters?.map(e => ({
                id: e.id,
                value: e.value
              })),
              credentials: a.subagentCredentials,
              prompt: l,
              readonly: !1,
              resumeAgentId: o.resumeTaskId,
              forkAgentId: o.forkTaskId,
              runInBackground: !0,
              rootParentConversationId: Qh(e),
              parentConversationId: em(e),
              mode: o.mode,
              selectedContext: r,
              directMetaParentChildSubagent: !!s || void 0
            }));
          if ("error" === c.result.case) return new X.$$B({
            result: {
              case: "error",
              value: new X.IkE({
                error: c.result.value.error
              })
            }
          });
          if ("success" !== c.result.case) throw new Error("Unknown meta-parent task result");
          return c.result.value.backgroundReason === q.qL.QUEUED_FOLLOW_UP ? new X.$$B({
            result: {
              case: "error",
              value: new X.IkE({
                error: GW.y7k
              })
            }
          }) : function (e) {
            return new X.$$B({
              result: {
                case: "success",
                value: new X.Xg3({
                  conversationSteps: [],
                  agentId: e.success.agentId,
                  backgroundReason: e.success.backgroundReason,
                  transcriptPath: e.success.transcriptPath,
                  resultSuffix: e.resultSuffix
                })
              }
            });
          }({
            success: {
              agentId: c.result.value.agentId,
              backgroundReason: c.result.value.backgroundReason,
              transcriptPath: c.result.value.transcriptPath
            },
            resultSuffix: o.resultSuffix
          });
        }, e => uKe(new X.U4S({
          args: f.args,
          result: e
        })));
      }
      const vKe = (e, t, r) => {
          const n = ys.Ik({
            title: ys.Yj().min(1, "title is required").describe("A short, user-friendly title for the agent to create. This appears in the UI as the agent's name. Make it concrete and distinct, consider recent titles to avoid reuse, and vary the first word across agent titles."),
            description: ys.Yj().min(1, "description is required").describe("A brief description of this agent's scope of work. 10 words or less."),
            prompt: ys.Yj().min(1, "prompt is required").describe("The prompt for the new asynchronous agent. DO NOT tell the agent that you are a meta-agent. Your prompt should be presented as just a normal user prompt."),
            responding_to_message_ids: ys.YO(ys.Yj()).min(1, "responding_to_message_ids must contain at least one message id").describe("Array of user message IDs this tool call is responding to. Usually this is the latest user message ID, but include older IDs for delayed actions or when a later message clarifies an earlier one. List multiple IDs when replying to multiple user messages."),
            fork: ys.Yj().min(1, "fork must be a non-empty agent_id").optional().describe("Optional agent_id of a direct child agent to fork from. Use when you wish to start a new agent with the history of an existing agent. Common cases: parallel work that does not depend on the child's in-flight output, status check or question for a running child without interrupting its work, or multiple independent follow-ups from a completed child (e.g. splitting independent TODOs). Explicitly instruct new agent to fully shift its focus to the new task rather than continuing work on the prior task. Do not stop the work of the agent you are forking from (if you are doing this, resume that agent with `interrupt=true` instead). New agent must be given its own unique title."),
            attachments: cKe("new agent")
          });
          return OY("CREATE_TASK", {
            name: "create-agent",
            descriptionGenerator: () => "Create an asynchronous agent with the provided prompt. Use `title` to provide a short user-facing name for the new agent. Returns agent_id of the created agent. Agent results will be reported asynchronously as user messages surrounded by " + Sme + ". ",
            parameters: n,
            execute: zY(n, async (n, o, s, i) => {
              const a = await fKe({
                  parentCtx: n,
                  stateHandler: r.stateHandler,
                  respondingToMessageIds: s.responding_to_message_ids
                }),
                l = await yKe({
                  parentCtx: n,
                  interactionHandler: o,
                  meta: i,
                  taskArgs: {
                    description: s.title,
                    prompt: s.prompt,
                    respondingToMessageIds: s.responding_to_message_ids,
                    mode: q.FL.AGENT,
                    forkTaskId: s.fork,
                    attachments: s.attachments
                  },
                  parentModelInfo: t,
                  resourceAccessor: e,
                  options: r
                });
              if (void 0 !== r.stateHandler && "success" === l.result.case) {
                void 0 !== a.threadId && a.threadId.length > 0 && (await r.stateHandler.canonicalizePromptReferenceMatchThreads({
                  ctx: n,
                  matches: a.matches,
                  canonicalThreadId: a.threadId
                }));
                const e = gKe(l);
                void 0 !== e && e.length > 0 && r.stateHandler.setSubagentThreadId(e, a.threadId);
              }
              return l;
            }, uKe(new X.U4S())),
            render: async (e, t) => dKe({
              taskResult: t,
              action: "create"
            }),
            serializeError: e => uKe(new X.U4S({
              result: new X.$$B({
                result: {
                  case: "error",
                  value: new X.IkE({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              })
            }))
          });
        },
        wKe = {
          portalBaseUrl: "https://cursor.com",
          portalWwwBaseUrl: "https://www.cursor.com"
        };
      const bKe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
        _Ke = "https://agent-link.invalid/",
        SKe = /^(\d+)(?:-(\d+))?$/;
      function xKe(e) {
        return bKe.test(e);
      }
      function kKe(e) {
        return e.startsWith("bc-") && xKe(e.slice(3));
      }
      function TKe(e) {
        return "changes" === e || "desktop" === e;
      }
      const EKe = /^\d+$/;
      function CKe({
        path: e,
        startLine: t,
        endLine: r
      }) {
        if (!function (e) {
          return e.startsWith("/") && e.slice(1).split("/").every(e => "" !== e && "." !== e && ".." !== e);
        }(e)) return "invalid";
        if (void 0 === t) return void 0 === r ? {
          path: e
        } : "invalid";
        const n = EKe.test(t) ? Number(t) : NaN,
          o = void 0 === r ? void 0 : EKe.test(r) ? Number(r) : NaN;
        return !Number.isSafeInteger(n) || n < 1 || void 0 !== o && (!Number.isSafeInteger(o) || o < n) ? "invalid" : void 0 === o ? {
          path: e,
          startLine: n
        } : {
          path: e,
          startLine: n,
          endLine: o
        };
      }
      function IKe(e, t) {
        const r = function (e) {
          if ("files" !== e.get("app") || !e.has("path")) return;
          const [t, ...r] = e.getAll("path"),
            [n, ...o] = e.getAll("startLine"),
            [s, ...i] = e.getAll("endLine");
          return void 0 === t || r.length + o.length + i.length > 0 ? "invalid" : CKe({
            path: t,
            startLine: n,
            endLine: s
          });
        }(t);
        return void 0 !== r ? "invalid" === r ? {
          kind: "cloud",
          id: e
        } : {
          kind: "cloud",
          id: e,
          file: r
        } : AKe(e, t);
      }
      function AKe(e, t) {
        const r = t.get("app");
        return "code" === r ? {
          kind: "cloud",
          id: e,
          view: "changes"
        } : "desktop" === r ? {
          kind: "cloud",
          id: e,
          view: "desktop"
        } : {
          kind: "cloud",
          id: e
        };
      }
      function PKe(e) {
        try {
          const t = new URL(e.trim(), _Ke);
          if (t.origin !== new URL(_Ke).origin || t.search.length > 0) return;
          const r = t.pathname.split("/").filter(Boolean);
          if (1 !== r.length && 2 !== r.length || t.pathname !== `/${r.join("/")}`) return;
          const [n, o] = r,
            s = t.hash.startsWith("#") ? t.hash.slice(1) : t.hash;
          if (void 0 === n || void 0 !== o && s.length > 0) return;
          const i = function (e) {
            const t = e.split("&").map(e => {
                const t = e.indexOf("=");
                return t < 0 ? {
                  key: e,
                  value: void 0
                } : {
                  key: e.slice(0, t),
                  value: e.slice(t + 1)
                };
              }),
              r = t.filter(({
                key: e
              }) => "file" === e),
              n = t.filter(({
                key: e
              }) => "L" === e),
              [o] = r,
              [s] = n;
            if (void 0 === o) return;
            if (r.length > 1 || n.length > 1 || r.length + n.length < t.length || void 0 === o.value) return "invalid";
            let i;
            try {
              i = decodeURIComponent(o.value);
            } catch {
              return "invalid";
            }
            if (void 0 === s) return CKe({
              path: i
            });
            const a = SKe.exec(s.value ?? "");
            return void 0 === a?.[1] ? "invalid" : CKe({
              path: i,
              startLine: a[1],
              endLine: a[2]
            });
          }(s);
          if (void 0 !== i) return {
            id: n,
            file: i
          };
          const a = o || s || void 0;
          if (void 0 !== a && !TKe(a)) return;
          return void 0 === a ? {
            id: n
          } : {
            id: n,
            view: a
          };
        } catch {
          return;
        }
      }
      function MKe(e, t) {
        try {
          const r = e.trim(),
            n = r.startsWith("/agents") ? `${t.portalBaseUrl}${r}` : r,
            o = new URL(n);
          if ("https:" !== o.protocol || !function (e) {
            return new Set([new URL(e.portalBaseUrl).hostname, new URL(e.portalWwwBaseUrl).hostname]);
          }(t).has(o.hostname) || o.port.length > 0) return;
          const s = o.pathname.split("/").filter(Boolean);
          if (1 === s.length && "agents" === s[0]) {
            if ("/agents" !== o.pathname) return;
            const e = function (e) {
              for (const t of ["selectedBcId", "id"]) {
                const r = e.get(t);
                if (null !== r && kKe(r)) return r;
              }
            }(o.searchParams);
            if (void 0 === e) return;
            return IKe(e, o.searchParams);
          }
          if (2 !== s.length || "agents" !== s[0] || o.pathname !== `/${s.join("/")}`) return;
          const i = s[1];
          if (void 0 === i || !kKe(i)) return;
          const a = o.searchParams.get("child-id");
          return null !== a && kKe(a) ? AKe(a, o.searchParams) : IKe(i, o.searchParams);
        } catch {
          return;
        }
      }
      function RKe(e, t = wKe) {
        const r = MKe(e, t);
        if (void 0 !== r) return r;
        const n = PKe(e);
        if (void 0 === n) return;
        const {
          id: o,
          view: s,
          file: i
        } = n;
        return kKe(o) ? void 0 !== i ? "invalid" === i ? {
          kind: "cloud",
          id: o
        } : {
          kind: "cloud",
          id: o,
          file: i
        } : void 0 === s ? {
          kind: "cloud",
          id: o
        } : TKe(s) ? {
          kind: "cloud",
          id: o,
          view: s
        } : void 0 : xKe(o) && void 0 === s && void 0 === i ? {
          kind: "local",
          id: o
        } : void 0;
      }
      var OKe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        DKe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const NKe = /(`{3,}|~{3,})[\s\S]*?\1|(`+)[^\n]*?\2/g,
        FKe = /\]\(\s*<?([^\s)>]+)/g,
        LKe = /(?:\[([^\]\n]*))?\]\(\s*(<?)/g,
        UKe = /^(?:\s+(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\((?:[^()\\]|\\.)*\)))?\s*\)/,
        BKe = /#L(\d+)(?:-L?(\d+))?$/;
      function $Ke(e) {
        return e.split(/[#/?]/, 1)[0] ?? e;
      }
      function qKe(e, t) {
        return kKe(e) ? t ? `is not an agent link. Use \`${e}\`, \`${e}#changes\`, \`${e}#desktop\`, or \`${e}#file=<percent-encoded absolute POSIX path>\`.` : `is not an agent link. Use \`${e}\`, \`${e}#changes\`, or \`${e}#desktop\`.` : "is not an agent ID. A new agent's ID exists only in its CreateAgent result: link it after that result arrives, or name it without a link.";
      }
      function jKe(e, t) {
        const r = e.replace(NKe, " ");
        for (const [, e = ""] of r.matchAll(FKe)) if (e.startsWith("bc-") && void 0 === RKe(e)) return void t.addIssue({
          code: Tee.eq.custom,
          message: `\`${e}\` ${qKe($Ke(e), !1)}`
        });
      }
      function JKe(e) {
        return encodeURIComponent(e).replaceAll("(", "%28").replaceAll(")", "%29");
      }
      function zKe(e, t) {
        return e === t || e.endsWith(`/${t}`);
      }
      function HKe(e, t) {
        const r = $Ke(e),
          n = RKe(e);
        if (void 0 === n) return qKe(r, !0);
        const o = e.includes("#") ? e.slice(e.indexOf("#") + 1) : "";
        if ("cloud" !== n.kind || void 0 !== n.view || "" === o) return;
        const s = function (e, t) {
          const r = t.split("&"),
            n = r.find(e => e.startsWith("file=")),
            o = void 0 === n ? null : BKe.exec(n);
          if (void 0 === n || null === o) return;
          const [s, i, a] = o,
            l = `${e}#${n.slice(0, -s.length)}&L=${i}${void 0 === a ? "" : `-${a}`}`,
            c = RKe(l);
          return `ends its path in a \`#L\` line anchor, which Glass reads as part of the file name. Give lines as \`&L=<start>-<end>\`${1 === r.length && "cloud" === c?.kind && void 0 !== c.file?.startLine ? `: \`${l}\`` : ""}.`;
        }(r, o);
        if (void 0 !== s) return s;
        const i = void 0 === t ? void 0 : function (e, t, r) {
          const n = r.trim().replace(/^`+|`+$/g, "").replace(/\\(.)/g, "$1").trim(),
            o = t.split("&"),
            s = o.find(e => e.startsWith("L="));
          let i = o.find(e => e.startsWith("file="))?.slice(5);
          if ("" !== n && void 0 !== i) for (let t = 1; t <= 4; t++) {
            let r;
            try {
              r = decodeURIComponent(i);
            } catch {
              return;
            }
            if (zKe(r, n)) {
              if (1 === t) return;
              const n = `${e}#file=${JKe(r)}${void 0 === s ? "" : `&${s}`}`,
                o = RKe(n);
              return "cloud" === o?.kind && o.file?.path === r ? n : void 0;
            }
            if (r === i) return;
            i = r;
          }
        }(r, o, t);
        if (void 0 !== i) {
          const e = n.file?.path;
          return `has a path that matches its link text only after another decode, so the path was encoded more than once. Encode it once: \`${i}\`.${void 0 === e ? "" : ` If the file really is named \`${e.slice(e.lastIndexOf("/") + 1)}\`, make that the link text.`}`;
        }
        return void 0 === n.file ? `names no file it can open, so it would open the agent instead. Use \`${r}#file=<absolute POSIX path>\`, optionally followed by \`&L=<start>-<end>\`, with the path percent-encoded once as encodeURIComponent does plus \`(\` as \`%28\` and \`)\` as \`%29\`.` : void 0;
      }
      function WKe(e, t, r) {
        let n = 0;
        for (let o = t; o < e.length; o++) {
          const t = e[o] ?? "";
          if ("\\" === t) o++;else if (r) {
            if (">" === t) return o;
            if ("<" === t || "\n" === t) return -1;
          } else {
            if (/\s/.test(t)) return 0 === n ? o : -1;
            if ("(" === t) n++;else if (")" === t) {
              if (0 === n) return o;
              n--;
            }
          }
        }
        return -1;
      }
      function GKe(e, t) {
        const r = e.indexOf("\n", t),
          n = e.slice(t, r < 0 ? void 0 : r),
          o = n.indexOf(")"),
          s = o < 0 ? n : n.slice(0, o);
        return s.length > 200 ? `${s.slice(0, 200)}…` : s;
      }
      function YKe(e, t) {
        const r = e.replace(NKe, e => " ".repeat(e.length)),
          n = new Map();
        for (const t of r.matchAll(LKe)) {
          const [o, s, i] = t,
            a = t.index + o.length;
          if (!r.startsWith("bc-", a)) continue;
          const l = "<" === i,
            c = WKe(r, a, l);
          if (c < 0 || !UKe.test(r.slice(l ? c + 1 : c))) {
            n.set(GKe(e, l ? a - 1 : a), l ? "shows as plain text, because Markdown reads only what is inside `<…>` as the link target and text follows the `>`. Remove the `<` and `>`." : "shows as plain text, because a space, a line break, or a `(` without its `)` ends a Markdown link target. Percent-encode the path once, with spaces as `%20`, `(` as `%28` and `)` as `%29`.");
            continue;
          }
          const u = e.slice(a, c);
          if (n.has(u)) continue;
          const d = HKe(u, void 0 === s ? void 0 : e.slice(t.index + 1, t.index + 1 + s.length));
          void 0 !== d && n.set(u, d);
        }
        0 !== n.size && t.addIssue({
          code: Tee.eq.custom,
          message: ["These links would not open what they name:", ...[...n].map(([e, t]) => `- \`${e}\` ${t}`), "Fix each one and send the message again, or name the file or agent without a link."].join("\n")
        });
      }
      function VKe(e) {
        return new X.Dm_({
          tool: {
            case: "sendMessageToolCall",
            value: e
          }
        });
      }
      function KKe({
        message: e,
        replyTo: t
      }) {
        return new vL.Xg({
          message: {
            case: "text",
            value: new vL.bj({
              content: e
            })
          },
          ...(void 0 !== t && t.length > 0 ? {
            replyTo: t
          } : {})
        });
      }