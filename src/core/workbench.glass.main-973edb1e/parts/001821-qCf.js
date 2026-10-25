qCf,
  zCf,
  RP,
  qcs = L({
    "anythingQuickAccess.js"() {
      "use strict";

      E(), pXk(), Gu(), cVt(), vJ(), w4e(), kt(), lAi(), oN(), wr(), jx(), sh(), Sn(), Rr(), ao(), fs(), Ve(), Xf(), NB(), Ep(), Vp(), Lt(), G4(), ur(), cd(), $o(), Js(), Xn(), gXk(), bs(), Zw(), CV(), Yi(), ZI(), hu(), RCf(), qqe(), _Kt(), jCf(), Pm(), qt(), vs(), na(), zp(), pRe(), cP(), nu(), To(), Xi(), zPe(), CXk(), hle(), JFe(), x2(), Gl(), Ri(), za(), ple(), Hl(), ho(), TXk(), qCf = D(9351, null), zCf = class extends at {
        constructor(t, e) {
          super(), this.provider = t, this.picker = void 0, this.scorerCache = Object.create(null), this.fileQueryCache = void 0, this.lastOriginalFilter = void 0, this.lastFilter = void 0, this.lastRange = void 0, this.lastGlobalPicks = void 0, this.isQuickNavigating = void 0, this.editorViewState = this._register(e.createInstance(uAi));
        }
        dispose() {
          this.fileQueryCache?.dispose(), this.fileQueryCache = void 0, super.dispose();
        }
        set(t) {
          this.picker = t, sn.once(t.onDispose)(() => {
            t === this.picker && (this.picker = void 0);
          });
          const e = !!t.quickNavigate;
          e || (this.fileQueryCache = this.provider.createFileQueryCache(), this.scorerCache = Object.create(null)), this.isQuickNavigating = e, this.lastOriginalFilter = void 0, this.lastFilter = void 0, this.lastRange = void 0, this.lastGlobalPicks = void 0, this.editorViewState.reset();
        }
      }, RP = class extends lVt {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M) {
          super(RP.PREFIX, {
            canAcceptInBackground: !0
          }), this.instantiationService = t, this.searchService = e, this.contextService = n, this.appLayoutService = i, this.pathService = r, this.environmentService = s, this.fileService = o, this.labelService = a, this.modelService = l, this.languageService = c, this.workingCopyService = u, this.configurationService = d, this.editorService = h, this.historyService = p, this.filesConfigurationService = f, this.textModelService = g, this.uriIdentityService = _, this.quickInputService = b, this.keybindingService = y, this.logService = S, this.customEditorLabelService = k, this.workspaceContextService = w, this.selectedContextService = T, this.cursorIgnoreService = I, this.cppEventLoggerService = A, this.composerDataService = P, this.experimentService = M, this.labelOnlyEditorHistoryPickAccessor = new qea({
            skipDescription: !0
          }), this.fileQueryDelayer = this._register(new lW(RP.TYPING_SEARCH_DELAY)), this.sharedFileSearch = this._register(new HCf()), this.lazyRegistry = new A1(() => Ui.as(r4e.Quickaccess)), this.pickState = this._register(new zCf(this, this.instantiationService)), this.fileQueryBuilder = this.instantiationService.createInstance(GCe), this.workspaceSymbolsQuickAccess = this._register(this.instantiationService.createInstance(A4e)), this.editorSymbolsQuickAccess = this.instantiationService.createInstance(VCe);
        }
        get scorerCache() {
          return this.pickState.scorerCache;
        }
        get defaultFilterValue() {
          if (this.configuration.preserveInput) return NEi.LAST;
        }
        get configuration() {
          const t = this.configurationService.getValue().workbench?.editor,
            e = this.configurationService.getValue().search,
            n = this.configurationService.getValue().workbench.quickOpen;
          return {
            openEditorPinned: !t?.enablePreviewFromQuickOpen || !t?.enablePreview,
            openSideBySideDirection: t?.openSideBySideDirection,
            includeSymbols: e?.quickOpen.includeSymbols,
            includeHistory: e?.quickOpen.includeHistory,
            historyFilterSortOrder: e?.quickOpen.history.filterSortOrder,
            preserveInput: n.preserveInput,
            useVscodeSearch: e?.quickOpen.useVscodeSearch ?? !1
          };
        }
        provide(t, e, n) {
          const i = new Pt();
          this.pickState.set(t), i.add(t.onDidAccept(() => {
            const s = [],
              o = new Map();
            for (const a of t.items) {
              if (a.type === "separator") {
                s.push({
                  type: "separator",
                  separatorLabel: a.label ?? ""
                });
                continue;
              }
              if (a.type === "section") {
                s.push({
                  type: "section",
                  sectionHeader: a.label ?? ""
                });
                continue;
              }
              a.resource && (s.push({
                type: "resource",
                resource: a.resource
              }), o.set(a, s.length - 1));
            }
          }));
          const r = i.add(new ei());
          return i.add(t.onDidChangeActive(() => {
            r.value = void 0;
            const [s] = t.activeItems;
            Gcs(s) && (r.value = this.decorateAndRevealSymbolRange(s));
          })), i.add(sn.once(t.onDidHide)(({
            reason: s
          }) => {
            s === Az.Gesture && this.pickState.editorViewState.restore();
          })), i.add(super.provide(t, e, n)), i;
        }
        decorateAndRevealSymbolRange(t) {
          const e = this.editorService.activeEditor;
          if (!this.uriIdentityService.extUri.isEqual(t.resource, e?.resource)) return at.None;
          const n = this.editorService.activeTextEditorControl;
          return n ? (this.pickState.editorViewState.set(), n.revealRangeInCenter(t.range.selection, 0), this.addDecorations(n, t.range.decoration), On(() => this.clearDecorations(n))) : at.None;
        }
        _getPicks(t, e, n, i) {
          const r = fXk(t, [VCe.PREFIX]);
          let s;
          if (r ? s = r.filter : s = t, this.pickState.lastRange = r?.range, t !== this.pickState.lastOriginalFilter && s === this.pickState.lastFilter) return null;
          const o = !!this.pickState.lastOriginalFilter;
          this.pickState.lastOriginalFilter = t, this.pickState.lastFilter = s;
          const a = this.pickState.picker?.items,
            l = this.pickState.picker?.activeItems[0];
          if (a && l) {
            const c = Gcs(l),
              u = l === RP.NO_RESULTS_PICK && s.indexOf(VCe.PREFIX) >= 0;
            !c && !u && (this.pickState.lastGlobalPicks = {
              items: a,
              active: l
            });
          }
          return this.doGetPicks(s, {
            ...i,
            enableEditorSymbolSearch: o
          }, e, n);
        }
        initializeCaches() {
          this.reportInitializeCachesToSentry(), this.pickState.fileQueryCache = this.createFileQueryCache(), this.pickState.scorerCache = Object.create(null), this.sharedFileSearch.clear();
        }
        reportInitializeCachesToSentry() {
          try {
            if (!this.experimentService.getDynamicConfig("ripgrep_invocation_monitor_config", {
              disableExposureLog: !0
            }).report_initialize_caches) return;
            const e = this.pickState.fileQueryCache;
            mv(new Error("QuickOpen file cache (re)initialized"), {
              captureContext: {
                level: "info",
                tags: {
                  client_error_type: "quickopen_cache_init",
                  force_upload: "forced"
                },
                extra: {
                  workspaceFolderCount: this.contextService.getWorkspace().folders.length,
                  existingCacheKey: e?.cacheKey ?? null,
                  existingCacheLoaded: !!e?.isLoaded,
                  existingCacheUpdating: !!e?.isUpdating
                }
              }
            });
          } catch {}
        }
        doGetPicksPublic(t, e, n, i) {
          return this.doGetPicks(t, e, n, i);
        }
        doGetPicks(t, e, n, i) {
          return this.configuration.useVscodeSearch ? this.doGetVscodePicks(t, e, n, i) : this.doGetCursorPicks(t, e, n, i);
        }
        doGetVscodePicks(t, e, n, i) {
          const r = qB(t);
          if (e.enableEditorSymbolSearch) {
            const c = this.getEditorSymbolPicks(r, n, i);
            if (c) return c;
          }
          const s = this.pickState.picker?.activeItems[0];
          if (Gcs(s) && this.pickState.lastGlobalPicks) return this.pickState.lastGlobalPicks;
          const o = this.getEditorHistoryPicks(r),
            a = e.additionPicks?.filter(c => c.type !== "section");
          let l = new Array();
          if (a) for (const c of a) {
            if (c.type === "separator") {
              l.push(c);
              continue;
            }
            if (!r.original) {
              c.highlights = void 0, l.push(c);
              continue;
            }
            const {
              score: u,
              labelMatch: d,
              descriptionMatch: h
            } = mV(c, r, !0, F8, this.pickState.scorerCache);
            u && (c.highlights = {
              label: d,
              description: h
            }, l.push(c));
          }
          return this.pickState.isQuickNavigating ? (l.length > 0 && l.push({
            type: "separator",
            label: D(9353, null)
          }), l = o) : (e.includeHelp && l.push(...this.getHelpPicks(r, i, e)), o.length !== 0 && (l.push({
            type: "separator",
            label: D(9354, null)
          }), l.push(...o))), {
            picks: e.filter ? l.filter(c => e.filter?.(c)) : l,
            additionalPicks: (async () => {
              const c = new od(d => this.uriIdentityService.extUri.getComparisonKey(d));
              for (const d of o) d.resource && c.set(d.resource, !0);
              let u = await this.getVscodeAdditionalPicks(r, c, this.configuration.includeSymbols, i);
              return e.filter && (u = u.filter(d => e.filter?.(d))), i.isCancellationRequested ? [] : u.length > 0 ? [{
                type: "separator",
                label: this.configuration.includeSymbols ? D(9355, null) : D(9356, null)
              }, ...u] : [];
            })(),
            mergeDelay: RP.SYMBOL_PICKS_MERGE_DELAY
          };
        }
        doGetCursorPicks(t, e, n, i) {
          const r = e?.excludeCursorIgnore ?? !1,
            s = qB(t),
            o = u => u.filter(d => !("resource" in d && d.resource && this.cursorIgnoreService.shouldBlockUriFromReading(d.resource)));
          if (e.enableEditorSymbolSearch) {
            const u = this.getEditorSymbolPicks(s, n, i);
            if (u) return u;
          }
          const a = this.pickState.picker?.activeItems[0];
          if (Gcs(a) && this.pickState.lastGlobalPicks) return this.pickState.lastGlobalPicks;
          let l = r ? o(this.getEditorHistoryPicks(s)) : this.getEditorHistoryPicks(s),
            c = new Array();
          if (e.additionPicks) for (const u of e.additionPicks) {
            if (u.type === "separator") {
              c.push(u);
              continue;
            }
            if (u.type === "section") {
              c.push(u);
              continue;
            }
            if (!s.original) {
              u.highlights = void 0, c.push(u);
              continue;
            }
            const {
              score: d,
              labelMatch: h,
              descriptionMatch: p
            } = mV(u, s, !0, F8, this.pickState.scorerCache);
            d && (u.highlights = {
              label: h,
              description: p
            }, c.push(u));
          }
          return this.pickState.isQuickNavigating ? (c.length > 0 && c.push({
            type: "separator",
            label: D(9357, null)
          }), c = l) : (e.includeHelp && c.push(...this.getHelpPicks(s, i, e)), l.length !== 0 && (c.push({
            type: "separator",
            label: D(9358, null)
          }), c.push(...l))), r && (c = c.filter(u => u.type === "separator" || !("resource" in u) || !u.resource || !this.cursorIgnoreService.shouldBlockUriFromReading(u.resource))), {
            picks: e.filter ? c.filter(u => e.filter?.(u)) : c,
            additionalPicks: (async () => {
              const u = new od();
              for (const b of l) b.resource && u.set(b.resource, !0);
              let {
                highScoringPicks: d,
                lowScoringPicks: h
              } = await this.getCursorAdditionalPicks(s, u, this.configuration.includeSymbols, i);
              if (r && (d = o(d), h = o(h)), e.filter && (d = d.filter(e.filter), h = h.filter(e.filter)), i.isCancellationRequested) return [];
              let p = [];
              const f = this.configuration.includeSymbols ? D(9359, null) : D(9360, null);
              if (!(c.some(b => b !== RP.NO_RESULTS_PICK && b.type !== "separator" && b.type !== "section") || d.length > 0 || h.length > 0 || l.length > 0) && this.isValidFilePath(t)) {
                const b = this.createFilePicksForPath(t);
                p = [RP.NO_RESULTS_PICK, ...b.slice(1)];
              } else e.excludeSemanticSearch ? (p = [...d, ...h], p = p.length > 0 ? [{
                type: "separator",
                label: f
              }, ...p] : []) : (d.length > 0 && (p = [...p, {
                type: "separator",
                label: f
              }, ...d]), h.length > 0 && (p = [...p, {
                type: "separator",
                label: qCf
              }, ...h]));
              return p;
            })(),
            mergeDelay: e.isFromComposer ? this.configuration.includeSymbols ? RP.SYMBOL_PICKS_MERGE_DELAY : 50 : RP.SYMBOL_PICKS_MERGE_DELAY
          };
        }
        async getVscodeAdditionalPicks(t, e, n, i) {
          const [r, s] = await Promise.all([this.getFilePicks(t, e, i), this.getWorkspaceSymbolPicks(t, n, i)]);
          if (i.isCancellationRequested) return [];
          const o = zYy([...r, ...s], (l, c) => HEi(l, c, t, !0, F8, this.pickState.scorerCache), RP.MAX_RESULTS),
            a = [];
          for (const l of o) if (l.highlights) a.push(l);else {
            const {
              score: c,
              labelMatch: u,
              descriptionMatch: d
            } = mV(l, t, !0, F8, this.pickState.scorerCache);
            if (!c) continue;
            l.highlights = {
              label: u,
              description: d
            }, a.push(l);
          }
          return a;
        }
        async getCursorAdditionalPicks(t, e, n, i) {
          const [r, s] = await Promise.all([this.getFilePicks(t, e, i), this.getWorkspaceSymbolPicks(t, n, i)]);
          if (i.isCancellationRequested) return {
            highScoringPicks: [],
            lowScoringPicks: []
          };
          const o = [...r, ...s];
          o.sort((g, _) => HEi(g, _, t, !0, F8, this.pickState.scorerCache));
          const a = iml.HIGH_SCORING_THRESHOLD,
            l = iml.HIGH_SCORING_CAP_ITEMS,
            c = [],
            u = [];
          for (const g of o) {
            const {
                score: _,
                labelMatch: b,
                descriptionMatch: y
              } = mV(g, t, !0, F8, this.pickState.scorerCache),
              S = {
                ...g,
                highlights: {
                  label: b,
                  description: y
                }
              };
            if (_ >= a && c.length < l ? c.push(S) : u.push(S), c.length + u.length >= RP.MAX_RESULTS) break;
          }
          const d = RP.MAX_RESULTS,
            h = Math.min(c.length, d),
            p = Math.min(u.length, d - h);
          return {
            highScoringPicks: c.filter(g => {
              const _ = [...(g.highlights?.label ?? []), ...(g.highlights?.description ?? [])];
              return (t.values?.length ?? 1) <= 1 ? g : _.reduce((y, S) => y + (S.end - S.start), 0) / _.length > 3;
            }).slice(0, h),
            lowScoringPicks: u.slice(0, p)
          };
        }
        getEditorHistoryPicks(t) {
          const e = this.configuration;
          if (!t.normalized) return this.historyService.getHistory().filter(r => {
            const s = r.resource;
            return !s || !s.path.includes("/.cursor/worktrees/");
          }).map(r => this.createAnythingPick(r, e));
          if (!this.configuration.includeHistory) return [];
          const n = t.containsPathSeparator ? F8 : this.labelOnlyEditorHistoryPickAccessor,
            i = [];
          for (const r of this.historyService.getHistory()) {
            const s = r.resource;
            if (!s || !this.fileService.hasProvider(s) && s.scheme !== Mt.untitled && s.scheme !== Mt.vscodeTerminal && s.scheme !== Mt.aiChat || s.path.includes("/.cursor/worktrees/")) continue;
            const o = this.createAnythingPick(r, e),
              {
                score: a,
                labelMatch: l,
                descriptionMatch: c
              } = mV(o, t, !1, n, this.pickState.scorerCache);
            a && (o.highlights = {
              label: l,
              description: c
            }, i.push(o));
          }
          return this.configuration.historyFilterSortOrder === "recency" ? i : i.sort((r, s) => HEi(r, s, t, !1, n, this.pickState.scorerCache));
        }
        getEditorHistoryPickerItems(t) {
          return this.getEditorHistoryPicks(qB(t));
        }
        createFileQueryCache() {
          return new ACf(t => this.fileQueryBuilder.file(this.getScopedFoldersForSearch(), this.getFileQueryOptions({
            cacheKey: t
          })), t => this.quickAccessFileSearch(t), t => this.searchService.clearCache(t), this.pickState.fileQueryCache, RP.FILE_QUERY_CACHE_REINIT_COOLDOWN_MS).load();
        }
        getScopedFoldersForSearch() {
          const t = this.contextService.getWorkspace().folders;
          return t.length === 0, t;
        }
        shouldSuppressFileSearch() {
          const t = this.getScopedFoldersForSearch();
          return t.length > 0 && t.every(e => {
            const n = st.isUri(e) ? e.scheme : e.uri.scheme;
            return n === Mt.vscodeRemote && !this.searchService.schemeHasFileSearchProvider(n);
          });
        }
        quickAccessFileSearch(t, e) {
          return this.shouldSuppressFileSearch() ? Promise.resolve({
            results: [],
            messages: [],
            limitHit: !1
          }) : this.searchService.fileSearch(t, e);
        }
        async getFilePicks(t, e, n, i) {
          if (!t.normalized) return [];
          const r = await this.getAbsolutePathFileResult(t, n);
          if (n.isCancellationRequested) return [];
          let s;
          if (r) {
            if (e.has(r)) return [];
            const a = this.createAnythingPick(r, this.configuration);
            return a.highlights = {
              label: [{
                start: 0,
                end: a.label.length
              }],
              description: a.description ? [{
                start: 0,
                end: a.description.length
              }] : void 0
            }, [a];
          }
          if (i?.skipTypingDelay || this.pickState.fileQueryCache?.isLoaded ? s = await this.doFileSearch(t, n) : s = await this.fileQueryDelayer.trigger(async () => n.isCancellationRequested ? [] : this.doFileSearch(t, n)), n.isCancellationRequested) return [];
          const o = this.configuration;
          return s.filter(a => !e.has(a)).map(a => this.createAnythingPick(a, o));
        }
        async doFileSearch(t, e) {
          const [n, i] = await Promise.all([this.getFileSearchResults(t, e), this.getRelativePathFileResults(t, e)]);
          if (e.isCancellationRequested) return [];
          if (!i) return n;
          const r = new od();
          for (const s of i) r.set(s, !0);
          return [...n.filter(s => !r.has(s)), ...i];
        }
        async getFileSearchResults(t, e) {
          let n = "";
          t.values && t.values.length > 1 ? n = t.values[0].original : n = t.original;
          const i = await this.doGetSharedFileSearchResults(n, e);
          if (!i || e.isCancellationRequested) return [];
          const r = [...i.results];
          if (i.limitHit && t.values && t.values.length > 1) {
            const s = await this.doGetFileSearchResults(t.original, e);
            if (e.isCancellationRequested) return [];
            const o = new od();
            for (const a of r) o.set(a.resource, !0);
            for (const a of s.results) o.has(a.resource) || r.push(a);
          }
          return r.map(s => s.resource);
        }
        doGetSharedFileSearchResults(t, e) {
          const n = this.pickState.fileQueryCache?.cacheKey;
          return !n || this.shouldSuppressFileSearch() ? this.doGetFileSearchResults(t, e) : this.sharedFileSearch.join(`${n}
${t}`, e, i => this.doGetFileSearchResults(t, i));
        }
        doGetFileSearchResults(t, e) {
          const n = Date.now();
          return this.quickAccessFileSearch(this.fileQueryBuilder.file(this.getScopedFoldersForSearch(), this.getFileQueryOptions({
            filePattern: t,
            cacheKey: this.pickState.fileQueryCache?.cacheKey,
            maxResults: RP.MAX_RESULTS
          })), e).finally(() => {
            this.logService.trace(`QuickAccess fileSearch ${Date.now() - n}ms`);
          });
        }
        getFileQueryOptions(t) {
          const e = [];
          return {
            _reason: "openFileHandler",
            extraFileResources: this.instantiationService.invokeFunction(mXk),
            filePattern: t.filePattern || "",
            cacheKey: t.cacheKey,
            maxResults: t.maxResults || 0,
            sortByScore: !0,
            excludePattern: e
          };
        }
        async getAbsolutePathFileResult(t, e) {
          if (!t.containsPathSeparator) return;
          const n = await this.pathService.userHome(),
            i = S0i(t.original, n.scheme === Mt.file ? n.fsPath : n.path);
          if (e.isCancellationRequested) return;
          const r = (await this.pathService.path).isAbsolute(i);
          if (!e.isCancellationRequested && r) {
            const s = A6(await this.pathService.fileURI(i), this.environmentService.remoteAuthority, this.pathService.defaultUriScheme);
            if (e.isCancellationRequested) return;
            try {
              if ((await this.fileService.stat(s)).isFile) return s;
            } catch {}
          }
        }
        async getRelativePathFileResults(t, e) {
          if (!t.containsPathSeparator) return;
          if (!(await this.pathService.path).isAbsolute(t.original)) {
            const i = [];
            for (const r of this.contextService.getWorkspace().folders) {
              if (e.isCancellationRequested) break;
              const s = A6(r.toResource(t.original), this.environmentService.remoteAuthority, this.pathService.defaultUriScheme);
              try {
                (await this.fileService.stat(s)).isFile && i.push(s);
              } catch {}
            }
            return i;
          }
        }
        getHelpPicks(t, e, n) {
          return t.normalized ? [] : this.lazyRegistry.value.getQuickAccessProviders().filter(r => r.helpEntries.some(s => s.commandCenterOrder !== void 0)).flatMap(r => r.helpEntries.filter(s => s.commandCenterOrder !== void 0).map(s => {
            const o = {
                ...n,
                includeHelp: r.prefix === RP.PREFIX ? !1 : n?.includeHelp
              },
              a = s.commandCenterLabel ?? s.description;
            return {
              label: a,
              description: s.prefix ?? r.prefix,
              commandCenterOrder: s.commandCenterOrder,
              keybinding: s.commandId ? this.keybindingService.lookupKeybinding(s.commandId) : void 0,
              ariaLabel: D(9361, null, a, s.description),
              accept: () => {
                this.quickInputService.quickAccess.show(r.prefix, {
                  preserveValue: !0,
                  providerOptions: o
                });
              }
            };
          })).sort((r, s) => r.commandCenterOrder - s.commandCenterOrder);
        }
        async getWorkspaceSymbolPicks(t, e, n) {
          return !t.normalized || !e || this.pickState.lastRange ? [] : this.workspaceSymbolsQuickAccess.getSymbolPicks(t.original, {
            skipLocal: !0,
            skipSorting: !0,
            delay: RP.TYPING_SEARCH_DELAY
          }, n);
        }
        getEditorSymbolPicks(t, e, n) {
          const i = t.original.split(VCe.PREFIX),
            r = i.length > 1 ? i[i.length - 1].trim() : void 0;
          if (typeof r != "string") return null;
          const s = this.pickState.lastGlobalPicks?.active;
          if (!s) return null;
          const o = s.resource;
          return !o || !this.fileService.hasProvider(o) && o.scheme !== Mt.untitled || (s.label.includes(VCe.PREFIX) || s.description?.includes(VCe.PREFIX)) && i.length < 3 ? null : this.doGetEditorSymbolPicks(s, o, r, e, n);
        }
        async doGetEditorSymbolPicks(t, e, n, i, r) {
          try {
            this.pickState.editorViewState.set(), await this.pickState.editorViewState.openTransientEditor({
              resource: e,
              options: {
                preserveFocus: !0,
                revealIfOpened: !0,
                ignoreError: !0
              }
            });
          } catch {
            return [];
          }
          if (r.isCancellationRequested) return [];
          let s = this.modelService.getModel(e);
          if (!s) try {
            const a = await this.textModelService.createModelReference(e);
            if (r.isCancellationRequested || i.isDisposed) return a.dispose(), [];
            i.add(a), s = a.object.textEditorModel;
          } catch {
            return [];
          }
          const o = await this.editorSymbolsQuickAccess.getSymbolPicks(s, n, {
            extraContainerLabel: m8t(t.label)
          }, i, r);
          return r.isCancellationRequested ? [] : o.map(a => a.type === "separator" ? a : {
            ...a,
            resource: e,
            description: a.description,
            trigger: (l, c) => (this.openAnything(e, {
              keyMods: c,
              range: a.range?.selection,
              forceOpenSideBySide: !0
            }), Rpe.CLOSE_PICKER),
            accept: (l, c) => this.openAnything(e, {
              keyMods: l,
              range: a.range?.selection,
              preserveFocus: c.inBackground,
              forcePinned: c.inBackground
            })
          });
        }
        addDecorations(t, e) {
          this.editorSymbolsQuickAccess.addDecorations(t, e);
        }
        clearDecorations(t) {
          this.editorSymbolsQuickAccess.clearDecorations(t);
        }
        createAnythingPick(t, e) {
          const n = !st.isUri(t);
          let i, r, s, o, a, l;
          if (Pk(t)) i = $m.getOriginalUri(t), r = t.getName(), s = t.getDescription(), o = t.isDirty() && !t.isSaving(), a = t.getLabelExtraClasses(), l = t.getIcon();else {
            i = st.isUri(t) ? t : t.resource;
            const h = this.customEditorLabelService.getName(i);
            r = h || _8(i), s = this.labelService.getUriLabel(h ? i : Dc(i), {
              relative: !0
            }), o = this.workingCopyService.isDirty(i) && !this.filesConfigurationService.hasShortAutoSaveDelay(i), a = [];
          }
          const c = s ? `${r} ${s}` : r,
            u = new A1(() => gR(this.modelService, this.languageService, i, void 0, l).concat(a)),
            d = new A1(() => {
              const h = e.openSideBySideDirection,
                p = [];
              return p.push({
                iconClass: h === "right" ? ni.asClassName(yt.splitHorizontal) : ni.asClassName(yt.splitVertical),
                tooltip: D(h === "right" ? 9362 : 9363, null)
              }), n && p.push({
                iconClass: o ? "dirty-anything " + ni.asClassName(yt.circleFilled) : ni.asClassName(yt.close),
                tooltip: D(9364, null),
                alwaysVisible: o
              }), p;
            });
          return {
            resource: i,
            label: r,
            ariaLabel: o ? D(9365, null, c) : c,
            description: s,
            get iconClasses() {
              return u.value;
            },
            get buttons() {
              return d.value;
            },
            trigger: (h, p) => {
              switch (h) {
                case 0:
                  return this.openAnything(t, {
                    keyMods: p,
                    range: this.pickState.lastRange,
                    forceOpenSideBySide: !0
                  }), Rpe.CLOSE_PICKER;
                case 1:
                  if (!st.isUri(t)) return this.historyService.removeFromHistory(t), Rpe.REMOVE_ITEM;
              }
              return Rpe.NO_ACTION;
            },
            accept: (h, p) => this.openAnything(t, {
              keyMods: h,
              range: this.pickState.lastRange,
              preserveFocus: p.inBackground,
              forcePinned: p.inBackground
            })
          };
        }
        async openAnything(t, e) {
          const n = {
              preserveFocus: e.preserveFocus,
              pinned: e.keyMods?.ctrlCmd || e.forcePinned || this.configuration.openEditorPinned,
              selection: e.range ? zt.collapseToStart(e.range) : void 0
            },
            i = e.keyMods?.alt || this.configuration.openEditorPinned && e.keyMods?.ctrlCmd || e.forceOpenSideBySide ? _2 : hB;
          if (i === _2 && (await this.pickState.editorViewState.restore()), Pk(t)) await this.editorService.openEditor(t, n, i);else {
            let r;
            st.isUri(t) ? r = {
              resource: t,
              options: n
            } : r = {
              ...t,
              options: {
                ...t.options,
                ...n
              }
            }, await this.editorService.openEditor(r, i);
          }
        }
        isValidFilePath(t) {
          return !t || t.trim().length === 0 || (t = t.trim(), /[\\/]$/.test(t)) ? !1 : !!((La ? Xw : Cd).isAbsolute(t) || t.includes("/") || t.includes("\\") || /\.[a-zA-Z0-9]+$/.test(t));
        }
        createFilePicksForPath(t) {
          if (!this.isValidFilePath(t)) return [RP.NO_RESULTS_PICK];
          const e = [];
          e.push(RP.NO_RESULTS_PICK);
          const n = qN(t.trim());
          return e.push({
            id: RP.CREATE_FILE_PICK_ID,
            label: D(9366, null, n),
            description: D(9367, null),
            iconClass: ni.asClassName(yt.newFile),
            accept: async (i, r) => {
              await this.createNewFile(n, i);
            }
          }), e;
        }
        async createNewFile(t, e) {
          try {
            let n;
            if ((La ? Xw : Cd).isAbsolute(t)) n = st.file(t);else {
              const s = this.contextService.getWorkspace().folders;
              if (s.length > 0) n = st.joinPath(s[0].uri, t);else throw new Error("No workspace found");
            }
            const r = Dc(n);
            try {
              await this.fileService.stat(r);
            } catch {
              await this.fileService.createFolder(r);
            }
            try {
              await this.fileService.stat(n), await this.openAnything(n, {
                keyMods: e,
                forceOpenSideBySide: e?.alt || e?.ctrlCmd
              });
            } catch {
              await this.fileService.writeFile(n, Ar.fromString("")), await this.openAnything(n, {
                keyMods: e,
                forceOpenSideBySide: e?.alt || e?.ctrlCmd
              });
            }
          } catch (n) {
            await this.quickInputService.pick([], {
              placeHolder: D(9368, null, n.message)
            });
          }
        }
      }, RP.PREFIX = "", RP.NO_RESULTS_PICK = {
        label: D(9352, null),
        isNoResults: !0
      }, RP.CREATE_FILE_PICK_ID = "__createFile__", RP.MAX_RESULTS = 512, RP.TYPING_SEARCH_DELAY = 200, RP.SYMBOL_PICKS_MERGE_DELAY = 200, RP.FILE_QUERY_CACHE_REINIT_COOLDOWN_MS = 5e3, RP = Ae([F(0, _n), F(1, WCe), F(2, kr), F(3, EG), F(4, yd), F(5, cs), F(6, Vr), F(7, Kp), F(8, ld), F(9, Dh), F(10, i5), F(11, fi), F(12, mr), F(13, hI), F(14, gT), F(15, zh), F(16, rh), F(17, Pl), F(18, Nl), F(19, Ni), F(20, KCe), F(21, kr), F(22, TG), F(23, NE), F(24, kbe), F(25, no), F(26, Pr)], RP);
    }
  }),
  VCf,
  VPe,
  ilt,
  fAi,
  gAi,
  zcs,
  KCf,
  Vcs,
  M4e,
  vAi,
  rml,
  YCf,
  sml,
  XCf,
  QCf,
  ZCf,
  JCf,
  eTf,
  tTf,
  nTf,
  iTf,
  rTf,
  sTf,
  oTf,
  aTf,
  lTf,
  cTf,
  uTf,
  dTf,
  hTf,
  oml,
  pTf,
  mTf,
  fTf,
  gTf,
  vTf,
  _Tf,
  bTf,
  yTf,
  STf,
  _Ai,
  kTf,
  wTf,
  CTf,
  TTf,
  ETf,
  Kcs,
  aml,
  ITf,
  xTf,
  lml,
  ATf,
  RTf,
  cml,
  PTf,
  uml,
  MTf