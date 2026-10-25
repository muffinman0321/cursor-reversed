function Rc(t) {
  let e = ma.workspace.textDocuments.find(n => n.uri.toString() === t.toString());
  if (e) return Nn(e);
  if (t.scheme === ct.notebookCell) {
    for (let n of ma.workspace.notebookDocuments) for (let r of n.getCells()) if (r.kind === ma.NotebookCellKind.Markup && Nn(r.document)) return !0;
    return !1;
  }
  return vc.includes(ze.extname(t).toLowerCase().replace(".", ""));
}
var lr = Se(require("vscode"));
function ga(t) {
  let e = [];
  for (let n of t) try {
    n.dispose();
  } catch (r) {
    e.push(r);
  }
  if (e.length === 1) throw e[0];
  if (e.length > 1) throw new AggregateError(e, "Encountered errors while disposing of store");
}
var Ft = class {
  constructor() {
    this._isDisposed = !1;
    this._disposables = [];
  }
  dispose() {
    this._isDisposed || (this._isDisposed = !0, ga(this._disposables));
  }
  _register(e) {
    return this._isDisposed ? e.dispose() : this._disposables.push(e), e;
  }
  get isDisposed() {
    return this._isDisposed;
  }
};
var rq = t => t.toString(),
  cr = class {
    constructor(e = rq) {
      this._map = new Map();
      this._toKey = e;
    }
    set(e, n) {
      return this._map.set(this._toKey(e), {
        uri: e,
        value: n
      }), this;
    }
    get(e) {
      return this._map.get(this._toKey(e))?.value;
    }
    has(e) {
      return this._map.has(this._toKey(e));
    }
    get size() {
      return this._map.size;
    }
    clear() {
      this._map.clear();
    }
    delete(e) {
      return this._map.delete(this._toKey(e));
    }
    *values() {
      for (let e of this._map.values()) yield e.value;
    }
    *keys() {
      for (let e of this._map.values()) yield e.uri;
    }
    *entries() {
      for (let e of this._map.values()) yield [e.uri, e.value];
    }
    [Symbol.iterator]() {
      return this.entries();
    }
  };
var yc = class {
  constructor() {
    this._fileWatchers = new Map();
    this._dirWatchers = new cr();
  }
  create(e, n, r, i) {
    if (!lr.workspace.fs.isWritableFileSystem(n.scheme)) return;
    let o = lr.workspace.createFileSystemWatcher(new lr.RelativePattern(n, "*"), !i.create, !i.change, !i.delete),
      a = [];
    if (this._fileWatchers.set(e, {
      watcher: o,
      dirWatchers: a
    }), i.create && o.onDidCreate(i.create), i.change && o.onDidChange(i.change), i.delete && o.onDidDelete(i.delete), r && n.scheme !== ct.untitled) for (let s = ze.dirname(n); s.path.length > 1; s = ze.dirname(s)) {
      let c = [],
        l = this._dirWatchers.get(s);
      if (!l) {
        let d = new lr.RelativePattern(ze.dirname(s), ze.basename(s));
        l = {
          refCount: 0,
          watcher: lr.workspace.createFileSystemWatcher(d, !i.create, !0, !i.delete)
        }, this._dirWatchers.set(s, l);
      }
      l.refCount++, i.create && c.push(l.watcher.onDidCreate(async () => {
        try {
          (await lr.workspace.fs.stat(n)).type === lr.FileType.File && i.create();
        } catch {}
      })), i.delete && c.push(l.watcher.onDidDelete(i.delete)), a.push({
        uri: s,
        disposables: c
      });
    }
  }
  delete(e) {
    let n = this._fileWatchers.get(e);
    if (n) {
      for (let r of n.dirWatchers) {
        ga(r.disposables);
        let i = this._dirWatchers.get(r.uri);
        i && --i.refCount <= 0 && (i.watcher.dispose(), this._dirWatchers.delete(r.uri));
      }
      n.watcher.dispose();
    }
    this._fileWatchers.delete(e);
  }
};
var Oc = class t {
    constructor(e, n, r, i) {
      this._uri = e, this._languageId = n, this._version = r, this._content = i, this._lineOffsets = void 0;
    }
    get uri() {
      return this._uri;
    }
    get languageId() {
      return this._languageId;
    }
    get version() {
      return this._version;
    }
    getText(e) {
      if (e) {
        let n = this.offsetAt(e.start),
          r = this.offsetAt(e.end);
        return this._content.substring(n, r);
      }
      return this._content;
    }
    update(e, n) {
      for (let r of e) if (t.isIncremental(r)) {
        let i = QT(r.range),
          o = this.offsetAt(i.start),
          a = this.offsetAt(i.end);
        this._content = this._content.substring(0, o) + r.text + this._content.substring(a, this._content.length);
        let s = Math.max(i.start.line, 0),
          c = Math.max(i.end.line, 0),
          l = this._lineOffsets,
          d = zT(r.text, !1, o);
        if (c - s === d.length) for (let u = 0, p = d.length; u < p; u++) l[u + s + 1] = d[u];else d.length < 1e4 ? l.splice(s + 1, c - s, ...d) : this._lineOffsets = l = l.slice(0, s + 1).concat(d, l.slice(c + 1));
        let _ = r.text.length - (a - o);
        if (_ !== 0) for (let u = s + 1 + d.length, p = l.length; u < p; u++) l[u] = l[u] + _;
      } else if (t.isFull(r)) this._content = r.text, this._lineOffsets = void 0;else throw new Error("Unknown change event received");
      this._version = n;
    }
    getLineOffsets() {
      return this._lineOffsets === void 0 && (this._lineOffsets = zT(this._content, !0)), this._lineOffsets;
    }
    positionAt(e) {
      e = Math.max(Math.min(e, this._content.length), 0);
      let n = this.getLineOffsets(),
        r = 0,
        i = n.length;
      if (i === 0) return {
        line: 0,
        character: e
      };
      for (; r < i;) {
        let a = Math.floor((r + i) / 2);
        n[a] > e ? i = a : r = a + 1;
      }
      let o = r - 1;
      return e = this.ensureBeforeEOL(e, n[o]), {
        line: o,
        character: e - n[o]
      };
    }
    offsetAt(e) {
      let n = this.getLineOffsets();
      if (e.line >= n.length) return this._content.length;
      if (e.line < 0) return 0;
      let r = n[e.line];
      if (e.character <= 0) return r;
      let i = e.line + 1 < n.length ? n[e.line + 1] : this._content.length,
        o = Math.min(r + e.character, i);
      return this.ensureBeforeEOL(o, r);
    }
    ensureBeforeEOL(e, n) {
      for (; e > n && KT(this._content.charCodeAt(e - 1));) e--;
      return e;
    }
    get lineCount() {
      return this.getLineOffsets().length;
    }
    static isIncremental(e) {
      let n = e;
      return n != null && typeof n.text == "string" && n.range !== void 0 && (n.rangeLength === void 0 || typeof n.rangeLength == "number");
    }
    static isFull(e) {
      let n = e;
      return n != null && typeof n.text == "string" && n.range === void 0 && n.rangeLength === void 0;
    }
  },
  Nc;
(function (t) {
  function e(i, o, a, s) {
    return new Oc(i, o, a, s);
  }
  t.create = e;
  function n(i, o, a) {
    if (i instanceof Oc) return i.update(o, a), i;
    throw new Error("TextDocument.update: document must be created by TextDocument.create");
  }
  t.update = n;
  function r(i, o) {
    let a = i.getText(),
      s = mg(o.map(iq), (d, _) => {
        let u = d.range.start.line - _.range.start.line;
        return u === 0 ? d.range.start.character - _.range.start.character : u;
      }),
      c = 0,
      l = [];
    for (let d of s) {
      let _ = i.offsetAt(d.range.start);
      if (_ < c) throw new Error("Overlapping edit");
      _ > c && l.push(a.substring(c, _)), d.newText.length && l.push(d.newText), c = i.offsetAt(d.range.end);
    }
    return l.push(a.substr(c)), l.join("");
  }
  t.applyEdits = r;
})(Nc || (Nc = {}));
function mg(t, e) {
  if (t.length <= 1) return t;
  let n = t.length / 2 | 0,
    r = t.slice(0, n),
    i = t.slice(n);
  mg(r, e), mg(i, e);
  let o = 0,
    a = 0,
    s = 0;
  for (; o < r.length && a < i.length;) e(r[o], i[a]) <= 0 ? t[s++] = r[o++] : t[s++] = i[a++];
  for (; o < r.length;) t[s++] = r[o++];
  for (; a < i.length;) t[s++] = i[a++];
  return t;
}
function zT(t, e, n = 0) {
  let r = e ? [n] : [];
  for (let i = 0; i < t.length; i++) {
    let o = t.charCodeAt(i);
    KT(o) && (o === 13 && i + 1 < t.length && t.charCodeAt(i + 1) === 10 && i++, r.push(n + i + 1));
  }
  return r;
}
function KT(t) {
  return t === 13 || t === 10;
}
function QT(t) {
  let e = t.start,
    n = t.end;
  return e.line > n.line || e.line === n.line && e.character > n.character ? {
    start: n,
    end: e
  } : t;
}
function iq(t) {
  let e = QT(t.range);
  return e !== t.range ? {
    newText: t.newText,
    range: e
  } : t;
}
var XT = Se(require("vscode")),
  Ki = class {
    constructor(e, n, r = 0) {
      this.uri = e, this.version = r, this._doc = Nc.create(this.uri.toString(), "markdown", 0, n);
    }
    getText(e) {
      return this._doc.getText(e);
    }
    positionAt(e) {
      let n = this._doc.positionAt(e);
      return new XT.Position(n.line, n.character);
    }
  };
var En = Se(bc()),
  ZT = new En.RequestType("markdown/parse"),
  jT = new En.RequestType("markdown/fs/readFile"),
  JT = new En.RequestType("markdown/fs/readDirectory"),
  eb = new En.RequestType("markdown/fs/stat"),
  tb = new En.RequestType("markdown/fs/watcher/create"),
  nb = new En.RequestType("markdown/fs/watcher/delete"),
  rb = new En.RequestType("markdown/findMarkdownFilesInWorkspace"),
  ib = new En.RequestType("markdown/getReferencesToFileInWorkspace"),
  ob = new En.RequestType("markdown/getEditForFileRenames"),
  ab = new En.RequestType("markdown/prepareUpdatePastedLinks"),
  sb = new En.RequestType("markdown/getUpdatePastedLinksEdit"),
  cb = new En.RequestType("markdown/fs/watcher/onChange"),
  lb = new En.RequestType("markdown/resolveLinkTarget");
var Qi = Se(require("vscode"));
var Ic = class extends Ft {
  constructor() {
    super();
    this._documentCache = new cr();
    this._utf8Decoder = new TextDecoder("utf-8");
    this._watcher = this._register(Qi.workspace.createFileSystemWatcher("**/*.md")), this._register(this._watcher.onDidChange(async n => {
      this._documentCache.delete(n);
    })), this._register(this._watcher.onDidDelete(n => {
      this._documentCache.delete(n);
    })), this._register(Qi.workspace.onDidOpenTextDocument(n => {
      this._documentCache.delete(n.uri);
    })), this._register(Qi.workspace.onDidCloseTextDocument(n => {
      this._documentCache.delete(n.uri);
    }));
  }
  _isRelevantMarkdownDocument(n) {
    return Nn(n) && n.uri.scheme !== "vscode-bulkeditpreview";
  }
  async getOrLoadMarkdownDocument(n) {
    let r = this._documentCache.get(n);
    if (r) return r;
    let i = Qi.workspace.textDocuments.find(o => this._isRelevantMarkdownDocument(o) && o.uri.toString() === n.toString());
    if (i) return this._documentCache.set(n, i), i;
    if (Rc(n)) try {
      let o = await Qi.workspace.fs.readFile(n),
        a = this._utf8Decoder.decode(o),
        s = new Ki(n, a, 0);
      return this._documentCache.set(n, s), s;
    } catch {
      return;
    }
  }
};
var gg = class {
  constructor(e, n) {
    this._client = e;
    this._workspace = n;
  }
  dispose() {
    this._client.stop(), this._workspace.dispose();
  }
  resolveLinkTarget(e, n) {
    return this._client.sendRequest(lb, {
      linkText: e,
      uri: n.toString()
    });
  }
  getEditForFileRenames(e, n) {
    return this._client.sendRequest(ob, e, n);
  }
  getReferencesToFileInWorkspace(e, n) {
    return this._client.sendRequest(ib, {
      uri: e.toString()
    }, n);
  }
  prepareUpdatePastedLinks(e, n, r) {
    return this._client.sendRequest(ab, {
      uri: e.toString(),
      ranges: n.map(i => Xi.Range.create(i.start.line, i.start.character, i.end.line, i.end.character))
    }, r);
  }
  getUpdatePastedLinksEdit(e, n, r, i) {
    return this._client.sendRequest(sb, {
      metadata: r,
      pasteIntoDoc: e.toString(),
      edits: n.map(o => Xi.TextEdit.replace(o.range, o.newText))
    }, i);
  }
};
async function db(t, e) {
  let n = `**/*.{${vc.join(",")}}`,
    r = {
      documentSelector: [{
        language: "markdown"
      }],
      synchronize: {
        configurationSection: ["markdown"],
        fileEvents: lt.workspace.createFileSystemWatcher(n)
      },
      initializationOptions: {
        markdownFileExtensions: vc,
        i10lLocation: lt.l10n.uri?.toJSON()
      },
      diagnosticPullOptions: {
        onChange: !0,
        onTabs: !0,
        match(c, l) {
          return Rc(l);
        }
      },
      markdown: {
        supportHtml: !0
      }
    },
    i = t("markdown", lt.l10n.t("Markdown Language Server"), r);
  i.registerProposedFeatures();
  let o = i.getFeature(Xi.NotebookDocumentSyncRegistrationType.method);
  o !== void 0 && o.register({
    id: String(Date.now()),
    registerOptions: {
      notebookSelector: [{
        notebook: "*",
        cells: [{
          language: "markdown"
        }]
      }]
    }
  });
  let a = new Ic();
  i.onRequest(ZT, async c => {
    let l = lt.Uri.parse(c.uri);
    if (typeof c.text == "string") return e.tokenize(new Ki(l, c.text, -1));
    {
      let d = await a.getOrLoadMarkdownDocument(l);
      return d ? e.tokenize(d) : [];
    }
  }), i.onRequest(jT, async c => {
    let l = lt.Uri.parse(c.uri);
    return Array.from(await lt.workspace.fs.readFile(l));
  }), i.onRequest(eb, async c => {
    let l = lt.Uri.parse(c.uri);
    try {
      return {
        isDirectory: (await lt.workspace.fs.stat(l)).type === lt.FileType.Directory
      };
    } catch {
      return;
    }
  }), i.onRequest(JT, async c => {
    let l = lt.Uri.parse(c.uri);
    return (await lt.workspace.fs.readDirectory(l)).map(([_, u]) => [_, {
      isDirectory: u === lt.FileType.Directory
    }]);
  }), i.onRequest(rb, async () => (await lt.workspace.findFiles(n, "**/node_modules/**")).map(c => c.toString()));
  let s = new yc();
  return i.onRequest(tb, async c => {
    let l = c.id,
      d = lt.Uri.parse(c.uri),
      _ = u => {
        i.sendRequest(cb, {
          id: l,
          uri: c.uri,
          kind: u
        });
      };
    s.create(l, d, c.watchParentDirs, {
      create: c.options.ignoreCreate ? void 0 : () => _("create"),
      change: c.options.ignoreChange ? void 0 : () => _("change"),
      delete: c.options.ignoreDelete ? void 0 : () => _("delete")
    });
  }), i.onRequest(nb, async c => {
    s.delete(c.id);
  }), lt.commands.registerCommand("vscodeMarkdownLanguageservice.open", (c, l) => lt.commands.executeCommand("vscode.open", c, l)), lt.commands.registerCommand("vscodeMarkdownLanguageservice.rename", (c, l) => lt.commands.executeCommand("editor.action.rename", [lt.Uri.from(c), new lt.Position(l.line, l.character)])), await i.start(), new gg(i, a);
}
var pl = Se(require("vscode"));
var Dc = Se(require("vscode")),
  Ac = class {
    constructor() {
      this._commands = new Map();
    }
    dispose() {
      for (let e of this._commands.values()) e.dispose();
      this._commands.clear();
    }
    register(e) {
      return this._registerCommand(e.id, e.execute, e), new Dc.Disposable(() => {
        this._commands.delete(e.id);
      });
    }
    _registerCommand(e, n, r) {
      this._commands.has(e) || this._commands.set(e, Dc.commands.registerCommand(e, n, r));
    }
  };
var pt = Se(require("vscode"));
var wc = class {
    constructor(e, n) {
      this._globalState = e;
      this._workspaceState = n;
      this._old_trusted_workspace_key = "trusted_preview_workspace:";
      this._security_level_key = "preview_security_level:";
      this._should_disable_security_warning_key = "preview_should_show_security_warning:";
    }
    getSecurityLevelForResource(e) {
      let n = this._globalState.get(this._security_level_key + this._getRoot(e), void 0);
      return typeof n < "u" ? n : this._globalState.get(this._old_trusted_workspace_key + this._getRoot(e), !1) ? 2 : 0;
    }
    setSecurityLevelForResource(e, n) {
      return this._globalState.update(this._security_level_key + this._getRoot(e), n);
    }
    shouldAllowSvgsForResource(e) {
      let n = this.getSecurityLevelForResource(e);
      return n === 1 || n === 2;
    }
    shouldDisableSecurityWarnings() {
      return this._workspaceState.get(this._should_disable_security_warning_key, !1);
    }
    setShouldDisableSecurityWarning(e) {
      return this._workspaceState.update(this._should_disable_security_warning_key, e);
    }
    _getRoot(e) {
      if (pt.workspace.workspaceFolders) {
        let n = pt.workspace.getWorkspaceFolder(e);
        if (n) return n.uri;
        if (pt.workspace.workspaceFolders.length) return pt.workspace.workspaceFolders[0].uri;
      }
      return e;
    }
  },
  xc = class {
    constructor(e, n) {
      this._cspArbiter = e;
      this._webviewManager = n;
    }
    async showSecuritySelectorForResource(e) {
      function n(o) {
        return o ? "\u2022 " : "";
      }
      let r = this._cspArbiter.getSecurityLevelForResource(e),
        i = await pt.window.showQuickPick([{
          type: 0,
          label: n(r === 0) + pt.l10n.t("Strict"),
          description: pt.l10n.t("Only load secure content")
        }, {
          type: 3,
          label: n(r === 3) + pt.l10n.t("Allow insecure local content"),
          description: pt.l10n.t("Enable loading content over http served from localhost")
        }, {
          type: 1,
          label: n(r === 1) + pt.l10n.t("Allow insecure content"),
          description: pt.l10n.t("Enable loading content over http")
        }, {
          type: 2,
          label: n(r === 2) + pt.l10n.t("Disable"),
          description: pt.l10n.t("Allow all content and script execution. Not recommended")
        }, {
          type: "moreinfo",
          label: pt.l10n.t("More Information"),
          description: ""
        }, {
          type: "toggle",
          label: this._cspArbiter.shouldDisableSecurityWarnings() ? pt.l10n.t("Enable preview security warnings in this workspace") : pt.l10n.t("Disable preview security warning in this workspace"),
          description: pt.l10n.t("Does not affect the content security level")
        }], {
          placeHolder: pt.l10n.t("Select security settings for Markdown previews in this workspace")
        });
      if (i) {
        if (i.type === "moreinfo") {
          pt.commands.executeCommand("vscode.open", pt.Uri.parse("https://go.microsoft.com/fwlink/?linkid=854414"));
          return;
        }
        if (i.type === "toggle") {
          this._cspArbiter.setShouldDisableSecurityWarning(!this._cspArbiter.shouldDisableSecurityWarnings()), this._webviewManager.refresh();
          return;
        } else await this._cspArbiter.setSecurityLevelForResource(e, i.type);
        this._webviewManager.refresh();
      }
    }
  };
var qt = Se(require("vscode"));
var Br = Se(require("path")),
  xt = Se(require("vscode"));
var fg = Se(require("vscode"));
function ub(t) {
  let e = si(t);
  return e.scheme === ct.untitled ? fg.workspace.workspaceFolders?.[0]?.uri : ze.dirname(e);
}
function si(t) {
  if (t.scheme === ct.notebookCell) {
    for (let e of fg.workspace.notebookDocuments) for (let n of e.getCells()) if (n.document.uri.toString() === t.toString()) return e.uri;
  }
  return t;
}
function pb(t, e) {
  return t.replaceAll(/(?<escape>\\\$)|(?<!\\)\$\{(?<name>\w+)(?:\/(?<pattern>(?:\\\/|[^\}])+?)\/(?<replacement>(?:\\\/|[^\}])+?)\/)?\}/g, (n, r, i, o, a, s, c, l) => {
    if (l?.escape) return "$";
    let d = e.get(i);
    return typeof d != "string" ? n : o && a ? d.replace(new RegExp(_b(o)), _b(a)) : d;
  });
}
function _b(t) {
  return t.replaceAll(/\\\//g, "/");
}
var Or = {
    textUriList: "text/uri-list",
    textPlain: "text/plain"
  },
  mb = Object.freeze({
    image: "image",
    audio: "audio",
    video: "video"
  });
function gb(t) {
  switch (t.toLowerCase().split("/").at(0)) {
    case "image":
      return 1;
    case "video":
      return 2;
    case "audio":
      return 3;
    default:
      return;
  }
}
var fa = new Map([["avif", 1], ["bmp", 1], ["gif", 1], ["ico", 1], ["jpe", 1], ["jpeg", 1], ["jpg", 1], ["png", 1], ["psd", 1], ["svg", 1], ["tga", 1], ["tif", 1], ["tiff", 1], ["webp", 1], ["ogg", 2], ["mp4", 2], ["mov", 2], ["mp3", 3], ["aac", 3], ["wav", 3]]);
var Xn = xt.DocumentDropOrPasteEditKind.Empty.append("markdown", "link"),
  qr = Xn.append("uri"),
  Mc = Xn.append("image"),
  Pc = Xn.append("audio"),
  Lc = Xn.append("video");
function Eg(t) {
  return t.insertedVideoCount > 0 || t.insertedAudioCount > 0 ? t.insertedLinkCount > 0 ? {
    label: xt.l10n.t("Insert Markdown Media and Links"),
    kind: Xn
  } : t.insertedImageCount > 0 ? {
    label: xt.l10n.t("Insert Markdown Media and Images"),
    kind: Xn
  } : t.insertedAudioCount > 0 && !t.insertedVideoCount ? {
    label: xt.l10n.t("Insert Markdown Audio"),
    kind: Pc
  } : t.insertedVideoCount > 0 && !t.insertedAudioCount ? {
    label: xt.l10n.t("Insert Markdown Video"),
    kind: Lc
  } : {
    label: xt.l10n.t("Insert Markdown Media"),
    kind: Xn
  } : t.insertedImageCount > 0 ? t.insertedLinkCount > 0 ? {
    label: xt.l10n.t("Insert Markdown Images and Links"),
    kind: Xn
  } : {
    label: t.insertedImageCount > 1 ? xt.l10n.t("Insert Markdown Images") : xt.l10n.t("Insert Markdown Image"),
    kind: Mc
  } : {
    label: t.insertedLinkCount > 1 ? xt.l10n.t("Insert Markdown Links") : xt.l10n.t("Insert Markdown Link"),
    kind: qr
  };
}
function kc(t, e, n, r) {
  if (!e.length || !n.entries.length) return;
  let i = [],
    o = 0,
    a = 0,
    s = 0,
    c = 0,
    l = 1 + n.entries.length,
    d = [...e].sort((g, S) => g.start.compareTo(S.start)),
    _ = d.every(g => g.isEmpty);
  for (let g of d) {
    let S = Ea(t.uri, n.entries, {
      placeholderText: g.isEmpty ? void 0 : t.getText(g),
      placeholderStartIndex: _ ? 1 : l,
      ...r
    });
    S && (o += S.insertedLinkCount, a += S.insertedImageCount, s += S.insertedAudioCount, c += S.insertedVideoCount, l += n.entries.length, i.push(new xt.SnippetTextEdit(g, S.snippet)));
  }
  let {
    label: u,
    kind: p
  } = Eg({
    insertedAudioCount: s,
    insertedVideoCount: c,
    insertedImageCount: a,
    insertedLinkCount: o
  });
  return {
    edits: i,
    label: u,
    kind: p
  };
}
function Ea(t, e, n) {
  if (!e.length) return;
  let r = ub(t),
    i = xt.workspace.getConfiguration("markdown", t),
    o = n?.placeholderText || "Title",
    a = 0,
    s = 0,
    c = 0,
    l = 0,
    d = new xt.SnippetString(),
    _ = n?.placeholderStartIndex ?? 1;
  return e.forEach((u, p) => {
    let g = (n?.preserveAbsoluteUris ? void 0 : sq(r, u.uri)) ?? u.str ?? u.uri.toString(),
      S = aq(u.uri, u.kind, n);
    if (S === 0) a++, d.appendText("["), d.appendPlaceholder(Eb(n?.placeholderText ?? "text"), _), d.appendText(`](${fb(g)})`);else {
      let T = S === 2;
      if (T || S === 3) {
        T ? l++ : c++;
        let v = T ? i.get("editor.filePaste.videoSnippet", '<video controls src="${src}" title="${title}"></video>') : i.get("editor.filePaste.audioSnippet", '<audio controls src="${src}" title="${title}"></audio>');
        d.value += pb(v, new Map([["src", g], ["title", `\${${_++}:${o}}`]]));
      } else {
        s++, d.appendText("![");
        let v = Eb(n?.placeholderText || "alt text");
        d.appendPlaceholder(v, _), d.appendText(`](${fb(g)})`);
      }
    }
    p < e.length - 1 && e.length > 1 && d.appendText(n?.separator ?? " ");
  }), {
    snippet: d,
    insertedAudioCount: c,
    insertedVideoCount: l,
    insertedImageCount: s,
    insertedLinkCount: a
  };
}
function aq(t, e, n) {
  if (n?.linkKindHint instanceof xt.DocumentDropOrPasteEditKind) {
    if (qr.contains(n.linkKindHint)) return 0;
    if (Mc.contains(n.linkKindHint)) return 1;
    if (Pc.contains(n.linkKindHint)) return 3;
    if (Lc.contains(n.linkKindHint)) return 2;
  }
  if (typeof e < "u") switch (e) {
    case 2:
      return 2;
    case 3:
      return 3;
    case 1:
      return 1;
  }
  let r = ze.extname(t).toLowerCase().replace(".", "");
  if (n?.linkKindHint === "media" || fa.has(r)) switch (fa.get(r)) {
    case 2:
      return 2;
    case 3:
      return 3;
    default:
      return 1;
  }
  return 0;
}
function sq(t, e) {
  if (t && t.scheme === e.scheme && t.authority === e.authority) {
    if (e.scheme === ct.file) {
      let n = Br.relative(t.fsPath, e.fsPath);
      return Br.posix.normalize(n.split(Br.sep).join(Br.posix.sep));
    }
    return Br.posix.relative(t.path, e.path);
  }
}
function fb(t) {
  return cq(t) ? "<" + t.replaceAll("<", "\\<").replaceAll(">", "\\>") + ">" : t;
}
function Eb(t) {
  return t = t.replace(/[\[\]]/g, "\\$&"), t;
}
function cq(t) {
  if (t.startsWith("<") || /\s|[\u007F\u0000-\u001f]/.test(t)) return !0;
  if (!/[\(\)]/.test(t)) return !1;
  let e = "",
    n = 0;
  for (let r of t) {
    if (r === "(" && e !== "\\" ? n++ : r === ")" && e !== "\\" && n--, n < 0) return !0;
    e = r;
  }
  return n > 0;
}
function Zi(t) {
  return t.filter(e => !!e);
}
function ci(t, e, n = (r, i) => r === i) {
  if (t.length !== e.length) return !1;
  for (let r = 0, i = t.length; r < i; r++) if (!n(t[r], e[r])) return !1;
  return !0;
}
var Fc = class {
    constructor() {
      this.id = "markdown.editor.insertLinkFromWorkspace";
    }
    async execute(e) {
      let n = qt.window.activeTextEditor;
      if (n && (e ??= await qt.window.showOpenDialog({
        canSelectFiles: !0,
        canSelectFolders: !1,
        canSelectMany: !0,
        openLabel: qt.l10n.t("Insert link"),
        title: qt.l10n.t("Insert link"),
        defaultUri: Sb(n.document)
      }), !!e)) return hb(n, e, !1);
    }
  },
  Uc = class {
    constructor() {
      this.id = "markdown.editor.insertImageFromWorkspace";
    }
    async execute(e) {
      let n = qt.window.activeTextEditor;
      if (n && (e ??= await qt.window.showOpenDialog({
        canSelectFiles: !0,
        canSelectFolders: !1,
        canSelectMany: !0,
        filters: {
          [qt.l10n.t("Media")]: Array.from(fa.keys())
        },
        openLabel: qt.l10n.t("Insert image"),
        title: qt.l10n.t("Insert image"),
        defaultUri: Sb(n.document)
      }), !!e)) return hb(n, e, !0);
    }
  };
function Sb(t) {
  let e = si(t.uri);
  return e.scheme === ct.untitled ? qt.workspace.workspaceFolders?.[0]?.uri : ze.dirname(e);
}
async function hb(t, e, n) {
  let r = dq(t, e, n);
  r && (await qt.workspace.applyEdit(r));
}
function dq(t, e, n) {
  let r = Zi(t.selections.map((o, a) => {
    let s = t.document.getText(o),
      c = Ea(t.document.uri, e.map(l => ({
        uri: l
      })), {
        linkKindHint: n ? "media" : qr,
        placeholderText: s,
        placeholderStartIndex: (a + 1) * e.length,
        separator: n ? `
` : " "
      });
    return c ? new qt.SnippetTextEdit(o, c.snippet) : void 0;
  }));
  if (!r.length) return;
  let i = new qt.WorkspaceEdit();
  return i.set(t.document.uri, r), i;
}
var Bc = class {
  constructor(e, n) {
    this._webviewManager = e;
    this._engine = n;
    this.id = "markdown.preview.refresh";
  }
  execute() {
    this._engine.cleanCache(), this._webviewManager.refresh();
  }
};
var qc = class {
  constructor(e, n) {
    this._webviewManager = e;
    this._engine = n;
    this.id = "markdown.api.reloadPlugins";
  }
  execute() {
    this._engine.reloadPlugins(), this._engine.cleanCache(), this._webviewManager.refresh();
  }
};
var Gc = class {
  constructor(e) {
    this._engine = e;
    this.id = "markdown.api.render";
  }
  async execute(e) {
    return (await this._engine.render(e)).html;
  }
};
var un = Se(require("vscode"));
async function Sg(t, e, n, r) {
  let i = n;
  if (i instanceof un.Uri || un.window.activeTextEditor && (i = un.window.activeTextEditor.document.uri), !(i instanceof un.Uri)) return un.window.activeTextEditor ? void 0 : un.commands.executeCommand("markdown.showSource");
  let o = un.window.activeTextEditor && un.window.activeTextEditor.viewColumn || un.ViewColumn.One;
  t.openDynamicPreview(i, {
    resourceColumn: o,
    previewColumn: r.sideBySide ? un.ViewColumn.Beside : o,
    locked: !!r.locked
  }), e.sendTelemetryEvent("openPreview", {
    where: r.sideBySide ? "sideBySide" : "inPlace",
    how: n instanceof un.Uri ? "action" : "pallete"
  });
}
var Yc = class {
    constructor(e, n) {
      this._webviewManager = e;
      this._telemetryReporter = n;
      this.id = "markdown.showPreview";
    }
    execute(e, n, r) {
      for (let i of Array.isArray(n) ? n : [e]) Sg(this._webviewManager, this._telemetryReporter, i, {
        sideBySide: !1,
        locked: r && r.locked
      });
    }
  },
  Hc = class {
    constructor(e, n) {
      this._webviewManager = e;
      this._telemetryReporter = n;
      this.id = "markdown.showPreviewToSide";
    }
    execute(e, n) {
      Sg(this._webviewManager, this._telemetryReporter, e, {
        sideBySide: !0,
        locked: n && n.locked
      });
    }
  },
  Vc = class {
    constructor(e, n) {
      this._webviewManager = e;
      this._telemetryReporter = n;
      this.id = "markdown.showLockedPreviewToSide";
    }
    execute(e) {
      Sg(this._webviewManager, this._telemetryReporter, e, {
        sideBySide: !0,
        locked: !0
      });
    }
  };
var Tb = Se(require("vscode")),
  $c = class {
    constructor(e) {
      this._webviewManager = e;
      this.id = "_markdown.copyImage";
    }
    execute(e) {
      let n = Tb.Uri.parse(e.resource);
      this._webviewManager.findPreview(n)?.copyImage(e.id);
    }
  };
var li = Se(require("vscode"));
var Wc = class {
  constructor(e, n) {
    this._previewSecuritySelector = e;
    this._previewManager = n;
    this.id = "markdown.showPreviewSecuritySelector";
  }
  execute(e) {
    if (this._previewManager.activePreviewResource) this._previewSecuritySelector.showSecuritySelectorForResource(this._previewManager.activePreviewResource);else if (e) {
      let n = li.Uri.parse(e);
      this._previewSecuritySelector.showSecuritySelectorForResource(n.query ? li.Uri.parse(n.query) : n);
    } else li.window.activeTextEditor && Nn(li.window.activeTextEditor.document) && this._previewSecuritySelector.showSecuritySelectorForResource(li.window.activeTextEditor.document.uri);
  }
};
var Kc = Se(require("vscode")),
  zc = class {
    constructor(e) {
      this._previewManager = e;
      this.id = "markdown.showSource";
    }
    execute() {
      let {
        activePreviewResource: e,
        activePreviewResourceColumn: n
      } = this._previewManager;
      if (e && n) return Kc.workspace.openTextDocument(e).then(r => Kc.window.showTextDocument(r, n));
    }
  };
var Qc = class {
  constructor(e) {
    this._previewManager = e;
    this.id = "markdown.preview.toggleLock";
  }
  execute() {
    this._previewManager.toggleLock();
  }
};
var bb = Se(require("vscode")),
  Xc = class {
    constructor(e) {
      this._webviewManager = e;
      this.id = "_markdown.openImage";
    }
    execute(e) {
      let n = bb.Uri.parse(e.resource);
      this._webviewManager.openDocumentLink(e.imageSource, n);
    }
  };
function Cb(t, e, n, r, i) {
  let o = new xc(r, e);
  return t.register(new Xc(e)), t.register(new $c(e)), t.register(new Yc(e, n)), t.register(new Hc(e, n)), t.register(new Vc(e, n)), t.register(new zc(e)), t.register(new Bc(e, i)), t.register(new Wc(o, e)), t.register(new Qc(e)), t.register(new Gc(i)), t.register(new qc(e, i)), t.register(new Fc()), t.register(new Uc()), t;
}
var Zn = Se(require("vscode"));
var vb = Se(require("vscode"));
function uq(t) {
  return t.split(`\r
`);
}
function _q(t) {
  return uq(t).filter(e => !e.startsWith("#")).map(e => e.trim());
}
var ji = class t {
  constructor(e) {
    this.entries = e;
  }
  static from(e) {
    return new t(Zi(_q(e).map(n => {
      try {
        return {
          uri: vb.Uri.parse(n),
          str: n
        };
      } catch {
        return;
      }
    })));
  }
};
var Zc = Se(require("vscode"));
var pq = [{
  regex: /(\[[^\[\]]*](?:\([^\(\)]*\)|\[[^\[\]]*]))/g
}, {
  regex: /\$\$[\s\S]*?\$\$/gm
}, {
  regex: /`[^`]*`/g
}, {
  regex: /\$[^$]*\$/g
}, {
  regex: /<[^<>\s]*>/g
}, {
  regex: /^[ ]{0,3}\[\w+\]:\s.*$/g,
  isWholeLine: !0
}];
async function jc(t, e, n, r, i) {
  switch (n) {
    case "always":
      return !0;
    case "smart":
      return o();
    case "smartWithSelection":
      return r.some(a => e.getText(a).trim().length > 0) ? o() : !1;
    default:
      return !1;
  }
  async function o() {
    return (await Promise.all(r.map(a => gq(t, e, a, i)))).every(a => a);
  }
}
var mq = new Set(["paragraph_open", "inline", "heading_open", "ordered_list_open", "bullet_list_open", "list_item_open", "blockquote_open"]);
async function gq(t, e, n, r) {
  if (n.start.line !== n.end.line) return !1;
  let i = e.getText(n);
  if (hg(i) || /\[.*\]\(.*\)/.test(i) || /!\[.*\]\(.*\)/.test(i)) return !1;
  let o = await t.tokenize(e);
  if (r.isCancellationRequested) return !1;
  for (let s = 0; s < o.length; s++) {
    let c = o[s];
    if (c.map && (c.map[0] <= n.start.line && c.map[1] > n.start.line && !mq.has(c.type) || c.type === "html_block" && c.map[1] === n.start.line && o.at(s + 1)?.map?.[0] === n.end.line + 1)) return !1;
  }
  let a = e.getText(new Zc.Range(n.start.line, 0, n.start.line, Number.MAX_SAFE_INTEGER));
  for (let s of pq) for (let c of a.matchAll(s.regex)) if (c.index !== void 0 && (s.isWholeLine || n.start.character > c.index && n.start.character < c.index + c[0].length)) return !1;
  return !0;
}
var fq = new Set([ct.http, ct.https, ct.mailto, ct.file]);
function hg(t) {
  let e = t.trim();
  if (!/^\S+$/.test(e) || !e.includes(":")) return;
  let n;
  try {
    n = Zc.Uri.parse(e);
  } catch {
    return;
  }
  if (e.toLowerCase().startsWith(n.scheme.toLowerCase() + ":") && fq.has(n.scheme.toLowerCase()) && !(!n.authority && n.path.length < 2 && !n.query && !n.fragment)) return e;
}
var Sa = class t {
  constructor(e) {
    this._parser = e;
  }
  static {
    this.kind = qr;
  }
  static {
    this.pasteMimeTypes = [Or.textPlain];
  }
  async provideDocumentPasteEdits(e, n, r, i, o) {
    let a = Zn.workspace.getConfiguration("markdown", e).get("editor.pasteUrlAsFormattedLink.enabled", "smartWithSelection");
    if (a === "never") return;
    let c = await r.get(Or.textPlain)?.asString();
    if (o.isCancellationRequested || !c) return;
    let l = hg(c);
    if (!l) return;
    let d = kc(e, n, ji.from(l), {
      linkKindHint: i.only,
      preserveAbsoluteUris: !0
    });
    if (!d) return;
    let _ = new Zn.DocumentPasteEdit("", d.label, t.kind),
      u = new Zn.WorkspaceEdit();
    return u.set(e.uri, d.edits), _.additionalEdit = u, (await jc(this._parser, e, a, n, o)) || (_.yieldTo = [Zn.DocumentDropOrPasteEditKind.Text, Zn.DocumentDropOrPasteEditKind.Empty.append("uri")]), [_];
  }
};
function Rb(t, e) {
  return Zn.languages.registerDocumentPasteEditProvider(t, new Sa(e), {
    providedPasteEditKinds: [Sa.kind],
    pasteMimeTypes: Sa.pasteMimeTypes
  });
}
var ot = Se(require("vscode"));
var Xb = Se(wg()),
  eo = Se(require("vscode"));
var Ca = Se(require("path")),
  va = Se(require("vscode"));
function zb(t) {
  let e = va.workspace.getConfiguration("markdown", t);
  return {
    destination: e.get("copyFiles.destination") ?? {},
    overwriteBehavior: rG(e)
  };
}
function rG(t) {
  switch (t.get("copyFiles.overwriteBehavior")) {
    case "overwrite":
      return "overwrite";
    default:
      return "nameIncrementally";
  }
}
function Kb(t) {
  return t.startsWith("/") ? (va.workspace.workspaceFolders ?? []).map(e => va.Uri.joinPath(e.uri, t).path) : t.startsWith("**") ? [t] : ["**/" + t];
}
function Qb(t, e, n, r) {
  let i = iG(t, e, n, r);
  if (i.startsWith("/")) return ze.resolvePath(t, i);
  let o = ze.dirname(t);
  return ze.resolvePath(o, i);
}
function iG(t, e, n, r) {
  let i = n.trim();
  i || (i = "${fileName}"), i.startsWith("/") && (i = "${documentWorkspaceFolder}/" + i.slice(1)), i.endsWith("/") && (i += "${fileName}");
  let o = ze.dirname(t),
    a = ze.basename(t),
    s = ze.extname(t),
    c = r(t),
    l = new Map([["documentDirName", o.path], ["documentRelativeDirName", c ? Ca.posix.relative(c.path, o.path) : o.path], ["documentFileName", a], ["documentBaseName", a.slice(0, a.length - s.length)], ["documentExtName", s.replace(".", "")], ["documentFilePath", t.path], ["documentRelativeFilePath", c ? Ca.posix.relative(c.path, t.path) : t.path], ["documentWorkspaceFolder", (c ?? o).path], ["fileName", e], ["fileExtName", Ca.extname(e).replace(".", "")], ["unixTime", Date.now().toString()]]);
  return i.replaceAll(/(?<escape>\\\$)|(?<!\\)\$\{(?<name>\w+)(?:\/(?<pattern>(?:\\\/|[^\}\/])+)\/(?<replacement>(?:\\\/|[^\}\/])*)\/)?\}/g, (d, _, u, p, g, S, T, N) => {
    if (N?.escape) return "$";
    let v = l.get(u);
    if (typeof v != "string") return d;
    if (p && g) try {
      return v.replace(new RegExp(Wb(p)), Wb(g));
    } catch {
      console.log(`Error applying 'resolveCopyDestinationSetting' transform: ${p} -> ${g}`);
    }
    return v;
  });
}
function Wb(t) {
  return t.replaceAll(/\\\//g, "/");
}