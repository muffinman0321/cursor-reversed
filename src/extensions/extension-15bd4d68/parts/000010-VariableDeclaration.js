var gp = f(ir => {
  "use strict";

  Object.defineProperty(ir, "__esModule", {
    value: !0
  });
  ir.DiagnosticFeature = ir.DiagnosticPullMode = ir.vsdiag = void 0;
  var i0 = ys(),
    Le = require("vscode"),
    Rt = Re(),
    o0 = St(),
    sp = qe();
  function Os(t, e) {
    return t[e] === void 0 && (t[e] = {}), t[e];
  }
  var Kn;
  (function (t) {
    let e;
    (function (n) {
      n.full = "full", n.unChanged = "unChanged";
    })(e = t.DocumentDiagnosticReportKind || (t.DocumentDiagnosticReportKind = {}));
  })(Kn = ir.vsdiag || (ir.vsdiag = {}));
  var cp;
  (function (t) {
    t.onType = "onType", t.onSave = "onSave";
  })(cp = ir.DiagnosticPullMode || (ir.DiagnosticPullMode = {}));
  var jt;
  (function (t) {
    t.active = "open", t.reschedule = "reschedule", t.outDated = "drop";
  })(jt || (jt = {}));
  var lp = class t {
      constructor() {
        this.open = new Set(), this._onOpen = new Le.EventEmitter(), this._onClose = new Le.EventEmitter(), t.fillTabResources(this.open);
        let e = n => {
          if (n.closed.length === 0 && n.opened.length === 0) return;
          let r = this.open,
            i = new Set();
          t.fillTabResources(i);
          let o = new Set(),
            a = new Set(i);
          for (let s of r.values()) i.has(s) ? a.delete(s) : o.add(s);
          if (this.open = i, o.size > 0) {
            let s = new Set();
            for (let c of o) s.add(Le.Uri.parse(c));
            this._onClose.fire(s);
          }
          if (a.size > 0) {
            let s = new Set();
            for (let c of a) s.add(Le.Uri.parse(c));
            this._onOpen.fire(s);
          }
        };
        Le.window.tabGroups.onDidChangeTabs !== void 0 ? this.disposable = Le.window.tabGroups.onDidChangeTabs(e) : this.disposable = {
          dispose: () => {}
        };
      }
      get onClose() {
        return this._onClose.event;
      }
      get onOpen() {
        return this._onOpen.event;
      }
      dispose() {
        this.disposable.dispose();
      }
      isActive(e) {
        return e instanceof Le.Uri ? Le.window.activeTextEditor?.document.uri === e : Le.window.activeTextEditor?.document === e;
      }
      isVisible(e) {
        let n = e instanceof Le.Uri ? e : e.uri;
        return this.open.has(n.toString());
      }
      getTabResources() {
        let e = new Set();
        return t.fillTabResources(new Set(), e), e;
      }
      static fillTabResources(e, n) {
        let r = e ?? new Set();
        for (let i of Le.window.tabGroups.all) for (let o of i.tabs) {
          let a = o.input,
            s;
          a instanceof Le.TabInputText ? s = a.uri : a instanceof Le.TabInputTextDiff && (s = a.modified), s !== void 0 && !r.has(s.toString()) && (r.add(s.toString()), n !== void 0 && n.add(s));
        }
      }
    },
    Lt;
  (function (t) {
    t[t.document = 1] = "document", t[t.workspace = 2] = "workspace";
  })(Lt || (Lt = {}));
  var Tr;
  (function (t) {
    function e(n) {
      return n instanceof Le.Uri ? n.toString() : n.uri.toString();
    }
    t.asKey = e;
  })(Tr || (Tr = {}));
  var dp = class {
      constructor() {
        this.documentPullStates = new Map(), this.workspacePullStates = new Map();
      }
      track(e, n, r) {
        let i = e === Lt.document ? this.documentPullStates : this.workspacePullStates,
          [o, a, s] = n instanceof Le.Uri ? [n.toString(), n, r] : [n.uri.toString(), n.uri, n.version],
          c = i.get(o);
        return c === void 0 && (c = {
          document: a,
          pulledVersion: s,
          resultId: void 0
        }, i.set(o, c)), c;
      }
      update(e, n, r, i) {
        let o = e === Lt.document ? this.documentPullStates : this.workspacePullStates,
          [a, s, c, l] = n instanceof Le.Uri ? [n.toString(), n, r, i] : [n.uri.toString(), n.uri, n.version, r],
          d = o.get(a);
        d === void 0 ? (d = {
          document: s,
          pulledVersion: c,
          resultId: l
        }, o.set(a, d)) : (d.pulledVersion = c, d.resultId = l);
      }
      unTrack(e, n) {
        let r = Tr.asKey(n);
        (e === Lt.document ? this.documentPullStates : this.workspacePullStates).delete(r);
      }
      tracks(e, n) {
        let r = Tr.asKey(n);
        return (e === Lt.document ? this.documentPullStates : this.workspacePullStates).has(r);
      }
      getResultId(e, n) {
        let r = Tr.asKey(n);
        return (e === Lt.document ? this.documentPullStates : this.workspacePullStates).get(r)?.resultId;
      }
      getAllResultIds() {
        let e = [];
        for (let [n, r] of this.workspacePullStates) this.documentPullStates.has(n) && (r = this.documentPullStates.get(n)), r.resultId !== void 0 && e.push({
          uri: n,
          value: r.resultId
        });
        return e;
      }
    },
    up = class {
      constructor(e, n, r) {
        this.client = e, this.tabs = n, this.options = r, this.isDisposed = !1, this.onDidChangeDiagnosticsEmitter = new Le.EventEmitter(), this.provider = this.createProvider(), this.diagnostics = Le.languages.createDiagnosticCollection(r.identifier), this.openRequests = new Map(), this.documentStates = new dp(), this.workspaceErrorCounter = 0;
      }
      knows(e, n) {
        let r = n instanceof Le.Uri ? n : n.uri;
        return this.documentStates.tracks(e, n) || this.openRequests.has(r.toString());
      }
      forget(e, n) {
        this.documentStates.unTrack(e, n);
      }
      pull(e, n) {
        if (this.isDisposed) return;
        let r = e instanceof Le.Uri ? e : e.uri;
        this.pullAsync(e).then(() => {
          n && n();
        }, i => {
          this.client.error(`Document pull failed for text document ${r.toString()}`, i, !1);
        });
      }
      async pullAsync(e, n) {
        if (this.isDisposed) return;
        let r = e instanceof Le.Uri,
          i = r ? e : e.uri,
          o = i.toString();
        n = r ? n : e.version;
        let a = this.openRequests.get(o),
          s = r ? this.documentStates.track(Lt.document, e, n) : this.documentStates.track(Lt.document, e);
        if (a === void 0) {
          let c = new Le.CancellationTokenSource();
          this.openRequests.set(o, {
            state: jt.active,
            document: e,
            version: n,
            tokenSource: c
          });
          let l, d;
          try {
            l = (await this.provider.provideDiagnostics(e, s.resultId, c.token)) ?? {
              kind: Kn.DocumentDiagnosticReportKind.full,
              items: []
            };
          } catch (_) {
            if (_ instanceof sp.LSPCancellationError && Rt.DiagnosticServerCancellationData.is(_.data) && _.data.retriggerRequest === !1 && (d = {
              state: jt.outDated,
              document: e
            }), d === void 0 && _ instanceof Le.CancellationError) d = {
              state: jt.reschedule,
              document: e
            };else throw _;
          }
          if (d = d ?? this.openRequests.get(o), d === void 0) {
            this.client.error(`Lost request state in diagnostic pull model. Clearing diagnostics for ${o}`), this.diagnostics.delete(i);
            return;
          }
          if (this.openRequests.delete(o), !this.tabs.isVisible(e)) {
            this.documentStates.unTrack(Lt.document, e);
            return;
          }
          if (d.state === jt.outDated) return;
          l !== void 0 && (l.kind === Kn.DocumentDiagnosticReportKind.full && this.diagnostics.set(i, l.items), s.pulledVersion = n, s.resultId = l.resultId), d.state === jt.reschedule && this.pull(e);
        } else a.state === jt.active ? (a.tokenSource.cancel(), this.openRequests.set(o, {
          state: jt.reschedule,
          document: a.document
        })) : a.state === jt.outDated && this.openRequests.set(o, {
          state: jt.reschedule,
          document: a.document
        });
      }
      forgetDocument(e) {
        let n = e instanceof Le.Uri ? e : e.uri,
          r = n.toString(),
          i = this.openRequests.get(r);
        this.options.workspaceDiagnostics ? i !== void 0 ? this.openRequests.set(r, {
          state: jt.reschedule,
          document: e
        }) : this.pull(e, () => {
          this.forget(Lt.document, e);
        }) : (i !== void 0 && (i.state === jt.active && i.tokenSource.cancel(), this.openRequests.set(r, {
          state: jt.outDated,
          document: e
        })), this.diagnostics.delete(n), this.forget(Lt.document, e));
      }
      pullWorkspace() {
        this.isDisposed || this.pullWorkspaceAsync().then(() => {
          this.workspaceTimeout = (0, Rt.RAL)().timer.setTimeout(() => {
            this.pullWorkspace();
          }, 2e3);
        }, e => {
          !(e instanceof sp.LSPCancellationError) && !Rt.DiagnosticServerCancellationData.is(e.data) && (this.client.error("Workspace diagnostic pull failed.", e, !1), this.workspaceErrorCounter++), this.workspaceErrorCounter <= 5 && (this.workspaceTimeout = (0, Rt.RAL)().timer.setTimeout(() => {
            this.pullWorkspace();
          }, 2e3));
        });
      }
      async pullWorkspaceAsync() {
        if (!this.provider.provideWorkspaceDiagnostics || this.isDisposed) return;
        this.workspaceCancellation !== void 0 && (this.workspaceCancellation.cancel(), this.workspaceCancellation = void 0), this.workspaceCancellation = new Le.CancellationTokenSource();
        let e = this.documentStates.getAllResultIds().map(n => ({
          uri: this.client.protocol2CodeConverter.asUri(n.uri),
          value: n.value
        }));
        await this.provider.provideWorkspaceDiagnostics(e, this.workspaceCancellation.token, n => {
          if (!(!n || this.isDisposed)) for (let r of n.items) r.kind === Kn.DocumentDiagnosticReportKind.full && (this.documentStates.tracks(Lt.document, r.uri) || this.diagnostics.set(r.uri, r.items)), this.documentStates.update(Lt.workspace, r.uri, r.version ?? void 0, r.resultId);
        });
      }
      createProvider() {
        let e = {
          onDidChangeDiagnostics: this.onDidChangeDiagnosticsEmitter.event,
          provideDiagnostics: (n, r, i) => {
            let o = (s, c, l) => {
                let d = {
                  identifier: this.options.identifier,
                  textDocument: {
                    uri: this.client.code2ProtocolConverter.asUri(s instanceof Le.Uri ? s : s.uri)
                  },
                  previousResultId: c
                };
                return this.isDisposed === !0 || !this.client.isRunning() ? {
                  kind: Kn.DocumentDiagnosticReportKind.full,
                  items: []
                } : this.client.sendRequest(Rt.DocumentDiagnosticRequest.type, d, l).then(async _ => _ == null || this.isDisposed || l.isCancellationRequested ? {
                  kind: Kn.DocumentDiagnosticReportKind.full,
                  items: []
                } : _.kind === Rt.DocumentDiagnosticReportKind.Full ? {
                  kind: Kn.DocumentDiagnosticReportKind.full,
                  resultId: _.resultId,
                  items: await this.client.protocol2CodeConverter.asDiagnostics(_.items, l)
                } : {
                  kind: Kn.DocumentDiagnosticReportKind.unChanged,
                  resultId: _.resultId
                }, _ => this.client.handleFailedRequest(Rt.DocumentDiagnosticRequest.type, l, _, {
                  kind: Kn.DocumentDiagnosticReportKind.full,
                  items: []
                }));
              },
              a = this.client.middleware;
            return a.provideDiagnostics ? a.provideDiagnostics(n, r, i, o) : o(n, r, i);
          }
        };
        return this.options.workspaceDiagnostics && (e.provideWorkspaceDiagnostics = (n, r, i) => {
          let o = async l => l.kind === Rt.DocumentDiagnosticReportKind.Full ? {
              kind: Kn.DocumentDiagnosticReportKind.full,
              uri: this.client.protocol2CodeConverter.asUri(l.uri),
              resultId: l.resultId,
              version: l.version,
              items: await this.client.protocol2CodeConverter.asDiagnostics(l.items, r)
            } : {
              kind: Kn.DocumentDiagnosticReportKind.unChanged,
              uri: this.client.protocol2CodeConverter.asUri(l.uri),
              resultId: l.resultId,
              version: l.version
            },
            a = l => {
              let d = [];
              for (let _ of l) d.push({
                uri: this.client.code2ProtocolConverter.asUri(_.uri),
                value: _.value
              });
              return d;
            },
            s = (l, d) => {
              let _ = (0, o0.generateUuid)(),
                u = this.client.onProgress(Rt.WorkspaceDiagnosticRequest.partialResult, _, async g => {
                  if (g == null) {
                    i(null);
                    return;
                  }
                  let S = {
                    items: []
                  };
                  for (let T of g.items) try {
                    S.items.push(await o(T));
                  } catch (N) {
                    this.client.error("Converting workspace diagnostics failed.", N);
                  }
                  i(S);
                }),
                p = {
                  identifier: this.options.identifier,
                  previousResultIds: a(l),
                  partialResultToken: _
                };
              return this.isDisposed === !0 || !this.client.isRunning() ? {
                items: []
              } : this.client.sendRequest(Rt.WorkspaceDiagnosticRequest.type, p, d).then(async g => {
                if (d.isCancellationRequested) return {
                  items: []
                };
                let S = {
                  items: []
                };
                for (let T of g.items) S.items.push(await o(T));
                return u.dispose(), i(S), {
                  items: []
                };
              }, g => (u.dispose(), this.client.handleFailedRequest(Rt.DocumentDiagnosticRequest.type, d, g, {
                items: []
              })));
            },
            c = this.client.middleware;
          return c.provideWorkspaceDiagnostics ? c.provideWorkspaceDiagnostics(n, r, i, s) : s(n, r, i);
        }), e;
      }
      dispose() {
        this.isDisposed = !0, this.workspaceCancellation?.cancel(), this.workspaceTimeout?.dispose();
        for (let [e, n] of this.openRequests) n.state === jt.active && n.tokenSource.cancel(), this.openRequests.set(e, {
          state: jt.outDated,
          document: n.document
        });
        this.diagnostics.dispose();
      }
    },
    _p = class {
      constructor(e) {
        this.diagnosticRequestor = e, this.documents = new Rt.LinkedMap(), this.isDisposed = !1;
      }
      add(e) {
        if (this.isDisposed === !0) return;
        let n = Tr.asKey(e);
        this.documents.has(n) || (this.documents.set(n, e, Rt.Touch.Last), this.trigger());
      }
      remove(e) {
        let n = Tr.asKey(e);
        this.documents.delete(n), this.documents.size === 0 ? this.stop() : n === this.endDocumentKey() && (this.endDocument = this.documents.last);
      }
      trigger() {
        if (this.isDisposed !== !0) {
          if (this.intervalHandle !== void 0) {
            this.endDocument = this.documents.last;
            return;
          }
          this.endDocument = this.documents.last, this.intervalHandle = (0, Rt.RAL)().timer.setInterval(() => {
            let e = this.documents.first;
            if (e !== void 0) {
              let n = Tr.asKey(e);
              this.diagnosticRequestor.pull(e), this.documents.set(n, e, Rt.Touch.Last), n === this.endDocumentKey() && this.stop();
            }
          }, 200);
        }
      }
      dispose() {
        this.isDisposed = !0, this.stop(), this.documents.clear();
      }
      stop() {
        this.intervalHandle?.dispose(), this.intervalHandle = void 0, this.endDocument = void 0;
      }
      endDocumentKey() {
        return this.endDocument !== void 0 ? Tr.asKey(this.endDocument) : void 0;
      }
    },
    pp = class {
      constructor(e, n, r) {
        let i = e.clientOptions.diagnosticPullOptions ?? {
            onChange: !0,
            onSave: !1
          },
          o = e.protocol2CodeConverter.asDocumentSelector(r.documentSelector),
          a = [],
          s = g => {
            let S = r.documentSelector;
            if (i.match !== void 0) return i.match(S, g);
            for (let T of S) if (Rt.TextDocumentFilter.is(T)) {
              if (typeof T == "string" || T.language !== void 0 && T.language !== "*" || T.scheme !== void 0 && T.scheme !== "*" && T.scheme !== g.scheme) return !1;
              if (T.pattern !== void 0) {
                let N = new i0.Minimatch(T.pattern, {
                  noext: !0
                });
                if (!N.makeRe() || !N.match(g.fsPath)) return !1;
              }
            }
            return !0;
          },
          c = g => g instanceof Le.Uri ? s(g) : Le.languages.match(o, g) > 0 && n.isVisible(g),
          l = g => g instanceof Le.Uri ? this.activeTextDocument?.uri.toString() === g.toString() : this.activeTextDocument === g;
        this.diagnosticRequestor = new up(e, n, r), this.backgroundScheduler = new _p(this.diagnosticRequestor);
        let d = g => {
          !c(g) || !r.interFileDependencies || l(g) || this.backgroundScheduler.add(g);
        };
        this.activeTextDocument = Le.window.activeTextEditor?.document, Le.window.onDidChangeActiveTextEditor(g => {
          let S = this.activeTextDocument;
          this.activeTextDocument = g?.document, S !== void 0 && d(S), this.activeTextDocument !== void 0 && this.backgroundScheduler.remove(this.activeTextDocument);
        });
        let _ = e.getFeature(Rt.DidOpenTextDocumentNotification.method);
        a.push(_.onNotificationSent(g => {
          let S = g.textDocument;
          this.diagnosticRequestor.knows(Lt.document, S) || c(S) && this.diagnosticRequestor.pull(S, () => {
            d(S);
          });
        })), n.onOpen(g => {
          for (let S of g) {
            if (this.diagnosticRequestor.knows(Lt.document, S)) continue;
            let T = S.toString(),
              N;
            for (let v of Le.workspace.textDocuments) if (T === v.uri.toString()) {
              N = v;
              break;
            }
            N !== void 0 && c(N) ? this.diagnosticRequestor.pull(N, () => {
              d(N);
            }) : c(S) && this.diagnosticRequestor.pull(S, () => {
              d(S);
            });
          }
        });
        let u = new Set();
        for (let g of Le.workspace.textDocuments) c(g) && (this.diagnosticRequestor.pull(g, () => {
          d(g);
        }), u.add(g.uri.toString()));
        if (i.onTabs === !0) for (let g of n.getTabResources()) !u.has(g.toString()) && c(g) && this.diagnosticRequestor.pull(g, () => {
          d(g);
        });
        if (i.onChange === !0) {
          let g = e.getFeature(Rt.DidChangeTextDocumentNotification.method);
          a.push(g.onNotificationSent(async S => {
            let T = S.textDocument;
            (i.filter === void 0 || !i.filter(T, cp.onType)) && this.diagnosticRequestor.knows(Lt.document, T) && this.diagnosticRequestor.pull(T, () => {
              this.backgroundScheduler.trigger();
            });
          }));
        }
        if (i.onSave === !0) {
          let g = e.getFeature(Rt.DidSaveTextDocumentNotification.method);
          a.push(g.onNotificationSent(S => {
            let T = S.textDocument;
            (i.filter === void 0 || !i.filter(T, cp.onSave)) && this.diagnosticRequestor.knows(Lt.document, T) && this.diagnosticRequestor.pull(S.textDocument, () => {
              this.backgroundScheduler.trigger();
            });
          }));
        }
        let p = e.getFeature(Rt.DidCloseTextDocumentNotification.method);
        a.push(p.onNotificationSent(g => {
          this.cleanUpDocument(g.textDocument);
        })), n.onClose(g => {
          for (let S of g) this.cleanUpDocument(S);
        }), this.diagnosticRequestor.onDidChangeDiagnosticsEmitter.event(() => {
          for (let g of Le.workspace.textDocuments) c(g) && this.diagnosticRequestor.pull(g);
        }), r.workspaceDiagnostics === !0 && r.identifier !== "da348dc5-c30a-4515-9d98-31ff3be38d14" && this.diagnosticRequestor.pullWorkspace(), this.disposable = Le.Disposable.from(...a, this.backgroundScheduler, this.diagnosticRequestor);
      }
      get onDidChangeDiagnosticsEmitter() {
        return this.diagnosticRequestor.onDidChangeDiagnosticsEmitter;
      }
      get diagnostics() {
        return this.diagnosticRequestor.provider;
      }
      cleanUpDocument(e) {
        this.diagnosticRequestor.knows(Lt.document, e) && (this.diagnosticRequestor.forgetDocument(e), this.backgroundScheduler.remove(e));
      }
    },
    mp = class extends sp.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Rt.DocumentDiagnosticRequest.type);
      }
      fillClientCapabilities(e) {
        let n = Os(Os(e, "textDocument"), "diagnostic");
        n.dynamicRegistration = !0, n.relatedDocumentSupport = !1, Os(Os(e, "workspace"), "diagnostics").refreshSupport = !0;
      }
      initialize(e, n) {
        this._client.onRequest(Rt.DiagnosticRefreshRequest.type, async () => {
          for (let a of this.getAllProviders()) a.onDidChangeDiagnosticsEmitter.fire();
        });
        let [i, o] = this.getRegistration(n, e.diagnosticProvider);
        !i || !o || this.register({
          id: i,
          registerOptions: o
        });
      }
      dispose() {
        this.tabs !== void 0 && (this.tabs.dispose(), this.tabs = void 0), super.dispose();
      }
      registerLanguageProvider(e) {
        this.tabs === void 0 && (this.tabs = new lp());
        let n = new pp(this._client, this.tabs, e);
        return [n.disposable, n];
      }
    };
  ir.DiagnosticFeature = mp;
});