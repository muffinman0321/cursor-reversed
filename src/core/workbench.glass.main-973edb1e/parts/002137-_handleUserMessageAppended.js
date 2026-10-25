async _handleUserMessageAppended(t, e, n, i) {
          if (!n.userMessage) return;
          const r = this._agentRecords?.get(t);
          r?.pendingResubmit?.newBubbleId === n.userMessage.messageId && delete r.pendingResubmit;
          const s = n.userMessage.messageId || xi(),
            o = this._cloudAgents.find(b => b.bcId === t)?.source ?? this.getAgentHeader?.(t)?.cloudSource,
            a = Gat(o),
            l = s ? e.data.conversationMap[s] : void 0;
          if (l?.type === qr.HUMAN) {
            if (DHf(e, l.bubbleId) && this._settleStalePendingAskQuestions?.(t, e), this._markPendingClientFollowupBubbleConfirmed?.(t, s), a) {
              const S = QAn(o, n.userMessage),
                k = l.eventNotification;
              if (!Eyf(k, S)) {
                e.setData("conversationMap", l.bubbleId, "eventNotification", S), this._refreshPrLifecycleFromSubscriptionEvent(S);
                const w = e.data.fullConversationHeadersOnly.findIndex(T => T.bubbleId === l.bubbleId);
                w >= 0 && e.setData("fullConversationHeadersOnly", uJ(w, _R({
                  ...l,
                  eventNotification: S
                })));
              }
            }
            const b = ile(n.userMessage.simulatedMsgReason, n.userMessage.simulatedMessageMetadata);
            if (b !== void 0) {
              l.isSimulatedMsg !== !0 && e.setData("conversationMap", l.bubbleId, "isSimulatedMsg", !0), l.simulatedMsgReason === void 0 && e.setData("conversationMap", l.bubbleId, "simulatedMsgReason", b.simulatedMsgReason);
              const S = exi(n.userMessage.simulatedMessageMetadata),
                k = _Wk(S, l.simulatedMessageMetadata);
              k !== void 0 && k !== l.simulatedMessageMetadata && e.setData("conversationMap", l.bubbleId, "simulatedMessageMetadata", k);
            }
            if (n.userMessage.selectedContext?.selectedImages !== void 0 && n.userMessage.selectedContext.selectedImages.length > 0) {
              const S = await ZAn(Yp(), n.userMessage.selectedContext, i?.blobStore ?? {
                getBlob: async () => {
                  throw new Error("Blob store unavailable for user message context hydration");
                }
              }, this.structuredLogService);
              if (S.images !== void 0) {
                const k = await this.selectedContextService.getContextObjectFromPopulatedConversationMessage({
                  ...l,
                  ...S
                }, n.userMessage.selectedContext);
                e.setData("conversationMap", l.bubbleId, "images", S.images), e.setData("conversationMap", l.bubbleId, "context", {
                  ...(l.context ?? Ly()),
                  selectedImages: k.selectedImages
                });
              }
            }
            const y = this._perAgentState(t)?.optimisticSteerBubbleIds;
            y?.delete(s) && y.size === 0 && delete this._perAgentState(t)?.optimisticSteerBubbleIds;
            return;
          }
          if (e.data.fullConversationHeadersOnly.some(b => b.bubbleId === s)) return;
          const c = n.userMessage.selectedContext ? await ZAn(Yp(), n.userMessage.selectedContext, i?.blobStore ?? {
              getBlob: async () => {
                throw new Error("Blob store unavailable for user message context hydration");
              }
            }, this.structuredLogService) : {},
            u = n.userMessage.richText && mzt(n.userMessage.richText),
            d = QAn(o, n.userMessage);
          this._refreshPrLifecycleFromSubscriptionEvent(d);
          const h = ile(n.userMessage.simulatedMsgReason, n.userMessage.simulatedMessageMetadata),
            p = await this.selectedContextService.getContextObjectFromPopulatedConversationMessage({
              ...Q_(),
              type: qr.HUMAN,
              text: n.userMessage.text,
              richText: u,
              bubbleId: s,
              serverBubbleId: n.userMessage.messageId,
              ...c
            }, n.userMessage.selectedContext),
            f = this._perAgentState(t)?.optimisticSteerBubbleIds,
            g = n.userMessage.turnSteer === !0 || f?.has(s) === !0,
            _ = {
              ...c,
              ...h,
              ...(d !== void 0 ? {
                eventNotification: d
              } : {}),
              ...(g ? {
                isSteer: !0
              } : {}),
              ...(n.userMessage.sentByAgentId ? {
                sentByAgentId: n.userMessage.sentByAgentId
              } : {}),
              ...(n.userMessage.sender !== void 0 ? {
                sender: n.userMessage.sender
              } : {}),
              ...(n.userMessage.sentByVoiceCall && {
                sentByVoiceCall: !0
              }),
              ...(n.userMessage.replyTo ? {
                replyTo: n.userMessage.replyTo
              } : {})
            };
          this._appendUserMessageToHandle(e, {
            bubbleId: s,
            serverBubbleId: n.userMessage.messageId,
            text: n.userMessage.text,
            richText: u,
            messageFields: _,
            context: p,
            insertBeforeTrailingFollowupsForAgentId: t
          });
        }
        _trackPendingClientFollowupBubble(t, e, n) {
          const i = this._ensurePerAgent(t);
          i.pendingClientFollowupBubbleIds ??= new Set(), i.pendingClientFollowupBubbleIds.add(e), i.pendingClientFollowupBubbles ??= new Map(), i.pendingClientFollowupBubbles.set(e, {
            ...n
          });
        }
        _markPendingClientFollowupBubbleConfirmed(t, e) {
          const n = this._perAgentState(t)?.pendingClientFollowupBubbles,
            i = n?.get(e);
          if (n === void 0 || i === void 0) return;
          const r = {
            ...i,
            isOptimistic: !1
          };
          delete r.isPendingInterrupt, delete r.isDisplayOnly, n.set(e, r);
        }
        _untrackPendingClientFollowupBubble(t, e) {
          const n = this._perAgentState(t);
          if (!n) return;
          const i = n.pendingClientFollowupBubbles;
          if (i?.get(e)?.isOptimistic === !1) return;
          i?.delete(e) === !0 && i.size === 0 && delete n.pendingClientFollowupBubbles;
          const r = n.pendingClientFollowupBubbleIds;
          r?.delete(e) && r.size === 0 && delete n.pendingClientFollowupBubbleIds;
        }
        _appendUserMessageToHandle(t, e) {
          if (t.data.fullConversationHeadersOnly.some(o => o.bubbleId === e.bubbleId)) return;
          const n = {
              ...Q_(),
              type: qr.HUMAN,
              text: e.text,
              richText: e.richText,
              bubbleId: e.bubbleId,
              serverBubbleId: e.serverBubbleId,
              ...(e.messageFields ?? {}),
              context: SS(e.context ?? Ly())
            },
            i = t.data.fullConversationHeadersOnly;
          let r = i.length;
          const s = e.insertBeforeTrailingFollowupsForAgentId;
          if (s !== void 0) {
            const o = this._perAgentState(s)?.pendingClientFollowupBubbleIds;
            for (let a = i.length - 1; a >= 0; a--) {
              const l = i[a];
              if (l.type !== qr.HUMAN || !(t.data.conversationMap[l.bubbleId]?.isOptimistic === !0 || o?.has(l.bubbleId) === !0)) break;
              r = a;
            }
          }
          Am(() => {
            t.setData("conversationMap", n.bubbleId, n);
            const o = _R(n);
            r < i.length ? t.setData("fullConversationHeadersOnly", [...i.slice(0, r), o, ...i.slice(r)]) : t.setData("fullConversationHeadersOnly", r, o);
          }), e.agentIdForPendingFollowup !== void 0 && n.isOptimistic === !0 && this._trackPendingClientFollowupBubble(e.agentIdForPendingFollowup, e.bubbleId, n), n.isOptimistic !== !0 && this._settleStalePendingAskQuestions?.(e.insertBeforeTrailingFollowupsForAgentId ?? e.agentIdForPendingFollowup ?? t.composerId, t);
        }
        _clearEditingStateIfStale(t, e, n) {
          (this._queueItemEditLeases.get(t)?.followupId === n || e.data.editingQueueItemId === n) && (e.setData("editingQueueItemSnapshot", void 0), e.data.inputEditSession?.kind === "queue-item" && e.data.inputEditSession.targetId === n && e.setData("inputEditSession", void 0), this._setQueueItemEditingForAgent(t, n, !1).catch(() => {}));
        }
        _removeQueueItemFromHandle(t, e, n) {
          const i = e.data.queueItems ?? [],
            r = i.filter(s => s.id !== n);
          r.length !== i.length && u4e(e, this._perAgentState?.(t), r), this._clearEditingStateIfStale(t, e, n);
        }
        _onComposerLeftGenerating(t, e, n, i) {
          if (!e || !n || e.data.status === "generating") return;
          this._onDidEndCloudAgentTurn?.fire(t);
          const r = this._generatingOnlyFromCachedList?.delete(t) === !0,
            s = this._perAgentState?.(t),
            o = this._cloudAgents?.find(p => p.bcId === t) ?? this._loadableSubagents?.get(t),
            a = s?.loadedAgent?.backgroundComposerData;
          if (s?.optimisticStatusTransition !== void 0 || o?.isKilled === !0 || a?.isKilled === !0) return;
          const c = a?.status ?? o?.status,
            u = !!o?.managerAgentId?.trim(),
            d = c !== Io.ERROR && i.workflowStatus !== Oh.ERROR && i.workflowStatus !== Oh.WAITING_FOR_BACKGROUND_WORK,
            h = i.isArchived || i.workflowStatus === Oh.ARCHIVED || o?.isArchived === !0;
          d && !h && !r && !u && this.composerDataService.getComposerCapability(e, lo.CHIMES)?.chimeIfTurnFinished(), this._optimisticallyStartNextQueuedFollowup(t, e);
        }
        _optimisticallyStartNextQueuedFollowup(t, e) {
          const n = e.data.queueItems ?? [],
            i = n[0];
          if (!i || !YFe(i)) return;
          const r = this._queueItemEditLeases.get(t);
          if (r?.followupId === i.id) {
            r.deferredStart = !0;
            return;
          }
          u4e(e, this._perAgentState?.(t), n.slice(1));
          const s = ile(i.simulatedMsgReason, i.simulatedMessageMetadata, {
            includeEmptyMetadata: !0
          });
          this._appendUserMessageToHandle(e, {
            bubbleId: i.id,
            serverBubbleId: i.id,
            text: i.query,
            richText: i.richText,
            context: i.contextOverride,
            messageFields: {
              ...s,
              isOptimistic: !0,
              ...(i.sentByVoiceCall && {
                sentByVoiceCall: !0
              }),
              ...(i.replyTo !== void 0 && {
                replyTo: i.replyTo
              })
            },
            agentIdForPendingFollowup: t
          });
        }
        async _submitMessage(t, e, n, i) {
          const r = i?.forceBubbleId ?? xi(),
            s = this._getCloudAgentStatus(t);
          xPn(e, "followup_submit", {
            images: i?.images
          }), fPi(s);
          const o = this._perAgentState(t)?.loadedAgent?.backgroundComposerData?.workflowStatus,
            a = HKt({
              legacyStatus: s,
              workflowStatus: o
            }),
            l = this._perAgentState(t)?.loadedAgent?.composerDataHandle,
            c = l?.data.unifiedMode,
            u = this._perAgentState(t)?.pendingCreationQueueState?.isCreating === !0;
          u && Tv0(i);
          const d = K0l(this.experimentService, i),
            h = d ?? r,
            p = r,
            f = PHf(i),
            g = this.configurationService.getValue(dW),
            _ = this.configurationService.getValue(xAe),
            b = i?.modifierKeyStatus !== void 0 && JRn(i.modifierKeyStatus),
            y = (l?.data.queueItems?.length ?? 0) > 0,
            S = lvl({
              legacyStatus: s,
              workflowStatus: o,
              hasPendingQueueItems: y
            }) && i?.forceSubmit !== !0 && d === void 0,
            k = S && !b && (i?.preferSteer === !0 || this._shouldSubmitProjectFollowupAsSteer(t, l?.data, f, g === "steer")),
            w = Bgl({
              newMessageBehavior: g,
              manualSendBehavior: _,
              isAlternate: b
            }),
            T = S && (w.behavior === "steer" || k) && this._isQueueSteeringAvailableForAgent(t),
            I = ZRf({
              newMessageBehavior: g,
              manualSendBehavior: _,
              isAlternate: b,
              isSimulatedSubmission: i?.simulatedMsgReason !== void 0,
              isSteeringAvailable: T,
              preferSteerForPrimary: k,
              mustPreserveQueue: o === Oh.WAITING_FOR_BACKGROUND_WORK && y
            }),
            A = u && f && d === void 0 && Fgl(this._findKnownCloudAgent(t), l?.data) ? this._steersIntoProjectKickoff(t, f) ? "steer" : "queue" : void 0,
            P = A === "queue" || A === void 0 && S && (I === "queue" || I === "stop-and-send" && i?.modifierKeyStatus === void 0),
            M = A === void 0 && S && I === "steer",
            N = M && f && XRf({
              cloudAgent: this._findKnownCloudAgent(t),
              composer: l?.data
            }),
            O = i?.richText;
          EHf({
            agentState: this._perAgentState(t),
            resubmitFromMessageId: d,
            willQueue: P
          });
          const U = l !== void 0 && f && !M && !u && d === void 0 ? this._supersedePendingQuestionnaireForFollowup(t, l) : void 0;
          if (P) {
            try {
              const G = this._runOptimisticQueueMutation(t, Y => Y.some(Q => Q.id === p) ? Y : [...Y, Z0l({
                id: p,
                message: e,
                richText: O,
                options: i,
                unifiedMode: c
              })], async () => {
                await this._awaitPendingCloudResubmitRelease(t), await this._sendFollowupRequest(t, e, h, p, {
                  ...i,
                  richText: O
                });
              });
              this._trackInFlightQueueAdd(t, p, G), await G;
            } catch (G) {
              throw U?.restore(), G;
            }
            U?.commit();
            return;
          }
          let j,
            $,
            H,
            W = !1,
            z,
            K;
          try {
            if (M || (bMe(l, !1), l !== void 0 && l.data.status !== "generating" && l.setData("status", "generating"), K = this._maybeBeginOptimisticSubmitStatusTransition?.(t), z = this._beginOptimisticParkedFollowupTurn?.(t, h)), !M && a && n && this._activateForceSubmitStreamGate(t, h), d !== void 0) {
              const G = this._ensurePerAgent(t);
              if ($ = G.pendingResubmit, !l) throw new Error("Cannot edit and resubmit without a loaded conversation.");
              if (j = $Lk(l, d, G), j === void 0) throw new Error("The message is no longer available to edit and resubmit.");
              H = {
                anchorMessageId: d,
                newBubbleId: h,
                discardedBubbleIds: [...new Set([...($?.discardedBubbleIds ?? []), ...j.discardedBubbleIds])],
                armedAtMs: Date.now(),
                streamOffsetAtSubmit: n?.getLatestOffsetKey(),
                resubmitSkippedOffsetKeyAtSubmit: n?.getLatestResubmitSkippedOffsetKey?.()
              }, G.pendingResubmit = H;
            }
            if (l) {
              const Y = {
                isOptimistic: !0,
                ...(ile(i?.simulatedMsgReason, i?.simulatedMessageMetadata, {
                  includeEmptyMetadata: !0,
                  defaultToEmptyMetadata: !0
                }) ?? {}),
                ...(i?.sentByVoiceCall && {
                  sentByVoiceCall: !0
                }),
                ...(i?.replyTo !== void 0 && {
                  replyTo: i.replyTo
                }),
                ...(M ? {
                  isSteer: !0,
                  ...(N ? {
                    isProjectKickoffSteer: !0
                  } : {})
                } : {})
              };
              if (this._appendUserMessageToHandle(l, {
                bubbleId: h,
                serverBubbleId: h,
                text: e,
                richText: O,
                context: i?.context ?? l.data.context,
                messageFields: Y,
                agentIdForPendingFollowup: t
              }), M) {
                const Q = this._ensurePerAgent(t);
                Q.optimisticSteerBubbleIds ??= new Set(), Q.optimisticSteerBubbleIds.add(h);
              }
              W = !0, this._recoverLoadedAgentStreamIfNeeded(t, "submit");
            }
            if (n && !i?._internalPreserveDraft && l?.setData("context", Ly()), !M && d === void 0 && this._parkDirectFollowupWhileCreating(t, {
              queueItemId: p,
              message: e,
              richText: O,
              options: i,
              unifiedMode: c
            })) return;
            M || (await new Promise(G => setTimeout(G, 0))), await this._followupAdmissionSequencer.queue(t, async () => {
              M && (await this._awaitInteractionResumeBeforeSteer?.(t)), await this._sendFollowupRequest(t, e, h, p, {
                ...i,
                richText: O
              }, !M, M);
            }), j !== void 0 && Uss(gIt(this.instantiationService, t)?.hints, j.removedTurnKeys), U?.commit();
          } catch (G) {
            if (U?.restore(), z?.(), !M && a && (this._clearForceSubmitStreamGate(t), this._clearPendingCloudInterrupt?.(t)), j !== void 0) {
              W && this._untrackPendingClientFollowupBubble(t, h);
              const Y = this._perAgentState(t);
              Y !== void 0 && Y.pendingResubmit === H && ($ === void 0 ? delete Y.pendingResubmit : Y.pendingResubmit = $, j.restore());
            }
            throw new APn(G, j === void 0 && W ? h : void 0, j === void 0, K);
          }
        }
        async _awaitInteractionResumeBeforeSteer(t) {
          const e = Date.now() + cwl;
          for (;;) {
            const n = this._perAgentState(t),
              i = n?.interactionResumeTransition;
            if (i === void 0) return;
            if (n?.optimisticStatusTransition !== i) {
              delete n?.interactionResumeTransition;
              return;
            }
            if (Date.now() >= e) return;
            await pd(oWf);
          }
        }
        async _awaitPendingCloudResubmitRelease(t) {
          for (;;) {
            const e = this._perAgentState(t)?.pendingResubmit;
            if (e === void 0 || !CHf(e)) return;
            await pd(sWf);
          }
        }
        _parkDirectFollowupWhileCreating(t, e) {
          return this._perAgentState(t)?.pendingCreationQueueState?.isCreating !== !0 ? !1 : this._appendPendingCreationSubmitNowItem(t, Z0l({
            id: e.queueItemId,
            message: e.message,
            richText: e.richText,
            options: e.options,
            unifiedMode: e.unifiedMode
          }));
        }
        _appendPendingCreationSubmitNowItem(t, e) {
          const n = this._perAgentState(t)?.pendingCreationQueueState;
          return n?.isCreating !== !0 ? !1 : (n.submitNowItems.some(i => i.id === e.id) || (n.submitNowItems = [...n.submitNowItems, Ufs(e)], this._persistPendingCreationQueueState(t)), !0);
        }
        async _sendFollowupRequest(t, e, n, i, r, s = !1, o = !1) {
          const a = xi(),
            l = Date.now(),
            c = o ? "direct_steer" : s ? "force_submit" : "queued";
          let u = "preflight";
          const d = this._getCloudAgentStatus(t),
            h = this._findKnownCloudAgent(t),
            f = this._perAgentState(t)?.loadedAgent,
            g = f?.composerDataHandle;
          let _ = !1;
          const b = pIi(),
            y = Jp0({
              numCompletedTurns: this._backend?.activeStreams?.get(t)?.getLatestNumCompletedTurns?.()
            }),
            S = o ? $ms : c8f(this.analyticsService, {
              bcId: t,
              turnNumber: y,
              attemptType: "followup"
            });
          try {
            xPn(e, "followup_submit", {
              images: r?.images
            }), fPi(d);
            const k = this.aiService.backgroundComposerSyncClient,
              w = this._pendingModelOverrides.get(t),
              T = r?.modelConfig ?? g?.data.modelConfig ?? this.modelConfigService.getModelConfig("background-composer"),
              I = this.modelConfigService.fixupModelConfigForCurrentFlag(T);
            let A, P;
            w !== void 0 && ({
              requestedModel: A,
              legacyModelDetails: P
            } = await c0l(this.modelConfigService, this.aiService, w), _ = A !== void 0);
            const M = f?.workspaceFactory;
            M !== void 0 && M.workspace.value === void 0 && M.load(Oc.Unknown).catch(() => {});
            const N = M !== void 0 ? M.workspace.value === void 0 || M.noRepo === !0 : !1,
              O = r?.context ?? g?.data.context ?? Ly(),
              U = V0l(O, ee => this.getAgentHeader(ee)?.name.value),
              j = await this._buildSelectedContextForComposer(O, g?.composerId ?? t, r?.images ?? [], {
                messageText: e,
                disableIdeState: N,
                diffTabGitAction: r?.diffTabGitAction,
                documentFiles: r?.documents ?? [],
                activeCustomMode: r?.activeCustomMode,
                trackSubmittedSlashSubjects: r?.simulatedMsgReason === void 0,
                promptUploadCleanup: b
              }),
              $ = r?.simulatedMsgReason,
              H = exi(r?.simulatedMessageMetadata),
              W = ile($, r?.simulatedMessageMetadata, {
                includeEmptyMetadata: !0,
                defaultToEmptyMetadata: !0
              }),
              z = r?.unifiedModeOverride ?? g?.data.unifiedMode,
              K = Q0l(this.experimentService, ZCe(z), r ?? {});
            o && (j.pastChats = U);
            const G = new Qk({
                text: e,
                richText: r?.richText,
                messageId: n,
                selectedContext: j,
                customModeIntent: o ? void 0 : K.customModeIntent,
                ...(W ?? {}),
                sentByVoiceCall: r?.sentByVoiceCall,
                replyTo: r?.replyTo
              }),
              {
                conversationAction: Y
              } = n2n(G, z, {
                modeOverride: o ? void 0 : K.modeOverride
              }),
              Q = new ky({
                type: qr.HUMAN,
                bubbleId: i,
                text: e,
                richText: r?.richText,
                pastChats: U,
                pastChatsExplicitlySet: !0,
                sentByVoiceCall: r?.sentByVoiceCall,
                replyTo: r?.replyTo,
                ...($ !== void 0 && $ !== Ou.UNSPECIFIED && {
                  isSimulatedMsg: !0,
                  simulatedMsgReason: $,
                  ...(H !== void 0 && {
                    simulatedMessageMetadata: H
                  })
                })
              });
            if (u = "submit_rpc", this._debugFailNextFollowupSubmit.delete(t)) throw new Ts("Debug simulated cloud agent follow-up submit failure", tr.Unavailable);
            const X = {
              headers: {
                ...bh(a),
                ...Vat(!0)
              }
            };
            if (o) {
              const ee = await k.injectBackgroundComposerContext(new dCi({
                bcId: t,
                injectContextAction: new evn({
                  injectionId: i,
                  payload: {
                    case: "userContext",
                    value: new DTr({
                      userMessage: G
                    })
                  }
                }),
                source: Ll.GLASS
              }), X);
              if (ee.outcome === Iqe.QUEUED && this._markForegroundToolsForAdmittedCloudSteer(g, i), ee.outcome !== Iqe.QUEUED && ee.outcome !== Iqe.QUEUED_FOR_NEXT_TURN) throw new Error("Project steering was not admitted by the active run");
              ee.outcome === Iqe.QUEUED_FOR_NEXT_TURN && this._retagSteerFallbackToFollowup(t, {
                bubbleId: n,
                followupId: i,
                fallbackReason: ee.fallbackReason,
                queueItem: Z0l({
                  id: i,
                  message: e,
                  richText: r?.richText,
                  options: r,
                  unifiedMode: z
                })
              });
            } else await k.addAsyncFollowupBackgroundComposer(new Eqe({
              bcId: t,
              synchronous: s,
              followupMessage: Q,
              followupConversationAction: Y,
              requestedModel: A,
              modelDetails: P,
              useExperimentalModelOptOut: I.useExperimentalModelOptOut === !0 ? !0 : void 0,
              followupSource: Ll.GLASS,
              followupId: i,
              resubmitFromMessageId: K0l(this.experimentService, r)
            }), X);
            if (b.disarm(), !o && w !== void 0 && this._pendingModelOverrides.clearIfSame(t, w), h?.source === Ll.AS_SUBAGENT_FROM_LOCAL) {
              const ee = ($ === void 0 || $ === Ou.UNSPECIFIED) && r?.conversationActionOverride === void 0 ? "user_driven_interactive_child" : "notification_driven_interactive_child";
              this._cloudSubagentCompletionLedger.recordPendingNotificationContext(t, i, ee);
            }
            S.disarm(), this._recordCloudAgentFollowupSubmitOutcome({
              outcome: "success",
              bcId: t,
              requestId: a,
              durationMs: Date.now() - l,
              phase: u,
              followupId: i,
              messageId: n,
              cloudAgentStatus: d,
              submitMode: c,
              hasComposerHandle: g !== void 0,
              hasLoadedAgent: f !== void 0,
              useRequestedModels: _
            }), o || jfs(g, K.stateToCommit), this._recoverLoadedAgentStreamIfNeeded(t, "followup_submitted");
          } catch (k) {
            await b.abortAll();
            const w = k instanceof Ts ? vL(k) : void 0,
              T = L2n({
                error: k,
                errorDetail: w
              }),
              I = d8f({
                error: k,
                errorDetail: w
              });
            if (I !== void 0) S.close(I.terminalReason, I.errorType, gPn(k, T.connectErrorCodeName));else if (u === "preflight") {
              const A = jms(T.outcome) ?? "client_error";
              S.close(A, A === "client_error" ? "followup_preflight_failed" : void 0, A === "client_error" ? gPn(k, T.connectErrorCodeName) : void 0);
            } else a8f(T.outcome) ? S.close(jms(T.outcome) ?? "client_error", `followup_rpc_${T.outcome}`, gPn(k, T.connectErrorCodeName)) : S.disarm();
            throw this._recordCloudAgentFollowupSubmitOutcome({
              outcome: T.outcome,
              bcId: t,
              requestId: a,
              durationMs: Date.now() - l,
              phase: u,
              error: k,
              classification: T,
              followupId: i,
              messageId: n,
              cloudAgentStatus: d,
              submitMode: c,
              hasComposerHandle: g !== void 0,
              hasLoadedAgent: f !== void 0,
              useRequestedModels: _
            }), k;
          }
        }
        async _buildSelectedContextForComposer(t, e, n, i) {
          const r = bMr(Gzm(t));
          delete r.selectedImages;
          const s = i?.activeCustomMode,
            o = s?.lifecycle === "active" ? s.mode.skillFilename : void 0;
          r.cursorRules = r.cursorRules?.filter(p => !Pkl(p.filename) && p.filename !== o);
          const a = Gzt({
              ...wF(this.modelConfigService.getModelConfig("background-composer"), e),
              context: r
            }),
            l = {
              ...Q_(),
              text: i?.messageText ?? "",
              context: r
            },
            c = await this.instantiationService.invokeFunction(p => p.get(s5).buildComposerSelectedContext(Yp(), a, {
              bubble: l,
              disableIdeState: i?.disableIdeState,
              diffTabGitAction: i?.diffTabGitAction,
              trackSubmittedSlashSubjects: i?.trackSubmittedSlashSubjects === !0
            })),
            u = i?.documentFiles ?? [],
            d = await this._resolvePromptUploadOptions(n.length > 0 || u.length > 0, i?.signal),
            h = d === void 0 ? void 0 : {
              ...d,
              cleanup: i?.promptUploadCleanup ?? pIi()
            };
          return n.length > 0 && (c.selectedImages = await this._convertFilesToSelectedImages([...n], h)), u.length > 0 && (c.selectedDocuments = await this._convertFilesToSelectedDocuments([...u], h)), c.cursorCommands !== void 0 && (c.cursorCommands = c.cursorCommands.filter(p => !N8f(p))), c.cursorRules !== void 0 && (c.cursorRules = c.cursorRules.filter(p => !N8f(p))), c;
        }
        async _resolvePromptUploadOptions(t, e) {
          if (!t) return;
          const n = this.cursorAuthenticationService?.getTeamId();
          return this.experimentService.checkFeatureGate(Naf, {
            disableExposureLog: !1
          }) ? {
            enabled: !0,
            transport: await this.aiService.backgroundComposerClient(),
            teamId: n,
            signal: e
          } : {
            enabled: !1,
            teamId: n,
            signal: e
          };
        }
        async _convertFilesToSelectedDocuments(t, e) {
          return nOk({
            files: t,
            upload: e
          });
        }
        async _convertFilesToSelectedImages(t, e) {
          return iOk({
            files: t,
            upload: e
          });
        }
        async _convertFilesToImageProtos(t) {
          const e = [];
          for (const n of t) {
            const i = await n.arrayBuffer();
            e.push(new Hke({
              uuid: xi(),
              data: new Uint8Array(i)
            }));
          }
          return e;
        }
        _resolveCloudHeaderStatus(t, e) {
          const n = EPn(this._cloudAgents, t) ?? this._loadableSubagents?.get(t);
          if ((this._perAgentState(t)?.mcpAuthQueryIds.size ?? 0) > 0 || this._hasPendingCloudAgentApprovals?.(t) === !0 || (e?.hasPendingInteraction ?? n?.hasPendingInteraction) === !0) return "needs_attention";
          const i = this._perAgentState(t),
            r = i?.loadedAgent?.backgroundComposerData,
            s = r?.status === void 0 ? i?.optimisticStatusTransition?.targetStatus : void 0,
            o = r?.status === void 0 && s === void 0 ? this._projectWorkerStatusProjectionById?.get(t) : void 0,
            a = r?.status ?? s ?? o ?? e?.status ?? this._getCloudAgentStatus(t),
            l = r?.isKilled ?? (o !== void 0 ? !1 : void 0) ?? e?.isKilled ?? n?.isKilled,
            c = r?.workflowStatus ?? (r?.status === void 0 && s === void 0 && o === void 0 ? (e ?? n)?.workflowStatus : void 0),
            u = this._loadedComposers?.getById(t);
          return aUf({
            legacyStatus: a,
            workflowStatus: c,
            isKilled: l,
            isProject: u?.isProject === !0 || n?.isProject === !0,
            composerDerivedStatus: u ? nPi(u, {
              backgroundWorkService: this.backgroundWorkService,
              composerId: t,
              experimentService: this.experimentService
            }) : void 0,
            isCloudStatusFromLoadedRun: r?.status !== void 0,
            projectHasBlockedWorker: this._projectHasBlockedWorker?.(t) === !0
          });
        }
        _resolveCloudHeaderPendingInteraction(t, e) {
          if ((this._perAgentState(t)?.mcpAuthQueryIds.size ?? 0) > 0) return !0;
          const n = EPn(this._cloudAgents, t) ?? this._loadableSubagents?.get(t);
          return (e?.hasPendingInteraction ?? n?.hasPendingInteraction) === !0;
        }
        _projectHasBlockedWorker(t) {
          return (this._projectWorkerMembership?.getSnapshot?.(t)?.workerIds ?? []).some(n => this._cloudWorkerAwaitsUserInteraction(n));
        }
        _cloudWorkerAwaitsUserInteraction(t) {
          return (this._perAgentState(t)?.mcpAuthQueryIds.size ?? 0) > 0 || this._hasPendingCloudAgentApprovals?.(t) === !0 ? !0 : (EPn(this._cloudAgents, t) ?? this._loadableSubagents?.get(t))?.hasPendingInteraction === !0;
        }
        _projectManagerIdsForWorker(t) {
          return this._projectWorkerMembership?.getManagerIds?.(t) ?? [];
        }
        _syncFromHandle(t) {
          const e = this._ensurePerAgent(t);
          if (e.syncDisposable !== void 0) return;
          const n = this._getMutableAgentHeader(t);
          if (!n) return;
          let i;
          Mx(r => {
            i = r;
            const s = Qms(this.backgroundWorkService);
            jn(() => {
              s();
              const o = this._loadedComposers.getById(t);
              if (!o) return;
              n.status.set(this._resolveCloudHeaderStatus(t)), n.hasPendingInteraction !== void 0 && UYt(n.hasPendingInteraction, this._resolveCloudHeaderPendingInteraction(t));
              const a = this._findKnownCloudAgent(t);
              if (o.usePrivateWorker !== void 0 && a) {
                const l = Mwf(n.targetEnvironment);
                if (a.usePrivateWorker !== o.usePrivateWorker || l !== o.usePrivateWorker) {
                  const {
                    listed: c
                  } = this._applyKnownCloudAgentPatch(t, {
                    usePrivateWorker: o.usePrivateWorker
                  });
                  c && (this._saveToCache(this._cloudAgents), this._syncAgentHeaders());
                }
              }
              o.lastUpdatedAt !== void 0 && UYt(n.lastUpdatedAt, Math.max(n.lastUpdatedAt.value, o.lastUpdatedAt)), n.subtitle.set(o.subtitle), this._syncHeaderTrackedGitReposFromComposerData(t, o, n);
            });
          }), i && (e.syncDisposable = {
            dispose: i
          });
        }
        _refreshSlashInventoryOnTurnComplete(t) {
          this._perAgentState(t)?.loadedAgent?.agentEnvironment.refreshSlashInventory?.();
        }
        _handleWorkflowStatusFromStream(t, e, n) {
          const i = this._ensurePerAgent(t),
            r = hds(e);
          if (r === Io.UNSPECIFIED) return;
          this._admitServerStatus?.(t, {
            status: r,
            workflowStatus: e,
            atMs: n === void 0 ? void 0 : Yls(n)
          });
          const s = this._loadableSubagents?.get(t);
          this._projectWorkerStatusProjectionById?.delete(t), HEt(e) && this._generatingOnlyFromCachedList?.delete(t);
          const o = this._getCloudAgentStatus(t),
            {
              status: a
            } = this._resolveAuthoritativeBackgroundComposerStatus(t, r, void 0, "stream");
          this._setLocalBackgroundComposerStatus(i, a, {
            workflowStatus: e,
            isArchived: !1
          }), this._noteStreamRowWrite?.(t, s), this._projectKnownCloudSubagentLifecycle?.(t), o === Io.CREATING && a !== Io.CREATING && i.maybeStartWorkspaceConnection?.(), a !== Io.CREATING && i?.pendingCreationQueueState?.isCreating && (this._markPendingCreationComplete(t), this._flushPendingCreationQueueIfNeeded(t).catch(c => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to flush pending queue after status update", {
              agentId: t,
              error: c instanceof Error ? c : void 0
            });
          })), !this._updatesStreamHealthy && (this._recordCloudListReconcile?.({
            trigger: "workflow_status",
            bcId: t
          }, "immediate"), this.refresh().catch(l => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh after workflow status change", {
              agentId: t,
              error: l instanceof Error ? l : void 0
            });
          }));
        }