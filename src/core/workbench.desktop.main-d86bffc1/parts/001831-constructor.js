constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q, te, ee, ne, oe, ce, le, ue, de, pe, fe, me, Ce, ye, ke, Re, Ne, Ke, qe, je, it, Ge, Xe, Be, dt) {
          super(), this._composerDataService = e, this._composerUtilsService = t, this._composerEventService = n, this._composerCheckpointService = i, this._reactiveStorageService = r, this._storageService = s, this._commandService = o, this._aiErrorService = a, this._selectedContextService = c, this._cursorAuthenticationService = l, this._privateInferenceEnablementService = u, this._instantiationService = h, this._workspaceContextService = p, this._scmService = g, this._pathService = f, this._composerModesService = v, this._modelConfigService = b, this._workspaceConnectionService = y, this._aiSettingsService = w, this._uiOverlayService = E, this._cursorRulesService = x, this._terminalService = A, this._notificationService = M, this._metricsService = D, this._experimentService = L, this._analyticsService = O, this._configurationService = F, this._composerFileService = H, this._gitContextService = B, this._branchMetadataService = G, this._checkoutProviderService = j, this._quickInputService = q, this._composerCodeBlockService = z, this._inlineDiffService = Y, this._aiService = Z, this._cursorHooksService = X, this._adminSettingsService = K, this._composerAgentService = Q, this._backgroundComposerDataService = te, this._backgroundComposerEventService = ee, this._workbenchEnvironmentService = ne, this._logService = oe, this._composerLogService = ce, this._structuredLogService = le, this._worktreeManagerService = ue, this._extensionService = de, this._cloudAgentStorageService = pe, this._usageLimitPolicyStatusService = fe, this._composerMessageStorageService = me, this._asyncOperationRegistry = Ce, this._contextKeyService = ye, this._transcriptVisibilityService = ke, this._agentRepositoryService = Re, this._glassActiveAgentService = Ne, this._powerMainService = Ke, this._workspaceMetadataService = qe, this._fileService = je, this._cursorAgentHostEnablementService = it, this._mcpProviderService = Ge, this._lifecycleService = Xe, this._agentHostProviderService = Be, this._extensionHostExitAlertService = dt, this._recentlyResumedComposerIds = new Set(), this._activeUserTurnTrackers = new Map(), this._pendingInterruptedToolCallResolutionsByComposerId = new Map(), this._preGenerationSubmissions = new Map(), this._reviveAbortControllers = new Map(), this._backgroundAgentAttachmentLoops = new Map(), this._backgroundAgentAttachmentStartLocks = new Map(), this._skipHandleAbortChat = new Set(), this._remoteControlAbortGenerations = new Set(), this._localModeRunAbortControllers = new Map(), this._onDidDisplayDiffs = this._register(new be()), this.onDidDisplayDiffs = this._onDidDisplayDiffs.event, this._streamFinishWaitTimeoutMs = b5h, this.allowModelFallbacks = this._register(Rh(this._storageService, "allowModelFallbacks")), this.numberOfTimesShownFallbackModelWarning = this._register(Rh(this._storageService, "numberOfTimesShownFallbackModelWarning")), this._workbenchEnvironmentService.enableSmokeTestDriver ? this._mockComposerStreamController = new u5h(this._logService) : this._mockComposerStreamController = void 0, this._abortControllerFactory = new KFh(this._structuredLogService), this._sendPrewarm = this._register(new KBh({
            isEnabled: () => this._experimentService.checkFeatureGate("composer_send_prewarm", {
              disableExposureLog: !1
            }),
            run: (rt, Ue) => this._composerAgentService.runSendPrewarm(rt, Ue),
            onDidRun: ({
              trigger: rt,
              outcome: Ue,
              durationMs: mt
            }) => {
              this._metricsService.distribution({
                stat: "composer.sendPrewarm.durationMs",
                value: mt,
                tags: {
                  trigger: rt,
                  outcome: Ue,
                  runtime: this._getAgentRuntimeTag()
                }
              });
            }
          })), this._register(this._composerDataService.onDidChangeLastFocusedComposerId(rt => {
            nir({
              isGlass: !!this._workbenchEnvironmentService.isGlass,
              currentWorkspaceId: this._workspaceContextService.getWorkspace().id,
              composerWorkspaceIdentifier: this._composerDataService.getComposerDataIfLoaded(rt)?.workspaceIdentifier
            }) && this.requestSendPrewarm(rt, "pane_focus");
          })), this._register(this._composerAgentService.onDidSettleWakeupTurn(rt => {
            this.triggerWakeupTurnEndHooks(rt);
          })), this._register(this._composerEventService.onDidDeleteComposer(({
            composerId: rt
          }) => {
            this._pendingInterruptedToolCallResolutionsByComposerId.delete(rt);
          })), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => xl(this._composerDataService.allComposersData.selectedComposerIds)],
            onChange: ({
              deps: [rt],
              prevDeps: [Ue] = [[]]
            }) => {
              for (const mt of Ue) if (!rt.includes(mt)) {
                const at = this._backgroundAgentAttachmentLoops.get(mt);
                at && this._abortBackgroundAgentAttachment(at, "Composer closed - aborting background agent attachment");
                const Je = this._reviveAbortControllers.get(mt);
                Je && (Je.abort("Composer closed - aborting stream revival"), this._reviveAbortControllers.delete(mt));
              }
              for (const mt of rt) if (!Ue.includes(mt)) {
                const at = this._composerDataService.getComposerDataIfLoaded(mt);
                if (at && $Po(at)) {
                  const Je = at.createdFromBackgroundAgent.bcId;
                  this._structuredLogService.info("background_composer", "Re-attaching to background agent stream after re-selection", {
                    bcId: Je,
                    composerId: mt
                  }), this.startBackgroundAgentAttachment({
                    bcId: Je,
                    composerId: mt,
                    shouldSetRunningStatus: HPo(at.createdAt)
                  });
                }
              }
            },
            runNowToo: !0
          })), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => xl(this._composerDataService.loadedComposers.ids)],
            onChange: ({
              deps: [rt],
              prevDeps: [Ue] = [[]]
            }) => {
              const mt = rt.filter(at => !Ue.includes(at));
              for (const at of mt) {
                const Je = yr(() => this._composerDataService.loadedComposers.byId[at]);
                if (Je && $Po(Je)) {
                  const ht = Je.createdFromBackgroundAgent.bcId;
                  this._structuredLogService.info("background_composer", "Attaching to background agent stream", {
                    composerId: at,
                    bcId: ht
                  }), this.startBackgroundAgentAttachment({
                    bcId: ht,
                    composerId: at,
                    shouldSetRunningStatus: HPo(Je.createdAt)
                  });
                }
              }
            },
            runNowToo: !0
          }));
          const et = rt => {
            let Ue = 0;
            for (const mt of this._backgroundAgentAttachmentLoops.values()) mt.state === "running" && (this._abortBackgroundAgentAttachment(mt, rt), Ue++);
            Ue > 0 && this._structuredLogService.debug("background_composer", "Aborted background agent attachments", {
              abortedCount: Ue,
              reason: rt
            });
          };
          this._register(this._lifecycleService.onWillShutdown(() => et("Workspace shut down - aborting background agent attachment"))), this._register(en(() => et("Chat service disposed - aborting background agent attachment"))), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => {
              const rt = [],
                Ue = xl(this._composerDataService.allComposersData.selectedComposerIds);
              for (const mt of Ue) {
                const at = this._composerDataService.getComposerDataIfLoaded(mt);
                at?.isBestOfNParent && at.subComposerIds && at.subComposerIds.length > 0 && rt.push({
                  parentId: mt,
                  selectedSubComposerId: at.selectedSubComposerId
                });
              }
              return rt;
            }],
            onChange: ({
              deps: [rt],
              prevDeps: [Ue] = [[]]
            }) => {
              for (const {
                parentId: mt,
                selectedSubComposerId: at
              } of rt) {
                if (!at || Ue.find(Ot => Ot.parentId === mt)?.selectedSubComposerId === at) continue;
                const ht = this._composerDataService.getComposerDataIfLoaded(at);
                if (ht && $Po(ht)) {
                  const Ot = ht.createdFromBackgroundAgent.bcId;
                  this._structuredLogService.info("background_composer", "Attaching to subcomposer after tab selection", {
                    composerId: at,
                    parentId: mt,
                    bcId: Ot
                  }), this.startBackgroundAgentAttachment({
                    bcId: Ot,
                    composerId: at,
                    shouldSetRunningStatus: HPo(ht.createdAt)
                  });
                }
              }
            },
            runNowToo: !0
          })), this._register(this._extensionService.onDidChangeResponsiveChange(rt => {
            const Ue = F0(rt.extensionHostKind);
            if (rt.isResponsive) this._structuredLogService.info("composer", "Extension host became responsive", {
              extensionHostKind: Ue,
              timestamp: Date.now()
            });else {
              const mt = this._composerDataService.allComposersData.selectedComposerIds.length,
                at = this._composerRetentionBreakdown();
              (async () => {
                try {
                  const ht = (await this._extensionService.getExtensionHostsInfo(rt.extensionHostKind, !1)).map(Ot => ({
                    extHostPid: Ot.extHostPid,
                    isRemote: Ot.isRemote,
                    extensions: Ot.extensions.map(Tt => Tt.id)
                  }));
                  this._structuredLogService.error("composer", "Extension host became UNRESPONSIVE", void 0, {
                    extensionHostKind: Ue,
                    timestamp: Date.now(),
                    activeComposersCount: mt,
                    extensionHosts: ht,
                    ...at
                  });
                } catch (Je) {
                  this._structuredLogService.error("composer", "Extension host became UNRESPONSIVE (extension list unavailable)", Je instanceof Error ? Je : void 0, {
                    extensionHostKind: Ue,
                    timestamp: Date.now(),
                    activeComposersCount: mt,
                    ...at
                  });
                }
              })();
            }
          })), this._installComposerStateBreadcrumbs();
          const Qe = this._pathService.userHome({
              preferLocal: !0
            }),
            lt = Ae.joinPath(Qe, fFn, Pnr(this._workspaceContextService.getWorkspace())),
            xe = Ae.joinPath(lt, yRo);
          this._hookSpillWriter = sR_(this._fileService, xe);
        }
        get composerContextService() {
          return this._composerContextService || (this._composerContextService = this._instantiationService.invokeFunction(e => e.get(UZ))), this._composerContextService;
        }
        _getActiveWorkspaceId() {
          let e;
          if (!this._workbenchEnvironmentService.isGlass) e = this._workspaceContextService.getWorkspace().id;else {
            const t = this._glassActiveAgentService.getActiveAgentId(),
              n = this._agentRepositoryService;
            e = t ? n?.getAgentHeader(t)?.environment.value.id : n?.getEmptyStateDraft()?.workspaceIdentifier?.id;
          }
          return this._cursorAuthenticationService.privacyMode() && e !== p$.id ? "redacted-workspace" : e;
        }
        async _backgroundForegroundToolsForInterrupt(e, t) {
          try {
            const n = await DA_({
              composerDataHandle: e,
              composerAgentService: this._composerAgentService,
              composerDataService: this._composerDataService,
              experimentService: this._experimentService
            });
            return (n.shellToolCallIds.length > 0 || n.subagentToolCallIds.length > 0) && this._structuredLogService.info("composer", "Backgrounded foreground tools before interrupt", {
              ...t,
              shellCandidateCount: n.shellToolCallIds.length,
              shellAcceptedCount: n.shellAcceptedToolCallIds.length,
              shellNotFoundCount: n.shellNotFoundToolCallIds.length,
              shellErroredCount: n.shellErroredToolCallIds.length,
              subagentCandidateCount: n.subagentToolCallIds.length,
              subagentAcceptedCount: n.subagentAcceptedToolCallIds.length,
              subagentNotFoundCount: n.subagentNotFoundToolCallIds.length,
              subagentErroredCount: n.subagentErroredToolCallIds.length
            }), n.resolutions.length === 0 ? void 0 : new r2n({
              resolutions: n.resolutions
            });
          } catch (n) {
            this._structuredLogService.warn("composer", "Failed to background foreground tools before interrupt", {
              ...t,
              error: String(n)
            });
            return;
          }
        }
        _mergeInterruptedToolCallResolutions(e, t) {
          if (e === void 0) return t;
          if (t === void 0) return e;
          const n = new Map();
          for (const i of [...e.resolutions, ...t.resolutions]) n.set(i.toolCallId, i);
          return new r2n({
            resolutions: [...n.values()]
          });
        }
        consumePendingInterruptedToolCallResolutions(e) {
          const t = this._pendingInterruptedToolCallResolutionsByComposerId.get(e);
          return this._pendingInterruptedToolCallResolutionsByComposerId.delete(e), t;
        }
        _storePendingInterruptedToolCallResolutions(e, t) {
          const n = this._mergeInterruptedToolCallResolutions(this._pendingInterruptedToolCallResolutionsByComposerId.get(e), t);
          if (n !== void 0) return this._pendingInterruptedToolCallResolutionsByComposerId.set(e, n), n;
        }
        _shouldTrackSessionRecording() {
          const {
            isInternalUser: e,
            replaysSessionSampleRate: t
          } = WT();
          return e && t > 0;
        }
        _shouldAutoBackgroundForegroundToolsOnFollowup() {
          return Dc.localMode ? !1 : this._experimentService.checkFeatureGate("auto_background_foreground_tools_on_followup", {
            disableExposureLog: !1
          });
        }
        _getSentryReplayId() {
          return Gu()?.getIntegrationByName?.("Replay")?.getReplayId?.();
        }
        get _composerViewsService() {
          return this._instantiationService.invokeFunction(e => e.get(v_));
        }
        get _cloudAgentRepositoryService() {
          try {
            return this._instantiationService.invokeFunction(e => e.get(kz));
          } catch {
            return;
          }
        }
        _installComposerStateBreadcrumbs() {
          const e = this._register(new CI());
          let t = "",
            n = 0;
          e.cancelAndSet(() => {
            yr(() => {
              const i = this._composerDataService.loadedComposers,
                r = i.ids,
                s = this._composerDataService.selectedComposerIds;
              let o = 0,
                a = 0,
                c = 0;
              for (const v of r) {
                const b = i.byId[v];
                b?.subagentInfo?.parentComposerId && a++, b?.status === "generating" && (o++, b.subagentInfo?.parentComposerId && c++);
              }
              let l = 0,
                u = 0;
              for (const v of this._terminalService.instances) l++, (v.shellLaunchConfig.isFeatureTerminal || v.reconnectionProperties?.data?.agentOwned === !0) && u++;
              const h = this._cloudAgentRepositoryService,
                p = {
                  selectedCount: s.length,
                  loadedCount: r.length,
                  subagentCount: a,
                  generatingCount: o,
                  generatingSubagentCount: c,
                  totalTerminals: l,
                  agentTerminals: u,
                  cloudLoadedCount: h?.cloudLoadedCount,
                  cloudActiveStreamCount: h?.cloudActiveStreamCount,
                  ...this._composerRetentionBreakdown()
                },
                g = JSON.stringify(p),
                f = Date.now();
              g === t && f - n < 3e5 || (t = g, n = f, nue({
                category: "composers",
                level: "info",
                message: "composerState",
                data: p
              }));
            });
          }, 3e4);
        }
        _composerRetentionBreakdown() {
          return FP_(this._composerDataService.getComposerRetentionSnapshot());
        }
        _shouldBlockDueToMissingGit() {
          const e = this._reactiveStorageService.applicationUserPersistentStorage.teamBlockRepos,
            t = e && e.length > 0,
            i = this._contextKeyService.getContextKeyValue("git.missing") === !0,
            s = this._configurationService.getValue("git.enabled") === !1;
          return t ? i || s : !1;
        }
        async _acquireBackgroundAgentAttachmentStartLock(e) {
          const t = this._backgroundAgentAttachmentStartLocks.get(e) ?? Promise.resolve();
          let n;
          const i = t.then(() => new Promise(r => {
            n = r;
          }));
          return this._backgroundAgentAttachmentStartLocks.set(e, i), await t, () => {
            n(), this._backgroundAgentAttachmentStartLocks.get(e) === i && this._backgroundAgentAttachmentStartLocks.delete(e);
          };
        }
        buildAgentContext(e, t) {
          const n = l3h(e, this._structuredLogService, this._metricsService);
          return sTt(n, t ?? {});
        }
        convertCtxToContext(e, t) {
          if (e === oee) return;
          const n = e.spanContext();
          if (!n) return;
          const i = ego(n, "agent-context"),
            r = i.get(NCt);
          return r && r.end(), this.buildAgentContext(i, t);
        }
        createAgentContext(e) {
          return this.buildAgentContext(Vh(), e);
        }
        toAgentContext(e, t) {
          return this.convertCtxToContext(e, t) ?? this.createAgentContext(t);
        }
        getAbortControllerSamplingRate() {
          return this._experimentService.getDynamicConfigParam("abort_controller_logging_config", "sampling_rate", {
            disableExposureLog: !1
          }) ?? 1;
        }
        async fetchBackgroundComposerErrorDetails({
          client: e,
          bcId: t,
          composerId: n,
          abortController: i
        }) {
          try {
            const s = (await e.listDetailedBackgroundComposers(new Btt({
                bcId: t,
                n: 1
              }), {
                signal: i.signal
              })).composers?.[0],
              o = s?.permanentError ?? s?.startError;
            if (o) {
              this._structuredLogService.info("composer", "Background composer error details retrieved", {
                bcId: t,
                composerId: n,
                errorDetails: o.toJsonString()
              });
              const a = this._composerDataService.getHandleIfLoaded(n),
                c = a ? this._composerDataService.getComposerCapability(a, fs.BACKGROUND_COMPOSER) : void 0;
              c && c.setErrorDetails({
                requestId: "",
                error: o
              });
            }
          } catch (r) {
            this._structuredLogService.warn("composer", "Failed to fetch error details", {
              bcId: t,
              composerId: n,
              error: r
            });
          }
        }
        async attachToBackgroundAgent(e, t, n, i, r) {
          let s = await this._composerDataService.getComposerHandleById(t);
          if (!s) try {
            s = await Oyo(async () => {
              const o = await this._composerDataService.getComposerHandleById(t);
              return o ? Promise.resolve(o) : (this._structuredLogService.debug("composer", "Waiting for composer data handle to be created", {
                bcId: e,
                composerId: t
              }), Promise.reject(new Error("Composer not found")));
            }, {
              initialRetryTimeMs: 25,
              maxNumberOfRetries: 8,
              maxDelayMs: 1e3
            });
          } catch (o) {
            this._composerLogService.error("[composer.backgroundAgent] unable to get composer data", o);
          }
          return s ? await this._attachToBackgroundAgentInner(e, t, s, n, i, r) : (this._structuredLogService.warn("background_composer", "Invalid composerId", {
            bcId: e,
            composerId: t
          }), {
            shouldRetry: !1
          });
        }
        async _attachToBackgroundAgentInner(e, t, n, i, r, s) {
          if (!n.data.createdFromBackgroundAgent) return this._structuredLogService.warn("background_composer", "Unexpected missing createdFromBackgroundAgent", {
            bcId: e,
            composerId: t
          }), {
            shouldRetry: !1
          };
          const o = n.data.fullConversationHeadersOnly.slice(),
            a = Object.fromEntries(Object.entries(n.data.conversationMap).map(([u, h]) => [u, h]));
          let c;
          for (const u of n.data.fullConversationHeadersOnly) {
            if (u.type === kr.HUMAN) {
              const h = n.data.conversationMap[u.bubbleId];
              if (!h) {
                this._structuredLogService.debug("background_composer", "unexpected missing bubble", {
                  bcId: e,
                  numHeaders: n.data.fullConversationHeadersOnly.length,
                  mapSize: Object.keys(n.data.conversationMap).length
                });
                continue;
              }
              c = new Date(h.createdAt);
              break;
            }
            if (u.bubbleId === e) break;
          }
          if (!n.data.conversationActionManager) {
            this._structuredLogService.info("background_composer", "Creating ControlledConversationActionManager for background agent", {
              bcId: e,
              composerId: t
            });
            const u = new h0t();
            this._composerDataService.updateComposerData(n, {
              conversationActionManager: u
            });
          }
          this._structuredLogService.info("background_composer", "Starting attachment to background composer", {
            bcId: e,
            composerId: t
          }), n.data.isNAL !== !0 && this._composerDataService.updateComposerData(n, {
            isNAL: !0
          }), await this._composerUtilsService.ensureCapabilitiesAreLoaded(n);
          const l = this._aiService.backgroundComposerClient();
          this._structuredLogService.debug("background_composer", "Loading and listening to cloud agent", {
            bcId: e,
            composerId: t
          });
          try {
            await this.loadAndListenToCloudAgent({
              bcId: e,
              composerId: t,
              composerDataHandle: n,
              originalConversationHeaders: o,
              originalConversationMap: a,
              abortController: i,
              startOffsetKey: r
            });
            const u = await this._cloudAgentStorageService.getMetadataAsync(e);
            if (u.workflowStatus === _d.ARCHIVED || u.workflowStatus === _d.ERROR || u.workflowStatus === _d.EXPIRED) {
              if (this._structuredLogService.debug("background_composer", "cloud agent workflow is finished, stopping stream", {
                bcId: e,
                composerId: t,
                workflowStatus: u.workflowStatus
              }), u.workflowStatus === _d.ERROR) {
                const h = await l;
                await this.fetchBackgroundComposerErrorDetails({
                  client: h,
                  bcId: e,
                  composerId: t,
                  abortController: i
                });
              }
              return {
                shouldRetry: !1
              };
            }
            throw new Error("loadAndListenToCloudAgent should not return");
          } catch (u) {
            if (i.signal.aborted || Ia(u)) return {
              shouldRetry: !1
            };
            if (u instanceof iir) return {
              shouldRetry: !0,
              resumeOffsetKeyForRestart: u.offsetKey
            };
            if (u instanceof EMo) return {
              shouldRetry: !0,
              resumeOffsetKeyForRestart: "-"
            };
            const h = s || c && Date.now() - c.getTime() < 3600 * 1e3,
              p = h,
              g = u instanceof Wo && (u.code === ps.InvalidArgument || !p && u.code === ps.NotFound || u.code === ps.FailedPrecondition || u.code === ps.OutOfRange || u.code === ps.Unauthenticated || u.code === ps.PermissionDenied);
            if (this._structuredLogService.error("background_composer", "Error while streaming background agent", u, {
              composerId: t,
              bcId: e,
              isClientError: g,
              shouldRetryNotFound: p,
              isRecentlyCreatedBc: h,
              ...(u instanceof Wo ? {
                code: u.code
              } : {})
            }), g) {
              const f = sP(u);
              if (f) {
                const v = this._composerDataService.getComposerCapability(n, fs.BACKGROUND_COMPOSER);
                v && !v.getErrorDetails() && v.setErrorDetails({
                  requestId: "",
                  error: f
                });
              }
            }
            return {
              shouldRetry: !g
            };
          }
        }
        syncWorkflowStatusToInMemoryStorage({
          bcId: e,
          composerId: t,
          composerDataHandle: n,
          newWorkflowStatus: i,
          setMostRecentGeneratingBubbles: r
        }) {
          const s = this._backgroundComposerDataService.data.backgroundComposers.find(l => l.bcId === e),
            o = s?.status ?? yo.UNSPECIFIED,
            a = o === yo.ERROR || o === yo.EXPIRED,
            c = wir(i);
          if (!a && o !== c && (this._backgroundComposerDataService.setData("backgroundComposers", l => l.bcId === e, "status", c), this._backgroundComposerEventService.fireDidBcStatusChange({
            bcId: e,
            newStatus: c
          }), s !== void 0 && i === _d.IDLE)) {
            const l = this._composerDataService.getLastHumanBubbleId(n),
              u = this._composerDataService.getLastAiBubbleId(n);
            l && u && this._composerUtilsService.runCapabilitiesForProcess(n, "chat-stream-finished", {
              composerId: t,
              humanBubbleId: l,
              aiBubbleId: u,
              startTime: s.createdAt,
              parentSpanCtx: oee
            }).catch(h => {
              this._composerLogService.error("[composer] error running capabilities for chat-stream-finished in registerResumeOffset", h);
            });
          }
          Pit(i) || n.data.status === "generating" && this._composerDataService.updateComposerDataSetStore(n, l => {
            l("status", "completed"), l("generatingBubbleIds", u => (r(u ?? []), []));
          });
        }