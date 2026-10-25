var xp,
  ut,
  lo,
  po,
  uo,
  fo,
  Mr,
  Bi = x(() => {
    "use strict";

    xp = v(Cp()), ut = v(require("vscode"));
    Tp();
    Pp();
    wa();
    ae();
    le();
    ri();
    Je();
    lo = class i extends A {
      constructor(e, r, n, o, s, a, c, l) {
        super();
        this._serverId = e;
        this._serverSource = r;
        this._process = n;
        this._tsServerLog = o;
        this._requestCanceller = s;
        this._version = a;
        this._telemetryReporter = c;
        this._tracer = l;
        this._requestQueue = new co();
        this._callbacks = new ao();
        this._pendingResponses = new Set();
        this._onEvent = this._register(new ut.EventEmitter());
        this.onEvent = this._onEvent.event;
        this._onExit = this._register(new ut.EventEmitter());
        this.onExit = this._onExit.event;
        this._onError = this._register(new ut.EventEmitter());
        this.onError = this._onError.event;
        this._process.onData(d => {
          this.dispatchMessage(d);
        }), this._process.onExit((d, p) => {
          this._onExit.fire({
            code: d,
            signal: p
          }), this._callbacks.destroy("server exited");
        }), this._process.onError(d => {
          this._onError.fire(d), this._callbacks.destroy("server errored");
        });
      }
      get tsServerLog() {
        return this._tsServerLog;
      }
      get pids() {
        let e = this._process.getPid();
        return e === void 0 ? [] : [e];
      }
      write(e) {
        this._process.write(e);
      }
      dispose() {
        super.dispose(), this._callbacks.destroy("server disposed"), this._pendingResponses.clear();
      }
      kill() {
        this._process.kill();
      }
      dispatchMessage(e) {
        try {
          switch (e.type) {
            case "response":
              this._serverSource ? this.dispatchResponse({
                ...e,
                _serverType: this._serverSource
              }) : this.dispatchResponse(e);
              break;
            case "event":
              {
                let r = e;
                if (r.event === "requestCompleted") {
                  let n = r.body.request_seq,
                    o = this._callbacks.fetch(n);
                  o && (this._tracer.traceRequestCompleted(this._serverId, "requestCompleted", n, o), o.onSuccess(void 0)), r.body.performanceData && this._onEvent.fire(r);
                } else this._tracer.traceEvent(this._serverId, r), this._onEvent.fire(r);
                break;
              }
            default:
              throw new Error(`Unknown message type ${e.type} received`);
          }
        } finally {
          this.sendNextRequests();
        }
      }
      tryCancelRequest(e, r) {
        let n = e.seq,
          o = this._callbacks.peek(n);
        o?.traceId !== void 0 && this._telemetryReporter.logTraceEvent("TSServer.tryCancelRequest", o.traceId, JSON.stringify({
          command: r,
          cancelled: !0
        }));
        try {
          return this._requestQueue.tryDeletePendingRequest(n) ? (this.logTrace(`Canceled request with sequence number ${n}`), !0) : this._requestCanceller.tryCancelOngoingRequest(n) ? !0 : (this.logTrace(`Tried to cancel request with sequence number ${n}. But request got already delivered.`), !1);
        } finally {
          this.fetchCallback(n)?.onSuccess(new It.Cancelled(`Cancelled request ${n} - ${r}`));
        }
      }
      dispatchResponse(e) {
        let r = this.fetchCallback(e.request_seq);
        r && (r.traceId !== void 0 && this._telemetryReporter.logTraceEvent("TSServerRequest.dispatchResponse", r.traceId, JSON.stringify({
          command: e.command,
          success: e.success,
          performanceData: e.performanceData
        })), this._tracer.traceResponse(this._serverId, e, r), e.success ? r.onSuccess(e) : e.message === "No content available." ? r.onSuccess(It.NoContent) : r.onError(Jt.create(this._serverId, this._version, e)));
      }
      executeImpl(e, r, n) {
        let o = this._requestQueue.createRequest(e, r),
          s = {
            request: o,
            expectsResponse: n.expectsResult,
            isAsync: n.isAsync,
            queueingType: i.getQueueingType(e, n.lowPriority)
          },
          a;
        n.expectsResult && (a = new Promise((l, d) => {
          let p = typeof o.arguments?.$traceId == "string" ? {
            onSuccess: l,
            onError: d,
            queuingStartTime: Date.now(),
            isAsync: n.isAsync,
            command: o.command,
            traceId: o.arguments.$traceId
          } : {
            onSuccess: l,
            onError: d,
            queuingStartTime: Date.now(),
            isAsync: n.isAsync,
            command: o.command
          };
          if (this._callbacks.add(o.seq, p, n.isAsync), n.token) {
            let u = cr() ? xp.Cancellation.addData(o) : void 0;
            n.token.onCancellationRequested(() => {
              u?.(), this.tryCancelRequest(o, e);
            });
          }
        }).catch(l => {
          throw l instanceof Jt && (n.token?.isCancellationRequested || this._telemetryReporter.logTelemetry("languageServiceErrorResponse", l.telemetry)), l;
        })), this._requestQueue.enqueue(s);
        let c = r?.$traceId;
        if (r && typeof c == "string") {
          let l = this._requestQueue.length - 1,
            d = this._pendingResponses.size,
            p = {
              command: o.command,
              queueLength: l,
              pendingResponses: d
            };
          l > 0 && (p.queuedCommands = this._requestQueue.getQueuedCommands(!0)), d > 0 && (p.pendingCommands = this.getPendingCommands()), this._telemetryReporter.logTraceEvent("TSServer.enqueueRequest", c, JSON.stringify(p));
        }
        return this.sendNextRequests(), [a];
      }
      getPendingCommands() {
        let e = [];
        for (let r of this._pendingResponses) {
          let n = this._callbacks.peek(r);
          if (typeof n?.command == "string" && (e.push(n.command), e.length >= 5)) break;
        }
        return e;
      }
      sendNextRequests() {
        for (; this._pendingResponses.size === 0 && this._requestQueue.length > 0;) {
          let e = this._requestQueue.dequeue();
          e && this.sendRequest(e);
        }
      }
      sendRequest(e) {
        let r = e.request;
        this._tracer.traceRequest(this._serverId, r, e.expectsResponse, this._requestQueue.length), e.expectsResponse && !e.isAsync && this._pendingResponses.add(e.request.seq);
        try {
          this.write(r), typeof r.arguments?.$traceId == "string" && this._telemetryReporter.logTraceEvent("TSServer.sendRequest", r.arguments.$traceId, JSON.stringify({
            command: r.command
          }));
        } catch (n) {
          this.fetchCallback(r.seq)?.onError(n);
        }
      }
      fetchCallback(e) {
        let r = this._callbacks.fetch(e);
        if (r) return this._pendingResponses.delete(e), r;
      }
      logTrace(e) {
        this._tracer.trace(this._serverId, e);
      }
      static {
        this.fenceCommands = new Set(["change", "close", "open", "updateOpen"]);
      }
      static getQueueingType(e, r) {
        return i.fenceCommands.has(e) ? 3 : r ? 2 : 1;
      }
    }, po = class i {
      constructor(t, e) {
        this.servers = t;
        this.delegate = e;
      }
      static {
        this.sharedCommands = new Set(["change", "close", "open", "updateOpen", "configure"]);
      }
      execute(t, e, r) {
        if (i.sharedCommands.has(t) && typeof r.executionTarget > "u") {
          let n = this.servers.map(() => Mr.Unresolved),
            o;
          if (r.token) {
            let a = new ut.CancellationTokenSource();
            r.token.onCancellationRequested(() => {
              n.some(c => c === Mr.Resolved) || a.cancel();
            }), o = a.token;
          }
          let s = [];
          for (let a = 0; a < this.servers.length; ++a) {
            let l = this.servers[a].server.executeImpl(t, e, {
              ...r,
              token: o
            })[0];
            s.push(l), l && l.then(d => {
              n[a] = Mr.Resolved;
              let p = n.find(u => u.type === Mr.Type.Errored);
              return p && this.delegate.onFatalError(t, p.err), d;
            }, d => {
              throw n[a] = new Mr.Errored(d), n.some(p => p === Mr.Resolved) && this.delegate.onFatalError(t, d), d;
            });
          }
          return s;
        }
        for (let {
          canRun: n,
          server: o
        } of this.servers) if (!n || n(t, r)) return o.executeImpl(t, e, r);
        throw new Error(`Could not find server for command: '${t}'`);
      }
    }, uo = class i extends A {
      constructor(e, r) {
        super();
        this._onEvent = this._register(new ut.EventEmitter());
        this.onEvent = this._onEvent.event;
        this._onExit = this._register(new ut.EventEmitter());
        this.onExit = this._onExit.event;
        this._onError = this._register(new ut.EventEmitter());
        this.onError = this._onError.event;
        this.getErrServer = e.getErr, this.mainServer = e.primary, this.router = new po([{
          server: this.getErrServer,
          canRun: n => ["geterr", "geterrForProject"].includes(n)
        }, {
          server: this.mainServer,
          canRun: void 0
        }], r), this._register(this.getErrServer.onEvent(n => {
          i.diagnosticEvents.has(n.event) && this._onEvent.fire(n);
        })), this._register(this.mainServer.onEvent(n => {
          i.diagnosticEvents.has(n.event) || this._onEvent.fire(n);
        })), this._register(this.getErrServer.onError(n => this._onError.fire(n))), this._register(this.mainServer.onError(n => this._onError.fire(n))), this._register(this.mainServer.onExit(n => {
          this._onExit.fire(n), this.getErrServer.kill();
        }));
      }
      static {
        this.diagnosticEvents = new Set(["configFileDiag", "syntaxDiag", "semanticDiag", "suggestionDiag"]);
      }
      get tsServerLog() {
        return this.mainServer.tsServerLog;
      }
      get pids() {
        return [...this.getErrServer.pids, ...this.mainServer.pids];
      }
      kill() {
        this.getErrServer.kill(), this.mainServer.kill();
      }
      executeImpl(e, r, n) {
        return this.router.execute(e, r, n);
      }
    }, fo = class i extends A {
      constructor(e, r, n) {
        super();
        this._projectLoading = !0;
        this._onEvent = this._register(new ut.EventEmitter());
        this.onEvent = this._onEvent.event;
        this._onExit = this._register(new ut.EventEmitter());
        this.onExit = this._onExit.event;
        this._onError = this._register(new ut.EventEmitter());
        this.onError = this._onError.event;
        this.syntaxServer = e.syntax, this.semanticServer = e.semantic, this.router = new po([{
          server: this.syntaxServer,
          canRun: (o, s) => {
            switch (s.executionTarget) {
              case 0:
                return !1;
              case 1:
                return !0;
            }
            return i.syntaxAlwaysCommands.has(o) ? !0 : i.semanticCommands.has(o) ? !1 : !!(n && this.projectLoading && i.syntaxAllowedCommands.has(o));
          }
        }, {
          server: this.semanticServer,
          canRun: void 0
        }], r), this._register(this.syntaxServer.onEvent(o => this._onEvent.fire(o))), this._register(this.semanticServer.onEvent(o => {
          switch (o.event) {
            case "projectLoadingStart":
              this._projectLoading = !0;
              break;
            case "projectLoadingFinish":
            case "semanticDiag":
            case "syntaxDiag":
            case "suggestionDiag":
            case "configFileDiag":
              this._projectLoading = !1;
              break;
          }
          return this._onEvent.fire(o);
        })), this._register(this.semanticServer.onExit(o => {
          this._onExit.fire(o), this.syntaxServer.kill();
        })), this._register(this.semanticServer.onError(o => this._onError.fire(o)));
      }
      static {
        this.syntaxAlwaysCommands = new Set(["navtree", "getOutliningSpans", "jsxClosingTag", "selectionRange", "format", "formatonkey", "docCommentTemplate", "linkedEditingRange"]);
      }
      static {
        this.semanticCommands = new Set(["geterr", "geterrForProject", "projectInfo", "configurePlugin"]);
      }
      static {
        this.syntaxAllowedCommands = new Set(["completions", "completionEntryDetails", "completionInfo", "definition", "definitionAndBoundSpan", "documentHighlights", "implementation", "navto", "quickinfo", "references", "rename", "signatureHelp"]);
      }
      get projectLoading() {
        return this._projectLoading;
      }
      get tsServerLog() {
        return this.semanticServer.tsServerLog;
      }
      get pids() {
        return [...this.syntaxServer.pids, ...this.semanticServer.pids];
      }
      kill() {
        this.syntaxServer.kill(), this.semanticServer.kill();
      }
      executeImpl(e, r, n) {
        return this.router.execute(e, r, n);
      }
    };
    (n => {
      let i;
      (c => (c[c.Unresolved = 0] = "Unresolved", c[c.Resolved = 1] = "Resolved", c[c.Errored = 2] = "Errored"))(i = n.Type ||= {}), n.Unresolved = {
        type: 0
      }, n.Resolved = {
        type: 1
      };
      class r {
        constructor(s) {
          this.err = s;
          this.type = 2;
        }
      }
      n.Errored = r;
    })(Mr ||= {});
  });
var wp = {};
ee(wp, {
  default: () => Hi,
  register: () => Ny
});
function Ny(i, t, e, r) {
  return W([io(go.enabled, t.id), H(e, 2)], () => St.languages.registerCodeLensProvider(i.semantic, new Hi(e, r)));
}
var St,
  go,
  Hi,
  Rp = x(() => {
    "use strict";

    St = v(require("vscode"));
    Je();
    te();
    ae();
    ve();
    ye();
    xa();
    Bi();
    go = Object.freeze({
      enabled: "implementationsCodeLens.enabled",
      showOnInterfaceMethods: "implementationsCodeLens.showOnInterfaceMethods",
      showOnAllClassMethods: "implementationsCodeLens.showOnAllClassMethods"
    }), Hi = class extends At {
      constructor(e, r) {
        super(e, r);
        this._cachedResponse = r;
        this._enabled = this._register(new gt(go.enabled, !1)), this._register(this._enabled.onDidChange(() => this.changeEmitter.fire())), this._showOnInterfaceMethods = this._register(new gt(go.showOnInterfaceMethods, !1)), this._register(this._showOnInterfaceMethods.onDidChange(() => this.changeEmitter.fire())), this._showOnAllClassMethods = this._register(new gt(go.showOnAllClassMethods, !1)), this._register(this._showOnAllClassMethods.onDidChange(() => this.changeEmitter.fire()));
      }
      async provideCodeLenses(e, r) {
        return this._enabled.getValue(e) ? super.provideCodeLenses(e, r) : [];
      }
      async resolveCodeLens(e, r) {
        let n = N.toFileLocationRequestArgs(e.file, e.range.start),
          o = await this.client.execute("implementation", n, r, {
            lowPriority: !0,
            executionTarget: 0,
            cancelOnResourceChange: e.document
          });
        if (o.type !== "response" || !o.body) return e.command = o.type === "cancelled" ? At.cancelledCommand : At.errorCommand, e;
        let s = o.body.map(a => new St.Location(this.client.toResource(a.file), a.start.line === a.end.line ? M.fromTextSpan(a) : new St.Range(N.fromLocation(a.start), new St.Position(a.start.line, 0)))).filter(a => !(a.uri.toString() === e.document.toString() && a.range.start.line === e.range.start.line && a.range.start.character === e.range.start.character));
        return e.command = this.getCommand(s, e), e;
      }
      getCommand(e, r) {
        return {
          title: this.getTitle(e),
          command: e.length ? "editor.action.showReferences" : "",
          arguments: [r.document, r.range.start, e]
        };
      }
      getTitle(e) {
        return e.length === 1 ? St.l10n.t("1 implementation") : St.l10n.t("{0} implementations", e.length);
      }
      extractSymbol(e, r, n) {
        if (r.kind === g.interface) return pt(e, r);
        if ((r.kind === g.class || r.kind === g.method || r.kind === g.memberVariable || r.kind === g.memberGetAccessor || r.kind === g.memberSetAccessor) && /\babstract\b/.test(r.kindModifiers ?? "")) return pt(e, r);
        if (r.kind === g.method && n?.kind === g.interface && this._showOnInterfaceMethods.getValue(e)) return pt(e, r);
        if (r.kind === g.method && n?.kind === g.class && this._showOnAllClassMethods.getValue(e)) return /\bprivate\b/.test(r.kindModifiers ?? "") ? void 0 : pt(e, r);
      }
    };
  });
var kp = {};
ee(kp, {
  TypeScriptReferencesCodeLensProvider: () => mo,
  register: () => qy
});
function qy(i, t, e, r) {
  return W([io(Ra.enabled, t.id), H(e, 2)], () => zi.languages.registerCodeLensProvider(i.semantic, new mo(e, r)));
}
var zi,
  Ra,
  mo,
  Ip = x(() => {
    "use strict";

    zi = v(require("vscode"));
    Je();
    Bi();
    te();
    ae();
    ve();
    ye();
    xa();
    Ra = Object.freeze({
      enabled: "referencesCodeLens.enabled",
      showOnAllFunctions: "referencesCodeLens.showOnAllFunctions"
    }), mo = class extends At {
      constructor(e, r) {
        super(e, r);
        this._cachedResponse = r;
        this._enabled = this._register(new gt(Ra.enabled, !1)), this._register(this._enabled.onDidChange(() => this.changeEmitter.fire())), this._showOnAllFunctions = this._register(new gt(Ra.showOnAllFunctions, !1)), this._register(this._showOnAllFunctions.onDidChange(() => this.changeEmitter.fire()));
      }
      async provideCodeLenses(e, r) {
        return this._enabled.getValue(e) ? super.provideCodeLenses(e, r) : [];
      }
      async resolveCodeLens(e, r) {
        let n = N.toFileLocationRequestArgs(e.file, e.range.start),
          o = await this.client.execute("references", n, r, {
            lowPriority: !0,
            executionTarget: 0,
            cancelOnResourceChange: e.document
          });
        if (o.type !== "response" || !o.body) return e.command = o.type === "cancelled" ? At.cancelledCommand : At.errorCommand, e;
        let s = o.body.refs.filter(a => !a.isDefinition).map(a => _e.fromTextSpan(this.client.toResource(a.file), a));
        return e.command = {
          title: this.getCodeLensLabel(s),
          command: s.length ? "editor.action.showReferences" : "",
          arguments: [e.document, e.range.start, s]
        }, e;
      }
      getCodeLensLabel(e) {
        return e.length === 1 ? zi.l10n.t("1 reference") : zi.l10n.t("{0} references", e.length);
      }
      extractSymbol(e, r, n) {
        if (n?.kind === g.enum) return pt(e, r);
        switch (r.kind) {
          case g.function:
            if (this._showOnAllFunctions.getValue(e) && r.nameSpan) return pt(e, r);
          case g.const:
          case g.let:
          case g.variable:
            if (/\bexport\b/.test(r.kindModifiers)) return pt(e, r);
            break;
          case g.class:
            if (r.text === "<class>") break;
            return pt(e, r);
          case g.interface:
          case g.type:
          case g.enum:
            return pt(e, r);
          case g.method:
          case g.memberGetAccessor:
          case g.memberSetAccessor:
          case g.constructorImplementation:
          case g.memberVariable:
            if (n && N.fromLocation(n.spans[0].start).isEqual(N.fromLocation(r.spans[0].start))) return;
            switch (n?.kind) {
              case g.class:
              case g.interface:
              case g.type:
                return pt(e, r);
            }
            break;
        }
      }
    };
  });
function ka(i, t) {
  return t.changes?.length ? Le.fromFileCodeEdits(i, t.changes) : void 0;
}
async function Ia(i, t, e) {
  let r = ka(i, t);
  return r && !(await Ep.workspace.applyEdit(r)) ? !1 : ho(i, t.commands, e);
}
async function ho(i, t, e) {
  if (t?.length) for (let r of t) await i.execute("applyCodeActionCommand", {
    command: r
  }, e);
  return !0;
}
var Ep,
  Ea = x(() => {
    "use strict";

    Ep = v(require("vscode"));
    te();
  });
function Ap(i, t) {
  if (i.insertText && typeof i.insertText != "string") return {
    snippet: i.insertText,
    parameterCount: 0
  };
  let e = jy(t),
    r = new Dp.SnippetString();
  return r.appendText(`${i.insertText || i.label}(`), Vy(r, e.parts, ", "), e.hasOptionalParameters && r.appendTabstop(), r.appendText(")"), r.appendTabstop(0), {
    snippet: r,
    parameterCount: e.parts.length + (e.hasOptionalParameters ? 1 : 0)
  };
}
function Vy(i, t, e) {
  for (let r = 0; r < t.length; ++r) {
    let n = t[r];
    i.appendPlaceholder(n.text), r !== t.length - 1 && i.appendText(e);
  }
}
function jy(i) {
  let t = [],
    e = [],
    r = !1,
    n = !1,
    o = 0,
    s = 0;
  e: for (let a = 0; a < i.length; ++a) {
    let c = i[a];
    switch (c.kind) {
      case zt.methodName:
      case zt.functionName:
      case zt.text:
      case zt.propertyName:
        o === 0 && s === 0 && (r = !0);
        break;
      case zt.parameterName:
        if (o === 1 && s === 0 && r) {
          let d = i[a + 1]?.text === "?",
            p = c.text === "this";
          d ? e.push(c) : (t.push(...e), e = []), !d && !p && t.push(c), n = n || d;
        }
        break;
      case zt.punctuation:
        if (c.text === "(") ++o;else if (c.text === ")") {
          if (--o, o <= 0 && r) break e;
        } else if (c.text === "..." && o === 1) {
          n = !0;
          break e;
        } else c.text === "{" ? ++s : c.text === "}" && --s;
        break;
    }
  }
  return {
    hasOptionalParameters: n,
    parts: t
  };
}
var Dp,
  _p = x(() => {
    "use strict";

    Dp = v(require("vscode"));
    Je();
  });
function Uy(i, t) {
  if (!i.text) return;
  function e(n) {
    return /^\s*[~`]{3}/m.test(n) ? n : "```tsx\n" + n + "\n```";
  }
  let r = vo(i.text, t);
  switch (i.name) {
    case "example":
      {
        r = $y(i.text);
        let n = r.match(/<caption>(.*?)<\/caption>\s*(\r\n|\n)/);
        return n?.index === 0 ? n[1] + `
` + e(r.substr(n[0].length)) : e(r);
      }
    case "author":
      {
        let n = r.match(/(.+)\s<([-.\w]+@[-.\w]+)>/);
        return n === null ? r : `${n[1]} ${n[2]}`;
      }
    case "default":
      return e(r);
    default:
      return r;
  }
}
function Wy(i, t) {
  switch (i.name) {
    case "augments":
    case "extends":
    case "param":
    case "template":
      {
        let n = Ky(i, t);
        if (n?.length === 3) {
          let o = n[1],
            s = n[2],
            a = `*@${i.name}* \`${o}\``;
          return s ? a + (s.match(/\r\n|\n/g) ? `  
` + s : ` \u2014 ${s}`) : a;
        }
        break;
      }
    case "return":
    case "returns":
      {
        if (!i.text?.length) return;
        break;
      }
  }
  let e = `*@${i.name}*`,
    r = Uy(i, t);
  return r ? e + (r.match(/\r\n|\n/g) ? `  
` + r : ` \u2014 ${r}`) : e;
}
function Ky(i, t) {
  if (i.name === "template") {
    let e = i.text;
    if (e && typeof e != "string") {
      let r = e.filter(o => o.kind === "typeParameterName").map(o => o.text).join(", "),
        n = e.filter(o => o.kind === "text").map(o => vo(o.text.replace(/^\s*-?\s*/, ""), t)).join(" ");
      return r ? ["", r, n] : void 0;
    }
  }
  return vo(i.text, t).split(/^(\S+)\s*-?\s*/);
}
function $y(i) {
  return typeof i == "string" ? i : i.map(t => t.text).join("");
}
function Xt(i, t) {
  return vo(i, t);
}
function vo(i, t) {
  if (!i) return "";
  if (typeof i == "string") return i;
  let e = [],
    r;
  for (let n of i) switch (n.kind) {
    case "link":
      if (r) {
        if (r.target) {
          let s = {
              file: {
                ...t.toResource(r.target.file).toJSON(),
                $mid: void 0
              },
              position: N.fromLocation(r.target.start)
            },
            a = `command:${ir.id}?${encodeURIComponent(JSON.stringify([s]))}`,
            c = r.text ? r.text : Da(r.name ?? "");
          e.push(`[${r.linkcode ? "`" + c + "`" : c}](${a} "${yo.l10n.t("Open symbol link")}")`);
        } else {
          let o = r.text ?? r.name;
          if (o) if (/^https?:/.test(o)) {
            let s = o.split(" ");
            if (s.length === 1 && !r.linkcode) e.push(`<${s[0]}>`);else {
              let a = s.length > 1 ? s.slice(1).join(" ") : s[0];
              e.push(`[${r.linkcode ? "`" + Da(a) + "`" : a}](${s[0]})`);
            }
          } else e.push(Da(o));
        }
        r = void 0;
      } else r = {
        linkcode: n.text === "{@linkcode "
      };
      break;
    case "linkName":
      r && (r.name = n.text, r.target = n.target);
      break;
    case "linkText":
      r && (r.text = n.text);
      break;
    default:
      e.push(n.text);
      break;
  }
  return e.join("");
}
function Da(i) {
  return i.replace(/`/g, "\\$&");
}
function By(i, t) {
  return i.map(e => Wy(e, t)).join(`  

`);
}
function Gi(i, t, e, r) {
  let n = new yo.MarkdownString();
  return Aa(n, i, t, e), n.baseUri = r, n.isTrusted = {
    enabledCommands: [ir.id]
  }, n;
}
function Aa(i, t, e, r) {
  if (t && i.appendMarkdown(Xt(t, r)), e) {
    let n = By(e, r);
    n && i.appendMarkdown(`

` + n);
  }
  return i.isTrusted = {
    enabledCommands: [ir.id]
  }, i;
}
var yo,
  So = x(() => {
    "use strict";

    yo = v(require("vscode"));
    na();
    te();
  });
var Mp = {};
ee(Mp, {
  register: () => Gy
});
function Hy(i) {
  if (!i.kindModifiers || i.kind !== g.script) return;
  let t = Ht(i.kindModifiers);
  for (let e of et.fileExtensionKindModifiers) if (t.has(e)) return i.name.toLowerCase().endsWith(e) ? i.name : i.name + e;
}
function zy(i, t) {
  return !t.nameSuggestions && i.kind === g.warning || !t.pathSuggestions && (i.kind === g.directory || i.kind === g.script || i.kind === g.externalModuleName) || !t.autoImportSuggestions && i.hasAction;
}
function Gy(i, t, e, r, n, o, s, a) {
  return W([H(e, 1, 2)], () => j.languages.registerCompletionItemProvider(i.syntax, new xo(e, t, r, n, o, s, a), ...xo.triggerCharacters));
}