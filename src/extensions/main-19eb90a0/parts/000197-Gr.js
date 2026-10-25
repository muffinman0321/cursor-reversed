function Gr(e, t) {
        return new Be(e, jr({
          errorMessage: "This operation is not allowed in readonly mode. The subagent was launched with readonly: true, which restricts write operations.",
          wrapShell: t,
          includeWriteBackgroundShellStdin: !1
        }));
      }
      function zr(e) {
        return new Me(e, jr({
          errorMessage: "This operation is not allowed in readonly mode. The subagent was launched with readonly: true, which restricts shell, write, delete, and MCP operations.",
          wrapShell: !0,
          includeWriteBackgroundShellStdin: !0
        }));
      }
      const Hr = Te(fe, e => new N(e, qe("recordScreenArgs"), Oe("recordScreenResult")), (e, t) => {
          t.register(new P(e, Ne("recordScreenArgs"), De("recordScreenResult")));
        }),
        Wr = Te(ye, e => new N(e, qe("requestContextArgs"), Oe("requestContextResult")), (e, t) => {
          t.register(new P(e, Ne("requestContextArgs"), De("requestContextResult")));
        });
      var Kr = r(89396);
      function Vr(e) {
        const t = e.clone();
        return t.rules = [], t.nonFileRules = [], t.cloudRule = void 0, t.agentSkills = [], t.skillOptions = void 0, t.customSubagents = [], t.tools = [], t.mcpInstructions = [], t.mcpFileSystemOptions = void 0, t.mcpMetaToolOptions = void 0, {
          dynamicContext: t,
          rules: new Kr.T3({
            rules: e.rules.map(e => e.clone()),
            nonFileRules: e.nonFileRules.map(e => e.clone()),
            cloudRule: e.cloudRule
          }),
          skills: new Kr.CB({
            agentSkills: e.agentSkills.map(e => e.clone()),
            skillOptions: e.skillOptions?.clone()
          }),
          subagents: new Kr.yb({
            customSubagents: e.customSubagents.map(e => e.clone())
          }),
          mcps: new Kr.vB({
            tools: e.tools.map(e => e.clone()),
            mcpInstructions: e.mcpInstructions.map(e => e.clone()),
            mcpFileSystemOptions: e.mcpFileSystemOptions?.clone(),
            mcpMetaToolOptions: e.mcpMetaToolOptions?.clone()
          })
        };
      }
      var Yr = r(82589);
      const Zr = Te(we, e => new N(e, qe("shellAllowlistPrecheckArgs"), Oe("shellAllowlistPrecheckResult")), (e, t) => {
          t.register(new P(e, Ne("shellAllowlistPrecheckArgs"), De("shellAllowlistPrecheckResult")));
        }),
        Qr = Te(V, e => new N(e, qe("forceBackgroundShellArgs"), Oe("forceBackgroundShellResult")), (e, t) => {
          t.register(new P(e, Ne("forceBackgroundShellArgs"), De("forceBackgroundShellResult")));
        });
      function Xr(e, t) {
        e.hookApprovalRequirement = void 0 !== t ? new Ar.In(t) : void 0;
      }
      function en(e) {
        return e.hookApprovalRequirement;
      }
      function tn(e) {
        return new Ar.In({
          kind: Ar.b.FORCE_PROMPT,
          reason: e
        });
      }
      function rn(e) {
        return e?.kind === Ar.b.FORCE_PROMPT;
      }
      var nn = r(18846);
      const sn = Te(be, e => new N(e, qe("smartModeClassifierArgs"), Oe("smartModeClassifierResult")), (e, t) => {
        t.register(new P(e, Ne("smartModeClassifierArgs"), De("smartModeClassifierResult")));
      });
      var on = r(39738),
        an = r(12544);
      const cn = "Sub-agent is currently running. You may send the follow-up message when it has completed.",
        ln = (0, ut.cF)(Symbol("pendingSubagentReplay"), void 0);
      function un(e) {
        return `Too many local subagents are already running (limit: ${e.maxRunning}). Wait for running subagents to finish (or collect background subagent results) before starting another one.`;
      }
      const dn = "If you intended to interrupt this agent, you may retry with `interrupt` set to true";
      class pn extends Error {
        constructor(e, t) {
          super(e), this.name = "SubagentHostError", this.agentId = t?.agentId, this.cause = t?.cause;
        }
      }
      function mn(e) {
        const t = new Map(),
          r = new Map();
        async function n(t, r, n) {
          let s;
          try {
            s = await e.createOrResumeSession(t, r);
            const o = await e.runSession(t, s, r, {
              execId: n?.execId
            });
            return "error" === o.status ? new an.vS({
              result: {
                case: "error",
                value: new an.od({
                  agentId: s,
                  error: o.error
                })
              }
            }) : "aborted" === o.status ? new an.vS({
              result: {
                case: "error",
                value: new an.od({
                  agentId: s,
                  error: o.error ?? "Subagent was aborted by the user"
                })
              }
            }) : "background" === o.status ? new an.vS({
              result: {
                case: "success",
                value: new an.HJ({
                  agentId: s,
                  finalMessage: o.finalMessage,
                  toolCallCount: o.toolCallCount ?? 0,
                  backgroundReason: o.backgroundReason,
                  transcriptPath: o.transcriptPath
                })
              }
            }) : new an.vS({
              result: {
                case: "success",
                value: new an.HJ({
                  agentId: s,
                  finalMessage: o.finalMessage,
                  toolCallCount: o.toolCallCount ?? 0
                })
              }
            });
          } catch (t) {
            if (s && e.releaseSession && e.releaseSession(s), t instanceof on.l4) throw t;
            const n = t instanceof Error ? t.message : String(t),
              o = s ?? function (e) {
                if (e instanceof pn && e.agentId) return e.agentId;
                if (!e || "object" != typeof e) return;
                const t = e;
                return "string" == typeof t.agentId ? t.agentId : void 0;
              }(t) ?? r.resumeAgentId;
            return new an.vS({
              result: {
                case: "error",
                value: new an.od({
                  ...(o ? {
                    agentId: o
                  } : {}),
                  error: n
                })
              }
            });
          }
        }
        return {
          execute(e, s, o) {
            const i = function (e) {
              if (e.toolCallId && e.parentConversationId) return [e.parentConversationId, e.toolCallId, e.resumeAgentId ?? "", e.forkAgentId ?? ""].join("\0");
            }(s);
            if (void 0 === i) return n(e, s, o);
            const a = r.get(i);
            if (void 0 !== a) return Promise.resolve(a);
            const c = t.get(i);
            if (void 0 !== c) return c;
            const l = n(e, s, o).then(e => ("success" === e.result.case && (r.set(i, e), r.size > 1e3 && r.delete(r.keys().next().value)), e)).finally(() => {
              t.delete(i);
            });
            return t.set(i, l), l;
          }
        };
      }
      const hn = Te(ke, e => new N(e, qe("subagentArgs"), Oe("subagentResult")), (e, t) => {
          t.register(new P(e, Ne("subagentArgs"), De("subagentResult")));
        }),
        fn = Te(Se, e => new N(e, qe("subagentAwaitArgs"), Oe("subagentAwaitResult")), (e, t) => {
          t.register(new P(e, Ne("subagentAwaitArgs"), De("subagentAwaitResult")));
        }),
        gn = Te(Y, e => new N(e, qe("forceBackgroundSubagentArgs"), Oe("forceBackgroundSubagentResult")), (e, t) => {
          t.register(new P(e, Ne("forceBackgroundSubagentArgs"), De("forceBackgroundSubagentResult")));
        });
      const yn = {
        segmentChunks: [],
        assistantCandidate: void 0,
        candidateDisplacedByPlan: void 0,
        finalSummary: void 0
      };
      class wn {
        constructor() {
          this.currentSegmentChunks = [];
        }
        onUpdate(e) {
          switch (e.message.case) {
            case "textDelta":
              return void this.currentSegmentChunks.push(e.message.value.text);
            case "toolCallStarted":
            case "toolCallCompleted":
              {
                this.closeSegment();
                const {
                    callId: t,
                    toolCall: r
                  } = e.message.value,
                  n = function (e) {
                    switch (e?.tool.case) {
                      case "sendFinalSummaryToolCall":
                      case "communicateUpdateToolCall":
                        return function (e) {
                          const t = e?.trim();
                          return t && t.length > 0 ? t : void 0;
                        }(e.tool.value.args?.finalSummary);
                      default:
                        return;
                    }
                  }(r);
                void 0 !== n && (this.finalSummary = n);
                const s = function (e) {
                  if ("createPlanToolCall" !== e?.tool.case) return;
                  const t = e.tool.value.args?.plan;
                  if ("string" != typeof t || 0 === t.trim().length) return;
                  return `Plan written to ${e.tool.value.result?.planUri?.trim() || "unknown plan file"}:\n${t}`;
                }(r);
                return void (void 0 !== s ? ("plan" === this.assistantCandidate?.kind && this.assistantCandidate.callId === t || (this.candidateDisplacedByPlan = this.assistantCandidate), this.assistantCandidate = {
                  kind: "plan",
                  callId: t,
                  value: s
                }) : "plan" === this.assistantCandidate?.kind && this.assistantCandidate.callId === t && (this.assistantCandidate = this.candidateDisplacedByPlan, this.candidateDisplacedByPlan = void 0));
              }
            case "stepCompleted":
            case "turnEnded":
              return void this.closeSegment();
            default:
              return;
          }
        }
        snapshot() {
          return {
            segmentChunks: [...this.currentSegmentChunks],
            assistantCandidate: this.assistantCandidate,
            candidateDisplacedByPlan: this.candidateDisplacedByPlan,
            finalSummary: this.finalSummary
          };
        }
        restore(e) {
          this.currentSegmentChunks = [...e.segmentChunks], this.assistantCandidate = e.assistantCandidate, this.candidateDisplacedByPlan = e.candidateDisplacedByPlan, this.finalSummary = e.finalSummary;
        }
        finalize() {
          this.closeSegment();
          let e = this.assistantCandidate?.value;
          if (void 0 === e) {
            if (void 0 === this.finalSummary) return;
            e = "No output";
          }
          return void 0 === this.finalSummary ? e : ["<user_visible_high_level_summary>", this.finalSummary, "</user_visible_high_level_summary>", "<response>", e, "</response>"].join("\n");
        }
        closeSegment() {
          if (0 === this.currentSegmentChunks.length) return;
          const e = this.currentSegmentChunks.join("");
          this.currentSegmentChunks = [], "" !== e.trim() && (this.assistantCandidate = {
            kind: "text",
            value: e
          });
        }
      }
      function vn(e, t) {
        switch (e.status) {
          case "idle":
            return function (e, t) {
              switch (t.type) {
                case "startRun":
                  return {
                    nextState: {
                      status: "running",
                      runId: t.runId,
                      abort: t.abort
                    },
                    effects: []
                  };
                case "queueResume":
                  return void 0 === t.targetRunId ? {
                    nextState: e,
                    effects: []
                  } : {
                    nextState: {
                      status: "runningWithQueuedResume",
                      runId: t.targetRunId,
                      queuedResume: t.queuedResume
                    },
                    effects: []
                  };
                case "runFinished":
                case "clearQueuedResume":
                case "abort":
                case "release":
                  return {
                    nextState: e,
                    effects: []
                  };
                default:
                  throw new Error(`Unhandled idle-state event: ${String(t)}`);
              }
            }(e, t);
          case "running":
            return function (e, t) {
              switch (t.type) {
                case "startRun":
                  return {
                    nextState: {
                      status: "running",
                      runId: t.runId,
                      abort: t.abort
                    },
                    effects: [{
                      type: "abortActiveRun",
                      abort: e.abort
                    }]
                  };
                case "queueResume":
                  return {
                    nextState: {
                      status: "runningWithQueuedResume",
                      runId: e.runId,
                      abort: e.abort,
                      queuedResume: t.queuedResume
                    },
                    effects: []
                  };
                case "runFinished":
                  return t.runId !== e.runId ? {
                    nextState: e,
                    effects: []
                  } : {
                    nextState: {
                      status: "idle"
                    },
                    effects: []
                  };
                case "clearQueuedResume":
                case "release":
                  return {
                    nextState: e,
                    effects: []
                  };
                case "abort":
                  return {
                    nextState: {
                      status: "idle"
                    },
                    effects: [{
                      type: "abortActiveRun",
                      abort: e.abort
                    }]
                  };
                default:
                  throw new Error(`Unhandled running-state event: ${String(t)}`);
              }
            }(e, t);
          case "runningWithQueuedResume":
            return function (e, t) {
              switch (t.type) {
                case "startRun":
                  return {
                    nextState: {
                      status: "runningWithQueuedResume",
                      runId: t.runId,
                      abort: t.abort,
                      queuedResume: e.queuedResume
                    },
                    effects: [{
                      type: "abortActiveRun",
                      abort: e.abort
                    }]
                  };
                case "queueResume":
                  return {
                    nextState: {
                      ...e,
                      queuedResume: t.mergeQueuedResume(e.queuedResume, t.queuedResume)
                    },
                    effects: []
                  };
                case "runFinished":
                  return t.runId !== e.runId ? {
                    nextState: e,
                    effects: []
                  } : {
                    nextState: {
                      status: "running",
                      runId: e.runId,
                      abort: e.abort
                    },
                    effects: [{
                      type: "startQueuedRun",
                      sourceRunId: e.runId,
                      queuedResume: e.queuedResume
                    }]
                  };
                case "clearQueuedResume":
                  return {
                    nextState: {
                      status: "running",
                      runId: e.runId,
                      abort: e.abort
                    },
                    effects: []
                  };
                case "abort":
                  return {
                    nextState: {
                      status: "idle"
                    },
                    effects: [{
                      type: "abortActiveRun",
                      abort: e.abort
                    }]
                  };
                case "release":
                  return {
                    nextState: e,
                    effects: []
                  };
                default:
                  throw new Error(`Unhandled runningWithQueuedResume-state event: ${String(t)}`);
              }
            }(e, t);
          default:
            return {
              nextState: e,
              effects: []
            };
        }
      }
      class _n {
        constructor(e = {}) {
          this.options = e, this.states = new Map(), this.runCounterBySession = new Map(), this.dispatchQueueBySession = new Map(), this.dispatchInProgress = new Set(), this.releaseRequestedBySession = new Set();
        }
        getState(e) {
          return this.states.get(e) ?? {
            status: "idle"
          };
        }
        isBusy(e) {
          return "idle" !== this.getState(e).status;
        }
        startRun(e, t) {
          const r = this.nextRunId(e);
          return this.enqueueEvent(e, {
            type: "startRun",
            runId: r,
            abort: t?.abort
          }), r;
        }
        queueResume(e, t) {
          this.enqueueEvent(e, {
            type: "queueResume",
            queuedResume: t.queuedResume,
            targetRunId: t.targetRunId,
            mergeQueuedResume: t.mergeQueuedResume
          });
        }
        finishRun(e, t) {
          this.enqueueEvent(e, {
            type: "runFinished",
            runId: t
          });
        }
        clearQueuedResume(e) {
          this.enqueueEvent(e, {
            type: "clearQueuedResume"
          });
        }
        abort(e) {
          this.enqueueEvent(e, {
            type: "abort"
          });
        }
        release(e) {
          this.enqueueEvent(e, {
            type: "release"
          });
        }
        nextRunId(e) {
          const t = (this.runCounterBySession.get(e) ?? 0) + 1;
          return this.runCounterBySession.set(e, t), t;
        }
        enqueueEvent(e, t) {
          const r = this.dispatchQueueBySession.get(e) ?? [];
          r.push(t), this.dispatchQueueBySession.set(e, r), this.drainEventQueue(e);
        }
        drainEventQueue(e) {
          if (this.dispatchInProgress.has(e)) return;
          let t;
          this.dispatchInProgress.add(e);
          try {
            const r = this.dispatchQueueBySession.get(e);
            if (!r) return;
            for (; r.length > 0;) {
              const n = r.shift();
              if (n) try {
                this.processEvent(e, n);
              } catch (e) {
                t ??= e;
              }
            }
          } finally {
            this.dispatchQueueBySession.delete(e), this.dispatchInProgress.delete(e);
          }
          if (t) throw t;
        }
        processEvent(e, t) {
          const r = this.getState(e),
            {
              nextState: n,
              effects: s
            } = vn(r, t);
          this.states.set(e, n), this.options.onStateChange?.({
            sessionId: e,
            previousState: r,
            nextState: n
          });
          for (const t of s) switch (t.type) {
            case "abortActiveRun":
              t.abort?.();
              break;
            case "startQueuedRun":
              this.options.onQueuedRunReady?.({
                sessionId: e,
                sourceRunId: t.sourceRunId,
                queuedResume: t.queuedResume
              });
              break;
            default:
              throw new Error(`Unhandled lifecycle manager effect: ${String(t)}`);
          }
          const o = this.getState(e);
          "release" === t.type && "idle" !== o.status && this.releaseRequestedBySession.add(e), "idle" !== o.status || "release" !== t.type && !this.releaseRequestedBySession.has(e) || (this.states.delete(e), this.runCounterBySession.delete(e), this.releaseRequestedBySession.delete(e));
        }
      }
      function bn(e) {
        return "string" == typeof e && e.trim().length > 0;
      }
      function Sn(e) {
        return `--- Cursor Command: ${e} ---`;
      }
      function kn(e, t) {
        const r = t.filter(t => t.content.length > 0 && !e.includes(Sn(t.name)));
        if (0 === r.length) return e;
        return `<cursor_commands>\n${r.map(e => `${Sn(e.name)}\n${e.content}\n--- End Command ---`).join("\n")}\n</cursor_commands>\n\n${e}`;
      }
      var In = r(83508);
      const xn = Te(Ie, e => new N(e, qe("webFetchAllowlistPrecheckArgs"), Oe("webFetchAllowlistPrecheckResult")), (e, t) => {
        t.register(new P(e, Ne("webFetchAllowlistPrecheckArgs"), De("webFetchAllowlistPrecheckResult")));
      });