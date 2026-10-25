qRh,
  zRh,
  JE,
  dnr = W({
    "anythingQuickAccess.js"() {
      "use strict";

      I(), j1_(), tc(), Vhe(), Ube(), Xte(), nt(), Cit(), pT(), di(), aT(), Tu(), Qt(), Ui(), jr(), Wi(), we(), xu(), VD(), Gl(), El(), ut(), gL(), Sn(), Nc(), $i(), rr(), gn(), q1_(), Ks(), Lk(), L8(), hi(), aE(), lc(), gAo(), SZ(), aEe(), MAo(), jl(), Ct(), Si(), Ar(), ul(), eG(), zC(), ao(), pr(), Xn(), ipe(), Z1_(), rae(), OTe(), H2(), ga(), qn(), Fo(), uz(), rl(), br(), Q1_(), qRh = k(9351, null), zRh = class extends Ee {
        constructor(e, t) {
          super(), this.provider = e, this.picker = void 0, this.scorerCache = Object.create(null), this.fileQueryCache = void 0, this.lastOriginalFilter = void 0, this.lastFilter = void 0, this.lastRange = void 0, this.lastGlobalPicks = void 0, this.isQuickNavigating = void 0, this.editorViewState = this._register(t.createInstance(Izt));
        }
        dispose() {
          this.fileQueryCache?.dispose(), this.fileQueryCache = void 0, super.dispose();
        }
        set(e) {
          this.picker = e, It.once(e.onDispose)(() => {
            e === this.picker && (this.picker = void 0);
          });
          const t = !!e.quickNavigate;
          t || (this.fileQueryCache = this.provider.createFileQueryCache(), this.scorerCache = Object.create(null)), this.isQuickNavigating = t, this.lastOriginalFilter = void 0, this.lastFilter = void 0, this.lastRange = void 0, this.lastGlobalPicks = void 0, this.editorViewState.reset();
        }
      }, JE = class extends Ote {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F) {
          super(JE.PREFIX, {
            canAcceptInBackground: !0
          }), this.instantiationService = e, this.searchService = t, this.contextService = n, this.appLayoutService = i, this.pathService = r, this.environmentService = s, this.fileService = o, this.labelService = a, this.modelService = c, this.languageService = l, this.workingCopyService = u, this.configurationService = h, this.editorService = p, this.historyService = g, this.filesConfigurationService = f, this.textModelService = v, this.uriIdentityService = b, this.quickInputService = y, this.keybindingService = w, this.logService = E, this.customEditorLabelService = x, this.workspaceContextService = A, this.selectedContextService = M, this.cursorIgnoreService = D, this.cppEventLoggerService = L, this.composerDataService = O, this.experimentService = F, this.labelOnlyEditorHistoryPickAccessor = new bhs({
            skipDescription: !0
          }), this.fileQueryDelayer = this._register(new qO(JE.TYPING_SEARCH_DELAY)), this.sharedFileSearch = this._register(new GRh()), this.lazyRegistry = new zf(() => yn.as(aH.Quickaccess)), this.pickState = this._register(new zRh(this, this.instantiationService)), this.fileQueryBuilder = this.instantiationService.createInstance(rz), this.workspaceSymbolsQuickAccess = this._register(this.instantiationService.createInstance(tpe)), this.editorSymbolsQuickAccess = this.instantiationService.createInstance(nae);
        }
        get scorerCache() {
          return this.pickState.scorerCache;
        }
        get defaultFilterValue() {
          if (this.configuration.preserveInput) return oqt.LAST;
        }
        get configuration() {
          const e = this.configurationService.getValue().workbench?.editor,
            t = this.configurationService.getValue().search,
            n = this.configurationService.getValue().workbench.quickOpen;
          return {
            openEditorPinned: !e?.enablePreviewFromQuickOpen || !e?.enablePreview,
            openSideBySideDirection: e?.openSideBySideDirection,
            includeSymbols: t?.quickOpen.includeSymbols,
            includeHistory: t?.quickOpen.includeHistory,
            historyFilterSortOrder: t?.quickOpen.history.filterSortOrder,
            preserveInput: n.preserveInput,
            useVscodeSearch: t?.quickOpen.useVscodeSearch ?? !1
          };
        }
        provide(e, t, n) {
          const i = new We();
          this.pickState.set(e), i.add(e.onDidAccept(() => {
            const s = [],
              o = new Map();
            for (const a of e.items) {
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
          const r = i.add(new on());
          return i.add(e.onDidChangeActive(() => {
            r.value = void 0;
            const [s] = e.activeItems;
            unr(s) && (r.value = this.decorateAndRevealSymbolRange(s));
          })), i.add(It.once(e.onDidHide)(({
            reason: s
          }) => {
            s === b6e.Gesture && this.pickState.editorViewState.restore();
          })), i.add(super.provide(e, t, n)), i;
        }
        decorateAndRevealSymbolRange(e) {
          const t = this.editorService.activeEditor;
          if (!this.uriIdentityService.extUri.isEqual(e.resource, t?.resource)) return Ee.None;
          const n = this.editorService.activeTextEditorControl;
          return n ? (this.pickState.editorViewState.set(), n.revealRangeInCenter(e.range.selection, 0), this.addDecorations(n, e.range.decoration), en(() => this.clearDecorations(n))) : Ee.None;
        }
        _getPicks(e, t, n, i) {
          const r = V1_(e, [nae.PREFIX]);
          let s;
          if (r ? s = r.filter : s = e, this.pickState.lastRange = r?.range, e !== this.pickState.lastOriginalFilter && s === this.pickState.lastFilter) return null;
          const o = !!this.pickState.lastOriginalFilter;
          this.pickState.lastOriginalFilter = e, this.pickState.lastFilter = s;
          const a = this.pickState.picker?.items,
            c = this.pickState.picker?.activeItems[0];
          if (a && c) {
            const l = unr(c),
              u = c === JE.NO_RESULTS_PICK && s.indexOf(nae.PREFIX) >= 0;
            !l && !u && (this.pickState.lastGlobalPicks = {
              items: a,
              active: c
            });
          }
          return this.doGetPicks(s, {
            ...i,
            enableEditorSymbolSearch: o
          }, t, n);
        }
        initializeCaches() {
          this.reportInitializeCachesToSentry(), this.pickState.fileQueryCache = this.createFileQueryCache(), this.pickState.scorerCache = Object.create(null), this.sharedFileSearch.clear();
        }
        reportInitializeCachesToSentry() {
          try {
            if (!this.experimentService.getDynamicConfig("ripgrep_invocation_monitor_config", {
              disableExposureLog: !0
            }).report_initialize_caches) return;
            const t = this.pickState.fileQueryCache;
            Jm(new Error("QuickOpen file cache (re)initialized"), {
              captureContext: {
                level: "info",
                tags: {
                  client_error_type: "quickopen_cache_init",
                  force_upload: "forced"
                },
                extra: {
                  workspaceFolderCount: this.contextService.getWorkspace().folders.length,
                  existingCacheKey: t?.cacheKey ?? null,
                  existingCacheLoaded: !!t?.isLoaded,
                  existingCacheUpdating: !!t?.isUpdating
                }
              }
            });
          } catch {}
        }
        doGetPicksPublic(e, t, n, i) {
          return this.doGetPicks(e, t, n, i);
        }
        doGetPicks(e, t, n, i) {
          return this.configuration.useVscodeSearch ? this.doGetVscodePicks(e, t, n, i) : this.doGetCursorPicks(e, t, n, i);
        }
        doGetVscodePicks(e, t, n, i) {
          const r = Xq(e);
          if (t.enableEditorSymbolSearch) {
            const l = this.getEditorSymbolPicks(r, n, i);
            if (l) return l;
          }
          const s = this.pickState.picker?.activeItems[0];
          if (unr(s) && this.pickState.lastGlobalPicks) return this.pickState.lastGlobalPicks;
          const o = this.getEditorHistoryPicks(r),
            a = t.additionPicks?.filter(l => l.type !== "section");
          let c = new Array();
          if (a) for (const l of a) {
            if (l.type === "separator") {
              c.push(l);
              continue;
            }
            if (!r.original) {
              l.highlights = void 0, c.push(l);
              continue;
            }
            const {
              score: u,
              labelMatch: h,
              descriptionMatch: p
            } = Bbe(l, r, !0, kse, this.pickState.scorerCache);
            u && (l.highlights = {
              label: h,
              description: p
            }, c.push(l));
          }
          return this.pickState.isQuickNavigating ? (c.length > 0 && c.push({
            type: "separator",
            label: k(9353, null)
          }), c = o) : (t.includeHelp && c.push(...this.getHelpPicks(r, i, t)), o.length !== 0 && (c.push({
            type: "separator",
            label: k(9354, null)
          }), c.push(...o))), {
            picks: t.filter ? c.filter(l => t.filter?.(l)) : c,
            additionalPicks: (async () => {
              const l = new $c(h => this.uriIdentityService.extUri.getComparisonKey(h));
              for (const h of o) h.resource && l.set(h.resource, !0);
              let u = await this.getVscodeAdditionalPicks(r, l, this.configuration.includeSymbols, i);
              return t.filter && (u = u.filter(h => t.filter?.(h))), i.isCancellationRequested ? [] : u.length > 0 ? [{
                type: "separator",
                label: this.configuration.includeSymbols ? k(9355, null) : k(9356, null)
              }, ...u] : [];
            })(),
            mergeDelay: JE.SYMBOL_PICKS_MERGE_DELAY
          };
        }
        doGetCursorPicks(e, t, n, i) {
          const r = t?.excludeCursorIgnore ?? !1,
            s = Xq(e),
            o = u => u.filter(h => !("resource" in h && h.resource && this.cursorIgnoreService.shouldBlockUriFromReading(h.resource)));
          if (t.enableEditorSymbolSearch) {
            const u = this.getEditorSymbolPicks(s, n, i);
            if (u) return u;
          }
          const a = this.pickState.picker?.activeItems[0];
          if (unr(a) && this.pickState.lastGlobalPicks) return this.pickState.lastGlobalPicks;
          let c = r ? o(this.getEditorHistoryPicks(s)) : this.getEditorHistoryPicks(s),
            l = new Array();
          if (t.additionPicks) for (const u of t.additionPicks) {
            if (u.type === "separator") {
              l.push(u);
              continue;
            }
            if (u.type === "section") {
              l.push(u);
              continue;
            }
            if (!s.original) {
              u.highlights = void 0, l.push(u);
              continue;
            }
            const {
              score: h,
              labelMatch: p,
              descriptionMatch: g
            } = Bbe(u, s, !0, kse, this.pickState.scorerCache);
            h && (u.highlights = {
              label: p,
              description: g
            }, l.push(u));
          }
          return this.pickState.isQuickNavigating ? (l.length > 0 && l.push({
            type: "separator",
            label: k(9357, null)
          }), l = c) : (t.includeHelp && l.push(...this.getHelpPicks(s, i, t)), c.length !== 0 && (l.push({
            type: "separator",
            label: k(9358, null)
          }), l.push(...c))), r && (l = l.filter(u => u.type === "separator" || !("resource" in u) || !u.resource || !this.cursorIgnoreService.shouldBlockUriFromReading(u.resource))), {
            picks: t.filter ? l.filter(u => t.filter?.(u)) : l,
            additionalPicks: (async () => {
              const u = new $c();
              for (const y of c) y.resource && u.set(y.resource, !0);
              let {
                highScoringPicks: h,
                lowScoringPicks: p
              } = await this.getCursorAdditionalPicks(s, u, this.configuration.includeSymbols, i);
              if (r && (h = o(h), p = o(p)), t.filter && (h = h.filter(t.filter), p = p.filter(t.filter)), i.isCancellationRequested) return [];
              let g = [];
              const f = this.configuration.includeSymbols ? k(9359, null) : k(9360, null);
              if (!(l.some(y => y !== JE.NO_RESULTS_PICK && y.type !== "separator" && y.type !== "section") || h.length > 0 || p.length > 0 || c.length > 0) && this.isValidFilePath(e)) {
                const y = this.createFilePicksForPath(e);
                g = [JE.NO_RESULTS_PICK, ...y.slice(1)];
              } else t.excludeSemanticSearch ? (g = [...h, ...p], g = g.length > 0 ? [{
                type: "separator",
                label: f
              }, ...g] : []) : (h.length > 0 && (g = [...g, {
                type: "separator",
                label: f
              }, ...h]), p.length > 0 && (g = [...g, {
                type: "separator",
                label: qRh
              }, ...p]));
              return g;
            })(),
            mergeDelay: t.isFromComposer ? this.configuration.includeSymbols ? JE.SYMBOL_PICKS_MERGE_DELAY : 50 : JE.SYMBOL_PICKS_MERGE_DELAY
          };
        }
        async getVscodeAdditionalPicks(e, t, n, i) {
          const [r, s] = await Promise.all([this.getFilePicks(e, t, i), this.getWorkspaceSymbolPicks(e, n, i)]);
          if (i.isCancellationRequested) return [];
          const o = g4g([...r, ...s], (c, l) => _Bn(c, l, e, !0, kse, this.pickState.scorerCache), JE.MAX_RESULTS),
            a = [];
          for (const c of o) if (c.highlights) a.push(c);else {
            const {
              score: l,
              labelMatch: u,
              descriptionMatch: h
            } = Bbe(c, e, !0, kse, this.pickState.scorerCache);
            if (!l) continue;
            c.highlights = {
              label: u,
              description: h
            }, a.push(c);
          }
          return a;
        }
        async getCursorAdditionalPicks(e, t, n, i) {
          const [r, s] = await Promise.all([this.getFilePicks(e, t, i), this.getWorkspaceSymbolPicks(e, n, i)]);
          if (i.isCancellationRequested) return {
            highScoringPicks: [],
            lowScoringPicks: []
          };
          const o = [...r, ...s];
          o.sort((v, b) => _Bn(v, b, e, !0, kse, this.pickState.scorerCache));
          const a = DAo.HIGH_SCORING_THRESHOLD,
            c = DAo.HIGH_SCORING_CAP_ITEMS,
            l = [],
            u = [];
          for (const v of o) {
            const {
                score: b,
                labelMatch: y,
                descriptionMatch: w
              } = Bbe(v, e, !0, kse, this.pickState.scorerCache),
              E = {
                ...v,
                highlights: {
                  label: y,
                  description: w
                }
              };
            if (b >= a && l.length < c ? l.push(E) : u.push(E), l.length + u.length >= JE.MAX_RESULTS) break;
          }
          const h = JE.MAX_RESULTS,
            p = Math.min(l.length, h),
            g = Math.min(u.length, h - p);
          return {
            highScoringPicks: l.filter(v => {
              const b = [...(v.highlights?.label ?? []), ...(v.highlights?.description ?? [])];
              return (e.values?.length ?? 1) <= 1 ? v : b.reduce((w, E) => w + (E.end - E.start), 0) / b.length > 3;
            }).slice(0, p),
            lowScoringPicks: u.slice(0, g)
          };
        }
        getEditorHistoryPicks(e) {
          const t = this.configuration;
          if (!e.normalized) return this.historyService.getHistory().filter(r => {
            const s = r.resource;
            return !s || !s.path.includes("/.cursor/worktrees/");
          }).map(r => this.createAnythingPick(r, t));
          if (!this.configuration.includeHistory) return [];
          const n = e.containsPathSeparator ? kse : this.labelOnlyEditorHistoryPickAccessor,
            i = [];
          for (const r of this.historyService.getHistory()) {
            const s = r.resource;
            if (!s || !this.fileService.hasProvider(s) && s.scheme !== ft.untitled && s.scheme !== ft.vscodeTerminal && s.scheme !== ft.aiChat || s.path.includes("/.cursor/worktrees/")) continue;
            const o = this.createAnythingPick(r, t),
              {
                score: a,
                labelMatch: c,
                descriptionMatch: l
              } = Bbe(o, e, !1, n, this.pickState.scorerCache);
            a && (o.highlights = {
              label: c,
              description: l
            }, i.push(o));
          }
          return this.configuration.historyFilterSortOrder === "recency" ? i : i.sort((r, s) => _Bn(r, s, e, !1, n, this.pickState.scorerCache));
        }
        getEditorHistoryPickerItems(e) {
          return this.getEditorHistoryPicks(Xq(e));
        }
        createFileQueryCache() {
          return new PRh(e => this.fileQueryBuilder.file(this.getScopedFoldersForSearch(), this.getFileQueryOptions({
            cacheKey: e
          })), e => this.quickAccessFileSearch(e), e => this.searchService.clearCache(e), this.pickState.fileQueryCache, JE.FILE_QUERY_CACHE_REINIT_COOLDOWN_MS).load();
        }
        getScopedFoldersForSearch() {
          const e = this.contextService.getWorkspace().folders;
          return e.length === 0, e;
        }
        shouldSuppressFileSearch() {
          const e = this.getScopedFoldersForSearch();
          return e.length > 0 && e.every(t => {
            const n = Ae.isUri(t) ? t.scheme : t.uri.scheme;
            return n === ft.vscodeRemote && !this.searchService.schemeHasFileSearchProvider(n);
          });
        }
        quickAccessFileSearch(e, t) {
          return this.shouldSuppressFileSearch() ? Promise.resolve({
            results: [],
            messages: [],
            limitHit: !1
          }) : this.searchService.fileSearch(e, t);
        }
        async getFilePicks(e, t, n, i) {
          if (!e.normalized) return [];
          const r = await this.getAbsolutePathFileResult(e, n);
          if (n.isCancellationRequested) return [];
          let s;
          if (r) {
            if (t.has(r)) return [];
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
          if (i?.skipTypingDelay || this.pickState.fileQueryCache?.isLoaded ? s = await this.doFileSearch(e, n) : s = await this.fileQueryDelayer.trigger(async () => n.isCancellationRequested ? [] : this.doFileSearch(e, n)), n.isCancellationRequested) return [];
          const o = this.configuration;
          return s.filter(a => !t.has(a)).map(a => this.createAnythingPick(a, o));
        }
        async doFileSearch(e, t) {
          const [n, i] = await Promise.all([this.getFileSearchResults(e, t), this.getRelativePathFileResults(e, t)]);
          if (t.isCancellationRequested) return [];
          if (!i) return n;
          const r = new $c();
          for (const s of i) r.set(s, !0);
          return [...n.filter(s => !r.has(s)), ...i];
        }
        async getFileSearchResults(e, t) {
          let n = "";
          e.values && e.values.length > 1 ? n = e.values[0].original : n = e.original;
          const i = await this.doGetSharedFileSearchResults(n, t);
          if (!i || t.isCancellationRequested) return [];
          const r = [...i.results];
          if (i.limitHit && e.values && e.values.length > 1) {
            const s = await this.doGetFileSearchResults(e.original, t);
            if (t.isCancellationRequested) return [];
            const o = new $c();
            for (const a of r) o.set(a.resource, !0);
            for (const a of s.results) o.has(a.resource) || r.push(a);
          }
          return r.map(s => s.resource);
        }
        doGetSharedFileSearchResults(e, t) {
          const n = this.pickState.fileQueryCache?.cacheKey;
          return !n || this.shouldSuppressFileSearch() ? this.doGetFileSearchResults(e, t) : this.sharedFileSearch.join(`${n}
${e}`, t, i => this.doGetFileSearchResults(e, i));
        }
        doGetFileSearchResults(e, t) {
          const n = Date.now();
          return this.quickAccessFileSearch(this.fileQueryBuilder.file(this.getScopedFoldersForSearch(), this.getFileQueryOptions({
            filePattern: e,
            cacheKey: this.pickState.fileQueryCache?.cacheKey,
            maxResults: JE.MAX_RESULTS
          })), t).finally(() => {
            this.logService.trace(`QuickAccess fileSearch ${Date.now() - n}ms`);
          });
        }
        getFileQueryOptions(e) {
          const t = [];
          return {
            _reason: "openFileHandler",
            extraFileResources: this.instantiationService.invokeFunction(Qtr),
            filePattern: e.filePattern || "",
            cacheKey: e.cacheKey,
            maxResults: e.maxResults || 0,
            sortByScore: !0,
            excludePattern: t
          };
        }
        async getAbsolutePathFileResult(e, t) {
          if (!e.containsPathSeparator) return;
          const n = await this.pathService.userHome(),
            i = OXs(e.original, n.scheme === ft.file ? n.fsPath : n.path);
          if (t.isCancellationRequested) return;
          const r = (await this.pathService.path).isAbsolute(i);
          if (!t.isCancellationRequested && r) {
            const s = rN(await this.pathService.fileURI(i), this.environmentService.remoteAuthority, this.pathService.defaultUriScheme);
            if (t.isCancellationRequested) return;
            try {
              if ((await this.fileService.stat(s)).isFile) return s;
            } catch {}
          }
        }
        async getRelativePathFileResults(e, t) {
          if (!e.containsPathSeparator) return;
          if (!(await this.pathService.path).isAbsolute(e.original)) {
            const i = [];
            for (const r of this.contextService.getWorkspace().folders) {
              if (t.isCancellationRequested) break;
              const s = rN(r.toResource(e.original), this.environmentService.remoteAuthority, this.pathService.defaultUriScheme);
              try {
                (await this.fileService.stat(s)).isFile && i.push(s);
              } catch {}
            }
            return i;
          }
        }
        getHelpPicks(e, t, n) {
          return e.normalized ? [] : this.lazyRegistry.value.getQuickAccessProviders().filter(r => r.helpEntries.some(s => s.commandCenterOrder !== void 0)).flatMap(r => r.helpEntries.filter(s => s.commandCenterOrder !== void 0).map(s => {
            const o = {
                ...n,
                includeHelp: r.prefix === JE.PREFIX ? !1 : n?.includeHelp
              },
              a = s.commandCenterLabel ?? s.description;
            return {
              label: a,
              description: s.prefix ?? r.prefix,
              commandCenterOrder: s.commandCenterOrder,
              keybinding: s.commandId ? this.keybindingService.lookupKeybinding(s.commandId) : void 0,
              ariaLabel: k(9361, null, a, s.description),
              accept: () => {
                this.quickInputService.quickAccess.show(r.prefix, {
                  preserveValue: !0,
                  providerOptions: o
                });
              }
            };
          })).sort((r, s) => r.commandCenterOrder - s.commandCenterOrder);
        }
        async getWorkspaceSymbolPicks(e, t, n) {
          return !e.normalized || !t || this.pickState.lastRange ? [] : this.workspaceSymbolsQuickAccess.getSymbolPicks(e.original, {
            skipLocal: !0,
            skipSorting: !0,
            delay: JE.TYPING_SEARCH_DELAY
          }, n);
        }
        getEditorSymbolPicks(e, t, n) {
          const i = e.original.split(nae.PREFIX),
            r = i.length > 1 ? i[i.length - 1].trim() : void 0;
          if (typeof r != "string") return null;
          const s = this.pickState.lastGlobalPicks?.active;
          if (!s) return null;
          const o = s.resource;
          return !o || !this.fileService.hasProvider(o) && o.scheme !== ft.untitled || (s.label.includes(nae.PREFIX) || s.description?.includes(nae.PREFIX)) && i.length < 3 ? null : this.doGetEditorSymbolPicks(s, o, r, t, n);
        }
        async doGetEditorSymbolPicks(e, t, n, i, r) {
          try {
            this.pickState.editorViewState.set(), await this.pickState.editorViewState.openTransientEditor({
              resource: t,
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
          let s = this.modelService.getModel(t);
          if (!s) try {
            const a = await this.textModelService.createModelReference(t);
            if (r.isCancellationRequested || i.isDisposed) return a.dispose(), [];
            i.add(a), s = a.object.textEditorModel;
          } catch {
            return [];
          }
          const o = await this.editorSymbolsQuickAccess.getSymbolPicks(s, n, {
            extraContainerLabel: vse(e.label)
          }, i, r);
          return r.isCancellationRequested ? [] : o.map(a => a.type === "separator" ? a : {
            ...a,
            resource: t,
            description: a.description,
            trigger: (c, l) => (this.openAnything(t, {
              keyMods: l,
              range: a.range?.selection,
              forceOpenSideBySide: !0
            }), cH.CLOSE_PICKER),
            accept: (c, l) => this.openAnything(t, {
              keyMods: c,
              range: a.range?.selection,
              preserveFocus: l.inBackground,
              forcePinned: l.inBackground
            })
          });
        }
        addDecorations(e, t) {
          this.editorSymbolsQuickAccess.addDecorations(e, t);
        }
        clearDecorations(e) {
          this.editorSymbolsQuickAccess.clearDecorations(e);
        }
        createAnythingPick(e, t) {
          const n = !Ae.isUri(e);
          let i, r, s, o, a, c;
          if (oy(e)) i = Cd.getOriginalUri(e), r = e.getName(), s = e.getDescription(), o = e.isDirty() && !e.isSaving(), a = e.getLabelExtraClasses(), c = e.getIcon();else {
            i = Ae.isUri(e) ? e : e.resource;
            const p = this.customEditorLabelService.getName(i);
            r = p || _D(i), s = this.labelService.getUriLabel(p ? i : fl(i), {
              relative: !0
            }), o = this.workingCopyService.isDirty(i) && !this.filesConfigurationService.hasShortAutoSaveDelay(i), a = [];
          }
          const l = s ? `${r} ${s}` : r,
            u = new zf(() => w1(this.modelService, this.languageService, i, void 0, c).concat(a)),
            h = new zf(() => {
              const p = t.openSideBySideDirection,
                g = [];
              return g.push({
                iconClass: p === "right" ? Ft.asClassName(Oe.splitHorizontal) : Ft.asClassName(Oe.splitVertical),
                tooltip: k(p === "right" ? 9362 : 9363, null)
              }), n && g.push({
                iconClass: o ? "dirty-anything " + Ft.asClassName(Oe.circleFilled) : Ft.asClassName(Oe.close),
                tooltip: k(9364, null),
                alwaysVisible: o
              }), g;
            });
          return {
            resource: i,
            label: r,
            ariaLabel: o ? k(9365, null, l) : l,
            description: s,
            get iconClasses() {
              return u.value;
            },
            get buttons() {
              return h.value;
            },
            trigger: (p, g) => {
              switch (p) {
                case 0:
                  return this.openAnything(e, {
                    keyMods: g,
                    range: this.pickState.lastRange,
                    forceOpenSideBySide: !0
                  }), cH.CLOSE_PICKER;
                case 1:
                  if (!Ae.isUri(e)) return this.historyService.removeFromHistory(e), cH.REMOVE_ITEM;
              }
              return cH.NO_ACTION;
            },
            accept: (p, g) => this.openAnything(e, {
              keyMods: p,
              range: this.pickState.lastRange,
              preserveFocus: g.inBackground,
              forcePinned: g.inBackground
            })
          };
        }
        async openAnything(e, t) {
          const n = {
              preserveFocus: t.preserveFocus,
              pinned: t.keyMods?.ctrlCmd || t.forcePinned || this.configuration.openEditorPinned,
              selection: t.range ? _t.collapseToStart(t.range) : void 0
            },
            i = t.keyMods?.alt || this.configuration.openEditorPinned && t.keyMods?.ctrlCmd || t.forceOpenSideBySide ? cb : f1;
          if (i === cb && (await this.pickState.editorViewState.restore()), oy(e)) await this.editorService.openEditor(e, n, i);else {
            let r;
            Ae.isUri(e) ? r = {
              resource: e,
              options: n
            } : r = {
              ...e,
              options: {
                ...e.options,
                ...n
              }
            }, await this.editorService.openEditor(r, i);
          }
        }
        isValidFilePath(e) {
          return !e || e.trim().length === 0 || (e = e.trim(), /[\\/]$/.test(e)) ? !1 : !!((Ho ? rw : su).isAbsolute(e) || e.includes("/") || e.includes("\\") || /\.[a-zA-Z0-9]+$/.test(e));
        }
        createFilePicksForPath(e) {
          if (!this.isValidFilePath(e)) return [JE.NO_RESULTS_PICK];
          const t = [];
          t.push(JE.NO_RESULTS_PICK);
          const n = yM(e.trim());
          return t.push({
            id: JE.CREATE_FILE_PICK_ID,
            label: k(9366, null, n),
            description: k(9367, null),
            iconClass: Ft.asClassName(Oe.newFile),
            accept: async (i, r) => {
              await this.createNewFile(n, i);
            }
          }), t;
        }
        async createNewFile(e, t) {
          try {
            let n;
            if ((Ho ? rw : su).isAbsolute(e)) n = Ae.file(e);else {
              const s = this.contextService.getWorkspace().folders;
              if (s.length > 0) n = Ae.joinPath(s[0].uri, e);else throw new Error("No workspace found");
            }
            const r = fl(n);
            try {
              await this.fileService.stat(r);
            } catch {
              await this.fileService.createFolder(r);
            }
            try {
              await this.fileService.stat(n), await this.openAnything(n, {
                keyMods: t,
                forceOpenSideBySide: t?.alt || t?.ctrlCmd
              });
            } catch {
              await this.fileService.writeFile(n, Ai.fromString("")), await this.openAnything(n, {
                keyMods: t,
                forceOpenSideBySide: t?.alt || t?.ctrlCmd
              });
            }
          } catch (n) {
            await this.quickInputService.pick([], {
              placeHolder: k(9368, null, n.message)
            });
          }
        }
      }, JE.PREFIX = "", JE.NO_RESULTS_PICK = {
        label: k(9352, null),
        isNoResults: !0
      }, JE.CREATE_FILE_PICK_ID = "__createFile__", JE.MAX_RESULTS = 512, JE.TYPING_SEARCH_DELAY = 200, JE.SYMBOL_PICKS_MERGE_DELAY = 200, JE.FILE_QUERY_CACHE_REINIT_COOLDOWN_MS = 5e3, JE = re([C(0, wt), C(1, AZ), C(2, ei), C(3, d9), C(4, ql), C(5, nr), C(6, Mi), C(7, pc), C(8, yc), C(9, gc), C(10, VM), C(11, qt), C(12, hn), C(13, h0), C(14, Zw), C(15, wc), C(16, xa), C(17, Vs), C(18, Yr), C(19, Gn), C(20, iae), C(21, ei), C(22, OZ), C(23, iP), C(24, Uoe), C(25, Qs), C(26, zr)], JE);
    }
  }),
  KRh,
  rye,
  i$e,
  R9n,
  M9n,
  hnr,
  YRh,
  pnr,
  uEe,
  D9n,
  PAo,
  XRh,
  LAo,
  ZRh,
  QRh,
  JRh,
  eMh,
  tMh,
  nMh,
  iMh,
  rMh,
  sMh,
  oMh,
  aMh,
  cMh,
  lMh,
  uMh,
  dMh,
  hMh,
  pMh,
  NAo,
  mMh,
  gMh,
  fMh,
  vMh,
  _Mh,
  bMh,
  yMh,
  SMh,
  kMh,
  P9n,
  wMh,
  CMh,
  TMh,
  EMh,
  IMh,
  mnr,
  OAo,
  xMh,
  AMh,
  FAo,
  RMh,
  MMh,
  BAo,
  DMh,
  UAo,
  PMh