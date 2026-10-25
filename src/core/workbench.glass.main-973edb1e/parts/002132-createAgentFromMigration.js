async createAgentFromMigration(t, e, n) {
          if (e.type !== "new") throw new Error("CloudAgentRepositoryService only supports new environments for migration targets");
          const i = n?.cloudProjectAgentId?.trim() || void 0;
          if (i !== void 0) {
            if (!wc(i)) throw new Error("A migrated agent can only join a cloud Project");
            const Pe = this.getAgentHeader(i);
            if (Pe === void 0) throw new Error("Target Project not found");
            jHf(Pe);
          }
          const r = t.planBuild,
            s = r?.planContent ?? t.planSnapshot;
          let o;
          if (s) {
            const Pe = t.conversationState.plans;
            delete Pe[s.planId], Pe[s.planId] = new HTr({
              id: s.planId,
              path: ""
            }), s.content.length > 0 && (o = gv0(s.content), t.conversationState.plan = o.id);
          }
          const a = r === void 0 && t.wasActiveTurn === !0 ? t.interruptedLastUserMessage : void 0,
            l = r === void 0 && t.wasActiveTurn === !0 && (t.conversationState.turns?.length ?? 0) > 0 && this.experimentService.checkFeatureGate(ePf, {
              disableExposureLog: !0
            }),
            c = (a !== void 0 || l) && n?.message !== void 0 && n.message.trim().length > 0 ? n.message : void 0;
          let u = n?.message;
          r !== void 0 || l ? u = void 0 : a !== void 0 && (u = a.text);
          const d = n?.submitOptions,
            h = a !== void 0 || l ? void 0 : d,
            p = u !== void 0 && u.trim().length > 0,
            f = (t.conversationState.turns?.length ?? 0) > 0 || (t.conversationState.rootPromptMessagesJson?.length ?? 0) > 0,
            g = n?.message !== void 0 && !p && (d?.images?.length ?? 0) === 0;
          r === void 0 && g && !f && xPn(u ?? "", "create", d);
          const _ = u !== void 0 ? a?.messageId ?? xi() : void 0,
            b = Q2f((a === void 0 && !l ? d?.modelConfig : void 0) ?? n?.modelConfig ?? r?.modelConfig ?? t.modelConfig ?? this.modelConfigService.getModelConfig("background-composer"), this.modelConfigService),
            y = await this._resolveCloudStartTarget(e),
            S = y.kind === "privateWorkspace",
            k = y.kind === "repoLessPool",
            w = S || k,
            T = Lwf(e.environment, t.sourceWorkspaceIdentifier),
            I = !S && !T && (!k || y.repoConfig !== void 0),
            A = S ? y.workspaceBinding : void 0,
            P = y.primaryRepoUrl,
            M = k ? y.repoConfig?.repos[0]?.repoUrl ?? "" : P,
            {
              snapshotName: N,
              fullUrl: O
            } = Y0l(y),
            U = U0l({
              startTarget: y,
              environmentRepoUrls: e.environment.repoUrls,
              fallbackRepoUrl: O
            }),
            j = !k && F2f(y.repoConfig),
            $ = e.environment.selectedPrivateWorkerCanonicalName?.trim() || void 0,
            H = S ? pQa({
              selectedMachineName: $ ?? ""
            }) : svl({
              usePrivateWorker: e.environment.usePrivateWorker,
              explicitLabels: void 0,
              repoUrl: k ? void 0 : O,
              poolName: y.kind === "repoLessPool" ? y.poolName : tlt(e.environment),
              selectedMachineName: $,
              includeSharedAssignmentAllowedLabel: $ !== void 0
            }),
            W = H.some(Pe => Pe.key === "name"),
            z = W ? this.reactiveStorageService.applicationUserPersistentStorage.dashboardUserId : void 0,
            K = W && z !== void 0 && z > 0 ? new Ses({
              ownerCursorUserId: z
            }) : void 0;
          if (W && K === void 0) throw new Error("CloudAgentRepository: cannot remote-control onto a specific private worker without a dashboard user id");
          const G = e.environment.usePrivateWorker === !0 && H.length > 0 && (!W || K !== void 0),
            Y = t.name ?? e.environment.name ?? "Migrated Agent";
          let Q = r ? [] : [...(t.branchesByRepo ?? [])],
            X = r ? void 0 : j2f({
              repoUrl: M,
              repoConfig: k ? void 0 : y.repoConfig,
              branchesByRepo: Q,
              fallbackBranch: Mms(t)
            });
          const ee = r || X !== void 0 || j || T ? void 0 : n1(t.conversationState.trackedGitRepoBranches[0]?.branchName);
          let te;
          const ie = n?.promoteMirrorBcId?.trim(),
            re = ie && ie.length > 0 ? ie : `bc-${xi()}`,
            se = re,
            oe = new AbortController(),
            ce = t.stableId?.trim() || xi(),
            ae = (Pe, Oe) => {
              if (Oe) try {
                Oe();
              } catch (Je) {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: migration lifecycle callback failed", {
                  callbackName: Pe,
                  agentId: re,
                  requestId: se,
                  error: Je instanceof Error ? Je : void 0
                });
              }
            },
            de = Pe => {
              ae("onMigrationStageStarted", () => n?.onMigrationStageStarted?.({
                stage: Pe,
                requestId: se
              }));
            },
            ue = Pe => {
              ae("onMigrationStageCompleted", () => n?.onMigrationStageCompleted?.({
                stage: Pe,
                requestId: se
              }));
            },
            pe = (Pe, Oe) => {
              ae("onMigrationStageFailed", () => n?.onMigrationStageFailed?.({
                stage: Pe,
                requestId: se,
                error: Oe
              }));
            },
            me = async (Pe, Oe) => {
              de(Pe);
              try {
                const Je = await Oe();
                return ue(Pe), Je;
              } catch (Je) {
                throw pe(Pe, Je), Je;
              }
            },
            fe = () => {
              i !== void 0 && this._projectWorkerMembership.settleAdd(i, re, "failed", "adopt");
            },
            be = kn0(Q, M, !0) ?? (j ? void 0 : n1(n?.defaultBranch)) ?? n1(t.defaultBranch),
            _e = !!cvl(X, be).autoBranch && !n?.includeUncommittedChanges,
            Ee = r !== void 0 && n?.includeUncommittedChanges !== !0,
            ye = I && t.pushToRemote && !_e && !Ee;
          n?.progress?.report({
            message: "Preparing migrated conversation..."
          });
          const Te = await me("cloud_prepare_conversation", async () => t.prehydratedComposerData ? {
              conversationMap: await vp0({
                conversationMap: {
                  ...t.prehydratedComposerData.conversationMap
                },
                conversationState: t.conversationState,
                blobStore: t.blobStore
              }),
              conversationHeaders: [...t.prehydratedComposerData.fullConversationHeadersOnly],
              todos: [...t.prehydratedComposerData.todos]
            } : Hpe({
              conversationState: t.conversationState,
              blobStore: t.blobStore,
              instantiationService: this.instantiationService,
              selectedContextService: this.selectedContextService,
              structuredLogService: this.structuredLogService,
              enableLazyStepLoading: !0,
              onlyLastStepForCompletedTurns: !1,
              lastTurnPending: !0
            })),
            Ce = (a !== void 0 ? a.context : h?.context) ?? Ly(),
            De = r?.planContent !== void 0 ? xi() : void 0,
            Re = u !== void 0 ? ile(h?.simulatedMsgReason, h?.simulatedMessageMetadata, {
              includeEmptyMetadata: !0,
              defaultToEmptyMetadata: !0
            }) : void 0,
            Me = {
              ...Te.conversationMap
            },
            Fe = [...Te.conversationHeaders];
          if (r?.planContent !== void 0 && De !== void 0) {
            const Pe = {
              ...Q_(),
              type: qr.HUMAN,
              text: "",
              richText: "",
              bubbleId: De,
              serverBubbleId: De,
              isOptimistic: !0,
              isPlanExecution: !0,
              planId: r.planContent.planId,
              planTitle: r.planContent.title
            };
            Me[Pe.bubbleId] = Pe, Fe.push(_R(Pe));
          } else if (u !== void 0 && _ !== void 0 && Me[_] === void 0) {
            const Pe = {
              ...Q_(),
              type: qr.HUMAN,
              text: u,
              richText: a !== void 0 ? a.richText : h?.richText,
              bubbleId: _,
              serverBubbleId: _,
              isOptimistic: !0,
              ...(Re ?? {}),
              context: SS(Ce)
            };
            Me[Pe.bubbleId] = Pe, Fe.push(_R(Pe));
          }
          n?.progress?.report({
            message: "Preparing cloud migration data..."
          });
          const we = await me("cloud_prepare_data", async () => {
              const Pe = Yp(),
                Oe = await fze(t.conversationState, t.blobStore);
              return await Promise.all(Oe.map(async Je => {
                if (o !== void 0 && fv0(Je, o.id)) return o;
                const it = await t.blobStore.getBlob(Pe, Je);
                return new rV({
                  id: new Uint8Array(Je),
                  value: it
                });
              }));
            }),
            $e = c !== void 0 ? {
              id: xi(),
              query: c,
              richText: d?.richText,
              contextOverride: d?.context ? SS(d.context) : void 0,
              modelOverride: d?.modelConfig?.modelName,
              maxModeOverride: d?.modelConfig?.maxMode,
              ...(() => {
                const Pe = AHf(d, ZCe(t.unifiedMode));
                return Pe !== void 0 ? {
                  customModeSubmitState: Pe
                } : {};
              })()
            } : void 0;
          $e !== void 0 && ((d?.images?.length ?? 0) > 0 || (d?.documents?.length ?? 0) > 0) && this._pendingCreationAttachmentsByQueueItemId?.set($e.id, {
            images: d?.images,
            documents: d?.documents
          });
          const {
            optimisticHandle: Le,
            optimisticRef: qe
          } = await me("cloud_register_optimistic_agent", async () => {
            this._handleManager.getHandleIfLoaded(re) && (await this._handleManager.unloadComposer(re));
            const Pe = this._handleManager.pushComposer({
              ...wF(b, re, t.unifiedMode ?? MKt(t.conversationState.mode)),
              createdFromBackgroundAgent: {
                bcId: re,
                shouldStreamMessages: !0,
                kickoffMessageId: De ?? _
              },
              conversationState: t.conversationState,
              conversationMap: Me,
              fullConversationHeadersOnly: Fe,
              todos: Te.todos,
              queueItems: Jms([...(t.queueItems ?? t.prehydratedComposerData?.queueItems ?? []), ...($e !== void 0 ? [$e] : [])]),
              ...vEk(t, h),
              name: Y,
              ...(t.isProject === !0 ? {
                isProject: !0,
                projectAppearance: t.projectAppearance,
                projectConversationModel: t.projectConversationModel ?? "sendMessage"
              } : {}),
              agentSessionId: ce,
              status: "generating"
            });
            if (!Pe) throw new Error("Optimistic migrated cloud composer is already owned by another lifecycle");
            const Oe = {
              bcId: re,
              createdAt: Date.now(),
              workspaceRootPath: k8,
              name: Y,
              branchName: w ? void 0 : X,
              branchesByRepo: w ? [] : Q,
              repoUrl: w ? void 0 : O,
              repoUrls: w ? void 0 : y.repoUrls,
              transportRepoUrls: w ? void 0 : U,
              cloudTargetKey: e.environment.cloudTargetKey,
              status: Io.CREATING,
              isArchived: !1,
              hasStartedVm: !1,
              isOwnedByDifferentTeamMember: !1,
              source: Ll.GLASS,
              usePrivateWorker: e.environment.usePrivateWorker === !0,
              workspaceBinding: A,
              privateWorkspaceIdentifier: A?.privateWorkspaceIdentifier ?? e.environment.privateWorkspaceIdentifier,
              isProject: t.isProject,
              projectAppearance: t.projectAppearance,
              managerAgentId: i,
              subagentParentId: i
            };
            n?.progress?.report({
              message: "Finalizing migration..."
            });
            const Je = this._createBackgroundComposerEnvironmentReference(re, k8),
              it = this.agentProjectService.createProject(Je, Y);
            this.agentProjectService.setMembership(re, it), this._nonDurableOptimisticAgentIds.add(re), i !== void 0 && this._projectWorkerMembership.recordAdd(i, re), this._cloudAgents = [Oe, ...this._cloudAgents];
            try {
              this._syncAgentHeaders(), this._resyncCloudAgentListPollTimer?.();
              const rt = this._ensurePerAgent(re);
              rt.createdInThisWindow = !0, rt.preserveMigrationConversationUntilTurnsPresent = !0, s && (rt.migratedPlanContentByPlanId = new Map([[s.planId, s.content]]), this._persistMigratedPlanContentForAgent(re, rt.migratedPlanContentByPlanId)), await this._setOptimisticWorkspaceReference(rt, t.sourceWorkspaceIdentifier);
              const Ke = this._registerOptimisticLoadedAgent(re, Oe, Pe, oe, () => this.aiService.backgroundComposerSyncClient),
                nt = this._createLoadedAgentReference(Ke);
              return {
                optimisticHandle: Pe,
                optimisticRef: nt
              };
            } catch (rt) {
              throw this._removeAgentsFromRepository([re]), fe(), rt;
            }
          });
          return (async () => {
            let Pe = re;
            const Oe = pIi();
            ae("onAsyncMigrationStarted", () => n?.onAsyncMigrationStarted?.({
              agentId: re,
              requestId: se
            }));
            try {
              const Je = Cp0(t, X);
              if (ee !== void 0 && ee !== be) {
                const Wt = n?.confirmGitTransferFailure;
                if (Wt) {
                  const nn = {
                    branchName: ee,
                    commitSha: t.commitSha,
                    reason: "No active local branch was available to transfer."
                  };
                  await Wt(nn), te = uvl(nn);
                }
              }
              if (te === void 0 && ye) {
                n?.progress?.report({
                  message: "Pushing to remote..."
                });
                let Wt;
                try {
                  Wt = await me("cloud_push_to_remote", () => t.pushToRemote(n?.includeUncommittedChanges ? {
                    snapshot: !0
                  } : void 0));
                } catch (nn) {
                  const tn = n?.confirmGitTransferFailure;
                  if (Ra(nn) || j || !tn) throw nn;
                  const gn = {
                    branchName: X ?? ee,
                    commitSha: t.commitSha,
                    reason: nn instanceof Error && nn.message.trim().length > 0 ? nn.message.trim() : String(nn).trim()
                  };
                  await tn(gn), te = uvl(gn), X = void 0, Q = [], this._cloudAgents = this._cloudAgents.map(Tn => Tn.bcId === re ? {
                    ...Tn,
                    branchName: void 0,
                    branchesByRepo: []
                  } : Tn), this._syncAgentHeaders();
                }
                Wt && (X = Wt, Q = wn0(Q, M, Wt), this._cloudAgents = this._cloudAgents.map(nn => nn.bcId === re ? {
                  ...nn,
                  branchName: Wt,
                  branchesByRepo: Q
                } : nn), this._syncAgentHeaders());
              }
              const it = cvl(X, be, {
                  snapshotSourceBranch: Je
                }),
                rt = k ? H2f({
                  repoConfig: y.repoConfig,
                  branchesByRepo: Q,
                  fallbackBranch: X
                }) : $2f(y.repoConfig, Q),
                {
                  requestedModels: Ke,
                  legacyModelDetails: nt
                } = await this._buildStartRequestModelFields(b),
                ze = l && te === void 0;
              let ct = u;
              if (ze) ct = void 0;else if (te !== void 0) {
                const Wt = u ?? a?.text;
                Wt === void 0 ? ct = te : ct = `${te}

User follow-up:
${Wt}`;
              }
              const ht = ze ? void 0 : te !== void 0 && a !== void 0 ? xi() : _ ?? (ct !== void 0 ? xi() : void 0);
              if (te !== void 0 && ct !== void 0 && ht !== void 0) {
                const Wt = {
                    ...Q_(),
                    ...Le.data.conversationMap[ht],
                    type: qr.HUMAN,
                    text: ct,
                    richText: void 0,
                    bubbleId: ht,
                    serverBubbleId: ht,
                    isOptimistic: !0,
                    context: SS(Ce)
                  },
                  nn = _R(Wt),
                  tn = Le.data.fullConversationHeadersOnly.findIndex(gn => gn.bubbleId === ht);
                Am(() => {
                  Le.setData("conversationMap", ht, Wt), Le.setData("fullConversationHeadersOnly", uJ(tn === -1 ? Le.data.fullConversationHeadersOnly.length : tn, nn)), Le.setData("createdFromBackgroundAgent", {
                    ...Le.data.createdFromBackgroundAgent,
                    kickoffMessageId: ht
                  });
                });
              }
              const xe = ct !== void 0 ? await this._buildSelectedContextForComposer(Ce, Le.composerId, h?.images ?? [], {
                  messageText: ct,
                  disableIdeState: !0,
                  diffTabGitAction: h?.diffTabGitAction,
                  documentFiles: h?.documents ?? [],
                  activeCustomMode: h?.activeCustomMode,
                  trackSubmittedSlashSubjects: h?.simulatedMsgReason === void 0,
                  signal: oe.signal,
                  promptUploadCleanup: Oe
                }) : void 0,
                lt = ct !== void 0 ? Q0l(this.experimentService, ZCe(t.unifiedMode), h ?? {}) : void 0,
                He = ct !== void 0 ? new Qk({
                  text: ct,
                  richText: te === void 0 ? a !== void 0 ? a.richText : h?.richText : void 0,
                  messageId: ht,
                  selectedContext: xe,
                  customModeIntent: lt?.customModeIntent,
                  ...(Re ?? {})
                }) : void 0,
                Ne = He ? n2n(He, t.unifiedMode, {
                  modeOverride: lt?.modeOverride
                }) : void 0,
                ot = (r?.conversationAction.action.case === "executePlanAction" && De !== void 0 ? new FI({
                  action: {
                    case: "executePlanAction",
                    value: {
                      ...r.conversationAction.action.value,
                      kickoffMessageId: De
                    }
                  }
                }) : r?.conversationAction) ?? (ze ? new FI({
                  action: {
                    case: "resumeAction",
                    value: {}
                  }
                }) : Ne?.conversationAction),
                gt = new qot({
                  bcId: re,
                  snapshotNameOrId: N,
                  devcontainerStartingPoint: new Got({
                    url: O,
                    ...(it.ref && !k ? {
                      ref: it.ref
                    } : {}),
                    ...(y.environmentPublicId ? {
                      environmentPublicId: y.environmentPublicId
                    } : {}),
                    ...(y.environmentName ? {
                      environmentName: y.environmentName
                    } : {}),
                    ...(y.repoConfig ? {
                      repoConfig: y.repoConfig
                    } : {}),
                    ...(rt.length > 0 ? {
                      startingRefs: rt
                    } : {}),
                    targetSelection: _n0(e.environment.startTargetSelection)
                  }),
                  snapshotWorkspaceRootPath: k8,
                  returnImmediately: !0,
                  repoUrl: O,
                  source: Ll.GLASS,
                  autoBranch: it.autoBranch,
                  ...(it.baseBranch && !k ? {
                    baseBranch: it.baseBranch
                  } : {}),
                  conversationAction: ot,
                  startingMessageType: Ne?.startingMessageType,
                  addInitialMessageToResponses: ot !== void 0 && !ze ? !0 : void 0,
                  modelDetails: nt,
                  requestedModels: Ke,
                  useExperimentalModelOptOut: b.useExperimentalModelOptOut === !0 ? !0 : void 0,
                  repositoryInfo: {
                    pathEncryptionKey: "",
                    shouldSyncIndex: !1
                  },
                  labels: G ? H : void 0,
                  privateWorkerOwnerFilter: K,
                  privateWorkspaceIdentifier: G ? ovl(e.environment.privateWorkspaceIdentifier) : void 0,
                  workspaceBinding: S ? G2f(A) : void 0,
                  selectedPrivateWorkerId: G ? e.environment.selectedPrivateWorkerId : void 0,
                  usePrivateWorker: G ? !0 : void 0,
                  conversationState: t.conversationState,
                  preFetchedBlobs: we,
                  agentSessionId: ce,
                  kickoffMessageId: De ?? ht,
                  name: Y,
                  forceCluster: UHf(this.reactiveStorageService),
                  teamId: this.cursorAuthenticationService?.getTeamId(),
                  skills: []
                }),
                pt = await me("cloud_start_rpc", async () => {
                  if (n?.simulateMigrationError === !0) throw await pd(0), new Error("Simulated cloud migration error");
                  return n?.progress?.report({
                    message: "Starting migrated cloud agent..."
                  }), await this.aiService.backgroundComposerSyncClient.startBackgroundComposerFromSnapshot(gt, {
                    signal: oe.signal,
                    headers: bh(se)
                  });
                });
              Oe.disarm();
              const mt = pt.composer;
              Pe = mt?.bcId ?? re;
              const bt = rvl(mt?.workspaceBinding) ?? A,
                It = Date.now(),
                Et = w ? {
                  repoUrls: [],
                  transportRepoUrls: []
                } : N2f({
                  composerRepoUrls: mt?.repoUrls,
                  composerRepoUrl: mt?.repoUrl,
                  fallbackRepoUrls: y.repoUrls,
                  fallbackTransportRepoUrls: U,
                  fallbackRepoUrl: O
                }),
                Tt = {
                  bcId: Pe,
                  createdAt: mt?.createdAtMs ?? It,
                  updatedAt: mt?.lastMessageActivityAtMs ?? mt?.updatedAtMs ?? It,
                  lastMessageActivityAtMs: mt?.lastMessageActivityAtMs,
                  workspaceRootPath: mt?.workspaceRootPath || k8,
                  name: mt?.name || Y,
                  branchName: w ? mt?.branchName || void 0 : mt?.branchName || X,
                  latestCommitSha: $de(mt?.latestCommitSha),
                  repoUrl: w ? dds(mt?.repoUrl) : dds(mt?.repoUrl) ?? O,
                  repoUrls: Et.repoUrls,
                  transportRepoUrls: !w && Et.transportRepoUrls.length > 0 ? Et.transportRepoUrls : void 0,
                  branchesByRepo: w ? [] : Q,
                  status: mt?.status ?? Io.CREATING,
                  isArchived: !1,
                  hasStartedVm: mt?.hasStartedVm ?? !1,
                  isOwnedByDifferentTeamMember: !1,
                  modelDetails: mt?.modelDetails,
                  requestedModel: mt?.requestedModel,
                  source: Ll.GLASS,
                  usePrivateWorker: mt?.usePrivateWorker ?? e.environment.usePrivateWorker === !0,
                  workspaceBinding: bt,
                  privateWorkspaceIdentifier: bt?.privateWorkspaceIdentifier ?? uds(mt?.privateWorkspaceIdentifier) ?? e.environment.privateWorkspaceIdentifier,
                  managerAgentId: i,
                  subagentParentId: i
                };
              this._cloudAgents = this._cloudAgents.map(Wt => Wt.bcId === re ? Tt : Wt), this._nonDurableOptimisticAgentIds.delete(re), this._nonDurableOptimisticAgentIds.delete(Pe), this.agentProjectService.persistAll(), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), Pe !== re && (this.structuredLogService.warn("background_composer", "CloudAgentRepository: migration start response bcId mismatch", {
                requestId: se,
                requestedBcId: re,
                responseBcId: Pe
              }), this._backend.deleteStream(re), fe()), this._backend.deleteStream(Pe), i !== void 0 && (await this._attachMigratedAgentToCloudProject({
                agentId: Pe,
                cloudProjectAgentId: i,
                signal: oe.signal,
                onFailed: Wt => ae("onCloudProjectAttachFailed", () => n?.onCloudProjectAttachFailed?.(Wt))
              })), n?.progress?.report({
                message: "Connecting to migrated cloud agent..."
              }), (await me("cloud_connect_agent", () => this._loadIntoExistingHandle(Pe, Le))).dispose(), jfs(Le, lt?.stateToCommit), this._markPendingCreationComplete(Pe), n?.progress?.report({
                message: "Finishing cloud migration..."
              });
              let jt = !1;
              de("cloud_flush_pending_queue");
              try {
                const Wt = Pe !== re ? this._perAgentState(re)?.pendingCreationQueueState : void 0;
                if (Wt !== void 0 && (Wt.queueSnapshot.length > 0 || Wt.submitNowItems.length > 0)) throw new Error(`Migration start response bcId mismatch stranded the transferred queue (requested ${re}, got ${Pe})`);
                await this._flushPendingCreationQueueIfNeeded(Pe), ue("cloud_flush_pending_queue");
              } catch (Wt) {
                jt = !0, pe("cloud_flush_pending_queue", Wt), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to flush pending queue after migration creation; keeping source unarchived", {
                  agentId: Pe,
                  sourceAgentId: t.sourceAgentId,
                  error: Wt instanceof Error ? Wt : void 0
                });
              }
              if (jt) {
                de("cloud_rollback");
                try {
                  t.sourceFinalizer.rollbackOptimisticArchive(), ue("cloud_rollback");
                } catch (Wt) {
                  pe("cloud_rollback", Wt), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to restore source agent after pending queue flush failure", {
                    agentId: t.sourceAgentId,
                    error: Wt instanceof Error ? Wt : void 0
                  });
                }
              } else {
                de("cloud_finalize_source");
                try {
                  await t.sourceFinalizer.commitArchive(), ue("cloud_finalize_source");
                } catch (Wt) {
                  pe("cloud_finalize_source", Wt), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to finalize migrated source agent after cloud startup", {
                    agentId: t.sourceAgentId,
                    error: Wt instanceof Error ? Wt : void 0
                  });
                }
              }
              const Ft = t.sourceAgentId?.trim() ?? "";
              !ie && Ft.length > 0 && Ft !== re && (de("cloud_archive_local_mirror"), await this._archiveStaleLocalMirrorAfterMintedMigration(oMr(Ft)), ue("cloud_archive_local_mirror")), ae("onAsyncMigrationCompleted", () => n?.onAsyncMigrationCompleted?.({
                agentId: Pe,
                requestId: se
              }));
            } catch (Je) {
              await Oe.abortAll(), $e !== void 0 && this._pendingCreationAttachmentsByQueueItemId?.delete($e.id);
              const it = Je instanceof Error ? Je.message : String(Je);
              this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to create cloud agent from migration", Je instanceof Error ? Je : void 0, {
                requestId: se,
                requestedBcId: re,
                responseBcId: Pe,
                repoUrl: N
              }), this._removeAgentsFromRepository([re, Pe]), fe();
              let rt;
              de("cloud_rollback");
              try {
                t.sourceFinalizer.rollbackOptimisticArchive(Je, se), rt = t.sourceAgentId, ue("cloud_rollback");
              } catch (Ke) {
                pe("cloud_rollback", Ke), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to rollback source agent after cloud migration failure", {
                  agentId: t.sourceAgentId,
                  error: Ke instanceof Error ? Ke : void 0
                });
              }
              throw ae("onAsyncMigrationFailed", () => n?.onAsyncMigrationFailed?.({
                failedAgentId: re,
                restoredAgentId: rt,
                errorMessage: it,
                requestId: se,
                error: Je
              })), rt && ae("onRollback", () => n?.onRollback?.({
                failedAgentId: re,
                restoredAgentId: rt,
                errorMessage: it,
                requestId: se,
                error: Je
              })), Je;
            }
          })().catch(() => {}), qe;
        }
        async duplicateAgent() {
          throw new Error("Cloud agents cannot be duplicated locally");
        }
        async createSideChat(t, e) {
          const n = this._findKnownCloudAgent(t);
          if (n?.sideChatInfo !== void 0) throw new Error("Cannot create a side chat inside a side chat. Return to the main thread first.");
          if (n?.isArchived === !0 || n?.isKilled === !0) throw new Error("This agent is no longer active");
          const i = e?.creationId?.trim() || xi(),
            r = e?.name?.trim() || void 0,
            s = await Sn1({
              parentBcId: t,
              creationId: i
            });
          if (this._perAgentState(s)?.loadedAgent !== void 0 || this._findKnownCloudAgent(s) !== void 0) {
            const _ = this._perAgentState(s)?.pendingCreationQueueState,
              b = _?.isCreating === !0;
            b && e?.onBackgroundCreationSettled && (_.retrySettleCallbacks ??= []).push(e.onBackgroundCreationSettled);
            const y = await this.loadAgent(s);
            return b || this._notifySideChatCreationSettled(s, e?.onBackgroundCreationSettled, {
              kind: "succeeded"
            }), y;
          }
          if (n === void 0) {
            const _ = await this._createSideChatAwaited(t, i, s, r, e);
            return this._notifySideChatCreationSettled(s, e?.onBackgroundCreationSettled, {
              kind: "succeeded"
            }), _;
          }
          const o = r ?? YOe,
            a = this._buildOptimisticSideChatAgent({
              sideChatId: s,
              parentAgent: n,
              name: o
            }),
            l = this._perAgentState(t)?.loadedAgent?.composerDataHandle,
            c = l?.data.unifiedMode,
            u = l?.data.modelConfig ? $ae(l.data.modelConfig) : this.modelConfigService.getModelConfig(c === "background" ? "background-composer" : "composer");
          this._handleManager.getHandleIfLoaded(s) && (await this._handleManager.unloadComposer(s));
          const d = this._handleManager.pushComposer({
            ...wF(u, s, c),
            createdFromBackgroundAgent: {
              bcId: s,
              shouldStreamMessages: !0
            },
            name: o
          });
          if (!d) throw new Error("Optimistic side-chat composer is already owned by another lifecycle");
          this._upsertLoadableCloudSubagent(a);
          const h = new AbortController();
          let p;
          try {
            p = this._registerOptimisticLoadedAgent(s, a, d, h, () => this.aiService.backgroundComposerSyncClient);
          } catch (_) {
            throw this._removeAgentsFromRepository([s]), _;
          }
          const f = this._perAgentState(s)?.pendingCreationQueueState;
          if (f === void 0) throw this._removeAgentsFromRepository([s]), new Error("Optimistic side-chat creation state was not registered");
          const g = e?.initialPrompt?.text ?? "";
          return g.trim().length > 0 && (d.setData("text", g), e?.initialPrompt?.richText !== void 0 && d.setData("richText", e.initialPrompt.richText)), this._completeSideChatCreationInBackground({
            parentAgentId: t,
            sideChatId: s,
            creationId: i,
            name: r,
            optimisticAgent: a,
            creationState: f,
            abortSignal: h.signal,
            onBackgroundCreationSettled: e?.onBackgroundCreationSettled
          }), this._createLoadedAgentReference(p);
        }
        _buildOptimisticSideChatAgent(t) {
          const {
              sideChatId: e,
              parentAgent: n,
              name: i
            } = t,
            r = Date.now();
          return {
            bcId: e,
            createdAt: r,
            updatedAt: r,
            workspaceRootPath: n.workspaceRootPath || k8,
            name: i,
            status: Io.FINISHED,
            isArchived: !1,
            hasStartedVm: n.hasStartedVm,
            isOwnedByDifferentTeamMember: !1,
            source: Ll.AS_SIDE_CHAT_FROM_CLOUD,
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