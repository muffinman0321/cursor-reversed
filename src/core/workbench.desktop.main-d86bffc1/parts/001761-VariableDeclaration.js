var Jtr,
  RRh,
  mAo,
  eye,
  E9n,
  Cit = W({
    "search.js"() {
      "use strict";

      I(), ii(), di(), Nc(), $i(), Lr(), Wi(), rr(), Ir(), dn(), Ls(), br(), (e => {
        const t = [];
        function n(r) {
          let s = r;
          return s && t.push(s), {
            dispose() {
              if (s) {
                const o = t.indexOf(s);
                o >= 0 && (t.splice(o, 1), s = void 0);
              }
            }
          };
        }
        e.register = n;
        function i() {
          return t.slice(0);
        }
        e.all = i;
      })(Jtr || (Jtr = {})), RRh = class {
        constructor(e, t) {
          this.symbol = e, this.provider = t;
        }
      }, mAo = /\s?[#:\(](?:line )?(\d*)(?:[#:,](\d*))?\)?:?\s*$/, eye = (e => (e[e.Idle = 0] = "Idle", e[e.Searching = 1] = "Searching", e[e.SlowSearch = 2] = "SlowSearch", e))(eye || {}), E9n = new Mt("searchState", 0);
    }
  }),
  VM,
  MRh,
  Ezt,
  DRh,
  gL = W({
    "workingCopyService.js"() {
      "use strict";

      I(), nt(), Mn(), Ct(), Qt(), we(), lc(), ii(), VM = vn("workingCopyService"), MRh = class extends Error {
        constructor(e, t) {
          super(e), this.name = "WorkingCopyLeakError", this.stack = t;
        }
      }, Ezt = class bri extends Ee {
        constructor() {
          super(...arguments), this._onDidRegister = this._register(new be()), this.onDidRegister = this._onDidRegister.event, this._onDidUnregister = this._register(new be()), this.onDidUnregister = this._onDidUnregister.event, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this._workingCopies = new Set(), this.mapResourceToWorkingCopies = new $c(), this.mapWorkingCopyToListeners = this._register(new fo()), this.mapLeakToCounter = new Map();
        }
        get workingCopies() {
          return Array.from(this._workingCopies.values());
        }
        registerWorkingCopy(t) {
          let n = this.mapResourceToWorkingCopies.get(t.resource);
          if (n?.has(t.typeId)) throw new Error(`Cannot register more than one working copy with the same resource ${t.resource.toString()} and type ${t.typeId}.`);
          this._workingCopies.add(t), n || (n = new Map(), this.mapResourceToWorkingCopies.set(t.resource, n)), n.set(t.typeId, t);
          const i = new We();
          i.add(t.onDidChangeContent(() => this._onDidChangeContent.fire(t))), i.add(t.onDidChangeDirty(() => this._onDidChangeDirty.fire(t))), i.add(t.onDidSave(s => this._onDidSave.fire({
            workingCopy: t,
            ...s
          }))), this.mapWorkingCopyToListeners.set(t, i), this._onDidRegister.fire(t), t.isDirty() && this._onDidChangeDirty.fire(t);
          const r = this.trackLeaks(t);
          return en(() => {
            r && this.untrackLeaks(r), this.unregisterWorkingCopy(t), this._onDidUnregister.fire(t);
          });
        }
        unregisterWorkingCopy(t) {
          this._workingCopies.delete(t);
          const n = this.mapResourceToWorkingCopies.get(t.resource);
          n?.delete(t.typeId) && n.size === 0 && this.mapResourceToWorkingCopies.delete(t.resource), t.isDirty() && this._onDidChangeDirty.fire(t), this.mapWorkingCopyToListeners.deleteAndDispose(t);
        }
        has(t) {
          return Ae.isUri(t) ? this.mapResourceToWorkingCopies.has(t) : this.mapResourceToWorkingCopies.get(t.resource)?.has(t.typeId) ?? !1;
        }
        get(t) {
          return this.mapResourceToWorkingCopies.get(t.resource)?.get(t.typeId);
        }
        getAll(t) {
          const n = this.mapResourceToWorkingCopies.get(t);
          if (n) return Array.from(n.values());
        }
        trackLeaks(t) {
          if (bri.LEAK_REPORTED || this._workingCopies.size < bri.LEAK_TRACKING_THRESHOLD) return;
          const n = `${t.resource.scheme}#${t.typeId || "<no typeId>"}
${new Error().stack?.split(`
`).slice(2).join(`
`) ?? ""}`,
            i = (this.mapLeakToCounter.get(n) ?? 0) + 1;
          if (this.mapLeakToCounter.set(n, i), this._workingCopies.size > bri.LEAK_REPORTING_THRESHOLD) {
            bri.LEAK_REPORTED = !0;
            const [r, s] = Array.from(this.mapLeakToCounter.entries()).reduce(([a, c], [l, u]) => u > c ? [l, u] : [a, c]),
              o = `Potential working copy LEAK detected, having ${this._workingCopies.size} working copies already. Most frequent owner (${s})`;
            Vr(new MRh(o, r));
          }
          return n;
        }
        untrackLeaks(t) {
          const n = (this.mapLeakToCounter.get(t) ?? 1) - 1;
          this.mapLeakToCounter.set(t, n), n === 0 && this.mapLeakToCounter.delete(t);
        }
        get hasDirty() {
          for (const t of this._workingCopies) if (t.isDirty()) return !0;
          return !1;
        }
        get dirtyCount() {
          let t = 0;
          for (const n of this._workingCopies) n.isDirty() && t++;
          return t;
        }
        get dirtyWorkingCopies() {
          return this.workingCopies.filter(t => t.isDirty());
        }
        get modifiedCount() {
          let t = 0;
          for (const n of this._workingCopies) n.isModified() && t++;
          return t;
        }
        get modifiedWorkingCopies() {
          return this.workingCopies.filter(t => t.isModified());
        }
        isDirty(t, n) {
          const i = this.mapResourceToWorkingCopies.get(t);
          if (i) {
            if (typeof n == "string") return i.get(n)?.isDirty() ?? !1;
            for (const [, r] of i) if (r.isDirty()) return !0;
          }
          return !1;
        }
      }, Ezt.LEAK_TRACKING_THRESHOLD = 256, Ezt.LEAK_REPORTING_THRESHOLD = 2 * Ezt.LEAK_TRACKING_THRESHOLD, Ezt.LEAK_REPORTED = !1, DRh = Ezt, un(VM, DRh, 1);
    }
  }),
  PRh,
  q1_ = W({
    "cacheState.js"() {
      "use strict";

      I(), ii(), I5t(), pT(), bu(), PRh = class {
        constructor(e, t, n, i, r = 0, s = Date.now) {
          if (this.cacheQuery = e, this.loadFn = t, this.disposeFn = n, this.previousCacheState = i, this.reinitCooldownMs = r, this.now = s, this._loadedAt = 0, this._cacheKey = E5t.nextId(), this.query = this.cacheQuery(this._cacheKey), this.loadingPhase = 1, this.previousCacheState) {
            const o = Object.assign({}, this.query, {
                cacheKey: null
              }),
              a = Object.assign({}, this.previousCacheState.query, {
                cacheKey: null
              });
            Wd(o, a) || (this.previousCacheState.dispose(), this.previousCacheState = void 0);
          }
        }
        get cacheKey() {
          return this.loadingPhase === 3 || !this.previousCacheState ? this._cacheKey : this.previousCacheState.cacheKey;
        }
        get isLoaded() {
          const e = this.loadingPhase === 3;
          return e || !this.previousCacheState ? e : this.previousCacheState.isLoaded;
        }
        get isUpdating() {
          const e = this.loadingPhase === 2;
          return e || !this.previousCacheState ? e : this.previousCacheState.isUpdating;
        }
        get loadedAt() {
          return this.loadingPhase === 3 || !this.previousCacheState ? this._loadedAt : this.previousCacheState.loadedAt;
        }
        load() {
          return this.isUpdating ? this : this.reinitCooldownMs > 0 && this.previousCacheState?.isLoaded && this.now() - this.previousCacheState.loadedAt < this.reinitCooldownMs ? this : (this.loadingPhase = 2, this.loadPromise = (async () => {
            try {
              await this.loadFn(this.query), this.loadingPhase = 3, this._loadedAt = this.now(), this.previousCacheState && (this.previousCacheState.dispose(), this.previousCacheState = void 0);
            } catch (e) {
              if (this.loadingPhase = 4, Ia(e) || e instanceof Z5n && e.code === jEo.canceled) return;
              throw e;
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
  h0,
  L8 = W({
    "history.js"() {
      "use strict";

      I(), nt(), h0 = vn("historyService");
    }
  }),
  PZ,
  enr = W({
    "resources.js"() {
      "use strict";

      I(), Qt(), bu(), ga(), Ct(), Ui(), we(), ZD(), di(), Sn(), hi(), lc(), wI(), PZ = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.getExpression = e, this.shouldUpdate = t, this.contextService = n, this.configurationService = i, this._onExpressionChange = this._register(new be()), this.onExpressionChange = this._onExpressionChange.event, this.mapFolderToParsedExpression = new Map(), this.mapFolderToConfiguredExpression = new Map(), this.updateExpressions(!1), this.registerListeners();
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(e => {
            this.shouldUpdate(e) && this.updateExpressions(!0);
          })), this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.updateExpressions(!0)));
        }
        updateExpressions(e) {
          let t = !1;
          for (const s of this.contextService.getWorkspace().folders) {
            const o = s.uri.toString(),
              a = this.doGetExpression(s.uri),
              c = this.mapFolderToConfiguredExpression.get(o);
            a ? (!c || !Wd(c.expression, a.expression)) && (t = !0, this.mapFolderToParsedExpression.set(o, $oe(a.expression)), this.mapFolderToConfiguredExpression.set(o, a)) : c && (t = !0, this.mapFolderToParsedExpression.delete(o), this.mapFolderToConfiguredExpression.delete(o));
          }
          const n = new UO(this.contextService.getWorkspace().folders.map(s => s.uri));
          for (const [s] of this.mapFolderToConfiguredExpression) s !== PZ.NO_FOLDER && (n.has(Ae.parse(s)) || (this.mapFolderToParsedExpression.delete(s), this.mapFolderToConfiguredExpression.delete(s), t = !0));
          const i = this.doGetExpression(void 0),
            r = this.mapFolderToConfiguredExpression.get(PZ.NO_FOLDER);
          i ? (!r || !Wd(r.expression, i.expression)) && (t = !0, this.mapFolderToParsedExpression.set(PZ.NO_FOLDER, $oe(i.expression)), this.mapFolderToConfiguredExpression.set(PZ.NO_FOLDER, i)) : r && (t = !0, this.mapFolderToParsedExpression.delete(PZ.NO_FOLDER), this.mapFolderToConfiguredExpression.delete(PZ.NO_FOLDER)), e && t && this._onExpressionChange.fire();
        }
        doGetExpression(e) {
          const t = this.getExpression(e);
          if (!t) return;
          const n = Object.keys(t);
          if (n.length === 0) return;
          let i = !1;
          const r = Object.create(null);
          for (const s of n) {
            i || (i = nN(s));
            let o = s;
            const a = iUg(o, !0);
            if (a) {
              const c = a.toLowerCase();
              a !== a.toLowerCase() && (o = `${c}${o.substring(1)}`);
            }
            r[o] = t[s];
          }
          return {
            expression: r,
            hasAbsolutePath: i
          };
        }
        matches(e, t) {
          if (this.mapFolderToParsedExpression.size === 0) return !1;
          const n = this.contextService.getWorkspaceFolder(e);
          let i, r;
          if (n && this.mapFolderToParsedExpression.has(n.uri.toString()) ? (i = this.mapFolderToParsedExpression.get(n.uri.toString()), r = this.mapFolderToConfiguredExpression.get(n.uri.toString())) : (i = this.mapFolderToParsedExpression.get(PZ.NO_FOLDER), r = this.mapFolderToConfiguredExpression.get(PZ.NO_FOLDER)), !i) return !1;
          let s;
          return n ? s = VO(n.uri, e) : s = this.uriToPath(e), typeof s == "string" && i(s, void 0, t) ? !0 : s !== this.uriToPath(e) && r?.hasAbsolutePath ? !!i(this.uriToPath(e), void 0, t) : !1;
        }
        uriToPath(e) {
          return e.scheme === ft.file ? e.fsPath : e.path;
        }
      }, PZ.NO_FOLDER = null, PZ = re([C(2, ei), C(3, qt)], PZ);
    }
  }),
  p0,
  Bx = W({
    "editorInput.js"() {
      "use strict";

      I(), Ct(), Nc(), Ui(), p0 = class extends $gs {
        constructor() {
          super(...arguments), this._onDidChangeDirty = this._register(new be()), this._onDidChangeLabel = this._register(new be()), this._onDidChangeCapabilities = this._register(new be()), this._onWillDispose = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this.onDidChangeLabel = this._onDidChangeLabel.event, this.onDidChangeCapabilities = this._onDidChangeCapabilities.event, this.onWillDispose = this._onWillDispose.event;
        }
        get editorId() {}
        get capabilities() {
          return 2;
        }
        hasCapability(e) {
          return e === 0 ? this.capabilities === 0 : (this.capabilities & e) !== 0;
        }
        isReadonly() {
          return this.hasCapability(2);
        }
        getName() {
          return `Editor ${this.typeId}`;
        }
        getDescription(e) {}
        getTitle(e) {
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
        async save(e, t) {
          return this;
        }
        async saveAs(e, t) {
          return this;
        }
        async revert(e, t) {}
        async rename(e, t) {}
        copy() {
          return this;
        }
        canMove(e, t) {
          return !0;
        }
        matches(e) {
          if (oy(e)) return this === e;
          const t = e.options?.override;
          return this.editorId !== t && t !== void 0 && this.editorId !== void 0 ? !1 : xc(this.resource, Cd.getCanonicalUri(e));
        }
        prefersEditorPane(e) {
          return e.at(0);
        }
        toUntyped(e) {}
        isDisposed() {
          return this._store.isDisposed;
        }
        dispose() {
          this.isDisposed() || this._onWillDispose.fire(), super.dispose();
        }
      };
    }
  }),
  I9n,
  Zw,
  LZ,
  aE = W({
    "filesConfigurationService.js"() {
      "use strict";

      I(), ut(), nt(), Mn(), Ct(), we(), dn(), Sn(), Wi(), bu(), qn(), di(), enr(), gn(), ul(), tf(), lc(), Bx(), Nc(), W_(), L_(), I9n = new Mt("autoSaveAfterShortDelayContext", !1, !0), Zw = vn("filesConfigurationService"), LZ = class extends Ee {
        constructor(e, t, n, i, r, s, o, a) {
          super(), this.configurationService = t, this.contextService = n, this.environmentService = i, this.uriIdentityService = r, this.fileService = s, this.markerService = o, this.textResourceConfigurationService = a, this._onDidChangeAutoSaveConfiguration = this._register(new be()), this.onDidChangeAutoSaveConfiguration = this._onDidChangeAutoSaveConfiguration.event, this._onDidChangeAutoSaveDisabled = this._register(new be()), this.onDidChangeAutoSaveDisabled = this._onDidChangeAutoSaveDisabled.event, this._onDidChangeFilesAssociation = this._register(new be()), this.onDidChangeFilesAssociation = this._onDidChangeFilesAssociation.event, this._onDidChangeReadonly = this._register(new be()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this.autoSaveConfigurationCache = new ug(1e3), this.autoSaveAfterShortDelayOverrides = new $c(), this.autoSaveDisabledOverrides = new $c(), this.readonlyIncludeMatcher = this._register(new r_n(() => this.createReadonlyMatcher(Aos))), this.readonlyExcludeMatcher = this._register(new r_n(() => this.createReadonlyMatcher(Ros))), this.sessionReadonlyOverrides = new $c(l => this.uriIdentityService.extUri.getComparisonKey(l)), this.autoSaveAfterShortDelayContext = I9n.bindTo(e);
          const c = t.getValue();
          this.currentGlobalAutoSaveConfiguration = this.computeAutoSaveConfiguration(void 0, c.files), this.currentFilesAssociationConfiguration = c?.files?.associations, this.currentHotExitConfiguration = c?.files?.hotExit || h$.ON_EXIT, this.onFilesConfigurationChange(c, !1), this.registerListeners();
        }
        createReadonlyMatcher(e) {
          const t = this._register(new PZ(n => this.configurationService.getValue(e, {
            resource: n
          }), n => n.affectsConfiguration(e), this.contextService, this.configurationService));
          return this._register(t.onExpressionChange(() => this._onDidChangeReadonly.fire())), t;
        }
        isReadonly(e, t) {
          const n = this.fileService.getProvider(e.scheme);
          if (n && $Hg(n)) return n.readOnlyMessage ?? LZ.READONLY_MESSAGES.providerReadonly;
          const i = this.sessionReadonlyOverrides.get(e);
          return typeof i == "boolean" ? i === !0 ? LZ.READONLY_MESSAGES.sessionReadonly : !1 : this.uriIdentityService.extUri.isEqualOrParent(e, this.environmentService.userRoamingDataHome) || this.uriIdentityService.extUri.isEqual(e, this.contextService.getWorkspace().configuration ?? void 0) ? !1 : this.readonlyIncludeMatcher.value.matches(e) ? this.readonlyExcludeMatcher.value.matches(e) ? !1 : LZ.READONLY_MESSAGES.configuredReadonly : this.configuredReadonlyFromPermissions && t?.locked ? LZ.READONLY_MESSAGES.fileLocked : t?.readonly ? LZ.READONLY_MESSAGES.fileReadonly : !1;
        }
        async updateReadonly(e, t) {
          if (t === "toggle") {
            let n;
            try {
              n = await this.fileService.resolve(e, {
                resolveMetadata: !0
              });
            } catch {}
            t = !this.isReadonly(e, n);
          }
          t === "reset" ? this.sessionReadonlyOverrides.delete(e) : this.sessionReadonlyOverrides.set(e, t), this._onDidChangeReadonly.fire();
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(e => {
            e.affectsConfiguration("files") && this.onFilesConfigurationChange(this.configurationService.getValue(), !0);
          }));
        }
        onFilesConfigurationChange(e, t) {
          this.currentGlobalAutoSaveConfiguration = this.computeAutoSaveConfiguration(void 0, e.files), this.autoSaveConfigurationCache.clear(), this.autoSaveAfterShortDelayContext.set(this.getAutoSaveMode(void 0).mode === 1), t && this._onDidChangeAutoSaveConfiguration.fire();
          const n = e?.files?.associations;
          Wd(this.currentFilesAssociationConfiguration, n) || (this.currentFilesAssociationConfiguration = n, t && this._onDidChangeFilesAssociation.fire());
          const i = e?.files?.hotExit;
          i === h$.OFF || i === h$.ON_EXIT_AND_WINDOW_CLOSE ? this.currentHotExitConfiguration = i : this.currentHotExitConfiguration = h$.ON_EXIT;
          const r = !!e?.files?.readonlyFromPermissions;
          r !== !!this.configuredReadonlyFromPermissions && (this.configuredReadonlyFromPermissions = r, t && this._onDidChangeReadonly.fire());
        }
        getAutoSaveConfiguration(e) {
          const t = this.toResource(e);
          if (t) {
            let n = this.autoSaveConfigurationCache.get(t);
            return n || (n = this.computeAutoSaveConfiguration(t, this.textResourceConfigurationService.getValue(t, "files")), this.autoSaveConfigurationCache.set(t, n)), n;
          }
          return this.currentGlobalAutoSaveConfiguration;
        }
        computeAutoSaveConfiguration(e, t) {
          let n, i, r, s, o, a;
          switch (t?.autoSave ?? LZ.DEFAULT_AUTO_SAVE_MODE) {
            case U3.AFTER_DELAY:
              {
                n = "afterDelay", i = typeof t?.autoSaveDelay == "number" && t.autoSaveDelay >= 0 ? t.autoSaveDelay : LZ.DEFAULT_AUTO_SAVE_DELAY, a = i <= LZ.DEFAULT_AUTO_SAVE_DELAY;
                break;
              }
            case U3.ON_FOCUS_CHANGE:
              n = "onFocusChange";
              break;
            case U3.ON_WINDOW_CHANGE:
              n = "onWindowChange";
              break;
          }
          return t?.autoSaveWorkspaceFilesOnly === !0 && (r = !0, e && !this.contextService.isInsideWorkspace(e) && (o = !0, a = void 0)), t?.autoSaveWhenNoErrors === !0 && (s = !0, a = void 0), {
            autoSave: n,
            autoSaveDelay: i,
            autoSaveWorkspaceFilesOnly: r,
            autoSaveWhenNoErrors: s,
            isOutOfWorkspace: o,
            isShortAutoSaveDelay: a
          };
        }
        toResource(e) {
          return e instanceof p0 ? Cd.getOriginalUri(e, {
            supportSideBySide: Qd.PRIMARY
          }) : e;
        }
        hasShortAutoSaveDelay(e) {
          const t = this.toResource(e);
          return t && this.autoSaveAfterShortDelayOverrides.has(t) ? !0 : this.getAutoSaveConfiguration(t).isShortAutoSaveDelay ? !t || !this.autoSaveDisabledOverrides.has(t) : !1;
        }
        getAutoSaveMode(e, t) {
          const n = this.toResource(e);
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
          if (typeof t == "number" && (i.autoSave === "afterDelay" && t !== 2 || i.autoSave === "onFocusChange" && t !== 3 && t !== 4 || i.autoSave === "onWindowChange" && t !== 4)) return {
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
              severities: ac.Error
            }).length > 0) return {
              mode: 0,
              reason: 3
            };
          }
          switch (i.autoSave) {
            case "afterDelay":
              return typeof i.autoSaveDelay == "number" && i.autoSaveDelay <= LZ.DEFAULT_AUTO_SAVE_DELAY ? {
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
          const e = this.configurationService.getValue("files.autoSave");
          let t;
          return [U3.AFTER_DELAY, U3.ON_FOCUS_CHANGE, U3.ON_WINDOW_CHANGE].some(n => n === e) ? t = U3.OFF : t = U3.AFTER_DELAY, this.configurationService.updateValue("files.autoSave", t);
        }
        enableAutoSaveAfterShortDelay(e) {
          const t = this.toResource(e);
          if (!t) return Ee.None;
          const n = this.autoSaveAfterShortDelayOverrides.get(t) ?? 0;
          return this.autoSaveAfterShortDelayOverrides.set(t, n + 1), en(() => {
            const i = this.autoSaveAfterShortDelayOverrides.get(t) ?? 0;
            i <= 1 ? this.autoSaveAfterShortDelayOverrides.delete(t) : this.autoSaveAfterShortDelayOverrides.set(t, i - 1);
          });
        }
        disableAutoSave(e) {
          const t = this.toResource(e);
          if (!t) return Ee.None;
          const n = this.autoSaveDisabledOverrides.get(t) ?? 0;
          return this.autoSaveDisabledOverrides.set(t, n + 1), n === 0 && this._onDidChangeAutoSaveDisabled.fire(t), en(() => {
            const i = this.autoSaveDisabledOverrides.get(t) ?? 0;
            i <= 1 ? (this.autoSaveDisabledOverrides.delete(t), this._onDidChangeAutoSaveDisabled.fire(t)) : this.autoSaveDisabledOverrides.set(t, i - 1);
          });
        }
        get isHotExitEnabled() {
          return this.contextService.getWorkspace().transient ? !1 : this.currentHotExitConfiguration !== h$.OFF;
        }
        get hotExitConfiguration() {
          return this.currentHotExitConfiguration;
        }
        preventSaveConflicts(e, t) {
          return this.configurationService.getValue("files.saveConflictResolution", {
            resource: e,
            overrideIdentifier: t
          }) !== "overwriteFileOnDisk";
        }
      }, LZ.DEFAULT_AUTO_SAVE_MODE = Fl ? U3.AFTER_DELAY : U3.OFF, LZ.DEFAULT_AUTO_SAVE_DELAY = 1e3, LZ.READONLY_MESSAGES = {
        providerReadonly: {
          value: k(12826, null),
          isTrusted: !0
        },
        sessionReadonly: {
          value: k(12827, null, "workbench.action.files.setActiveEditorWriteableInSession"),
          isTrusted: !0
        },
        configuredReadonly: {
          value: k(12828, null, `workbench.action.openSettings?${encodeURIComponent('["files.readonly"]')}`, "workbench.action.files.toggleActiveEditorReadonlyInSession"),
          isTrusted: !0
        },
        fileLocked: {
          value: k(12829, null, "workbench.action.files.setActiveEditorWriteableInSession"),
          isTrusted: !0
        },
        fileReadonly: {
          value: k(12830, null),
          isTrusted: !0
        }
      }, LZ = re([C(0, Tn), C(1, qt), C(2, ei), C(3, rv), C(4, xa), C(5, Mi), C(6, tT), C(7, Fv)], LZ), un(Zw, LZ, 0);
    }
  }),
  tpe,
  gAo = W({
    "symbolsQuickAccess.js"() {
      "use strict";

      I(), ut(), Vhe(), gn(), Cit(), Vp(), xu(), hi(), lo(), $i(), rr(), Sn(), kd(), $Wt(), Ube(), Si(), Ar(), tpe = class extends Ote {
        constructor(e, t, n, i, r) {
          super(tpe.PREFIX, {
            canAcceptInBackground: !0,
            noResultsPick: {
              label: k(9548, null)
            }
          }), this.labelService = e, this.openerService = t, this.editorService = n, this.configurationService = i, this.codeEditorService = r, this.delayer = this._register(new qO(tpe.TYPING_SEARCH_DELAY)), this.excludedProviders = new Set(), this._refreshExcludedProvidersFromConfig(), this._register(this.configurationService.onDidChangeConfiguration(s => {
            s.affectsConfiguration("search.quickAccess.excludeSymbolProviders") && this._refreshExcludedProvidersFromConfig();
          }));
        }
        get defaultFilterValue() {
          const e = this.codeEditorService.getFocusedCodeEditor();
          if (e) return BWt(e) ?? void 0;
        }
        get configuration() {
          const e = this.configurationService.getValue().workbench?.editor;
          return {
            openEditorPinned: !e?.enablePreviewFromQuickOpen || !e?.enablePreview,
            openSideBySideDirection: e?.openSideBySideDirection
          };
        }
        _getPicks(e, t, n) {
          return this.getSymbolPicks(e, void 0, n);
        }
        async getSymbolPicks(e, t, n) {
          return this.delayer.trigger(async () => n.isCancellationRequested ? [] : this.doGetSymbolPicks(Xq(e), t, n), t?.delay);
        }
        async doGetSymbolPicks(e, t, n) {
          let i, r;
          e.values && e.values.length > 1 ? (i = YZi(e.values[0]), r = YZi(e.values.slice(1))) : i = e;
          const s = await ARh(i.original, this.excludedProviders, n);
          if (n.isCancellationRequested) return [];
          const o = [],
            a = this.configuration.openSideBySideDirection;
          for (const {
            symbol: c,
            provider: l
          } of s) {
            if (t?.skipLocal && !tpe.TREAT_AS_GLOBAL_SYMBOL_TYPES.has(c.kind) && c.containerName) continue;
            const u = c.name,
              h = `$(${XCe.toIcon(c.kind).id}) ${u}`,
              p = h.length - u.length;
            let g,
              f,
              v = !1;
            if (i.original.length > 0 && (i !== e && ([g, f] = dqt(h, {
              ...e,
              values: void 0
            }, 0, p), typeof g == "number" && (v = !0)), typeof g != "number" && ([g, f] = dqt(h, i, 0, p), typeof g != "number"))) continue;
            const b = c.location.uri;
            let y;
            if (b) {
              const A = this.labelService.getUriLabel(b, {
                relative: !0
              });
              c.containerName ? y = `${c.containerName} \u2022 ${A}` : y = A;
            }
            let w, E;
            if (!v && r && r.original.length > 0) {
              if (y && ([w, E] = dqt(y, r)), typeof w != "number") continue;
              typeof g == "number" && (g += w);
            }
            const x = c.tags ? c.tags.indexOf(1) >= 0 : !1;
            o.push({
              symbol: c,
              resource: b,
              score: g,
              label: h,
              ariaLabel: u,
              highlights: x ? void 0 : {
                label: f,
                description: E
              },
              description: y,
              strikethrough: x,
              buttons: [{
                iconClass: a === "right" ? Ft.asClassName(Oe.splitHorizontal) : Ft.asClassName(Oe.splitVertical),
                tooltip: k(a === "right" ? 9549 : 9550, null)
              }],
              trigger: (A, M) => (this.openSymbol(l, c, n, {
                keyMods: M,
                forceOpenSideBySide: !0
              }), cH.CLOSE_PICKER),
              accept: async (A, M) => this.openSymbol(l, c, n, {
                keyMods: A,
                preserveFocus: M.inBackground,
                forcePinned: M.inBackground
              })
            });
          }
          return t?.skipSorting || o.sort((c, l) => this.compareSymbols(c, l)), o;
        }
        async openSymbol(e, t, n, i) {
          let r = t;
          typeof e.resolveWorkspaceSymbol == "function" && (r = (await e.resolveWorkspaceSymbol(t, n)) || t, n.isCancellationRequested) || (r.location.uri.scheme === ft.http || r.location.uri.scheme === ft.https ? await this.openerService.open(r.location.uri, {
            fromUserGesture: !0,
            allowContributedOpeners: !0
          }) : await this.editorService.openEditor({
            resource: r.location.uri,
            options: {
              preserveFocus: i?.preserveFocus,
              pinned: i.keyMods.ctrlCmd || i.forcePinned || this.configuration.openEditorPinned,
              selection: r.location.range ? _t.collapseToStart(r.location.range) : void 0
            }
          }, i.keyMods.alt || this.configuration.openEditorPinned && i.keyMods.ctrlCmd || i?.forceOpenSideBySide ? cb : f1));
        }
        compareSymbols(e, t) {
          if (typeof e.score == "number" && typeof t.score == "number") {
            if (e.score > t.score) return -1;
            if (e.score < t.score) return 1;
          }
          if (e.symbol && t.symbol) {
            const n = e.symbol.name.toLowerCase(),
              i = t.symbol.name.toLowerCase(),
              r = n.localeCompare(i);
            if (r !== 0) return r;
          }
          if (e.symbol && t.symbol) {
            const n = XCe.toIcon(e.symbol.kind).id,
              i = XCe.toIcon(t.symbol.kind).id;
            return n.localeCompare(i);
          }
          return 0;
        }
        _refreshExcludedProvidersFromConfig() {
          const e = this.configurationService.getValue("search.quickAccess.excludeSymbolProviders"),
            t = Array.isArray(e) ? e : [];
          this.excludedProviders = new Set(t.map(n => n.toLowerCase()));
        }
      }, tpe.PREFIX = "#", tpe.TYPING_SEARCH_DELAY = 200, tpe.TREAT_AS_GLOBAL_SYMBOL_TYPES = new Set([4, 9, 0, 10, 2, 3, 1]), tpe = re([C(0, pc), C(1, zs), C(2, hn), C(3, qt), C(4, ic)], tpe);
    }
  });
function tye(e, t) {
  return n => {
    const i = n.get(Yr),
      r = n.get(Vs),
      o = {
        keybindings: i.lookupKeybindings(e)
      };
    r.navigate(!!t, o);
  };
}