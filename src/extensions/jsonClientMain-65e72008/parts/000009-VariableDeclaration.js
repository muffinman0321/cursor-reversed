var ed = I(Nr => {
  "use strict";

  Object.defineProperty(Nr, "__esModule", {
    value: !0
  });
  Nr.DiagnosticFeature = Nr.DiagnosticPullMode = Nr.vsdiag = void 0;
  var Le = require("vscode"),
    Ae = ae(),
    hD = Fe(),
    pD = Vl(),
    ws = ye();
  function Xo(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  var Wt;
  (function (n) {
    let e;
    (function (t) {
      t.full = "full", t.unChanged = "unChanged";
    })(e = n.DocumentDiagnosticReportKind || (n.DocumentDiagnosticReportKind = {}));
  })(Wt || (Nr.vsdiag = Wt = {}));
  var Ss;
  (function (n) {
    n.onType = "onType", n.onSave = "onSave", n.onFocus = "onFocus";
  })(Ss || (Nr.DiagnosticPullMode = Ss = {}));
  var lt;
  (function (n) {
    n.active = "open", n.reschedule = "reschedule", n.outDated = "drop";
  })(lt || (lt = {}));
  var tt;
  (function (n) {
    n[n.document = 1] = "document", n[n.workspace = 2] = "workspace";
  })(tt || (tt = {}));
  var Cn;
  (function (n) {
    function e(t) {
      return t instanceof Le.Uri ? t.toString() : t.uri.toString();
    }
    n.asKey = e;
  })(Cn || (Cn = {}));
  var Xl = class {
      documentPullStates;
      workspacePullStates;
      constructor() {
        this.documentPullStates = new Map(), this.workspacePullStates = new Map();
      }
      track(e, t, r) {
        let i = e === tt.document ? this.documentPullStates : this.workspacePullStates,
          [s, o, a] = t instanceof Le.Uri ? [t.toString(), t, r] : [t.uri.toString(), t.uri, t.version],
          c = i.get(s);
        return c === void 0 && (c = {
          document: o,
          pulledVersion: a,
          resultId: void 0
        }, i.set(s, c)), c;
      }
      update(e, t, r, i) {
        let s = e === tt.document ? this.documentPullStates : this.workspacePullStates,
          [o, a, c, l] = t instanceof Le.Uri ? [t.toString(), t, r, i] : [t.uri.toString(), t.uri, t.version, r],
          d = s.get(o);
        d === void 0 ? (d = {
          document: a,
          pulledVersion: c,
          resultId: l
        }, s.set(o, d)) : (d.pulledVersion = c, d.resultId = l);
      }
      unTrack(e, t) {
        let r = Cn.asKey(t);
        (e === tt.document ? this.documentPullStates : this.workspacePullStates).delete(r);
      }
      tracks(e, t) {
        let r = Cn.asKey(t);
        return (e === tt.document ? this.documentPullStates : this.workspacePullStates).has(r);
      }
      tracksSameVersion(e, t) {
        let r = t.uri.toString(),
          s = (e === tt.document ? this.documentPullStates : this.workspacePullStates).get(r);
        return s !== void 0 && s.pulledVersion === t.version;
      }
      getResultId(e, t) {
        let r = Cn.asKey(t);
        return (e === tt.document ? this.documentPullStates : this.workspacePullStates).get(r)?.resultId;
      }
      getAllResultIds() {
        let e = [];
        for (let [t, r] of this.workspacePullStates) this.documentPullStates.has(t) && (r = this.documentPullStates.get(t)), r.resultId !== void 0 && e.push({
          uri: t,
          value: r.resultId
        });
        return e;
      }
    },
    Jl = class {
      isDisposed;
      client;
      visibleDocuments;
      options;
      onDidChangeDiagnosticsEmitter;
      provider;
      diagnostics;
      openRequests;
      pendingDocumentForgets;
      documentStates;
      workspaceErrorCounter;
      workspaceCancellation;
      workspaceTimeout;
      constructor(e, t, r) {
        this.client = e, this.visibleDocuments = t, this.options = r, this.isDisposed = !1, this.onDidChangeDiagnosticsEmitter = new Le.EventEmitter(), this.provider = this.createProvider(), this.diagnostics = this.createDiagnosticCollection(), this.openRequests = new Map(), this.pendingDocumentForgets = new Map(), this.documentStates = new Xl(), this.workspaceErrorCounter = 0;
      }
      createDiagnosticCollection() {
        return this.client.clientOptions.diagnosticCollectionProvider === void 0 ? Le.languages.createDiagnosticCollection(this.options.identifier) : this.client.clientOptions.diagnosticCollectionProvider.create(this.options.identifier, ws.DiagnosticCollectionSource.pull);
      }
      knows(e, t) {
        let r = t instanceof Le.Uri ? t : t.uri;
        return this.documentStates.tracks(e, t) || this.openRequests.has(r.toString());
      }
      knowsSameVersion(e, t) {
        let r = this.openRequests.get(t.uri.toString());
        return r === void 0 ? this.documentStates.tracksSameVersion(e, t) : r.state === lt.reschedule ? !0 : r.state === lt.outDated ? !1 : r.version === t.version;
      }
      forget(e, t) {
        this.documentStates.unTrack(e, t);
      }
      cancelPendingForget(e) {
        this.pendingDocumentForgets.delete(Cn.asKey(e));
      }
      pull(e, t) {
        if (this.isDisposed) return;
        let r = e instanceof Le.Uri ? e : e.uri;
        this.pullAsync(e).then(() => {
          t && t();
        }, i => {
          this.client.error(`Document pull failed for text document ${r.toString()}`, i, !1);
        });
      }
      async pullAsync(e, t) {
        if (this.isDisposed) return;
        let r = e instanceof Le.Uri,
          i = r ? e : e.uri,
          s = i.toString();
        t = r ? t : e.version;
        let o = this.openRequests.get(s),
          a = r ? this.documentStates.track(tt.document, e, t) : this.documentStates.track(tt.document, e);
        if (o === void 0) {
          let c = new Le.CancellationTokenSource();
          this.openRequests.set(s, {
            state: lt.active,
            document: e,
            version: t,
            tokenSource: c
          });
          let l, d;
          try {
            l = (await this.provider.provideDiagnostics(e, a.resultId, c.token)) ?? {
              kind: Wt.DocumentDiagnosticReportKind.full,
              items: []
            };
          } catch (h) {
            if (h instanceof ws.LSPCancellationError && Ae.DiagnosticServerCancellationData.is(h.data) && h.data.retriggerRequest === !1 && (d = {
              state: lt.outDated,
              document: e
            }), d === void 0 && h instanceof Le.CancellationError) d = {
              state: lt.reschedule,
              document: e
            };else throw h;
          }
          if (d = d ?? this.openRequests.get(s), d === void 0) {
            this.client.error(`Lost request state in diagnostic pull model. Clearing diagnostics for ${s}`), this.diagnostics.delete(i);
            return;
          }
          if (this.openRequests.delete(s), !this.visibleDocuments.isVisible(e)) {
            this.documentStates.unTrack(tt.document, e);
            return;
          }
          if (d.state === lt.outDated) return;
          l !== void 0 && (l.kind === Wt.DocumentDiagnosticReportKind.full && this.diagnostics.set(i, l.items), a.pulledVersion = t, a.resultId = l.resultId), d.state === lt.reschedule && this.pull(e);
        } else o.state === lt.active ? (o.tokenSource.cancel(), this.openRequests.set(s, {
          state: lt.reschedule,
          document: o.document
        })) : o.state === lt.outDated && this.openRequests.set(s, {
          state: lt.reschedule,
          document: o.document
        });
      }
      forgetDocument(e) {
        if (this.isDisposed) return;
        let t = e instanceof Le.Uri ? e : e.uri,
          r = t.toString(),
          i = this.openRequests.get(r);
        if (this.options.workspaceDiagnostics && t.scheme !== "untitled") {
          if (i !== void 0) this.openRequests.set(r, {
            state: lt.reschedule,
            document: e
          });else {
            let s = Symbol();
            this.pendingDocumentForgets.set(r, s), this.pull(e, () => {
              this.pendingDocumentForgets.get(r) === s && (this.pendingDocumentForgets.delete(r), this.forget(tt.document, e));
            });
          }
          this.forget(tt.workspace, e);
        } else i !== void 0 && (i.state === lt.active && i.tokenSource.cancel(), this.openRequests.set(r, {
          state: lt.outDated,
          document: e
        })), this.diagnostics.delete(t), this.forget(tt.document, e);
      }
      pullWorkspace() {
        this.isDisposed || this.pullWorkspaceAsync().then(() => {
          this.workspaceTimeout = (0, Ae.RAL)().timer.setTimeout(() => {
            this.pullWorkspace();
          }, 2e3);
        }, e => {
          !(e instanceof ws.LSPCancellationError) && !Ae.DiagnosticServerCancellationData.is(e.data) && (this.client.error("Workspace diagnostic pull failed.", e, !1), this.workspaceErrorCounter++), this.workspaceErrorCounter <= 5 && (this.workspaceTimeout = (0, Ae.RAL)().timer.setTimeout(() => {
            this.pullWorkspace();
          }, 2e3));
        });
      }
      async pullWorkspaceAsync() {
        if (!this.provider.provideWorkspaceDiagnostics || this.isDisposed) return;
        this.workspaceCancellation !== void 0 && (this.workspaceCancellation.cancel(), this.workspaceCancellation = void 0), this.workspaceCancellation = new Le.CancellationTokenSource();
        let e = this.documentStates.getAllResultIds().map(t => ({
          uri: this.client.protocol2CodeConverter.asUri(t.uri),
          value: t.value
        }));
        await this.provider.provideWorkspaceDiagnostics(e, this.workspaceCancellation.token, t => {
          if (!(!t || this.isDisposed)) for (let r of t.items) r.kind === Wt.DocumentDiagnosticReportKind.full && (this.documentStates.tracks(tt.document, r.uri) || this.diagnostics.set(r.uri, r.items)), this.documentStates.update(tt.workspace, r.uri, r.version ?? void 0, r.resultId);
        });
      }
      createProvider() {
        let e = {
          onDidChangeDiagnostics: this.onDidChangeDiagnosticsEmitter.event,
          provideDiagnostics: (t, r, i) => {
            let s = (a, c, l) => {
                let d = {
                  identifier: this.options.identifier,
                  textDocument: {
                    uri: this.client.code2ProtocolConverter.asUri(a instanceof Le.Uri ? a : a.uri)
                  },
                  previousResultId: c
                };
                return this.isDisposed === !0 || !this.client.isRunning() ? {
                  kind: Wt.DocumentDiagnosticReportKind.full,
                  items: []
                } : this.client.sendRequest(Ae.DocumentDiagnosticRequest.type, d, l).then(async h => {
                  if (this.isDisposed) return {
                    kind: Wt.DocumentDiagnosticReportKind.full,
                    items: []
                  };
                  if (l.isCancellationRequested) throw new Le.CancellationError();
                  return h == null ? {
                    kind: Wt.DocumentDiagnosticReportKind.full,
                    items: []
                  } : h.kind === Ae.DocumentDiagnosticReportKind.Full ? {
                    kind: Wt.DocumentDiagnosticReportKind.full,
                    resultId: h.resultId,
                    items: await this.client.protocol2CodeConverter.asDiagnostics(h.items, l)
                  } : {
                    kind: Wt.DocumentDiagnosticReportKind.unChanged,
                    resultId: h.resultId
                  };
                }, h => this.client.handleFailedRequest(Ae.DocumentDiagnosticRequest.type, l, h, {
                  kind: Wt.DocumentDiagnosticReportKind.full,
                  items: []
                }, !0, !0));
              },
              o = this.client.middleware;
            return o.provideDiagnostics ? o.provideDiagnostics(t, r, i, s) : s(t, r, i);
          }
        };
        return this.options.workspaceDiagnostics && (e.provideWorkspaceDiagnostics = (t, r, i) => {
          let s = async l => l.kind === Ae.DocumentDiagnosticReportKind.Full ? {
              kind: Wt.DocumentDiagnosticReportKind.full,
              uri: this.client.protocol2CodeConverter.asUri(l.uri),
              resultId: l.resultId,
              version: l.version,
              items: await this.client.protocol2CodeConverter.asDiagnostics(l.items, r)
            } : {
              kind: Wt.DocumentDiagnosticReportKind.unChanged,
              uri: this.client.protocol2CodeConverter.asUri(l.uri),
              resultId: l.resultId,
              version: l.version
            },
            o = l => {
              let d = [];
              for (let h of l) d.push({
                uri: this.client.code2ProtocolConverter.asUri(h.uri),
                value: h.value
              });
              return d;
            },
            a = (l, d, h) => {
              let p = (0, hD.generateUuid)(),
                m = this.client.onProgress(Ae.WorkspaceDiagnosticRequest.partialResult, p, async y => {
                  if (y == null) {
                    h(null);
                    return;
                  }
                  let R = {
                    items: []
                  };
                  for (let T of y.items) try {
                    R.items.push(await s(T));
                  } catch (v) {
                    this.client.error("Converting workspace diagnostics failed.", v);
                  }
                  h(R);
                }),
                g = {
                  identifier: this.options.identifier,
                  previousResultIds: o(l),
                  partialResultToken: p
                };
              return this.isDisposed === !0 || !this.client.isRunning() ? {
                items: []
              } : this.client.sendRequest(Ae.WorkspaceDiagnosticRequest.type, g, d).then(async y => {
                if (d.isCancellationRequested) return {
                  items: []
                };
                let R = {
                  items: []
                };
                for (let T of y.items) R.items.push(await s(T));
                return m.dispose(), h(R), {
                  items: []
                };
              }, y => (m.dispose(), this.client.handleFailedRequest(Ae.DocumentDiagnosticRequest.type, d, y, {
                items: []
              })));
            },
            c = this.client.middleware;
          return c.provideWorkspaceDiagnostics ? c.provideWorkspaceDiagnostics(t, r, i, a) : a(t, r, i);
        }), e;
      }
      dispose() {
        this.isDisposed = !0, this.workspaceCancellation?.cancel(), this.workspaceTimeout?.dispose();
        for (let [e, t] of this.openRequests) t.state === lt.active && t.tokenSource.cancel(), this.openRequests.set(e, {
          state: lt.outDated,
          document: t.document
        });
        this.client.clientOptions.diagnosticCollectionProvider !== void 0 ? this.client.clientOptions.diagnosticCollectionProvider.dispose(this.diagnostics, ws.DiagnosticCollectionSource.pull) : this.diagnostics.dispose();
      }
    },
    Ql = class {
      client;
      diagnosticRequestor;
      lastDocumentToPull;
      documents;
      timeoutHandle;
      isDisposed;
      constructor(e, t) {
        this.client = e, this.diagnosticRequestor = t, this.documents = new Ae.LinkedMap(), this.isDisposed = !1;
      }
      add(e) {
        if (this.isDisposed === !0) return;
        let t = Cn.asKey(e);
        this.documents.has(t) || (this.documents.set(t, e, Ae.Touch.Last), this.lastDocumentToPull = e);
      }
      remove(e) {
        let t = Cn.asKey(e);
        if (this.documents.delete(t), this.documents.size === 0) {
          this.stop();
          return;
        } else if (t === this.lastDocumentToPullKey()) {
          let r = this.documents.before(t);
          r === void 0 ? this.stop() : this.lastDocumentToPull = r;
        }
      }
      trigger() {
        this.lastDocumentToPull = this.documents.last, this.runLoop();
      }
      runLoop() {
        if (this.isDisposed !== !0) {
          if (this.documents.size === 0) {
            this.stop();
            return;
          }
          this.lastDocumentToPull !== void 0 && this.timeoutHandle === void 0 && (this.timeoutHandle = (0, Ae.RAL)().timer.setTimeout(() => {
            let e = this.documents.first;
            if (e === void 0) return;
            let t = Cn.asKey(e);
            this.diagnosticRequestor.pullAsync(e).catch(r => {
              this.client.error(`Document pull failed for text document ${t}`, r, !1);
            }).finally(() => {
              this.timeoutHandle = void 0, this.documents.set(t, e, Ae.Touch.Last), t !== this.lastDocumentToPullKey() && this.runLoop();
            });
          }, 500));
        }
      }
      dispose() {
        this.isDisposed = !0, this.stop(), this.documents.clear(), this.lastDocumentToPull = void 0;
      }
      stop() {
        this.timeoutHandle?.dispose(), this.timeoutHandle = void 0, this.lastDocumentToPull = void 0;
      }
      lastDocumentToPullKey() {
        return this.lastDocumentToPull !== void 0 ? Cn.asKey(this.lastDocumentToPull) : void 0;
      }
    },
    Yl = class {
      disposable;
      diagnosticRequestor;
      activeTextDocument;
      backgroundScheduler;
      constructor(e, t, r) {
        let i = Object.assign({
            onChange: !1,
            onSave: !1,
            onFocus: !1
          }, e.clientOptions.diagnosticPullOptions),
          s = e.protocol2CodeConverter.asDocumentSelector(r.documentSelector),
          o = [],
          a = (v, D) => !(typeof v == "string" || v.language !== void 0 && v.language !== "*" || v.scheme !== void 0 && v.scheme !== "*" && v.scheme !== D.scheme || v.pattern !== void 0 && !(0, pD.matchGlobPattern)(v.pattern, D)),
          c = v => {
            let D = r.documentSelector;
            if (i.match !== void 0) return i.match(D, v);
            for (let A of D) if (Ae.TextDocumentFilter.is(A) && a(A, v)) return !0;
            return !1;
          },
          l = v => v instanceof Le.Uri ? c(v) : Le.languages.match(s, v) > 0 && t.isVisible(v),
          d = v => Le.languages.match(s, v.document) > 0 && t.isVisible(v.notebook.uri),
          h = v => v instanceof Le.Uri ? this.activeTextDocument?.uri.toString() === v.toString() : this.activeTextDocument === v;
        this.diagnosticRequestor = new Jl(e, t, r), this.backgroundScheduler = new Ql(e, this.diagnosticRequestor);
        let p = v => {
            !l(v) || !r.interFileDependencies || h(v) || i.onChange === !1 || this.backgroundScheduler.add(v);
          },
          m = (v, D) => (i.filter === void 0 || !i.filter(v, D)) && this.diagnosticRequestor.knows(tt.document, v);
        this.activeTextDocument = Le.window.activeTextEditor?.document, o.push(Le.window.onDidChangeActiveTextEditor(v => {
          let D = this.activeTextDocument;
          this.activeTextDocument = v?.document, D !== void 0 && p(D), this.activeTextDocument !== void 0 && (this.backgroundScheduler.remove(this.activeTextDocument), i.onFocus === !0 && l(this.activeTextDocument) && m(this.activeTextDocument, Ss.onFocus) && this.diagnosticRequestor.pull(this.activeTextDocument));
        }));
        let g = e.getFeature(Ae.DidOpenTextDocumentNotification.method);
        o.push(g.onNotificationSent(v => {
          let D = v.textDocument;
          if (l(D)) {
            if (this.diagnosticRequestor.cancelPendingForget(D), this.diagnosticRequestor.knowsSameVersion(tt.document, D)) return;
            this.diagnosticRequestor.pull(D, () => {
              p(D);
            });
          }
        }));
        let y = e.getFeature(Ae.NotebookDocumentSyncRegistrationType.method);
        o.push(y.onOpenNotificationSent(v => {
          for (let D of v.getCells()) d(D) && (this.diagnosticRequestor.cancelPendingForget(D.document), this.diagnosticRequestor.pull(D.document, () => {
            p(D.document);
          }));
        })), o.push(t.onOpen(v => {
          for (let D of v) {
            if (this.diagnosticRequestor.knows(tt.document, D)) continue;
            let A = D.toString(),
              E;
            for (let w of Le.workspace.textDocuments) if (A === w.uri.toString()) {
              E = w;
              break;
            }
            E !== void 0 && l(E) && this.diagnosticRequestor.pull(E, () => {
              p(E);
            });
          }
        }));
        let R = new Set();
        for (let v of Le.workspace.textDocuments) l(v) && (this.diagnosticRequestor.pull(v, () => {
          p(v);
        }), R.add(v.uri.toString()));
        for (let v of Le.workspace.notebookDocuments) for (let D of v.getCells()) d(D) && (this.diagnosticRequestor.pull(D.document, () => {
          p(D.document);
        }), R.add(D.document.uri.toString()));
        if (i.onTabs === !0) for (let v of t.getResources()) !R.has(v.toString()) && l(v) && this.diagnosticRequestor.pull(v, () => {
          p(v);
        });
        if (i.onChange === !0) {
          let v = e.getFeature(Ae.DidChangeTextDocumentNotification.method);
          o.push(v.onNotificationSent(async D => {
            let A = D.textDocument;
            m(A, Ss.onType) && this.diagnosticRequestor.pull(A, () => {
              this.backgroundScheduler.trigger();
            });
          })), o.push(y.onChangeNotificationSent(async D => {
            let E = (D.cells?.textContent || []).map(x => D.notebook.getCells().find(H => H.document.uri.toString() === x.document.uri.toString()));
            for (let x of E) x && d(x) && this.diagnosticRequestor.pull(x.document, () => {
              this.backgroundScheduler.trigger();
            });
            let w = D.cells?.structure?.didClose || [];
            for (let x of w) this.diagnosticRequestor.forgetDocument(x.document);
            let S = D.cells?.structure?.didOpen || [];
            for (let x of S) d(x) && this.diagnosticRequestor.pull(x.document, () => {
              this.backgroundScheduler.trigger();
            });
          }));
        }
        if (i.onSave === !0) {
          let v = e.getFeature(Ae.DidSaveTextDocumentNotification.method);
          o.push(v.onNotificationSent(D => {
            let A = D.textDocument;
            m(A, Ss.onSave) && this.diagnosticRequestor.pull(D.textDocument);
          })), o.push(y.onSaveNotificationSent(D => {
            for (let A of D.getCells()) d(A) && this.diagnosticRequestor.pull(A.document);
          }));
        }
        let T = e.getFeature(Ae.DidCloseTextDocumentNotification.method);
        o.push(T.onAboutToSendNotification(v => {
          this.cleanUpDocument(v.textDocument);
        })), o.push(y.onCloseNotificationSent(v => {
          for (let D of v.getCells()) this.cleanUpDocument(D.document);
        })), o.push(t.onClose(v => {
          for (let D of v) this.cleanUpDocument(D);
        })), this.diagnosticRequestor.onDidChangeDiagnosticsEmitter.event(() => {
          for (let v of Le.workspace.textDocuments) l(v) && this.diagnosticRequestor.pull(v);
        }), r.workspaceDiagnostics === !0 && r.identifier !== "da348dc5-c30a-4515-9d98-31ff3be38d14" && this.diagnosticRequestor.pullWorkspace(), this.disposable = Le.Disposable.from(...o, this.backgroundScheduler, this.diagnosticRequestor);
      }
      get onDidChangeDiagnosticsEmitter() {
        return this.diagnosticRequestor.onDidChangeDiagnosticsEmitter;
      }
      get diagnostics() {
        return this.diagnosticRequestor.provider;
      }
      forget(e) {
        this.cleanUpDocument(e);
      }
      cleanUpDocument(e) {
        this.backgroundScheduler.remove(e), this.diagnosticRequestor.knows(tt.document, e) && this.diagnosticRequestor.forgetDocument(e);
      }
    },
    Zl = class extends ws.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Ae.DocumentDiagnosticRequest.type);
      }
      fillClientCapabilities(e) {
        let t = Xo(Xo(e, "textDocument"), "diagnostic");
        t.relatedInformation = !0, t.tagSupport = {
          valueSet: [Ae.DiagnosticTag.Unnecessary, Ae.DiagnosticTag.Deprecated]
        }, t.codeDescriptionSupport = !0, t.dataSupport = !0, t.dynamicRegistration = !0, t.relatedDocumentSupport = !1, t.markupMessageSupport = !1, Xo(Xo(e, "workspace"), "diagnostics").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(Ae.DiagnosticRefreshRequest.type, async () => {
          for (let o of this.getAllProviders()) o.onDidChangeDiagnosticsEmitter.fire();
        });
        let [i, s] = this.getRegistration(t, e.diagnosticProvider);
        !i || !s || this.register({
          id: i,
          registerOptions: s
        });
      }
      clear() {
        super.clear();
      }
      refresh() {
        for (let e of this.getAllProviders()) e.onDidChangeDiagnosticsEmitter.fire();
      }
      registerLanguageProvider(e) {
        let t = new Yl(this._client, this._client.visibleDocuments, e);
        return [t.disposable, t];
      }
    };
  Nr.DiagnosticFeature = Zl;
});
var Jo = I(cn => {
  "use strict";

  Object.defineProperty(cn, "__esModule", {
    value: !0
  });
  cn.Semaphore = cn.Delayer = void 0;
  cn.setTestMode = gD;
  cn.clearTestMode = mD;
  cn.map = yD;
  cn.mapAsync = _D;
  cn.forEach = vD;
  var Ps = ae(),
    td = class {
      defaultDelay;
      timeout;
      completionPromise;
      onSuccess;
      task;
      constructor(e) {
        this.defaultDelay = e, this.timeout = void 0, this.completionPromise = void 0, this.onSuccess = void 0, this.task = void 0;
      }
      trigger(e, t = this.defaultDelay) {
        return this.task = e, t >= 0 && this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise(r => {
          this.onSuccess = r;
        }).then(() => {
          this.completionPromise = void 0, this.onSuccess = void 0;
          let r = this.task();
          return this.task = void 0, r;
        })), (t >= 0 || this.timeout === void 0) && (this.timeout = (0, Ps.RAL)().timer.setTimeout(() => {
          this.timeout = void 0, this.onSuccess(void 0);
        }, t >= 0 ? t : this.defaultDelay)), this.completionPromise;
      }
      forceDelivery() {
        if (!this.completionPromise) return;
        this.cancelTimeout();
        let e = this.task();
        return this.completionPromise = void 0, this.onSuccess = void 0, this.task = void 0, e;
      }
      isTriggered() {
        return this.timeout !== void 0;
      }
      cancel() {
        this.cancelTimeout(), this.completionPromise = void 0;
      }
      cancelTimeout() {
        this.timeout !== void 0 && (this.timeout.dispose(), this.timeout = void 0);
      }
    };
  cn.Delayer = td;
  var nd = class {
    _capacity;
    _active;
    _waiting;
    constructor(e = 1) {
      if (e <= 0) throw new Error("Capacity must be greater than 0");
      this._capacity = e, this._active = 0, this._waiting = [];
    }
    lock(e) {
      return new Promise((t, r) => {
        this._waiting.push({
          thunk: e,
          resolve: t,
          reject: r
        }), this.runNext();
      });
    }
    get active() {
      return this._active;
    }
    runNext() {
      this._waiting.length === 0 || this._active === this._capacity || (0, Ps.RAL)().timer.setImmediate(() => this.doRunNext());
    }
    doRunNext() {
      if (this._waiting.length === 0 || this._active === this._capacity) return;
      let e = this._waiting.shift();
      if (this._active++, this._active > this._capacity) throw new Error("To many thunks active");
      try {
        let t = e.thunk();
        t instanceof Promise ? t.then(r => {
          this._active--, e.resolve(r), this.runNext();
        }, r => {
          this._active--, e.reject(r), this.runNext();
        }) : (this._active--, e.resolve(t), this.runNext());
      } catch (t) {
        this._active--, e.reject(t), this.runNext();
      }
    }
  };
  cn.Semaphore = nd;
  var rd = !1;
  function gD() {
    rd = !0;
  }
  function mD() {
    rd = !1;
  }
  var Zy = 15,
    Ds = class {
      yieldAfter;
      startTime;
      counter;
      total;
      counterInterval;
      constructor(e = Zy) {
        this.yieldAfter = rd === !0 ? Math.max(e, 2) : Math.max(e, Zy), this.startTime = Date.now(), this.counter = 0, this.total = 0, this.counterInterval = 1;
      }
      start() {
        this.counter = 0, this.total = 0, this.counterInterval = 1, this.startTime = Date.now();
      }
      shouldYield() {
        if (++this.counter >= this.counterInterval) {
          let e = Date.now() - this.startTime,
            t = Math.max(0, this.yieldAfter - e);
          if (this.total += this.counter, this.counter = 0, e >= this.yieldAfter || t <= 1) return this.counterInterval = 1, this.total = 0, !0;
          switch (e) {
            case 0:
            case 1:
              this.counterInterval = this.total * 2;
              break;
          }
        }
        return !1;
      }
    };
  async function yD(n, e, t, r) {
    if (n.length === 0) return [];
    let i = new Array(n.length),
      s = new Ds(r?.yieldAfter);
    function o(c) {
      s.start();
      for (let l = c; l < n.length; l++) if (i[l] = e(n[l]), s.shouldYield()) return r?.yieldCallback && r.yieldCallback(), l + 1;
      return -1;
    }
    let a = o(0);
    for (; a !== -1 && !(t !== void 0 && t.isCancellationRequested);) a = await new Promise(c => {
      (0, Ps.RAL)().timer.setImmediate(() => {
        t !== void 0 && t.isCancellationRequested ? c(-1) : c(o(a));
      });
    });
    return i;
  }
  async function _D(n, e, t, r) {
    if (n.length === 0) return [];
    let i = new Array(n.length),
      s = new Ds(r?.yieldAfter);
    async function o(c) {
      s.start();
      for (let l = c; l < n.length; l++) if (i[l] = await e(n[l], t), s.shouldYield()) return r?.yieldCallback && r.yieldCallback(), l + 1;
      return -1;
    }
    let a = await o(0);
    for (; a !== -1 && !(t !== void 0 && t.isCancellationRequested);) a = await new Promise(c => {
      (0, Ps.RAL)().timer.setImmediate(() => {
        t !== void 0 && t.isCancellationRequested ? c(-1) : c(o(a));
      });
    });
    return i;
  }
  async function vD(n, e, t, r) {
    if (n.length === 0) return;
    let i = new Ds(r?.yieldAfter);
    function s(a) {
      i.start();
      for (let c = a; c < n.length; c++) if (e(n[c]), i.shouldYield()) return r?.yieldCallback && r.yieldCallback(), c + 1;
      return -1;
    }
    let o = s(0);
    for (; o !== -1 && !(t !== void 0 && t.isCancellationRequested);) o = await new Promise(a => {
      (0, Ps.RAL)().timer.setImmediate(() => {
        t !== void 0 && t.isCancellationRequested ? a(-1) : a(s(o));
      });
    });
  }
});
var sd = I(er => {
  "use strict";

  var bD = er && er.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    CD = er && er.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    wD = er && er.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && bD(t, e, r[i]);
        return CD(t, e), t;
      };
    })();
  Object.defineProperty(er, "__esModule", {
    value: !0
  });
  var SD = wD(require("vscode")),
    id = class extends SD.CompletionItem {
      data;
      fromEdit;
      documentationFormat;
      originalItemKind;
      deprecated;
      insertTextMode;
      constructor(e) {
        super(e);
      }
    };
  er.default = id;
});
var ad = I(tr => {
  "use strict";

  var DD = tr && tr.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    PD = tr && tr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    RD = tr && tr.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && DD(t, e, r[i]);
        return PD(t, e), t;
      };
    })();
  Object.defineProperty(tr, "__esModule", {
    value: !0
  });
  var TD = RD(require("vscode")),
    od = class extends TD.CodeLens {
      data;
      constructor(e) {
        super(e);
      }
    };
  tr.default = od;
});
var ud = I(nr => {
  "use strict";

  var OD = nr && nr.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    ED = nr && nr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    xD = nr && nr.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && OD(t, e, r[i]);
        return ED(t, e), t;
      };
    })();
  Object.defineProperty(nr, "__esModule", {
    value: !0
  });
  var qD = xD(require("vscode")),
    cd = class extends qD.DocumentLink {
      data;
      constructor(e, t) {
        super(e, t);
      }
    };
  nr.default = cd;
});
var dd = I(rr => {
  "use strict";

  var MD = rr && rr.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    ID = rr && rr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    jD = rr && rr.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && MD(t, e, r[i]);
        return ID(t, e), t;
      };
    })();
  Object.defineProperty(rr, "__esModule", {
    value: !0
  });
  var ND = jD(require("vscode")),
    ld = class extends ND.CodeAction {
      data;
      constructor(e, t) {
        super(e), this.data = t;
      }
    };
  rr.default = ld;
});