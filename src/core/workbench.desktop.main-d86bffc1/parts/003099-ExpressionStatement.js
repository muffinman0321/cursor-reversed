UFe.ID = "gettingStartedPage", UFe = re([C(1, Wn), C(2, Ko), C(3, Yr), C(4, ZMt), C(5, qt), C(6, gc), C(7, Mi), C(8, zs), C(9, OF), C(10, _n), C(11, Ua), C(12, wt), C(13, pi), C(14, ys), C(15, Tn), C(16, Vs), C(17, JD), C(18, pc), C(19, ec), C(20, Hae), C(21, ei), C(22, Cm)], UFe);
var FMk = class {
  canSerialize(e) {
    return !0;
  }
  serialize(e) {
    return JSON.stringify({
      selectedCategory: e.selectedCategory,
      selectedStep: e.selectedStep
    });
  }
  deserialize(e, t) {
    return e.invokeFunction(n => {
      try {
        const {
          selectedCategory: i,
          selectedStep: r
        } = JSON.parse(t);
        return new FB({
          selectedCategory: i,
          selectedStep: r
        });
      } catch {}
      return new FB({});
    });
  }
};
pr(), Nc(), ni(), nt(), dn(), $i(), Hr(), W0(), wm(), ms(), _h(), Ux(), Gc(), wi(), Mp(), qn(), ES(), I(), dn(), we(), $i(), ut(), zo(), wi(), Qt(), f2(), lo(), Ar(), Si();
var BMk = class {
    constructor() {
      this.type = "view", this.priority = 110, this.name = "walkthroughs", this.when = PPa, this.getProvider = e => {
        const n = e.get(hn).activeEditorPane;
        if (!(n instanceof UFe)) return;
        const i = n.input;
        if (!(i instanceof FB) || !i.selectedCategory) return;
        const s = e.get(ZMt).getWalkthrough(i.selectedCategory),
          o = i.selectedStep;
        if (s) return new UMk(e.get(Tn), e.get(Wn), e.get(zs), n, s, o);
      };
    }
  },
  UMk = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.contextService = e, this.commandService = t, this.openerService = n, this._gettingStartedPage = i, this._walkthrough = r, this._focusedStep = s, this._currentStepIndex = 0, this._activeWalkthroughSteps = [], this.id = "walkthrough", this.verbositySettingKey = "accessibility.verbosity.walkthrough", this.options = {
        type: "view"
      }, this._activeWalkthroughSteps = r.steps.filter(o => !o.when || this.contextService.contextMatchesRules(o.when));
    }
    get actions() {
      const e = [],
        n = this._activeWalkthroughSteps[this._currentStepIndex].description.map(i => i.nodes.filter(r => typeof r != "string").map(r => ({
          href: r.href,
          label: r.label
        }))).flat();
      if (n.length === 1) {
        const i = n[0];
        e.push(new dr("walthrough.step.action", i.label, Ft.asClassName(Oe.run), !0, () => {
          const r = i.href.startsWith("command:"),
            s = i.href.replace(/command:(toSide:)?/, "command:");
          if (r) {
            const o = Ae.parse(s);
            let a = [];
            try {
              a = CY(decodeURIComponent(o.query));
            } catch {
              try {
                a = CY(o.query);
              } catch {}
            }
            Array.isArray(a) || (a = [a]), this.commandService.executeCommand(o.path, ...a);
          } else this.openerService.open(s, {
            allowCommands: !0
          });
        }));
      }
      return e;
    }
    provideContent() {
      if (this._focusedStep) {
        const e = this._activeWalkthroughSteps.findIndex(t => t.id === this._focusedStep);
        e !== -1 && (this._currentStepIndex = e);
      }
      return this._getContent(this._walkthrough, this._activeWalkthroughSteps[this._currentStepIndex], !0);
    }
    _getContent(e, t, n) {
      const i = t.description.map(s => s.nodes.filter(o => typeof o == "string")).join(`
`),
        r = k(11666, null, t.title, i);
      return n ? [k(11667, null, e.title), k(11668, null, e.description), r].join(`
`) : r;
    }
    provideNextContent() {
      if (++this._currentStepIndex >= this._activeWalkthroughSteps.length) {
        --this._currentStepIndex;
        return;
      }
      return this._getContent(this._walkthrough, this._activeWalkthroughSteps[this._currentStepIndex]);
    }
    providePreviousContent() {
      if (--this._currentStepIndex < 0) {
        ++this._currentStepIndex;
        return;
      }
      return this._getContent(this._walkthrough, this._activeWalkthroughSteps[this._currentStepIndex]);
    }
    onClose() {
      if (this._currentStepIndex > -1) {
        const e = this._activeWalkthroughSteps[this._currentStepIndex];
        this._gettingStartedPage.makeCategoryVisibleWhenAvailable(this._walkthrough.id, e.id);
      }
    }
  };
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.openWalkthrough",
      title: {
        value: "",
        original: ""
      }
    });
  }
  run(e, t, n) {
    const i = e.get(ys),
      r = e.get(wt),
      s = e.get(hn),
      o = e.get(Wn),
      a = typeof n == "object" ? n.toSide : n,
      c = typeof n == "object" ? n.inactive : !1;
    if (t) {
      const l = typeof t == "string" ? t : t.category;
      let u;
      if (typeof t == "object" && "category" in t && "step" in t ? u = `${t.category}#${t.step}` : u = void 0, !l && !u) {
        s.openEditor({
          resource: FB.RESOURCE,
          options: {
            override: FB.ID,
            preserveFocus: a ?? !1,
            inactive: c
          }
        }, a ? cb : void 0);
        return;
      }
      for (const g of i.groups) if (g.activeEditor instanceof FB) {
        const f = g.activeEditor;
        f.showWelcome = !1, g.activeEditorPane.makeCategoryVisibleWhenAvailable(l, u);
        return;
      }
      const h = s.findEditors({
        typeId: FB.ID,
        editorId: void 0,
        resource: FB.RESOURCE
      });
      for (const {
        editor: g,
        groupId: f
      } of h) if (g instanceof FB) {
        const v = i.getGroup(f);
        if (!g.selectedCategory && v) {
          g.selectedCategory = l, g.selectedStep = u, g.showWelcome = !1, v.openEditor(g, {
            revealIfOpened: !0,
            inactive: c
          });
          return;
        }
      }
      const p = s.activeEditor;
      if (u && p instanceof FB && p.selectedCategory === l) {
        p.showWelcome = !1, o.executeCommand("walkthroughs.selectStep", u);
        return;
      }
      if (p instanceof csn) i.activeGroup.replaceEditors([{
        editor: p,
        replacement: r.createInstance(FB, {
          selectedCategory: l,
          selectedStep: u,
          showWelcome: !1
        })
      }]);else {
        const g = {
          override: FB.ID,
          selectedCategory: l,
          selectedStep: u,
          showWelcome: !1,
          preserveFocus: a ?? !1,
          inactive: c
        };
        s.openEditor({
          resource: FB.RESOURCE,
          options: g
        }, a ? cb : void 0).then(f => {
          f?.makeCategoryVisibleWhenAvailable(l, u);
        });
      }
    } else s.openEditor({
      resource: FB.RESOURCE,
      options: {
        override: FB.ID,
        preserveFocus: a ?? !1,
        inactive: c
      }
    }, a ? cb : void 0);
  }
}), yn.as(Bh.EditorFactory).registerEditorSerializer(FB.ID, FMk), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(UFe, UFe.ID, k(11611, null)), [new uc(FB)]);
var LPa = De(11625, "Welcome");
Ye(class extends vt {
  constructor() {
    super({
      id: "welcome.goBack",
      title: De(11626, "Go Back"),
      category: LPa,
      keybinding: {
        weight: 100,
        primary: ve.Escape,
        when: PPa
      },
      precondition: he.equals("activeEditor", "gettingStartedPage"),
      f1: !0
    });
  }
  run(e) {
    const n = e.get(hn).activeEditorPane;
    n instanceof UFe && n.escape();
  }
}), xi.registerCommand({
  id: "walkthroughs.selectStep",
  handler: (e, t) => {
    const i = e.get(hn).activeEditorPane;
    i instanceof UFe ? i.selectStepLoose(t) : console.error("Cannot run walkthroughs.selectStep outside of walkthrough context");
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "welcome.markStepComplete",
      title: k(11612, null),
      category: LPa
    });
  }
  run(e, t) {
    if (!t) return;
    e.get(ZMt).progressStep(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "welcome.markStepIncomplete",
      title: k(11613, null),
      category: LPa
    });
  }
  run(e, t) {
    if (!t) return;
    e.get(ZMt).deprogressStep(t);
  }
});
var hJn = new Mt("workspacePlatform", void 0, k(11614, null)),
  pJn = class {
    constructor(e, t, n) {
      this.extensionManagementServerService = e, this.remoteAgentService = t, this.contextService = n, this.remoteAgentService.getEnvironment().then(i => {
        const r = i?.os,
          s = r === Wl.Macintosh ? "mac" : r === Wl.Windows ? "windows" : r === Wl.Linux ? "linux" : void 0;
        s ? hJn.bindTo(this.contextService).set(s) : this.extensionManagementServerService.localExtensionManagementServer ? Di ? hJn.bindTo(this.contextService).set("mac") : ff ? hJn.bindTo(this.contextService).set("linux") : Ho && hJn.bindTo(this.contextService).set("windows") : this.extensionManagementServerService.webExtensionManagementServer ? hJn.bindTo(this.contextService).set("webworker") : console.error("Error: Unable to detect workspace platform");
      });
    }
  };
pJn.ID = "workbench.contrib.workspacePlatform", pJn = re([C(0, qM), C(1, Jd), C(2, Tn)], pJn);
var $Mk = yn.as(gu.Configuration);
$Mk.registerConfiguration({
  ...lz,
  properties: {
    "workbench.welcomePage.walkthroughs.openOnInstall": {
      scope: 2,
      type: "boolean",
      default: !1,
      description: k(11615, null)
    },
    "workbench.startupEditor": {
      scope: 5,
      type: "string",
      enum: ["none", "welcomePage", "readme", "newUntitledFile", "welcomePageInEmptyWorkbench", "terminal"],
      enumDescriptions: [k(11616, null), k(11617, null), k(11618, null), k(11619, null), k(11620, null), k(11621, null)],
      default: "none",
      description: k(11622, null)
    },
    "workbench.welcomePage.preferReducedMotion": {
      scope: 1,
      type: "boolean",
      default: !1,
      deprecationMessage: k(11623, null),
      description: k(11624, null)
    }
  }
}), ls(pJn.ID, pJn, ds.AfterRestored), ls(dJn.ID, dJn, ds.BlockStartup), TB.register(new BMk()), I(), nt(), pr(), ms(), I(), ut(), we(), dn(), I(), ut();
var L5m = {
    explorer: "workbench.explorer.emptyView",
    debug: "workbench.debug.welcome",
    scm: "workbench.scm",
    testing: "workbench.view.testing"
  },
  HMk = Object.freeze({
    type: "array",
    description: k(11743, null),
    items: {
      type: "object",
      description: k(11744, null),
      required: ["view", "contents"],
      properties: {
        view: {
          anyOf: [{
            type: "string",
            description: k(11745, null)
          }, {
            type: "string",
            description: k(11746, null),
            enum: Object.keys(L5m)
          }]
        },
        contents: {
          type: "string",
          description: k(11747, null)
        },
        when: {
          type: "string",
          description: k(11748, null)
        },
        group: {
          type: "string",
          description: k(11749, null)
        },
        enablement: {
          type: "string",
          description: k(11750, null)
        }
      }
    }
  }),
  WMk = {
    extensionPoint: "viewsWelcome",
    jsonSchema: HMk
  };
pr(), bd(), mc();
var GMk = yn.as(Am.ViewsRegistry),
  jMk = class extends Ee {
    constructor(e) {
      super(), this.viewWelcomeContents = new Map(), this._register(en(() => {
        for (const t of this.viewWelcomeContents.values()) t.dispose();
        this.viewWelcomeContents.clear();
      })), this._register(e.setHandler((t, {
        added: n,
        removed: i
      }) => {
        for (const s of i) for (const o of s.value) this.viewWelcomeContents.get(o)?.dispose();
        const r = new Map();
        for (const s of n) for (const o of s.value) {
          const {
              group: a,
              order: c
            } = VMk(o, s),
            l = he.deserialize(o.enablement),
            u = L5m[o.view] ?? o.view;
          let h = r.get(u);
          h || (h = new Map(), r.set(u, h)), h.set(o, {
            content: o.contents,
            when: he.deserialize(o.when),
            precondition: l,
            group: a,
            order: c
          });
        }
        for (const [s, o] of r) {
          const a = GMk.registerViewWelcomeContent2(s, o);
          for (const [c, l] of a) this.viewWelcomeContents.set(c, l);
        }
      }));
    }
  };
function VMk(e, t) {
  let n, i;
  if (e.group) {
    if (!MNe(t.description, "contribViewsWelcome")) return t.collector.warn(k(11742, null, t.description.identifier.value)), {
      group: n,
      order: i
    };
    const r = e.group.lastIndexOf("@");
    r > 0 ? (n = e.group.substr(0, r), i = Number(e.group.substr(r + 1)) || void 0) : n = e.group;
  }
  return {
    group: n,
    order: i
  };
}
we();
var qMk = Iw.registerExtensionPoint(WMk),
  NPa = class extends Ee {
    constructor(e) {
      super(), this._register(e.createInstance(jMk, qMk));
    }
  };
NPa = re([C(0, wt)], NPa), yn.as(Mu.Workbench).registerWorkbenchContribution(NPa, 3), I(), ut(), Lr(), nt(), I(), UU(), nt(), Em(), I(), Lr(), Ky(), Cse(), Vp(), Ls(), rr(), ut(), Ar();
var LAr = class {
    constructor(e, t, n, i) {
      this.item = e, this.locations = t, this.model = n, this.parent = i;
    }
    static compare(e, t) {
      let n = k5(e.item.uri.toString(), t.item.uri.toString());
      return n === 0 && (n = _t.compareRangesUsingStarts(e.item.range, t.item.range)), n;
    }
  },
  zMk = class {
    constructor(e) {
      this.getDirection = e;
    }
    hasChildren() {
      return !0;
    }
    async getChildren(e) {
      if (e instanceof fQo) return e.roots.map(i => new LAr(i, void 0, e, void 0));
      const {
        model: t,
        item: n
      } = e;
      return this.getDirection() === "outgoingCalls" ? (await t.resolveOutgoingCalls(n, ur.None)).map(i => new LAr(i.to, i.fromRanges.map(r => ({
        range: r,
        uri: n.uri
      })), t, e)) : (await t.resolveIncomingCalls(n, ur.None)).map(i => new LAr(i.from, i.fromRanges.map(r => ({
        range: r,
        uri: i.from.uri
      })), t, e));
    }
  },
  KMk = class {
    compare(e, t) {
      return LAr.compare(e, t);
    }
  },
  YMk = class {
    constructor(e) {
      this.getDirection = e;
    }
    getId(e) {
      let t = this.getDirection() + JSON.stringify(e.item.uri) + JSON.stringify(e.item.range);
      return e.parent && (t += this.getId(e.parent)), t;
    }
  },
  XMk = class {
    constructor(e, t) {
      this.icon = e, this.label = t;
    }
  },
  N5m = class Nng {
    constructor() {
      this.templateId = Nng.id;
    }
    renderTemplate(t) {
      t.classList.add("callhierarchy-element");
      const n = document.createElement("div");
      t.appendChild(n);
      const i = new oG(t, {
        supportHighlights: !0
      });
      return new XMk(n, i);
    }
    renderElement(t, n, i) {
      const {
          element: r,
          filterData: s
        } = t,
        o = r.item.tags?.includes(1);
      i.icon.className = "", i.icon.classList.add("inline", ...Ft.asClassNameArray(XCe.toIcon(r.item.kind))), i.label.setLabel(r.item.name, r.item.detail, {
        labelEscapeNewLines: !0,
        matches: LE(s),
        strikethrough: o
      });
    }
    disposeTemplate(t) {
      t.label.dispose();
    }
  };
N5m.id = "CallRenderer";
var O5m = N5m,
  ZMk = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      return O5m.id;
    }
  },
  QMk = class {
    constructor(e) {
      this.getDirection = e;
    }
    getWidgetAriaLabel() {
      return k(4910, null);
    }
    getAriaLabel(e) {
      return this.getDirection() === "outgoingCalls" ? k(4911, null, e.item.name) : k(4912, null, e.item.name);
    }
  };
ut(), rr(), I$(), Jt(), Ct(), $i(), E$(), jl(), we(), Ab(), us(), Vn(), Lr(), Tm(), GU(), ni(), dn(), mm();
var F5m = class {
    constructor(e, t) {
      this.ratio = e, this.height = t;
    }
    static store(e, t) {
      t.store("callHierarchyPeekLayout", JSON.stringify(e), 0, 1);
    }
    static retrieve(e) {
      const t = e.get("callHierarchyPeekLayout", 0, "{}"),
        n = {
          ratio: .7,
          height: 17
        };
      try {
        return {
          ...n,
          ...JSON.parse(t)
        };
      } catch {
        return n;
      }
    }
  },
  JMk = class extends qU {},
  olt = class extends KMe {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(e, {
        showFrame: !0,
        showArrow: !0,
        isResizeable: !0,
        isAccessible: !0
      }, u), this._where = t, this._direction = n, this._peekViewService = r, this._editorService = s, this._textModelService = o, this._storageService = a, this._menuService = c, this._contextKeyService = l, this._instantiationService = u, this._treeViewStates = new Map(), this._previewDisposable = new We(), this.create(), this._peekViewService.addExclusiveWidget(e, this), this._applyTheme(i.getColorTheme()), this._disposables.add(i.onDidColorThemeChange(this._applyTheme, this)), this._disposables.add(this._previewDisposable);
    }
    dispose() {
      F5m.store(this._layoutInfo, this._storageService), this._splitView.dispose(), this._tree.dispose(), this._editor.dispose(), super.dispose();
    }
    get direction() {
      return this._direction;
    }
    _applyTheme(e) {
      const t = e.getColor(f0e) || Ri.transparent;
      this.style({
        arrowColor: t,
        frameColor: t,
        headerBackgroundColor: e.getColor(DXe) || Ri.transparent,
        primaryHeadingColor: e.getColor(PXe),
        secondaryHeadingColor: e.getColor(LXe)
      });
    }
    _fillHead(e) {
      super._fillHead(e, !0);
      const t = this._menuService.createMenu(olt.TitleMenu, this._contextKeyService),
        n = () => {
          const i = HY(t.getActions());
          this._actionbarWidget.clear(), this._actionbarWidget.push(i, {
            label: !1,
            icon: !0
          });
        };
      this._disposables.add(t), this._disposables.add(t.onDidChange(n)), n();
    }
    _fillBody(e) {
      this._layoutInfo = F5m.retrieve(this._storageService), this._dim = new Pc(0, 0), this._parent = e, e.classList.add("call-hierarchy");
      const t = document.createElement("div");
      t.classList.add("message"), e.appendChild(t), this._message = t, this._message.tabIndex = 0;
      const n = document.createElement("div");
      n.classList.add("results"), e.appendChild(n), this._splitView = new $V(n, {
        orientation: Ap.HORIZONTAL
      });
      const i = document.createElement("div");
      i.classList.add("editor"), n.appendChild(i);
      const r = {
        scrollBeyondLastLine: !1,
        scrollbar: {
          verticalScrollbarSize: 14,
          horizontal: "auto",
          useShadows: !0,
          verticalHasArrows: !1,
          horizontalHasArrows: !1,
          alwaysConsumeMouseWheel: !1
        },
        overviewRulerLanes: 2,
        fixedOverflowWidgets: !0,
        minimap: {
          enabled: !1
        }
      };
      this._editor = this._instantiationService.createInstance(M6, i, r, {}, this.editor);
      const s = document.createElement("div");
      s.classList.add("tree"), n.appendChild(s);
      const o = {
        sorter: new KMk(),
        accessibilityProvider: new QMk(() => this._direction),
        identityProvider: new YMk(() => this._direction),
        expandOnlyOnTwistieClick: !0,
        overrideStyles: {
          listBackground: gkn
        }
      };
      this._tree = this._instantiationService.createInstance(JMk, "CallHierarchyPeek", s, new ZMk(), [this._instantiationService.createInstance(O5m)], this._instantiationService.createInstance(zMk, () => this._direction), o), this._splitView.addView({
        onDidChange: It.None,
        element: i,
        minimumSize: 200,
        maximumSize: Number.MAX_VALUE,
        layout: a => {
          this._dim.height && this._editor.layout({
            height: this._dim.height,
            width: a
          });
        }
      }, _R.Distribute), this._splitView.addView({
        onDidChange: It.None,
        element: s,
        minimumSize: 100,
        maximumSize: Number.MAX_VALUE,
        layout: a => {
          this._dim.height && this._tree.layout(this._dim.height, a);
        }
      }, _R.Distribute), this._disposables.add(this._splitView.onDidSashChange(() => {
        this._dim.width && (this._layoutInfo.ratio = this._splitView.getViewSize(0) / this._dim.width);
      })), this._disposables.add(this._tree.onDidChangeFocus(this._updatePreview, this)), this._disposables.add(this._editor.onMouseDown(a => {
        const {
          event: c,
          target: l
        } = a;
        if (c.detail !== 2) return;
        const [u] = this._tree.getFocus();
        u && (this.dispose(), this._editorService.openEditor({
          resource: u.item.uri,
          options: {
            selection: l.range
          }
        }));
      })), this._disposables.add(this._tree.onMouseDblClick(a => {
        a.target !== k6e.Twistie && a.element && (this.dispose(), this._editorService.openEditor({
          resource: a.element.item.uri,
          options: {
            selection: a.element.item.selectionRange,
            pinned: !0
          }
        }));
      })), this._disposables.add(this._tree.onDidChangeSelection(a => {
        const [c] = a.elements;
        c && CV(a.browserEvent) && (this.dispose(), this._editorService.openEditor({
          resource: c.item.uri,
          options: {
            selection: c.item.selectionRange,
            pinned: !0
          }
        }));
      }));
    }
    async _updatePreview() {
      const [e] = this._tree.getFocus();
      if (!e) return;
      this._previewDisposable.clear();
      const t = Kmt(this._previewDisposable),
        n = {
          description: "call-hierarchy-decoration",
          stickiness: 1,
          className: "call-decoration",
          overviewRuler: {
            color: jS(Qhs),
            position: ME.Center
          }
        };
      let i;
      this._direction === "outgoingCalls" ? i = e.parent ? e.parent.item.uri : e.model.root.uri : i = e.item.uri;
      const r = await this._textModelService.createModelReference(i);
      if (t.isCancellationRequested) {
        r.dispose();
        return;
      }
      this._editor.setModel(r.object.textEditorModel);
      const s = [];
      let o,
        a = e.locations;
      a || (a = [{
        uri: e.item.uri,
        range: e.item.selectionRange
      }]);
      for (const l of a) l.uri.toString() === i.toString() && (s.push({
        range: l.range,
        options: n
      }), o = o ? _t.plusRange(l.range, o) : l.range);
      if (o) {
        this._editor.revealRangeInCenter(o, 1);
        const l = this._editor.createDecorationsCollection(s);
        this._previewDisposable.add(en(() => l.clear()));
      }
      this._previewDisposable.add(r);
      const c = this._direction === "outgoingCalls" ? k(4905, null, e.model.root.name) : k(4906, null, e.model.root.name);
      this.setTitle(c);
    }
    showLoading() {
      this._parent.dataset.state = "loading", this.setTitle(k(4907, null)), this._show();
    }
    showMessage(e) {
      this._parent.dataset.state = "message", this.setTitle(""), this.setMetaTitle(""), this._message.innerText = e, this._show(), this._message.focus();
    }
    async showModel(e) {
      this._show();
      const t = this._treeViewStates.get(this._direction);
      await this._tree.setInput(e, t);
      const n = this._tree.getNode(e).children[0];
      await this._tree.expand(n.element), n.children.length === 0 ? this.showMessage(this._direction === "outgoingCalls" ? k(4908, null, e.root.name) : k(4909, null, e.root.name)) : (this._parent.dataset.state = "data", (!t || this._tree.getFocus().length === 0) && this._tree.setFocus([n.children[0].element]), this._tree.domFocus(), this._updatePreview());
    }
    getModel() {
      return this._tree.getInput();
    }
    getFocused() {
      return this._tree.getFocus()[0];
    }
    async updateDirection(e) {
      const t = this._tree.getInput();
      t && e !== this._direction && (this._treeViewStates.set(this._direction, this._tree.getViewState()), this._direction = e, await this.showModel(t));
    }
    _show() {
      this._isShowing || (this.editor.revealLineInCenterIfOutsideViewport(this._where.lineNumber, 0), super.show(_t.fromPositions(this._where), this._layoutInfo.height));
    }
    _onWidth(e) {
      this._dim && this._doLayoutBody(this._dim.height, e);
    }
    _doLayoutBody(e, t) {
      (this._dim.height !== e || this._dim.width !== t) && (super._doLayoutBody(e, t), this._dim = new Pc(t, e), this._layoutInfo.height = this._viewZone ? this._viewZone.heightInLines : this._layoutInfo.height, this._splitView.layout(t), this._splitView.resizeView(0, t * this._layoutInfo.ratio));
    }
  };
olt.TitleMenu = new Le("callhierarchy/title"), olt = re([C(3, Gr), C(4, l9t), C(5, hn), C(6, wc), C(7, _n), C(8, hu), C(9, Tn), C(10, wt)], olt), Ct(), Cc(), dn(), we(), Hr(), wd(), UU(), Vn(), kd(), rr(), ni(), Si(), hh(), ii();
var OPa = new Mt("editorHasCallHierarchyProvider", !1, k(4893, null)),
  mJn = new Mt("callHierarchyVisible", !1, k(4894, null)),
  gJn = new Mt("callHierarchyDirection", void 0, {
    type: "string",
    description: k(4895, null)
  });
function eDk(e) {
  return e === "outgoingCalls" || e === "incomingCalls" ? e : "incomingCalls";
}
var hie = class {
  constructor(e, t, n, i, r) {
    this._editor = e, this._contextKeyService = t, this._storageService = n, this._editorService = i, this._instantiationService = r, this._dispoables = new We(), this._sessionDisposables = new We(), this._ctxIsVisible = mJn.bindTo(this._contextKeyService), this._ctxHasProvider = OPa.bindTo(this._contextKeyService), this._ctxDirection = gJn.bindTo(this._contextKeyService), this._dispoables.add(It.any(e.onDidChangeModel, e.onDidChangeModelLanguage, DWn.onDidChange)(() => {
      this._ctxHasProvider.set(e.hasModel() && DWn.has(e.getModel()));
    })), this._dispoables.add(this._sessionDisposables);
  }
  static get(e) {
    return e.getContribution(hie.Id);
  }
  dispose() {
    this._ctxHasProvider.reset(), this._ctxIsVisible.reset(), this._dispoables.dispose();
  }
  async startCallHierarchyFromEditor() {
    if (this._sessionDisposables.clear(), !this._editor.hasModel()) return;
    const e = this._editor.getModel(),
      t = this._editor.getPosition();
    if (!DWn.has(e)) return;
    const n = new So(),
      i = fQo.create(e, t, n.token),
      r = eDk(this._storageService.get(hie._StorageDirection, 0, "incomingCalls"));
    this._showCallHierarchyWidget(t, r, i, n);
  }
  async startCallHierarchyFromCallHierarchy() {
    if (!this._widget) return;
    const e = this._widget.getModel(),
      t = this._widget.getFocused();
    if (!t || !e) return;
    const n = await this._editorService.openCodeEditor({
      resource: t.item.uri
    }, this._editor);
    if (!n) return;
    const i = e.fork(t.item);
    this._sessionDisposables.clear(), hie.get(n)?._showCallHierarchyWidget(_t.lift(i.root.selectionRange).getStartPosition(), this._widget.direction, Promise.resolve(i), new So());
  }
  _showCallHierarchyWidget(e, t, n, i) {
    this._ctxIsVisible.set(!0), this._ctxDirection.set(t), It.any(this._editor.onDidChangeModel, this._editor.onDidChangeModelLanguage)(this.endCallHierarchy, this, this._sessionDisposables), this._widget = this._instantiationService.createInstance(olt, this._editor, e, t), this._widget.showLoading(), this._sessionDisposables.add(this._widget.onDidClose(() => {
      this.endCallHierarchy(), this._storageService.store(hie._StorageDirection, this._widget.direction, 0, 0);
    })), this._sessionDisposables.add({
      dispose() {
        i.dispose(!0);
      }
    }), this._sessionDisposables.add(this._widget), n.then(r => {
      if (i.token.isCancellationRequested) {
        r?.dispose();
        return;
      }
      r ? (this._sessionDisposables.add(r), this._widget.showModel(r)) : this._widget.showMessage(k(4896, null));
    }).catch(r => {
      if (Ia(r)) {
        this.endCallHierarchy();
        return;
      }
      this._widget.showMessage(k(4897, null));
    });
  }
  showOutgoingCalls() {
    this._widget?.updateDirection("outgoingCalls"), this._ctxDirection.set("outgoingCalls");
  }
  showIncomingCalls() {
    this._widget?.updateDirection("incomingCalls"), this._ctxDirection.set("incomingCalls");
  }
  endCallHierarchy() {
    this._sessionDisposables.clear(), this._ctxIsVisible.set(!1), this._editor.focus();
  }
};
hie.Id = "callHierarchy", hie._StorageDirection = "callHierarchy/defaultDirection", hie = re([C(1, Tn), C(2, _n), C(3, ic), C(4, wt)], hie), vp(hie.Id, hie, 0), Ye(class extends bx {
  constructor() {
    super({
      id: "editor.showCallHierarchy",
      title: De(4901, "Peek Call Hierarchy"),
      menu: {
        id: Le.EditorContextPeek,
        group: "navigation",
        order: 1e3,
        when: he.and(OPa, rF.notInPeekEditor, mn.isInEmbeddedEditor.toNegated())
      },
      keybinding: {
        when: mn.editorTextFocus,
        weight: 200,
        primary: Me.Shift + Me.Alt + ve.KeyH
      },
      precondition: he.and(OPa, rF.notInPeekEditor),
      f1: !0
    });
  }
  async runEditorCommand(t, n) {
    return hie.get(n)?.startCallHierarchyFromEditor();
  }
}), Ye(class extends bx {
  constructor() {
    super({
      id: "editor.showIncomingCalls",
      title: De(4902, "Show Incoming Calls"),
      icon: Fi("callhierarchy-incoming", Oe.callIncoming, k(4898, null)),
      precondition: he.and(mJn, gJn.isEqualTo("outgoingCalls")),
      keybinding: {
        weight: 200,
        primary: Me.Shift + Me.Alt + ve.KeyH
      },
      menu: {
        id: olt.TitleMenu,
        when: gJn.isEqualTo("outgoingCalls"),
        order: 1
      }
    });
  }
  runEditorCommand(e, t) {
    return hie.get(t)?.showIncomingCalls();
  }
}), Ye(class extends bx {
  constructor() {
    super({
      id: "editor.showOutgoingCalls",
      title: De(4903, "Show Outgoing Calls"),
      icon: Fi("callhierarchy-outgoing", Oe.callOutgoing, k(4899, null)),
      precondition: he.and(mJn, gJn.isEqualTo("incomingCalls")),
      keybinding: {
        weight: 200,
        primary: Me.Shift + Me.Alt + ve.KeyH
      },
      menu: {
        id: olt.TitleMenu,
        when: gJn.isEqualTo("incomingCalls"),
        order: 1
      }
    });
  }
  runEditorCommand(e, t) {
    return hie.get(t)?.showOutgoingCalls();
  }
}), Ye(class extends bx {
  constructor() {
    super({
      id: "editor.refocusCallHierarchy",
      title: De(4904, "Refocus Call Hierarchy"),
      precondition: mJn,
      keybinding: {
        weight: 200,
        primary: Me.Shift + ve.Enter
      }
    });
  }
  async runEditorCommand(e, t) {
    return hie.get(t)?.startCallHierarchyFromCallHierarchy();
  }
}), Ye(class extends bx {
  constructor() {
    super({
      id: "editor.closeCallHierarchy",
      title: k(4900, null),
      icon: Oe.close,
      precondition: mJn,
      keybinding: {
        weight: 210,
        primary: ve.Escape,
        when: he.not("config.editor.stablePeek")
      },
      menu: {
        id: olt.TitleMenu,
        order: 1e3
      }
    });
  }
  runEditorCommand(e, t) {
    return hie.get(t)?.endCallHierarchy();
  }
}), I(), Lr(), Si(), ii(), Ct(), Hr(), we(), Cc(), kd(), rr(), UU(), ut(), ni(), dn(), nt(), Vn(), I(), Jt(), I$(), GU(), Lr(), Tm(), Ct(), we(), E$(), rr(), Ab(), jl(), UU(), ut(), mm(), ni(), dn(), nt(), Em(), Vn(), us(), I(), Lr(), Ky(), Cse(), Vp(), Ls(), rr(), ut(), Ar();
var NAr = class {
    constructor(e, t, n) {
      this.item = e, this.model = t, this.parent = n;
    }
    static compare(e, t) {
      let n = k5(e.item.uri.toString(), t.item.uri.toString());
      return n === 0 && (n = _t.compareRangesUsingStarts(e.item.range, t.item.range)), n;
    }
  },
  tDk = class {
    constructor(e) {
      this.getDirection = e;
    }
    hasChildren() {
      return !0;
    }
    async getChildren(e) {
      if (e instanceof vQo) return e.roots.map(i => new NAr(i, e, void 0));
      const {
        model: t,
        item: n
      } = e;
      return this.getDirection() === "supertypes" ? (await t.provideSupertypes(n, ur.None)).map(i => new NAr(i, t, e)) : (await t.provideSubtypes(n, ur.None)).map(i => new NAr(i, t, e));
    }
  },
  nDk = class {
    compare(e, t) {
      return NAr.compare(e, t);
    }
  },
  iDk = class {
    constructor(e) {
      this.getDirection = e;
    }
    getId(e) {
      let t = this.getDirection() + JSON.stringify(e.item.uri) + JSON.stringify(e.item.range);
      return e.parent && (t += this.getId(e.parent)), t;
    }
  },
  rDk = class {
    constructor(e, t) {
      this.icon = e, this.label = t;
    }
  },
  B5m = class Ong {
    constructor() {
      this.templateId = Ong.id;
    }
    renderTemplate(t) {
      t.classList.add("typehierarchy-element");
      const n = document.createElement("div");
      t.appendChild(n);
      const i = new oG(t, {
        supportHighlights: !0
      });
      return new rDk(n, i);
    }
    renderElement(t, n, i) {
      const {
          element: r,
          filterData: s
        } = t,
        o = r.item.tags?.includes(1);
      i.icon.classList.add("inline", ...Ft.asClassNameArray(XCe.toIcon(r.item.kind))), i.label.setLabel(r.item.name, r.item.detail, {
        labelEscapeNewLines: !0,
        matches: LE(s),
        strikethrough: o
      });
    }
    disposeTemplate(t) {
      t.label.dispose();
    }
  };
B5m.id = "TypeRenderer";
var U5m = B5m,
  sDk = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      return U5m.id;
    }
  },
  oDk = class {
    constructor(e) {
      this.getDirection = e;
    }
    getWidgetAriaLabel() {
      return k(11403, null);
    }
    getAriaLabel(e) {
      return this.getDirection() === "supertypes" ? k(11404, null, e.item.name) : k(11405, null, e.item.name);
    }
  };
$i();