constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q, te, ee, ne, oe, ce, le, ue, de, pe, fe, me, Ce, ye, ke, Re, Ne, Ke, qe, je, it, Ge, Xe, Be, dt, et, Qe, lt, xe, rt, Ue, mt, at, Je, ht) {
      super(), this.reactiveStorageService = e, this.instantiationService = t, this.workspaceContextService = n, this.aiService = i, this.inlineDiffService = r, this.diffChangeSourceRegistry = s, this.editorService = o, this.composerDataService = a, this.applicationOpenRecentComposerModelSwitchService = c, this.terminalService = l, this.cursorIgnoreService = u, this.modelService = h, this.languageService = p, this.labelService = g, this.composerUtilsService = f, this._codeEditorService = v, this.analyticsService = b, this.telemService = y, this.composerFileService = w, this.composerCodeBlockService = E, this.composerEventService = x, this.composerChatService = A, this.composerContextService = M, this.composerModesService = D, this.aiSettingsService = L, this.prettyDialogService = O, this.composerTextModelService = F, this.composerMigrationService = H, this._metricsService = B, this._environmentService = G, this._notificationService = j, this.agentRemoteWorkspacePolicyService = q, this.progressService = z, this.gitContextService = Y, this.openerService = Z, this.configurationService = X, this.cursorCredsService = K, this.backgroundComposerDataService = Q, this.cursorAuthenticationService = te, this.privateInferenceEnablementService = ee, this.modelConfigService = ne, this.appLayoutService = oe, this.experimentService = ce, this.mcpService = le, this.agentLayoutEventService = ue, this.contextKeyService = de, this.commandService = pe, this.quickInputService = fe, this.hostService = me, this.lifecycleService = Ce, this.worktreeManagerService = ye, this.logService = ke, this.workspaceCollectionService = Re, this.workspaceMetadataService = Ne, this.storageService = qe, this.reviewChangesService = it, this.textFileService = Ge, this.workbenchLayoutService = Xe, this.pathService = Be, this.cursorHooksService = dt, this.diffDecorationVisibilityService = et, this.oalToolPopulationService = Qe, this.structuredLogService = lt, this.usageDataService = xe, this.agentClientService = rt, this.adminSettingsService = Ue, this._glassActiveAgentService = mt, this.scmService = at, this.cloudEnvironmentTemplateService = Je, this._composerLogService = ht, this._isTurningCachedCodeBlocksToDiffs = !1, this._branchNameGenerationAttempted = new Set(), this._composerIdToDisposables = this._register(new fo()), this._composerIdToBlockingSync = this._register(new fo()), this._composerSyncRegisteredOnce = new Set(), this.composerIdToAiOpenedFiles = new Map(), this.lastSeenHeadShaByRoot = new Map(), this.lastSeenHeadTimestampByRoot = new Map(), this.LAST_SEEN_HEAD_SHA_STORAGE_KEY = "composer.autoAccept.lastSeenHeadSha", this.LAST_SEEN_HEAD_TIMESTAMP_STORAGE_KEY = "composer.autoAccept.lastSeenHeadTimestamp", this.gitAutoAcceptQueueByRoot = new Map(), this._pendingBackgroundCleanups = this._register(new fo()), this._unifiedMode = this._register(Rh(this.storageService, "unifiedAppLayout")), this._register(Ke.register("logComposer", () => {
        const Tt = this._resolveComposerIdForDevConsoleLog();
        if (!Tt) return this._composerLogService.info("%c\u{1F4ED} No composer selected", "color: #9E9E9E; font-weight: bold;"), {
          message: "No composer selected"
        };
        const Wt = this.composerDataService.allComposersData.allComposers,
          Ht = xl(Wt),
          Pt = Ht.find(St => St.composerId === Tt),
          Kt = Pt ? xl(Pt) : void 0,
          gt = this.composerDataService.getHandleIfLoaded(Tt),
          st = gt ? this.composerDataService.getComposerData(gt) : void 0,
          tt = st ? xl(st) : void 0;
        if (!Kt && !tt) return this._composerLogService.warn("%c\u26A0\uFE0F Composer not found in headers and not loaded:", "color: #FF9800; font-weight: bold;", Tt), {
          message: "Composer header not found and handle not loaded",
          composerId: Tt,
          handleLoaded: !1,
          headersCount: Ht?.length ?? 0,
          header: void 0,
          composer: void 0
        };
        if (this._composerLogService.info("=== Current Composer ==="), this._composerLogService.info(`Composer ID: ${Tt}`), Kt ? (this._composerLogService.info(`Name: ${Kt.name || "(unnamed)"}`), this._composerLogService.info(`Created: ${new Date(Kt.createdAt).toLocaleString()}`), this._composerLogService.info(`Last Updated: ${Kt.lastUpdatedAt ? new Date(Kt.lastUpdatedAt).toLocaleString() : "Never"}`)) : this._composerLogService.info("Header: (not in allComposers yet \u2014 showing loaded instance data only)"), tt && tt.modelConfig) this._composerLogService.info(`Model: ${tt.modelConfig.modelName || "default"} ${tt.modelConfig.maxMode ? "MAX" : ""}`);else {
          const St = this.modelConfigService.getModelConfig("composer");
          this._composerLogService.info(`Model: ${St.modelName} ${St.maxMode ? "MAX" : ""} (global default)`);
        }
        return this._composerLogService.info("Full composer data:", tt), this._composerLogService.info("========================="), {
          composerId: Tt,
          handleLoaded: gt !== void 0,
          headersCount: Ht?.length ?? 0,
          header: Kt,
          composer: tt
        };
      })), this._register(Ke.register("seedResponseComparisonForTesting", () => {
        const Tt = this._resolveComposerIdForDevConsoleLog(),
          Wt = Tt ? this.composerDataService.getHandleIfLoaded(Tt) : void 0,
          Ht = Wt ? this.composerDataService.getComposerData(Wt) : void 0,
          Pt = Ht?.latestChatGenerationUUID;
        if (!Wt || !Ht || Pt === void 0) return {
          message: "No loaded composer with a completed generation"
        };
        const Kt = Ht.fullConversationHeadersOnly ?? [];
        let gt = "";
        for (let St = Kt.length - 1; St >= 0; St--) {
          const kt = Kt[St];
          if (kt.type !== kr.AI) continue;
          const Bt = this.composerDataService.getComposerBubbleUntracked(Wt, kt.bubbleId)?.text ?? "";
          if (Bt.trim().length > 0) {
            gt = Bt;
            break;
          }
        }
        if (gt.trim().length === 0) return {
          message: "No assistant text found to compare against"
        };
        const st = `dev-seeded-${zn()}`;
        WGh(Wt, {
          generationId: Pt,
          comparisonId: st,
          displayOrder: "parent-first",
          parentInvocationId: Pt,
          alternateInvocationId: `${Pt}-alternate`,
          parentResponse: gt,
          comparisonConfigId: "dev-seeded",
          alternateModelId: "same_as_parent"
        }), GGh(Wt, Pt, st, vHS), jGh(Wt, Pt, st);
        const tt = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
        return {
          message: "Seeded response comparison",
          generationId: Pt,
          comparisonId: st,
          commentPromptFlagEnabled: this.experimentService.checkFeatureGate("response_comparison_comment_prompt", {
            disableExposureLog: !0
          }),
          privacyMode: bl[tt],
          privacyModeAllowsComment: tt === bl.USAGE_CODEBASE_TRAINING_ALLOWED
        };
      })), this._register(this.inlineDiffService.onDidAcceptDiff(Tt => {
        this._handleDiffResolved(Tt);
      })), this._register(this.inlineDiffService.onDidRejectDiff(Tt => {
        this._handleDiffResolved(Tt);
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.composerDataService.selectedComposerIds],
        onChange: ({
          deps: Tt,
          prevDeps: Wt
        }) => {
          const Ht = Tt?.[0],
            Kt = Wt?.[0]?.filter(gt => !Ht.includes(gt));
          if (Kt) for (const gt of Kt) this.handleDeselectingComposer(gt);
        },
        runNowToo: !0
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.composerDataService.selectedComposerId],
        onChange: async ({
          deps: Tt,
          prevDeps: Wt
        }) => {
          const Ht = Tt?.[0],
            Pt = Wt?.[0];
          Ht === Pt || !Pt || !(ph(this.storageService, "unifiedAppLayout") === N3.Agent) || (await this._closeAiOpenedFilesForComposer(Pt));
        }
      })), this._register(this.composerEventService.onMaybeRunOnComposerSettled(({
        composerId: Tt,
        traceParent: Wt
      }) => {
        this.maybeRunOnComposerSettled(Tt, Wt);
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => xl(this.composerDataService.loadedComposers.ids), () => this._computeSyncEligibleComposerIds().join(",")],
        onChange: ({
          deps: [Tt, Wt]
        }) => {
          this._reconcileComposerSyncs(Tt, Wt.length > 0 ? Wt.split(",") : []);
        },
        runNowToo: !0
      })), this._register(this.lifecycleService.onWillShutdown(async () => {
        if (ph(this.storageService, "unifiedAppLayout") === N3.Agent) for (const Wt of this.composerIdToAiOpenedFiles.keys()) {
          const Ht = this.composerDataService.getHandleIfLoaded(Wt);
          Ht && Ht.data.status !== "generating" && (await this._closeAiOpenedFilesForComposer(Wt));
        }
      })), this._register(this.lifecycleService.onWillShutdown(Tt => {
        const Wt = [...this.composerDataService.selectedComposerIds];
        Wt.length > 0 && Tt.join(Promise.all(Wt.map(Ht => this.fireSessionEndHookAsync(Ht, "window_close"))).then(() => {}), {
          id: "composer.sessionEndHooks",
          label: "Composer Session End Hooks"
        });
      })), this.headTrackingStateLoaded = Promise.all([this.storageService.cursorDiskKVGet(this.LAST_SEEN_HEAD_SHA_STORAGE_KEY), this.storageService.cursorDiskKVGet(this.LAST_SEEN_HEAD_TIMESTAMP_STORAGE_KEY)]).then(([Tt, Wt]) => {
        const Ht = this.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath;
        if (Tt) {
          let Pt;
          try {
            Pt = JSON.parse(Tt);
          } catch {
            Pt = Tt;
          }
          if (Pt && typeof Pt == "object" && !Array.isArray(Pt)) for (const [Kt, gt] of Object.entries(Pt)) typeof gt == "string" && gt.trim() && this.lastSeenHeadShaByRoot.set(Kt, gt.trim());else typeof Pt == "string" && Pt.trim() && Ht && this.lastSeenHeadShaByRoot.set(Ht, Pt.trim());
        }
        if (Wt) {
          let Pt;
          try {
            Pt = JSON.parse(Wt);
          } catch {
            Pt = Wt;
          }
          if (Pt && typeof Pt == "object" && !Array.isArray(Pt)) for (const [Kt, gt] of Object.entries(Pt)) {
            const st = typeof gt == "number" ? gt : parseInt(String(gt), 10);
            Number.isFinite(st) && this.lastSeenHeadTimestampByRoot.set(Kt, st);
          } else {
            const Kt = typeof Pt == "number" ? Pt : parseInt(String(Pt), 10);
            Number.isFinite(Kt) && Ht && this.lastSeenHeadTimestampByRoot.set(Ht, Kt);
          }
        }
      }), this.initializeGitAutoAccept();
      const Ot = Cyo.bindTo(this.contextKeyService);
      this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => {
          const Tt = this.composerDataService.selectedComposerId;
          if (!Tt) return !0;
          const Wt = this.composerDataService.getHandleIfLoaded(Tt),
            Ht = Wt ? this.composerDataService.getComposerData(Wt) : void 0;
          if (!Ht) return !0;
          const Pt = Ht.fullConversationHeadersOnly.length > 0,
            Kt = Ht.text.trim().length > 0;
          return !Pt && !Kt;
        }],
        onChange: ({
          deps: Tt
        }) => {
          const Wt = Tt?.[0] ?? !0;
          Ot.set(Wt);
        },
        runNowToo: !0
      })), setTimeout(() => {
        this.composerEventService.fireDidComposerServiceFinishInitializing();
      }, 0), this._register(je.register("getContextKeyValue", Tt => this.contextKeyService.getContextKeyValue(Tt)));
    }
    formatGitErrorMessage(e, t) {
      let n = "";
      try {
        if (e && typeof e == "object") {
          const i = e;
          typeof i.message == "string" && i.message.trim().length > 0 ? n = i.message : typeof i.stderr == "string" && i.stderr.trim().length > 0 && (n = i.stderr);
        }
        n || (n = String(e ?? "")), n = (n.split(`
`)[0] ?? n).trim(), n.length > 300 && (n = n.slice(0, 300));
      } catch {}
      return n ? `${t}: ${n}` : t;
    }
    getWorktreeMetadata(e) {
      const t = e.data,
        i = (t.gitWorktree ?? t.reservedWorktree)?.worktreePath,
        r = this.composerUtilsService.getBestOfNGroupId(t.composerId),
        s = [],
        o = [];
      if (t.isBestOfNSubcomposer && t.subagentInfo?.parentComposerId) {
        const a = this.composerDataService.getHandleIfLoaded(r),
          c = a ? this.composerDataService.getComposerData(a) : void 0,
          l = c?.gitWorktree ?? c?.reservedWorktree;
        l?.worktreePath && (s.push(l.worktreePath), o.push({
          worktreePath: l.worktreePath,
          composerId: r
        }));
        const u = c?.subComposerIds ?? [];
        for (const h of u) {
          const p = this.composerDataService.getHandleIfLoaded(h),
            g = p ? this.composerDataService.getComposerData(p) : void 0,
            f = g?.gitWorktree ?? g?.reservedWorktree;
          f?.worktreePath && (s.push(f.worktreePath), o.push({
            worktreePath: f.worktreePath,
            composerId: h
          }));
        }
      } else if (t.isBestOfNParent || t.subComposerIds && t.subComposerIds.length > 0) {
        i && (s.push(i), o.push({
          worktreePath: i,
          composerId: t.composerId
        }));
        for (const a of t.subComposerIds ?? []) {
          const c = this.composerDataService.getHandleIfLoaded(a),
            l = c ? this.composerDataService.getComposerData(c) : void 0,
            u = l?.gitWorktree ?? l?.reservedWorktree;
          u?.worktreePath && (s.push(u.worktreePath), o.push({
            worktreePath: u.worktreePath,
            composerId: a
          }));
        }
      } else i && (s.push(i), o.push({
        worktreePath: i,
        composerId: t.composerId
      }));
      return {
        bestOfNGroupId: r,
        allWorktreePaths: s,
        currentWorktreePath: i,
        worktreeComposerMappings: o
      };
    }
    _focusComposerAfterApply(e) {
      const t = this.composerUtilsService.getBestOfNGroupId(e);
      this.composerViewsService.focus(t, !0);
    }
    getBackgroundAgentMetadata(e) {
      const t = e.data,
        n = t.createdFromBackgroundAgent?.bcId,
        i = this.composerUtilsService.getBestOfNGroupId(t.composerId),
        r = [];
      if (!n) return {
        bestOfNGroupId: i,
        backgroundAgentComposerMappings: r
      };
      const s = this.backgroundComposerDataService.data.backgroundComposers.find(a => a.bcId === n);
      if (!s?.promptGroupId) return r.push({
        bcId: n,
        composerId: t.composerId
      }), {
        bestOfNGroupId: i,
        backgroundAgentComposerMappings: r
      };
      const o = this.backgroundComposerDataService.data.backgroundComposers.filter(a => a.promptGroupId === s.promptGroupId);
      for (const a of o) {
        const c = this.composerDataService.allComposersData.allComposers;
        for (const l of c) {
          const u = this.composerDataService.getHandleIfLoaded(l.composerId);
          if ((u ? this.composerDataService.getComposerData(u) : void 0)?.createdFromBackgroundAgent?.bcId === a.bcId) {
            r.push({
              bcId: a.bcId,
              composerId: l.composerId
            });
            break;
          }
        }
      }
      return {
        bestOfNGroupId: i,
        backgroundAgentComposerMappings: r
      };
    }
    resolveUriForBugbotPath(e, t, n) {
      if (!e) return;
      let i = e.replace(/\\/g, "/");
      if (i.startsWith("/") || (i = "/" + i), i.includes("/.cursor/worktrees/")) {
        const r = this.workspaceContextService.getWorkspace().folders[0]?.uri;
        return r ? r.with({
          path: i
        }) : Ae.file(i);
      }
      if (n && t?.gitWorktree?.worktreePath) {
        let r = t.gitWorktree.worktreePath;
        if (r = r.replace(/\\/g, "/"), r.startsWith("/") || (r = "/" + r), i.startsWith(r)) {
          const s = this.workspaceContextService.getWorkspace().folders[0]?.uri;
          return s ? s.with({
            path: i
          }) : Ae.file(i);
        }
      }
      return this.workspaceContextService.resolveRelativePath(e);
    }
    async getAllSearchRoots() {
      const e = [],
        t = this.workspaceContextService.getWorkspace().folders;
      for (const n of t) e.push(n.uri);
      if (t.length > 0) {
        const n = t[0],
          i = n.uri.scheme === "file" ? n.uri.fsPath : n.uri.path;
        try {
          const r = await this.gitContextService.getSubmodules?.(i);
          if (r && r.length > 0) for (const s of r) {
            const o = Ae.joinPath(n.uri, s.relativePath);
            e.push(o);
          }
        } catch (r) {
          this._composerLogService.debug("[composer] Failed to get submodules:", r);
        }
      }
      return e;
    }
    async resolveBugUriAcrossWorkspaces(e, t, n, i) {
      const r = n ? t : void 0,
        s = this.resolveUriForBugbotPath(e, t, n);
      if (s && (await this.composerFileService.exists({
        uri: s,
        composerData: r
      })) && (i === void 0 || Sl.isEqualOrParent(s, i))) return s;
      const o = e.replace(/\\/g, "/").replace(/^\//, "");
      let a = await this.getAllSearchRoots();
      if (i !== void 0) {
        const c = a.findIndex(l => Sl.isEqual(l, i));
        c > 0 ? a = [a[c], ...a.slice(0, c), ...a.slice(c + 1)] : c === -1 && (a = [i, ...a]);
      }
      for (const c of a) {
        const l = Ae.joinPath(c, o);
        if (await this.composerFileService.exists({
          uri: l,
          composerData: r
        })) return l;
      }
    }
    _matchesBugbotRepoIdentity(e, t) {
      return Wmm(e, t);
    }
    async _maybeRerouteBugbotDeeplinkFromRootWorkspace(e, t, n) {
      if (this.workspaceContextService.getWorkspace().folders.length > 0 || e === void 0 || t === void 0) return {
        rerouted: !1
      };
      const r = `${e}/${t}`.toLowerCase();
      for (const c of this.workspaceMetadataService.getAllMetadata()) {
        var s = [];
        try {
          const l = QYh(c);
          if (!l || ![...kzt(c), c.worktreeInfo?.spawnedFromRepo, c.worktreeInfo?.cursorManagedWorktreeRepoUrl].filter(Pl).find(v => this._matchesBugbotRepoIdentity(v, r))) continue;
          const f = okm(s, await this.workspaceCollectionService.createWorkspaceReference(l.workspaceIdentifier, P1.Composer)).object.instantiationService.invokeFunction(v => v.get(Hh));
          return {
            rerouted: !0,
            composerId: await n(f)
          };
        } catch (l) {
          var o = l,
            a = !0;
        } finally {
          akm(s, o, a);
        }
      }
      return {
        rerouted: !1
      };
    }
    async _findWorkspaceFolderForRepo(e, t) {
      return aNS({
        folders: this.workspaceContextService.getWorkspace().folders,
        repoOwner: e,
        repoName: t,
        git: this.gitContextService,
        logError: (n, i) => this._composerLogService.error(n, i)
      });
    }
    sanitizeCommitMessage(e, t) {
      const n = e.replace(/\u0000/g, "");
      return n.trim().length === 0 ? t : n;
    }
    get composerViewsService() {
      return this.instantiationService.invokeFunction(e => e.get(v_));
    }
    _inlineDiffsForComposerLength(e, t) {
      return e.filter(n => n.composerMetadata?.composerId === t).length;
    }
    _computeSyncEligibleComposerIds() {
      const e = new Set(this.composerDataService.selectedComposerIds),
        t = [];
      for (const n of xl(this.composerDataService.loadedComposers.ids)) {
        const i = this.composerDataService.getHandleIfLoaded(n)?.data;
        i && (e.has(n) || i.status === "generating" || i.hasBlockingPendingActions === !0) && t.push(n);
      }
      return t;
    }
    _reconcileComposerSyncs(e, t) {
      const n = new Set(t),
        i = new Set(this._composerIdToBlockingSync.keys());
      for (const r of e) {
        const s = this.composerDataService.getHandleIfLoaded(r);
        if (s && s.data.hasLoaded !== !0 && this.composerDataService.loadedComposers.update(r, "hasLoaded", !0), s && !this._composerIdToBlockingSync.has(r)) try {
          this._composerIdToBlockingSync.set(r, this._setupBlockingPendingActionsSync(r));
        } catch (l) {
          Jm(l);
        }
        if (!n.has(r) || this._composerIdToDisposables.has(r)) continue;
        const o = this._composerSyncRegisteredOnce.has(r) || i.has(r),
          a = s !== void 0 && s.data.linesChangedCheckpointAt !== s.data.conversationCheckpointLastUpdatedAt,
          c = new We();
        try {
          c.add(this._setupLinesChangedSync(r, o || a)), c.add(this._setupComposerSubtitleSync(r, o)), c.add(this._setupPendingPlanSync(r)), this._composerIdToDisposables.set(r, c), this._composerSyncRegisteredOnce.add(r);
        } catch (l) {
          this._composerIdToDisposables.get(r) !== c && c.dispose(), Jm(l);
        }
      }
      for (const r of this._composerIdToDisposables.keys()) (!e.includes(r) || !n.has(r)) && this._composerIdToDisposables.deleteAndDispose(r);
      for (const r of this._composerIdToBlockingSync.keys()) e.includes(r) || this._composerIdToBlockingSync.deleteAndDispose(r);
      for (const r of this._composerSyncRegisteredOnce) e.includes(r) || this._composerSyncRegisteredOnce.delete(r);
    }
    _setupLinesChangedSync(e, t = !1) {
      const n = new We(),
        i = new bg(500);
      if (!this.composerDataService.getHandleIfLoaded(e)) return Ee.None;
      const r = async () => {
          const c = await this.composerDataService.getComposerHandleById(e);
          if (!c || c.data.createdFromBackgroundAgent?.bcId) return;
          const l = c.data.conversationCheckpointLastUpdatedAt,
            {
              resources: u
            } = await this.reviewChangesService.getResources({
              composerId: e,
              mode: Fg.All
            });
          let h = 0,
            p = 0;
          for (const b of u) h += b.linesAdded ?? 0, p += b.linesRemoved ?? 0;
          const g = u.length;
          if (this.composerDataService.updateComposerDataSetStore(c, b => {
            b("totalLinesAdded", h), b("totalLinesRemoved", p), b("filesChangedCount", g), b("linesChangedCheckpointAt", l);
          }), c.data.gitWorktree?.worktreePath) {
            const b = await this.worktreeManagerService.getWorktree(c.data.gitWorktree.worktreePath);
            if (!b) return;
            let y;
            try {
              y = await this.gitContextService.executeGitCommand(b.path, ["--no-optional-locks", "status", "--porcelain"]);
            } catch {
              return;
            }
            let w = 0,
              E = 0;
            for (const x of y.split(`
`)) {
              if (!x) continue;
              if (x.slice(0, 2) === "??") {
                w += 1;
                continue;
              }
              if (x.length >= 3) {
                const M = x[0],
                  D = x[1];
                (M === "A" || D === "A" || M === "R" || D === "R") && (w += 1), (M === "D" || D === "D" || M === "R" || D === "R") && (E += 1);
              }
            }
            this.composerDataService.updateComposerDataSetStore(c, x => {
              x("addedFiles", w), x("removedFiles", E);
            });
          }
          const f = h > 0 || p > 0,
            v = c.data.gitWorktree;
          if (f && v && !v.branchName && !this._branchNameGenerationAttempted.has(c.data.composerId)) {
            this._branchNameGenerationAttempted.add(c.data.composerId);
            const b = await this._generateBranchName(c.data);
            if (b) {
              this.composerDataService.updateComposerDataSetStore(c, y => {
                y("gitWorktree", {
                  ...v,
                  branchName: b
                });
              });
              try {
                await this.worktreeManagerService.updateWorktreeBranchName(v.worktreePath, b);
              } catch (y) {
                this._composerLogService.error("[composer] Failed to store worktree branch name:", y);
              }
            }
          }
        },
        s = () => {
          i.trigger(() => r());
        };
      n.add({
        dispose: () => {
          (a === "generating" || i.isTriggered()) && this.composerDataService.getHandleIfLoaded(e) && r().catch(() => {});
        }
      }), n.add(i), n.add(this.composerEventService.onDidAiEditFile(c => {
        c.composerId !== e || jq(c.path) || s();
      })), n.add(this.composerEventService.onDidFilesChange(c => {
        const u = this.composerDataService.getHandleIfLoaded(e)?.data.gitWorktree?.worktreePath;
        if (!u) return;
        c.affects(Ae.file(u)) && s();
      }));
      const o = () => this.composerDataService.getHandleIfLoaded(e)?.data.status;
      let a = o();
      return n.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => o()],
        onChange: ({
          deps: [c]
        }) => {
          const l = a === "generating";
          a = c, l && c !== "generating" && s();
        }
      })), t && s(), n;
    }
    async _closeAiOpenedFilesForComposer(e) {
      const t = this.composerDataService.getHandleIfLoaded(e);
      if (t?.data?.status === "generating") return;
      const n = new Set(),
        i = this.composerIdToAiOpenedFiles.get(e);
      if (i) for (const s of i) n.add(s);
      const r = t?.data?.subComposerIds ?? [];
      for (const s of r) {
        const o = this.composerDataService.getHandleIfLoaded(s),
          a = o ? this.composerDataService.getComposerData(o) : void 0;
        if (a && a.status !== "generating") {
          const c = this.composerIdToAiOpenedFiles.get(s);
          if (c) for (const l of c) n.add(l);
        }
      }
      if (n.size > 0) {
        const s = [];
        for (const o of n) {
          const a = Ae.parse(o),
            c = this.editorService.activeEditor,
            l = this.editorService.findEditors(a).filter(({
              editor: u
            }) => u !== c);
          s.push(...l);
        }
        s.length > 0 && (await this.editorService.closeEditors(s));
      }
      this.composerIdToAiOpenedFiles.delete(e);
      for (const s of r) this.composerIdToAiOpenedFiles.delete(s);
    }
    _handleDiffResolved(e) {
      const t = e.inlineDiff.composerMetadata?.composerId;
      if (!t || !(ph(this.storageService, "unifiedAppLayout") === N3.Agent)) return;
      const i = this.composerDataService.getHandleIfLoaded(t);
      (i ? this.composerCodeBlockService.getAllInlineDiffs(i) : []).length === 0 && this._closeAiOpenedFilesForComposer(t);
    }
    async _resolveValidTargetBranch(e) {
      const t = e?.trim();
      if (t && t !== "HEAD") return t;
      const n = await this.gitContextService.getCurrentBranch().catch(() => {});
      if (n && n.trim() && n !== "HEAD") return n.trim();
      const i = await this.gitContextService.getDefaultBranch({
        withoutOrigin: !0
      }).catch(() => {});
      if (i && i.trim() && i !== "HEAD") return i.trim();
      throw new Error("Could not resolve a valid target branch");
    }
    async applyWorktreeToCurrentBranch(e) {
      const t = this.composerDataService.resolveComposerIdToSelected(e);
      await this._applyWorktreeToCurrentBranchViaMerge(t);
    }
    _getWorkspaceUriFromWorktreeUri(e, t, n, i) {
      const r = e.scheme === "file" ? Ae.file(t.worktreePath) : Ae.from({
          scheme: e.scheme,
          authority: e.authority,
          path: t.worktreePath
        }),
        s = Sl.relativePath(r, e);
      if (!s) throw new Error(`Failed to map worktree file to workspace: ${e.fsPath}`);
      const o = s.replace(/\\/g, "/");
      if (e.scheme === "file") {
        const a = Ae.file(n);
        if (i.scheme === "file") {
          if (Sl.isEqualOrParent(i, a)) {
            const u = Sl.relativePath(a, i);
            let h = o;
            if (u && u !== "." && !u.startsWith("..")) {
              const p = u.replace(/\\/g, "/");
              if (o === p) h = "";else if (o.startsWith(`${p}/`)) h = o.slice(p.length + 1);else return Sl.resolvePath(a, o);
            }
            return Sl.resolvePath(i, h);
          }
          if (!Sl.isEqualOrParent(a, i)) return Sl.resolvePath(i, o);
        }
        return Sl.resolvePath(a, o);
      }
      return Ae.from({
        scheme: i.scheme,
        authority: i.authority,
        path: n.endsWith("/") ? n + o : n + "/" + o
      });
    }
    async _openMainTabsForOpenWorktreeEditors(e) {
      const t = new Map(),
        n = new Map();
      for (const {
        worktreeUri: r,
        workspaceUri: s
      } of e) {
        const o = this.editorService.findEditors(r);
        if (!o.length) continue;
        const a = this.editorService.findEditors(s),
          c = new Set(a.map(l => l.groupId));
        for (const {
          groupId: l,
          editor: u
        } of o) {
          if (c.has(l)) {
            const p = n.get(l) ?? [];
            p.push({
              groupId: l,
              editor: u
            }), n.set(l, p);
            continue;
          }
          const h = t.get(l) ?? [];
          h.push({
            editor: u,
            replacement: {
              resource: s,
              options: {
                preserveFocus: !0,
                revealIfOpened: !0
              }
            }
          }), t.set(l, h);
        }
      }
      for (const [r, s] of t) await this.editorService.replaceEditors(s.map(o => ({
        editor: o.editor,
        replacement: o.replacement
      })), r);
      const i = [];
      for (const [, r] of n) i.push(...r);
      i.length && (await this.editorService.closeEditors(i));
    }
    async undoAllAppliedChanges(e) {
      const t = await this.composerDataService.getComposerHandleById(e);
      if (!t) {
        this._notificationService?.notify?.({
          severity: _i.Error,
          message: "Composer not found"
        });
        return;
      }
      const i = t.data.appliedDiffs?.map(r => ({
        ...r,
        uri: Ae.revive(r.uri),
        workspaceUri: Ae.revive(r.workspaceUri),
        renamedFromUri: r.renamedFromUri ? Ae.revive(r.renamedFromUri) : void 0
      }));
      if (!i || i.length === 0) {
        this.logService.info(`[Composer] Undo All: No applied changes to undo for composer ${e}`), this._notificationService?.notify?.({
          severity: _i.Warning,
          message: "No applied changes to undo"
        });
        return;
      }
      this.composerDataService.updateComposerDataSetStore(t, r => {
        r("isUndoingWorktree", !0);
      }), this.logService.info(`[Composer] Undo All: Starting undo operation for ${i.length} file(s) in composer ${e}`), this.logService.info("[Composer] Undo All: Files to be undone:", i.map(r => ({
        file: du(r.workspaceUri.fsPath),
        path: r.workspaceUri.fsPath,
        isNewlyCreated: r.originalContent === ""
      })));
      try {
        let r = 0,
          s = 0;
        for (const h of i) {
          const p = du(h.workspaceUri.fsPath),
            g = h.workspaceUri.fsPath;
          try {
            if (h.renamedFromUri) {
              const f = du(h.renamedFromUri.fsPath);
              this.logService.info(`[Composer] Undo All: Undoing rename: deleting ${p} and restoring ${f}`), await this.composerFileService.deleteFile({
                uri: h.workspaceUri,
                composerData: void 0
              }), r++, this.logService.info(`[Composer] Undo All: \u2713 Successfully deleted renamed file ${p}`);
              const v = Ai.fromString(h.originalContent);
              await this.composerFileService.writeFile({
                uri: h.renamedFromUri,
                bufferOrReadableOrStream: v,
                composerData: void 0
              }), s++, this.logService.info(`[Composer] Undo All: \u2713 Successfully restored original file ${f}`);
            } else if (h.originalContent === "") this.logService.info(`[Composer] Undo All: Deleting newly created file: ${p} (${g})`), await this.composerFileService.deleteFile({
              uri: h.workspaceUri,
              composerData: void 0
            }), r++, this.logService.info(`[Composer] Undo All: \u2713 Successfully deleted ${p}`);else if (h.newContent === "") {
              this.logService.info(`[Composer] Undo All: Restoring deleted file: ${p} (${g})`);
              const f = Ai.fromString(h.originalContent);
              await this.composerFileService.writeFile({
                uri: h.workspaceUri,
                bufferOrReadableOrStream: f,
                composerData: void 0
              }), s++, this.logService.info(`[Composer] Undo All: \u2713 Successfully restored deleted file ${p}`);
            } else {
              this.logService.info(`[Composer] Undo All: Restoring original content for: ${p} (${g})`);
              const f = Ai.fromString(h.originalContent);
              await this.composerFileService.writeFile({
                uri: h.workspaceUri,
                bufferOrReadableOrStream: f,
                composerData: void 0
              }), s++, this.logService.info(`[Composer] Undo All: \u2713 Successfully restored ${p}`);
            }
          } catch (f) {
            throw this.logService.error(`[Composer] Undo All: \u2717 Failed to undo changes for ${p} (${g}):`, f), new Error(`Failed to undo changes for ${p}: ${f}`);
          }
        }
        const o = t.data.reservedWorktree,
          a = !!t.data.gitWorktree;
        this.composerDataService.updateComposerDataSetStore(t, h => {
          h("appliedDiffs", void 0), h("applied", !1), !a && o && h("gitWorktree", {
            ...o
          }), o && h("reservedWorktree", void 0);
        }), !a && o && this.composerDataService.fireWorktreeChanged(e, o.worktreePath);
        const c = this.composerUtilsService.getBestOfNGroupId(e),
          l = t.data.initialBestOfNAgentRequestId;
        if (this.analyticsService.trackEvent("git_worktree.undo_clicked", {
          modelName: t.data.modelConfig.modelName,
          bestOfNSubmitId: c,
          initialAgentRequestId: l
        }), !!t.data.createdFromBackgroundAgent?.bcId) {
          const h = this.getBackgroundAgentMetadata(t);
          this.telemService.recordCppSessionEvent({
            case: "worktreeEvent",
            event: {
              eventType: tjt.UNDO_APPLY,
              modelName: t.data.modelConfig.modelName,
              bestOfNGroupId: h.bestOfNGroupId,
              allWorktreePaths: [],
              appliedWorktreePath: void 0,
              worktreeComposerMappings: [],
              backgroundAgentComposerMappings: h.backgroundAgentComposerMappings,
              appliedComposerId: t.data.composerId
            }
          });
        } else {
          const h = this.getWorktreeMetadata(t);
          this.telemService.recordCppSessionEvent({
            case: "worktreeEvent",
            event: {
              eventType: tjt.UNDO_APPLY,
              modelName: t.data.modelConfig.modelName,
              bestOfNGroupId: h.bestOfNGroupId,
              allWorktreePaths: h.allWorktreePaths,
              appliedWorktreePath: h.currentWorktreePath,
              worktreeComposerMappings: h.worktreeComposerMappings,
              backgroundAgentComposerMappings: [],
              appliedComposerId: t.data.composerId
            }
          });
        }
        this._notificationService?.notify?.({
          severity: _i.Info,
          message: `Successfully undid changes to ${i.length} file(s)`
        }), this.logService.info(`[Composer] Undo All: \u2713 Successfully completed undo operation - deleted ${r} file(s), restored ${s} file(s)`);
      } catch (r) {
        const s = `Failed to undo applied changes: ${r}`;
        throw this.logService.error("[Composer] Undo All: \u2717 Undo operation failed:", r), this._notificationService?.notify?.({
          severity: _i.Error,
          message: s
        }), r;
      } finally {
        this.composerDataService.updateComposerDataSetStore(t, r => {
          r("isUndoingWorktree", !1);
        });
      }
    }