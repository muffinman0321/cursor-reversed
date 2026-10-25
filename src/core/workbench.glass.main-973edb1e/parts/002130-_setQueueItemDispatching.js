_setQueueItemDispatching(t, e, n) {
          const i = this._perAgentState(t)?.loadedAgent;
          if (!i || i.isDisposed) return;
          const r = i.composerDataHandle,
            s = r.data.queueItems ?? [],
            o = s.find(l => l.id === e);
          !o || o.delivery?.kind === "dispatching" === n || r.setData("queueItems", s.map(l => l.id !== e ? l : n ? {
            ...l,
            delivery: NWf
          } : Ufs(l)));
        }
        async _promoteQueueItemToSteerForAgentNow(t, e) {
          if (!this._isQueueSteeringAvailableForAgent(t)) return !1;
          const n = this._waitForInFlightQueueAdd(t, e);
          if (n !== void 0) {
            if (!(await n)) return !0;
            if (!this._isQueueSteeringAvailableForAgent(t)) return !1;
          }
          const i = this._perAgentState(t)?.loadedAgent?.composerDataHandle,
            o = (await this.aiService.backgroundComposerSyncClient.injectBackgroundComposerContext(new dCi({
              bcId: t,
              promoteFollowupId: e,
              source: Ll.GLASS
            }))).outcome === Iqe.QUEUED;
          return o && (this._markForegroundToolsForAdmittedCloudSteer(i, e), await this._runOptimisticQueueMutation(t, a => {
            const l = a.find(u => u.id === e),
              c = a.filter(u => u.id !== e);
            if (i && l && c.length !== a.length && !i.data.fullConversationHeadersOnly.some(d => d.bubbleId === l.id)) {
              const d = ile(l.simulatedMsgReason, l.simulatedMessageMetadata, {
                includeEmptyMetadata: !0
              });
              this._appendUserMessageToHandle(i, {
                bubbleId: l.id,
                serverBubbleId: l.id,
                text: l.query,
                richText: l.richText,
                context: l.contextOverride,
                messageFields: {
                  isOptimistic: !0,
                  isSteer: !0,
                  ...(d ?? {}),
                  ...(l.sentByVoiceCall && {
                    sentByVoiceCall: !0
                  }),
                  ...(l.replyTo !== void 0 && {
                    replyTo: l.replyTo
                  })
                },
                agentIdForPendingFollowup: t
              });
              const h = this._ensurePerAgent(t);
              h.optimisticSteerBubbleIds ??= new Set(), h.optimisticSteerBubbleIds.add(l.id);
            }
            return c;
          }, async () => {})), o && setTimeout(() => {
            this._refreshQueueFromServer(t).catch(() => {});
          }, 2500), o;
        }
        _markForegroundToolsForAdmittedCloudSteer(t, e) {
          t !== void 0 && GRf({
            composerDataHandle: t,
            composerDataService: this.composerDataService,
            steerBubbleId: e
          });
        }
        _appendOptimisticQueueInterruptBubble(t, e) {
          const n = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
          if (n === void 0 || n.data.fullConversationHeadersOnly.some(r => r.bubbleId === e.id)) return;
          const i = ile(e.simulatedMsgReason, e.simulatedMessageMetadata, {
            includeEmptyMetadata: !0
          });
          return this._appendUserMessageToHandle(n, {
            bubbleId: e.id,
            serverBubbleId: e.id,
            text: e.query,
            richText: e.richText,
            context: e.contextOverride,
            messageFields: {
              isOptimistic: !0,
              isPendingInterrupt: !0,
              isDisplayOnly: !0,
              ...(i ?? {}),
              ...(e.sentByVoiceCall && {
                sentByVoiceCall: !0
              }),
              ...(e.replyTo !== void 0 && {
                replyTo: e.replyTo
              })
            },
            agentIdForPendingFollowup: t
          }), e.id;
        }
        async _submitQueueItemNowForAgent(t, e, n) {
          const i = this._perAgentState(t)?.loadedAgent?.composerDataHandle,
            r = i,
            s = SS(i?.data.context ?? Ly()),
            o = this._getQueueItemsForAgent(t).find(p => p.id === e);
          let a = n,
            l = !1,
            c,
            u,
            d = !1,
            h;
          try {
            fPi(this._getCloudAgentStatus(t));
          } catch (p) {
            throw a !== void 0 && (r !== void 0 ? this._rollbackOptimisticSubmitBubbles(r, a, t) : this._untrackPendingClientFollowupBubble(t, a)), p;
          }
          o && this._appendPendingCreationSubmitNowItem(t, o);
          try {
            bMe(r, !1), r !== void 0 && r.data.status !== "generating" && (r.setData("status", "generating"), d = !0), h = this._maybeBeginOptimisticSubmitStatusTransition?.(t), u = this._beginOptimisticParkedFollowupTurn?.(t, e), await this._runOptimisticQueueMutation(t, p => {
              const f = p.find(_ => _.id === e),
                g = p.filter(_ => _.id !== e);
              if (f && g.length !== p.length) {
                const _ = this._backend.activeStreams.get(t);
                c = this._clearCloudAgentErrorStateForNewTurn(r, _).restoreTerminalErrorAfterFailedSubmit, _ && this._activateForceSubmitStreamGate(t, f.id), r && (a ??= this._appendOptimisticQueueInterruptBubble(t, f)), _ && r && !f.preservesDraft && (r.setData("context", Ly()), l = !0);
              }
              return g;
            }, async () => {
              const f = await this.aiService.backgroundComposerSyncClient.submitPendingFollowupNow(new ces({
                bcId: t,
                followupId: e
              }));
              await this._assertQueueMutationSuccess("submit_now", t, f);
            });
          } catch (p) {
            if (this._clearForceSubmitStreamGate(t), this._clearPendingCloudInterrupt?.(t), await this._tryRefreshQueueAfterNotFound("submit_now", t, e, p)) {
              this._restoreStaleSubmitNowOptimisticState(t, {
                submittedContext: s,
                optimisticHumanBubbleId: a,
                optimisticStatusTransition: h,
                didClearComposerContext: l
              }, d, e);
              return;
            }
            throw u?.(), c?.(), this._appendSubmitErrorBubble(t, p, {
              submittedText: o?.query,
              submittedRichText: o?.richText,
              submittedContext: s,
              optimisticHumanBubbleId: a,
              optimisticStatusTransition: h,
              shouldRestoreSubmittedInput: o?.preservesDraft !== !0
            }), p;
          }
        }
        _restoreStaleSubmitNowOptimisticState(t, e, n, i) {
          n || this._rollbackOptimisticBackgroundComposerStatusTransition?.(t, e.optimisticStatusTransition);
          const r = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
          if (!r) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to restore stale submit-now optimistic state because composer handle is unavailable", {
              agentId: t
            }), this._recordSubmitNowDisappeared(t, i, "handle_unavailable");
            return;
          }
          let s = !1;
          if (e.optimisticHumanBubbleId) {
            const l = e.optimisticHumanBubbleId,
              c = r.data.conversationMap[l],
              u = c?.type === qr.HUMAN && c.isOptimistic === !0;
            this._rollbackOptimisticSubmitBubbles(r, l, t);
            const d = r.data.conversationMap[l];
            s = u && d?.type !== qr.HUMAN;
          }
          e.didClearComposerContext && r.setData("context", SS(e.submittedContext)), r.setData("submitErrorDetails", void 0);
          const o = kHf(r.data, i),
            a = (r.data.queueItems ?? []).some(l => l.id === i);
          if (o || a) {
            this._recordSubmitNowNotFoundStillVisible(t, i);
            return;
          }
          this._recordSubmitNowDisappeared(t, i, s ? "bubble_deleted" : "never_painted");
        }
        _submitNowGapAgentKindFor(t) {
          const e = this._cloudAgents?.find(i => i.bcId === t),
            n = this._loadableSubagents?.get(t);
          return _v0(e ?? n);
        }
        _runSubmitNowGapInstrumentation(t) {
          try {
            t();
          } catch (e) {
            try {
              this.structuredLogService?.warn?.("background_composer", "CloudAgentRepository: submit-now disappearance instrumentation failed", {
                error: e instanceof Error ? e : void 0
              });
            } catch {}
          }
        }
        _recordSubmitNowDisappeared(t, e, n) {
          this._runSubmitNowGapInstrumentation(() => {
            const i = this._perAgentState(t),
              r = Date.now(),
              s = wHf(i),
              o = this._submitNowGapAgentKindFor(t);
            i && (i.openSubmitNowGaps ??= new Map(), i.openSubmitNowGaps.set(e, {
              followupId: e,
              disappearedAtMs: r,
              turnEndedSeen: !1
            })), this.metricsService?.increment?.({
              stat: "glass.cloud_agent.message_disappeared",
              tags: {
                reason: n,
                agent_kind: o,
                trigger: s
              }
            }), this.structuredLogService?.warn?.("background_composer", "CloudAgentRepository: submit-now message disappeared", {
              agentId: t,
              followupId: e,
              reason: n,
              trigger: s,
              agentKind: o,
              disappearedAtMs: r
            });
          });
        }
        _recordSubmitNowNotFoundStillVisible(t, e) {
          this._runSubmitNowGapInstrumentation(() => {
            const n = wHf(this._perAgentState(t)),
              i = this._submitNowGapAgentKindFor(t);
            this.metricsService?.increment?.({
              stat: "glass.cloud_agent.submit_now_not_found_still_visible",
              tags: {
                agent_kind: i,
                trigger: n
              }
            }), this.structuredLogService?.warn?.("background_composer", "CloudAgentRepository: submit-now not-found but message still visible", {
              agentId: t,
              followupId: e,
              trigger: n,
              agentKind: i
            });
          });
        }
        _closeSubmitNowGap(t, e, n) {
          const i = this._perAgentState(t),
            r = i?.openSubmitNowGaps?.get(e);
          if (!i || !r) return;
          i.openSubmitNowGaps?.delete(e), i.openSubmitNowGaps?.size === 0 && delete i.openSubmitNowGaps;
          const s = Math.max(0, Date.now() - r.disappearedAtMs);
          this.metricsService?.increment?.({
            stat: "glass.cloud_agent.message_reappeared",
            tags: {
              how: n
            }
          }), this.metricsService?.distribution?.({
            stat: "glass.cloud_agent.message_reappeared.missing_ms",
            value: s,
            tags: {
              how: n
            }
          }), this.structuredLogService?.warn?.("background_composer", "CloudAgentRepository: submit-now message reappeared", {
            agentId: t,
            followupId: e,
            how: n,
            missingMs: s,
            disappearedAtMs: r.disappearedAtMs
          });
        }
        _closeShownSubmitNowGaps(t, e, n) {
          this._runSubmitNowGapInstrumentation(() => {
            const i = this._perAgentState(t)?.openSubmitNowGaps;
            if (!(!i || i.size === 0)) for (const r of [...i.keys()]) kHf(e, r) && this._closeSubmitNowGap(t, r, n);
          });
        }
        _closeListedSubmitNowGaps(t, e) {
          this._runSubmitNowGapInstrumentation(() => {
            const n = this._perAgentState(t)?.openSubmitNowGaps;
            if (!n || n.size === 0) return;
            const i = new Set(e.map(r => r.id));
            for (const r of [...n.keys()]) i.has(r) && this._closeSubmitNowGap(t, r, "relisted");
          });
        }
        _noteSubmitNowGapsStillMissing(t, e) {
          this._runSubmitNowGapInstrumentation(() => {
            const n = this._perAgentState(t),
              i = n?.openSubmitNowGaps;
            if (!n || !i || i.size === 0) return;
            const r = Date.now();
            for (const s of [...i.values()]) {
              if (e === "turn_ended" && s.turnEndedSeen) continue;
              e === "turn_ended" && (s.turnEndedSeen = !0);
              const o = Math.max(0, r - s.disappearedAtMs);
              this.metricsService?.increment?.({
                stat: "glass.cloud_agent.message_still_missing",
                tags: {
                  at: e
                }
              }), this.metricsService?.distribution?.({
                stat: "glass.cloud_agent.message_still_missing.missing_ms",
                value: o,
                tags: {
                  at: e
                }
              }), this.structuredLogService?.warn?.("background_composer", "CloudAgentRepository: submit-now message still missing", {
                agentId: t,
                followupId: s.followupId,
                at: e,
                missingMs: o,
                turnEndedSeen: s.turnEndedSeen,
                disappearedAtMs: s.disappearedAtMs
              }), e === "session_ended" && i.delete(s.followupId);
            }
            e === "session_ended" && delete n.openSubmitNowGaps;
          });
        }
        async _unarchiveKnownArchivedAgentBeforeFollowup(t) {
          const e = this._archiveOperationChains.get(t);
          e !== void 0 && (await e), this._findKnownCloudAgent(t)?.isArchived === !0 && (await this.unarchiveAgent(t));
        }
        async _submitMessageForAgent(t, e, n) {
          const i = this._perAgentState(t)?.loadedAgent?.composerDataHandle,
            r = SS(n?.context ?? i?.data.context ?? Ly()),
            s = K0l(this.experimentService, n),
            o = {
              ...n,
              context: r
            },
            a = this._backend.activeStreams.get(t);
          let l;
          try {
            if (s !== void 0 && EHf({
              agentState: this._perAgentState(t),
              resubmitFromMessageId: s
            }), n?.modelConfig) {
              const c = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
              c && this.modelConfigService.setModelConfigForComposer(c, n.modelConfig, "background-composer");
            }
            l = this._clearCloudAgentErrorStateForNewTurn(i, a).restoreTerminalErrorAfterFailedSubmit, await this._unarchiveKnownArchivedAgentBeforeFollowup(t), await this._submitMessage(t, e, a, o);
          } catch (c) {
            l?.();
            const u = c instanceof APn ? c.originalError : c,
              d = c instanceof APn ? c.optimisticHumanBubbleId : void 0,
              h = !n?._internalPreserveDraft && (c instanceof APn ? c.shouldRestoreSubmittedInput : s === void 0);
            throw this._appendSubmitErrorBubble(t, u, {
              submittedText: e,
              submittedRichText: n?.richText,
              submittedContext: r,
              optimisticHumanBubbleId: d,
              optimisticStatusTransition: c instanceof APn ? c.optimisticStatusTransition : void 0,
              shouldRestoreSubmittedInput: h
            }), c;
          }
        }
        async _recoverLoadedAgentStreamIfNeeded(t, e) {
          const n = Date.now(),
            i = this._backend.activeStreams.get(t),
            r = i !== void 0,
            s = i?.connected.value === !0,
            o = this._cloudAgents.find(d => d.bcId === t)?.status;
          if (this._perAgentState(t)?.pendingCreationQueueState?.isCreating) return this._recordCloudAgentStreamRecoveryOutcome({
            agentId: t,
            reason: e,
            outcome: "skipped",
            durationMs: Date.now() - n,
            hadStream: r,
            wasConnected: s,
            cloudAgentStatus: o,
            hadRecoveryInFlight: !1
          }), i;
          const a = this._perAgentState(t)?.loadedAgent,
            l = a && !a.isDisposed ? a : void 0;
          if (l ? l.connected.value : s) return this._recordCloudAgentStreamRecoveryOutcome({
            agentId: t,
            reason: e,
            outcome: "already_connected",
            durationMs: Date.now() - n,
            hadStream: r,
            wasConnected: s,
            cloudAgentStatus: o,
            hadRecoveryInFlight: !1
          }), i;
          if (!l) return this._recordCloudAgentStreamRecoveryOutcome({
            agentId: t,
            reason: e,
            outcome: a?.isDisposed ? "loaded_agent_disposed" : "no_loaded_agent",
            durationMs: Date.now() - n,
            hadStream: r,
            wasConnected: s,
            cloudAgentStatus: o,
            hadRecoveryInFlight: !1
          }), i;
          if (!FUf[e] && i?.isTerminalParked?.() === !0) return this._recordCloudAgentStreamRecoveryOutcome({
            agentId: t,
            reason: e,
            outcome: "terminal_parked",
            durationMs: Date.now() - n,
            hadStream: r,
            wasConnected: s,
            cloudAgentStatus: o,
            hadRecoveryInFlight: !1
          }), i;
          const c = l.streamRecoveryInFlight !== void 0,
            u = await l.recoverStreamIfNeeded({
              reason: e,
              cloudAgentStatus: o
            });
          return this._recordCloudAgentStreamRecoveryOutcome({
            agentId: t,
            reason: e,
            outcome: u?.connected.value === !0 ? "recovered" : "unavailable",
            durationMs: Date.now() - n,
            hadStream: r,
            wasConnected: s,
            cloudAgentStatus: o,
            hadRecoveryInFlight: c
          }), u;
        }
        _recordCloudAgentStreamRecoveryOutcome(t) {
          const e = {
            reason: t.reason,
            outcome: t.outcome,
            cloudAgentStatus: t.cloudAgentStatus === void 0 ? "unknown" : String(t.cloudAgentStatus),
            hadStream: String(t.hadStream),
            wasConnected: String(t.wasConnected),
            hadRecoveryInFlight: String(t.hadRecoveryInFlight)
          };
          this.metricsService.increment({
            stat: "cloud_agent.stream_recovery",
            tags: e
          }), this.metricsService.distribution({
            stat: "cloud_agent.stream_recovery.duration_ms",
            value: t.durationMs,
            tags: e
          });
          const n = {
            agentId: t.agentId,
            reason: t.reason,
            outcome: t.outcome,
            durationMs: t.durationMs,
            hadStream: t.hadStream,
            wasConnected: t.wasConnected,
            cloudAgentStatus: t.cloudAgentStatus,
            hadRecoveryInFlight: t.hadRecoveryInFlight
          };
          if (t.outcome === "unavailable") {
            this.structuredLogService.debug("cloud_agents", "CloudAgentRepository: cloud agent stream recovery outcome", n);
            return;
          }
        }
        _appendSubmitErrorBubble(t, e, n) {
          const i = this._perAgentState(t),
            r = i?.loadedAgent?.composerDataHandle;
          if (n.optimisticHumanBubbleId && (r ? this._rollbackOptimisticSubmitBubbles(r, n.optimisticHumanBubbleId, t) : this._untrackPendingClientFollowupBubble(t, n.optimisticHumanBubbleId)), !i || !r) {
            this.structuredLogService.warn("cloud_agents", "CloudAgentRepository: Failed to append submit error bubble because composer handle is unavailable", {
              agentId: t
            });
            return;
          }
          const s = (i.pendingClientFollowupBubbleIds?.size ?? 0) > 0;
          s || this._rollbackOptimisticBackgroundComposerStatusTransition?.(t, n.optimisticStatusTransition);
          const o = !s && !HKt({
              legacyStatus: this._getCloudAgentStatus(t),
              workflowStatus: i.loadedAgent?.backgroundComposerData?.workflowStatus
            }),
            a = xi(),
            l = this._buildSubmitErrorDetails(e, a),
            c = this._cloudAgents.find(u => u.bcId === t);
          this.structuredLogService.error("cloud_agents", "CloudAgentRepository: submit message failed", void 0, {
            ...jbl(e),
            agentId: t,
            requestId: a,
            connectErrorCode: l?.connectCode ?? (e instanceof Ts ? e.code : void 0),
            errorType: l?.error?.error,
            repoUrl: c?.repoUrl,
            cloudAgentStatus: c?.status,
            composerId: r?.composerId
          }), this._restoreSubmittedStateToComposerHandle(r, n, l, o);
        }
        _restoreSubmittedStateToComposerHandle(t, e, n, i) {
          if (e.shouldRestoreSubmittedInput !== !1) {
            if (e.submittedText !== void 0 || e.submittedRichText !== void 0) {
              const r = e.submittedText ?? "";
              t.setData("text", r), t.setData("richText", e.submittedRichText ?? r);
            }
            t.setData("context", SS(e.submittedContext));
          }
          t.setData("submitErrorDetails", n), i && (t.setData("status", "completed"), t.setData("generatingBubbleIds", []), t.setData("chatGenerationUUID", void 0));
        }
        _buildSubmitErrorDetails(t, e = xi()) {
          const n = t instanceof Ts ? vL(t) : void 0,
            i = n?.details?.detail ?? (t instanceof Error ? t.message : void 0),
            r = [t instanceof Ts ? t.rawMessage ?? t.message : t instanceof Error ? t.message : "Cloud agent submit failed", t instanceof Error ? t.stack : void 0].filter(Boolean).join(`
`),
            s = t instanceof Ts && t.code === tr.InvalidArgument && (t.rawMessage.includes("without a message") || t.message.includes("without a message"));
          return {
            requestId: e,
            error: n,
            title: n?.details?.title,
            message: i,
            stackTrace: r,
            isRetryable: s ? !1 : n?.details?.isRetryable,
            connectCode: t instanceof Ts ? t.code : void 0
          };
        }
        _buildSubmitErrorDetailsFromUserFacingErrorDetails(t) {
          const e = t?.errorMessage?.trim();
          if (!e) return;
          const n = t?.errorCode ? `Cloud agent error code: ${t.errorCode}` : void 0;
          return {
            requestId: "",
            error: t?.errorDetails,
            title: t?.errorDetails?.details?.title,
            message: e,
            stackTrace: n,
            isRetryable: t?.errorDetails?.details?.isRetryable ?? !1
          };
        }
        _applyCloudAgentStreamErrorToHandle(t, e, n) {
          if (n?.kind === "terminal" && this._perAgentState(t)?.optimisticStatusTransition) return;
          const i = e.data.cloudAgentStreamError;
          if (!Jh(i, n) && (Am(() => {
            i !== void 0 && n !== void 0 && e.setData("cloudAgentStreamError", void 0), e.setData("cloudAgentStreamError", n);
          }), n?.kind === "terminal" && n.errorDetails !== void 0 && e.data.submitErrorDetails === void 0)) {
            const r = this._buildSubmitErrorDetailsFromUserFacingErrorDetails({
              errorMessage: n.errorMessage,
              errorCode: n.errorCode,
              errorDetails: n.errorDetails
            });
            r !== void 0 && e.setData("submitErrorDetails", {
              ...r,
              resumeOnRetry: r.isRetryable === !0,
              origin: "runFailure"
            });
          }
        }
        _clearCloudAgentErrorStateForNewTurn(t, e) {
          const n = t?.data.cloudAgentStreamError,
            i = e?.clearUserFacingErrorDetailsWithRestore?.();
          return i === void 0 && e?.clearUserFacingErrorDetails(), e?.clearStreamError(), t !== void 0 && (t.setData("submitErrorDetails", void 0), t.data.cloudAgentStreamError !== void 0 && t.setData("cloudAgentStreamError", void 0)), {
            restoreTerminalErrorAfterFailedSubmit: () => {
              i?.(), !(n?.kind !== "terminal" || t === void 0) && t.data.cloudAgentStreamError === void 0 && t.setData("cloudAgentStreamError", n);
            }
          };
        }
        dismissCloudAgentError(t) {
          const e = this._perAgentState(t)?.loadedAgent?.composerDataHandle,
            n = this._backend.activeStreams.get(t);
          this._clearCloudAgentErrorStateForNewTurn(e, n);
        }
        async resumeCloudAgentFromTerminalError(t) {
          const e = this._getCloudAgentStatus(t);
          fPi(e);
          const n = this._perAgentState(t)?.loadedAgent?.composerDataHandle,
            i = this._backend.activeStreams.get(t),
            r = n?.data.submitErrorDetails,
            {
              restoreTerminalErrorAfterFailedSubmit: s
            } = this._clearCloudAgentErrorStateForNewTurn(n, i);
          let o = !1;
          const a = n?.data.status;
          let l;
          try {
            await this._unarchiveKnownArchivedAgentBeforeFollowup(t), l = this._maybeBeginOptimisticSubmitStatusTransition(t), bMe(n, !1), n !== void 0 && n.data.status !== "generating" && (n.setData("status", "generating"), o = !0);
            const c = xi(),
              u = xi();
            await this.aiService.backgroundComposerSyncClient.addAsyncFollowupBackgroundComposer(new Eqe({
              bcId: t,
              synchronous: !0,
              followupConversationAction: new FI({
                action: {
                  case: "resumeAction",
                  value: new nvn({})
                }
              }),
              followupSource: Ll.GLASS,
              followupId: c
            }), {
              headers: {
                ...bh(u),
                ...Vat(!0)
              }
            }), this._recoverLoadedAgentStreamIfNeeded(t, "submit");
          } catch (c) {
            throw this._rollbackOptimisticBackgroundComposerStatusTransition(t, l), s(), r !== void 0 && n?.data.submitErrorDetails === void 0 && n?.setData("submitErrorDetails", r), o && n !== void 0 && n.data.status === "generating" && a !== void 0 && a !== "generating" && n.setData("status", a), c;
          }
        }
        async _restoreFirstMessageToEmptyStateDraft(t, e, n, i, r) {
          const o = this.composerDataService.getHandleIfLoaded(t) ?? (await this.composerDataService.getComposerHandleById(t));
          if (!o) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to restore draft for first-message submit error", {
              draftId: t
            });
            return;
          }
          IPf(o, {
            text: e,
            richText: n,
            context: i,
            errorDetails: r
          });
        }
        _releaseCloudAgentStorage(t) {
          this.cloudAgentStorageService.releaseCloudAgent(t).catch(e => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to release cloud agent storage", {
              agentId: t,
              error: e instanceof Error ? e : void 0
            });
          });
        }
        _removeAgentsFromRepository(t) {
          const e = new Set(t.filter(i => i !== ""));
          if (e.size === 0) return;
          for (const i of e) {
            this._nonDurableOptimisticAgentIds.delete(i), this._onDemandDisplayedCloudAgentIds.delete(i), this._removeLoadableSubagentRegistration(i), this.videoAnnotationService.releaseAgent(i), this.cloudAgentVoiceCallsService.releaseAgent(i), this.artifactCacheService.releaseAgent(i), this.cursorServerUrlWarmupService.releaseAgent(i), this.cloudWorkspaceFileSearch.releaseAgent(i), this._releaseCloudAgentStorage(i), this._dropQueueEditLease(i);
            const r = this._perAgentState(i);
            delete r?.optimisticStatusTransition, delete r?.restoreFirstMessageAfterCreated, delete r?.migratedPlanContentByPlanId, this._deletePersistedMigratedPlanContentForAgent(i), this._cloudAgentCacheService.deletePendingKickoffPrompt(i), W0l(r?.pendingCreationQueueState), this._clearPendingCreationState(i);
            const s = r?.loadedAgent;
            if (s) {
              s.forceDispose(), this._backend.deleteStream(i);
              continue;
            }
            r?.optimisticWorkspaceReference?.dispose(), delete r?.optimisticWorkspaceReference, this._clearForceSubmitStreamGate(i), this._backend.deleteStream(i);
          }
          const n = this._cloudAgents.filter(i => !e.has(i.bcId));
          n.length !== this._cloudAgents.length && (this._cloudAgents = n, this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), this._resyncCloudAgentListPollTimer?.());
        }
        _retagSteerFallbackToFollowup(t, e) {
          const n = this._perAgentState(t),
            i = n?.optimisticSteerBubbleIds;
          i !== void 0 && (i.delete(e.bubbleId), i.delete(e.followupId), i.size === 0 && n !== void 0 && delete n.optimisticSteerBubbleIds);
          const r = {
            bcId: t,
            bubbleId: e.bubbleId,
            followupId: e.followupId,
            fallbackReason: e.fallbackReason
          };
          if (OWf.has(e.fallbackReason)) {
            this._clearSteerFromFollowupBubble(t, e.bubbleId), this.structuredLogService.info("background_composer", "Direct steer started the next turn; kept as its prompt", r);
            return;
          }
          const s = n?.loadedAgent?.composerDataHandle,
            o = s?.data.conversationMap[e.bubbleId];
          if (s !== void 0 && o?.type === qr.HUMAN && o.isOptimistic === !0) {
            const a = s.data.queueItems ?? [];
            Am(() => {
              s.setData("conversationMap", e.bubbleId, void 0), s.setData("fullConversationHeadersOnly", s.data.fullConversationHeadersOnly.filter(l => l.bubbleId !== e.bubbleId)), a.some(l => l.id === e.queueItem.id) || u4e(s, n, [...a, e.queueItem]);
            }), n !== void 0 && (n.unlistedSteerFallbackRowsAddedAtMs ??= new Map(), n.unlistedSteerFallbackRowsAddedAtMs.set(e.queueItem.id, Date.now()));
          }
          this._untrackPendingClientFollowupBubble(t, e.bubbleId), this.structuredLogService.info("background_composer", "Direct steer degraded to queued follow-up; retagged to queue tray", r);
        }
        _clearSteerFromFollowupBubble(t, e) {
          const n = this._perAgentState(t),
            i = n?.pendingClientFollowupBubbles,
            r = i?.get(e);
          i !== void 0 && r?.isSteer === !0 && i.set(e, {
            ...r,
            isSteer: void 0
          });
          const s = n?.loadedAgent?.composerDataHandle,
            o = s?.data.conversationMap[e];
          if (s === void 0 || o?.type !== qr.HUMAN || o.isSteer !== !0) return;
          const a = s.data.fullConversationHeadersOnly.findIndex(u => u.bubbleId === e),
            l = {
              ...o,
              isSteer: void 0
            },
            c = _R(l);
          Am(() => {
            s.setData("conversationMap", e, "isSteer", void 0), a >= 0 && s.setData("fullConversationHeadersOnly", uJ(a, c));
          });
        }
        _rollbackOptimisticSubmitBubbles(t, e, n) {
          const i = t.data.fullConversationHeadersOnly,
            r = t.data.conversationMap,
            s = i.findIndex(h => h.bubbleId === e);
          if (s === -1) {
            n !== void 0 && this._untrackPendingClientFollowupBubble(n, e);
            return;
          }
          const o = r[e];
          if (o?.type !== qr.HUMAN || o.isOptimistic !== !0) return;
          n !== void 0 && this._untrackPendingClientFollowupBubble(n, e);
          const a = [e],
            l = i[s + 1],
            c = l ? r[l.bubbleId] : void 0;
          l && c?.type === qr.AI && a.push(l.bubbleId);
          const u = new Set(a),
            d = i.filter(h => !u.has(h.bubbleId));
          Am(() => {
            for (const h of a) t.setData("conversationMap", h, void 0);
            t.setData("fullConversationHeadersOnly", d);
          });
        }
        async archiveCloudAgentsInScope(t) {
          const e = await this.aiService.backgroundComposerSyncClient.archiveRepoBackgroundComposers(new oKa({
            repoUrls: [...t.repoUrls],
            source: Ll.GLASS,
            environmentScope: t.environmentScope,
            includeSources: [...t.includeSources]
          }), {
            headers: bh(xi()),
            signal: AbortSignal.timeout(lwl),
            timeoutMs: lwl
          });
          return this.refresh().catch(n => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh after scoped bulk archive", {
              error: n instanceof Error ? n : void 0
            });
          }), e.archivedBcIds;
        }
        async archiveAgent(t, e) {
          const n = this._perAgentState(t)?.pendingCreationQueueState?.isCreating === !0,
            i = n ? this._setSideChatDesiredArchived?.(t, !0) : void 0,
            r = this._setPendingArchiveOverride(t, !0);
          let s;
          const o = () => {
            if (r.restore(), n && (i === void 0 ? this._settleSideChatSyncState?.(t) : this._setSideChatSyncState?.(t, i)), s === !1) try {
              this._setCloudAgentArchived(t, s);
            } catch (l) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to rollback optimistic archive state", {
                agentId: t,
                error: l instanceof Error ? l : void 0
              });
            }
            e?.suppressFailureNotification !== !0 && this.notificationService.error("Failed to archive cloud agent session.");
          };
          try {
            s = this._setCloudAgentArchived(t, !0);
          } catch (l) {
            throw o(), l;
          }
          try {
            const l = this._perAgentState(t)?.pendingCreationQueueState;
            W0l(l), this._clearPendingCreationState(t);
            const c = this._perAgentState(t)?.loadedAgent;
            c && c.forceDispose(), await this._backend.deleteComposer(t);
          } catch (l) {
            if (!n) throw o(), l;
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Local cleanup failed after cancelling pending creation", {
              agentId: t,
              error: l instanceof Error ? l : void 0
            });
          }
          if ((await this._runArchiveOperation(t, {
            request: {
              bcId: t,
              ...(e?.closePullRequest !== void 0 ? {
                closePullRequest: e.closePullRequest
              } : {})
            },
            desiredIsArchived: !0,
            onApplied: () => {
              n && this._settleSideChatSyncState?.(t), this._removeLoadableSubagentRegistration(t), this._evictArchivedParentLoadableSubagents?.(t), this.videoAnnotationService.releaseAgent(t), this.cloudAgentVoiceCallsService.releaseAgent(t), this.artifactCacheService.releaseAgent(t), this.cursorServerUrlWarmupService.releaseAgent(t), this.cloudWorkspaceFileSearch.releaseAgent(t), this._releaseCloudAgentStorage(t), this._dropQueueEditLease(t);
            },
            onFailure: l => {
              if (l instanceof Ts && l.code === tr.NotFound) {
                this._pendingArchiveOverrides.delete(t), this._removeAgentsFromRepository([t]);
                return;
              }
              if (n) {
                this._removeAgentsFromRepository([t]);
                return;
              }
              throw o(), l;
            }
          })) !== "superseded") {
            this.removeArchivedPinnedAgentIds([t]);
            try {
              await this.refresh();
            } catch (l) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh after archive", {
                agentId: t,
                error: l instanceof Error ? l : void 0
              });
            }
            e?.cleanupWorktrees !== !1 && this._onDidArchiveAgent.fire({
              agentId: t
            });
          }
        }