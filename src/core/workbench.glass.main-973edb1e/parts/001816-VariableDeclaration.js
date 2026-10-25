var Fcs,
  ECf,
  jpl,
  aAi,
  Bcs,
  lAi = L({
    "search.js"() {
      "use strict";

      E(), bi(), wr(), cd(), $o(), fo(), fs(), Js(), Eo(), Vi(), Da(), ho(), (t => {
        const e = [];
        function n(r) {
          let s = r;
          return s && e.push(s), {
            dispose() {
              if (s) {
                const o = e.indexOf(s);
                o >= 0 && (e.splice(o, 1), s = void 0);
              }
            }
          };
        }
        t.register = n;
        function i() {
          return e.slice(0);
        }
        t.all = i;
      })(Fcs || (Fcs = {})), ECf = class {
        constructor(t, e) {
          this.symbol = t, this.provider = e;
        }
      }, jpl = /\s?[#:\(](?:line )?(\d*)(?:[#:,](\d*))?\)?:?\s*$/, aAi = (t => (t[t.Idle = 0] = "Idle", t[t.Searching = 1] = "Searching", t[t.SlowSearch = 2] = "SlowSearch", t))(aAi || {}), Bcs = new pn("searchState", 0);
    }
  }),
  i5,
  ICf,
  xRn,
  xCf,
  G4 = L({
    "workingCopyService.js"() {
      "use strict";

      E(), kt(), Un(), qt(), Sn(), Ve(), hu(), bi(), i5 = Qn("workingCopyService"), ICf = class extends Error {
        constructor(t, e) {
          super(t), this.name = "WorkingCopyLeakError", this.stack = e;
        }
      }, xRn = class Uir extends at {
        constructor() {
          super(...arguments), this._onDidRegister = this._register(new Ze()), this.onDidRegister = this._onDidRegister.event, this._onDidUnregister = this._register(new Ze()), this.onDidUnregister = this._onDidUnregister.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidSave = this._register(new Ze()), this.onDidSave = this._onDidSave.event, this._workingCopies = new Set(), this.mapResourceToWorkingCopies = new od(), this.mapWorkingCopyToListeners = this._register(new ua()), this.mapLeakToCounter = new Map();
        }
        get workingCopies() {
          return Array.from(this._workingCopies.values());
        }
        registerWorkingCopy(e) {
          let n = this.mapResourceToWorkingCopies.get(e.resource);
          if (n?.has(e.typeId)) throw new Error(`Cannot register more than one working copy with the same resource ${e.resource.toString()} and type ${e.typeId}.`);
          this._workingCopies.add(e), n || (n = new Map(), this.mapResourceToWorkingCopies.set(e.resource, n)), n.set(e.typeId, e);
          const i = new Pt();
          i.add(e.onDidChangeContent(() => this._onDidChangeContent.fire(e))), i.add(e.onDidChangeDirty(() => this._onDidChangeDirty.fire(e))), i.add(e.onDidSave(s => this._onDidSave.fire({
            workingCopy: e,
            ...s
          }))), this.mapWorkingCopyToListeners.set(e, i), this._onDidRegister.fire(e), e.isDirty() && this._onDidChangeDirty.fire(e);
          const r = this.trackLeaks(e);
          return On(() => {
            r && this.untrackLeaks(r), this.unregisterWorkingCopy(e), this._onDidUnregister.fire(e);
          });
        }
        unregisterWorkingCopy(e) {
          this._workingCopies.delete(e);
          const n = this.mapResourceToWorkingCopies.get(e.resource);
          n?.delete(e.typeId) && n.size === 0 && this.mapResourceToWorkingCopies.delete(e.resource), e.isDirty() && this._onDidChangeDirty.fire(e), this.mapWorkingCopyToListeners.deleteAndDispose(e);
        }
        has(e) {
          return st.isUri(e) ? this.mapResourceToWorkingCopies.has(e) : this.mapResourceToWorkingCopies.get(e.resource)?.has(e.typeId) ?? !1;
        }
        get(e) {
          return this.mapResourceToWorkingCopies.get(e.resource)?.get(e.typeId);
        }
        getAll(e) {
          const n = this.mapResourceToWorkingCopies.get(e);
          if (n) return Array.from(n.values());
        }
        trackLeaks(e) {
          if (Uir.LEAK_REPORTED || this._workingCopies.size < Uir.LEAK_TRACKING_THRESHOLD) return;
          const n = `${e.resource.scheme}#${e.typeId || "<no typeId>"}
${new Error().stack?.split(`
`).slice(2).join(`
`) ?? ""}`,
            i = (this.mapLeakToCounter.get(n) ?? 0) + 1;
          if (this.mapLeakToCounter.set(n, i), this._workingCopies.size > Uir.LEAK_REPORTING_THRESHOLD) {
            Uir.LEAK_REPORTED = !0;
            const [r, s] = Array.from(this.mapLeakToCounter.entries()).reduce(([a, l], [c, u]) => u > l ? [c, u] : [a, l]),
              o = `Potential working copy LEAK detected, having ${this._workingCopies.size} working copies already. Most frequent owner (${s})`;
            Sr(new ICf(o, r));
          }
          return n;
        }
        untrackLeaks(e) {
          const n = (this.mapLeakToCounter.get(e) ?? 1) - 1;
          this.mapLeakToCounter.set(e, n), n === 0 && this.mapLeakToCounter.delete(e);
        }
        get hasDirty() {
          for (const e of this._workingCopies) if (e.isDirty()) return !0;
          return !1;
        }
        get dirtyCount() {
          let e = 0;
          for (const n of this._workingCopies) n.isDirty() && e++;
          return e;
        }
        get dirtyWorkingCopies() {
          return this.workingCopies.filter(e => e.isDirty());
        }
        get modifiedCount() {
          let e = 0;
          for (const n of this._workingCopies) n.isModified() && e++;
          return e;
        }
        get modifiedWorkingCopies() {
          return this.workingCopies.filter(e => e.isModified());
        }
        isDirty(e, n) {
          const i = this.mapResourceToWorkingCopies.get(e);
          if (i) {
            if (typeof n == "string") return i.get(n)?.isDirty() ?? !1;
            for (const [, r] of i) if (r.isDirty()) return !0;
          }
          return !1;
        }
      }, xRn.LEAK_TRACKING_THRESHOLD = 256, xRn.LEAK_REPORTING_THRESHOLD = 2 * xRn.LEAK_TRACKING_THRESHOLD, xRn.LEAK_REPORTED = !1, xCf = xRn, Cn(i5, xCf, 1);
    }
  }),
  ACf,
  gXk = L({
    "cacheState.js"() {
      "use strict";

      E(), bi(), pbn(), oN(), sp(), ACf = class {
        constructor(t, e, n, i, r = 0, s = Date.now) {
          if (this.cacheQuery = t, this.loadFn = e, this.disposeFn = n, this.previousCacheState = i, this.reinitCooldownMs = r, this.now = s, this._loadedAt = 0, this._cacheKey = hbn.nextId(), this.query = this.cacheQuery(this._cacheKey), this.loadingPhase = 1, this.previousCacheState) {
            const o = Object.assign({}, this.query, {
                cacheKey: null
              }),
              a = Object.assign({}, this.previousCacheState.query, {
                cacheKey: null
              });
            Jh(o, a) || (this.previousCacheState.dispose(), this.previousCacheState = void 0);
          }
        }
        get cacheKey() {
          return this.loadingPhase === 3 || !this.previousCacheState ? this._cacheKey : this.previousCacheState.cacheKey;
        }
        get isLoaded() {
          const t = this.loadingPhase === 3;
          return t || !this.previousCacheState ? t : this.previousCacheState.isLoaded;
        }
        get isUpdating() {
          const t = this.loadingPhase === 2;
          return t || !this.previousCacheState ? t : this.previousCacheState.isUpdating;
        }
        get loadedAt() {
          return this.loadingPhase === 3 || !this.previousCacheState ? this._loadedAt : this.previousCacheState.loadedAt;
        }
        load() {
          return this.isUpdating ? this : this.reinitCooldownMs > 0 && this.previousCacheState?.isLoaded && this.now() - this.previousCacheState.loadedAt < this.reinitCooldownMs ? this : (this.loadingPhase = 2, this.loadPromise = (async () => {
            try {
              await this.loadFn(this.query), this.loadingPhase = 3, this._loadedAt = this.now(), this.previousCacheState && (this.previousCacheState.dispose(), this.previousCacheState = void 0);
            } catch (t) {
              if (this.loadingPhase = 4, Ra(t) || t instanceof Pxi && t.code === pdl.canceled) return;
              throw t;
            }
          })(), this);
        }
        dispose() {
          this.loadPromise ? (async () => {
            try {
              await this.loadPromise;
            } catch {}
            this.loadingPhase = 5, this.disposeFn(this._cacheKey);
          })() : this.loadingPhase = 5, this.previousCacheState && (this.previousCacheState.dispose(), this.previousCacheState = void 0);
        }
      };
    }
  }),
  hI,
  CV = L({
    "history.js"() {
      "use strict";

      E(), kt(), hI = Qn("historyService");
    }
  }),
  cle,
  Ucs = L({
    "resources.js"() {
      "use strict";

      E(), Sn(), sp(), Gl(), qt(), Rr(), Ve(), WB(), wr(), ur(), Yi(), hu(), JR(), cle = class extends at {
        constructor(t, e, n, i) {
          super(), this.getExpression = t, this.shouldUpdate = e, this.contextService = n, this.configurationService = i, this._onExpressionChange = this._register(new Ze()), this.onExpressionChange = this._onExpressionChange.event, this.mapFolderToParsedExpression = new Map(), this.mapFolderToConfiguredExpression = new Map(), this.updateExpressions(!1), this.registerListeners();
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(t => {
            this.shouldUpdate(t) && this.updateExpressions(!0);
          })), this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.updateExpressions(!0)));
        }
        updateExpressions(t) {
          let e = !1;
          for (const s of this.contextService.getWorkspace().folders) {
            const o = s.uri.toString(),
              a = this.doGetExpression(s.uri),
              l = this.mapFolderToConfiguredExpression.get(o);
            a ? (!l || !Jh(l.expression, a.expression)) && (e = !0, this.mapFolderToParsedExpression.set(o, ACe(a.expression)), this.mapFolderToConfiguredExpression.set(o, a)) : l && (e = !0, this.mapFolderToParsedExpression.delete(o), this.mapFolderToConfiguredExpression.delete(o));
          }
          const n = new lZ(this.contextService.getWorkspace().folders.map(s => s.uri));
          for (const [s] of this.mapFolderToConfiguredExpression) s !== cle.NO_FOLDER && (n.has(st.parse(s)) || (this.mapFolderToParsedExpression.delete(s), this.mapFolderToConfiguredExpression.delete(s), e = !0));
          const i = this.doGetExpression(void 0),
            r = this.mapFolderToConfiguredExpression.get(cle.NO_FOLDER);
          i ? (!r || !Jh(r.expression, i.expression)) && (e = !0, this.mapFolderToParsedExpression.set(cle.NO_FOLDER, ACe(i.expression)), this.mapFolderToConfiguredExpression.set(cle.NO_FOLDER, i)) : r && (e = !0, this.mapFolderToParsedExpression.delete(cle.NO_FOLDER), this.mapFolderToConfiguredExpression.delete(cle.NO_FOLDER)), t && e && this._onExpressionChange.fire();
        }
        doGetExpression(t) {
          const e = this.getExpression(t);
          if (!e) return;
          const n = Object.keys(e);
          if (n.length === 0) return;
          let i = !1;
          const r = Object.create(null);
          for (const s of n) {
            i || (i = Aj(s));
            let o = s;
            const a = IXy(o, !0);
            if (a) {
              const l = a.toLowerCase();
              a !== a.toLowerCase() && (o = `${l}${o.substring(1)}`);
            }
            r[o] = e[s];
          }
          return {
            expression: r,
            hasAbsolutePath: i
          };
        }
        matches(t, e) {
          if (this.mapFolderToParsedExpression.size === 0) return !1;
          const n = this.contextService.getWorkspaceFolder(t);
          let i, r;
          if (n && this.mapFolderToParsedExpression.has(n.uri.toString()) ? (i = this.mapFolderToParsedExpression.get(n.uri.toString()), r = this.mapFolderToConfiguredExpression.get(n.uri.toString())) : (i = this.mapFolderToParsedExpression.get(cle.NO_FOLDER), r = this.mapFolderToConfiguredExpression.get(cle.NO_FOLDER)), !i) return !1;
          let s;
          return n ? s = hD(n.uri, t) : s = this.uriToPath(t), typeof s == "string" && i(s, void 0, e) ? !0 : s !== this.uriToPath(t) && r?.hasAbsolutePath ? !!i(this.uriToPath(t), void 0, e) : !1;
        }
        uriToPath(t) {
          return t.scheme === Mt.file ? t.fsPath : t.path;
        }
      }, cle.NO_FOLDER = null, cle = Ae([F(2, kr), F(3, fi)], cle);
    }
  }),
  MA,
  BO = L({
    "editorInput.js"() {
      "use strict";

      E(), qt(), cd(), Rr(), MA = class extends Yna {
        constructor() {
          super(...arguments), this._onDidChangeDirty = this._register(new Ze()), this._onDidChangeLabel = this._register(new Ze()), this._onDidChangeCapabilities = this._register(new Ze()), this._onWillDispose = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this.onDidChangeLabel = this._onDidChangeLabel.event, this.onDidChangeCapabilities = this._onDidChangeCapabilities.event, this.onWillDispose = this._onWillDispose.event;
        }
        get editorId() {}
        get capabilities() {
          return 2;
        }
        hasCapability(t) {
          return t === 0 ? this.capabilities === 0 : (this.capabilities & t) !== 0;
        }
        isReadonly() {
          return this.hasCapability(2);
        }
        getName() {
          return `Editor ${this.typeId}`;
        }
        getDescription(t) {}
        getTitle(t) {
          return this.getName();
        }
        getLabelExtraClasses() {
          return [];
        }
        getAriaLabel() {
          return this.getTitle(0);
        }
        getIcon() {}
        getTelemetryDescriptor() {
          return {
            typeId: this.typeId
          };
        }
        isDirty() {
          return !1;
        }
        isModified() {
          return this.isDirty();
        }
        isSaving() {
          return !1;
        }
        async resolve() {
          return null;
        }
        async save(t, e) {
          return this;
        }
        async saveAs(t, e) {
          return this;
        }
        async revert(t, e) {}
        async rename(t, e) {}
        copy() {
          return this;
        }
        canMove(t, e) {
          return !0;
        }
        matches(t) {
          if (Pk(t)) return this === t;
          const e = t.options?.override;
          return this.editorId !== e && e !== void 0 && this.editorId !== void 0 ? !1 : Xc(this.resource, $m.getCanonicalUri(t));
        }
        prefersEditorPane(t) {
          return t.at(0);
        }
        toUntyped(t) {}
        isDisposed() {
          return this._store.isDisposed;
        }
        dispose() {
          this.isDisposed() || this._onWillDispose.fire(), super.dispose();
        }
      };
    }
  }),
  cAi,
  gT,
  ule,
  ZI = L({
    "filesConfigurationService.js"() {
      "use strict";

      E(), Lt(), kt(), Un(), qt(), Ve(), Vi(), ur(), fs(), sp(), Ri(), wr(), Ucs(), Xn(), zp(), hb(), hu(), BO(), cd(), oT(), mT(), cAi = new pn("autoSaveAfterShortDelayContext", !1, !0), gT = Qn("filesConfigurationService"), ule = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this.configurationService = e, this.contextService = n, this.environmentService = i, this.uriIdentityService = r, this.fileService = s, this.markerService = o, this.textResourceConfigurationService = a, this._onDidChangeAutoSaveConfiguration = this._register(new Ze()), this.onDidChangeAutoSaveConfiguration = this._onDidChangeAutoSaveConfiguration.event, this._onDidChangeAutoSaveDisabled = this._register(new Ze()), this.onDidChangeAutoSaveDisabled = this._onDidChangeAutoSaveDisabled.event, this._onDidChangeFilesAssociation = this._register(new Ze()), this.onDidChangeFilesAssociation = this._onDidChangeFilesAssociation.event, this._onDidChangeReadonly = this._register(new Ze()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this.autoSaveConfigurationCache = new Mv(1e3), this.autoSaveAfterShortDelayOverrides = new od(), this.autoSaveDisabledOverrides = new od(), this.readonlyIncludeMatcher = this._register(new Mei(() => this.createReadonlyMatcher(q3o))), this.readonlyExcludeMatcher = this._register(new Mei(() => this.createReadonlyMatcher(z3o))), this.sessionReadonlyOverrides = new od(c => this.uriIdentityService.extUri.getComparisonKey(c)), this.autoSaveAfterShortDelayContext = cAi.bindTo(t);
          const l = e.getValue();
          this.currentGlobalAutoSaveConfiguration = this.computeAutoSaveConfiguration(void 0, l.files), this.currentFilesAssociationConfiguration = l?.files?.associations, this.currentHotExitConfiguration = l?.files?.hotExit || bY.ON_EXIT, this.onFilesConfigurationChange(l, !1), this.registerListeners();
        }
        createReadonlyMatcher(t) {
          const e = this._register(new cle(n => this.configurationService.getValue(t, {
            resource: n
          }), n => n.affectsConfiguration(t), this.contextService, this.configurationService));
          return this._register(e.onExpressionChange(() => this._onDidChangeReadonly.fire())), e;
        }
        isReadonly(t, e) {
          const n = this.fileService.getProvider(t.scheme);
          if (n && aJy(n)) return n.readOnlyMessage ?? ule.READONLY_MESSAGES.providerReadonly;
          const i = this.sessionReadonlyOverrides.get(t);
          return typeof i == "boolean" ? i === !0 ? ule.READONLY_MESSAGES.sessionReadonly : !1 : this.uriIdentityService.extUri.isEqualOrParent(t, this.environmentService.userRoamingDataHome) || this.uriIdentityService.extUri.isEqual(t, this.contextService.getWorkspace().configuration ?? void 0) ? !1 : this.readonlyIncludeMatcher.value.matches(t) ? this.readonlyExcludeMatcher.value.matches(t) ? !1 : ule.READONLY_MESSAGES.configuredReadonly : this.configuredReadonlyFromPermissions && e?.locked ? ule.READONLY_MESSAGES.fileLocked : e?.readonly ? ule.READONLY_MESSAGES.fileReadonly : !1;
        }
        async updateReadonly(t, e) {
          if (e === "toggle") {
            let n;
            try {
              n = await this.fileService.resolve(t, {
                resolveMetadata: !0
              });
            } catch {}
            e = !this.isReadonly(t, n);
          }
          e === "reset" ? this.sessionReadonlyOverrides.delete(t) : this.sessionReadonlyOverrides.set(t, e), this._onDidChangeReadonly.fire();
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(t => {
            t.affectsConfiguration("files") && this.onFilesConfigurationChange(this.configurationService.getValue(), !0);
          }));
        }
        onFilesConfigurationChange(t, e) {
          this.currentGlobalAutoSaveConfiguration = this.computeAutoSaveConfiguration(void 0, t.files), this.autoSaveConfigurationCache.clear(), this.autoSaveAfterShortDelayContext.set(this.getAutoSaveMode(void 0).mode === 1), e && this._onDidChangeAutoSaveConfiguration.fire();
          const n = t?.files?.associations;
          Jh(this.currentFilesAssociationConfiguration, n) || (this.currentFilesAssociationConfiguration = n, e && this._onDidChangeFilesAssociation.fire());
          const i = t?.files?.hotExit;
          i === bY.OFF || i === bY.ON_EXIT_AND_WINDOW_CLOSE ? this.currentHotExitConfiguration = i : this.currentHotExitConfiguration = bY.ON_EXIT;
          const r = !!t?.files?.readonlyFromPermissions;
          r !== !!this.configuredReadonlyFromPermissions && (this.configuredReadonlyFromPermissions = r, e && this._onDidChangeReadonly.fire());
        }
        getAutoSaveConfiguration(t) {
          const e = this.toResource(t);
          if (e) {
            let n = this.autoSaveConfigurationCache.get(e);
            return n || (n = this.computeAutoSaveConfiguration(e, this.textResourceConfigurationService.getValue(e, "files")), this.autoSaveConfigurationCache.set(e, n)), n;
          }
          return this.currentGlobalAutoSaveConfiguration;
        }
        computeAutoSaveConfiguration(t, e) {
          let n, i, r, s, o, a;
          switch (e?.autoSave ?? ule.DEFAULT_AUTO_SAVE_MODE) {
            case S8.AFTER_DELAY:
              {
                n = "afterDelay", i = typeof e?.autoSaveDelay == "number" && e.autoSaveDelay >= 0 ? e.autoSaveDelay : ule.DEFAULT_AUTO_SAVE_DELAY, a = i <= ule.DEFAULT_AUTO_SAVE_DELAY;
                break;
              }
            case S8.ON_FOCUS_CHANGE:
              n = "onFocusChange";
              break;
            case S8.ON_WINDOW_CHANGE:
              n = "onWindowChange";
              break;
          }
          return e?.autoSaveWorkspaceFilesOnly === !0 && (r = !0, t && !this.contextService.isInsideWorkspace(t) && (o = !0, a = void 0)), e?.autoSaveWhenNoErrors === !0 && (s = !0, a = void 0), {
            autoSave: n,
            autoSaveDelay: i,
            autoSaveWorkspaceFilesOnly: r,
            autoSaveWhenNoErrors: s,
            isOutOfWorkspace: o,
            isShortAutoSaveDelay: a
          };
        }
        toResource(t) {
          return t instanceof MA ? $m.getOriginalUri(t, {
            supportSideBySide: Mm.PRIMARY
          }) : t;
        }
        hasShortAutoSaveDelay(t) {
          const e = this.toResource(t);
          return e && this.autoSaveAfterShortDelayOverrides.has(e) ? !0 : this.getAutoSaveConfiguration(e).isShortAutoSaveDelay ? !e || !this.autoSaveDisabledOverrides.has(e) : !1;
        }
        getAutoSaveMode(t, e) {
          const n = this.toResource(t);
          if (n && this.autoSaveAfterShortDelayOverrides.has(n)) return {
            mode: 1
          };
          if (n && this.autoSaveDisabledOverrides.has(n)) return {
            mode: 0,
            reason: 4
          };
          const i = this.getAutoSaveConfiguration(n);
          if (typeof i.autoSave > "u") return {
            mode: 0,
            reason: 1
          };
          if (typeof e == "number" && (i.autoSave === "afterDelay" && e !== 2 || i.autoSave === "onFocusChange" && e !== 3 && e !== 4 || i.autoSave === "onWindowChange" && e !== 4)) return {
            mode: 0,
            reason: 1
          };
          if (n) {
            if (i.autoSaveWorkspaceFilesOnly && i.isOutOfWorkspace) return {
              mode: 0,
              reason: 2
            };
            if (i.autoSaveWhenNoErrors && this.markerService.read({
              resource: n,
              take: 1,
              severities: Qu.Error
            }).length > 0) return {
              mode: 0,
              reason: 3
            };
          }
          switch (i.autoSave) {
            case "afterDelay":
              return typeof i.autoSaveDelay == "number" && i.autoSaveDelay <= ule.DEFAULT_AUTO_SAVE_DELAY ? {
                mode: i.autoSaveWhenNoErrors ? 2 : 1
              } : {
                mode: 2
              };
            case "onFocusChange":
              return {
                mode: 3
              };
            case "onWindowChange":
              return {
                mode: 4
              };
          }
        }
        async toggleAutoSave() {
          const t = this.configurationService.getValue("files.autoSave");
          let e;
          return [S8.AFTER_DELAY, S8.ON_FOCUS_CHANGE, S8.ON_WINDOW_CHANGE].some(n => n === t) ? e = S8.OFF : e = S8.AFTER_DELAY, this.configurationService.updateValue("files.autoSave", e);
        }
        enableAutoSaveAfterShortDelay(t) {
          const e = this.toResource(t);
          if (!e) return at.None;
          const n = this.autoSaveAfterShortDelayOverrides.get(e) ?? 0;
          return this.autoSaveAfterShortDelayOverrides.set(e, n + 1), On(() => {
            const i = this.autoSaveAfterShortDelayOverrides.get(e) ?? 0;
            i <= 1 ? this.autoSaveAfterShortDelayOverrides.delete(e) : this.autoSaveAfterShortDelayOverrides.set(e, i - 1);
          });
        }
        disableAutoSave(t) {
          const e = this.toResource(t);
          if (!e) return at.None;
          const n = this.autoSaveDisabledOverrides.get(e) ?? 0;
          return this.autoSaveDisabledOverrides.set(e, n + 1), n === 0 && this._onDidChangeAutoSaveDisabled.fire(e), On(() => {
            const i = this.autoSaveDisabledOverrides.get(e) ?? 0;
            i <= 1 ? (this.autoSaveDisabledOverrides.delete(e), this._onDidChangeAutoSaveDisabled.fire(e)) : this.autoSaveDisabledOverrides.set(e, i - 1);
          });
        }
        get isHotExitEnabled() {
          return this.contextService.getWorkspace().transient ? !1 : this.currentHotExitConfiguration !== bY.OFF;
        }
        get hotExitConfiguration() {
          return this.currentHotExitConfiguration;
        }
        preventSaveConflicts(t, e) {
          return this.configurationService.getValue("files.saveConflictResolution", {
            resource: t,
            overrideIdentifier: e
          }) !== "overwriteFileOnDisk";
        }
      }, ule.DEFAULT_AUTO_SAVE_MODE = ih ? S8.AFTER_DELAY : S8.OFF, ule.DEFAULT_AUTO_SAVE_DELAY = 1e3, ule.READONLY_MESSAGES = {
        providerReadonly: {
          value: D(12826, null),
          isTrusted: !0
        },
        sessionReadonly: {
          value: D(12827, null, "workbench.action.files.setActiveEditorWriteableInSession"),
          isTrusted: !0
        },
        configuredReadonly: {
          value: D(12828, null, `workbench.action.openSettings?${encodeURIComponent('["files.readonly"]')}`, "workbench.action.files.toggleActiveEditorReadonlyInSession"),
          isTrusted: !0
        },
        fileLocked: {
          value: D(12829, null, "workbench.action.files.setActiveEditorWriteableInSession"),
          isTrusted: !0
        },
        fileReadonly: {
          value: D(12830, null),
          isTrusted: !0
        }
      }, ule = Ae([F(0, Dr), F(1, fi), F(2, kr), F(3, oy), F(4, rh), F(5, Vr), F(6, q3), F(7, ew)], ule), Cn(gT, ule, 0);
    }
  }),
  A4e,
  RCf = L({
    "symbolsQuickAccess.js"() {
      "use strict";

      E(), Lt(), cVt(), Xn(), lAi(), Ey(), Xf(), Yi(), kc(), $o(), Js(), ur(), lf(), iqt(), vJ(), vs(), na(), A4e = class extends lVt {
        constructor(t, e, n, i, r) {
          super(A4e.PREFIX, {
            canAcceptInBackground: !0,
            noResultsPick: {
              label: D(9548, null)
            }
          }), this.labelService = t, this.openerService = e, this.editorService = n, this.configurationService = i, this.codeEditorService = r, this.delayer = this._register(new lW(A4e.TYPING_SEARCH_DELAY)), this.excludedProviders = new Set(), this._refreshExcludedProvidersFromConfig(), this._register(this.configurationService.onDidChangeConfiguration(s => {
            s.affectsConfiguration("search.quickAccess.excludeSymbolProviders") && this._refreshExcludedProvidersFromConfig();
          }));
        }
        get defaultFilterValue() {
          const t = this.codeEditorService.getFocusedCodeEditor();
          if (t) return f0i(t) ?? void 0;
        }
        get configuration() {
          const t = this.configurationService.getValue().workbench?.editor;
          return {
            openEditorPinned: !t?.enablePreviewFromQuickOpen || !t?.enablePreview,
            openSideBySideDirection: t?.openSideBySideDirection
          };
        }
        _getPicks(t, e, n) {
          return this.getSymbolPicks(t, void 0, n);
        }
        async getSymbolPicks(t, e, n) {
          return this.delayer.trigger(async () => n.isCancellationRequested ? [] : this.doGetSymbolPicks(qB(t), e, n), e?.delay);
        }
        async doGetSymbolPicks(t, e, n) {
          let i, r;
          t.values && t.values.length > 1 ? (i = rss(t.values[0]), r = rss(t.values.slice(1))) : i = t;
          const s = await TCf(i.original, this.excludedProviders, n);
          if (n.isCancellationRequested) return [];
          const o = [],
            a = this.configuration.openSideBySideDirection;
          for (const {
            symbol: l,
            provider: c
          } of s) {
            if (e?.skipLocal && !A4e.TREAT_AS_GLOBAL_SYMBOL_TYPES.has(l.kind) && l.containerName) continue;
            const u = l.name,
              d = `$(${hHe.toIcon(l.kind).id}) ${u}`,
              h = d.length - u.length;
            let p,
              f,
              g = !1;
            if (i.original.length > 0 && (i !== t && ([p, f] = tAn(d, {
              ...t,
              values: void 0
            }, 0, h), typeof p == "number" && (g = !0)), typeof p != "number" && ([p, f] = tAn(d, i, 0, h), typeof p != "number"))) continue;
            const _ = l.location.uri;
            let b;
            if (_) {
              const w = this.labelService.getUriLabel(_, {
                relative: !0
              });
              l.containerName ? b = `${l.containerName} \u2022 ${w}` : b = w;
            }
            let y, S;
            if (!g && r && r.original.length > 0) {
              if (b && ([y, S] = tAn(b, r)), typeof y != "number") continue;
              typeof p == "number" && (p += y);
            }
            const k = l.tags ? l.tags.indexOf(1) >= 0 : !1;
            o.push({
              symbol: l,
              resource: _,
              score: p,
              label: d,
              ariaLabel: u,
              highlights: k ? void 0 : {
                label: f,
                description: S
              },
              description: b,
              strikethrough: k,
              buttons: [{
                iconClass: a === "right" ? ni.asClassName(yt.splitHorizontal) : ni.asClassName(yt.splitVertical),
                tooltip: D(a === "right" ? 9549 : 9550, null)
              }],
              trigger: (w, T) => (this.openSymbol(c, l, n, {
                keyMods: T,
                forceOpenSideBySide: !0
              }), Rpe.CLOSE_PICKER),
              accept: async (w, T) => this.openSymbol(c, l, n, {
                keyMods: w,
                preserveFocus: T.inBackground,
                forcePinned: T.inBackground
              })
            });
          }
          return e?.skipSorting || o.sort((l, c) => this.compareSymbols(l, c)), o;
        }
        async openSymbol(t, e, n, i) {
          let r = e;
          typeof t.resolveWorkspaceSymbol == "function" && (r = (await t.resolveWorkspaceSymbol(e, n)) || e, n.isCancellationRequested) || (r.location.uri.scheme === Mt.http || r.location.uri.scheme === Mt.https ? await this.openerService.open(r.location.uri, {
            fromUserGesture: !0,
            allowContributedOpeners: !0
          }) : await this.editorService.openEditor({
            resource: r.location.uri,
            options: {
              preserveFocus: i?.preserveFocus,
              pinned: i.keyMods.ctrlCmd || i.forcePinned || this.configuration.openEditorPinned,
              selection: r.location.range ? zt.collapseToStart(r.location.range) : void 0
            }
          }, i.keyMods.alt || this.configuration.openEditorPinned && i.keyMods.ctrlCmd || i?.forceOpenSideBySide ? _2 : hB));
        }
        compareSymbols(t, e) {
          if (typeof t.score == "number" && typeof e.score == "number") {
            if (t.score > e.score) return -1;
            if (t.score < e.score) return 1;
          }
          if (t.symbol && e.symbol) {
            const n = t.symbol.name.toLowerCase(),
              i = e.symbol.name.toLowerCase(),
              r = n.localeCompare(i);
            if (r !== 0) return r;
          }
          if (t.symbol && e.symbol) {
            const n = hHe.toIcon(t.symbol.kind).id,
              i = hHe.toIcon(e.symbol.kind).id;
            return n.localeCompare(i);
          }
          return 0;
        }
        _refreshExcludedProvidersFromConfig() {
          const t = this.configurationService.getValue("search.quickAccess.excludeSymbolProviders"),
            e = Array.isArray(t) ? t : [];
          this.excludedProviders = new Set(e.map(n => n.toLowerCase()));
        }
      }, A4e.PREFIX = "#", A4e.TYPING_SEARCH_DELAY = 200, A4e.TREAT_AS_GLOBAL_SYMBOL_TYPES = new Set([4, 9, 0, 10, 2, 3, 1]), A4e = Ae([F(0, Kp), F(1, oc), F(2, mr), F(3, fi), F(4, Xu)], A4e);
    }
  });
function EEt(t, e) {
  return n => {
    const i = n.get(Nl),
      r = n.get(Pl),
      o = {
        keybindings: i.lookupKeybindings(t)
      };
    r.navigate(!!e, o);
  };
}