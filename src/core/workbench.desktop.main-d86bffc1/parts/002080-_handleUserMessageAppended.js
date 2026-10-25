async _handleUserMessageAppended(e, t, n, i) {
          if (!n.userMessage) return;
          const r = this._agentRecords?.get(e);
          r?.pendingResubmit?.newBubbleId === n.userMessage.messageId && delete r.pendingResubmit;
          const s = n.userMessage.messageId || zn(),
            o = this._cloudAgents.find(y => y.bcId === e)?.source ?? this.getAgentHeader?.(e)?.cloudSource,
            a = q7e(o),
            c = s ? t.data.conversationMap[s] : void 0;
          if (c?.type === kr.HUMAN) {
            if (LKh(t, c.bubbleId) && this._settleStalePendingAskQuestions?.(e, t), this._markPendingClientFollowupBubbleConfirmed?.(e, s), a) {
              const E = Yqt(o, n.userMessage),
                x = c.eventNotification;
              if (!E1h(x, E)) {
                t.setData("conversationMap", c.bubbleId, "eventNotification", E), this._refreshPrLifecycleFromSubscriptionEvent(E);
                const A = t.data.fullConversationHeadersOnly.findIndex(M => M.bubbleId === c.bubbleId);
                A >= 0 && t.setData("fullConversationHeadersOnly", OG(A, jE({
                  ...c,
                  eventNotification: E
                })));
              }
            }
            const y = xZ(n.userMessage.simulatedMsgReason, n.userMessage.simulatedMessageMetadata);
            if (y !== void 0) {
              c.isSimulatedMsg !== !0 && t.setData("conversationMap", c.bubbleId, "isSimulatedMsg", !0), c.simulatedMsgReason === void 0 && t.setData("conversationMap", c.bubbleId, "simulatedMsgReason", y.simulatedMsgReason);
              const E = E5n(n.userMessage.simulatedMessageMetadata),
                x = Db_(E, c.simulatedMessageMetadata);
              x !== void 0 && x !== c.simulatedMessageMetadata && t.setData("conversationMap", c.bubbleId, "simulatedMessageMetadata", x);
            }
            if (n.userMessage.selectedContext?.selectedImages !== void 0 && n.userMessage.selectedContext.selectedImages.length > 0) {
              const E = await Xqt(Vh(), n.userMessage.selectedContext, i?.blobStore ?? {
                getBlob: async () => {
                  throw new Error("Blob store unavailable for user message context hydration");
                }
              }, this.structuredLogService);
              if (E.images !== void 0) {
                const x = await this.selectedContextService.getContextObjectFromPopulatedConversationMessage({
                  ...c,
                  ...E
                }, n.userMessage.selectedContext);
                t.setData("conversationMap", c.bubbleId, "images", E.images), t.setData("conversationMap", c.bubbleId, "context", {
                  ...(c.context ?? zS()),
                  selectedImages: x.selectedImages
                });
              }
            }
            const w = this._perAgentState(e)?.optimisticSteerBubbleIds;
            w?.delete(s) && w.size === 0 && delete this._perAgentState(e)?.optimisticSteerBubbleIds;
            return;
          }
          if (t.data.fullConversationHeadersOnly.some(y => y.bubbleId === s)) return;
          const l = n.userMessage.selectedContext ? await Xqt(Vh(), n.userMessage.selectedContext, i?.blobStore ?? {
              getBlob: async () => {
                throw new Error("Blob store unavailable for user message context hydration");
              }
            }, this.structuredLogService) : {},
            u = n.userMessage.richText && MCt(n.userMessage.richText),
            h = Yqt(o, n.userMessage);
          this._refreshPrLifecycleFromSubscriptionEvent(h);
          const p = xZ(n.userMessage.simulatedMsgReason, n.userMessage.simulatedMessageMetadata),
            g = await this.selectedContextService.getContextObjectFromPopulatedConversationMessage({
              ...Ef(),
              type: kr.HUMAN,
              text: n.userMessage.text,
              richText: u,
              bubbleId: s,
              serverBubbleId: n.userMessage.messageId,
              ...l
            }, n.userMessage.selectedContext),
            f = this._perAgentState(e)?.optimisticSteerBubbleIds,
            v = n.userMessage.turnSteer === !0 || f?.has(s) === !0,
            b = {
              ...l,
              ...p,
              ...(h !== void 0 ? {
                eventNotification: h
              } : {}),
              ...(v ? {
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
          this._appendUserMessageToHandle(t, {
            bubbleId: s,
            serverBubbleId: n.userMessage.messageId,
            text: n.userMessage.text,
            richText: u,
            messageFields: b,
            context: g,
            insertBeforeTrailingFollowupsForAgentId: e
          });
        }
        _trackPendingClientFollowupBubble(e, t, n) {
          const i = this._ensurePerAgent(e);
          i.pendingClientFollowupBubbleIds ??= new Set(), i.pendingClientFollowupBubbleIds.add(t), i.pendingClientFollowupBubbles ??= new Map(), i.pendingClientFollowupBubbles.set(t, {
            ...n
          });
        }
        _markPendingClientFollowupBubbleConfirmed(e, t) {
          const n = this._perAgentState(e)?.pendingClientFollowupBubbles,
            i = n?.get(t);
          if (n === void 0 || i === void 0) return;
          const r = {
            ...i,
            isOptimistic: !1
          };
          delete r.isPendingInterrupt, delete r.isDisplayOnly, n.set(t, r);
        }
        _untrackPendingClientFollowupBubble(e, t) {
          const n = this._perAgentState(e);
          if (!n) return;
          const i = n.pendingClientFollowupBubbles;
          if (i?.get(t)?.isOptimistic === !1) return;
          i?.delete(t) === !0 && i.size === 0 && delete n.pendingClientFollowupBubbles;
          const r = n.pendingClientFollowupBubbleIds;
          r?.delete(t) && r.size === 0 && delete n.pendingClientFollowupBubbleIds;
        }
        _appendUserMessageToHandle(e, t) {
          if (e.data.fullConversationHeadersOnly.some(o => o.bubbleId === t.bubbleId)) return;
          const n = {
              ...Ef(),
              type: kr.HUMAN,
              text: t.text,
              richText: t.richText,
              bubbleId: t.bubbleId,
              serverBubbleId: t.serverBubbleId,
              ...(t.messageFields ?? {}),
              context: PI(t.context ?? zS())
            },
            i = e.data.fullConversationHeadersOnly;
          let r = i.length;
          const s = t.insertBeforeTrailingFollowupsForAgentId;
          if (s !== void 0) {
            const o = this._perAgentState(s)?.pendingClientFollowupBubbleIds;
            for (let a = i.length - 1; a >= 0; a--) {
              const c = i[a];
              if (c.type !== kr.HUMAN || !(e.data.conversationMap[c.bubbleId]?.isOptimistic === !0 || o?.has(c.bubbleId) === !0)) break;
              r = a;
            }
          }
          bh(() => {
            e.setData("conversationMap", n.bubbleId, n);
            const o = jE(n);
            r < i.length ? e.setData("fullConversationHeadersOnly", [...i.slice(0, r), o, ...i.slice(r)]) : e.setData("fullConversationHeadersOnly", r, o);
          }), t.agentIdForPendingFollowup !== void 0 && n.isOptimistic === !0 && this._trackPendingClientFollowupBubble(t.agentIdForPendingFollowup, t.bubbleId, n), n.isOptimistic !== !0 && this._settleStalePendingAskQuestions?.(t.insertBeforeTrailingFollowupsForAgentId ?? t.agentIdForPendingFollowup ?? e.composerId, e);
        }
        _clearEditingStateIfStale(e, t, n) {
          (this._queueItemEditLeases.get(e)?.followupId === n || t.data.editingQueueItemId === n) && (t.setData("editingQueueItemSnapshot", void 0), t.data.inputEditSession?.kind === "queue-item" && t.data.inputEditSession.targetId === n && t.setData("inputEditSession", void 0), this._setQueueItemEditingForAgent(e, n, !1).catch(() => {}));
        }
        _removeQueueItemFromHandle(e, t, n) {
          const i = t.data.queueItems ?? [],
            r = i.filter(s => s.id !== n);
          r.length !== i.length && qTe(t, this._perAgentState?.(e), r), this._clearEditingStateIfStale(e, t, n);
        }
        _onComposerLeftGenerating(e, t, n, i) {
          if (!t || !n || t.data.status === "generating") return;
          this._onDidEndCloudAgentTurn?.fire(e);
          const r = this._generatingOnlyFromCachedList?.delete(e) === !0,
            s = this._perAgentState?.(e),
            o = this._cloudAgents?.find(g => g.bcId === e) ?? this._loadableSubagents?.get(e),
            a = s?.loadedAgent?.backgroundComposerData;
          if (s?.optimisticStatusTransition !== void 0 || o?.isKilled === !0 || a?.isKilled === !0) return;
          const l = a?.status ?? o?.status,
            u = !!o?.managerAgentId?.trim(),
            h = l !== yo.ERROR && i.workflowStatus !== _d.ERROR && i.workflowStatus !== _d.WAITING_FOR_BACKGROUND_WORK,
            p = i.isArchived || i.workflowStatus === _d.ARCHIVED || o?.isArchived === !0;
          h && !p && !r && !u && this.composerDataService.getComposerCapability(t, fs.CHIMES)?.chimeIfTurnFinished(), this._optimisticallyStartNextQueuedFollowup(e, t);
        }
        _optimisticallyStartNextQueuedFollowup(e, t) {
          const n = t.data.queueItems ?? [],
            i = n[0];
          if (!i || !p0t(i)) return;
          const r = this._queueItemEditLeases.get(e);
          if (r?.followupId === i.id) {
            r.deferredStart = !0;
            return;
          }
          qTe(t, this._perAgentState?.(e), n.slice(1));
          const s = xZ(i.simulatedMsgReason, i.simulatedMessageMetadata, {
            includeEmptyMetadata: !0
          });
          this._appendUserMessageToHandle(t, {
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
            agentIdForPendingFollowup: e
          });
        }
        async _submitMessage(e, t, n, i) {
          const r = i?.forceBubbleId ?? zn(),
            s = this._getCloudAgentStatus(e);
          EYt(t, "followup_submit", {
            images: i?.images
          }), sUn(s);
          const o = this._perAgentState(e)?.loadedAgent?.backgroundComposerData?.workflowStatus,
            a = nKt({
              legacyStatus: s,
              workflowStatus: o
            }),
            c = this._perAgentState(e)?.loadedAgent?.composerDataHandle,
            l = c?.data.unifiedMode,
            u = this._perAgentState(e)?.pendingCreationQueueState?.isCreating === !0;
          u && N8_(i);
          const h = f3o(this.experimentService, i),
            p = h ?? r,
            g = r,
            f = DKh(i),
            v = this.configurationService.getValue(Qre),
            b = this.configurationService.getValue(uMe),
            y = i?.modifierKeyStatus !== void 0 && Jzt(i.modifierKeyStatus),
            w = (c?.data.queueItems?.length ?? 0) > 0,
            E = _Fh({
              legacyStatus: s,
              workflowStatus: o,
              hasPendingQueueItems: w
            }) && i?.forceSubmit !== !0 && h === void 0,
            x = E && !y && (i?.preferSteer === !0 || this._shouldSubmitProjectFollowupAsSteer(e, c?.data, f, v === "steer")),
            A = WMo({
              newMessageBehavior: v,
              manualSendBehavior: b,
              isAlternate: y
            }),
            M = E && (A.behavior === "steer" || x) && this._isQueueSteeringAvailableForAgent(e),
            D = gOh({
              newMessageBehavior: v,
              manualSendBehavior: b,
              isAlternate: y,
              isSimulatedSubmission: i?.simulatedMsgReason !== void 0,
              isSteeringAvailable: M,
              preferSteerForPrimary: x,
              mustPreserveQueue: o === _d.WAITING_FOR_BACKGROUND_WORK && w
            }),
            L = u && f && h === void 0 && HMo(this._findKnownCloudAgent(e), c?.data) ? this._steersIntoProjectKickoff(e, f) ? "steer" : "queue" : void 0,
            O = L === "queue" || L === void 0 && E && (D === "queue" || D === "stop-and-send" && i?.modifierKeyStatus === void 0),
            F = L === void 0 && E && D === "steer",
            H = F && f && pOh({
              cloudAgent: this._findKnownCloudAgent(e),
              composer: c?.data
            }),
            B = i?.richText;
          IKh({
            agentState: this._perAgentState(e),
            resubmitFromMessageId: h,
            willQueue: O
          });
          const G = c !== void 0 && f && !F && !u && h === void 0 ? this._supersedePendingQuestionnaireForFollowup(e, c) : void 0;
          if (O) {
            try {
              const K = this._runOptimisticQueueMutation(e, Q => Q.some(te => te.id === g) ? Q : [...Q, y3o({
                id: g,
                message: t,
                richText: B,
                options: i,
                unifiedMode: l
              })], async () => {
                await this._awaitPendingCloudResubmitRelease(e), await this._sendFollowupRequest(e, t, p, g, {
                  ...i,
                  richText: B
                });
              });
              this._trackInFlightQueueAdd(e, g, K), await K;
            } catch (K) {
              throw G?.restore(), K;
            }
            G?.commit();
            return;
          }
          let j,
            q,
            z,
            Y = !1,
            Z,
            X;
          try {
            if (F || (Sye(c, !1), c !== void 0 && c.data.status !== "generating" && c.setData("status", "generating"), X = this._maybeBeginOptimisticSubmitStatusTransition?.(e), Z = this._beginOptimisticParkedFollowupTurn?.(e, p)), !F && a && n && this._activateForceSubmitStreamGate(e, p), h !== void 0) {
              const K = this._ensurePerAgent(e);
              if (q = K.pendingResubmit, !c) throw new Error("Cannot edit and resubmit without a loaded conversation.");
              if (j = vc_(c, h, K), j === void 0) throw new Error("The message is no longer available to edit and resubmit.");
              z = {
                anchorMessageId: h,
                newBubbleId: p,
                discardedBubbleIds: [...new Set([...(q?.discardedBubbleIds ?? []), ...j.discardedBubbleIds])],
                armedAtMs: Date.now(),
                streamOffsetAtSubmit: n?.getLatestOffsetKey(),
                resubmitSkippedOffsetKeyAtSubmit: n?.getLatestResubmitSkippedOffsetKey?.()
              }, K.pendingResubmit = z;
            }
            if (c) {
              const Q = {
                isOptimistic: !0,
                ...(xZ(i?.simulatedMsgReason, i?.simulatedMessageMetadata, {
                  includeEmptyMetadata: !0,
                  defaultToEmptyMetadata: !0
                }) ?? {}),
                ...(i?.sentByVoiceCall && {
                  sentByVoiceCall: !0
                }),
                ...(i?.replyTo !== void 0 && {
                  replyTo: i.replyTo
                }),
                ...(F ? {
                  isSteer: !0,
                  ...(H ? {
                    isProjectKickoffSteer: !0
                  } : {})
                } : {})
              };
              if (this._appendUserMessageToHandle(c, {
                bubbleId: p,
                serverBubbleId: p,
                text: t,
                richText: B,
                context: i?.context ?? c.data.context,
                messageFields: Q,
                agentIdForPendingFollowup: e
              }), F) {
                const te = this._ensurePerAgent(e);
                te.optimisticSteerBubbleIds ??= new Set(), te.optimisticSteerBubbleIds.add(p);
              }
              Y = !0, this._recoverLoadedAgentStreamIfNeeded(e, "submit");
            }
            if (n && !i?._internalPreserveDraft && c?.setData("context", zS()), !F && h === void 0 && this._parkDirectFollowupWhileCreating(e, {
              queueItemId: g,
              message: t,
              richText: B,
              options: i,
              unifiedMode: l
            })) return;
            F || (await new Promise(K => setTimeout(K, 0))), await this._followupAdmissionSequencer.queue(e, async () => {
              F && (await this._awaitInteractionResumeBeforeSteer?.(e)), await this._sendFollowupRequest(e, t, p, g, {
                ...i,
                richText: B
              }, !F, F);
            }), j !== void 0 && xQi(art(this.instantiationService, e)?.hints, j.removedTurnKeys), G?.commit();
          } catch (K) {
            if (G?.restore(), Z?.(), !F && a && (this._clearForceSubmitStreamGate(e), this._clearPendingCloudInterrupt?.(e)), j !== void 0) {
              Y && this._untrackPendingClientFollowupBubble(e, p);
              const Q = this._perAgentState(e);
              Q !== void 0 && Q.pendingResubmit === z && (q === void 0 ? delete Q.pendingResubmit : Q.pendingResubmit = q, j.restore());
            }
            throw new IYt(K, j === void 0 && Y ? p : void 0, j === void 0, X);
          }
        }
        async _awaitInteractionResumeBeforeSteer(e) {
          const t = Date.now() + M3o;
          for (;;) {
            const n = this._perAgentState(e),
              i = n?.interactionResumeTransition;
            if (i === void 0) return;
            if (n?.optimisticStatusTransition !== i) {
              delete n?.interactionResumeTransition;
              return;
            }
            if (Date.now() >= t) return;
            await $l(aYh);
          }
        }
        async _awaitPendingCloudResubmitRelease(e) {
          for (;;) {
            const t = this._perAgentState(e)?.pendingResubmit;
            if (t === void 0 || !TKh(t)) return;
            await $l(oYh);
          }
        }
        _parkDirectFollowupWhileCreating(e, t) {
          return this._perAgentState(e)?.pendingCreationQueueState?.isCreating !== !0 ? !1 : this._appendPendingCreationSubmitNowItem(e, y3o({
            id: t.queueItemId,
            message: t.message,
            richText: t.richText,
            options: t.options,
            unifiedMode: t.unifiedMode
          }));
        }
        _appendPendingCreationSubmitNowItem(e, t) {
          const n = this._perAgentState(e)?.pendingCreationQueueState;
          return n?.isCreating !== !0 ? !1 : (n.submitNowItems.some(i => i.id === t.id) || (n.submitNowItems = [...n.submitNowItems, Ear(t)], this._persistPendingCreationQueueState(e)), !0);
        }
        async _sendFollowupRequest(e, t, n, i, r, s = !1, o = !1) {
          const a = zn(),
            c = Date.now(),
            l = o ? "direct_steer" : s ? "force_submit" : "queued";
          let u = "preflight";
          const h = this._getCloudAgentStatus(e),
            p = this._findKnownCloudAgent(e),
            f = this._perAgentState(e)?.loadedAgent,
            v = f?.composerDataHandle;
          let b = !1;
          const y = GBn(),
            w = j9_({
              numCompletedTurns: this._backend?.activeStreams?.get(e)?.getLatestNumCompletedTurns?.()
            }),
            E = o ? Oor : Mjh(this.analyticsService, {
              bcId: e,
              turnNumber: w,
              attemptType: "followup"
            });
          try {
            EYt(t, "followup_submit", {
              images: r?.images
            }), sUn(h);
            const x = this.aiService.backgroundComposerSyncClient,
              A = this._pendingModelOverrides.get(e),
              M = r?.modelConfig ?? v?.data.modelConfig ?? this.modelConfigService.getModelConfig("background-composer"),
              D = this.modelConfigService.fixupModelConfigForCurrentFlag(M);
            let L, O;
            A !== void 0 && ({
              requestedModel: L,
              legacyModelDetails: O
            } = await NFo(this.modelConfigService, this.aiService, A), b = L !== void 0);
            const F = f?.workspaceFactory;
            F !== void 0 && F.workspace.value === void 0 && F.load(P1.Unknown).catch(() => {});
            const H = F !== void 0 ? F.workspace.value === void 0 || F.noRepo === !0 : !1,
              B = r?.context ?? v?.data.context ?? zS(),
              G = g3o(B, ne => this.getAgentHeader(ne)?.name.value),
              j = await this._buildSelectedContextForComposer(B, v?.composerId ?? e, r?.images ?? [], {
                messageText: t,
                disableIdeState: H,
                diffTabGitAction: r?.diffTabGitAction,
                documentFiles: r?.documents ?? [],
                activeCustomMode: r?.activeCustomMode,
                trackSubmittedSlashSubjects: r?.simulatedMsgReason === void 0,
                promptUploadCleanup: y
              }),
              q = r?.simulatedMsgReason,
              z = E5n(r?.simulatedMessageMetadata),
              Y = xZ(q, r?.simulatedMessageMetadata, {
                includeEmptyMetadata: !0,
                defaultToEmptyMetadata: !0
              }),
              Z = r?.unifiedModeOverride ?? v?.data.unifiedMode,
              X = b3o(this.experimentService, cpe(Z), r ?? {});
            o && (j.pastChats = G);
            const K = new o0({
                text: t,
                richText: r?.richText,
                messageId: n,
                selectedContext: j,
                customModeIntent: o ? void 0 : X.customModeIntent,
                ...(Y ?? {}),
                sentByVoiceCall: r?.sentByVoiceCall,
                replyTo: r?.replyTo
              }),
              {
                conversationAction: Q
              } = iKt(K, Z, {
                modeOverride: o ? void 0 : X.modeOverride
              }),
              te = new Nv({
                type: kr.HUMAN,
                bubbleId: i,
                text: t,
                richText: r?.richText,
                pastChats: G,
                pastChatsExplicitlySet: !0,
                sentByVoiceCall: r?.sentByVoiceCall,
                replyTo: r?.replyTo,
                ...(q !== void 0 && q !== Jp.UNSPECIFIED && {
                  isSimulatedMsg: !0,
                  simulatedMsgReason: q,
                  ...(z !== void 0 && {
                    simulatedMessageMetadata: z
                  })
                })
              });
            if (u = "submit_rpc", this._debugFailNextFollowupSubmit.delete(e)) throw new Wo("Debug simulated cloud agent follow-up submit failure", ps.Unavailable);
            const ee = {
              headers: {
                ...od(a),
                ...git(!0)
              }
            };
            if (o) {
              const ne = await x.injectBackgroundComposerContext(new VOn({
                bcId: e,
                injectContextAction: new PGt({
                  injectionId: i,
                  payload: {
                    case: "userContext",
                    value: new MGi({
                      userMessage: K
                    })
                  }
                }),
                source: Rc.GLASS
              }), ee);
              if (ne.outcome === OLe.QUEUED && this._markForegroundToolsForAdmittedCloudSteer(v, i), ne.outcome !== OLe.QUEUED && ne.outcome !== OLe.QUEUED_FOR_NEXT_TURN) throw new Error("Project steering was not admitted by the active run");
              ne.outcome === OLe.QUEUED_FOR_NEXT_TURN && this._retagSteerFallbackToFollowup(e, {
                bubbleId: n,
                followupId: i,
                fallbackReason: ne.fallbackReason,
                queueItem: y3o({
                  id: i,
                  message: t,
                  richText: r?.richText,
                  options: r,
                  unifiedMode: Z
                })
              });
            } else await x.addAsyncFollowupBackgroundComposer(new NLe({
              bcId: e,
              synchronous: s,
              followupMessage: te,
              followupConversationAction: Q,
              requestedModel: L,
              modelDetails: O,
              useExperimentalModelOptOut: D.useExperimentalModelOptOut === !0 ? !0 : void 0,
              followupSource: Rc.GLASS,
              followupId: i,
              resubmitFromMessageId: f3o(this.experimentService, r)
            }), ee);
            if (y.disarm(), !o && A !== void 0 && this._pendingModelOverrides.clearIfSame(e, A), p?.source === Rc.AS_SUBAGENT_FROM_LOCAL) {
              const ne = (q === void 0 || q === Jp.UNSPECIFIED) && r?.conversationActionOverride === void 0 ? "user_driven_interactive_child" : "notification_driven_interactive_child";
              this._cloudSubagentCompletionLedger.recordPendingNotificationContext(e, i, ne);
            }
            E.disarm(), this._recordCloudAgentFollowupSubmitOutcome({
              outcome: "success",
              bcId: e,
              requestId: a,
              durationMs: Date.now() - c,
              phase: u,
              followupId: i,
              messageId: n,
              cloudAgentStatus: h,
              submitMode: l,
              hasComposerHandle: v !== void 0,
              hasLoadedAgent: f !== void 0,
              useRequestedModels: b
            }), o || Iar(v, X.stateToCommit), this._recoverLoadedAgentStreamIfNeeded(e, "followup_submitted");
          } catch (x) {
            await y.abortAll();
            const A = x instanceof Wo ? sP(x) : void 0,
              M = RKt({
                error: x,
                errorDetail: A
              }),
              D = Pjh({
                error: x,
                errorDetail: A
              });
            if (D !== void 0) E.close(D.terminalReason, D.errorType, hYt(x, M.connectErrorCodeName));else if (u === "preflight") {
              const L = Nor(M.outcome) ?? "client_error";
              E.close(L, L === "client_error" ? "followup_preflight_failed" : void 0, L === "client_error" ? hYt(x, M.connectErrorCodeName) : void 0);
            } else Ajh(M.outcome) ? E.close(Nor(M.outcome) ?? "client_error", `followup_rpc_${M.outcome}`, hYt(x, M.connectErrorCodeName)) : E.disarm();
            throw this._recordCloudAgentFollowupSubmitOutcome({
              outcome: M.outcome,
              bcId: e,
              requestId: a,
              durationMs: Date.now() - c,
              phase: u,
              error: x,
              classification: M,
              followupId: i,
              messageId: n,
              cloudAgentStatus: h,
              submitMode: l,
              hasComposerHandle: v !== void 0,
              hasLoadedAgent: f !== void 0,
              useRequestedModels: b
            }), x;
          }
        }
        async _buildSelectedContextForComposer(e, t, n, i) {
          const r = DJg(yqv(e));
          delete r.selectedImages;
          const s = i?.activeCustomMode,
            o = s?.lifecycle === "active" ? s.mode.skillFilename : void 0;
          r.cursorRules = r.cursorRules?.filter(g => !dFo(g.filename) && g.filename !== o);
          const a = FXi({
              ...Q5(this.modelConfigService.getModelConfig("background-composer"), t),
              context: r
            }),
            c = {
              ...Ef(),
              text: i?.messageText ?? "",
              context: r
            },
            l = await this.instantiationService.invokeFunction(g => g.get(S4).buildComposerSelectedContext(Vh(), a, {
              bubble: c,
              disableIdeState: i?.disableIdeState,
              diffTabGitAction: i?.diffTabGitAction,
              trackSubmittedSlashSubjects: i?.trackSubmittedSlashSubjects === !0
            })),
            u = i?.documentFiles ?? [],
            h = await this._resolvePromptUploadOptions(n.length > 0 || u.length > 0, i?.signal),
            p = h === void 0 ? void 0 : {
              ...h,
              cleanup: i?.promptUploadCleanup ?? GBn()
            };
          return n.length > 0 && (l.selectedImages = await this._convertFilesToSelectedImages([...n], p)), u.length > 0 && (l.selectedDocuments = await this._convertFilesToSelectedDocuments([...u], p)), l.cursorCommands !== void 0 && (l.cursorCommands = l.cursorCommands.filter(g => !Qjh(g))), l.cursorRules !== void 0 && (l.cursorRules = l.cursorRules.filter(g => !Qjh(g))), l;
        }
        async _resolvePromptUploadOptions(e, t) {
          if (!e) return;
          const n = this.cursorAuthenticationService?.getTeamId();
          return this.experimentService.checkFeatureGate(Fmh, {
            disableExposureLog: !1
          }) ? {
            enabled: !0,
            transport: await this.aiService.backgroundComposerClient(),
            teamId: n,
            signal: t
          } : {
            enabled: !1,
            teamId: n,
            signal: t
          };
        }
        async _convertFilesToSelectedDocuments(e, t) {
          return Lc_({
            files: e,
            upload: t
          });
        }
        async _convertFilesToSelectedImages(e, t) {
          return Nc_({
            files: e,
            upload: t
          });
        }
        async _convertFilesToImageProtos(e) {
          const t = [];
          for (const n of e) {
            const i = await n.arrayBuffer();
            t.push(new Gue({
              uuid: zn(),
              data: new Uint8Array(i)
            }));
          }
          return t;
        }
        _resolveCloudHeaderStatus(e, t) {
          const n = CYt(this._cloudAgents, e) ?? this._loadableSubagents?.get(e);
          if ((this._perAgentState(e)?.mcpAuthQueryIds.size ?? 0) > 0 || this._hasPendingCloudAgentApprovals?.(e) === !0 || (t?.hasPendingInteraction ?? n?.hasPendingInteraction) === !0) return "needs_attention";
          const i = this._perAgentState(e),
            r = i?.loadedAgent?.backgroundComposerData,
            s = r?.status === void 0 ? i?.optimisticStatusTransition?.targetStatus : void 0,
            o = r?.status === void 0 && s === void 0 ? this._projectWorkerStatusProjectionById?.get(e) : void 0,
            a = r?.status ?? s ?? o ?? t?.status ?? this._getCloudAgentStatus(e),
            c = r?.isKilled ?? (o !== void 0 ? !1 : void 0) ?? t?.isKilled ?? n?.isKilled,
            l = r?.workflowStatus ?? (r?.status === void 0 && s === void 0 && o === void 0 ? (t ?? n)?.workflowStatus : void 0),
            u = this._loadedComposers?.getById(e);
          return vVh({
            legacyStatus: a,
            workflowStatus: l,
            isKilled: c,
            isProject: u?.isProject === !0 || n?.isProject === !0,
            composerDerivedStatus: u ? qor(u, {
              backgroundWorkService: this.backgroundWorkService,
              composerId: e,
              experimentService: this.experimentService
            }) : void 0,
            isCloudStatusFromLoadedRun: r?.status !== void 0,
            projectHasBlockedWorker: this._projectHasBlockedWorker?.(e) === !0
          });
        }
        _resolveCloudHeaderPendingInteraction(e, t) {
          if ((this._perAgentState(e)?.mcpAuthQueryIds.size ?? 0) > 0) return !0;
          const n = CYt(this._cloudAgents, e) ?? this._loadableSubagents?.get(e);
          return (t?.hasPendingInteraction ?? n?.hasPendingInteraction) === !0;
        }
        _projectHasBlockedWorker(e) {
          return (this._projectWorkerMembership?.getSnapshot?.(e)?.workerIds ?? []).some(n => this._cloudWorkerAwaitsUserInteraction(n));
        }
        _cloudWorkerAwaitsUserInteraction(e) {
          return (this._perAgentState(e)?.mcpAuthQueryIds.size ?? 0) > 0 || this._hasPendingCloudAgentApprovals?.(e) === !0 ? !0 : (CYt(this._cloudAgents, e) ?? this._loadableSubagents?.get(e))?.hasPendingInteraction === !0;
        }
        _projectManagerIdsForWorker(e) {
          return this._projectWorkerMembership?.getManagerIds?.(e) ?? [];
        }
        _syncFromHandle(e) {
          const t = this._ensurePerAgent(e);
          if (t.syncDisposable !== void 0) return;
          const n = this._getMutableAgentHeader(e);
          if (!n) return;
          let i;
          kD(r => {
            i = r;
            const s = mFo(this.backgroundWorkService);
            sn(() => {
              s();
              const o = this._loadedComposers.getById(e);
              if (!o) return;
              n.status.set(this._resolveCloudHeaderStatus(e)), n.hasPendingInteraction !== void 0 && GTt(n.hasPendingInteraction, this._resolveCloudHeaderPendingInteraction(e));
              const a = this._findKnownCloudAgent(e);
              if (o.usePrivateWorker !== void 0 && a) {
                const c = G0_(n.targetEnvironment);
                if (a.usePrivateWorker !== o.usePrivateWorker || c !== o.usePrivateWorker) {
                  const {
                    listed: l
                  } = this._applyKnownCloudAgentPatch(e, {
                    usePrivateWorker: o.usePrivateWorker
                  });
                  l && (this._saveToCache(this._cloudAgents), this._syncAgentHeaders());
                }
              }
              o.lastUpdatedAt !== void 0 && GTt(n.lastUpdatedAt, Math.max(n.lastUpdatedAt.value, o.lastUpdatedAt)), n.subtitle.set(o.subtitle), this._syncHeaderTrackedGitReposFromComposerData(e, o, n);
            });
          }), i && (t.syncDisposable = {
            dispose: i
          });
        }
        _refreshSlashInventoryOnTurnComplete(e) {
          this._perAgentState(e)?.loadedAgent?.agentEnvironment.refreshSlashInventory?.();
        }
        _handleWorkflowStatusFromStream(e, t, n) {
          const i = this._ensurePerAgent(e),
            r = wir(t);
          if (r === yo.UNSPECIFIED) return;
          this._admitServerStatus?.(e, {
            status: r,
            workflowStatus: t,
            atMs: n === void 0 ? void 0 : gtr(n)
          });
          const s = this._loadableSubagents?.get(e);
          this._projectWorkerStatusProjectionById?.delete(e), Pit(t) && this._generatingOnlyFromCachedList?.delete(e);
          const o = this._getCloudAgentStatus(e),
            {
              status: a
            } = this._resolveAuthoritativeBackgroundComposerStatus(e, r, void 0, "stream");
          this._setLocalBackgroundComposerStatus(i, a, {
            workflowStatus: t,
            isArchived: !1
          }), this._noteStreamRowWrite?.(e, s), this._projectKnownCloudSubagentLifecycle?.(e), o === yo.CREATING && a !== yo.CREATING && i.maybeStartWorkspaceConnection?.(), a !== yo.CREATING && i?.pendingCreationQueueState?.isCreating && (this._markPendingCreationComplete(e), this._flushPendingCreationQueueIfNeeded(e).catch(l => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to flush pending queue after status update", {
              agentId: e,
              error: l instanceof Error ? l : void 0
            });
          })), !this._updatesStreamHealthy && (this._recordCloudListReconcile?.({
            trigger: "workflow_status",
            bcId: e
          }, "immediate"), this.refresh().catch(c => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh after workflow status change", {
              agentId: e,
              error: c instanceof Error ? c : void 0
            });
          }));
        }