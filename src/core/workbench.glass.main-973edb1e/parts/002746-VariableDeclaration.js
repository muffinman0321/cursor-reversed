var AMv,
  RMv,
  PMv,
  MMv,
  DMv,
  NMv,
  LMv = L({
    "skillPublishMenu.react.js"() {
      "use strict";

      E(), _a(), Rt(), qn(), Cbe(), xY(), M_(), Xi(), Gs(), wr(), yX(), s_(), Rs(), yR(), LJt(), znc(), ao(), bs(), sh(), xw(), gMn(), bce(), Fnc(), E6n(), UMs(), Qnc(), SMv(), f5w(), CMv(), v5w(), AMv = t => t?.installedPlugins, RMv = [], PMv = t => t?.marketplaces, MMv = [], DMv = {
        id: void 0,
        status: "notNeeded"
      }, NMv = {
        isAdmin: void 0,
        status: "notNeeded"
      };
    }
  }),
  P5w = L({
    "dirtydiffDecorator.css"() {}
  }),
  zMs,
  XKe,
  VMs,
  eic = L({
    "quickDiffDecorator.js"() {
      "use strict";

      E(), Lt(), P5w(), Ve(), qt(), ur(), AC(), jl(), A0(), Jw(), B3(), $o(), nQt(), FDn(), hu(), zp(), Vi(), Qc(), zMs = new pn("quickDiffDecorationCount", 0), XKe = class extends at {
        constructor(t, e, n = !1, i) {
          super(), this.codeEditor = t, this.quickDiffModelRef = e, this.forceSolidModifiedIndicator = n, this.configurationService = i;
          const r = i.getValue("scm.diffDecorations"),
            s = r === "all" || r === "gutter",
            o = r === "all" || r === "overview",
            a = r === "all" || r === "minimap",
            l = D(9141, null);
          this.addedOptions = XKe.createDecoration("dirty-diff-added", l, {
            gutter: s,
            overview: {
              active: o,
              color: S2l
            },
            minimap: {
              active: a,
              color: b2l
            },
            isWholeLine: !0
          }), this.addedPatternOptions = XKe.createDecoration("dirty-diff-added-pattern", l, {
            gutter: s,
            overview: {
              active: o,
              color: S2l
            },
            minimap: {
              active: a,
              color: b2l
            },
            isWholeLine: !0
          });
          const c = D(9142, null);
          this.modifiedOptions = XKe.createDecoration("dirty-diff-modified", c, {
            gutter: s,
            overview: {
              active: o,
              color: y2l
            },
            minimap: {
              active: a,
              color: _2l
            },
            isWholeLine: !0
          }), this.modifiedPatternOptions = XKe.createDecoration("dirty-diff-modified-pattern", c, {
            gutter: s,
            overview: {
              active: o,
              color: y2l
            },
            minimap: {
              active: a,
              color: _2l
            },
            isWholeLine: !0
          }), this.deletedOptions = XKe.createDecoration("dirty-diff-deleted", D(9143, null), {
            gutter: s,
            overview: {
              active: o,
              color: Oag
            },
            minimap: {
              active: a,
              color: Lag
            },
            isWholeLine: !1
          }), this._register(i.onDidChangeConfiguration(u => {
            u.affectsConfiguration("scm.diffDecorationsGutterPattern") && this.onDidChange();
          })), this._register(sn.runAndSubscribe(this.quickDiffModelRef.object.onDidChange, () => this.onDidChange()));
        }
        static createDecoration(t, e, n) {
          const i = {
            description: "dirty-diff-decoration",
            isWholeLine: n.isWholeLine
          };
          return n.gutter && (i.linesDecorationsClassName = `dirty-diff-glyph ${t}`, i.linesDecorationsTooltip = e), n.overview.active && (i.overviewRuler = {
            color: jI(n.overview.color),
            position: aO.Left
          }), n.minimap.active && (i.minimap = {
            color: jI(n.minimap.color),
            position: 2
          }), eg.createDynamic(i);
        }
        onDidChange() {
          if (!this.codeEditor.hasModel()) return;
          const t = this.quickDiffModelRef.object.quickDiffs.filter(i => i.visible),
            e = this.configurationService.getValue("scm.diffDecorationsGutterPattern"),
            n = this.quickDiffModelRef.object.changes.filter(i => t.some(r => r.label === i.label)).map(i => {
              const r = i.change,
                s = g2l(r),
                o = r.modifiedStartLineNumber,
                a = r.modifiedEndLineNumber || o;
              switch (s) {
                case Vxt.Add:
                  return {
                    range: {
                      startLineNumber: o,
                      startColumn: 1,
                      endLineNumber: a,
                      endColumn: 1
                    },
                    options: e.added ? this.addedPatternOptions : this.addedOptions
                  };
                case Vxt.Delete:
                  return {
                    range: {
                      startLineNumber: o,
                      startColumn: Number.MAX_VALUE,
                      endLineNumber: o,
                      endColumn: Number.MAX_VALUE
                    },
                    options: this.deletedOptions
                  };
                case Vxt.Modify:
                  {
                    const l = !this.forceSolidModifiedIndicator && e.modified;
                    return {
                      range: {
                        startLineNumber: o,
                        startColumn: 1,
                        endLineNumber: a,
                        endColumn: 1
                      },
                      options: l ? this.modifiedPatternOptions : this.modifiedOptions
                    };
                  }
              }
            });
          this.decorationsCollection ? this.decorationsCollection.set(n) : this.decorationsCollection = this.codeEditor.createDecorationsCollection(n);
        }
        dispose() {
          this.decorationsCollection && this.decorationsCollection.clear(), this.decorationsCollection = void 0, this.quickDiffModelRef.dispose(), super.dispose();
        }
      }, XKe = Ae([F(3, fi)], XKe), VMs = class extends at {
        constructor(t, e, n, i, r) {
          super(), this.editorService = t, this.configurationService = e, this.quickDiffModelService = n, this.uriIdentityService = i, this.enabled = !1, this.decorators = new od(), this.viewState = {
            width: 3,
            visibility: "always"
          }, this.transientDisposables = this._register(new Pt()), this.stylesheet = mP(void 0, void 0, this._store), this.quickDiffDecorationCount = zMs.bindTo(r), this.activeEditor = qv(this, this.editorService.onDidActiveEditorChange, () => this.editorService.activeEditor);
          const s = sn.filter(e.onDidChangeConfiguration, l => l.affectsConfiguration("scm.diffDecorations"));
          this._register(s(this.onDidChangeConfiguration, this)), this.onDidChangeConfiguration();
          const o = sn.filter(e.onDidChangeConfiguration, l => l.affectsConfiguration("scm.diffDecorationsGutterWidth"));
          this._register(o(this.onDidChangeDiffWidthConfiguration, this)), this.onDidChangeDiffWidthConfiguration();
          const a = sn.filter(e.onDidChangeConfiguration, l => l.affectsConfiguration("scm.diffDecorationsGutterVisibility"));
          this._register(a(this.onDidChangeDiffVisibilityConfiguration, this)), this.onDidChangeDiffVisibilityConfiguration();
        }
        onDidChangeConfiguration() {
          this.configurationService.getValue("scm.diffDecorations") !== "none" ? this.enable() : this.disable();
        }
        onDidChangeDiffWidthConfiguration() {
          let t = this.configurationService.getValue("scm.diffDecorationsGutterWidth");
          (isNaN(t) || t <= 0 || t > 5) && (t = 3), this.setViewState({
            ...this.viewState,
            width: t
          });
        }
        onDidChangeDiffVisibilityConfiguration() {
          const t = this.configurationService.getValue("scm.diffDecorationsGutterVisibility");
          this.setViewState({
            ...this.viewState,
            visibility: t
          });
        }
        setViewState(t) {
          this.viewState = t, this.stylesheet.textContent = `
			.monaco-editor .dirty-diff-added,
			.monaco-editor .dirty-diff-modified {
				border-left-width:${t.width}px;
			}
			.monaco-editor .dirty-diff-added-pattern,
			.monaco-editor .dirty-diff-added-pattern:before,
			.monaco-editor .dirty-diff-modified-pattern,
			.monaco-editor .dirty-diff-modified-pattern:before {
				background-size: ${t.width}px ${t.width}px;
			}
			.monaco-editor .dirty-diff-added,
			.monaco-editor .dirty-diff-added-pattern,
			.monaco-editor .dirty-diff-modified,
			.monaco-editor .dirty-diff-modified-pattern,
			.monaco-editor .dirty-diff-deleted {
				opacity: ${t.visibility === "always" ? 1 : 0};
			}
		`;
        }
        enable() {
          this.enabled && this.disable(), this.transientDisposables.add(sn.any(this.editorService.onDidCloseEditor, this.editorService.onDidVisibleEditorsChange)(() => this.onEditorsChanged())), this.onEditorsChanged(), this.onDidActiveEditorChange(), this.enabled = !0;
        }
        disable() {
          if (this.enabled) {
            this.transientDisposables.clear(), this.quickDiffDecorationCount.set(0);
            for (const [t, e] of this.decorators.entries()) e.dispose(), this.decorators.delete(t);
            this.enabled = !1;
          }
        }
        onDidActiveEditorChange() {
          this.transientDisposables.add(BI((t, e) => {
            const n = this.activeEditor.read(t),
              i = this.editorService.activeTextEditorControl;
            if (!Z1(i) || !n?.resource) {
              this.quickDiffDecorationCount.set(0);
              return;
            }
            const r = this.quickDiffModelService.createQuickDiffModelReference(n.resource);
            if (!r) {
              this.quickDiffDecorationCount.set(0);
              return;
            }
            e.add(r);
            const s = qv(this, r.object.onDidChange, () => {
              const o = r.object.quickDiffs.filter(a => a.visible);
              return r.object.changes.filter(a => o.some(l => l.label === a.label)).length;
            });
            e.add(eh(o => {
              const a = s.read(o);
              this.quickDiffDecorationCount.set(a);
            }));
          }));
        }
        onEditorsChanged() {
          for (const t of this.editorService.visibleTextEditorControls) {
            if (!Z1(t)) continue;
            const e = t.getModel();
            if (!e) continue;
            const n = t.getId();
            if (this.decorators.get(e.uri)?.has(n)) continue;
            const i = this.quickDiffModelService.createQuickDiffModelReference(e.uri);
            i && (this.decorators.has(e.uri) || this.decorators.set(e.uri, new ua()), this.decorators.get(e.uri).set(n, new XKe(t, i, !1, this.configurationService)));
          }
          for (const [t, e] of this.decorators.entries()) {
            for (const n of e.keys()) this.editorService.visibleTextEditorControls.find(r => Z1(r) && r.getId() === n && this.uriIdentityService.extUri.isEqual(r.getModel()?.uri, t)) || e.deleteAndDispose(n);
            e.size === 0 && (e.dispose(), this.decorators.delete(t));
          }
        }
        dispose() {
          this.disable(), super.dispose();
        }
      }, VMs = Ae([F(0, mr), F(1, fi), F(2, Mct), F(3, rh), F(4, Dr)], VMs);
    }
  }),
  e2t,
  t2t,
  c9i,
  KMs = L({
    "extensionRunningLocation.js"() {
      "use strict";

      E(), e2t = class {
        constructor(t) {
          this.affinity = t, this.kind = 1;
        }
        equals(t) {
          return this.kind === t.kind && this.affinity === t.affinity;
        }
        asString() {
          return this.affinity === 0 ? "LocalProcess" : `LocalProcess${this.affinity}`;
        }
      }, t2t = class {
        constructor(t) {
          this.affinity = t, this.kind = 2;
        }
        equals(t) {
          return this.kind === t.kind && this.affinity === t.affinity;
        }
        asString() {
          return this.affinity === 0 ? "LocalWebWorker" : `LocalWebWorker${this.affinity}`;
        }
      }, c9i = class {
        constructor() {
          this.kind = 3, this.affinity = 0;
        }
        equals(t) {
          return this.kind === t.kind;
        }
        asString() {
          return "Remote";
        }
      };
    }
  });
function M5w(t) {
  return t ? nic : tic;
}
function u9i(t, e, n, i) {
  return t.filter(r => {
    let s = e.get(r.identifier);
    return !s || !YMs(r.identifier._lower, i) ? !1 : s && n(s);
  });
}
function D5w(t, e, n, i) {
  return t.filter(r => {
    let s = e.get(r);
    return !s || !YMs(r._lower, i) ? !1 : s && n(s);
  });
}
function YMs(t, e) {
  const {
      environmentService: n,
      storageService: i,
      checkGate: r
    } = e,
    s = t.toLowerCase();
  return !(s === WMv && !OMv(i) || s === jMv && n.isGlass && n.glassWorkspaceRole !== "rootWorkspace" || s === HMv && !e.cursorAgentHostEnabled || s === $Mv && !N5w(n) || !L5w(s, n, r) || !O5w(s, n, r) || n.isGlass && !FMv(n, i).includes(s) || n.shadowWindowForWorkspaceId && !n.shadowWindowForWorkspaceId.startsWith(RTd) && !LTd.includes(s) || v2(n.remoteAuthority) && (s === "vscode.json-language-features" || n.isGlass && n4o.includes(s)));
}
function OMv(t) {
  return Rl.localMode && t?.get(GMv, -1) === "true";
}
function N5w(t) {
  return t.isGlass === !0 && (t.glassWorkspaceRole === "agentWorkspace" || t.glassWorkspaceRole === "rootWorkspace");
}
function L5w(t, e, n) {
  return t !== iic || !e.isGlass || e.glassWorkspaceRole !== "agentWorkspace" || v2(e.remoteAuthority) ? !0 : n?.(qMv) === !0;
}
function O5w(t, e, n) {
  return t !== zMv || !e.isGlass ? !0 : n?.(VMv) === !0;
}
function FMv(t, e) {
  return t.glassWorkspaceRole !== "agentWorkspace" ? b0r : e?.get(kfn, 1) === "true" ? t4o : y0r;
}
var tic,
  BMv,
  nic,
  UMv,
  jMv,
  $Mv,
  HMv,
  WMv,
  GMv,
  iic,
  qMv,
  zMv,
  VMv,
  XMs,
  QMs = L({
    "extensionRunningLocationTracker.js"() {
      "use strict";

      E(), mp(), ba(), Yi(), ur(), ym(), M0(), Xi(), er(), ao(), cV(), NTe(), KMs(), tic = [{
        role: 1,
        extensionIds: ["anysphere.cursor-retrieval"]
      }, {
        role: 4,
        extensionIds: ["anysphere.cursor-always-local", "anysphere.cursor-resolver", "anysphere.cursor-socket"]
      }, {
        role: 2,
        extensionIds: ["anysphere.cursor-agent-exec", "anysphere.cursor-checkout", "anysphere.cursor-agent-worker"]
      }, {
        role: 5,
        extensionIds: ["anysphere.cursor-local-agent-runtime"]
      }], BMv = ["anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-checkout", "anysphere.cursor-agent-worker"], nic = [{
        role: 1,
        extensionIds: ["anysphere.cursor-retrieval"]
      }, {
        role: 4,
        extensionIds: ["anysphere.cursor-always-local", "anysphere.cursor-resolver", "anysphere.cursor-socket"]
      }, {
        role: 2,
        extensionIds: BMv
      }, {
        role: 5,
        extensionIds: ["anysphere.cursor-local-agent-runtime"]
      }], UMv = [...tic.map(t => t.extensionIds), ...nic.map(t => t.extensionIds)], jMv = "anysphere.cursor-resolver-helper", $Mv = "anysphere.cursor-agent-worker", HMv = "anysphere.cursor-agent-host", WMv = "anysphere.cursor-local-agent-runtime", GMv = "cursor/useDedicatedLocalAgentRuntimeHost", iic = "anysphere.cursor-always-local", qMv = "glass_always_local_agent_workspace", zMv = "mechatroner.rainbow-csv", VMv = "glass_rainbow_csv_extension", XMs = class {
        constructor(t, e, n, i, r, s, o, a, l, c) {
          this._registry = t, this._extensionHostKindPicker = e, this.cursorIsolationEnabled = n, this.cursorAgentHostEnabled = i, this._preferWebWorkerExtHost = r, this._environmentService = s, this._configurationService = o, this._logService = a, this._storageService = l, this._extensionManifestPropertiesService = c, this._runningLocation = new D4(), this._maxLocalProcessAffinity = 0, this._maxLocalWebWorkerAffinity = 0, this._cursorIsolationAffinities = new Set(), this._fanoutGroups = M5w(i).filter(u => u.role !== 5 || OMv(this._storageService)), this._fanoutExtensionGroups = this._fanoutGroups.map(u => u.extensionIds);
        }
        get maxLocalProcessAffinity() {
          return this._maxLocalProcessAffinity;
        }
        get maxLocalWebWorkerAffinity() {
          return this._maxLocalWebWorkerAffinity;
        }
        get cursorIsolationAffinities() {
          return this._cursorIsolationAffinities;
        }
        _getExtensionFilterOptions() {
          return {
            environmentService: this._environmentService,
            storageService: this._storageService,
            checkGate: this._checkGate,
            cursorAgentHostEnabled: this.cursorAgentHostEnabled
          };
        }
        set(t, e) {
          this._runningLocation.set(t, e);
        }
        setCheckGate(t) {
          this._checkGate = t;
        }
        getCheckGate() {
          return this._checkGate;
        }
        readExtensionKinds(t) {
          if (t.isUnderDevelopment && this._environmentService.extensionDevelopmentKind) return this._environmentService.extensionDevelopmentKind;
          const e = this._extensionManifestPropertiesService.getExtensionKind(t),
            n = e.length > 0 && e[0] === "ui";
          return this._preferWebWorkerExtHost && n && t.browser && !e.includes("web") ? [...e, "web"] : e;
        }
        getRunningLocation(t) {
          return this._runningLocation.get(t) || null;
        }
        getExtensionHostRoleForLocalAffinity(t) {
          if (this.cursorIsolationEnabled) {
            if (!this._cursorIsolationAffinities.has(t)) return 3;
            for (const e of this._fanoutGroups) for (const n of e.extensionIds) {
              const i = this.getRunningLocation(new am(n));
              if (i?.kind === 1 && i.affinity === t) return e.role;
            }
          }
        }
        filterByRunningLocation(t, e) {
          return u9i(t, this._runningLocation, n => e.equals(n), this._getExtensionFilterOptions());
        }
        filterByExtensionHostKind(t, e) {
          return u9i(t, this._runningLocation, n => n.kind === e, this._getExtensionFilterOptions());
        }
        filterByExtensionHostManager(t, e) {
          return u9i(t, this._runningLocation, n => e.representsRunningLocation(n), this._getExtensionFilterOptions());
        }
        primeCursorFanoutRunningLocations(t, e) {
          if (!this.cursorIsolationEnabled || this._environmentService.isExtensionDevelopment) return 0;
          let n = this._maxLocalProcessAffinity;
          for (const i of this._fanoutGroups) {
            const r = i.extensionIds.filter(a => t.has(a));
            if (!r.some(a => e.has(a))) continue;
            let s;
            for (const a of r) {
              const l = this._runningLocation.get(new am(a));
              if (l?.kind === 1) {
                s = l.affinity;
                break;
              }
            }
            const o = s ?? ++n;
            for (const a of r) {
              const l = new am(a);
              this._runningLocation.has(l) || this._runningLocation.set(l, new e2t(o));
            }
            this._cursorIsolationAffinities.add(o), this._logService.info(`[ExtensionRunningLocationTracker] Primed fanout group (role: ${i.role}) with affinity ${o}, extensions: ${r.join(", ")}`);
          }
          return this._maxLocalProcessAffinity = n, n;
        }
        _computeAffinity(t, e, n) {
          const i = new D4();
          for (const p of t) (p.main || p.browser) && i.set(p.identifier, p);
          for (const p of this._registry.getAllExtensionDescriptions()) if (p.main || p.browser) {
            const f = this._runningLocation.get(p.identifier);
            f && f.kind === e && i.set(p.identifier, p);
          }
          const r = new D4();
          let s = 0;
          for (const [p, f] of i) r.set(f.identifier, ++s);
          const o = (p, f) => {
              for (const [g, _] of r) _ === p && r.set(g, f);
            },
            a = this._environmentService.glassWorkspaceRole === "agentWorkspace" && !!v2(this._environmentService.remoteAuthority),
            l = this.cursorIsolationEnabled && !this._environmentService.isExtensionDevelopment && !a,
            c = new ebe(this._fanoutExtensionGroups.flatMap(p => p));
          e === 1 && this._cursorIsolationAffinities.clear();
          for (const [p, f] of i) {
            if (l && c.has(f.identifier) || !f.extensionDependencies) continue;
            const g = r.get(f.identifier);
            for (const _ of f.extensionDependencies) {
              if (l && c.has(_)) continue;
              const b = r.get(_);
              b && b !== g && o(b, g);
            }
          }
          if (l) for (const p of this._fanoutExtensionGroups) {
            const f = p.find(_ => r.has(_));
            if (f === void 0) continue;
            const g = r.get(f);
            for (const _ of p) {
              const b = r.get(_);
              b === void 0 || b === g || o(b, g);
            }
          }
          const u = new Map();
          let d = 0;
          for (const [p, f] of i) {
            const g = this._runningLocation.get(f.identifier);
            if (g) {
              const _ = r.get(f.identifier);
              u.set(_, g.affinity), d = Math.max(d, g.affinity);
            }
          }
          if (l && e === 1 && (d = Math.max(d, this._maxLocalProcessAffinity)), !this._environmentService.isExtensionDevelopment) {
            const p = this._configurationService.getValue("extensions.experimental.affinity") || {};
            let f = Object.keys(p);
            l && (f = f.filter(_ => !c.has(_)));
            const g = new Map();
            for (const _ of f) {
              const b = p[_];
              if (typeof b != "number" || b <= 0 || Math.floor(b) !== b) {
                this._logService.info(`Ignoring configured affinity for '${_}' because the value is not a positive integer.`);
                continue;
              }
              const y = r.get(_);
              if (!y) continue;
              const S = u.get(y);
              if (S) {
                g.set(b, S);
                continue;
              }
              const k = g.get(b);
              if (k) {
                u.set(y, k);
                continue;
              }
              if (!n) {
                this._logService.info(`Ignoring configured affinity for '${_}' because extension host(s) are already running. Reload window.`);
                continue;
              }
              const w = ++d;
              g.set(b, w), u.set(y, w);
            }
          }
          if (l) for (const p of this._fanoutExtensionGroups) {
            const f = p.find(b => r.has(b));
            if (f === void 0) continue;
            const g = r.get(f);
            let _ = u.get(g);
            _ === void 0 || _ <= 0 ? (_ = ++d, u.set(g, _)) : d = Math.max(d, _), e === 1 && _ > 0 && this._cursorIsolationAffinities.add(_);
          }
          const h = new D4();
          for (const p of t) {
            const f = r.get(p.identifier) || 0,
              g = u.get(f) || 0;
            h.set(p.identifier, g);
          }
          if (d > 0 && n) for (let p = 1; p <= d; p++) {
            const f = [];
            for (const g of t) h.get(g.identifier) === p && f.push(g.identifier);
            this._logService.info(`Placing extension(s) ${f.map(g => g.value).join(", ")} on a separate extension host.`);
          }
          return {
            affinities: h,
            maxAffinity: d
          };
        }
        computeRunningLocation(t, e, n) {
          return this._doComputeRunningLocation(this._runningLocation, t, e, n).runningLocation;
        }
        _doComputeRunningLocation(t, e, n, i) {
          e = e.filter(p => !t.has(p.identifier)), n = n.filter(p => !t.has(p.identifier));
          const r = Fxk(e, n, p => this.readExtensionKinds(p), (p, f, g, _, b) => this._extensionHostKindPicker.pickExtensionHostKind(p, f, g, _, b)),
            s = new D4();
          for (const p of e) s.set(p.identifier, p);
          for (const p of n) s.set(p.identifier, p);
          const o = new D4(),
            a = [],
            l = [];
          for (const [p, f] of r) {
            let g = null;
            if (f === 1) {
              const _ = s.get(p);
              _ && a.push(_);
            } else if (f === 2) {
              const _ = s.get(p);
              _ && l.push(_);
            } else f === 3 && (g = new c9i());
            o.set(p, g);
          }
          const {
            affinities: c,
            maxAffinity: u
          } = this._computeAffinity(a, 1, i);
          for (const p of a) {
            const f = c.get(p.identifier) || 0;
            o.set(p.identifier, new e2t(f));
          }
          const {
            affinities: d,
            maxAffinity: h
          } = this._computeAffinity(l, 2, i);
          for (const p of l) {
            const f = d.get(p.identifier) || 0;
            o.set(p.identifier, new t2t(f));
          }
          for (const [p, f] of t) f && o.set(p, f);
          return {
            runningLocation: o,
            maxLocalProcessAffinity: u,
            maxLocalWebWorkerAffinity: h
          };
        }
        initializeRunningLocation(t, e) {
          const {
            runningLocation: n,
            maxLocalProcessAffinity: i,
            maxLocalWebWorkerAffinity: r
          } = this._doComputeRunningLocation(this._runningLocation, t, e, !0);
          this._runningLocation = n, this._maxLocalProcessAffinity = i, this._maxLocalWebWorkerAffinity = r;
        }
        deltaExtensions(t, e) {
          const n = new D4();
          for (const s of e) {
            const o = s;
            n.set(o, this._runningLocation.get(o) || null), this._runningLocation.delete(o);
          }
          if (this._updateRunningLocationForAddedExtensions(t), this.cursorIsolationEnabled && !this._environmentService.isExtensionDevelopment && !(this._environmentService.glassWorkspaceRole === "agentWorkspace" && v2(this._environmentService.remoteAuthority))) {
            const s = new ebe(this._fanoutExtensionGroups.flat());
            (t.some(a => s.has(a.identifier)) || e.some(a => s.has(a))) && this._recomputeLocalProcessRunningLocations();
          }
          let r = 0;
          for (const [s, o] of this._runningLocation) o && o.kind === 1 && (r = Math.max(r, o.affinity));
          return this._maxLocalProcessAffinity = r, n;
        }
        _updateRunningLocationForAddedExtensions(t) {
          const e = [],
            n = [];
          for (const s of t) {
            const o = this.readExtensionKinds(s),
              a = s.extensionLocation.scheme === Mt.vscodeRemote,
              l = this._extensionHostKindPicker.pickExtensionHostKind(s.identifier, o, !a, a, 0);
            let c = null;
            l === 1 ? e.push(s) : l === 2 ? n.push(s) : l === 3 && (c = new c9i()), this._runningLocation.set(s.identifier, c);
          }
          const {
            affinities: i
          } = this._computeAffinity(e, 1, !1);
          for (const s of e) {
            const o = i.get(s.identifier) || 0;
            this._runningLocation.set(s.identifier, new e2t(o));
          }
          const {
            affinities: r
          } = this._computeAffinity(n, 2, !1);
          for (const s of n) {
            const o = r.get(s.identifier) || 0;
            this._runningLocation.set(s.identifier, new t2t(o));
          }
        }
        _recomputeLocalProcessRunningLocations() {
          const t = [];
          for (const n of this._registry.getAllExtensionDescriptions()) {
            const i = this.readExtensionKinds(n),
              r = n.extensionLocation.scheme === Mt.vscodeRemote;
            this._extensionHostKindPicker.pickExtensionHostKind(n.identifier, i, !r, r, 0) === 1 && t.push(n);
          }
          if (t.length === 0) return;
          const {
            affinities: e
          } = this._computeAffinity(t, 1, !1);
          for (const n of t) {
            const i = e.get(n.identifier) || 0;
            this._runningLocation.set(n.identifier, new e2t(i));
          }
        }
      }, XMs = Ae([F(5, cs), F(6, fi), F(7, Ni), F(8, yi), F(9, gye)], XMs);
    }
  }),
  sre,
  yI,
  R6n = L({
    "constants.js"() {
      "use strict";

      E(), Vi(), sre = (t => (t.FindInFilesActionId = "workbench.action.findInFiles", t.FocusActiveEditorCommandId = "search.action.focusActiveEditor", t.FocusSearchFromResults = "search.action.focusSearchFromResults", t.OpenMatch = "search.action.openResult", t.OpenMatchToSide = "search.action.openResultToSide", t.RemoveActionId = "search.action.remove", t.CopyPathCommandId = "search.action.copyPath", t.CopyMatchCommandId = "search.action.copyMatch", t.CopyAllCommandId = "search.action.copyAll", t.OpenInEditorCommandId = "search.action.openInEditor", t.ClearSearchHistoryCommandId = "search.action.clearHistory", t.FocusSearchListCommandID = "search.action.focusSearchList", t.ReplaceActionId = "search.action.replace", t.ReplaceAllInFileActionId = "search.action.replaceAllInFile", t.ReplaceAllInFolderActionId = "search.action.replaceAllInFolder", t.CloseReplaceWidgetActionId = "closeReplaceInFilesWidget", t.ToggleCaseSensitiveCommandId = "toggleSearchCaseSensitive", t.ToggleWholeWordCommandId = "toggleSearchWholeWord", t.ToggleRegexCommandId = "toggleSearchRegex", t.TogglePreserveCaseId = "toggleSearchPreserveCase", t.AddCursorsAtSearchResults = "addCursorsAtSearchResults", t.RevealInSideBarForSearchResults = "search.action.revealInSideBar", t.ReplaceInFilesActionId = "workbench.action.replaceInFiles", t.ShowAllSymbolsActionId = "workbench.action.showAllSymbols", t.QuickTextSearchActionId = "workbench.action.quickTextSearch", t.CancelSearchActionId = "search.action.cancel", t.RefreshSearchResultsActionId = "search.action.refreshSearchResults", t.FocusNextSearchResultActionId = "search.action.focusNextSearchResult", t.FocusPreviousSearchResultActionId = "search.action.focusPreviousSearchResult", t.ToggleSearchOnTypeActionId = "workbench.action.toggleSearchOnType", t.CollapseSearchResultsActionId = "search.action.collapseSearchResults", t.ExpandSearchResultsActionId = "search.action.expandSearchResults", t.ExpandRecursivelyCommandId = "search.action.expandRecursively", t.ClearSearchResultsActionId = "search.action.clearSearchResults", t.GetSearchResultsActionId = "search.action.getSearchResults", t.ViewAsTreeActionId = "search.action.viewAsTree", t.ViewAsListActionId = "search.action.viewAsList", t.ToggleQueryDetailsActionId = "workbench.action.search.toggleQueryDetails", t.ExcludeFolderFromSearchId = "search.action.excludeFromSearch", t.FocusNextInputActionId = "search.focus.nextInputBox", t.FocusPreviousInputActionId = "search.focus.previousInputBox", t.RestrictSearchToFolderId = "search.action.restrictSearchToFolder", t.FindInFolderId = "filesExplorer.findInFolder", t.FindInWorkspaceId = "filesExplorer.findInWorkspace", t))(sre || {}), yI = {
        SearchViewVisibleKey: new pn("searchViewletVisible", !0),
        SearchViewFocusedKey: new pn("searchViewletFocus", !1),
        SearchResultListFocusedKey: new pn("searchResultListFocused", !0),
        InputBoxFocusedKey: new pn("inputBoxFocus", !1),
        SearchInputBoxFocusedKey: new pn("searchInputBoxFocus", !1),
        ReplaceInputBoxFocusedKey: new pn("replaceInputBoxFocus", !1),
        PatternIncludesFocusedKey: new pn("patternIncludesInputBoxFocus", !1),
        PatternExcludesFocusedKey: new pn("patternExcludesInputBoxFocus", !1),
        ReplaceActiveKey: new pn("replaceActive", !1),
        HasSearchResults: new pn("hasSearchResult", !1),
        FirstMatchFocusKey: new pn("firstMatchFocus", !1),
        FileMatchOrMatchFocusKey: new pn("fileMatchOrMatchFocus", !1),
        FileMatchOrFolderMatchFocusKey: new pn("fileMatchOrFolderMatchFocus", !1),
        FileMatchOrFolderMatchWithResourceFocusKey: new pn("fileMatchOrFolderMatchWithResourceFocus", !1),
        FileFocusKey: new pn("fileMatchFocus", !1),
        FolderFocusKey: new pn("folderMatchFocus", !1),
        ResourceFolderFocusKey: new pn("folderMatchWithResourceFocus", !1),
        IsEditableItemKey: new pn("isEditableItem", !0),
        MatchFocusKey: new pn("matchFocus", !1),
        SearchResultHeaderFocused: new pn("searchResultHeaderFocused", !1),
        ViewHasSearchPatternKey: new pn("viewHasSearchPattern", !1),
        ViewHasReplacePatternKey: new pn("viewHasReplacePattern", !1),
        ViewHasFilePatternKey: new pn("viewHasFilePattern", !1),
        ViewHasSomeCollapsibleKey: new pn("viewHasSomeCollapsibleResult", !1),
        InTreeViewKey: new pn("inTreeView", !1)
      };
    }
  }),
  F5w = L({
    "simpleCodeRender.css"() {}
  });