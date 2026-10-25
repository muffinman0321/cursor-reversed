async _hydrateConversationFromLatestState(t, e, n, i, r) {
          var s = [];
          try {
            const l = n.conversationState.value;
            if (!l) return "no_state";
            const c = r?.historySplice === !0,
              u = i.loadedAgent,
              d = n.getConversationStateOffsetKey?.();
            c || (this._syncContextTokenDetailsFromState(e, l), i.participantsByUserId = n.participantsByUserId);
            const h = i.preserveMigrationConversationUntilTurnsPresent === !0;
            if (h && l.turns.length === 0 && e.data.fullConversationHeadersOnly.length > 0) return "preserved_migration_empty_state";
            h && l.turns.length > 0 && delete i.preserveMigrationConversationUntilTurnsPresent, this._seedCloudSubagentKickoffPromptIfMissing?.(t, e);
            const p = e.data.createdFromBackgroundAgent?.kickoffMessageId,
              f = p === void 0 || gUf(p) || !Jc(e.data.fullConversationHeadersOnly).some(pe => pe.bubbleId === p || pe.serverBubbleId === p) ? void 0 : p;
            l.turns.length > 0 && (this._cloudAgentCacheService.deletePendingKickoffPrompt(t), delete i.restoreFirstMessageAfterCreated);
            const g = this._cloudAgents.find(pe => pe.bcId === t),
              _ = g?.source ?? this.getAgentHeader?.(t)?.cloudSource,
              b = Gat(_),
              y = g?.status,
              S = DA(y) || e.data.status === "generating",
              k = Kms(l);
            i.pendingResubmit !== void 0 && !IPn(i.pendingResubmit) && delete i.pendingResubmit;
            const w = i.lastHydratedTranscript !== void 0 && Yms(i.lastHydratedTranscript, k) && i.lastHydratedEventNotificationUiEnabled === b && i.lastHydratedLastTurnPending === S;
            c || (e.setData("conversationState", l), twl(e, l), this._setHeaderConversationState(t, l), this._applyActiveBranchTrackingFromState({
              agentId: t,
              handle: e,
              activeBranchName: l.activeBranchName,
              source: {
                kind: "checkpoint",
                stateCursor: d
              }
            }));
            const T = z0l({
              fence: i.pendingResubmit,
              resubmitSkippedOffsetKey: n.getLatestResubmitSkippedOffsetKey?.()
            });
            if (w && !T) return this._refreshPrLifecycleFromPaintedSubscriptionEvents(Jc(e.data.conversationMap)), "unchanged";
            if (!c && MHf(i, e, d)) return J0l(i, e), "skipped_live_ahead";
            const I = utt(e.data.subagentInfo?.sideChatSeedTurnCount ?? this._findKnownCloudAgent(t)?.sideChatInfo?.seedTurnCount, l.turns.length),
              A = r?.spliceTurnIndices;
            if (A !== void 0 && A.length === 0) return "unchanged";
            let P = A !== void 0 ? [...A] : Bbl(i, l.turns, I);
            if (A !== void 0 && A.length > 0) {
              const pe = A[0];
              pe !== void 0 && DLf(i, l.turns, I, pe);
            }
            const M = i.lastHydratedTranscript;
            if (r?.onlyChangedTurns === !0 && M !== void 0 && i.pendingResubmit === void 0) {
              const pe = Math.max(I, Tm0(M, l.turns) - 1);
              P = (P ?? Array.from({
                length: l.turns.length
              }, (me, fe) => fe)).filter(me => me >= pe);
            }
            const N = Date.now(),
              O = (pe, me) => {
                const fe = Hpe({
                    conversationState: l,
                    blobStore: n.blobStore,
                    instantiationService: this.instantiationService,
                    selectedContextService: this.selectedContextService,
                    structuredLogService: this.structuredLogService,
                    kickoffMessageId: f,
                    existingConversationMap: me?.conversationMap ?? Jc(e.data.conversationMap),
                    existingConversationHeaders: me?.conversationHeaders ?? Jc(e.data.fullConversationHeadersOnly),
                    enableLazyStepLoading: !0,
                    onlyLastStepForCompletedTurns: !0,
                    lastTurnPending: S,
                    backgroundComposerSource: _,
                    conversationParentAgentId: this._conversationParentAgentId(t, e),
                    resolveMessageSenderLabel: GLf({
                      viewerAuthId: this.cursorAuthenticationService.getCurrentAuthId(),
                      participantsByUserId: n.participantsByUserId
                    }),
                    latestSubagentRunsByParentToolCallId: n.getCurrentSubagentRunsByParentToolCallId,
                    skipLeadingTurns: I,
                    turnIndices: pe
                  }),
                  be = gIt(this.instantiationService, t);
                return be === void 0 ? fe : fe.then(ge => H2i(ge, be.hints, be.turnKeys));
              };
            let U = await O(P);
            if (c && i.loadedAgent !== u) return "skipped_stale_pipeline";
            if (!c && i.turnWindowSize !== void 0) {
              const pe = i.turnWindowSize,
                me = Math.max(0, l.turns.length - I);
              U = (await ALf({
                currentLimit: i.turnWindowLimit ?? pe,
                pageSize: pe,
                availableTurns: me,
                hydrated: U,
                populate: async (fe, be) => (i.turnWindowLimit = fe, P = Bbl(i, l.turns, I) ?? [], O(P, be))
              })).hydrated;
            }
            const j = await jf0({
              handle: e,
              hydratedConversationMap: U.conversationMap,
              isStale: () => u !== void 0 && i.loadedAgent !== u
            });
            if (j === void 0) return "skipped_stale_pipeline";
            const $ = U.conversationMap;
            let H = !1;
            const W = () => {
                H || (H = !0, zjf(e, j, $));
              },
              z = rwl(s, {
                [Symbol.dispose]: W
              }),
              K = !c,
              G = K ? i.interactionConsumer : void 0;
            if (K && (G !== void 0 && (await Xd(G.whenApplied(), bPi, () => this.structuredLogService.warn("background_composer", "CloudAgentRepository: Snapshot replace stopped waiting on in-flight stream updates", {
              agentId: t,
              waitMs: bPi
            }))), MHf(i, e, d))) return W(), J0l(i, e), "skipped_live_ahead";
            const Y = i.pendingResubmit;
            if (Y !== void 0) if (z0l({
              fence: Y,
              resubmitSkippedOffsetKey: n.getLatestResubmitSkippedOffsetKey?.()
            })) delete i.pendingResubmit;else {
              const pe = new Set(Y.discardedBubbleIds),
                me = U.conversationHeaders.some(be => pe.has(be.bubbleId) || be.serverBubbleId !== void 0 && pe.has(be.serverBubbleId)),
                fe = U.conversationHeaders.find(be => be.bubbleId === Y.anchorMessageId || be.serverBubbleId === Y.anchorMessageId);
              if (THf({
                fence: Y,
                containsDiscardedBubble: me,
                containsAnchor: fe !== void 0
              })) return "skipped_resubmit_pending";
              c || delete i.pendingResubmit;
            }
            const Q = Hg0(U.resolvePlaceholder, c ? this._backend.placeholderResolvers.get(t) : void 0),
              X = {
                ...U.conversationMap
              },
              ee = [...U.conversationHeaders],
              te = new Set(),
              ie = new Set();
            for (const pe of ee) {
              te.add(pe.bubbleId);
              const me = X[pe.bubbleId]?.toolFormerData?.toolCallId;
              me && ie.add(me);
            }
            const re = new Set(te);
            for (const pe of ee) pe.serverBubbleId !== void 0 && re.add(pe.serverBubbleId);
            const se = Jc(e.data.fullConversationHeadersOnly),
              oe = Jc(e.data.conversationMap),
              le = i.pendingClientFollowupBubbleIds,
              ce = [];
            for (let pe = se.length - 1; pe >= 0; pe--) {
              const me = se[pe],
                fe = oe[me.bubbleId];
              if (!(fe?.isOptimistic === !0 || le?.has(me.bubbleId) === !0) || te.has(me.bubbleId)) continue;
              const ge = fe?.toolFormerData?.toolCallId;
              ge && ie.has(ge) || fe !== void 0 && ce.unshift(me);
            }
            for (const pe of ce) {
              const me = oe[pe.bubbleId];
              if (me === void 0) continue;
              X[pe.bubbleId] = me, ee.push(pe), te.add(pe.bubbleId);
              const fe = me.toolFormerData?.toolCallId;
              fe && ie.add(fe);
            }
            ilf(i, re);
            const ae = i.pendingClientFollowupBubbles;
            if (ae !== void 0) for (const [pe, me] of [...ae]) {
              if (te.has(pe)) continue;
              const fe = {
                ...me
              };
              X[pe] = fe, ee.push(_R(fe)), te.add(pe), i.pendingClientFollowupBubbleIds ??= new Set(), i.pendingClientFollowupBubbleIds.add(pe), fe.isSteer === !0 && (i.optimisticSteerBubbleIds ??= new Set(), i.optimisticSteerBubbleIds.add(pe));
            }
            G?.dropUnpaintedDeltas();
            const de = U.latestAgentTurnRequestId,
              ue = Kf0({
                existingMap: oe,
                existingHeaders: se,
                nextMap: X,
                nextHeaders: ee,
                upsertKeyedRows: !c && this.instantiationService !== void 0 && yms(this.instantiationService)
              });
            return Am(() => {
              de !== void 0 && !c && e.setData("latestCloudAgentTurnRequestId", de), Yf0(e, ue), e.setData("todos", U.todos), e.data.conversationLoadError !== void 0 && e.setData("conversationLoadError", void 0);
              const pe = w0l(Q, e, this._handleManager);
              e.setData("onPlaceholderDisplayed", () => pe);
            }), H = !0, this._backend.placeholderResolvers.set(t, Q), i.lastHydratedTranscript = k, i.lastHydratedEventNotificationUiEnabled = b, i.lastHydratedLastTurnPending = S, zms({
              agentId: t,
              outcome: "applied",
              elapsedMs: Date.now() - N,
              metricsService: this.metricsService
            }), this._refreshPrLifecycleFromPaintedSubscriptionEvents(X), this._closeShownSubmitNowGaps?.(t, {
              fullConversationHeadersOnly: ee,
              conversationMap: X
            }, "hydrated"), "hydrated";
          } catch (l) {
            var o = l,
              a = !0;
          } finally {
            swl(s, o, a);
          }
        }
        async _hydrateAdmittedCustomModeFromStream(t, e, n) {
          if (n.getLatestAdmittedCustomModeStateBlobId === void 0) return;
          const i = n.getLatestAdmittedCustomModeStateBlobId();
          if (e.data.activeCustomMode?.lifecycle === "entered" || e.data.pendingExitedCustomMode != null) return;
          if (i === void 0 || i.length === 0) {
            if (!_Ek(e.data)) return;
            Am(() => {
              e.setData("activeCustomMode", null), e.setData("committedCustomMode", null), e.setData("pendingExitedCustomMode", null);
            });
            return;
          }
          let r;
          const s = RG(i);
          try {
            const p = await n.blobStore.getBlob(Yp(), i),
              f = n.getLatestAdmittedCustomModeStateBlobId();
            if (f === void 0 || RG(f) !== s) return;
            r = g9m.fromBinary(p);
          } catch (p) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: failed to hydrate admitted custom mode state", {
              agentId: t,
              blobId: s,
              error: p instanceof Error ? p : void 0
            });
            return;
          }
          const o = KYk(r);
          if (o === void 0) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: ignored invalid admitted custom mode state", {
              agentId: t,
              blobId: s,
              customModeId: r.id
            });
            return;
          }
          const a = YYk(o, o.sourcePath ?? o.fullPath),
            l = e.data.activeCustomMode,
            c = e.data.committedCustomMode,
            u = l == null,
            d = c != null && Nqe(c, a);
          if (u && d) return;
          const h = {
            mode: a,
            lifecycle: "active",
            ...(r.admittedByTurnId.length > 0 ? {
              customModeSessionId: r.admittedByTurnId
            } : {})
          };
          Am(() => {
            e.setData("activeCustomMode", h), e.setData("committedCustomMode", PZa({
              committed: e.data.committedCustomMode,
              draft: h
            }));
            const p = e.data.pendingExitedCustomMode;
            p != null && nXk(p, a) && e.setData("pendingExitedCustomMode", null);
          });
        }
        _activateForceSubmitStreamGate(t, e) {
          this._clearForceSubmitStreamGate(t);
          const n = this._ensurePerAgent(t);
          n.awaitingForcedUserMessageId = e, n.forceSubmitGateArmedAtMs = Date.now(), n.loadedAgent?.composerDataHandle.setData("pendingCloudInterruptAtMs", Date.now());
        }
        _clearForceSubmitStreamGate(t) {
          const e = this._perAgentState(t);
          delete e?.awaitingForcedUserMessageId, delete e?.forceSubmitGateArmedAtMs;
        }
        _clearPendingCloudInterrupt(t) {
          const e = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
          e !== void 0 && e.data.pendingCloudInterruptAtMs !== void 0 && e.setData("pendingCloudInterruptAtMs", void 0);
        }
        _releasePendingCloudInterruptOnUpdate(t, e) {
          (e.message.case === "userMessageAppended" || e.message.case === "turnEnded") && this._clearPendingCloudInterrupt?.(t);
        }
        _shouldSuppressUpdateDuringForceSubmitGate(t, e) {
          const n = this._perAgentState(t),
            i = n?.awaitingForcedUserMessageId;
          if (i === void 0) return !1;
          const r = n?.forceSubmitGateArmedAtMs;
          return r !== void 0 && Date.now() - r > pwl ? (this.structuredLogService.debug("background_composer", "CloudAgentRepository: force submit stream gate expired without the forced user message echo", {
            agentId: t,
            expectedMessageId: i
          }), this._clearForceSubmitStreamGate(t), !1) : e.message.case === "userMessageAppended" || e.message.case === "turnEnded" ? (this._clearForceSubmitStreamGate(t), !1) : !0;
        }
        async _onCloudAgentTodoCompleted(t) {
          const e = this._perAgentState(t)?.loadedAgent;
          if (!e || e.isDisposed) return;
          const n = e.workspaceFactory.workspace.value;
          n && (await e.planHandler.restorePlanTextModels(n));
        }
        async _onCloudAgentEditCompleted(t, e) {
          const n = this._perAgentState(t)?.loadedAgent;
          if (!n || n.isDisposed) return;
          const i = n.workspaceFactory.workspace.value;
          if (!i) return;
          const r = i.instantiationService.invokeFunction(c => c.get(kr).resolveRelativePath(e));
          if (r.path.endsWith(".ipynb")) {
            var s = [];
            try {
              const c = i.instantiationService.invokeFunction(d => d.get(nMe));
              await rwl(s, await c.resolve(r)).object.revert({
                force: !0,
                soft: !1
              });
              return;
            } catch (c) {
              var o = c,
                a = !0;
            } finally {
              swl(s, o, a);
            }
          }
          await i.instantiationService.invokeFunction(c => c.get(lv)).revert(r, {
            force: !0,
            soft: !1
          });
        }