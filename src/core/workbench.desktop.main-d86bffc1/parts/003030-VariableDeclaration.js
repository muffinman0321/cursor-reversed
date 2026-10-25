var qxa = "debugStartLanguage",
  fCk = new Mt(qxa, void 0),
  cOm = new Mt("debuggerInterestedInActiveEditor", !1),
  Wme = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(e, n, i, r, s, l, c, u, t, p), this.debugService = o, this.editorService = a, this.debugStartLanguageContext = fCk.bindTo(s), this.debuggerInterestedContext = cOm.bindTo(s);
      const g = h.get(qxa, 1);
      this.debugStartLanguageContext.set(g);
      const f = () => {
          let y = this.editorService.activeTextEditorControl;
          if (XP(y) && (y = y.getModifiedEditor()), Wp(y)) {
            const w = y.getModel(),
              E = w ? w.getLanguageId() : void 0;
            if (E && this.debugService.getAdapterManager().someDebuggerInterestedInLanguage(E)) {
              this.debugStartLanguageContext.set(E), this.debuggerInterestedContext.set(!0), h.store(qxa, E, 1, 1);
              return;
            }
          }
          this.debuggerInterestedContext.set(!1);
        },
        v = new We();
      this._register(v), this._register(a.onDidActiveEditorChange(() => {
        v.clear();
        let y = this.editorService.activeTextEditorControl;
        XP(y) && (y = y.getModifiedEditor()), Wp(y) && v.add(y.onDidChangeModelLanguage(f)), f();
      })), this._register(this.debugService.getAdapterManager().onDidRegisterDebugger(f)), this._register(this.onDidChangeBodyVisibility(y => {
        y && f();
      })), f();
      const b = this.keybindingService.lookupKeybinding(YGe);
      lOm = b ? ` (${b.getLabel()})` : "";
    }
    shouldShowWelcome() {
      return !0;
    }
  };
Wme.ID = "workbench.debug.welcome", Wme.LABEL = De(5974, "Run"), Wme = re([C(1, Gr), C(2, Yr), C(3, Jo), C(4, qt), C(5, Tn), C(6, nu), C(7, hn), C(8, wt), C(9, ah), C(10, zs), C(11, _n), C(12, _a)], Wme);
var sQn = yn.as(Am.ViewsRegistry);
sQn.registerViewWelcomeContent(Wme.ID, {
  content: k(5969, null, Di && !Fl ? zxt.ID : qna.ID),
  when: he.and(PS, cOm.toNegated()),
  group: $be.Open
});
var lOm = "";
sQn.registerViewWelcomeContent(Wme.ID, {
  content: `[${k(5970, null)}${lOm}](command:${YGe})`,
  when: PS,
  group: $be.Debug,
  order: 1
}), sQn.registerViewWelcomeContent(Wme.ID, {
  content: k(5971, null, `${DJt}?${encodeURIComponent(JSON.stringify([{
    addNew: !0
  }]))}`),
  when: he.and(PS, Ry.notEqualsTo("empty")),
  group: $be.Debug
}), sQn.registerViewWelcomeContent(Wme.ID, {
  content: k(5972, null, Di && !Fl ? zxt.ID : ZJt.ID),
  when: he.and(PS, Ry.isEqualTo("empty")),
  group: $be.Debug
}), sQn.registerViewWelcomeContent(Wme.ID, {
  content: k(5973, null),
  when: gWp.toNegated(),
  group: $be.Debug
}), mc(), ep(), Xn();
var zxa = class extends s7 {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(PH, {
      mergeViewWithContainerWhenSingleView: !0
    }, i, l, e, a, c, o, s, r, p, g), this.progressService = t, this.debugService = n, this.contextViewService = u, this.contextKeyService = h, this.paneListeners = new Map(), this.stopActionViewItemDisposables = this._register(new We()), this._register(this.debugService.onDidChangeState(f => this.onDebugServiceStateChange(f))), this._register(this.contextKeyService.onDidChangeContext(f => {
      f.affectsSome(new Set([rWp, "inDebugMode"])) && this.updateTitleArea();
    })), this._register(this.contextService.onDidChangeWorkbenchState(() => this.updateTitleArea())), this._register(this.configurationService.onDidChangeConfiguration(f => {
      (f.affectsConfiguration("debug.toolBarLocation") || f.affectsConfiguration("debug.hideLauncherWhileDebugging")) && this.updateTitleArea();
    }));
  }
  create(e) {
    super.create(e), e.classList.add("debug-viewlet");
  }
  focus() {
    super.focus(), this.startDebugActionViewItem ? this.startDebugActionViewItem.focus() : this.focusView(Wme.ID);
  }
  getActionViewItem(e, t) {
    if (e.id === YGe) return this.startDebugActionViewItem = this.instantiationService.createInstance(Iin, null, e, t), this.startDebugActionViewItem;
    if (e.id === uEr) return new AXn(e, void 0, this.debugService, this.contextViewService, this.configurationService);
    if (e.id === QSe || e.id === fFe) {
      this.stopActionViewItemDisposables.clear();
      const n = this.instantiationService.invokeFunction(i => axa(e, this.stopActionViewItemDisposables, i, {
        hoverDelegate: t.hoverDelegate
      }));
      if (n) return n;
    }
    return ED(this.instantiationService, e, t);
  }
  focusView(e) {
    const t = this.getView(e);
    t && t.focus();
  }
  onDebugServiceStateChange(e) {
    this.progressResolve && (this.progressResolve(), this.progressResolve = void 0), e === 1 && this.progressService.withProgress({
      location: PH
    }, t => new Promise(n => this.progressResolve = n));
  }
  addPanes(e) {
    super.addPanes(e);
    for (const {
      pane: t
    } of e) t.id === gSe ? (this.breakpointView = t, this.updateBreakpointsMaxSize()) : this.paneListeners.set(t.id, t.onDidChange(() => this.updateBreakpointsMaxSize()));
  }
  removePanes(e) {
    super.removePanes(e);
    for (const t of e) Oo(this.paneListeners.get(t.id)), this.paneListeners.delete(t.id);
  }
  updateBreakpointsMaxSize() {
    if (this.breakpointView) {
      const e = this.panes.every(t => !t.isExpanded() || t === this.breakpointView);
      this.breakpointView.maximumBodySize = e ? Number.POSITIVE_INFINITY : this.breakpointView.minimumBodySize;
    }
  }
};
zxa = re([C(0, Vc), C(1, Om), C(2, nu), C(3, wt), C(4, ei), C(5, _n), C(6, Gr), C(7, Jo), C(8, Ua), C(9, qt), C(10, Mv), C(11, Tn), C(12, ah), C(13, Gn)], zxa), Fn.appendMenuItem(Le.ViewContainerTitle, {
  when: he.and(he.equals("viewContainer", PH), vOe.notEqualsTo("simple"), Ry.notEqualsTo("empty"), he.or(O_.isEqualTo("inactive"), he.notEquals("config.debug.toolBarLocation", "docked")), he.or(he.not("config.debug.hideLauncherWhileDebugging"), he.not("inDebugMode"))),
  order: 10,
  group: "navigation",
  command: {
    precondition: O_.notEqualsTo(Oot(1)),
    id: YGe,
    title: awa
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: DJt,
      title: {
        value: hta,
        original: "Open 'launch.json'",
        mnemonicTitle: k(5864, null)
      },
      metadata: {
        description: De(5868, "Opens the file used to configure how your program is debugged")
      },
      f1: !0,
      icon: jSa,
      precondition: vOe.notEqualsTo("simple"),
      menu: [{
        id: Le.ViewContainerTitle,
        group: "navigation",
        order: 20,
        when: he.and(he.equals("viewContainer", PH), vOe.notEqualsTo("simple"), Ry.notEqualsTo("empty"), he.or(O_.isEqualTo("inactive"), he.notEquals("config.debug.toolBarLocation", "docked")))
      }, {
        id: Le.ViewContainerTitle,
        order: 20,
        when: he.and(he.equals("viewContainer", PH), O_.notEqualsTo("inactive"), he.equals("config.debug.toolBarLocation", "docked"))
      }, {
        id: Le.MenubarDebugMenu,
        group: "2_configuration",
        order: 1,
        when: PS
      }]
    });
  }
  async run(e, t) {
    const n = e.get(nu),
      i = e.get(Vs),
      r = n.getConfigurationManager();
    let s;
    if (r.selectedConfiguration.name) s = r.selectedConfiguration.launch;else {
      const o = r.getLaunches().filter(a => !a.hidden);
      if (o.length === 1) s = o[0];else {
        const a = o.map(l => ({
            label: l.name,
            launch: l
          })),
          c = await i.pick(a, {
            activeItem: a[0],
            placeHolder: k(5865, null)
          });
        c && (s = c.launch);
      }
    }
    if (s) {
      const {
        editor: o
      } = await s.openConfigFile({
        preserveFocus: !1
      });
      if (o && t?.addNew) {
        const a = o.getControl();
        a && (await a.getContribution(OJt)?.addLaunchConfiguration());
      }
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "debug.toggleReplIgnoreFocus",
      title: k(5866, null),
      toggled: he.has(`view.${zR}.visible`),
      menu: [{
        id: njn,
        group: "3_toggleRepl",
        order: 30,
        when: he.and(he.equals("viewContainer", PH))
      }]
    });
  }
  async run(e) {
    const t = e.get(Oc);
    t.isViewVisible(zR) ? t.closeView(zR) : await t.openView(zR);
  }
}), Fn.appendMenuItem(Le.ViewContainerTitle, {
  when: he.and(he.equals("viewContainer", PH), O_.notEqualsTo("inactive"), he.or(he.equals("config.debug.toolBarLocation", "docked"), he.has("config.debug.hideLauncherWhileDebugging"))),
  order: 10,
  command: {
    id: din,
    title: k(5867, null)
  }
}), I(), Bue(), GU(), gn(), Si(), Ky(), aT(), we(), ga(), qn(), Ls(), Qt(), ut(), ni(), Sn(), dn(), ka(), Wi(), yu(), nt(), ao(), xu(), Em(), lo(), us(), di(), TH(), bd(), $i(), Tu();
var uOm = !0,
  vCk = /^[a-zA-Z][a-zA-Z0-9\+\-\.]+:/,
  BMt = class mng {
    constructor(t, n, i = !1) {
      this._parent = t, this._label = n, this.isIncompressible = i, this._children = new Map(), this._showedMoreThanOne = !1;
    }
    updateLabel(t) {
      this._label = t;
    }
    isLeaf() {
      return this._children.size === 0;
    }
    getSession() {
      if (this._parent) return this._parent.getSession();
    }
    setSource(t, n) {
      if (this._source = n, this._children.clear(), n.raw && n.raw.sources) {
        for (const i of n.raw.sources) if (i.name && i.path) {
          const r = new mng(this, i.name);
          this._children.set(i.path, r);
          const s = t.getSource(i);
          r.setSource(t, s);
        }
      }
    }
    createIfNeeded(t, n) {
      let i = this._children.get(t);
      return i || (i = n(this, t), this._children.set(t, i)), i;
    }
    getChild(t) {
      return this._children.get(t);
    }
    remove(t) {
      this._children.delete(t);
    }
    removeFromParent() {
      this._parent && (this._parent.remove(this._label), this._parent._children.size === 0 && this._parent.removeFromParent());
    }
    getTemplateId() {
      return "id";
    }
    getId() {
      const t = this.getParent();
      return t ? `${t.getId()}/${this.getInternalId()}` : this.getInternalId();
    }
    getInternalId() {
      return this._label;
    }
    getParent() {
      if (this._parent) return this._parent.isSkipped() ? this._parent.getParent() : this._parent;
    }
    isSkipped() {
      return this._parent ? !!this._parent.oneChild() : !0;
    }
    hasChildren() {
      const t = this.oneChild();
      return t ? t.hasChildren() : this._children.size > 0;
    }
    getChildren() {
      const t = this.oneChild();
      if (t) return t.getChildren();
      const n = [];
      for (const i of this._children.values()) n.push(i);
      return n.sort((i, r) => this.compare(i, r));
    }
    getLabel(t = !0) {
      const n = this.oneChild();
      if (n) {
        const i = this instanceof Xrn && t ? " \u2022 " : su.sep;
        return `${this._label}${i}${n.getLabel()}`;
      }
      return this._label;
    }
    getHoverLabel() {
      if (this._source && this._parent && this._parent._source) return this._source.raw.path || this._source.raw.name;
      const t = this.getLabel(!1),
        n = this.getParent();
      if (n) {
        const i = n.getHoverLabel();
        if (i) return `${i}/${t}`;
      }
      return t;
    }
    getSource() {
      const t = this.oneChild();
      return t ? t.getSource() : this._source;
    }
    compare(t, n) {
      return t._label && n._label ? t._label.localeCompare(n._label) : 0;
    }
    oneChild() {
      if (!this._source && !this._showedMoreThanOne && this.skipOneChild()) {
        if (this._children.size === 1) return this._children.values().next().value;
        this._children.size > 1 && (this._showedMoreThanOne = !0);
      }
    }
    skipOneChild() {
      return uOm ? this instanceof dOm : !(this instanceof Xrn) && !(this instanceof Zrn);
    }
  },
  Xrn = class extends BMt {
    constructor(e, t) {
      super(e, t.name, !0), this.folder = t;
    }
  },
  dOm = class extends BMt {
    constructor(e, t, n) {
      super(void 0, "Root"), this._pathService = e, this._contextService = t, this._labelService = n;
    }
    add(e) {
      return this.createIfNeeded(e.getId(), () => new Zrn(this._labelService, this, e, this._pathService, this._contextService));
    }
    find(e) {
      return this.getChild(e.getId());
    }
  },
  hOm = class gng extends BMt {
    constructor(t, n, i, r, s) {
      super(n, i.getLabel(), !0), this._pathService = r, this.rootProvider = s, this._map = new Map(), this._labelService = t, this._session = i;
    }
    getInternalId() {
      return this._session.getId();
    }
    getSession() {
      return this._session;
    }
    getHoverLabel() {}
    hasChildren() {
      return !0;
    }
    compare(t, n) {
      const i = this.category(t),
        r = this.category(n);
      return i !== r ? i - r : super.compare(t, n);
    }
    category(t) {
      if (t instanceof Xrn) return t.folder.index;
      const n = t.getLabel();
      return n && /^<.+>$/.test(n) ? 1e3 : 999;
    }
    async addPath(t) {
      let n,
        i,
        r = t.raw.path;
      if (!r) return;
      this._labelService && vCk.test(r) && (r = this._labelService.getUriLabel(Ae.parse(r)));
      const s = gng.URL_REGEXP.exec(r);
      if (s && s.length === 3) i = s[1], r = decodeURI(s[2]);else if (nN(r)) {
        const a = Ae.file(r);
        n = this.rootProvider ? this.rootProvider.getWorkspaceFolder(a) : null, n ? (r = yM(J5e(a.path.substring(n.uri.path.length), su.sep)), this.rootProvider.getWorkspace().folders.length > 1 ? r = su.sep + r : n = null) : (r = yM(r), Ho ? r = Aq(r) : r = Let(r, (await this._pathService.userHome()).fsPath));
      }
      let o = this;
      r.split(/[\/\\]/).forEach((a, c) => {
        if (c === 0 && n) {
          const l = n;
          o = o.createIfNeeded(n.name, u => new Xrn(u, l));
        } else c === 0 && i ? o = o.createIfNeeded(i, l => new BMt(l, i)) : o = o.createIfNeeded(a, l => new BMt(l, a));
      }), o.setSource(this._session, t), t.raw.path && this._map.set(t.raw.path, o);
    }
    removePath(t) {
      if (t.raw.path) {
        const n = this._map.get(t.raw.path);
        if (n) return n.removeFromParent(), !0;
      }
      return !1;
    }
  };
hOm.URL_REGEXP = /^(https?:\/\/[^/]+)(\/.*)$/;
var Zrn = hOm;
function pOm(e, t) {
  const n = e.getChildren(),
    i = t ? !t.expanded.has(e.getId()) : !(e instanceof Zrn);
  return {
    element: e,
    collapsed: i,
    collapsible: e.hasChildren(),
    children: n.map(r => pOm(r, t))
  };
}
var Kxa = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(e, n, t, s, a, r, i, p, g, f), this.editorService = o, this.contextService = c, this.debugService = l, this.labelService = u, this.pathService = h, this.treeNeedsRefreshOnVisible = !1, this.bodyListeners = this._register(new We()), this.loadedScriptsItemType = wxy.bindTo(a);
  }
  renderBody(e) {
    super.renderBody(e), this.bodyListeners.clear(), this.element.classList.add("debug-pane"), e.classList.add("debug-loaded-scripts", "show-file-icons"), this.treeContainer = rEr(e), this.filter = new yCk();
    const t = new dOm(this.pathService, this.contextService, this.labelService);
    this.treeLabels = this.bodyListeners.add(this.instantiationService.createInstance(CH, {
      onDidChangeVisibility: this.onDidChangeBodyVisibility
    }));
    const n = l => {
      this.treeContainer.classList.toggle("align-icons-and-twisties", l.hasFileIcons && !l.hasFolderIcons), this.treeContainer.classList.toggle("hide-arrows", l.hidesExplorerArrows === !0);
    };
    this.bodyListeners.add(this.themeService.onDidFileIconThemeChange(n)), n(this.themeService.getFileIconTheme()), this.tree = this.bodyListeners.add(this.instantiationService.createInstance(S9t, "LoadedScriptsView", this.treeContainer, new _Ck(), [new gOm(this.treeLabels)], {
      compressionEnabled: uOm,
      collapseByDefault: !0,
      hideTwistiesOfChildlessElements: !0,
      identityProvider: {
        getId: l => l.getId()
      },
      keyboardNavigationLabelProvider: {
        getKeyboardNavigationLabel: l => l.getLabel(),
        getCompressedNodeKeyboardNavigationLabel: l => l.map(u => u.getLabel()).join("/")
      },
      filter: this.filter,
      accessibilityProvider: new bCk(),
      overrideStyles: this.getLocationBasedColors().listOverrideStyles
    }));
    const i = l => this.tree.setChildren(null, pOm(t, l).children);
    i(), this.changeScheduler = new sc(() => {
      this.treeNeedsRefreshOnVisible = !1, this.tree && i();
    }, 300), this.bodyListeners.add(this.changeScheduler), this.bodyListeners.add(this.tree.onDidOpen(l => {
      if (l.element instanceof BMt) {
        const u = l.element.getSource();
        if (u && u.available) {
          const h = {
            startLineNumber: 0,
            startColumn: 0,
            endLineNumber: 0,
            endColumn: 0
          };
          u.openInEditor(this.editorService, h, l.editorOptions.preserveFocus, l.sideBySide, l.editorOptions.pinned);
        }
      }
    })), this.bodyListeners.add(this.tree.onDidChangeFocus(() => {
      this.tree.getFocus() instanceof Zrn ? this.loadedScriptsItemType.set("session") : this.loadedScriptsItemType.reset();
    }));
    const r = () => {
        this.isBodyVisible() ? this.changeScheduler.schedule() : this.treeNeedsRefreshOnVisible = !0;
      },
      s = async l => {
        if (l.capabilities.supportsLoadedSourcesRequest) {
          const u = t.add(l),
            h = await l.getLoadedSources();
          for (const p of h) await u.addPath(p);
          r();
        }
      },
      o = this.bodyListeners.add(new fo()),
      a = l => {
        const u = new We();
        o.set(l.getId(), u), u.add(l.onDidChangeName(async () => {
          const h = t.find(l);
          h && (h.updateLabel(l.getLabel()), r());
        })), u.add(l.onDidLoadedSource(async h => {
          let p;
          switch (h.reason) {
            case "new":
            case "changed":
              p = t.add(l), await p.addPath(h.source), r(), h.reason === "changed" && Wrn.refreshDebugContent(h.source.uri);
              break;
            case "removed":
              p = t.find(l), p && p.removePath(h.source) && r();
              break;
            default:
              this.filter.setFilter(h.source.name), this.tree.refilter();
              break;
          }
        }));
      };
    this.bodyListeners.add(this.debugService.onDidNewSession(a)), this.debugService.getModel().getSessions().forEach(a), this.bodyListeners.add(this.debugService.onDidEndSession(({
      session: l
    }) => {
      o.deleteAndDispose(l.getId()), t.remove(l.getId()), this.changeScheduler.schedule();
    })), this.changeScheduler.schedule(0), this.bodyListeners.add(this.onDidChangeBodyVisibility(l => {
      l && this.treeNeedsRefreshOnVisible && this.changeScheduler.schedule();
    }));
    let c;
    this.bodyListeners.add(this.tree.onDidChangeFindPattern(l => {
      if (this.tree.findMode !== D6.Highlight) if (!c && l) {
        const u = new Set(),
          h = p => {
            p.element && !p.collapsed && u.add(p.element.getId());
            for (const g of p.children) h(g);
          };
        h(this.tree.getNode()), c = {
          expanded: u
        }, this.tree.expandAll();
      } else !l && c && (this.tree.setFocus([]), i(c), c = void 0);
    })), this.debugService.getModel().getSessions().forEach(l => s(l));
  }
  layoutBody(e, t) {
    super.layoutBody(e, t), this.tree.layout(e, t);
  }
  collapseAll() {
    this.tree.collapseAll();
  }
  dispose() {
    Oo(this.tree), Oo(this.treeLabels), super.dispose();
  }
};
Kxa = re([C(1, Jo), C(2, Yr), C(3, wt), C(4, ah), C(5, qt), C(6, hn), C(7, Tn), C(8, ei), C(9, nu), C(10, pc), C(11, ql), C(12, zs), C(13, Gr), C(14, _a)], Kxa);
var _Ck = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      return gOm.ID;
    }
  },
  mOm = class fng {
    constructor(t) {
      this.labels = t;
    }
    get templateId() {
      return fng.ID;
    }
    renderTemplate(t) {
      return {
        label: this.labels.create(t, {
          supportHighlights: !0
        })
      };
    }
    renderElement(t, n, i) {
      const r = t.element,
        s = r.getLabel();
      this.render(r, s, i, t.filterData);
    }
    renderCompressedElements(t, n, i, r) {
      const s = t.element.elements[t.element.elements.length - 1],
        o = t.element.elements.map(a => a.getLabel());
      this.render(s, o, i, t.filterData);
    }
    render(t, n, i, r) {
      const s = {
          name: n
        },
        o = {
          title: t.getHoverLabel()
        };
      if (t instanceof Xrn) o.fileKind = Mg.ROOT_FOLDER;else if (t instanceof Zrn) o.title = k(5887, null), o.hideIcon = !0;else if (t instanceof BMt) {
        const a = t.getSource();
        a && a.uri ? (s.resource = a.uri, o.fileKind = Mg.FILE) : o.fileKind = Mg.FOLDER;
      }
      o.matches = LE(r), i.label.setResource(s, o);
    }
    disposeTemplate(t) {
      t.label.dispose();
    }
  };
mOm.ID = "lsrenderer";
var gOm = mOm,
  bCk = class {
    getWidgetAriaLabel() {
      return k(5888, null);
    }
    getAriaLabel(e) {
      return e instanceof Xrn ? k(5889, null, e.getLabel()) : e instanceof Zrn ? k(5890, null, e.getLabel()) : e.hasChildren() ? k(5891, null, e.getLabel()) : k(5892, null, e.getLabel());
    }
  },
  yCk = class {
    setFilter(e) {
      this.filterText = e;
    }
    filter(e, t) {
      return this.filterText ? e.isLeaf() ? e.getLabel().indexOf(this.filterText) >= 0 ? bR.Visible : bR.Hidden : bR.Recurse : bR.Visible;
    }
  };
Ye(class extends Rm {
  constructor() {
    super({
      id: "loadedScripts.collapse",
      viewId: Hbr,
      title: k(5893, null),
      f1: !1,
      icon: Oe.collapseAll,
      menu: {
        id: Le.ViewTitle,
        order: 30,
        group: "navigation",
        when: he.equals("view", Hbr)
      }
    });
  }
  runInView(t, n) {
    n.collapseAll();
  }
}), I(), dn(), we(), Op(), ut();
var SCk = class {
    constructor() {
      this.priority = 120, this.name = "replHelp", this.when = he.equals("focusedView", "workbench.panel.repl.view"), this.type = "help";
    }
    getProvider(e) {
      const t = e.get(Oc),
        n = RXn(t);
      if (n) return new kCk(n);
    }
  },
  kCk = class extends Ee {
    constructor(e) {
      super(), this._replView = e, this.id = "replHelp", this.verbositySettingKey = "accessibility.verbosity.debug", this.options = {
        type: "help"
      }, this._treeHadFocus = !1, this._treeHadFocus = !!e.getFocusedElement();
    }
    onClose() {
      if (this._treeHadFocus) return this._replView.focusTree();
      this._replView.getReplInput().focus();
    }
    provideContent() {
      return [k(5917, null, "<keybinding:workbench.panel.repl.view.focus>"), k(5918, null, "<keybinding:widgetNavigation.focusPrevious>"), k(5919, null, "<keybinding:widgetNavigation.focusNext>"), k(5920, null), k(5921, null, "<keybinding:editor.action.accessibleView>"), k(5922, null, "<keybinding:workbench.view.debug>"), k(5923, null, "<keybinding:workbench.debug.panel.action.clearReplAction>"), k(5924, null)].join(`
`);
    }
  };
I(), Op(), dn(), Ct(), we(), ya();
var wCk = class {
    constructor() {
      this.priority = 70, this.name = "debugConsole", this.when = he.equals("focusedView", "workbench.panel.repl.view"), this.type = "view";
    }
    getProvider(e) {
      const t = e.get(Oc),
        n = e.get(t7),
        i = RXn(t);
      if (!i) return;
      const r = i.getFocusedElement();
      return new Yxa(i, r, n);
    }
  },
  Yxa = class extends Ee {
    constructor(e, t, n) {
      super(), this._replView = e, this._focusedElement = t, this._accessibleViewService = n, this.id = "repl", this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidResolveChildren = this._register(new be()), this.onDidResolveChildren = this._onDidResolveChildren.event, this.verbositySettingKey = "accessibility.verbosity.debug", this.options = {
        type: "view"
      }, this._elementPositionMap = new Map(), this._treeHadFocus = !1, this._treeHadFocus = !!t;
    }
    provideContent() {
      const e = this._replView.getDebugSession();
      if (!e) return "No debug session available.";
      const t = e.getReplElements();
      return t.length ? (this._content || this._updateContent(t), this._content ?? t.map(n => n.toString(!0)).join(`
`)) : "No output in the debug console.";
    }
    onClose() {
      if (this._content = void 0, this._elementPositionMap.clear(), this._treeHadFocus) return this._replView.focusTree();
      this._replView.getReplInput().focus();
    }
    onOpen() {
      this._register(this.onDidResolveChildren(() => {
        this._onDidChangeContent.fire(), queueMicrotask(() => {
          if (this._focusedElement) {
            const e = this._elementPositionMap.get(this._focusedElement.getId());
            e && this._accessibleViewService.setPosition(e, !0);
          }
        });
      }));
    }
    async _updateContent(e) {
      const t = this._replView.getReplDataSource();
      if (!t) return;
      let n = 1;
      const i = [];
      for (const r of e) if (i.push(r.toString().replace(/\n/g, "")), this._elementPositionMap.set(r.getId(), new Yn(n, 1)), n++, t.hasChildren(r)) {
        const s = [],
          o = await t.getChildren(r);
        for (const a of o) {
          const c = a.getId();
          this._elementPositionMap.has(c) || this._elementPositionMap.set(c, new Yn(n, 1)), s.push("  " + a.toString()), n++;
        }
        i.push(s.join(`
`));
      }
      this._content = i.join(`
`), this._onDidResolveChildren.fire();
    }
  };
Yxa = re([C(2, t7)], Yxa), I(), dn(), we(), ut(), wi(), Op(), Id();
var CCk = class {
    constructor() {
      this.priority = 120, this.name = "runAndDebugHelp", this.when = he.or(he.and(he.equals("activeViewlet", "workbench.view.debug"), BEe), he.equals(bT.key, Pot), he.equals(bT.key, tme), he.equals(bT.key, TGn), he.equals(bT.key, Hbr), he.equals(bT.key, gSe)), this.type = "help";
    }
    getProvider(e) {
      return new Xxa(e.get(Wn), e.get(Oc));
    }
  },
  Xxa = class extends Ee {
    constructor(e, t) {
      super(), this._commandService = e, this._viewsService = t, this.id = "runAndDebug", this.verbositySettingKey = "accessibility.verbosity.debug", this.options = {
        type: "help"
      }, this._focusedView = this._viewsService.getFocusedViewName();
    }
    onClose() {
      switch (this._focusedView) {
        case "Watch":
          this._commandService.executeCommand("workbench.debug.action.focusWatchView");
          break;
        case "Variables":
          this._commandService.executeCommand("workbench.debug.action.focusVariablesView");
          break;
        case "Call Stack":
          this._commandService.executeCommand("workbench.debug.action.focusCallStackView");
          break;
        case "Breakpoints":
          this._commandService.executeCommand("workbench.debug.action.focusBreakpointsView");
          break;
        default:
          this._commandService.executeCommand("workbench.view.debug");
      }
    }
    provideContent() {
      return [k(5930, null, "<keybinding:workbench.view.debug>"), k(5931, null, "<keybinding:workbench.action.debug.start>"), k(5932, null, "<keybinding:workbench.panel.repl.view.focus>"), oI.setBreakpoint, oI.addToWatch, k(5933, null), k(5934, null, "<keybinding:workbench.action.debug.restart>"), k(5935, null, "<keybinding:workbench.action.debug.stop>"), k(5936, null, "<keybinding:workbench.action.debug.continue>"), k(5937, null, "<keybinding:workbench.action.debug.stepInto>"), k(5938, null, "<keybinding:workbench.action.debug.stepOver>"), k(5939, null, "<keybinding:workbench.action.debug.stepOut>"), k(5940, null), k(5941, null, "<keybinding:workbench.debug.action.focusBreakpointsView>"), k(5942, null, "<keybinding:workbench.debug.action.focusCallStackView>"), k(5943, null, "<keybinding:workbench.debug.action.focusVariablesView>"), k(5944, null, "<keybinding:workbench.debug.action.focusWatchView>"), k(5945, null, "accessibility.debugWatchVariableAnnouncements")].join(`
`);
    }
  };
Xxa = re([C(0, Wn), C(1, Oc)], Xxa), I(), ut(), oc(), di(), My(), we(), M1(), Sn(), DI();
var fOm = Nt("statusBar.debuggingBackground", {
    dark: "#CC6633",
    light: "#CC6633",
    hcDark: "#BA592C",
    hcLight: "#B5200D"
  }, k(5946, null)),
  TCk = Nt("statusBar.debuggingForeground", {
    dark: Ipe,
    light: Ipe,
    hcDark: Ipe,
    hcLight: "#FFFFFF"
  }, k(5947, null)),
  ECk = Nt("statusBar.debuggingBorder", T8n, k(5948, null)),
  ICk = Nt("commandCenter.debuggingBackground", pa(fOm, .258), k(5949, null), !0),
  Zxa = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.debugService = e, this.contextService = t, this.statusbarService = n, this.layoutService = i, this.configurationService = r, this.disposables = new We(), this.disposable = this._register(new on()), this.debugService.onDidChangeState(this.update, this, this.disposables), this.contextService.onDidChangeWorkbenchState(this.update, this, this.disposables), this.configurationService.onDidChangeConfiguration(s => {
        (s.affectsConfiguration("debug.enableStatusBarColor") || s.affectsConfiguration("debug.toolBarLocation")) && this.update();
      }, void 0, this.disposables), this.update();
    }
    set enabled(e) {
      e !== !!this.disposable.value && (e ? this.disposable.value = this.statusbarService.overrideStyle({
        priority: 10,
        foreground: TCk,
        background: fOm,
        border: ECk
      }) : this.disposable.clear());
    }
    update() {
      const e = this.configurationService.getValue("debug"),
        t = xCk(this.debugService.state, this.debugService.getModel().getSessions());
      e.enableStatusBarColor ? this.enabled = t : this.enabled = !1;
      const n = e.toolBarLocation === "commandCenter";
      this.layoutService.mainContainer.style.setProperty(zgt(Arp), n && t ? Ps(ICk) : "");
    }
    dispose() {
      this.disposables.dispose(), super.dispose();
    }
  };
Zxa = re([C(0, nu), C(1, ei), C(2, CS), C(3, kC), C(4, qt)], Zxa);
function xCk(e, t) {
  return !(e === 0 || e === 1 || t.every(n => n.suppressDebugStatusbar || n.configuration?.noDebug));
}
I(), m6e(), gXe(), gn(), Si(), Hr(), we(), ut(), mm(), ni(), Lp(), Sn(), dn(), ka(), yu(), nt(), ao(), Em(), lo(), us(), Id(), bd();
var ACk = 1024,
  Qxa = !1,
  Jxa = !1,
  eAa = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(e, i, t, o, a, s, r, c, l, u), this.debugService = n, this.needsRefresh = !1, this.bodyListeners = this._register(new We()), this.menu = h.createMenu(Le.DebugWatchContext, a), this._register(this.menu), this.watchExpressionsUpdatedScheduler = new sc(() => {
        this.needsRefresh = !1, this.tree.updateChildren();
      }, 50), this.watchExpressionsExist = Gbr.bindTo(a), this.variableReadonly = Ybr.bindTo(a), this.watchExpressionsExist.set(this.debugService.getModel().getWatchExpressions().length > 0), this.watchItemType = vWe.bindTo(a), this.expressionRenderer = r.createInstance(nMt);
    }
    get treeSelection() {
      return this.tree.getSelection();
    }
    renderBody(e) {
      super.renderBody(e), this.element.classList.add("debug-pane"), e.classList.add("debug-watch");
      const t = rEr(e),
        n = this.instantiationService.createInstance(Qrn, this.expressionRenderer);
      this.tree = this.instantiationService.createInstance(qU, "WatchExpressions", t, new RCk(), [n, this.instantiationService.createInstance(vFe, this.expressionRenderer), this.instantiationService.createInstance(Ime, this.expressionRenderer)], this.instantiationService.createInstance(MCk), {
        accessibilityProvider: new PCk(),
        identityProvider: {
          getId: r => r.getId()
        },
        keyboardNavigationLabelProvider: {
          getKeyboardNavigationLabel: r => {
            if (r !== this.debugService.getViewModel().getSelectedExpression()?.expression) return WEm.getKeyboardNavigationLabel(r);
          }
        },
        dnd: new LCk(this.debugService),
        overrideStyles: this.getLocationBasedColors().listOverrideStyles
      }), this._register(this.tree), this.tree.setInput(this.debugService), mta.bindTo(this.tree.contextKeyService), this._register(Ime.rendererOnVisualizationRange(this.debugService.getViewModel(), this.tree)), this._register(this.tree.onContextMenu(r => this.onContextMenu(r))), this._register(this.tree.onMouseDblClick(r => this.onMouseDblClick(r))), this.bodyListeners.clear(), this.bodyListeners.add(this.debugService.getModel().onDidChangeWatchExpressions(async r => {
        this.watchExpressionsExist.set(this.debugService.getModel().getWatchExpressions().length > 0), this.isBodyVisible() ? (r && !r.name && (Jxa = !0), await this.tree.updateChildren(), Jxa = !1, r instanceof KR && this.tree.reveal(r)) : this.needsRefresh = !0;
      })), this.bodyListeners.add(this.debugService.getViewModel().onDidFocusStackFrame(() => {
        if (!this.isBodyVisible()) {
          this.needsRefresh = !0;
          return;
        }
        this.watchExpressionsUpdatedScheduler.isScheduled() || this.watchExpressionsUpdatedScheduler.schedule();
      })), this.bodyListeners.add(this.debugService.getViewModel().onWillUpdateViews(() => {
        Qxa || this.tree.updateChildren();
      })), this.bodyListeners.add(this.onDidChangeBodyVisibility(r => {
        r && this.needsRefresh && this.watchExpressionsUpdatedScheduler.schedule();
      }));
      let i;
      this.bodyListeners.add(this.debugService.getViewModel().onDidSelectExpression(r => {
        const s = r?.expression;
        s && this.tree.hasNode(s) ? (i = this.tree.options.horizontalScrolling, i && this.tree.updateOptions({
          horizontalScrolling: !1
        }), s.name && this.tree.rerender(s)) : !s && i !== void 0 && (this.tree.updateOptions({
          horizontalScrolling: i
        }), i = void 0);
      })), this.bodyListeners.add(this.debugService.getViewModel().onDidEvaluateLazyExpression(async r => {
        r instanceof Yx && this.tree.hasNode(r) && (await this.tree.updateChildren(r, !1, !0), await this.tree.expand(r));
      }));
    }
    layoutBody(e, t) {
      super.layoutBody(e, t), this.tree.layout(e, t);
    }
    focus() {
      super.focus(), this.tree.domFocus();
    }
    collapseAll() {
      this.tree.collapseAll();
    }
    onMouseDblClick(e) {
      if (e.browserEvent.target.className.indexOf("twistie") >= 0) return;
      const t = e.element,
        n = this.debugService.getViewModel().getSelectedExpression();
      t instanceof KR && t !== n?.expression || t instanceof Bot && t.treeItem.canEdit ? this.debugService.getViewModel().setSelectedExpression(t, !1) : t || this.debugService.addWatchExpression();
    }
    onContextMenu(e) {
      const t = e.element,
        n = this.tree.getSelection();
      this.watchItemType.set(t instanceof KR ? "expression" : t instanceof Yx ? "variable" : void 0);
      const i = t instanceof Yx ? t.presentationHint?.attributes : void 0;
      this.variableReadonly.set(!!i && i.indexOf("readOnly") >= 0 || !!t?.presentationHint?.lazy);
      const r = yse(this.menu.getActions({
        arg: t,
        shouldForwardArgs: !0
      }));
      this.contextMenuService.showContextMenu({
        getAnchor: () => e.anchor,
        getActions: () => r,
        getActionsContext: () => t && n.includes(t) ? n : t ? [t] : []
      });
    }
  };
eAa = re([C(1, Jo), C(2, nu), C(3, Yr), C(4, wt), C(5, ah), C(6, qt), C(7, Tn), C(8, zs), C(9, Gr), C(10, _a), C(11, hu)], eAa);
var RCk = class {
  getHeight(e) {
    return 22;
  }
  getTemplateId(e) {
    return e instanceof KR ? Qrn.ID : e instanceof Bot ? Ime.ID : vFe.ID;
  }
};
function vOm(e) {
  return typeof e.getConfigurationManager == "function";
}