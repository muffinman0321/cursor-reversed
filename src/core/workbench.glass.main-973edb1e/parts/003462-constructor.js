constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W) {
    super(), this._storageService = t, this._workspaceContextService = e, this._reactiveStorageService = n, this._instantiationService = i, this.composerTextModelService = r, this._composerEventService = s, this._composerFileService = o, this._paneCompositePartService = a, this._viewsService = l, this._viewDescriptorService = c, this._commandService = u, this._environmentService = d, this._composerCheckpointStorageService = h, this._composerMessageStorageService = p, this._composerCodeBlockDiffStorageService = f, this._composerCodeBlockPartialInlineDiffFatesStorageService = g, this._modelConfigService = _, this._gitContextService = b, this._notificationService = y, this.instantiationService = S, this.reactiveStorageService = k, this._fileService = w, this._pathService = T, this._worktreeManagerService = I, this._experimentService = A, this._transcriptVisibilityService = P, this._cursorAuthenticationService = M, this._configurationService = N, this._asyncOperationRegistry = O, this._clientNumericMetricsService = U, this._metricsService = j, this._devConsoleService = $, this._logService = H, this._composerLogService = W, this._planReferencesIndex = new Map(), this._bubbleIndexCacheByComposerId = new Map(), this._loadedConversationCacheByComposerId = new Map(), this._ensureBubbleBodiesQueueByComposerId = new Map(), this._legacyTaskV2MigrationsInFlight = new Set(), this._ownLoadedComposers = Fif(this._composerLogService), this._onDidChangeLastFocusedComposerId = this._register(new Ze()), this.onDidChangeLastFocusedComposerId = this._onDidChangeLastFocusedComposerId.event, this._onDidChangeComposerWorktree = this._register(new Ze()), this.onDidChangeComposerWorktree = this._onDidChangeComposerWorktree.event, this._composerDisposableMap = this._register(new ua()), this._activeCanvasWatchers = new Map(), this._loadingCapabilities = new Set(), this._initialHumanRecoveryPromises = new Map(), this._headersDirty = !0, this._suppressHeadersDirty = !1, this._headerTableSnapshot = new Map(), this._headerTableSentinelCounter = 0, this._deferredHeaderPreviewReleaseDisposables = this._register(new ua()), this._headerPreviewReleaseEpochByComposerId = new Map(), this.getComposerRetentionSnapshot = () => {
      const te = Date.now();
      return ws(() => {
        const ie = [],
          re = {
            selectedComposerId: this.selectedComposerId
          };
        for (const se of this.loadedComposers.ids) {
          const oe = Jc(this.loadedComposers.byId)[se];
          oe && ie.push(Jr0(oe, this.composerDataHandleManager.getHandleLifecycle(se), te, re));
        }
        return ie;
      });
    }, this._previousTickZombieComposerIds = new Set(), this._sentryReportedZombieComposerIds = new Set(), this._recentlyHiddenComposerIds = [], this._pendingPersistEvictions = this._register(new ua()), this._hintRecomputeLenByBubble = new Map(), this._register(this._transcriptVisibilityService.onDidHideTranscript(te => this._onTranscriptHidden(te))), this._register(this._composerEventService.onDidPersistComposer(({
      composerId: te
    }) => this._onComposerPersisted(te))), this._register(this._viewsService.onDidChangeFocusedView(te => {
      const ie = this._viewsService.getFocusedView();
      if (!ie) return;
      const re = this.getComposerIdFromViewId(ie.id);
      re && this.setLastFocusedComposerId(re);
    })), this._register(this._viewsService.onDidChangeViewContainerVisibility(({
      id: te,
      visible: ie,
      location: re
    }) => {
      if (!ie || re !== 2) return;
      const se = this._viewDescriptorService.getViewContainerById(te);
      if (!se) return;
      const oe = this.getComposerIdFromViewContainer(se);
      oe && this.setLastFocusedComposerId(oe);
    })), this._register(this._composerEventService.onNewFileDeleted(async te => {
      const ie = this.getHandleIfLoaded(te.composerId),
        re = ie ? this.getComposerData(ie) : void 0;
      if (!re || !ie) return;
      const se = re.newlyCreatedFiles?.filter(ce => ce.uri.toString() !== te.uri.toString()) ?? [];
      let oe = Jc(re.newlyCreatedFolders) ?? [];
      const le = oe.filter(ce => te.uri.toString().startsWith(ce.uri.toString()));
      for (const ce of le) ((await this._composerFileService.resolve({
        uri: ce.uri,
        options: {
          resolveMetadata: !0
        },
        composerData: re
      })).children ?? []).filter(ue => !ue.isDirectory).length === 0 && (await this._composerFileService.deleteFolder({
        uri: ce.uri,
        composerData: re,
        useTrash: !0
      }), oe = oe.filter(ue => ue.uri.toString() !== ce.uri.toString()));
      this.updateComposerData(ie, {
        newlyCreatedFiles: se,
        newlyCreatedFolders: oe
      });
    })), this._register(this._fileService.onDidFilesChange(te => {
      this.clearWatchedActiveCanvasesAfterDelete(te);
    })), this._register(this._composerEventService.onDidDeleteCanvasFile(({
      resource: te
    }) => {
      this.clearLoadedActiveCanvasesAfterDelete(te);
    }));
    const z = [];
    let K = !1;
    this.composerDataHandleManager = this._register(t3k(this._instantiationService, te => {
      K ? this.composerWasLoadedHook(te) : z.push(te);
    }, this.composerWasUnloadedHook.bind(this), this._ownLoadedComposers, te => this._composerEventService.fireDidPersistComposer({
      composerId: te
    }))), this._register(this._devConsoleService.register("solidLeakStats", () => ({
      totalObservers: typeof b$e == "function" ? b$e() : void 0,
      loadedComposers: this.loadedComposers.ids.length,
      loadedComposerIds: [...this.loadedComposers.ids],
      retention: this.getComposerRetentionSnapshot(),
      diagnostics: void 0
    }))), globalThis.__SSG_COMPOSER_PROVIDER__ = {
      getStates: () => this.loadedComposers.ids.map(te => {
        const ie = this.loadedComposers.byId[te],
          re = te === this.selectedComposerId ? "focused" : ie?.status === "generating" ? "generating" : "loaded";
        return {
          id: te,
          title: this.getComposerTitle(te),
          state: re
        };
      })
    };
    let G;
    [this.allComposersData, this.setAllComposersData, this.resetComposers, G] = nIk(this._storageService, this._reactiveStorageService, this._workspaceContextService, this._modelConfigService, this.composerDataHandleManager, this.composerDataStorageID, this._environmentService.isGlass === !0, NP(this._storageService, this._experimentService), this._composerLogService, () => {
      this._suppressHeadersDirty || (this._headersDirty = !0);
    }, (te, ie) => this._clientNumericMetricsService.report(te, ie), this.isGlassHeaderPaginationEnabled(), () => this._migrateHeadersToTableIfNeeded()), K = !0;
    for (const te of z) this.composerWasLoadedHook(te);
    this._initialComposerDataLoadPromise = G, G.finally(() => {
      this._initialComposerDataLoadPromise = void 0, G = void 0;
    }), this._rebuildPlanReferencesIndexFromHeaders(), this._register(_4(Ut, () => {
      this._deleteLegacyRowHeights(), this._isTranscriptHeightTailEnabled() && XEs(this._environmentService).prune(this._storageService);
    })), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this));
    const Y = [],
      Q = new Rke(),
      X = async () => {
        const te = Date.now();
        await new Promise(le => setTimeout(le, 0)), G && (await G);
        const ie = Y.splice(0),
          re = new Set(),
          se = [],
          oe = [];
        for (const le of ie.reverse()) re.has(le.composerId) || (re.add(le.composerId), le.type === "add" && se.push(le.composerId), le.type === "remove" && oe.push(le.composerId));
        oe.length > 0 && Am(() => {
          this.setAllComposersData("lastFocusedComposerIds", le => le.filter(ce => !oe.includes(ce))), this.setAllComposersData("selectedComposerIds", le => le.filter(ce => !oe.includes(ce)));
        });
      };
    this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.allComposersData.selectedComposerIds, () => this.allComposersData.lastFocusedComposerIds],
      onChange: ({
        deps: te
      }) => {
        const [ie, re] = te,
          se = new Set(ie),
          oe = re.filter(le => se.has(le));
        oe.length !== re.length && this.setAllComposersData("lastFocusedComposerIds", oe);
      },
      runNowToo: !0
    }), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.getActiveCanvasWatchKeys()],
      onChange: () => {
        this.refreshActiveCanvasWatchers();
      },
      runNowToo: !0
    }), this._environmentService.isGlass || this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.allComposersData.selectedComposerIds],
      onChange: async ({
        deps: te,
        prevDeps: ie
      }) => {
        const re = te[0],
          se = ie?.[0] ?? [];
        re.filter(oe => !se.includes(oe)).forEach(oe => Y.push({
          type: "add",
          composerId: oe
        })), se.filter(oe => !re.includes(oe)).forEach(oe => Y.push({
          type: "remove",
          composerId: oe
        })), Y.length > 0 && Q.queue(X);
      },
      runNowToo: !0
    });
    for (const te of Wsn.registeredActions) te(this._reactiveStorageService, this);
    if (!this._environmentService.isGlass) {
      const te = this._register(new Pt());
      this._register(this._storageService.onDidChangeValue(-1, sns, te)(() => {
        this.syncComposerHeadersFromCanonicalStorage();
      }));
    }
    this._register(this._storageService.onWillSaveState(() => {
      this.saveComposers();
    })), this._register(this._storageService.cursorDiskKVOnShouldSave(async te => {
      te === uve.SHUTDOWN && this._isTranscriptHeightTailEnabled() && (await XEs(this._environmentService).save(this._storageService));
    })), this._register(new JE()).cancelAndSet(() => {
      this._reportComposerRetentionMetrics();
    }, $Ab);
  }
  get loadedComposers() {
    return this._ownLoadedComposers;
  }
  fireWorktreeChanged(t, e) {
    this._onDidChangeComposerWorktree.fire({
      composerId: t,
      worktreePath: e
    });
  }
  getComposerIdFromViewId(t) {
    const e = pD + ".";
    if (t.startsWith(e)) return t.slice(e.length);
  }
  getComposerIdFromViewContainer(t) {
    const n = Ui.as(uC.ViewsRegistry).getViews(t)[0];
    if (n) return this.getComposerIdFromViewId(n.id);
  }
  scanLoadedComposersForBackgroundAgentId(t) {
    const e = this.getLoadedComposers();
    for (const n of e) {
      const i = this.getHandleIfLoaded(n),
        r = i ? this.getComposerData(i) : void 0;
      if (r?.createdFromBackgroundAgent?.bcId === t && r.createdFromBackgroundAgent.shouldStreamMessages) return n;
    }
  }
  scanAllComposersForBackgroundAgentId(t) {
    const e = this.allComposersData.allComposers.find(n => n.createdFromBackgroundAgent?.bcId === t && n.createdFromBackgroundAgent.shouldStreamMessages);
    return e ? e.composerId : this.scanLoadedComposersForBackgroundAgentId(t);
  }
  findComposerIdsByBackgroundAgentIds(t) {
    const e = new Map();
    if (t.size === 0) return e;
    for (const n of Jc(this.allComposersData.allComposers)) {
      const i = n.createdFromBackgroundAgent?.bcId;
      i !== void 0 && n.createdFromBackgroundAgent?.shouldStreamMessages && t.has(i) && !e.has(i) && e.set(i, n.composerId);
    }
    for (const n of this.getLoadedComposers()) {
      const i = this.getHandleIfLoaded(n),
        r = i ? this.getComposerData(i) : void 0,
        s = r?.createdFromBackgroundAgent?.bcId;
      s !== void 0 && r?.createdFromBackgroundAgent?.shouldStreamMessages && t.has(s) && !e.has(s) && e.set(s, n);
    }
    return e;
  }
  getComposerTitle(t) {
    try {
      const e = this.getHandleIfLoaded(t),
        n = e ? this.getComposerData(e) : void 0;
      if (n) return n.name ?? dKi;
      {
        const i = this.allComposersData.allComposers.find(r => r.composerId === t);
        if (i) return i.name ?? dKi;
      }
      return dKi;
    } catch (e) {
      return this._composerLogService.error("[composer] error getting composer title", e), dKi;
    }
  }
  resolveComposerIdToSelected(t) {
    return t;
  }
  setLastFocusedComposerId(t) {
    const e = this.allComposersData.selectedComposerIds[0];
    if (e && e !== t) try {
      const o = this.getHandleIfLoaded(e),
        a = o ? this.getComposerData(o) : void 0;
      if (o && a && Fts(a)) {
        const l = Bts(a);
        this.updateComposerData(o, {
          subtitle: l,
          isDraft: !0
        }), this.setAllComposersData("allComposers", c => c.composerId === e, {
          subtitle: l,
          isDraft: !0
        });
      }
    } catch (o) {
      this._composerLogService.error("[composer] error handling draft subtitle:", o);
    }
    const n = ws(() => this.getHandleIfLoaded(t)),
      i = n ? this.getComposerData(n) : void 0,
      s = (i?.isBestOfNSubcomposer ?? !1) && i?.subagentInfo?.parentComposerId ? i.subagentInfo.parentComposerId : t;
    this.setAllComposersData("lastFocusedComposerIds", o => {
      if (o[0] === s && !o.includes(s, 1)) return o;
      const a = o.filter(l => l !== s);
      return [s, ...a];
    }), this.setAllComposersData("selectedComposerIds", o => {
      if (o && o[0] === s && !o.includes(s, 1)) return o;
      const a = (o ?? []).filter(l => l !== s);
      return [s, ...a];
    }), this._onDidChangeLastFocusedComposerId.fire(t), this.setAllComposersData("allComposers", o => o.composerId === t, {
      hasUnreadMessages: !1
    }), setTimeout(async () => {
      try {
        const o = this.getHandleIfLoaded(t);
        o && this.updateComposerData(o, {
          hasUnreadMessages: !1
        });
      } catch (o) {
        this._composerLogService.error("[composer] error clearing unread messages", o);
      }
    }, 5);
  }
  get selectedComposerIdIfAvailable() {
    const t = this.allComposersData.selectedComposerIds,
      n = this.allComposersData.lastFocusedComposerIds.find(r => t.includes(r));
    if (n) return n;
    const i = this._paneCompositePartService.getLastActivePaneCompositeId(2);
    if (i) {
      const r = this._viewDescriptorService.getViewContainerById(i);
      if (r) {
        const s = this.getComposerIdFromViewContainer(r);
        if (s && t.includes(s)) return s;
      }
    }
    if (t.length > 0) return t[0];
    if (this.allComposersData.allComposers.length > 0) {
      const r = this.allComposersData.allComposers[0];
      if (r) return r.composerId;
    }
  }
  get selectedComposerId() {
    const t = this.selectedComposerIdIfAvailable;
    return t !== void 0 ? t : (this._composerLogService.info("[composer] no composers found, resetting"), this.resetComposers().composerId);
  }
  get selectedComposerIds() {
    return this.allComposersData.selectedComposerIds;
  }
  get composerDataStorageID() {
    return Nni;
  }
  async _ensureInitialHumanRecovery(t) {
    if (!OGc(t.data.fullConversationHeadersOnly)) return;
    const e = this._initialHumanRecoveryPromises.get(t.composerId);
    if (e !== void 0) {
      await e;
      return;
    }
    if (!this._privacyAllowsInitialHumanRecovery()) return;
    const n = this._recoverInitialHumanForHandle(t);
    this._initialHumanRecoveryPromises.set(t.composerId, n), !(await n) && this._initialHumanRecoveryPromises.get(t.composerId) === n && this._initialHumanRecoveryPromises.delete(t.composerId);
  }
  _privacyAllowsInitialHumanRecovery() {
    switch (this._cursorAuthenticationService.userPrivacyModeRawEnum()) {
      case uu.NO_TRAINING:
      case uu.USAGE_DATA_TRAINING_ALLOWED:
      case uu.USAGE_CODEBASE_TRAINING_ALLOWED:
        return !0;
      default:
        return !1;
    }
  }
  async _recoverInitialHumanForHandle(t) {
    const e = t.data;
    if (!OGc(e.fullConversationHeadersOnly) || e.workspaceIdentifier === void 0 || !Kl(e.workspaceIdentifier)) return !0;
    let n;
    try {
      n = await PrI({
        conversationId: e.composerId,
        workspaceUri: e.workspaceIdentifier.uri,
        pathService: this._pathService,
        fileService: this._fileService
      });
    } catch {
      return !1;
    }
    const i = t.data,
      r = NrI({
        composerId: i.composerId,
        existingHeaders: i.fullConversationHeadersOnly,
        existingMap: i.conversationMap,
        transcriptContent: n
      });
    return r.kind !== "recovered" || t.setData({
      fullConversationHeadersOnly: [...r.headers],
      conversationMap: {
        ...r.conversationMap
      }
    }), !0;
  }
  loadComposerCapabilities(t) {
    const e = t.composerId;
    if (this._loadingCapabilities.has(e)) return;
    const n = this.getComposerData(t);
    if (n) {
      this._loadingCapabilities.add(e);
      try {
        if (n.capabilities !== void 0 && n.capabilities.every(i => i instanceof lie) && n.capabilities.length > 0) {
          this.restorePendingDecisionsForQuestionnaires(t);
          return;
        }
        this.updateComposerDataSetStore(t, i => {
          const r = mbe(this.instantiationService, t.composerId, {
            savedCapabilityData: n.capabilities,
            providedHandle: t instanceof rnl ? void 0 : t
          });
          i("capabilities", r);
          const s = ws(() => this.getComposerData(t)?.capabilities),
            o = new Set(s ?? []),
            a = r.filter(l => !o.has(l));
          a.length > 0 && (lns(a), a.length === r.length) || setTimeout(() => {
            this.restorePendingDecisionsForQuestionnaires(t);
          }, 0);
        });
      } finally {
        this._loadingCapabilities.delete(e);
      }
    }
  }
  restorePendingDecisionsForQuestionnaires(t) {
    const e = this.getComposerData(t);
    if (!e) return;
    const n = e.capabilities?.find(i => i instanceof lie && i.type === lo.TOOL_FORMER);
    n && n.restorePendingDecisionsForUnansweredQuestionnaires();
  }
  async updateComposerDataAsync(t, e, n) {
    var i = [];
    try {
      const o = $ee(i, Rre(n, "ComposerDataService.updateComposerDataAsync")),
        a = await this.getComposerHandleById(t);
      a && e(a.setData);
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      Hee(i, r, s);
    }
  }
  dispose() {
    this.clearActiveCanvasWatchers(), this._bubbleIndexCacheByComposerId.clear(), this._loadedConversationCacheByComposerId.clear(), super.dispose();
  }
  getHandleIfLoaded(t) {
    return this.composerDataHandleManager.getHandleIfLoaded(t);
  }
  unloadComposer(t) {
    return this.composerDataHandleManager.unloadComposer(t);
  }
  async getOrLoadOfsContent(t, e) {
    const i = this.getHandleIfLoaded(t)?.data.originalFileStates[e]?.content;
    return i !== void 0 ? i : this.composerDataHandleManager.loadOfsContent(t, e);
  }
  getHandleIfLoadedReactive(t) {
    if (this.loadedComposers.getById(t)) return this.getHandleIfLoaded(t);
  }
  getRootHandle(t) {
    const e = this.getComposerData(t);
    if (e) {
      if (e.isBestOfNSubcomposer === !0 && e.subagentInfo?.parentComposerId) {
        const n = e.subagentInfo.parentComposerId;
        return this.getHandleIfLoaded(n);
      }
      return t;
    }
  }
  getLoadedSubComposerHandles(t) {
    const e = this.getComposerData(t);
    if (!e) return [];
    const n = e.subComposerIds ?? [],
      i = [];
    for (const r of n) {
      const s = this.getHandleIfLoaded(r);
      s && i.push(s);
    }
    return i;
  }
  composerWasLoadedHook(t) {
    try {
      const e = t.composerId,
        n = () => this.loadedComposers.getById(e),
        i = this.getHandleIfLoaded(e);
      if (i) {
        this.cleanupStaleActiveCanvasForComposer(i);
        const u = Object.values(t.conversationMap ?? {}).filter(d => this._isUnmigratedLegacyTaskV2Message(d)).map(d => d.bubbleId);
        u.length > 0 && this.migrateLegacyInlineTaskV2Subagents(i, u).catch(d => {
          this._logService.error("[composer] legacy TASK_V2 subagent migration failed", d);
        });
      }
      const r = this.allComposersData.allComposers.find(u => u.composerId === t.composerId),
        s = t.gitWorktree !== void 0 || t.worktreeStartedReadOnly === !0;
      r && (r.isWorktree !== s || r.worktreeStartedReadOnly !== t.worktreeStartedReadOnly) && this.setAllComposersData("allComposers", u => u.composerId === t.composerId, {
        isWorktree: s,
        worktreeStartedReadOnly: t.worktreeStartedReadOnly
      });
      const o = t.subComposerIds?.length;
      if (r && r.numSubComposers !== o && this.setAllComposersData("allComposers", u => u.composerId === t.composerId, {
        numSubComposers: o
      }), t.unifiedMode !== r?.unifiedMode && t.unifiedMode !== void 0 && this.setAllComposersData("allComposers", u => u.composerId === t.composerId, {
        unifiedMode: t.unifiedMode
      }), r && t.plan) {
        const u = t.plan.content || "",
          d = Zot(u, t.plan.name),
          h = t.plan.overview ? t.plan.overview.replace(/\s+/g, " ").trim().slice(0, 120) : "",
          p = {
            title: d,
            overview: h,
            composerId: t.composerId
          },
          f = r.authoredPlan;
        (!f || f.title !== p.title || f.overview !== p.overview || f.composerId !== p.composerId) && this.setAllComposersData("allComposers", g => g.composerId === t.composerId, {
          authoredPlan: p
        });
      } else r && !t.plan && r.authoredPlan && this.setAllComposersData("allComposers", u => u.composerId === t.composerId, {
        authoredPlan: void 0
      });
      if (r) {
        const u = [],
          d = new Set(),
          h = g => {
            const _ = st.from(g);
            if (_.scheme === Mt.cursorPlan) {
              const b = _.authority;
              if (b) {
                const y = `composer:${b}`;
                d.has(y) || (d.add(y), u.push({
                  type: "composer",
                  composerId: b
                }));
              }
            } else if (_.scheme === Mt.file && _.path.includes(".cursor/plans/")) {
              const b = `file:${_.toString()}`;
              d.has(b) || (d.add(b), u.push({
                type: "file",
                uri: _.toString()
              }));
            }
          };
        if (t.context?.fileSelections) for (const g of t.context.fileSelections) {
          const _ = g.uri;
          _ && h(_);
        }
        if (t.conversationMap) {
          for (const g of Object.values(ws(() => Jc(t.conversationMap)))) if (g.context?.fileSelections) for (const _ of g.context.fileSelections) {
            const b = _.uri;
            b && h(b);
          }
        }
        const p = r.referencedPlans || [];
        (u.length !== p.length || !u.every((g, _) => {
          const b = p[_];
          return !b || g.type !== b.type ? !1 : g.type === "composer" ? b.type === "composer" && g.composerId === b.composerId : b.type === "file" && g.uri === b.uri;
        })) && this.setAllComposersData("allComposers", g => g.composerId === t.composerId, {
          referencedPlans: u
        }), this._updatePlanReferencesIndex(t.composerId, u);
      }
      (!this._composerDisposableMap.has(t.composerId) || this._composerDisposableMap.get(t.composerId)?.isDisposed === !0) && this._composerDisposableMap.set(t.composerId, new Pt());
      const a = this._composerDisposableMap.get(t.composerId);
      if (!a) {
        this._composerLogService.error("[composer] No store found for composer id: " + t.composerId);
        return;
      }
      const [l, c] = Yt(!1);
      this._environmentService.isGlass && r === void 0 && t.isEphemeral !== !0 && this._adoptStoredHeader(e, a).then(c), a.add(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => {
          const u = n();
          return {
            composerId: e,
            name: u?.name,
            lastUpdatedAt: u?.lastUpdatedAt,
            conversationCheckpointLastUpdatedAt: u?.conversationCheckpointLastUpdatedAt,
            createdAt: u?.createdAt,
            unfinishedRunAt: u === void 0 ? void 0 : Lts(u),
            unifiedMode: u?.unifiedMode,
            hasUnreadMessages: u?.hasUnreadMessages,
            contextUsagePercent: u?.contextUsagePercent,
            hasBlockingPendingActions: u?.hasBlockingPendingActions,
            hasPendingPlan: u?.hasPendingPlan,
            totalLinesAdded: u?.totalLinesAdded,
            totalLinesRemoved: u?.totalLinesRemoved,
            subtitle: u?.subtitle,
            isArchived: u?.isArchived,
            isDraft: u?.isDraft,
            draftTarget: u?.draftTarget,
            gitWorktree: u?.gitWorktree,
            worktreeStartedReadOnly: u?.worktreeStartedReadOnly,
            isSpec: u?.isSpec,
            subagentInfo: u?.subagentInfo,
            createdFromBackgroundAgent: u?.createdFromBackgroundAgent,
            createdFromLocalScheduledTask: u?.createdFromLocalScheduledTask,
            plan: u?.plan,
            conversationMap: u?.conversationMap,
            context: u?.context,
            subComposerIds: u?.subComposerIds,
            filesChangedCount: u?.filesChangedCount,
            isEphemeral: u?.isEphemeral,
            prUrl: u?.prUrl,
            trackedGitRepos: u?.trackedGitRepos,
            isProject: u?.isProject,
            projectIcon: u?.projectIcon,
            projectAppearance: u?.projectAppearance,
            agentLocation: u?.agentLocation,
            agentLocationHistory: u?.agentLocationHistory
          };
        }, l],
        onChange: ({
          deps: u,
          prevDeps: d,
          prevReturnValue: h
        }) => {
          const p = u[0],
            {
              composerId: f,
              name: g,
              lastUpdatedAt: _,
              conversationCheckpointLastUpdatedAt: b,
              createdAt: y,
              unfinishedRunAt: S,
              unifiedMode: k,
              hasUnreadMessages: w,
              contextUsagePercent: T,
              hasBlockingPendingActions: I,
              hasPendingPlan: A,
              totalLinesAdded: P,
              totalLinesRemoved: M,
              subtitle: N,
              isArchived: O,
              isDraft: U,
              draftTarget: j,
              gitWorktree: $,
              worktreeStartedReadOnly: H,
              isSpec: W,
              subagentInfo: z,
              createdFromBackgroundAgent: K,
              createdFromLocalScheduledTask: G,
              plan: Y,
              conversationMap: Q,
              context: X,
              subComposerIds: ee,
              filesChangedCount: te,
              isEphemeral: ie,
              prUrl: re,
              trackedGitRepos: se,
              isProject: oe,
              projectIcon: le,
              projectAppearance: ce,
              agentLocation: ae,
              agentLocationHistory: de
            } = p;
          let ue;
          Y && (ue = ws(() => {
            const ge = Y.content || "",
              _e = Zot(ge, Y.name),
              Ee = Y.overview ? Y.overview.replace(/\s+/g, " ").trim().slice(0, 120) : "";
            return {
              title: _e,
              overview: Ee,
              composerId: f
            };
          }));
          const pe = h?.authoredPlan;
          ue && pe && ue.title === pe.title && ue.overview === pe.overview && ue.composerId === pe.composerId && (ue = pe);
          const me = ws(() => {
              const ge = new Set(),
                _e = [],
                Ee = ye => {
                  const Te = st.from(ye);
                  if (Te.scheme === Mt.cursorPlan) {
                    const Ce = Te.authority;
                    if (Ce) {
                      const De = `composer:${Ce}`;
                      ge.has(De) || (ge.add(De), _e.push({
                        type: "composer",
                        composerId: Ce
                      }));
                    }
                  } else if (Te.scheme === Mt.file && Te.path.includes(".cursor/plans/")) {
                    const Ce = `file:${Te.toString()}`;
                    ge.has(Ce) || (ge.add(Ce), _e.push({
                      type: "file",
                      uri: Te.toString()
                    }));
                  }
                };
              if (X?.fileSelections) for (const ye of X.fileSelections) {
                const Te = ye.uri;
                Te && Ee(Te);
              }
              if (Q) for (const ye of Object.values(ws(() => Jc(Q)))) ws(() => {
                if (ye.context?.fileSelections) for (const Te of ye.context.fileSelections) {
                  const Ce = Te.uri;
                  Ce && Ee(Ce);
                }
              });
              return _e;
            }),
            fe = h?.referencedPlans,
            be = fe && OrI(me, fe) ? fe : me;
          return this.setAllComposersData("allComposers", ge => ge.composerId === f, {
            name: g,
            lastUpdatedAt: _,
            conversationCheckpointLastUpdatedAt: b,
            createdAt: y,
            unfinishedRunAt: S,
            unifiedMode: k,
            hasUnreadMessages: w,
            contextUsagePercent: T,
            hasBlockingPendingActions: I,
            hasPendingPlan: A,
            totalLinesAdded: P,
            totalLinesRemoved: M,
            filesChangedCount: te,
            subtitle: N,
            isDraft: U,
            draftTarget: j,
            isWorktree: $ !== void 0 || H === !0,
            worktreeStartedReadOnly: H,
            isSpec: W,
            isProject: oe,
            projectIcon: le,
            projectAppearance: ce,
            subagentInfo: z,
            createdFromBackgroundAgent: K,
            createdFromLocalScheduledTask: G,
            authoredPlan: ue,
            referencedPlans: be,
            numSubComposers: ee?.length,
            isEphemeral: ie,
            prUrl: re,
            trackedGitRepos: se,
            ...(ae !== void 0 ? {
              agentLocation: ae,
              agentLocationHistory: de
            } : {})
          }), (be !== fe || u[1] !== d?.[1]) && this._updatePlanReferencesIndex(f, be), {
            authoredPlan: ue,
            referencedPlans: be
          };
        }
      })), a.add(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => n()?.name],
        onChange: ({
          deps: u
        }) => {
          const d = u[0];
          this._commandService.executeCommand(ZYr, e, d ?? dKi);
        }
      })), a.add(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => n()?.status],
        onChange: ({
          deps: u
        }) => {
          const d = u[0];
          if (this._commandService.executeCommand(JYr, e, d), d === "none") {
            const h = ws(() => n()?.fullConversationHeadersOnly?.length ?? 0);
            if (h > 0) {
              const p = ws(() => !!n()?.name),
                f = ws(() => n()?.name?.length ?? 0),
                g = ws(() => !!n()?.createdFromBackgroundAgent?.bcId),
                _ = ws(() => !!n()?.pendingBackgroundAgent),
                b = g || _,
                y = new Error().stack;
              mv(new Error("Composer status set to none with existing content"), {
                tags: {
                  client_error_type: "composer_status_reset_to_none",
                  is_background_composer: g,
                  is_pending_background_agent: _,
                  is_background_flow: b
                },
                extra: {
                  composerId: e,
                  messageCount: h,
                  hasName: p,
                  nameLength: f,
                  isBackgroundComposer: g,
                  isPendingBackgroundAgent: _,
                  createdAt: ws(() => n()?.createdAt),
                  lastUpdatedAt: ws(() => n()?.lastUpdatedAt),
                  stackTrace: y
                }
              });
            }
          }
        }
      })), this._composerEventService.fireDidLoadComposer({
        composerId: t.composerId
      });
    } catch (e) {
      this._composerLogService.error("[composer] Error loading composer data:", e);
    }
  }
  composerWasUnloadedHook(t) {
    this._cancelDeferredHeaderGroupingPreviewRelease(t), this._headerPreviewReleaseEpochByComposerId.delete(t), this._composerDisposableMap.deleteAndDispose(t), this._initialHumanRecoveryPromises.delete(t), this._asyncOperationRegistry.clear(t), this._bubbleIndexCacheByComposerId.delete(t), this._loadedConversationCacheByComposerId.delete(t);
  }
  getActiveCanvasWatchKeys() {
    return this.getActiveCanvasWatchEntries().map(({
      key: t
    }) => t).sort();
  }
  getActiveCanvasWatchEntries() {
    return LrI(this.loadedComposers);
  }
  refreshActiveCanvasWatchers() {
    const t = this.getActiveCanvasWatchEntries(),
      e = new Set(t.map(({
        key: n
      }) => n));
    for (const [n, i] of this._activeCanvasWatchers) e.has(n) || (i.disposable.dispose(), this._activeCanvasWatchers.delete(n));
    for (const n of t) this._activeCanvasWatchers.has(n.key) || this._activeCanvasWatchers.set(n.key, {
      key: n.key,
      uri: n.uri,
      disposable: this._fileService.watch(n.uri)
    });
  }
  clearActiveCanvasWatchers() {
    for (const [, t] of this._activeCanvasWatchers) t.disposable.dispose();
    this._activeCanvasWatchers.clear();
  }
  clearWatchedActiveCanvasesAfterDelete(t) {
    if (this._activeCanvasWatchers.size !== 0) for (const e of [...this._activeCanvasWatchers.values()]) t.contains(e.uri, 2) && this.clearLoadedActiveCanvasesAfterDelete(e.uri);
  }
  static registerAction(t) {
    this.registeredActions.push(t);
  }
  get selectedComposer() {
    return this.selectedComposerHandle?.data;
  }
  get selectedComposerHandle() {
    const t = this.selectedComposerId;
    return this.getHandleIfLoadedReactive(t);
  }
  prefetchTranscriptHeightTail(t) {
    this._isTranscriptHeightTailEnabled() && XEs(this._environmentService).prefetch(this._storageService, t);
  }
  _isTranscriptHeightTailEnabled() {
    return LQg(this._experimentService, {
      logExposure: !1
    });
  }
  async getComposerHandleById(t, e) {
    this.prefetchTranscriptHeightTail(t);
    const n = await this.composerDataHandleManager.getHandle(t, void 0, e);
    return n && (await this._ensureInitialHumanRecovery(n), this.loadComposerCapabilities(n)), n;
  }
  async peekComposerModelConfig(t) {
    const e = await this.composerDataHandleManager.peekComposerData(t);
    return e?.source === "memory" ? e.handle.data.modelConfig : e?.data.modelConfig;
  }
  async getSubagentSpanReader(t) {
    const e = await this.composerDataHandleManager.peekComposerData(t);
    let n, i;
    if (e?.source === "memory") n = e.handle, i = n.data;else if (e?.source === "storage") i = e.data;else {
      if (n = await this.getComposerHandleById(t), !n) return;
      i = n.data;
    }
    const r = [...i.fullConversationHeadersOnly],
      s = [...(i.subagentInfo?.toolCallIdHistory ?? [])];
    let o = n === void 0 ? void 0 : i.conversationMap,
      a = !1;
    const l = () => {
      a || (a = !0, n = void 0, o = void 0);
    };
    return {
      headers: r,
      toolCallIdHistory: s,
      peekBubbles: c => {
        if (a) return Promise.reject(new Error(`[composer] Span reader already disposed: ${t}`));
        const u = n === void 0 ? void 0 : this.getComposerData(n)?.conversationMap;
        return WAb(this._composerMessageStorageService, t, u ?? o, c);
      },
      dispose: l,
      [Symbol.dispose]: l
    };
  }
  preloadComposerHandle(t, e = 5e3) {
    this.getComposerHandleById(t).then(async n => {
      await new Promise(i => setTimeout(i, e));
    });
  }
  whenInitialComposerDataLoaded() {
    return this._initialComposerDataLoadPromise ?? Promise.resolve();
  }
  isGlassHeaderPaginationEnabled() {
    return this._environmentService.isGlass === !0 && this._experimentService.checkFeatureGate("glass_composer_header_pagination", {
      disableExposureLog: !1
    });
  }