var Fg = class {
    constructor(e) {
      this.resource = e.uri, this._version = e.version;
    }
    equals(e) {
      return this.resource.fsPath === e.resource.fsPath && this._version === e._version;
    }
  },
  cl = class t extends Ft {
    constructor(n, r, i, o, a, s, c, l, d) {
      super();
      this._delegate = o;
      this._contentProvider = a;
      this._previewConfigurations = s;
      this._logger = c;
      this._contributionProvider = l;
      this._opener = d;
      this._disposed = !1;
      this._delay = 300;
      this._firstUpdate = !0;
      this._isScrolling = !1;
      this._imageInfo = [];
      this._fileWatchersBySrc = new Map();
      this._onScrollEmitter = this._register(new fe.EventEmitter());
      this.onScroll = this._onScrollEmitter.event;
      this._disposeCts = this._register(new fe.CancellationTokenSource());
      switch (this._webviewPanel = n, this._resource = r, i?.type) {
        case "line":
          isNaN(i.line) || (this._line = i.line);
          break;
        case "fragment":
          this._scrollToFragment = i.fragment;
          break;
      }
      this._register(l.onContributionsChanged(() => {
        setTimeout(() => this.refresh(!0), 0);
      })), this._register(fe.workspace.onDidChangeTextDocument(u => {
        this.isPreviewOf(u.document.uri) && this.refresh();
      })), this._register(fe.workspace.onDidOpenTextDocument(u => {
        this.isPreviewOf(u.uri) && this.refresh();
      }));
      let _ = this._register(fe.workspace.createFileSystemWatcher(new fe.RelativePattern(r, "*")));
      this._register(_.onDidChange(u => {
        this.isPreviewOf(u) && (fe.workspace.textDocuments.some(p => p.uri.toString() === u.toString()) || this.refresh());
      })), this._register(this._webviewPanel.webview.onDidReceiveMessage(u => {
        if (u.source === this._resource.toString()) switch (u.type) {
          case "cacheImageSizes":
            this._imageInfo = u.imageData;
            break;
          case "revealLine":
            this._onDidScrollPreview(u.line);
            break;
          case "didClick":
            this._onDidClickPreview(u.line);
            break;
          case "openLink":
            this._onDidClickPreviewLink(u.href);
            break;
          case "showPreviewSecuritySelector":
            fe.commands.executeCommand("markdown.showPreviewSecuritySelector", u.source);
            break;
          case "previewStyleLoadError":
            fe.window.showWarningMessage(fe.l10n.t("Could not load 'markdown.styles': {0}", u.unloadedStyles.join(", ")));
            break;
        }
      })), this.refresh();
    }
    static {
      this._unwatchedImageSchemes = new Set(["https", "http", "data"]);
    }
    dispose() {
      this._disposeCts.cancel(), super.dispose(), this._disposed = !0, clearTimeout(this._throttleTimer);
      for (let n of this._fileWatchersBySrc.values()) n.dispose();
      this._fileWatchersBySrc.clear();
    }
    get resource() {
      return this._resource;
    }
    get state() {
      return {
        resource: this._resource.toString(),
        line: this._line,
        fragment: this._scrollToFragment,
        ...this._delegate.getAdditionalState()
      };
    }
    refresh(n = !1) {
      this._throttleTimer || (this._firstUpdate ? this._updatePreview(!0) : this._throttleTimer = setTimeout(() => this._updatePreview(n), this._delay)), this._firstUpdate = !1;
    }
    isPreviewOf(n) {
      return this._resource.fsPath === n.fsPath;
    }
    postMessage(n) {
      this._disposed || this._webviewPanel.webview.postMessage(n);
    }
    scrollTo(n) {
      if (!this._disposed) {
        if (this._isScrolling) {
          this._isScrolling = !1;
          return;
        }
        this._logger.trace("MarkdownPreview", "updateForView", {
          markdownFile: this._resource
        }), this._line = n, this.postMessage({
          type: "updateView",
          line: n,
          source: this._resource.toString()
        });
      }
    }
    async _updatePreview(n) {
      if (clearTimeout(this._throttleTimer), this._throttleTimer = void 0, this._disposed) return;
      let r;
      try {
        r = await fe.workspace.openTextDocument(this._resource);
      } catch {
        this._disposed || (await this._showFileNotFoundError());
        return;
      }
      if (this._disposed) return;
      let i = new Fg(r);
      if (!n && this._currentVersion?.equals(i)) {
        this._line && this.scrollTo(this._line);
        return;
      }
      let o = n || !this._currentVersion || this._currentVersion.resource.toString() !== i.resource.toString() || !this._webviewPanel.visible;
      this._currentVersion = i;
      let a;
      for (let c of fe.window.visibleTextEditors) if (this.isPreviewOf(c.document.uri)) {
        a = c.selection.active.line;
        break;
      }
      let s = await (o ? this._contentProvider.renderDocument(r, this, this._previewConfigurations, this._line, a, this.state, this._imageInfo, this._disposeCts.token) : this._contentProvider.renderBody(r, this));
      this._currentVersion?.equals(i) && (this._updateWebviewContent(s.html, o), this._updateImageWatchers(s.containingImages));
    }
    _onDidScrollPreview(n) {
      if (this._line = n, this._onScrollEmitter.fire({
        line: this._line,
        uri: this._resource
      }), !!this._previewConfigurations.loadAndCacheConfiguration(this._resource).scrollEditorWithPreview) for (let i of fe.window.visibleTextEditors) this.isPreviewOf(i.document.uri) && (this._isScrolling = !0, ol(n, i));
    }
    async _onDidClickPreview(n) {
      await fe.commands.executeCommand("markdown.showSource");
      let r = i => {
        let o = new fe.Position(n, 0),
          a = new fe.Selection(o, o);
        i.selection = a, i.revealRange(a, fe.TextEditorRevealType.InCenterIfOutsideViewport);
      };
      for (let i of fe.window.visibleTextEditors) if (this.isPreviewOf(i.document.uri)) {
        let o = await fe.window.showTextDocument(i.document, i.viewColumn);
        r(o);
        return;
      }
      await fe.workspace.openTextDocument(this._resource).then(fe.window.showTextDocument).then(i => {
        r(i);
      }, () => {
        fe.window.showErrorMessage(fe.l10n.t("Could not open {0}", this._resource.toString()));
      });
    }
    async _showFileNotFoundError() {
      this._webviewPanel.webview.html = this._contentProvider.renderFileNotFoundDocument(this._resource);
    }
    _updateWebviewContent(n, r) {
      this._disposed || (this._delegate.getTitle && (this._webviewPanel.title = this._delegate.getTitle(this._resource)), this._webviewPanel.webview.options = this._getWebviewOptions(), r ? this._webviewPanel.webview.html = n : this.postMessage({
        type: "updateContent",
        content: n,
        source: this._resource.toString()
      }));
    }
    _updateImageWatchers(n) {
      for (let [i, o] of this._fileWatchersBySrc) n.has(i) || (o.dispose(), this._fileWatchersBySrc.delete(i));
      let r = fe.Uri.joinPath(this._resource, "../");
      for (let i of n) {
        let o = aC(i, r);
        if (o && !t._unwatchedImageSchemes.has(o.scheme) && !this._fileWatchersBySrc.has(i)) {
          let a = fe.workspace.createFileSystemWatcher(new fe.RelativePattern(o, "*"));
          a.onDidChange(() => {
            this.refresh(!0);
          }), this._fileWatchersBySrc.set(i, a);
        }
      }
    }
    _getWebviewOptions() {
      return {
        enableScripts: !0,
        enableForms: !1,
        localResourceRoots: this._getLocalResourceRoots()
      };
    }
    _getLocalResourceRoots() {
      let n = Array.from(this._contributionProvider.contributions.previewResourceRoots);
      if (fe.workspace.getWorkspaceFolder(this._resource)) {
        let i = fe.workspace.workspaceFolders?.map(o => o.uri);
        i && n.push(...i);
      } else n.push(ze.dirname(this._resource));
      return n;
    }
    async _onDidClickPreviewLink(n) {
      if (fe.workspace.getConfiguration("markdown", this.resource).get("preview.openMarkdownLinks", "inPreview") === "inPreview") {
        let o = await this._opener.resolveDocumentLink(n, this.resource);
        if (o.kind === "file") try {
          let a = await fe.workspace.openTextDocument(fe.Uri.from(o.uri));
          if (Nn(a)) return this._delegate.openPreviewLinkToMarkdownFile(a.uri, o.fragment ? decodeURIComponent(o.fragment) : void 0);
        } catch {}
      }
      return this._opener.openDocumentLink(n, this.resource);
    }
    asWebviewUri(n) {
      return this._webviewPanel.webview.asWebviewUri(n);
    }
    get cspSource() {
      return this._webviewPanel.webview.cspSource;
    }
  },
  ya = class t extends Ft {
    constructor(n, r, i, o, a, s, c, l, d) {
      super();
      this._webviewPanel = n;
      this._previewConfigurations = o;
      this._onDispose = this._register(new fe.EventEmitter());
      this.onDispose = this._onDispose.event;
      this._onDidChangeViewState = this._register(new fe.EventEmitter());
      this.onDidChangeViewState = this._onDidChangeViewState.event;
      let _ = d ? new ro(d) : void 0;
      this._preview = this._register(new cl(this._webviewPanel, r, _, {
        getAdditionalState: () => ({}),
        openPreviewLinkToMarkdownFile: (u, p) => fe.commands.executeCommand("vscode.openWith", u.with({
          fragment: p
        }), t.customEditorViewType, this._webviewPanel.viewColumn)
      }, i, o, s, c, l)), this._register(this._webviewPanel.onDidDispose(() => {
        this.dispose();
      })), this._register(this._webviewPanel.onDidChangeViewState(u => {
        this._onDidChangeViewState.fire(u);
      })), this._register(this._preview.onScroll(u => {
        a.setPreviousStaticEditorLine(u);
      })), this._register(a.onDidChanged(u => {
        this._preview.isPreviewOf(u.resource) && this._preview.scrollTo(u.line);
      }));
    }
    static {
      this.customEditorViewType = "vscode.markdown.preview.editor";
    }
    static revive(n, r, i, o, a, s, c, l, d) {
      return new t(r, n, i, o, a, s, c, l, d);
    }
    copyImage(n) {
      this._webviewPanel.reveal(), this._preview.postMessage({
        type: "copyImage",
        source: this.resource.toString(),
        id: n
      });
    }
    dispose() {
      this._onDispose.fire(), super.dispose();
    }
    matchesResource(n, r, i) {
      return !1;
    }
    refresh() {
      this._preview.refresh(!0);
    }
    updateConfiguration() {
      this._previewConfigurations.hasConfigurationChanged(this._preview.resource) && this.refresh();
    }
    get resource() {
      return this._preview.resource;
    }
    get resourceColumn() {
      return this._webviewPanel.viewColumn || fe.ViewColumn.One;
    }
  },
  ui = class t extends Ft {
    constructor(n, r, i, o, a, s, c, l) {
      super();
      this._contentProvider = i;
      this._previewConfigurations = o;
      this._logger = a;
      this._topmostLineMonitor = s;
      this._contributionProvider = c;
      this._opener = l;
      this._onDisposeEmitter = this._register(new fe.EventEmitter());
      this.onDispose = this._onDisposeEmitter.event;
      this._onDidChangeViewStateEmitter = this._register(new fe.EventEmitter());
      this.onDidChangeViewState = this._onDidChangeViewStateEmitter.event;
      this._webviewPanel = n, this._resourceColumn = r.resourceColumn, this._locked = r.locked, this._preview = this._createPreview(r.resource, typeof r.line == "number" ? new ro(r.line) : void 0), this._register(n.onDidDispose(() => {
        this.dispose();
      })), this._register(this._webviewPanel.onDidChangeViewState(d => {
        this._onDidChangeViewStateEmitter.fire(d);
      })), this._register(this._topmostLineMonitor.onDidChanged(d => {
        this._preview.isPreviewOf(d.resource) && this._preview.scrollTo(d.line);
      })), this._register(fe.window.onDidChangeTextEditorSelection(d => {
        this._preview.isPreviewOf(d.textEditor.document.uri) && this._preview.postMessage({
          type: "onDidChangeTextEditorSelection",
          line: d.selections[0].active.line,
          source: this._preview.resource.toString()
        });
      })), this._register(fe.window.onDidChangeActiveTextEditor(d => {
        if (!(typeof d?.viewColumn > "u") && Nn(d.document) && !this._locked && !this._preview.isPreviewOf(d.document.uri)) {
          let _ = sl(d);
          this.update(d.document.uri, _ ? new ro(_) : void 0);
        }
      }));
    }
    static {
      this.viewType = "markdown.preview";
    }
    static revive(n, r, i, o, a, s, c, l) {
      return r.iconPath = i.iconPath, new t(r, n, i, o, a, s, c, l);
    }
    static create(n, r, i, o, a, s, c, l) {
      let d = fe.window.createWebviewPanel(t.viewType, t._getPreviewTitle(n.resource, n.locked), r, {
        enableFindWidget: !0
      });
      return d.iconPath = i.iconPath, new t(d, n, i, o, a, s, c, l);
    }
    copyImage(n) {
      this._webviewPanel.reveal(), this._preview.postMessage({
        type: "copyImage",
        source: this.resource.toString(),
        id: n
      });
    }
    dispose() {
      this._preview.dispose(), this._webviewPanel.dispose(), this._onDisposeEmitter.fire(), this._onDisposeEmitter.dispose(), super.dispose();
    }
    get resource() {
      return this._preview.resource;
    }
    get resourceColumn() {
      return this._resourceColumn;
    }
    reveal(n) {
      this._webviewPanel.reveal(n);
    }
    refresh() {
      this._preview.refresh(!0);
    }
    updateConfiguration() {
      this._previewConfigurations.hasConfigurationChanged(this._preview.resource) && this.refresh();
    }
    update(n, r) {
      if (this._preview.isPreviewOf(n)) switch (r?.type) {
        case "line":
          this._preview.scrollTo(r.line);
          return;
        case "fragment":
          break;
        default:
          return;
      }
      this._preview.dispose(), this._preview = this._createPreview(n, r);
    }
    toggleLock() {
      this._locked = !this._locked, this._webviewPanel.title = t._getPreviewTitle(this._preview.resource, this._locked);
    }
    static _getPreviewTitle(n, r) {
      let i = ze.basename(n);
      return r ? fe.l10n.t("[Preview] {0}", i) : fe.l10n.t("Preview {0}", i);
    }
    get position() {
      return this._webviewPanel.viewColumn;
    }
    matchesResource(n, r, i) {
      return this.position !== r ? !1 : this._locked ? i && this._preview.isPreviewOf(n) : !i;
    }
    matches(n) {
      return this.matchesResource(n._preview.resource, n.position, n._locked);
    }
    _createPreview(n, r) {
      return new cl(this._webviewPanel, n, r, {
        getTitle: i => t._getPreviewTitle(i, this._locked),
        getAdditionalState: () => ({
          resourceColumn: this.resourceColumn,
          locked: this._locked
        }),
        openPreviewLinkToMarkdownFile: (i, o) => {
          this.update(i, o ? new no(o) : void 0);
        }
      }, this._contentProvider, this._previewConfigurations, this._logger, this._contributionProvider, this._opener);
    }
  };
var Oa = Se(require("vscode"));
var io = class t {
    static getForResource(e) {
      return new t(e);
    }
    constructor(e) {
      let n = Oa.workspace.getConfiguration("editor", e),
        r = Oa.workspace.getConfiguration("markdown", e),
        i = Oa.workspace.getConfiguration("[markdown]", e);
      this.scrollBeyondLastLine = n.get("scrollBeyondLastLine", !1), this.wordWrap = n.get("wordWrap", "off") !== "off", i && i["editor.wordWrap"] && (this.wordWrap = i["editor.wordWrap"] !== "off"), this.scrollPreviewWithEditor = !!r.get("preview.scrollPreviewWithEditor", !0), this.scrollEditorWithPreview = !!r.get("preview.scrollEditorWithPreview", !0), this.previewLineBreaks = !!r.get("preview.breaks", !1), this.previewLinkify = !!r.get("preview.linkify", !0), this.previewTypographer = !!r.get("preview.typographer", !1), this.doubleClickToSwitchToEditor = !!r.get("preview.doubleClickToSwitchToEditor", !0), this.markEditorSelection = !!r.get("preview.markEditorSelection", !0), this.fontFamily = r.get("preview.fontFamily", void 0), this.fontSize = Math.max(8, +r.get("preview.fontSize", NaN)), this.lineHeight = Math.max(.6, +r.get("preview.lineHeight", NaN)), this.styles = r.get("styles", []);
    }
    isEqualTo(e) {
      for (let n in this) if (this.hasOwnProperty(n) && n !== "styles" && this[n] !== e[n]) return !1;
      return ci(this.styles, e.styles);
    }
  },
  ll = class {
    constructor() {
      this._previewConfigurationsForWorkspaces = new Map();
    }
    loadAndCacheConfiguration(e) {
      let n = io.getForResource(e);
      return this._previewConfigurationsForWorkspaces.set(this._getKey(e), n), n;
    }
    hasConfigurationChanged(e) {
      let n = this._getKey(e),
        r = this._previewConfigurationsForWorkspaces.get(n),
        i = io.getForResource(e);
      return !r || !r.isEqualTo(i);
    }
    _getKey(e) {
      let n = Oa.workspace.getWorkspaceFolder(e);
      return n ? n.uri.toString() : "";
    }
  };
var dl = class extends Ft {
    constructor() {
      super(...arguments);
      this._previews = new Set();
    }
    dispose() {
      super.dispose();
      for (let n of this._previews) n.dispose();
      this._previews.clear();
    }
    [Symbol.iterator]() {
      return this._previews[Symbol.iterator]();
    }
    get(n, r) {
      let i = this._resolvePreviewColumn(r);
      for (let o of this._previews) if (o.matchesResource(n, i, r.locked)) return o;
    }
    add(n) {
      this._previews.add(n);
    }
    delete(n) {
      this._previews.delete(n);
    }
    _resolvePreviewColumn(n) {
      return n.previewColumn === _n.ViewColumn.Active ? _n.window.tabGroups.activeTabGroup.viewColumn : n.previewColumn === _n.ViewColumn.Beside ? _n.window.tabGroups.activeTabGroup.viewColumn + 1 : n.previewColumn;
    }
  },
  ul = class extends Ft {
    constructor(n, r, i, o) {
      super();
      this._contentProvider = n;
      this._logger = r;
      this._contributions = i;
      this._opener = o;
      this._topmostLineMonitor = new al();
      this._previewConfigurations = new ll();
      this._dynamicPreviews = this._register(new dl());
      this._staticPreviews = this._register(new dl());
      this._activePreview = void 0;
      this._register(_n.window.registerWebviewPanelSerializer(ui.viewType, this)), this._register(_n.window.registerCustomEditorProvider(ya.customEditorViewType, this, {
        webviewOptions: {
          enableFindWidget: !0
        }
      })), this._register(_n.window.onDidChangeActiveTextEditor(a => {
        if (a?.document && Nn(a.document)) {
          let s = this._topmostLineMonitor.getPreviousStaticEditorLineByUri(a.document.uri);
          typeof s == "number" && ol(s, a);
        }
      }));
    }
    refresh() {
      for (let n of this._dynamicPreviews) n.refresh();
      for (let n of this._staticPreviews) n.refresh();
    }
    updateConfiguration() {
      for (let n of this._dynamicPreviews) n.updateConfiguration();
      for (let n of this._staticPreviews) n.updateConfiguration();
    }
    openDynamicPreview(n, r) {
      let i = this._dynamicPreviews.get(n, r);
      i ? i.reveal(r.previewColumn) : i = this._createNewDynamicPreview(n, r), i.update(n, n.fragment ? new no(n.fragment) : void 0);
    }
    get activePreviewResource() {
      return this._activePreview?.resource;
    }
    get activePreviewResourceColumn() {
      return this._activePreview?.resourceColumn;
    }
    findPreview(n) {
      for (let r of [...this._dynamicPreviews, ...this._staticPreviews]) if (r.resource.fsPath === n.fsPath) return r;
    }
    toggleLock() {
      let n = this._activePreview;
      if (n instanceof ui) {
        n.toggleLock();
        for (let r of this._dynamicPreviews) r !== n && n.matches(r) && r.dispose();
      }
    }
    openDocumentLink(n, r) {
      let i = this.findPreview(r)?.resourceColumn;
      return this._opener.openDocumentLink(n, r, i);
    }
    async deserializeWebviewPanel(n, r) {
      try {
        let i = _n.Uri.parse(r.resource),
          o = r.locked,
          a = r.line,
          s = r.resourceColumn,
          c = ui.revive({
            resource: i,
            locked: o,
            line: a,
            resourceColumn: s
          }, n, this._contentProvider, this._previewConfigurations, this._logger, this._topmostLineMonitor, this._contributions, this._opener);
        this._registerDynamicPreview(c);
      } catch (i) {
        console.error(i), n.webview.html = `<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">

				<!-- Disable pinch zooming -->
				<meta name="viewport"
					content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no">

				<title>Markdown Preview</title>

				<style>
					html, body {
						min-height: 100%;
						height: 100%;
					}

					.error-container {
						display: flex;
						justify-content: center;
						align-items: center;
						text-align: center;
					}
				</style>

				<meta http-equiv="Content-Security-Policy" content="default-src 'none';">
			</head>
			<body class="error-container">
				<p>${_n.l10n.t("An unexpected error occurred while restoring the Markdown preview.")}</p>
			</body>
			</html>`;
      }
    }
    async resolveCustomTextEditor(n, r) {
      let i = this._topmostLineMonitor.getPreviousStaticTextEditorLineByUri(n.uri),
        o = ya.revive(n.uri, r, this._contentProvider, this._previewConfigurations, this._topmostLineMonitor, this._logger, this._contributions, this._opener, i);
      this._registerStaticPreview(o), this._activePreview = o;
    }
    _createNewDynamicPreview(n, r) {
      let o = _n.window.activeTextEditor?.document.uri?.toString() === n.toString() ? _n.window.activeTextEditor?.visibleRanges[0].start.line : void 0,
        a = ui.create({
          resource: n,
          resourceColumn: r.resourceColumn,
          locked: r.locked,
          line: o
        }, r.previewColumn, this._contentProvider, this._previewConfigurations, this._logger, this._topmostLineMonitor, this._contributions, this._opener);
      return this._activePreview = a, this._registerDynamicPreview(a);
    }
    _registerDynamicPreview(n) {
      return this._dynamicPreviews.add(n), n.onDispose(() => {
        this._dynamicPreviews.delete(n);
      }), this._trackActive(n), n.onDidChangeViewState(() => {
        ga(Array.from(this._dynamicPreviews).filter(r => n !== r && n.matches(r)));
      }), n;
    }
    _registerStaticPreview(n) {
      return this._staticPreviews.add(n), n.onDispose(() => {
        this._staticPreviews.delete(n);
      }), this._trackActive(n), n;
    }
    _trackActive(n) {
      n.onDidChangeViewState(({
        webviewPanel: r
      }) => {
        this._activePreview = r.active ? n : void 0;
      }), n.onDispose(() => {
        this._activePreview === n && (this._activePreview = void 0);
      });
    }
  };
var sC = Se(require("vscode"));
var dG = {
    dispose: () => {}
  },
  uG = (t, e, n) => dG,
  Na = class {
    constructor(e, n) {
      this.telemetryLevel = "off";
      this.onDidChangeTelemetryLevel = uG;
    }
    sendTelemetryEvent(e, n, r) {}
    sendRawTelemetryEvent(e, n, r) {}
    sendDangerousTelemetryEvent(e, n, r) {}
    sendTelemetryErrorEvent(e, n, r) {}
    sendDangerousTelemetryErrorEvent(e, n, r) {}
    dispose() {
      return Promise.resolve();
    }
  };
var _G = new class {
    sendTelemetryEvent() {}
    dispose() {}
  }(),
  Ug = class {
    constructor(e) {
      this._reporter = new Na("");
    }
    sendTelemetryEvent(e, n) {
      this._reporter.sendTelemetryEvent(e, n);
    }
    dispose() {
      this._reporter.dispose();
    }
  };
function cC() {
  let t = pG();
  return t ? new Ug(t) : _G;
}
function pG() {
  let t = sC.extensions.getExtension("Microsoft.vscode-markdown");
  return t && t.packageJSON ? {
    name: t.packageJSON.name,
    version: t.packageJSON.version
  } : null;
}
var zt = Se(require("vscode"));
var _l = class {
  constructor(e) {
    this._client = e;
  }
  async resolveDocumentLink(e, n) {
    return this._client.resolveLinkTarget(e, n);
  }
  async openDocumentLink(e, n, r) {
    let i = await this._client.resolveLinkTarget(e, n);
    if (!i) return;
    let o = zt.Uri.from(i.uri);
    switch (i.kind) {
      case "external":
        return zt.commands.executeCommand("vscode.open", o);
      case "folder":
        return zt.commands.executeCommand("revealInExplorer", o);
      case "file":
        {
          if (typeof r > "u") {
            for (let a of zt.window.tabGroups.all.flatMap(s => s.tabs)) if (a.input instanceof zt.TabInputText && a.input.uri.fsPath === o.fsPath) {
              r = a.group.viewColumn;
              break;
            }
          }
          return zt.commands.executeCommand("vscode.open", o, {
            selection: i.position ? new zt.Range(i.position.line, i.position.character, i.position.line, i.position.character) : void 0,
            viewColumn: r ?? mG(n)
          });
        }
    }
  }
};
function mG(t) {
  switch (zt.workspace.getConfiguration("markdown", t).get("links.openLocation", "currentGroup")) {
    case "beside":
      return zt.ViewColumn.Beside;
    case "currentGroup":
    default:
      return zt.ViewColumn.Active;
  }
}
var Mt = Se(require("vscode"));
var oo = class t {
  constructor(e) {
    this._client = e;
  }
  static {
    this.kind = Mt.DocumentDropOrPasteEditKind.Text.append("updateLinks", "markdown");
  }
  static {
    this.metadataMime = "application/vnd.vscode.markdown.updatelinks.metadata";
  }
  async prepareDocumentPaste(e, n, r, i) {
    if (!this._isEnabled(e)) return;
    let o = await this._client.prepareUpdatePastedLinks(e.uri, n, i);
    i.isCancellationRequested || r.set(t.metadataMime, new Mt.DataTransferItem(o));
  }
  async provideDocumentPasteEdits(e, n, r, i, o) {
    if (!this._isEnabled(e)) return;
    let a = r.get(t.metadataMime)?.value;
    if (!a) return;
    let c = await r.get(Or.textPlain)?.asString();
    if (!c || o.isCancellationRequested) return;
    let l = await this._client.getUpdatePastedLinksEdit(e.uri, n.map(u => new Mt.TextEdit(u, c)), a, o);
    if (!l?.length || o.isCancellationRequested) return;
    let d = new Mt.DocumentPasteEdit("", Mt.l10n.t("Paste and update pasted links"), t.kind),
      _ = new Mt.WorkspaceEdit();
    return _.set(e.uri, l.map(u => new Mt.TextEdit(new Mt.Range(u.range.start.line, u.range.start.character, u.range.end.line, u.range.end.character), u.newText))), d.additionalEdit = _, (!i.only || !t.kind.contains(i.only)) && (d.yieldTo = [Mt.DocumentDropOrPasteEditKind.Text]), [d];
  }
  _isEnabled(e) {
    return Mt.workspace.getConfiguration("markdown", e.uri).get("editor.updateLinksOnPaste.enabled", !0);
  }
};
function lC(t, e) {
  return Mt.languages.registerDocumentPasteEditProvider(t, new oo(e), {
    copyMimeTypes: [oo.metadataMime],
    providedPasteEditKinds: [oo.kind],
    pasteMimeTypes: [oo.metadataMime]
  });
}
function dC(t, e, n, r, i) {
  let o = cC();
  t.subscriptions.push(o);
  let a = new wc(t.globalState, t.workspaceState),
    s = new Ac(),
    c = new _l(e),
    l = new il(n, t, a, i, r),
    d = new ul(l, r, i, c);
  t.subscriptions.push(d), t.subscriptions.push(gG(e, s, n)), t.subscriptions.push(Cb(s, d, o, a, n)), t.subscriptions.push(pl.workspace.onDidChangeConfiguration(() => {
    d.updateConfiguration();
  }));
}
function gG(t, e, n) {
  let r = {
    language: "markdown",
    scheme: "*"
  };
  return pl.Disposable.from(jb(r, e), Jb(e, t), Zb(r, n), Rb(r, n), rC(t), lC(r, t));
}
var uC = Se(require("vscode"));
var ml = class extends Ft {
  get _outputChannel() {
    return this._outputChannelValue ??= this._register(uC.window.createOutputChannel("Markdown", {
      log: !0
    })), this._outputChannelValue;
  }
  constructor() {
    super();
  }
  trace(e, n, r) {
    this._outputChannel.trace(`${e}: ${n}`, ...(r ? [JSON.stringify(r, null, 4)] : []));
  }
};
var Ar = Se(require("vscode"));
var Pz = t => {
    t.core.ruler.push("source_map_data_attribute", n => {
      for (let r of n.tokens) r.map && r.type !== "inline" && (r.attrSet("data-line", String(r.map[0])), r.attrJoin("class", "code-line"), r.attrJoin("dir", "auto"));
    });
    let e = t.renderer.rules.html_block;
    e && (t.renderer.rules.html_block = (n, r, i, o, a) => `<div ${a.renderAttrs(n[r])} ></div>
` + e(n, r, i, o, a));
  },
  vf = class {
    tryGetCached(e, n) {
      if (this._cachedDocument && this._cachedDocument.uri.toString() === e.uri.toString() && e.version >= 0 && this._cachedDocument.version === e.version && this._cachedDocument.config.breaks === n.breaks && this._cachedDocument.config.linkify === n.linkify) return this._tokens;
    }
    update(e, n, r) {
      this._cachedDocument = {
        uri: e.uri,
        version: e.version,
        config: n
      }, this._tokens = r;
    }
    clean() {
      this._cachedDocument = void 0, this._tokens = void 0;
    }
  },
  ql = class {
    constructor(e, n, r) {
      this._contributionProvider = e;
      this._logger = r;
      this._slugCount = new Map();
      this._tokenCache = new vf();
      this.slugifier = n, e.onContributionsChanged(() => {
        this._md = void 0, this._tokenCache.clean();
      });
    }
    async getEngine(e) {
      let n = this._getConfig(e);
      return this._getEngine(n);
    }
    async _getEngine(e) {
      this._md || (this._md = (async () => {
        let i = (await Promise.resolve().then(() => Se(oy()))).default(await Lz(() => i));
        i.linkify.set({
          fuzzyLink: !1
        });
        for (let s of this._contributionProvider.contributions.markdownItPlugins.values()) try {
          i = (await s)(i);
        } catch (c) {
          console.error("Could not load markdown it plugin", c);
        }
        let o = await Promise.resolve().then(() => Se(sy())),
          a;
        return o.default({
          block: {
            ruler: {
              before: (s, c, l) => {
                a = l;
              }
            }
          }
        }, () => {}), i.block.ruler.before("fence", "front_matter", a, {
          alt: ["paragraph", "reference", "blockquote", "list"]
        }), this._addImageRenderer(i), this._addFencedRenderer(i), this._addLinkNormalizer(i), this._addLinkValidator(i), this._addNamedHeaders(i), this._addLinkRenderer(i), i.use(Pz), i;
      })());
      let n = await this._md;
      return n.set(e), n;
    }
    reloadPlugins() {
      this._md = void 0;
    }
    _tokenizeDocument(e, n, r) {
      let i = this._tokenCache.tryGetCached(e, n);
      if (i) return this._resetSlugCount(), i;
      this._logger.trace("MarkdownItEngine", `tokenizeDocument - ${e.uri}`);
      let o = this._tokenizeString(e.getText(), r);
      return this._tokenCache.update(e, n, o), o;
    }
    _tokenizeString(e, n) {
      return this._resetSlugCount(), n.parse(e, {});
    }
    _resetSlugCount() {
      this._slugCount = new Map();
    }
    async render(e, n) {
      let r = this._getConfig(typeof e == "string" ? void 0 : e.uri),
        i = await this._getEngine(r),
        o = typeof e == "string" ? this._tokenizeString(e, i) : this._tokenizeDocument(e, r, i),
        a = {
          containingImages: new Set(),
          currentDocument: typeof e == "string" ? void 0 : e.uri,
          resourceProvider: n
        };
      return {
        html: i.renderer.render(o, {
          ...i.options,
          ...r
        }, a),
        containingImages: a.containingImages
      };
    }
    async tokenize(e) {
      let n = this._getConfig(e.uri),
        r = await this._getEngine(n);
      return this._tokenizeDocument(e, n, r);
    }
    cleanCache() {
      this._tokenCache.clean();
    }
    _getConfig(e) {
      let n = io.getForResource(e ?? null);
      return {
        breaks: n.previewLineBreaks,
        linkify: n.previewLinkify,
        typographer: n.previewTypographer
      };
    }
    _addImageRenderer(e) {
      let n = e.renderer.rules.image;
      e.renderer.rules.image = (r, i, o, a, s) => {
        let c = r[i],
          l = c.attrGet("src");
        return l && (a.containingImages?.add(l), c.attrGet("data-src") || (c.attrSet("src", this._toResourceUri(l, a.currentDocument, a.resourceProvider)), c.attrSet("data-src", l))), n ? n(r, i, o, a, s) : s.renderToken(r, i, o);
      };
    }
    _addFencedRenderer(e) {
      let n = e.renderer.rules.fenced;
      e.renderer.rules.fenced = (r, i, o, a, s) => {
        let c = r[i];
        return c.map?.length && c.attrJoin("class", "hljs"), n ? n(r, i, o, a, s) : s.renderToken(r, i, o);
      };
    }
    _addLinkNormalizer(e) {
      let n = e.normalizeLink;
      e.normalizeLink = r => {
        try {
          if (zi(ct.vscode, r) || zi(ct["vscode-insiders"], r)) return n(Ar.Uri.parse(r).with({
            scheme: Ar.env.uriScheme
          }).toString());
        } catch {}
        return n(r);
      };
    }
    _addLinkValidator(e) {
      let n = e.validateLink;
      e.validateLink = r => n(r) || zi(ct.vscode, r) || zi(ct["vscode-insiders"], r) || /^data:image\/.*?;/.test(r);
    }
    _addNamedHeaders(e) {
      let n = e.renderer.rules.heading_open;
      e.renderer.rules.heading_open = (r, i, o, a, s) => {
        let c = this._tokenToPlainText(r[i + 1]),
          l = this.slugifier.fromHeading(c);
        if (this._slugCount.has(l.value)) {
          let d = this._slugCount.get(l.value);
          this._slugCount.set(l.value, d + 1), l = this.slugifier.fromHeading(l.value + "-" + (d + 1));
        } else this._slugCount.set(l.value, 0);
        return r[i].attrSet("id", l.value), n ? n(r, i, o, a, s) : s.renderToken(r, i, o);
      };
    }
    _tokenToPlainText(e) {
      if (e.children) return e.children.map(n => this._tokenToPlainText(n)).join("");
      switch (e.type) {
        case "text":
        case "emoji":
        case "code_inline":
          return e.content;
        default:
          return "";
      }
    }
    _addLinkRenderer(e) {
      let n = e.renderer.rules.link_open;
      e.renderer.rules.link_open = (r, i, o, a, s) => {
        let c = r[i],
          l = c.attrGet("href");
        return typeof l == "string" && c.attrSet("data-href", l), n ? n(r, i, o, a, s) : s.renderToken(r, i, o);
      };
    }
    _toResourceUri(e, n, r) {
      try {
        if (zi(ct.file, e)) {
          let i = Ar.Uri.parse(e);
          return r ? r.asWebviewUri(i).toString(!0) : e;
        }
        if (!/^[a-z\-]+:/i.test(e)) {
          let i = Ar.Uri.parse("markdown-link:" + e);
          if (i.path[0] === "/" && n) {
            let o = Ar.workspace.getWorkspaceFolder(n);
            if (o) {
              if (i = Ar.Uri.joinPath(o.uri, i.fsPath).with({
                fragment: i.fragment,
                query: i.query
              }), r) return r.asWebviewUri(i).toString(!0);
              i = i.with({
                scheme: "markdown-link"
              });
            }
          }
          return i.toString(!0).replace(/^markdown-link:/, "");
        }
        return e;
      } catch {
        return e;
      }
    }
  };
async function Lz(t) {
  let e = (await Promise.resolve().then(() => (aM(), oM))).default;
  return {
    html: !0,
    highlight: (n, r) => {
      if (r = kz(r), r && e.getLanguage(r)) try {
        return e.highlight(n, {
          language: r,
          ignoreIllegals: !0
        }).value;
      } catch {}
      return t().utils.escapeHtml(n);
    }
  };
}
function kz(t) {
  switch (t && t.toLowerCase()) {
    case "shell":
      return "sh";
    case "py3":
      return "python";
    case "tsx":
    case "typescriptreact":
      return "jsx";
    case "json5":
    case "jsonc":
      return "json";
    case "c#":
    case "csharp":
      return "cs";
    default:
      return t;
  }
}
var Ei = Se(require("vscode"));
function Fz(t, e) {
  return Ei.Uri.joinPath(t.extensionUri, e);
}
function* sM(t, e) {
  if (Array.isArray(e)) for (let n of e) try {
    yield Fz(t, n);
  } catch {}
}
var go;