constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F) {
    super(e, t, n), this.backgroundComposerService = i, this.backgroundComposerDataService = r, this.reactiveStorageService = s, this.composerModesService = o, this.prettyDialogService = a, this.composerUtilsService = c, this.gitContextService = l, this.cursorCredsService = u, this.cursorAuthenticationService = h, this.analyticsService = p, this.openerService = g, this.aiService = f, this.composerViewsService = v, this.composerChatService = b, this.composerPlanService = y, this.modelConfigService = w, this.notificationService = E, this.workspaceContextService = x, this.structuredLogService = A, this.instantiationService = M, this.composerMessageStorageService = D, this.experimentService = L, this.uiOverlayService = O, this._composerLogService = F, this.type = fs.BACKGROUND_COMPOSER, this.name = "Background Composer", this.priority = 100, this.schema = {}, this.isModal = !1, this.disposables = new We(), this._agentCompatService = this._register(this.instantiationService.createInstance(gpe, void 0)), [this.gitState, this.setGitStateInternal] = $t({
      ref: "",
      autoBranch: !0,
      continueRef: "",
      baseRef: void 0
    }), [this.remote, this.setRemoteInternal] = $t(void 0), [this.isBranchLoading, this.setIsBranchLoading] = $t(!1), [this.isRemoteLoading, this.setIsRemoteLoading] = $t(!1), [this.autoBranch, this.setAutoBranch] = $t(!0), [this.baseBranch, this.setBaseBranch] = $t(void 0), [this.isShowingArchived, this.setIsShowingArchived] = $t(!1), [this.hasGithubAccess, this.setHasGithubAccess] = $t(void 0), [this.handoffInProgress, this.setHandoffInProgress] = $t(!1), [this.handoffError, this.setHandoffError] = $t(void 0);
    const H = setTimeout(() => {
      this.setIsBranchLoading(!1), this.setIsRemoteLoading(!1);
    }, 1e4);
    this.initializeBackgroundComposerState().catch(B => {
      this._composerLogService.error("Failed to initialize background composer state:", B), this.setIsBranchLoading(!1), this.setIsRemoteLoading(!1);
    }).finally(() => {
      clearTimeout(H);
    }), this.disposables.add(this.gitContextService.onDidRunGitStatus(async () => {
      try {
        const B = await this.gitContextService.getCurrentBranch(),
          G = this.gitState();
        if (B && B !== G.continueRef) {
          const j = {
            ...G,
            continueRef: B
          };
          this.backgroundComposerDataService.workspacePersistentData.cachedStickyRef && (j.ref = B), this.setGitState(j);
        }
      } catch (B) {
        this._composerLogService.error("[Background Composer] Error updating branch on git status change:", B);
      }
    }));
  }
  setIsModal(e) {
    this.isModal = e;
  }
  get backgroundComposerState() {
    return {
      gitState: this.gitState,
      remote: this.remote,
      autoBranch: this.autoBranch,
      baseBranch: this.baseBranch,
      isBranchLoading: this.isBranchLoading,
      isRemoteLoading: this.isRemoteLoading,
      isShowingArchived: this.isShowingArchived,
      hasGithubAccess: this.hasGithubAccess,
      useLegacyFirecracker: this.useLegacyFirecracker,
      useAnyrunInFullLocal: this.useAnyrunInFullLocal,
      forcedCluster: this.forcedCluster,
      useDevAnyrun: this.useDevAnyrun,
      skipBuildCaches: this.skipBuildCaches,
      handoffInProgress: this.handoffInProgress,
      handoffError: this.handoffError,
      usePrivateWorker: this.usePrivateWorker
    };
  }
  get backgroundComposerSetters() {
    return {
      setGitState: this.setGitState.bind(this),
      setRemote: this.setRemote.bind(this),
      setAutoBranch: this.setAutoBranch.bind(this),
      setBaseBranch: this.setBaseBranch.bind(this),
      setIsBranchLoading: this.setIsBranchLoading.bind(this),
      setIsRemoteLoading: this.setIsRemoteLoading.bind(this),
      setHasGithubAccess: this.setHasGithubAccess.bind(this),
      setUseLegacyFirecracker: this.setUseLegacyFirecracker.bind(this),
      setUseAnyrunInFullLocal: this.setUseAnyrunInFullLocal.bind(this),
      setForcedCluster: this.setForcedCluster.bind(this),
      setUseDevAnyrun: this.setUseDevAnyrun.bind(this),
      setIsShowingArchived: this.setIsShowingArchived.bind(this),
      setSkipBuildCaches: this.setSkipBuildCaches.bind(this),
      setHandoffInProgress: this.setHandoffInProgress.bind(this),
      setHandoffError: this.setHandoffError.bind(this),
      setUsePrivateWorker: this.setUsePrivateWorker.bind(this)
    };
  }
  get backgroundComposerActions() {
    return {
      handleBackgroundComposerSubmit: this.handleBackgroundComposerSubmit.bind(this),
      initializeBackgroundComposerState: this.initializeBackgroundComposerState.bind(this),
      handoffLocalRunToCloud: this.handoffLocalRunToCloud.bind(this)
    };
  }
  setGitState(e) {
    this.setGitStateInternal(e), this.backgroundComposerDataService.setWorkspacePersistentData("cachedSelectedGitState", e);
  }
  setRemote(e) {
    this.setRemoteInternal(e), this.backgroundComposerDataService.setWorkspacePersistentData("cachedSelectedRemote", e);
  }
  get useLegacyFirecracker() {
    return He(() => this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.useLegacyFirecracker === !0);
  }
  setUseLegacyFirecracker(e) {
    this.reactiveStorageService.setApplicationUserPersistentStorage("backgroundComposerState", "useLegacyFirecracker", e);
  }
  get useAnyrunInFullLocal() {
    return He(() => this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.useAnyrunInFullLocal === !0);
  }
  setUseAnyrunInFullLocal(e) {
    this.reactiveStorageService.setApplicationUserPersistentStorage("backgroundComposerState", "useAnyrunInFullLocal", e);
  }
  get forcedCluster() {
    return He(() => this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.forcedCluster ?? "prod");
  }
  setForcedCluster(e) {
    this.reactiveStorageService.setApplicationUserPersistentStorage("backgroundComposerState", "forcedCluster", e);
  }
  get useDevAnyrun() {
    return He(() => this.forcedCluster() === "dev" ? "dev" : "prod");
  }
  setUseDevAnyrun(e) {
    this.reactiveStorageService.setApplicationUserPersistentStorage("backgroundComposerState", "forcedCluster", e ? "dev" : "prod");
  }
  get skipBuildCaches() {
    return He(() => this.backgroundComposerDataService.data.skipBuildCaches === !0);
  }
  setSkipBuildCaches(e) {
    this.backgroundComposerDataService.setData("skipBuildCaches", e);
  }
  get usePrivateWorker() {
    return He(() => this.backgroundComposerDataService.data.usePrivateWorker === !0);
  }
  setUsePrivateWorker(e) {
    this.backgroundComposerDataService.setData("usePrivateWorker", e);
  }
  async initializeBackgroundComposerState() {
    this.backgroundComposerDataService.workspacePersistentData.cachedSelectedRemote && this.setRemote(this.backgroundComposerDataService.workspacePersistentData.cachedSelectedRemote);
    try {
      if (await this.gitContextService.waitForGitContextProvider(), !(await this.backgroundComposerService.waitForSCMRepositories())) {
        this.setIsBranchLoading(!1), this.setIsRemoteLoading(!1);
        return;
      }
    } catch (i) {
      this.structuredLogService.error("background_composer", "Error waiting for Git context provider or SCM repositories", i instanceof Error ? i : void 0), this.setIsBranchLoading(!1), this.setIsRemoteLoading(!1);
      return;
    }
    const e = async () => {
        const i = this.backgroundComposerDataService.workspacePersistentData.cachedSelectedGitState,
          r = this.backgroundComposerDataService.workspacePersistentData.cachedStickyRef;
        this.setIsBranchLoading(!0);
        try {
          const [s, o] = await Promise.all([this.gitContextService.getDefaultBranch({
              withoutOrigin: !0
            }), this.gitContextService.getCurrentBranch()]),
            a = r === !1 ? i?.autoBranch ? i.ref : i?.baseRef : void 0,
            c = a || o || s || "main",
            l = i?.baseRef ?? s ?? void 0;
          this.setGitState({
            ref: c,
            continueRef: c,
            baseRef: l,
            autoBranch: !0
          });
        } catch (s) {
          this.structuredLogService.error("background_composer", "Error fetching branches", s instanceof Error ? s : void 0), this.setGitState({
            ref: "main",
            continueRef: "main",
            baseRef: void 0,
            autoBranch: !0
          });
        } finally {
          this.setIsBranchLoading(!1);
        }
      },
      t = async () => {
        const i = this.backgroundComposerDataService.workspacePersistentData.cachedSelectedRemote;
        if (!(i && this.remote() !== void 0)) {
          i || this.setIsRemoteLoading(!0);
          try {
            const {
              preferred: r
            } = this.backgroundComposerService.getAvailableRemotes();
            r ? this.setRemote(r) : this.structuredLogService.debug("background_composer", "No git remote found. This is expected if the workspace is not a git repository or has no remotes configured. Will keep polling for remotes.");
          } catch (r) {
            this.structuredLogService.error("background_composer", "Error initializing remote", r instanceof Error ? r : void 0);
          } finally {
            this.setIsRemoteLoading(!1);
          }
        }
      },
      n = async () => {
        try {
          const i = this.remote(),
            r = await this.backgroundComposerService.hasGithubAccess({
              poll: !1,
              selectedRemote: i
            });
          this.setHasGithubAccess(r);
        } catch (i) {
          this.structuredLogService.error("background_composer", "Error checking GitHub access", i instanceof Error ? i : void 0), this.setHasGithubAccess({
            hasAccess: !1,
            error: "Failed to check GitHub/GitLab access"
          });
        }
      };
    await Promise.all([e(), t(), n()]);
  }
  async ensureBranchPushedToRemote(e) {
    const t = e.autoBranch ? e.ref : e.baseRef;
    if (!t) return e;
    const n = this.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath;
    if (!n) return e;
    const i = "origin",
      r = zAt(t);
    if (!(await Wpm(this.gitContextService, {
      cwd: n,
      branchName: r,
      remoteName: i
    }))) return e.autoBranch ? {
      ...e,
      ref: r,
      continueRef: r
    } : {
      ...e,
      baseRef: r
    };
    if ((await this.prettyDialogService.openDialog({
      title: "Push local branch to remote",
      message: `The branch "${r}" is not on the remote repository. Push to remote before kicking off agent?`,
      primaryButton: {
        id: "push",
        label: "Push branch to remote"
      },
      cancelButton: {
        id: "cancel",
        label: "Cancel"
      },
      onAccept: async () => {
        try {
          this.prettyDialogService.updateDialog({
            primaryButton: {
              isLoading: !0
            }
          }), await this.gitContextService.pushBranch(n, r, i), await this.gitContextService.gitFetch({
            cwd: n
          });
        } catch (a) {
          this.prettyDialogService.updateDialog({
            primaryButton: {
              isLoading: !1
            }
          });
          const c = Wm(a);
          throw new Error(`Failed to push branch: ${c}`);
        }
      }
    })) === "push") return e.autoBranch ? {
      ...e,
      ref: r,
      continueRef: r
    } : {
      ...e,
      baseRef: r
    };
  }
  async ensureBranchPushedToRemoteForPlan(e) {
    const t = e.autoBranch ? e.ref : e.baseRef;
    if (!t) return e;
    const n = this.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath;
    if (!n) return e;
    const i = "origin",
      r = zAt(t);
    let s = !1;
    try {
      s = await Wpm(this.gitContextService, {
        cwd: n,
        branchName: r,
        remoteName: i
      });
    } catch (o) {
      return this.structuredLogService.warn("background_composer", "Failed to determine if branch is local-only for plan execution", {
        error: Wm(o)
      }), e;
    }
    if (!s) return e.autoBranch ? {
      ...e,
      ref: r,
      continueRef: r
    } : {
      ...e,
      baseRef: r
    };
    try {
      await this.gitContextService.pushBranch(n, r, i), await this.gitContextService.gitFetch({
        cwd: n
      });
    } catch (o) {
      const a = Wm(o);
      this.setErrorDetails({
        title: "Failed to push branch",
        message: `Could not push "${r}" to the remote. Please push the branch manually and retry.`,
        stackTrace: o instanceof Error ? o.stack : void 0,
        extraButtons: []
      }), this.notificationService.error(`Failed to push branch: ${a}`);
      return;
    }
    return e.autoBranch ? {
      ...e,
      ref: r,
      continueRef: r
    } : {
      ...e,
      baseRef: r
    };
  }
  async waitForSafeLocalStoppingPoint(e = 15e3, t = 300) {
    const n = Date.now();
    for (; Date.now() - n < e;) {
      const i = this.composerDataService.getComposerDataIfLoaded(this.composerId);
      if (!i || !(i.status === "generating" || (i.generatingBubbleIds?.length ?? 0) > 0)) return "idle";
      await new Promise(s => setTimeout(s, t));
    }
    return "timeout";
  }
  async appendCloudKickoffMessage(e, t) {
    const n = t.trim(),
      i = this.composerDataService.getLoadedConversation(e);
    for (let s = i.length - 1; s >= 0; s -= 1) {
      const o = i[s];
      if (o.type === kr.HUMAN && o.isSimulatedMsg === !0 && (o.text?.trim() === n || o.richText?.trim() === n) && o.bubbleId) return o.bubbleId;
    }
    const r = {
      ...Ef(),
      type: kr.HUMAN,
      text: t,
      richText: t,
      isSimulatedMsg: !0,
      bubbleId: zn()
    };
    return await this.composerDataService.appendComposerBubbles(e, [r]), r.bubbleId;
  }
  async handoffLocalRunToCloud(e = "manual") {
    if (!this.handoffInProgress()) {
      this.setHandoffInProgress(!0);
      try {
        const t = this.composerDataService.getComposerDataIfLoaded(this.composerId);
        if (!t) {
          this.setHandoffError("Composer not found.");
          return;
        }
        if (WG(t)) {
          this.setHandoffError(void 0);
          return;
        }
        const n = (await this.composerDataService.getComposerHandleById(this.composerId)) ?? void 0;
        if (!n) {
          this.setHandoffError("Unable to load conversation.");
          return;
        }
        if (!this.remote()) {
          const f = "Select a repository before sending to the cloud.";
          this.setHandoffError(f), this.notificationService.warn(f);
          return;
        }
        this.setHandoffError(void 0), this.structuredLogService.info("composer", "Starting cloud handoff", {
          composerId: this.composerId,
          reason: e
        }), (await this.waitForSafeLocalStoppingPoint()) === "timeout" && (await this.composerChatService.abortChatAndWaitForFinish(n));
        const s = this.gitState(),
          o = await this.ensureBranchPushedToRemote(s);
        if (!o) return;
        this.setGitStateInternal(o);
        const a = (() => {
            switch (e) {
              case "auto_testing":
                return "Continue executing this agent in the cloud. Use browser automation and/or environment automation to validate this change and report the results.";
              case "auto_timeout":
              case "auto_bad_connection":
              case "manual":
                return "Continue executing this agent in the cloud.";
              default:
                return e;
            }
          })(),
          c = await this.appendCloudKickoffMessage(n, a);
        let l,
          u,
          h = t.agentSessionId;
        try {
          const f = await this._agentCompatService?.getConversationStateForCloudTransfer(this.composerId);
          if (f && f.conversationStateStructure.turns.length > 0) {
            l = f.conversationStateStructure, u = [];
            for (const [v, b] of f.blobs) {
              const y = v.match(/.{1,2}/g)?.map(E => parseInt(E, 16)) ?? [],
                w = new Uint8Array(y);
              u.push(new _8({
                id: w,
                value: new Uint8Array(b)
              }));
            }
            h || (h = t.agentSessionId ?? zn(), this.composerDataService.updateComposerData(this.getComposerHandle(), {
              agentSessionId: h
            }));
          }
        } catch (f) {
          throw this.structuredLogService.warn("composer", "Failed to collect conversation state for cloud handoff", f instanceof Error ? f : void 0), f;
        }
        const p = s8S({
          composerModelConfig: n.data.modelConfig,
          fallbackComposerModelConfig: this.modelConfigService.getModelConfig("composer")
        });
        this.modelConfigService.setModelConfig("background-composer", p);
        const g = await this.handleBackgroundComposerSubmit(n, {
          fromFgInfo: {
            composerId: this.composerId,
            bubbleId: c
          },
          conversationState: l,
          preFetchedBlobs: u,
          agentSessionId: h
        });
        if (g?.bcId) this.setHandoffError(void 0), this.composerChatService.startBackgroundAgentAttachment({
          bcId: g.bcId,
          composerId: this.composerId,
          shouldSetRunningStatus: !0
        });else {
          const f = this.getErrorDetails(),
            v = (() => {
              const b = f?.title,
                y = f?.message;
              return b && y ? `${b}: ${y}` : b || y || "Cloud transfer was cancelled or blocked.";
            })();
          this.structuredLogService.warn("composer", "Cloud handoff did not start", {
            composerId: this.composerId,
            reason: e,
            hasErrorDetails: f !== void 0
          }), f || this.setErrorDetails({
            title: "Failed to start Cloud Agent",
            message: v,
            extraButtons: []
          }), this.setHandoffError(v), this.notificationService.warn(v);
        }
      } catch (t) {
        const n = Wm(t) ?? "Failed to switch to cloud agent.";
        this.getErrorDetails() || this.setErrorDetails({
          title: "Failed to switch to Cloud Agent",
          message: n,
          stackTrace: t instanceof Error ? t.stack : void 0,
          extraButtons: []
        }), this.setHandoffError(n), this.notificationService.error(n);
      } finally {
        this.setHandoffInProgress(!1);
      }
    }
  }
  async handleBackgroundComposerSubmit(e, t) {
    if (this.cursorAuthenticationService.granularPrivacyModeRawEnum() === bl.NO_STORAGE) {
      this.setErrorDetails({
        title: "Cloud Agent requires code storage",
        message: "Cloud Agent needs to store your code to function properly. You can enable storage while maintaining privacy.",
        stackTrace: void 0,
        skipRecoveryButtons: !0,
        extraButtons: [{
          id: "learn-more",
          label: "Learn More",
          callback: () => {
            this.openerService.open("https://cursor.com/docs/cloud-agent#how-to-use", {
              openExternal: !0
            });
          },
          variant: "text",
          isLoading: !1
        }, {
          id: "disable-privacy",
          label: "Disable Privacy Mode",
          callback: async () => {
            await this.cursorAuthenticationService.updateUserPrivacyMode({
              privacyMode: bl.USAGE_CODEBASE_TRAINING_ALLOWED,
              requestId: zn()
            }), this.clearErrorDetails(), this.handleBackgroundComposerSubmit(e, t);
          },
          variant: "secondary",
          isLoading: !1
        }, {
          id: "enable-storage",
          label: "Enable Storage",
          callback: async () => {
            await this.cursorAuthenticationService.updateUserPrivacyMode({
              privacyMode: bl.NO_TRAINING,
              requestId: zn()
            }), this.clearErrorDetails(), this.handleBackgroundComposerSubmit(e, t);
          },
          variant: "primary",
          isLoading: !1
        }]
      });
      return;
    }
    if (!(await this.doBackgroundAgentGitReadinessCheck())) return;
    const r = this.remote();
    if (!r) {
      this._composerLogService.error("No remote found");
      return;
    }
    await this.backgroundComposerService.maybeShowBackgroundComposerDisclaimer();
    const s = this.cursorAuthenticationService.membershipType(),
      o = this.cursorAuthenticationService.subscriptionStatus();
    if (s === Ji.FREE_TRIAL || s === Ji.FREE || o === "trialing" && s === Ji.PRO || o === "trialing" && s === Ji.PRO_PLUS) {
      const f = s === Ji.FREE_TRIAL ? "pro" : s === Ji.PRO_PLUS ? "pro_plus" : "pro",
        v = f === "pro_plus" ? "Pro+" : "Pro";
      this.setErrorDetails({
        title: "Upgrade to use Cloud Agents",
        message: `Upgrade to ${v} to use Cloud Agents.`,
        requestId: "",
        stackTrace: "",
        skipRecoveryButtons: !0,
        extraButtons: [{
          label: `Upgrade to ${v}`,
          callback: async () => {
            await this.openerService.open(this.cursorCredsService.upgradeToPlanOrGetUrl(f), {
              openExternal: !0
            });
          },
          variant: "primary",
          id: "upgrade-to-plan"
        }]
      }), e.setData("status", "none");
      return;
    }
    e.setData("status", "generating");
    const l = this.hasGithubAccess() ?? (await (async () => {
        const f = this.remote(),
          v = await this.backgroundComposerService.hasGithubAccess({
            poll: !1,
            selectedRemote: f
          });
        return this.setHasGithubAccess(v), v;
      })()),
      u = !l.hasAccess && this.usePrivateWorker() && this.experimentService.checkFeatureGate("skip_github_app_for_private_worker", {
        disableExposureLog: !1
      }),
      h = !l.hasAccess && !u,
      p = async () => (this.currentSubmissionPromise && (await this.currentSubmissionPromise), this.currentSubmissionPromise = g().finally(() => {
        this.currentSubmissionPromise = void 0;
      }), await this.currentSubmissionPromise),
      g = async () => {
        t.onAfterGitValidation && t.onAfterGitValidation();
        const f = e.data.conversationMap[t.fromFgInfo.bubbleId],
          v = await this.aiService.getMultipleModelDetails({
            specificModelField: "background-composer"
          }),
          b = this.modelConfigService.getSelectedModels("background-composer"),
          y = Math.max(1, v.length);
        let w = t.preGeneratedBcIds ? t.preGeneratedBcIds.slice(0, y) : [];
        for (; w.length < y;) w.push(`bc-${zn()}`);
        const E = w[0],
          x = e.data.createdFromBackgroundAgent,
          A = !WG(e.data);
        if (A) {
          const G = t.fromFgInfo.bubbleId;
          e.setData("createdFromBackgroundAgent", {
            bcId: E,
            importedWithSummary: !1,
            shouldStreamMessages: !0,
            kickoffMessageId: G
          }), e.setData("createdAt", Date.now());
        }
        const M = w.slice(1),
          D = await this.makeSubComposersBeforeCreation(f, v, this.composerId, e.data.name || sNe, M);
        if (D.length > 0) {
          const G = v[0],
            j = G?.modelName,
            q = this.getComposerHandle();
          this.composerDataService.updateComposerDataSetStore(q, z => {
            if (z("subComposerIds", D.map(Y => Y.composerId)), z("isBestOfNParent", !0), j) {
              const Y = t.fromFgInfo.bubbleId;
              z("conversationMap", Y, "modelInfo", {
                modelName: j
              });
            }
          }), j && this.modelConfigService.setModelConfigForComposer(q, {
            modelName: j,
            maxMode: G.maxMode ?? !1
          });
        }
        const L = () => {
          if (e.setData("status", "none"), e.setData("pendingBackgroundAgent", !1), A && e.setData("createdFromBackgroundAgent", x), D.length > 0) {
            this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), G => {
              G("subComposerIds", []), G("isBestOfNParent", !1);
            });
            for (const G of D) this.composerDataService.unlistComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(G.composerId);
          }
        };
        let O, F, H;
        try {
          const G = await this._agentCompatService?.getConversationStateForCloudTransfer(this.composerId);
          if (G && G.conversationStateStructure.turns.length > 0) {
            O = G.conversationStateStructure, F = [];
            for (const [j, q] of G.blobs) {
              const z = j.match(/.{1,2}/g)?.map(Z => parseInt(Z, 16)) ?? [],
                Y = new Uint8Array(z);
              F.push(new _8({
                id: Y,
                value: new Uint8Array(q)
              }));
            }
            H = e.data.agentSessionId ?? zn(), e.data.agentSessionId || e.setData("agentSessionId", H);
          }
        } catch (G) {
          this.structuredLogService.warn("composer", "Failed to extract NAL state for cloud transfer", {
            error: G
          });
          try {
            this.setErrorDetails({
              title: "Failed to collect conversation history",
              message: Wm(G),
              stackTrace: G instanceof Error ? G.stack : void 0,
              extraButtons: []
            });
          } catch (j) {
            this.structuredLogService.warn("composer", "Failed to display conversation history error", {
              error: j
            });
          } finally {
            L();
          }
          throw G;
        }
        let B;
        try {
          B = await this.backgroundComposerService.startNewBackgroundComposer({
            composerDataHandle: e,
            gitState: this.gitState(),
            remote: r,
            useAnyrunInFullLocal: this.useAnyrunInFullLocal(),
            useLegacyFirecracker: this.useLegacyFirecracker(),
            forcedCluster: this.forcedCluster(),
            shouldUpdateComposerDataWithBcId: !0,
            conversationActionOverride: t.conversationActionOverride,
            conversationState: O,
            preFetchedBlobs: F,
            agentSessionId: H,
            name: e.data.name,
            selectedModels: b,
            usePrivateWorker: this.usePrivateWorker(),
            onError: (G, {
              bcId: j,
              requestId: q,
              didRequestGoThrough: z
            }) => {
              let Y,
                Z,
                X = !1,
                K,
                Q;
              if (G instanceof Wo) {
                const ne = sP(G);
                ne && (K = ne, Y = ne.details?.title, Z = ne.details?.detail, X = ne.error === uo.USAGE_PRICING_REQUIRED_CHANGEABLE || ne.error === uo.PRO_USER_ONLY, ne.details?.buttons && ne.details.buttons.length > 0 && (Q = ne.details.buttons.map(oe => ({
                  label: oe.label || "Action",
                  callback: () => {
                    if (oe.action?.case === "upgrade") a5o({
                      cursorAuthService: this.cursorAuthenticationService,
                      uiOverlayService: this.uiOverlayService,
                      openerService: this.openerService,
                      cursorCredsService: this.cursorCredsService,
                      notificationService: this.notificationService
                    }, oe.action.value, () => this.clearErrorDetails())();else if (oe.action?.case === "url") {
                      const le = oe.action.value;
                      this.openerService.open(le.url || "", {
                        openExternal: !0
                      });
                    }
                  },
                  variant: "primary",
                  id: `button-${oe.label?.toLowerCase().replace(/\s+/g, "-")}`
                }))));
              } else try {
                const ne = new Mb().fromJson(G.details?.[0]?.debug);
                Y = ne.details?.title, Z = ne.details?.detail, X = ne.error === uo.USAGE_PRICING_REQUIRED_CHANGEABLE || ne.error === uo.PRO_USER_ONLY;
              } catch {}
              const te = Q ?? [...(X ? [{
                  label: "Open Settings",
                  callback: () => {
                    const oe = `${this.cursorCredsService.getSettingsUrl()}?tab=billing`;
                    this.openerService.open(oe, {
                      openExternal: !0
                    });
                  },
                  variant: "secondary",
                  id: "open-settings"
                }] : [])],
                ee = G instanceof Wo ? G.code : void 0;
              K ? (X && K.details && (K.details.showRequestId = !1), this.setErrorDetails({
                requestId: q ?? "",
                stackTrace: G.stack,
                extraButtons: te,
                error: K,
                connectCode: ee,
                skipRecoveryButtons: X
              })) : this.setErrorDetails({
                title: Y ?? "Something went wrong starting the Cloud Agent",
                requestId: q ?? "",
                message: Z ?? G.message,
                stackTrace: G.stack,
                extraButtons: te,
                connectCode: ee,
                skipRecoveryButtons: X
              });
            },
            multipleModelDetails: v,
            preGeneratedBcIds: w,
            ...t
          });
        } catch (G) {
          throw L(), G;
        }
        if (B && O !== void 0) {
          const G = F?.length,
            j = O.turns.length;
          try {
            this.analyticsService.trackEvent("composer.send_to_cloud.completed", {
              composerId: t.fromFgInfo.composerId,
              bcId: B.bcId,
              blobCount: G,
              turnCount: j
            });
          } catch (q) {
            this.structuredLogService.warn("composer", "Failed to track composer.send_to_cloud.completed", {
              composerId: t.fromFgInfo.composerId,
              bcId: B.bcId,
              error: Wm(q)
            });
          }
        }
        return B || L(), B;
      };
    if (h) {
      const f = l;
      let v,
        b,
        y,
        w,
        E = !1;
      switch (f.errorType) {
        case Ftt.NO_AUTH_TOKEN:
          v = "Cloud Agents require access to your GitHub/GitLab account", b = f.error || "Please connect your GitHub/GitLab account to continue.", y = "Connect GitHub/GitLab", E = !0, w = async () => {
            const A = this.remote();
            await this.backgroundComposerService.openGithubConnectUrl(A);
          };
          break;
        case Ftt.APP_NOT_INSTALLED:
          v = "Cursor app needs to be installed", b = f.error || "The Cursor app needs to be installed on your repository to use Cloud Agents.", y = "Install App", w = async () => {
            if (f.githubRedirectUrl) this.openerService.open(f.githubRedirectUrl, {
              fromUserGesture: !0
            });else {
              const A = this.remote();
              this.backgroundComposerService.openGithubConnectUrl(A);
            }
          };
          break;
        case Ftt.USER_NO_ACCESS:
          v = "Repository access required", b = f.error || "You don't have write access to this repository. Ask a repository admin to grant you write permissions.", y = "Set Up", w = async () => {
            if (f.githubRedirectUrl) this.openerService.open(f.githubRedirectUrl, {
              fromUserGesture: !0
            });else {
              const A = this.remote();
              this.backgroundComposerService.openGithubConnectUrl(A);
            }
            E = !0;
          };
          break;
        case Ftt.PUBLIC_REPO:
          v = "Cloud Agents are not supported for public repositories", b = f.error || "Cloud Agents are not supported for public repositories for which you are not a collaborator.", y = "Fork Public Repo", w = async () => {
            if (f.githubRedirectUrl) this.openerService.open(f.githubRedirectUrl, {
              fromUserGesture: !0
            });else {
              const A = this.remote();
              this.backgroundComposerService.openGithubConnectUrl(A);
            }
          };
          break;
        case Ftt.APP_INSUFFICIENT_PERMS:
          v = "Additional permissions needed", b = f.error || "The Cursor app is installed but needs additional permissions for this repository.", y = "Fix Permissions", w = async () => {
            if (f.githubRedirectUrl) this.openerService.open(f.githubRedirectUrl, {
              fromUserGesture: !0
            });else {
              const A = this.remote();
              this.backgroundComposerService.openGithubConnectUrl(A);
            }
          };
          break;
        default:
          v = "GitHub/GitLab access required", b = f.error || "Unable to verify GitHub/GitLab access. Please ensure your GitHub/GitLab account is connected and try again.", y = "Set Up", E = !0, w = async () => {
            const A = this.remote();
            await this.backgroundComposerService.openGithubConnectUrl(A);
          };
          break;
      }
      const x = {
        title: v,
        requestId: "",
        message: b,
        stackTrace: void 0,
        skipRecoveryButtons: !0,
        extraButtons: [{
          id: "primary-action",
          label: y,
          callback: async () => {
            this.updateErrorDetailsButtonState("primary-action", {
              label: y,
              isLoading: !0,
              callback: () => {}
            });
            try {
              if (await w(), E) {
                if ((await this.backgroundComposerService.hasGithubAccess({
                  poll: !0,
                  retries: 60,
                  maxDelayMs: 3e5
                })).hasAccess) {
                  this.setHasGithubAccess({
                    hasAccess: !0
                  }), this.clearErrorDetails();
                  const M = await p(),
                    D = await this.composerDataService.getComposerHandleById(this.composerId),
                    L = t.fromFgInfo.bubbleId;
                  D && this._handleSuccessfulSubmission(M, D, L, void 0);
                } else this.updateErrorDetailsButtonState("primary-action", {
                  label: y,
                  isLoading: !1,
                  callback: async () => {
                    this.updateErrorDetailsButtonState("primary-action", {
                      label: `${y}...`,
                      isLoading: !0,
                      callback: () => {}
                    }), await w();
                  }
                });
              } else {
                this.clearErrorDetails();
                const A = await p(),
                  M = await this.composerDataService.getComposerHandleById(this.composerId),
                  D = t.fromFgInfo.bubbleId;
                M && this._handleSuccessfulSubmission(A, M, D, void 0);
              }
            } catch {
              this.updateErrorDetailsButtonState("primary-action", {
                label: y,
                isLoading: !1,
                callback: async () => {
                  this.updateErrorDetailsButtonState("primary-action", {
                    label: `${y}...`,
                    isLoading: !0,
                    callback: () => {}
                  }), await w();
                }
              });
            }
          },
          variant: "primary"
        }, {
          id: "refresh-status",
          label: "Refresh Status",
          variant: "secondary",
          callback: async () => {
            if (this.updateErrorDetailsButtonState("refresh-status", {
              label: "Refreshing...",
              isLoading: !0
            }), (await this.backgroundComposerService.hasGithubAccess({
              poll: !1,
              skipCache: !0
            })).hasAccess) {
              this.notificationService.info("GitHub/GitLab access refresh succeeded"), this.setHasGithubAccess({
                hasAccess: !0
              }), this.clearErrorDetails();
              const M = await p(),
                D = await this.composerDataService.getComposerHandleById(this.composerId),
                L = t.fromFgInfo.bubbleId;
              D && this._handleSuccessfulSubmission(M, D, L, void 0);
            } else this.notificationService.info("GitHub/GitLab access refresh failed"), this.updateErrorDetailsButtonState("refresh-status", {
              label: "Refresh Status",
              isLoading: !1
            });
          }
        }]
      };
      this.setErrorDetails(x), e.setData("status", "none");
      return;
    }
    return await p();
  }