_setQueueItemDispatching(e, t, n) {
          const i = this._perAgentState(e)?.loadedAgent;
          if (!i || i.isDisposed) return;
          const r = i.composerDataHandle,
            s = r.data.queueItems ?? [],
            o = s.find(c => c.id === t);
          !o || o.delivery?.kind === "dispatching" === n || r.setData("queueItems", s.map(c => c.id !== t ? c : n ? {
            ...c,
            delivery: NYh
          } : Ear(c)));
        }
        async _promoteQueueItemToSteerForAgentNow(e, t) {
          if (!this._isQueueSteeringAvailableForAgent(e)) return !1;
          const n = this._waitForInFlightQueueAdd(e, t);
          if (n !== void 0) {
            if (!(await n)) return !0;
            if (!this._isQueueSteeringAvailableForAgent(e)) return !1;
          }
          const i = this._perAgentState(e)?.loadedAgent?.composerDataHandle,
            o = (await this.aiService.backgroundComposerSyncClient.injectBackgroundComposerContext(new VOn({
              bcId: e,
              promoteFollowupId: t,
              source: Rc.GLASS
            }))).outcome === OLe.QUEUED;
          return o && (this._markForegroundToolsForAdmittedCloudSteer(i, t), await this._runOptimisticQueueMutation(e, a => {
            const c = a.find(u => u.id === t),
              l = a.filter(u => u.id !== t);
            if (i && c && l.length !== a.length && !i.data.fullConversationHeadersOnly.some(h => h.bubbleId === c.id)) {
              const h = xZ(c.simulatedMsgReason, c.simulatedMessageMetadata, {
                includeEmptyMetadata: !0
              });
              this._appendUserMessageToHandle(i, {
                bubbleId: c.id,
                serverBubbleId: c.id,
                text: c.query,
                richText: c.richText,
                context: c.contextOverride,
                messageFields: {
                  isOptimistic: !0,
                  isSteer: !0,
                  ...(h ?? {}),
                  ...(c.sentByVoiceCall && {
                    sentByVoiceCall: !0
                  }),
                  ...(c.replyTo !== void 0 && {
                    replyTo: c.replyTo
                  })
                },
                agentIdForPendingFollowup: e
              });
              const p = this._ensurePerAgent(e);
              p.optimisticSteerBubbleIds ??= new Set(), p.optimisticSteerBubbleIds.add(c.id);
            }
            return l;
          }, async () => {})), o && setTimeout(() => {
            this._refreshQueueFromServer(e).catch(() => {});
          }, 2500), o;
        }
        _markForegroundToolsForAdmittedCloudSteer(e, t) {
          e !== void 0 && oOh({
            composerDataHandle: e,
            composerDataService: this.composerDataService,
            steerBubbleId: t
          });
        }
        _appendOptimisticQueueInterruptBubble(e, t) {
          const n = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
          if (n === void 0 || n.data.fullConversationHeadersOnly.some(r => r.bubbleId === t.id)) return;
          const i = xZ(t.simulatedMsgReason, t.simulatedMessageMetadata, {
            includeEmptyMetadata: !0
          });
          return this._appendUserMessageToHandle(n, {
            bubbleId: t.id,
            serverBubbleId: t.id,
            text: t.query,
            richText: t.richText,
            context: t.contextOverride,
            messageFields: {
              isOptimistic: !0,
              isPendingInterrupt: !0,
              isDisplayOnly: !0,
              ...(i ?? {}),
              ...(t.sentByVoiceCall && {
                sentByVoiceCall: !0
              }),
              ...(t.replyTo !== void 0 && {
                replyTo: t.replyTo
              })
            },
            agentIdForPendingFollowup: e
          }), t.id;
        }
        async _submitQueueItemNowForAgent(e, t, n) {
          const i = this._perAgentState(e)?.loadedAgent?.composerDataHandle,
            r = i,
            s = PI(i?.data.context ?? zS()),
            o = this._getQueueItemsForAgent(e).find(g => g.id === t);
          let a = n,
            c = !1,
            l,
            u,
            h = !1,
            p;
          try {
            sUn(this._getCloudAgentStatus(e));
          } catch (g) {
            throw a !== void 0 && (r !== void 0 ? this._rollbackOptimisticSubmitBubbles(r, a, e) : this._untrackPendingClientFollowupBubble(e, a)), g;
          }
          o && this._appendPendingCreationSubmitNowItem(e, o);
          try {
            Sye(r, !1), r !== void 0 && r.data.status !== "generating" && (r.setData("status", "generating"), h = !0), p = this._maybeBeginOptimisticSubmitStatusTransition?.(e), u = this._beginOptimisticParkedFollowupTurn?.(e, t), await this._runOptimisticQueueMutation(e, g => {
              const f = g.find(b => b.id === t),
                v = g.filter(b => b.id !== t);
              if (f && v.length !== g.length) {
                const b = this._backend.activeStreams.get(e);
                l = this._clearCloudAgentErrorStateForNewTurn(r, b).restoreTerminalErrorAfterFailedSubmit, b && this._activateForceSubmitStreamGate(e, f.id), r && (a ??= this._appendOptimisticQueueInterruptBubble(e, f)), b && r && !f.preservesDraft && (r.setData("context", zS()), c = !0);
              }
              return v;
            }, async () => {
              const f = await this.aiService.backgroundComposerSyncClient.submitPendingFollowupNow(new Zqi({
                bcId: e,
                followupId: t
              }));
              await this._assertQueueMutationSuccess("submit_now", e, f);
            });
          } catch (g) {
            if (this._clearForceSubmitStreamGate(e), this._clearPendingCloudInterrupt?.(e), await this._tryRefreshQueueAfterNotFound("submit_now", e, t, g)) {
              this._restoreStaleSubmitNowOptimisticState(e, {
                submittedContext: s,
                optimisticHumanBubbleId: a,
                optimisticStatusTransition: p,
                didClearComposerContext: c
              }, h, t);
              return;
            }
            throw u?.(), l?.(), this._appendSubmitErrorBubble(e, g, {
              submittedText: o?.query,
              submittedRichText: o?.richText,
              submittedContext: s,
              optimisticHumanBubbleId: a,
              optimisticStatusTransition: p,
              shouldRestoreSubmittedInput: o?.preservesDraft !== !0
            }), g;
          }
        }
        _restoreStaleSubmitNowOptimisticState(e, t, n, i) {
          n || this._rollbackOptimisticBackgroundComposerStatusTransition?.(e, t.optimisticStatusTransition);
          const r = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
          if (!r) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to restore stale submit-now optimistic state because composer handle is unavailable", {
              agentId: e
            }), this._recordSubmitNowDisappeared(e, i, "handle_unavailable");
            return;
          }
          let s = !1;
          if (t.optimisticHumanBubbleId) {
            const c = t.optimisticHumanBubbleId,
              l = r.data.conversationMap[c],
              u = l?.type === kr.HUMAN && l.isOptimistic === !0;
            this._rollbackOptimisticSubmitBubbles(r, c, e);
            const h = r.data.conversationMap[c];
            s = u && h?.type !== kr.HUMAN;
          }
          t.didClearComposerContext && r.setData("context", PI(t.submittedContext)), r.setData("submitErrorDetails", void 0);
          const o = wKh(r.data, i),
            a = (r.data.queueItems ?? []).some(c => c.id === i);
          if (o || a) {
            this._recordSubmitNowNotFoundStillVisible(e, i);
            return;
          }
          this._recordSubmitNowDisappeared(e, i, s ? "bubble_deleted" : "never_painted");
        }
        _submitNowGapAgentKindFor(e) {
          const t = this._cloudAgents?.find(i => i.bcId === e),
            n = this._loadableSubagents?.get(e);
          return x8_(t ?? n);
        }
        _runSubmitNowGapInstrumentation(e) {
          try {
            e();
          } catch (t) {
            try {
              this.structuredLogService?.warn?.("background_composer", "CloudAgentRepository: submit-now disappearance instrumentation failed", {
                error: t instanceof Error ? t : void 0
              });
            } catch {}
          }
        }
        _recordSubmitNowDisappeared(e, t, n) {
          this._runSubmitNowGapInstrumentation(() => {
            const i = this._perAgentState(e),
              r = Date.now(),
              s = CKh(i),
              o = this._submitNowGapAgentKindFor(e);
            i && (i.openSubmitNowGaps ??= new Map(), i.openSubmitNowGaps.set(t, {
              followupId: t,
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
              agentId: e,
              followupId: t,
              reason: n,
              trigger: s,
              agentKind: o,
              disappearedAtMs: r
            });
          });
        }
        _recordSubmitNowNotFoundStillVisible(e, t) {
          this._runSubmitNowGapInstrumentation(() => {
            const n = CKh(this._perAgentState(e)),
              i = this._submitNowGapAgentKindFor(e);
            this.metricsService?.increment?.({
              stat: "glass.cloud_agent.submit_now_not_found_still_visible",
              tags: {
                agent_kind: i,
                trigger: n
              }
            }), this.structuredLogService?.warn?.("background_composer", "CloudAgentRepository: submit-now not-found but message still visible", {
              agentId: e,
              followupId: t,
              trigger: n,
              agentKind: i
            });
          });
        }
        _closeSubmitNowGap(e, t, n) {
          const i = this._perAgentState(e),
            r = i?.openSubmitNowGaps?.get(t);
          if (!i || !r) return;
          i.openSubmitNowGaps?.delete(t), i.openSubmitNowGaps?.size === 0 && delete i.openSubmitNowGaps;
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
            agentId: e,
            followupId: t,
            how: n,
            missingMs: s,
            disappearedAtMs: r.disappearedAtMs
          });
        }
        _closeShownSubmitNowGaps(e, t, n) {
          this._runSubmitNowGapInstrumentation(() => {
            const i = this._perAgentState(e)?.openSubmitNowGaps;
            if (!(!i || i.size === 0)) for (const r of [...i.keys()]) wKh(t, r) && this._closeSubmitNowGap(e, r, n);
          });
        }
        _closeListedSubmitNowGaps(e, t) {
          this._runSubmitNowGapInstrumentation(() => {
            const n = this._perAgentState(e)?.openSubmitNowGaps;
            if (!n || n.size === 0) return;
            const i = new Set(t.map(r => r.id));
            for (const r of [...n.keys()]) i.has(r) && this._closeSubmitNowGap(e, r, "relisted");
          });
        }
        _noteSubmitNowGapsStillMissing(e, t) {
          this._runSubmitNowGapInstrumentation(() => {
            const n = this._perAgentState(e),
              i = n?.openSubmitNowGaps;
            if (!n || !i || i.size === 0) return;
            const r = Date.now();
            for (const s of [...i.values()]) {
              if (t === "turn_ended" && s.turnEndedSeen) continue;
              t === "turn_ended" && (s.turnEndedSeen = !0);
              const o = Math.max(0, r - s.disappearedAtMs);
              this.metricsService?.increment?.({
                stat: "glass.cloud_agent.message_still_missing",
                tags: {
                  at: t
                }
              }), this.metricsService?.distribution?.({
                stat: "glass.cloud_agent.message_still_missing.missing_ms",
                value: o,
                tags: {
                  at: t
                }
              }), this.structuredLogService?.warn?.("background_composer", "CloudAgentRepository: submit-now message still missing", {
                agentId: e,
                followupId: s.followupId,
                at: t,
                missingMs: o,
                turnEndedSeen: s.turnEndedSeen,
                disappearedAtMs: s.disappearedAtMs
              }), t === "session_ended" && i.delete(s.followupId);
            }
            t === "session_ended" && delete n.openSubmitNowGaps;
          });
        }
        async _unarchiveKnownArchivedAgentBeforeFollowup(e) {
          const t = this._archiveOperationChains.get(e);
          t !== void 0 && (await t), this._findKnownCloudAgent(e)?.isArchived === !0 && (await this.unarchiveAgent(e));
        }
        async _submitMessageForAgent(e, t, n) {
          const i = this._perAgentState(e)?.loadedAgent?.composerDataHandle,
            r = PI(n?.context ?? i?.data.context ?? zS()),
            s = f3o(this.experimentService, n),
            o = {
              ...n,
              context: r
            },
            a = this._backend.activeStreams.get(e);
          let c;
          try {
            if (s !== void 0 && IKh({
              agentState: this._perAgentState(e),
              resubmitFromMessageId: s
            }), n?.modelConfig) {
              const l = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
              l && this.modelConfigService.setModelConfigForComposer(l, n.modelConfig, "background-composer");
            }
            c = this._clearCloudAgentErrorStateForNewTurn(i, a).restoreTerminalErrorAfterFailedSubmit, await this._unarchiveKnownArchivedAgentBeforeFollowup(e), await this._submitMessage(e, t, a, o);
          } catch (l) {
            c?.();
            const u = l instanceof IYt ? l.originalError : l,
              h = l instanceof IYt ? l.optimisticHumanBubbleId : void 0,
              p = !n?._internalPreserveDraft && (l instanceof IYt ? l.shouldRestoreSubmittedInput : s === void 0);
            throw this._appendSubmitErrorBubble(e, u, {
              submittedText: t,
              submittedRichText: n?.richText,
              submittedContext: r,
              optimisticHumanBubbleId: h,
              optimisticStatusTransition: l instanceof IYt ? l.optimisticStatusTransition : void 0,
              shouldRestoreSubmittedInput: p
            }), l;
          }
        }
        async _recoverLoadedAgentStreamIfNeeded(e, t) {
          const n = Date.now(),
            i = this._backend.activeStreams.get(e),
            r = i !== void 0,
            s = i?.connected.value === !0,
            o = this._cloudAgents.find(h => h.bcId === e)?.status;
          if (this._perAgentState(e)?.pendingCreationQueueState?.isCreating) return this._recordCloudAgentStreamRecoveryOutcome({
            agentId: e,
            reason: t,
            outcome: "skipped",
            durationMs: Date.now() - n,
            hadStream: r,
            wasConnected: s,
            cloudAgentStatus: o,
            hadRecoveryInFlight: !1
          }), i;
          const a = this._perAgentState(e)?.loadedAgent,
            c = a && !a.isDisposed ? a : void 0;
          if (c ? c.connected.value : s) return this._recordCloudAgentStreamRecoveryOutcome({
            agentId: e,
            reason: t,
            outcome: "already_connected",
            durationMs: Date.now() - n,
            hadStream: r,
            wasConnected: s,
            cloudAgentStatus: o,
            hadRecoveryInFlight: !1
          }), i;
          if (!c) return this._recordCloudAgentStreamRecoveryOutcome({
            agentId: e,
            reason: t,
            outcome: a?.isDisposed ? "loaded_agent_disposed" : "no_loaded_agent",
            durationMs: Date.now() - n,
            hadStream: r,
            wasConnected: s,
            cloudAgentStatus: o,
            hadRecoveryInFlight: !1
          }), i;
          if (!VVh[t] && i?.isTerminalParked?.() === !0) return this._recordCloudAgentStreamRecoveryOutcome({
            agentId: e,
            reason: t,
            outcome: "terminal_parked",
            durationMs: Date.now() - n,
            hadStream: r,
            wasConnected: s,
            cloudAgentStatus: o,
            hadRecoveryInFlight: !1
          }), i;
          const l = c.streamRecoveryInFlight !== void 0,
            u = await c.recoverStreamIfNeeded({
              reason: t,
              cloudAgentStatus: o
            });
          return this._recordCloudAgentStreamRecoveryOutcome({
            agentId: e,
            reason: t,
            outcome: u?.connected.value === !0 ? "recovered" : "unavailable",
            durationMs: Date.now() - n,
            hadStream: r,
            wasConnected: s,
            cloudAgentStatus: o,
            hadRecoveryInFlight: l
          }), u;
        }
        _recordCloudAgentStreamRecoveryOutcome(e) {
          const t = {
            reason: e.reason,
            outcome: e.outcome,
            cloudAgentStatus: e.cloudAgentStatus === void 0 ? "unknown" : String(e.cloudAgentStatus),
            hadStream: String(e.hadStream),
            wasConnected: String(e.wasConnected),
            hadRecoveryInFlight: String(e.hadRecoveryInFlight)
          };
          this.metricsService.increment({
            stat: "cloud_agent.stream_recovery",
            tags: t
          }), this.metricsService.distribution({
            stat: "cloud_agent.stream_recovery.duration_ms",
            value: e.durationMs,
            tags: t
          });
          const n = {
            agentId: e.agentId,
            reason: e.reason,
            outcome: e.outcome,
            durationMs: e.durationMs,
            hadStream: e.hadStream,
            wasConnected: e.wasConnected,
            cloudAgentStatus: e.cloudAgentStatus,
            hadRecoveryInFlight: e.hadRecoveryInFlight
          };
          if (e.outcome === "unavailable") {
            this.structuredLogService.debug("cloud_agents", "CloudAgentRepository: cloud agent stream recovery outcome", n);
            return;
          }
        }
        _appendSubmitErrorBubble(e, t, n) {
          const i = this._perAgentState(e),
            r = i?.loadedAgent?.composerDataHandle;
          if (n.optimisticHumanBubbleId && (r ? this._rollbackOptimisticSubmitBubbles(r, n.optimisticHumanBubbleId, e) : this._untrackPendingClientFollowupBubble(e, n.optimisticHumanBubbleId)), !i || !r) {
            this.structuredLogService.warn("cloud_agents", "CloudAgentRepository: Failed to append submit error bubble because composer handle is unavailable", {
              agentId: e
            });
            return;
          }
          const s = (i.pendingClientFollowupBubbleIds?.size ?? 0) > 0;
          s || this._rollbackOptimisticBackgroundComposerStatusTransition?.(e, n.optimisticStatusTransition);
          const o = !s && !nKt({
              legacyStatus: this._getCloudAgentStatus(e),
              workflowStatus: i.loadedAgent?.backgroundComposerData?.workflowStatus
            }),
            a = zn(),
            c = this._buildSubmitErrorDetails(t, a),
            l = this._cloudAgents.find(u => u.bcId === e);
          this.structuredLogService.error("cloud_agents", "CloudAgentRepository: submit message failed", void 0, {
            ...FLo(t),
            agentId: e,
            requestId: a,
            connectErrorCode: c?.connectCode ?? (t instanceof Wo ? t.code : void 0),
            errorType: c?.error?.error,
            repoUrl: l?.repoUrl,
            cloudAgentStatus: l?.status,
            composerId: r?.composerId
          }), this._restoreSubmittedStateToComposerHandle(r, n, c, o);
        }
        _restoreSubmittedStateToComposerHandle(e, t, n, i) {
          if (t.shouldRestoreSubmittedInput !== !1) {
            if (t.submittedText !== void 0 || t.submittedRichText !== void 0) {
              const r = t.submittedText ?? "";
              e.setData("text", r), e.setData("richText", t.submittedRichText ?? r);
            }
            e.setData("context", PI(t.submittedContext));
          }
          e.setData("submitErrorDetails", n), i && (e.setData("status", "completed"), e.setData("generatingBubbleIds", []), e.setData("chatGenerationUUID", void 0));
        }
        _buildSubmitErrorDetails(e, t = zn()) {
          const n = e instanceof Wo ? sP(e) : void 0,
            i = n?.details?.detail ?? (e instanceof Error ? e.message : void 0),
            r = [e instanceof Wo ? e.rawMessage ?? e.message : e instanceof Error ? e.message : "Cloud agent submit failed", e instanceof Error ? e.stack : void 0].filter(Boolean).join(`
`),
            s = e instanceof Wo && e.code === ps.InvalidArgument && (e.rawMessage.includes("without a message") || e.message.includes("without a message"));
          return {
            requestId: t,
            error: n,
            title: n?.details?.title,
            message: i,
            stackTrace: r,
            isRetryable: s ? !1 : n?.details?.isRetryable,
            connectCode: e instanceof Wo ? e.code : void 0
          };
        }
        _buildSubmitErrorDetailsFromUserFacingErrorDetails(e) {
          const t = e?.errorMessage?.trim();
          if (!t) return;
          const n = e?.errorCode ? `Cloud agent error code: ${e.errorCode}` : void 0;
          return {
            requestId: "",
            error: e?.errorDetails,
            title: e?.errorDetails?.details?.title,
            message: t,
            stackTrace: n,
            isRetryable: e?.errorDetails?.details?.isRetryable ?? !1
          };
        }
        _applyCloudAgentStreamErrorToHandle(e, t, n) {
          if (n?.kind === "terminal" && this._perAgentState(e)?.optimisticStatusTransition) return;
          const i = t.data.cloudAgentStreamError;
          if (!Wd(i, n) && (bh(() => {
            i !== void 0 && n !== void 0 && t.setData("cloudAgentStreamError", void 0), t.setData("cloudAgentStreamError", n);
          }), n?.kind === "terminal" && n.errorDetails !== void 0 && t.data.submitErrorDetails === void 0)) {
            const r = this._buildSubmitErrorDetailsFromUserFacingErrorDetails({
              errorMessage: n.errorMessage,
              errorCode: n.errorCode,
              errorDetails: n.errorDetails
            });
            r !== void 0 && t.setData("submitErrorDetails", {
              ...r,
              resumeOnRetry: r.isRetryable === !0,
              origin: "runFailure"
            });
          }
        }
        _clearCloudAgentErrorStateForNewTurn(e, t) {
          const n = e?.data.cloudAgentStreamError,
            i = t?.clearUserFacingErrorDetailsWithRestore?.();
          return i === void 0 && t?.clearUserFacingErrorDetails(), t?.clearStreamError(), e !== void 0 && (e.setData("submitErrorDetails", void 0), e.data.cloudAgentStreamError !== void 0 && e.setData("cloudAgentStreamError", void 0)), {
            restoreTerminalErrorAfterFailedSubmit: () => {
              i?.(), !(n?.kind !== "terminal" || e === void 0) && e.data.cloudAgentStreamError === void 0 && e.setData("cloudAgentStreamError", n);
            }
          };
        }
        dismissCloudAgentError(e) {
          const t = this._perAgentState(e)?.loadedAgent?.composerDataHandle,
            n = this._backend.activeStreams.get(e);
          this._clearCloudAgentErrorStateForNewTurn(t, n);
        }
        async resumeCloudAgentFromTerminalError(e) {
          const t = this._getCloudAgentStatus(e);
          sUn(t);
          const n = this._perAgentState(e)?.loadedAgent?.composerDataHandle,
            i = this._backend.activeStreams.get(e),
            r = n?.data.submitErrorDetails,
            {
              restoreTerminalErrorAfterFailedSubmit: s
            } = this._clearCloudAgentErrorStateForNewTurn(n, i);
          let o = !1;
          const a = n?.data.status;
          let c;
          try {
            await this._unarchiveKnownArchivedAgentBeforeFollowup(e), c = this._maybeBeginOptimisticSubmitStatusTransition(e), Sye(n, !1), n !== void 0 && n.data.status !== "generating" && (n.setData("status", "generating"), o = !0);
            const l = zn(),
              u = zn();
            await this.aiService.backgroundComposerSyncClient.addAsyncFollowupBackgroundComposer(new NLe({
              bcId: e,
              synchronous: !0,
              followupConversationAction: new T1({
                action: {
                  case: "resumeAction",
                  value: new NGt({})
                }
              }),
              followupSource: Rc.GLASS,
              followupId: l
            }), {
              headers: {
                ...od(u),
                ...git(!0)
              }
            }), this._recoverLoadedAgentStreamIfNeeded(e, "submit");
          } catch (l) {
            throw this._rollbackOptimisticBackgroundComposerStatusTransition(e, c), s(), r !== void 0 && n?.data.submitErrorDetails === void 0 && n?.setData("submitErrorDetails", r), o && n !== void 0 && n.data.status === "generating" && a !== void 0 && a !== "generating" && n.setData("status", a), l;
          }
        }
        async _restoreFirstMessageToEmptyStateDraft(e, t, n, i, r) {
          const o = this.composerDataService.getHandleIfLoaded(e) ?? (await this.composerDataService.getComposerHandleById(e));
          if (!o) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to restore draft for first-message submit error", {
              draftId: e
            });
            return;
          }
          WM_(o, {
            text: t,
            richText: n,
            context: i,
            errorDetails: r
          });
        }
        _releaseCloudAgentStorage(e) {
          this.cloudAgentStorageService.releaseCloudAgent(e).catch(t => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to release cloud agent storage", {
              agentId: e,
              error: t instanceof Error ? t : void 0
            });
          });
        }
        _removeAgentsFromRepository(e) {
          const t = new Set(e.filter(i => i !== ""));
          if (t.size === 0) return;
          for (const i of t) {
            this._nonDurableOptimisticAgentIds.delete(i), this._onDemandDisplayedCloudAgentIds.delete(i), this._removeLoadableSubagentRegistration(i), this.videoAnnotationService.releaseAgent(i), this.cloudAgentVoiceCallsService.releaseAgent(i), this.artifactCacheService.releaseAgent(i), this.cursorServerUrlWarmupService.releaseAgent(i), this.cloudWorkspaceFileSearch.releaseAgent(i), this._releaseCloudAgentStorage(i), this._dropQueueEditLease(i);
            const r = this._perAgentState(i);
            delete r?.optimisticStatusTransition, delete r?.restoreFirstMessageAfterCreated, delete r?.migratedPlanContentByPlanId, this._deletePersistedMigratedPlanContentForAgent(i), this._cloudAgentCacheService.deletePendingKickoffPrompt(i), d3o(r?.pendingCreationQueueState), this._clearPendingCreationState(i);
            const s = r?.loadedAgent;
            if (s) {
              s.forceDispose(), this._backend.deleteStream(i);
              continue;
            }
            r?.optimisticWorkspaceReference?.dispose(), delete r?.optimisticWorkspaceReference, this._clearForceSubmitStreamGate(i), this._backend.deleteStream(i);
          }
          const n = this._cloudAgents.filter(i => !t.has(i.bcId));
          n.length !== this._cloudAgents.length && (this._cloudAgents = n, this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), this._resyncCloudAgentListPollTimer?.());
        }
        _retagSteerFallbackToFollowup(e, t) {
          const n = this._perAgentState(e),
            i = n?.optimisticSteerBubbleIds;
          i !== void 0 && (i.delete(t.bubbleId), i.delete(t.followupId), i.size === 0 && n !== void 0 && delete n.optimisticSteerBubbleIds);
          const r = {
            bcId: e,
            bubbleId: t.bubbleId,
            followupId: t.followupId,
            fallbackReason: t.fallbackReason
          };
          if (FYh.has(t.fallbackReason)) {
            this._clearSteerFromFollowupBubble(e, t.bubbleId), this.structuredLogService.info("background_composer", "Direct steer started the next turn; kept as its prompt", r);
            return;
          }
          const s = n?.loadedAgent?.composerDataHandle,
            o = s?.data.conversationMap[t.bubbleId];
          if (s !== void 0 && o?.type === kr.HUMAN && o.isOptimistic === !0) {
            const a = s.data.queueItems ?? [];
            bh(() => {
              s.setData("conversationMap", t.bubbleId, void 0), s.setData("fullConversationHeadersOnly", s.data.fullConversationHeadersOnly.filter(c => c.bubbleId !== t.bubbleId)), a.some(c => c.id === t.queueItem.id) || qTe(s, n, [...a, t.queueItem]);
            }), n !== void 0 && (n.unlistedSteerFallbackRowsAddedAtMs ??= new Map(), n.unlistedSteerFallbackRowsAddedAtMs.set(t.queueItem.id, Date.now()));
          }
          this._untrackPendingClientFollowupBubble(e, t.bubbleId), this.structuredLogService.info("background_composer", "Direct steer degraded to queued follow-up; retagged to queue tray", r);
        }
        _clearSteerFromFollowupBubble(e, t) {
          const n = this._perAgentState(e),
            i = n?.pendingClientFollowupBubbles,
            r = i?.get(t);
          i !== void 0 && r?.isSteer === !0 && i.set(t, {
            ...r,
            isSteer: void 0
          });
          const s = n?.loadedAgent?.composerDataHandle,
            o = s?.data.conversationMap[t];
          if (s === void 0 || o?.type !== kr.HUMAN || o.isSteer !== !0) return;
          const a = s.data.fullConversationHeadersOnly.findIndex(u => u.bubbleId === t),
            c = {
              ...o,
              isSteer: void 0
            },
            l = jE(c);
          bh(() => {
            s.setData("conversationMap", t, "isSteer", void 0), a >= 0 && s.setData("fullConversationHeadersOnly", OG(a, l));
          });
        }
        _rollbackOptimisticSubmitBubbles(e, t, n) {
          const i = e.data.fullConversationHeadersOnly,
            r = e.data.conversationMap,
            s = i.findIndex(p => p.bubbleId === t);
          if (s === -1) {
            n !== void 0 && this._untrackPendingClientFollowupBubble(n, t);
            return;
          }
          const o = r[t];
          if (o?.type !== kr.HUMAN || o.isOptimistic !== !0) return;
          n !== void 0 && this._untrackPendingClientFollowupBubble(n, t);
          const a = [t],
            c = i[s + 1],
            l = c ? r[c.bubbleId] : void 0;
          c && l?.type === kr.AI && a.push(c.bubbleId);
          const u = new Set(a),
            h = i.filter(p => !u.has(p.bubbleId));
          bh(() => {
            for (const p of a) e.setData("conversationMap", p, void 0);
            e.setData("fullConversationHeadersOnly", h);
          });
        }
        async archiveCloudAgentsInScope(e) {
          const t = await this.aiService.backgroundComposerSyncClient.archiveRepoBackgroundComposers(new Kdo({
            repoUrls: [...e.repoUrls],
            source: Rc.GLASS,
            environmentScope: e.environmentScope,
            includeSources: [...e.includeSources]
          }), {
            headers: od(zn()),
            signal: AbortSignal.timeout(R3o),
            timeoutMs: R3o
          });
          return this.refresh().catch(n => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh after scoped bulk archive", {
              error: n instanceof Error ? n : void 0
            });
          }), t.archivedBcIds;
        }
        async archiveAgent(e, t) {
          const n = this._perAgentState(e)?.pendingCreationQueueState?.isCreating === !0,
            i = n ? this._setSideChatDesiredArchived?.(e, !0) : void 0,
            r = this._setPendingArchiveOverride(e, !0);
          let s;
          const o = () => {
            if (r.restore(), n && (i === void 0 ? this._settleSideChatSyncState?.(e) : this._setSideChatSyncState?.(e, i)), s === !1) try {
              this._setCloudAgentArchived(e, s);
            } catch (c) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to rollback optimistic archive state", {
                agentId: e,
                error: c instanceof Error ? c : void 0
              });
            }
            t?.suppressFailureNotification !== !0 && this.notificationService.error("Failed to archive cloud agent session.");
          };
          try {
            s = this._setCloudAgentArchived(e, !0);
          } catch (c) {
            throw o(), c;
          }
          try {
            const c = this._perAgentState(e)?.pendingCreationQueueState;
            d3o(c), this._clearPendingCreationState(e);
            const l = this._perAgentState(e)?.loadedAgent;
            l && l.forceDispose(), await this._backend.deleteComposer(e);
          } catch (c) {
            if (!n) throw o(), c;
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Local cleanup failed after cancelling pending creation", {
              agentId: e,
              error: c instanceof Error ? c : void 0
            });
          }
          if ((await this._runArchiveOperation(e, {
            request: {
              bcId: e,
              ...(t?.closePullRequest !== void 0 ? {
                closePullRequest: t.closePullRequest
              } : {})
            },
            desiredIsArchived: !0,
            onApplied: () => {
              n && this._settleSideChatSyncState?.(e), this._removeLoadableSubagentRegistration(e), this._evictArchivedParentLoadableSubagents?.(e), this.videoAnnotationService.releaseAgent(e), this.cloudAgentVoiceCallsService.releaseAgent(e), this.artifactCacheService.releaseAgent(e), this.cursorServerUrlWarmupService.releaseAgent(e), this.cloudWorkspaceFileSearch.releaseAgent(e), this._releaseCloudAgentStorage(e), this._dropQueueEditLease(e);
            },
            onFailure: c => {
              if (c instanceof Wo && c.code === ps.NotFound) {
                this._pendingArchiveOverrides.delete(e), this._removeAgentsFromRepository([e]);
                return;
              }
              if (n) {
                this._removeAgentsFromRepository([e]);
                return;
              }
              throw o(), c;
            }
          })) !== "superseded") {
            this.removeArchivedPinnedAgentIds([e]);
            try {
              await this.refresh();
            } catch (c) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh after archive", {
                agentId: e,
                error: c instanceof Error ? c : void 0
              });
            }
            t?.cleanupWorktrees !== !1 && this._onDidArchiveAgent.fire({
              agentId: e
            });
          }
        }