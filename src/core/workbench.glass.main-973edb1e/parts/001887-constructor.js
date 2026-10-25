constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re, se, oe, le, ce, ae, de, ue, pe, me, fe, be, ge, _e, Ee, ye, Te, Ce, De) {
          super(), this._composerDataService = t, this._composerUtilsService = e, this._composerEventService = n, this._composerCheckpointService = i, this._reactiveStorageService = r, this._storageService = s, this._commandService = o, this._aiErrorService = a, this._selectedContextService = l, this._cursorAuthenticationService = c, this._privateInferenceEnablementService = u, this._instantiationService = d, this._workspaceContextService = h, this._scmService = p, this._pathService = f, this._composerModesService = g, this._modelConfigService = _, this._workspaceConnectionService = b, this._aiSettingsService = y, this._uiOverlayService = S, this._cursorRulesService = k, this._terminalService = w, this._notificationService = T, this._metricsService = I, this._experimentService = A, this._analyticsService = P, this._configurationService = M, this._composerFileService = N, this._gitContextService = O, this._branchMetadataService = U, this._checkoutProviderService = j, this._quickInputService = $, this._composerCodeBlockService = H, this._inlineDiffService = W, this._aiService = z, this._cursorHooksService = K, this._adminSettingsService = G, this._composerAgentService = Y, this._backgroundComposerDataService = Q, this._backgroundComposerEventService = X, this._workbenchEnvironmentService = ee, this._logService = te, this._composerLogService = ie, this._structuredLogService = re, this._worktreeManagerService = se, this._extensionService = oe, this._cloudAgentStorageService = le, this._usageLimitPolicyStatusService = ce, this._composerMessageStorageService = ae, this._asyncOperationRegistry = de, this._contextKeyService = ue, this._transcriptVisibilityService = pe, this._agentRepositoryService = me, this._glassActiveAgentService = fe, this._powerMainService = be, this._workspaceMetadataService = ge, this._fileService = _e, this._cursorAgentHostEnablementService = Ee, this._mcpProviderService = ye, this._lifecycleService = Te, this._agentHostProviderService = Ce, this._extensionHostExitAlertService = De, this._recentlyResumedComposerIds = new Set(), this._activeUserTurnTrackers = new Map(), this._pendingInterruptedToolCallResolutionsByComposerId = new Map(), this._preGenerationSubmissions = new Map(), this._reviveAbortControllers = new Map(), this._backgroundAgentAttachmentLoops = new Map(), this._backgroundAgentAttachmentStartLocks = new Map(), this._skipHandleAbortChat = new Set(), this._remoteControlAbortGenerations = new Set(), this._localModeRunAbortControllers = new Map(), this._onDidDisplayDiffs = this._register(new Ze()), this.onDidDisplayDiffs = this._onDidDisplayDiffs.event, this._streamFinishWaitTimeoutMs = zDf, this.allowModelFallbacks = this._register(tp(this._storageService, "allowModelFallbacks")), this.numberOfTimesShownFallbackModelWarning = this._register(tp(this._storageService, "numberOfTimesShownFallbackModelWarning")), this._workbenchEnvironmentService.enableSmokeTestDriver ? this._mockComposerStreamController = new FDf(this._logService) : this._mockComposerStreamController = void 0, this._abortControllerFactory = new PPf(this._structuredLogService), this._sendPrewarm = this._register(new kDf({
            isEnabled: () => this._experimentService.checkFeatureGate("composer_send_prewarm", {
              disableExposureLog: !1
            }),
            run: ($e, Le) => this._composerAgentService.runSendPrewarm($e, Le),
            onDidRun: ({
              trigger: $e,
              outcome: Le,
              durationMs: qe
            }) => {
              this._metricsService.distribution({
                stat: "composer.sendPrewarm.durationMs",
                value: qe,
                tags: {
                  trigger: $e,
                  outcome: Le,
                  runtime: this._getAgentRuntimeTag()
                }
              });
            }
          })), this._register(this._composerDataService.onDidChangeLastFocusedComposerId($e => {
            Wus({
              isGlass: !!this._workbenchEnvironmentService.isGlass,
              currentWorkspaceId: this._workspaceContextService.getWorkspace().id,
              composerWorkspaceIdentifier: this._composerDataService.getComposerDataIfLoaded($e)?.workspaceIdentifier
            }) && this.requestSendPrewarm($e, "pane_focus");
          })), this._register(this._composerAgentService.onDidSettleWakeupTurn($e => {
            this.triggerWakeupTurnEndHooks($e);
          })), this._register(this._composerEventService.onDidDeleteComposer(({
            composerId: $e
          }) => {
            this._pendingInterruptedToolCallResolutionsByComposerId.delete($e);
          })), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => Jc(this._composerDataService.allComposersData.selectedComposerIds)],
            onChange: ({
              deps: [$e],
              prevDeps: [Le] = [[]]
            }) => {
              for (const qe of Le) if (!$e.includes(qe)) {
                const Ue = this._backgroundAgentAttachmentLoops.get(qe);
                Ue && this._abortBackgroundAgentAttachment(Ue, "Composer closed - aborting background agent attachment");
                const Pe = this._reviveAbortControllers.get(qe);
                Pe && (Pe.abort("Composer closed - aborting stream revival"), this._reviveAbortControllers.delete(qe));
              }
              for (const qe of $e) if (!Le.includes(qe)) {
                const Ue = this._composerDataService.getComposerDataIfLoaded(qe);
                if (Ue && Z_l(Ue)) {
                  const Pe = Ue.createdFromBackgroundAgent.bcId;
                  this._structuredLogService.info("background_composer", "Re-attaching to background agent stream after re-selection", {
                    bcId: Pe,
                    composerId: qe
                  }), this.startBackgroundAgentAttachment({
                    bcId: Pe,
                    composerId: qe,
                    shouldSetRunningStatus: J_l(Ue.createdAt)
                  });
                }
              }
            },
            runNowToo: !0
          })), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => Jc(this._composerDataService.loadedComposers.ids)],
            onChange: ({
              deps: [$e],
              prevDeps: [Le] = [[]]
            }) => {
              const qe = $e.filter(Ue => !Le.includes(Ue));
              for (const Ue of qe) {
                const Pe = ws(() => this._composerDataService.loadedComposers.byId[Ue]);
                if (Pe && Z_l(Pe)) {
                  const Oe = Pe.createdFromBackgroundAgent.bcId;
                  this._structuredLogService.info("background_composer", "Attaching to background agent stream", {
                    composerId: Ue,
                    bcId: Oe
                  }), this.startBackgroundAgentAttachment({
                    bcId: Oe,
                    composerId: Ue,
                    shouldSetRunningStatus: J_l(Pe.createdAt)
                  });
                }
              }
            },
            runNowToo: !0
          }));
          const Re = $e => {
            let Le = 0;
            for (const qe of this._backgroundAgentAttachmentLoops.values()) qe.state === "running" && (this._abortBackgroundAgentAttachment(qe, $e), Le++);
            Le > 0 && this._structuredLogService.debug("background_composer", "Aborted background agent attachments", {
              abortedCount: Le,
              reason: $e
            });
          };
          this._register(this._lifecycleService.onWillShutdown(() => Re("Workspace shut down - aborting background agent attachment"))), this._register(On(() => Re("Chat service disposed - aborting background agent attachment"))), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => {
              const $e = [],
                Le = Jc(this._composerDataService.allComposersData.selectedComposerIds);
              for (const qe of Le) {
                const Ue = this._composerDataService.getComposerDataIfLoaded(qe);
                Ue?.isBestOfNParent && Ue.subComposerIds && Ue.subComposerIds.length > 0 && $e.push({
                  parentId: qe,
                  selectedSubComposerId: Ue.selectedSubComposerId
                });
              }
              return $e;
            }],
            onChange: ({
              deps: [$e],
              prevDeps: [Le] = [[]]
            }) => {
              for (const {
                parentId: qe,
                selectedSubComposerId: Ue
              } of $e) {
                if (!Ue || Le.find(Je => Je.parentId === qe)?.selectedSubComposerId === Ue) continue;
                const Oe = this._composerDataService.getComposerDataIfLoaded(Ue);
                if (Oe && Z_l(Oe)) {
                  const Je = Oe.createdFromBackgroundAgent.bcId;
                  this._structuredLogService.info("background_composer", "Attaching to subcomposer after tab selection", {
                    composerId: Ue,
                    parentId: qe,
                    bcId: Je
                  }), this.startBackgroundAgentAttachment({
                    bcId: Je,
                    composerId: Ue,
                    shouldSetRunningStatus: J_l(Oe.createdAt)
                  });
                }
              }
            },
            runNowToo: !0
          })), this._register(this._extensionService.onDidChangeResponsiveChange($e => {
            const Le = XI($e.extensionHostKind);
            if ($e.isResponsive) this._structuredLogService.info("composer", "Extension host became responsive", {
              extensionHostKind: Le,
              timestamp: Date.now()
            });else {
              const qe = this._composerDataService.allComposersData.selectedComposerIds.length,
                Ue = this._composerRetentionBreakdown();
              (async () => {
                try {
                  const Oe = (await this._extensionService.getExtensionHostsInfo($e.extensionHostKind, !1)).map(Je => ({
                    extHostPid: Je.extHostPid,
                    isRemote: Je.isRemote,
                    extensions: Je.extensions.map(it => it.id)
                  }));
                  this._structuredLogService.error("composer", "Extension host became UNRESPONSIVE", void 0, {
                    extensionHostKind: Le,
                    timestamp: Date.now(),
                    activeComposersCount: qe,
                    extensionHosts: Oe,
                    ...Ue
                  });
                } catch (Pe) {
                  this._structuredLogService.error("composer", "Extension host became UNRESPONSIVE (extension list unavailable)", Pe instanceof Error ? Pe : void 0, {
                    extensionHostKind: Le,
                    timestamp: Date.now(),
                    activeComposersCount: qe,
                    ...Ue
                  });
                }
              })();
            }
          })), this._installComposerStateBreadcrumbs();
          const Me = this._pathService.userHome({
              preferLocal: !0
            }),
            Fe = st.joinPath(Me, WCi, EKt(this._workspaceContextService.getWorkspace())),
            we = st.joinPath(Fe, Xml);
          this._hookSpillWriter = Dt0(this._fileService, we);
        }
        get composerContextService() {
          return this._composerContextService || (this._composerContextService = this._instantiationService.invokeFunction(t => t.get(gle))), this._composerContextService;
        }
        _getActiveWorkspaceId() {
          let t;
          if (!this._workbenchEnvironmentService.isGlass) t = this._workspaceContextService.getWorkspace().id;else {
            const e = this._glassActiveAgentService.getActiveAgentId(),
              n = this._agentRepositoryService;
            t = e ? n?.getAgentHeader(e)?.environment.value.id : n?.getEmptyStateDraft()?.workspaceIdentifier?.id;
          }
          return this._cursorAuthenticationService.privacyMode() && t !== eI.id ? "redacted-workspace" : t;
        }
        async _backgroundForegroundToolsForInterrupt(t, e) {
          try {
            const n = await lt0({
              composerDataHandle: t,
              composerAgentService: this._composerAgentService,
              composerDataService: this._composerDataService,
              experimentService: this._experimentService
            });
            return (n.shellToolCallIds.length > 0 || n.subagentToolCallIds.length > 0) && this._structuredLogService.info("composer", "Backgrounded foreground tools before interrupt", {
              ...e,
              shellCandidateCount: n.shellToolCallIds.length,
              shellAcceptedCount: n.shellAcceptedToolCallIds.length,
              shellNotFoundCount: n.shellNotFoundToolCallIds.length,
              shellErroredCount: n.shellErroredToolCallIds.length,
              subagentCandidateCount: n.subagentToolCallIds.length,
              subagentAcceptedCount: n.subagentAcceptedToolCallIds.length,
              subagentNotFoundCount: n.subagentNotFoundToolCallIds.length,
              subagentErroredCount: n.subagentErroredToolCallIds.length
            }), n.resolutions.length === 0 ? void 0 : new Jsi({
              resolutions: n.resolutions
            });
          } catch (n) {
            this._structuredLogService.warn("composer", "Failed to background foreground tools before interrupt", {
              ...e,
              error: String(n)
            });
            return;
          }
        }
        _mergeInterruptedToolCallResolutions(t, e) {
          if (t === void 0) return e;
          if (e === void 0) return t;
          const n = new Map();
          for (const i of [...t.resolutions, ...e.resolutions]) n.set(i.toolCallId, i);
          return new Jsi({
            resolutions: [...n.values()]
          });
        }
        consumePendingInterruptedToolCallResolutions(t) {
          const e = this._pendingInterruptedToolCallResolutionsByComposerId.get(t);
          return this._pendingInterruptedToolCallResolutionsByComposerId.delete(t), e;
        }
        _storePendingInterruptedToolCallResolutions(t, e) {
          const n = this._mergeInterruptedToolCallResolutions(this._pendingInterruptedToolCallResolutionsByComposerId.get(t), e);
          if (n !== void 0) return this._pendingInterruptedToolCallResolutionsByComposerId.set(t, n), n;
        }
        _shouldTrackSessionRecording() {
          const {
            isInternalUser: t,
            replaysSessionSampleRate: e
          } = rR();
          return t && e > 0;
        }
        _shouldAutoBackgroundForegroundToolsOnFollowup() {
          return Rl.localMode ? !1 : this._experimentService.checkFeatureGate("auto_background_foreground_tools_on_followup", {
            disableExposureLog: !1
          });
        }
        _getSentryReplayId() {
          return lh()?.getIntegrationByName?.("Replay")?.getReplayId?.();
        }
        get _composerViewsService() {
          return this._instantiationService.invokeFunction(t => t.get(Uy));
        }
        get _cloudAgentRepositoryService() {
          try {
            return this._instantiationService.invokeFunction(t => t.get(BC));
          } catch {
            return;
          }
        }
        _installComposerStateBreadcrumbs() {
          const t = this._register(new JE());
          let e = "",
            n = 0;
          t.cancelAndSet(() => {
            ws(() => {
              const i = this._composerDataService.loadedComposers,
                r = i.ids,
                s = this._composerDataService.selectedComposerIds;
              let o = 0,
                a = 0,
                l = 0;
              for (const g of r) {
                const _ = i.byId[g];
                _?.subagentInfo?.parentComposerId && a++, _?.status === "generating" && (o++, _.subagentInfo?.parentComposerId && l++);
              }
              let c = 0,
                u = 0;
              for (const g of this._terminalService.instances) c++, (g.shellLaunchConfig.isFeatureTerminal || g.reconnectionProperties?.data?.agentOwned === !0) && u++;
              const d = this._cloudAgentRepositoryService,
                h = {
                  selectedCount: s.length,
                  loadedCount: r.length,
                  subagentCount: a,
                  generatingCount: o,
                  generatingSubagentCount: l,
                  totalTerminals: c,
                  agentTerminals: u,
                  cloudLoadedCount: d?.cloudLoadedCount,
                  cloudActiveStreamCount: d?.cloudActiveStreamCount,
                  ...this._composerRetentionBreakdown()
                },
                p = JSON.stringify(h),
                f = Date.now();
              p === e && f - n < 3e5 || (e = p, n = f, Pke({
                category: "composers",
                level: "info",
                message: "composerState",
                data: h
              }));
            });
          }, 3e4);
        }
        _composerRetentionBreakdown() {
          return is0(this._composerDataService.getComposerRetentionSnapshot());
        }
        _shouldBlockDueToMissingGit() {
          const t = this._reactiveStorageService.applicationUserPersistentStorage.teamBlockRepos,
            e = t && t.length > 0,
            i = this._contextKeyService.getContextKeyValue("git.missing") === !0,
            s = this._configurationService.getValue("git.enabled") === !1;
          return e ? i || s : !1;
        }
        async _acquireBackgroundAgentAttachmentStartLock(t) {
          const e = this._backgroundAgentAttachmentStartLocks.get(t) ?? Promise.resolve();
          let n;
          const i = e.then(() => new Promise(r => {
            n = r;
          }));
          return this._backgroundAgentAttachmentStartLocks.set(t, i), await e, () => {
            n(), this._backgroundAgentAttachmentStartLocks.get(t) === i && this._backgroundAgentAttachmentStartLocks.delete(t);
          };
        }
        buildAgentContext(t, e) {
          const n = QPf(t, this._structuredLogService, this._metricsService);
          return QKt(n, e ?? {});
        }
        convertCtxToContext(t, e) {
          if (t === Lde) return;
          const n = t.spanContext();
          if (!n) return;
          const i = lZa(n, "agent-context"),
            r = i.get(vzt);
          return r && r.end(), this.buildAgentContext(i, e);
        }
        createAgentContext(t) {
          return this.buildAgentContext(Yp(), t);
        }
        toAgentContext(t, e) {
          return this.convertCtxToContext(t, e) ?? this.createAgentContext(e);
        }
        getAbortControllerSamplingRate() {
          return this._experimentService.getDynamicConfigParam("abort_controller_logging_config", "sampling_rate", {
            disableExposureLog: !1
          }) ?? 1;
        }
        async fetchBackgroundComposerErrorDetails({
          client: t,
          bcId: e,
          composerId: n,
          abortController: i
        }) {
          try {
            const s = (await t.listDetailedBackgroundComposers(new YCt({
                bcId: e,
                n: 1
              }), {
                signal: i.signal
              })).composers?.[0],
              o = s?.permanentError ?? s?.startError;
            if (o) {
              this._structuredLogService.info("composer", "Background composer error details retrieved", {
                bcId: e,
                composerId: n,
                errorDetails: o.toJsonString()
              });
              const a = this._composerDataService.getHandleIfLoaded(n),
                l = a ? this._composerDataService.getComposerCapability(a, lo.BACKGROUND_COMPOSER) : void 0;
              l && l.setErrorDetails({
                requestId: "",
                error: o
              });
            }
          } catch (r) {
            this._structuredLogService.warn("composer", "Failed to fetch error details", {
              bcId: e,
              composerId: n,
              error: r
            });
          }
        }
        async attachToBackgroundAgent(t, e, n, i, r) {
          let s = await this._composerDataService.getComposerHandleById(e);
          if (!s) try {
            s = await Tnl(async () => {
              const o = await this._composerDataService.getComposerHandleById(e);
              return o ? Promise.resolve(o) : (this._structuredLogService.debug("composer", "Waiting for composer data handle to be created", {
                bcId: t,
                composerId: e
              }), Promise.reject(new Error("Composer not found")));
            }, {
              initialRetryTimeMs: 25,
              maxNumberOfRetries: 8,
              maxDelayMs: 1e3
            });
          } catch (o) {
            this._composerLogService.error("[composer.backgroundAgent] unable to get composer data", o);
          }
          return s ? await this._attachToBackgroundAgentInner(t, e, s, n, i, r) : (this._structuredLogService.warn("background_composer", "Invalid composerId", {
            bcId: t,
            composerId: e
          }), {
            shouldRetry: !1
          });
        }
        async _attachToBackgroundAgentInner(t, e, n, i, r, s) {
          if (!n.data.createdFromBackgroundAgent) return this._structuredLogService.warn("background_composer", "Unexpected missing createdFromBackgroundAgent", {
            bcId: t,
            composerId: e
          }), {
            shouldRetry: !1
          };
          const o = n.data.fullConversationHeadersOnly.slice(),
            a = Object.fromEntries(Object.entries(n.data.conversationMap).map(([u, d]) => [u, d]));
          let l;
          for (const u of n.data.fullConversationHeadersOnly) {
            if (u.type === qr.HUMAN) {
              const d = n.data.conversationMap[u.bubbleId];
              if (!d) {
                this._structuredLogService.debug("background_composer", "unexpected missing bubble", {
                  bcId: t,
                  numHeaders: n.data.fullConversationHeadersOnly.length,
                  mapSize: Object.keys(n.data.conversationMap).length
                });
                continue;
              }
              l = new Date(d.createdAt);
              break;
            }
            if (u.bubbleId === t) break;
          }
          if (!n.data.conversationActionManager) {
            this._structuredLogService.info("background_composer", "Creating ControlledConversationActionManager for background agent", {
              bcId: t,
              composerId: e
            });
            const u = new jzt();
            this._composerDataService.updateComposerData(n, {
              conversationActionManager: u
            });
          }
          this._structuredLogService.info("background_composer", "Starting attachment to background composer", {
            bcId: t,
            composerId: e
          }), n.data.isNAL !== !0 && this._composerDataService.updateComposerData(n, {
            isNAL: !0
          }), await this._composerUtilsService.ensureCapabilitiesAreLoaded(n);
          const c = this._aiService.backgroundComposerClient();
          this._structuredLogService.debug("background_composer", "Loading and listening to cloud agent", {
            bcId: t,
            composerId: e
          });
          try {
            await this.loadAndListenToCloudAgent({
              bcId: t,
              composerId: e,
              composerDataHandle: n,
              originalConversationHeaders: o,
              originalConversationMap: a,
              abortController: i,
              startOffsetKey: r
            });
            const u = await this._cloudAgentStorageService.getMetadataAsync(t);
            if (u.workflowStatus === Oh.ARCHIVED || u.workflowStatus === Oh.ERROR || u.workflowStatus === Oh.EXPIRED) {
              if (this._structuredLogService.debug("background_composer", "cloud agent workflow is finished, stopping stream", {
                bcId: t,
                composerId: e,
                workflowStatus: u.workflowStatus
              }), u.workflowStatus === Oh.ERROR) {
                const d = await c;
                await this.fetchBackgroundComposerErrorDetails({
                  client: d,
                  bcId: t,
                  composerId: e,
                  abortController: i
                });
              }
              return {
                shouldRetry: !1
              };
            }
            throw new Error("loadAndListenToCloudAgent should not return");
          } catch (u) {
            if (i.signal.aborted || Ra(u)) return {
              shouldRetry: !1
            };
            if (u instanceof Gus) return {
              shouldRetry: !0,
              resumeOffsetKeyForRestart: u.offsetKey
            };
            if (u instanceof Cgl) return {
              shouldRetry: !0,
              resumeOffsetKeyForRestart: "-"
            };
            const d = s || l && Date.now() - l.getTime() < 3600 * 1e3,
              h = d,
              p = u instanceof Ts && (u.code === tr.InvalidArgument || !h && u.code === tr.NotFound || u.code === tr.FailedPrecondition || u.code === tr.OutOfRange || u.code === tr.Unauthenticated || u.code === tr.PermissionDenied);
            if (this._structuredLogService.error("background_composer", "Error while streaming background agent", u, {
              composerId: e,
              bcId: t,
              isClientError: p,
              shouldRetryNotFound: h,
              isRecentlyCreatedBc: d,
              ...(u instanceof Ts ? {
                code: u.code
              } : {})
            }), p) {
              const f = vL(u);
              if (f) {
                const g = this._composerDataService.getComposerCapability(n, lo.BACKGROUND_COMPOSER);
                g && !g.getErrorDetails() && g.setErrorDetails({
                  requestId: "",
                  error: f
                });
              }
            }
            return {
              shouldRetry: !p
            };
          }
        }
        syncWorkflowStatusToInMemoryStorage({
          bcId: t,
          composerId: e,
          composerDataHandle: n,
          newWorkflowStatus: i,
          setMostRecentGeneratingBubbles: r
        }) {
          const s = this._backgroundComposerDataService.data.backgroundComposers.find(c => c.bcId === t),
            o = s?.status ?? Io.UNSPECIFIED,
            a = o === Io.ERROR || o === Io.EXPIRED,
            l = hds(i);
          if (!a && o !== l && (this._backgroundComposerDataService.setData("backgroundComposers", c => c.bcId === t, "status", l), this._backgroundComposerEventService.fireDidBcStatusChange({
            bcId: t,
            newStatus: l
          }), s !== void 0 && i === Oh.IDLE)) {
            const c = this._composerDataService.getLastHumanBubbleId(n),
              u = this._composerDataService.getLastAiBubbleId(n);
            c && u && this._composerUtilsService.runCapabilitiesForProcess(n, "chat-stream-finished", {
              composerId: e,
              humanBubbleId: c,
              aiBubbleId: u,
              startTime: s.createdAt,
              parentSpanCtx: Lde
            }).catch(d => {
              this._composerLogService.error("[composer] error running capabilities for chat-stream-finished in registerResumeOffset", d);
            });
          }
          HEt(i) || n.data.status === "generating" && this._composerDataService.updateComposerDataSetStore(n, c => {
            c("status", "completed"), c("generatingBubbleIds", u => (r(u ?? []), []));
          });
        }