var je = class {
  constructor(e) {
    this.document = e;
  }
  provideCompletionItems(e, r) {
    let n = Tn(this.document.getText(), this.document.offsetAt(e));
    if (n.path.length >= 2 && n.path[1] === "configurationDefaults") return this.provideLanguageOverridesCompletionItems(n, e);
  }
  provideCodeActions(e, r, n) {
    let i = [];
    for (let o of r.diagnostics) if (o.message === at || o.message === lt) {
      let a = new $.CodeAction($.l10n.t("Remove activation event"), $.CodeActionKind.QuickFix);
      a.edit = new $.WorkspaceEdit();
      let l = o.range.with(o.range.end, o.range.end.translate(0, 1));
      this.document.getText(l) === "," ? a.edit.delete(this.document.uri, o.range.with(void 0, o.range.end.translate(0, 1))) : a.edit.delete(this.document.uri, o.range), i.push(a);
    }
    return i;
  }
  provideLanguageOverridesCompletionItems(e, r) {
    let n = this.getReplaceRange(e, r),
      i = this.document.getText(n);
    if (e.path.length === 2) {
      let o = `"[\${1:language}]": {
	"$0"
}`;
      return i && i.startsWith('"') && (n = new $.Range(new $.Position(n.start.line, n.start.character + 1), n.end), o = o.substring(1)), Promise.resolve([this.newSnippetCompletionItem({
        label: $.l10n.t("Language specific editor settings"),
        documentation: $.l10n.t("Override editor settings for language"),
        snippet: o,
        range: n
      })]);
    }
    return e.path.length === 3 && e.previousNode && typeof e.previousNode.value == "string" && e.previousNode.value.startsWith("[") ? (n = new $.Range(new $.Position(n.start.line, n.start.character + 2), n.end), $.languages.getLanguages().then(o => o.map(a => this.newSimpleCompletionItem(a, n, "", a + ']"')))) : Promise.resolve([]);
  }
  getReplaceRange(e, r) {
    let n = e.previousNode;
    if (n) {
      let i = this.document.positionAt(n.offset),
        o = this.document.positionAt(n.offset + n.length);
      if (i.isBeforeOrEqual(r) && o.isAfterOrEqual(r)) return new $.Range(i, o);
    }
    return new $.Range(r, r);
  }
  newSimpleCompletionItem(e, r, n, i) {
    let o = new $.CompletionItem(e);
    return o.kind = $.CompletionItemKind.Value, o.detail = n, o.insertText = i || e, o.range = r, o;
  }
  newSnippetCompletionItem(e) {
    let r = new $.CompletionItem(e.label);
    return r.kind = $.CompletionItemKind.Value, r.documentation = e.documentation, r.insertText = new $.SnippetString(e.snippet), r.range = e.range, r;
  }
};
var rt = xe(require("path")),
  N0 = xe(require("fs")),
  S0 = require("url");
var M = require("vscode");
var pn = /^(\^|>=)?((\d+)|x)\.((\d+)|x)\.((\d+)|x)(\-.*)?$/,
  F0 = /^-(\d{4})(\d{2})(\d{2})$/;
function w0(t) {
  return t = t.trim(), t === "*" || pn.test(t);
}
function En(t) {
  if (!w0(t)) return null;
  if (t = t.trim(), t === "*") return {
    hasCaret: !1,
    hasGreaterEquals: !1,
    majorBase: 0,
    majorMustEqual: !1,
    minorBase: 0,
    minorMustEqual: !1,
    patchBase: 0,
    patchMustEqual: !1,
    preRelease: null
  };
  let e = t.match(pn);
  return e ? {
    hasCaret: e[1] === "^",
    hasGreaterEquals: e[1] === ">=",
    majorBase: e[2] === "x" ? 0 : parseInt(e[2], 10),
    majorMustEqual: e[2] !== "x",
    minorBase: e[4] === "x" ? 0 : parseInt(e[4], 10),
    minorMustEqual: e[4] !== "x",
    patchBase: e[6] === "x" ? 0 : parseInt(e[6], 10),
    patchMustEqual: e[6] !== "x",
    preRelease: e[8] || null
  } : null;
}
function mn(t) {
  if (!t) return null;
  let e = t.majorBase,
    r = t.majorMustEqual,
    n = t.minorBase,
    i = t.minorMustEqual,
    o = t.patchBase,
    a = t.patchMustEqual;
  t.hasCaret && (e === 0 || (i = !1), a = !1);
  let l = 0;
  if (t.preRelease) {
    let u = F0.exec(t.preRelease);
    if (u) {
      let [, c, f, d] = u;
      l = Date.UTC(Number(c), Number(f) - 1, Number(d));
    }
  }
  return {
    majorBase: e,
    majorMustEqual: r,
    minorBase: n,
    minorMustEqual: i,
    patchBase: o,
    patchMustEqual: a,
    isMinimum: t.hasGreaterEquals,
    notBefore: l
  };
}
var ut = class {
  constructor(e, r) {
    this.text = e;
    this.resultChars = 0;
    this.pos = 0;
    this.pos = r;
  }
  getOffsetInEncoded(e) {
    let r = this.pos;
    for (;;) {
      if (this.resultChars > e) return r;
      if (this.text.charCodeAt(this.pos) === 92) {
        switch (r = this.pos, this.pos++, this.text.charCodeAt(this.pos++)) {
          case 34:
          case 92:
          case 47:
          case 98:
          case 102:
          case 110:
          case 114:
          case 116:
            this.resultChars += 1;
            break;
          case 117:
            {
              let o = this.scanHexDigits(4, !0);
              o >= 0 && (this.resultChars += String.fromCharCode(o).length);
              break;
            }
        }
        continue;
      }
      r = this.pos, this.pos++, this.resultChars++;
    }
  }
  scanHexDigits(e, r) {
    let n = 0,
      i = 0;
    for (; n < e || !r;) {
      let o = this.text.charCodeAt(this.pos);
      if (o >= 48 && o <= 57) i = i * 16 + o - 48;else if (o >= 65 && o <= 70) i = i * 16 + o - 65 + 10;else if (o >= 97 && o <= 102) i = i * 16 + o - 97 + 10;else break;
      this.pos++, n++;
    }
    return n < e && (i = -1), i;
  }
};
var rn = JSON.parse(N0.readFileSync(rt.join(M.env.appRoot, "product.json"), {
    encoding: "utf-8"
  })),
  Lc = (rn.extensionAllowedBadgeProviders || []).map(t => t.toLowerCase()),
  yc = (rn.extensionAllowedBadgeProvidersRegex || []).map(t => new RegExp(t)),
  Pc = rn.extensionEnabledApiProposals ?? {},
  Hc = ["onNotebookSerializer:"],
  Fc = ["onLanguage:", "onView:", "onAuthenticationRequest:", "onCommand:", "onCustomEditor:", "onTerminalProfile:", "onRenderer:", "onTerminalQuickFixRequest:", "onWalkthrough:"];
function wc(t) {
  return Lc.includes(t.authority.toLowerCase()) || yc.some(e => e.test(t.toString()));
}
var Bc = M.l10n.t("Images must use the HTTPS protocol."),
  Uc = M.l10n.t("SVGs are not a valid image source."),
  qc = M.l10n.t("Embedded SVGs are not a valid image source."),
  Gc = M.l10n.t("Data URLs are not a valid image source."),
  Kc = M.l10n.t("Relative image URLs require a repository with HTTPS protocol to be specified in the package.json."),
  zc = M.l10n.t("Relative badge URLs require a repository with HTTPS protocol to be specified in this package.json."),
  Vc = M.l10n.t("This proposal cannot be used because for this extension the product defines a fixed set of API proposals. You can test your extension but before publishing you MUST reach out to the VS Code team."),
  Yc = M.l10n.t("This activation event can be removed for extensions targeting engine version ^1.75 as VS Code will generate these automatically from your package.json contribution declarations."),
  jc = M.l10n.t("Using '*' activation is usually a bad idea as it impacts performance."),
  Wc = M.l10n.t("Error parsing the when-clause:");
var jt = class {
  constructor() {
    this.diagnosticsCollection = M.languages.createDiagnosticCollection("extension-editing");
    this.fileWatcher = M.workspace.createFileSystemWatcher("**/package.json");
    this.disposables = [this.diagnosticsCollection, this.fileWatcher];
    this.folderToPackageJsonInfo = {};
    this.packageJsonQ = new Set();
    this.readmeQ = new Set();
    this.disposables.push(M.workspace.onDidOpenTextDocument(e => this.queue(e)), M.workspace.onDidChangeTextDocument(e => this.queue(e.document)), M.workspace.onDidCloseTextDocument(e => this.clear(e)), this.fileWatcher.onDidChange(e => this.packageJsonChanged(this.getUriFolder(e))), this.fileWatcher.onDidCreate(e => this.packageJsonChanged(this.getUriFolder(e))), this.fileWatcher.onDidDelete(e => this.packageJsonChanged(this.getUriFolder(e)))), M.workspace.textDocuments.forEach(e => this.queue(e));
  }
  queue(e) {
    let r = e.uri.path;
    e.languageId === "json" && r.endsWith("/package.json") && (this.packageJsonQ.add(e), this.startTimer()), this.queueReadme(e);
  }
  queueReadme(e) {
    let r = e.uri.path;
    e.languageId === "markdown" && (r.toLowerCase().endsWith("/readme.md") || r.toLowerCase().endsWith("/changelog.md")) && (this.readmeQ.add(e), this.startTimer());
  }
  startTimer() {
    this.timer && clearTimeout(this.timer), this.timer = setTimeout(() => {
      this.lint().catch(console.error);
    }, 300);
  }
  async lint() {
    await Promise.all([this.lintPackageJson(), this.lintReadme()]);
  }
  async lintPackageJson() {
    for (let e of Array.from(this.packageJsonQ)) {
      if (this.packageJsonQ.delete(e), e.isClosed) continue;
      let r = [],
        n = Jt(e.getText()),
        i = this.readPackageJsonInfo(this.getUriFolder(e.uri), n);
      if (n && i.isExtension) {
        let o = q(n, ["icon"]);
        o && o.type === "string" && this.addDiagnostics(r, e, o.offset + 1, o.offset + o.length - 1, o.value, 0, i);
        let a = q(n, ["badges"]);
        a && a.type === "array" && a.children && a.children.map(m => q(m, ["url"])).filter(m => m && m.type === "string").map(m => this.addDiagnostics(r, e, m.offset + 1, m.offset + m.length - 1, m.value, 1, i));
        let l = q(n, ["publisher"]),
          u = q(n, ["name"]),
          c = q(n, ["enabledApiProposals"]);
        if (l?.type === "string" && u?.type === "string" && c?.type === "array") {
          let m = `${Ye(l)}.${Ye(u)}`,
            E = Pc[m];
          if (Array.isArray(E) && c.children) for (let _ of c.children) {
            let O = _.type === "string" ? Ye(_) : void 0;
            if (typeof O == "string" && !E.includes(O.split("@")[0])) {
              let C = e.positionAt(_.offset),
                v = e.positionAt(_.offset + _.length);
              r.push(new M.Diagnostic(new M.Range(C, v), Vc, M.DiagnosticSeverity.Error));
            }
          }
        }
        let f = q(n, ["activationEvents"]);
        if (f?.type === "array" && f.children) for (let m of f.children) {
          let E = Ye(m),
            _ = i.engineVersion && i.engineVersion?.majorBase >= 1 && i.engineVersion?.minorBase >= 75;
          if (i.implicitActivationEvents?.has(E) && Fc.some(O => E.startsWith(O))) {
            let O = e.positionAt(m.offset),
              C = e.positionAt(m.offset + m.length),
              v = _ ? lt : Yc;
            r.push(new M.Diagnostic(new M.Range(O, C), v, _ ? M.DiagnosticSeverity.Warning : M.DiagnosticSeverity.Information));
          }
          for (let O of Hc) if (_ && E.startsWith(O)) {
            let C = e.positionAt(m.offset),
              v = e.positionAt(m.offset + m.length);
            r.push(new M.Diagnostic(new M.Range(C, v), at, M.DiagnosticSeverity.Error));
          }
          if (E === "*") {
            let O = e.positionAt(m.offset),
              C = e.positionAt(m.offset + m.length),
              v = new M.Diagnostic(new M.Range(O, C), jc, M.DiagnosticSeverity.Information);
            v.code = {
              value: "star-activation",
              target: M.Uri.parse("https://code.visualstudio.com/api/references/activation-events#Start-up")
            }, r.push(v);
          }
        }
        let d = await this.lintWhenClauses(q(n, ["contributes"]), e);
        r.push(...d);
      }
      this.diagnosticsCollection.set(e.uri, r);
    }
  }
  async lintWhenClauses(e, r) {
    if (!e) return [];
    let n = [];
    function i(l, u) {
      if (l) switch (l.type) {
        case "property":
          if (l.children && l.children.length === 2) {
            let c = l.children[0],
              f = l.children[1];
            switch (f.type) {
              case "string":
                c.value === u && typeof f.value == "string" && n.push(f);
              case "object":
              case "array":
                i(f, u);
            }
          }
          break;
        case "object":
        case "array":
          l.children && l.children.forEach(c => i(c, u));
      }
    }
    [q(e, ["menus"]), q(e, ["views"]), q(e, ["viewsWelcome"]), q(e, ["keybindings"])].forEach(l => i(l, "when")), i(q(e, ["commands"]), "enablement");
    let o = await M.commands.executeCommand("_validateWhenClauses", n.map(l => l.value)),
      a = [];
    for (let l = 0; l < o.length; ++l) {
      let u = n[l],
        c = new ut(r.getText(), u.offset + 1);
      for (let f of o[l]) {
        let d = c.getOffsetInEncoded(f.offset),
          m = c.getOffsetInEncoded(f.offset + f.length),
          E = r.positionAt(d),
          _ = r.positionAt(m),
          O = `${Wc}

${f.errorMessage}`,
          C = new M.Diagnostic(new M.Range(E, _), O, M.DiagnosticSeverity.Error);
        C.code = {
          value: "See docs",
          target: M.Uri.parse("https://code.visualstudio.com/api/references/when-clause-contexts")
        }, a.push(C);
      }
    }
    return a;
  }
  async lintReadme() {
    for (let e of this.readmeQ) {
      if (this.readmeQ.delete(e), e.isClosed) continue;
      let r = this.getUriFolder(e.uri),
        n = this.folderToPackageJsonInfo[r.toString()];
      if (!n) {
        let c = await this.loadPackageJson(r);
        n = this.readPackageJsonInfo(r, c);
      }
      if (!n.isExtension) {
        this.diagnosticsCollection.set(e.uri, []);
        return;
      }
      let i = e.getText();
      this.markdownIt || (this.markdownIt = new (await Promise.resolve().then(() => xe(co()))).default());
      let o = this.markdownIt.parse(i, {}),
        a = (function c(f, d = 0, m = i.length) {
          let E = f.map(_ => {
            if (_.map) {
              let v = e.offsetAt(new M.Position(_.map[0], 0)),
                R = d = e.offsetAt(new M.Position(_.map[1], 0));
              return {
                token: _,
                begin: v,
                end: R
              };
            }
            return _.type === "image" && this.locateToken(i, d, m, _, _.attrGet("src")) || this.locateToken(i, d, m, _, _.content) || {
              token: _,
              begin: d,
              end: d
            };
          });
          return E.concat(...E.filter(_ => _.token.children && _.token.children.length).map(_ => c.call(this, _.token.children, _.begin, _.end)));
        }).call(this, o),
        l = [];
      a.filter(c => c.token.type === "image" && c.token.attrGet("src")).map(c => {
        let f = c.token.attrGet("src"),
          d = i.indexOf(f, c.begin);
        if (d !== -1 && d < c.end) this.addDiagnostics(l, e, d, d + f.length, f, 2, n);else {
          let m = c.token.content,
            E = i.indexOf(m, c.begin);
          E !== -1 && E < c.end && this.addDiagnostics(l, e, E, E + m.length, f, 2, n);
        }
      });
      let u;
      for (let c of a) if (c.token.type === "text" && c.token.content) {
        this.parse5 || (this.parse5 = await Promise.resolve().then(() => xe(g0())));
        let f = new this.parse5.SAXParser({
          locationInfo: !0
        });
        f.on("startTag", (d, m, E, _) => {
          if (d === "img") {
            let O = m.find(C => C.name === "src");
            if (O && O.value && _) {
              let C = i.indexOf(O.value, c.begin + _.startOffset);
              C !== -1 && C < c.end && this.addDiagnostics(l, e, C, C + O.value.length, O.value, 2, n);
            }
          } else if (d === "svg" && _) {
            let O = c.begin + _.startOffset,
              C = c.begin + _.endOffset,
              v = new M.Range(e.positionAt(O), e.positionAt(C));
            u = new M.Diagnostic(v, qc, M.DiagnosticSeverity.Warning), l.push(u);
          }
        }), f.on("endTag", (d, m) => {
          if (d === "svg" && u && m) {
            let E = c.begin + m.endOffset;
            u.range = new M.Range(u.range.start, e.positionAt(E));
          }
        }), f.write(c.token.content), f.end();
      }
      this.diagnosticsCollection.set(e.uri, l);
    }
  }
  locateToken(e, r, n, i, o) {
    if (o) {
      let a = e.indexOf(o, r);
      if (a !== -1) {
        let l = a + o.length;
        if (l <= n) return r = l, {
          token: i,
          begin: a,
          end: l
        };
      }
    }
  }
  readPackageJsonInfo(e, r) {
    let n = r && q(r, ["engines", "vscode"]),
      i = n?.type === "string" ? mn(En(n.value)) : null,
      o = r && q(r, ["repository", "url"]),
      a = o && tn(o.value),
      l = r && Qc(r),
      u = {
        isExtension: !!(n && n.type === "string"),
        hasHttpsRepository: !!(o && o.type === "string" && o.value && a && a.scheme.toLowerCase() === "https"),
        repository: a,
        implicitActivationEvents: l,
        engineVersion: i
      },
      c = e.toString(),
      f = this.folderToPackageJsonInfo[c];
    return f && (f.isExtension !== u.isExtension || f.hasHttpsRepository !== u.hasHttpsRepository) && this.packageJsonChanged(e), this.folderToPackageJsonInfo[c] = u, u;
  }
  async loadPackageJson(e) {
    if (e.scheme === "git") return;
    let r = e.with({
      path: rt.posix.join(e.path, "package.json")
    });
    try {
      let n = await M.workspace.fs.readFile(r);
      return Jt(Buffer.from(n).toString("utf-8"));
    } catch {
      return;
    }
  }
  packageJsonChanged(e) {
    delete this.folderToPackageJsonInfo[e.toString()];
    let r = e.toString().toLowerCase();
    M.workspace.textDocuments.filter(n => this.getUriFolder(n.uri).toString().toLowerCase() === r).forEach(n => this.queueReadme(n));
  }
  getUriFolder(e) {
    return e.with({
      path: rt.posix.dirname(e.path)
    });
  }
  addDiagnostics(e, r, n, i, o, a, l) {
    let u = /^\w[\w\d+.-]*:/.test(o),
      c = tn(o, l.repository ? l.repository.toString() : r.uri.toString());
    if (!c) return;
    let f = c.scheme.toLowerCase();
    if (u && f !== "https" && f !== "data") {
      let d = new M.Range(r.positionAt(n), r.positionAt(i));
      e.push(new M.Diagnostic(d, Bc, M.DiagnosticSeverity.Warning));
    }
    if (u && f === "data") {
      let d = new M.Range(r.positionAt(n), r.positionAt(i));
      e.push(new M.Diagnostic(d, Gc, M.DiagnosticSeverity.Warning));
    }
    if (!u && !l.hasHttpsRepository && a !== 0) {
      let d = new M.Range(r.positionAt(n), r.positionAt(i)),
        m = (() => {
          switch (a) {
            case 1:
              return zc;
            default:
              return Kc;
          }
        })();
      e.push(new M.Diagnostic(d, m, M.DiagnosticSeverity.Warning));
    }
    if (c.path.toLowerCase().endsWith(".svg") && !wc(c)) {
      let d = new M.Range(r.positionAt(n), r.positionAt(i));
      e.push(new M.Diagnostic(d, Uc, M.DiagnosticSeverity.Warning));
    }
  }
  clear(e) {
    this.diagnosticsCollection.delete(e.uri), this.packageJsonQ.delete(e);
  }
  dispose() {
    clearTimeout(this.timer), this.disposables.forEach(e => e.dispose()), this.disposables = [];
  }
};
function tn(t, e, r = !0) {
  try {
    let n = new S0.URL(t, e);
    return M.Uri.parse(n.toString());
  } catch {
    return r ? tn(encodeURI(t), e, !1) : null;
  }
}
function Qc(t) {
  let e = new Set();
  return q(t, ["contributes", "commands"])?.children?.forEach(m => {
    let E = q(m, ["command"]);
    E && E.type === "string" && e.add(`onCommand:${E.value}`);
  }), q(t, ["contributes", "authentication"])?.children?.forEach(m => {
    let E = q(m, ["id"]);
    E && E.type === "string" && e.add(`onAuthenticationRequest:${E.value}`);
  }), q(t, ["contributes", "languages"])?.children?.forEach(m => {
    let E = q(m, ["id"]),
      _ = q(m, ["configuration"]);
    E && E.type === "string" && _ && _.type === "string" && e.add(`onLanguage:${E.value}`);
  }), q(t, ["contributes", "customEditors"])?.children?.forEach(m => {
    let E = q(m, ["viewType"]);
    E && E.type === "string" && e.add(`onCustomEditor:${E.value}`);
  }), q(t, ["contributes", "views"])?.children?.forEach(m => {
    m.children?.find(_ => _.type === "array")?.children?.forEach(_ => {
      let O = q(_, ["id"]);
      O && O.type === "string" && e.add(`onView:${O.value}`);
    });
  }), q(t, ["contributes", "walkthroughs"])?.children?.forEach(m => {
    let E = q(m, ["id"]);
    E && E.type === "string" && e.add(`onWalkthrough:${E.value}`);
  }), q(t, ["contributes", "notebookRenderer"])?.children?.forEach(m => {
    let E = q(m, ["id"]);
    E && E.type === "string" && e.add(`onRenderer:${E.value}`);
  }), q(t, ["contributes", "terminal", "profiles"])?.children?.forEach(m => {
    let E = q(m, ["id"]);
    E && E.type === "string" && e.add(`onTerminalProfile:${E.value}`);
  }), q(t, ["contributes", "terminal", "quickFixes"])?.children?.forEach(m => {
    let E = q(m, ["id"]);
    E && E.type === "string" && e.add(`onTerminalQuickFixRequest:${E.value}`);
  }), q(t, ["contributes", "taskDefinitions"])?.children?.forEach(m => {
    let E = q(m, ["type"]);
    E && E.type === "string" && e.add(`onTaskType:${E.value}`);
  }), e;
}
function Xc(t) {
  t.subscriptions.push($c()), t.subscriptions.push(Jc()), t.subscriptions.push(new jt());
}
function $c() {
  return nn.languages.registerCompletionItemProvider({
    language: "json",
    pattern: "**/package.json"
  }, {
    provideCompletionItems(t, e, r) {
      return new je(t).provideCompletionItems(e, r);
    }
  });
}
function Jc() {
  return nn.languages.registerCodeActionsProvider({
    language: "json",
    pattern: "**/package.json"
  }, {
    provideCodeActions(t, e, r, n) {
      return new je(t).provideCodeActions(e, r, n);
    }
  });
}
0 && (module.exports = {
  activate
});