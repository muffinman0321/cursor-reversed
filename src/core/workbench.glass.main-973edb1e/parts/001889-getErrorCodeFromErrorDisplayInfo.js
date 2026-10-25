getErrorCodeFromErrorDisplayInfo(t) {
          if (!t) return;
          const e = t?.errorCode;
          if (e !== void 0) {
            const r = ko[e];
            return r === void 0 ? e.toString() : r;
          }
          const n = t?.connectCode;
          return n !== void 0 ? aat(n) : void 0;
        }
        classifyTurnError(t) {
          const e = in0(t);
          if (e !== void 0) return e;
          if (t instanceof KEt) return {
            errorType: "retriable",
            errorCode: JPf,
            errorText: t.message
          };
          if (t instanceof vPe) return {
            errorType: "action_required",
            errorCode: t.action ?? this.getErrorCodeFromErrorDisplayInfo(t.displayInfo),
            errorText: t.message
          };
          if (t instanceof uL) return {
            errorType: "retriable",
            errorCode: this.getErrorCodeFromErrorDisplayInfo(t.displayInfo),
            errorText: t.message
          };
          if (t instanceof mX) return {
            errorType: "non_retriable",
            errorCode: this.getErrorCodeFromErrorDisplayInfo(t.displayInfo),
            errorText: t.message
          };
          if (t instanceof Tpe) return {
            errorType: "agent_error",
            errorCode: this.getErrorCodeFromErrorDisplayInfo(t.displayInfo),
            errorText: t.message
          };
          if (t instanceof Ts) {
            const n = vL(t);
            return {
              errorType: "connect_error",
              errorCode: (n?.error !== void 0 ? ko[n.error] : void 0) ?? aat(t.code),
              errorText: t.message
            };
          }
          return {
            errorType: "unknown",
            errorCode: t instanceof Error ? t.name : "unknown",
            errorText: t instanceof Error ? t.message : void 0
          };
        }
        markAgentTurnSimulatedThinkingTimeout(t, e) {
          const n = this._composerDataService.getComposerDataIfLoaded(t);
          if (this._agentRepositoryService?.agents.value?.find(o => o.id === t)?.source === "cloud" || n !== void 0 && mG(n)) {
            this._structuredLogService.info("composer", "agent.turn.simulated_thinking_timeout", {
              turn_type: "cloud_agent",
              workspace: "cloud_agent",
              threshold_ms: String(e)
            });
            return;
          }
          const s = this._activeUserTurnTrackers.get(t);
          s && (s.markSimulatedThinkingTimedOut(e), this._shouldTrackSessionRecording() && Pke({
            category: "agent.loop",
            message: `Agent simulated thinking timeout [${t}]`,
            level: "warning",
            data: {
              composerId: t,
              thresholdMs: e
            }
          }));
        }
        async _tryAcquireLocalAgentGuardRef(t) {
          try {
            if (this._agentRepositoryService?.agents.value?.find(n => n.id === t)?.source === "local") return await this._agentRepositoryService.loadAgent(t);
          } catch {}
        }
        tryAcquirePreGenerationSubmission(t) {
          if (this._preGenerationSubmissions.has(t)) return;
          let e;
          const i = {
            settled: new Promise(s => {
              e = s;
            })
          };
          this._preGenerationSubmissions.set(t, i);
          let r = !1;
          return () => {
            r || (r = !0, this._preGenerationSubmissions.get(t) === i && this._preGenerationSubmissions.delete(t), e());
          };
        }
        async acquirePreGenerationSubmission(t) {
          for (;;) {
            const e = this.tryAcquirePreGenerationSubmission(t);
            if (e !== void 0) return e;
            const n = this._preGenerationSubmissions.get(t);
            n !== void 0 && (await n.settled);
          }
        }
        getPendingPreGenerationSubmission(t) {
          return this._preGenerationSubmissions.get(t)?.settled;
        }
        async acquireQuietMutationLease(t) {
          const e = [],
            n = () => {
              for (let i = e.pop(); i; i = e.pop()) i();
            };
          try {
            for (const i of [...new Set(t)].sort()) e.push(await this.acquirePreGenerationSubmission(i));
            for (const i of t) {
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
        isQuietForBackgroundSubmit(t) {
          const e = t.data;
          return e.status !== "generating" && e.chatGenerationUUID === void 0 && e.conversationActionManager === void 0 && e.hasPendingPlan !== !0 && !this._composerDataService.getIsBlockingUserDecision(t) && (e.queueItems?.length ?? 0) === 0;
        }
        getComposerStreamFinishEvent(t) {
          const e = t.data.workspaceIdentifier ?? _w(this._workspaceContextService.getWorkspace());
          return this._workbenchEnvironmentService.isGlass ? sn.filter(this._composerEventService.onDidFinishStreamChatForWorkspace, n => n.workspaceIdentifier.id === e.id) : this._composerEventService.onDidFinishStreamChat;
        }
        createComposerStreamFinishPromise(t, e, n, i) {
          return new Promise(r => {
            let s;
            s = this.getComposerStreamFinishEvent(t)(o => {
              o.composerId === e && n(o.generationUUID) && (s?.dispose(), r());
            }), i.add(s);
          });
        }
        waitForComposerStreamFinish(t, e, n, i, r) {
          return new Promise(s => {
            const o = new Pt();
            let a = !1;
            const l = c => {
              a || (a = !0, s(c), o.dispose());
            };
            r ? r.then(() => l(!0)) : o.add(this.getComposerStreamFinishEvent(t)(c => {
              c.composerId === e && n(c.generationUUID) && l(!0);
            })), o.add($l(() => l(!1), i));
          });
        }
        _startSubmitAgentHostPrewarm(t) {
          this._composerAgentService.cancelIdleHooks(t), this._composerAgentService.prewarmAgentHostSession(t);
        }
        requestSendPrewarm(t, e) {
          this._sendPrewarm.request(t, e);
        }
        _captureSendColdStartMarkers(t) {
          const e = this._experimentService.checkFeatureGate("composer_send_prewarm", {
            disableExposureLog: !0
          }) ? this._sendPrewarm.getState(t) : "off";
          return this._sendPrewarm.cancelPending(t), {
            firstSendInWindow: Ur0(),
            composerLoadedDuringSubmit: this._composerDataService.getHandleIfLoaded(t) === void 0,
            sendPrewarmState: e,
            msSinceWindowStart: performance.now(),
            execRuntimeState: this._composerAgentService.getExecRuntimeState()
          };
        }
        _transcriptPaintWindow(t) {
          for (const e of this._transcriptVisibilityService.getTranscriptWindowIds(t)) {
            const n = the(e)?.window;
            if (n?.document.visibilityState === "visible") return n;
          }
        }
        _isTranscriptPaintObservable(t, e) {
          return e.document.visibilityState === "visible" && this._transcriptVisibilityService.getTranscriptWindowIds(t).includes(fD(e));
        }
        async submitChatMaybeAbortCurrent(t, e, n) {
          const i = performance.now(),
            r = Date.now();
          this._startSubmitAgentHostPrewarm(t);
          const s = performance.now(),
            o = await this.acquirePreGenerationSubmission(t),
            a = performance.now() - s;
          try {
            await this._submitChatMaybeAbortCurrent(t, e, {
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
        async trySubmitQueuedItem(t, e, n, i) {
          let r = !1;
          return await this.submitChatMaybeAbortCurrent(t, e, {
            ...n,
            _internalOnMessageRendered: () => {
              r = !0, i(), n._internalOnMessageRendered?.();
            }
          }), r;
        }
        async trySubmitBackgroundMessage(t, e, n) {
          const i = t.data.composerId,
            r = this.tryAcquirePreGenerationSubmission(i);
          if (r === void 0) return !1;
          let s = !1,
            o = !1;
          const a = t.data.modelConfig;
          try {
            return n.abortSignal.aborted || !this.isQuietForBackgroundSubmit(t) ? !1 : (this._modelConfigService.setModelConfigForComposer(t, n.modelConfig), o = !0, this._startSubmitAgentHostPrewarm(i), await this._submitChatMaybeAbortCurrent(i, e, {
              forceBubbleId: n.bubbleId,
              contextOverride: Ly(),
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
            o && !s && this._modelConfigService.setModelConfigForComposer(t, a), r();
          }
        }
        async _runPostGateWorktreeAvailability(t) {
          var e = [];
          try {
            const r = PF(e, D3(t.beforeNetworkCtx, "worktreeAvailabilityCheck")),
              s = await ys0(this._workspaceContextService, this._gitContextService);
            return r.setAttribute("available", s), r.end(), s;
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            Sle(e, n, i);
          }
        }
        async _runPostGateEnsureCapabilities(t) {
          try {
            const e = performance.now();
            await this._composerUtilsService.ensureCapabilitiesAreLoaded(t.composerHandle, t.beforeNetworkCtx);
            const n = performance.now() - e;
            return this._composerLogService.debug(`[composer.submitChat] Time to ensure capabilities are loaded: ${n}ms`), this._metricsService.distribution({
              stat: "composer.submitChat.ensureCapabilitiesAreLoaded",
              value: n
            }), {
              kind: "proceed"
            };
          } catch (e) {
            return this._composerLogService.error("[composer] error ensuring capabilities are loaded", e), this._structuredLogService.error("composer", "Failed to ensure capabilities are loaded", e instanceof Error ? e : void 0, {
              requestId: t.generationUUID,
              composerId: t.composerId,
              errorMessage: String(e)
            }), t.finalizeTurnNow("error", {
              errorType: "non_retriable",
              errorCode: "capabilities_failed",
              errorText: "Something went wrong. Please reload your workspace and try again."
            }), {
              kind: "failed"
            };
          }
        }
        async _runPostGateStartSubmitChat(t) {
          const e = await t.ensureCapabilitiesPromise;
          if (e.kind !== "proceed") return e;
          if (this.shouldSkipCapabilities(t.extra.capabilityProcessesToSkip, "start-submit-chat")) return {
            kind: "proceed"
          };
          this._asyncOperationRegistry.enter(t.composerId, "capability_start_submit_chat");
          try {
            const n = (await this._composerUtilsService.runCapabilitiesForProcess(t.composerHandle, "start-submit-chat", {
              composerId: t.composerId,
              submitChatProps: {
                text: t.text,
                extra: t.extra
              },
              parentSpanCtx: t.beforeNetworkCtx
            })) ?? {
              shouldStop: !1,
              reason: "No result"
            };
            return n.shouldStop ? (this._structuredLogService.info("composer", "Capabilities stopped submission at start-submit-chat", {
              requestId: t.generationUUID,
              composerId: t.composerId,
              reason: n.reason
            }), {
              kind: "stopped"
            }) : {
              kind: "proceed"
            };
          } catch (n) {
            this._composerLogService.error("[composer] error running capabilities for start-submit-chat", n), this._structuredLogService.error("composer", "Error in start-submit-chat capability", n instanceof Error ? n : void 0, {
              requestId: t.generationUUID,
              composerId: t.composerId,
              errorMessage: String(n)
            });
            const i = chs(n);
            return this._composerDataService.updateComposerDataSetStore(t.composerHandle, r => {
              r("status", "aborted"), r("abortReason", i ? "user" : "error");
            }), i ? t.finalizeTurnNow("cancelled", void 0, {
              cancel_source: HRi(n)
            }) : t.finalizeTurnNow("error", this.classifyTurnError(n)), {
              kind: "failed"
            };
          } finally {
            this._asyncOperationRegistry.exit(t.composerId, "capability_start_submit_chat");
          }
        }