async createAgent(t, e, n) {
          if (e.type !== "new") throw new Error("CloudAgentRepositoryService only supports new environments");
          const i = Q2f(n.modelConfig ?? this.modelConfigService.getModelConfig("background-composer"), this.modelConfigService),
            r = n.usePrivateWorker ?? e.environment.usePrivateWorker,
            s = n.privateWorkspaceIdentifier ?? e.environment.privateWorkspaceIdentifier,
            o = yn0({
              environment: e,
              explicitOwnerFilter: n.privateWorkerOwnerFilter,
              dashboardUserId: this.reactiveStorageService.applicationUserPersistentStorage.dashboardUserId
            }),
            a = n.poolName ?? (r === !0 ? e.environment.selectedPoolName : void 0),
            l = {
              ...n,
              modelConfig: i,
              usePrivateWorker: r,
              privateWorkspaceIdentifier: s,
              privateWorkerOwnerFilter: o,
              poolName: a
            },
            {
              onCreated: c,
              richText: u
            } = l,
            d = n.context ? SS(n.context) : Ly();
          let h, p;
          try {
            if (xPn(t, "create"), yv0(this.instantiationService)) throw new Ts("Debug simulated cloud agent creation failure", tr.Internal);
            h = bv0(e, n) ? LWf : await this._resolveCloudStartTarget(e, l.multiRepoOwnerUserId), p = Y0l(h);
          } catch (K) {
            throw X0l(n) && (await this._restoreFirstMessageToEmptyStateDraft(n.draftId ?? uh, t, u, d, this._buildSubmitErrorDetails(K))), K;
          }
          const f = n.setupRun,
            g = mHf(n.composerId),
            _ = xi(),
            b = f !== void 0,
            y = B0l({
              isEnvironmentSetupRun: b
            }),
            S = n.cloudAgentName?.trim() || (n.isProject === !0 ? n.projectName?.trim() || "New Project" : void 0),
            k = e.environment.logicalEnvironmentName?.trim() || e.environment.name.trim() || void 0,
            w = fRi({
              incoming: e.environment.logicalEnvironmentId
            }),
            T = k ?? wG,
            I = new AbortController(),
            A = l.privateWorkspaceIdentifier ?? this._createBackgroundComposerEnvironmentReference(g, k8),
            P = this.agentProjectService.resolveOrCreate(A, l, T);
          this.agentProjectService.setMembership(g, P), this.agentProjectService.persistAll();
          const M = p.snapshotName,
            N = p.fullUrl,
            O = U0l({
              startTarget: h,
              environmentRepoUrls: e.environment.repoUrls,
              fallbackRepoUrl: N
            }),
            U = this._createOptimisticCloudAgent({
              bcId: g,
              name: Owf({
                requestedAgentName: S,
                prompt: n.promptPreview ?? t,
                richText: u,
                setupRunAgentName: f?.agentName
              }),
              repoUrl: h.kind === "privateWorkspace" || h.kind === "repoLessPool" || h.kind === "noRepoEnvironment" ? void 0 : N,
              repoUrls: h.kind === "privateWorkspace" || h.kind === "repoLessPool" || h.kind === "noRepoEnvironment" ? void 0 : e.environment.repoUrls,
              transportRepoUrls: O,
              environmentName: k,
              environmentPublicId: w,
              environmentRepoConfig: e.environment.logicalEnvironmentRepoConfig !== void 0 ? h.repoConfig : void 0,
              cloudTargetKey: e.environment.cloudTargetKey,
              usePrivateWorker: l.usePrivateWorker,
              poolName: l.usePrivateWorker === !0 ? l.poolName : void 0,
              selectedPrivateWorker: Pn0(e.environment, l.usePrivateWorker),
              privateWorkspaceIdentifier: l.privateWorkspaceIdentifier,
              workspaceBinding: h.kind === "privateWorkspace" ? h.workspaceBinding : void 0,
              source: y,
              isProject: n.isProject,
              projectAppearance: n.projectAppearance,
              cloudProjectWorkerDraft: n.cloudProjectWorkerDraft,
              startedAsNewProject: n.startedAsNewProject
            }),
            j = On0(g, t, u, i, _, d, {
              unifiedMode: l.unifiedMode,
              usePrivateWorker: l.usePrivateWorker,
              activeCustomMode: l.activeCustomMode,
              pendingExitedCustomMode: l.pendingExitedCustomMode,
              committedCustomMode: l.committedCustomMode,
              initialSubmitMetadata: l.initialSubmitMetadata,
              isProject: l.isProject,
              projectName: S,
              projectAppearance: l.projectAppearance,
              firstProjectOnboarding: l.firstProjectOnboarding
            });
          this._handleManager.getHandleIfLoaded(g) && (await this._handleManager.unloadComposer(g));
          const $ = this._handleManager.pushComposer(j);
          if (!$) throw new Error("Optimistic cloud composer is already owned by another lifecycle");
          const H = this._registerOptimisticCloudAgentAndGetReference(U, $, I, l.privateWorkspaceIdentifier),
            W = t.length > 0 || (u?.length ?? 0) > 0 || XCi(d) ? {
              text: t,
              richText: u,
              messageId: _,
              context: SS(d),
              ...ile(n.initialSubmitMetadata?.simulatedMsgReason, n.initialSubmitMetadata?.simulatedMessageMetadata)
            } : void 0,
            z = () => {
              this._maybeReportCloudRepoContextDetected(h, {
                isEnvironmentSetupRun: b
              }), this._createAgentReal(g, t, e, l, $, _, I, d, h).catch(() => {});
            };
          W && (this._cloudAgentCacheService.savePendingKickoffPrompt(g, W), n.restoreFirstMessageAfterCreated && (this._ensurePerAgent(g).restoreFirstMessageAfterCreated = n.restoreFirstMessageAfterCreated)), z();
          try {
            c?.(H);
          } catch (K) {
            throw H.dispose(), K;
          }
          return H;
        }
        _maybeReportCloudRepoContextDetected(t, e) {
          try {
            if (e.isEnvironmentSetupRun) return;
            const n = t.repoUrls.length > 0 ? t.repoUrls : t.primaryRepoUrl ? [t.primaryRepoUrl] : [],
              i = new Set();
            for (const o of n) {
              const a = cg(o);
              a && i.add(a);
            }
            if (i.size === 0) return;
            const r = this.analyticsService.gitTelemetryAllowedInAnalytics(),
              s = i.size;
            for (const o of i) {
              if (this._reportedCloudRepoContextUrls.has(o)) continue;
              this._reportedCloudRepoContextUrls.add(o);
              const a = r ? oLo(o) : void 0;
              this.analyticsService.trackEvent("client.repo_context_detected", {
                repoUrl: r ? o : void 0,
                repoOwner: a?.owner,
                repoName: a?.repo,
                hasRemote: !0,
                workspaceFolderCount: 1,
                trackedRepoCount: s,
                workspaceKind: "cloud",
                detectionTiming: "after_startup",
                source: "cloud"
              });
            }
          } catch {}
        }
        async _resolveCloudStartTarget(t, e) {
          const n = t.environment,
            i = n.workspaceBinding,
            r = dU(n.repoUrls && n.repoUrls.length > 0 ? n.repoUrls : []);
          if (i !== void 0 || n.usePrivateWorker === !0 && n.privateWorkspaceIdentifier !== void 0 && r.length === 0 && n.selectedPrivateWorkerIsExtension === !0) {
            const P = i !== void 0 ? {
              id: i.id,
              displayName: i.displayName,
              privateWorkspaceIdentifier: n.privateWorkspaceIdentifier
            } : n.privateWorkspaceIdentifier !== void 0 ? {
              id: n.privateWorkspaceIdentifier.id,
              displayName: n.name?.trim() || n.privateWorkspaceIdentifier.id,
              privateWorkspaceIdentifier: n.privateWorkspaceIdentifier
            } : void 0;
            if (P !== void 0) return {
              kind: "privateWorkspace",
              workspaceBinding: P,
              primaryRepoUrl: "",
              repoUrls: [],
              repoConfig: void 0,
              environmentPublicId: void 0,
              environmentName: n.name?.trim() || P.displayName || void 0
            };
          }
          const o = tlt(n),
            a = n.usePrivateWorker === !0 && o !== void 0 && o !== "default" && i === void 0 && n.privateWorkspaceIdentifier === void 0;
          if (a && !aIi(n)) return {
            kind: "repoLessPool",
            poolName: o,
            primaryRepoUrl: "",
            repoUrls: [],
            repoConfig: void 0,
            environmentPublicId: void 0,
            environmentName: n.name?.trim() || o || void 0
          };
          if (a && n.anyRepoPool === !0) {
            const P = [n.id, ...(n.repoUrls ?? [])],
              M = n.startTargetSelection === "environment" && Eat(n.logicalEnvironmentId) ? n.logicalEnvironmentId.trim() : void 0;
            return {
              kind: "repoLessPool",
              poolName: o,
              primaryRepoUrl: "",
              repoUrls: dU(P),
              repoConfig: Sn0(UKt(P)),
              environmentPublicId: M,
              environmentName: n.name?.trim() || o || void 0
            };
          }
          if (n.noRepoCloud === !0 && n.usePrivateWorker !== !0 && i === void 0 && !aIi(n)) {
            const P = n.logicalEnvironmentId?.trim();
            if (!P || /^\d+$/.test(P)) throw new Ts("Cannot start a no-repo cloud agent without a resolved no-repo environment.", tr.InvalidArgument);
            return {
              kind: "noRepoEnvironment",
              environmentPublicId: P,
              primaryRepoUrl: "",
              repoUrls: [],
              repoConfig: void 0,
              environmentName: void 0
            };
          }
          const l = n.logicalEnvironmentRepoConfig,
            c = n.repoUrls && n.repoUrls.length > 0 ? n.repoUrls : [n.id],
            u = dU(l?.repos.map(P => P.repoUrl) ?? []),
            d = u.length > 0 ? u : dU(c),
            h = UKt(c),
            p = l?.repos[0]?.repoUrl ?? h[0] ?? c[0] ?? d[0] ?? n.id,
            f = O2f(h),
            g = l ?? f,
            _ = n.logicalEnvironmentId?.trim(),
            b = _ && !/^\d+$/.test(_) ? _ : void 0;
          if (n.usePrivateWorker === !0) {
            const P = p,
              M = l ?? O2f(dU([P]));
            return {
              kind: "repository",
              primaryRepoUrl: P,
              repoUrls: d,
              repoConfig: M,
              environmentPublicId: b || void 0,
              environmentName: n.logicalEnvironmentName !== void 0 ? n.logicalEnvironmentName.trim() || void 0 : n.name.trim() || void 0
            };
          }
          if (b || !g || g.repos.length <= 1) return {
            kind: "repository",
            primaryRepoUrl: p,
            repoUrls: d,
            repoConfig: g,
            environmentPublicId: b || void 0,
            environmentName: n.logicalEnvironmentName !== void 0 ? n.logicalEnvironmentName.trim() || void 0 : n.name.trim() || void 0
          };
          const y = e ?? this.reactiveStorageService.applicationUserPersistentStorage.dashboardUserId;
          if (y === void 0 || y <= 0) throw new Error("CloudAgentRepository: cannot resolve multi-repo environment without a dashboard user id");
          const S = await this.aiService.backgroundComposerClient(),
            k = xi(),
            T = (await S.resolveOrCreateMultiRepoEnvironment(new des({
              ownerId: {
                case: "userId",
                value: y
              },
              repoConfig: g,
              writeSource: dCe.DASHBOARD,
              reusePolicy: WJr.ALLOW_TEAM_NAMED_FOR_PERSONAL
            }), {
              headers: bh(k)
            })).environment,
            I = T?.repoConfig ?? g,
            A = dU(I.repos.map(P => P.repoUrl));
          return {
            kind: "repository",
            primaryRepoUrl: I.repos[0]?.repoUrl ?? A[0] ?? p,
            repoUrls: A.length > 0 ? A : d,
            repoConfig: I,
            environmentPublicId: T?.publicId || void 0,
            environmentName: T?.name.trim() || n.name.trim() || void 0
          };
        }
        _recordCloudAgentLifecycleOutcome(t) {
          const e = t.classification ?? (t.error !== void 0 ? L2n({
              error: t.error,
              errorDetail: t.error instanceof Ts ? vL(t.error) : void 0
            }) : {
              outcome: t.outcome,
              cancellationSource: "none",
              connectErrorCode: void 0,
              connectErrorCodeName: void 0,
              isUserInitiated: t.outcome === "user_abort"
            }),
            n = {
              operation: t.operation,
              phase: t.phase,
              outcome: e.outcome,
              cancellationSource: e.cancellationSource,
              isUserInitiated: String(e.isUserInitiated)
            };
          e.connectErrorCodeName !== void 0 && (n.connectErrorCode = e.connectErrorCodeName), e.errorDetailsCodeName !== void 0 && (n.errorDetailsCode = e.errorDetailsCodeName), e.productDenialReason !== void 0 && (n.productDenialReason = e.productDenialReason), e.scmProvider !== void 0 && (n.scmProvider = e.scmProvider), e.scmFailureReason !== void 0 && (n.scmFailureReason = e.scmFailureReason);
          for (const [a, l] of Object.entries(t.metricTags ?? {})) l !== void 0 && (n[a] = l);
          const i = po0(t.operation);
          this.metricsService.increment({
            stat: i.count,
            tags: n
          }), t.durationMs !== void 0 && this.metricsService.distribution({
            stat: i.duration,
            value: t.durationMs,
            tags: n
          });
          const r = {
              operation: t.operation,
              phase: t.phase,
              outcome: e.outcome,
              bcId: t.bcId,
              requestId: t.requestId,
              responseBcId: t.responseBcId,
              durationMs: t.durationMs,
              ...jbl(t.error),
              cancellationSource: e.cancellationSource,
              connectErrorCode: e.connectErrorCode,
              connectErrorCodeName: e.connectErrorCodeName,
              errorDetailsCode: e.errorDetailsCode,
              errorDetailsCodeName: e.errorDetailsCodeName,
              productDenialReason: e.productDenialReason,
              scmProvider: e.scmProvider,
              scmFailureReason: e.scmFailureReason,
              isUserInitiated: e.isUserInitiated,
              ...(t.metadata ?? {})
            },
            s = mo0(e.outcome),
            o = "CloudAgentRepository: cloud agent lifecycle outcome";
          s === "error" ? this.structuredLogService.error("cloud_agents", o, void 0, r) : s === "warn" && this.structuredLogService.warn("cloud_agents", o, r);
        }
        _recordCloudAgentFollowupSubmitOutcome(t) {
          this._recordCloudAgentLifecycleOutcome({
            operation: "followup_submit",
            outcome: t.outcome,
            bcId: t.bcId,
            requestId: t.requestId,
            durationMs: t.durationMs,
            phase: t.phase,
            error: t.error,
            classification: t.classification,
            metadata: {
              followupId: t.followupId,
              messageId: t.messageId,
              cloudAgentStatus: t.cloudAgentStatus,
              submitMode: t.submitMode,
              hasComposerHandle: t.hasComposerHandle,
              hasLoadedAgent: t.hasLoadedAgent,
              useRequestedModels: t.useRequestedModels
            },
            metricTags: {
              submitMode: t.submitMode,
              cloudAgentStatus: t.cloudAgentStatus === void 0 ? void 0 : String(t.cloudAgentStatus),
              useRequestedModels: String(t.useRequestedModels)
            }
          });
        }
        async _createAgentReal(t, e, n, i, r, s, o, a, l) {
          const {
              modelConfig: c,
              richText: u,
              images: d,
              documents: h,
              unifiedMode: p
            } = i,
            f = i.setupRun,
            g = f !== void 0,
            _ = B0l({
              isEnvironmentSetupRun: g
            }),
            b = i.cloudAgentName?.trim() || (i.isProject === !0 ? i.projectName?.trim() || "New Project" : void 0),
            y = n.environment.logicalEnvironmentName?.trim() || n.environment.name.trim() || void 0,
            S = fRi({
              incoming: n.environment.logicalEnvironmentId
            }),
            k = xi(),
            w = Date.now();
          let T = t,
            I = "preflight",
            A,
            P,
            M = !1;
          const N = pIi(),
            U = _ === Ll.GLASS ? c8f(this.analyticsService, {
              bcId: t,
              turnNumber: 1,
              attemptType: "new_agent",
              ...(i.newRepositoryFlowId !== void 0 ? {
                creationKind: "new_repository",
                newRepositoryFlowId: i.newRepositoryFlowId
              } : {})
            }) : $ms;
          try {
            xPn(e, "create"), A = l ?? (await this._resolveCloudStartTarget(n, i.multiRepoOwnerUserId));
            const j = A.kind === "privateWorkspace" ? A.workspaceBinding : void 0,
              $ = j !== void 0,
              H = A.kind === "repoLessPool",
              W = $ || H,
              z = A.primaryRepoUrl,
              K = Y0l(A);
            P = K.snapshotName;
            const G = K.fullUrl,
              Y = U0l({
                startTarget: A,
                environmentRepoUrls: n.environment.repoUrls,
                fallbackRepoUrl: G
              }),
              Q = await this._buildSelectedContextForComposer(a, r.composerId, d ?? [], {
                messageText: e,
                disableIdeState: !0,
                diffTabGitAction: i.initialSubmitMetadata?.diffTabGitAction,
                documentFiles: h ?? [],
                activeCustomMode: i.activeCustomMode,
                trackSubmittedSlashSubjects: i.initialSubmitMetadata?.simulatedMsgReason === void 0,
                signal: o.signal,
                promptUploadCleanup: N
              }),
              X = V0l(a, Ce => this.getAgentHeader(Ce)?.name.value),
              ee = ile(i.initialSubmitMetadata?.simulatedMsgReason, i.initialSubmitMetadata?.simulatedMessageMetadata, {
                includeEmptyMetadata: !0,
                defaultToEmptyMetadata: !0
              }),
              te = Q0l(this.experimentService, ZCe(p), i),
              ie = new Qk({
                text: e,
                richText: u,
                messageId: s,
                selectedContext: Q,
                customModeIntent: te.customModeIntent,
                ...(ee ?? {})
              }),
              re = new ky({
                text: e,
                richText: u ?? e,
                type: qr.HUMAN,
                pastChats: X,
                pastChatsExplicitlySet: !0
              }),
              se = {
                ...n2n(ie, p, {
                  modeOverride: te.modeOverride
                }),
                conversationHistory: [re]
              },
              oe = A.kind === "noRepoEnvironment" || H ? void 0 : j2f({
                repoUrl: z,
                repoConfig: A.repoConfig,
                branchesByRepo: i.defaultBranchesByRepo,
                fallbackBranch: i.defaultBranch
              }),
              le = i.autoBranch ?? !0,
              ce = H ? H2f({
                repoConfig: A.repoConfig,
                branchesByRepo: i.defaultBranchesByRepo,
                fallbackBranch: i.defaultBranch
              }) : $2f(A.repoConfig, i.defaultBranchesByRepo),
              ae = L2f(n.environment.startTargetSelection),
              de = W ? new Got({
                ...(A.environmentPublicId ? {
                  environmentPublicId: A.environmentPublicId
                } : {}),
                ...(A.environmentName ? {
                  environmentName: A.environmentName
                } : {}),
                ...(A.repoConfig ? {
                  repoConfig: A.repoConfig
                } : {}),
                ...(ce.length > 0 ? {
                  startingRefs: ce
                } : {}),
                targetSelection: ae
              }) : A.kind === "noRepoEnvironment" ? xHf(A, ae) : new Got({
                url: G,
                ...(oe ? {
                  ref: oe
                } : {}),
                ...(f !== void 0 ? {
                  environmentJsonOverride: f.environmentJsonOverride,
                  dontAllowReadingEnvironmentJsonFromDatabase: f.dontAllowReadingEnvironmentJsonFromDatabase
                } : {}),
                ...(A.environmentPublicId ? {
                  environmentPublicId: A.environmentPublicId
                } : {}),
                ...(A.environmentName ? {
                  environmentName: A.environmentName
                } : {}),
                ...(A.repoConfig ? {
                  repoConfig: A.repoConfig
                } : {}),
                ...(ce.length > 0 ? {
                  startingRefs: ce
                } : {}),
                targetSelection: ae
              }),
              {
                requestedModels: ue,
                legacyModelDetails: pe
              } = await this._buildStartRequestModelFields(c),
              me = A.kind === "repoLessPool" ? A.poolName : i.poolName,
              fe = n.environment.selectedPrivateWorkerId?.trim() ? n.environment.selectedPrivateWorkerCanonicalName?.trim() : void 0,
              be = $ ? i.privateWorkerLabels !== void 0 ? svl({
                usePrivateWorker: i.usePrivateWorker,
                explicitLabels: i.privateWorkerLabels,
                repoUrl: z,
                poolName: i.poolName
              }) : pQa({
                selectedMachineName: n.environment.selectedPrivateWorkerCanonicalName?.trim() ?? ""
              }) : svl({
                usePrivateWorker: i.usePrivateWorker,
                explicitLabels: i.privateWorkerLabels,
                repoUrl: H ? void 0 : z,
                poolName: me,
                selectedMachineName: fe,
                includeSharedAssignmentAllowedLabel: fe !== void 0
              });
            if (M = i.usePrivateWorker === !0 && be.length > 0, $ && M && i.privateWorkerOwnerFilter === void 0) throw new Error("CloudAgentRepository: cannot start a workspace-backed private worker without a dashboard user id");
            const ge = new qot({
              bcId: t,
              snapshotNameOrId: P,
              devcontainerStartingPoint: de,
              snapshotWorkspaceRootPath: k8,
              returnImmediately: !0,
              repoUrl: G,
              source: _,
              autoBranch: le,
              ...(oe ? {
                baseBranch: oe
              } : {}),
              ...se,
              addInitialMessageToResponses: !0,
              enableSetupVmEnvironmentTool: g ? !0 : void 0,
              environmentSetupRunStartedMetadata: f?.runStartedMetadata,
              modelDetails: pe,
              requestedModels: ue,
              useExperimentalModelOptOut: c.useExperimentalModelOptOut === !0 ? !0 : void 0,
              repositoryInfo: {
                pathEncryptionKey: "",
                shouldSyncIndex: !1
              },
              labels: be.length > 0 ? be : void 0,
              privateWorkerOwnerFilter: i.privateWorkerOwnerFilter ? new Ses(i.privateWorkerOwnerFilter) : void 0,
              privateWorkspaceIdentifier: M ? ovl(i.privateWorkspaceIdentifier) : void 0,
              workspaceBinding: $ ? G2f(j) : void 0,
              selectedPrivateWorkerId: i.usePrivateWorker === !0 ? n.environment.selectedPrivateWorkerId : void 0,
              usePrivateWorker: M ? !0 : void 0,
              forceCluster: UHf(this.reactiveStorageService),
              teamId: this.cursorAuthenticationService?.getTeamId(),
              skills: [],
              name: b,
              projectDetails: i.isProject === !0 ? new qBt({
                ...(b ? {
                  name: b
                } : {})
              }) : void 0,
              projectMetadata: i.isProject === !0 ? new EIn({
                appearance: i.projectAppearance ? new TIn({
                  icon: i.projectAppearance.icon,
                  colorId: i.projectAppearance.colorId
                }) : void 0
              }) : void 0,
              newProjectSeededEmptyRoot: i.newProjectSeededEmptyRoot === !0 ? !0 : void 0,
              stagedProjectId: i.isProject === !0 ? i.stagedProjectId : void 0
            });
            I = "start_rpc", r.setData("cloudAgentStartPhase", "request-sent");
            const _e = await this._startCloudAgent({
              request: ge,
              requestId: k,
              bcId: t,
              creationAbortController: o,
              lifecycleStartedAt: w,
              backgroundComposerSource: _,
              usePrivateWorkerForRequest: M,
              repoConfig: A.repoConfig ? "multi_repo" : "single_repo",
              cloudProjectWorkerDraft: i.cloudProjectWorkerDraft
            });
            N.disarm(), I = "client_setup", U.disarm(), T = _e?.bcId ?? t, this._cloudAgentCacheService.migratePendingKickoffPrompt(t, T), T !== t && i.restoreFirstMessageAfterCreated && (this._ensurePerAgent(T).restoreFirstMessageAfterCreated = i.restoreFirstMessageAfterCreated, delete this._perAgentState(t)?.restoreFirstMessageAfterCreated);
            const Ee = this._cloudAgents?.find(Ce => Ce.bcId === t),
              ye = this._buildCloudAgentFromStartResponse({
                composer: _e,
                fallbackBcId: T,
                fallbackName: Owf({
                  requestedAgentName: b,
                  prompt: i.promptPreview ?? e,
                  richText: u,
                  setupRunAgentName: f?.agentName
                }),
                fallbackRepoUrl: W ? "" : G,
                fallbackRepoUrls: A.repoUrls,
                fallbackTransportRepoUrls: Y,
                fallbackWorkspaceBinding: j,
                fallbackCloudTargetKey: n.environment.cloudTargetKey,
                fallbackUsePrivateWorker: Ee?.usePrivateWorker,
                fallbackPoolName: Ee?.poolName,
                fallbackSelectedPrivateWorker: Ee?.selectedPrivateWorker,
                fallbackEnvironmentName: Ee?.environmentName ?? y,
                fallbackEnvironmentPublicId: Ee?.environmentPublicId ?? S ?? (A.kind === "noRepoEnvironment" ? A.environmentPublicId : void 0),
                fallbackProjectAppearance: Ee?.projectAppearance,
                fallbackPrivateWorkspaceIdentifier: Ee?.privateWorkspaceIdentifier,
                fallbackSource: _,
                fallbackManagerAgentId: i.cloudProjectWorkerDraft?.managerAgentId,
                fallbackStartedAsNewProject: Ee?.startedAsNewProject
              });
            this._replaceCloudAgent(t, ye);
            try {
              i.onCreateAccepted?.(T);
            } catch (Ce) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: onCreateAccepted callback failed", {
                bcId: t,
                responseBcId: T,
                error: Ce instanceof Error ? Ce : void 0
              });
            }
            T !== t && (this.structuredLogService.warn("background_composer", "CloudAgentRepository: start response bcId mismatch", {
              requestId: k,
              requestedBcId: t,
              responseBcId: T
            }), this._backend.deleteStream(t)), this._backend.deleteStream(T);
            let Te;
            try {
              Te = await this._loadIntoExistingHandle(T, r);
            } catch (Ce) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: client_setup attach failed after start accepted; keeping the cloud row", {
                bcId: t,
                responseBcId: T,
                error: Ce instanceof Error ? Ce : void 0
              });
            }
            jfs(r, te.stateToCommit), this._markPendingCreationComplete(T);
            try {
              await this._flushPendingCreationQueueIfNeeded(T);
            } catch (Ce) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to flush pending queue after creation", {
                agentId: T,
                error: Ce instanceof Error ? Ce : void 0
              });
            }
            Te !== void 0 ? Te.dispose() : this._recoverLoadedAgentStreamIfNeeded?.(T, "load_selected"), this._recordCloudAgentLifecycleOutcome?.({
              operation: "create",
              outcome: "success",
              bcId: t,
              requestId: k,
              responseBcId: T,
              durationMs: Date.now() - w,
              phase: I,
              metadata: {
                source: _,
                repoCount: A.repoUrls.length,
                usePrivateWorker: M
              },
              metricTags: {
                source: String(_),
                usePrivateWorker: String(M),
                repoConfig: A.repoConfig ? "multi_repo" : "single_repo"
              }
            });
            try {
              i.onCreateSucceeded?.(T);
            } catch (Ce) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: onCreateSucceeded callback failed", {
                bcId: t,
                responseBcId: T,
                error: Ce instanceof Error ? Ce : void 0
              });
            }
          } catch (j) {
            const $ = ee => i.restoreFirstMessageAfterCreated ? i.restoreFirstMessageAfterCreated({
                text: e,
                richText: u,
                context: a,
                errorDetails: ee
              }) : this._restoreFirstMessageToEmptyStateDraft(i.draftId ?? uh, e, u, a, ee),
              H = o.signal.aborted;
            o.abort(), this.unpinAgent(t), T !== t && this.unpinAgent(T), await N.abortAll();
            const W = A === void 0 ? void 0 : A.repoConfig ? "multi_repo" : "single_repo";
            if (H) {
              I === "preflight" ? U.close("user_cancelled") : U.disarm();
              const ee = L2n({
                error: j,
                userInitiated: !0,
                signalAborted: !0
              });
              this._recordCloudAgentLifecycleOutcome?.({
                operation: "create",
                outcome: ee.outcome,
                bcId: t,
                requestId: k,
                responseBcId: T,
                durationMs: Date.now() - w,
                error: j,
                classification: ee,
                metadata: {
                  source: _,
                  repoCount: A?.repoUrls.length
                },
                metricTags: {
                  source: String(_),
                  usePrivateWorker: String(M),
                  repoConfig: W
                },
                phase: I
              }), X0l(i) && (await $(void 0)), this._removeAgentsFromRepository([t, T]);
              try {
                i.onCreateCancelled?.(t, j);
              } catch (te) {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: onCreateCancelled callback failed", {
                  bcId: t,
                  responseBcId: T,
                  error: te instanceof Error ? te : void 0
                });
              }
              return;
            }
            let z = {
              bcId: t,
              requestId: k,
              repoUrl: P
            };
            const K = j instanceof Ts ? vL(j) : void 0;
            j instanceof Ts && (z = {
              ...z,
              connectErrorCode: j.code,
              connectErrorMessage: j.message,
              errorDetailError: K?.error,
              errorDetailTitle: K?.details?.title,
              errorDetailDetail: K?.details?.detail,
              rawMessage: j.rawMessage
            });
            const G = L2n({
                error: j,
                errorDetail: K,
                signalAborted: H
              }),
              Y = d8f({
                error: j,
                errorDetail: K
              });
            if (Y !== void 0) U.close(Y.terminalReason, Y.errorType, gPn(j, G.connectErrorCodeName));else if (I === "preflight") {
              const ee = jms(G.outcome) ?? "client_error";
              U.close(ee, ee === "client_error" ? "start_preflight_failed" : void 0, ee === "client_error" ? gPn(j, G.connectErrorCodeName) : void 0);
            } else I === "start_rpc" && a8f(G.outcome) ? U.close(jms(G.outcome) ?? "client_error", `start_rpc_${G.outcome}`, gPn(j, G.connectErrorCodeName)) : U.disarm();
            const Q = c.selectedModels?.[0]?.modelId ?? c.modelName;
            this._recordCloudAgentLifecycleOutcome?.({
              operation: "create",
              outcome: G.outcome,
              bcId: t,
              requestId: k,
              responseBcId: T,
              durationMs: Date.now() - w,
              error: j,
              classification: G,
              phase: I,
              metadata: {
                source: _,
                repoCount: A?.repoUrls.length,
                repoUrl: P,
                requestedModelId: Q
              },
              metricTags: {
                source: String(_),
                usePrivateWorker: String(M),
                repoConfig: W
              }
            }), this.structuredLogService.warn("cloud_agents", "CloudAgentRepository: cloud agent create error classified", {
              bcId: t,
              requestId: k,
              responseBcId: T,
              operation: "create",
              phase: I,
              outcome: G.outcome,
              productDenialReason: G.productDenialReason,
              cancellationSource: G.cancellationSource,
              connectErrorCode: G.connectErrorCode,
              connectErrorCodeName: G.connectErrorCodeName,
              errorDetailsCode: G.errorDetailsCode,
              errorDetailsCodeName: G.errorDetailsCodeName,
              errorDetailsTitle: K?.details?.title,
              errorDetailsDetail: K?.details?.detail,
              requestedModelId: Q,
              source: _,
              repoConfig: W,
              usePrivateWorker: M,
              durationMs: Date.now() - w
            }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to create agent", j instanceof Error ? j : void 0, z);
            const X = this._buildSubmitErrorDetails(j, k);
            throw X0l(i) && (await $(X)), this._removeAgentsFromRepository([t, T]), i.onCreateFailed?.(t, j, X?.message?.trim() || void 0), j;
          }
        }
        _createOptimisticCloudAgent({
          bcId: t,
          name: e,
          repoUrl: n,
          repoUrls: i,
          transportRepoUrls: r,
          environmentName: s,
          environmentPublicId: o,
          environmentRepoConfig: a,
          cloudTargetKey: l,
          usePrivateWorker: c,
          poolName: u,
          selectedPrivateWorker: d,
          privateWorkspaceIdentifier: h,
          workspaceBinding: p,
          source: f,
          isProject: g,
          projectAppearance: _,
          cloudProjectWorkerDraft: b,
          startedAsNewProject: y
        }) {
          const S = i && i.length > 0 ? dU(i) : [];
          return {
            bcId: t,
            createdAt: Date.now(),
            workspaceRootPath: k8,
            name: e,
            repoUrl: n || void 0,
            repoUrls: S.length > 0 ? S : void 0,
            transportRepoUrls: r.length > 0 ? r : void 0,
            environmentName: s,
            environmentPublicId: o,
            ...(a !== void 0 ? {
              environmentRepoConfig: a
            } : {}),
            cloudTargetKey: l,
            usePrivateWorker: c,
            poolName: u,
            selectedPrivateWorker: d,
            privateWorkspaceIdentifier: p?.privateWorkspaceIdentifier ?? h,
            workspaceBinding: p,
            status: Io.CREATING,
            isArchived: !1,
            hasStartedVm: !1,
            isOwnedByDifferentTeamMember: !1,
            source: f,
            isProject: g,
            projectAppearance: _,
            startedAsNewProject: y === !0 ? !0 : void 0,
            managerAgentId: b?.managerAgentId,
            subagentParentId: b?.managerAgentId
          };
        }