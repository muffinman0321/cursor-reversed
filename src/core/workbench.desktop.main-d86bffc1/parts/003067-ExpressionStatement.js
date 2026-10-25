OQn.id = "multiline", OQn = re([C(3, FN), C(4, xa), C(5, ei)], OQn), tr(), ap(), sd(), Vn();
function a3m(e) {
  return e.shiftKey;
}
function tIk(e, t, n) {
  return !t && !!n && aqt(e);
}
var WMa = class extends We {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this._xterm = e, this._processInfo = t, this._linkResolver = i, this._configurationService = r, this._instantiationService = s, this._telemetryService = a, this._logService = l, this._tunnelService = u, this._storageService = h, this._standardLinkProviders = new Map(), this._linkProvidersDisposables = this.add(new We()), this._openers = new Map(), this._linkHoverInvalidationDisposable = this.add(new on());
    let p = !0;
    switch (this._configurationService.getValue(N$e).enableFileLinks) {
      case "off":
      case !1:
        p = !1;
        break;
      case "notRemote":
        p = !this._processInfo.remoteAuthority;
        break;
    }
    p && (this._setupLinkDetector(OQn.id, this._instantiationService.createInstance(OQn, this._xterm, this._processInfo, this._linkResolver)), this._setupLinkDetector(jMt.id, this._instantiationService.createInstance(jMt, this._xterm, n, this._processInfo, this._linkResolver))), this._setupLinkDetector(ksn.id, this._instantiationService.createInstance(ksn, this._xterm, this._processInfo, this._linkResolver)), this._setupLinkDetector(wsn.id, this.add(this._instantiationService.createInstance(wsn, this._xterm)));
    const f = this._instantiationService.createInstance(OMa),
      v = this._instantiationService.createInstance(FMa),
      b = this._instantiationService.createInstance(BMa);
    this._openers.set("LocalFile", f), this._openers.set("LocalFolderInWorkspace", v), this._openers.set("LocalFolderOutsideWorkspace", b), this._openers.set("Search", this._instantiationService.createInstance(UMa, n, this._processInfo.initialCwd, f, v, () => this._processInfo.os || dp)), this._openers.set("Url", this._instantiationService.createInstance($Ma, !!this._processInfo.remoteAuthority, f, v, b)), this._registerStandardLinkProviders();
    let y, w;
    this.add(en(() => {
      this._clearLinkProviders(), y?.dispose(), w?.dispose();
    })), this._xterm.options.linkHandler = {
      allowNonHttpProtocols: !0,
      activate: async (E, x) => {
        if (!this._isLinkActivationModifierDown(E)) return;
        const A = x.indexOf(":");
        if (A === -1) throw new Error(`Could not find scheme in link "${x}"`);
        const M = x.substring(0, A);
        c.config.allowedLinkSchemes.indexOf(M) === -1 && !(await new Promise(L => {
          o.prompt(_i.Warning, k(10774, null, M), [{
            label: k(10775, null, M),
            run: () => {
              const O = [...c.config.allowedLinkSchemes, M];
              this._configurationService.updateValue("terminal.integrated.allowedLinkSchemes", O), L(!0);
            }
          }], {
            onCancel: () => L(!1)
          });
        })) || this._openers.get("Url")?.open({
          type: "Url",
          text: x,
          bufferRange: null,
          uri: Ae.parse(x)
        }, {
          forceExternal: a3m(E)
        });
      },
      hover: (E, x, A) => {
        y?.dispose(), y = void 0, w?.dispose(), w = new sc(() => {
          const M = this._xterm._core,
            D = {
              width: M._renderService.dimensions.css.cell.width,
              height: M._renderService.dimensions.css.cell.height
            },
            L = {
              width: this._xterm.cols,
              height: this._xterm.rows
            };
          y = this._showHover({
            viewportRange: t3m(A, this._xterm.buffer.active.viewportY),
            cellDimensions: D,
            terminalDimensions: L
          }, this._getLinkHoverString(x, x), void 0, O => this._xterm.options.linkHandler?.activate(E, O, A)), w?.dispose(), w = void 0;
        }, this._configurationService.getValue("workbench.hover.delay")), w.schedule();
      }
    };
  }
  _setupLinkDetector(e, t, n = !1) {
    const i = this.add(this._instantiationService.createInstance(DMa, t));
    return this.add(i.onDidActivateLink(r => {
      r.event?.preventDefault();
      const s = r.event && !(r.event instanceof Lnr) ? r.event : void 0;
      s && !this._isLinkActivationModifierDown(s) || (r.link.activate ? r.link.activate(r.link.text) : this._openLink(r.link, {
        forceExternal: s !== void 0 && a3m(s)
      }));
    })), this.add(i.onDidShowHover(r => this._tooltipCallback(r.link, r.viewportRange, r.modifierDownCallback, r.modifierUpCallback))), n || this._standardLinkProviders.set(e, i), i;
  }
  async _openLink(e, t) {
    this._logService.debug("Opening link", e);
    const n = this._openers.get(e.type);
    if (!n) throw new Error(`No matching opener for link type "${e.type}"`);
    await n.open(e, t);
  }
  async openRecentLink(e) {
    let t,
      n = this._xterm.buffer.active.length;
    for (; (!t || t.length === 0) && n >= this._xterm.buffer.active.viewportY;) t = await this._getLinksForType(n, e), n--;
    if (!t || t.length < 1) return;
    const i = new Lnr(On.CLICK);
    return t[0].activate(i, t[0].text), t[0];
  }
  async getLinks() {
    const e = [];
    for (let o = this._xterm.buffer.active.viewportY + this._xterm.rows - 1; o >= this._xterm.buffer.active.viewportY; o--) e.push(this._getLinksForLine(o));
    const t = await Promise.all(e),
      n = {
        wordLinks: [],
        webLinks: [],
        fileLinks: [],
        folderLinks: []
      };
    for (const o of t) if (o) {
      const {
        wordLinks: a,
        webLinks: c,
        fileLinks: l,
        folderLinks: u
      } = o;
      a?.length && n.wordLinks.push(...a.reverse()), c?.length && n.webLinks.push(...c.reverse()), l?.length && n.fileLinks.push(...l.reverse()), u?.length && n.folderLinks.push(...u.reverse());
    }
    const i = [];
    for (let o = this._xterm.buffer.active.viewportY - 1; o >= 0; o--) i.push(this._getLinksForLine(o));
    const r = [];
    for (let o = this._xterm.buffer.active.length - 1; o >= this._xterm.buffer.active.viewportY + this._xterm.rows; o--) r.push(this._getLinksForLine(o));
    const s = Promise.all(i).then(async o => {
      const a = await Promise.all(r),
        c = {
          wordLinks: [...n.wordLinks],
          webLinks: [...n.webLinks],
          fileLinks: [...n.fileLinks],
          folderLinks: [...n.folderLinks]
        };
      for (const l of [...a, ...o]) if (l) {
        const {
          wordLinks: u,
          webLinks: h,
          fileLinks: p,
          folderLinks: g
        } = l;
        u?.length && c.wordLinks.push(...u.reverse()), h?.length && c.webLinks.push(...h.reverse()), p?.length && c.fileLinks.push(...p.reverse()), g?.length && c.folderLinks.push(...g.reverse());
      }
      return c;
    });
    return {
      viewport: n,
      all: s
    };
  }
  async _getLinksForLine(e) {
    const t = await this._getLinksForType(e, "word"),
      n = await this._getLinksForType(e, "url"),
      i = await this._getLinksForType(e, "localFile"),
      r = await this._getLinksForType(e, "localFolder"),
      s = new Set();
    let o;
    if (t) {
      o = [];
      for (const a of t) !s.has(a.text) && a.text.length > 1 && (o.push(a), s.add(a.text));
    }
    return {
      wordLinks: o,
      webLinks: n,
      fileLinks: i,
      folderLinks: r
    };
  }
  async _getLinksForType(e, t) {
    switch (t) {
      case "word":
        return await new Promise(n => this._standardLinkProviders.get(wsn.id)?.provideLinks(e, n));
      case "url":
        return await new Promise(n => this._standardLinkProviders.get(ksn.id)?.provideLinks(e, n));
      case "localFile":
        return (await new Promise(i => this._standardLinkProviders.get(jMt.id)?.provideLinks(e, i)))?.filter(i => i.type === "LocalFile");
      case "localFolder":
        return (await new Promise(i => this._standardLinkProviders.get(jMt.id)?.provideLinks(e, i)))?.filter(i => i.type === "LocalFolderInWorkspace");
    }
  }
  _tooltipCallback(e, t, n, i) {
    if (!this._widgetManager) return;
    const r = this._xterm._core,
      s = {
        width: r._renderService.dimensions.css.cell.width,
        height: r._renderService.dimensions.css.cell.height
      },
      o = {
        width: this._xterm.cols,
        height: this._xterm.rows
      };
    this._showHover({
      viewportRange: t,
      cellDimensions: s,
      terminalDimensions: o,
      modifierDownCallback: n,
      modifierUpCallback: i
    }, this._getLinkHoverString(e.text, e.label), e.actions, a => e.activate(void 0, a), e);
  }
  _showHover(e, t, n, i, r) {
    if (this._widgetManager) {
      const s = this._instantiationService.createInstance(HMa, e, t, n, i),
        o = this._widgetManager.attachWidget(s);
      if (o) {
        const a = new We();
        return a.add(o), r && a.add(r.onInvalidated(() => a.dispose())), this._linkHoverInvalidationDisposable.value = a, a;
      }
    }
  }
  setWidgetManager(e) {
    this._widgetManager = e;
  }
  _clearLinkProviders() {
    this._linkProvidersDisposables.clear();
  }
  _registerStandardLinkProviders() {
    const e = async i => this.externalProvideLinksCb?.(i),
      t = "extension-0",
      n = this._setupLinkDetector(t, new NEk(t, this._xterm, e), !0);
    this._linkProvidersDisposables.add(this._xterm.registerLinkProvider(n));
    for (const i of this._standardLinkProviders.values()) this._linkProvidersDisposables.add(this._xterm.registerLinkProvider(i));
  }
  _isLinkActivationModifierDown(e) {
    return this._configurationService.getValue("editor").multiCursorModifier === "ctrlCmd" ? !!e.altKey : Di ? e.metaKey : e.ctrlKey;
  }
  _getLinkHoverString(e, t) {
    const n = this._configurationService.getValue("editor");
    let i = "";
    n.multiCursorModifier === "ctrlCmd" ? Di ? i = k(10776, null) : i = k(10777, null) : Di ? i = k(10778, null) : i = k(10779, null);
    let r = k(10780, null),
      s = "";
    try {
      const a = Ae.parse(e);
      this._tunnelService.canTunnel(a) && (r = k(10781, null)), tIk(a, !!this._processInfo.remoteAuthority, ph(this._storageService, "autoOpenLocalhostUrls")) && (s = k(10782, null));
    } catch {}
    const o = new Lc("", !0);
    return t && (t = o.appendText(t).value, o.value = ""), e && (e = o.appendText(e).value, o.value = ""), t = t || r, e = e || t, /(\s|&nbsp;)/.test(e) && (e = k(10783, null)), o.appendLink(e, t).appendMarkdown(` (${i}${s})`);
  }
};
WMa = re([C(4, qt), C(5, wt), C(6, pi), C(7, jh), C(8, N8), C(9, FN), C(10, hL), C(11, _n)], WMa), I(), Jt(), Ct(), ut(), tc(), rg(), we(), gn(), aEe(), xu(), Ui(), nt();
var GMa = class extends We {
  constructor(e, t, n, i) {
    super(), this._accessibleViewService = e, this._labelService = n, this._quickInputService = i, this._editorSequencer = new see(), this._onDidRequestMoreLinks = this.add(new be()), this.onDidRequestMoreLinks = this._onDidRequestMoreLinks.event, this._terminalScrollStateSaved = !1, this._editorViewState = this.add(t.createInstance(Izt));
  }
  async show(e, t) {
    this._instance = e;
    const n = await Promise.race([t.all, $l(500)]),
      i = typeof n == "object",
      r = i ? n : t.viewport,
      s = r.wordLinks ? await this._generatePicks(r.wordLinks) : void 0,
      o = r.fileLinks ? await this._generatePicks(r.fileLinks) : void 0,
      a = r.folderLinks ? await this._generatePicks(r.folderLinks) : void 0,
      c = r.webLinks ? await this._generatePicks(r.webLinks) : void 0,
      l = [];
    c && (l.push({
      type: "separator",
      label: k(10784, null)
    }), l.push(...c)), o && (l.push({
      type: "separator",
      label: k(10785, null)
    }), l.push(...o)), a && (l.push({
      type: "separator",
      label: k(10786, null)
    }), l.push(...a)), s && (l.push({
      type: "separator",
      label: k(10787, null)
    }), l.push(...s));
    const u = this._quickInputService.createQuickPick({
        useSeparators: !0
      }),
      h = new We();
    h.add(u), u.items = l, u.placeholder = k(10788, null), u.sortByLabel = !1, u.show(), u.activeItems.length > 0 && this._previewItem(u.activeItems[0]);
    let p = !1;
    return i || h.add(It.once(u.onDidChangeValue)(async () => {
      const g = await t.all;
      if (p) return;
      const f = [...(g.fileLinks ?? []), ...(g.folderLinks ?? []), ...(g.webLinks ?? [])],
        v = g.wordLinks ? await this._generatePicks(g.wordLinks, f) : void 0,
        b = g.fileLinks ? await this._generatePicks(g.fileLinks) : void 0,
        y = g.folderLinks ? await this._generatePicks(g.folderLinks) : void 0,
        w = g.webLinks ? await this._generatePicks(g.webLinks) : void 0,
        E = [];
      w && (E.push({
        type: "separator",
        label: k(10789, null)
      }), E.push(...w)), b && (E.push({
        type: "separator",
        label: k(10790, null)
      }), E.push(...b)), y && (E.push({
        type: "separator",
        label: k(10791, null)
      }), E.push(...y)), v && (E.push({
        type: "separator",
        label: k(10792, null)
      }), E.push(...v)), u.items = E;
    })), h.add(u.onDidChangeActive(async () => {
      const [g] = u.activeItems;
      this._previewItem(g);
    })), new Promise(g => {
      h.add(u.onDidHide(({
        reason: f
      }) => {
        if (this._terminalScrollStateSaved) {
          const v = this._instance?.xterm?.markTracker;
          v && (v.restoreScrollState(), v.clear(), this._terminalScrollStateSaved = !1);
        }
        f === b6e.Gesture && this._editorViewState.restore(), h.dispose(), u.selectedItems.length === 0 && this._accessibleViewService.showLastProvider("terminal"), g();
      })), h.add(It.once(u.onDidAccept)(() => {
        if (this._terminalScrollStateSaved) {
          const b = this._instance?.xterm?.markTracker;
          b && (b.restoreScrollState(), b.clear(), this._terminalScrollStateSaved = !1);
        }
        p = !0;
        const f = new Lnr(On.CLICK),
          v = u.activeItems?.[0];
        v && "link" in v && v.link.activate(f, v.label), h.dispose(), g();
      }));
    });
  }
  async _generatePicks(e, t) {
    if (!e) return;
    const n = new Set(),
      i = new Set(),
      r = [];
    for (const s of e) {
      let o = s.text;
      if (!n.has(o) && (!t || !t.some(a => a.text === o))) {
        n.add(o);
        let a;
        if ("uri" in s && s.uri) {
          if ((s.type === "LocalFile" || s.type === "LocalFolderInWorkspace" || s.type === "LocalFolderOutsideWorkspace") && (o = _D(s.uri), a = this._labelService.getUriLabel(fl(s.uri), {
            relative: !0
          })), s.type === "LocalFile" && s.parsedLink?.suffix?.row !== void 0 && (o += `:${s.parsedLink.suffix.row}`, s.parsedLink?.suffix?.rowEnd !== void 0 && (o += `-${s.parsedLink.suffix.rowEnd}`), s.parsedLink?.suffix?.col !== void 0 && (o += `:${s.parsedLink.suffix.col}`, s.parsedLink?.suffix?.colEnd !== void 0 && (o += `-${s.parsedLink.suffix.colEnd}`))), i.has(o + "|" + (a ?? ""))) continue;
          i.add(o + "|" + (a ?? ""));
        }
        r.push({
          label: o,
          link: s,
          description: a
        });
      }
    }
    return r.length > 0 ? r : void 0;
  }
  _previewItem(e) {
    if (!e || !("link" in e) || !e.link) return;
    const t = e.link;
    this._previewItemInTerminal(t), !(!("uri" in t) || !t.uri) && t.type === "LocalFile" && this._previewItemInEditor(t);
  }
  _previewItemInEditor(e) {
    const t = e.parsedLink ? e.parsedLink.suffix : LMa(e.text),
      n = t?.row === void 0 ? void 0 : {
        startLineNumber: t.row ?? 1,
        startColumn: t.col ?? 1,
        endLineNumber: t.rowEnd,
        endColumn: t.colEnd
      };
    this._editorViewState.set(), this._editorSequencer.queue(async () => {
      await this._editorViewState.openTransientEditor({
        resource: e.uri,
        options: {
          preserveFocus: !0,
          revealIfOpened: !0,
          ignoreError: !0,
          selection: n
        }
      });
    });
  }
  _previewItemInTerminal(e) {
    const t = this._instance?.xterm;
    t && (this._terminalScrollStateSaved || (t.markTracker.saveScrollState(), this._terminalScrollStateSaved = !0), t.markTracker.revealRange(e.range));
  }
};
GMa = re([C(0, t7), C(1, wt), C(2, pc), C(3, Vs)], GMa), I(), Qt(), hi(), qn(), Wi(), ga(), ro();
var jMa = class {
  constructor(e) {
    this._fileService = e, this._resolvedLinkCaches = new Map();
  }
  async resolveLink(e, t, n) {
    n && n.scheme === ft.file && e.remoteAuthority && (n = n.with({
      scheme: ft.vscodeRemote,
      authority: e.remoteAuthority
    }));
    let i = this._resolvedLinkCaches.get(e.remoteAuthority ?? "");
    i || (i = new nIk(), this._resolvedLinkCaches.set(e.remoteAuthority ?? "", i));
    const r = i.get(n || t);
    if (r !== void 0) return r;
    if (n) try {
      const o = await this._fileService.stat(n),
        a = {
          uri: n,
          link: t,
          isDirectory: o.isDirectory
        };
      return i.set(n, a), a;
    } catch {
      return i.set(n, null), null;
    }
    let s = FEk(t);
    if (s = BEk(s), s.length === 0) return i.set(t, null), null;
    if (Ho && t.match(/^\/mnt\/[a-z]/i) && e.backend) s = await e.backend.getWslPath(s, "unix-to-win");else if (!(Ho && t.match(/^(?:\/\/|\\\\)wsl(?:\$|\.localhost)(\/|\\)/))) {
      const o = this._preprocessPath(s, e.initialCwd, e.os, e.userHome);
      if (!o) return i.set(t, null), null;
      s = o;
    }
    try {
      let o;
      e.remoteAuthority ? o = Ae.from({
        scheme: ft.vscodeRemote,
        authority: e.remoteAuthority,
        path: s
      }) : o = Ae.file(s);
      try {
        const a = await this._fileService.stat(o),
          c = {
            uri: o,
            link: t,
            isDirectory: a.isDirectory
          };
        return i.set(t, c), c;
      } catch {
        return i.set(t, null), null;
      }
    } catch {
      return i.set(t, null), null;
    }
  }
  _preprocessPath(e, t, n, i) {
    const r = this._getOsPath(n);
    if (e.charAt(0) === "~") {
      if (!i) return null;
      e = r.join(i, e.substring(1));
    } else if (e.charAt(0) !== "/" && e.charAt(0) !== "~") if (n === Wl.Windows) {
      if (!e.match("^" + NMa) && !e.startsWith("\\\\?\\")) {
        if (!t) return null;
        e = r.join(t, e);
      } else e = e.replace(/^\\\\\?\\/, "");
    } else {
      if (!t) return null;
      e = r.join(t, e);
    }
    return e = r.normalize(e), e;
  }
  _getOsPath(e) {
    return (e ?? dp) === Wl.Windows ? rw : su;
  }
};
jMa = re([C(0, Mi)], jMa);
var nIk = class {
    constructor() {
      this._cache = new Map(), this._cacheTilTimeout = 0;
    }
    set(e, t) {
      this._cacheTilTimeout && rn.clearTimeout(this._cacheTilTimeout), this._cacheTilTimeout = rn.setTimeout(() => this._cache.clear(), 1e4), this._cache.set(this._getKey(e), t);
    }
    get(e) {
      return this._cache.get(this._getKey(e));
    }
    _getKey(e) {
      return Ae.isUri(e) ? e.toString() : e;
    }
  },
  wje = class extends We {
    constructor(e, t, n) {
      super(), this._ctx = e, this._instantiationService = t, this._terminalLinkProviderService = n, this._linkResolver = this._instantiationService.createInstance(jMa);
    }
    static get(e) {
      return e.getContribution(wje.ID);
    }
    xtermReady(e) {
      const t = this._linkManager = this.add(this._instantiationService.createInstance(WMa, e.raw, this._ctx.processManager, this._ctx.instance.capabilities, this._linkResolver));
      if (OXh(this._ctx.processManager)) {
        const i = t.add(It.once(this._ctx.processManager.onProcessReady)(() => {
          t.setWidgetManager(this._ctx.widgetManager), t.delete(i);
        }));
      } else t.setWidgetManager(this._ctx.widgetManager);
      const n = this._ctx.instance;
      if (!CRo(n)) {
        for (const i of this._terminalLinkProviderService.linkProviders) t.externalProvideLinksCb = i.provideLinks.bind(i, n);
        t.add(this._terminalLinkProviderService.onDidAddLinkProvider(i => {
          t.externalProvideLinksCb = i.provideLinks.bind(i, n);
        })), t.add(this._terminalLinkProviderService.onDidRemoveLinkProvider(() => t.externalProvideLinksCb = void 0));
      }
    }
    async showLinkQuickpick(e) {
      this._terminalLinkQuickpick || (this._terminalLinkQuickpick = this.add(this._instantiationService.createInstance(GMa)), this.add(this._terminalLinkQuickpick.onDidRequestMoreLinks(() => {
        this.showLinkQuickpick(!0);
      })));
      const t = await this._getLinks();
      return await this._terminalLinkQuickpick.show(this._ctx.instance, t);
    }
    async _getLinks() {
      if (!this._linkManager) throw new Error("terminal links are not ready, cannot generate link quick pick");
      return this._linkManager.getLinks();
    }
    async openRecentLink(e) {
      if (!this._linkManager) throw new Error("terminal links are not ready, cannot open a link");
      this._linkManager.openRecentLink(e);
    }
  };
wje.ID = "terminal.link", wje = re([C(1, wt), C(2, EQo)], wje), I(), Ct();
var iIk = class {
  constructor() {
    this._linkProviders = new Set(), this._onDidAddLinkProvider = new be(), this._onDidRemoveLinkProvider = new be();
  }
  get linkProviders() {
    return this._linkProviders;
  }
  get onDidAddLinkProvider() {
    return this._onDidAddLinkProvider.event;
  }
  get onDidRemoveLinkProvider() {
    return this._onDidRemoveLinkProvider.event;
  }
  registerLinkProvider(e) {
    const t = [];
    return this._linkProviders.add(e), this._onDidAddLinkProvider.fire(e), {
      dispose: () => {
        for (const n of t) n.dispose();
        this._linkProviders.delete(e), this._onDidRemoveLinkProvider.fire(e);
      }
    };
  }
};
un(EQo, iIk, 1), T4(wje.ID, wje, !0);
var VMa = Bm.actionCategory;
eC({
  id: "workbench.action.terminal.openDetectedLink",
  title: De(10765, "Open Detected Link..."),
  f1: !0,
  category: VMa,
  precondition: Or.terminalHasBeenCreated,
  keybinding: [{
    primary: Me.CtrlCmd | Me.Shift | ve.KeyO,
    weight: 201,
    when: Or.focus
  }, {
    primary: Me.CtrlCmd | Me.Shift | ve.KeyG,
    weight: 201,
    when: he.and(fL, he.equals(c9.key, "terminal"))
  }],
  run: e => wje.get(e)?.showLinkQuickpick()
}), eC({
  id: "workbench.action.terminal.openUrlLink",
  title: De(10766, "Open Last URL Link"),
  metadata: {
    description: De(10767, "Opens the last detected URL/URI link in the terminal")
  },
  f1: !0,
  category: VMa,
  precondition: Or.terminalHasBeenCreated,
  run: e => wje.get(e)?.openRecentLink("url")
}), eC({
  id: "workbench.action.terminal.openFileLink",
  title: De(10768, "Open Last Local File Link"),
  f1: !0,
  category: VMa,
  precondition: Or.terminalHasBeenCreated,
  run: e => wje.get(e)?.openRecentLink("localFile")
}), I(), Jt(), we(), Sn(), tr(), Tw(), E4(), I(), zo(), gn(), Fo(), we(), ut(), tr();
var rIk = class extends Ee {
  constructor(e) {
    super(), this._host = e, this._osc99PendingNotifications = new Map(), this._osc99ActiveNotifications = new Map();
  }
  handleSequence(e) {
    const {
        metadata: t,
        payload: n
      } = this._splitOsc99Data(e),
      i = this._parseOsc99Metadata(t),
      r = i.get("p"),
      s = r && r.length > 0 ? r[r.length - 1] : void 0,
      o = s && s.length > 0 ? s : "title",
      a = this._sanitizeOsc99Id(i.get("i")?.[0]);
    if (!this._host.isEnabled()) return !0;
    switch (o) {
      case "?":
        return this._sendOsc99QueryResponse(a), !0;
      case "alive":
        return this._sendOsc99AliveResponse(a), !0;
      case "close":
        return this._closeOsc99Notification(a), !0;
    }
    const c = this._getOrCreateOsc99State(a);
    this._updateOsc99StateFromMetadata(c, i);
    const l = i.get("e")?.[0] === "1",
      u = this._decodeOsc99Payload(n, l),
      h = i.get("d")?.[0] !== "0";
    switch (o) {
      case "title":
        c.title += u;
        break;
      case "body":
        c.body += u;
        break;
      case "buttons":
        c.buttonsPayload += u;
        break;
      default:
        return !0;
    }
    return h ? this._shouldHonorOsc99Occasion(c.occasion) ? this._host.shouldSuppressNotification?.() ? (this._clearOsc99PendingState(a), !0) : (this._showOsc99Notification(c) && this._clearOsc99PendingState(a), !0) : (this._clearOsc99PendingState(a), !0) : !0;
  }
  _splitOsc99Data(e) {
    const t = e.indexOf(";");
    return t === -1 ? {
      metadata: e,
      payload: ""
    } : {
      metadata: e.substring(0, t),
      payload: e.substring(t + 1)
    };
  }
  _parseOsc99Metadata(e) {
    const t = new Map();
    if (!e) return t;
    for (const n of e.split(":")) {
      if (!n) continue;
      const i = n.indexOf("=");
      if (i === -1) continue;
      const r = n.substring(0, i),
        s = n.substring(i + 1);
      if (!r) continue;
      let o = t.get(r);
      o || (o = [], t.set(r, o)), o.push(s);
    }
    return t;
  }
  _decodeOsc99Payload(e, t) {
    if (!t) return e;
    try {
      return iN(e).toString();
    } catch {
      return this._host.logWarn("Failed to decode OSC 99 payload"), "";
    }
  }
  _sanitizeOsc99Id(e) {
    if (!e) return;
    const t = e.replace(/[^a-zA-Z0-9_\-+.]/g, "");
    return t.length > 0 ? t : void 0;
  }
  _sanitizeOsc99MessageText(e) {
    return e.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
  }
  _getOrCreateOsc99State(e) {
    if (!e) return this._osc99PendingAnonymous || (this._osc99PendingAnonymous = this._createOsc99State(void 0)), this._osc99PendingAnonymous;
    let t = this._osc99PendingNotifications.get(e);
    return t || (t = this._createOsc99State(e), this._osc99PendingNotifications.set(e, t)), t;
  }
  _createOsc99State(e) {
    return {
      id: e,
      title: "",
      body: "",
      buttonsPayload: "",
      focusOnActivate: !0,
      reportOnActivate: !1,
      reportOnClose: !1,
      urgency: void 0,
      autoCloseMs: void 0,
      occasion: void 0
    };
  }
  _clearOsc99PendingState(e) {
    if (!e) {
      this._osc99PendingAnonymous = void 0;
      return;
    }
    this._osc99PendingNotifications.delete(e);
  }
  _updateOsc99StateFromMetadata(e, t) {
    const n = t.get("a"),
      i = n && n.length > 0 ? n[n.length - 1] : void 0;
    if (i !== void 0) {
      const p = this._parseOsc99Actions(i);
      e.focusOnActivate = p.focusOnActivate, e.reportOnActivate = p.reportOnActivate;
    }
    const r = t.get("c"),
      s = r && r.length > 0 ? r[r.length - 1] : void 0;
    s !== void 0 && (e.reportOnClose = s === "1");
    const o = t.get("u"),
      a = o && o.length > 0 ? o[o.length - 1] : void 0;
    if (a !== void 0) {
      const p = Number.parseInt(a, 10);
      Number.isNaN(p) || (e.urgency = p);
    }
    const c = t.get("w"),
      l = c && c.length > 0 ? c[c.length - 1] : void 0;
    if (l !== void 0) {
      const p = Number.parseInt(l, 10);
      Number.isNaN(p) || (e.autoCloseMs = p);
    }
    const u = t.get("o"),
      h = u && u.length > 0 ? u[u.length - 1] : void 0;
    (h === "always" || h === "unfocused" || h === "invisible") && (e.occasion = h);
  }
  _parseOsc99Actions(e) {
    let t = !0,
      n = !1;
    for (const i of e.split(",")) switch (i) {
      case "focus":
        t = !0;
        break;
      case "-focus":
        t = !1;
        break;
      case "report":
        n = !0;
        break;
      case "-report":
        n = !1;
        break;
    }
    return {
      focusOnActivate: t,
      reportOnActivate: n
    };
  }
  _shouldHonorOsc99Occasion(e) {
    if (!e || e === "always") return !0;
    const t = this._host.isWindowFocused();
    switch (e) {
      case "unfocused":
        return !t;
      case "invisible":
        return !t && !this._host.isTerminalVisible();
      default:
        return !0;
    }
  }
  _showOsc99Notification(e) {
    const t = this._getOsc99NotificationMessage(e);
    if (!t) return !1;
    const n = e.urgency === 2 ? _i.Warning : _i.Info,
      i = this._getOsc99NotificationPriority(e.urgency),
      r = {
        id: "terminal",
        label: k(10793, null)
      },
      s = e.buttonsPayload.length > 0 ? e.buttonsPayload.split("\u2028") : [],
      o = this._register(new We()),
      a = {
        current: void 0
      },
      c = {
        current: void 0
      },
      l = (v, b) => {
        (b || e.focusOnActivate) && this._host.focusTerminal(), e.reportOnActivate && this._sendOsc99ActivationReport(e.id, v);
      },
      u = [];
    for (let v = 0; v < s.length; v++) {
      const b = s[v];
      if (!b) continue;
      const y = o.add(new dr(`terminal.osc99.button.${v}`, b, void 0, !0, () => {
        c.current && (c.current.closeReason = "button"), l(v + 1), a.current?.close();
      }));
      u.push(y);
    }
    const h = [];
    h.push(o.add(new dr("terminal.osc99.dismiss", k(10794, null), void 0, !0, () => {
      c.current && (c.current.closeReason = "secondary"), a.current?.close();
    }))), h.push(o.add(new dr("terminal.osc99.disable", k(10795, null), void 0, !0, async () => {
      await this._host.updateEnableNotifications(!1), c.current && (c.current.closeReason = "secondary"), a.current?.close();
    })));
    const p = {
      primary: u,
      secondary: h
    };
    if (e.id) {
      const v = this._osc99ActiveNotifications.get(e.id);
      if (v) return c.current = v, a.current = v.handle, v.handle.updateMessage(t), v.handle.updateSeverity(n), v.handle.updateActions(p), v.actionStore.dispose(), v.actionStore = o, v.focusOnActivate = e.focusOnActivate, v.reportOnActivate = e.reportOnActivate, v.reportOnClose = e.reportOnClose, v.autoCloseDisposable?.dispose(), v.autoCloseDisposable = this._scheduleOsc99AutoClose(v, e.autoCloseMs), !0;
    }
    const g = this._host.notify({
      id: e.id ? `terminal.osc99.${e.id}` : void 0,
      severity: n,
      message: t,
      source: r,
      actions: p,
      priority: i
    });
    a.current = g;
    const f = {
      id: e.id,
      handle: g,
      actionStore: o,
      autoCloseDisposable: void 0,
      reportOnActivate: e.reportOnActivate,
      reportOnClose: e.reportOnClose,
      focusOnActivate: e.focusOnActivate,
      closeReason: void 0
    };
    return c.current = f, f.autoCloseDisposable = this._scheduleOsc99AutoClose(f, e.autoCloseMs), this._register(g.onDidClose(() => {
      f.reportOnActivate && f.closeReason === void 0 && (f.focusOnActivate && this._host.focusTerminal(), this._sendOsc99ActivationReport(f.id)), f.reportOnClose && this._sendOsc99CloseReport(f.id), f.actionStore.dispose(), f.autoCloseDisposable?.dispose(), f.id && this._osc99ActiveNotifications.delete(f.id);
    })), f.id && this._osc99ActiveNotifications.set(f.id, f), !0;
  }
  _getOsc99NotificationMessage(e) {
    const t = this._sanitizeOsc99MessageText(e.title),
      n = this._sanitizeOsc99MessageText(e.body),
      i = t.trim().length > 0,
      r = n.trim().length > 0;
    if (i && r) return `${t}: ${n}`;
    if (i) return t;
    if (r) return n;
  }
  _getOsc99NotificationPriority(e) {
    switch (e) {
      case 0:
        return Cy.SILENT;
      case 1:
        return Cy.DEFAULT;
      case 2:
        return Cy.URGENT;
      default:
        return;
    }
  }
  _scheduleOsc99AutoClose(e, t) {
    if (!(t === void 0 || t <= 0)) return nl(() => {
      e.closeReason = "auto", e.handle.close();
    }, t, this._store);
  }
  _closeOsc99Notification(e) {
    if (!e) return;
    const t = this._osc99ActiveNotifications.get(e);
    t && (t.closeReason = "protocol", t.handle.close()), this._osc99PendingNotifications.delete(e);
  }
  _sendOsc99QueryResponse(e) {
    const t = e ?? "0";
    this._sendOsc99Response([`i=${t}`, "p=?", "a=report,focus", "c=1", "o=always,unfocused,invisible", "p=title,body,buttons,close,alive,?", "u=0,1,2", "w=1"]);
  }
  _sendOsc99AliveResponse(e) {
    const t = e ?? "0",
      n = Array.from(this._osc99ActiveNotifications.keys()).join(",");
    this._sendOsc99Response([`i=${t}`, "p=alive"], n);
  }
  _sendOsc99ActivationReport(e, t) {
    const n = e ?? "0";
    this._sendOsc99Response([`i=${n}`], t !== void 0 ? String(t) : "");
  }
  _sendOsc99CloseReport(e) {
    const t = e ?? "0";
    this._sendOsc99Response([`i=${t}`, "p=close"]);
  }
  _sendOsc99Response(e, t = "") {
    const n = e.join(":");
    this._host.writeToProcess(`\x1B]99;${n};${t}\x1B\\`);
  }
};
I(), we();
var sIk = class {
    constructor() {
      this._providers = new Map();
    }
    register(e, t) {
      if (this._providers.has(e)) throw new Error(`A terminal notification suppression provider with id '${e}' is already registered.`);
      return this._providers.set(e, t), en(() => {
        this._providers.get(e) === t && this._providers.delete(e);
      });
    }
    shouldSuppress() {
      for (const e of this._providers.values()) if (e()) return !0;
      return !1;
    }
  },
  Csn = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._ctx = e, this._configurationService = t, this._notificationService = n, this._logService = i, this._suppressionRegistry = new sIk(), this._handler = this._register(new rIk({
        isEnabled: () => this._configurationService.getValue("terminal.integrated.enableNotifications") === !0,
        isWindowFocused: () => ua().document.hasFocus(),
        isTerminalVisible: () => this._ctx.instance.isVisible,
        shouldSuppressNotification: () => this._suppressionRegistry.shouldSuppress(),
        focusTerminal: () => this._ctx.instance.focus(!0),
        notify: r => this._notificationService.notify(r),
        updateEnableNotifications: r => this._configurationService.updateValue("terminal.integrated.enableNotifications", r),
        logWarn: r => this._logService.warn(r),
        writeToProcess: r => {
          this._ctx.instance.sendText(r, !1);
        }
      }));
    }
    registerSuppressionProvider(e, t) {
      return this._suppressionRegistry.register(e, t);
    }
    xtermReady(e) {
      this._register(e.raw.parser.registerOscHandler(99, t => this._handler.handleSequence(t)));
    }
  };
Csn.ID = "terminal.oscNotifications", Csn = re([C(1, qt), C(2, pi), C(3, FN)], Csn), T4(Csn.ID, Csn);
function oIk(e) {
  return e.getContribution(Csn.ID);
}
I(), Ct(), kx(), we(), qn(), E4(), Sn(), wB(), ut(), Ir(), Jt();
var Tsn = class extends Ee {
  constructor(e, t) {
    super(), this._configurationService = t, this._listener = this._register(new on());
  }
  static get(e) {
    return e.getContribution(Tsn.ID);
  }
  xtermOpen(e) {
    this._register(It.runAndSubscribe(this._configurationService.onDidChangeConfiguration, t => {
      (!t || t.affectsConfiguration("terminal.integrated.mouseWheelZoom")) && (this._configurationService.getValue("terminal.integrated.mouseWheelZoom") ? this._setupMouseWheelZoomListener(e.raw) : this._listener.clear());
    }));
  }
  _getConfigFontSize() {
    return this._configurationService.getValue("terminal.integrated.fontSize");
  }
  _clampFontSize(e) {
    return qMa(e);
  }
  _setupMouseWheelZoomListener(e) {
    const t = o5t.INSTANCE;
    let n = 0,
      i = this._getConfigFontSize(),
      r = !1,
      s = 0;
    const o = a => {
      if (t.isPhysicalMouseWheel()) {
        if (this._hasMouseWheelZoomModifiers(a)) {
          const c = a.deltaY > 0 ? -1 : 1,
            l = this._clampFontSize(this._getConfigFontSize() + c);
          this._configurationService.updateValue("terminal.integrated.fontSize", l), a.preventDefault(), a.stopPropagation();
        }
      } else if (Date.now() - n > 50 && (i = this._getConfigFontSize(), r = this._hasMouseWheelZoomModifiers(a), s = 0), n = Date.now(), s += a.deltaY, r) {
        const c = Math.ceil(Math.abs(s / 5)),
          l = s > 0 ? -1 : 1,
          u = c * l,
          h = this._clampFontSize(i + u);
        this._configurationService.updateValue("terminal.integrated.fontSize", h), s += a.deltaY, a.preventDefault(), a.stopPropagation();
      }
    };
    this._listener.value = Yt(e.element, On.MOUSE_WHEEL, o, {
      capture: !0,
      passive: !1
    });
  }
  _hasMouseWheelZoomModifiers(e) {
    return Di ? (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey : e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;
  }
};