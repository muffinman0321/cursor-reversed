function St(e) {
        return function (e) {
          const t = new Map(),
            r = async (r, n, s) => {
              const o = s.parentConversationId?.trim();
              if (!o) throw new Error("Missing parent conversation id for cloud subagent resume.");
              const i = t.get(n);
              if (void 0 !== i) {
                if (i.parent.parentSessionId !== o) throw new Error("Cloud subagent parent mismatch for resume.");
                return void Et(e.logTrace, "resume-ownership", {
                  agentId: n,
                  source: "in-memory"
                });
              }
              const a = await async function (e) {
                const t = (0, y.randomUUID)();
                let r;
                try {
                  r = await (await e.backend.backgroundComposerClientProvider()).getBackgroundComposerInfo(new it.Y_J({
                    bcId: e.bcId,
                    includeDiff: !1,
                    doNotThrowIfSetupNotFinished: !0
                  }), lt(e.ctx, t));
                } catch (r) {
                  throw new Error(`Cloud subagent ownership check failed: ${(0, ne.g)(r)} (cloud subagent ${e.bcId}, server request ID ${t})`, {
                    cause: r
                  });
                }
                const n = r.composer?.composer?.cloudSubagentParent;
                if (n?.parentAgentType !== it.A4w.LOCAL || n.parentAgentId.trim() !== e.requestedParentId) throw new Error("Cloud subagent parent mismatch for resume.");
                return {
                  parentToolCallId: n.parentToolCallId
                };
              }({
                ctx: r,
                backend: e.backend,
                bcId: n,
                requestedParentId: o
              });
              t.set(n, {
                kind: "remote-cloud",
                sessionId: n,
                parent: {
                  parentSessionId: o,
                  parentToolCallId: a.parentToolCallId,
                  rootSessionId: s.rootParentConversationId?.trim() || o
                }
              }), Et(e.logTrace, "resume-ownership", {
                agentId: n,
                source: "server-record"
              });
            };
          return {
            createOrResumeCloudSubagent: async (n, s) => {
              if (void 0 !== s.forkAgentId) throw new Error('environment: "cloud" does not support forkAgentId/resume="self" yet.');
              if (void 0 !== s.continuationConfig) throw new Error('environment: "cloud" does not support continuation subagents yet.');
              const o = s.resumeAgentId?.trim();
              if (o) return await r(n, o, s), o;
              const i = s.parentConversationId?.trim();
              if (!i) throw new Error("Cloud subagent creation requires a parent conversation id.");
              const a = await e.creator.create(n, s);
              return t.set(a, {
                kind: "remote-cloud",
                sessionId: a,
                parent: {
                  parentSessionId: i,
                  parentToolCallId: s.toolCallId.trim(),
                  rootSessionId: s.rootParentConversationId?.trim() || i
                }
              }), Et(e.logTrace, "create-fresh", {
                agentId: a,
                toolCallId: s.toolCallId,
                runInBackground: s.runInBackground
              }), a;
            },
            runCloudSubagent: async (n, s, i) => {
              const a = i.resumeAgentId?.trim();
              return a && !t.has(a) && (await r(n, a, i)), async function (e) {
                const t = function (e) {
                  const t = e.args.resumeAgentId?.trim();
                  if (!t) return {
                    kind: "initial",
                    targetMessageId: e.args.toolCallId
                  };
                  if (e.args.prompt.trim().length > 0) {
                    const t = (0, y.randomUUID)(),
                      r = e.args.parentConversationId?.trim() ?? "",
                      n = e.backend.getParentEffectiveMaxMode(r);
                    return {
                      kind: "followup",
                      targetMessageId: t,
                      submit: r => async function (e) {
                        const t = (0, y.randomUUID)();
                        Et(e.logTrace, "followup-submit", {
                          agentId: e.agentId,
                          followupId: e.followupId,
                          interrupt: !0 === e.args.interrupt,
                          requestId: t
                        });
                        const r = await Nt({
                            ctx: e.ctx,
                            backend: e.backend,
                            parentSessionId: e.args.parentConversationId?.trim() ?? "",
                            maxMode: e.maxMode,
                            args: e.args,
                            logWarning: e.logWarning
                          }),
                          n = await e.backend.backgroundComposerClientProvider();
                        await n.addAsyncFollowupBackgroundComposer(new it.FFs({
                          bcId: e.agentId,
                          synchronous: !1,
                          followupConversationAction: Dt({
                            prompt: e.args.prompt,
                            messageId: e.followupId,
                            selectedContext: e.args.selectedContext
                          }),
                          followupId: e.followupId,
                          followupSource: it._bo.AS_SUBAGENT_FROM_LOCAL,
                          requestedModel: Ut(e.args, e.maxMode, r)
                        }), lt(e.ctx, t)), !0 === e.args.interrupt && (await n.submitPendingFollowupNow(new it.$te({
                          bcId: e.agentId,
                          followupId: e.followupId
                        }), lt(e.ctx, (0, y.randomUUID)())));
                      }({
                        ctx: r,
                        agentId: e.agentId,
                        args: e.args,
                        followupId: t,
                        maxMode: n,
                        backend: e.backend,
                        logWarning: e.logWarning,
                        logTrace: e.logTrace
                      })
                    };
                  }
                  return {
                    kind: "await-idle"
                  };
                }(e);
                Et(e.logTrace, "watch-start", {
                  agentId: e.agentId,
                  toolCallId: e.args.toolCallId,
                  watch: t.kind,
                  runInBackground: e.args.runInBackground
                });
                try {
                  const r = await async function (e, t) {
                    let r,
                      n,
                      s,
                      o,
                      i,
                      a = !1,
                      c = !1,
                      l = !1,
                      u = 0,
                      d = 0,
                      p = !1,
                      m = !1;
                    const h = "await-idle" === t.kind ? void 0 : t.targetMessageId,
                      f = e => {
                        0 !== e.length && e !== r && (r = e, u = 0);
                      },
                      g = async r => {
                        if (n = r ?? n, s ??= n?.turns.length, "followup" === t.kind && void 0 !== r && (await async function (e) {
                          const t = e.conversationState?.turns;
                          if (void 0 === t) return !1;
                          const r = await e.backend.backgroundComposerClientProvider();
                          for (let n = t.length - 1; n >= e.minimumTurnIndex; n -= 1) {
                            const s = await Ct({
                              client: r,
                              ctx: e.ctx,
                              bcId: e.agentId,
                              blobId: t[n]
                            });
                            if (void 0 === s) continue;
                            const o = st.cmU.fromBinary(s);
                            if ("agentConversationTurn" !== o.turn.case) continue;
                            const i = o.turn.value.userMessage;
                            if (0 === i.length) continue;
                            const a = await Ct({
                              client: r,
                              ctx: e.ctx,
                              bcId: e.agentId,
                              blobId: i
                            });
                            if (void 0 !== a && st.RGk.fromBinary(a).messageId === e.targetMessageId) return !0;
                          }
                          return !1;
                        }({
                          ctx: e.ctx,
                          agentId: e.agentId,
                          backend: e.backend,
                          conversationState: r,
                          minimumTurnIndex: Math.max(0, (s ?? 1) - 1),
                          targetMessageId: t.targetMessageId
                        }))) {
                          m = !0;
                          const e = i;
                          return i = void 0, e;
                        }
                      };
                    for (;;) {
                      Lt(e.ctx);
                      const [n, s] = e.ctx.withCancel();
                      let w;
                      const v = () => {
                        void 0 !== w && clearTimeout(w), w = setTimeout(() => s(new Error("Cloud subagent stream became inactive")), 75e3);
                      };
                      try {
                        v();
                        const s = await e.backend.backgroundComposerClientProvider(),
                          u = (0, y.randomUUID)(),
                          w = s.streamConversation(new it.D23({
                            bcId: e.agentId,
                            offsetKey: r,
                            filterHeavyStepData: !0,
                            shouldSendPrefetchedBlobsFirst: !1,
                            prefetchOnlyLastStepPerTurn: !0,
                            maxBlobsAfterPrefetch: 0,
                            allowStreamingWhenTerminalStatus: !0,
                            includeStreamHeartbeats: !0,
                            purpose: it.OE5.LIVE
                          }), lt(n, u));
                        for await (const r of w) {
                          v();
                          const n = r.message;
                          if ("followup" === t.kind && !l) {
                            const r = "initialState" === n.case || "workflowStatusWithOffset" === n.case ? n.value.workflowStatus : void 0;
                            if (void 0 !== r) {
                              const e = Pt({
                                status: r,
                                watchKind: t.kind,
                                sawTargetMessage: a,
                                sawTurnActivity: c
                              });
                              if ("error" === e?.kind) throw new Bt(e.message);
                              o = Tt(r);
                            }
                            l = !0;
                            try {
                              await t.submit(e.ctx);
                            } catch (t) {
                              throw new Mt(`Cloud subagent follow-up submit failed for ${e.agentId}: ${(0, ne.g)(t)}`);
                            }
                          }
                          let s;
                          switch (n.case) {
                            case "initialState":
                              {
                                s = await g(n.value.cloudAgentState?.conversationState), Tt(n.value.workflowStatus) && (c = !0);
                                const r = Pt({
                                  status: n.value.workflowStatus,
                                  watchKind: t.kind,
                                  sawTargetMessage: a,
                                  sawTurnActivity: c
                                });
                                s ??= "followup" === t.kind && "error" !== r?.kind ? void 0 : r, Et(e.logTrace, "workflow-status", {
                                  agentId: e.agentId,
                                  status: n.value.workflowStatus,
                                  source: "initial-state"
                                });
                                break;
                              }
                            case "interactionUpdateWithOffset":
                              {
                                f(n.value.offsetKey);
                                const e = n.value.interactionUpdate;
                                if ("userMessageAppended" === e?.message.case) void 0 !== h && e.message.value.userMessage?.messageId === h && (a = !0);else if ("turnEnded" === e?.message.case) if ("initial" === t.kind && (a || c)) s = {
                                  kind: "completed",
                                  requireSummary: !1
                                };else if ("followup" === t.kind && a) {
                                  const e = {
                                    kind: "completed",
                                    requireSummary: !1
                                  };
                                  m ? s = e : !0 !== o || p ? i = e : p = !0;
                                }
                                break;
                              }
                            case "workflowStatusWithOffset":
                              {
                                f(n.value.offsetKey);
                                const r = n.value.workflowStatus;
                                Tt(r) && (c = !0);
                                const o = Pt({
                                  status: r,
                                  watchKind: t.kind,
                                  sawTargetMessage: a,
                                  sawTurnActivity: c
                                });
                                s = "followup" !== t.kind || "completed" !== o?.kind || m ? o : void 0, Et(e.logTrace, "workflow-status", {
                                  agentId: e.agentId,
                                  status: r,
                                  source: "stream-update"
                                });
                                break;
                              }
                            case "cloudAgentStateWithIdAndOffset":
                              f(n.value.offsetKey), s = await g(n.value.cloudAgentState?.conversationState);
                          }
                          if ("error" === s?.kind) throw new Bt(s.message);
                          if ("completed" === s?.kind) {
                            if ("followup" === t.kind && !m) continue;
                            const r = await At(e);
                            if (s.requireSummary && !r) {
                              if (d >= 8) throw new Ot(`Cloud subagent summary was unavailable after 8 retries for ${e.agentId}`);
                              throw d += 1, new qt(`Cloud subagent summary is not ready for ${e.agentId}`);
                            }
                            return r;
                          }
                        }
                        throw new Error("Cloud subagent stream ended before the turn completed");
                      } catch (t) {
                        if (Lt(e.ctx), !Jt(t)) throw t;
                        if (u >= 8) throw new Error(`Native cloud subagent stream failed after 8 retries without progress for ${e.agentId}: ${(0, ne.g)(t)}`, {
                          cause: t
                        });
                        const r = (0, tt.w)(u, It, xt);
                        u += 1, e.logWarning?.(`Native cloud subagent stream disconnected for ${e.agentId}; retrying in ${r}ms: ${(0, ne.g)(t)}`), await Rt(r, e.ctx.signal);
                      } finally {
                        void 0 !== w && clearTimeout(w), s();
                      }
                    }
                  }(e, t);
                  return Et(e.logTrace, "watch-terminal", {
                    agentId: e.agentId,
                    watch: t.kind,
                    outcome: "completed",
                    hasSummary: void 0 !== r
                  }), {
                    status: "completed",
                    ...(void 0 === r ? {} : {
                      finalMessage: r
                    })
                  };
                } catch (r) {
                  if (e.ctx.signal.aborted) {
                    try {
                      const t = (0, o.q6)().withTimeout(1e4);
                      await (await e.backend.backgroundComposerClientProvider()).pauseBackgroundComposer(new it.O6D({
                        bcId: e.agentId,
                        source: it._bo.AS_SUBAGENT_FROM_LOCAL
                      }), lt(t, (0, y.randomUUID)()));
                    } catch (t) {
                      e.logWarning?.(`Failed to pause aborted native cloud subagent ${e.agentId}: ${(0, ne.g)(t)}`);
                    }
                    return Et(e.logTrace, "watch-terminal", {
                      agentId: e.agentId,
                      watch: t.kind,
                      outcome: "aborted"
                    }), {
                      status: "aborted",
                      error: "Cloud subagent was aborted"
                    };
                  }
                  return Et(e.logTrace, "watch-terminal", {
                    agentId: e.agentId,
                    watch: t.kind,
                    outcome: "error",
                    errorName: r instanceof Error ? r.name : typeof r
                  }), {
                    status: "error",
                    error: (0, ne.g)(r)
                  };
                }
              }({
                ctx: n,
                agentId: s,
                args: i,
                backend: e.backend,
                logWarning: e.logWarning,
                logTrace: e.logTrace
              });
            },
            ownsCloudChildLifecycle: !0
          };
        }({
          creator: kt({
            ...e,
            resolveCloudSubagentStorePreparer: et.V2
          }),
          backend: e.backend,
          logWarning: e.nativeCloudSubagents.logWarning,
          logTrace: e.nativeCloudSubagents.logTrace
        });
      }
      function kt(e) {
        return new Ft(e);
      }
      const It = 1e3,
        xt = 3e4;
      function Et(e, t, r) {
        e?.(`[native-cloud-subagent] ${t} ${JSON.stringify(r)}`);
      }
      async function Ct(e) {
        const t = await e.client.getBlobForAgentKV(new it.Wt4({
          bcId: e.bcId,
          blobId: new Uint8Array(e.blobId)
        }), lt(e.ctx, (0, y.randomUUID)()));
        if (0 !== t.blobData.length) return t.blobData;
      }
      function Tt(e) {
        return e === it.sB5.RUNNING || e === it.sB5.WAITING_FOR_BACKGROUND_WORK;
      }
      function Pt(e) {
        switch (e.status) {
          case it.sB5.IDLE:
          case it.sB5.ARCHIVED:
            return "followup" === e.watchKind ? e.sawTargetMessage ? {
              kind: "completed",
              requireSummary: !1
            } : void 0 : "await-idle" === e.watchKind ? {
              kind: "completed",
              requireSummary: !1
            } : {
              kind: "completed",
              requireSummary: !(e.sawTargetMessage || e.sawTurnActivity)
            };
          case it.sB5.ERROR:
          case it.sB5.EXPIRED:
            return {
              kind: "error",
              message: `Cloud subagent ended with workflow status ${e.status}`
            };
          default:
            return;
        }
      }
      async function At(e) {
        for (let t = 0; t < 3; t += 1) try {
          const t = (0, y.randomUUID)();
          return (await (await e.backend.backgroundComposerClientProvider()).getTurnSummaryBackgroundComposer(new it.zoE({
            bcId: e.agentId,
            sourceType: it._bo.AS_SUBAGENT_FROM_LOCAL
          }), lt(e.ctx, t))).summary.trim() || void 0;
        } catch (r) {
          if (Lt(e.ctx), !Jt(r) || 2 === t) return void e.logWarning?.(`Failed to hydrate native cloud subagent summary for ${e.agentId}: ${(0, ne.g)(r)}`);
          await Rt((0, tt.w)(t, It, xt), e.ctx.signal);
        }
      }
      function Jt(e) {
        if (e instanceof qt) return !0;
        if (e instanceof Bt || e instanceof Mt || e instanceof Ot) return !1;
        const t = ut(e);
        return t.code === ue.C.Canceled || t.code === ue.C.Unknown || t.code === ue.C.DeadlineExceeded || t.code === ue.C.NotFound || t.code === ue.C.ResourceExhausted || t.code === ue.C.Aborted || t.code === ue.C.Internal || t.code === ue.C.Unavailable || t.code === ue.C.DataLoss;
      }
      function Rt(e, t) {
        return t.aborted ? Promise.reject(t.reason ?? new Error("Cloud subagent cancelled")) : new Promise((r, n) => {
          const s = setTimeout(() => {
              t.removeEventListener("abort", o), r();
            }, e),
            o = () => {
              clearTimeout(s), n(t.reason ?? new Error("Cloud subagent cancelled"));
            };
          t.addEventListener("abort", o, {
            once: !0
          }), t.aborted && o();
        });
      }
      class Bt extends Error {}
      class Mt extends Error {}
      class qt extends Error {}
      class Ot extends Error {}
      function Dt(e) {
        return new st.QFf({
          action: {
            case: "userMessageAction",
            value: new st.Vtf({
              userMessage: new st.RGk({
                text: e.prompt,
                messageId: e.messageId,
                selectedContext: e.selectedContext,
                mode: st.xyI.AGENT
              }),
              sendToInteractionListener: !0
            })
          }
        });
      }
      async function Nt(e) {
        if (e.args.modelParameters.length > 0) return e.args.modelParameters;
        const t = e.backend.resolveSavedModelParameters;
        if (void 0 !== t) try {
          const r = await t({
            ctx: e.ctx,
            parentSessionId: e.parentSessionId,
            rootSessionId: e.args.rootParentConversationId?.trim() || e.parentSessionId,
            modelId: e.args.modelId,
            ...(void 0 === e.maxMode ? {} : {
              maxMode: e.maxMode
            })
          });
          return r?.map(e => ({
            id: e.id,
            value: e.value
          }));
        } catch (t) {
          return void e.logWarning?.(`Saved model parameter lookup degraded to the bare model id for ${e.args.modelId}: ${(0, ne.g)(t)}`);
        }
      }
      function Ut(e, t, r) {
        return new ot.G4({
          modelId: e.modelId,
          ...(void 0 === t ? {} : {
            maxMode: t
          }),
          parameters: (r ?? e.modelParameters).map(e => new ot.SR({
            id: e.id,
            value: e.value
          }))
        });
      }
      class Ft {
        constructor(e) {
          this.options = e, this.creationByIdentity = new Map(), this.createInFlight = new Map();
        }
        async resolveCloudEnvironmentRepoPreference(e) {
          const t = this.cloudEnvironmentRepoPreferenceCache;
          if (void 0 !== t && Date.now() < t.expiresAtMs) return t.preference;
          const r = this.cloudEnvironmentRepoPreferenceInFlight;
          if (void 0 !== r) return jt(r, e);
          const n = this.fetchCloudEnvironmentRepoPreference().finally(() => {
            this.cloudEnvironmentRepoPreferenceInFlight === n && (this.cloudEnvironmentRepoPreferenceInFlight = void 0);
          });
          return this.cloudEnvironmentRepoPreferenceInFlight = n, jt(n, e);
        }
        async fetchCloudEnvironmentRepoPreference() {
          const e = Date.now();
          let t;
          const [r, n] = (0, o.q6)().withTimeoutAndCancel(5e3);
          try {
            const e = await this.options.backend.backgroundComposerClientProvider(),
              n = [];
            let s;
            do {
              const t = await e.listEnvironments(new it.Cwe({
                includeEnvironmentJson: !1,
                ...(void 0 === s ? {} : {
                  pageToken: s
                })
              }), {
                signal: r.signal
              });
              n.push(...t.environments), s = t.hasMore && t.nextPageToken ? t.nextPageToken : void 0;
            } while (void 0 !== s);
            t = (0, at._f)(n);
          } catch (e) {
            this.options.nativeCloudSubagents.logWarning?.(`Cloud environment lookup failed; resolving repositories without environment preference: ${String(e)}`), t = void 0;
          } finally {
            n();
          }
          return this.cloudEnvironmentRepoPreferenceCache = {
            preference: t,
            expiresAtMs: e + 6e4
          }, t;
        }
        async create(e, t) {
          if (void 0 !== t.resumeAgentId || void 0 !== t.forkAgentId || void 0 !== t.continuationConfig) throw new Error("Native cloud subagent creator only handles fresh creations.");
          const r = t.parentConversationId?.trim(),
            n = t.toolCallId.trim();
          if (!r || !n) throw new Error("Cloud subagent creation requires parent conversation and tool call IDs.");
          const s = `${r}\0${n}`,
            o = `bc-${function (e, t) {
              const r = Buffer.from(t.replaceAll("-", ""), "hex"),
                n = (0, y.createHash)("sha1").update(r).update(e, "utf8").digest(),
                s = Buffer.from(n.subarray(0, 16));
              s[6] = 15 & s[6] | 80, s[8] = 63 & s[8] | 128;
              const o = s.toString("hex");
              return `${o.slice(0, 8)}-${o.slice(8, 12)}-${o.slice(12, 16)}-${o.slice(16, 20)}-${o.slice(20)}`;
            }(`local-task:${(i = {
              parentConversationId: r,
              parentToolCallId: n
            }).parentConversationId}:${i.parentToolCallId}`, nt.We)}`;
          var i;
          const a = this.creationByIdentity.get(s);
          if ("created" === a?.status) return Et(this.options.nativeCloudSubagents.logTrace, "create-replay", {
            status: a.status,
            agentId: a.bcId,
            toolCallId: n
          }), a.bcId;
          if ("uncertain" === a?.status) throw Et(this.options.nativeCloudSubagents.logTrace, "create-replay", {
            status: a.status,
            agentId: a.bcId,
            toolCallId: n
          }), a.error;
          const c = this.createInFlight.get(s);
          if (void 0 !== c) return Et(this.options.nativeCloudSubagents.logTrace, "create-replay", {
            status: "in-flight",
            toolCallId: n
          }), jt(c, e);
          this.creationByIdentity.set(s, {
            status: "reserved",
            bcId: o
          });
          const l = this.options.backend.getParentEffectiveMaxMode(r),
            u = this.start(e, t, r, n, o, l).then(e => (this.creationByIdentity.set(s, {
              status: "created",
              bcId: e
            }), e)).catch(e => {
              throw e instanceof $t ? this.creationByIdentity.set(s, {
                status: "uncertain",
                bcId: o,
                error: e
              }) : this.creationByIdentity.delete(s), e;
            });
          this.createInFlight.set(s, u);
          try {
            return await u;
          } finally {
            this.createInFlight.get(s) === u && this.createInFlight.delete(s);
          }
        }
        async start(e, t, r, n, s, o) {
          Lt(e);
          const i = this.options.resolveSessionOptions(r);
          if (void 0 === i) throw Et(this.options.nativeCloudSubagents.logTrace, "preflight-error", {
            reason: "missing-session-options",
            agentId: s,
            toolCallId: n
          }), new Error(`No agent-host session options for cloud subagent parent ${r}.`);
          const a = i.workspacePaths ?? [];
          if (0 === a.length || a.some(e => 0 === e.trim().length)) throw Et(this.options.nativeCloudSubagents.logTrace, "preflight-error", {
            reason: "missing-workspace-roots",
            agentId: s,
            toolCallId: n
          }), new Error(`No non-empty workspace roots for cloud subagent parent ${r}.`);
          const c = await this.resolveCloudEnvironmentRepoPreference(e);
          Lt(e);
          const l = await ht({
            gitExecutor: this.options.gitExecutor,
            workspacePaths: a,
            requestedBaseBranch: t.cloudBaseBranch,
            ...(void 0 === c ? {} : {
              preferredRepos: c
            })
          });
          if (Lt(e), "fallback" === l.kind) throw Et(this.options.nativeCloudSubagents.logTrace, "preflight-error", {
            reason: l.reason,
            agentId: s,
            toolCallId: n
          }), new Error(function (e) {
            switch (e) {
              case "workspace_not_resolved":
                return 'environment: "cloud" requires every workspace folder to be a git repository with a supported remote.';
              case "repository_not_unique":
                return 'environment: "cloud" requires exactly one known git remote for the parent workspace.';
              case "branch_not_unique":
                return 'environment: "cloud" requires a base branch; no cloud_base_branch was provided and the current branch could not be determined.';
            }
          }(l.reason));
          const u = i.owningProject,
            d = u?.projectAgentId.trim() || void 0,
            p = await async function (e) {
              if (void 0 === e.preparer) return [];
              try {
                Lt(e.ctx);
                const t = await e.preparer.prepareCloudSubagentStores({
                  signal: e.ctx.signal,
                  parentStoreId: e.parentStoreId,
                  additionalStoreIds: e.additionalStoreIds
                });
                return Lt(e.ctx), [...new Set(t.map(e => e.trim()).filter(Boolean))];
              } catch (t) {
                if (e.ctx.signal.aborted) throw t;
                return e.logWarning?.("Cloud subagent store preparation degraded to none."), [];
              }
            }({
              ctx: e,
              parentStoreId: r,
              additionalStoreIds: void 0 === d ? [] : [d],
              preparer: this.options.resolveCloudSubagentStorePreparer?.(),
              logWarning: this.options.nativeCloudSubagents.logWarning
            });
          Lt(e);
          const m = void 0 === u ? void 0 : new st.umU({
              ...(u.projectName?.trim() ? {
                name: u.projectName.trim()
              } : {}),
              subagent: new st.H1o({
                ...(void 0 !== d && p.includes(d) ? {
                  storeDir: `${rt.f}/${d}`
                } : {})
              })
            }),
            h = this.options.backend.getTeamId(),
            f = await Nt({
              ctx: e,
              backend: this.options.backend,
              parentSessionId: r,
              maxMode: o,
              args: t,
              logWarning: this.options.nativeCloudSubagents.logWarning
            }),
            g = new it.IU4({
              bcId: s,
              snapshotNameOrId: l.binding.repoUrl,
              devcontainerStartingPoint: new it.Zlj({
                url: l.binding.fullRepoUrl,
                ref: l.binding.baseBranch
              }),
              snapshotWorkspaceRootPath: nt.Jk,
              returnImmediately: !0,
              repoUrl: l.binding.fullRepoUrl,
              source: it._bo.AS_SUBAGENT_FROM_LOCAL,
              autoBranch: !0,
              baseBranch: l.binding.baseBranch,
              conversationAction: Dt({
                prompt: t.prompt,
                messageId: n,
                selectedContext: t.selectedContext
              }),
              startingMessageType: it.sPB.USER_MESSAGE,
              addInitialMessageToResponses: !0,
              repositoryInfo: {
                pathEncryptionKey: "",
                shouldSyncIndex: !1
              },
              requestedModels: [Ut(t, o, f)],
              ...(void 0 === h ? {} : {
                teamId: h
              }),
              cloudSubagentParent: new it.gqt({
                parentAgentId: r,
                parentToolCallId: n,
                parentAgentType: it.A4w.LOCAL,
                subagentTypeName: t.subagentType
              }),
              requestedAdditionalStoreIds: p,
              projectDetails: m,
              skills: []
            }),
            w = (0, y.randomUUID)();
          Et(this.options.nativeCloudSubagents.logTrace, "native-start", {
            agentId: s,
            requestId: w,
            toolCallId: n,
            runInBackground: t.runInBackground
          });
          try {
            const t = await (await this.options.backend.backgroundComposerClientProvider()).startBackgroundComposerFromSnapshot(g, lt(e, w)),
              r = t.composer?.bcId || s;
            if (r !== s) throw new $t(`Cloud subagent returned unexpected agent id: ${r}`);
            return Et(this.options.nativeCloudSubagents.logTrace, "native-created", {
              agentId: s,
              requestId: w,
              toolCallId: n
            }), s;
          } catch (e) {
            const t = ut(e);
            if (Et(this.options.nativeCloudSubagents.logTrace, "native-start-error", {
              agentId: s,
              requestId: w,
              errorName: e instanceof Error ? e.name : typeof e,
              code: ue.C[t.code],
              message: t.rawMessage.slice(0, 200)
            }), e instanceof $t) throw e;
            if (function (e) {
              return e.code === ue.C.InvalidArgument || e.code === ue.C.NotFound || e.code === ue.C.PermissionDenied || e.code === ue.C.FailedPrecondition || e.code === ue.C.Unauthenticated || e.code === ue.C.Unimplemented || e.code === ue.C.ResourceExhausted;
            }(t)) throw new Error(`Cloud subagent start was rejected by the server: ${t.rawMessage} (${ue.C[t.code]}; bcId ${s}, request ID ${w})`, {
              cause: e
            });
            throw new $t(`Cloud subagent start outcome is unknown (${ue.C[t.code]}: ${t.rawMessage}; bcId ${s}, request ID ${w})`, e);
          }
        }
      }
      class $t extends Error {
        constructor(e, t) {
          super(e, void 0 === t ? void 0 : {
            cause: t
          }), this.name = "AgentHostCloudCreateOutcomeUnknownError";
        }
      }
      function Lt(e) {
        if (e.signal.aborted) throw e.signal.reason ?? new Error("Cloud subagent creation cancelled");
      }
      function jt(e, t) {
        return t.signal.aborted ? Promise.reject(t.signal.reason ?? new Error("Cloud subagent creation cancelled")) : new Promise((r, n) => {
          const s = () => {
            n(t.signal.reason ?? new Error("Cloud subagent creation cancelled"));
          };
          t.signal.addEventListener("abort", s, {
            once: !0
          }), e.then(r, n).finally(() => {
            t.signal.removeEventListener("abort", s);
          });
        });
      }
      const Gt = "composer-2.5-fast";
      function zt(e = Gt) {
        return new st.Gmx({
          modelId: e,
          displayModelId: e,
          displayName: e,
          displayNameShort: e,
          aliases: []
        });
      }