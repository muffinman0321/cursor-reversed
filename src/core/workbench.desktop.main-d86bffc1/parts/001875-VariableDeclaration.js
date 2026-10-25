var b4h,
  y4h,
  HLo,
  S4h,
  WLo,
  GLo,
  k4h,
  jLo,
  l4n,
  w4h,
  C4h,
  T4h,
  E4h,
  I4h,
  VLo,
  MKt = W({
    "cloudAgentStream.js"() {
      "use strict";

      I(), Np(), E1(), Rp(), Md(), Su(), ii(), bu(), eo(), ro(), fm(), Cw(), Bv(), jL_(), b1t(), L1(), omh(), _1t(), J6h(), c4n(), ULo(), b4h = "cloud_agent_stop_permanent_stream_reconnect", y4h = Array.from({
        length: 256
      }, (e, t) => t.toString(16).padStart(2, "0")), HLo = 10, S4h = 1e3, WLo = 3e4, GLo = 6e4, k4h = .2, jLo = 4, l4n = 6e4, w4h = jLo * l4n + WLo, C4h = 12e4, T4h = 3, E4h = "cloud_agent.stream_conversation.interaction_update_staleness_ms", I4h = new DOMException("CloudAgentStream aborted", "AbortError"), VLo = class {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
          this.bcId = e, this._listener = t, this._aiService = n, this._cacheService = i, this._structuredLogService = r, this._onWorkflowStatus = s, this._onNewInitialState = o, this._experimentService = a, this._onAgentName = c, this._metricsService = l, this._cachedStatePromise = u, this._turnWindowSize = h, this._workflowStatusHistory = g, this._view = f, this._abortController = new AbortController(), this._requestId = zn(), this._connected = new zd(!1), this.interactionQueryListeners = new Set(), this.conversationStateListeners = new Set(), this.admittedCustomModeStateListeners = new Set(), this.videoAnnotationsBlobIdListeners = new Set(), this.voiceCallsBlobIdListeners = new Set(), this.suggestedRepoNamesListeners = new Set(), this._conversationState = new zd(void 0), this._participantsByUserId = new Map(), this._videoAnnotationsBlobIdState = {
            observed: !1,
            blobId: void 0
          }, this._voiceCallsBlobIdState = {
            observed: !1,
            blobId: void 0
          }, this._agentNameDecodeGeneration = 0, this._lastStreamActivityAtMs = Date.now(), this._lastFrameAtMs = Date.now(), this._attemptEndedByReadTimeout = !1, this._timedOutAttemptsWithoutOffsetProgress = 0, this._streamAttachedAtMs = Date.now(), this._userFacingErrorDetailsRevision = 0, this._streamError = new zd(void 0), this._pinnedWorkerOffline = new zd(!1), this._networkInitialStateSeen = new Promise(v => {
            this._resolveNetworkInitialStateSeen = v;
          }), this._aborted = !1, this._streamLoopExited = !1, this._terminalWorkflowStatusSeen = !1, this._terminalReconnectRequested = !1, this.getCurrentSubagentRunsByParentToolCallId = () => this._conversationState.value?.subagentRunsByParentToolCallId, this._cachedBlobKeys = p?.cachedBlobKeys ?? new Set(), this._cacheFirstBlobStore = vit({
            getBlobFromCache: v => this._cacheService.getBlob(this.bcId, v),
            getBlobFromRemote: async v => (await (await this._aiService.backgroundComposerClient()).getBlobForAgentKV(new LLe({
              bcId: this.bcId,
              blobId: v
            }), {
              signal: this._abortController.signal,
              headers: od(this._requestId)
            })).blobData,
            setBlobInCache: (v, b) => {
              this._aborted || this._cacheService.setBlob(this.bcId, v, b);
            },
            onBlobResolved: v => {
              this._cachedBlobKeys.add(k4(v));
            }
          }), this._blobStore = p ?? {
            getBlob: async (v, b) => this._cacheFirstBlobStore.getBlob(b),
            hasBlobCached: v => this._cachedBlobKeys.has(k4(v))
          }, this.ready = this._run();
        }
        get requestId() {
          return this._requestId;
        }
        get abortController() {
          return this._abortController;
        }
        get blobStore() {
          return this._blobStore;
        }
        get isAborted() {
          return this._aborted;
        }
        get connected() {
          return this._connected;
        }
        get conversationState() {
          return this._conversationState;
        }
        get participantsByUserId() {
          return this._participantsByUserId;
        }
        getLatestOffsetKey() {
          return this._latestOffsetKey;
        }
        getLatestAdmittedCustomModeStateBlobId() {
          return this._admittedCustomModeStateBlobId;
        }
        getLatestVideoAnnotationsBlobIdState() {
          return this._videoAnnotationsBlobIdState;
        }
        getLatestVoiceCallsBlobIdState() {
          return this._voiceCallsBlobIdState;
        }
        getConversationStateOffsetKey() {
          return this._conversationStateOffsetKey;
        }
        waitForNetworkInitialState() {
          return this._networkInitialStateSeen;
        }
        getLastStreamActivityAtMs() {
          return this._lastStreamActivityAtMs;
        }
        _markNetworkInitialStateSeen() {
          this._resolveNetworkInitialStateSeen?.(), this._resolveNetworkInitialStateSeen = void 0;
        }
        _advanceProcessedOffsetKey(e) {
          e === void 0 || e.length === 0 || (this._latestOffsetKey === void 0 || MZ(e, this._latestOffsetKey) > 0) && (this._latestOffsetKey = e);
        }
        _recordInteractionUpdateStaleness(e) {
          if (this._metricsService === void 0 || e === void 0) return;
          const t = gtr(e);
          if (t === void 0) return;
          const n = t >= this._streamAttachedAtMs ? "live" : "catchup";
          this._metricsService.distribution({
            stat: E4h,
            value: Date.now() - t,
            tags: {
              surface: "glass",
              stream_phase: n
            }
          });
        }
        _hasProcessedOffsetKey(e) {
          return this._latestOffsetKey !== void 0 && MZ(e, this._latestOffsetKey) <= 0;
        }
        _isSupersededWorkflowStatus(e, t) {
          const n = this._workflowStatusHistory;
          if (n === void 0) return !1;
          const i = n.appliedOffsetKey();
          if (i !== void 0 && MZ(t, i) <= 0) return !0;
          if (!$Lo(e)) return !1;
          const r = n.rowUpdatedAtMs(),
            s = gtr(t);
          return r !== void 0 && s !== void 0 && s < r;
        }
        _shouldApplyConversationState(e) {
          if (this._conversationState.value === void 0) return !0;
          const t = this._conversationStateOffsetKey;
          return t === void 0 || t.length === 0 ? !0 : e === void 0 || e.length === 0 ? !1 : MZ(e, t) >= 0;
        }
        getLatestNumCompletedTurns() {
          return this._latestNumCompletedTurns;
        }
        getLatestSuggestedRepoNames() {
          return this._latestSuggestedRepoNames;
        }
        _adoptFirstNonEmptySuggestedRepoNames(e) {
          const t = e?.suggestedRepoNames;
          if (t === void 0 || t.length === 0 || this._latestSuggestedRepoNames !== void 0) return;
          const n = [...t];
          this._latestSuggestedRepoNames = n;
          for (const i of this.suggestedRepoNamesListeners) i(n);
        }
        _updateNumCompletedTurns(e) {
          e !== void 0 && (this._latestNumCompletedTurns === void 0 || e > this._latestNumCompletedTurns) && (this._latestNumCompletedTurns = e);
        }
        _updateAgentName(e) {
          const t = this._onAgentName;
          if (t === void 0 || e?.agentName === void 0 || e.agentName.length === 0) return;
          const n = k4(e.agentName);
          if (n === this._deliveredAgentNameBlobKey) return;
          const i = ++this._agentNameDecodeGeneration;
          smh(e.agentName, r => this._blobStore.getBlob(Vh(), r)).then(r => {
            this._aborted || i !== this._agentNameDecodeGeneration || r === void 0 || (this._deliveredAgentNameBlobKey = n, t(r));
          }).catch(r => {
            this._structuredLogService.warn("background_composer", "CloudAgentStream: failed to resolve streamed agent name", {
              bcId: this.bcId,
              requestId: this._requestId,
              error: r instanceof Error ? r.message : String(r)
            });
          });
        }
        _updateAdmittedCustomModeStateBlobId(e) {
          const t = e !== void 0 && e.length > 0 ? e : void 0,
            n = this._admittedCustomModeStateBlobId;
          if (!(n === void 0 && t === void 0 || n !== void 0 && t !== void 0 && k4(n) === k4(t))) {
            this._admittedCustomModeStateBlobId = t;
            for (const i of this.admittedCustomModeStateListeners) i(t);
          }
        }
        _updateVideoAnnotationsBlobId(e) {
          const t = _4h(this._videoAnnotationsBlobIdState, e);
          if (t !== void 0) {
            this._videoAnnotationsBlobIdState = t;
            for (const n of this.videoAnnotationsBlobIdListeners) n(t);
          }
        }
        _updateVoiceCallsBlobId(e) {
          const t = _4h(this._voiceCallsBlobIdState, e);
          if (t !== void 0) {
            this._voiceCallsBlobIdState = t;
            for (const n of this.voiceCallsBlobIdListeners) n(t);
          }
        }
        _adoptAgentStateOutsideConversation(e) {
          this._updateNumCompletedTurns(e?.numCompletedTurns), this._updateAgentName(e), this._updateAdmittedCustomModeStateBlobId(e?.admittedCustomModeStateBlobId), this._updateVideoAnnotationsBlobId(e?.videoAnnotationsBlobId), this._updateVoiceCallsBlobId(e?.voiceCallsBlobId);
        }
        getLatestUserFacingErrorDetails() {
          return this._latestUserFacingErrorDetails;
        }
        getLatestResubmitSkippedOffsetKey() {
          return this._latestResubmitSkippedOffsetKey;
        }
        _setLatestUserFacingErrorDetails(e, t) {
          this._userFacingErrorDetailsRevision++, this._latestUserFacingErrorDetails = e ? {
            errorMessage: e.errorMessage,
            errorCode: e.errorCode,
            ...(e.errorDetails !== void 0 ? {
              errorDetails: e.errorDetails
            } : {})
          } : void 0, e?.errorCode === "ResubmitSkipped" && t !== void 0 ? this._latestResubmitSkippedOffsetKey = t : e !== void 0 && (this._latestResubmitSkippedOffsetKey = void 0);
        }
        clearUserFacingErrorDetails() {
          this.clearUserFacingErrorDetailsWithRestore();
        }
        clearUserFacingErrorDetailsWithRestore() {
          const e = this._latestUserFacingErrorDetails,
            t = this._latestResubmitSkippedOffsetKey;
          this._latestUserFacingErrorDetails = void 0, this._latestResubmitSkippedOffsetKey = void 0;
          const n = ++this._userFacingErrorDetailsRevision;
          return () => {
            this._userFacingErrorDetailsRevision === n && (this._latestUserFacingErrorDetails = e, this._latestResubmitSkippedOffsetKey = t, this._userFacingErrorDetailsRevision++);
          };
        }
        get streamError() {
          return this._streamError;
        }
        clearStreamError() {
          this._setStreamError(void 0);
        }
        get pinnedWorkerOffline() {
          return this._pinnedWorkerOffline;
        }
        _setStreamError(e) {
          Wd(this._streamError.value, e) || this._streamError.set(e);
        }
        _applyWorkflowStatusToStreamError(e) {
          if (this._terminalWorkflowStatusSeen = $Lo(e), e === _d.ERROR) {
            const t = this._latestUserFacingErrorDetails?.errorMessage?.trim();
            this._setStreamError({
              kind: "terminal",
              status: "error",
              ...(t !== void 0 && t.length > 0 ? {
                errorMessage: t
              } : {}),
              ...(this._latestUserFacingErrorDetails?.errorCode !== void 0 ? {
                errorCode: this._latestUserFacingErrorDetails.errorCode
              } : {}),
              ...(this._latestUserFacingErrorDetails?.errorDetails !== void 0 ? {
                errorDetails: this._latestUserFacingErrorDetails.errorDetails
              } : {})
            });
          } else e === _d.EXPIRED ? this._setStreamError({
            kind: "terminal",
            status: "expired"
          }) : this._setStreamError(void 0);
        }
        debugInjectStreamMessage(e) {
          this._aborted || this._handleStreamMessage(e, {
            readyState: {
              resolved: !0,
              lastInitialStateResolved: void 0
            },
            resolve: () => {}
          });
        }
        abort() {
          this._aborted || (this._aborted = !0, this._agentNameDecodeGeneration++, this._connected.set(!1), this._abortController.abort(I4h), this._wakeRetryBackoff?.(), this._wakeTerminalReconnect?.(), this._readySettlement?.reject(new Ml()), this._markNetworkInitialStateSeen(), this._cacheFirstBlobStore.clear());
        }
        requestReconnect() {
          this._wakeRetryBackoff?.(), this._terminalWorkflowStatusSeen && (this._terminalReconnectRequested = !0, this._wakeTerminalReconnect?.());
        }
        get terminalParked() {
          return this._terminalWorkflowStatusSeen && !this._aborted;
        }
        get streamLoopExited() {
          return this._streamLoopExited;
        }
        _run() {
          return new Promise((e, t) => {
            const n = sN_(e, t);
            this._readySettlement = n, this._bootstrapReadyAndStream(n).catch(i => {
              n.reject(i);
            }).finally(() => {
              this._streamLoopExited = !0;
            });
          });
        }
        async _bootstrapReadyAndStream(e) {
          const [t, n] = await Promise.all([this._cachedStatePromise ?? this._cacheService.loadState(this.bcId).catch(() => {}), this._cacheService.listBlobs(this.bcId).catch(() => [])]);
          if (this._aborted) return;
          for (const r of n) this._cachedBlobKeys.add(k4(r));
          const i = {
            resolved: !1,
            lastInitialStateResolved: void 0
          };
          t?.state && (this._conversationState.set(t.state), this._conversationStateOffsetKey = t.offsetKey, this._advanceProcessedOffsetKey(t.offsetKey), i.lastInitialStateResolved = t.state, i.resolved = !0, e.resolve(t.state)), await this._runStreamWithRetry({
            cachedState: t,
            cachedBlobIds: n,
            readyState: i,
            resolve: e.resolve,
            reject: e.reject
          });
        }
        async _runStreamWithRetry(e) {
          let t = 0,
            n = 0;
          for (; !this._aborted;) {
            let i = !1;
            try {
              if (await this._runStreamAttempt(t, e, () => {
                i = !0;
              }), this._terminalWorkflowStatusSeen) {
                if (await this._waitForTerminalReconnect(), this._aborted) return;
                t = 1;
              }
            } catch (r) {
              if (e.readyState.resolved) {
                if (this._abortController.signal.aborted) return;
                if (this._experimentService?.checkFeatureGate(b4h, {
                  disableExposureLog: !0
                }) === !0 && rN_(r)) {
                  this._structuredLogService.warn("background_composer", "CloudAgentStream: stopping reconnect after permanent stream error", {
                    bcId: this.bcId,
                    requestId: this._requestId,
                    lastOffsetKey: this._latestOffsetKey,
                    error: OLo(r)
                  });
                  return;
                }
              } else {
                n++;
                const o = RKt({
                  error: r,
                  signalAborted: this._abortController.signal.aborted
                });
                if (this._abortController.signal.aborted || !u4h(o, r) || n >= jLo) {
                  this._abortController.signal.aborted || this._structuredLogService.error("background_composer", "CloudAgentStream: stream failed before ready", void 0, {
                    bcId: this.bcId,
                    requestId: this._requestId,
                    preReadyAttempts: n,
                    classificationOutcome: o.outcome,
                    connectErrorCode: o.connectErrorCodeName,
                    error: OLo(r)
                  }), e.reject(r), e.readyState.resolved = !0;
                  return;
                }
              }
              i && (t = 0), t++;
              const s = this._getRetryDelayMs(t);
              this._structuredLogService.warn("background_composer", "CloudAgentStream: reconnecting after stream error", {
                bcId: this.bcId,
                requestId: this._requestId,
                retryCount: t,
                steadyStateRetryDelayMs: t > HLo ? GLo : void 0,
                delayMs: Math.round(s),
                lastOffsetKey: this._latestOffsetKey,
                error: r instanceof Error ? r.message : String(r)
              }), await this._waitForRetry(s);
            }
          }
          this._aborted && !e.readyState.resolved && (e.reject(new Ml()), e.readyState.resolved = !0);
        }
        async _runStreamAttempt(e, t, n) {
          const i = e > 0;
          this._terminalWorkflowStatusSeen = !1, this._terminalReconnectRequested = !1, i && this._attemptEndedByReadTimeout && this._latestOffsetKey === this._offsetKeyAtAttemptStart ? this._timedOutAttemptsWithoutOffsetProgress++ : this._timedOutAttemptsWithoutOffsetProgress = 0, this._offsetKeyAtAttemptStart = this._latestOffsetKey, this._attemptEndedByReadTimeout = !1;
          const r = this._experimentService?.getDynamicConfig("cloud_agent_stream_reattach", {
              disableExposureLog: !0
            }),
            s = r?.enabled ?? !0,
            o = r?.rehydrateAfterMs ?? C4h,
            a = s && i && Date.now() - this._lastFrameAtMs >= o,
            c = s && i && this._timedOutAttemptsWithoutOffsetProgress >= T4h,
            u = i && !a && !c ? this._latestOffsetKey : void 0,
            h = i ? Array.from(this._cachedBlobKeys).map(D => Hq(D)) : t.cachedBlobIds,
            p = Q6h(h),
            g = await this._aiService.backgroundComposerClient();
          let f = !1;
          const v = new AbortController(),
            b = AbortSignal.any([this._abortController.signal, v.signal]);
          let y = Date.now(),
            w = !1;
          const E = new Z6h(),
            x = Math.min(5e3, Math.max(1e3, Math.floor(l4n / 12))),
            A = rn.setInterval(() => {
              if (!w && Date.now() - y > l4n) {
                const D = new Error(`CloudAgentStream timed out waiting ${l4n}ms for stream response for bcId ${this.bcId}`);
                w = E.reject(D), w && (this._attemptEndedByReadTimeout = !0, v.abort());
              }
            }, x),
            M = () => E.reject(new Ml());
          b.addEventListener("abort", M, {
            once: !0
          });
          try {
            this._streamAttachedAtMs = Date.now();
            const D = g.streamConversation(new GOn({
              bcId: this.bcId,
              offsetKey: u,
              purpose: NOn.LIVE,
              view: this._view,
              includeStreamHeartbeats: !0,
              filterHeavyStepData: !0,
              shouldSendPrefetchedBlobsFirst: !0,
              prefetchOnlyLastStepPerTurn: !0,
              maxBlobsAfterPrefetch: 30,
              ...r4h(this._turnWindowSize),
              preFetchedBlobIds: p.preFetchedBlobIds,
              preFetchedBlobFilter: p.preFetchedBlobFilter
            }), {
              signal: b,
              headers: od(this._requestId)
            });
            f = !0, this._connected.set(!0);
            const L = D[Symbol.asyncIterator]();
            for (y = Date.now();;) {
              if (b.aborted) throw new Ml();
              const O = await E.readNext(L);
              if (y = Date.now(), this._aborted) return;
              if (O.done) break;
              const F = O.value;
              if (this._lastFrameAtMs = y, F.message.case !== "streamHeartbeat" && (this._lastStreamActivityAtMs = y, n(), this._handleStreamMessage(F, t), this._terminalWorkflowStatusSeen)) break;
            }
            if (t.readyState.resolved || (t.readyState.resolved = !0, this._structuredLogService.warn("background_composer", "CloudAgentStream: stream ended before initialState", {
              bcId: this.bcId,
              requestId: this._requestId,
              hadCachedState: !!t.cachedState?.state
            }), t.cachedState?.state ? (t.readyState.lastInitialStateResolved = t.cachedState.state, t.resolve(t.cachedState.state)) : t.reject(new Error(`CloudAgentStream ended before initialState for bcId ${this.bcId}`))), this._abortController.signal.aborted || this._terminalWorkflowStatusSeen) return;
            throw new Error(`CloudAgentStream ended unexpectedly for bcId ${this.bcId}`);
          } finally {
            rn.clearInterval(A), b.removeEventListener("abort", M), f && this._connected.set(!1), v.abort();
          }
        }
        _handleStreamMessage(e, t) {
          if (!this._aborted) switch (e.message.case) {
            case "prefetchedBlobs":
              this._cacheBlobs(e.message.value.preFetchedBlobs);
              break;
            case "initialState":
              {
                this._cacheBlobs(e.message.value.preFetchedBlobs), this._recordUserDisplayInfos(e.message.value.userDisplayInfos), this._markNetworkInitialStateSeen();
                const n = e.message.value.cloudAgentState,
                  i = n?.conversationState ?? new ig(),
                  r = n?.lastInteractionUpdateOffsetKey,
                  s = e.message.value.workflowStatus;
                if ((this._pinnedWorkerOfflineOffsetKey === void 0 || r && MZ(r, this._pinnedWorkerOfflineOffsetKey) > 0 || s !== _d.UNSPECIFIED && s !== _d.RUNNING) && this._pinnedWorkerOffline.set(!1), !this._shouldApplyConversationState(r || void 0)) {
                  if (this._structuredLogService.warn("background_composer", "CloudAgentStream: skipping stale initialState snapshot", {
                    bcId: this.bcId,
                    requestId: this._requestId,
                    snapshotOffsetKey: r,
                    currentStateOffsetKey: this._conversationStateOffsetKey
                  }), this._setLatestUserFacingErrorDetails(n?.userFacingErrorDetails, r || void 0), this._adoptFirstNonEmptySuggestedRepoNames(n), r || this._adoptAgentStateOutsideConversation(n), e.message.value.workflowStatus !== _d.UNSPECIFIED && (this._applyWorkflowStatusToStreamError(e.message.value.workflowStatus), this._onWorkflowStatus?.(e.message.value.workflowStatus, r)), !t.readyState.resolved) {
                    const a = this._conversationState.value ?? i;
                    t.readyState.resolved = !0, t.readyState.lastInitialStateResolved = a, t.resolve(a);
                  }
                  break;
                }
                this._adoptAgentStateOutsideConversation(n), this._adoptFirstNonEmptySuggestedRepoNames(n), this._setLatestUserFacingErrorDetails(n?.userFacingErrorDetails, r || void 0);
                const o = !!r && (this._latestOffsetKey === void 0 || MZ(r, this._latestOffsetKey) > 0);
                r && (this._advanceProcessedOffsetKey(r), this._conversationStateOffsetKey = r, this._cacheService.saveState(this.bcId, i, r)), this._conversationState.set(i);
                for (const a of this.conversationStateListeners) a();
                e.message.value.workflowStatus !== _d.UNSPECIFIED && (this._applyWorkflowStatusToStreamError(e.message.value.workflowStatus), this._onWorkflowStatus?.(e.message.value.workflowStatus, r)), t.readyState.resolved ? (t.readyState.lastInitialStateResolved === void 0 || !ig.equals(t.readyState.lastInitialStateResolved, i)) && (t.readyState.lastInitialStateResolved = i, this._onNewInitialState?.(i, o)) : (t.readyState.resolved = !0, t.readyState.lastInitialStateResolved = i, t.resolve(i));
                break;
              }
            case "cloudAgentStateWithIdAndOffset":
              {
                this._cacheBlobs(e.message.value.preFetchedBlobs), this._recordUserDisplayInfos(e.message.value.userDisplayInfos);
                const n = e.message.value.offsetKey;
                if (n && this._hasProcessedOffsetKey(n)) break;
                const i = e.message.value.cloudAgentState;
                this._updateNumCompletedTurns(i?.numCompletedTurns), this._updateAgentName(i), this._adoptFirstNonEmptySuggestedRepoNames(i), this._updateAdmittedCustomModeStateBlobId(i?.admittedCustomModeStateBlobId), this._updateVideoAnnotationsBlobId(i?.videoAnnotationsBlobId), this._updateVoiceCallsBlobId(i?.voiceCallsBlobId), this._setLatestUserFacingErrorDetails(i?.userFacingErrorDetails, n || void 0), i?.userFacingErrorDetails && this._streamError.value?.kind === "terminal" && this._streamError.value.status === "error" && this._applyWorkflowStatusToStreamError(_d.ERROR), this._advanceProcessedOffsetKey(n);
                const r = i?.lastInteractionUpdateOffsetKey || void 0;
                r && this._pinnedWorkerOfflineOffsetKey !== void 0 && MZ(r, this._pinnedWorkerOfflineOffsetKey) > 0 && this._pinnedWorkerOffline.set(!1);
                const s = r ?? n;
                if (i?.conversationState && this._shouldApplyConversationState(s || void 0)) {
                  s && (this._conversationStateOffsetKey = s, this._cacheService.saveState(this.bcId, i.conversationState, s)), this._conversationState.set(i.conversationState);
                  for (const o of this.conversationStateListeners) o();
                }
                break;
              }
            case "interactionUpdateWithOffset":
              {
                this._recordUserDisplayInfos(e.message.value.userDisplayInfos);
                const n = e.message.value.interactionUpdate,
                  i = e.message.value.offsetKey;
                if (i && this._hasProcessedOffsetKey(i)) break;
                this._recordInteractionUpdateStaleness(i), this._advanceProcessedOffsetKey(i), this._streamError.value?.kind === "transient" && this._setStreamError(void 0), this._pinnedWorkerOffline.set(!1), n && this._listener(n, i || void 0);
                break;
              }
            case "interactionQueryWithOffset":
              {
                const n = e.message.value.interactionQuery,
                  i = e.message.value.offsetKey;
                if (i && this._hasProcessedOffsetKey(i)) break;
                if (this._advanceProcessedOffsetKey(i), n) for (const r of this.interactionQueryListeners) r(n);
                break;
              }
            case "workflowStatusWithOffset":
              {
                const n = e.message.value.offsetKey;
                if (n && this._hasProcessedOffsetKey(n)) break;
                this._advanceProcessedOffsetKey(n);
                const i = e.message.value.workflowStatus;
                if (i !== _d.RUNNING && this._pinnedWorkerOffline.set(!1), n) {
                  if (this._isSupersededWorkflowStatus(i, n)) break;
                  this._workflowStatusHistory?.recordApplied(n);
                }
                i !== _d.ERROR && this._setLatestUserFacingErrorDetails(void 0, n || void 0), this._applyWorkflowStatusToStreamError(i), this._onWorkflowStatus?.(i, n);
                break;
              }
            case "workerLifecycleEventWithOffset":
              {
                const n = e.message.value.offsetKey;
                if (n && this._hasProcessedOffsetKey(n)) break;
                this._advanceProcessedOffsetKey(n);
                const i = e.message.value.workerLifecycleEvent?.event;
                i?.case === "pinnedWorkerOffline" ? (this._pinnedWorkerOfflineOffsetKey = n || void 0, this._pinnedWorkerOffline.set(!0)) : i?.case === "pinnedWorkerReconnected" && this._pinnedWorkerOffline.set(!1);
                break;
              }
            case "transientErrorWithOffset":
              {
                const n = e.message.value.offsetKey;
                if (n && this._hasProcessedOffsetKey(n) || (this._advanceProcessedOffsetKey(n), this._streamError.value?.kind === "terminal")) break;
                const i = e.message.value.transientError?.errorMessage.trim();
                this._setStreamError(i !== void 0 && i.length > 0 ? {
                  kind: "transient",
                  errorMessage: i
                } : void 0);
                break;
              }
            case "streamSignal":
            case "readOnlySharedPodLifecycleEventWithOffset":
            case "devBannerMessage":
            case "streamHeartbeat":
            case "interactionSettledWithOffset":
            case void 0:
              break;
            default:
              {
                const n = e.message;
                break;
              }
          }
        }
        _cacheBlobs(e) {
          for (const t of e) this._cachedBlobKeys.add(k4(t.id)), this._cacheService.setBlob(this.bcId, t.id, t.value);
        }
        _recordUserDisplayInfos(e) {
          if (e !== void 0) for (const t of e) t.userId !== 0 && this._participantsByUserId.set(t.userId, {
            displayName: t.displayName,
            email: t.email
          });
        }
        _getRetryDelayMs(e) {
          if (e > HLo) return GLo;
          const t = Math.min(S4h * Math.pow(2, Math.max(0, e - 1)), WLo),
            n = t * k4h,
            i = Math.random() * (n * 2) - n;
          return Math.max(0, Math.round(t + i));
        }
        async _waitForRetry(e) {
          this._abortController.signal.aborted || (await new Promise(t => {
            let n = !1;
            const i = () => {
                n || (n = !0, clearTimeout(r), this._abortController.signal.removeEventListener("abort", s), this._wakeRetryBackoff = void 0, t());
              },
              r = setTimeout(i, e),
              s = () => i();
            this._abortController.signal.addEventListener("abort", s, {
              once: !0
            }), this._wakeRetryBackoff = i;
          }));
        }
        async _waitForTerminalReconnect() {
          if (this._terminalReconnectRequested) {
            this._terminalReconnectRequested = !1;
            return;
          }
          this._abortController.signal.aborted || (await new Promise(e => {
            let t = !1;
            const n = () => {
              t || (t = !0, this._abortController.signal.removeEventListener("abort", n), this._wakeTerminalReconnect = void 0, this._terminalReconnectRequested = !1, e());
            };
            this._abortController.signal.addEventListener("abort", n, {
              once: !0
            }), this._wakeTerminalReconnect = n, this._terminalReconnectRequested && n();
          }));
        }
      };
    }
  });
function oN_(e) {
  return typeof e == "object" && e !== null && "planUri" in e;
}
function aN_(e) {
  if (oN_(e) && typeof e.planUri == "string") return e.planUri.trim();
}
function qLo(e) {
  const t = e?.trim();
  return t && t.length > 0 ? t : void 0;
}
function cN_(e) {
  switch (e.tool.case) {
    case "sendFinalSummaryToolCall":
    case "communicateUpdateToolCall":
      return x4h(e) !== void 0;
    case "createPlanToolCall":
      return qLo(e.tool.value.args?.plan) !== void 0;
    default:
      return !1;
  }
}
function x4h(e) {
  if (e !== void 0) switch (e.tool.case) {
    case "sendFinalSummaryToolCall":
      return qLo(e.tool.value.args?.finalSummary);
    case "communicateUpdateToolCall":
      return qLo(e.tool.value.args?.finalSummary);
    default:
      return;
  }
}
function zLo(e) {
  let t, n;
  for (let i = e.length - 1; i >= 0; i--) {
    const r = e[i];
    if (r.type !== kr.AI) continue;
    const s = r.toolFormerData,
      o = s?.tool;
    if (o === ct.CREATE_PLAN && s !== void 0 && !t) {
      const a = s.params?.plan;
      typeof a == "string" && a.trim().length > 0 && (t = `Plan written to ${aN_(s.additionalData) || "unknown plan file"}:
${a}`);
    }
    n || (n = x4h(s?.toolCall)), o === void 0 && !t && r.text && r.text.trim() !== "" && (t = r.text);
  }
  if (!t) if (n) t = "No output";else return;
  return n ? ["<user_visible_high_level_summary>", n, "</user_visible_high_level_summary>", "<response>", t, "</response>"].join(`
`) : t;
}
var KLo = W({
  "subagentFinalMessage.js"() {
    "use strict";

    I(), Nu(), uu();
  }
});
async function A4h(e, t, n) {
  for (let i = t.turns.length - 1; i >= 0; i--) {
    const r = await e.getBlob(Vh(), t.turns[i]);
    if (!r) continue;
    const s = LG.fromBinary(r);
    if (s.turn.case === "agentConversationTurn" && (await lN_(e, s, n))) return i;
  }
}
async function lN_(e, t, n) {
  if (t.turn.case !== "agentConversationTurn") return !1;
  const i = t.turn.value.userMessage;
  if (!i || i.length === 0) return !1;
  const r = await e.getBlob(Vh(), i);
  return r ? o0.fromBinary(r).messageId === n : !1;
}