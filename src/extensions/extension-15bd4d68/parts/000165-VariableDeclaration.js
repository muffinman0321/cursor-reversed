var nl = class {
  constructor() {
    this._usedPaths = new Set();
  }
  async getNewFilePath(e, n, r) {
    let i = zb(e),
      o = oG(i, e, n),
      a = ze.dirname(o),
      s = ze.extname(o),
      c = ze.basename(o);
    c = c.slice(0, c.length - s.length);
    for (let l = 0;; ++l) {
      if (r.isCancellationRequested) return;
      let d = l === 0 ? c : `${c}-${l}`,
        _ = eo.Uri.joinPath(a, d + s);
      if (!this._wasPathAlreadyUsed(_)) {
        if (i.overwriteBehavior === "overwrite") return this._usedPaths.add(_.toString()), {
          uri: _,
          overwrite: !0
        };
        try {
          await eo.workspace.fs.stat(_);
        } catch {
          if (!this._wasPathAlreadyUsed(_)) return this._usedPaths.add(_.toString()), {
            uri: _,
            overwrite: !1
          };
        }
      }
    }
  }
  _wasPathAlreadyUsed(e) {
    return this._usedPaths.has(e.toString());
  }
};
function oG(t, e, n) {
  let r = si(e.uri);
  for (let [i, o] of Object.entries(t.destination)) for (let a of Kb(i)) if (Xb.isMatch(r.path, a, {
    dot: !0
  })) return Qb(r, n.name, o, s => eo.workspace.getWorkspaceFolder(s)?.uri);
  return eo.Uri.joinPath(ze.dirname(r), n.name);
}
var to = class {
  constructor(e) {
    this._parser = e;
    this._yieldTo = [ot.DocumentDropOrPasteEditKind.Text, ot.DocumentDropOrPasteEditKind.Empty.append("markdown", "link", "image", "attachment")];
  }
  static {
    this.mimeTypes = [Or.textUriList, "files", ...Object.values(mb).map(e => `${e}/*`)];
  }
  async provideDocumentDropEdits(e, n, r, i) {
    let o = await this._createEdit(e, [new ot.Range(n, n)], r, {
      insert: this._getEnabled(e, "editor.drop.enabled"),
      copyIntoWorkspace: ot.workspace.getConfiguration("markdown", e).get("editor.drop.copyIntoWorkspace", "mediaFiles")
    }, void 0, i);
    if (!o || i.isCancellationRequested) return;
    let a = new ot.DocumentDropEdit(o.snippet);
    return a.title = o.label, a.kind = o.kind, a.additionalEdit = o.additionalEdits, a.yieldTo = [...this._yieldTo, ...o.yieldTo], a;
  }
  async provideDocumentPasteEdits(e, n, r, i, o) {
    let a = await this._createEdit(e, n, r, {
      insert: this._getEnabled(e, "editor.paste.enabled"),
      copyIntoWorkspace: ot.workspace.getConfiguration("markdown", e).get("editor.paste.copyIntoWorkspace", "mediaFiles")
    }, i, o);
    if (!a || o.isCancellationRequested) return;
    let s = new ot.DocumentPasteEdit(a.snippet, a.label, a.kind);
    return s.additionalEdit = a.additionalEdits, s.yieldTo = [...this._yieldTo, ...a.yieldTo], [s];
  }
  _getEnabled(e, n) {
    let r = ot.workspace.getConfiguration("markdown", e).get(n, !0);
    return r === !1 ? "never" : r === !0 ? "smart" : r;
  }
  async _createEdit(e, n, r, i, o, a) {
    if (i.insert === "never") return;
    let s = await this._createEditForMediaFiles(e, r, i.copyIntoWorkspace, a);
    if (!a.isCancellationRequested && (s || (s = await this._createEditFromUriListData(e, n, r, o, a)), !(!s || a.isCancellationRequested))) return (await jc(this._parser, e, i.insert, n, a)) || s.yieldTo.push(ot.DocumentDropOrPasteEditKind.Empty.append("uri")), s;
  }
  async _createEditFromUriListData(e, n, r, i, o) {
    let a = await r.get(Or.textUriList)?.asString();
    if (!a || o.isCancellationRequested) return;
    let s = ji.from(a);
    if (!s.entries.length) return;
    if (s.entries.length === 1 && (s.entries[0].uri.scheme === ct.http || s.entries[0].uri.scheme === ct.https) && !i?.only?.contains(Xn)) {
      let d = await r.get(Or.textPlain)?.asString();
      if (o.isCancellationRequested || d && aG(d, s)) return;
    }
    let c = kc(e, n, s, {
      linkKindHint: i?.only
    });
    if (!c) return;
    let l = new ot.WorkspaceEdit();
    return l.set(e.uri, c.edits), {
      label: c.label,
      kind: c.kind,
      snippet: new ot.SnippetString(""),
      additionalEdits: l,
      yieldTo: []
    };
  }
  async _createEditForMediaFiles(e, n, r, i) {
    if (r !== "mediaFiles" || si(e.uri).scheme === ct.untitled) return;
    let o = new nl(),
      a = Zi(await Promise.all(Array.from(n, async ([_, u]) => {
        let p = gb(_);
        if (!p) return;
        let g = u?.asFile();
        if (!g) return;
        if (g.uri && ot.workspace.getWorkspaceFolder(g.uri)) return {
          uri: g.uri,
          kind: p
        };
        let S = await o.getNewFilePath(e, g, i);
        if (S) return {
          uri: S.uri,
          kind: p,
          newFile: {
            contents: g,
            overwrite: S.overwrite
          }
        };
      })));
    if (!a.length) return;
    let s = Ea(e.uri, a);
    if (!s) return;
    let c = new ot.WorkspaceEdit();
    for (let _ of a) _.newFile && c.createFile(_.uri, {
      contents: _.newFile.contents,
      overwrite: _.newFile.overwrite
    });
    let {
      label: l,
      kind: d
    } = Eg(s);
    return {
      snippet: s.snippet,
      label: l,
      kind: d,
      additionalEdits: c,
      yieldTo: []
    };
  }
};
function aG(t, e) {
  if (t === e.entries[0].str) return !0;
  try {
    let n = ot.Uri.parse(t);
    return e.entries.some(r => r.uri.toString() === n.toString());
  } catch {
    return !1;
  }
}
function Zb(t, e) {
  let n = [Xn, qr, Mc, Pc, Lc];
  return ot.Disposable.from(ot.languages.registerDocumentPasteEditProvider(t, new to(e), {
    providedPasteEditKinds: n,
    pasteMimeTypes: to.mimeTypes
  }), ot.languages.registerDocumentDropEditProvider(t, new to(e), {
    providedDropEditKinds: n,
    dropMimeTypes: to.mimeTypes
  }));
}
var Je = Se(require("vscode"));
var xg = class t {
  static {
    this._addToIgnoreLinksCommandId = "_markdown.addToIgnoreLinks";
  }
  static {
    this._metadata = {
      providedCodeActionKinds: [Je.CodeActionKind.QuickFix]
    };
  }
  static register(e, n) {
    let r = Je.languages.registerCodeActionsProvider(e, new t(), t._metadata),
      i = n.register({
        id: t._addToIgnoreLinksCommandId,
        execute(o, a) {
          let s = "validate.ignoredLinks",
            c = Je.workspace.getConfiguration("markdown", o),
            l = new Set(c.get(s, []));
          l.add(a), c.update(s, [...l], Je.ConfigurationTarget.WorkspaceFolder);
        }
      });
    return Je.Disposable.from(r, i);
  }
  provideCodeActions(e, n, r, i) {
    let o = [];
    for (let a of r.diagnostics) switch (a.code) {
      case "link.no-such-reference":
      case "link.no-such-header-in-own-file":
      case "link.no-such-file":
      case "link.no-such-header-in-file":
        {
          let s = a.data?.hrefText;
          if (s) {
            let c = new Je.CodeAction(Je.l10n.t("Exclude '{0}' from link validation.", s), Je.CodeActionKind.QuickFix);
            c.command = {
              command: t._addToIgnoreLinksCommandId,
              title: "",
              arguments: [e.uri, s]
            }, o.push(c);
          }
          break;
        }
    }
    return o;
  }
};
function sG(t, e) {
  let n = Je.languages.createLanguageStatusItem("markdownStatus", t),
    r = "validate.enabled",
    i = "_markdown.toggleValidation",
    o = e.register({
      id: i,
      execute: s => {
        Je.workspace.getConfiguration("markdown").update(r, s);
      }
    }),
    a = () => {
      let s = Je.window.activeTextEditor?.document,
        c = s?.languageId === "markdown" ? s : void 0;
      Je.workspace.getConfiguration("markdown", c).get(r) ? (n.text = Je.l10n.t("Markdown link validation enabled"), n.command = {
        command: i,
        arguments: [!1],
        title: Je.l10n.t("Disable"),
        tooltip: Je.l10n.t("Disable validation of Markdown links")
      }) : (n.text = Je.l10n.t("Markdown link validation disabled"), n.command = {
        command: i,
        arguments: [!0],
        title: Je.l10n.t("Enable"),
        tooltip: Je.l10n.t("Enable validation of Markdown links")
      });
    };
  return a(), Je.Disposable.from(n, o, Je.workspace.onDidChangeConfiguration(s => {
    s.affectsConfiguration("markdown." + r) && a();
  }));
}
function jb(t, e) {
  return Je.Disposable.from(xg.register(t, e), sG(t, e));
}
var Nt = Se(require("vscode")),
  Mg = class {
    constructor(e) {
      this._client = e;
      this.id = "markdown.findAllFileReferences";
    }
    async execute(e) {
      if (e ??= Nt.window.activeTextEditor?.document.uri, !e) {
        Nt.window.showErrorMessage(Nt.l10n.t("Find file references failed. No resource provided."));
        return;
      }
      await Nt.window.withProgress({
        location: Nt.ProgressLocation.Window,
        title: Nt.l10n.t("Finding file references")
      }, async (n, r) => {
        let i = (await this._client.getReferencesToFileInWorkspace(e, r)).map(s => new Nt.Location(Nt.Uri.parse(s.uri), Pg(s.range))),
          o = Nt.workspace.getConfiguration("references"),
          a = o.inspect("preferredLocation");
        await o.update("preferredLocation", "view");
        try {
          await Nt.commands.executeCommand("editor.action.showReferences", e, new Nt.Position(0, 0), i);
        } finally {
          await o.update("preferredLocation", a?.workspaceFolderValue ?? a?.workspaceValue);
        }
      });
    }
  };
function Pg(t) {
  return new Nt.Range(t.start.line, t.start.character, t.end.line, t.end.character);
}
function Jb(t, e) {
  return t.register(new Mg(e));
}
var Lg = Se(require("path")),
  nC = Se(wg()),
  Ue = Se(require("vscode"));
var rl = class {
  constructor(e) {
    this.defaultDelay = e, this._timeout = null, this._cancelTimeout = null, this._onSuccess = null, this._task = null;
  }
  dispose() {
    this._doCancelTimeout();
  }
  trigger(e, n = this.defaultDelay) {
    return this._task = e, n >= 0 && this._doCancelTimeout(), this._cancelTimeout || (this._cancelTimeout = new Promise(r => {
      this._onSuccess = r;
    }).then(() => {
      this._cancelTimeout = null, this._onSuccess = null;
      let r = this._task && this._task?.();
      return this._task = null, r;
    })), (n >= 0 || this._timeout === null) && (this._timeout = setTimeout(() => {
      this._timeout = null, this._onSuccess?.(void 0);
    }, n >= 0 ? n : this.defaultDelay)), this._cancelTimeout;
  }
  _doCancelTimeout() {
    this._timeout !== null && (clearTimeout(this._timeout), this._timeout = null);
  }
};
var eC = Se(require("vscode")),
  tC = new class {
    constructor() {
      this._onCancellationRequestedEmitter = new eC.EventEmitter();
      this.onCancellationRequested = this._onCancellationRequestedEmitter.event;
    }
    get isCancellationRequested() {
      return !1;
    }
  }();
var Gr = Object.freeze({
  enabled: "updateLinksOnFileMove.enabled",
  include: "updateLinksOnFileMove.include",
  enableForDirectories: "updateLinksOnFileMove.enableForDirectories"
});
var kg = class extends Ft {
  constructor(n) {
    super();
    this._client = n;
    this._delayer = new rl(50);
    this._pendingRenames = new Set();
    this._register(Ue.workspace.onDidRenameFiles(async r => {
      await Promise.all(r.files.map(async i => {
        (await this._shouldParticipateInLinkUpdate(i.newUri)) && this._pendingRenames.add(i);
      })), this._pendingRenames.size && this._delayer.trigger(() => {
        Ue.window.withProgress({
          location: Ue.ProgressLocation.Window,
          title: Ue.l10n.t("Checking for Markdown links to update")
        }, () => this._flushRenames());
      });
    }));
  }
  async _flushRenames() {
    let n = Array.from(this._pendingRenames);
    this._pendingRenames.clear();
    let r = await this._getEditsForFileRename(n, tC);
    r && r.edit.size && (await this._confirmActionWithUser(r.resourcesBeingRenamed)) && (await Ue.workspace.applyEdit(r.edit));
  }
  async _confirmActionWithUser(n) {
    if (!n.length) return !1;
    switch (Ue.workspace.getConfiguration("markdown", n[0]).get(Gr.enabled)) {
      case "prompt":
        return this._promptUser(n);
      case "always":
        return !0;
      case "never":
      default:
        return !1;
    }
  }
  async _shouldParticipateInLinkUpdate(n) {
    let r = Ue.workspace.getConfiguration("markdown", n);
    if (r.get(Gr.enabled) === "never") return !1;
    let o = r.get(Gr.include);
    if (o) {
      for (let s of o) if (nC.isMatch(n.fsPath, s)) return !0;
    }
    return (await Ue.workspace.fs.stat(n)).type === Ue.FileType.Directory ? r.get(Gr.enableForDirectories, !0) : !1;
  }
  async _promptUser(n) {
    if (!n.length) return !1;
    let r = {
        title: Ue.l10n.t("No"),
        isCloseAffordance: !0
      },
      i = {
        title: Ue.l10n.t("Yes")
      },
      o = {
        title: Ue.l10n.t("Always")
      },
      a = {
        title: Ue.l10n.t("Never")
      };
    switch (await Ue.window.showInformationMessage(n.length === 1 ? Ue.l10n.t("Update Markdown links for '{0}'?", Lg.basename(n[0].fsPath)) : this._getConfirmMessage(Ue.l10n.t("Update Markdown links for the following {0} files?", n.length), n), {
      modal: !0
    }, r, i, o, a)) {
      case i:
        return !0;
      case r:
        return !1;
      case o:
        {
          let c = Ue.workspace.getConfiguration("markdown", n[0]);
          return c.update(Gr.enabled, "always", this._getConfigTargetScope(c, Gr.enabled)), !0;
        }
      case a:
        {
          let c = Ue.workspace.getConfiguration("markdown", n[0]);
          return c.update(Gr.enabled, "never", this._getConfigTargetScope(c, Gr.enabled)), !1;
        }
      default:
        return !1;
    }
  }
  async _getEditsForFileRename(n, r) {
    let i = await this._client.getEditForFileRenames(n.map(a => ({
      oldUri: a.oldUri.toString(),
      newUri: a.newUri.toString()
    })), r);
    if (!i?.edit.documentChanges?.length) return;
    let o = new Ue.WorkspaceEdit();
    for (let a of i.edit.documentChanges) {
      let s = Ue.Uri.parse(a.textDocument.uri);
      for (let c of a.edits) "newText" in c && o.replace(s, Pg(c.range), c.newText);
    }
    return {
      edit: o,
      resourcesBeingRenamed: i.participatingRenames.map(a => Ue.Uri.parse(a.newUri))
    };
  }
  _getConfirmMessage(n, r) {
    let o = [n];
    return o.push(""), o.push(...r.slice(0, 10).map(a => Lg.basename(a.fsPath))), r.length > 10 && (r.length - 10 === 1 ? o.push(Ue.l10n.t("...1 additional file not shown")) : o.push(Ue.l10n.t("...{0} additional files not shown", r.length - 10))), o.push(""), o.join(`
`);
  }
  _getConfigTargetScope(n, r) {
    let i = n.inspect(r);
    return i?.workspaceFolderValue ? Ue.ConfigurationTarget.WorkspaceFolder : i?.workspaceValue ? Ue.ConfigurationTarget.Workspace : Ue.ConfigurationTarget.Global;
  }
};
function rC(t) {
  return new kg(t);
}
var hn = Se(require("vscode"));
function ur(t) {
  return t.toString().replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function iC() {
  let t = "",
    e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  for (let n = 0; n < 64; n++) t += e.charAt(Math.floor(Math.random() * e.length));
  return t;
}
var cG = {
    cspAlertMessageText: hn.l10n.t("Some content has been disabled in this document"),
    cspAlertMessageTitle: hn.l10n.t("Potentially unsafe or insecure content has been disabled in the Markdown preview. Change the Markdown preview security setting to allow insecure content or enable scripts"),
    cspAlertMessageLabel: hn.l10n.t("Content Disabled Security Warning")
  },
  il = class {
    constructor(e, n, r, i, o) {
      this._engine = e;
      this._context = n;
      this._cspArbiter = r;
      this._contributionProvider = i;
      this._logger = o;
      this.iconPath = {
        dark: hn.Uri.joinPath(this._context.extensionUri, "media", "preview-dark.svg"),
        light: hn.Uri.joinPath(this._context.extensionUri, "media", "preview-light.svg")
      };
    }
    async renderDocument(e, n, r, i, o, a, s, c) {
      let l = e.uri,
        d = r.loadAndCacheConfiguration(l),
        _ = {
          source: l.toString(),
          fragment: a?.fragment || e.uri.fragment || void 0,
          line: i,
          selectedLine: o,
          scrollPreviewWithEditor: d.scrollPreviewWithEditor,
          scrollEditorWithPreview: d.scrollEditorWithPreview,
          doubleClickToSwitchToEditor: d.doubleClickToSwitchToEditor,
          disableSecurityWarnings: this._cspArbiter.shouldDisableSecurityWarnings(),
          webviewResourceRoot: n.asWebviewUri(e.uri).toString()
        };
      this._logger.trace("DocumentRenderer", `provideTextDocumentContent - ${e.uri}`, _);
      let u = iC(),
        p = this._getCsp(n, l, u),
        g = await this.renderBody(e, n);
      return c.isCancellationRequested ? {
        html: "",
        containingImages: new Set()
      } : {
        html: `<!DOCTYPE html>
			<html style="${ur(this._getSettingsOverrideStyles(d))}">
			<head>
				<meta http-equiv="Content-type" content="text/html;charset=UTF-8">
				${p}
				<meta id="vscode-markdown-preview-data"
					data-settings="${ur(JSON.stringify(_))}"
					data-strings="${ur(JSON.stringify(cG))}"
					data-state="${ur(JSON.stringify(a || {}))}"
					data-initial-md-content="${ur(g.html)}">
				<script src="${this._extensionResourcePath(n, "pre.js")}" nonce="${u}"></script>
				${this._getStyles(n, l, d, s)}
				<base href="${n.asWebviewUri(e.uri)}">
			</head>
			<body class="vscode-body ${d.scrollBeyondLastLine ? "scrollBeyondLastLine" : ""} ${d.wordWrap ? "wordWrap" : ""} ${d.markEditorSelection ? "showEditorSelection" : ""}">
				${this._getScripts(n, u)}
			</body>
			</html>`,
        containingImages: g.containingImages
      };
    }
    async renderBody(e, n) {
      let r = await this._engine.render(e, n);
      return {
        html: `<div class="markdown-body" dir="auto">${r.html}<div class="code-line" data-line="${e.lineCount}"></div></div>`,
        containingImages: r.containingImages
      };
    }
    renderFileNotFoundDocument(e) {
      let n = ze.basename(e);
      return `<!DOCTYPE html>
			<html>
			<body class="vscode-body">
				${hn.l10n.t("{0} cannot be found", n)}
			</body>
			</html>`;
    }
    _extensionResourcePath(e, n) {
      return e.asWebviewUri(hn.Uri.joinPath(this._context.extensionUri, "media", n)).toString();
    }
    _fixHref(e, n, r) {
      if (!r || r.startsWith("http:") || r.startsWith("https:") || r.startsWith("file:")) return r;
      if (r.startsWith("/") || /^[a-z]:\\/i.test(r)) return e.asWebviewUri(hn.Uri.file(r)).toString();
      let i = hn.workspace.getWorkspaceFolder(n);
      return i ? e.asWebviewUri(hn.Uri.joinPath(i.uri, r)).toString() : e.asWebviewUri(hn.Uri.joinPath(ze.dirname(n), r)).toString();
    }
    _computeCustomStyleSheetIncludes(e, n, r) {
      if (!Array.isArray(r.styles)) return "";
      let i = [];
      for (let o of r.styles) i.push(`<link rel="stylesheet" class="code-user-style" data-source="${ur(o)}" href="${ur(this._fixHref(e, n, o))}" type="text/css" media="screen">`);
      return i.join(`
`);
    }
    _getSettingsOverrideStyles(e) {
      return [e.fontFamily ? `--markdown-font-family: ${e.fontFamily};` : "", isNaN(e.fontSize) ? "" : `--markdown-font-size: ${e.fontSize}px;`, isNaN(e.lineHeight) ? "" : `--markdown-line-height: ${e.lineHeight};`].join(" ");
    }
    _getImageStabilizerStyles(e) {
      if (!e.length) return "";
      let n = `<style>
`;
      for (let r of e) n += `#${r.id}.loading {
					height: ${r.height}px;
					width: ${r.width}px;
				}
`;
      return n += `</style>
`, n;
    }
    _getStyles(e, n, r, i) {
      let o = [];
      for (let a of this._contributionProvider.contributions.previewStyles) o.push(`<link rel="stylesheet" type="text/css" href="${ur(e.asWebviewUri(a))}">`);
      return `${o.join(`
`)}
			${this._computeCustomStyleSheetIncludes(e, n, r)}
			${this._getImageStabilizerStyles(i)}`;
    }
    _getScripts(e, n) {
      let r = [];
      for (let i of this._contributionProvider.contributions.previewScripts) r.push(`<script async
				src="${ur(e.asWebviewUri(i))}"
				nonce="${n}"
				charset="UTF-8"></script>`);
      return r.join(`
`);
    }
    _getCsp(e, n, r) {
      let i = e.cspSource;
      switch (this._cspArbiter.getSecurityLevelForResource(n)) {
        case 1:
          return `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' ${i} http: https: data:; media-src 'self' ${i} http: https: data:; script-src 'nonce-${r}'; style-src 'self' ${i} 'unsafe-inline' http: https: data:; font-src 'self' ${i} http: https: data:;">`;
        case 3:
          return `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' ${i} https: data: http://localhost:* http://127.0.0.1:*; media-src 'self' ${i} https: data: http://localhost:* http://127.0.0.1:*; script-src 'nonce-${r}'; style-src 'self' ${i} 'unsafe-inline' https: data: http://localhost:* http://127.0.0.1:*; font-src 'self' ${i} https: data: http://localhost:* http://127.0.0.1:*;">`;
        case 2:
          return '<meta http-equiv="Content-Security-Policy" content="">';
        case 0:
        default:
          return `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' ${i} https: data:; media-src 'self' ${i} https: data:; script-src 'nonce-${r}'; style-src 'self' ${i} 'unsafe-inline' https: data:; font-src 'self' ${i} https: data:;">`;
      }
    }
  };
var _n = Se(require("vscode"));
var fe = Se(require("vscode"));
var oC = Se(require("vscode"));
function aC(t, e) {
  try {
    let n = new URL(t, e.toString());
    return oC.Uri.parse(n.toString());
  } catch {
    return;
  }
}
var Ra = Se(require("vscode"));
function ol(t, e) {
  let n = lG(t, e);
  e.revealRange(n, Ra.TextEditorRevealType.AtTop);
}
function lG(t, e) {
  t = Math.max(0, t);
  let n = Math.floor(t);
  if (n >= e.document.lineCount) return new Ra.Range(e.document.lineCount - 1, 0, e.document.lineCount - 1, 0);
  let r = t - n,
    i = e.document.lineAt(n).text,
    o = Math.floor(r * i.length);
  return new Ra.Range(n, o, n + 1, 0);
}
var no = class {
    constructor(e) {
      this.fragment = e;
      this.type = "fragment";
    }
  },
  ro = class {
    constructor(e) {
      this.line = e;
      this.type = "line";
    }
  };
var di = Se(require("vscode"));
var al = class extends Ft {
  constructor() {
    super();
    this._pendingUpdates = new cr();
    this._throttle = 50;
    this._previousTextEditorInfo = new cr();
    this._previousStaticEditorInfo = new cr();
    this._onChanged = this._register(new di.EventEmitter());
    this.onDidChanged = this._onChanged.event;
    if (di.window.activeTextEditor) {
      let n = sl(di.window.activeTextEditor);
      this.setPreviousTextEditorLine({
        uri: di.window.activeTextEditor.document.uri,
        line: n ?? 0
      });
    }
    this._register(di.window.onDidChangeTextEditorVisibleRanges(n => {
      if (Nn(n.textEditor.document)) {
        let r = sl(n.textEditor);
        typeof r == "number" && (this.updateLine(n.textEditor.document.uri, r), this.setPreviousTextEditorLine({
          uri: n.textEditor.document.uri,
          line: r
        }));
      }
    }));
  }
  setPreviousStaticEditorLine(n) {
    this._previousStaticEditorInfo.set(n.uri, n);
  }
  getPreviousStaticEditorLineByUri(n) {
    let r = this._previousStaticEditorInfo.get(n);
    return this._previousStaticEditorInfo.delete(n), r?.line;
  }
  setPreviousTextEditorLine(n) {
    this._previousTextEditorInfo.set(n.uri, n);
  }
  getPreviousTextEditorLineByUri(n) {
    let r = this._previousTextEditorInfo.get(n);
    return this._previousTextEditorInfo.delete(n), r?.line;
  }
  getPreviousStaticTextEditorLineByUri(n) {
    return this._previousStaticEditorInfo.get(n)?.line;
  }
  updateLine(n, r) {
    this._pendingUpdates.has(n) || setTimeout(() => {
      this._pendingUpdates.has(n) && (this._onChanged.fire({
        resource: n,
        line: this._pendingUpdates.get(n)
      }), this._pendingUpdates.delete(n));
    }, this._throttle), this._pendingUpdates.set(n, r);
  }
};
function sl(t) {
  if (!t.visibleRanges.length) return;
  let e = t.visibleRanges[0].start,
    n = e.line,
    r = t.document.lineAt(n),
    i = e.character / (r.text.length + 2);
  return n + i;
}