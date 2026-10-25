async createAgentFromMigration(e, t, n) {
          if (t.type !== "new") throw new Error("CloudAgentRepositoryService only supports new environments for migration targets");
          const i = n?.cloudProjectAgentId?.trim() || void 0;
          if (i !== void 0) {
            if (!Im(i)) throw new Error("A migrated agent can only join a cloud Project");
            const Je = this.getAgentHeader(i);
            if (Je === void 0) throw new Error("Target Project not found");
            HKh(Je);
          }
          const r = e.planBuild,
            s = r?.planContent ?? e.planSnapshot;
          let o;
          if (s) {
            const Je = e.conversationState.plans;
            delete Je[s.planId], Je[s.planId] = new UGi({
              id: s.planId,
              path: ""
            }), s.content.length > 0 && (o = E8_(s.content), e.conversationState.plan = o.id);
          }
          const a = r === void 0 && e.wasActiveTurn === !0 ? e.interruptedLastUserMessage : void 0,
            c = r === void 0 && e.wasActiveTurn === !0 && (e.conversationState.turns?.length ?? 0) > 0 && this.experimentService.checkFeatureGate(kFh, {
              disableExposureLog: !0
            }),
            l = (a !== void 0 || c) && n?.message !== void 0 && n.message.trim().length > 0 ? n.message : void 0;
          let u = n?.message;
          r !== void 0 || c ? u = void 0 : a !== void 0 && (u = a.text);
          const h = n?.submitOptions,
            p = a !== void 0 || c ? void 0 : h,
            g = u !== void 0 && u.trim().length > 0,
            f = (e.conversationState.turns?.length ?? 0) > 0 || (e.conversationState.rootPromptMessagesJson?.length ?? 0) > 0,
            v = n?.message !== void 0 && !g && (h?.images?.length ?? 0) === 0;
          r === void 0 && v && !f && EYt(u ?? "", "create", h);
          const b = u !== void 0 ? a?.messageId ?? zn() : void 0,
            y = bFh((a === void 0 && !c ? h?.modelConfig : void 0) ?? n?.modelConfig ?? r?.modelConfig ?? e.modelConfig ?? this.modelConfigService.getModelConfig("background-composer"), this.modelConfigService),
            w = await this._resolveCloudStartTarget(t),
            E = w.kind === "privateWorkspace",
            x = w.kind === "repoLessPool",
            A = E || x,
            M = K0_(t.environment, e.sourceWorkspaceIdentifier),
            D = !E && !M && (!x || w.repoConfig !== void 0),
            L = E ? w.workspaceBinding : void 0,
            O = w.primaryRepoUrl,
            F = x ? w.repoConfig?.repos[0]?.repoUrl ?? "" : O,
            {
              snapshotName: H,
              fullUrl: B
            } = v3o(w),
            G = a3o({
              startTarget: w,
              environmentRepoUrls: t.environment.repoUrls,
              fallbackRepoUrl: B
            }),
            j = !x && rFh(w.repoConfig),
            q = t.environment.selectedPrivateWorkerCanonicalName?.trim() || void 0,
            z = E ? DYd({
              selectedMachineName: q ?? ""
            }) : sDo({
              usePrivateWorker: t.environment.usePrivateWorker,
              explicitLabels: void 0,
              repoUrl: x ? void 0 : B,
              poolName: w.kind === "repoLessPool" ? w.poolName : b9n(t.environment),
              selectedMachineName: q,
              includeSharedAssignmentAllowedLabel: q !== void 0
            }),
            Y = z.some(Je => Je.key === "name"),
            Z = Y ? this.reactiveStorageService.applicationUserPersistentStorage.dashboardUserId : void 0,
            X = Y && Z !== void 0 && Z > 0 ? new lzi({
              ownerCursorUserId: Z
            }) : void 0;
          if (Y && X === void 0) throw new Error("CloudAgentRepository: cannot remote-control onto a specific private worker without a dashboard user id");
          const K = t.environment.usePrivateWorker === !0 && z.length > 0 && (!Y || X !== void 0),
            Q = e.name ?? t.environment.name ?? "Migrated Agent";
          let te = r ? [] : [...(e.branchesByRepo ?? [])],
            ee = r ? void 0 : aFh({
              repoUrl: F,
              repoConfig: x ? void 0 : w.repoConfig,
              branchesByRepo: te,
              fallbackBranch: w9_(e)
            });
          const ne = r || ee !== void 0 || j || M ? void 0 : FC(e.conversationState.trackedGitRepoBranches[0]?.branchName);
          let oe;
          const ce = n?.promoteMirrorBcId?.trim(),
            le = ce && ce.length > 0 ? ce : `bc-${zn()}`,
            ue = le,
            de = new AbortController(),
            fe = e.stableId?.trim() || zn(),
            me = (Je, ht) => {
              if (ht) try {
                ht();
              } catch (Ot) {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: migration lifecycle callback failed", {
                  callbackName: Je,
                  agentId: le,
                  requestId: ue,
                  error: Ot instanceof Error ? Ot : void 0
                });
              }
            },
            Ce = Je => {
              me("onMigrationStageStarted", () => n?.onMigrationStageStarted?.({
                stage: Je,
                requestId: ue
              }));
            },
            ye = Je => {
              me("onMigrationStageCompleted", () => n?.onMigrationStageCompleted?.({
                stage: Je,
                requestId: ue
              }));
            },
            ke = (Je, ht) => {
              me("onMigrationStageFailed", () => n?.onMigrationStageFailed?.({
                stage: Je,
                requestId: ue,
                error: ht
              }));
            },
            Re = async (Je, ht) => {
              Ce(Je);
              try {
                const Ot = await ht();
                return ye(Je), Ot;
              } catch (Ot) {
                throw ke(Je, Ot), Ot;
              }
            },
            Ne = () => {
              i !== void 0 && this._projectWorkerMembership.settleAdd(i, le, "failed", "adopt");
            },
            Ke = QR_(te, F, !0) ?? (j ? void 0 : FC(n?.defaultBranch)) ?? FC(e.defaultBranch),
            je = !!cDo(ee, Ke).autoBranch && !n?.includeUncommittedChanges,
            it = r !== void 0 && n?.includeUncommittedChanges !== !0,
            Ge = D && e.pushToRemote && !je && !it;
          n?.progress?.report({
            message: "Preparing migrated conversation..."
          });
          const Xe = await Re("cloud_prepare_conversation", async () => e.prehydratedComposerData ? {
              conversationMap: await p9_({
                conversationMap: {
                  ...e.prehydratedComposerData.conversationMap
                },
                conversationState: e.conversationState,
                blobStore: e.blobStore
              }),
              conversationHeaders: [...e.prehydratedComposerData.fullConversationHeadersOnly],
              todos: [...e.prehydratedComposerData.todos]
            } : eEe({
              conversationState: e.conversationState,
              blobStore: e.blobStore,
              instantiationService: this.instantiationService,
              selectedContextService: this.selectedContextService,
              structuredLogService: this.structuredLogService,
              enableLazyStepLoading: !0,
              onlyLastStepForCompletedTurns: !1,
              lastTurnPending: !0
            })),
            Be = (a !== void 0 ? a.context : p?.context) ?? zS(),
            dt = r?.planContent !== void 0 ? zn() : void 0,
            et = u !== void 0 ? xZ(p?.simulatedMsgReason, p?.simulatedMessageMetadata, {
              includeEmptyMetadata: !0,
              defaultToEmptyMetadata: !0
            }) : void 0,
            Qe = {
              ...Xe.conversationMap
            },
            lt = [...Xe.conversationHeaders];
          if (r?.planContent !== void 0 && dt !== void 0) {
            const Je = {
              ...Ef(),
              type: kr.HUMAN,
              text: "",
              richText: "",
              bubbleId: dt,
              serverBubbleId: dt,
              isOptimistic: !0,
              isPlanExecution: !0,
              planId: r.planContent.planId,
              planTitle: r.planContent.title
            };
            Qe[Je.bubbleId] = Je, lt.push(jE(Je));
          } else if (u !== void 0 && b !== void 0 && Qe[b] === void 0) {
            const Je = {
              ...Ef(),
              type: kr.HUMAN,
              text: u,
              richText: a !== void 0 ? a.richText : p?.richText,
              bubbleId: b,
              serverBubbleId: b,
              isOptimistic: !0,
              ...(et ?? {}),
              context: PI(Be)
            };
            Qe[Je.bubbleId] = Je, lt.push(jE(Je));
          }
          n?.progress?.report({
            message: "Preparing cloud migration data..."
          });
          const xe = await Re("cloud_prepare_data", async () => {
              const Je = Vh(),
                ht = await V7e(e.conversationState, e.blobStore);
              return await Promise.all(ht.map(async Ot => {
                if (o !== void 0 && T8_(Ot, o.id)) return o;
                const Tt = await e.blobStore.getBlob(Je, Ot);
                return new _8({
                  id: new Uint8Array(Ot),
                  value: Tt
                });
              }));
            }),
            rt = l !== void 0 ? {
              id: zn(),
              query: l,
              richText: h?.richText,
              contextOverride: h?.context ? PI(h.context) : void 0,
              modelOverride: h?.modelConfig?.modelName,
              maxModeOverride: h?.modelConfig?.maxMode,
              ...(() => {
                const Je = RKh(h, cpe(e.unifiedMode));
                return Je !== void 0 ? {
                  customModeSubmitState: Je
                } : {};
              })()
            } : void 0;
          rt !== void 0 && ((h?.images?.length ?? 0) > 0 || (h?.documents?.length ?? 0) > 0) && this._pendingCreationAttachmentsByQueueItemId?.set(rt.id, {
            images: h?.images,
            documents: h?.documents
          });
          const {
            optimisticHandle: Ue,
            optimisticRef: mt
          } = await Re("cloud_register_optimistic_agent", async () => {
            this._handleManager.getHandleIfLoaded(le) && (await this._handleManager.unloadComposer(le));
            const Je = this._handleManager.pushComposer({
              ...Q5(y, le, e.unifiedMode ?? g6n(e.conversationState.mode)),
              createdFromBackgroundAgent: {
                bcId: le,
                shouldStreamMessages: !0,
                kickoffMessageId: dt ?? b
              },
              conversationState: e.conversationState,
              conversationMap: Qe,
              fullConversationHeadersOnly: lt,
              todos: Xe.todos,
              queueItems: bVh([...(e.queueItems ?? e.prehydratedComposerData?.queueItems ?? []), ...(rt !== void 0 ? [rt] : [])]),
              ...fYv(e, p),
              name: Q,
              ...(e.isProject === !0 ? {
                isProject: !0,
                projectAppearance: e.projectAppearance,
                projectConversationModel: e.projectConversationModel ?? "sendMessage"
              } : {}),
              agentSessionId: fe,
              status: "generating"
            });
            if (!Je) throw new Error("Optimistic migrated cloud composer is already owned by another lifecycle");
            const ht = {
              bcId: le,
              createdAt: Date.now(),
              workspaceRootPath: XU,
              name: Q,
              branchName: A ? void 0 : ee,
              branchesByRepo: A ? [] : te,
              repoUrl: A ? void 0 : B,
              repoUrls: A ? void 0 : w.repoUrls,
              transportRepoUrls: A ? void 0 : G,
              cloudTargetKey: t.environment.cloudTargetKey,
              status: yo.CREATING,
              isArchived: !1,
              hasStartedVm: !1,
              isOwnedByDifferentTeamMember: !1,
              source: Rc.GLASS,
              usePrivateWorker: t.environment.usePrivateWorker === !0,
              workspaceBinding: L,
              privateWorkspaceIdentifier: L?.privateWorkspaceIdentifier ?? t.environment.privateWorkspaceIdentifier,
              isProject: e.isProject,
              projectAppearance: e.projectAppearance,
              managerAgentId: i,
              subagentParentId: i
            };
            n?.progress?.report({
              message: "Finalizing migration..."
            });
            const Ot = this._createBackgroundComposerEnvironmentReference(le, XU),
              Tt = this.agentProjectService.createProject(Ot, Q);
            this.agentProjectService.setMembership(le, Tt), this._nonDurableOptimisticAgentIds.add(le), i !== void 0 && this._projectWorkerMembership.recordAdd(i, le), this._cloudAgents = [ht, ...this._cloudAgents];
            try {
              this._syncAgentHeaders(), this._resyncCloudAgentListPollTimer?.();
              const Wt = this._ensurePerAgent(le);
              Wt.createdInThisWindow = !0, Wt.preserveMigrationConversationUntilTurnsPresent = !0, s && (Wt.migratedPlanContentByPlanId = new Map([[s.planId, s.content]]), this._persistMigratedPlanContentForAgent(le, Wt.migratedPlanContentByPlanId)), await this._setOptimisticWorkspaceReference(Wt, e.sourceWorkspaceIdentifier);
              const Ht = this._registerOptimisticLoadedAgent(le, ht, Je, de, () => this.aiService.backgroundComposerSyncClient),
                Pt = this._createLoadedAgentReference(Ht);
              return {
                optimisticHandle: Je,
                optimisticRef: Pt
              };
            } catch (Wt) {
              throw this._removeAgentsFromRepository([le]), Ne(), Wt;
            }
          });
          return (async () => {
            let Je = le;
            const ht = GBn();
            me("onAsyncMigrationStarted", () => n?.onAsyncMigrationStarted?.({
              agentId: le,
              requestId: ue
            }));
            try {
              const Ot = C9_(e, ee);
              if (ne !== void 0 && ne !== Ke) {
                const Bn = n?.confirmGitTransferFailure;
                if (Bn) {
                  const Ti = {
                    branchName: ne,
                    commitSha: e.commitSha,
                    reason: "No active local branch was available to transfer."
                  };
                  await Bn(Ti), oe = lDo(Ti);
                }
              }
              if (oe === void 0 && Ge) {
                n?.progress?.report({
                  message: "Pushing to remote..."
                });
                let Bn;
                try {
                  Bn = await Re("cloud_push_to_remote", () => e.pushToRemote(n?.includeUncommittedChanges ? {
                    snapshot: !0
                  } : void 0));
                } catch (Ti) {
                  const cr = n?.confirmGitTransferFailure;
                  if (Ia(Ti) || j || !cr) throw Ti;
                  const _r = {
                    branchName: ee ?? ne,
                    commitSha: e.commitSha,
                    reason: Ti instanceof Error && Ti.message.trim().length > 0 ? Ti.message.trim() : String(Ti).trim()
                  };
                  await cr(_r), oe = lDo(_r), ee = void 0, te = [], this._cloudAgents = this._cloudAgents.map(Qr => Qr.bcId === le ? {
                    ...Qr,
                    branchName: void 0,
                    branchesByRepo: []
                  } : Qr), this._syncAgentHeaders();
                }
                Bn && (ee = Bn, te = JR_(te, F, Bn), this._cloudAgents = this._cloudAgents.map(Ti => Ti.bcId === le ? {
                  ...Ti,
                  branchName: Bn,
                  branchesByRepo: te
                } : Ti), this._syncAgentHeaders());
              }
              const Tt = cDo(ee, Ke, {
                  snapshotSourceBranch: Ot
                }),
                Wt = x ? lFh({
                  repoConfig: w.repoConfig,
                  branchesByRepo: te,
                  fallbackBranch: ee
                }) : cFh(w.repoConfig, te),
                {
                  requestedModels: Ht,
                  legacyModelDetails: Pt
                } = await this._buildStartRequestModelFields(y),
                Kt = c && oe === void 0;
              let gt = u;
              if (Kt) gt = void 0;else if (oe !== void 0) {
                const Bn = u ?? a?.text;
                Bn === void 0 ? gt = oe : gt = `${oe}

User follow-up:
${Bn}`;
              }
              const st = Kt ? void 0 : oe !== void 0 && a !== void 0 ? zn() : b ?? (gt !== void 0 ? zn() : void 0);
              if (oe !== void 0 && gt !== void 0 && st !== void 0) {
                const Bn = {
                    ...Ef(),
                    ...Ue.data.conversationMap[st],
                    type: kr.HUMAN,
                    text: gt,
                    richText: void 0,
                    bubbleId: st,
                    serverBubbleId: st,
                    isOptimistic: !0,
                    context: PI(Be)
                  },
                  Ti = jE(Bn),
                  cr = Ue.data.fullConversationHeadersOnly.findIndex(_r => _r.bubbleId === st);
                bh(() => {
                  Ue.setData("conversationMap", st, Bn), Ue.setData("fullConversationHeadersOnly", OG(cr === -1 ? Ue.data.fullConversationHeadersOnly.length : cr, Ti)), Ue.setData("createdFromBackgroundAgent", {
                    ...Ue.data.createdFromBackgroundAgent,
                    kickoffMessageId: st
                  });
                });
              }
              const tt = gt !== void 0 ? await this._buildSelectedContextForComposer(Be, Ue.composerId, p?.images ?? [], {
                  messageText: gt,
                  disableIdeState: !0,
                  diffTabGitAction: p?.diffTabGitAction,
                  documentFiles: p?.documents ?? [],
                  activeCustomMode: p?.activeCustomMode,
                  trackSubmittedSlashSubjects: p?.simulatedMsgReason === void 0,
                  signal: de.signal,
                  promptUploadCleanup: ht
                }) : void 0,
                St = gt !== void 0 ? b3o(this.experimentService, cpe(e.unifiedMode), p ?? {}) : void 0,
                kt = gt !== void 0 ? new o0({
                  text: gt,
                  richText: oe === void 0 ? a !== void 0 ? a.richText : p?.richText : void 0,
                  messageId: st,
                  selectedContext: tt,
                  customModeIntent: St?.customModeIntent,
                  ...(et ?? {})
                }) : void 0,
                bt = kt ? iKt(kt, e.unifiedMode, {
                  modeOverride: St?.modeOverride
                }) : void 0,
                Xt = (r?.conversationAction.action.case === "executePlanAction" && dt !== void 0 ? new T1({
                  action: {
                    case: "executePlanAction",
                    value: {
                      ...r.conversationAction.action.value,
                      kickoffMessageId: dt
                    }
                  }
                }) : r?.conversationAction) ?? (Kt ? new T1({
                  action: {
                    case: "resumeAction",
                    value: {}
                  }
                }) : bt?.conversationAction),
                tn = new K8e({
                  bcId: le,
                  snapshotNameOrId: H,
                  devcontainerStartingPoint: new z8e({
                    url: B,
                    ...(Tt.ref && !x ? {
                      ref: Tt.ref
                    } : {}),
                    ...(w.environmentPublicId ? {
                      environmentPublicId: w.environmentPublicId
                    } : {}),
                    ...(w.environmentName ? {
                      environmentName: w.environmentName
                    } : {}),
                    ...(w.repoConfig ? {
                      repoConfig: w.repoConfig
                    } : {}),
                    ...(Wt.length > 0 ? {
                      startingRefs: Wt
                    } : {}),
                    targetSelection: KR_(t.environment.startTargetSelection)
                  }),
                  snapshotWorkspaceRootPath: XU,
                  returnImmediately: !0,
                  repoUrl: B,
                  source: Rc.GLASS,
                  autoBranch: Tt.autoBranch,
                  ...(Tt.baseBranch && !x ? {
                    baseBranch: Tt.baseBranch
                  } : {}),
                  conversationAction: Xt,
                  startingMessageType: bt?.startingMessageType,
                  addInitialMessageToResponses: Xt !== void 0 && !Kt ? !0 : void 0,
                  modelDetails: Pt,
                  requestedModels: Ht,
                  useExperimentalModelOptOut: y.useExperimentalModelOptOut === !0 ? !0 : void 0,
                  repositoryInfo: {
                    pathEncryptionKey: "",
                    shouldSyncIndex: !1
                  },
                  labels: K ? z : void 0,
                  privateWorkerOwnerFilter: X,
                  privateWorkspaceIdentifier: K ? oDo(t.environment.privateWorkspaceIdentifier) : void 0,
                  workspaceBinding: E ? dFh(L) : void 0,
                  selectedPrivateWorkerId: K ? t.environment.selectedPrivateWorkerId : void 0,
                  usePrivateWorker: K ? !0 : void 0,
                  conversationState: e.conversationState,
                  preFetchedBlobs: xe,
                  agentSessionId: fe,
                  kickoffMessageId: dt ?? st,
                  name: Q,
                  forceCluster: $Kh(this.reactiveStorageService),
                  teamId: this.cursorAuthenticationService?.getTeamId(),
                  skills: []
                }),
                ln = await Re("cloud_start_rpc", async () => {
                  if (n?.simulateMigrationError === !0) throw await $l(0), new Error("Simulated cloud migration error");
                  return n?.progress?.report({
                    message: "Starting migrated cloud agent..."
                  }), await this.aiService.backgroundComposerSyncClient.startBackgroundComposerFromSnapshot(tn, {
                    signal: de.signal,
                    headers: od(ue)
                  });
                });
              ht.disarm();
              const an = ln.composer;
              Je = an?.bcId ?? le;
              const pn = rDo(an?.workspaceBinding) ?? L,
                In = Date.now(),
                Nn = A ? {
                  repoUrls: [],
                  transportRepoUrls: []
                } : tFh({
                  composerRepoUrls: an?.repoUrls,
                  composerRepoUrl: an?.repoUrl,
                  fallbackRepoUrls: w.repoUrls,
                  fallbackTransportRepoUrls: G,
                  fallbackRepoUrl: B
                }),
                Ln = {
                  bcId: Je,
                  createdAt: an?.createdAtMs ?? In,
                  updatedAt: an?.lastMessageActivityAtMs ?? an?.updatedAtMs ?? In,
                  lastMessageActivityAtMs: an?.lastMessageActivityAtMs,
                  workspaceRootPath: an?.workspaceRootPath || XU,
                  name: an?.name || Q,
                  branchName: A ? an?.branchName || void 0 : an?.branchName || ee,
                  latestCommitSha: k0e(an?.latestCommitSha),
                  repoUrl: A ? kir(an?.repoUrl) : kir(an?.repoUrl) ?? B,
                  repoUrls: Nn.repoUrls,
                  transportRepoUrls: !A && Nn.transportRepoUrls.length > 0 ? Nn.transportRepoUrls : void 0,
                  branchesByRepo: A ? [] : te,
                  status: an?.status ?? yo.CREATING,
                  isArchived: !1,
                  hasStartedVm: an?.hasStartedVm ?? !1,
                  isOwnedByDifferentTeamMember: !1,
                  modelDetails: an?.modelDetails,
                  requestedModel: an?.requestedModel,
                  source: Rc.GLASS,
                  usePrivateWorker: an?.usePrivateWorker ?? t.environment.usePrivateWorker === !0,
                  workspaceBinding: pn,
                  privateWorkspaceIdentifier: pn?.privateWorkspaceIdentifier ?? Sir(an?.privateWorkspaceIdentifier) ?? t.environment.privateWorkspaceIdentifier,
                  managerAgentId: i,
                  subagentParentId: i
                };
              this._cloudAgents = this._cloudAgents.map(Bn => Bn.bcId === le ? Ln : Bn), this._nonDurableOptimisticAgentIds.delete(le), this._nonDurableOptimisticAgentIds.delete(Je), this.agentProjectService.persistAll(), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), Je !== le && (this.structuredLogService.warn("background_composer", "CloudAgentRepository: migration start response bcId mismatch", {
                requestId: ue,
                requestedBcId: le,
                responseBcId: Je
              }), this._backend.deleteStream(le), Ne()), this._backend.deleteStream(Je), i !== void 0 && (await this._attachMigratedAgentToCloudProject({
                agentId: Je,
                cloudProjectAgentId: i,
                signal: de.signal,
                onFailed: Bn => me("onCloudProjectAttachFailed", () => n?.onCloudProjectAttachFailed?.(Bn))
              })), n?.progress?.report({
                message: "Connecting to migrated cloud agent..."
              }), (await Re("cloud_connect_agent", () => this._loadIntoExistingHandle(Je, Ue))).dispose(), Iar(Ue, St?.stateToCommit), this._markPendingCreationComplete(Je), n?.progress?.report({
                message: "Finishing cloud migration..."
              });
              let Hi = !1;
              Ce("cloud_flush_pending_queue");
              try {
                const Bn = Je !== le ? this._perAgentState(le)?.pendingCreationQueueState : void 0;
                if (Bn !== void 0 && (Bn.queueSnapshot.length > 0 || Bn.submitNowItems.length > 0)) throw new Error(`Migration start response bcId mismatch stranded the transferred queue (requested ${le}, got ${Je})`);
                await this._flushPendingCreationQueueIfNeeded(Je), ye("cloud_flush_pending_queue");
              } catch (Bn) {
                Hi = !0, ke("cloud_flush_pending_queue", Bn), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to flush pending queue after migration creation; keeping source unarchived", {
                  agentId: Je,
                  sourceAgentId: e.sourceAgentId,
                  error: Bn instanceof Error ? Bn : void 0
                });
              }
              if (Hi) {
                Ce("cloud_rollback");
                try {
                  e.sourceFinalizer.rollbackOptimisticArchive(), ye("cloud_rollback");
                } catch (Bn) {
                  ke("cloud_rollback", Bn), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to restore source agent after pending queue flush failure", {
                    agentId: e.sourceAgentId,
                    error: Bn instanceof Error ? Bn : void 0
                  });
                }
              } else {
                Ce("cloud_finalize_source");
                try {
                  await e.sourceFinalizer.commitArchive(), ye("cloud_finalize_source");
                } catch (Bn) {
                  ke("cloud_finalize_source", Bn), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to finalize migrated source agent after cloud startup", {
                    agentId: e.sourceAgentId,
                    error: Bn instanceof Error ? Bn : void 0
                  });
                }
              }
              const Qn = e.sourceAgentId?.trim() ?? "";
              !ce && Qn.length > 0 && Qn !== le && (Ce("cloud_archive_local_mirror"), await this._archiveStaleLocalMirrorAfterMintedMigration(mXg(Qn)), ye("cloud_archive_local_mirror")), me("onAsyncMigrationCompleted", () => n?.onAsyncMigrationCompleted?.({
                agentId: Je,
                requestId: ue
              }));
            } catch (Ot) {
              await ht.abortAll(), rt !== void 0 && this._pendingCreationAttachmentsByQueueItemId?.delete(rt.id);
              const Tt = Ot instanceof Error ? Ot.message : String(Ot);
              this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to create cloud agent from migration", Ot instanceof Error ? Ot : void 0, {
                requestId: ue,
                requestedBcId: le,
                responseBcId: Je,
                repoUrl: H
              }), this._removeAgentsFromRepository([le, Je]), Ne();
              let Wt;
              Ce("cloud_rollback");
              try {
                e.sourceFinalizer.rollbackOptimisticArchive(Ot, ue), Wt = e.sourceAgentId, ye("cloud_rollback");
              } catch (Ht) {
                ke("cloud_rollback", Ht), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to rollback source agent after cloud migration failure", {
                  agentId: e.sourceAgentId,
                  error: Ht instanceof Error ? Ht : void 0
                });
              }
              throw me("onAsyncMigrationFailed", () => n?.onAsyncMigrationFailed?.({
                failedAgentId: le,
                restoredAgentId: Wt,
                errorMessage: Tt,
                requestId: ue,
                error: Ot
              })), Wt && me("onRollback", () => n?.onRollback?.({
                failedAgentId: le,
                restoredAgentId: Wt,
                errorMessage: Tt,
                requestId: ue,
                error: Ot
              })), Ot;
            }
          })().catch(() => {}), mt;
        }
        async duplicateAgent() {
          throw new Error("Cloud agents cannot be duplicated locally");
        }
        async createSideChat(e, t) {
          const n = this._findKnownCloudAgent(e);
          if (n?.sideChatInfo !== void 0) throw new Error("Cannot create a side chat inside a side chat. Return to the main thread first.");
          if (n?.isArchived === !0 || n?.isKilled === !0) throw new Error("This agent is no longer active");
          const i = t?.creationId?.trim() || zn(),
            r = t?.name?.trim() || void 0,
            s = await lJg({
              parentBcId: e,
              creationId: i
            });
          if (this._perAgentState(s)?.loadedAgent !== void 0 || this._findKnownCloudAgent(s) !== void 0) {
            const b = this._perAgentState(s)?.pendingCreationQueueState,
              y = b?.isCreating === !0;
            y && t?.onBackgroundCreationSettled && (b.retrySettleCallbacks ??= []).push(t.onBackgroundCreationSettled);
            const w = await this.loadAgent(s);
            return y || this._notifySideChatCreationSettled(s, t?.onBackgroundCreationSettled, {
              kind: "succeeded"
            }), w;
          }
          if (n === void 0) {
            const b = await this._createSideChatAwaited(e, i, s, r, t);
            return this._notifySideChatCreationSettled(s, t?.onBackgroundCreationSettled, {
              kind: "succeeded"
            }), b;
          }
          const o = r ?? DEi,
            a = this._buildOptimisticSideChatAgent({
              sideChatId: s,
              parentAgent: n,
              name: o
            }),
            c = this._perAgentState(e)?.loadedAgent?.composerDataHandle,
            l = c?.data.unifiedMode,
            u = c?.data.modelConfig ? LCt(c.data.modelConfig) : this.modelConfigService.getModelConfig(l === "background" ? "background-composer" : "composer");
          this._handleManager.getHandleIfLoaded(s) && (await this._handleManager.unloadComposer(s));
          const h = this._handleManager.pushComposer({
            ...Q5(u, s, l),
            createdFromBackgroundAgent: {
              bcId: s,
              shouldStreamMessages: !0
            },
            name: o
          });
          if (!h) throw new Error("Optimistic side-chat composer is already owned by another lifecycle");
          this._upsertLoadableCloudSubagent(a);
          const p = new AbortController();
          let g;
          try {
            g = this._registerOptimisticLoadedAgent(s, a, h, p, () => this.aiService.backgroundComposerSyncClient);
          } catch (b) {
            throw this._removeAgentsFromRepository([s]), b;
          }
          const f = this._perAgentState(s)?.pendingCreationQueueState;
          if (f === void 0) throw this._removeAgentsFromRepository([s]), new Error("Optimistic side-chat creation state was not registered");
          const v = t?.initialPrompt?.text ?? "";
          return v.trim().length > 0 && (h.setData("text", v), t?.initialPrompt?.richText !== void 0 && h.setData("richText", t.initialPrompt.richText)), this._completeSideChatCreationInBackground({
            parentAgentId: e,
            sideChatId: s,
            creationId: i,
            name: r,
            optimisticAgent: a,
            creationState: f,
            abortSignal: p.signal,
            onBackgroundCreationSettled: t?.onBackgroundCreationSettled
          }), this._createLoadedAgentReference(g);
        }
        _buildOptimisticSideChatAgent(e) {
          const {
              sideChatId: t,
              parentAgent: n,
              name: i
            } = e,
            r = Date.now();
          return {
            bcId: t,
            createdAt: r,
            updatedAt: r,
            workspaceRootPath: n.workspaceRootPath || XU,
            name: i,
            status: yo.FINISHED,
            isArchived: !1,
            hasStartedVm: n.hasStartedVm,
            isOwnedByDifferentTeamMember: !1,
            source: Rc.AS_SIDE_CHAT_FROM_CLOUD,
            repoUrl: n.repoUrl,
            repoUrls: n.repoUrls,
            transportRepoUrls: n.transportRepoUrls,
            cloudTargetKey: n.cloudTargetKey,
            environmentName: n.environmentName,
            modelDetails: n.modelDetails,
            requestedModel: n.requestedModel,
            branchName: n.branchName,
            subagentParentId: n.bcId,
            sideChatInfo: {
              parentBcId: n.bcId,
              seedTurnCount: 0
            }
          };
        }