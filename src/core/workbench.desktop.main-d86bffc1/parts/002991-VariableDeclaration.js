var Fbk = class {
  constructor(e, t, n, i = !1) {
    if (this.location = t, this.parent = n, this.ignoreCase = i, t[t.length - 1] === "\\") throw Error("Unexpected path format, do not use trailing backslashes");
    t[t.length - 1] !== "/" && (t += "/"), this.isPathIgnored = this.parseIgnoreFile(e, this.location, this.parent);
  }
  updateContents(e) {
    this.isPathIgnored = this.parseIgnoreFile(e, this.location, this.parent);
  }
  isPathIncludedInTraversal(e, t) {
    if (e[0] !== "/" || e[e.length - 1] === "/") throw Error("Unexpected path format, expectred to begin with slash and end without. got:" + e);
    return !this.isPathIgnored(e, t);
  }
  isArbitraryPathIgnored(e, t) {
    if (e[0] !== "/" || e[e.length - 1] === "/") throw Error("Unexpected path format, expectred to begin with slash and end without. got:" + e);
    const n = e.split("/").filter(s => s);
    let i = !1,
      r = "";
    for (let s = 0; s < n.length; s++) {
      const o = s === n.length - 1,
        a = n[s];
      if (r = r + "/" + a, !this.isPathIncludedInTraversal(r, o ? t : !0)) {
        i = !0;
        break;
      }
    }
    return i;
  }
  gitignoreLinesToExpression(e, t, n) {
    const i = e.map(s => this.gitignoreLineToGlob(s, t)),
      r = Object.create(null);
    for (const s of i) r[s] = !0;
    return $oe(r, {
      trimForExclusions: n,
      ignoreCase: this.ignoreCase
    });
  }
  parseIgnoreFile(e, t, n) {
    const i = e.split(`
`).map(f => f.trim()).filter(f => f && f[0] !== "#"),
      r = i.filter(f => !f.endsWith("/")),
      s = r.filter(f => !f.includes("!")),
      o = this.gitignoreLinesToExpression(s, t, !0),
      a = r.filter(f => f.includes("!")).map(f => f.replace(/!/g, "")),
      c = this.gitignoreLinesToExpression(a, t, !1),
      l = i.filter(f => !f.includes("!")),
      u = this.gitignoreLinesToExpression(l, t, !0),
      h = i.filter(f => f.includes("!")).map(f => f.replace(/!/g, "")),
      p = this.gitignoreLinesToExpression(h, t, !1);
    return (f, v) => {
      if (!(this.ignoreCase ? WKe(f, t) : f.startsWith(t))) return !1;
      const b = v && p(f);
      if (v && u(f) && !b) return !0;
      const y = c(f);
      return o(f) && !y ? !0 : b || y ? !1 : n ? n.isPathIgnored(f, v) : !1;
    };
  }
  gitignoreLineToGlob(e, t) {
    const n = e.indexOf("/");
    return n === -1 || n === e.length - 1 ? e = "**/" + e : (n === 0 ? t.slice(-1) === "/" && (e = e.slice(1)) : t.slice(-1) !== "/" && (e = "/" + e), e = t + e), e;
  }
};
lc(), gee(), rf(), gn(), aE(), ro(), I(), Ct(), we(), pr();
var Bbk = class extends Ee {
    constructor() {
      super(...arguments), this._onDidRegisterDescriptor = this._register(new be()), this.onDidRegisterDescriptor = this._onDidRegisterDescriptor.event, this.descriptors = [];
    }
    register(e) {
      this.descriptors.push(e), this._onDidRegisterDescriptor.fire(e);
    }
    create(e, t, n) {
      return this.descriptors.map(i => {
        const r = i.create(e, t);
        return n.add(r), r;
      });
    }
  },
  sEa = new Bbk();
yn.add("workbench.registry.explorer.fileContributions", sEa), pT(), Bue(), ii(), dn(), QMe(), oc(), HP();
var CLm = class tng {
  getHeight(t) {
    return tng.ITEM_HEIGHT;
  }
  getTemplateId(t) {
    return krn.ID;
  }
};
CLm.ITEM_HEIGHT = 22;
var TLm = CLm,
  oEa = new be(),
  aEa = class {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      this.fileFilter = e, this.findProvider = t, this.progressService = n, this.configService = i, this.notificationService = r, this.layoutService = s, this.fileService = o, this.explorerService = a, this.contextService = c, this.filesConfigService = l;
    }
    getParent(e) {
      if (e.parent) return e.parent;
      throw new Error("getParent only supported for cached parents");
    }
    hasChildren(e) {
      return Array.isArray(e) || e.hasChildren(t => this.fileFilter.filter(t, bR.Visible));
    }
    getChildren(e) {
      if (Array.isArray(e)) return e;
      if (this.findProvider.isShowingFilterResults()) return Array.from(e.children.values());
      const t = e.error,
        n = this.explorerService.sortOrderConfiguration.sortOrder,
        i = e.fetchChildren(n);
      if (Array.isArray(i)) return i;
      const r = i.then(s => (e instanceof a7 && e.isRoot && !e.error && t && this.contextService.getWorkbenchState() !== 2 && oEa.fire(e.resource), s), s => {
        if (e instanceof a7 && e.isRoot) {
          if (this.contextService.getWorkbenchState() === 2) {
            const o = new a7(e.resource, this.fileService, this.configService, this.filesConfigService, void 0, void 0, !1);
            return o.error = s, [o];
          } else oEa.fire(e.resource);
        } else this.notificationService.error(s);
        return [];
      });
      return this.progressService.withProgress({
        location: 1,
        delay: this.layoutService.isRestored() ? 800 : 1500
      }, s => r), r;
    }
  };
aEa = re([C(2, Om), C(3, qt), C(4, pi), C(5, Vc), C(6, Mi), C(7, tk), C(8, ei), C(9, Zw)], aEa);
var ELm = class extends a7 {
    constructor(e, t, n, i, r, s) {
      super(e, t, n, i, r, s);
    }
  },
  Ubk = class {
    constructor() {
      this._tree = new Map(), this._highlightedItems = new Map();
    }
    get highlightedItems() {
      return Array.from(this._highlightedItems.values());
    }
    get(e) {
      const t = this.find(e);
      if (t === void 0) return 0;
      const {
        treeLayer: n,
        relPath: i
      } = t;
      return this._highlightedItems.set(i, e), n.childMatches;
    }
    find(e) {
      const t = this._tree.get(e.root.name);
      if (t === void 0) return;
      const n = VO(e.root.resource, e.resource);
      if (n === void 0 || n.startsWith("..")) throw new Error("Resource is not a child of the root");
      if (n === "") return {
        treeLayer: t,
        relPath: n
      };
      let i = t;
      for (const r of n.split("/")) {
        if (!i.stats[r]) return;
        i = i.stats[r];
      }
      return {
        treeLayer: i,
        relPath: n
      };
    }
    add(e, t) {
      const n = VO(t.resource, e);
      if (n === void 0 || n.startsWith("..")) throw new Error("Resource is not a child of the root");
      let i = this._tree.get(t.name);
      i || (i = {
        childMatches: 0,
        stats: {},
        isMatch: !1
      }, this._tree.set(t.name, i)), i.childMatches++;
      let r = i;
      for (const s of n.split("/")) r.stats[s] || (r.stats[s] = {
        childMatches: 0,
        stats: {},
        isMatch: !1
      }), r = r.stats[s], r.childMatches++;
      r.childMatches--, r.isMatch = !0;
    }
    isMatch(e) {
      const t = this.find(e);
      if (t === void 0) return !1;
      const {
        treeLayer: n
      } = t;
      return n.isMatch;
    }
    clear() {
      this._tree.clear();
    }
  },
  cEa = class {
    constructor(e, t, n, i, r, s, o, a, c) {
      this.filesFilter = e, this.treeProvider = t, this.searchService = n, this.fileService = i, this.configurationService = r, this.filesConfigService = s, this.progressService = o, this.explorerService = a, this.sessionId = 0, this.phantomParents = new Set(), this.findHighlightTree = new Ubk(), this.explorerFindActiveContextKey = d4o.bindTo(c);
    }
    get highlightTree() {
      return this.findHighlightTree;
    }
    isShowingFilterResults() {
      return !!this.filterSessionStartState;
    }
    isVisible(e) {
      return !this.filterSessionStartState || this.explorerService.isEditable(e) ? !0 : this.filterSessionStartState.rootsWithProviders.has(e.root) ? e.isMarkedAsFiltered() : !0;
    }
    startSession() {
      this.sessionId++;
    }
    async endSession() {
      this.filterSessionStartState && (await this.endFilterSession()), this.highlightSessionStartState && this.endHighlightSession();
    }
    async find(e, t, n) {
      const i = this.doFind(e, t, n);
      return await this.progressService.withProgress({
        location: 1,
        delay: 750
      }, r => i);
    }
    async doFind(e, t, n) {
      return t.findMode === D6.Highlight ? (this.filterSessionStartState && (await this.endFilterSession()), this.highlightSessionStartState || this.startHighlightSession(), await this.doHighlightFind(e, t.matchType, n)) : (this.highlightSessionStartState && this.endHighlightSession(), this.filterSessionStartState || this.startFilterSession(), await this.doFilterFind(e, t.matchType, n));
    }
    startFilterSession() {
      const e = this.treeProvider(),
        t = e.getInput();
      if (!t) return;
      const n = this.explorerService.roots.filter(i => this.searchSupportsScheme(i.resource.scheme));
      this.filterSessionStartState = {
        viewState: e.getViewState(),
        input: t,
        rootsWithProviders: new Set(n)
      }, this.explorerFindActiveContextKey.set(!0);
    }
    async doFilterFind(e, t, n) {
      if (!this.filterSessionStartState) throw new Error("ExplorerFindProvider: no session state");
      const i = Array.from(this.filterSessionStartState.rootsWithProviders),
        r = await this.getSearchResults(e, i, t, n);
      if (n.isCancellationRequested) return;
      this.clearPhantomElements();
      for (const {
        explorerRoot: a,
        files: c,
        directories: l
      } of r) this.addWorkspaceFilterResults(a, c, l);
      await this.treeProvider().setInput(this.filterSessionStartState.input);
      const o = r.some(({
        hitMaxResults: a
      }) => a);
      return {
        isMatch: a => a.isMarkedAsFiltered(),
        matchCount: r.reduce((a, {
          files: c,
          directories: l
        }) => a + c.length + l.length, 0),
        warningMessage: o ? k(7297, null) : void 0
      };
    }
    addWorkspaceFilterResults(e, t, n) {
      const i = [...t.map(r => ({
        resource: r,
        isDirectory: !1
      })), ...n.map(r => ({
        resource: r,
        isDirectory: !0
      }))];
      for (const {
        resource: r,
        isDirectory: s
      } of i) {
        const o = e.find(r);
        if (o && o.root === e) {
          o.markItemAndParentsAsFiltered();
          continue;
        }
        const a = this.createPhantomItems(r, e, s);
        if (a.length === 0) throw new Error("Phantom item was not created even though it is not in the model");
        const c = a[0].parent;
        c instanceof ELm || this.phantomParents.add(c), a[a.length - 1].markItemAndParentsAsFiltered();
      }
    }
    createPhantomItems(e, t, n) {
      const i = VO(t.resource, e);
      if (!i) throw new Error("Resource is not a child of the root");
      const r = [];
      let s = t,
        o = t.resource;
      const a = i.split("/");
      for (const c of a) {
        o = o.with({
          path: `${o.path}/${c}`
        });
        let l = s.getChild(c);
        if (!l) {
          const u = a[a.length - 1] === c ? n : !0;
          l = new ELm(o, this.fileService, this.configurationService, this.filesConfigService, s, u), s.addChild(l), r.push(l);
        }
        s = l;
      }
      return r;
    }
    async endFilterSession() {
      if (this.clearPhantomElements(), this.explorerFindActiveContextKey.set(!1), !this.filterSessionStartState) throw new Error("ExplorerFindProvider: no session state to restore");
      await this.treeProvider().setInput(this.filterSessionStartState.input, this.filterSessionStartState.viewState), this.filterSessionStartState = void 0, this.explorerService.refresh();
    }
    clearPhantomElements() {
      for (const e of this.phantomParents) e.forgetChildren();
      this.phantomParents.clear(), this.explorerService.roots.forEach(e => e.unmarkItemAndChildren());
    }
    startHighlightSession() {
      const e = this.explorerService.roots.filter(t => this.searchSupportsScheme(t.resource.scheme));
      this.highlightSessionStartState = {
        rootsWithProviders: new Set(e)
      };
    }
    async doHighlightFind(e, t, n) {
      if (!this.highlightSessionStartState) throw new Error("ExplorerFindProvider: no highlight session state");
      const i = Array.from(this.highlightSessionStartState.rootsWithProviders),
        r = await this.getSearchResults(e, i, t, n);
      if (n.isCancellationRequested) return;
      this.clearHighlights();
      for (const {
        explorerRoot: o,
        files: a,
        directories: c
      } of r) this.addWorkspaceHighlightResults(o, a.concat(c));
      const s = r.some(({
        hitMaxResults: o
      }) => o);
      return {
        isMatch: o => this.findHighlightTree.isMatch(o) || this.findHighlightTree.get(o) > 0 && this.treeProvider().isCollapsed(o),
        matchCount: r.reduce((o, {
          files: a,
          directories: c
        }) => o + a.length + c.length, 0),
        warningMessage: s ? k(7298, null) : void 0
      };
    }
    addWorkspaceHighlightResults(e, t) {
      const n = new Set(),
        i = s => {
          for (; s;) n.add(s), s = s.parent;
        };
      for (const s of t) {
        const o = e.find(s);
        if (o && o.root === e) {
          this.findHighlightTree.add(s, e), i(o.parent);
          continue;
        }
        const a = Hbk(s, e);
        a && (this.findHighlightTree.add(s, e), i(a.parent));
      }
      const r = this.treeProvider();
      for (const s of n) r.hasNode(s) && r.rerender(s);
    }
    endHighlightSession() {
      this.highlightSessionStartState = void 0, this.clearHighlights();
    }
    clearHighlights() {
      const e = this.treeProvider();
      for (const t of this.findHighlightTree.highlightedItems) e.hasNode(t) && e.rerender(t);
      this.findHighlightTree.clear();
    }
    searchSupportsScheme(e) {
      return e !== ft.file && e !== ft.vscodeRemote ? !1 : this.searchService.schemeHasFileSearchProvider(e);
    }
    async getSearchResults(e, t, n, i) {
      const r = e.toLowerCase(),
        s = n === OXe.Fuzzy;
      return await Promise.all(t.map((o, a) => this.searchInWorkspace(r, o, a, s, i)));
    }
    async searchInWorkspace(e, t, n, i, r) {
      const s = jbk(i ? Wbk(e) : Gbk(e)),
        o = Jer(this.configurationService.getValue({
          resource: t.resource
        })) || {},
        a = {
          folderQueries: [{
            folder: t.resource,
            disregardIgnoreFiles: !this.configurationService.getValue("explorer.excludeGitIgnore")
          }],
          type: 1,
          shouldGlobMatchFilePattern: !0,
          cacheKey: `explorerfindprovider:${t.name}:${n}:${this.sessionId}`,
          excludePattern: o
        };
      let c, l;
      try {
        [c, l] = await Promise.all([this.searchService.fileSearch({
          ...a,
          filePattern: `**/${s}`,
          maxResults: 512
        }, r), this.searchService.fileSearch({
          ...a,
          filePattern: `**/${s}/**`
        }, r)]);
      } catch (f) {
        if (!Ia(f)) throw f;
      }
      if (!c || !l || r.isCancellationRequested) return {
        explorerRoot: t,
        files: [],
        directories: [],
        hitMaxResults: !1
      };
      const u = c.results.map(f => f.resource),
        h = $bk(l.results.map(f => f.resource), t, s),
        p = u.filter(f => !this.filesFilter.isIgnored(f, t.resource, !1)),
        g = h.filter(f => !this.filesFilter.isIgnored(f, t.resource, !0));
      return {
        explorerRoot: t,
        files: p,
        directories: g,
        hitMaxResults: !!c.limitHit || !!l.limitHit
      };
    }
  };
cEa = re([C(2, AZ), C(3, Mi), C(4, qt), C(5, Zw), C(6, Om), C(7, tk), C(8, Tn)], cEa);
function $bk(e, t, n) {
  const i = new UO();
  for (const s of e) {
    const o = VO(t.resource, s);
    if (!o) throw new Error("Resource is not a child of the root");
    let a = t.resource;
    const c = o.split("/").slice(0, -1);
    for (const l of c) a = a.with({
      path: `${a.path}/${l}`
    }), i.add(a);
  }
  const r = [];
  for (const s of i) {
    const o = s.path.split("/"),
      a = o[o.length - 1];
    !a || !EF(n, a) || r.push(s);
  }
  return r;
}
function Hbk(e, t) {
  const n = VO(t.resource, e);
  if (!n) throw new Error("Resource is not a child of the root");
  let i = t,
    r = t.resource;
  const s = n.split("/");
  for (const o of s) {
    r = r.with({
      path: `${r.path}/${o}`
    });
    const a = i.getChild(o);
    if (!a) return i;
    i = a;
  }
}
function Wbk(e) {
  return e ? "*" + e.split("").join("*") + "*" : "*";
}
function Gbk(e) {
  return e ? "*" + e + "*" : "*";
}
function jbk(e) {
  let t = "";
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    /[a-zA-Z]/.test(i) ? t += `[${i.toLowerCase()}${i.toUpperCase()}]` : t += i;
  }
  return t;
}
var lEa = class {
  constructor(e, t, n, i, r) {
    this.id = e, this.items = t, this.depth = i, this.collapsed = r, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._index = t.length - 1, this.updateLabels(n), this._updateLabelDisposable = n.label.onDidRender(() => this.updateLabels(n));
  }
  get index() {
    return this._index;
  }
  get count() {
    return this.items.length;
  }
  get current() {
    return this.items[this._index];
  }
  get currentId() {
    return `${this.id}_${this.index}`;
  }
  get labels() {
    return this._labels;
  }
  updateLabels(e) {
    this._labels = Array.from(e.container.querySelectorAll(".label-name"));
    let t = "";
    for (let n = 0; n < this.labels.length; n++) {
      const i = t.length ? `${this.items[n].name}, compact, ${t}` : this.items[n].name;
      this.labels[n].setAttribute("aria-label", i), this.labels[n].setAttribute("aria-level", `${this.depth + n}`), t = t.length ? `${this.items[n].name} ${t}` : this.items[n].name;
    }
    this.updateCollapsed(this.collapsed), this._index < this.labels.length && this.labels[this._index].classList.add("active");
  }
  previous() {
    this._index <= 0 || this.setIndex(this._index - 1);
  }
  next() {
    this._index >= this.items.length - 1 || this.setIndex(this._index + 1);
  }
  first() {
    this._index !== 0 && this.setIndex(0);
  }
  last() {
    this._index !== this.items.length - 1 && this.setIndex(this.items.length - 1);
  }
  setIndex(e) {
    e < 0 || e >= this.items.length || (this.labels[this._index].classList.remove("active"), this._index = e, this.labels[this._index].classList.add("active"), this._onDidChange.fire());
  }
  updateCollapsed(e) {
    this.collapsed = e;
    for (let t = 0; t < this.labels.length; t++) this.labels[t].setAttribute("aria-expanded", e ? "false" : "true");
  }
  dispose() {
    this._onDidChange.dispose(), this._updateLabelDisposable.dispose();
  }
};
lEa.ID = 0;
var krn = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    this.labels = t, this.highlightTree = n, this.updateWidth = i, this.contextViewService = r, this.themeService = s, this.configurationService = o, this.explorerService = a, this.labelService = c, this.contextService = l, this.contextMenuService = u, this.instantiationService = h, this.compressedNavigationControllers = new Map(), this._onDidChangeActiveDescendant = new Hre(), this.onDidChangeActiveDescendant = this._onDidChangeActiveDescendant.event, this.config = this.configurationService.getValue();
    const p = () => {
      const g = this.configurationService.getValue("workbench.tree.indent"),
        f = Math.max(22 - g, 0);
      e.style.setProperty("--vscode-explorer-align-offset-margin-left", `${f}px`);
    };
    this.configListener = this.configurationService.onDidChangeConfiguration(g => {
      g.affectsConfiguration("explorer") && (this.config = this.configurationService.getValue()), g.affectsConfiguration("workbench.tree.indent") && p();
    }), p();
  }
  getWidgetAriaLabel() {
    return k(7299, null);
  }
  get templateId() {
    return krn.ID;
  }
  renderTemplate(e) {
    const t = new We(),
      n = t.add(this.labels.create(e, {
        supportHighlights: !0
      }));
    t.add(n.onDidRender(() => {
      E_(Ii(r.container), () => {
        try {
          r.currentContext && this.updateWidth(r.currentContext);
        } catch {}
      });
    }));
    const i = sEa.create(this.instantiationService, e, t);
    t.add(sEa.onDidRegisterDescriptor(s => {
      const o = s.create(this.instantiationService, e);
      i.push(t.add(o)), o.setResource(r.currentContext?.resource);
    }));
    const r = {
      templateDisposables: t,
      elementDisposables: t.add(new We()),
      label: n,
      container: e,
      contribs: i
    };
    return r;
  }
  renderElement(e, t, n) {
    const i = e.element;
    n.currentContext = i;
    const r = this.explorerService.getEditableData(i);
    n.label.element.classList.remove("compressed"), r ? (n.label.element.style.display = "none", n.contribs.forEach(s => s.setResource(void 0)), n.elementDisposables.add(this.renderInputBox(n.container, i, r))) : (n.label.element.style.display = "flex", this.renderStat(i, i.name, void 0, e.filterData, n));
  }
  renderCompressedElements(e, t, n, i) {
    const r = e.element.elements[e.element.elements.length - 1];
    n.currentContext = r;
    const s = e.element.elements.filter(a => this.explorerService.isEditable(a)),
      o = s.length === 0 ? void 0 : this.explorerService.getEditableData(s[0]);
    if (o) n.label.element.classList.remove("compressed"), n.label.element.style.display = "none", n.contribs.forEach(a => a.setResource(void 0)), n.elementDisposables.add(this.renderInputBox(n.container, s[0], o));else {
      n.label.element.classList.add("compressed"), n.label.element.style.display = "flex";
      const a = `compressed-explorer_${lEa.ID++}`,
        c = e.element.elements.map(p => p.name);
      let l = e.filterData;
      if (l && l.length > 2) {
        const p = c.join("/").length - c[c.length - 1].length;
        l = [l[0], l[1] + p, ...l.slice(2)];
      }
      this.renderStat(r, c, a, l, n);
      const u = new lEa(a, e.element.elements, n, e.depth, e.collapsed);
      n.elementDisposables.add(u);
      const h = this.compressedNavigationControllers.get(r) ?? [];
      this.compressedNavigationControllers.set(r, [...h, u]), n.elementDisposables.add(this._onDidChangeActiveDescendant.add(u.onDidChange)), n.elementDisposables.add(Yt(n.container, "mousedown", p => {
        const g = rxr(p.target);
        g && u.setIndex(g.index);
      })), n.elementDisposables.add(en(() => {
        const p = this.compressedNavigationControllers.get(r) ?? [],
          g = p.findIndex(f => f === u);
        if (g < 0) throw new Error("Disposing unknown navigation controller");
        p.length === 1 ? this.compressedNavigationControllers.delete(r) : p.splice(g, 1);
      }));
    }
  }
  renderStat(e, t, n, i, r) {
    r.label.element.style.display = "flex";
    const s = ["explorer-item"];
    this.explorerService.isCut(e) && s.push("cut");
    const o = this.themeService.getFileIconTheme();
    r.container.parentElement?.parentElement?.querySelector(".monaco-tl-twistie")?.classList.toggle("force-twistie", e.hasNests && o.hidesExplorerArrows);
    const c = o.hasFileIcons && (o.hidesExplorerArrows || !o.hasFolderIcons),
      l = e.nestedParent && c;
    r.contribs.forEach(h => h.setResource(e.resource)), r.label.setResource({
      resource: e.resource,
      name: t
    }, {
      fileKind: e.isRoot ? Mg.ROOT_FOLDER : e.isDirectory ? Mg.FOLDER : Mg.FILE,
      extraClasses: l ? [...s, "align-nest-icon-with-parent-icon"] : s,
      fileDecorations: this.config.explorer.decorations,
      matches: e.isDirectory ? [] : LE(i),
      separator: this.labelService.getSeparator(e.resource.scheme, e.resource.authority),
      domId: n
    });
    const u = e.isDirectory ? this.highlightTree.get(e) : 0;
    if (u > 0) {
      const h = new $ue(r.label.element.lastElementChild, {}, {
        ...kve,
        badgeBackground: Ps(tjc),
        badgeBorder: Ps(njc)
      });
      h.setCount(u), h.setTitleFormat(k(7300, null, u)), r.elementDisposables.add(h);
    }
    r.label.element.classList.toggle("highlight-badge", u > 0);
  }
  renderInputBox(e, t, n) {
    const i = this.labels.create(e),
      r = ["explorer-item", "explorer-item-edited"],
      s = t.isRoot ? Mg.ROOT_FOLDER : t.isDirectory ? Mg.FOLDER : Mg.FILE,
      o = this.themeService.getFileIconTheme(),
      a = o.hasFileIcons && (o.hidesExplorerArrows || !o.hasFolderIcons),
      c = t.nestedParent && a,
      l = {
        hidePath: !0,
        hideLabel: !0,
        fileKind: s,
        extraClasses: c ? [...r, "align-nest-icon-with-parent-icon"] : r
      },
      u = t.name ? fl(t.resource) : t.resource,
      h = t.name || "";
    i.setFile(Zr(u, h || " "), l), i.element.firstElementChild.style.display = "none";
    const p = new L5(i.element, this.contextViewService, {
        validationOptions: {
          validation: w => {
            const E = n.validationMessage(w);
            return !E || E.severity !== _i.Error ? null : {
              content: E.content,
              formatContent: !0,
              type: ZP.ERROR
            };
          }
        },
        ariaLabel: k(7301, null),
        inputBoxStyles: uN
      }),
      g = h.lastIndexOf(".");
    let f = "prefix";
    p.value = h, p.focus(), p.select({
      start: 0,
      end: g > 0 && !t.isDirectory ? g : h.length
    });
    const v = f6((w, E) => {
        i.element.style.display = "none";
        const x = p.value;
        Oo(y), i.element.remove(), E && n.onFinish(x, w);
      }),
      b = () => {
        if (p.isInputValid()) {
          const w = n.validationMessage(p.value);
          w ? p.showMessage({
            content: w.content,
            formatContent: !0,
            type: w.severity === _i.Info ? ZP.INFO : w.severity === _i.Warning ? ZP.WARNING : ZP.ERROR
          }) : p.hideMessage();
        }
      };
    b();
    const y = [p, p.onDidChange(w => {
      i.setFile(Zr(u, w || " "), l);
    }), Xp(p.inputElement, On.KEY_DOWN, w => {
      if (w.equals(ve.F2)) {
        const E = p.value.lastIndexOf(".");
        if (t.isDirectory || E === -1) return;
        f === "prefix" ? (f = "all", p.select({
          start: 0,
          end: p.value.length
        })) : f === "all" ? (f = "suffix", p.select({
          start: E + 1,
          end: p.value.length
        })) : (f = "prefix", p.select({
          start: 0,
          end: E
        }));
      } else w.equals(ve.Enter) ? p.validate() || v(!0, !0) : w.equals(ve.Escape) && v(!1, !0);
    }), Xp(p.inputElement, On.KEY_UP, w => {
      b();
    }), Yt(p.inputElement, On.BLUR, async () => {
      for (;;) {
        await $l(0);
        const w = p.inputElement.ownerDocument;
        if (!w.hasFocus()) break;
        if (yD(p.inputElement)) return;
        if (cu(w.activeElement) && OSi(w.activeElement, "context-view")) await It.toPromise(this.contextMenuService.onDidHideContextMenu);else break;
      }
      v(p.isInputValid(), !0);
    }), i];
    return en(() => {
      v(!1, !1);
    });
  }
  disposeElement(e, t, n) {
    n.currentContext = void 0, n.elementDisposables.clear();
  }
  disposeCompressedElements(e, t, n) {
    n.currentContext = void 0, n.elementDisposables.clear();
  }
  disposeTemplate(e) {
    e.templateDisposables.dispose();
  }
  getCompressedNavigationController(e) {
    return this.compressedNavigationControllers.get(e);
  }
  getAriaLabel(e) {
    return e.name;
  }
  getAriaLevel(e) {
    let t = 0,
      n = e.parent;
    for (; n;) n = n.parent, t++;
    return this.contextService.getWorkbenchState() === 3 && (t = t + 1), t;
  }
  getActiveDescendantId(e) {
    return this.compressedNavigationControllers.get(e)?.[0]?.currentId ?? void 0;
  }
  dispose() {
    this.configListener.dispose();
  }
};
krn.ID = "file", krn = re([C(4, Mv), C(5, Gr), C(6, qt), C(7, tk), C(8, pc), C(9, ei), C(10, Jo), C(11, wt)], krn);
var uEa = class {
  constructor(e, t, n, i, r, s) {
    this.contextService = e, this.configurationService = t, this.explorerService = n, this.editorService = i, this.uriIdentityService = r, this.fileService = s, this.hiddenExpressionPerRoot = new Map(), this.editorsAffectingFilter = new Set(), this._onDidChange = new be(), this.toDispose = new We(), this.ignoreFileResourcesPerRoot = new Map(), this.ignoreTreesPerRoot = new Map(), this.toDispose.add(this.contextService.onDidChangeWorkspaceFolders(() => this.updateConfiguration())), this.toDispose.add(this.configurationService.onDidChangeConfiguration(o => {
      (o.affectsConfiguration("files.exclude") || o.affectsConfiguration("explorer.excludeGitIgnore")) && this.updateConfiguration();
    })), this.toDispose.add(this.fileService.onDidFilesChange(o => {
      for (const [a, c] of this.ignoreFileResourcesPerRoot.entries()) c.forEach(async l => {
        o.contains(l, 0) && (await this.processIgnoreFile(a, l, !0)), o.contains(l, 2) && (this.ignoreTreesPerRoot.get(a)?.delete(fl(l)), c.delete(l), this._onDidChange.fire());
      });
    })), this.toDispose.add(this.editorService.onDidVisibleEditorsChange(() => {
      const o = this.editorService.visibleEditors;
      let a = !1;
      for (const c of o) {
        if (!c.resource) continue;
        const l = this.explorerService.findClosest(c.resource);
        if (l && l.isExcluded) {
          a = !0;
          break;
        }
      }
      for (const c of this.editorsAffectingFilter) if (!o.includes(c)) {
        a = !0;
        break;
      }
      a && (this.editorsAffectingFilter.clear(), this._onDidChange.fire());
    })), this.updateConfiguration();
  }
  get onDidChange() {
    return this._onDidChange.event;
  }
  updateConfiguration() {
    let e = !1,
      t = !1;
    this.contextService.getWorkspace().folders.forEach(n => {
      const i = this.configurationService.getValue({
          resource: n.uri
        }),
        r = i?.files?.exclude || Object.create(null),
        s = i.explorer.excludeGitIgnore;
      if (s && !this.ignoreTreesPerRoot.has(n.uri.toString()) && (t = !0, this.ignoreFileResourcesPerRoot.set(n.uri.toString(), new UO()), this.ignoreTreesPerRoot.set(n.uri.toString(), I6.forUris(a => this.uriIdentityService.extUri.ignorePathCasing(a)))), !s && this.ignoreTreesPerRoot.has(n.uri.toString()) && (t = !0, this.ignoreFileResourcesPerRoot.delete(n.uri.toString()), this.ignoreTreesPerRoot.delete(n.uri.toString())), !e) {
        const a = this.hiddenExpressionPerRoot.get(n.uri.toString());
        e = !a || !Wd(a.original, r);
      }
      const o = lu(r);
      Object.assign(o, X5n), this.hiddenExpressionPerRoot.set(n.uri.toString(), {
        original: o,
        parsed: $oe(o)
      });
    }), (e || t) && (this.editorsAffectingFilter.clear(), this._onDidChange.fire());
  }
  async processIgnoreFile(e, t, n) {
    const i = fl(t),
      r = this.ignoreTreesPerRoot.get(e);
    if (!r || !n && r.has(i)) return;
    const s = await this.fileService.readFile(t);
    if (n) r.get(i)?.updateContents(s.value.toString());else {
      const o = r.findSubstr(fl(i)),
        a = !this.fileService.hasCapability(t, 1024),
        c = new Fbk(s.value.toString(), i.path, o, a);
      r.set(i, c), this.ignoreFileResourcesPerRoot.get(e)?.has(t) || this.ignoreFileResourcesPerRoot.get(e)?.add(t);
    }
    this._onDidChange.fire();
  }
  filter(e, t) {
    return e.name === ".gitignore" && this.ignoreTreesPerRoot.has(e.root.resource.toString()) ? (this.processIgnoreFile(e.root.resource.toString(), e.resource, !1), !0) : this.isVisible(e, t);
  }
  isVisible(e, t) {
    if (e.isExcluded = !1, t === bR.Hidden) return e.isExcluded = !0, !1;
    if (this.explorerService.getEditableData(e)) return !0;
    if ((this.hiddenExpressionPerRoot.get(e.root.resource.toString())?.parsed(Z5e(e.root.resource.path, e.resource.path), e.name, s => !!(e.parent && e.parent.getChild(s))) ? !0 : this.isIgnored(e.resource, e.root.resource, e.isDirectory)) || e.parent?.isExcluded) {
      e.isExcluded = !0;
      const o = this.editorService.visibleEditors.find(a => a.resource && this.uriIdentityService.extUri.isEqualOrParent(a.resource, e.resource));
      return o && e.root === this.explorerService.findClosestRoot(e.resource) ? (this.editorsAffectingFilter.add(o), !0) : !1;
    }
    return !0;
  }
  isIgnored(e, t, n) {
    const r = this.ignoreTreesPerRoot.get(t.toString())?.findSubstr(e)?.isPathIncludedInTraversal(e.path, n);
    return r === void 0 ? !1 : !r;
  }
  dispose() {
    this.toDispose.dispose();
  }
};
uEa = re([C(0, ei), C(1, qt), C(2, tk), C(3, hn), C(4, xa), C(5, Mi)], uEa);
var dEa = class {
  constructor(e, t) {
    this.explorerService = e, this.contextService = t;
  }
  compare(e, t) {
    if (e.isRoot) {
      if (t.isRoot) {
        const a = this.contextService.getWorkspaceFolder(e.resource),
          c = this.contextService.getWorkspaceFolder(t.resource);
        return a && c ? a.index - c.index : -1;
      }
      return -1;
    }
    if (t.isRoot) return 1;
    const n = this.explorerService.sortOrderConfiguration.sortOrder,
      i = this.explorerService.sortOrderConfiguration.lexicographicOptions;
    this.explorerService.sortOrderConfiguration.reverse && ([e, t] = [t, e]);
    let s, o;
    switch (i) {
      case "upper":
        s = Zo_, o = ta_;
        break;
      case "lower":
        s = Qo_, o = na_;
        break;
      case "unicode":
        s = Jo_, o = ia_;
        break;
      default:
        s = HSo, o = ea_;
    }
    switch (n) {
      case "type":
        if (e.isDirectory && !t.isDirectory) return -1;
        if (t.isDirectory && !e.isDirectory) return 1;
        if (e.isDirectory && t.isDirectory) return s(e.name, t.name);
        break;
      case "filesFirst":
        if (e.isDirectory && !t.isDirectory) return 1;
        if (t.isDirectory && !e.isDirectory) return -1;
        break;
      case "foldersNestsFiles":
        if (e.isDirectory && !t.isDirectory) return -1;
        if (t.isDirectory && !e.isDirectory) return 1;
        if (e.hasNests && !t.hasNests) return -1;
        if (t.hasNests && !e.hasNests) return 1;
        break;
      case "mixed":
        break;
      default:
        if (e.isDirectory && !t.isDirectory) return -1;
        if (t.isDirectory && !e.isDirectory) return 1;
        break;
    }
    switch (n) {
      case "type":
        return o(e.name, t.name);
      case "modified":
        return e.mtime !== t.mtime ? e.mtime && t.mtime && e.mtime < t.mtime ? 1 : -1 : s(e.name, t.name);
      default:
        return s(e.name, t.name);
    }
  }
};
dEa = re([C(0, tk), C(1, ei)], dEa);