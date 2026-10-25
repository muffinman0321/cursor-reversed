async function Ll(n, e) {
  let t = Ol.createServer(),
    i = Ft.createHash("sha256");
  if (n) i.update(n);else {
    let s = await new Promise((a, l) => Ft.randomBytes(20, (u, d) => u ? l(u) : a(d)));
    i.update(s);
  }
  let r = nh(i.digest("hex").substring(0, 10)),
    o = await uh(n, e);
  if (process.platform !== "win32") try {
    await so.promises.unlink(r);
  } catch {}
  return new Promise((s, a) => {
    try {
      t.on("error", l => a(l)), t.listen(r), s(new ns(t, r, o));
    } catch (l) {
      a(l);
    }
  });
}
var ns = class {
  constructor(e, t, i) {
    this.server = e;
    this._ipcHandlePath = t;
    this._authToken = i;
    this.handlers = new Map();
    this.server.on("request", this.onRequest.bind(this));
  }
  get ipcHandlePath() {
    return this._ipcHandlePath;
  }
  registerHandler(e, t) {
    return this.handlers.set(`/${e}`, t), _e(() => this.handlers.delete(e));
  }
  onRequest(e, t) {
    if (!e.url) {
      console.warn("Request lacks url");
      return;
    }
    if (e.headers["x-cursor-git-auth-token"] !== this._authToken) {
      console.warn("IPC request rejected: invalid or missing auth token"), t.writeHead(401), t.end();
      return;
    }
    let r = this.handlers.get(e.url);
    if (!r) {
      console.warn(`IPC handler for ${e.url} not found`);
      return;
    }
    let o = [];
    e.on("data", s => o.push(s)), e.on("end", () => {
      let s = JSON.parse(Buffer.concat(o).toString("utf8"));
      r.handle(s).then(a => {
        t.writeHead(200), t.end(JSON.stringify(a));
      }, () => {
        t.writeHead(500), t.end();
      });
    });
  }
  getEnv() {
    return {
      VSCODE_GIT_IPC_HANDLE: this.ipcHandlePath,
      VSCODE_GIT_IPC_AUTH_TOKEN: this._authToken
    };
  }
  getTerminalEnv() {
    return {
      VSCODE_GIT_IPC_HANDLE: this.ipcHandlePath,
      VSCODE_GIT_IPC_AUTH_TOKEN: this._authToken
    };
  }
  dispose() {
    this.handlers.clear(), this.server.close(), this._ipcHandlePath && process.platform !== "win32" && so.unlinkSync(this._ipcHandlePath);
  }
};
var ao = ie(require("path")),
  $e = require("vscode");
var lo = class {
    constructor(e) {
      this.disposable = it;
      this.featureDescription = "git editor";
      e && (this.disposable = e.registerHandler("git-editor", this)), this.env = {
        GIT_EDITOR: `"${ao.join(__dirname, e ? "git-editor.sh" : "git-editor-empty.sh")}"`,
        VSCODE_GIT_EDITOR_NODE: process.execPath,
        VSCODE_GIT_EDITOR_EXTRA_ARGS: "",
        VSCODE_GIT_EDITOR_MAIN: ao.join(__dirname, "git-editor-main.js")
      };
    }
    async handle({
      commitMessagePath: e
    }) {
      if (e) {
        let t = $e.Uri.file(e),
          i = await $e.workspace.openTextDocument(t);
        return await $e.window.showTextDocument(i, {
          preview: !1
        }), new Promise(r => {
          let o = $e.window.tabGroups.onDidChangeTabs(async s => {
            if (s.closed.some(a => a.input instanceof $e.TabInputText && a.input.uri.toString() === t.toString())) return o.dispose(), r(!0);
          });
        });
      }
    }
    getEnv() {
      return $e.workspace.getConfiguration("git").get("useEditorAsCommitInput") ? this.env : {};
    }
    getTerminalEnv() {
      let e = $e.workspace.getConfiguration("git");
      return e.get("useEditorAsCommitInput") && e.get("terminalGitEditor") ? this.env : {};
    }
    dispose() {
      this.disposable.dispose();
    }
  },
  co = class {
    constructor(e) {
      this._model = e;
      this._regex = /^#\s+(modified|new file|deleted|renamed|copied|type change):\s+(?<file1>.*?)(?:\s+->\s+(?<file2>.*))*$/gm;
    }
    provideDocumentLinks(e, t) {
      if (t.isCancellationRequested) return [];
      let i = this._model.getRepository(e.uri);
      if (!i) return [];
      let r = [];
      for (let o of e.getText().matchAll(this._regex)) {
        if (!o.groups) continue;
        let {
          file1: s,
          file2: a
        } = o.groups;
        s && r.push(this._createDocumentLink(i, e, o, s)), a && r.push(this._createDocumentLink(i, e, o, a));
      }
      return r;
    }
    _createDocumentLink(e, t, i, r) {
      let o = i[0].indexOf(r),
        s = t.positionAt(i.index + o),
        a = t.positionAt(i.index + o + r.length),
        l = new $e.DocumentLink(new $e.Range(s, a), $e.Uri.file(ao.join(e.root, r)));
      return l.tooltip = $e.l10n.t("Open File"), l;
    }
  };
var ss = ie(require("path")),
  Pe = ie(require("vscode"));
var uo = class {
  constructor(e) {
    this.model = e;
    this.providerRegistration = Pe.Disposable.from(Pe.workspace.registerEditSessionIdentityProvider("file", this), Pe.workspace.onWillCreateEditSessionIdentity(t => {
      t.waitUntil(this._onWillCreateEditSessionIdentity(t.workspaceFolder));
    }));
  }
  dispose() {
    this.providerRegistration.dispose();
  }
  async provideEditSessionIdentity(e, t) {
    await this.model.openRepository(ss.dirname(e.uri.fsPath));
    let i = this.model.getRepository(e.uri);
    if (await i?.status(), !i || !i?.HEAD?.upstream) return;
    let r = i.remotes.find(s => s.name === i.HEAD?.upstream?.remote)?.pushUrl?.replace(/^(git@[^\/:]+)(:)/i, "ssh://$1/"),
      o = r ? await Pe.workspace.getCanonicalUri(Pe.Uri.parse(r), {
        targetScheme: "https"
      }, t) : null;
    return JSON.stringify({
      remote: o?.toString() ?? r,
      ref: i.HEAD?.upstream?.name ?? null,
      sha: i.HEAD?.commit ?? null
    });
  }
  provideEditSessionIdentityMatch(e, t) {
    try {
      let i = Gl(e),
        r = Gl(t);
      return i.remote === r.remote && i.ref === r.ref && i.sha === r.sha ? Pe.EditSessionIdentityMatch.Complete : i.remote === r.remote && i.ref === r.ref && i.sha !== r.sha ? Pe.EditSessionIdentityMatch.Partial : Pe.EditSessionIdentityMatch.None;
    } catch {
      return Pe.EditSessionIdentityMatch.Partial;
    }
  }
  async _onWillCreateEditSessionIdentity(e) {
    await this._doPublish(e);
  }
  async _doPublish(e) {
    await this.model.openRepository(ss.dirname(e.uri.fsPath));
    let t = this.model.getRepository(e.uri);
    if (t && (await t.status(), !t.HEAD?.upstream && t.HEAD?.type === L.Head)) {
      let i = Pe.l10n.t("Publish Branch");
      if ((await Pe.window.showInformationMessage(Pe.l10n.t("The current branch is not published to the remote. Would you like to publish it to access your changes elsewhere?"), {
        modal: !0
      }, i)) !== i) throw new Pe.CancellationError();
      await Pe.commands.executeCommand("git.publish");
    }
  }
};
function Gl(n) {
  let {
    remote: e,
    ref: t,
    sha: i
  } = JSON.parse(n);
  return typeof e == "string" && e.endsWith(".git") && (e = e.slice(0, e.length - 4)), {
    remote: e,
    ref: t,
    sha: i
  };
}
var ce = require("vscode");
var ho = class {
    constructor(e) {
      this.model = e;
      this.severity = ce.DiagnosticSeverity.Warning;
      this.disposables = [];
      this.diagnostics = ce.languages.createDiagnosticCollection(), this.migrateInputValidationSettings().then(() => {
        St(V(ce.workspace.onDidChangeTextDocument, t => t.document.uri.scheme === "vscode-scm"), t => t.document)(this.onDidChangeTextDocument, this, this.disposables), V(ce.workspace.onDidChangeConfiguration, t => t.affectsConfiguration("git.inputValidation") || t.affectsConfiguration("git.inputValidationLength") || t.affectsConfiguration("git.inputValidationSubjectLength"))(this.onDidChangeConfiguration, this, this.disposables);
      });
    }
    getDiagnostics(e) {
      return this.diagnostics.get(e) ?? [];
    }
    async migrateInputValidationSettings() {
      try {
        let e = ce.workspace.getConfiguration("git"),
          t = e.inspect("inputValidation");
        if (t === void 0) return;
        typeof t.workspaceValue == "string" && (await e.update("inputValidation", t.workspaceValue !== "off", !1)), typeof t.globalValue == "string" && (await e.update("inputValidation", t.workspaceValue !== "off", !0));
      } catch {}
    }
    onDidChangeConfiguration() {
      for (let e of this.model.repositories) this.onDidChangeTextDocument(e.inputBox.document);
    }
    onDidChangeTextDocument(e) {
      let t = ce.workspace.getConfiguration("git");
      if (!t.get("inputValidation", !1)) {
        this.diagnostics.set(e.uri, void 0);
        return;
      }
      if (/^\s+$/.test(e.getText())) {
        let a = new ce.Range(e.lineAt(0).range.start, e.lineAt(e.lineCount - 1).range.end),
          l = new ce.Diagnostic(a, ce.l10n.t("Current commit message only contains whitespace characters"), this.severity);
        l.code = "empty_message", this.diagnostics.set(e.uri, [l]);
        return;
      }
      let r = [],
        o = t.get("inputValidationLength", 50),
        s = t.get("inputValidationSubjectLength", void 0);
      for (let a = 0; a < e.lineCount; a++) {
        let l = e.lineAt(a),
          u = a === 0 ? s ?? o : o;
        if (l.text.length > u) {
          let d = new ce.Diagnostic(l.range, ce.l10n.t("{0} characters over {1} in current line", l.text.length - u, u), this.severity);
          d.code = "line_length", r.push(d);
        }
      }
      this.diagnostics.set(e.uri, r);
    }
    dispose() {
      j(this.disposables);
    }
  },
  mo = class {
    constructor(e) {
      this.diagnosticsManager = e;
      this.disposables = [];
      this.disposables.push(ce.languages.registerCodeActionsProvider({
        scheme: "vscode-scm"
      }, this));
    }
    provideCodeActions(e, t) {
      let i = [],
        r = this.diagnosticsManager.getDiagnostics(e.uri),
        o = this.getWrapAllLinesCodeAction(e, r);
      for (let s of r) if (s.range.contains(t)) switch (s.code) {
        case "empty_message":
          {
            let a = new ce.WorkspaceEdit();
            a.delete(e.uri, s.range);
            let l = new ce.CodeAction(ce.l10n.t("Clear whitespace characters"), ce.CodeActionKind.QuickFix);
            l.diagnostics = [s], l.edit = a, i.push(l);
            break;
          }
        case "line_length":
          {
            let a = this.getWrapLineWorkspaceEdit(e, s.range),
              l = new ce.CodeAction(ce.l10n.t("Hard wrap line"), ce.CodeActionKind.QuickFix);
            l.diagnostics = [s], l.edit = a, i.push(l), o && (o.diagnostics = [s], i.push(o));
            break;
          }
      }
      return i;
    }
    getWrapLineWorkspaceEdit(e, t) {
      let i = this.wrapTextDocumentLine(e, t.start.line),
        r = new ce.WorkspaceEdit();
      return r.replace(e.uri, t, i.join(`
`)), r;
    }
    getWrapAllLinesCodeAction(e, t) {
      let i = t.filter(o => o.code === "line_length");
      if (i.length < 2) return;
      let r = new ce.CodeAction(ce.l10n.t("Hard wrap all lines"), ce.CodeActionKind.QuickFix);
      return r.edit = this.getWrapAllLinesWorkspaceEdit(e, i), r;
    }
    getWrapAllLinesWorkspaceEdit(e, t) {
      let i = new ce.WorkspaceEdit();
      for (let r of t) {
        let o = this.wrapTextDocumentLine(e, r.range.start.line);
        i.replace(e.uri, r.range, o.join(`
`));
      }
      return i;
    }
    wrapTextDocumentLine(e, t) {
      let i = ce.workspace.getConfiguration("git"),
        r = i.get("inputValidationLength", 50),
        o = i.get("inputValidationSubjectLength", void 0),
        s = t === 0 ? o ?? r : r,
        a = [],
        l = e.lineAt(t).text.trim(),
        u = 0;
      for (; l.length - u > s;) {
        let d = l.lastIndexOf(" ", u + s);
        if (d !== -1 && d > u) a.push(l.substring(u, d)), u = d + 1;else {
          let h = l.indexOf(" ", u + s);
          h !== -1 ? (a.push(l.substring(u, h)), u = h + 1) : (a.push(l.substring(u)), u = l.length);
        }
      }
      return u < l.length && a.push(l.substring(u)), a;
    }
    dispose() {
      j(this.disposables);
    }
  };
var N = require("vscode");
var Hl,
  as = class {
    constructor() {
      this[Hl] = "LinkedMap";
      this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
    }
    clear() {
      this._map.clear(), this._head = void 0, this._tail = void 0, this._size = 0, this._state++;
    }
    isEmpty() {
      return !this._head && !this._tail;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._head?.value;
    }
    get last() {
      return this._tail?.value;
    }
    has(e) {
      return this._map.has(e);
    }
    get(e, t = 0) {
      let i = this._map.get(e);
      if (i) return t !== 0 && this.touch(i, t), i.value;
    }
    set(e, t, i = 0) {
      let r = this._map.get(e);
      if (r) r.value = t, i !== 0 && this.touch(r, i);else {
        switch (r = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, i) {
          case 0:
            this.addItemLast(r);
            break;
          case 1:
            this.addItemFirst(r);
            break;
          case 2:
            this.addItemLast(r);
            break;
          default:
            this.addItemLast(r);
            break;
        }
        this._map.set(e, r), this._size++;
      }
      return this;
    }
    delete(e) {
      return !!this.remove(e);
    }
    remove(e) {
      let t = this._map.get(e);
      if (t) return this._map.delete(e), this.removeItem(t), this._size--, t.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      let e = this._head;
      return this._map.delete(e.key), this.removeItem(e), this._size--, e.value;
    }
    forEach(e, t) {
      let i = this._state,
        r = this._head;
      for (; r;) {
        if (t ? e.bind(t)(r.value, r.key, this) : e(r.value, r.key, this), this._state !== i) throw new Error("LinkedMap got modified during iteration.");
        r = r.next;
      }
    }
    keys() {
      let e = this,
        t = this._state,
        i = this._head,
        r = {
          [Symbol.iterator]() {
            return r;
          },
          next() {
            if (e._state !== t) throw new Error("LinkedMap got modified during iteration.");
            if (i) {
              let o = {
                value: i.key,
                done: !1
              };
              return i = i.next, o;
            } else return {
              value: void 0,
              done: !0
            };
          }
        };
      return r;
    }
    values() {
      let e = this,
        t = this._state,
        i = this._head,
        r = {
          [Symbol.iterator]() {
            return r;
          },
          next() {
            if (e._state !== t) throw new Error("LinkedMap got modified during iteration.");
            if (i) {
              let o = {
                value: i.value,
                done: !1
              };
              return i = i.next, o;
            } else return {
              value: void 0,
              done: !0
            };
          }
        };
      return r;
    }
    entries() {
      let e = this,
        t = this._state,
        i = this._head,
        r = {
          [Symbol.iterator]() {
            return r;
          },
          next() {
            if (e._state !== t) throw new Error("LinkedMap got modified during iteration.");
            if (i) {
              let o = {
                value: [i.key, i.value],
                done: !1
              };
              return i = i.next, o;
            } else return {
              value: void 0,
              done: !0
            };
          }
        };
      return r;
    }
    [(Hl = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._head,
        i = this.size;
      for (; t && i > e;) this._map.delete(t.key), t = t.next, i--;
      this._head = t, this._size = i, t && (t.previous = void 0), this._state++;
    }
    trimNew(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._tail,
        i = this.size;
      for (; t && i > e;) this._map.delete(t.key), t = t.previous, i--;
      this._tail = t, this._size = i, t && (t.next = void 0), this._state++;
    }
    addItemFirst(e) {
      if (!this._head && !this._tail) this._tail = e;else if (this._head) e.next = this._head, this._head.previous = e;else throw new Error("Invalid list");
      this._head = e, this._state++;
    }
    addItemLast(e) {
      if (!this._head && !this._tail) this._head = e;else if (this._tail) e.previous = this._tail, this._tail.next = e;else throw new Error("Invalid list");
      this._tail = e, this._state++;
    }
    removeItem(e) {
      if (e === this._head && e === this._tail) this._head = void 0, this._tail = void 0;else if (e === this._head) {
        if (!e.next) throw new Error("Invalid list");
        e.next.previous = void 0, this._head = e.next;
      } else if (e === this._tail) {
        if (!e.previous) throw new Error("Invalid list");
        e.previous.next = void 0, this._tail = e.previous;
      } else {
        let t = e.next,
          i = e.previous;
        if (!t || !i) throw new Error("Invalid list");
        t.previous = i, i.next = t;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, t) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(t !== 1 && t !== 2)) {
        if (t === 1) {
          if (e === this._head) return;
          let i = e.next,
            r = e.previous;
          e === this._tail ? (r.next = void 0, this._tail = r) : (i.previous = r, r.next = i), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          let i = e.next,
            r = e.previous;
          e === this._head ? (i.previous = void 0, this._head = i) : (i.previous = r, r.next = i), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      let e = [];
      return this.forEach((t, i) => {
        e.push([i, t]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (let [t, i] of e) this.set(t, i);
    }
  },
  ls = class extends as {
    constructor(e, t = 1) {
      super(), this._limit = e, this._ratio = Math.min(Math.max(0, t), 1);
    }
    get limit() {
      return this._limit;
    }
    set limit(e) {
      this._limit = e, this.checkTrim();
    }
    get ratio() {
      return this._ratio;
    }
    set ratio(e) {
      this._ratio = Math.min(Math.max(0, e), 1), this.checkTrim();
    }
    get(e, t = 2) {
      return super.get(e, t);
    }
    peek(e) {
      return super.get(e, 0);
    }
    set(e, t) {
      return super.set(e, t, 2), this;
    }
    checkTrim() {
      this.size > this._limit && this.trim(Math.round(this._limit * this._ratio));
    }
  },
  $i = class extends ls {
    constructor(e, t = 1) {
      super(e, t);
    }
    trim(e) {
      this.trimOld(e);
    }
    set(e, t) {
      return super.set(e, t), this.checkTrim(), this;
    }
  };
var cs = 20;
function Nl(n, e) {
  return n.some(t => t.modified.startLineNumber <= e && e < t.modified.endLineNumberExclusive);
}
function po(n, e) {
  return e - n;
}
function dh(n, e) {
  if (e.length === 0) return n;
  for (let t of e) {
    if (n < t.modified.startLineNumber) break;
    if (t.kind === N.TextEditorChangeKind.Addition) n = n - po(t.modified.startLineNumber, t.modified.endLineNumberExclusive);else if (t.kind === N.TextEditorChangeKind.Deletion) n = n + po(t.original.startLineNumber, t.original.endLineNumberExclusive);else if (t.kind === N.TextEditorChangeKind.Modification) {
      let i = po(t.original.startLineNumber, t.original.endLineNumberExclusive),
        r = po(t.modified.startLineNumber, t.modified.endLineNumberExclusive);
      i !== r && (n = n - (r - i));
    } else throw new Error("Unexpected change kind");
  }
  return n;
}
function Fl(n) {
  let e = new N.Position(n, Number.MAX_SAFE_INTEGER);
  return new N.Range(e, e);
}
function Ul(n) {
  return n.scheme === "file" || et(n);
}
function hh(n, e) {
  if (n === e) return !0;
  if (!n || !e || n.resource.toString() !== e.resource.toString() || n.blameInformation.length !== e.blameInformation.length) return !1;
  for (let t = 0; t < n.blameInformation.length; t++) {
    if (n.blameInformation[t].lineNumber !== e.blameInformation[t].lineNumber) return !1;
    let i = n.blameInformation[t].blameInformation,
      r = e.blameInformation[t].blameInformation;
    if (typeof i == "string" && typeof r == "string") {
      if (i !== r) return !1;
    } else if (typeof i != "string" && typeof r != "string") {
      if (i.hash !== r.hash) return !1;
    } else return !1;
  }
  return !0;
}
var us = class {
    constructor() {
      this._cache = new Map();
    }
    clear() {
      this._cache.clear();
    }
    delete(e) {
      return this._cache.delete(e);
    }
    get(e, t, i) {
      let r = this._getCacheKey(t, i);
      return this._cache.get(e)?.get(r);
    }
    set(e, t, i, r) {
      this._cache.has(e) || this._cache.set(e, new $i(100));
      let o = this._getCacheKey(t, i);
      this._cache.get(e).set(o, r);
    }
    _getCacheKey(e, t) {
      return Z(e, t).toString();
    }
  },
  Wi = class {
    constructor(e) {
      this._model = e;
      this._subjectMaxLength = 50;
      this._onDidChangeBlameInformation = new N.EventEmitter();
      this.onDidChangeBlameInformation = this._onDidChangeBlameInformation.event;
      this._commitInformationCache = new $i(100);
      this._repositoryBlameCache = new us();
      this._repositoryDisposables = new Map();
      this._enablementDisposables = [];
      this._disposables = [];
      N.workspace.onDidChangeConfiguration(this._onDidChangeConfiguration, this, this._disposables), this._onDidChangeConfiguration();
    }
    get textEditorBlameInformation() {
      return this._textEditorBlameInformation;
    }
    set textEditorBlameInformation(e) {
      hh(this._textEditorBlameInformation, e) || (this._textEditorBlameInformation = e, this._onDidChangeBlameInformation.fire());
    }
    _shouldIgnoreWhitespace() {
      return N.workspace.getConfiguration("git").get("blame.ignoreWhitespace") === !0;
    }
    getRepository(e) {
      return this._model.getRepository(e);
    }
    formatBlameInformationMessage(e, t, i) {
      let r = i.subject && i.subject.length > this._subjectMaxLength ? `${i.subject.substring(0, this._subjectMaxLength)}\u2026` : i.subject,
        o = {
          hash: i.hash,
          hashShort: kt(e, i.hash),
          subject: Gt(r ?? ""),
          authorName: i.authorName ?? "",
          authorEmail: i.authorEmail ?? "",
          authorDate: new Date(i.authorDate ?? new Date()).toLocaleString(),
          authorDateAgo: Mt(i.authorDate ?? new Date(), !0, !0)
        };
      return t.replace(/\$\{(.+?)\}/g, (s, a) => a in o ? o[a] : `\${${a}}`);
    }
    async getBlameInformationHover(e, t) {
      let i = [],
        r,
        o,
        s,
        a = this._model.getRepository(e);
      if (a) {
        try {
          o = this._commitInformationCache.get(t.hash), o || (o = await a.getCommit(t.hash), this._commitInformationCache.set(t.hash, o));
          let C = {
            commits: [{
              hash: t.hash,
              authorName: t.authorName,
              authorEmail: t.authorEmail
            }],
            size: cs
          };
          r = (await ni(this._model, a, C))?.get(t.hash);
        } catch {}
        (await a.getUnpublishedCommits()).has(t.hash) || i.push(...((await Br(this._model, a)) ?? [])), s = await si(this._model, a, o?.message ?? t.subject ?? "");
      }
      let l = new N.MarkdownString();
      l.isTrusted = !0, l.supportThemeIcons = !0;
      let u = o?.hash ?? t.hash,
        d = o?.authorName ?? t.authorName,
        h = o?.authorEmail ?? t.authorEmail,
        p = o?.authorDate ?? t.authorDate,
        f = r ? `![${d}](${r}|width=${cs},height=${cs})` : "$(account)";
      if (d) {
        if (h) {
          let y = N.l10n.t("Email");
          l.appendMarkdown(`${f} [**${d}**](mailto:${h} "${y} ${d}")`);
        } else l.appendMarkdown(`${f} **${d}**`);
        if (p) {
          let y = new Date(p).toLocaleString(void 0, {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "numeric",
            minute: "numeric"
          });
          l.appendMarkdown(`, $(history) ${Mt(p, !0, !0)} (${y})`);
        }
        l.appendMarkdown(`

`);
      }
      if (l.appendMarkdown(`${Gt(s ?? o?.message ?? t.subject ?? "")}

`), l.appendMarkdown(`---

`), o?.shortStat && (l.appendMarkdown(`<span>${o.shortStat.files === 1 ? N.l10n.t("{0} file changed", o.shortStat.files) : N.l10n.t("{0} files changed", o.shortStat.files)}</span>`), o.shortStat.insertions && l.appendMarkdown(`,&nbsp;<span style="color:var(--vscode-scmGraph-historyItemHoverAdditionsForeground);">${o.shortStat.insertions === 1 ? N.l10n.t("{0} insertion{1}", o.shortStat.insertions, "(+)") : N.l10n.t("{0} insertions{1}", o.shortStat.insertions, "(+)")}</span>`), o.shortStat.deletions && l.appendMarkdown(`,&nbsp;<span style="color:var(--vscode-scmGraph-historyItemHoverDeletionsForeground);">${o.shortStat.deletions === 1 ? N.l10n.t("{0} deletion{1}", o.shortStat.deletions, "(-)") : N.l10n.t("{0} deletions{1}", o.shortStat.deletions, "(-)")}</span>`), l.appendMarkdown(`

---

`)), l.appendMarkdown(`[\`$(git-commit) ${kt(e, u)} \`](command:git.viewCommit?${encodeURIComponent(JSON.stringify([e, u]))} "${N.l10n.t("Open Commit")}")`), l.appendMarkdown("&nbsp;"), l.appendMarkdown(`[$(copy)](command:git.copyContentToClipboard?${encodeURIComponent(JSON.stringify(u))} "${N.l10n.t("Copy Commit Hash")}")`), i.length > 0) {
        l.appendMarkdown("&nbsp;&nbsp;|&nbsp;&nbsp;");
        let y = i.map(C => `[${C.title}](command:${C.command}?${encodeURIComponent(JSON.stringify([...(C.arguments ?? []), u]))} "${C.tooltip}")`);
        l.appendMarkdown(y.join("&nbsp;"));
      }
      return l.appendMarkdown("&nbsp;&nbsp;|&nbsp;&nbsp;"), l.appendMarkdown(`[$(gear)](command:workbench.action.openSettings?%5B%22git.blame%22%5D "${N.l10n.t("Open Settings")}")`), l;
    }
    _onDidChangeConfiguration(e) {
      if (e && !e.affectsConfiguration("git.blame.editorDecoration.enabled") && !e.affectsConfiguration("git.blame.editorDecoration.forceDisabled") && !e.affectsConfiguration("git.blame.ignoreWhitespace") && !e.affectsConfiguration("git.blame.statusBarItem.enabled")) return;
      e?.affectsConfiguration("git.blame.ignoreWhitespace") && this._repositoryBlameCache.clear();
      let t = N.workspace.getConfiguration("git"),
        r = !(t.get("blame.editorDecoration.forceDisabled") === !0) && t.get("blame.editorDecoration.enabled") === !0,
        o = t.get("blame.statusBarItem.enabled") === !0;
      if (r && this._disableGitLensCurrentLineBlame(), r ? this._editorDecoration || (this._editorDecoration = new ds(this)) : (this._editorDecoration?.dispose(), this._editorDecoration = void 0), o ? this._statusBarItem || (this._statusBarItem = new hs(this)) : (this._statusBarItem?.dispose(), this._statusBarItem = void 0), r || o) {
        if (this._enablementDisposables.length === 0) {
          this._model.onDidOpenRepository(this._onDidOpenRepository, this, this._enablementDisposables), this._model.onDidCloseRepository(this._onDidCloseRepository, this, this._enablementDisposables);
          for (let s of this._model.repositories) this._onDidOpenRepository(s);
          N.window.onDidChangeActiveTextEditor(this._onDidChangeActiveTextEditor, this, this._enablementDisposables), N.window.onDidChangeTextEditorSelection(s => this._onDidChangeTextEditorState(s.textEditor, "selection"), this, this._enablementDisposables), N.window.onDidChangeTextEditorDiffInformation(s => this._onDidChangeTextEditorState(s.textEditor), this, this._enablementDisposables);
        }
      } else this._enablementDisposables = j(this._enablementDisposables);
      this._updateActiveTextEditorBlameInformation(N.window.activeTextEditor);
    }
    _disableGitLensCurrentLineBlame() {
      if (!N.extensions.getExtension("eamodio.gitlens")) return;
      let t = N.workspace.getConfiguration("gitlens");
      t.get("currentLine.enabled") === !0 && t.update("currentLine.enabled", !1, N.ConfigurationTarget.Global);
    }
    _onDidOpenRepository(e) {
      let t = [];
      e.onDidRunGitStatus(() => this._onDidRunGitStatus(e), this, t), this._repositoryDisposables.set(e, t);
    }
    _onDidCloseRepository(e) {
      let t = this._repositoryDisposables.get(e);
      t && j(t), this._repositoryDisposables.delete(e), this._repositoryBlameCache.delete(e);
    }
    _onDidRunGitStatus(e) {
      !e.HEAD?.commit || this._HEAD === e.HEAD.commit || (this._HEAD = e.HEAD.commit, this._updateActiveTextEditorBlameInformation(N.window.activeTextEditor));
    }
    _onDidChangeActiveTextEditor(e) {
      this.textEditorBlameInformation = void 0, this._updateActiveTextEditorBlameInformation(e);
    }
    _onDidChangeTextEditorState(e, t) {
      e === N.window.activeTextEditor && this._updateActiveTextEditorBlameInformation(e, t);
    }
    async _getBlameInformation(e, t) {
      let i = this._model.getRepository(e);
      if (!i) return;
      let r = this._repositoryBlameCache.get(i, e, t);
      if (r) return r;
      await oi();
      let o = (await i.blame2(e.fsPath, t, this._shouldIgnoreWhitespace())) ?? [];
      return this._repositoryBlameCache.set(i, e, t, o), o;
    }
    async _updateActiveTextEditorBlameInformation(e, t) {
      let i = N.window.activeTextEditor,
        r = e === i ? t : void 0;
      if (!i) {
        this.textEditorBlameInformation = void 0;
        return;
      }
      if (!i.diffInformation) return;
      let o = this._model.getRepository(i.document.uri);
      if (!o || !o.HEAD?.commit) return;
      if (!Ul(i.document.uri)) {
        this.textEditorBlameInformation = void 0;
        return;
      }
      if (r !== "selection" && i.selections.length === 1 && i.selections[0].start.line === 0 && i.selections[0].start.character === 0 && i.selections[0].end.line === 0 && i.selections[0].end.character === 0) {
        this.textEditorBlameInformation = void 0;
        return;
      }
      let s, a, l;
      if (et(i.document.uri)) {
        let {
          ref: p
        } = He(i.document.uri);
        if (/^[0-9a-f]{40}$/i.test(p) || p === "HEAD" || p === "~") a = s = [], l = void 0;else if (p === "") {
          let f = Fn(i);
          if (f && f.isStale) {
            this.textEditorBlameInformation = void 0;
            return;
          }
          a = [], l = s = f?.changes ?? [];
        } else throw new Error(`Unexpected ref: ${p}`);
      } else {
        let p = li(i);
        if (!p || p.isStale) {
          this.textEditorBlameInformation = void 0;
          return;
        }
        let f = Fn(i);
        if (f && f.isStale) {
          this.textEditorBlameInformation = void 0;
          return;
        }
        a = p.changes, l = f?.changes, s = l ?? a;
      }
      let u;
      if (!et(i.document.uri)) u = o.HEAD.commit;else {
        let {
          ref: p
        } = He(i.document.uri);
        u = /^[0-9a-f]{40}$/i.test(p) ? p : o.HEAD.commit;
      }
      let d = await this._getBlameInformation(i.document.uri, u);
      if (i !== N.window.activeTextEditor || !d) return;
      let h = [];
      for (let p of new Set(i.selections.map(f => f.active.line))) {
        if (Nl(a, p + 1)) {
          r === "selection" && h.push({
            lineNumber: p,
            blameInformation: N.l10n.t("Not Committed Yet")
          });
          continue;
        }
        if (Nl(l ?? [], p + 1)) {
          h.push({
            lineNumber: p,
            blameInformation: N.l10n.t("Not Committed Yet (Staged)")
          });
          continue;
        }
        let f = dh(p + 1, s),
          y = d.find(C => C.ranges.find(S => f >= S.startLineNumber && f <= S.endLineNumber));
        y && h.push({
          lineNumber: p,
          blameInformation: y
        });
      }
      this.textEditorBlameInformation = {
        resource: i.document.uri,
        blameInformation: h
      };
    }
    dispose() {
      for (let e of this._repositoryDisposables.values()) j(e);
      this._repositoryDisposables.clear(), this._disposables = j(this._disposables);
    }
  };
b([Ne], Wi.prototype, "_updateActiveTextEditorBlameInformation", 1);