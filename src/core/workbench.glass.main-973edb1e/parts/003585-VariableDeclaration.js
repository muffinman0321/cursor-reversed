var dZc = class {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    this._isRemote = t, this._localFileOpener = e, this._localFolderInWorkspaceOpener = n, this._localFolderOutsideWorkspaceOpener = i, this._openerService = r, this._configurationService = s, this._fileService = o, this._uriIdentityService = a, this._workspaceContextService = l, this._logService = c;
  }
  async open(t, e) {
    if (!t.uri) throw new Error("Tried to open a url without a resolved URI");
    if (t.uri.scheme === Mt.file) return this._openFileSchemeLink(t);
    const n = !this._isRemote && !e?.forceExternal && Kxn(t.uri);
    await this._openerService.open(t.text, {
      allowTunneling: this._isRemote && this._configurationService.getValue("remote.forwardOnOpen"),
      allowContributedOpeners: !0,
      openExternal: !n,
      fromUserGesture: !0,
      suppressLocalhostAutoOpenToast: !0,
      githubLinkTelemetrySource: "terminal_link"
    });
  }
  async _openFileSchemeLink(t) {
    if (t.uri) {
      try {
        const n = (await this._fileService.stat(t.uri)).isDirectory;
        switch (IXi(t.uri, n, this._uriIdentityService, this._workspaceContextService)) {
          case "LocalFile":
            await this._localFileOpener.open(t);
            return;
          case "LocalFolderInWorkspace":
            await this._localFolderInWorkspaceOpener.open(t);
            return;
          case "LocalFolderOutsideWorkspace":
            await this._localFolderOutsideWorkspaceOpener.open(t);
            return;
          default:
            break;
        }
      } catch {
        this._logService.warn("Open file via native file explorer");
      }
      await this._openerService.open(t.text, {
        allowTunneling: this._isRemote && this._configurationService.getValue("remote.forwardOnOpen"),
        allowContributedOpeners: !0,
        openExternal: !0,
        githubLinkTelemetrySource: "terminal_link"
      });
    }
  }
};
dZc = Ae([F(4, oc), F(5, fi), F(6, Vr), F(7, rh), F(8, kr), F(9, K4)], dZc), E(), Yi(), Sn(), zp(), wr(), UC(), Eo();
var l$n = class {
  constructor(t, e, n, i, r, s) {
    this.xterm = t, this._processManager = e, this._linkResolver = n, this._logService = i, this._uriIdentityService = r, this._workspaceContextService = s, this.maxLinkLength = 2048;
  }
  async detect(t, e, n) {
    const i = [],
      r = new GkI(this.xterm, e, n),
      s = wPb.computeLinks(r);
    let o = 0;
    this._logService.trace("terminalUriLinkDetector#detect computedLinks", s);
    for (const a of s) {
      const l = oon(t, this.xterm.cols, a.range, e),
        c = a.url ? Zo(a.url) ? st.parse(this._excludeLineAndColSuffix(a.url)) : a.url : void 0;
      if (!c) continue;
      const u = a.url?.toString() || "";
      if (u.length > this.maxLinkLength) continue;
      if (c.scheme !== Mt.file) {
        i.push({
          text: u,
          uri: c,
          bufferRange: l,
          type: "Url"
        });
        continue;
      }
      if (c.authority.length !== 2 && c.authority.endsWith(":")) continue;
      const d = [c];
      c.authority.length > 0 && d.push(st.from({
        ...c,
        authority: void 0
      })), this._logService.trace("terminalUriLinkDetector#detect uriCandidates", d);
      for (const h of d) {
        const p = await this._linkResolver.resolveLink(this._processManager, u, h);
        if (p) {
          const f = IXi(h, p.isDirectory, this._uriIdentityService, this._workspaceContextService),
            g = {
              text: Zo(a.url) ? a.url : p.link,
              uri: h,
              bufferRange: l,
              type: f
            };
          this._logService.trace("terminalUriLinkDetector#detect verified link", g), i.push(g), o++;
          break;
        }
      }
      if (++o >= 10) break;
    }
    return i;
  }
  _excludeLineAndColSuffix(t) {
    return t.replace(/:\d+(:\d+)?$/, "");
  }
};
l$n.id = "uri", l$n = Ae([F(3, K4), F(4, rh), F(5, kr)], l$n);
var GkI = class {
  constructor(t, e, n) {
    this._xterm = t, this._lineStart = e, this._lineEnd = n;
  }
  getLineCount() {
    return 1;
  }
  getLineContent() {
    return aon(this._xterm.buffer.active, this._lineStart, this._lineEnd, this._xterm.cols);
  }
};
E(), Ve(), Da(), Sn(), ur(), Yi(), au(), wR();
var c$n = class extends at {
  constructor(t, e, n) {
    super(), this.xterm = t, this._configurationService = e, this._productService = n, this.maxLinkLength = 100, this._refreshSeparatorCodes(), this._register(this._configurationService.onDidChangeConfiguration(i => {
      i.affectsConfiguration("terminal.integrated.wordSeparators") && this._refreshSeparatorCodes();
    }));
  }
  detect(t, e, n) {
    const i = [],
      r = aon(this.xterm.buffer.active, e, n, this.xterm.cols);
    if (r === "" || r.length > 2e3) return [];
    const s = this._parseWords(r);
    for (const o of s) {
      if (o.text === "") continue;
      o.text.length > 0 && o.text.charAt(o.text.length - 1) === ":" && (o.text = o.text.slice(0, -1), o.endIndex--);
      const a = oon(t, this.xterm.cols, {
        startColumn: o.startIndex + 1,
        startLineNumber: 1,
        endColumn: o.endIndex + 1,
        endLineNumber: 1
      }, e);
      if (Ake(o.text, this._productService.urlProtocol)) {
        const l = st.parse(o.text);
        l && i.push({
          text: o.text,
          uri: l,
          bufferRange: a,
          type: "Url"
        });
        continue;
      }
      i.push({
        text: o.text,
        bufferRange: a,
        type: "Search",
        contextLine: r
      });
    }
    return i;
  }
  _parseWords(t) {
    const e = [],
      n = t.split(this._separatorRegex);
    let i = 0;
    for (let r = 0; r < n.length; r++) e.push({
      text: n[r],
      startIndex: i,
      endIndex: i + n[r].length
    }), i += n[r].length + 1;
    return e;
  }
  _refreshSeparatorCodes() {
    const t = this._configurationService.getValue(Blt).wordSeparators;
    let e = "";
    for (let n = 57520; n <= 57535; n++) e += String.fromCharCode(n);
    this._separatorRegex = new RegExp(`[${NI(t)}${e}]`, "g");
  }
};
c$n.id = "word", c$n = Ae([F(1, fi), F(2, _c)], c$n), xv(), E(), Ve(), MY(), qn(), f1(), ur();
var JQs = wi,
  hZc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._targetOptions = t, this._text = e, this._actions = n, this._linkHandler = i, this._hoverService = r, this._configurationService = s, this.id = "hover";
    }
    attach(t) {
      if (!this._configurationService.getValue("terminal.integrated.showLinkHover")) return;
      const n = new qkI(t, this._targetOptions),
        i = this._hoverService.showInstantHover({
          target: n,
          content: this._text,
          actions: this._actions,
          linkHandler: this._linkHandler,
          additionalClasses: ["xterm-hover"]
        });
      i && this._register(i);
    }
  };
hZc = Ae([F(4, iv), F(5, fi)], hZc);
var qkI = class extends S4 {
  constructor(t, e) {
    super(), this._options = e, this._targetElements = [], this._domNode = JQs("div.terminal-hover-targets.xterm-hover");
    const n = this._options.viewportRange.end.y - this._options.viewportRange.start.y + 1,
      i = (this._options.viewportRange.end.y > this._options.viewportRange.start.y ? this._options.terminalDimensions.width - this._options.viewportRange.start.x : this._options.viewportRange.end.x - this._options.viewportRange.start.x + 1) * this._options.cellDimensions.width,
      r = JQs("div.terminal-hover-target.hoverHighlight");
    if (r.style.left = `${this._options.viewportRange.start.x * this._options.cellDimensions.width}px`, r.style.bottom = `${(this._options.terminalDimensions.height - this._options.viewportRange.start.y - 1) * this._options.cellDimensions.height}px`, r.style.width = `${i}px`, r.style.height = `${this._options.cellDimensions.height}px`, this._targetElements.push(this._domNode.appendChild(r)), n > 2) {
      const s = JQs("div.terminal-hover-target.hoverHighlight");
      s.style.left = "0px", s.style.bottom = `${(this._options.terminalDimensions.height - this._options.viewportRange.start.y - 1 - (n - 2)) * this._options.cellDimensions.height}px`, s.style.width = `${this._options.terminalDimensions.width * this._options.cellDimensions.width}px`, s.style.height = `${(n - 2) * this._options.cellDimensions.height}px`, this._targetElements.push(this._domNode.appendChild(s));
    }
    if (n > 1) {
      const s = JQs("div.terminal-hover-target.hoverHighlight");
      s.style.left = "0px", s.style.bottom = `${(this._options.terminalDimensions.height - this._options.viewportRange.end.y - 1) * this._options.cellDimensions.height}px`, s.style.width = `${(this._options.viewportRange.end.x + 1) * this._options.cellDimensions.width}px`, s.style.height = `${this._options.cellDimensions.height}px`, this._targetElements.push(this._domNode.appendChild(s));
    }
    if (this._options.modifierDownCallback && this._options.modifierUpCallback) {
      let s = !1;
      this._register(si(t.ownerDocument, "keydown", o => {
        o.ctrlKey && !s && (s = !0, this._options.modifierDownCallback());
      })), this._register(si(t.ownerDocument, "keyup", o => {
        o.ctrlKey || (s = !1, this._options.modifierUpCallback());
      }));
    }
    t.appendChild(this._domNode), this._register(On(() => this._domNode?.remove()));
  }
  get targetElements() {
    return this._targetElements;
  }
};
wR(), Xn(), UC(), E(), zp(), wr(), UC();
var zkI = [/^ *(?<link>(?<line>\d+):(?<col>\d+)?)/],
  VkI = [/^(?<link>@@ .+ \+(?<toFileLine>\d+),(?<toFileCount>\d+) @@)/],
  xXi = class {
    constructor(t, e, n, i, r, s) {
      this.xterm = t, this._processManager = e, this._linkResolver = n, this._logService = i, this._uriIdentityService = r, this._workspaceContextService = s, this.maxLinkLength = 500;
    }
    async detect(t, e, n) {
      const i = [],
        r = aon(this.xterm.buffer.active, e, n, this.xterm.cols);
      if (r === "" || r.length > 2e3) return [];
      this._logService.trace("terminalMultiLineLinkDetector#detect text", r);
      for (const s of zkI) {
        const a = r.match(s)?.groups;
        if (!a) continue;
        const l = a?.link,
          c = a?.line,
          u = a?.col;
        if (!l || c === void 0 || l.length > 1024) continue;
        this._logService.trace("terminalMultiLineLinkDetector#detect candidate", l);
        let d;
        for (let p = e - 1; p >= 0; p--) {
          if (this.xterm.buffer.active.getLine(p).isWrapped) continue;
          const f = aon(this.xterm.buffer.active, p, p, this.xterm.cols);
          if (!f.match(/^\s*\d/)) {
            d = f;
            break;
          }
        }
        if (!d) continue;
        const h = await this._linkResolver.resolveLink(this._processManager, d);
        if (h) {
          const p = IXi(h.uri, h.isDirectory, this._uriIdentityService, this._workspaceContextService),
            f = oon(t, this.xterm.cols, {
              startColumn: 1,
              startLineNumber: 1,
              endColumn: 1 + r.length,
              endLineNumber: 1
            }, e),
            g = {
              text: l,
              uri: h.uri,
              selection: {
                startLineNumber: parseInt(c),
                startColumn: u ? parseInt(u) : 1
              },
              disableTrimColon: !0,
              bufferRange: f,
              type: p
            };
          this._logService.trace("terminalMultiLineLinkDetector#detect verified link", g), i.push(g);
          break;
        }
      }
      if (i.length === 0) for (const s of VkI) {
        const a = r.match(s)?.groups;
        if (!a) continue;
        const l = a?.link,
          c = a?.toFileLine,
          u = a?.toFileCount;
        if (!l || c === void 0 || l.length > 1024) continue;
        this._logService.trace("terminalMultiLineLinkDetector#detect candidate", l);
        let d;
        for (let p = e - 1; p >= 0; p--) {
          if (this.xterm.buffer.active.getLine(p).isWrapped) continue;
          const g = aon(this.xterm.buffer.active, p, p, this.xterm.cols).match(/\+\+\+ b\/(?<path>.+)/);
          if (g) {
            d = g.groups?.path;
            break;
          }
        }
        if (!d) continue;
        const h = await this._linkResolver.resolveLink(this._processManager, d);
        if (h) {
          const p = IXi(h.uri, h.isDirectory, this._uriIdentityService, this._workspaceContextService),
            f = oon(t, this.xterm.cols, {
              startColumn: 1,
              startLineNumber: 1,
              endColumn: 1 + l.length,
              endLineNumber: 1
            }, e),
            g = {
              text: l,
              uri: h.uri,
              selection: {
                startLineNumber: parseInt(c),
                startColumn: 1,
                endLineNumber: parseInt(c) + parseInt(u)
              },
              bufferRange: f,
              type: p
            };
          this._logService.trace("terminalMultiLineLinkDetector#detect verified link", g), i.push(g);
          break;
        }
      }
      return i;
    }
  };
xXi.id = "multiline", xXi = Ae([F(3, K4), F(4, rh), F(5, kr)], xXi), Gs(), zv(), wu(), er();
function ALb(t) {
  return t.shiftKey;
}
function KkI(t, e, n) {
  return !e && !!n && Kxn(t);
}
var pZc = class extends Pt {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(), this._xterm = t, this._processInfo = e, this._linkResolver = i, this._configurationService = r, this._instantiationService = s, this._telemetryService = a, this._logService = c, this._tunnelService = u, this._storageService = d, this._standardLinkProviders = new Map(), this._linkProvidersDisposables = this.add(new Pt()), this._openers = new Map(), this._linkHoverInvalidationDisposable = this.add(new ei());
    let h = !0;
    switch (this._configurationService.getValue(Blt).enableFileLinks) {
      case "off":
      case !1:
        h = !1;
        break;
      case "notRemote":
        h = !this._processInfo.remoteAuthority;
        break;
    }
    h && (this._setupLinkDetector(xXi.id, this._instantiationService.createInstance(xXi, this._xterm, this._processInfo, this._linkResolver)), this._setupLinkDetector(lon.id, this._instantiationService.createInstance(lon, this._xterm, n, this._processInfo, this._linkResolver))), this._setupLinkDetector(l$n.id, this._instantiationService.createInstance(l$n, this._xterm, this._processInfo, this._linkResolver)), this._setupLinkDetector(c$n.id, this.add(this._instantiationService.createInstance(c$n, this._xterm)));
    const f = this._instantiationService.createInstance(aZc),
      g = this._instantiationService.createInstance(lZc),
      _ = this._instantiationService.createInstance(cZc);
    this._openers.set("LocalFile", f), this._openers.set("LocalFolderInWorkspace", g), this._openers.set("LocalFolderOutsideWorkspace", _), this._openers.set("Search", this._instantiationService.createInstance(uZc, n, this._processInfo.initialCwd, f, g, () => this._processInfo.os || Hf)), this._openers.set("Url", this._instantiationService.createInstance(dZc, !!this._processInfo.remoteAuthority, f, g, _)), this._registerStandardLinkProviders();
    let b, y;
    this.add(On(() => {
      this._clearLinkProviders(), b?.dispose(), y?.dispose();
    })), this._xterm.options.linkHandler = {
      allowNonHttpProtocols: !0,
      activate: async (S, k) => {
        if (!this._isLinkActivationModifierDown(S)) return;
        const w = k.indexOf(":");
        if (w === -1) throw new Error(`Could not find scheme in link "${k}"`);
        const T = k.substring(0, w);
        l.config.allowedLinkSchemes.indexOf(T) === -1 && !(await new Promise(A => {
          o.prompt(ii.Warning, D(10774, null, T), [{
            label: D(10775, null, T),
            run: () => {
              const P = [...l.config.allowedLinkSchemes, T];
              this._configurationService.updateValue("terminal.integrated.allowedLinkSchemes", P), A(!0);
            }
          }], {
            onCancel: () => A(!1)
          });
        })) || this._openers.get("Url")?.open({
          type: "Url",
          text: k,
          bufferRange: null,
          uri: st.parse(k)
        }, {
          forceExternal: ALb(S)
        });
      },
      hover: (S, k, w) => {
        b?.dispose(), b = void 0, y?.dispose(), y = new Wu(() => {
          const T = this._xterm._core,
            I = {
              width: T._renderService.dimensions.css.cell.width,
              height: T._renderService.dimensions.css.cell.height
            },
            A = {
              width: this._xterm.cols,
              height: this._xterm.rows
            };
          b = this._showHover({
            viewportRange: wLb(w, this._xterm.buffer.active.viewportY),
            cellDimensions: I,
            terminalDimensions: A
          }, this._getLinkHoverString(k, k), void 0, P => this._xterm.options.linkHandler?.activate(S, P, w)), y?.dispose(), y = void 0;
        }, this._configurationService.getValue("workbench.hover.delay")), y.schedule();
      }
    };
  }
  _setupLinkDetector(t, e, n = !1) {
    const i = this.add(this._instantiationService.createInstance(iZc, e));
    return this.add(i.onDidActivateLink(r => {
      r.event?.preventDefault();
      const s = r.event && !(r.event instanceof gus) ? r.event : void 0;
      s && !this._isLinkActivationModifierDown(s) || (r.link.activate ? r.link.activate(r.link.text) : this._openLink(r.link, {
        forceExternal: s !== void 0 && ALb(s)
      }));
    })), this.add(i.onDidShowHover(r => this._tooltipCallback(r.link, r.viewportRange, r.modifierDownCallback, r.modifierUpCallback))), n || this._standardLinkProviders.set(t, i), i;
  }
  async _openLink(t, e) {
    this._logService.debug("Opening link", t);
    const n = this._openers.get(t.type);
    if (!n) throw new Error(`No matching opener for link type "${t.type}"`);
    await n.open(t, e);
  }
  async openRecentLink(t) {
    let e,
      n = this._xterm.buffer.active.length;
    for (; (!e || e.length === 0) && n >= this._xterm.buffer.active.viewportY;) e = await this._getLinksForType(n, t), n--;
    if (!e || e.length < 1) return;
    const i = new gus(Mr.CLICK);
    return e[0].activate(i, e[0].text), e[0];
  }
  async getLinks() {
    const t = [];
    for (let o = this._xterm.buffer.active.viewportY + this._xterm.rows - 1; o >= this._xterm.buffer.active.viewportY; o--) t.push(this._getLinksForLine(o));
    const e = await Promise.all(t),
      n = {
        wordLinks: [],
        webLinks: [],
        fileLinks: [],
        folderLinks: []
      };
    for (const o of e) if (o) {
      const {
        wordLinks: a,
        webLinks: l,
        fileLinks: c,
        folderLinks: u
      } = o;
      a?.length && n.wordLinks.push(...a.reverse()), l?.length && n.webLinks.push(...l.reverse()), c?.length && n.fileLinks.push(...c.reverse()), u?.length && n.folderLinks.push(...u.reverse());
    }
    const i = [];
    for (let o = this._xterm.buffer.active.viewportY - 1; o >= 0; o--) i.push(this._getLinksForLine(o));
    const r = [];
    for (let o = this._xterm.buffer.active.length - 1; o >= this._xterm.buffer.active.viewportY + this._xterm.rows; o--) r.push(this._getLinksForLine(o));
    const s = Promise.all(i).then(async o => {
      const a = await Promise.all(r),
        l = {
          wordLinks: [...n.wordLinks],
          webLinks: [...n.webLinks],
          fileLinks: [...n.fileLinks],
          folderLinks: [...n.folderLinks]
        };
      for (const c of [...a, ...o]) if (c) {
        const {
          wordLinks: u,
          webLinks: d,
          fileLinks: h,
          folderLinks: p
        } = c;
        u?.length && l.wordLinks.push(...u.reverse()), d?.length && l.webLinks.push(...d.reverse()), h?.length && l.fileLinks.push(...h.reverse()), p?.length && l.folderLinks.push(...p.reverse());
      }
      return l;
    });
    return {
      viewport: n,
      all: s
    };
  }
  async _getLinksForLine(t) {
    const e = await this._getLinksForType(t, "word"),
      n = await this._getLinksForType(t, "url"),
      i = await this._getLinksForType(t, "localFile"),
      r = await this._getLinksForType(t, "localFolder"),
      s = new Set();
    let o;
    if (e) {
      o = [];
      for (const a of e) !s.has(a.text) && a.text.length > 1 && (o.push(a), s.add(a.text));
    }
    return {
      wordLinks: o,
      webLinks: n,
      fileLinks: i,
      folderLinks: r
    };
  }
  async _getLinksForType(t, e) {
    switch (e) {
      case "word":
        return await new Promise(n => this._standardLinkProviders.get(c$n.id)?.provideLinks(t, n));
      case "url":
        return await new Promise(n => this._standardLinkProviders.get(l$n.id)?.provideLinks(t, n));
      case "localFile":
        return (await new Promise(i => this._standardLinkProviders.get(lon.id)?.provideLinks(t, i)))?.filter(i => i.type === "LocalFile");
      case "localFolder":
        return (await new Promise(i => this._standardLinkProviders.get(lon.id)?.provideLinks(t, i)))?.filter(i => i.type === "LocalFolderInWorkspace");
    }
  }
  _tooltipCallback(t, e, n, i) {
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
      viewportRange: e,
      cellDimensions: s,
      terminalDimensions: o,
      modifierDownCallback: n,
      modifierUpCallback: i
    }, this._getLinkHoverString(t.text, t.label), t.actions, a => t.activate(void 0, a), t);
  }
  _showHover(t, e, n, i, r) {
    if (this._widgetManager) {
      const s = this._instantiationService.createInstance(hZc, t, e, n, i),
        o = this._widgetManager.attachWidget(s);
      if (o) {
        const a = new Pt();
        return a.add(o), r && a.add(r.onInvalidated(() => a.dispose())), this._linkHoverInvalidationDisposable.value = a, a;
      }
    }
  }
  setWidgetManager(t) {
    this._widgetManager = t;
  }
  _clearLinkProviders() {
    this._linkProvidersDisposables.clear();
  }
  _registerStandardLinkProviders() {
    const t = async i => this.externalProvideLinksCb?.(i),
      e = "extension-0",
      n = this._setupLinkDetector(e, new xkI(e, this._xterm, t), !0);
    this._linkProvidersDisposables.add(this._xterm.registerLinkProvider(n));
    for (const i of this._standardLinkProviders.values()) this._linkProvidersDisposables.add(this._xterm.registerLinkProvider(i));
  }
  _isLinkActivationModifierDown(t) {
    return this._configurationService.getValue("editor").multiCursorModifier === "ctrlCmd" ? !!t.altKey : vr ? t.metaKey : t.ctrlKey;
  }
  _getLinkHoverString(t, e) {
    const n = this._configurationService.getValue("editor");
    let i = "";
    n.multiCursorModifier === "ctrlCmd" ? vr ? i = D(10776, null) : i = D(10777, null) : vr ? i = D(10778, null) : i = D(10779, null);
    let r = D(10780, null),
      s = "";
    try {
      const a = st.parse(t);
      this._tunnelService.canTunnel(a) && (r = D(10781, null)), KkI(a, !!this._processInfo.remoteAuthority, Lh(this._storageService, "autoOpenLocalhostUrls")) && (s = D(10782, null));
    } catch {}
    const o = new zg("", !0);
    return e && (e = o.appendText(e).value, o.value = ""), t && (t = o.appendText(t).value, o.value = ""), e = e || r, t = t || e, /(\s|&nbsp;)/.test(t) && (t = D(10783, null)), o.appendLink(t, e).appendMarkdown(` (${i}${s})`);
  }
};
pZc = Ae([F(4, fi), F(5, _n), F(6, $r), F(7, Ov), F(8, IJ), F(9, K4), F(10, e5), F(11, yi)], pZc), E(), qn(), qt(), Lt(), Gu(), xv(), Ve(), Xn(), _Kt(), Xf(), Rr(), kt();
var mZc = class extends Pt {
  constructor(t, e, n, i) {
    super(), this._accessibleViewService = t, this._labelService = n, this._quickInputService = i, this._editorSequencer = new pAe(), this._onDidRequestMoreLinks = this.add(new Ze()), this.onDidRequestMoreLinks = this._onDidRequestMoreLinks.event, this._terminalScrollStateSaved = !1, this._editorViewState = this.add(e.createInstance(uAi));
  }
  async show(t, e) {
    this._instance = t;
    const n = await Promise.race([e.all, pd(500)]),
      i = typeof n == "object",
      r = i ? n : e.viewport,
      s = r.wordLinks ? await this._generatePicks(r.wordLinks) : void 0,
      o = r.fileLinks ? await this._generatePicks(r.fileLinks) : void 0,
      a = r.folderLinks ? await this._generatePicks(r.folderLinks) : void 0,
      l = r.webLinks ? await this._generatePicks(r.webLinks) : void 0,
      c = [];
    l && (c.push({
      type: "separator",
      label: D(10784, null)
    }), c.push(...l)), o && (c.push({
      type: "separator",
      label: D(10785, null)
    }), c.push(...o)), a && (c.push({
      type: "separator",
      label: D(10786, null)
    }), c.push(...a)), s && (c.push({
      type: "separator",
      label: D(10787, null)
    }), c.push(...s));
    const u = this._quickInputService.createQuickPick({
        useSeparators: !0
      }),
      d = new Pt();
    d.add(u), u.items = c, u.placeholder = D(10788, null), u.sortByLabel = !1, u.show(), u.activeItems.length > 0 && this._previewItem(u.activeItems[0]);
    let h = !1;
    return i || d.add(sn.once(u.onDidChangeValue)(async () => {
      const p = await e.all;
      if (h) return;
      const f = [...(p.fileLinks ?? []), ...(p.folderLinks ?? []), ...(p.webLinks ?? [])],
        g = p.wordLinks ? await this._generatePicks(p.wordLinks, f) : void 0,
        _ = p.fileLinks ? await this._generatePicks(p.fileLinks) : void 0,
        b = p.folderLinks ? await this._generatePicks(p.folderLinks) : void 0,
        y = p.webLinks ? await this._generatePicks(p.webLinks) : void 0,
        S = [];
      y && (S.push({
        type: "separator",
        label: D(10789, null)
      }), S.push(...y)), _ && (S.push({
        type: "separator",
        label: D(10790, null)
      }), S.push(..._)), b && (S.push({
        type: "separator",
        label: D(10791, null)
      }), S.push(...b)), g && (S.push({
        type: "separator",
        label: D(10792, null)
      }), S.push(...g)), u.items = S;
    })), d.add(u.onDidChangeActive(async () => {
      const [p] = u.activeItems;
      this._previewItem(p);
    })), new Promise(p => {
      d.add(u.onDidHide(({
        reason: f
      }) => {
        if (this._terminalScrollStateSaved) {
          const g = this._instance?.xterm?.markTracker;
          g && (g.restoreScrollState(), g.clear(), this._terminalScrollStateSaved = !1);
        }
        f === Az.Gesture && this._editorViewState.restore(), d.dispose(), u.selectedItems.length === 0 && this._accessibleViewService.showLastProvider("terminal"), p();
      })), d.add(sn.once(u.onDidAccept)(() => {
        if (this._terminalScrollStateSaved) {
          const _ = this._instance?.xterm?.markTracker;
          _ && (_.restoreScrollState(), _.clear(), this._terminalScrollStateSaved = !1);
        }
        h = !0;
        const f = new gus(Mr.CLICK),
          g = u.activeItems?.[0];
        g && "link" in g && g.link.activate(f, g.label), d.dispose(), p();
      }));
    });
  }
  async _generatePicks(t, e) {
    if (!t) return;
    const n = new Set(),
      i = new Set(),
      r = [];
    for (const s of t) {
      let o = s.text;
      if (!n.has(o) && (!e || !e.some(a => a.text === o))) {
        n.add(o);
        let a;
        if ("uri" in s && s.uri) {
          if ((s.type === "LocalFile" || s.type === "LocalFolderInWorkspace" || s.type === "LocalFolderOutsideWorkspace") && (o = _8(s.uri), a = this._labelService.getUriLabel(Dc(s.uri), {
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
  _previewItem(t) {
    if (!t || !("link" in t) || !t.link) return;
    const e = t.link;
    this._previewItemInTerminal(e), !(!("uri" in e) || !e.uri) && e.type === "LocalFile" && this._previewItemInEditor(e);
  }
  _previewItemInEditor(t) {
    const e = t.parsedLink ? t.parsedLink.suffix : sZc(t.text),
      n = e?.row === void 0 ? void 0 : {
        startLineNumber: e.row ?? 1,
        startColumn: e.col ?? 1,
        endLineNumber: e.rowEnd,
        endColumn: e.colEnd
      };
    this._editorViewState.set(), this._editorSequencer.queue(async () => {
      await this._editorViewState.openTransientEditor({
        resource: t.uri,
        options: {
          preserveFocus: !0,
          revealIfOpened: !0,
          ignoreError: !0,
          selection: n
        }
      });
    });
  }
  _previewItemInTerminal(t) {
    const e = this._instance?.xterm;
    e && (this._terminalScrollStateSaved || (e.markTracker.saveScrollState(), this._terminalScrollStateSaved = !0), e.markTracker.revealRange(t.range));
  }
};
mZc = Ae([F(0, Uee), F(1, _n), F(2, Kp), F(3, Pl)], mZc), E(), Sn(), Yi(), Ri(), fs(), Gl(), Ns();
var fZc = class {
  constructor(t) {
    this._fileService = t, this._resolvedLinkCaches = new Map();
  }
  async resolveLink(t, e, n) {
    n && n.scheme === Mt.file && t.remoteAuthority && (n = n.with({
      scheme: Mt.vscodeRemote,
      authority: t.remoteAuthority
    }));
    let i = this._resolvedLinkCaches.get(t.remoteAuthority ?? "");
    i || (i = new YkI(), this._resolvedLinkCaches.set(t.remoteAuthority ?? "", i));
    const r = i.get(n || e);
    if (r !== void 0) return r;
    if (n) try {
      const o = await this._fileService.stat(n),
        a = {
          uri: n,
          link: e,
          isDirectory: o.isDirectory
        };
      return i.set(n, a), a;
    } catch {
      return i.set(n, null), null;
    }
    let s = RkI(e);
    if (s = PkI(s), s.length === 0) return i.set(e, null), null;
    if (La && e.match(/^\/mnt\/[a-z]/i) && t.backend) s = await t.backend.getWslPath(s, "unix-to-win");else if (!(La && e.match(/^(?:\/\/|\\\\)wsl(?:\$|\.localhost)(\/|\\)/))) {
      const o = this._preprocessPath(s, t.initialCwd, t.os, t.userHome);
      if (!o) return i.set(e, null), null;
      s = o;
    }
    try {
      let o;
      t.remoteAuthority ? o = st.from({
        scheme: Mt.vscodeRemote,
        authority: t.remoteAuthority,
        path: s
      }) : o = st.file(s);
      try {
        const a = await this._fileService.stat(o),
          l = {
            uri: o,
            link: e,
            isDirectory: a.isDirectory
          };
        return i.set(e, l), l;
      } catch {
        return i.set(e, null), null;
      }
    } catch {
      return i.set(e, null), null;
    }
  }
  _preprocessPath(t, e, n, i) {
    const r = this._getOsPath(n);
    if (t.charAt(0) === "~") {
      if (!i) return null;
      t = r.join(i, t.substring(1));
    } else if (t.charAt(0) !== "/" && t.charAt(0) !== "~") if (n === Ju.Windows) {
      if (!t.match("^" + oZc) && !t.startsWith("\\\\?\\")) {
        if (!e) return null;
        t = r.join(e, t);
      } else t = t.replace(/^\\\\\?\\/, "");
    } else {
      if (!e) return null;
      t = r.join(e, t);
    }
    return t = r.normalize(t), t;
  }
  _getOsPath(t) {
    return (t ?? Hf) === Ju.Windows ? Xw : Cd;
  }
};
fZc = Ae([F(0, Vr)], fZc);
var YkI = class {
    constructor() {
      this._cache = new Map(), this._cacheTilTimeout = 0;
    }
    set(t, e) {
      this._cacheTilTimeout && Ut.clearTimeout(this._cacheTilTimeout), this._cacheTilTimeout = Ut.setTimeout(() => this._cache.clear(), 1e4), this._cache.set(this._getKey(t), e);
    }
    get(t) {
      return this._cache.get(this._getKey(t));
    }
    _getKey(t) {
      return st.isUri(t) ? t.toString() : t;
    }
  },
  gmt = class extends Pt {
    constructor(t, e, n) {
      super(), this._ctx = t, this._instantiationService = e, this._terminalLinkProviderService = n, this._linkResolver = this._instantiationService.createInstance(fZc);
    }
    static get(t) {
      return t.getContribution(gmt.ID);
    }
    xtermReady(t) {
      const e = this._linkManager = this.add(this._instantiationService.createInstance(pZc, t.raw, this._ctx.processManager, this._ctx.instance.capabilities, this._linkResolver));
      if (FGf(this._ctx.processManager)) {
        const i = e.add(sn.once(this._ctx.processManager.onProcessReady)(() => {
          e.setWidgetManager(this._ctx.widgetManager), e.delete(i);
        }));
      } else e.setWidgetManager(this._ctx.widgetManager);
      const n = this._ctx.instance;
      if (!tfl(n)) {
        for (const i of this._terminalLinkProviderService.linkProviders) e.externalProvideLinksCb = i.provideLinks.bind(i, n);
        e.add(this._terminalLinkProviderService.onDidAddLinkProvider(i => {
          e.externalProvideLinksCb = i.provideLinks.bind(i, n);
        })), e.add(this._terminalLinkProviderService.onDidRemoveLinkProvider(() => e.externalProvideLinksCb = void 0));
      }
    }
    async showLinkQuickpick(t) {
      this._terminalLinkQuickpick || (this._terminalLinkQuickpick = this.add(this._instantiationService.createInstance(mZc)), this.add(this._terminalLinkQuickpick.onDidRequestMoreLinks(() => {
        this.showLinkQuickpick(!0);
      })));
      const e = await this._getLinks();
      return await this._terminalLinkQuickpick.show(this._ctx.instance, e);
    }
    async _getLinks() {
      if (!this._linkManager) throw new Error("terminal links are not ready, cannot generate link quick pick");
      return this._linkManager.getLinks();
    }
    async openRecentLink(t) {
      if (!this._linkManager) throw new Error("terminal links are not ready, cannot open a link");
      this._linkManager.openRecentLink(t);
    }
  };
gmt.ID = "terminal.link", gmt = Ae([F(1, _n), F(2, q7c)], gmt), E(), qt();
var XkI = class {
  constructor() {
    this._linkProviders = new Set(), this._onDidAddLinkProvider = new Ze(), this._onDidRemoveLinkProvider = new Ze();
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
  registerLinkProvider(t) {
    const e = [];
    return this._linkProviders.add(t), this._onDidAddLinkProvider.fire(t), {
      dispose: () => {
        for (const n of e) n.dispose();
        this._linkProviders.delete(t), this._onDidRemoveLinkProvider.fire(t);
      }
    };
  }
};
Cn(q7c, XkI, 1), RX(gmt.ID, gmt, !0);
var gZc = jg.actionCategory;
ER({
  id: "workbench.action.terminal.openDetectedLink",
  title: xt(10765, "Open Detected Link..."),
  f1: !0,
  category: gZc,
  precondition: is.terminalHasBeenCreated,
  keybinding: [{
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyO,
    weight: 201,
    when: is.focus
  }, {
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyG,
    weight: 201,
    when: ft.and(q4, ft.equals(TJ.key, "terminal"))
  }],
  run: t => gmt.get(t)?.showLinkQuickpick()
}), ER({
  id: "workbench.action.terminal.openUrlLink",
  title: xt(10766, "Open Last URL Link"),
  metadata: {
    description: xt(10767, "Opens the last detected URL/URI link in the terminal")
  },
  f1: !0,
  category: gZc,
  precondition: is.terminalHasBeenCreated,
  run: t => gmt.get(t)?.openRecentLink("url")
}), ER({
  id: "workbench.action.terminal.openFileLink",
  title: xt(10768, "Open Last Local File Link"),
  f1: !0,
  category: gZc,
  precondition: is.terminalHasBeenCreated,
  run: t => gmt.get(t)?.openRecentLink("localFile")
}), E(), qn(), Ve(), ur(), Gs(), UC(), PX(), E(), gu(), Xn(), za(), Ve(), Lt(), Gs();