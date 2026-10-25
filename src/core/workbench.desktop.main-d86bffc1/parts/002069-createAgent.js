async createAgent(e, t, n) {
          if (t.type !== "new") throw new Error("CloudAgentRepositoryService only supports new environments");
          const i = bFh(n.modelConfig ?? this.modelConfigService.getModelConfig("background-composer"), this.modelConfigService),
            r = n.usePrivateWorker ?? t.environment.usePrivateWorker,
            s = n.privateWorkspaceIdentifier ?? t.environment.privateWorkspaceIdentifier,
            o = XR_({
              environment: t,
              explicitOwnerFilter: n.privateWorkerOwnerFilter,
              dashboardUserId: this.reactiveStorageService.applicationUserPersistentStorage.dashboardUserId
            }),
            a = n.poolName ?? (r === !0 ? t.environment.selectedPoolName : void 0),
            c = {
              ...n,
              modelConfig: i,
              usePrivateWorker: r,
              privateWorkspaceIdentifier: s,
              privateWorkerOwnerFilter: o,
              poolName: a
            },
            {
              onCreated: l,
              richText: u
            } = c,
            h = n.context ? PI(n.context) : zS();
          let p, g;
          try {
            if (EYt(e, "create"), R8_(this.instantiationService)) throw new Wo("Debug simulated cloud agent creation failure", ps.Internal);
            p = A8_(t, n) ? OYh : await this._resolveCloudStartTarget(t, c.multiRepoOwnerUserId), g = v3o(p);
          } catch (X) {
            throw _3o(n) && (await this._restoreFirstMessageToEmptyStateDraft(n.draftId ?? sne, e, u, h, this._buildSubmitErrorDetails(X))), X;
          }
          const f = n.setupRun,
            v = gKh(n.composerId),
            b = zn(),
            y = f !== void 0,
            w = o3o({
              isEnvironmentSetupRun: y
            }),
            E = n.cloudAgentName?.trim() || (n.isProject === !0 ? n.projectName?.trim() || "New Project" : void 0),
            x = t.environment.logicalEnvironmentName?.trim() || t.environment.name.trim() || void 0,
            A = I6n({
              incoming: t.environment.logicalEnvironmentId
            }),
            M = x ?? n$e,
            D = new AbortController(),
            L = c.privateWorkspaceIdentifier ?? this._createBackgroundComposerEnvironmentReference(v, XU),
            O = this.agentProjectService.resolveOrCreate(L, c, M);
          this.agentProjectService.setMembership(v, O), this.agentProjectService.persistAll();
          const F = g.snapshotName,
            H = g.fullUrl,
            B = a3o({
              startTarget: p,
              environmentRepoUrls: t.environment.repoUrls,
              fallbackRepoUrl: H
            }),
            G = this._createOptimisticCloudAgent({
              bcId: v,
              name: HAh({
                requestedAgentName: E,
                prompt: n.promptPreview ?? e,
                richText: u,
                setupRunAgentName: f?.agentName
              }),
              repoUrl: p.kind === "privateWorkspace" || p.kind === "repoLessPool" || p.kind === "noRepoEnvironment" ? void 0 : H,
              repoUrls: p.kind === "privateWorkspace" || p.kind === "repoLessPool" || p.kind === "noRepoEnvironment" ? void 0 : t.environment.repoUrls,
              transportRepoUrls: B,
              environmentName: x,
              environmentPublicId: A,
              environmentRepoConfig: t.environment.logicalEnvironmentRepoConfig !== void 0 ? p.repoConfig : void 0,
              cloudTargetKey: t.environment.cloudTargetKey,
              usePrivateWorker: c.usePrivateWorker,
              poolName: c.usePrivateWorker === !0 ? c.poolName : void 0,
              selectedPrivateWorker: aM_(t.environment, c.usePrivateWorker),
              privateWorkspaceIdentifier: c.privateWorkspaceIdentifier,
              workspaceBinding: p.kind === "privateWorkspace" ? p.workspaceBinding : void 0,
              source: w,
              isProject: n.isProject,
              projectAppearance: n.projectAppearance,
              cloudProjectWorkerDraft: n.cloudProjectWorkerDraft,
              startedAsNewProject: n.startedAsNewProject
            }),
            j = hM_(v, e, u, i, b, h, {
              unifiedMode: c.unifiedMode,
              usePrivateWorker: c.usePrivateWorker,
              activeCustomMode: c.activeCustomMode,
              pendingExitedCustomMode: c.pendingExitedCustomMode,
              committedCustomMode: c.committedCustomMode,
              initialSubmitMetadata: c.initialSubmitMetadata,
              isProject: c.isProject,
              projectName: E,
              projectAppearance: c.projectAppearance,
              firstProjectOnboarding: c.firstProjectOnboarding
            });
          this._handleManager.getHandleIfLoaded(v) && (await this._handleManager.unloadComposer(v));
          const q = this._handleManager.pushComposer(j);
          if (!q) throw new Error("Optimistic cloud composer is already owned by another lifecycle");
          const z = this._registerOptimisticCloudAgentAndGetReference(G, q, D, c.privateWorkspaceIdentifier),
            Y = e.length > 0 || (u?.length ?? 0) > 0 || qzi(h) ? {
              text: e,
              richText: u,
              messageId: b,
              context: PI(h),
              ...xZ(n.initialSubmitMetadata?.simulatedMsgReason, n.initialSubmitMetadata?.simulatedMessageMetadata)
            } : void 0,
            Z = () => {
              this._maybeReportCloudRepoContextDetected(p, {
                isEnvironmentSetupRun: y
              }), this._createAgentReal(v, e, t, c, q, b, D, h, p).catch(() => {});
            };
          Y && (this._cloudAgentCacheService.savePendingKickoffPrompt(v, Y), n.restoreFirstMessageAfterCreated && (this._ensurePerAgent(v).restoreFirstMessageAfterCreated = n.restoreFirstMessageAfterCreated)), Z();
          try {
            l?.(z);
          } catch (X) {
            throw z.dispose(), X;
          }
          return z;
        }
        _maybeReportCloudRepoContextDetected(e, t) {
          try {
            if (t.isEnvironmentSetupRun) return;
            const n = e.repoUrls.length > 0 ? e.repoUrls : e.primaryRepoUrl ? [e.primaryRepoUrl] : [],
              i = new Set();
            for (const o of n) {
              const a = a0(o);
              a && i.add(a);
            }
            if (i.size === 0) return;
            const r = this.analyticsService.gitTelemetryAllowedInAnalytics(),
              s = i.size;
            for (const o of i) {
              if (this._reportedCloudRepoContextUrls.has(o)) continue;
              this._reportedCloudRepoContextUrls.add(o);
              const a = r ? ful(o) : void 0;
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
        async _resolveCloudStartTarget(e, t) {
          const n = e.environment,
            i = n.workspaceBinding,
            r = gB(n.repoUrls && n.repoUrls.length > 0 ? n.repoUrls : []);
          if (i !== void 0 || n.usePrivateWorker === !0 && n.privateWorkspaceIdentifier !== void 0 && r.length === 0 && n.selectedPrivateWorkerIsExtension === !0) {
            const O = i !== void 0 ? {
              id: i.id,
              displayName: i.displayName,
              privateWorkspaceIdentifier: n.privateWorkspaceIdentifier
            } : n.privateWorkspaceIdentifier !== void 0 ? {
              id: n.privateWorkspaceIdentifier.id,
              displayName: n.name?.trim() || n.privateWorkspaceIdentifier.id,
              privateWorkspaceIdentifier: n.privateWorkspaceIdentifier
            } : void 0;
            if (O !== void 0) return {
              kind: "privateWorkspace",
              workspaceBinding: O,
              primaryRepoUrl: "",
              repoUrls: [],
              repoConfig: void 0,
              environmentPublicId: void 0,
              environmentName: n.name?.trim() || O.displayName || void 0
            };
          }
          const o = b9n(n),
            a = n.usePrivateWorker === !0 && o !== void 0 && o !== "default" && i === void 0 && n.privateWorkspaceIdentifier === void 0;
          if (a && !UBn(n)) return {
            kind: "repoLessPool",
            poolName: o,
            primaryRepoUrl: "",
            repoUrls: [],
            repoConfig: void 0,
            environmentPublicId: void 0,
            environmentName: n.name?.trim() || o || void 0
          };
          if (a && n.anyRepoPool === !0) {
            const O = [n.id, ...(n.repoUrls ?? [])],
              F = n.startTargetSelection === "environment" && Uko(n.logicalEnvironmentId) ? n.logicalEnvironmentId.trim() : void 0;
            return {
              kind: "repoLessPool",
              poolName: o,
              primaryRepoUrl: "",
              repoUrls: gB(O),
              repoConfig: ZR_(Z1t(O)),
              environmentPublicId: F,
              environmentName: n.name?.trim() || o || void 0
            };
          }
          if (n.noRepoCloud === !0 && n.usePrivateWorker !== !0 && i === void 0 && !UBn(n)) {
            const O = n.logicalEnvironmentId?.trim();
            if (!O || /^\d+$/.test(O)) throw new Wo("Cannot start a no-repo cloud agent without a resolved no-repo environment.", ps.InvalidArgument);
            return {
              kind: "noRepoEnvironment",
              environmentPublicId: O,
              primaryRepoUrl: "",
              repoUrls: [],
              repoConfig: void 0,
              environmentName: void 0
            };
          }
          const c = n.logicalEnvironmentRepoConfig,
            l = n.repoUrls && n.repoUrls.length > 0 ? n.repoUrls : [n.id],
            u = gB(c?.repos.map(O => O.repoUrl) ?? []),
            h = u.length > 0 ? u : gB(l),
            p = Z1t(l),
            g = c?.repos[0]?.repoUrl ?? p[0] ?? l[0] ?? h[0] ?? n.id,
            f = iFh(p),
            v = c ?? f,
            b = n.logicalEnvironmentId?.trim(),
            y = b && !/^\d+$/.test(b) ? b : void 0;
          if (n.usePrivateWorker === !0) {
            const O = g,
              F = c ?? iFh(gB([O]));
            return {
              kind: "repository",
              primaryRepoUrl: O,
              repoUrls: h,
              repoConfig: F,
              environmentPublicId: y || void 0,
              environmentName: n.logicalEnvironmentName !== void 0 ? n.logicalEnvironmentName.trim() || void 0 : n.name.trim() || void 0
            };
          }
          if (y || !v || v.repos.length <= 1) return {
            kind: "repository",
            primaryRepoUrl: g,
            repoUrls: h,
            repoConfig: v,
            environmentPublicId: y || void 0,
            environmentName: n.logicalEnvironmentName !== void 0 ? n.logicalEnvironmentName.trim() || void 0 : n.name.trim() || void 0
          };
          const w = t ?? this.reactiveStorageService.applicationUserPersistentStorage.dashboardUserId;
          if (w === void 0 || w <= 0) throw new Error("CloudAgentRepository: cannot resolve multi-repo environment without a dashboard user id");
          const E = await this.aiService.backgroundComposerClient(),
            x = zn(),
            M = (await E.resolveOrCreateMultiRepoEnvironment(new Qqi({
              ownerId: {
                case: "userId",
                value: w
              },
              repoConfig: v,
              writeSource: pTe.DASHBOARD,
              reusePolicy: Bqi.ALLOW_TEAM_NAMED_FOR_PERSONAL
            }), {
              headers: od(x)
            })).environment,
            D = M?.repoConfig ?? v,
            L = gB(D.repos.map(O => O.repoUrl));
          return {
            kind: "repository",
            primaryRepoUrl: D.repos[0]?.repoUrl ?? L[0] ?? g,
            repoUrls: L.length > 0 ? L : h,
            repoConfig: D,
            environmentPublicId: M?.publicId || void 0,
            environmentName: M?.name.trim() || n.name.trim() || void 0
          };
        }
        _recordCloudAgentLifecycleOutcome(e) {
          const t = e.classification ?? (e.error !== void 0 ? RKt({
              error: e.error,
              errorDetail: e.error instanceof Wo ? sP(e.error) : void 0
            }) : {
              outcome: e.outcome,
              cancellationSource: "none",
              connectErrorCode: void 0,
              connectErrorCodeName: void 0,
              isUserInitiated: e.outcome === "user_abort"
            }),
            n = {
              operation: e.operation,
              phase: e.phase,
              outcome: t.outcome,
              cancellationSource: t.cancellationSource,
              isUserInitiated: String(t.isUserInitiated)
            };
          t.connectErrorCodeName !== void 0 && (n.connectErrorCode = t.connectErrorCodeName), t.errorDetailsCodeName !== void 0 && (n.errorDetailsCode = t.errorDetailsCodeName), t.productDenialReason !== void 0 && (n.productDenialReason = t.productDenialReason), t.scmProvider !== void 0 && (n.scmProvider = t.scmProvider), t.scmFailureReason !== void 0 && (n.scmFailureReason = t.scmFailureReason);
          for (const [a, c] of Object.entries(e.metricTags ?? {})) c !== void 0 && (n[a] = c);
          const i = XL_(e.operation);
          this.metricsService.increment({
            stat: i.count,
            tags: n
          }), e.durationMs !== void 0 && this.metricsService.distribution({
            stat: i.duration,
            value: e.durationMs,
            tags: n
          });
          const r = {
              operation: e.operation,
              phase: e.phase,
              outcome: t.outcome,
              bcId: e.bcId,
              requestId: e.requestId,
              responseBcId: e.responseBcId,
              durationMs: e.durationMs,
              ...FLo(e.error),
              cancellationSource: t.cancellationSource,
              connectErrorCode: t.connectErrorCode,
              connectErrorCodeName: t.connectErrorCodeName,
              errorDetailsCode: t.errorDetailsCode,
              errorDetailsCodeName: t.errorDetailsCodeName,
              productDenialReason: t.productDenialReason,
              scmProvider: t.scmProvider,
              scmFailureReason: t.scmFailureReason,
              isUserInitiated: t.isUserInitiated,
              ...(e.metadata ?? {})
            },
            s = ZL_(t.outcome),
            o = "CloudAgentRepository: cloud agent lifecycle outcome";
          s === "error" ? this.structuredLogService.error("cloud_agents", o, void 0, r) : s === "warn" && this.structuredLogService.warn("cloud_agents", o, r);
        }
        _recordCloudAgentFollowupSubmitOutcome(e) {
          this._recordCloudAgentLifecycleOutcome({
            operation: "followup_submit",
            outcome: e.outcome,
            bcId: e.bcId,
            requestId: e.requestId,
            durationMs: e.durationMs,
            phase: e.phase,
            error: e.error,
            classification: e.classification,
            metadata: {
              followupId: e.followupId,
              messageId: e.messageId,
              cloudAgentStatus: e.cloudAgentStatus,
              submitMode: e.submitMode,
              hasComposerHandle: e.hasComposerHandle,
              hasLoadedAgent: e.hasLoadedAgent,
              useRequestedModels: e.useRequestedModels
            },
            metricTags: {
              submitMode: e.submitMode,
              cloudAgentStatus: e.cloudAgentStatus === void 0 ? void 0 : String(e.cloudAgentStatus),
              useRequestedModels: String(e.useRequestedModels)
            }
          });
        }
        async _createAgentReal(e, t, n, i, r, s, o, a, c) {
          const {
              modelConfig: l,
              richText: u,
              images: h,
              documents: p,
              unifiedMode: g
            } = i,
            f = i.setupRun,
            v = f !== void 0,
            b = o3o({
              isEnvironmentSetupRun: v
            }),
            y = i.cloudAgentName?.trim() || (i.isProject === !0 ? i.projectName?.trim() || "New Project" : void 0),
            w = n.environment.logicalEnvironmentName?.trim() || n.environment.name.trim() || void 0,
            E = I6n({
              incoming: n.environment.logicalEnvironmentId
            }),
            x = zn(),
            A = Date.now();
          let M = e,
            D = "preflight",
            L,
            O,
            F = !1;
          const H = GBn(),
            G = b === Rc.GLASS ? Mjh(this.analyticsService, {
              bcId: e,
              turnNumber: 1,
              attemptType: "new_agent",
              ...(i.newRepositoryFlowId !== void 0 ? {
                creationKind: "new_repository",
                newRepositoryFlowId: i.newRepositoryFlowId
              } : {})
            }) : Oor;
          try {
            EYt(t, "create"), L = c ?? (await this._resolveCloudStartTarget(n, i.multiRepoOwnerUserId));
            const j = L.kind === "privateWorkspace" ? L.workspaceBinding : void 0,
              q = j !== void 0,
              z = L.kind === "repoLessPool",
              Y = q || z,
              Z = L.primaryRepoUrl,
              X = v3o(L);
            O = X.snapshotName;
            const K = X.fullUrl,
              Q = a3o({
                startTarget: L,
                environmentRepoUrls: n.environment.repoUrls,
                fallbackRepoUrl: K
              }),
              te = await this._buildSelectedContextForComposer(a, r.composerId, h ?? [], {
                messageText: t,
                disableIdeState: !0,
                diffTabGitAction: i.initialSubmitMetadata?.diffTabGitAction,
                documentFiles: p ?? [],
                activeCustomMode: i.activeCustomMode,
                trackSubmittedSlashSubjects: i.initialSubmitMetadata?.simulatedMsgReason === void 0,
                signal: o.signal,
                promptUploadCleanup: H
              }),
              ee = g3o(a, Be => this.getAgentHeader(Be)?.name.value),
              ne = xZ(i.initialSubmitMetadata?.simulatedMsgReason, i.initialSubmitMetadata?.simulatedMessageMetadata, {
                includeEmptyMetadata: !0,
                defaultToEmptyMetadata: !0
              }),
              oe = b3o(this.experimentService, cpe(g), i),
              ce = new o0({
                text: t,
                richText: u,
                messageId: s,
                selectedContext: te,
                customModeIntent: oe.customModeIntent,
                ...(ne ?? {})
              }),
              le = new Nv({
                text: t,
                richText: u ?? t,
                type: kr.HUMAN,
                pastChats: ee,
                pastChatsExplicitlySet: !0
              }),
              ue = {
                ...iKt(ce, g, {
                  modeOverride: oe.modeOverride
                }),
                conversationHistory: [le]
              },
              de = L.kind === "noRepoEnvironment" || z ? void 0 : aFh({
                repoUrl: Z,
                repoConfig: L.repoConfig,
                branchesByRepo: i.defaultBranchesByRepo,
                fallbackBranch: i.defaultBranch
              }),
              pe = i.autoBranch ?? !0,
              fe = z ? lFh({
                repoConfig: L.repoConfig,
                branchesByRepo: i.defaultBranchesByRepo,
                fallbackBranch: i.defaultBranch
              }) : cFh(L.repoConfig, i.defaultBranchesByRepo),
              me = nFh(n.environment.startTargetSelection),
              Ce = Y ? new z8e({
                ...(L.environmentPublicId ? {
                  environmentPublicId: L.environmentPublicId
                } : {}),
                ...(L.environmentName ? {
                  environmentName: L.environmentName
                } : {}),
                ...(L.repoConfig ? {
                  repoConfig: L.repoConfig
                } : {}),
                ...(fe.length > 0 ? {
                  startingRefs: fe
                } : {}),
                targetSelection: me
              }) : L.kind === "noRepoEnvironment" ? AKh(L, me) : new z8e({
                url: K,
                ...(de ? {
                  ref: de
                } : {}),
                ...(f !== void 0 ? {
                  environmentJsonOverride: f.environmentJsonOverride,
                  dontAllowReadingEnvironmentJsonFromDatabase: f.dontAllowReadingEnvironmentJsonFromDatabase
                } : {}),
                ...(L.environmentPublicId ? {
                  environmentPublicId: L.environmentPublicId
                } : {}),
                ...(L.environmentName ? {
                  environmentName: L.environmentName
                } : {}),
                ...(L.repoConfig ? {
                  repoConfig: L.repoConfig
                } : {}),
                ...(fe.length > 0 ? {
                  startingRefs: fe
                } : {}),
                targetSelection: me
              }),
              {
                requestedModels: ye,
                legacyModelDetails: ke
              } = await this._buildStartRequestModelFields(l),
              Re = L.kind === "repoLessPool" ? L.poolName : i.poolName,
              Ne = n.environment.selectedPrivateWorkerId?.trim() ? n.environment.selectedPrivateWorkerCanonicalName?.trim() : void 0,
              Ke = q ? i.privateWorkerLabels !== void 0 ? sDo({
                usePrivateWorker: i.usePrivateWorker,
                explicitLabels: i.privateWorkerLabels,
                repoUrl: Z,
                poolName: i.poolName
              }) : DYd({
                selectedMachineName: n.environment.selectedPrivateWorkerCanonicalName?.trim() ?? ""
              }) : sDo({
                usePrivateWorker: i.usePrivateWorker,
                explicitLabels: i.privateWorkerLabels,
                repoUrl: z ? void 0 : Z,
                poolName: Re,
                selectedMachineName: Ne,
                includeSharedAssignmentAllowedLabel: Ne !== void 0
              });
            if (F = i.usePrivateWorker === !0 && Ke.length > 0, q && F && i.privateWorkerOwnerFilter === void 0) throw new Error("CloudAgentRepository: cannot start a workspace-backed private worker without a dashboard user id");
            const qe = new K8e({
              bcId: e,
              snapshotNameOrId: O,
              devcontainerStartingPoint: Ce,
              snapshotWorkspaceRootPath: XU,
              returnImmediately: !0,
              repoUrl: K,
              source: b,
              autoBranch: pe,
              ...(de ? {
                baseBranch: de
              } : {}),
              ...ue,
              addInitialMessageToResponses: !0,
              enableSetupVmEnvironmentTool: v ? !0 : void 0,
              environmentSetupRunStartedMetadata: f?.runStartedMetadata,
              modelDetails: ke,
              requestedModels: ye,
              useExperimentalModelOptOut: l.useExperimentalModelOptOut === !0 ? !0 : void 0,
              repositoryInfo: {
                pathEncryptionKey: "",
                shouldSyncIndex: !1
              },
              labels: Ke.length > 0 ? Ke : void 0,
              privateWorkerOwnerFilter: i.privateWorkerOwnerFilter ? new lzi(i.privateWorkerOwnerFilter) : void 0,
              privateWorkspaceIdentifier: F ? oDo(i.privateWorkspaceIdentifier) : void 0,
              workspaceBinding: q ? dFh(j) : void 0,
              selectedPrivateWorkerId: i.usePrivateWorker === !0 ? n.environment.selectedPrivateWorkerId : void 0,
              usePrivateWorker: F ? !0 : void 0,
              forceCluster: $Kh(this.reactiveStorageService),
              teamId: this.cursorAuthenticationService?.getTeamId(),
              skills: [],
              name: y,
              projectDetails: i.isProject === !0 ? new Fwt({
                ...(y ? {
                  name: y
                } : {})
              }) : void 0,
              projectMetadata: i.isProject === !0 ? new xjt({
                appearance: i.projectAppearance ? new Ijt({
                  icon: i.projectAppearance.icon,
                  colorId: i.projectAppearance.colorId
                }) : void 0
              }) : void 0,
              newProjectSeededEmptyRoot: i.newProjectSeededEmptyRoot === !0 ? !0 : void 0,
              stagedProjectId: i.isProject === !0 ? i.stagedProjectId : void 0
            });
            D = "start_rpc", r.setData("cloudAgentStartPhase", "request-sent");
            const je = await this._startCloudAgent({
              request: qe,
              requestId: x,
              bcId: e,
              creationAbortController: o,
              lifecycleStartedAt: A,
              backgroundComposerSource: b,
              usePrivateWorkerForRequest: F,
              repoConfig: L.repoConfig ? "multi_repo" : "single_repo",
              cloudProjectWorkerDraft: i.cloudProjectWorkerDraft
            });
            H.disarm(), D = "client_setup", G.disarm(), M = je?.bcId ?? e, this._cloudAgentCacheService.migratePendingKickoffPrompt(e, M), M !== e && i.restoreFirstMessageAfterCreated && (this._ensurePerAgent(M).restoreFirstMessageAfterCreated = i.restoreFirstMessageAfterCreated, delete this._perAgentState(e)?.restoreFirstMessageAfterCreated);
            const it = this._cloudAgents?.find(Be => Be.bcId === e),
              Ge = this._buildCloudAgentFromStartResponse({
                composer: je,
                fallbackBcId: M,
                fallbackName: HAh({
                  requestedAgentName: y,
                  prompt: i.promptPreview ?? t,
                  richText: u,
                  setupRunAgentName: f?.agentName
                }),
                fallbackRepoUrl: Y ? "" : K,
                fallbackRepoUrls: L.repoUrls,
                fallbackTransportRepoUrls: Q,
                fallbackWorkspaceBinding: j,
                fallbackCloudTargetKey: n.environment.cloudTargetKey,
                fallbackUsePrivateWorker: it?.usePrivateWorker,
                fallbackPoolName: it?.poolName,
                fallbackSelectedPrivateWorker: it?.selectedPrivateWorker,
                fallbackEnvironmentName: it?.environmentName ?? w,
                fallbackEnvironmentPublicId: it?.environmentPublicId ?? E ?? (L.kind === "noRepoEnvironment" ? L.environmentPublicId : void 0),
                fallbackProjectAppearance: it?.projectAppearance,
                fallbackPrivateWorkspaceIdentifier: it?.privateWorkspaceIdentifier,
                fallbackSource: b,
                fallbackManagerAgentId: i.cloudProjectWorkerDraft?.managerAgentId,
                fallbackStartedAsNewProject: it?.startedAsNewProject
              });
            this._replaceCloudAgent(e, Ge);
            try {
              i.onCreateAccepted?.(M);
            } catch (Be) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: onCreateAccepted callback failed", {
                bcId: e,
                responseBcId: M,
                error: Be instanceof Error ? Be : void 0
              });
            }
            M !== e && (this.structuredLogService.warn("background_composer", "CloudAgentRepository: start response bcId mismatch", {
              requestId: x,
              requestedBcId: e,
              responseBcId: M
            }), this._backend.deleteStream(e)), this._backend.deleteStream(M);
            let Xe;
            try {
              Xe = await this._loadIntoExistingHandle(M, r);
            } catch (Be) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: client_setup attach failed after start accepted; keeping the cloud row", {
                bcId: e,
                responseBcId: M,
                error: Be instanceof Error ? Be : void 0
              });
            }
            Iar(r, oe.stateToCommit), this._markPendingCreationComplete(M);
            try {
              await this._flushPendingCreationQueueIfNeeded(M);
            } catch (Be) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to flush pending queue after creation", {
                agentId: M,
                error: Be instanceof Error ? Be : void 0
              });
            }
            Xe !== void 0 ? Xe.dispose() : this._recoverLoadedAgentStreamIfNeeded?.(M, "load_selected"), this._recordCloudAgentLifecycleOutcome?.({
              operation: "create",
              outcome: "success",
              bcId: e,
              requestId: x,
              responseBcId: M,
              durationMs: Date.now() - A,
              phase: D,
              metadata: {
                source: b,
                repoCount: L.repoUrls.length,
                usePrivateWorker: F
              },
              metricTags: {
                source: String(b),
                usePrivateWorker: String(F),
                repoConfig: L.repoConfig ? "multi_repo" : "single_repo"
              }
            });
            try {
              i.onCreateSucceeded?.(M);
            } catch (Be) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: onCreateSucceeded callback failed", {
                bcId: e,
                responseBcId: M,
                error: Be instanceof Error ? Be : void 0
              });
            }
          } catch (j) {
            const q = ne => i.restoreFirstMessageAfterCreated ? i.restoreFirstMessageAfterCreated({
                text: t,
                richText: u,
                context: a,
                errorDetails: ne
              }) : this._restoreFirstMessageToEmptyStateDraft(i.draftId ?? sne, t, u, a, ne),
              z = o.signal.aborted;
            o.abort(), this.unpinAgent(e), M !== e && this.unpinAgent(M), await H.abortAll();
            const Y = L === void 0 ? void 0 : L.repoConfig ? "multi_repo" : "single_repo";
            if (z) {
              D === "preflight" ? G.close("user_cancelled") : G.disarm();
              const ne = RKt({
                error: j,
                userInitiated: !0,
                signalAborted: !0
              });
              this._recordCloudAgentLifecycleOutcome?.({
                operation: "create",
                outcome: ne.outcome,
                bcId: e,
                requestId: x,
                responseBcId: M,
                durationMs: Date.now() - A,
                error: j,
                classification: ne,
                metadata: {
                  source: b,
                  repoCount: L?.repoUrls.length
                },
                metricTags: {
                  source: String(b),
                  usePrivateWorker: String(F),
                  repoConfig: Y
                },
                phase: D
              }), _3o(i) && (await q(void 0)), this._removeAgentsFromRepository([e, M]);
              try {
                i.onCreateCancelled?.(e, j);
              } catch (oe) {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: onCreateCancelled callback failed", {
                  bcId: e,
                  responseBcId: M,
                  error: oe instanceof Error ? oe : void 0
                });
              }
              return;
            }
            let Z = {
              bcId: e,
              requestId: x,
              repoUrl: O
            };
            const X = j instanceof Wo ? sP(j) : void 0;
            j instanceof Wo && (Z = {
              ...Z,
              connectErrorCode: j.code,
              connectErrorMessage: j.message,
              errorDetailError: X?.error,
              errorDetailTitle: X?.details?.title,
              errorDetailDetail: X?.details?.detail,
              rawMessage: j.rawMessage
            });
            const K = RKt({
                error: j,
                errorDetail: X,
                signalAborted: z
              }),
              Q = Pjh({
                error: j,
                errorDetail: X
              });
            if (Q !== void 0) G.close(Q.terminalReason, Q.errorType, hYt(j, K.connectErrorCodeName));else if (D === "preflight") {
              const ne = Nor(K.outcome) ?? "client_error";
              G.close(ne, ne === "client_error" ? "start_preflight_failed" : void 0, ne === "client_error" ? hYt(j, K.connectErrorCodeName) : void 0);
            } else D === "start_rpc" && Ajh(K.outcome) ? G.close(Nor(K.outcome) ?? "client_error", `start_rpc_${K.outcome}`, hYt(j, K.connectErrorCodeName)) : G.disarm();
            const te = l.selectedModels?.[0]?.modelId ?? l.modelName;
            this._recordCloudAgentLifecycleOutcome?.({
              operation: "create",
              outcome: K.outcome,
              bcId: e,
              requestId: x,
              responseBcId: M,
              durationMs: Date.now() - A,
              error: j,
              classification: K,
              phase: D,
              metadata: {
                source: b,
                repoCount: L?.repoUrls.length,
                repoUrl: O,
                requestedModelId: te
              },
              metricTags: {
                source: String(b),
                usePrivateWorker: String(F),
                repoConfig: Y
              }
            }), this.structuredLogService.warn("cloud_agents", "CloudAgentRepository: cloud agent create error classified", {
              bcId: e,
              requestId: x,
              responseBcId: M,
              operation: "create",
              phase: D,
              outcome: K.outcome,
              productDenialReason: K.productDenialReason,
              cancellationSource: K.cancellationSource,
              connectErrorCode: K.connectErrorCode,
              connectErrorCodeName: K.connectErrorCodeName,
              errorDetailsCode: K.errorDetailsCode,
              errorDetailsCodeName: K.errorDetailsCodeName,
              errorDetailsTitle: X?.details?.title,
              errorDetailsDetail: X?.details?.detail,
              requestedModelId: te,
              source: b,
              repoConfig: Y,
              usePrivateWorker: F,
              durationMs: Date.now() - A
            }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to create agent", j instanceof Error ? j : void 0, Z);
            const ee = this._buildSubmitErrorDetails(j, x);
            throw _3o(i) && (await q(ee)), this._removeAgentsFromRepository([e, M]), i.onCreateFailed?.(e, j, ee?.message?.trim() || void 0), j;
          }
        }
        _createOptimisticCloudAgent({
          bcId: e,
          name: t,
          repoUrl: n,
          repoUrls: i,
          transportRepoUrls: r,
          environmentName: s,
          environmentPublicId: o,
          environmentRepoConfig: a,
          cloudTargetKey: c,
          usePrivateWorker: l,
          poolName: u,
          selectedPrivateWorker: h,
          privateWorkspaceIdentifier: p,
          workspaceBinding: g,
          source: f,
          isProject: v,
          projectAppearance: b,
          cloudProjectWorkerDraft: y,
          startedAsNewProject: w
        }) {
          const E = i && i.length > 0 ? gB(i) : [];
          return {
            bcId: e,
            createdAt: Date.now(),
            workspaceRootPath: XU,
            name: t,
            repoUrl: n || void 0,
            repoUrls: E.length > 0 ? E : void 0,
            transportRepoUrls: r.length > 0 ? r : void 0,
            environmentName: s,
            environmentPublicId: o,
            ...(a !== void 0 ? {
              environmentRepoConfig: a
            } : {}),
            cloudTargetKey: c,
            usePrivateWorker: l,
            poolName: u,
            selectedPrivateWorker: h,
            privateWorkspaceIdentifier: g?.privateWorkspaceIdentifier ?? p,
            workspaceBinding: g,
            status: yo.CREATING,
            isArchived: !1,
            hasStartedVm: !1,
            isOwnedByDifferentTeamMember: !1,
            source: f,
            isProject: v,
            projectAppearance: b,
            startedAsNewProject: w === !0 ? !0 : void 0,
            managerAgentId: y?.managerAgentId,
            subagentParentId: y?.managerAgentId
          };
        }