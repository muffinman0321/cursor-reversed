class Ht {
        constructor() {
          this.entries = new Map(), this.lastByComposer = new Map();
        }
        expect(e) {
          this.entry(e).expected = !0;
        }
        isExpected(e) {
          return !0 === this.entries.get(e)?.expected;
        }
        offer(e, t) {
          const r = this.entry(e);
          r.overlay = t;
          const n = r.waiters.splice(0);
          for (const e of n) e.resolve(t);
        }
        peek(e) {
          return this.entries.get(e)?.overlay;
        }
        recordLast(e, t) {
          this.lastByComposer.set(e, t);
        }
        last(e) {
          return this.lastByComposer.get(e);
        }
        awaitOverlay(e, t) {
          const r = this.entries.get(e)?.overlay;
          if (void 0 !== r) return Promise.resolve(r);
          if (void 0 !== t && t <= 0) return Promise.resolve(void 0);
          const n = this.entry(e);
          return new Promise(e => {
            let r,
              s = !1;
            const i = t => {
                s || (s = !0, r?.(), e(t));
              },
              a = {
                resolve: i
              };
            if (n.waiters.push(a), void 0 === t) return;
            const [c, l] = (0, o.q6)().withTimeoutAndCancel(t);
            r = l, c.signal.addEventListener("abort", () => {
              const e = n.waiters.indexOf(a);
              e >= 0 && n.waiters.splice(e, 1), i(void 0);
            }, {
              once: !0
            });
          });
        }
        forget(e) {
          const t = this.entries.get(e);
          if (void 0 !== t) {
            this.entries.delete(e);
            for (const e of t.waiters) e.resolve(void 0);
          }
        }
        entry(e) {
          const t = this.entries.get(e);
          if (void 0 !== t) return t;
          const r = {
            expected: !1,
            overlay: void 0,
            waiters: []
          };
          return this.entries.set(e, r), r;
        }
      }
      class Wt {
        constructor() {
          this.runningCount = 0;
        }
        tryAcquire(e) {
          if (this.runningCount >= e) return;
          this.runningCount += 1;
          let t = !1;
          return () => {
            t || (t = !0, this.runningCount -= 1);
          };
        }
      }
      var Kt = r(62778);
      const Vt = {
        dispose: () => {}
      };
      class Yt {
        async getClients(e) {
          return {};
        }
        async getClient(e, t) {}
        async getInstructions(e) {
          return [];
        }
        async getTools(e) {
          return [];
        }
        async getToolsForServers(e, t) {
          return [];
        }
        async getToolSet(e) {
          return {
            execute: async e => {
              throw new Error(`MCP tool ${e} is unavailable: this host has no MCP provider configured`);
            }
          };
        }
        onDidChange(e) {
          return Vt;
        }
        dispose() {}
      }
      var Zt = r(57618),
        Qt = r(92893),
        Xt = r(37120),
        er = r(81888),
        tr = r(61754);
      const rr = {
        generation: "static",
        source: "static",
        commit: void 0,
        builtAt: void 0
      };
      class nr {
        constructor(e, t = Date.now) {
          this.log = e, this.now = t, this.listeners = new Set();
        }
        current() {
          return this.serving;
        }
        onDidChange(e) {
          return this.listeners.add(e), () => this.listeners.delete(e);
        }
        serve(e, t, r, n) {
          const s = (0, tr.eN)(e, t);
          if (void 0 === s) return this.log(`serving module ${e.generation.slice(0, 12)} has no telemetry identity`), void this.set(void 0);
          const o = "installed" === e.source && void 0 !== (i = n) && Number.isSafeInteger(i) && i >= 0;
          var i;
          const a = {
              ...s,
              ...(o ? {
                sequence: n
              } : {})
            },
            c = this.serving,
            l = void 0 !== c && c.identity.generation === a.generation && c.identity.source === a.source;
          l && c.cause === r && c.identity.channel === a.channel || this.set({
            identity: a,
            cause: r,
            since: l ? c.since : this.now()
          });
        }
        follow(e) {
          const t = e.servedNow();
          return void 0 !== t && this.serve(t.module, t.channel, t.cause, t.sequence), e.onDidServe(({
            module: e,
            channel: t,
            cause: r,
            sequence: n
          }) => this.serve(e, t, r, n));
        }
        clear() {
          void 0 !== this.serving && this.set(void 0);
        }
        set(e) {
          this.serving = e;
          for (const t of this.listeners) try {
            t(e);
          } catch (e) {
            this.log(`serving module change not reported: ${(0, ne.g)(e)}`);
          }
        }
      }
      var sr = r(25442),
        or = r(53145),
        ir = r(91944),
        ar = r(39738),
        cr = r(68892),
        lr = r(12544),
        ur = r(11491);
      const dr = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      function pr(e) {
        return dr.test(e);
      }
      const mr = 36700160;
      function hr(e) {
        switch (e.dataOrBlobId?.case) {
          case "data":
            return e.dataOrBlobId.value.length;
          case "blobIdWithData":
            return e.dataOrBlobId.value.data.length;
          default:
            return 0;
        }
      }
      function fr(e) {
        if ("watchVideo" !== e.subagentType || void 0 === e.selectedContext) return;
        if ((e.selectedContext.selectedVideos ?? []).length > 5) throw new Error("Video attachments are limited to 5 files.");
        if (function (e) {
          let t = 0;
          for (const r of e.selectedVideos ?? []) t += hr(r);
          return t;
        }(e.selectedContext) > mr) throw new Error(`Video attachments exceed maximum total inline size of 36700160 bytes (${Math.round(35)}MB).`);
      }
      function gr(e, t) {
        return "number" == typeof e && Number.isFinite(e) && e >= 1 ? Math.floor(e) : t;
      }
      function yr(e) {
        switch (e) {
          case ur.dU.UNSPECIFIED:
          case ur.dU.LOCAL:
            return "local";
          case ur.dU.CLOUD:
            return "cloud";
          default:
            throw new Error(`Unsupported subagent execution environment: ${e}`);
        }
      }
      function wr(e) {
        switch (e.status) {
          case "completed":
          case "background":
            return "success";
          case "aborted":
            return "aborted";
          case "error":
            return "error";
          default:
            return e;
        }
      }
      function vr(e) {
        switch (e.status) {
          case "completed":
          case "background":
            return e.finalMessage?.trim() || void 0;
          case "aborted":
          case "error":
            return e.error;
          default:
            return e;
        }
      }
      function _r(e) {
        const t = e.toolCallId.trim();
        if (t) return [t, e.resumeAgentId ?? "", e.forkAgentId ?? ""].join("\0");
      }
      function br(e, t) {
        return `${e}:${t}`;
      }
      function Sr(e) {
        const t = e.args.parentConversationId?.trim() || e.parentConversationId,
          r = e.args.rootParentConversationId?.trim() ?? "",
          n = e.rootSessionId ?? "";
        return r.length > 0 && r !== t ? {
          parentSessionId: t,
          rootSessionId: r
        } : {
          parentSessionId: t,
          rootSessionId: n || r || t
        };
      }
      async function kr(e) {
        const {
          args: t,
          resolveRequiredGlobalCommands: r
        } = e;
        if (void 0 === r) return t.prompt;
        try {
          const s = await r({
            ctx: e.ctx,
            ...Sr(e),
            subagentType: t.subagentType
          });
          return (0, n.rSS)(t.prompt, s ?? []);
        } catch {
          return t.prompt;
        }
      }
      function Ir(e, t) {
        const r = e.map(e => {
          const t = e.success ? "SUCCESS" : "FAILED";
          return `## Agent ${e.agentId} -- ${t}\n\n${e.finalMessage}`;
        }).join("\n\n---\n\n");
        return t.replace("{summaries}", r);
      }
      function xr(e) {
        return Boolean(e.resumeAgentId) && (0, n.UOG)(e.prompt);
      }
      function Er(e) {
        return !0 === e.interrupt && xr(e);
      }
      function Cr(e) {
        return e?.requestedModel?.maxMode ?? e?.modelDetails?.maxMode;
      }
      function Tr(e) {
        const {
            retrySettings: t,
            subagentModelSettings: r,
            requestContextBlobTransport: n,
            blobEncryptionKey: s,
            clientTurnSettings: o,
            toolRestriction: i,
            subagentSmartModeAutoRun: a
          } = e,
          c = t?.stallDetectorConfig;
        return {
          ...(void 0 === t?.enableAgentRetries ? {} : {
            enableAgentRetries: t.enableAgentRetries
          }),
          ...(void 0 === t?.fixedRetryDelayMs ? {} : {
            fixedRetryDelayMs: t.fixedRetryDelayMs
          }),
          ...(void 0 === t?.endlessRetries ? {} : {
            endlessRetries: !0 === t.endlessRetries?.()
          }),
          ...(void 0 === c?.advisoryTimeoutMs ? {} : {
            stallAdvisoryTimeoutMs: c.advisoryTimeoutMs
          }),
          ...(void 0 === c?.failTimeoutMs ? {} : {
            stallFailTimeoutMs: c.failTimeoutMs
          }),
          ...(void 0 === t?.isRunningInTest ? {} : {
            isRunningInTest: t.isRunningInTest
          }),
          ...(void 0 === n?.requestContextBlobTransportMode ? {} : {
            requestContextBlobTransportMode: n.requestContextBlobTransportMode
          }),
          ...(void 0 === n?.requestContextBlobMaxBytes ? {} : {
            requestContextBlobMaxBytes: n.requestContextBlobMaxBytes
          }),
          ...(void 0 === n?.requestContextDynamicInlineMaxBytes ? {} : {
            requestContextDynamicInlineMaxBytes: n.requestContextDynamicInlineMaxBytes
          }),
          ...(void 0 === s ? {} : {
            blobEncryptionKey: s
          }),
          ...(void 0 === o?.headers ? {} : {
            requestHeaders: o.headers
          }),
          ...(void 0 === o?.maxSteps ? {} : {
            maxSteps: o.maxSteps
          }),
          ...(void 0 === o?.canCreateCloudSubagents ? {} : {
            canCreateCloudSubagents: o.canCreateCloudSubagents
          }),
          ...(void 0 === o?.localLoopGateEnabled ? {} : {
            localLoopGateEnabled: o.localLoopGateEnabled
          }),
          ...(void 0 === o?.startedAsNewProject ? {} : {
            startedAsNewProject: o.startedAsNewProject
          }),
          ...(void 0 === o?.firstProjectOnboarding ? {} : {
            firstProjectOnboarding: o.firstProjectOnboarding
          }),
          ...(void 0 === o?.harness || "" === o.harness ? {} : {
            harness: o.harness
          }),
          ...(void 0 === o?.clientSupportsInlineImages ? {} : {
            clientSupportsInlineImages: o.clientSupportsInlineImages
          }),
          ...(void 0 === o?.clientSupportsPreviewCard ? {} : {
            clientSupportsPreviewCard: o.clientSupportsPreviewCard
          }),
          ...(void 0 === o?.clientSupportsSendToUser ? {} : {
            clientSupportsSendToUser: o.clientSupportsSendToUser
          }),
          ...(void 0 === o?.clientSupportsRoutedModelUpdate ? {} : {
            clientSupportsRoutedModelUpdate: o.clientSupportsRoutedModelUpdate
          }),
          ...(void 0 === r ? {} : {
            selectedSubagentModels: [...r.selectedSubagentModels],
            subagentModelOverrides: [...r.subagentModelOverrides],
            privateInferenceTurnedOffModelIds: [...r.privateInferenceTurnedOffModelIds]
          }),
          ...(void 0 === i ? {} : {
            allowedTools: i.allowed ?? [],
            excludedTools: i.excluded
          }),
          ...(void 0 === a ? {} : {
            subagentSmartModeAutoRun: a
          })
        };
      }
      function Pr(e) {
        if (void 0 !== e) return {
          requestContextBlobTransportMode: e.requestContextBlobTransportMode,
          requestContextBlobMaxBytes: e.requestContextBlobMaxBytes,
          requestContextDynamicInlineMaxBytes: e.requestContextDynamicInlineMaxBytes
        };
      }
      function Ar(e) {
        if (void 0 === e) return;
        const {
          [ir.WI]: t,
          ...r
        } = e.headers ?? {};
        return {
          headers: 0 === Object.keys(r).length ? void 0 : r,
          maxSteps: e.maxSteps,
          canCreateCloudSubagents: e.canCreateCloudSubagents,
          localLoopGateEnabled: e.localLoopGateEnabled,
          replaceRe2js: e.replaceRe2js,
          startedAsNewProject: e.startedAsNewProject,
          firstProjectOnboarding: e.firstProjectOnboarding,
          harness: e.harness,
          clientSupportsInlineImages: e.clientSupportsInlineImages,
          clientSupportsPreviewCard: e.clientSupportsPreviewCard,
          clientSupportsSendToUser: e.clientSupportsSendToUser,
          clientSupportsRoutedModelUpdate: e.clientSupportsRoutedModelUpdate
        };
      }
      async function Jr(e) {
        const t = e.subagentArgs.modelParameters.length > 0 ? e.subagentArgs.modelParameters : await async function (e) {
            const {
              args: t,
              maxMode: r,
              resolveSavedModelParameters: n
            } = e;
            if (void 0 === n) return [];
            try {
              return (await n({
                ctx: e.ctx,
                ...Sr(e),
                modelId: t.modelId || Gt,
                ...(void 0 === r ? {} : {
                  maxMode: r
                })
              })) ?? [];
            } catch {
              return [];
            }
          }({
            ctx: e.ctx,
            args: e.subagentArgs,
            maxMode: e.parentMaxMode,
            resolveSavedModelParameters: e.resolveSavedModelParameters,
            parentConversationId: e.parentConversationId ?? "",
            rootSessionId: e.rootSessionId
          }),
          r = t.length > 0 || void 0 !== e.parentMaxMode ? new ot.G4({
            modelId: e.subagentArgs.modelId || Gt,
            ...(void 0 === e.parentMaxMode ? {} : {
              maxMode: e.parentMaxMode
            }),
            parameters: t.map(e => new ot.SR({
              id: e.id,
              value: e.value
            }))
          }) : void 0;
        let n;
        return void 0 === r && (n = e.subagentArgs.modelId ? new st.Gmx({
          modelId: e.subagentArgs.modelId,
          displayModelId: e.subagentArgs.modelId,
          displayName: e.subagentArgs.modelId
        }) : zt()), void 0 !== e.subagentArgs.credentials.case && (void 0 !== r ? r.credentials = e.subagentArgs.credentials : void 0 !== n && (n.credentials = e.subagentArgs.credentials)), {
          requestedModel: r,
          modelDetails: n,
          lastTurnModel: {
            ...(e.subagentArgs.modelId ? {
              modelId: e.subagentArgs.modelId
            } : {}),
            ...(void 0 === n ? {} : {
              modelDetails: n
            }),
            ...(void 0 === r ? {} : {
              requestedModel: r
            }),
            turnOptions: Tr({
              retrySettings: e.retrySettings,
              subagentModelSettings: e.subagentModelSettings,
              requestContextBlobTransport: e.requestContextBlobTransport,
              blobEncryptionKey: e.blobEncryptionKey,
              clientTurnSettings: e.clientTurnSettings,
              toolRestriction: e.toolRestriction,
              subagentSmartModeAutoRun: e.subagentSmartModeAutoRun
            }),
            ...(void 0 === e.customSubagents ? {} : {
              customSubagents: e.customSubagents
            }),
            ...(void 0 === e.projectFolder ? {} : {
              projectFolder: e.projectFolder
            }),
            ...(void 0 === e.requestContext ? {} : {
              requestContext: e.requestContext
            }),
            ...(void 0 === e.clientTurnSettings?.replaceRe2js ? {} : {
              replaceRe2js: e.clientTurnSettings.replaceRe2js
            })
          }
        };
      }
      var Rr = r(60525),
        Br = r(35072),
        Mr = r(77314);
      class qr {
        constructor(e) {
          this.options = e, this.pending = new Set(), this.delayMs = e.delayMs ?? 1e3;
        }
        schedule(e) {
          this.options.isLive(e) && (this.pending.add(e), void 0 === this.flushTimer && (this.flushTimer = setTimeout(() => {
            this.flushTimer = void 0, this.flush();
          }, this.delayMs)));
        }
        cancel(e) {
          this.pending.delete(e), this.clearTimerIfIdle();
        }
        cancelAll() {
          this.pending.clear(), this.clearTimerIfIdle();
        }
        flush() {
          const e = [...this.pending];
          this.pending.clear();
          for (const t of e) this.options.isLive(t) && this.options.emitUpdated(t);
        }
        clearTimerIfIdle() {
          0 === this.pending.size && void 0 !== this.flushTimer && (clearTimeout(this.flushTimer), this.flushTimer = void 0);
        }
      }
      function Or(e) {
        if ("backgroundTaskCompletionAction" === e.action.case) return e.action.value.completions.map(e => e.taskId).filter(e => e.length > 0);
      }
      function Dr(e, t) {
        const r = e.lastTurnModel,
          n = function (e) {
            if (void 0 === e) return;
            const {
              generationUuid: t,
              ...r
            } = e;
            return r;
          }(r?.turnOptions);
        return {
          sessionId: e.sessionId,
          action: t,
          ...(void 0 === r?.modelId ? {} : {
            modelId: r.modelId
          }),
          ...(void 0 === r?.modelDetails ? {} : {
            modelDetails: r.modelDetails
          }),
          ...(void 0 === r?.requestedModel ? {} : {
            requestedModel: r.requestedModel
          }),
          ...(void 0 === n ? {} : {
            turnOptions: n
          }),
          ...(void 0 === r?.requestContextDecoration ? {} : {
            requestContextDecoration: r.requestContextDecoration
          })
        };
      }
      function Nr(e, t) {
        if (void 0 === t) return;
        const r = Or(t);
        if (void 0 === r || 0 === r.length) return;
        const n = e.backgroundWorkRegistry.findExactWakeupTurn(r);
        if (void 0 === n) return;
        const s = e.turns.get(n);
        if (void 0 !== s && "finished" !== s.state && !s.cancelled) return n;
        e.backgroundWorkRegistry.forgetWakeupTurnsForTurn(n);
      }
      function Ur(e) {
        switch (e) {
          case Rr.NX.SHELL:
            return "shell";
          case Rr.NX.SUBAGENT:
            return "subagent";
          case Rr.NX.UNSPECIFIED:
          case void 0:
            return;
          default:
            return e;
        }
      }
      function Fr(e) {
        switch (e) {
          case Rr.wy.RUNNING:
            return "running";
          case Rr.wy.QUEUED:
            return "queued";
          case Rr.wy.UNSPECIFIED:
          case void 0:
            return;
          default:
            return e;
        }
      }
      const $r = {
          shell: Rr.NX.SHELL,
          subagent: Rr.NX.SUBAGENT
        },
        Lr = {
          running: Rr.wy.RUNNING,
          queued: Rr.wy.QUEUED
        };
      function jr(e) {
        return {
          id: e.id,
          kind: (r = e.kind, $r[r]),
          state: (t = e.state, Lr[t]),
          ownerId: e.ownerId,
          hasAbort: e.hasAbort,
          metadata: e.metadata
        };
        var t, r;
      }
      var Gr = r(13342),
        zr = r(18071),
        Hr = r(15493),
        Wr = r(52883);
      function Kr(e, t, r) {
        return t.has(e) ? t.get(e) : r;
      }
      function Vr(e, t, r) {
        const n = t.get(e);
        return void 0 === n || void 0 === r ? r ?? n : Math.max(n, r);
      }
      function Yr(e, t) {
        const r = Kr(e.sessionId, t.titles, e.title),
          n = Vr(e.sessionId, t.updatedAt),
          s = t.modelIds.get(e.sessionId),
          o = t.requestedModels.get(e.sessionId);
        return {
          sessionId: e.sessionId,
          status: Rr.g6.IDLE,
          lastEventId: BigInt(0),
          queuedTurnIds: [],
          ...(void 0 === r ? {} : {
            title: r
          }),
          ...(void 0 === s ? {} : {
            modelId: s
          }),
          ...(void 0 === o ? {} : {
            requestedModel: o
          }),
          ...(0, Hr.Ox)(t.workspaces.get(e.sessionId)),
          ...(void 0 === e.forkedFromSessionId ? {} : {
            forkedFromSessionId: e.forkedFromSessionId
          }),
          ...(void 0 === e.parent ? {} : {
            parent: (0, zr.uv)(e.parent)
          }),
          ...(void 0 === n ? {} : {
            updatedAt: Gr.Timestamp.fromDate(new Date(n))
          })
        };
      }
      function Zr(e) {
        return e.awaitingInputCount > 0 ? Rr.g6.AWAITING_INPUT : e.pendingTurns > 0 || e.backgroundWorkRegistry.hasRunningWork({
          kind: "subagent"
        }) ? Rr.g6.RUNNING : Rr.g6.IDLE;
      }
      function Qr(e, t, r) {
        const n = Kr(e.sessionId, t.titles, e.title),
          s = Vr(e.sessionId, t.updatedAt, e.updatedAt),
          o = t.modelIds.get(e.sessionId),
          i = t.requestedModels.get(e.sessionId),
          {
            runningTurnId: a,
            queuedTurnIds: c
          } = (0, Wr.sN)(e),
          l = function (e, t, r) {
            const n = e.sessionOptions?.workspacePaths;
            if (void 0 === n) return t.get(e.sessionId);
            const s = n.filter(e => e.length > 0);
            return {
              workspacePaths: s,
              worktreeMainPath: e.sessionOptions?.worktreeMainPath,
              displayPath: (0, Hr.wi)(s, r)
            };
          }(e, t.workspaces, r);
        return {
          sessionId: e.sessionId,
          status: Zr(e),
          lastEventId: e.events.getLastEventId(),
          queuedTurnIds: c,
          ...(void 0 === a ? {} : {
            runningTurnId: a
          }),
          ...(void 0 === n ? {} : {
            title: n
          }),
          ...(void 0 === o ? {} : {
            modelId: o
          }),
          ...(void 0 === i ? {} : {
            requestedModel: i
          }),
          ...(0, Hr.Ox)(l),
          ...(void 0 === e.forkedFromSessionId ? {} : {
            forkedFromSessionId: e.forkedFromSessionId
          }),
          ...(void 0 === e.parent ? {} : {
            parent: (0, zr.uv)(e.parent)
          }),
          ...(void 0 === s ? {} : {
            updatedAt: Gr.Timestamp.fromDate(new Date(s))
          })
        };
      }
      var Xr = r(80962),
        en = r(69457),
        tn = r(27322);
      function rn(e) {
        return e.startsWith("bc-");
      }
      function nn(e) {
        const t = new Set();
        return on(e, t, new Set()), [...t];
      }
      async function sn(e, t, r, n) {
        0 !== r.size && (cn(t, r, new Set()), await async function (e, t, r, n) {
          const s = {};
          for (const [o, i] of Object.entries(t.subagentStateRefs ?? {})) {
            const a = r.get(o) ?? o,
              c = await dn(e, n, i, r);
            if (void 0 !== c) {
              s[a] = c;
              continue;
            }
            if (void 0 === (t.subagentStates[a] ?? t.subagentStates[o])) throw new Error(`Agent host fork could not load subagent state for child: ${o}`);
          }
          t.subagentStateRefs = s;
        }(e, t, r, n), un(t, r));
      }
      function on(e, t, r) {
        if (!r.has(e)) {
          r.add(e);
          for (const r of Object.keys(e.subagentStates ?? {})) an(t, r);
          for (const r of Object.keys(e.subagentStateRefs ?? {})) an(t, r);
          for (const r of Object.keys(e.subagentThreads ?? {})) an(t, r);
          for (const r of Object.values(e.subagentRunsByParentToolCallId ?? {})) an(t, r.subagentId);
          for (const n of Object.values(e.subagentStates ?? {})) void 0 !== n.conversationState && on(n.conversationState, t, r);
        }
      }
      function an(e, t) {
        const r = t?.trim();
        void 0 !== r && r.length > 0 && !rn(r) && e.add(r);
      }
      function cn(e, t, r) {
        if (r.has(e)) return;
        r.add(e);
        const n = {};
        for (const [s, o] of Object.entries(e.subagentStates ?? {})) {
          const e = t.get(s) ?? s;
          void 0 !== o.conversationState && ln(o.conversationState, t, r), n[e] = o;
        }
        e.subagentStates = n;
      }
      function ln(e, t, r) {
        cn(e, t, r), un(e, t), e.subagentStateRefs = pn(e.subagentStateRefs, t);
      }
      function un(e, t) {
        e.subagentThreads = pn(e.subagentThreads, t);
        for (const r of Object.values(e.subagentRunsByParentToolCallId ?? {})) void 0 !== r.subagentId && (r.subagentId = t.get(r.subagentId) ?? r.subagentId);
      }
      async function dn(e, t, r, n) {
        if (void 0 === t) return r;
        const s = await t.getBlob(e, r);
        if (void 0 === s) return;
        const o = st.aK_.fromBinary(s);
        void 0 !== o.conversationState && ln(o.conversationState, n, new Set());
        const i = o.toBinary(),
          a = await (0, tn.Bk)(i);
        return await t.setBlob(e, a, i), a;
      }
      function pn(e, t) {
        const r = {};
        for (const [n, s] of Object.entries(e ?? {})) r[t.get(n) ?? n] = s;
        return r;
      }
      async function mn(e, t, r) {
        if (r.visiting.has(r.source.sessionId)) return [];
        r.visiting.add(r.source.sessionId);
        const n = new Set(nn(r.copiedHistory));
        if (r.includeCurrentChildren) for (const s of await async function (e, t, r) {
          const n = new Set();
          for (const e of t.listLiveSessions()) !0 !== e.deleted && e.parent?.parentSessionId === r && n.add(e.sessionId);
          const s = t.sessionCatalog;
          if (void 0 === s) return [...n];
          const o = await s.listSessions(e, {
            parentSessionId: r,
            limit: 200
          });
          for (const e of o) e.parent?.parentSessionId === r && n.add(e.sessionId);
          return [...n];
        }(e, t, r.source.sessionId)) n.add(s);
        const s = [];
        try {
          for (const o of n) {
            if (o === r.source.sessionId || o === r.destinationParentSessionId || r.idRemap.has(o) || rn(o)) continue;
            const n = await gn(e, t, r.source.sessionId, o),
              i = crypto.randomUUID();
            if (r.idRemap.set(o, i), void 0 === n) continue;
            t.reserveSessionId(i), r.reservedChildIds.push(i);
            const a = await fn(e, {
                copiedHistory: r.copiedHistory,
                childId: o,
                live: n.session,
                includeCurrentChildren: r.includeCurrentChildren,
                blobStore: r.source.store.getBlobStore()
              }),
              c = await mn(e, t, {
                source: n.session,
                copiedHistory: a,
                destinationParentSessionId: i,
                destinationRootSessionId: r.destinationRootSessionId,
                includeCurrentChildren: r.includeCurrentChildren,
                idRemap: r.idRemap,
                visiting: r.visiting,
                reservedChildIds: r.reservedChildIds
              });
            let l;
            try {
              l = await n.session.store.createFork(e, {
                sessionId: i,
                initialHistory: a
              });
            } catch (e) {
              throw await yn(c, new Set()), e;
            }
            s.push({
              sourceSessionId: n.session.sessionId,
              destinationSessionId: i,
              destinationParentSessionId: r.destinationParentSessionId,
              destinationRootSessionId: r.destinationRootSessionId,
              parentToolCallId: n.parentToolCallId,
              history: a,
              sessionOptions: n.session.sessionOptions,
              owningClientInstanceId: n.session.owningClientInstanceId,
              store: l,
              children: c
            });
          }
          return await sn(e, r.copiedHistory, r.idRemap, r.source.store.getBlobStore()), r.visiting.delete(r.source.sessionId), s;
        } catch (e) {
          throw await yn(s, new Set()), e;
        }
      }
      async function hn(e, t, r, n) {
        for (const s of t) await n(e, s), r.push(s.destinationSessionId), await hn(e, s.children, r, n);
      }
      async function fn(e, t) {
        if (t.includeCurrentChildren) return (0, zr.ks)(t.live.store.getConversationState());
        const r = await async function (e, t, r, n) {
          const s = t.subagentStates?.[r]?.conversationState;
          if (void 0 !== s) return (0, zr.ks)(s);
          const o = t.subagentStateRefs?.[r];
          if (void 0 === o) return;
          const i = await n.getBlob(e, o);
          if (void 0 === i) return;
          const a = st.aK_.fromBinary(i);
          if (void 0 === a.conversationState) return;
          return (0, zr.ks)(a.conversationState);
        }(e, t.copiedHistory, t.childId, t.blobStore);
        return r ?? new st.Y9z();
      }
      async function gn(e, t, r, n) {
        let s,
          o = t.getSession(n);
        if (void 0 === o || !0 === o.deleted) {
          const i = t.sessionCatalog;
          if (void 0 === i) return;
          const a = (await i.listSessions(e, {
            parentSessionId: r,
            limit: 200
          })).find(e => e.sessionId === n);
          let c;
          if (c = void 0 === a ? void 0 : a.parent?.parentSessionId !== r ? "other" : a.parent.parentToolCallId, "other" === c) return;
          if (void 0 !== c && (s = c), void 0 === i.ensureLoaded || !(await i.ensureLoaded(e, n))) {
            if (void 0 !== c) throw new Error(`Agent host fork could not load child session: ${n}`);
            return;
          }
          if (o = t.getSession(n), void 0 === o || !0 === o.deleted) throw new Error(`Agent host fork could not load child session: ${n}`);
        }
        return o.parent?.parentSessionId === r ? {
          session: o,
          parentToolCallId: o.parent.parentToolCallId
        } : void 0 === o.parent && void 0 !== s ? {
          session: o,
          parentToolCallId: s
        } : void 0;
      }
      async function yn(e, t) {
        for (const r of e) await yn(r.children, t), t.has(r.destinationSessionId) || (await r.store.dispose?.());
      }
      var wn = r(98428);
      function vn(e) {
        return {
          ...e,
          ...(void 0 === e.workspacePaths ? {} : {
            workspacePaths: [...e.workspacePaths]
          }),
          ...(void 0 === e.owningProject ? {} : {
            owningProject: {
              ...e.owningProject
            }
          }),
          ...(void 0 === e.localSubagentLimits ? {} : {
            localSubagentLimits: {
              ...e.localSubagentLimits
            }
          })
        };
      }
      function _n(e, t) {
        if (void 0 !== e || void 0 !== t) return vn({
          ...e,
          ...t
        });
      }
      function bn(e) {
        e.updatedAt = Math.max(Date.now(), e.updatedAt ?? 0);
      }
      function Sn(e, t) {
        if (void 0 === t) return e;
        const {
          worktreeMainPath: r,
          isGlassRoot: n,
          ...s
        } = e ?? {};
        return _n(s, {
          workspacePaths: [...t.workspacePaths],
          ...(void 0 === t.worktreeMainPath ? {} : {
            worktreeMainPath: t.worktreeMainPath
          })
        });
      }
      const kn = (0, s.h)("agent-host");
      function In(e) {
        if (void 0 !== e.lastTurnModel && !0 !== e.catalogRestoredRequestedModel) {
          const t = e.lastTurnModel.turnOptions?.agentSessionId;
          return "" === t ? void 0 : t;
        }
        const t = e.store.getConversationState().goalState;
        return t?.conversationId === e.sessionId ? t.agentSessionId : void 0;
      }
      function xn(e) {
        const t = Dr(e, new st.QFf({
            action: {
              case: "goalContinuationAction",
              value: new st.vqZ()
            }
          })),
          r = In(e);
        return void 0 !== e.lastTurnModel && !0 !== e.catalogRestoredRequestedModel || void 0 === r ? t : {
          ...t,
          turnOptions: {
            ...t.turnOptions,
            agentSessionId: r
          }
        };
      }
      function En(e, t) {
        return void 0 === e || void 0 === t ? e === t : new st.dDN({
          ...e,
          contextTokensAdded: void 0
        }).equals(new st.dDN({
          ...t,
          contextTokensAdded: void 0
        }));
      }
      function Cn({
        checkpoint: e,
        storedGoal: t,
        goalRevision: r,
        turnGoalRevision: n
      }) {
        const s = e.goalState;
        if (En(t, s)) return e;
        if (r.isCurrent(n) || !n.finished && s?.status === or.O4.COMPLETE) return r.acceptTurnChange(n), e;
        const o = (0, zr.ks)(e);
        return o.goalState = t, o;
      }
      function Tn(e, t) {
        const r = (0, zr.ks)(e.store.getConversationState());
        return r.goalState = t, e.store.handleCheckpoint((0, o.q6)(), r).then(() => (e.events.appendConversationState(r), !0)).catch(t => (kn.warn((0, o.q6)(), "Agent host goal state was not saved", {
          sessionId: e.sessionId,
          error: t
        }), !1));
      }
      var Pn = r(91693);
      async function An(e, t, r, n) {
        const s = function (e) {
            const t = new Set(),
              r = [];
            for (const n of e) {
              const e = (0, tn.nj)(n);
              t.has(e) || (t.add(e), r.push(n));
            }
            return r;
          }(r),
          o = [],
          i = [],
          a = [];
        let c = [],
          l = BigInt(0);
        for (const [r, u] of s.entries()) {
          const d = await t.getBlob(e, u);
          if (void 0 === d) {
            i.push(u);
            continue;
          }
          const p = BigInt(d.byteLength);
          if (void 0 !== n && n > BigInt(0)) {
            if (0 === o.length && p > n) {
              a.push(u);
              continue;
            }
            if (l + p > n) {
              c = s.slice(r);
              break;
            }
          }
          l += p, o.push({
            blobId: (0, tn.Fo)(u),
            data: (0, tn.Fo)(d)
          });
        }
        return {
          blobs: o,
          missingBlobIds: i,
          oversizeBlobIds: a,
          remainingBlobIds: c
        };
      }
      function Jn(e, t) {
        const r = Rn(e, t),
          n = Bn(e, t);
        return {
          sessionId: e.sessionId,
          workspacePaths: [...r],
          ...(void 0 === n ? {} : {
            owningClientInstanceId: n
          }),
          ...(void 0 === e.parent ? {} : {
            parent: e.parent
          })
        };
      }
      function Rn(e, t) {
        if (void 0 !== e.sessionOptions) return e.sessionOptions.workspacePaths ?? [];
        const r = t.catalogWorkspaces.get(e.sessionId)?.workspacePaths;
        if (void 0 !== r) return r;
        const n = e.parent?.parentSessionId;
        if (void 0 === n) return [];
        const s = t.sessions.get(n);
        return void 0 !== s ? Rn(s, t) : t.catalogWorkspaces.get(n)?.workspacePaths ?? [];
      }
      function Bn(e, t) {
        if (void 0 !== e.owningClientInstanceId) return e.owningClientInstanceId;
        const r = t.catalogOwningClientInstanceIds.get(e.sessionId);
        if (void 0 !== r) return r;
        const n = e.parent?.parentSessionId;
        if (void 0 === n) return;
        const s = t.sessions.get(n);
        return void 0 !== s ? Bn(s, t) : t.catalogOwningClientInstanceIds.get(n);
      }
      function Mn(e, t) {
        !0 !== e.deleted && void 0 !== t && 0 !== t.modelId.trim().length && void 0 === e.lastTurnModel?.requestedModel && (e.lastTurnModel = {
          ...e.lastTurnModel,
          requestedModel: new ot.G4({
            modelId: t.modelId,
            maxMode: t.maxMode,
            parameters: t.parameters
          })
        }, e.catalogRestoredRequestedModel = !0);
      }
      var qn = r(29346);