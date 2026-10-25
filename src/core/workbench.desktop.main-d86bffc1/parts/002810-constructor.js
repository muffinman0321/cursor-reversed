constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y) {
    super(), this._storageService = e, this._workspaceContextService = t, this._reactiveStorageService = n, this._instantiationService = i, this.composerTextModelService = r, this._composerEventService = s, this._composerFileService = o, this._paneCompositePartService = a, this._viewsService = c, this._viewDescriptorService = l, this._commandService = u, this._environmentService = h, this._composerCheckpointStorageService = p, this._composerMessageStorageService = g, this._composerCodeBlockDiffStorageService = f, this._composerCodeBlockPartialInlineDiffFatesStorageService = v, this._modelConfigService = b, this._gitContextService = y, this._notificationService = w, this.instantiationService = E, this.reactiveStorageService = x, this._fileService = A, this._pathService = M, this._worktreeManagerService = D, this._experimentService = L, this._transcriptVisibilityService = O, this._cursorAuthenticationService = F, this._configurationService = H, this._asyncOperationRegistry = B, this._clientNumericMetricsService = G, this._metricsService = j, this._devConsoleService = q, this._logService = z, this._composerLogService = Y, this._planReferencesIndex = new Map(), this._bubbleIndexCacheByComposerId = new Map(), this._loadedConversationCacheByComposerId = new Map(), this._ensureBubbleBodiesQueueByComposerId = new Map(), this._legacyTaskV2MigrationsInFlight = new Set(), this._ownLoadedComposers = juh(this._composerLogService), this._onDidChangeLastFocusedComposerId = this._register(new be()), this.onDidChangeLastFocusedComposerId = this._onDidChangeLastFocusedComposerId.event, this._onDidChangeComposerWorktree = this._register(new be()), this.onDidChangeComposerWorktree = this._onDidChangeComposerWorktree.event, this._composerDisposableMap = this._register(new fo()), this._activeCanvasWatchers = new Map(), this._loadingCapabilities = new Set(), this._initialHumanRecoveryPromises = new Map(), this._headersDirty = !0, this._suppressHeadersDirty = !1, this._headerTableSnapshot = new Map(), this._headerTableSentinelCounter = 0, this._deferredHeaderPreviewReleaseDisposables = this._register(new fo()), this._headerPreviewReleaseEpochByComposerId = new Map(), this.getComposerRetentionSnapshot = () => {
      const oe = Date.now();
      return yr(() => {
        const ce = [],
          le = {
            selectedComposerId: this.selectedComposerId
          };
        for (const ue of this.loadedComposers.ids) {
          const de = xl(this.loadedComposers.byId)[ue];
          de && ce.push(PP_(de, this.composerDataHandleManager.getHandleLifecycle(ue), oe, le));
        }
        return ce;
      });
    }, this._previousTickZombieComposerIds = new Set(), this._sentryReportedZombieComposerIds = new Set(), this._recentlyHiddenComposerIds = [], this._pendingPersistEvictions = this._register(new fo()), this._hintRecomputeLenByBubble = new Map(), this._register(this._transcriptVisibilityService.onDidHideTranscript(oe => this._onTranscriptHidden(oe))), this._register(this._composerEventService.onDidPersistComposer(({
      composerId: oe
    }) => this._onComposerPersisted(oe))), this._register(this._viewsService.onDidChangeFocusedView(oe => {
      const ce = this._viewsService.getFocusedView();
      if (!ce) return;
      const le = this.getComposerIdFromViewId(ce.id);
      le && this.setLastFocusedComposerId(le);
    })), this._register(this._viewsService.onDidChangeViewContainerVisibility(({
      id: oe,
      visible: ce,
      location: le
    }) => {
      if (!ce || le !== 2) return;
      const ue = this._viewDescriptorService.getViewContainerById(oe);
      if (!ue) return;
      const de = this.getComposerIdFromViewContainer(ue);
      de && this.setLastFocusedComposerId(de);
    })), this._register(this._composerEventService.onNewFileDeleted(async oe => {
      const ce = this.getHandleIfLoaded(oe.composerId),
        le = ce ? this.getComposerData(ce) : void 0;
      if (!le || !ce) return;
      const ue = le.newlyCreatedFiles?.filter(fe => fe.uri.toString() !== oe.uri.toString()) ?? [];
      let de = xl(le.newlyCreatedFolders) ?? [];
      const pe = de.filter(fe => oe.uri.toString().startsWith(fe.uri.toString()));
      for (const fe of pe) ((await this._composerFileService.resolve({
        uri: fe.uri,
        options: {
          resolveMetadata: !0
        },
        composerData: le
      })).children ?? []).filter(ye => !ye.isDirectory).length === 0 && (await this._composerFileService.deleteFolder({
        uri: fe.uri,
        composerData: le,
        useTrash: !0
      }), de = de.filter(ye => ye.uri.toString() !== fe.uri.toString()));
      this.updateComposerData(ce, {
        newlyCreatedFiles: ue,
        newlyCreatedFolders: de
      });
    })), this._register(this._fileService.onDidFilesChange(oe => {
      this.clearWatchedActiveCanvasesAfterDelete(oe);
    })), this._register(this._composerEventService.onDidDeleteCanvasFile(({
      resource: oe
    }) => {
      this.clearLoadedActiveCanvasesAfterDelete(oe);
    }));
    const Z = [];
    let X = !1;
    this.composerDataHandleManager = this._register(ms_(this._instantiationService, oe => {
      X ? this.composerWasLoadedHook(oe) : Z.push(oe);
    }, this.composerWasUnloadedHook.bind(this), this._ownLoadedComposers, oe => this._composerEventService.fireDidPersistComposer({
      composerId: oe
    }))), this._register(this._devConsoleService.register("solidLeakStats", () => ({
      totalObservers: typeof zYe == "function" ? zYe() : void 0,
      loadedComposers: this.loadedComposers.ids.length,
      loadedComposerIds: [...this.loadedComposers.ids],
      retention: this.getComposerRetentionSnapshot(),
      diagnostics: void 0
    }))), globalThis.__SSG_COMPOSER_PROVIDER__ = {
      getStates: () => this.loadedComposers.ids.map(oe => {
        const ce = this.loadedComposers.byId[oe],
          le = oe === this.selectedComposerId ? "focused" : ce?.status === "generating" ? "generating" : "loaded";
        return {
          id: oe,
          title: this.getComposerTitle(oe),
          state: le
        };
      })
    };
    let K;
    [this.allComposersData, this.setAllComposersData, this.resetComposers, K] = JYv(this._storageService, this._reactiveStorageService, this._workspaceContextService, this._modelConfigService, this.composerDataHandleManager, this.composerDataStorageID, this._environmentService.isGlass === !0, aI(this._storageService, this._experimentService), this._composerLogService, () => {
      this._suppressHeadersDirty || (this._headersDirty = !0);
    }, (oe, ce) => this._clientNumericMetricsService.report(oe, ce), this.isGlassHeaderPaginationEnabled(), () => this._migrateHeadersToTableIfNeeded()), X = !0;
    for (const oe of Z) this.composerWasLoadedHook(oe);
    this._initialComposerDataLoadPromise = K, K.finally(() => {
      this._initialComposerDataLoadPromise = void 0, K = void 0;
    }), this._rebuildPlanReferencesIndexFromHeaders(), this._register(YO(rn, () => {
      this._deleteLegacyRowHeights(), this._isTranscriptHeightTailEnabled() && dwr(this._environmentService).prune(this._storageService);
    })), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this));
    const Q = [],
      te = new qre(),
      ee = async () => {
        const oe = Date.now();
        await new Promise(pe => setTimeout(pe, 0)), K && (await K);
        const ce = Q.splice(0),
          le = new Set(),
          ue = [],
          de = [];
        for (const pe of ce.reverse()) le.has(pe.composerId) || (le.add(pe.composerId), pe.type === "add" && ue.push(pe.composerId), pe.type === "remove" && de.push(pe.composerId));
        de.length > 0 && bh(() => {
          this.setAllComposersData("lastFocusedComposerIds", pe => pe.filter(fe => !de.includes(fe))), this.setAllComposersData("selectedComposerIds", pe => pe.filter(fe => !de.includes(fe)));
        });
      };
    this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.allComposersData.selectedComposerIds, () => this.allComposersData.lastFocusedComposerIds],
      onChange: ({
        deps: oe
      }) => {
        const [ce, le] = oe,
          ue = new Set(ce),
          de = le.filter(pe => ue.has(pe));
        de.length !== le.length && this.setAllComposersData("lastFocusedComposerIds", de);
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
        deps: oe,
        prevDeps: ce
      }) => {
        const le = oe[0],
          ue = ce?.[0] ?? [];
        le.filter(de => !ue.includes(de)).forEach(de => Q.push({
          type: "add",
          composerId: de
        })), ue.filter(de => !le.includes(de)).forEach(de => Q.push({
          type: "remove",
          composerId: de
        })), Q.length > 0 && te.queue(ee);
      },
      runNowToo: !0
    });
    for (const oe of vRt.registeredActions) oe(this._reactiveStorageService, this);
    if (!this._environmentService.isGlass) {
      const oe = this._register(new We());
      this._register(this._storageService.onDidChangeValue(-1, mgo, oe)(() => {
        this.syncComposerHeadersFromCanonicalStorage();
      }));
    }
    this._register(this._storageService.onWillSaveState(() => {
      this.saveComposers();
    })), this._register(this._storageService.cursorDiskKVOnShouldSave(async oe => {
      oe === TY.SHUTDOWN && this._isTranscriptHeightTailEnabled() && (await dwr(this._environmentService).save(this._storageService));
    })), this._register(new CI()).cancelAndSet(() => {
      this._reportComposerRetentionMetrics();
    }, lSm);
  }
  get loadedComposers() {
    return this._ownLoadedComposers;
  }
  fireWorktreeChanged(e, t) {
    this._onDidChangeComposerWorktree.fire({
      composerId: e,
      worktreePath: t
    });
  }
  getComposerIdFromViewId(e) {
    const t = gA + ".";
    if (e.startsWith(t)) return e.slice(t.length);
  }
  getComposerIdFromViewContainer(e) {
    const n = yn.as(Am.ViewsRegistry).getViews(e)[0];
    if (n) return this.getComposerIdFromViewId(n.id);
  }
  scanLoadedComposersForBackgroundAgentId(e) {
    const t = this.getLoadedComposers();
    for (const n of t) {
      const i = this.getHandleIfLoaded(n),
        r = i ? this.getComposerData(i) : void 0;
      if (r?.createdFromBackgroundAgent?.bcId === e && r.createdFromBackgroundAgent.shouldStreamMessages) return n;
    }
  }
  scanAllComposersForBackgroundAgentId(e) {
    const t = this.allComposersData.allComposers.find(n => n.createdFromBackgroundAgent?.bcId === e && n.createdFromBackgroundAgent.shouldStreamMessages);
    return t ? t.composerId : this.scanLoadedComposersForBackgroundAgentId(e);
  }
  findComposerIdsByBackgroundAgentIds(e) {
    const t = new Map();
    if (e.size === 0) return t;
    for (const n of xl(this.allComposersData.allComposers)) {
      const i = n.createdFromBackgroundAgent?.bcId;
      i !== void 0 && n.createdFromBackgroundAgent?.shouldStreamMessages && e.has(i) && !t.has(i) && t.set(i, n.composerId);
    }
    for (const n of this.getLoadedComposers()) {
      const i = this.getHandleIfLoaded(n),
        r = i ? this.getComposerData(i) : void 0,
        s = r?.createdFromBackgroundAgent?.bcId;
      s !== void 0 && r?.createdFromBackgroundAgent?.shouldStreamMessages && e.has(s) && !t.has(s) && t.set(s, n);
    }
    return t;
  }
  getComposerTitle(e) {
    try {
      const t = this.getHandleIfLoaded(e),
        n = t ? this.getComposerData(t) : void 0;
      if (n) return n.name ?? $zn;
      {
        const i = this.allComposersData.allComposers.find(r => r.composerId === e);
        if (i) return i.name ?? $zn;
      }
      return $zn;
    } catch (t) {
      return this._composerLogService.error("[composer] error getting composer title", t), $zn;
    }
  }
  resolveComposerIdToSelected(e) {
    return e;
  }
  setLastFocusedComposerId(e) {
    const t = this.allComposersData.selectedComposerIds[0];
    if (t && t !== e) try {
      const o = this.getHandleIfLoaded(t),
        a = o ? this.getComposerData(o) : void 0;
      if (o && a && tKi(a)) {
        const c = nKi(a);
        this.updateComposerData(o, {
          subtitle: c,
          isDraft: !0
        }), this.setAllComposersData("allComposers", l => l.composerId === t, {
          subtitle: c,
          isDraft: !0
        });
      }
    } catch (o) {
      this._composerLogService.error("[composer] error handling draft subtitle:", o);
    }
    const n = yr(() => this.getHandleIfLoaded(e)),
      i = n ? this.getComposerData(n) : void 0,
      s = (i?.isBestOfNSubcomposer ?? !1) && i?.subagentInfo?.parentComposerId ? i.subagentInfo.parentComposerId : e;
    this.setAllComposersData("lastFocusedComposerIds", o => {
      if (o[0] === s && !o.includes(s, 1)) return o;
      const a = o.filter(c => c !== s);
      return [s, ...a];
    }), this.setAllComposersData("selectedComposerIds", o => {
      if (o && o[0] === s && !o.includes(s, 1)) return o;
      const a = (o ?? []).filter(c => c !== s);
      return [s, ...a];
    }), this._onDidChangeLastFocusedComposerId.fire(e), this.setAllComposersData("allComposers", o => o.composerId === e, {
      hasUnreadMessages: !1
    }), setTimeout(async () => {
      try {
        const o = this.getHandleIfLoaded(e);
        o && this.updateComposerData(o, {
          hasUnreadMessages: !1
        });
      } catch (o) {
        this._composerLogService.error("[composer] error clearing unread messages", o);
      }
    }, 5);
  }
  get selectedComposerIdIfAvailable() {
    const e = this.allComposersData.selectedComposerIds,
      n = this.allComposersData.lastFocusedComposerIds.find(r => e.includes(r));
    if (n) return n;
    const i = this._paneCompositePartService.getLastActivePaneCompositeId(2);
    if (i) {
      const r = this._viewDescriptorService.getViewContainerById(i);
      if (r) {
        const s = this.getComposerIdFromViewContainer(r);
        if (s && e.includes(s)) return s;
      }
    }
    if (e.length > 0) return e[0];
    if (this.allComposersData.allComposers.length > 0) {
      const r = this.allComposersData.allComposers[0];
      if (r) return r.composerId;
    }
  }
  get selectedComposerId() {
    const e = this.selectedComposerIdIfAvailable;
    return e !== void 0 ? e : (this._composerLogService.info("[composer] no composers found, resetting"), this.resetComposers().composerId);
  }
  get selectedComposerIds() {
    return this.allComposersData.selectedComposerIds;
  }
  get composerDataStorageID() {
    return R_n;
  }
  async _ensureInitialHumanRecovery(e) {
    if (!vva(e.data.fullConversationHeadersOnly)) return;
    const t = this._initialHumanRecoveryPromises.get(e.composerId);
    if (t !== void 0) {
      await t;
      return;
    }
    if (!this._privacyAllowsInitialHumanRecovery()) return;
    const n = this._recoverInitialHumanForHandle(e);
    this._initialHumanRecoveryPromises.set(e.composerId, n), !(await n) && this._initialHumanRecoveryPromises.get(e.composerId) === n && this._initialHumanRecoveryPromises.delete(e.composerId);
  }
  _privacyAllowsInitialHumanRecovery() {
    switch (this._cursorAuthenticationService.userPrivacyModeRawEnum()) {
      case bl.NO_TRAINING:
      case bl.USAGE_DATA_TRAINING_ALLOWED:
      case bl.USAGE_CODEBASE_TRAINING_ALLOWED:
        return !0;
      default:
        return !1;
    }
  }
  async _recoverInitialHumanForHandle(e) {
    const t = e.data;
    if (!vva(t.fullConversationHeadersOnly) || t.workspaceIdentifier === void 0 || !hp(t.workspaceIdentifier)) return !0;
    let n;
    try {
      n = await t7S({
        conversationId: t.composerId,
        workspaceUri: t.workspaceIdentifier.uri,
        pathService: this._pathService,
        fileService: this._fileService
      });
    } catch {
      return !1;
    }
    const i = e.data,
      r = r7S({
        composerId: i.composerId,
        existingHeaders: i.fullConversationHeadersOnly,
        existingMap: i.conversationMap,
        transcriptContent: n
      });
    return r.kind !== "recovered" || e.setData({
      fullConversationHeadersOnly: [...r.headers],
      conversationMap: {
        ...r.conversationMap
      }
    }), !0;
  }
  loadComposerCapabilities(e) {
    const t = e.composerId;
    if (this._loadingCapabilities.has(t)) return;
    const n = this.getComposerData(e);
    if (n) {
      this._loadingCapabilities.add(t);
      try {
        if (n.capabilities !== void 0 && n.capabilities.every(i => i instanceof Gq) && n.capabilities.length > 0) {
          this.restorePendingDecisionsForQuestionnaires(e);
          return;
        }
        this.updateComposerDataSetStore(e, i => {
          const r = kTe(this.instantiationService, e.composerId, {
            savedCapabilityData: n.capabilities,
            providedHandle: e instanceof _yo ? void 0 : e
          });
          i("capabilities", r);
          const s = yr(() => this.getComposerData(e)?.capabilities),
            o = new Set(s ?? []),
            a = r.filter(c => !o.has(c));
          a.length > 0 && (CKi(a), a.length === r.length) || setTimeout(() => {
            this.restorePendingDecisionsForQuestionnaires(e);
          }, 0);
        });
      } finally {
        this._loadingCapabilities.delete(t);
      }
    }
  }
  restorePendingDecisionsForQuestionnaires(e) {
    const t = this.getComposerData(e);
    if (!t) return;
    const n = t.capabilities?.find(i => i instanceof Gq && i.type === fs.TOOL_FORMER);
    n && n.restorePendingDecisionsForUnansweredQuestionnaires();
  }
  async updateComposerDataAsync(e, t, n) {
    var i = [];
    try {
      const o = kj(i, Zz(n, "ComposerDataService.updateComposerDataAsync")),
        a = await this.getComposerHandleById(e);
      a && t(a.setData);
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      wj(i, r, s);
    }
  }
  dispose() {
    this.clearActiveCanvasWatchers(), this._bubbleIndexCacheByComposerId.clear(), this._loadedConversationCacheByComposerId.clear(), super.dispose();
  }
  getHandleIfLoaded(e) {
    return this.composerDataHandleManager.getHandleIfLoaded(e);
  }
  unloadComposer(e) {
    return this.composerDataHandleManager.unloadComposer(e);
  }
  async getOrLoadOfsContent(e, t) {
    const i = this.getHandleIfLoaded(e)?.data.originalFileStates[t]?.content;
    return i !== void 0 ? i : this.composerDataHandleManager.loadOfsContent(e, t);
  }
  getHandleIfLoadedReactive(e) {
    if (this.loadedComposers.getById(e)) return this.getHandleIfLoaded(e);
  }
  getRootHandle(e) {
    const t = this.getComposerData(e);
    if (t) {
      if (t.isBestOfNSubcomposer === !0 && t.subagentInfo?.parentComposerId) {
        const n = t.subagentInfo.parentComposerId;
        return this.getHandleIfLoaded(n);
      }
      return e;
    }
  }
  getLoadedSubComposerHandles(e) {
    const t = this.getComposerData(e);
    if (!t) return [];
    const n = t.subComposerIds ?? [],
      i = [];
    for (const r of n) {
      const s = this.getHandleIfLoaded(r);
      s && i.push(s);
    }
    return i;
  }
  composerWasLoadedHook(e) {
    try {
      const t = e.composerId,
        n = () => this.loadedComposers.getById(t),
        i = this.getHandleIfLoaded(t);
      if (i) {
        this.cleanupStaleActiveCanvasForComposer(i);
        const u = Object.values(e.conversationMap ?? {}).filter(h => this._isUnmigratedLegacyTaskV2Message(h)).map(h => h.bubbleId);
        u.length > 0 && this.migrateLegacyInlineTaskV2Subagents(i, u).catch(h => {
          this._logService.error("[composer] legacy TASK_V2 subagent migration failed", h);
        });
      }
      const r = this.allComposersData.allComposers.find(u => u.composerId === e.composerId),
        s = e.gitWorktree !== void 0 || e.worktreeStartedReadOnly === !0;
      r && (r.isWorktree !== s || r.worktreeStartedReadOnly !== e.worktreeStartedReadOnly) && this.setAllComposersData("allComposers", u => u.composerId === e.composerId, {
        isWorktree: s,
        worktreeStartedReadOnly: e.worktreeStartedReadOnly
      });
      const o = e.subComposerIds?.length;
      if (r && r.numSubComposers !== o && this.setAllComposersData("allComposers", u => u.composerId === e.composerId, {
        numSubComposers: o
      }), e.unifiedMode !== r?.unifiedMode && e.unifiedMode !== void 0 && this.setAllComposersData("allComposers", u => u.composerId === e.composerId, {
        unifiedMode: e.unifiedMode
      }), r && e.plan) {
        const u = e.plan.content || "",
          h = J8e(u, e.plan.name),
          p = e.plan.overview ? e.plan.overview.replace(/\s+/g, " ").trim().slice(0, 120) : "",
          g = {
            title: h,
            overview: p,
            composerId: e.composerId
          },
          f = r.authoredPlan;
        (!f || f.title !== g.title || f.overview !== g.overview || f.composerId !== g.composerId) && this.setAllComposersData("allComposers", v => v.composerId === e.composerId, {
          authoredPlan: g
        });
      } else r && !e.plan && r.authoredPlan && this.setAllComposersData("allComposers", u => u.composerId === e.composerId, {
        authoredPlan: void 0
      });
      if (r) {
        const u = [],
          h = new Set(),
          p = v => {
            const b = Ae.from(v);
            if (b.scheme === ft.cursorPlan) {
              const y = b.authority;
              if (y) {
                const w = `composer:${y}`;
                h.has(w) || (h.add(w), u.push({
                  type: "composer",
                  composerId: y
                }));
              }
            } else if (b.scheme === ft.file && b.path.includes(".cursor/plans/")) {
              const y = `file:${b.toString()}`;
              h.has(y) || (h.add(y), u.push({
                type: "file",
                uri: b.toString()
              }));
            }
          };
        if (e.context?.fileSelections) for (const v of e.context.fileSelections) {
          const b = v.uri;
          b && p(b);
        }
        if (e.conversationMap) {
          for (const v of Object.values(yr(() => xl(e.conversationMap)))) if (v.context?.fileSelections) for (const b of v.context.fileSelections) {
            const y = b.uri;
            y && p(y);
          }
        }
        const g = r.referencedPlans || [];
        (u.length !== g.length || !u.every((v, b) => {
          const y = g[b];
          return !y || v.type !== y.type ? !1 : v.type === "composer" ? y.type === "composer" && v.composerId === y.composerId : y.type === "file" && v.uri === y.uri;
        })) && this.setAllComposersData("allComposers", v => v.composerId === e.composerId, {
          referencedPlans: u
        }), this._updatePlanReferencesIndex(e.composerId, u);
      }
      (!this._composerDisposableMap.has(e.composerId) || this._composerDisposableMap.get(e.composerId)?.isDisposed === !0) && this._composerDisposableMap.set(e.composerId, new We());
      const a = this._composerDisposableMap.get(e.composerId);
      if (!a) {
        this._composerLogService.error("[composer] No store found for composer id: " + e.composerId);
        return;
      }
      const [c, l] = $t(!1);
      this._environmentService.isGlass && r === void 0 && e.isEphemeral !== !0 && this._adoptStoredHeader(t, a).then(l), a.add(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => {
          const u = n();
          return {
            composerId: t,
            name: u?.name,
            lastUpdatedAt: u?.lastUpdatedAt,
            conversationCheckpointLastUpdatedAt: u?.conversationCheckpointLastUpdatedAt,
            createdAt: u?.createdAt,
            unfinishedRunAt: u === void 0 ? void 0 : eKi(u),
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
        }, c],
        onChange: ({
          deps: u,
          prevDeps: h,
          prevReturnValue: p
        }) => {
          const g = u[0],
            {
              composerId: f,
              name: v,
              lastUpdatedAt: b,
              conversationCheckpointLastUpdatedAt: y,
              createdAt: w,
              unfinishedRunAt: E,
              unifiedMode: x,
              hasUnreadMessages: A,
              contextUsagePercent: M,
              hasBlockingPendingActions: D,
              hasPendingPlan: L,
              totalLinesAdded: O,
              totalLinesRemoved: F,
              subtitle: H,
              isArchived: B,
              isDraft: G,
              draftTarget: j,
              gitWorktree: q,
              worktreeStartedReadOnly: z,
              isSpec: Y,
              subagentInfo: Z,
              createdFromBackgroundAgent: X,
              createdFromLocalScheduledTask: K,
              plan: Q,
              conversationMap: te,
              context: ee,
              subComposerIds: ne,
              filesChangedCount: oe,
              isEphemeral: ce,
              prUrl: le,
              trackedGitRepos: ue,
              isProject: de,
              projectIcon: pe,
              projectAppearance: fe,
              agentLocation: me,
              agentLocationHistory: Ce
            } = g;
          let ye;
          Q && (ye = yr(() => {
            const qe = Q.content || "",
              je = J8e(qe, Q.name),
              it = Q.overview ? Q.overview.replace(/\s+/g, " ").trim().slice(0, 120) : "";
            return {
              title: je,
              overview: it,
              composerId: f
            };
          }));
          const ke = p?.authoredPlan;
          ye && ke && ye.title === ke.title && ye.overview === ke.overview && ye.composerId === ke.composerId && (ye = ke);
          const Re = yr(() => {
              const qe = new Set(),
                je = [],
                it = Ge => {
                  const Xe = Ae.from(Ge);
                  if (Xe.scheme === ft.cursorPlan) {
                    const Be = Xe.authority;
                    if (Be) {
                      const dt = `composer:${Be}`;
                      qe.has(dt) || (qe.add(dt), je.push({
                        type: "composer",
                        composerId: Be
                      }));
                    }
                  } else if (Xe.scheme === ft.file && Xe.path.includes(".cursor/plans/")) {
                    const Be = `file:${Xe.toString()}`;
                    qe.has(Be) || (qe.add(Be), je.push({
                      type: "file",
                      uri: Xe.toString()
                    }));
                  }
                };
              if (ee?.fileSelections) for (const Ge of ee.fileSelections) {
                const Xe = Ge.uri;
                Xe && it(Xe);
              }
              if (te) for (const Ge of Object.values(yr(() => xl(te)))) yr(() => {
                if (Ge.context?.fileSelections) for (const Xe of Ge.context.fileSelections) {
                  const Be = Xe.uri;
                  Be && it(Be);
                }
              });
              return je;
            }),
            Ne = p?.referencedPlans,
            Ke = Ne && o7S(Re, Ne) ? Ne : Re;
          return this.setAllComposersData("allComposers", qe => qe.composerId === f, {
            name: v,
            lastUpdatedAt: b,
            conversationCheckpointLastUpdatedAt: y,
            createdAt: w,
            unfinishedRunAt: E,
            unifiedMode: x,
            hasUnreadMessages: A,
            contextUsagePercent: M,
            hasBlockingPendingActions: D,
            hasPendingPlan: L,
            totalLinesAdded: O,
            totalLinesRemoved: F,
            filesChangedCount: oe,
            subtitle: H,
            isDraft: G,
            draftTarget: j,
            isWorktree: q !== void 0 || z === !0,
            worktreeStartedReadOnly: z,
            isSpec: Y,
            isProject: de,
            projectIcon: pe,
            projectAppearance: fe,
            subagentInfo: Z,
            createdFromBackgroundAgent: X,
            createdFromLocalScheduledTask: K,
            authoredPlan: ye,
            referencedPlans: Ke,
            numSubComposers: ne?.length,
            isEphemeral: ce,
            prUrl: le,
            trackedGitRepos: ue,
            ...(me !== void 0 ? {
              agentLocation: me,
              agentLocationHistory: Ce
            } : {})
          }), (Ke !== Ne || u[1] !== h?.[1]) && this._updatePlanReferencesIndex(f, Ke), {
            authoredPlan: ye,
            referencedPlans: Ke
          };
        }
      })), a.add(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => n()?.name],
        onChange: ({
          deps: u
        }) => {
          const h = u[0];
          this._commandService.executeCommand(J$i, t, h ?? $zn);
        }
      })), a.add(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => n()?.status],
        onChange: ({
          deps: u
        }) => {
          const h = u[0];
          if (this._commandService.executeCommand(eHi, t, h), h === "none") {
            const p = yr(() => n()?.fullConversationHeadersOnly?.length ?? 0);
            if (p > 0) {
              const g = yr(() => !!n()?.name),
                f = yr(() => n()?.name?.length ?? 0),
                v = yr(() => !!n()?.createdFromBackgroundAgent?.bcId),
                b = yr(() => !!n()?.pendingBackgroundAgent),
                y = v || b,
                w = new Error().stack;
              Jm(new Error("Composer status set to none with existing content"), {
                tags: {
                  client_error_type: "composer_status_reset_to_none",
                  is_background_composer: v,
                  is_pending_background_agent: b,
                  is_background_flow: y
                },
                extra: {
                  composerId: t,
                  messageCount: p,
                  hasName: g,
                  nameLength: f,
                  isBackgroundComposer: v,
                  isPendingBackgroundAgent: b,
                  createdAt: yr(() => n()?.createdAt),
                  lastUpdatedAt: yr(() => n()?.lastUpdatedAt),
                  stackTrace: w
                }
              });
            }
          }
        }
      })), this._composerEventService.fireDidLoadComposer({
        composerId: e.composerId
      });
    } catch (t) {
      this._composerLogService.error("[composer] Error loading composer data:", t);
    }
  }
  composerWasUnloadedHook(e) {
    this._cancelDeferredHeaderGroupingPreviewRelease(e), this._headerPreviewReleaseEpochByComposerId.delete(e), this._composerDisposableMap.deleteAndDispose(e), this._initialHumanRecoveryPromises.delete(e), this._asyncOperationRegistry.clear(e), this._bubbleIndexCacheByComposerId.delete(e), this._loadedConversationCacheByComposerId.delete(e);
  }
  getActiveCanvasWatchKeys() {
    return this.getActiveCanvasWatchEntries().map(({
      key: e
    }) => e).sort();
  }
  getActiveCanvasWatchEntries() {
    return s7S(this.loadedComposers);
  }
  refreshActiveCanvasWatchers() {
    const e = this.getActiveCanvasWatchEntries(),
      t = new Set(e.map(({
        key: n
      }) => n));
    for (const [n, i] of this._activeCanvasWatchers) t.has(n) || (i.disposable.dispose(), this._activeCanvasWatchers.delete(n));
    for (const n of e) this._activeCanvasWatchers.has(n.key) || this._activeCanvasWatchers.set(n.key, {
      key: n.key,
      uri: n.uri,
      disposable: this._fileService.watch(n.uri)
    });
  }
  clearActiveCanvasWatchers() {
    for (const [, e] of this._activeCanvasWatchers) e.disposable.dispose();
    this._activeCanvasWatchers.clear();
  }
  clearWatchedActiveCanvasesAfterDelete(e) {
    if (this._activeCanvasWatchers.size !== 0) for (const t of [...this._activeCanvasWatchers.values()]) e.contains(t.uri, 2) && this.clearLoadedActiveCanvasesAfterDelete(t.uri);
  }
  static registerAction(e) {
    this.registeredActions.push(e);
  }
  get selectedComposer() {
    return this.selectedComposerHandle?.data;
  }
  get selectedComposerHandle() {
    const e = this.selectedComposerId;
    return this.getHandleIfLoadedReactive(e);
  }
  prefetchTranscriptHeightTail(e) {
    this._isTranscriptHeightTailEnabled() && dwr(this._environmentService).prefetch(this._storageService, e);
  }
  _isTranscriptHeightTailEnabled() {
    return Dim(this._experimentService, {
      logExposure: !1
    });
  }
  async getComposerHandleById(e, t) {
    this.prefetchTranscriptHeightTail(e);
    const n = await this.composerDataHandleManager.getHandle(e, void 0, t);
    return n && (await this._ensureInitialHumanRecovery(n), this.loadComposerCapabilities(n)), n;
  }
  async peekComposerModelConfig(e) {
    const t = await this.composerDataHandleManager.peekComposerData(e);
    return t?.source === "memory" ? t.handle.data.modelConfig : t?.data.modelConfig;
  }
  async getSubagentSpanReader(e) {
    const t = await this.composerDataHandleManager.peekComposerData(e);
    let n, i;
    if (t?.source === "memory") n = t.handle, i = n.data;else if (t?.source === "storage") i = t.data;else {
      if (n = await this.getComposerHandleById(e), !n) return;
      i = n.data;
    }
    const r = [...i.fullConversationHeadersOnly],
      s = [...(i.subagentInfo?.toolCallIdHistory ?? [])];
    let o = n === void 0 ? void 0 : i.conversationMap,
      a = !1;
    const c = () => {
      a || (a = !0, n = void 0, o = void 0);
    };
    return {
      headers: r,
      toolCallIdHistory: s,
      peekBubbles: l => {
        if (a) return Promise.reject(new Error(`[composer] Span reader already disposed: ${e}`));
        const u = n === void 0 ? void 0 : this.getComposerData(n)?.conversationMap;
        return dSm(this._composerMessageStorageService, e, u ?? o, l);
      },
      dispose: c,
      [Symbol.dispose]: c
    };
  }
  preloadComposerHandle(e, t = 5e3) {
    this.getComposerHandleById(e).then(async n => {
      await new Promise(i => setTimeout(i, t));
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