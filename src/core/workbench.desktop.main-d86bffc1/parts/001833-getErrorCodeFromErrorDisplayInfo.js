getErrorCodeFromErrorDisplayInfo(e) {
          if (!e) return;
          const t = e?.errorCode;
          if (t !== void 0) {
            const r = uo[t];
            return r === void 0 ? t.toString() : r;
          }
          const n = e?.connectCode;
          return n !== void 0 ? nnt(n) : void 0;
        }
        classifyTurnError(e) {
          const t = PR_(e);
          if (t !== void 0) return t;
          if (e instanceof Uit) return {
            errorType: "retriable",
            errorCode: d3h,
            errorText: e.message
          };
          if (e instanceof xbe) return {
            errorType: "action_required",
            errorCode: e.action ?? this.getErrorCodeFromErrorDisplayInfo(e.displayInfo),
            errorText: e.message
          };
          if (e instanceof HM) return {
            errorType: "retriable",
            errorCode: this.getErrorCodeFromErrorDisplayInfo(e.displayInfo),
            errorText: e.message
          };
          if (e instanceof nH) return {
            errorType: "non_retriable",
            errorCode: this.getErrorCodeFromErrorDisplayInfo(e.displayInfo),
            errorText: e.message
          };
          if (e instanceof Foe) return {
            errorType: "agent_error",
            errorCode: this.getErrorCodeFromErrorDisplayInfo(e.displayInfo),
            errorText: e.message
          };
          if (e instanceof Wo) {
            const n = sP(e);
            return {
              errorType: "connect_error",
              errorCode: (n?.error !== void 0 ? uo[n.error] : void 0) ?? nnt(e.code),
              errorText: e.message
            };
          }
          return {
            errorType: "unknown",
            errorCode: e instanceof Error ? e.name : "unknown",
            errorText: e instanceof Error ? e.message : void 0
          };
        }
        markAgentTurnSimulatedThinkingTimeout(e, t) {
          const n = this._composerDataService.getComposerDataIfLoaded(e);
          if (this._agentRepositoryService?.agents.value?.find(o => o.id === e)?.source === "cloud" || n !== void 0 && WG(n)) {
            this._structuredLogService.info("composer", "agent.turn.simulated_thinking_timeout", {
              turn_type: "cloud_agent",
              workspace: "cloud_agent",
              threshold_ms: String(t)
            });
            return;
          }
          const s = this._activeUserTurnTrackers.get(e);
          s && (s.markSimulatedThinkingTimedOut(t), this._shouldTrackSessionRecording() && nue({
            category: "agent.loop",
            message: `Agent simulated thinking timeout [${e}]`,
            level: "warning",
            data: {
              composerId: e,
              thresholdMs: t
            }
          }));
        }
        async _tryAcquireLocalAgentGuardRef(e) {
          try {
            if (this._agentRepositoryService?.agents.value?.find(n => n.id === e)?.source === "local") return await this._agentRepositoryService.loadAgent(e);
          } catch {}
        }
        tryAcquirePreGenerationSubmission(e) {
          if (this._preGenerationSubmissions.has(e)) return;
          let t;
          const i = {
            settled: new Promise(s => {
              t = s;
            })
          };
          this._preGenerationSubmissions.set(e, i);
          let r = !1;
          return () => {
            r || (r = !0, this._preGenerationSubmissions.get(e) === i && this._preGenerationSubmissions.delete(e), t());
          };
        }
        async acquirePreGenerationSubmission(e) {
          for (;;) {
            const t = this.tryAcquirePreGenerationSubmission(e);
            if (t !== void 0) return t;
            const n = this._preGenerationSubmissions.get(e);
            n !== void 0 && (await n.settled);
          }
        }
        getPendingPreGenerationSubmission(e) {
          return this._preGenerationSubmissions.get(e)?.settled;
        }
        async acquireQuietMutationLease(e) {
          const t = [],
            n = () => {
              for (let i = t.pop(); i; i = t.pop()) i();
            };
          try {
            for (const i of [...new Set(e)].sort()) t.push(await this.acquirePreGenerationSubmission(i));
            for (const i of e) {
              const r = this._composerDataService.getHandleIfLoaded(i);
              if (r && !this.isQuietForBackgroundSubmit(r)) throw new Error(`Agent is busy: ${i}`);
            }
          } catch (i) {
            throw n(), i;
          }
          return {
            dispose: n
          };
        }
        isQuietForBackgroundSubmit(e) {
          const t = e.data;
          return t.status !== "generating" && t.chatGenerationUUID === void 0 && t.conversationActionManager === void 0 && t.hasPendingPlan !== !0 && !this._composerDataService.getIsBlockingUserDecision(e) && (t.queueItems?.length ?? 0) === 0;
        }
        getComposerStreamFinishEvent(e) {
          const t = e.data.workspaceIdentifier ?? fS(this._workspaceContextService.getWorkspace());
          return this._workbenchEnvironmentService.isGlass ? It.filter(this._composerEventService.onDidFinishStreamChatForWorkspace, n => n.workspaceIdentifier.id === t.id) : this._composerEventService.onDidFinishStreamChat;
        }
        createComposerStreamFinishPromise(e, t, n, i) {
          return new Promise(r => {
            let s;
            s = this.getComposerStreamFinishEvent(e)(o => {
              o.composerId === t && n(o.generationUUID) && (s?.dispose(), r());
            }), i.add(s);
          });
        }
        waitForComposerStreamFinish(e, t, n, i, r) {
          return new Promise(s => {
            const o = new We();
            let a = !1;
            const c = l => {
              a || (a = !0, s(l), o.dispose());
            };
            r ? r.then(() => c(!0)) : o.add(this.getComposerStreamFinishEvent(e)(l => {
              l.composerId === t && n(l.generationUUID) && c(!0);
            })), o.add(nl(() => c(!1), i));
          });
        }
        _startSubmitAgentHostPrewarm(e) {
          this._composerAgentService.cancelIdleHooks(e), this._composerAgentService.prewarmAgentHostSession(e);
        }
        requestSendPrewarm(e, t) {
          this._sendPrewarm.request(e, t);
        }
        _captureSendColdStartMarkers(e) {
          const t = this._experimentService.checkFeatureGate("composer_send_prewarm", {
            disableExposureLog: !0
          }) ? this._sendPrewarm.getState(e) : "off";
          return this._sendPrewarm.cancelPending(e), {
            firstSendInWindow: bP_(),
            composerLoadedDuringSubmit: this._composerDataService.getHandleIfLoaded(e) === void 0,
            sendPrewarmState: t,
            msSinceWindowStart: performance.now(),
            execRuntimeState: this._composerAgentService.getExecRuntimeState()
          };
        }
        _transcriptPaintWindow(e) {
          for (const t of this._transcriptVisibilityService.getTranscriptWindowIds(e)) {
            const n = dee(t)?.window;
            if (n?.document.visibilityState === "visible") return n;
          }
        }
        _isTranscriptPaintObservable(e, t) {
          return t.document.visibilityState === "visible" && this._transcriptVisibilityService.getTranscriptWindowIds(e).includes(CU(t));
        }
        async submitChatMaybeAbortCurrent(e, t, n) {
          const i = performance.now(),
            r = Date.now();
          this._startSubmitAgentHostPrewarm(e);
          const s = performance.now(),
            o = await this.acquirePreGenerationSubmission(e),
            a = performance.now() - s;
          try {
            await this._submitChatMaybeAbortCurrent(e, t, {
              ...n,
              _internalPreSubmitTimings: {
                submitCalledAt: i,
                submitCalledAtEpochMs: r,
                lockWaitMs: a
              },
              _internalOnGenerationClaimed: () => {
                o(), n?._internalOnGenerationClaimed?.();
              }
            });
          } finally {
            o();
          }
        }
        async trySubmitQueuedItem(e, t, n, i) {
          let r = !1;
          return await this.submitChatMaybeAbortCurrent(e, t, {
            ...n,
            _internalOnMessageRendered: () => {
              r = !0, i(), n._internalOnMessageRendered?.();
            }
          }), r;
        }
        async trySubmitBackgroundMessage(e, t, n) {
          const i = e.data.composerId,
            r = this.tryAcquirePreGenerationSubmission(i);
          if (r === void 0) return !1;
          let s = !1,
            o = !1;
          const a = e.data.modelConfig;
          try {
            return n.abortSignal.aborted || !this.isQuietForBackgroundSubmit(e) ? !1 : (this._modelConfigService.setModelConfigForComposer(e, n.modelConfig), o = !0, this._startSubmitAgentHostPrewarm(i), await this._submitChatMaybeAbortCurrent(i, t, {
              forceBubbleId: n.bubbleId,
              contextOverride: zS(),
              ignoreQueuing: !0,
              skipClearInput: !0,
              skipFocusAfterSubmission: !0,
              _internalPreserveDraft: !0,
              _internalBackgroundAbortSignal: n.abortSignal,
              _internalOnGenerationClaimed: () => {
                s = !0, r(), n.onGenerationClaimed();
              }
            }), s);
          } finally {
            o && !s && this._modelConfigService.setModelConfigForComposer(e, a), r();
          }
        }
        async _runPostGateWorktreeAvailability(e) {
          var t = [];
          try {
            const r = NN(t, bD(e.beforeNetworkCtx, "worktreeAvailabilityCheck")),
              s = await eL_(this._workspaceContextService, this._gitContextService);
            return r.setAttribute("available", s), r.end(), s;
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            GZ(t, n, i);
          }
        }
        async _runPostGateEnsureCapabilities(e) {
          try {
            const t = performance.now();
            await this._composerUtilsService.ensureCapabilitiesAreLoaded(e.composerHandle, e.beforeNetworkCtx);
            const n = performance.now() - t;
            return this._composerLogService.debug(`[composer.submitChat] Time to ensure capabilities are loaded: ${n}ms`), this._metricsService.distribution({
              stat: "composer.submitChat.ensureCapabilitiesAreLoaded",
              value: n
            }), {
              kind: "proceed"
            };
          } catch (t) {
            return this._composerLogService.error("[composer] error ensuring capabilities are loaded", t), this._structuredLogService.error("composer", "Failed to ensure capabilities are loaded", t instanceof Error ? t : void 0, {
              requestId: e.generationUUID,
              composerId: e.composerId,
              errorMessage: String(t)
            }), e.finalizeTurnNow("error", {
              errorType: "non_retriable",
              errorCode: "capabilities_failed",
              errorText: "Something went wrong. Please reload your workspace and try again."
            }), {
              kind: "failed"
            };
          }
        }
        async _runPostGateStartSubmitChat(e) {
          const t = await e.ensureCapabilitiesPromise;
          if (t.kind !== "proceed") return t;
          if (this.shouldSkipCapabilities(e.extra.capabilityProcessesToSkip, "start-submit-chat")) return {
            kind: "proceed"
          };
          this._asyncOperationRegistry.enter(e.composerId, "capability_start_submit_chat");
          try {
            const n = (await this._composerUtilsService.runCapabilitiesForProcess(e.composerHandle, "start-submit-chat", {
              composerId: e.composerId,
              submitChatProps: {
                text: e.text,
                extra: e.extra
              },
              parentSpanCtx: e.beforeNetworkCtx
            })) ?? {
              shouldStop: !1,
              reason: "No result"
            };
            return n.shouldStop ? (this._structuredLogService.info("composer", "Capabilities stopped submission at start-submit-chat", {
              requestId: e.generationUUID,
              composerId: e.composerId,
              reason: n.reason
            }), {
              kind: "stopped"
            }) : {
              kind: "proceed"
            };
          } catch (n) {
            this._composerLogService.error("[composer] error running capabilities for start-submit-chat", n), this._structuredLogService.error("composer", "Error in start-submit-chat capability", n instanceof Error ? n : void 0, {
              requestId: e.generationUUID,
              composerId: e.composerId,
              errorMessage: String(n)
            });
            const i = mrr(n);
            return this._composerDataService.updateComposerDataSetStore(e.composerHandle, r => {
              r("status", "aborted"), r("abortReason", i ? "user" : "error");
            }), i ? e.finalizeTurnNow("cancelled", void 0, {
              cancel_source: X6n(n)
            }) : e.finalizeTurnNow("error", this.classifyTurnError(n)), {
              kind: "failed"
            };
          } finally {
            this._asyncOperationRegistry.exit(e.composerId, "capability_start_submit_chat");
          }
        }