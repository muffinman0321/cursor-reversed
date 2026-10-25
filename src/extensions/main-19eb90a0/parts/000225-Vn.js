function Vn(e) {
        if (0 === e.trim().length) throw new Error("sessionId is required");
        (0, Mr.M)(e);
      }
      var Yn = r(78877),
        Zn = r(49273),
        Qn = r(66797);
      const Xn = (0, s.h)("@anysphere/agent-host:memory-telemetry");
      function es(e, t) {
        Xn.debug((0, o.q6)(), `Agent host memory telemetry: ${e}`, {
          error: String(t)
        });
      }
      const ts = "agent_host.memory.sessions",
        rs = "agent_host.memory.turn_running_sessions",
        ns = "agent_host.memory.subagent_sessions",
        ss = "agent_host.memory.event_log_total_events",
        os = "agent_host.memory.event_log_max_events",
        is = "agent_host.memory.oldest_session_age_ms",
        as = "agent_host.memory.process.heap_used_mb",
        cs = "agent_host.memory.process.heap_limit_mb",
        ls = "agent_host.memory.process.external_mb",
        us = "agent_host.memory.process.array_buffers_mb",
        ds = "agent_host.memory.process.rss_mb";
      function ps(e) {
        for (const t of e.turns.values()) if ("running" === t.state) return !0;
        return !1;
      }
      function ms() {
        const e = (0, Yn.getHeapStatistics)(),
          t = process.memoryUsage();
        return {
          heapUsedBytes: e.used_heap_size,
          heapLimitBytes: e.heap_size_limit,
          externalBytes: t.external,
          arrayBuffersBytes: t.arrayBuffers,
          rssBytes: t.rss
        };
      }
      function hs(e) {
        const t = e.now ?? Date.now,
          r = e.sampleProcess ?? ms;
        let n,
          s = !1;
        const o = t => {
            try {
              !function (e, t) {
                const r = {
                    [Qn.y3]: t.surface,
                    trigger: t.trigger
                  },
                  {
                    stats: n,
                    process: s
                  } = t,
                  o = (t, n) => {
                    e.distribution({
                      stat: t,
                      value: n,
                      tags: r
                    });
                  };
                o(ts, n.sessions), o(rs, n.sessionsWithRunningTurn), o(ns, n.subagentSessions), o(ss, n.eventLogEventsTotal), o(os, n.eventLogEventsMax), o(is, n.oldestSessionAgeMs), o(as, fs(s.heapUsedBytes)), o(cs, fs(s.heapLimitBytes)), o(ls, fs(s.externalBytes)), o(us, fs(s.arrayBuffersBytes)), o(ds, fs(s.rssBytes));
              }(e.metrics, {
                surface: e.surface,
                trigger: t,
                stats: e.stats(),
                process: r()
              });
            } catch (t) {
              try {
                e.onError?.(t);
              } catch (e) {
                es("sample failure report threw", e);
              }
            }
          },
          i = (0, Zn.H)(e.clock ?? Zn.l, 6e4, async () => {
            o("interval");
          });
        return {
          noteTurnEnded() {
            if (s) return;
            let e;
            try {
              e = t();
            } catch (e) {
              return void es("turn end clock read threw", e);
            }
            void 0 !== n && e - n < 5e3 || (n = e, o("turn_end"));
          },
          dispose() {
            s = !0, i.dispose();
          }
        };
      }
      function fs(e) {
        return Math.round(e / 1048576);
      }
      class gs {
        constructor(e) {
          this.sessions = new Map(), this.now = e.now ?? Date.now, this.surface = e.surface, this.sampler = hs({
            ...e,
            stats: () => this.memoryStats()
          });
        }
        noteSessionHosted(e, t) {
          try {
            this.sessions.set(e, {
              session: new WeakRef(t),
              hostedAtMs: this.now()
            });
          } catch (e) {
            es("hosted session not recorded", e);
          }
        }
        noteSessionDeleted(e) {
          this.sessions.delete(e);
        }
        memoryStats() {
          return function (e, t) {
            let r = 0,
              n = 0,
              s = 0,
              o = 0,
              i = 0,
              a = 0;
            for (const {
              session: c,
              hostedAtMs: l
            } of e) {
              r += 1, ps(c) && (n += 1), void 0 !== c.parent && (s += 1);
              const e = c.events.getInMemoryEventCount();
              o += e, i = Math.max(i, e), a = Math.max(a, t - l);
            }
            return {
              sessions: r,
              sessionsWithRunningTurn: n,
              subagentSessions: s,
              eventLogEventsTotal: o,
              eventLogEventsMax: i,
              oldestSessionAgeMs: a
            };
          }(this.liveSessions(), this.now());
        }
        noteTurnEnded() {
          this.sampler.noteTurnEnded();
        }
        dispose() {
          this.sessions.clear();
          try {
            this.sampler.dispose();
          } catch (e) {
            es("sampler dispose threw", e);
          }
        }
        *liveSessions() {
          for (const [e, t] of this.sessions) {
            const r = t.session.deref();
            void 0 === r || r.deleted ? this.sessions.delete(e) : yield {
              session: r,
              hostedAtMs: t.hostedAtMs
            };
          }
        }
      }
      var ys = r(1837),
        ws = r(8898);
      class vs {
        constructor(e) {
          this.open = e, this.closed = !1;
        }
        get items() {
          return this.opened().items;
        }
        transaction(e) {
          return this.opened().transaction(e);
        }
        close() {
          this.closed = !0, this.store?.close();
        }
        opened() {
          if (void 0 === this.store) {
            if (this.closed) throw new Error("Agent host global store is closed");
            this.store = this.open();
          }
          return this.store;
        }
      }
      var _s = r(67640),
        bs = r(14170),
        Ss = r(89396);
      const ks = {
          shell: st.aZc.SHELL,
          subagent: st.aZc.SUBAGENT
        },
        Is = {
          success: st.uHL.SUCCESS,
          error: st.uHL.ERROR,
          aborted: st.uHL.ABORTED
        };
      const xs = (0, s.h)("agent-host:background-work-registry");
      class Es extends n.R10 {
        constructor(e) {
          super(), this.ctx = e, this.wakeupTurnByTaskId = new Map();
        }
        setOnCompletionEnqueued(e) {
          this.completionCallback = e;
        }
        setOnWorkChanged(e) {
          this.workChangedCallback = e;
        }
        rememberWakeupTurn(e) {
          this.wakeupTurnByTaskId.set(e.taskId, e.turnId);
        }
        findExactWakeupTurn(e) {
          if (0 === e.length) return;
          const t = [...new Set(e)],
            r = t.map(e => this.wakeupTurnByTaskId.get(e)),
            n = r[0];
          if (void 0 === n || r.some(e => e !== n)) return;
          let s = 0;
          for (const e of this.wakeupTurnByTaskId.values()) e === n && (s += 1);
          return s === t.length ? n : void 0;
        }
        forgetWakeupTurnsForTurn(e) {
          for (const [t, r] of this.wakeupTurnByTaskId) r === e && this.wakeupTurnByTaskId.delete(t);
        }
        upsertWork(...e) {
          this.wakeupTurnByTaskId.delete(e[0].id), super.upsertWork(...e), this.workChangedCallback?.();
        }
        clearWork(...e) {
          const t = super.clearWork(...e);
          return t && this.workChangedCallback?.(), t;
        }
        abortWork(...e) {
          const t = super.abortWork(...e);
          return t && this.workChangedCallback?.(), t;
        }
        abortAllWork(...e) {
          const t = super.abortAllWork(...e);
          return t > 0 && this.workChangedCallback?.(), t;
        }
        enqueue(...e) {
          const t = this.getWakeupRevision();
          super.enqueue(...e);
          const r = this.getWakeupRevision() > t;
          r && this.completionCallback?.(), this.logEnqueueOutcome(e[0], r);
        }
        logEnqueueOutcome(e, t) {
          void 0 !== this.ctx && xs.info(this.ctx, "agent.background_wakeup_enqueue", {
            event: "agent.background_wakeup_enqueue",
            outcome: t ? "enqueued" : "dropped",
            wakeup_id: e.id,
            conversation_id: e.conversationId,
            source: e.source,
            task_id: e.payload.taskId,
            work_kind: e.payload.kind,
            completion_status: e.payload.status
          });
        }
      }
      const Cs = (0, s.h)("agent-host:replace-re2js");
      const Ts = {
        ok: Rr.$T.OK,
        http_error: Rr.$T.HTTP_ERROR,
        error: Rr.$T.ERROR,
        aborted: Rr.$T.ABORTED
      };
      function Ps(e) {
        return new Rr.Zb({
          ...e,
          outcome: Ts[e.outcome]
        });
      }
      var As = r(66608);
      const Js = (0, s.h)("agent-host:hosted-child-request-context");
      function Rs(e) {
        const t = (0, As.yj)(e);
        return t.searchConversationsEnabled = !1, t.conversationNotesListing = void 0, void 0 !== t.env && (t.env.agentConversationNotesFolder = ""), t;
      }
      function Bs(e, t, r) {
        !1 === e.customSubagentsInfoComplete && void 0 !== t && (e.customSubagents = [...t], e.customSubagentsInfoComplete = !0), e.env?.projectFolder || void 0 === r || (e.env ??= new Ss.GE(), e.env.projectFolder = r);
      }
      function Ms(e, t) {
        return void 0 === t ? e : new n.dwX(e, [(0, n.VNS)(n.MZM, {
          execute: async () => new Ss._G({
            result: {
              case: "success",
              value: new Ss.yW({
                requestContext: Rs(t)
              })
            }
          })
        })]);
      }
      var qs = r(18130),
        Os = r(829),
        Ds = r(28780),
        Ns = r(18951),
        Us = r(60544),
        Fs = r(3411);
      async function $s(e) {
        const t = e.conversationActionManager ?? new Fs.h();
        return "userMessageAction" === e.action.action.case && (e.action.action.value.sendToInteractionListener = !0), await e.adapter.run({
          ctx: e.ctx,
          conversationState: e.conversationState,
          action: e.action,
          modelDetails: e.modelDetails,
          interactionListener: e.interactionListener,
          resources: e.resources,
          blobStore: e.blobStore,
          conversationActionManager: t,
          checkpointHandler: e.checkpointHandler,
          mcpTools: e.mcpTools ?? [],
          runOptions: e.runOptions
        }), {
          conversationActionManager: t
        };
      }
      function Ls(e, t, r) {
        const n = function (e, t = new tn.ve()) {
          const r = new tn.We(),
            n = (0, tn.sh)(e),
            s = new tn.pH(t, r);
          return s.setMetadata("agentId", n.agentId), s.setMetadata("latestRootBlobId", n.latestRootBlobId), s.setMetadata("name", n.name), s.setMetadata("createdAt", n.createdAt), s.setMetadata("mode", n.mode), s.setMetadata("isRunEverything", n.isRunEverything), s.setMetadata("lastUsedModel", n.lastUsedModel), s.setMetadata("lastDebugServerPort", n.lastDebugServerPort), s.setMetadata("currentPlanUri", n.currentPlanUri), s;
        }(e ?? crypto.randomUUID(), t);
        let s = r ?? n.getConversationStateStructure();
        return {
          getConversationState: () => s,
          getBlobStore: () => n.getBlobStore(),
          async handleCheckpoint(e, t) {
            s = t, await n.handleCheckpoint(e, t);
          },
          createFork: async (e, t) => Ls(t.sessionId, n.getBlobStore())
        };
      }
      var js = r(51455),
        Gs = r(24804);
      const zs = (0, s.h)("agent-host:subagent-transcript-writer");
      async function Hs(e, t) {
        await (0, js.mkdir)((0, I.dirname)(e), {
          recursive: !0
        }), await (0, js.writeFile)(e, t, "utf-8");
      }
      function Ws(e) {
        const t = e.spec;
        if (void 0 === t) return;
        const r = "function" == typeof t.projectDir ? t.projectDir() : t.projectDir;
        return r ? new Ks({
          projectDir: r,
          conversationId: e.conversationId,
          parentConversationId: e.parentConversationId,
          blobStore: e.blobStore
        }) : void 0;
      }
      class Ks {
        constructor(e) {
          this.writeChain = Promise.resolve(), this.conversationId = e.conversationId;
          const t = (t, r) => (0, I.join)(e.projectDir, (0, Gs.sk)({
            conversationId: t,
            ext: r,
            kind: "subagent",
            parentConversationId: e.parentConversationId
          }));
          this.transcriptPath = t(e.conversationId, "jsonl"), this.transcriptStore = new Gs.YF(e.projectDir, e.blobStore, Hs, {
            writeText: !1,
            writeJsonl: !0,
            pathResolver: t
          });
        }
        getTranscriptPath() {
          return this.transcriptPath;
        }
        async ensureTranscriptFile(e) {
          let t;
          return await this.enqueueWrite(e, async () => {
            await (0, js.mkdir)((0, I.dirname)(this.transcriptPath), {
              recursive: !0
            }), await (0, js.writeFile)(this.transcriptPath, "", {
              flag: "a"
            }), t = this.transcriptPath;
          }), t;
        }
        writeFromState(e, t) {
          this.enqueueWrite(e, async () => {
            await this.transcriptStore.writeFromStateFull(e, t, this.conversationId);
          });
        }
        writeTurnEnded(e, t, r) {
          return this.enqueueWrite(e, async () => {
            await this.transcriptStore.writeFromStateFull(e, t, this.conversationId, {
              turnEnded: r
            });
          });
        }
        waitForPendingWrites() {
          return this.writeChain;
        }
        enqueueWrite(e, t) {
          return this.writeChain = this.writeChain.then(async () => {
            try {
              await t();
            } catch (t) {
              zs.warn(e, "Subagent transcript write failed", {
                conversationId: this.conversationId,
                error: String(t)
              });
            }
          }), this.writeChain;
        }
      }
      const Vs = "Await timed out while task is still running";
      function Ys(e) {
        if (!Boolean(e.resumeAgentId && !(0, n.UOG)(e.prompt) && !0 === e.readonly && !0 !== e.runInBackground)) return !1;
        if (0 === (e.parentConversationId ?? "").trim().length) throw new Error(`Missing parentConversationId for subagent await/status check (subagentId: ${e.resumeAgentId})`);
        return !0;
      }
      async function Zs(e, t, r) {
        const s = e.getTrackedBackgroundRun(t);
        return s ? Xs(s, r.signal) : e.isBackgroundRunBusy(t) ? async function (e, t, r) {
          for (; e.isBackgroundRunBusy(t);) {
            if (r.signal.aborted) return {
              status: "error",
              error: Vs
            };
            const n = e.getTrackedBackgroundRun(t);
            if (n) return Xs(n, r.signal);
            await Qs(r.withDetached().withTimeout(50).signal);
          }
          return {
            status: "completed",
            toolCallCount: 0
          };
        }(e, t, r) : !0 === e.isHostedTaskRunClaimed?.(t) ? {
          status: "error",
          error: n.y7k
        } : {
          status: "error",
          error: `No background subagent found for id: ${t}`
        };
      }
      function Qs(e) {
        return new Promise(t => {
          e.aborted ? t() : e.addEventListener("abort", () => t(), {
            once: !0
          });
        });
      }
      async function Xs(e, t) {
        if (t.aborted) return {
          status: "error",
          error: Vs
        };
        const r = {
          status: "error",
          error: Vs
        };
        return new Promise(n => {
          const s = () => {
            n(r);
          };
          t.addEventListener("abort", s, {
            once: !0
          }), e.promise.then(n).finally(() => t.removeEventListener("abort", s));
        });
      }
      async function eo(e, t, r) {
        const n = r.agentId,
          s = e.getTrackedBackgroundRun(n);
        if (void 0 === s) return e.isBackgroundRunBusy(n) || !0 === e.isHostedTaskRunClaimed?.(n) ? to(n) : new lr.zJ({
          result: {
            case: "notFound",
            value: new lr.Hq({
              agentId: n
            })
          }
        });
        const o = await function (e, t, r) {
          if (r.signal.aborted) return Promise.resolve(void 0);
          const [n, s] = r.withTimeoutAndCancel(Math.max(0, t));
          return new Promise(t => {
            const r = () => {
              t(void 0);
            };
            n.signal.addEventListener("abort", r, {
              once: !0
            }), e.promise.then(t).finally(() => {
              n.signal.removeEventListener("abort", r), s();
            });
          });
        }(s, r.timeoutMs, t);
        if (void 0 === o) return to(n, s.transcriptPath);
        switch (o.status) {
          case "completed":
            return new lr.zJ({
              result: {
                case: "complete",
                value: new lr.bE({
                  agentId: n,
                  toolCallCount: o.toolCallCount ?? 0,
                  transcriptPath: s.transcriptPath,
                  ...(void 0 === o.finalMessage ? {} : {
                    finalMessage: o.finalMessage
                  })
                })
              }
            });
          case "background":
            return to(n, s.transcriptPath);
          case "aborted":
          case "error":
            return new lr.zJ({
              result: {
                case: "error",
                value: new lr.Y({
                  agentId: n,
                  error: o.error ?? "Subagent was aborted"
                })
              }
            });
          default:
            return o;
        }
      }
      function to(e, t) {
        return new lr.zJ({
          result: {
            case: "stillRunning",
            value: new lr.L5({
              agentId: e,
              transcriptPath: t
            })
          }
        });
      }
      var ro = r(23152),
        no = r(78069);
      class so {
        constructor(e) {
          this.options = e, this.replayByToolCallId = new Map(), this.executionByToolCallId = new Map(), this.verifiedReplayChildIds = new Set();
        }
        clearReplayForExplicitContinuation(e) {
          (e.resumeAgentId || e.forkAgentId) && this.replayByToolCallId.delete(e.toolCallId.trim());
        }
        async findIndexedReplayChild(e, t) {
          const r = this.options.findExistingChildSessionId,
            n = this.freshToolCallId(e);
          if (void 0 === r || t || void 0 === n) return;
          const s = (await r({
            parentToolCallId: n
          }))?.trim();
          return void 0 !== s && this.options.isValidChildSessionId(s) ? s : void 0;
        }
        rememberVerifiedReplayChild(e) {
          if (!this.verifiedReplayChildIds.has(e) && this.verifiedReplayChildIds.size >= 100) {
            const e = this.verifiedReplayChildIds.values().next().value;
            void 0 !== e && this.verifiedReplayChildIds.delete(e);
          }
          this.verifiedReplayChildIds.add(e);
        }
        takeVerifiedReplayChild(e) {
          return this.verifiedReplayChildIds.delete(e);
        }
        async claim({
          args: e,
          proposedChildSessionId: t,
          indexedChildSessionId: r
        }) {
          const n = this.options.store,
            s = this.freshToolCallId(e);
          if (!this.options.enabled || void 0 === n || void 0 === s) return;
          const o = await n.claim({
            parentSessionId: this.options.parentSessionId,
            rootSessionId: this.rootSessionId(),
            parentToolCallId: s,
            proposedChildSessionId: r ?? t
          });
          if (!this.options.isValidChildSessionId(o.invocation.childSessionId)) throw new Error(`Durable Task invocation has invalid child session id: ${o.invocation.childSessionId}`);
          let i;
          return "existing" === o.kind ? i = o.invocation.childSessionId : void 0 !== r && r === o.invocation.childSessionId && (i = r), void 0 !== i ? (this.replayByToolCallId.set(s, o.invocation), {
            replayResumeAgentId: i
          }) : {
            claimedChildSessionId: o.invocation.childSessionId
          };
        }
        completedOutcome({
          parentToolCallId: e,
          childSessionId: t
        }) {
          const r = this.replayByToolCallId.get(e.trim());
          if ("completed" === r?.kind && r.childSessionId === t) return r.outcome;
        }
        runOnce(e, t) {
          const r = this.freshToolCallId(e);
          if (!this.options.enabled || void 0 === this.options.store || void 0 === r) return t();
          const n = this.executionByToolCallId.get(r);
          if (void 0 !== n) return n;
          const s = t();
          this.executionByToolCallId.set(r, s);
          const o = () => {
            this.executionByToolCallId.get(r) === s && this.executionByToolCallId.delete(r);
          };
          return s.then(o, o), s;
        }
        async shouldResumeCheckpoint(e, t, r) {
          const n = e.toolCallId.trim(),
            s = this.replayByToolCallId.get(n);
          return ("checkpointed" === s?.kind || "started" === s?.kind && r.toBinary().length > 0) && (this.replayByToolCallId.delete(n), "started" === s?.kind && (await this.markCheckpointed(e, t)), !0);
        }
        async createConversationAction(e, t, r, n) {
          return (await this.shouldResumeCheckpoint(e, t, r)) ? new st.QFf({
            action: {
              case: "resumeAction",
              value: new st.qKo()
            }
          }) : new st.QFf({
            action: {
              case: "userMessageAction",
              value: new st.Vtf({
                userMessage: new st.RGk({
                  text: e.prompt,
                  mode: n,
                  ...(void 0 === e.selectedContext ? {} : {
                    selectedContext: e.selectedContext
                  })
                })
              })
            }
          });
        }
        async markCheckpointed(e, t) {
          const r = this.key(e, t);
          void 0 !== r && (await this.options.store?.markCheckpointed(r));
        }
        async markCompleted(e, t, r) {
          if ("completed" !== r.status && "background" !== r.status) return;
          const n = this.key(e, t);
          void 0 !== n && (await this.options.store?.markCompleted({
            ...n,
            outcome: r
          }));
        }
        key(e, t) {
          const r = this.freshToolCallId(e);
          if (void 0 !== this.options.store && void 0 !== r) return {
            parentSessionId: this.options.parentSessionId,
            rootSessionId: this.rootSessionId(),
            parentToolCallId: r,
            childSessionId: t
          };
        }
        freshToolCallId(e) {
          const t = e.toolCallId.trim();
          if (!e.resumeAgentId && !e.forkAgentId && t) return t;
        }
        rootSessionId() {
          return this.options.getRootSessionId?.() ?? this.options.rootSessionId;
        }
      }
      function oo(e) {
        return "completed" === e.status ? e.finalMessage ?? "" : "error" === e.status ? e.error : "Subagent was aborted by the user";
      }
      class io {
        constructor(e) {
          this.options = e, this.childParentIds = new Map(), this.parentChildIds = new Map(), this.queuedChildCompletions = new Map(), this.childCompletionWaiters = new Map(), this.pendingCleanups = new Set();
        }
        registerParentChildLink(e, t) {
          const r = t?.trim();
          if (!r || r === e) return;
          if (!this.options.isTrackedSpawner(r)) return;
          const n = this.childParentIds.get(e);
          if (n === r) return;
          n && (this.parentChildIds.get(n)?.delete(e), 0 === (this.parentChildIds.get(n)?.size ?? 0) && this.parentChildIds.delete(n)), this.childParentIds.set(e, r);
          const s = this.parentChildIds.get(r) ?? new Set();
          s.add(e), this.parentChildIds.set(r, s);
        }
        removeParentChildLink(e) {
          const t = this.childParentIds.get(e);
          if (!t) return;
          this.childParentIds.delete(e);
          const r = this.parentChildIds.get(t);
          r?.delete(e), 0 === (r?.size ?? 0) && this.parentChildIds.delete(t);
        }
        enqueueChildCompletion(e, t) {
          const r = this.childParentIds.get(e);
          if (!r) return !1;
          const n = this.queuedChildCompletions.get(r) ?? [];
          n.push({
            agentId: e,
            success: "completed" === t.status,
            finalMessage: oo(t)
          }), this.queuedChildCompletions.set(r, n), this.removeParentChildLink(e);
          const s = this.childCompletionWaiters.get(r);
          if (void 0 !== s) {
            this.childCompletionWaiters.delete(r);
            for (const e of s) e();
          }
          return !0;
        }
        releaseLinkedChild(e) {
          const t = this.childParentIds.get(e);
          if (this.removeParentChildLink(e), void 0 === t) return;
          const r = this.childCompletionWaiters.get(t);
          if (void 0 !== r) {
            this.childCompletionWaiters.delete(t);
            for (const e of r) e();
          }
        }
        async collectAvailableChildCompletions(e, t) {
          for (;;) {
            const r = this.drainChildCompletions(e);
            if (r.length > 0) return r;
            if (!this.hasPendingChildSubagents(e)) return [];
            await this.waitForChildCompletion(e, t);
          }
        }
        deferCleanup(e) {
          this.pendingCleanups.add(e);
        }
        hasDeferredCleanup(e) {
          return this.pendingCleanups.has(e);
        }
        cleanupChildCompletionState(e) {
          this.pendingCleanups.delete(e);
          const t = this.parentChildIds.get(e);
          if (void 0 !== t) for (const e of t) this.childParentIds.delete(e);
          this.removeParentChildLink(e), this.parentChildIds.delete(e), this.queuedChildCompletions.delete(e), this.childCompletionWaiters.delete(e);
        }
        hasPendingChildSubagents(e) {
          return (this.parentChildIds.get(e)?.size ?? 0) > 0;
        }
        drainChildCompletions(e) {
          const t = this.queuedChildCompletions.get(e) ?? [];
          return this.queuedChildCompletions.delete(e), t;
        }
        async waitForChildCompletion(e, t) {
          if (t.aborted) throw new Error("aborted");
          await new Promise((r, n) => {
            const s = this.childCompletionWaiters.get(e) ?? new Set(),
              o = () => {
                a(), r();
              },
              i = () => {
                a(), n(new Error("aborted"));
              },
              a = () => {
                s.delete(o), 0 === s.size && this.childCompletionWaiters.delete(e), t.removeEventListener("abort", i);
              };
            s.add(o), this.childCompletionWaiters.set(e, s), t.addEventListener("abort", i, {
              once: !0
            });
          });
        }
      }
      async function ao(e, t, r, n, s, o) {
        let i,
          a,
          c = 0;
        for (let l = 0; l < s; l++) {
          if (e.signal.aborted) return {
            status: "aborted",
            error: "Subagent was aborted"
          };
          const s = 0 === l ? new lr.Pw({
            ...r,
            runInBackground: !1
          }) : new lr.Pw({
            ...r,
            prompt: co(n, c, i),
            resumeAgentId: t,
            runInBackground: !1
          });
          if (a = await o.runTurn(e, s), "completed" !== a.status) return a;
          const u = a.toolCallCount ?? 0,
            d = a.finalMessage ?? "";
          if (void 0 !== i && d.includes(i)) return a;
          u > 0 ? (c = 0, i = void 0) : (c += 1, i = c >= n.idleThreshold ? `DONE_${(0, y.randomUUID)().replace(/-/g, "").slice(0, 8)}` : void 0);
        }
        return a ?? {
          status: "error",
          error: "Subagent continuation exited unexpectedly"
        };
      }
      function co(e, t, r) {
        return t >= e.idleThreshold && void 0 !== r ? e.escapeMessageTemplate.replace("{idle_count}", String(t)).replace("{escape_token}", r) : e.nudgeMessage;
      }
      class lo {
        constructor(e) {
          this.conversationActionManager = new Fs.h(), this.abortRequested = !1, this.settled = !1, this.disposed = !1, this.dispatchCtx = e.ctx;
          const [t, r] = e.ctx.withDetached().withCancel();
          this.turnCtx = t, this.cancelTurnCtx = r, this.forwardDispatchAbort = () => {
            r(e.ctx.signal.reason);
          }, e.ctx.signal.addEventListener("abort", this.forwardDispatchAbort, {
            once: !0
          }), e.ctx.signal.aborted && this.forwardDispatchAbort(), this.abortTurn = (t, r) => {
            this.abortRequested || this.turnCtx.signal.aborted || this.disposed || (this.abortRequested = !0, this.abortReasonValue = t?.trim() || "Subagent was aborted", this.abortInitiatedByValue = r?.initiatedBy, e.onAbortRequested?.(), !0 !== r?.immediate ? (this.conversationActionManager.abort(this.abortReasonValue), this.armHardCancelBackstop()) : this.cancelTurnCtx(this.abortReasonValue));
          };
        }
        isAborted() {
          return this.abortRequested || this.turnCtx.signal.aborted;
        }
        get abortReason() {
          return this.abortReasonValue;
        }
        get abortInitiatedBy() {
          return this.abortInitiatedByValue;
        }
        claimSettle() {
          return !this.settled && (this.settled = !0, !0);
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.dispatchCtx.signal.removeEventListener("abort", this.forwardDispatchAbort), this.releaseHardCancelBackstop?.(), this.releaseHardCancelBackstop = void 0, this.conversationActionManager.dispose());
        }
        armHardCancelBackstop() {
          const [e, t] = this.dispatchCtx.withDetached().withTimeoutAndCancel(8e3);
          let r = !1;
          this.releaseHardCancelBackstop = () => {
            r = !0, t();
          }, e.signal.addEventListener("abort", () => {
            r || this.cancelTurnCtx(this.abortReasonValue);
          }, {
            once: !0
          });
        }
      }
      var uo = r(38812);
      class po extends Error {
        constructor(e) {
          super(`Agent host bubbled interaction has no active parent turn: ${e}`), this.name = "AgentHostNoActiveParentTurnError";
        }
      }
      const mo = (0, s.h)("agent-host:subagent-interaction-policy"),
        ho = "Interaction not available to subagent";
      function fo(e) {
        return void 0 === e || e === Rr.w3.UNSPECIFIED ? Rr.w3.AUTO_REJECT : e;
      }
      function go(e, t = ho) {
        const r = (0, uo.oF)(e, t);
        if (void 0 === r) throw new Error(`Unhandled interaction query type for subagent auto-reject: ${String(e.query.case)}`);
        return r;
      }
      const yo = {
        webSearchRequestQuery: "bubble-to-parent",
        webFetchRequestQuery: "bubble-to-parent",
        askQuestionInteractionQuery: "surface-to-user",
        createPlanRequestQuery: "surface-to-user",
        mcpAuthRequestQuery: "surface-to-user",
        connectScmRequestQuery: "surface-to-user",
        switchModeRequestQuery: "host-execute",
        setupVmEnvironmentArgs: "auto-reject",
        prManagementRequestQuery: "auto-reject",
        generateImageRequestQuery: "auto-reject",
        replaceEnvArgs: "auto-reject"
      };
      const wo = new Set(["agent", "chat", "plan", "debug", "triage", "multitask"]);
      function vo(e, t, r) {
        if ("switchModeRequestQuery" !== t.query.case) throw new Error(`Expected switchModeRequestQuery, got ${String(t.query.case)}`);
        const n = t.query.value.args?.targetModeId?.trim() ?? "",
          s = {
            childSessionId: r.childSessionId,
            parentToolCallId: r.parentToolCallId,
            targetModeId: n
          };
        return wo.has(n) ? (mo.info(e, "Subagent switch-mode host-approved", s), ar.x1.switchModeApproved(t.id)) : (mo.info(e, "Subagent switch-mode target is not loop-executable; rejecting", s), ar.x1.switchModeRejected(t.id, function (e) {
          return `Mode '${e}' is not supported for subagent mode switches`;
        }(n)));
      }
      async function _o(e, t) {
        const r = fo(t.policy),
          n = function (e) {
            const t = e.query.case;
            return void 0 === t ? "auto-reject" : yo[t] ?? "auto-reject";
          }(t.query),
          s = r => (mo.info(e, r, {
            childSessionId: t.correlation.childSessionId,
            parentToolCallId: t.correlation.parentToolCallId,
            queryCase: t.query.query.case
          }), go(t.query));
        switch (r) {
          case Rr.w3.BUBBLE_TO_PARENT:
            return "host-execute" === n ? vo(e, t.query, t.correlation) : "bubble-to-parent" !== n ? s("Subagent interaction query kind does not bubble to parent; auto-rejecting") : bo(e, t);
          case Rr.w3.SURFACE_TO_USER:
            return "host-execute" === n ? vo(e, t.query, t.correlation) : "bubble-to-parent" === n ? bo(e, t) : "surface-to-user" === n ? void 0 === t.surfaceToUser ? s("SURFACE_TO_USER has no child interaction surface; auto-rejecting") : t.surfaceToUser(e, t.query, t.correlation) : s("Subagent interaction query kind does not surface to user; auto-rejecting");
          case Rr.w3.AUTO_REJECT:
          case Rr.w3.UNSPECIFIED:
            return go(t.query);
          default:
            return r;
        }
      }
      function bo(e, t) {
        return So(e, {
          ...t,
          question: t.query,
          kind: t.query.query.case,
          reject: e => go(t.query, e)
        });
      }
      async function So(e, t) {
        const {
          question: r,
          correlation: n
        } = t;
        if (!(!1 === t.parentHasActiveTurn?.())) try {
          return await t.bubbleToParent(e, r, n);
        } catch (e) {
          if (!(e instanceof po)) throw e;
        }
        return void 0 !== t.surfaceToUser ? (mo.info(e, "Parent has no active turn; surfacing bubbled subagent interaction on the child channel", {
          childSessionId: n.childSessionId,
          parentToolCallId: n.parentToolCallId,
          queryCase: t.kind
        }), t.surfaceToUser(e, r, n)) : (mo.info(e, "Parent has no active turn and the child has no interaction surface; auto-rejecting bubbled subagent interaction", {
          childSessionId: n.childSessionId,
          parentToolCallId: n.parentToolCallId,
          queryCase: t.kind
        }), t.reject("Parent turn is not running, so the subagent's approval could not be shown"));
      }
      function ko(e) {
        return e.getRootSessionId?.() ?? e.rootSessionId ?? e.parentConversationId;
      }
      function Io(e, t) {
        const r = ko(t),
          n = e.rootParentConversationId?.trim() ?? "",
          s = e.parentConversationId?.trim() ?? "";
        if (n === r || n.length > 0 && n !== s && n !== t.parentConversationId) return e;
        const o = e.clone();
        return o.rootParentConversationId = r, o;
      }
      var xo = r(643);
      const Eo = (0, s.h)("agent-host:subagent-store-mounts");