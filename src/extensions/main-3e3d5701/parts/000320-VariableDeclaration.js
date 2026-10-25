const sPe = (e, t = "ListMcpResources") => {
          const r = e.get(DG.rn8);
          return {
            toolIdentifier: "LIST_MCP_RESOURCES",
            name: t,
            descriptionGenerator: e => "List available resources from configured MCP servers. Each returned resource will include all standard MCP resource fields plus a 'server' field indicating which server the resource belongs to. MCP resources are _not_ the same as tools, so don't call this function to discover MCP tools.",
            parameters: As({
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
              if (!t) return sc("Unknown error");
              if ("error" === t.result.case) return sc(`Error listing MCP resources: ${t.result.value.error}`);
              if ("rejected" === t.result.case) return sc(`List MCP resources rejected: ${t.result.value.reason}`);
              if ("success" !== t.result.case) return sc("Unknown error");
              const n = t.result.value.resources;
              if (0 === n.length) return sc("No MCP resources found.");
              const s = n.map(e => [`• ${e.name || e.uri}`, e.description ? ` - ${e.description}` : "", ` (${e.server})`, e.mimeType ? ` [${e.mimeType}]` : "", `\n  URI: ${e.uri}`].join("")).join("\n");
              return sc(`Found ${n.length} MCP resource(s):\n${s}`);
            },
            execute: iW(ys.Ik({
              server: ys.Yj().optional()
            }), async (e, t, n, s) => {
              const o = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const i = tPe(o, (0, Ju.VI)(e.withName("listMcpResourcesExecute")), !1),
                  a = n,
                  c = new vE.kj({
                    server: a.server
                  }),
                  l = nPe(c);
                return await t.executeToolCall(i.ctx, l, s.toolCallId, async e => {
                  const t = qz(s.toolCallId),
                    n = await r.execute(e, c, {
                      execId: t,
                      hookContextCollector: s.hookContextCollector
                    }),
                    o = n.result.case;
                  switch (o) {
                    case "success":
                      return n;
                    case "error":
                      {
                        const e = n.result.value.error,
                          t = e0(e);
                        if (void 0 !== t && t !== Ez.OTHER_ERROR) throw new Xz(t, {
                          error: e,
                          clientVisibleErrorMessage: e,
                          modelVisibleErrorMessage: e
                        });
                        if (KZ(e)) throw new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                          error: e,
                          clientVisibleErrorMessage: e,
                          modelVisibleErrorMessage: e
                        });
                        throw new Error(e);
                      }
                    case "rejected":
                      throw new eW(n.result.value.reason || "List MCP resources rejected");
                    case void 0:
                      {
                        const e = "List MCP resources executor returned result without case";
                        throw new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                          error: e,
                          clientVisibleErrorMessage: e,
                          modelVisibleErrorMessage: "The MCP resources executor returned an empty result. This usually means the client is outdated or incompatible; update the client and retry."
                        });
                      }
                    default:
                      {
                        const e = `Unexpected result case: ${o}`;
                        throw new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                          error: e,
                          clientVisibleErrorMessage: e,
                          modelVisibleErrorMessage: e
                        });
                      }
                  }
                }, e => nPe(c, e), s.hookContextCollector);
              } catch (e) {
                o.error = e, o.hasError = !0;
              } finally {
                rPe(o);
              }
            }, nPe(new vE.kj())),
            serializeError: e => {
              if (e instanceof eW) return nPe(new vE.kj(), new vE.kP({
                result: {
                  case: "rejected",
                  value: new vE.Is({
                    reason: e.message
                  })
                }
              }));
              const t = e instanceof Xz ? e.modelVisibleErrorMessage : e instanceof Error ? e.message : String(e);
              return nPe(new vE.kj(), new vE.kP({
                result: {
                  case: "error",
                  value: new vE.w2({
                    error: t
                  })
                }
              }));
            }
          };
        },
        oPe = new RegExp(String.raw`(?<!\\)\$(PROMPT_(${Ote})|RESPONSE_([a-zA-Z0-9_-]+))(?![A-Za-z0-9_-])(?:\s*\[\s*(\d*)\s*:\s*(\d*)\s*\])?`, "g"),
        iPe = new RegExp(String.raw`(?<!\\)\$(PROMPT(?!_)|PROMPT_${Ote}|RESPONSE_[a-zA-Z0-9_-]+)(?![A-Za-z0-9_-])`);
      function aPe(e, t, r) {
        if (!(void 0 !== t && "" !== t || void 0 !== r && "" !== r)) return e;
        const n = e.split("\n"),
          s = void 0 !== t && "" !== t ? Math.max(0, parseInt(t, 10) - 1) : 0,
          o = void 0 !== r && "" !== r ? Math.max(0, parseInt(r, 10) - 1) : n.length;
        return n.slice(s, o).join("\n");
      }
      const cPe = "\nresult:\n",
        lPe = "\nresponse:\n",
        uPe = new RegExp(`${s2}\\n([\\s\\S]*?)\\n${o2}`, "g");
      function dPe(e) {
        return ys.YO(ys.Yj()).optional().describe(`Optional array of file paths to image/video files to attach to your prompt to the ${e}. Use for forwarding relevant user-provided attachments to subagents. DO NOT use for non-user-provided files.`);
      }
      function pPe(e) {
        return new L.Dm_({
          tool: {
            case: "taskToolCall",
            value: e
          }
        });
      }
      function mPe(e) {
        const {
            taskResult: t,
            action: r
          } = e,
          n = t.result;
        switch (n.case) {
          case "error":
            return sc(`${"create" === r ? "Failed to create agent" : "Failed to send prompt to agent"}: ${n.value.error}`);
          case "success":
            {
              const e = n.value.agentId ?? "unknown";
              if (n.value.backgroundReason === CR.qL.QUEUED_FOLLOW_UP) return sc(`Failed to send prompt to agent: ${DG.y7k}`);
              const t = n.value.resultSuffix ? ` ${n.value.resultSuffix}` : "";
              return sc("create" === r ? `Created agent with agent_id: ${e}. It is running in the background.${t}` : `Sent the prompt to agent_id: ${e}. It is running in the background.${t}`);
            }
          case void 0:
            return sc("Agent response was empty.");
          default:
            return sc("Unknown agent response.");
        }
      }
      function hPe(e) {
        const t = [];
        for (const r of e.matchAll(uPe)) {
          const e = r[1];
          if (void 0 === e) continue;
          const n = e.indexOf(lPe),
            s = e.indexOf(cPe),
            o = -1 !== n ? n : s,
            i = -1 !== n ? lPe : cPe;
          if (-1 === o) continue;
          const a = e.slice(0, o),
            c = e.slice(o + i.length),
            l = a.split("\n").find(e => e.startsWith("agent_id: "))?.slice(10).trim();
          void 0 !== l && 0 !== l.length && t.push({
            taskId: l,
            resultText: c.trimEnd()
          });
        }
        return t;
      }
      async function fPe(e, t) {
        const r = new Map();
        for (let n = t.turns.length - 1; n >= 0; n--) {
          const s = await t.turns[n].get(e);
          if (!(s instanceof Hre)) continue;
          const o = await s.userMessage.get(e);
          if (!0 !== o.isSimulatedMsg || o.simulatedMsgReason !== L.c_h.BACKGROUND_TASK_COMPLETION) continue;
          const i = hPe(o.text.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED));
          for (const e of i) r.has(e.taskId) || r.set(e.taskId, e.resultText);
        }
        return r;
      }
      async function gPe(e) {
        const {
          parentCtx: t,
          prompt: r,
          stateHandler: n
        } = e;
        if (void 0 === n || (s = r, !iPe.test(s))) return r;
        var s;
        return function (e, t) {
          const r = e.replace(/(?<!\\)\$PROMPT(?!_)(?:\s*\[\s*\d*\s*:\s*\d*\s*\])?(?![A-Za-z0-9_-])/g, "[Reference error: deprecated syntax, use $PROMPT_<user_message_id>]");
          return oPe.lastIndex = 0, r.replace(oPe, (e, r, n, s, o, i) => {
            if (void 0 !== n) {
              const e = t.userPromptsById.get(n);
              return void 0 === e ? `[Reference error: no prompt found for user message id ${n}]` : aPe(e, o, i);
            }
            if (void 0 !== s) {
              const e = t.lastSeenSubagentResponses.get(s);
              return void 0 === e ? `[Reference error: no response found for subagent ${s}]` : aPe(e, o, i);
            }
            return "[Reference error: invalid reference syntax]";
          });
        }(r, {
          userPromptsById: await n.getUserPromptTextsByReferenceId(t),
          lastSeenSubagentResponses: await fPe(t, n)
        });
      }
      async function yPe(e) {
        const {
          parentCtx: t,
          stateHandler: r,
          respondingToMessageIds: n,
          preferredThreadId: s
        } = e;
        if (void 0 === r) return {
          matches: [],
          threadId: s
        };
        const o = await r.resolvePromptReferenceUserMessageMatches(t, n);
        return {
          matches: o,
          threadId: await r.resolveCanonicalThreadIdForPromptReferenceMatches(t, o, void 0 !== s ? [s] : [])
        };
      }
      function wPe(e) {
        return "success" === e.result.case ? e.result.value.agentId : void 0;
      }
      async function vPe(e) {
        const {
            parentCtx: t,
            interactionHandler: r,
            meta: n,
            taskArgs: s,
            parentModelInfo: o,
            resourceAccessor: i,
            options: a
          } = e,
          c = await gPe({
            parentCtx: t,
            prompt: s.prompt,
            stateHandler: a.stateHandler
          }),
          l = function (e, t) {
            return t.parentRequestedModelName ?? e.modelName;
          }(o, a),
          u = void 0 !== s.resumeTaskId,
          d = u ? "" : l,
          p = void 0 !== s.resumeTaskId ? a.stateHandler?.restoreSubagentState(t, s.resumeTaskId)?.modelId?.trim() : void 0,
          m = u ? p && p.length > 0 ? p : void 0 : l,
          h = function (e) {
            return new L.dWK({
              description: e.description,
              prompt: e.prompt,
              subagentType: new CR._L({
                type: {
                  case: "unspecified",
                  value: new CR.p_()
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
            description: s.description,
            prompt: c,
            respondingToMessageIds: s.respondingToMessageIds,
            model: u ? void 0 : l,
            resumeTaskId: s.resumeTaskId,
            agentId: s.resumeTaskId,
            mode: s.mode,
            attachments: s.attachments
          }),
          f = new L.U4S({
            args: h,
            result: void 0
          });
        return await r.emitPartialToolCall(t, n.toolCallId, pPe(f)), await r.executeToolCall(t, pPe(f), n.toolCallId, async e => {
          if (!0 !== a.useClientSideSubagent) return new L.$$B({
            result: {
              case: "error",
              value: new L.IkE({
                error: "Meta parent agents require client-side subagent execution."
              })
            }
          });
          const t = i.get(DG.ZnQ),
            r = await fme(e, s.attachments ?? [], i, n.toolCallId, {
              resolvedModelId: m,
              privacyMode: a.stateHandler?.getPrivacyMode(),
              attachedMediaUrlProvider: a.attachedMediaUrlProvider,
              conversationId: bd(e),
              inlineVideoMaxBytes: a.inlineVideoMaxBytes ?? FH({})
            }),
            o = !rp(e),
            l = await t.execute(o ? e.with(dd, !0) : e, new DG.Pwd({
              toolCallId: n.toolCallId,
              subagentType: "meta-task-worker",
              modelId: d,
              modelParameters: u ? void 0 : a.parentModelParameters?.map(e => ({
                id: e.id,
                value: e.value
              })),
              credentials: a.subagentCredentials,
              prompt: c,
              readonly: !1,
              resumeAgentId: s.resumeTaskId,
              forkAgentId: s.forkTaskId,
              runInBackground: !0,
              rootParentConversationId: _d(e),
              parentConversationId: bd(e),
              mode: s.mode,
              selectedContext: r,
              directMetaParentChildSubagent: !!o || void 0
            }));
          if ("error" === l.result.case) return new L.$$B({
            result: {
              case: "error",
              value: new L.IkE({
                error: l.result.value.error
              })
            }
          });
          if ("success" !== l.result.case) throw new Error("Unknown meta-parent task result");
          return l.result.value.backgroundReason === CR.qL.QUEUED_FOLLOW_UP ? new L.$$B({
            result: {
              case: "error",
              value: new L.IkE({
                error: DG.y7k
              })
            }
          }) : (p = {
            success: {
              agentId: l.result.value.agentId,
              backgroundReason: l.result.value.backgroundReason,
              transcriptPath: l.result.value.transcriptPath
            },
            resultSuffix: s.resultSuffix
          }, new L.$$B({
            result: {
              case: "success",
              value: new L.Xg3({
                conversationSteps: [],
                agentId: p.success.agentId,
                backgroundReason: p.success.backgroundReason,
                transcriptPath: p.success.transcriptPath,
                resultSuffix: p.resultSuffix
              })
            }
          }));
          var p;
        }, e => pPe(new L.U4S({
          args: f.args,
          result: e
        })));
      }
      const _Pe = (e, t, r) => {
          const n = ys.Ik({
            title: ys.Yj().min(1, "title is required").describe("A short, user-friendly title for the agent to create. This appears in the UI as the agent's name. Make it concrete and distinct, consider recent titles to avoid reuse, and vary the first word across agent titles."),
            description: ys.Yj().min(1, "description is required").describe("A brief description of this agent's scope of work. 10 words or less."),
            prompt: ys.Yj().min(1, "prompt is required").describe("The prompt for the new asynchronous agent. DO NOT tell the agent that you are a meta-agent. Your prompt should be presented as just a normal user prompt."),
            responding_to_message_ids: ys.YO(ys.Yj()).min(1, "responding_to_message_ids must contain at least one message id").describe("Array of user message IDs this tool call is responding to. Usually this is the latest user message ID, but include older IDs for delayed actions or when a later message clarifies an earlier one. List multiple IDs when replying to multiple user messages."),
            fork: ys.Yj().min(1, "fork must be a non-empty agent_id").optional().describe("Optional agent_id of a direct child agent to fork from. Use when you wish to start a new agent with the history of an existing agent. Common cases: parallel work that does not depend on the child's in-flight output, status check or question for a running child without interrupting its work, or multiple independent follow-ups from a completed child (e.g. splitting independent TODOs). Explicitly instruct new agent to fully shift its focus to the new task rather than continuing work on the prior task. Do not stop the work of the agent you are forking from (if you are doing this, resume that agent with `interrupt=true` instead). New agent must be given its own unique title."),
            attachments: dPe("new agent")
          });
          return Vz("CREATE_TASK", {
            name: "create-agent",
            descriptionGenerator: () => "Create an asynchronous agent with the provided prompt. Use `title` to provide a short user-facing name for the new agent. Returns agent_id of the created agent. Agent results will be reported asynchronously as user messages surrounded by " + s2 + ". ",
            parameters: n,
            execute: iW(n, async (n, s, o, i) => {
              const a = await yPe({
                  parentCtx: n,
                  stateHandler: r.stateHandler,
                  respondingToMessageIds: o.responding_to_message_ids
                }),
                c = await vPe({
                  parentCtx: n,
                  interactionHandler: s,
                  meta: i,
                  taskArgs: {
                    description: o.title,
                    prompt: o.prompt,
                    respondingToMessageIds: o.responding_to_message_ids,
                    mode: CR.FL.AGENT,
                    forkTaskId: o.fork,
                    attachments: o.attachments
                  },
                  parentModelInfo: t,
                  resourceAccessor: e,
                  options: r
                });
              if (void 0 !== r.stateHandler && "success" === c.result.case) {
                void 0 !== a.threadId && a.threadId.length > 0 && (await r.stateHandler.canonicalizePromptReferenceMatchThreads({
                  ctx: n,
                  matches: a.matches,
                  canonicalThreadId: a.threadId
                }));
                const e = wPe(c);
                void 0 !== e && e.length > 0 && r.stateHandler.setSubagentThreadId(e, a.threadId);
              }
              return c;
            }, pPe(new L.U4S())),
            render: async (e, t) => mPe({
              taskResult: t,
              action: "create"
            }),
            serializeError: e => pPe(new L.U4S({
              result: new L.$$B({
                result: {
                  case: "error",
                  value: new L.IkE({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              })
            }))
          });
        },
        bPe = {
          portalBaseUrl: "https://cursor.com",
          portalWwwBaseUrl: "https://www.cursor.com"
        };
      const SPe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
        kPe = "https://agent-link.invalid/",
        xPe = /^(\d+)(?:-(\d+))?$/;
      function EPe(e) {
        return SPe.test(e);
      }
      function IPe(e) {
        return e.startsWith("bc-") && EPe(e.slice(3));
      }
      function TPe(e) {
        return "changes" === e || "desktop" === e;
      }
      const CPe = /^\d+$/;
      function PPe({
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
        const n = CPe.test(t) ? Number(t) : NaN,
          s = void 0 === r ? void 0 : CPe.test(r) ? Number(r) : NaN;
        return !Number.isSafeInteger(n) || n < 1 || void 0 !== s && (!Number.isSafeInteger(s) || s < n) ? "invalid" : void 0 === s ? {
          path: e,
          startLine: n
        } : {
          path: e,
          startLine: n,
          endLine: s
        };
      }
      function APe(e, t) {
        const r = function (e) {
          if ("files" !== e.get("app") || !e.has("path")) return;
          const [t, ...r] = e.getAll("path"),
            [n, ...s] = e.getAll("startLine"),
            [o, ...i] = e.getAll("endLine");
          return void 0 === t || r.length + s.length + i.length > 0 ? "invalid" : PPe({
            path: t,
            startLine: n,
            endLine: o
          });
        }(t);
        return void 0 !== r ? "invalid" === r ? {
          kind: "cloud",
          id: e
        } : {
          kind: "cloud",
          id: e,
          file: r
        } : RPe(e, t);
      }
      function RPe(e, t) {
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
      function MPe(e) {
        try {
          const t = new URL(e.trim(), kPe);
          if (t.origin !== new URL(kPe).origin || t.search.length > 0) return;
          const r = t.pathname.split("/").filter(Boolean);
          if (1 !== r.length && 2 !== r.length || t.pathname !== `/${r.join("/")}`) return;
          const [n, s] = r,
            o = t.hash.startsWith("#") ? t.hash.slice(1) : t.hash;
          if (void 0 === n || void 0 !== s && o.length > 0) return;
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
              [s] = r,
              [o] = n;
            if (void 0 === s) return;
            if (r.length > 1 || n.length > 1 || r.length + n.length < t.length || void 0 === s.value) return "invalid";
            let i;
            try {
              i = decodeURIComponent(s.value);
            } catch {
              return "invalid";
            }
            if (void 0 === o) return PPe({
              path: i
            });
            const a = xPe.exec(o.value ?? "");
            return void 0 === a?.[1] ? "invalid" : PPe({
              path: i,
              startLine: a[1],
              endLine: a[2]
            });
          }(o);
          if (void 0 !== i) return {
            id: n,
            file: i
          };
          const a = s || o || void 0;
          if (void 0 !== a && !TPe(a)) return;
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
      function JPe(e, t) {
        try {
          const r = e.trim(),
            n = r.startsWith("/agents") ? `${t.portalBaseUrl}${r}` : r,
            s = new URL(n);
          if ("https:" !== s.protocol || !function (e) {
            return new Set([new URL(e.portalBaseUrl).hostname, new URL(e.portalWwwBaseUrl).hostname]);
          }(t).has(s.hostname) || s.port.length > 0) return;
          const o = s.pathname.split("/").filter(Boolean);
          if (1 === o.length && "agents" === o[0]) {
            if ("/agents" !== s.pathname) return;
            const e = function (e) {
              for (const t of ["selectedBcId", "id"]) {
                const r = e.get(t);
                if (null !== r && IPe(r)) return r;
              }
            }(s.searchParams);
            if (void 0 === e) return;
            return APe(e, s.searchParams);
          }
          if (2 !== o.length || "agents" !== o[0] || s.pathname !== `/${o.join("/")}`) return;
          const i = o[1];
          if (void 0 === i || !IPe(i)) return;
          const a = s.searchParams.get("child-id");
          return null !== a && IPe(a) ? RPe(a, s.searchParams) : APe(i, s.searchParams);
        } catch {
          return;
        }
      }
      function OPe(e, t = bPe) {
        const r = JPe(e, t);
        if (void 0 !== r) return r;
        const n = MPe(e);
        if (void 0 === n) return;
        const {
          id: s,
          view: o,
          file: i
        } = n;
        return IPe(s) ? void 0 !== i ? "invalid" === i ? {
          kind: "cloud",
          id: s
        } : {
          kind: "cloud",
          id: s,
          file: i
        } : void 0 === o ? {
          kind: "cloud",
          id: s
        } : TPe(o) ? {
          kind: "cloud",
          id: s,
          view: o
        } : void 0 : EPe(s) && void 0 === o && void 0 === i ? {
          kind: "local",
          id: s
        } : void 0;
      }
      var BPe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        DPe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const qPe = /(`{3,}|~{3,})[\s\S]*?\1|(`+)[^\n]*?\2/g,
        NPe = /\]\(\s*<?([^\s)>]+)/g,
        FPe = /(?:\[([^\]\n]*))?\]\(\s*(<?)/g,
        UPe = /^(?:\s+(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\((?:[^()\\]|\\.)*\)))?\s*\)/,
        LPe = /#L(\d+)(?:-L?(\d+))?$/;
      function $Pe(e) {
        return e.split(/[#/?]/, 1)[0] ?? e;
      }
      function jPe(e, t) {
        return IPe(e) ? t ? `is not an agent link. Use \`${e}\`, \`${e}#changes\`, \`${e}#desktop\`, or \`${e}#file=<percent-encoded absolute POSIX path>\`.` : `is not an agent link. Use \`${e}\`, \`${e}#changes\`, or \`${e}#desktop\`.` : "is not an agent ID. A new agent's ID exists only in its CreateAgent result: link it after that result arrives, or name it without a link.";
      }
      function GPe(e, t) {
        const r = e.replace(qPe, " ");
        for (const [, e = ""] of r.matchAll(NPe)) if (e.startsWith("bc-") && void 0 === OPe(e)) return void t.addIssue({
          code: _pe.eq.custom,
          message: `\`${e}\` ${jPe($Pe(e), !1)}`
        });
      }
      function zPe(e) {
        return encodeURIComponent(e).replaceAll("(", "%28").replaceAll(")", "%29");
      }
      function WPe(e, t) {
        return e === t || e.endsWith(`/${t}`);
      }
      function HPe(e, t) {
        const r = $Pe(e),
          n = OPe(e);
        if (void 0 === n) return jPe(r, !0);
        const s = e.includes("#") ? e.slice(e.indexOf("#") + 1) : "";
        if ("cloud" !== n.kind || void 0 !== n.view || "" === s) return;
        const o = function (e, t) {
          const r = t.split("&"),
            n = r.find(e => e.startsWith("file=")),
            s = void 0 === n ? null : LPe.exec(n);
          if (void 0 === n || null === s) return;
          const [o, i, a] = s,
            c = `${e}#${n.slice(0, -o.length)}&L=${i}${void 0 === a ? "" : `-${a}`}`,
            l = OPe(c);
          return `ends its path in a \`#L\` line anchor, which Glass reads as part of the file name. Give lines as \`&L=<start>-<end>\`${1 === r.length && "cloud" === l?.kind && void 0 !== l.file?.startLine ? `: \`${c}\`` : ""}.`;
        }(r, s);
        if (void 0 !== o) return o;
        const i = void 0 === t ? void 0 : function (e, t, r) {
          const n = r.trim().replace(/^`+|`+$/g, "").replace(/\\(.)/g, "$1").trim(),
            s = t.split("&"),
            o = s.find(e => e.startsWith("L="));
          let i = s.find(e => e.startsWith("file="))?.slice(5);
          if ("" !== n && void 0 !== i) for (let t = 1; t <= 4; t++) {
            let r;
            try {
              r = decodeURIComponent(i);
            } catch {
              return;
            }
            if (WPe(r, n)) {
              if (1 === t) return;
              const n = `${e}#file=${zPe(r)}${void 0 === o ? "" : `&${o}`}`,
                s = OPe(n);
              return "cloud" === s?.kind && s.file?.path === r ? n : void 0;
            }
            if (r === i) return;
            i = r;
          }
        }(r, s, t);
        if (void 0 !== i) {
          const e = n.file?.path;
          return `has a path that matches its link text only after another decode, so the path was encoded more than once. Encode it once: \`${i}\`.${void 0 === e ? "" : ` If the file really is named \`${e.slice(e.lastIndexOf("/") + 1)}\`, make that the link text.`}`;
        }
        return void 0 === n.file ? `names no file it can open, so it would open the agent instead. Use \`${r}#file=<absolute POSIX path>\`, optionally followed by \`&L=<start>-<end>\`, with the path percent-encoded once as encodeURIComponent does plus \`(\` as \`%28\` and \`)\` as \`%29\`.` : void 0;
      }
      function KPe(e, t, r) {
        let n = 0;
        for (let s = t; s < e.length; s++) {
          const t = e[s] ?? "";
          if ("\\" === t) s++;else if (r) {
            if (">" === t) return s;
            if ("<" === t || "\n" === t) return -1;
          } else {
            if (/\s/.test(t)) return 0 === n ? s : -1;
            if ("(" === t) n++;else if (")" === t) {
              if (0 === n) return s;
              n--;
            }
          }
        }
        return -1;
      }
      function VPe(e, t) {
        const r = e.indexOf("\n", t),
          n = e.slice(t, r < 0 ? void 0 : r),
          s = n.indexOf(")"),
          o = s < 0 ? n : n.slice(0, s);
        return o.length > 200 ? `${o.slice(0, 200)}…` : o;
      }
      function YPe(e, t) {
        const r = e.replace(qPe, e => " ".repeat(e.length)),
          n = new Map();
        for (const t of r.matchAll(FPe)) {
          const [s, o, i] = t,
            a = t.index + s.length;
          if (!r.startsWith("bc-", a)) continue;
          const c = "<" === i,
            l = KPe(r, a, c);
          if (l < 0 || !UPe.test(r.slice(c ? l + 1 : l))) {
            n.set(VPe(e, c ? a - 1 : a), c ? "shows as plain text, because Markdown reads only what is inside `<…>` as the link target and text follows the `>`. Remove the `<` and `>`." : "shows as plain text, because a space, a line break, or a `(` without its `)` ends a Markdown link target. Percent-encode the path once, with spaces as `%20`, `(` as `%28` and `)` as `%29`.");
            continue;
          }
          const u = e.slice(a, l);
          if (n.has(u)) continue;
          const d = HPe(u, void 0 === o ? void 0 : e.slice(t.index + 1, t.index + 1 + o.length));
          void 0 !== d && n.set(u, d);
        }
        0 !== n.size && t.addIssue({
          code: _pe.eq.custom,
          message: ["These links would not open what they name:", ...[...n].map(([e, t]) => `- \`${e}\` ${t}`), "Fix each one and send the message again, or name the file or agent without a link."].join("\n")
        });
      }
      function QPe(e) {
        return new L.Dm_({
          tool: {
            case: "sendMessageToolCall",
            value: e
          }
        });
      }
      function XPe({
        message: e,
        replyTo: t
      }) {
        return new KO.Xg({
          message: {
            case: "text",
            value: new KO.bj({
              content: e
            })
          },
          ...(void 0 !== t && t.length > 0 ? {
            replyTo: t
          } : {})
        });
      }