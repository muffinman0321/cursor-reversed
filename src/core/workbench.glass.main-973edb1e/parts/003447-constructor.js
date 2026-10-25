constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M) {
    super(t, e, n), this.backgroundComposerService = i, this.backgroundComposerDataService = r, this.reactiveStorageService = s, this.composerModesService = o, this.prettyDialogService = a, this.composerUtilsService = l, this.gitContextService = c, this.cursorCredsService = u, this.cursorAuthenticationService = d, this.analyticsService = h, this.openerService = p, this.aiService = f, this.composerViewsService = g, this.composerChatService = _, this.composerPlanService = b, this.modelConfigService = y, this.notificationService = S, this.workspaceContextService = k, this.structuredLogService = w, this.instantiationService = T, this.composerMessageStorageService = I, this.experimentService = A, this.uiOverlayService = P, this._composerLogService = M, this.type = lo.BACKGROUND_COMPOSER, this.name = "Background Composer", this.priority = 100, this.schema = {}, this.isModal = !1, this.disposables = new Pt(), this._agentCompatService = this._register(this.instantiationService.createInstance(Kbe, void 0)), [this.gitState, this.setGitStateInternal] = Yt({
      ref: "",
      autoBranch: !0,
      continueRef: "",
      baseRef: void 0
    }), [this.remote, this.setRemoteInternal] = Yt(void 0), [this.isBranchLoading, this.setIsBranchLoading] = Yt(!1), [this.isRemoteLoading, this.setIsRemoteLoading] = Yt(!1), [this.autoBranch, this.setAutoBranch] = Yt(!0), [this.baseBranch, this.setBaseBranch] = Yt(void 0), [this.isShowingArchived, this.setIsShowingArchived] = Yt(!1), [this.hasGithubAccess, this.setHasGithubAccess] = Yt(void 0), [this.handoffInProgress, this.setHandoffInProgress] = Yt(!1), [this.handoffError, this.setHandoffError] = Yt(void 0);
    const N = setTimeout(() => {
      this.setIsBranchLoading(!1), this.setIsRemoteLoading(!1);
    }, 1e4);
    this.initializeBackgroundComposerState().catch(O => {
      this._composerLogService.error("Failed to initialize background composer state:", O), this.setIsBranchLoading(!1), this.setIsRemoteLoading(!1);
    }).finally(() => {
      clearTimeout(N);
    }), this.disposables.add(this.gitContextService.onDidRunGitStatus(async () => {
      try {
        const O = await this.gitContextService.getCurrentBranch(),
          U = this.gitState();
        if (O && O !== U.continueRef) {
          const j = {
            ...U,
            continueRef: O
          };
          this.backgroundComposerDataService.workspacePersistentData.cachedStickyRef && (j.ref = O), this.setGitState(j);
        }
      } catch (O) {
        this._composerLogService.error("[Background Composer] Error updating branch on git status change:", O);
      }
    }));
  }
  setIsModal(t) {
    this.isModal = t;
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
  setGitState(t) {
    this.setGitStateInternal(t), this.backgroundComposerDataService.setWorkspacePersistentData("cachedSelectedGitState", t);
  }
  setRemote(t) {
    this.setRemoteInternal(t), this.backgroundComposerDataService.setWorkspacePersistentData("cachedSelectedRemote", t);
  }
  get useLegacyFirecracker() {
    return vt(() => this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.useLegacyFirecracker === !0);
  }
  setUseLegacyFirecracker(t) {
    this.reactiveStorageService.setApplicationUserPersistentStorage("backgroundComposerState", "useLegacyFirecracker", t);
  }
  get useAnyrunInFullLocal() {
    return vt(() => this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.useAnyrunInFullLocal === !0);
  }
  setUseAnyrunInFullLocal(t) {
    this.reactiveStorageService.setApplicationUserPersistentStorage("backgroundComposerState", "useAnyrunInFullLocal", t);
  }
  get forcedCluster() {
    return vt(() => this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.forcedCluster ?? "prod");
  }
  setForcedCluster(t) {
    this.reactiveStorageService.setApplicationUserPersistentStorage("backgroundComposerState", "forcedCluster", t);
  }
  get useDevAnyrun() {
    return vt(() => this.forcedCluster() === "dev" ? "dev" : "prod");
  }
  setUseDevAnyrun(t) {
    this.reactiveStorageService.setApplicationUserPersistentStorage("backgroundComposerState", "forcedCluster", t ? "dev" : "prod");
  }
  get skipBuildCaches() {
    return vt(() => this.backgroundComposerDataService.data.skipBuildCaches === !0);
  }
  setSkipBuildCaches(t) {
    this.backgroundComposerDataService.setData("skipBuildCaches", t);
  }
  get usePrivateWorker() {
    return vt(() => this.backgroundComposerDataService.data.usePrivateWorker === !0);
  }
  setUsePrivateWorker(t) {
    this.backgroundComposerDataService.setData("usePrivateWorker", t);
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
    const t = async () => {
        const i = this.backgroundComposerDataService.workspacePersistentData.cachedSelectedGitState,
          r = this.backgroundComposerDataService.workspacePersistentData.cachedStickyRef;
        this.setIsBranchLoading(!0);
        try {
          const [s, o] = await Promise.all([this.gitContextService.getDefaultBranch({
              withoutOrigin: !0
            }), this.gitContextService.getCurrentBranch()]),
            a = r === !1 ? i?.autoBranch ? i.ref : i?.baseRef : void 0,
            l = a || o || s || "main",
            c = i?.baseRef ?? s ?? void 0;
          this.setGitState({
            ref: l,
            continueRef: l,
            baseRef: c,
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
      e = async () => {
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
    await Promise.all([t(), e(), n()]);
  }
  async ensureBranchPushedToRemote(t) {
    const e = t.autoBranch ? t.ref : t.baseRef;
    if (!e) return t;
    const n = this.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath;
    if (!n) return t;
    const i = "origin",
      r = RJt(e);
    if (!(await dyv(this.gitContextService, {
      cwd: n,
      branchName: r,
      remoteName: i
    }))) return t.autoBranch ? {
      ...t,
      ref: r,
      continueRef: r
    } : {
      ...t,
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
          const l = sg(a);
          throw new Error(`Failed to push branch: ${l}`);
        }
      }
    })) === "push") return t.autoBranch ? {
      ...t,
      ref: r,
      continueRef: r
    } : {
      ...t,
      baseRef: r
    };
  }
  async ensureBranchPushedToRemoteForPlan(t) {
    const e = t.autoBranch ? t.ref : t.baseRef;
    if (!e) return t;
    const n = this.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath;
    if (!n) return t;
    const i = "origin",
      r = RJt(e);
    let s = !1;
    try {
      s = await dyv(this.gitContextService, {
        cwd: n,
        branchName: r,
        remoteName: i
      });
    } catch (o) {
      return this.structuredLogService.warn("background_composer", "Failed to determine if branch is local-only for plan execution", {
        error: sg(o)
      }), t;
    }
    if (!s) return t.autoBranch ? {
      ...t,
      ref: r,
      continueRef: r
    } : {
      ...t,
      baseRef: r
    };
    try {
      await this.gitContextService.pushBranch(n, r, i), await this.gitContextService.gitFetch({
        cwd: n
      });
    } catch (o) {
      const a = sg(o);
      this.setErrorDetails({
        title: "Failed to push branch",
        message: `Could not push "${r}" to the remote. Please push the branch manually and retry.`,
        stackTrace: o instanceof Error ? o.stack : void 0,
        extraButtons: []
      }), this.notificationService.error(`Failed to push branch: ${a}`);
      return;
    }
    return t.autoBranch ? {
      ...t,
      ref: r,
      continueRef: r
    } : {
      ...t,
      baseRef: r
    };
  }
  async waitForSafeLocalStoppingPoint(t = 15e3, e = 300) {
    const n = Date.now();
    for (; Date.now() - n < t;) {
      const i = this.composerDataService.getComposerDataIfLoaded(this.composerId);
      if (!i || !(i.status === "generating" || (i.generatingBubbleIds?.length ?? 0) > 0)) return "idle";
      await new Promise(s => setTimeout(s, e));
    }
    return "timeout";
  }
  async appendCloudKickoffMessage(t, e) {
    const n = e.trim(),
      i = this.composerDataService.getLoadedConversation(t);
    for (let s = i.length - 1; s >= 0; s -= 1) {
      const o = i[s];
      if (o.type === qr.HUMAN && o.isSimulatedMsg === !0 && (o.text?.trim() === n || o.richText?.trim() === n) && o.bubbleId) return o.bubbleId;
    }
    const r = {
      ...Q_(),
      type: qr.HUMAN,
      text: e,
      richText: e,
      isSimulatedMsg: !0,
      bubbleId: xi()
    };
    return await this.composerDataService.appendComposerBubbles(t, [r]), r.bubbleId;
  }
  async handoffLocalRunToCloud(t = "manual") {
    if (!this.handoffInProgress()) {
      this.setHandoffInProgress(!0);
      try {
        const e = this.composerDataService.getComposerDataIfLoaded(this.composerId);
        if (!e) {
          this.setHandoffError("Composer not found.");
          return;
        }
        if (mG(e)) {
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
          reason: t
        }), (await this.waitForSafeLocalStoppingPoint()) === "timeout" && (await this.composerChatService.abortChatAndWaitForFinish(n));
        const s = this.gitState(),
          o = await this.ensureBranchPushedToRemote(s);
        if (!o) return;
        this.setGitStateInternal(o);
        const a = (() => {
            switch (t) {
              case "auto_testing":
                return "Continue executing this agent in the cloud. Use browser automation and/or environment automation to validate this change and report the results.";
              case "auto_timeout":
              case "auto_bad_connection":
              case "manual":
                return "Continue executing this agent in the cloud.";
              default:
                return t;
            }
          })(),
          l = await this.appendCloudKickoffMessage(n, a);
        let c,
          u,
          d = e.agentSessionId;
        try {
          const f = await this._agentCompatService?.getConversationStateForCloudTransfer(this.composerId);
          if (f && f.conversationStateStructure.turns.length > 0) {
            c = f.conversationStateStructure, u = [];
            for (const [g, _] of f.blobs) {
              const b = g.match(/.{1,2}/g)?.map(S => parseInt(S, 16)) ?? [],
                y = new Uint8Array(b);
              u.push(new rV({
                id: y,
                value: new Uint8Array(_)
              }));
            }
            d || (d = e.agentSessionId ?? xi(), this.composerDataService.updateComposerData(this.getComposerHandle(), {
              agentSessionId: d
            }));
          }
        } catch (f) {
          throw this.structuredLogService.warn("composer", "Failed to collect conversation state for cloud handoff", f instanceof Error ? f : void 0), f;
        }
        const h = AnI({
          composerModelConfig: n.data.modelConfig,
          fallbackComposerModelConfig: this.modelConfigService.getModelConfig("composer")
        });
        this.modelConfigService.setModelConfig("background-composer", h);
        const p = await this.handleBackgroundComposerSubmit(n, {
          fromFgInfo: {
            composerId: this.composerId,
            bubbleId: l
          },
          conversationState: c,
          preFetchedBlobs: u,
          agentSessionId: d
        });
        if (p?.bcId) this.setHandoffError(void 0), this.composerChatService.startBackgroundAgentAttachment({
          bcId: p.bcId,
          composerId: this.composerId,
          shouldSetRunningStatus: !0
        });else {
          const f = this.getErrorDetails(),
            g = (() => {
              const _ = f?.title,
                b = f?.message;
              return _ && b ? `${_}: ${b}` : _ || b || "Cloud transfer was cancelled or blocked.";
            })();
          this.structuredLogService.warn("composer", "Cloud handoff did not start", {
            composerId: this.composerId,
            reason: t,
            hasErrorDetails: f !== void 0
          }), f || this.setErrorDetails({
            title: "Failed to start Cloud Agent",
            message: g,
            extraButtons: []
          }), this.setHandoffError(g), this.notificationService.warn(g);
        }
      } catch (e) {
        const n = sg(e) ?? "Failed to switch to cloud agent.";
        this.getErrorDetails() || this.setErrorDetails({
          title: "Failed to switch to Cloud Agent",
          message: n,
          stackTrace: e instanceof Error ? e.stack : void 0,
          extraButtons: []
        }), this.setHandoffError(n), this.notificationService.error(n);
      } finally {
        this.setHandoffInProgress(!1);
      }
    }
  }
  async handleBackgroundComposerSubmit(t, e) {
    if (this.cursorAuthenticationService.granularPrivacyModeRawEnum() === uu.NO_STORAGE) {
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
              privacyMode: uu.USAGE_CODEBASE_TRAINING_ALLOWED,
              requestId: xi()
            }), this.clearErrorDetails(), this.handleBackgroundComposerSubmit(t, e);
          },
          variant: "secondary",
          isLoading: !1
        }, {
          id: "enable-storage",
          label: "Enable Storage",
          callback: async () => {
            await this.cursorAuthenticationService.updateUserPrivacyMode({
              privacyMode: uu.NO_TRAINING,
              requestId: xi()
            }), this.clearErrorDetails(), this.handleBackgroundComposerSubmit(t, e);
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
    if (s === Ur.FREE_TRIAL || s === Ur.FREE || o === "trialing" && s === Ur.PRO || o === "trialing" && s === Ur.PRO_PLUS) {
      const f = s === Ur.FREE_TRIAL ? "pro" : s === Ur.PRO_PLUS ? "pro_plus" : "pro",
        g = f === "pro_plus" ? "Pro+" : "Pro";
      this.setErrorDetails({
        title: "Upgrade to use Cloud Agents",
        message: `Upgrade to ${g} to use Cloud Agents.`,
        requestId: "",
        stackTrace: "",
        skipRecoveryButtons: !0,
        extraButtons: [{
          label: `Upgrade to ${g}`,
          callback: async () => {
            await this.openerService.open(this.cursorCredsService.upgradeToPlanOrGetUrl(f), {
              openExternal: !0
            });
          },
          variant: "primary",
          id: "upgrade-to-plan"
        }]
      }), t.setData("status", "none");
      return;
    }
    t.setData("status", "generating");
    const c = this.hasGithubAccess() ?? (await (async () => {
        const f = this.remote(),
          g = await this.backgroundComposerService.hasGithubAccess({
            poll: !1,
            selectedRemote: f
          });
        return this.setHasGithubAccess(g), g;
      })()),
      u = !c.hasAccess && this.usePrivateWorker() && this.experimentService.checkFeatureGate("skip_github_app_for_private_worker", {
        disableExposureLog: !1
      }),
      d = !c.hasAccess && !u,
      h = async () => (this.currentSubmissionPromise && (await this.currentSubmissionPromise), this.currentSubmissionPromise = p().finally(() => {
        this.currentSubmissionPromise = void 0;
      }), await this.currentSubmissionPromise),
      p = async () => {
        e.onAfterGitValidation && e.onAfterGitValidation();
        const f = t.data.conversationMap[e.fromFgInfo.bubbleId],
          g = await this.aiService.getMultipleModelDetails({
            specificModelField: "background-composer"
          }),
          _ = this.modelConfigService.getSelectedModels("background-composer"),
          b = Math.max(1, g.length);
        let y = e.preGeneratedBcIds ? e.preGeneratedBcIds.slice(0, b) : [];
        for (; y.length < b;) y.push(`bc-${xi()}`);
        const S = y[0],
          k = t.data.createdFromBackgroundAgent,
          w = !mG(t.data);
        if (w) {
          const U = e.fromFgInfo.bubbleId;
          t.setData("createdFromBackgroundAgent", {
            bcId: S,
            importedWithSummary: !1,
            shouldStreamMessages: !0,
            kickoffMessageId: U
          }), t.setData("createdAt", Date.now());
        }
        const T = y.slice(1),
          I = await this.makeSubComposersBeforeCreation(f, g, this.composerId, t.data.name || Xqe, T);
        if (I.length > 0) {
          const U = g[0],
            j = U?.modelName,
            $ = this.getComposerHandle();
          this.composerDataService.updateComposerDataSetStore($, H => {
            if (H("subComposerIds", I.map(W => W.composerId)), H("isBestOfNParent", !0), j) {
              const W = e.fromFgInfo.bubbleId;
              H("conversationMap", W, "modelInfo", {
                modelName: j
              });
            }
          }), j && this.modelConfigService.setModelConfigForComposer($, {
            modelName: j,
            maxMode: U.maxMode ?? !1
          });
        }
        const A = () => {
          if (t.setData("status", "none"), t.setData("pendingBackgroundAgent", !1), w && t.setData("createdFromBackgroundAgent", k), I.length > 0) {
            this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), U => {
              U("subComposerIds", []), U("isBestOfNParent", !1);
            });
            for (const U of I) this.composerDataService.unlistComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(U.composerId);
          }
        };
        let P, M, N;
        try {
          const U = await this._agentCompatService?.getConversationStateForCloudTransfer(this.composerId);
          if (U && U.conversationStateStructure.turns.length > 0) {
            P = U.conversationStateStructure, M = [];
            for (const [j, $] of U.blobs) {
              const H = j.match(/.{1,2}/g)?.map(z => parseInt(z, 16)) ?? [],
                W = new Uint8Array(H);
              M.push(new rV({
                id: W,
                value: new Uint8Array($)
              }));
            }
            N = t.data.agentSessionId ?? xi(), t.data.agentSessionId || t.setData("agentSessionId", N);
          }
        } catch (U) {
          this.structuredLogService.warn("composer", "Failed to extract NAL state for cloud transfer", {
            error: U
          });
          try {
            this.setErrorDetails({
              title: "Failed to collect conversation history",
              message: sg(U),
              stackTrace: U instanceof Error ? U.stack : void 0,
              extraButtons: []
            });
          } catch (j) {
            this.structuredLogService.warn("composer", "Failed to display conversation history error", {
              error: j
            });
          } finally {
            A();
          }
          throw U;
        }
        let O;
        try {
          O = await this.backgroundComposerService.startNewBackgroundComposer({
            composerDataHandle: t,
            gitState: this.gitState(),
            remote: r,
            useAnyrunInFullLocal: this.useAnyrunInFullLocal(),
            useLegacyFirecracker: this.useLegacyFirecracker(),
            forcedCluster: this.forcedCluster(),
            shouldUpdateComposerDataWithBcId: !0,
            conversationActionOverride: e.conversationActionOverride,
            conversationState: P,
            preFetchedBlobs: M,
            agentSessionId: N,
            name: t.data.name,
            selectedModels: _,
            usePrivateWorker: this.usePrivateWorker(),
            onError: (U, {
              bcId: j,
              requestId: $,
              didRequestGoThrough: H
            }) => {
              let W,
                z,
                K = !1,
                G,
                Y;
              if (U instanceof Ts) {
                const ee = vL(U);
                ee && (G = ee, W = ee.details?.title, z = ee.details?.detail, K = ee.error === ko.USAGE_PRICING_REQUIRED_CHANGEABLE || ee.error === ko.PRO_USER_ONLY, ee.details?.buttons && ee.details.buttons.length > 0 && (Y = ee.details.buttons.map(te => ({
                  label: te.label || "Action",
                  callback: () => {
                    if (te.action?.case === "upgrade") nvs({
                      cursorAuthService: this.cursorAuthenticationService,
                      uiOverlayService: this.uiOverlayService,
                      openerService: this.openerService,
                      cursorCredsService: this.cursorCredsService,
                      notificationService: this.notificationService
                    }, te.action.value, () => this.clearErrorDetails())();else if (te.action?.case === "url") {
                      const re = te.action.value;
                      this.openerService.open(re.url || "", {
                        openExternal: !0
                      });
                    }
                  },
                  variant: "primary",
                  id: `button-${te.label?.toLowerCase().replace(/\s+/g, "-")}`
                }))));
              } else try {
                const ee = new Mb().fromJson(U.details?.[0]?.debug);
                W = ee.details?.title, z = ee.details?.detail, K = ee.error === ko.USAGE_PRICING_REQUIRED_CHANGEABLE || ee.error === ko.PRO_USER_ONLY;
              } catch {}
              const Q = Y ?? [...(K ? [{
                  label: "Open Settings",
                  callback: () => {
                    const te = `${this.cursorCredsService.getSettingsUrl()}?tab=billing`;
                    this.openerService.open(te, {
                      openExternal: !0
                    });
                  },
                  variant: "secondary",
                  id: "open-settings"
                }] : [])],
                X = U instanceof Ts ? U.code : void 0;
              G ? (K && G.details && (G.details.showRequestId = !1), this.setErrorDetails({
                requestId: $ ?? "",
                stackTrace: U.stack,
                extraButtons: Q,
                error: G,
                connectCode: X,
                skipRecoveryButtons: K
              })) : this.setErrorDetails({
                title: W ?? "Something went wrong starting the Cloud Agent",
                requestId: $ ?? "",
                message: z ?? U.message,
                stackTrace: U.stack,
                extraButtons: Q,
                connectCode: X,
                skipRecoveryButtons: K
              });
            },
            multipleModelDetails: g,
            preGeneratedBcIds: y,
            ...e
          });
        } catch (U) {
          throw A(), U;
        }
        if (O && P !== void 0) {
          const U = M?.length,
            j = P.turns.length;
          try {
            this.analyticsService.trackEvent("composer.send_to_cloud.completed", {
              composerId: e.fromFgInfo.composerId,
              bcId: O.bcId,
              blobCount: U,
              turnCount: j
            });
          } catch ($) {
            this.structuredLogService.warn("composer", "Failed to track composer.send_to_cloud.completed", {
              composerId: e.fromFgInfo.composerId,
              bcId: O.bcId,
              error: sg($)
            });
          }
        }
        return O || A(), O;
      };
    if (d) {
      const f = c;
      let g,
        _,
        b,
        y,
        S = !1;
      switch (f.errorType) {
        case Cqe.NO_AUTH_TOKEN:
          g = "Cloud Agents require access to your GitHub/GitLab account", _ = f.error || "Please connect your GitHub/GitLab account to continue.", b = "Connect GitHub/GitLab", S = !0, y = async () => {
            const w = this.remote();
            await this.backgroundComposerService.openGithubConnectUrl(w);
          };
          break;
        case Cqe.APP_NOT_INSTALLED:
          g = "Cursor app needs to be installed", _ = f.error || "The Cursor app needs to be installed on your repository to use Cloud Agents.", b = "Install App", y = async () => {
            if (f.githubRedirectUrl) this.openerService.open(f.githubRedirectUrl, {
              fromUserGesture: !0
            });else {
              const w = this.remote();
              this.backgroundComposerService.openGithubConnectUrl(w);
            }
          };
          break;
        case Cqe.USER_NO_ACCESS:
          g = "Repository access required", _ = f.error || "You don't have write access to this repository. Ask a repository admin to grant you write permissions.", b = "Set Up", y = async () => {
            if (f.githubRedirectUrl) this.openerService.open(f.githubRedirectUrl, {
              fromUserGesture: !0
            });else {
              const w = this.remote();
              this.backgroundComposerService.openGithubConnectUrl(w);
            }
            S = !0;
          };
          break;
        case Cqe.PUBLIC_REPO:
          g = "Cloud Agents are not supported for public repositories", _ = f.error || "Cloud Agents are not supported for public repositories for which you are not a collaborator.", b = "Fork Public Repo", y = async () => {
            if (f.githubRedirectUrl) this.openerService.open(f.githubRedirectUrl, {
              fromUserGesture: !0
            });else {
              const w = this.remote();
              this.backgroundComposerService.openGithubConnectUrl(w);
            }
          };
          break;
        case Cqe.APP_INSUFFICIENT_PERMS:
          g = "Additional permissions needed", _ = f.error || "The Cursor app is installed but needs additional permissions for this repository.", b = "Fix Permissions", y = async () => {
            if (f.githubRedirectUrl) this.openerService.open(f.githubRedirectUrl, {
              fromUserGesture: !0
            });else {
              const w = this.remote();
              this.backgroundComposerService.openGithubConnectUrl(w);
            }
          };
          break;
        default:
          g = "GitHub/GitLab access required", _ = f.error || "Unable to verify GitHub/GitLab access. Please ensure your GitHub/GitLab account is connected and try again.", b = "Set Up", S = !0, y = async () => {
            const w = this.remote();
            await this.backgroundComposerService.openGithubConnectUrl(w);
          };
          break;
      }
      const k = {
        title: g,
        requestId: "",
        message: _,
        stackTrace: void 0,
        skipRecoveryButtons: !0,
        extraButtons: [{
          id: "primary-action",
          label: b,
          callback: async () => {
            this.updateErrorDetailsButtonState("primary-action", {
              label: b,
              isLoading: !0,
              callback: () => {}
            });
            try {
              if (await y(), S) {
                if ((await this.backgroundComposerService.hasGithubAccess({
                  poll: !0,
                  retries: 60,
                  maxDelayMs: 3e5
                })).hasAccess) {
                  this.setHasGithubAccess({
                    hasAccess: !0
                  }), this.clearErrorDetails();
                  const T = await h(),
                    I = await this.composerDataService.getComposerHandleById(this.composerId),
                    A = e.fromFgInfo.bubbleId;
                  I && this._handleSuccessfulSubmission(T, I, A, void 0);
                } else this.updateErrorDetailsButtonState("primary-action", {
                  label: b,
                  isLoading: !1,
                  callback: async () => {
                    this.updateErrorDetailsButtonState("primary-action", {
                      label: `${b}...`,
                      isLoading: !0,
                      callback: () => {}
                    }), await y();
                  }
                });
              } else {
                this.clearErrorDetails();
                const w = await h(),
                  T = await this.composerDataService.getComposerHandleById(this.composerId),
                  I = e.fromFgInfo.bubbleId;
                T && this._handleSuccessfulSubmission(w, T, I, void 0);
              }
            } catch {
              this.updateErrorDetailsButtonState("primary-action", {
                label: b,
                isLoading: !1,
                callback: async () => {
                  this.updateErrorDetailsButtonState("primary-action", {
                    label: `${b}...`,
                    isLoading: !0,
                    callback: () => {}
                  }), await y();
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
              const T = await h(),
                I = await this.composerDataService.getComposerHandleById(this.composerId),
                A = e.fromFgInfo.bubbleId;
              I && this._handleSuccessfulSubmission(T, I, A, void 0);
            } else this.notificationService.info("GitHub/GitLab access refresh failed"), this.updateErrorDetailsButtonState("refresh-status", {
              label: "Refresh Status",
              isLoading: !1
            });
          }
        }]
      };
      this.setErrorDetails(k), t.setData("status", "none");
      return;
    }
    return await h();
  }