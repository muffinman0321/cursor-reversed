async _hydrateConversationFromLatestState(e, t, n, i, r) {
          var s = [];
          try {
            const c = n.conversationState.value;
            if (!c) return "no_state";
            const l = r?.historySplice === !0,
              u = i.loadedAgent,
              h = n.getConversationStateOffsetKey?.();
            l || (this._syncContextTokenDetailsFromState(t, c), i.participantsByUserId = n.participantsByUserId);
            const p = i.preserveMigrationConversationUntilTurnsPresent === !0;
            if (p && c.turns.length === 0 && t.data.fullConversationHeadersOnly.length > 0) return "preserved_migration_empty_state";
            p && c.turns.length > 0 && delete i.preserveMigrationConversationUntilTurnsPresent, this._seedCloudSubagentKickoffPromptIfMissing?.(e, t);
            const g = t.data.createdFromBackgroundAgent?.kickoffMessageId,
              f = g === void 0 || CVh(g) || !xl(t.data.fullConversationHeadersOnly).some(ke => ke.bubbleId === g || ke.serverBubbleId === g) ? void 0 : g;
            c.turns.length > 0 && (this._cloudAgentCacheService.deletePendingKickoffPrompt(e), delete i.restoreFirstMessageAfterCreated);
            const v = this._cloudAgents.find(ke => ke.bcId === e),
              b = v?.source ?? this.getAgentHeader?.(e)?.cloudSource,
              y = q7e(b),
              w = v?.status,
              E = mT(w) || t.data.status === "generating",
              x = Gor(c);
            i.pendingResubmit !== void 0 && !TYt(i.pendingResubmit) && delete i.pendingResubmit;
            const A = i.lastHydratedTranscript !== void 0 && jor(i.lastHydratedTranscript, x) && i.lastHydratedEventNotificationUiEnabled === y && i.lastHydratedLastTurnPending === E;
            l || (t.setData("conversationState", c), w3o(t, c), this._setHeaderConversationState(e, c), this._applyActiveBranchTrackingFromState({
              agentId: e,
              handle: t,
              activeBranchName: c.activeBranchName,
              source: {
                kind: "checkpoint",
                stateCursor: h
              }
            }));
            const M = m3o({
              fence: i.pendingResubmit,
              resubmitSkippedOffsetKey: n.getLatestResubmitSkippedOffsetKey?.()
            });
            if (A && !M) return this._refreshPrLifecycleFromPaintedSubscriptionEvents(xl(t.data.conversationMap)), "unchanged";
            if (!l && PKh(i, t, h)) return S3o(i, t), "skipped_live_ahead";
            const D = K9t(t.data.subagentInfo?.sideChatSeedTurnCount ?? this._findKnownCloudAgent(e)?.sideChatInfo?.seedTurnCount, c.turns.length),
              L = r?.spliceTurnIndices;
            if (L !== void 0 && L.length === 0) return "unchanged";
            let O = L !== void 0 ? [...L] : NLo(i, c.turns, D);
            if (L !== void 0 && L.length > 0) {
              const ke = L[0];
              ke !== void 0 && o4h(i, c.turns, D, ke);
            }
            const F = i.lastHydratedTranscript;
            if (r?.onlyChangedTurns === !0 && F !== void 0 && i.pendingResubmit === void 0) {
              const ke = Math.max(D, m6_(F, c.turns) - 1);
              O = (O ?? Array.from({
                length: c.turns.length
              }, (Re, Ne) => Ne)).filter(Re => Re >= ke);
            }
            const H = Date.now(),
              B = (ke, Re) => {
                const Ne = eEe({
                    conversationState: c,
                    blobStore: n.blobStore,
                    instantiationService: this.instantiationService,
                    selectedContextService: this.selectedContextService,
                    structuredLogService: this.structuredLogService,
                    kickoffMessageId: f,
                    existingConversationMap: Re?.conversationMap ?? xl(t.data.conversationMap),
                    existingConversationHeaders: Re?.conversationHeaders ?? xl(t.data.fullConversationHeadersOnly),
                    enableLazyStepLoading: !0,
                    onlyLastStepForCompletedTurns: !0,
                    lastTurnPending: E,
                    backgroundComposerSource: b,
                    conversationParentAgentId: this._conversationParentAgentId(e, t),
                    resolveMessageSenderLabel: v4h({
                      viewerAuthId: this.cursorAuthenticationService.getCurrentAuthId(),
                      participantsByUserId: n.participantsByUserId
                    }),
                    latestSubagentRunsByParentToolCallId: n.getCurrentSubagentRunsByParentToolCallId,
                    skipLeadingTurns: D,
                    turnIndices: ke
                  }),
                  Ke = art(this.instantiationService, e);
                return Ke === void 0 ? Ne : Ne.then(qe => H4n(qe, Ke.hints, Ke.turnKeys));
              };
            let G = await B(O);
            if (l && i.loadedAgent !== u) return "skipped_stale_pipeline";
            if (!l && i.turnWindowSize !== void 0) {
              const ke = i.turnWindowSize,
                Re = Math.max(0, c.turns.length - D);
              G = (await n4h({
                currentLimit: i.turnWindowLimit ?? ke,
                pageSize: ke,
                availableTurns: Re,
                hydrated: G,
                populate: async (Ne, Ke) => (i.turnWindowLimit = Ne, O = NLo(i, c.turns, D) ?? [], B(O, Ke))
              })).hydrated;
            }
            const j = await q4_({
              handle: t,
              hydratedConversationMap: G.conversationMap,
              isStale: () => u !== void 0 && i.loadedAgent !== u
            });
            if (j === void 0) return "skipped_stale_pipeline";
            const q = G.conversationMap;
            let z = !1;
            const Y = () => {
                z || (z = !0, Yqh(t, j, q));
              },
              Z = E3o(s, {
                [Symbol.dispose]: Y
              }),
              X = !l,
              K = X ? i.interactionConsumer : void 0;
            if (X && (K !== void 0 && (await op(K.whenApplied(), lUn, () => this.structuredLogService.warn("background_composer", "CloudAgentRepository: Snapshot replace stopped waiting on in-flight stream updates", {
              agentId: e,
              waitMs: lUn
            }))), PKh(i, t, h))) return Y(), S3o(i, t), "skipped_live_ahead";
            const Q = i.pendingResubmit;
            if (Q !== void 0) if (m3o({
              fence: Q,
              resubmitSkippedOffsetKey: n.getLatestResubmitSkippedOffsetKey?.()
            })) delete i.pendingResubmit;else {
              const ke = new Set(Q.discardedBubbleIds),
                Re = G.conversationHeaders.some(Ke => ke.has(Ke.bubbleId) || Ke.serverBubbleId !== void 0 && ke.has(Ke.serverBubbleId)),
                Ne = G.conversationHeaders.find(Ke => Ke.bubbleId === Q.anchorMessageId || Ke.serverBubbleId === Q.anchorMessageId);
              if (EKh({
                fence: Q,
                containsDiscardedBubble: Re,
                containsAnchor: Ne !== void 0
              })) return "skipped_resubmit_pending";
              l || delete i.pendingResubmit;
            }
            const te = KU_(G.resolvePlaceholder, l ? this._backend.placeholderResolvers.get(e) : void 0),
              ee = {
                ...G.conversationMap
              },
              ne = [...G.conversationHeaders],
              oe = new Set(),
              ce = new Set();
            for (const ke of ne) {
              oe.add(ke.bubbleId);
              const Re = ee[ke.bubbleId]?.toolFormerData?.toolCallId;
              Re && ce.add(Re);
            }
            const le = new Set(oe);
            for (const ke of ne) ke.serverBubbleId !== void 0 && le.add(ke.serverBubbleId);
            const ue = xl(t.data.fullConversationHeadersOnly),
              de = xl(t.data.conversationMap),
              pe = i.pendingClientFollowupBubbleIds,
              fe = [];
            for (let ke = ue.length - 1; ke >= 0; ke--) {
              const Re = ue[ke],
                Ne = de[Re.bubbleId];
              if (!(Ne?.isOptimistic === !0 || pe?.has(Re.bubbleId) === !0) || oe.has(Re.bubbleId)) continue;
              const qe = Ne?.toolFormerData?.toolCallId;
              qe && ce.has(qe) || Ne !== void 0 && fe.unshift(Re);
            }
            for (const ke of fe) {
              const Re = de[ke.bubbleId];
              if (Re === void 0) continue;
              ee[ke.bubbleId] = Re, ne.push(ke), oe.add(ke.bubbleId);
              const Ne = Re.toolFormerData?.toolCallId;
              Ne && ce.add(Ne);
            }
            tgh(i, le);
            const me = i.pendingClientFollowupBubbles;
            if (me !== void 0) for (const [ke, Re] of [...me]) {
              if (oe.has(ke)) continue;
              const Ne = {
                ...Re
              };
              ee[ke] = Ne, ne.push(jE(Ne)), oe.add(ke), i.pendingClientFollowupBubbleIds ??= new Set(), i.pendingClientFollowupBubbleIds.add(ke), Ne.isSteer === !0 && (i.optimisticSteerBubbleIds ??= new Set(), i.optimisticSteerBubbleIds.add(ke));
            }
            K?.dropUnpaintedDeltas();
            const Ce = G.latestAgentTurnRequestId,
              ye = eU_({
                existingMap: de,
                existingHeaders: ue,
                nextMap: ee,
                nextHeaders: ne,
                upsertKeyedRows: !l && this.instantiationService !== void 0 && vor(this.instantiationService)
              });
            return bh(() => {
              Ce !== void 0 && !l && t.setData("latestCloudAgentTurnRequestId", Ce), tU_(t, ye), t.setData("todos", G.todos), t.data.conversationLoadError !== void 0 && t.setData("conversationLoadError", void 0);
              const ke = Nzh(te, t, this._handleManager);
              t.setData("onPlaceholderDisplayed", () => ke);
            }), z = !0, this._backend.placeholderResolvers.set(e, te), i.lastHydratedTranscript = x, i.lastHydratedEventNotificationUiEnabled = y, i.lastHydratedLastTurnPending = E, Hor({
              agentId: e,
              outcome: "applied",
              elapsedMs: Date.now() - H,
              metricsService: this.metricsService
            }), this._refreshPrLifecycleFromPaintedSubscriptionEvents(ee), this._closeShownSubmitNowGaps?.(e, {
              fullConversationHeadersOnly: ne,
              conversationMap: ee
            }, "hydrated"), "hydrated";
          } catch (c) {
            var o = c,
              a = !0;
          } finally {
            I3o(s, o, a);
          }
        }
        async _hydrateAdmittedCustomModeFromStream(e, t, n) {
          if (n.getLatestAdmittedCustomModeStateBlobId === void 0) return;
          const i = n.getLatestAdmittedCustomModeStateBlobId();
          if (t.data.activeCustomMode?.lifecycle === "entered" || t.data.pendingExitedCustomMode != null) return;
          if (i === void 0 || i.length === 0) {
            if (!vYv(t.data)) return;
            bh(() => {
              t.setData("activeCustomMode", null), t.setData("committedCustomMode", null), t.setData("pendingExitedCustomMode", null);
            });
            return;
          }
          let r;
          const s = k4(i);
          try {
            const g = await n.blobStore.getBlob(Vh(), i),
              f = n.getLatestAdmittedCustomModeStateBlobId();
            if (f === void 0 || k4(f) !== s) return;
            r = X7d.fromBinary(g);
          } catch (g) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: failed to hydrate admitted custom mode state", {
              agentId: e,
              blobId: s,
              error: g instanceof Error ? g : void 0
            });
            return;
          }
          const o = E1_(r);
          if (o === void 0) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: ignored invalid admitted custom mode state", {
              agentId: e,
              blobId: s,
              customModeId: r.id
            });
            return;
          }
          const a = I1_(o, o.sourcePath ?? o.fullPath),
            c = t.data.activeCustomMode,
            l = t.data.committedCustomMode,
            u = c == null,
            h = l != null && i7e(l, a);
          if (u && h) return;
          const p = {
            mode: a,
            lifecycle: "active",
            ...(r.admittedByTurnId.length > 0 ? {
              customModeSessionId: r.admittedByTurnId
            } : {})
          };
          bh(() => {
            t.setData("activeCustomMode", p), t.setData("committedCustomMode", Cgo({
              committed: t.data.committedCustomMode,
              draft: p
            }));
            const g = t.data.pendingExitedCustomMode;
            g != null && D1_(g, a) && t.setData("pendingExitedCustomMode", null);
          });
        }
        _activateForceSubmitStreamGate(e, t) {
          this._clearForceSubmitStreamGate(e);
          const n = this._ensurePerAgent(e);
          n.awaitingForcedUserMessageId = t, n.forceSubmitGateArmedAtMs = Date.now(), n.loadedAgent?.composerDataHandle.setData("pendingCloudInterruptAtMs", Date.now());
        }
        _clearForceSubmitStreamGate(e) {
          const t = this._perAgentState(e);
          delete t?.awaitingForcedUserMessageId, delete t?.forceSubmitGateArmedAtMs;
        }
        _clearPendingCloudInterrupt(e) {
          const t = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
          t !== void 0 && t.data.pendingCloudInterruptAtMs !== void 0 && t.setData("pendingCloudInterruptAtMs", void 0);
        }
        _releasePendingCloudInterruptOnUpdate(e, t) {
          (t.message.case === "userMessageAppended" || t.message.case === "turnEnded") && this._clearPendingCloudInterrupt?.(e);
        }
        _shouldSuppressUpdateDuringForceSubmitGate(e, t) {
          const n = this._perAgentState(e),
            i = n?.awaitingForcedUserMessageId;
          if (i === void 0) return !1;
          const r = n?.forceSubmitGateArmedAtMs;
          return r !== void 0 && Date.now() - r > N3o ? (this.structuredLogService.debug("background_composer", "CloudAgentRepository: force submit stream gate expired without the forced user message echo", {
            agentId: e,
            expectedMessageId: i
          }), this._clearForceSubmitStreamGate(e), !1) : t.message.case === "userMessageAppended" || t.message.case === "turnEnded" ? (this._clearForceSubmitStreamGate(e), !1) : !0;
        }
        async _onCloudAgentTodoCompleted(e) {
          const t = this._perAgentState(e)?.loadedAgent;
          if (!t || t.isDisposed) return;
          const n = t.workspaceFactory.workspace.value;
          n && (await t.planHandler.restorePlanTextModels(n));
        }
        async _onCloudAgentEditCompleted(e, t) {
          const n = this._perAgentState(e)?.loadedAgent;
          if (!n || n.isDisposed) return;
          const i = n.workspaceFactory.workspace.value;
          if (!i) return;
          const r = i.instantiationService.invokeFunction(l => l.get(ei).resolveRelativePath(t));
          if (r.path.endsWith(".ipynb")) {
            var s = [];
            try {
              const l = i.instantiationService.invokeFunction(h => h.get(XG));
              await E3o(s, await l.resolve(r)).object.revert({
                force: !0,
                soft: !1
              });
              return;
            } catch (l) {
              var o = l,
                a = !0;
            } finally {
              I3o(s, o, a);
            }
          }
          await i.instantiationService.invokeFunction(l => l.get(tm)).revert(r, {
            force: !0,
            soft: !1
          });
        }