var ds = class {
    constructor(e) {
      this._controller = e;
      this._disposables = [];
      this._decoration = N.window.createTextEditorDecorationType({
        after: {
          color: new N.ThemeColor("git.blame.editorDecorationForeground")
        }
      }), this._disposables.push(this._decoration), N.workspace.onDidChangeConfiguration(this._onDidChangeConfiguration, this, this._disposables), N.window.onDidChangeActiveTextEditor(this._onDidChangeActiveTextEditor, this, this._disposables), this._controller.onDidChangeBlameInformation(() => this._onDidChangeBlameInformation(), this, this._disposables), this._onDidChangeConfiguration();
    }
    async provideHover(e, t, i) {
      if (i.isCancellationRequested) return;
      let r = N.window.activeTextEditor;
      if (!r || t.character !== e.lineAt(t.line).range.end.character) return;
      let s = this._controller.textEditorBlameInformation?.blameInformation?.find(l => l.lineNumber === t.line);
      if (!s || typeof s.blameInformation == "string") return;
      let a = await this._controller.getBlameInformationHover(r.document.uri, s.blameInformation);
      if (!(!a || i.isCancellationRequested)) return {
        range: Fl(t.line),
        contents: [a]
      };
    }
    _onDidChangeConfiguration(e) {
      e && !e.affectsConfiguration("git.commitShortHashLength") && !e.affectsConfiguration("git.blame.editorDecoration.template") || (this._registerHoverProvider(), this._onDidChangeBlameInformation());
    }
    _onDidChangeActiveTextEditor() {
      for (let e of N.window.visibleTextEditors) e !== N.window.activeTextEditor && e.setDecorations(this._decoration, []);
      this._registerHoverProvider();
    }
    _onDidChangeBlameInformation() {
      let e = N.window.activeTextEditor;
      if (!e) return;
      let t = this._controller.textEditorBlameInformation?.blameInformation;
      if (!t || t.length === 0) {
        e.setDecorations(this._decoration, []);
        return;
      }
      let r = N.workspace.getConfiguration("git").get("blame.editorDecoration.template", "${subject}, ${authorName} (${authorDateAgo})"),
        o = t.map(s => {
          let a = typeof s.blameInformation != "string" ? this._controller.formatBlameInformationMessage(e.document.uri, r, s.blameInformation) : s.blameInformation;
          return this._createDecoration(s.lineNumber, a);
        });
      e.setDecorations(this._decoration, o);
    }
    _createDecoration(e, t) {
      return {
        range: Fl(e),
        renderOptions: {
          after: {
            contentText: t,
            margin: "0 0 0 50px"
          }
        }
      };
    }
    _registerHoverProvider() {
      this._hoverDisposable?.dispose(), N.window.activeTextEditor && Ul(N.window.activeTextEditor.document.uri) && (this._hoverDisposable = N.languages.registerHoverProvider({
        pattern: N.window.activeTextEditor.document.uri.fsPath
      }, this));
    }
    dispose() {
      this._hoverDisposable?.dispose(), this._hoverDisposable = void 0, this._disposables = j(this._disposables);
    }
  },
  hs = class {
    constructor(e) {
      this._controller = e;
      this._disposables = [];
      this._statusBarItem = N.window.createStatusBarItem("git.blame", N.StatusBarAlignment.Right, 200), this._statusBarItem.name = N.l10n.t("Git Blame Information"), this._disposables.push(this._statusBarItem), N.workspace.onDidChangeConfiguration(this._onDidChangeConfiguration, this, this._disposables), this._controller.onDidChangeBlameInformation(() => this._onDidChangeBlameInformation(), this, this._disposables);
    }
    _onDidChangeConfiguration(e) {
      !e.affectsConfiguration("git.commitShortHashLength") && !e.affectsConfiguration("git.blame.statusBarItem.template") || this._onDidChangeBlameInformation();
    }
    async _onDidChangeBlameInformation() {
      if (!N.window.activeTextEditor) {
        this._statusBarItem.hide();
        return;
      }
      let e = this._controller.textEditorBlameInformation?.blameInformation;
      if (!e || e.length === 0) {
        this._statusBarItem.hide();
        return;
      }
      if (typeof e[0].blameInformation == "string") this._statusBarItem.text = `$(git-commit) ${e[0].blameInformation}`, this._statusBarItem.tooltip = N.l10n.t("Git Blame Information"), this._statusBarItem.command = void 0;else {
        let i = N.workspace.getConfiguration("git").get("blame.statusBarItem.template", "${authorName} (${authorDateAgo})");
        this._statusBarItem.text = `$(git-commit) ${this._controller.formatBlameInformationMessage(N.window.activeTextEditor.document.uri, i, e[0].blameInformation)}`, this._statusBarItem.tooltip2 = r => this._provideTooltip(N.window.activeTextEditor.document.uri, e[0].blameInformation, r), this._statusBarItem.command = {
          title: N.l10n.t("Open Commit"),
          command: "git.viewCommit",
          arguments: [N.window.activeTextEditor.document.uri, e[0].blameInformation.hash]
        };
      }
      this._statusBarItem.show();
    }
    async _provideTooltip(e, t, i) {
      if (i.isCancellationRequested) return;
      let r = await this._controller.getBlameInformationHover(e, t);
      return i.isCancellationRequested ? void 0 : r;
    }
    dispose() {
      this._disposables = j(this._disposables);
    }
  };
var ms = ie(require("os")),
  $l = "userAndEmailCacher.gitAuthorName",
  Wl = "userAndEmailCacher.gitAuthorEmail",
  go = class {
    constructor(e, t, i) {
      this.extensionContext = e;
      this.globalState = t;
      this.logger = i;
    }
    init(e) {
      setTimeout(() => {
        this.initAsync(e).catch(t => {
          this.logger.error(`[main] Failed to get git author name: ${t}`);
        });
      }, 1e4);
    }
    async initAsync(e) {
      if (this.extensionContext.cursorExtensionInitValues && !this.extensionContext.cursorExtensionInitValues.bcIdForThisWindow) try {
        let {
          name: t,
          email: i
        } = await this.getGitAuthorInfo(e);
        t && this.globalState.update($l, t), i && this.globalState.update(Wl, i), this.logger.info(`[main] Stored git author name in global state: ${t} <${i}>`);
      } catch (t) {
        let i = t instanceof Error ? t.message : String(t);
        this.logger.error(`[main] Failed to get git author name: ${i}`);
      }
    }
    provideGitAuthorInfoIfNeeded() {
      if (this.extensionContext?.cursorExtensionInitValues?.bcIdForThisWindow && this.globalState) {
        let e = this.globalState.get($l),
          t = this.globalState.get(Wl);
        if (e && t) return {
          GIT_AUTHOR_NAME: e,
          GIT_AUTHOR_EMAIL: t
        };
      }
    }
    async getGitAuthorInfo(e) {
      let t = "",
        i = "";
      try {
        t = (await e.exec(ms.homedir(), ["config", "--global", "user.name"], {
          env: {}
        })).stdout.trim(), this.logger.debug(`[git] Successfully retrieved user.name from git config: ${t}`);
      } catch (r) {
        let o = r instanceof Error ? r.message : String(r);
        this.logger.debug(`[git] Failed to get git user.name: ${o}`);
      }
      try {
        i = (await e.exec(ms.homedir(), ["config", "--global", "user.email"], {
          env: {}
        })).stdout.trim(), this.logger.debug(`[git] Successfully retrieved user.email from git config: ${i}`);
      } catch (r) {
        let o = r instanceof Error ? r.message : String(r);
        this.logger.debug(`[git] Failed to get git user.email: ${o}`);
      }
      return {
        name: t,
        email: i
      };
    }
  };
var mh = {
    dispose: () => {}
  },
  ph = (n, e, t) => mh,
  Ki = class {
    constructor(e, t) {
      this.telemetryLevel = "off";
      this.onDidChangeTelemetryLevel = ph;
    }
    sendTelemetryEvent(e, t, i) {}
    sendRawTelemetryEvent(e, t, i) {}
    sendDangerousTelemetryEvent(e, t, i) {}
    sendTelemetryErrorEvent(e, t, i) {}
    sendDangerousTelemetryErrorEvent(e, t, i) {}
    dispose() {
      return Promise.resolve();
    }
  };
var Jl = [];
async function gh() {
  for (let n of Jl) await n();
}
async function Kl(n, e, t, i) {
  let r = K.workspace.getConfiguration("git").get("path"),
    o = Array.isArray(r) ? r : r ? [r] : [],
    {
      isTrusted: s,
      workspaceFolders: a = []
    } = K.workspace,
    l = s ? [] : a.map($ => Ut.normalize($.uri.fsPath).replace(/[\r\n]+$/, ""));
  !s && o.length !== 0 && (o = o.filter($ => Ut.isAbsolute($)));
  let u = await Ma(o, $ => {
      if (e.info(K.l10n.t('[main] Validating found git in: "{0}"', $)), l.length === 0) return !0;
      let q = Ut.normalize($).replace(/[\r\n]+$/, ""),
        E = l.some(oe => q.startsWith(oe));
      return E && e.info(K.l10n.t('[main] Skipped found git in: "{0}"', $)), !E;
    }, e),
    d;
  try {
    d = await Ll(n.storagePath, n.secrets);
  } catch ($) {
    e.error(`[main] Failed to create git IPC: ${$}`);
  }
  let h = new go(n, n.globalState, e),
    p = new to(d, h);
  i.push(p);
  let f = new lo(d);
  i.push(f);
  let y = {
      ...p.getEnv(),
      ...f.getEnv(),
      ...d?.getEnv()
    },
    C = new ro(n, [p, f, d]);
  i.push(C), e.info(K.l10n.t('[main] Using git "{0}" from "{1}"', u.version, u.path));
  let S = new br({
      gitPath: u.path,
      userAgent: `git/${u.version} (${yt.version?.() ?? yt.type()} ${yt.release()}; ${yt.platform()} ${yt.arch()}) vscode/${K.version} (${K.env.appName})`,
      version: u.version,
      env: y
    }),
    k = new Ht(S, p, n.globalState, n.workspaceState, e, t);
  i.push(k), h.init(S);
  let G = () => K.commands.executeCommand("setContext", "gitOpenRepositoryCount", `${k.repositories.length}`);
  k.onDidOpenRepository(G, null, i), k.onDidCloseRepository(G, null, i), G();
  let I = $ => {
    let q = $.split(/\r?\n/mg);
    for (; /^\s*$/.test(q[q.length - 1]);) q.pop();
    e.appendLine(q.join(`
`));
  };
  S.onOutput.addListener("log", I), i.push(_e(() => S.onOutput.removeListener("log", I)));
  let x = new Yr(S, k, n.globalState, e, t);
  i.push(x, new hi(k, e), new Xr(k), new Wi(k), new Oi(k, x), new uo(k), new Hr(k), new oo(k, e));
  let M = new _r(k);
  k.registerPostCommitCommandsProvider(M);
  let H = new ho(k);
  i.push(H);
  let W = new mo(H);
  i.push(W);
  let _ = K.languages.registerDocumentLinkProvider("git-commit", new co(k));
  return i.push(_), vh(u), K.commands.executeCommand("setContext", "gitVersion2.35", S.compareGitVersionTo("2.35") >= 0), k;
}
async function fh(n) {
  if (n.uri.scheme !== "file") return !1;
  let e = Ut.join(n.uri.fsPath, ".git");
  try {
    return (await new Promise((i, r) => jl.stat(e, (o, s) => o ? r(o) : i(s)))).isDirectory();
  } catch {
    return !1;
  }
}
async function yh() {
  let n = K.workspace.getConfiguration("git");
  if (n.get("ignoreMissingGitWarning") === !0 || !K.workspace.workspaceFolders || (await Promise.all(K.workspace.workspaceFolders.map(fh))).every(s => !s)) return;
  let i = K.l10n.t("Download Git"),
    r = K.l10n.t("Don't Show Again"),
    o = await K.window.showWarningMessage(K.l10n.t('Git not found. Install it or configure it using the "git.path" setting.'), i, r);
  o === i ? K.commands.executeCommand("vscode.open", K.Uri.parse("https://aka.ms/vscode-download-git")) : o === r && (await n.update("ignoreMissingGitWarning", !0, !0));
}
async function Vl(n) {
  let e = [];
  n.subscriptions.push(new K.Disposable(() => K.Disposable.from(...e).dispose()));
  let t = K.window.createOutputChannel("Git", {
    log: !0
  });
  e.push(t);
  let i = l => {
    t.appendLine(K.l10n.t("[main] Log level: {0}", K.LogLevel[l]));
  };
  e.push(t.onDidChangeLogLevel(i)), i(t.logLevel);
  let r = "",
    o = new Ki(r);
  if (Jl.push(() => o.dispose()), !K.workspace.getConfiguration("git", null).get("enabled")) {
    let l = V(K.workspace.onDidChangeConfiguration, h => h.affectsConfiguration("git")),
      u = V(l, () => K.workspace.getConfiguration("git", null).get("enabled") === !0),
      d = new It();
    return qe(u).then(async () => d.model = await Kl(n, t, o, e)), d;
  }
  try {
    let l = await Kl(n, t, o, e);
    return new It(l);
  } catch (l) {
    if (console.warn(l.message), t.warn(`[main] Failed to create model: ${l}`), !/Git installation not found/.test(l.message || "")) throw l;
    return o.sendTelemetryEvent("git.missing"), K.commands.executeCommand("setContext", "git.missing", !0), yh(), new It();
  } finally {
    e.push(new io(t));
  }
}
var zl;
function Rn() {
  return zl;
}
async function bh(n) {
  zl = n;
  let e = await Vl(n);
  return n.subscriptions.push(ul(e)), e;
}
async function Ch(n) {
  let e = K.workspace.getConfiguration("git");
  if (e.get("ignoreLegacyWarning") === !0 || !/^[01]/.test(n.version)) return;
  let i = K.l10n.t("Update Git"),
    r = K.l10n.t("Don't Show Again"),
    o = await K.window.showWarningMessage(K.l10n.t('You seem to have git "{0}" installed. Code works best with git >= 2', n.version), i, r);
  o === i ? K.commands.executeCommand("vscode.open", K.Uri.parse("https://aka.ms/vscode-download-git")) : o === r && (await e.update("ignoreLegacyWarning", !0, !0));
}
async function wh(n) {
  if (!/^2\.(25|26)\./.test(n.version)) return;
  let e = K.workspace.getConfiguration("git");
  if (e.get("ignoreWindowsGit27Warning") === !0) return;
  let i = K.l10n.t("Update Git"),
    r = K.l10n.t("Don't Show Again"),
    o = await K.window.showWarningMessage(K.l10n.t('There are known issues with the installed Git "{0}". Please update to Git >= 2.27 for the git features to work correctly.', n.version), i, r);
  o === i ? K.commands.executeCommand("vscode.open", K.Uri.parse("https://aka.ms/vscode-download-git")) : o === r && (await e.update("ignoreWindowsGit27Warning", !0, !0));
}
async function vh(n) {
  await Ch(n), process.platform === "win32" && (await wh(n));
}
0 && (module.exports = {
  _activate,
  activate,
  deactivate,
  getExtensionContext
});