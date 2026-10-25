function uW_(e) {
  return typeof e.showTabs == "boolean" && (e.showTabs = e.showTabs ? "multiple" : "single"), cJh({
    wrapTabs: new _L(Yb.wrapTabs),
    scrollToSwitchTabs: new _L(Yb.scrollToSwitchTabs),
    highlightModifiedTabs: new _L(Yb.highlightModifiedTabs),
    tabActionCloseVisibility: new _L(Yb.tabActionCloseVisibility),
    tabActionUnpinVisibility: new _L(Yb.tabActionUnpinVisibility),
    alwaysShowEditorActions: new _L(Yb.alwaysShowEditorActions),
    pinnedTabsOnSeparateRow: new _L(Yb.pinnedTabsOnSeparateRow),
    focusRecentEditorAfterClose: new _L(Yb.focusRecentEditorAfterClose),
    showIcons: new _L(Yb.showIcons),
    enablePreview: new _L(Yb.enablePreview),
    enablePreviewFromQuickOpen: new _L(Yb.enablePreviewFromQuickOpen),
    enablePreviewFromCodeNavigation: new _L(Yb.enablePreviewFromCodeNavigation),
    closeOnFileDelete: new _L(Yb.closeOnFileDelete),
    closeEmptyGroups: new _L(Yb.closeEmptyGroups),
    revealIfOpen: new _L(Yb.revealIfOpen),
    mouseBackForwardToNavigate: new _L(Yb.mouseBackForwardToNavigate),
    restoreViewState: new _L(Yb.restoreViewState),
    splitOnDragAndDrop: new _L(Yb.splitOnDragAndDrop),
    dragToOpenWindow: new _L(Yb.dragToOpenWindow),
    centeredLayoutFixedWidth: new _L(Yb.centeredLayoutFixedWidth),
    hasIcons: new _L(Yb.hasIcons),
    tabSizingFixedMinWidth: new alr(Yb.tabSizingFixedMinWidth),
    tabSizingFixedMaxWidth: new alr(Yb.tabSizingFixedMaxWidth),
    showTabs: new dne(Yb.showTabs, ["multiple", "single", "none"]),
    tabActionLocation: new dne(Yb.tabActionLocation, ["left", "right"]),
    tabSizing: new dne(Yb.tabSizing, ["fit", "shrink", "fixed"]),
    pinnedTabSizing: new dne(Yb.pinnedTabSizing, ["normal", "compact", "shrink"]),
    tabHeight: new dne(Yb.tabHeight, ["default", "compact"]),
    preventPinnedEditorClose: new dne(Yb.preventPinnedEditorClose, ["keyboardAndMouse", "keyboard", "mouse", "never"]),
    titleScrollbarSizing: new dne(Yb.titleScrollbarSizing, ["default", "large"]),
    openPositioning: new dne(Yb.openPositioning, ["left", "right", "first", "last"]),
    openSideBySideDirection: new dne(Yb.openSideBySideDirection, ["right", "down"]),
    labelFormat: new dne(Yb.labelFormat, ["default", "short", "medium", "long"]),
    splitInGroupLayout: new dne(Yb.splitInGroupLayout, ["vertical", "horizontal"]),
    splitSizing: new dne(Yb.splitSizing, ["distribute", "split", "auto"]),
    doubleClickTabToToggleEditorGroupSizes: new dne(Yb.doubleClickTabToToggleEditorGroupSizes, ["maximize", "expand", "off"]),
    editorActionsLocation: new dne(Yb.editorActionsLocation, ["default", "titleBar", "hidden"]),
    autoLockGroups: new lJh(Yb.autoLockGroups),
    limit: new y5o(Yb.limit, {
      enabled: new _L(Yb.limit.enabled),
      value: new alr(Yb.limit.value),
      perEditorGroup: new _L(Yb.limit.perEditorGroup),
      excludeDirty: new _L(Yb.limit.excludeDirty)
    }),
    decorations: new y5o(Yb.decorations, {
      badges: new _L(Yb.decorations.badges),
      colors: new _L(Yb.decorations.colors)
    })
  }, e);
}
function dJh(e, t, n) {
  return !t || !e.activeEditor || t.matches(e.activeEditor) ? {
    ...n,
    viewState: e.activeEditorPane?.getViewState()
  } : n || Object.create(null);
}
function clr(e, t, n) {
  if (t.length === 0) return [];
  const i = [];
  let r;
  const s = [];
  for (const a of t) !r && e.isActive(a) ? r = a : s.push(a);
  r || (r = s.shift()), s.sort((a, c) => e.getIndexOfEditor(c) - e.getIndexOfEditor(a));
  const o = id([r, ...s]);
  for (let a = 0; a < o.length; a++) {
    const c = o[a];
    i.push({
      editor: c,
      options: {
        pinned: !0,
        sticky: e.isSticky(c),
        inactive: a > 0,
        preserveFocus: n
      }
    });
  }
  return i;
}
var Aye,
  uEt,
  Yb,
  HEe = W({
    "editor.js"() {
      "use strict";

      I(), Jt(), Ir(), cW_(), br(), Aye = new Pc(220, 70), uEt = new Pc(Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY), Yb = {
        showTabs: "multiple",
        highlightModifiedTabs: !1,
        tabActionLocation: "right",
        tabActionCloseVisibility: !0,
        tabActionUnpinVisibility: !0,
        alwaysShowEditorActions: !1,
        tabSizing: "fit",
        tabSizingFixedMinWidth: 50,
        tabSizingFixedMaxWidth: 160,
        pinnedTabSizing: "normal",
        pinnedTabsOnSeparateRow: !1,
        tabHeight: "default",
        preventPinnedEditorClose: "keyboardAndMouse",
        titleScrollbarSizing: "default",
        focusRecentEditorAfterClose: !0,
        showIcons: !0,
        hasIcons: !0,
        enablePreview: !0,
        openPositioning: "right",
        openSideBySideDirection: "right",
        closeEmptyGroups: !0,
        labelFormat: "default",
        splitSizing: "auto",
        splitOnDragAndDrop: !0,
        dragToOpenWindow: !0,
        centeredLayoutFixedWidth: !1,
        doubleClickTabToToggleEditorGroupSizes: "expand",
        editorActionsLocation: "default",
        wrapTabs: !1,
        enablePreviewFromQuickOpen: !1,
        scrollToSwitchTabs: !1,
        enablePreviewFromCodeNavigation: !1,
        closeOnFileDelete: !1,
        mouseBackForwardToNavigate: !0,
        restoreViewState: !0,
        splitInGroupLayout: "horizontal",
        revealIfOpen: !1,
        get limit() {
          return {
            enabled: !1,
            value: 10,
            perEditorGroup: !1,
            excludeDirty: !1
          };
        },
        get decorations() {
          return {
            badges: !0,
            colors: !0
          };
        },
        get autoLockGroups() {
          return new Set();
        }
      };
    }
  }),
  S5o,
  jx,
  k5o,
  hJh,
  BA = W({
    "editorPane.js"() {
      "use strict";

      I(), aJh(), Nc(), lc(), Qt(), Ct(), Ir(), HEe(), Ui(), wI(), we(), Jt(), S5o = class MPr extends b5o {
        constructor(t, n, i, r) {
          super(t, i, r), this.group = n, this.onDidChangeSizeConstraints = It.None, this._onDidChangeControl = this._register(new be()), this.onDidChangeControl = this._onDidChangeControl.event;
        }
        get minimumWidth() {
          return Aye.width;
        }
        get maximumWidth() {
          return uEt.width;
        }
        get minimumHeight() {
          return Aye.height;
        }
        get maximumHeight() {
          return uEt.height;
        }
        get input() {
          return this._input;
        }
        get options() {
          return this._options;
        }
        get window() {
          return dee(this.group.windowId, !0).window;
        }
        get scopedContextKeyService() {}
        create(t) {
          super.create(t), this.createEditor(t);
        }
        async setInput(t, n, i, r) {
          this._input = t, this._options = n;
        }
        clearInput() {
          this._input = void 0, this._options = void 0;
        }
        setOptions(t) {
          this._options = t;
        }
        setVisible(t) {
          super.setVisible(t), this.setEditorVisible(t);
        }
        setEditorVisible(t) {}
        setBoundarySashes(t) {}
        getEditorMemento(t, n, i, r = 10) {
          const s = `${this.getId()}${i}`;
          let o = MPr.EDITOR_MEMENTOS.get(s);
          return o || (o = this._register(new hJh(this.getId(), i, this.getMemento(1, 1), r, t, n)), MPr.EDITOR_MEMENTOS.set(s, o)), o;
        }
        getViewState() {}
        saveState() {
          for (const [, t] of MPr.EDITOR_MEMENTOS) t.id === this.getId() && t.saveState();
          super.saveState();
        }
        dispose() {
          this._input = void 0, this._options = void 0, super.dispose();
        }
      }, S5o.EDITOR_MEMENTOS = new Map(), jx = S5o, k5o = class DPr extends Ee {
        constructor(t, n, i, r, s, o) {
          super(), this.id = t, this.key = n, this.memento = i, this.limit = r, this.editorGroupService = s, this.configurationService = o, this.cleanedUp = !1, this.shareEditorState = !1, this.updateConfiguration(void 0), this.registerListeners();
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(t => this.updateConfiguration(t)));
        }
        updateConfiguration(t) {
          (!t || t.affectsConfiguration(void 0, "workbench.editor.sharedViewState")) && (this.shareEditorState = this.configurationService.getValue(void 0, "workbench.editor.sharedViewState") === !0);
        }
        saveEditorState(t, n, i) {
          const r = this.doGetResource(n);
          if (!r || !t) return;
          const s = this.doLoad();
          let o = s.get(r.toString());
          o || (o = Object.create(null), s.set(r.toString(), o)), o[t.id] = i, this.shareEditorState && (o[DPr.SHARED_EDITOR_STATE] = i), oy(n) && this.clearEditorStateOnDispose(r, n);
        }
        loadEditorState(t, n) {
          const i = this.doGetResource(n);
          if (!i || !t) return;
          const s = this.doLoad().get(i.toString());
          if (s) {
            const o = s[t.id];
            if (o) return o;
            if (this.shareEditorState) return s[DPr.SHARED_EDITOR_STATE];
          }
        }
        clearEditorState(t, n) {
          oy(t) && this.editorDisposables?.delete(t);
          const i = this.doGetResource(t);
          if (i) {
            const r = this.doLoad();
            if (n) {
              const s = r.get(i.toString());
              s && (delete s[n.id], Ofe(s) && r.delete(i.toString()));
            } else r.delete(i.toString());
          }
        }
        clearEditorStateOnDispose(t, n) {
          this.editorDisposables || (this.editorDisposables = new Map()), this.editorDisposables.has(n) || this.editorDisposables.set(n, It.once(n.onWillDispose)(() => {
            this.clearEditorState(t), this.editorDisposables?.delete(n);
          }));
        }
        moveEditorState(t, n, i) {
          const r = this.doLoad(),
            s = [...r.keys()];
          for (const o of s) {
            const a = Ae.parse(o);
            if (!i.isEqualOrParent(a, t)) continue;
            let c;
            if (xc(t, a)) c = n;else {
              const u = jts(a.path, t.path);
              c = Zr(n, a.path.substr(u + t.path.length + 1));
            }
            const l = r.get(o, MCe.None);
            l && (r.delete(o), r.set(c.toString(), l));
          }
        }
        doGetResource(t) {
          return oy(t) ? t.resource : t;
        }
        doLoad() {
          if (!this.cache) {
            this.cache = new ug(this.limit);
            const t = this.memento[this.key];
            Array.isArray(t) && this.cache.fromJSON(t);
          }
          return this.cache;
        }
        saveState() {
          const t = this.doLoad();
          this.cleanedUp || (this.cleanUp(), this.cleanedUp = !0), this.memento[this.key] = t.toJSON();
        }
        cleanUp() {
          const t = this.doLoad(),
            n = [...t.entries()];
          for (const [i, r] of n) for (const s of Object.keys(r)) {
            const o = Number(s);
            o === DPr.SHARED_EDITOR_STATE && this.shareEditorState || this.editorGroupService.getGroup(o) || (delete r[o], Ofe(r) && t.delete(i));
          }
        }
      }, k5o.SHARED_EDITOR_STATE = -1, hJh = k5o;
    }
  }),
  wk,
  w5o,
  pJh,
  j8 = W({
    "sideBySideEditorInput.js"() {
      "use strict";

      I(), Ct(), ut(), pr(), $i(), Nc(), Bx(), wk = class extends p0 {
        constructor(e, t, n, i, r) {
          super(), this.preferredName = e, this.preferredDescription = t, this.secondary = n, this.primary = i, this.editorService = r, this.hasIdenticalSides = this.primary.matches(this.secondary), this.registerListeners();
        }
        get typeId() {
          return wk.ID;
        }
        get capabilities() {
          let e = this.primary.capabilities;
          return e &= -33, this.secondary.hasCapability(16) && (e |= 16), this.secondary.hasCapability(8) && (e |= 8), e |= 256, e;
        }
        get resource() {
          if (this.hasIdenticalSides) return this.primary.resource;
        }
        registerListeners() {
          this._register(It.once(It.any(this.primary.onWillDispose, this.secondary.onWillDispose))(() => {
            this.isDisposed() || this.dispose();
          })), this._register(this.primary.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this._register(this.primary.onDidChangeCapabilities(() => this._onDidChangeCapabilities.fire())), this._register(this.secondary.onDidChangeCapabilities(() => this._onDidChangeCapabilities.fire())), this._register(this.primary.onDidChangeLabel(() => this._onDidChangeLabel.fire())), this._register(this.secondary.onDidChangeLabel(() => this._onDidChangeLabel.fire()));
        }
        getName() {
          const e = this.getPreferredName();
          return e || (this.hasIdenticalSides ? this.primary.getName() : k(4359, null, this.secondary.getName(), this.primary.getName()));
        }
        getPreferredName() {
          return this.preferredName;
        }
        getDescription(e) {
          const t = this.getPreferredDescription();
          return t || (this.hasIdenticalSides ? this.primary.getDescription(e) : super.getDescription(e));
        }
        getPreferredDescription() {
          return this.preferredDescription;
        }
        getTitle(e) {
          let t;
          this.hasIdenticalSides ? t = this.primary.getTitle(e) ?? this.getName() : t = super.getTitle(e);
          const n = this.getPreferredTitle();
          return n && (t = `${n} (${t})`), t;
        }
        getPreferredTitle() {
          if (this.preferredName && this.preferredDescription) return `${this.preferredName} ${this.preferredDescription}`;
          if (this.preferredName || this.preferredDescription) return this.preferredName ?? this.preferredDescription;
        }
        getLabelExtraClasses() {
          return this.hasIdenticalSides ? this.primary.getLabelExtraClasses() : super.getLabelExtraClasses();
        }
        getAriaLabel() {
          return this.hasIdenticalSides ? this.primary.getAriaLabel() : super.getAriaLabel();
        }
        getTelemetryDescriptor() {
          return {
            ...this.primary.getTelemetryDescriptor(),
            ...super.getTelemetryDescriptor()
          };
        }
        isDirty() {
          return this.primary.isDirty();
        }
        isSaving() {
          return this.primary.isSaving();
        }
        async save(e, t) {
          const n = await this.primary.save(e, t);
          return this.saveResultToEditor(n);
        }
        async saveAs(e, t) {
          const n = await this.primary.saveAs(e, t);
          return this.saveResultToEditor(n);
        }
        saveResultToEditor(e) {
          if (!e || !this.hasIdenticalSides) return e;
          if (this.primary.matches(e)) return this;
          if (e instanceof p0) return new wk(this.preferredName, this.preferredDescription, e, e, this.editorService);
          if (!VV(e) && !X9t(e) && !C0e(e) && !$ve(e) && !Z9t(e)) return {
            primary: e,
            secondary: e,
            label: this.preferredName,
            description: this.preferredDescription
          };
        }
        revert(e, t) {
          return this.primary.revert(e, t);
        }
        async rename(e, t) {
          if (!this.hasIdenticalSides) return;
          const n = await this.primary.rename(e, t);
          if (n) {
            if (oy(n.editor)) return {
              editor: new wk(this.preferredName, this.preferredDescription, n.editor, n.editor, this.editorService),
              options: {
                ...n.options,
                viewState: Y9t(this, e, this.editorService)
              }
            };
            if (A$(n.editor)) return {
              editor: {
                label: this.preferredName,
                description: this.preferredDescription,
                primary: n.editor,
                secondary: n.editor,
                options: {
                  ...n.options,
                  viewState: Y9t(this, e, this.editorService)
                }
              }
            };
          }
        }
        isReadonly() {
          return this.primary.isReadonly();
        }
        toUntyped(e) {
          const t = this.primary.toUntyped(e),
            n = this.secondary.toUntyped(e);
          if (t && n && !VV(t) && !VV(n) && !X9t(t) && !X9t(n) && !C0e(t) && !C0e(n) && !$ve(t) && !$ve(n) && !Z9t(t) && !Z9t(n)) {
            const i = {
              label: this.preferredName,
              description: this.preferredDescription,
              primary: t,
              secondary: n
            };
            return typeof e?.preserveViewState == "number" && (i.options = {
              viewState: Y9t(this, e.preserveViewState, this.editorService)
            }), i;
          }
        }
        matches(e) {
          return this === e ? !0 : Ngs(e) || VV(e) ? !1 : e instanceof wk ? this.primary.matches(e.primary) && this.secondary.matches(e.secondary) : C0e(e) ? this.primary.matches(e.primary) && this.secondary.matches(e.secondary) : !1;
        }
      }, wk.ID = "workbench.editorinputs.sidebysideEditorInput", wk = re([C(4, hn)], wk), w5o = class {
        canSerialize(e) {
          const t = e;
          if (t.primary && t.secondary) {
            const [n, i] = this.getSerializers(t.secondary.typeId, t.primary.typeId);
            return !!(n?.canSerialize(t.secondary) && i?.canSerialize(t.primary));
          }
          return !1;
        }
        serialize(e) {
          const t = e;
          if (t.primary && t.secondary) {
            const [n, i] = this.getSerializers(t.secondary.typeId, t.primary.typeId);
            if (i && n) {
              const r = i.serialize(t.primary),
                s = n.serialize(t.secondary);
              if (r && s) {
                const o = {
                  name: t.getPreferredName(),
                  description: t.getPreferredDescription(),
                  primarySerialized: r,
                  secondarySerialized: s,
                  primaryTypeId: t.primary.typeId,
                  secondaryTypeId: t.secondary.typeId
                };
                return JSON.stringify(o);
              }
            }
          }
        }
        deserialize(e, t) {
          const n = JSON.parse(t),
            [i, r] = this.getSerializers(n.secondaryTypeId, n.primaryTypeId);
          if (r && i) {
            const s = r.deserialize(e, n.primarySerialized),
              o = i.deserialize(e, n.secondarySerialized);
            if (s instanceof p0 && o instanceof p0) return this.createEditorInput(e, n.name, n.description, o, s);
          }
        }
        getSerializers(e, t) {
          const n = yn.as(Bh.EditorFactory);
          return [n.getEditorSerializer(e), n.getEditorSerializer(t)];
        }
      }, pJh = class extends w5o {
        createEditorInput(e, t, n, i, r) {
          return e.createInstance(wk, t, n, i, r);
        }
      };
    }
  });
function Rye(e) {
  switch (e) {
    case "exclusive":
      return 5;
    case "default":
      return 4;
    case "builtin":
      return 3;
    case "option":
    default:
      return 1;
  }
}
function llr(e, t) {
  if (new Set([ft.extension, ft.webviewPanel, ft.vscodeWorkspaceTrust, ft.walkThrough, ft.vscodeSettings, ft.aiSettings, ft.aiChat]).has(t.scheme)) return !1;
  const r = typeof e == "string" && e.indexOf(su.sep) >= 0 ? `${t.scheme}:${t.path}` : _o(t);
  return EF(typeof e == "string" ? e.toLowerCase() : e, r.toLowerCase());
}
var Vx,
  C5o,
  mJh,
  gJh,
  _b,
  qx = W({
    "editorResolverService.js"() {
      "use strict";

      I(), ZD(), hi(), ga(), Ui(), ut(), Ux(), _h(), nt(), pr(), Vx = vn("editorResolverService"), C5o = "workbench.editorAssociations", mJh = yn.as(gu.Configuration), gJh = {
        ...lz,
        properties: {
          "workbench.editorAssociations": {
            type: "object",
            markdownDescription: k(12407, null),
            additionalProperties: {
              type: "string"
            }
          }
        }
      }, mJh.registerConfiguration(gJh), _b = (e => (e.builtin = "builtin", e.option = "option", e.exclusive = "exclusive", e.default = "default", e))(_b || {});
    }
  }),
  T5o,
  fJh = W({
    "editorPaneService.js"() {
      "use strict";

      I(), nt(), T5o = vn("editorPaneService");
    }
  });
function vJh(e) {
  const t = e;
  return !!t && typeof t.editorTypeId == "string";
}
function dW_(e) {
  switch (e) {
    case 3:
      return 3;
    case 4:
      return 4;
  }
}
function _Jh(e) {
  switch (e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 3:
      return 3;
    case 4:
      return 4;
  }
}
var Mu,
  ds,
  rXt,
  sXt,
  ls,
  dEt,
  ms = W({
    "contributions.js"() {
      "use strict";

      I(), nt(), Nd(), pr(), gn(), Sx(), Xn(), tf(), lc(), we(), fJh(), jr(), (e => {
        e.Workbench = "workbench.contributions.kind";
      })(Mu || (Mu = {})), ds = (e => (e[e.BlockStartup = 1] = "BlockStartup", e[e.BlockRestore = 2] = "BlockRestore", e[e.AfterRestored = 3] = "AfterRestored", e[e.Eventually = 4] = "Eventually", e[e.WindowEventually = 4] = "WindowEventually", e))(ds || {}), rXt = class FUa extends Ee {
        constructor() {
          super(...arguments), this.isGlass = !1, this.contributionsByPhase = new Map(), this.contributionsByEditor = new Map(), this.contributionsById = new Map(), this.instancesById = new Map(), this.instanceDisposables = this._register(new We()), this.timingsByPhase = new Map(), this.pendingRestoredContributions = new $p(), this.whenRestored = this.pendingRestoredContributions.p;
        }
        get timings() {
          return this.timingsByPhase;
        }
        registerWorkbenchContribution2(t, n, i, r) {
          const s = {
            id: t,
            ctor: n,
            disableInGlass: r?.disableInGlass,
            skipIdleQueue: r?.skipIdleQueue
          };
          this.instantiationService && this.lifecycleService && this.logService && this.environmentService && this.editorPaneService && (typeof i == "number" && this.lifecycleService.phase >= i || typeof t == "string" && vJh(i) && this.editorPaneService.didInstantiateEditorPane(i.editorTypeId)) ? this.safeCreateContribution(this.instantiationService, this.logService, this.environmentService, s, typeof i == "number" ? _Jh(i) : this.lifecycleService.phase, this.getDefaultInstantiationScope()) : (typeof i == "number" && qmt(this.contributionsByPhase, _Jh(i), []).push(s), typeof t == "string" && (this.contributionsById.has(t) ? console.error(`IWorkbenchContributionsRegistry#registerWorkbenchContribution(): Can't register multiple contributions with same id '${t}'`) : this.contributionsById.set(t, s), vJh(i) && qmt(this.contributionsByEditor, i.editorTypeId, []).push(s)));
        }
        registerWorkbenchContribution(t, n, i) {
          this.registerWorkbenchContribution2(void 0, t, dW_(n), i);
        }
        getWorkbenchContribution(t) {
          if (this.instancesById.has(t)) return this.instancesById.get(t);
          const n = this.instantiationService,
            i = this.lifecycleService,
            r = this.logService,
            s = this.environmentService;
          if (!n || !i || !r || !s) throw new Error(`IWorkbenchContributionsRegistry#getContribution('${t}'): cannot be called before registry started`);
          const o = this.contributionsById.get(t);
          if (!o) throw new Error(`IWorkbenchContributionsRegistry#getContribution('${t}'): contribution with that identifier is unknown.`);
          i.phase < 3 && r.warn(`IWorkbenchContributionsRegistry#getContribution('${t}'): contribution instantiated before LifecyclePhase.Restored!`), this.safeCreateContribution(n, r, s, o, i.phase, this.getDefaultInstantiationScope());
          const a = this.instancesById.get(t);
          if (!a) throw new Error(`IWorkbenchContributionsRegistry#getContribution('${t}'): failed to create contribution.`);
          return a;
        }
        start(t) {
          const n = t.get(wt),
            i = t.get(Ed),
            r = t.get(Gn),
            s = t.get(rv),
            o = t.get(T5o),
            a = t.get(nr);
          this.isGlass = !!a.isGlass;
          const c = !a.isGlass || a.glassWorkspaceRole === "rootWorkspace";
          c && (this.instantiationService = n, this.lifecycleService = i, this.logService = r, this.environmentService = s, this.editorPaneService = o);
          const l = this.createInstantiationScope(i);
          for (const u of [1, 2, 3, 4]) u === 4 && !c || this.instantiateByPhase(n, i, r, s, u, l);
          for (const u of this.contributionsByEditor.keys()) o.didInstantiateEditorPane(u) && this.onEditor(u, n, i, r, s, l);
          l.trackPendingWork(o.onWillInstantiateEditorPane(u => this.onEditor(u.typeId, n, i, r, s, l)));
        }
        getDefaultInstantiationScope() {
          return {
            registerInstance: (t, n) => {
              o$(t) && this.instanceDisposables.add(t);
            },
            trackPendingWork: t => {
              this.instanceDisposables.add(t);
            },
            markRestoredComplete: () => this.signalRestoredComplete()
          };
        }
        createInstantiationScope(t) {
          if (this.isGlass) {
            const n = new We();
            this.instanceDisposables.add(n), n.add(t.onDidShutdown(() => {
              n.dispose();
            }));
            const i = r => {
              if (n.isDisposed) {
                r.dispose();
                return;
              }
              n.add(r);
            };
            return {
              registerInstance: (r, s) => {
                o$(r) && i(r), s !== void 0 && i(en(() => {
                  this.instancesById.get(s) === r && this.instancesById.delete(s);
                }));
              },
              trackPendingWork: i,
              markRestoredComplete: () => this.signalRestoredComplete(),
              isDisposed: () => n.isDisposed || t.willShutdown
            };
          }
          return this._register(t.onDidShutdown(() => {
            this.instanceDisposables.clear();
          })), this.getDefaultInstantiationScope();
        }
        signalRestoredComplete() {
          this.pendingRestoredContributions.isSettled || this.pendingRestoredContributions.complete(void 0);
        }
        onEditor(t, n, i, r, s, o) {
          const a = this.contributionsByEditor.get(t);
          if (a) {
            this.contributionsByEditor.delete(t);
            for (const c of a) this.safeCreateContribution(n, r, s, c, i.phase, o);
          }
        }
        instantiateByPhase(t, n, i, r, s, o) {
          n.phase >= s ? this.doInstantiateByPhase(t, i, r, s, o) : n.when(s).then(() => {
            if (!o.isDisposed?.()) return this.doInstantiateByPhase(t, i, r, s, o);
          });
        }
        shouldRetainPhaseList(t) {
          return this.isGlass && t === 3;
        }
        async doInstantiateByPhase(t, n, i, r, s) {
          const o = this.contributionsByPhase.get(r);
          if (o) switch (this.shouldRetainPhaseList(r) || this.contributionsByPhase.delete(r), r) {
            case 1:
            case 2:
              {
                Vl(`code/willCreateWorkbenchContributions/${r}`);
                for (const a of o) this.safeCreateContribution(t, n, i, a, r, s);
                Vl(`code/didCreateWorkbenchContributions/${r}`);
                break;
              }
            case 3:
            case 4:
              {
                let a = o;
                if (r === 4) {
                  a = [];
                  for (const c of o) c.skipIdleQueue ? this.safeCreateContribution(t, n, i, c, r, s) : a.push(c);
                  await this.pendingRestoredContributions.p;
                }
                this.doInstantiateWhenIdle(a, t, n, i, r, s);
                break;
              }
          }
        }
        doInstantiateWhenIdle(t, n, i, r, s, o) {
          Vl(`code/willCreateWorkbenchContributions/${s}`);
          let a = 0;
          const c = s === 4 ? 3e3 : 500,
            l = u => {
              for (; a < t.length;) {
                const h = t[a++];
                if (this.safeCreateContribution(n, i, r, h, s, o), u.timeRemaining() < 1) {
                  o.trackPendingWork(jfe(l, c));
                  break;
                }
              }
              a === t.length && (Vl(`code/didCreateWorkbenchContributions/${s}`), s === 3 && o.markRestoredComplete());
            };
          o.trackPendingWork(jfe(l, c));
        }
        safeCreateContribution(t, n, i, r, s, o) {
          if (typeof r.id == "string" && this.instancesById.has(r.id) || r.disableInGlass && this.isGlass || o.isDisposed?.()) return;
          const a = Date.now();
          try {
            typeof r.id == "string" && Vl(`code/willCreateWorkbenchContribution/${s}/${r.id}`);
            const c = t.createInstance(r.ctor);
            typeof r.id == "string" && (this.instancesById.set(r.id, c), this.contributionsById.delete(r.id)), o.registerInstance(c, r.id);
          } catch (c) {
            n.error(`Unable to create workbench contribution '${r.id ?? r.ctor.name}'.`, c);
          } finally {
            typeof r.id == "string" && Vl(`code/didCreateWorkbenchContribution/${s}/${r.id}`);
          }
          if (typeof r.id == "string" || !i.isBuilt) {
            const c = Date.now() - a;
            if (c > (s < 3 ? FUa.BLOCK_BEFORE_RESTORE_WARN_THRESHOLD : FUa.BLOCK_AFTER_RESTORE_WARN_THRESHOLD) && n.warn(`Creation of workbench contribution '${r.id ?? r.ctor.name}' took ${c}ms.`), typeof r.id == "string") {
              let l = this.timingsByPhase.get(s);
              l || (l = [], this.timingsByPhase.set(s, l)), l.push([r.id, c]);
            }
          }
        }
      }, rXt.INSTANCE = new rXt(), rXt.BLOCK_BEFORE_RESTORE_WARN_THRESHOLD = 20, rXt.BLOCK_AFTER_RESTORE_WARN_THRESHOLD = 100, sXt = rXt, ls = sXt.INSTANCE.registerWorkbenchContribution2.bind(sXt.INSTANCE), dEt = sXt.INSTANCE.getWorkbenchContribution.bind(sXt.INSTANCE), yn.add(Mu.Workbench, sXt.INSTANCE);
    }
  });
function HuC(e) {
  return e;
}
var ulr = W({
  "browserIds.js"() {
    "use strict";

    I();
  }
});
function V$e() {
  const e = zn();
  return e.replace(/-/g, "").slice(0, bJh);
}
var bJh,
  yJh = W({
    "browserTabId.js"() {
      "use strict";

      I(), eo(), ulr(), bJh = 6;
    }
  });
function E5o(e) {
  switch (e) {
    case "opener_service":
    case "open_browser_urls_service":
      return "system";
    case "mcp_tool":
      return "agent";
    case "composer_input":
    case "editor_title_plus_button":
    case "context_menu_new_tab":
    case "target_blank":
    case "keyboard_shortcut":
    case "ipc_open_url":
    case "command_palette":
      return "user";
    default:
      return e;
  }
}
function SJh(e, t, n) {
  if (n?.headless || t !== "mcp_tool" || !e) return !1;
  try {
    const i = new URL(e);
    return (i.protocol === "http:" || i.protocol === "https:") && C7e(i.hostname);
  } catch {
    return !1;
  }
}
var kJh = W({
    "browserAnalytics.js"() {
      "use strict";

      I(), B2();
    }
  }),
  y2e,
  zUn = W({
    "glass-panel-resource-ownership-service.js"() {
      "use strict";

      I(), nt(), y2e = Zu("glassPanelResourceOwnershipService");
    }
  });
import { createContext as hW_, useMemo as pW_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as mW_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KUn({
  services: e,
  children: t
}) {
  const n = pW_(() => ({
    ...e
  }), [e]);
  return mW_(dlr.Provider, {
    value: n,
    children: t
  });
}
var wJh,
  dlr,
  oXt = W({
    "workspace-context.react.js"() {
      "use strict";

      I(), wJh = new Proxy({}, {
        get() {
          throw new Error("useRootWorkspace must be used within a RootWorkspaceProvider");
        }
      }), dlr = hW_(wJh);
    }
  }),
  YUn,
  hlr = W({
    "workbenchWorkspaceInstanceService.js"() {
      "use strict";

      I(), nt(), YUn = vn("workbenchWorkspaceInstanceService");
    }
  });
function plr(e, t) {
  if (!e) return ky;
  const n = e.trim().toLowerCase();
  if (!n) return ky;
  if (t.isRegisteredLanguageId(n)) return n;
  const i = BJh[n];
  if (i && t.isRegisteredLanguageId(i)) return i;
  const r = t.getLanguageIdByLanguageName(e);
  return r || t.guessLanguageIdByFilepathOrFirstLine(Ae.file(`fence.${n}`)) || ky;
}
function XUn(e, t, n) {
  vA.convertToEndOffset(t, e.length);
  const i = new vA(t, e, n.languageIdCodec).inflate(),
    r = [];
  let s = 0;
  for (let o = 0; o < i.getCount(); o++) {
    const a = i.getEndOffset(o),
      c = e.slice(s, a);
    c.length > 0 && r.push({
      content: c,
      className: i.getClassName(o) || void 0,
      col: s
    }), s = a;
  }
  return r.length > 0 ? r : [{
    content: e,
    col: 0
  }];
}
function gW_(e, t) {
  return [...new Set(e)].filter(n => n > 0 && n <= t).sort((n, i) => n - i).slice(0, MJh);
}
function CJh(e) {
  const t = /\S/.exec(e);
  return t ? t.index + 1 : 0;
}
function fW_(e, t) {
  let n = CJh(e[t - 1] ?? "");
  const i = [];
  let r = 0;
  const s = Math.max(0, t - 1 - PJh);
  for (let o = t - 2; n > 1 && o >= s && i.length < DJh; o--) {
    const a = e[o],
      c = CJh(a);
    if (c !== 0 && !(c >= n) && !(a.length > lXt)) {
      if (r + a.length > LJh) break;
      i.push(a), r += a.length, n = c;
    }
  }
  return i.reverse();
}
function vW_(e, t) {
  if (t.length === 0) return [];
  const n = [];
  let i = t[0],
    r = i,
    s = [i];
  const o = () => {
    n.push({
      startLineNumber: i,
      endLineNumber: r,
      requestedLineNumbers: s,
      heuristicPrefixLines: fW_(e, i)
    });
  };
  for (let a = 1; a < t.length; a++) {
    const c = t[a];
    if (c - r <= NJh) {
      r = c, s.push(c);
      continue;
    }
    o(), i = c, r = c, s = [c];
  }
  return o(), n;
}
function _W_(e, t) {
  return e.length <= lXt && t.tokenizedLines < ZUn && t.tokenizedChars + e.length <= cXt;
}
function TJh(e, t) {
  return _W_(e, t) ? (t.tokenizedLines++, t.tokenizedChars += e.length, !0) : !1;
}
function EJh(e) {
  return e.tokenizedLines >= ZUn || e.tokenizedChars >= cXt;
}
function hEt(e) {
  return e.split(aXt).map(t => [{
    content: t,
    col: 0
  }]);
}
function IJh(e) {
  let t = 0,
    n = 0;
  for (let i = 0; i < e.length; i++) {
    const r = e.charCodeAt(i);
    if (r !== 10 && r !== 13) continue;
    if (i - n > lXt) return {
      hasOverlongLine: !0,
      lastCommittableEolEnd: t
    };
    const s = r === 13 && e.charCodeAt(i + 1) === 10 ? 2 : 1,
      o = i + s;
    r === 13 && s === 1 && o === e.length || (t = o), n = o, i = o - 1;
  }
  return {
    hasOverlongLine: e.length - n > lXt,
    lastCommittableEolEnd: t
  };
}
function bW_(e, t) {
  return new UJh(e, t);
}
function yW_(e, t) {
  const n = [],
    i = {
      tokenizedLines: 0,
      tokenizedChars: 0
    };
  for (const r of vW_(e, t)) {
    const s = {
      lines: [],
      emit: []
    };
    n.push(s);
    for (const a of r.heuristicPrefixLines) {
      if (!TJh(a, i)) {
        if (EJh(i)) return n;
        continue;
      }
      s.lines.push(a), s.emit.push(0);
    }
    const o = new Set(r.requestedLineNumbers);
    for (let a = r.startLineNumber; a <= r.endLineNumber; a++) {
      const c = e[a - 1];
      if (!TJh(c, i)) {
        if (EJh(i)) return n;
        continue;
      }
      s.lines.push(c), s.emit.push(o.has(a) ? a : 0);
    }
  }
  return n;
}
function I5o(e, t) {
  return async ({
    language: n,
    text: i,
    lineNumbers: r
  }) => {
    if (r.length === 0) return new Map();
    const s = i.split(/\r\n|\r|\n/),
      o = gW_(r, s.length);
    if (o.length === 0) return new Map();
    const a = plr(n, e),
      c = yW_(s, o),
      l = new Map(),
      u = await t?.tokenizeLines(a, c);
    if (u !== void 0) {
      const p = c.flatMap(g => g.emit.filter(f => f > 0));
      return u.forEach((g, f) => {
        const v = p[f];
        l.set(v, XUn(s[v - 1], g, e));
      }), l;
    }
    const h = qy.get(a) ?? (await qy.getOrCreate(a));
    if (!h) return l;
    for (const p of c) {
      let g = h.getInitialState();
      for (let f = 0; f < p.lines.length; f++) {
        await FJh.yieldIfExhausted();
        const v = p.lines[f],
          b = h.tokenizeEncoded(v, !0, g),
          y = p.emit[f];
        y > 0 && l.set(y, XUn(v, b.tokens, e)), g = b.endState;
      }
    }
    return l;
  };
}