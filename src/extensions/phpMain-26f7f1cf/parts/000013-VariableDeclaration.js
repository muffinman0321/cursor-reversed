var P = class {
  provideCompletionItems(e, t, r, n) {
    let s = [];
    if (!p.workspace.getConfiguration("php").get("suggest.basic", !0)) return Promise.resolve(s);
    let g = e.getWordRangeAtPosition(t),
      u = g ? e.getText(g) : "";
    if (g || (g = new p.Range(t, t)), n.triggerCharacter === ">") {
      let a = new p.Position(t.line, Math.max(0, t.character - 2));
      if (e.getText(new p.Range(a, t)) !== "->") return Promise.resolve(s);
    }
    let o = {},
      l = function (a, y, h) {
        let G = new p.CompletionItem(y);
        return G.kind = a, h && (h.description && (G.documentation = h.description), h.signature && (G.detail = h.signature)), G;
      },
      m = a => u.length === 0 || a.length >= u.length && a.substr(0, u.length) === u;
    if (m("php") && g.start.character >= 2) {
      let a = new p.Position(g.start.line, g.start.character - 2);
      if (e.getText(new p.Range(a, g.start)) === "<?") {
        let h = l(p.CompletionItemKind.Class, "<?php", null);
        return h.textEdit = new p.TextEdit(new p.Range(a, t), "<?php"), s.push(h), Promise.resolve(s);
      }
    }
    for (let a in x) x.hasOwnProperty(a) && m(a) && (o[a] = !0, s.push(l(p.CompletionItemKind.Variable, a, x[a])));
    for (let a in v) v.hasOwnProperty(a) && m(a) && (o[a] = !0, s.push(l(p.CompletionItemKind.Function, a, v[a])));
    for (let a in k) k.hasOwnProperty(a) && m(a) && (o[a] = !0, s.push(l(p.CompletionItemKind.Field, a, k[a])));
    for (let a in b) b.hasOwnProperty(a) && m(a) && (o[a] = !0, s.push(l(p.CompletionItemKind.Keyword, a, b[a])));
    let _ = e.getText();
    if (u[0] === "$") {
      let a = /\$([a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*)/g,
        y = null;
      for (; y = a.exec(_);) {
        let h = y[0];
        o[h] || (o[h] = !0, s.push(l(p.CompletionItemKind.Variable, h, null)));
      }
    }
    let $ = /function\s+([a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*)\s*\(/g,
      f = null;
    for (; f = $.exec(_);) {
      let a = f[1];
      o[a] || (o[a] = !0, s.push(l(p.CompletionItemKind.Function, a, null)));
    }
    return Promise.resolve(s);
  }
};
var F = require("vscode");
function X(i) {
  return i.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
}
var T = class {
  provideHover(e, t, r) {
    if (!F.workspace.getConfiguration("php").get("suggest.basic", !0)) return;
    let s = e.getWordRangeAtPosition(t);
    if (!s) return;
    let c = e.getText(s),
      g = v[c] || k[c] || x[c] || b[c];
    if (g && g.description) {
      let u = c + (g.signature || ""),
        o = [X(g.description), {
          language: "php",
          value: u
        }];
      return new F.Hover(o, s);
    }
  }
};
var w = require("vscode");
var Z = 10,
  Ce = 9,
  Re = 32,
  Pe = 91,
  Te = 93,
  Se = 123,
  De = 125,
  Ee = 40,
  Ge = 41,
  Ie = 44,
  Ae = 39,
  Fe = 34,
  ze = 95,
  Le = 97,
  Ne = 122,
  Me = 65,
  Oe = 90,
  He = 48,
  je = 57,
  Ue = 0,
  H = class {
    constructor(e, t, r) {
      this.lineNumber = r, this.offset = t, this.line = e.lineAt(this.lineNumber).text, this.model = e;
    }
    hasNext() {
      return this.lineNumber >= 0;
    }
    next() {
      if (this.offset < 0) return this.lineNumber > 0 ? (this.lineNumber--, this.line = this.model.lineAt(this.lineNumber).text, this.offset = this.line.length - 1, Z) : (this.lineNumber = -1, Ue);
      let e = this.line.charCodeAt(this.offset);
      return this.offset--, e;
    }
  },
  S = class {
    provideSignatureHelp(e, t, r) {
      if (!w.workspace.getConfiguration("php").get("suggest.basic", !0)) return null;
      let s = new H(e, t.character - 1, t.line),
        c = this.readArguments(s);
      if (c < 0) return null;
      let g = this.readIdent(s);
      if (!g) return null;
      let u = v[g] || b[g];
      if (!u || !u.signature) return null;
      let o = u.signature.substring(0, u.signature.lastIndexOf(")") + 1),
        l = new w.SignatureInformation(g + o, u.description),
        m = /\w*\s+\&?\$[\w_\.]+|void/g,
        _ = null;
      for (; (_ = m.exec(o)) !== null;) l.parameters.push({
        label: _[0],
        documentation: ""
      });
      let $ = new w.SignatureHelp();
      return $.signatures.push(l), $.activeSignature = 0, $.activeParameter = Math.min(c, l.parameters.length - 1), Promise.resolve($);
    }
    readArguments(e) {
      let t = 0,
        r = 0,
        n = 0,
        s = 0;
      for (; e.hasNext();) {
        let c = e.next();
        switch (c) {
          case Ee:
            if (t--, t < 0) return s;
            break;
          case Ge:
            t++;
            break;
          case Se:
            n--;
            break;
          case De:
            n++;
            break;
          case Pe:
            r--;
            break;
          case Te:
            r++;
            break;
          case Fe:
          case Ae:
            for (; e.hasNext() && c !== e.next(););
            break;
          case Ie:
            !t && !r && !n && s++;
            break;
        }
      }
      return -1;
    }
    isIdentPart(e) {
      return e === ze || e >= Le && e <= Ne || e >= Me && e <= Oe || e >= He && e <= je || e >= 128 && e <= 65535;
    }
    readIdent(e) {
      let t = !1,
        r = "";
      for (; e.hasNext();) {
        let n = e.next();
        if (!(!t && (n === Re || n === Ce || n === Z))) {
          if (this.isIdentPart(n)) t = !0, r = String.fromCharCode(n) + r;else if (t) return r;
        }
      }
      return r;
    }
  };
var _e = R(require("child_process")),
  $e = require("string_decoder"),
  he = R(me()),
  V = R(require("path")),
  d = R(require("vscode"));
var U = class {
    constructor() {
      this.activePromise = null, this.queuedPromise = null, this.queuedPromiseFactory = null;
    }
    queue(e) {
      if (this.activePromise) {
        if (this.queuedPromiseFactory = e, !this.queuedPromise) {
          let t = () => {
            this.queuedPromise = null;
            let r = this.queue(this.queuedPromiseFactory);
            return this.queuedPromiseFactory = null, r;
          };
          this.queuedPromise = new Promise(r => {
            this.activePromise.then(t, t).then(r);
          });
        }
        return new Promise((t, r) => {
          this.queuedPromise.then(t, r);
        });
      }
      return this.activePromise = e(), new Promise((t, r) => {
        this.activePromise.then(n => {
          this.activePromise = null, t(n);
        }, n => {
          this.activePromise = null, r(n);
        });
      });
    }
  },
  q = class {
    constructor(e) {
      this.defaultDelay = e, this.timeout = null, this.completionPromise = null, this.onResolve = null, this.task = null;
    }
    trigger(e, t = this.defaultDelay) {
      return this.task = e, this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise(r => {
        this.onResolve = r;
      }).then(() => {
        this.completionPromise = null, this.onResolve = null;
        let r = this.task();
        return this.task = null, r;
      })), this.timeout = setTimeout(() => {
        this.timeout = null, this.onResolve(void 0);
      }, t), this.completionPromise;
    }
    isTriggered() {
      return this.timeout !== null;
    }
    cancel() {
      this.cancelTimeout(), this.completionPromise && (this.completionPromise = null);
    }
    cancelTimeout() {
      this.timeout !== null && (clearTimeout(this.timeout), this.timeout = null);
    }
  },
  L = class extends q {
    constructor(e) {
      super(e), this.throttler = new U();
    }
    trigger(e, t) {
      return super.trigger(() => this.throttler.queue(e), t);
    }
  };
var B = class {
    constructor(e = "utf8") {
      this.stringDecoder = new $e.StringDecoder(e), this.remaining = null;
    }
    write(e) {
      let t = [],
        r = this.remaining ? this.remaining + this.stringDecoder.write(e) : this.stringDecoder.write(e);
      if (r.length < 1) return t;
      let n = 0,
        s;
      for (; n < r.length && ((s = r.charCodeAt(n)) === 13 || s === 10);) n++;
      let c = n;
      for (; c < r.length;) if (s = r.charCodeAt(c), s === 13 || s === 10) {
        for (t.push(r.substring(n, c)), c++; c < r.length && ((s = r.charCodeAt(c)) === 13 || s === 10);) c++;
        n = c;
      } else c++;
      return this.remaining = n < r.length ? r.substr(n) : null, t;
    }
    end() {
      return this.remaining;
    }
  },
  D = (t => (t[t.onSave = 0] = "onSave", t[t.onType = 1] = "onType", t))(D || {});
(t => (t.strings = {
  onSave: "onSave",
  onType: "onType"
}, t.from = function (r) {
  return r === "onType" ? 1 : 0;
}))(D ||= {});
var E = class i {
  constructor() {
    this.documentListener = null;
    this.validationEnabled = !0, this.pauseValidation = !1, this.loadConfigP = this.loadConfiguration();
  }
  static {
    this.MatchExpression = /(?:(?:Parse|Fatal) error): (.*)(?: in )(.*?)(?: on line )(\d+)/;
  }
  static {
    this.BufferArgs = ["-l", "-n", "-d", "display_errors=On", "-d", "log_errors=Off"];
  }
  static {
    this.FileArgs = ["-l", "-n", "-d", "display_errors=On", "-d", "log_errors=Off", "-f"];
  }
  activate(e) {
    this.diagnosticCollection = d.languages.createDiagnosticCollection(), e.push(this), e.push(d.workspace.onDidChangeConfiguration(() => this.loadConfigP = this.loadConfiguration())), d.workspace.onDidOpenTextDocument(this.triggerValidate, this, e), d.workspace.onDidCloseTextDocument(t => {
      this.diagnosticCollection.delete(t.uri), this.delayers && delete this.delayers[t.uri.toString()];
    }, null, e);
  }
  dispose() {
    if (this.diagnosticCollection && (this.diagnosticCollection.clear(), this.diagnosticCollection.dispose()), this.documentListener && (this.documentListener.dispose(), this.documentListener = null), this.delayers) {
      for (let e in this.delayers) this.delayers[e].cancel();
      this.delayers = void 0;
    }
  }
  async loadConfiguration() {
    let e = d.workspace.getConfiguration(),
      t = this.config?.executable;
    if (this.validationEnabled = e.get("php.validate.enable", !0), this.config = await Je(), this.delayers) for (let r in this.delayers) this.delayers[r].cancel();
    this.delayers = Object.create(null), this.pauseValidation && (this.pauseValidation = t === this.config.executable), this.documentListener && (this.documentListener.dispose(), this.documentListener = null), this.diagnosticCollection.clear(), this.validationEnabled && (this.config.trigger === 1 ? this.documentListener = d.workspace.onDidChangeTextDocument(r => {
      this.triggerValidate(r.document);
    }) : this.documentListener = d.workspace.onDidSaveTextDocument(this.triggerValidate, this), d.workspace.textDocuments.forEach(this.triggerValidate, this));
  }
  async triggerValidate(e) {
    if (await this.loadConfigP, !(e.languageId !== "php" || this.pauseValidation || !this.validationEnabled) && d.workspace.isTrusted) {
      let t = this.delayers;
      if (!t) return;
      let r = e.uri.toString(),
        n = t[r];
      n || (n = new L(this.config?.trigger === 1 ? 250 : 0), t[r] = n), n.trigger(() => this.doValidate(e));
    }
  }
  doValidate(e) {
    return new Promise(t => {
      let r = this.config.executable;
      if (!r) {
        this.showErrorMessage(d.l10n.t("Cannot validate since a PHP installation could not be found. Use the setting 'php.validate.executablePath' to configure the PHP executable.")), this.pauseValidation = !0, t();
        return;
      }
      if (!V.isAbsolute(r)) return;
      let n = new B(),
        s = [],
        c = o => {
          let l = o.match(i.MatchExpression);
          if (l) {
            let m = l[1],
              _ = parseInt(l[3]) - 1,
              $ = new d.Diagnostic(new d.Range(_, 0, _, 2 ** 31 - 1), m);
            s.push($);
          }
        },
        g = d.workspace.workspaceFolders && d.workspace.workspaceFolders[0] ? {
          cwd: d.workspace.workspaceFolders[0].uri.fsPath
        } : void 0,
        u;
      this.config.trigger === 0 ? (u = i.FileArgs.slice(0), u.push(e.fileName)) : u = i.BufferArgs;
      try {
        let o = _e.spawn(r, u, g);
        o.on("error", l => {
          if (this.pauseValidation) {
            t();
            return;
          }
          this.showError(l, r), this.pauseValidation = !0, t();
        }), o.pid ? (this.config.trigger === 1 && (o.stdin.write(e.getText()), o.stdin.end()), o.stdout.on("data", l => {
          n.write(l).forEach(c);
        }), o.stdout.on("end", () => {
          let l = n.end();
          l && c(l), this.diagnosticCollection.set(e.uri, s), t();
        })) : t();
      } catch (o) {
        this.showError(o, r);
      }
    });
  }
  async showError(e, t) {
    let r = null;
    if (e.code === "ENOENT" ? this.config.executable ? r = d.l10n.t("Cannot validate since {0} is not a valid php executable. Use the setting 'php.validate.executablePath' to configure the PHP executable.", t) : r = d.l10n.t("Cannot validate since no PHP executable is set. Use the setting 'php.validate.executablePath' to configure the PHP executable.") : r = e.message ? e.message : d.l10n.t("Failed to run php using path: {0}. Reason is unknown.", t), !!r) return this.showErrorMessage(r);
  }
  async showErrorMessage(e) {
    let t = d.l10n.t("Open Settings");
    (await d.window.showInformationMessage(e, t)) === t && d.commands.executeCommand("workbench.action.openSettings", "php.validate.executablePath");
  }
};
async function Je() {
  let i = d.workspace.getConfiguration(),
    e,
    t,
    r = i.inspect("php.validate.executablePath");
  if (r && r.workspaceValue ? (e = r.workspaceValue, t = !1) : r && r.globalValue ? (e = r.globalValue, t = !0) : (e = void 0, t = void 0), e && !V.isAbsolute(e)) {
    let s = d.workspace.workspaceFolders && d.workspace.workspaceFolders[0];
    s ? e = d.Uri.joinPath(s.uri, e).fsPath : e = void 0;
  } else e || (e = await Ye());
  let n = D.from(i.get("php.validate.run", D.strings.onSave));
  return {
    executable: e,
    executableIsUserDefined: t,
    trigger: n
  };
}
async function Ye() {
  try {
    return await (0, he.default)("php");
  } catch {
    return;
  }
}
function Qe(i) {
  new E().activate(i.subscriptions), i.subscriptions.push(N.languages.registerCompletionItemProvider("php", new P(), ">", "$")), i.subscriptions.push(N.languages.registerHoverProvider("php", new T())), i.subscriptions.push(N.languages.registerSignatureHelpProvider("php", new S(), "(", ","));
}
0 && (module.exports = {
  activate
});