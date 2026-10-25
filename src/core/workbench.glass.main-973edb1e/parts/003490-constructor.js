constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re, se, oe, le, ce, ae, de, ue, pe, me, fe, be, ge, _e, Ee, ye, Te, Ce, De, Re, Me, Fe, we, $e, Le, qe, Ue, Pe, Oe) {
      super(), this.reactiveStorageService = t, this.instantiationService = e, this.workspaceContextService = n, this.aiService = i, this.inlineDiffService = r, this.diffChangeSourceRegistry = s, this.editorService = o, this.composerDataService = a, this.applicationOpenRecentComposerModelSwitchService = l, this.terminalService = c, this.cursorIgnoreService = u, this.modelService = d, this.languageService = h, this.labelService = p, this.composerUtilsService = f, this._codeEditorService = g, this.analyticsService = _, this.telemService = b, this.composerFileService = y, this.composerCodeBlockService = S, this.composerEventService = k, this.composerChatService = w, this.composerContextService = T, this.composerModesService = I, this.aiSettingsService = A, this.prettyDialogService = P, this.composerTextModelService = M, this.composerMigrationService = N, this._metricsService = O, this._environmentService = U, this._notificationService = j, this.agentRemoteWorkspacePolicyService = $, this.progressService = H, this.gitContextService = W, this.openerService = z, this.configurationService = K, this.cursorCredsService = G, this.backgroundComposerDataService = Y, this.cursorAuthenticationService = Q, this.privateInferenceEnablementService = X, this.modelConfigService = ee, this.appLayoutService = te, this.experimentService = ie, this.mcpService = re, this.agentLayoutEventService = se, this.contextKeyService = oe, this.commandService = le, this.quickInputService = ce, this.hostService = ae, this.lifecycleService = de, this.worktreeManagerService = ue, this.logService = pe, this.workspaceCollectionService = me, this.workspaceMetadataService = fe, this.storageService = ge, this.reviewChangesService = Ee, this.textFileService = ye, this.workbenchLayoutService = Te, this.pathService = Ce, this.cursorHooksService = De, this.diffDecorationVisibilityService = Re, this.oalToolPopulationService = Me, this.structuredLogService = Fe, this.usageDataService = we, this.agentClientService = $e, this.adminSettingsService = Le, this._glassActiveAgentService = qe, this.scmService = Ue, this.cloudEnvironmentTemplateService = Pe, this._composerLogService = Oe, this._isTurningCachedCodeBlocksToDiffs = !1, this._branchNameGenerationAttempted = new Set(), this._composerIdToDisposables = this._register(new ua()), this._composerIdToBlockingSync = this._register(new ua()), this._composerSyncRegisteredOnce = new Set(), this.composerIdToAiOpenedFiles = new Map(), this.lastSeenHeadShaByRoot = new Map(), this.lastSeenHeadTimestampByRoot = new Map(), this.LAST_SEEN_HEAD_SHA_STORAGE_KEY = "composer.autoAccept.lastSeenHeadSha", this.LAST_SEEN_HEAD_TIMESTAMP_STORAGE_KEY = "composer.autoAccept.lastSeenHeadTimestamp", this.gitAutoAcceptQueueByRoot = new Map(), this._pendingBackgroundCleanups = this._register(new ua()), this._unifiedMode = this._register(tp(this.storageService, "unifiedAppLayout")), this._register(be.register("logComposer", () => {
        const it = this._resolveComposerIdForDevConsoleLog();
        if (!it) return this._composerLogService.info("%c\u{1F4ED} No composer selected", "color: #9E9E9E; font-weight: bold;"), {
          message: "No composer selected"
        };
        const rt = this.composerDataService.allComposersData.allComposers,
          Ke = Jc(rt),
          nt = Ke.find(lt => lt.composerId === it),
          ze = nt ? Jc(nt) : void 0,
          ct = this.composerDataService.getHandleIfLoaded(it),
          ht = ct ? this.composerDataService.getComposerData(ct) : void 0,
          xe = ht ? Jc(ht) : void 0;
        if (!ze && !xe) return this._composerLogService.warn("%c\u26A0\uFE0F Composer not found in headers and not loaded:", "color: #FF9800; font-weight: bold;", it), {
          message: "Composer header not found and handle not loaded",
          composerId: it,
          handleLoaded: !1,
          headersCount: Ke?.length ?? 0,
          header: void 0,
          composer: void 0
        };
        if (this._composerLogService.info("=== Current Composer ==="), this._composerLogService.info(`Composer ID: ${it}`), ze ? (this._composerLogService.info(`Name: ${ze.name || "(unnamed)"}`), this._composerLogService.info(`Created: ${new Date(ze.createdAt).toLocaleString()}`), this._composerLogService.info(`Last Updated: ${ze.lastUpdatedAt ? new Date(ze.lastUpdatedAt).toLocaleString() : "Never"}`)) : this._composerLogService.info("Header: (not in allComposers yet \u2014 showing loaded instance data only)"), xe && xe.modelConfig) this._composerLogService.info(`Model: ${xe.modelConfig.modelName || "default"} ${xe.modelConfig.maxMode ? "MAX" : ""}`);else {
          const lt = this.modelConfigService.getModelConfig("composer");
          this._composerLogService.info(`Model: ${lt.modelName} ${lt.maxMode ? "MAX" : ""} (global default)`);
        }
        return this._composerLogService.info("Full composer data:", xe), this._composerLogService.info("========================="), {
          composerId: it,
          handleLoaded: ct !== void 0,
          headersCount: Ke?.length ?? 0,
          header: ze,
          composer: xe
        };
      })), this._register(be.register("seedResponseComparisonForTesting", () => {
        const it = this._resolveComposerIdForDevConsoleLog(),
          rt = it ? this.composerDataService.getHandleIfLoaded(it) : void 0,
          Ke = rt ? this.composerDataService.getComposerData(rt) : void 0,
          nt = Ke?.latestChatGenerationUUID;
        if (!rt || !Ke || nt === void 0) return {
          message: "No loaded composer with a completed generation"
        };
        const ze = Ke.fullConversationHeadersOnly ?? [];
        let ct = "";
        for (let lt = ze.length - 1; lt >= 0; lt--) {
          const He = ze[lt];
          if (He.type !== qr.AI) continue;
          const tt = this.composerDataService.getComposerBubbleUntracked(rt, He.bubbleId)?.text ?? "";
          if (tt.trim().length > 0) {
            ct = tt;
            break;
          }
        }
        if (ct.trim().length === 0) return {
          message: "No assistant text found to compare against"
        };
        const ht = `dev-seeded-${xi()}`;
        g7f(rt, {
          generationId: nt,
          comparisonId: ht,
          displayOrder: "parent-first",
          parentInvocationId: nt,
          alternateInvocationId: `${nt}-alternate`,
          parentResponse: ct,
          comparisonConfigId: "dev-seeded",
          alternateModelId: "same_as_parent"
        }), v7f(rt, nt, ht, joI), _7f(rt, nt, ht);
        const xe = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
        return {
          message: "Seeded response comparison",
          generationId: nt,
          comparisonId: ht,
          commentPromptFlagEnabled: this.experimentService.checkFeatureGate("response_comparison_comment_prompt", {
            disableExposureLog: !0
          }),
          privacyMode: uu[xe],
          privacyModeAllowsComment: xe === uu.USAGE_CODEBASE_TRAINING_ALLOWED
        };
      })), this._register(this.inlineDiffService.onDidAcceptDiff(it => {
        this._handleDiffResolved(it);
      })), this._register(this.inlineDiffService.onDidRejectDiff(it => {
        this._handleDiffResolved(it);
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.composerDataService.selectedComposerIds],
        onChange: ({
          deps: it,
          prevDeps: rt
        }) => {
          const Ke = it?.[0],
            ze = rt?.[0]?.filter(ct => !Ke.includes(ct));
          if (ze) for (const ct of ze) this.handleDeselectingComposer(ct);
        },
        runNowToo: !0
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.composerDataService.selectedComposerId],
        onChange: async ({
          deps: it,
          prevDeps: rt
        }) => {
          const Ke = it?.[0],
            nt = rt?.[0];
          Ke === nt || !nt || !(Lh(this.storageService, "unifiedAppLayout") === Mj.Agent) || (await this._closeAiOpenedFilesForComposer(nt));
        }
      })), this._register(this.composerEventService.onMaybeRunOnComposerSettled(({
        composerId: it,
        traceParent: rt
      }) => {
        this.maybeRunOnComposerSettled(it, rt);
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => Jc(this.composerDataService.loadedComposers.ids), () => this._computeSyncEligibleComposerIds().join(",")],
        onChange: ({
          deps: [it, rt]
        }) => {
          this._reconcileComposerSyncs(it, rt.length > 0 ? rt.split(",") : []);
        },
        runNowToo: !0
      })), this._register(this.lifecycleService.onWillShutdown(async () => {
        if (Lh(this.storageService, "unifiedAppLayout") === Mj.Agent) for (const rt of this.composerIdToAiOpenedFiles.keys()) {
          const Ke = this.composerDataService.getHandleIfLoaded(rt);
          Ke && Ke.data.status !== "generating" && (await this._closeAiOpenedFilesForComposer(rt));
        }
      })), this._register(this.lifecycleService.onWillShutdown(it => {
        const rt = [...this.composerDataService.selectedComposerIds];
        rt.length > 0 && it.join(Promise.all(rt.map(Ke => this.fireSessionEndHookAsync(Ke, "window_close"))).then(() => {}), {
          id: "composer.sessionEndHooks",
          label: "Composer Session End Hooks"
        });
      })), this.headTrackingStateLoaded = Promise.all([this.storageService.cursorDiskKVGet(this.LAST_SEEN_HEAD_SHA_STORAGE_KEY), this.storageService.cursorDiskKVGet(this.LAST_SEEN_HEAD_TIMESTAMP_STORAGE_KEY)]).then(([it, rt]) => {
        const Ke = this.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath;
        if (it) {
          let nt;
          try {
            nt = JSON.parse(it);
          } catch {
            nt = it;
          }
          if (nt && typeof nt == "object" && !Array.isArray(nt)) for (const [ze, ct] of Object.entries(nt)) typeof ct == "string" && ct.trim() && this.lastSeenHeadShaByRoot.set(ze, ct.trim());else typeof nt == "string" && nt.trim() && Ke && this.lastSeenHeadShaByRoot.set(Ke, nt.trim());
        }
        if (rt) {
          let nt;
          try {
            nt = JSON.parse(rt);
          } catch {
            nt = rt;
          }
          if (nt && typeof nt == "object" && !Array.isArray(nt)) for (const [ze, ct] of Object.entries(nt)) {
            const ht = typeof ct == "number" ? ct : parseInt(String(ct), 10);
            Number.isFinite(ht) && this.lastSeenHeadTimestampByRoot.set(ze, ht);
          } else {
            const ze = typeof nt == "number" ? nt : parseInt(String(nt), 10);
            Number.isFinite(ze) && Ke && this.lastSeenHeadTimestampByRoot.set(Ke, ze);
          }
        }
      }), this.initializeGitAutoAccept();
      const Je = cnl.bindTo(this.contextKeyService);
      this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => {
          const it = this.composerDataService.selectedComposerId;
          if (!it) return !0;
          const rt = this.composerDataService.getHandleIfLoaded(it),
            Ke = rt ? this.composerDataService.getComposerData(rt) : void 0;
          if (!Ke) return !0;
          const nt = Ke.fullConversationHeadersOnly.length > 0,
            ze = Ke.text.trim().length > 0;
          return !nt && !ze;
        }],
        onChange: ({
          deps: it
        }) => {
          const rt = it?.[0] ?? !0;
          Je.set(rt);
        },
        runNowToo: !0
      })), setTimeout(() => {
        this.composerEventService.fireDidComposerServiceFinishInitializing();
      }, 0), this._register(_e.register("getContextKeyValue", it => this.contextKeyService.getContextKeyValue(it)));
    }
    formatGitErrorMessage(t, e) {
      let n = "";
      try {
        if (t && typeof t == "object") {
          const i = t;
          typeof i.message == "string" && i.message.trim().length > 0 ? n = i.message : typeof i.stderr == "string" && i.stderr.trim().length > 0 && (n = i.stderr);
        }
        n || (n = String(t ?? "")), n = (n.split(`
`)[0] ?? n).trim(), n.length > 300 && (n = n.slice(0, 300));
      } catch {}
      return n ? `${e}: ${n}` : e;
    }
    getWorktreeMetadata(t) {
      const e = t.data,
        i = (e.gitWorktree ?? e.reservedWorktree)?.worktreePath,
        r = this.composerUtilsService.getBestOfNGroupId(e.composerId),
        s = [],
        o = [];
      if (e.isBestOfNSubcomposer && e.subagentInfo?.parentComposerId) {
        const a = this.composerDataService.getHandleIfLoaded(r),
          l = a ? this.composerDataService.getComposerData(a) : void 0,
          c = l?.gitWorktree ?? l?.reservedWorktree;
        c?.worktreePath && (s.push(c.worktreePath), o.push({
          worktreePath: c.worktreePath,
          composerId: r
        }));
        const u = l?.subComposerIds ?? [];
        for (const d of u) {
          const h = this.composerDataService.getHandleIfLoaded(d),
            p = h ? this.composerDataService.getComposerData(h) : void 0,
            f = p?.gitWorktree ?? p?.reservedWorktree;
          f?.worktreePath && (s.push(f.worktreePath), o.push({
            worktreePath: f.worktreePath,
            composerId: d
          }));
        }
      } else if (e.isBestOfNParent || e.subComposerIds && e.subComposerIds.length > 0) {
        i && (s.push(i), o.push({
          worktreePath: i,
          composerId: e.composerId
        }));
        for (const a of e.subComposerIds ?? []) {
          const l = this.composerDataService.getHandleIfLoaded(a),
            c = l ? this.composerDataService.getComposerData(l) : void 0,
            u = c?.gitWorktree ?? c?.reservedWorktree;
          u?.worktreePath && (s.push(u.worktreePath), o.push({
            worktreePath: u.worktreePath,
            composerId: a
          }));
        }
      } else i && (s.push(i), o.push({
        worktreePath: i,
        composerId: e.composerId
      }));
      return {
        bestOfNGroupId: r,
        allWorktreePaths: s,
        currentWorktreePath: i,
        worktreeComposerMappings: o
      };
    }
    _focusComposerAfterApply(t) {
      const e = this.composerUtilsService.getBestOfNGroupId(t);
      this.composerViewsService.focus(e, !0);
    }
    getBackgroundAgentMetadata(t) {
      const e = t.data,
        n = e.createdFromBackgroundAgent?.bcId,
        i = this.composerUtilsService.getBestOfNGroupId(e.composerId),
        r = [];
      if (!n) return {
        bestOfNGroupId: i,
        backgroundAgentComposerMappings: r
      };
      const s = this.backgroundComposerDataService.data.backgroundComposers.find(a => a.bcId === n);
      if (!s?.promptGroupId) return r.push({
        bcId: n,
        composerId: e.composerId
      }), {
        bestOfNGroupId: i,
        backgroundAgentComposerMappings: r
      };
      const o = this.backgroundComposerDataService.data.backgroundComposers.filter(a => a.promptGroupId === s.promptGroupId);
      for (const a of o) {
        const l = this.composerDataService.allComposersData.allComposers;
        for (const c of l) {
          const u = this.composerDataService.getHandleIfLoaded(c.composerId);
          if ((u ? this.composerDataService.getComposerData(u) : void 0)?.createdFromBackgroundAgent?.bcId === a.bcId) {
            r.push({
              bcId: a.bcId,
              composerId: c.composerId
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
    resolveUriForBugbotPath(t, e, n) {
      if (!t) return;
      let i = t.replace(/\\/g, "/");
      if (i.startsWith("/") || (i = "/" + i), i.includes("/.cursor/worktrees/")) {
        const r = this.workspaceContextService.getWorkspace().folders[0]?.uri;
        return r ? r.with({
          path: i
        }) : st.file(i);
      }
      if (n && e?.gitWorktree?.worktreePath) {
        let r = e.gitWorktree.worktreePath;
        if (r = r.replace(/\\/g, "/"), r.startsWith("/") || (r = "/" + r), i.startsWith(r)) {
          const s = this.workspaceContextService.getWorkspace().folders[0]?.uri;
          return s ? s.with({
            path: i
          }) : st.file(i);
        }
      }
      return this.workspaceContextService.resolveRelativePath(t);
    }
    async getAllSearchRoots() {
      const t = [],
        e = this.workspaceContextService.getWorkspace().folders;
      for (const n of e) t.push(n.uri);
      if (e.length > 0) {
        const n = e[0],
          i = n.uri.scheme === "file" ? n.uri.fsPath : n.uri.path;
        try {
          const r = await this.gitContextService.getSubmodules?.(i);
          if (r && r.length > 0) for (const s of r) {
            const o = st.joinPath(n.uri, s.relativePath);
            t.push(o);
          }
        } catch (r) {
          this._composerLogService.debug("[composer] Failed to get submodules:", r);
        }
      }
      return t;
    }
    async resolveBugUriAcrossWorkspaces(t, e, n, i) {
      const r = n ? e : void 0,
        s = this.resolveUriForBugbotPath(t, e, n);
      if (s && (await this.composerFileService.exists({
        uri: s,
        composerData: r
      })) && (i === void 0 || Iu.isEqualOrParent(s, i))) return s;
      const o = t.replace(/\\/g, "/").replace(/^\//, "");
      let a = await this.getAllSearchRoots();
      if (i !== void 0) {
        const l = a.findIndex(c => Iu.isEqual(c, i));
        l > 0 ? a = [a[l], ...a.slice(0, l), ...a.slice(l + 1)] : l === -1 && (a = [i, ...a]);
      }
      for (const l of a) {
        const c = st.joinPath(l, o);
        if (await this.composerFileService.exists({
          uri: c,
          composerData: r
        })) return c;
      }
    }
    _matchesBugbotRepoIdentity(t, e) {
      return TGc(t, e);
    }
    async _maybeRerouteBugbotDeeplinkFromRootWorkspace(t, e, n) {
      if (this.workspaceContextService.getWorkspace().folders.length > 0 || t === void 0 || e === void 0) return {
        rerouted: !1
      };
      const r = `${t}/${e}`.toLowerCase();
      for (const l of this.workspaceMetadataService.getAllMetadata()) {
        var s = [];
        try {
          const c = zfs(l);
          if (!c || ![...lle(l), l.worktreeInfo?.spawnedFromRepo, l.worktreeInfo?.cursorManagedWorktreeRepoUrl].filter(Ym).find(g => this._matchesBugbotRepoIdentity(g, r))) continue;
          const f = HRb(s, await this.workspaceCollectionService.createWorkspaceReference(c.workspaceIdentifier, Oc.Composer)).object.instantiationService.invokeFunction(g => g.get(ep));
          return {
            rerouted: !0,
            composerId: await n(f)
          };
        } catch (c) {
          var o = c,
            a = !0;
        } finally {
          WRb(s, o, a);
        }
      }
      return {
        rerouted: !1
      };
    }
    async _findWorkspaceFolderForRepo(t, e) {
      return giI({
        folders: this.workspaceContextService.getWorkspace().folders,
        repoOwner: t,
        repoName: e,
        git: this.gitContextService,
        logError: (n, i) => this._composerLogService.error(n, i)
      });
    }
    sanitizeCommitMessage(t, e) {
      const n = t.replace(/\u0000/g, "");
      return n.trim().length === 0 ? e : n;
    }
    get composerViewsService() {
      return this.instantiationService.invokeFunction(t => t.get(Uy));
    }
    _inlineDiffsForComposerLength(t, e) {
      return t.filter(n => n.composerMetadata?.composerId === e).length;
    }
    _computeSyncEligibleComposerIds() {
      const t = new Set(this.composerDataService.selectedComposerIds),
        e = [];
      for (const n of Jc(this.composerDataService.loadedComposers.ids)) {
        const i = this.composerDataService.getHandleIfLoaded(n)?.data;
        i && (t.has(n) || i.status === "generating" || i.hasBlockingPendingActions === !0) && e.push(n);
      }
      return e;
    }
    _reconcileComposerSyncs(t, e) {
      const n = new Set(e),
        i = new Set(this._composerIdToBlockingSync.keys());
      for (const r of t) {
        const s = this.composerDataService.getHandleIfLoaded(r);
        if (s && s.data.hasLoaded !== !0 && this.composerDataService.loadedComposers.update(r, "hasLoaded", !0), s && !this._composerIdToBlockingSync.has(r)) try {
          this._composerIdToBlockingSync.set(r, this._setupBlockingPendingActionsSync(r));
        } catch (c) {
          mv(c);
        }
        if (!n.has(r) || this._composerIdToDisposables.has(r)) continue;
        const o = this._composerSyncRegisteredOnce.has(r) || i.has(r),
          a = s !== void 0 && s.data.linesChangedCheckpointAt !== s.data.conversationCheckpointLastUpdatedAt,
          l = new Pt();
        try {
          l.add(this._setupLinesChangedSync(r, o || a)), l.add(this._setupComposerSubtitleSync(r, o)), l.add(this._setupPendingPlanSync(r)), this._composerIdToDisposables.set(r, l), this._composerSyncRegisteredOnce.add(r);
        } catch (c) {
          this._composerIdToDisposables.get(r) !== l && l.dispose(), mv(c);
        }
      }
      for (const r of this._composerIdToDisposables.keys()) (!t.includes(r) || !n.has(r)) && this._composerIdToDisposables.deleteAndDispose(r);
      for (const r of this._composerIdToBlockingSync.keys()) t.includes(r) || this._composerIdToBlockingSync.deleteAndDispose(r);
      for (const r of this._composerSyncRegisteredOnce) t.includes(r) || this._composerSyncRegisteredOnce.delete(r);
    }
    _setupLinesChangedSync(t, e = !1) {
      const n = new Pt(),
        i = new OI(500);
      if (!this.composerDataService.getHandleIfLoaded(t)) return at.None;
      const r = async () => {
          const l = await this.composerDataService.getComposerHandleById(t);
          if (!l || l.data.createdFromBackgroundAgent?.bcId) return;
          const c = l.data.conversationCheckpointLastUpdatedAt,
            {
              resources: u
            } = await this.reviewChangesService.getResources({
              composerId: t,
              mode: i_.All
            });
          let d = 0,
            h = 0;
          for (const _ of u) d += _.linesAdded ?? 0, h += _.linesRemoved ?? 0;
          const p = u.length;
          if (this.composerDataService.updateComposerDataSetStore(l, _ => {
            _("totalLinesAdded", d), _("totalLinesRemoved", h), _("filesChangedCount", p), _("linesChangedCheckpointAt", c);
          }), l.data.gitWorktree?.worktreePath) {
            const _ = await this.worktreeManagerService.getWorktree(l.data.gitWorktree.worktreePath);
            if (!_) return;
            let b;
            try {
              b = await this.gitContextService.executeGitCommand(_.path, ["--no-optional-locks", "status", "--porcelain"]);
            } catch {
              return;
            }
            let y = 0,
              S = 0;
            for (const k of b.split(`
`)) {
              if (!k) continue;
              if (k.slice(0, 2) === "??") {
                y += 1;
                continue;
              }
              if (k.length >= 3) {
                const T = k[0],
                  I = k[1];
                (T === "A" || I === "A" || T === "R" || I === "R") && (y += 1), (T === "D" || I === "D" || T === "R" || I === "R") && (S += 1);
              }
            }
            this.composerDataService.updateComposerDataSetStore(l, k => {
              k("addedFiles", y), k("removedFiles", S);
            });
          }
          const f = d > 0 || h > 0,
            g = l.data.gitWorktree;
          if (f && g && !g.branchName && !this._branchNameGenerationAttempted.has(l.data.composerId)) {
            this._branchNameGenerationAttempted.add(l.data.composerId);
            const _ = await this._generateBranchName(l.data);
            if (_) {
              this.composerDataService.updateComposerDataSetStore(l, b => {
                b("gitWorktree", {
                  ...g,
                  branchName: _
                });
              });
              try {
                await this.worktreeManagerService.updateWorktreeBranchName(g.worktreePath, _);
              } catch (b) {
                this._composerLogService.error("[composer] Failed to store worktree branch name:", b);
              }
            }
          }
        },
        s = () => {
          i.trigger(() => r());
        };
      n.add({
        dispose: () => {
          (a === "generating" || i.isTriggered()) && this.composerDataService.getHandleIfLoaded(t) && r().catch(() => {});
        }
      }), n.add(i), n.add(this.composerEventService.onDidAiEditFile(l => {
        l.composerId !== t || hX(l.path) || s();
      })), n.add(this.composerEventService.onDidFilesChange(l => {
        const u = this.composerDataService.getHandleIfLoaded(t)?.data.gitWorktree?.worktreePath;
        if (!u) return;
        l.affects(st.file(u)) && s();
      }));
      const o = () => this.composerDataService.getHandleIfLoaded(t)?.data.status;
      let a = o();
      return n.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => o()],
        onChange: ({
          deps: [l]
        }) => {
          const c = a === "generating";
          a = l, c && l !== "generating" && s();
        }
      })), e && s(), n;
    }
    async _closeAiOpenedFilesForComposer(t) {
      const e = this.composerDataService.getHandleIfLoaded(t);
      if (e?.data?.status === "generating") return;
      const n = new Set(),
        i = this.composerIdToAiOpenedFiles.get(t);
      if (i) for (const s of i) n.add(s);
      const r = e?.data?.subComposerIds ?? [];
      for (const s of r) {
        const o = this.composerDataService.getHandleIfLoaded(s),
          a = o ? this.composerDataService.getComposerData(o) : void 0;
        if (a && a.status !== "generating") {
          const l = this.composerIdToAiOpenedFiles.get(s);
          if (l) for (const c of l) n.add(c);
        }
      }
      if (n.size > 0) {
        const s = [];
        for (const o of n) {
          const a = st.parse(o),
            l = this.editorService.activeEditor,
            c = this.editorService.findEditors(a).filter(({
              editor: u
            }) => u !== l);
          s.push(...c);
        }
        s.length > 0 && (await this.editorService.closeEditors(s));
      }
      this.composerIdToAiOpenedFiles.delete(t);
      for (const s of r) this.composerIdToAiOpenedFiles.delete(s);
    }
    _handleDiffResolved(t) {
      const e = t.inlineDiff.composerMetadata?.composerId;
      if (!e || !(Lh(this.storageService, "unifiedAppLayout") === Mj.Agent)) return;
      const i = this.composerDataService.getHandleIfLoaded(e);
      (i ? this.composerCodeBlockService.getAllInlineDiffs(i) : []).length === 0 && this._closeAiOpenedFilesForComposer(e);
    }
    async _resolveValidTargetBranch(t) {
      const e = t?.trim();
      if (e && e !== "HEAD") return e;
      const n = await this.gitContextService.getCurrentBranch().catch(() => {});
      if (n && n.trim() && n !== "HEAD") return n.trim();
      const i = await this.gitContextService.getDefaultBranch({
        withoutOrigin: !0
      }).catch(() => {});
      if (i && i.trim() && i !== "HEAD") return i.trim();
      throw new Error("Could not resolve a valid target branch");
    }
    async applyWorktreeToCurrentBranch(t) {
      const e = this.composerDataService.resolveComposerIdToSelected(t);
      await this._applyWorktreeToCurrentBranchViaMerge(e);
    }
    _getWorkspaceUriFromWorktreeUri(t, e, n, i) {
      const r = t.scheme === "file" ? st.file(e.worktreePath) : st.from({
          scheme: t.scheme,
          authority: t.authority,
          path: e.worktreePath
        }),
        s = Iu.relativePath(r, t);
      if (!s) throw new Error(`Failed to map worktree file to workspace: ${t.fsPath}`);
      const o = s.replace(/\\/g, "/");
      if (t.scheme === "file") {
        const a = st.file(n);
        if (i.scheme === "file") {
          if (Iu.isEqualOrParent(i, a)) {
            const u = Iu.relativePath(a, i);
            let d = o;
            if (u && u !== "." && !u.startsWith("..")) {
              const h = u.replace(/\\/g, "/");
              if (o === h) d = "";else if (o.startsWith(`${h}/`)) d = o.slice(h.length + 1);else return Iu.resolvePath(a, o);
            }
            return Iu.resolvePath(i, d);
          }
          if (!Iu.isEqualOrParent(a, i)) return Iu.resolvePath(i, o);
        }
        return Iu.resolvePath(a, o);
      }
      return st.from({
        scheme: i.scheme,
        authority: i.authority,
        path: n.endsWith("/") ? n + o : n + "/" + o
      });
    }
    async _openMainTabsForOpenWorktreeEditors(t) {
      const e = new Map(),
        n = new Map();
      for (const {
        worktreeUri: r,
        workspaceUri: s
      } of t) {
        const o = this.editorService.findEditors(r);
        if (!o.length) continue;
        const a = this.editorService.findEditors(s),
          l = new Set(a.map(c => c.groupId));
        for (const {
          groupId: c,
          editor: u
        } of o) {
          if (l.has(c)) {
            const h = n.get(c) ?? [];
            h.push({
              groupId: c,
              editor: u
            }), n.set(c, h);
            continue;
          }
          const d = e.get(c) ?? [];
          d.push({
            editor: u,
            replacement: {
              resource: s,
              options: {
                preserveFocus: !0,
                revealIfOpened: !0
              }
            }
          }), e.set(c, d);
        }
      }
      for (const [r, s] of e) await this.editorService.replaceEditors(s.map(o => ({
        editor: o.editor,
        replacement: o.replacement
      })), r);
      const i = [];
      for (const [, r] of n) i.push(...r);
      i.length && (await this.editorService.closeEditors(i));
    }
    async undoAllAppliedChanges(t) {
      const e = await this.composerDataService.getComposerHandleById(t);
      if (!e) {
        this._notificationService?.notify?.({
          severity: ii.Error,
          message: "Composer not found"
        });
        return;
      }
      const i = e.data.appliedDiffs?.map(r => ({
        ...r,
        uri: st.revive(r.uri),
        workspaceUri: st.revive(r.workspaceUri),
        renamedFromUri: r.renamedFromUri ? st.revive(r.renamedFromUri) : void 0
      }));
      if (!i || i.length === 0) {
        this.logService.info(`[Composer] Undo All: No applied changes to undo for composer ${t}`), this._notificationService?.notify?.({
          severity: ii.Warning,
          message: "No applied changes to undo"
        });
        return;
      }
      this.composerDataService.updateComposerDataSetStore(e, r => {
        r("isUndoingWorktree", !0);
      }), this.logService.info(`[Composer] Undo All: Starting undo operation for ${i.length} file(s) in composer ${t}`), this.logService.info("[Composer] Undo All: Files to be undone:", i.map(r => ({
        file: Yu(r.workspaceUri.fsPath),
        path: r.workspaceUri.fsPath,
        isNewlyCreated: r.originalContent === ""
      })));
      try {
        let r = 0,
          s = 0;
        for (const d of i) {
          const h = Yu(d.workspaceUri.fsPath),
            p = d.workspaceUri.fsPath;
          try {
            if (d.renamedFromUri) {
              const f = Yu(d.renamedFromUri.fsPath);
              this.logService.info(`[Composer] Undo All: Undoing rename: deleting ${h} and restoring ${f}`), await this.composerFileService.deleteFile({
                uri: d.workspaceUri,
                composerData: void 0
              }), r++, this.logService.info(`[Composer] Undo All: \u2713 Successfully deleted renamed file ${h}`);
              const g = Ar.fromString(d.originalContent);
              await this.composerFileService.writeFile({
                uri: d.renamedFromUri,
                bufferOrReadableOrStream: g,
                composerData: void 0
              }), s++, this.logService.info(`[Composer] Undo All: \u2713 Successfully restored original file ${f}`);
            } else if (d.originalContent === "") this.logService.info(`[Composer] Undo All: Deleting newly created file: ${h} (${p})`), await this.composerFileService.deleteFile({
              uri: d.workspaceUri,
              composerData: void 0
            }), r++, this.logService.info(`[Composer] Undo All: \u2713 Successfully deleted ${h}`);else if (d.newContent === "") {
              this.logService.info(`[Composer] Undo All: Restoring deleted file: ${h} (${p})`);
              const f = Ar.fromString(d.originalContent);
              await this.composerFileService.writeFile({
                uri: d.workspaceUri,
                bufferOrReadableOrStream: f,
                composerData: void 0
              }), s++, this.logService.info(`[Composer] Undo All: \u2713 Successfully restored deleted file ${h}`);
            } else {
              this.logService.info(`[Composer] Undo All: Restoring original content for: ${h} (${p})`);
              const f = Ar.fromString(d.originalContent);
              await this.composerFileService.writeFile({
                uri: d.workspaceUri,
                bufferOrReadableOrStream: f,
                composerData: void 0
              }), s++, this.logService.info(`[Composer] Undo All: \u2713 Successfully restored ${h}`);
            }
          } catch (f) {
            throw this.logService.error(`[Composer] Undo All: \u2717 Failed to undo changes for ${h} (${p}):`, f), new Error(`Failed to undo changes for ${h}: ${f}`);
          }
        }
        const o = e.data.reservedWorktree,
          a = !!e.data.gitWorktree;
        this.composerDataService.updateComposerDataSetStore(e, d => {
          d("appliedDiffs", void 0), d("applied", !1), !a && o && d("gitWorktree", {
            ...o
          }), o && d("reservedWorktree", void 0);
        }), !a && o && this.composerDataService.fireWorktreeChanged(t, o.worktreePath);
        const l = this.composerUtilsService.getBestOfNGroupId(t),
          c = e.data.initialBestOfNAgentRequestId;
        if (this.analyticsService.trackEvent("git_worktree.undo_clicked", {
          modelName: e.data.modelConfig.modelName,
          bestOfNSubmitId: l,
          initialAgentRequestId: c
        }), !!e.data.createdFromBackgroundAgent?.bcId) {
          const d = this.getBackgroundAgentMetadata(e);
          this.telemService.recordCppSessionEvent({
            case: "worktreeEvent",
            event: {
              eventType: gvn.UNDO_APPLY,
              modelName: e.data.modelConfig.modelName,
              bestOfNGroupId: d.bestOfNGroupId,
              allWorktreePaths: [],
              appliedWorktreePath: void 0,
              worktreeComposerMappings: [],
              backgroundAgentComposerMappings: d.backgroundAgentComposerMappings,
              appliedComposerId: e.data.composerId
            }
          });
        } else {
          const d = this.getWorktreeMetadata(e);
          this.telemService.recordCppSessionEvent({
            case: "worktreeEvent",
            event: {
              eventType: gvn.UNDO_APPLY,
              modelName: e.data.modelConfig.modelName,
              bestOfNGroupId: d.bestOfNGroupId,
              allWorktreePaths: d.allWorktreePaths,
              appliedWorktreePath: d.currentWorktreePath,
              worktreeComposerMappings: d.worktreeComposerMappings,
              backgroundAgentComposerMappings: [],
              appliedComposerId: e.data.composerId
            }
          });
        }
        this._notificationService?.notify?.({
          severity: ii.Info,
          message: `Successfully undid changes to ${i.length} file(s)`
        }), this.logService.info(`[Composer] Undo All: \u2713 Successfully completed undo operation - deleted ${r} file(s), restored ${s} file(s)`);
      } catch (r) {
        const s = `Failed to undo applied changes: ${r}`;
        throw this.logService.error("[Composer] Undo All: \u2717 Undo operation failed:", r), this._notificationService?.notify?.({
          severity: ii.Error,
          message: s
        }), r;
      } finally {
        this.composerDataService.updateComposerDataSetStore(e, r => {
          r("isUndoingWorktree", !1);
        });
      }
    }