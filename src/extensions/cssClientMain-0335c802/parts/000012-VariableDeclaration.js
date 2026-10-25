var Dd = T(Lr => {
  "use strict";

  Object.defineProperty(Lr, "__esModule", {
    value: !0
  });
  Lr.DiagnosticFeature = Lr.DiagnosticPullMode = Lr.vsdiag = void 0;
  var Ae = require("vscode"),
    ke = oe(),
    aP = Le(),
    cP = _d(),
    Ds = me();
  function Yo(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  var Bt;
  (function (n) {
    let e;
    (function (t) {
      t.full = "full", t.unChanged = "unChanged";
    })(e = n.DocumentDiagnosticReportKind || (n.DocumentDiagnosticReportKind = {}));
  })(Bt || (Lr.vsdiag = Bt = {}));
  var Ss;
  (function (n) {
    n.onType = "onType", n.onSave = "onSave", n.onFocus = "onFocus";
  })(Ss || (Lr.DiagnosticPullMode = Ss = {}));
  var dt;
  (function (n) {
    n.active = "open", n.reschedule = "reschedule", n.outDated = "drop";
  })(dt || (dt = {}));
  var nt;
  (function (n) {
    n[n.document = 1] = "document", n[n.workspace = 2] = "workspace";
  })(nt || (nt = {}));
  var Dn;
  (function (n) {
    function e(t) {
      return t instanceof Ae.Uri ? t.toString() : t.uri.toString();
    }
    n.asKey = e;
  })(Dn || (Dn = {}));
  var yd = class {
      documentPullStates;
      workspacePullStates;
      constructor() {
        this.documentPullStates = new Map(), this.workspacePullStates = new Map();
      }
      track(e, t, r) {
        let i = e === nt.document ? this.documentPullStates : this.workspacePullStates,
          [s, o, a] = t instanceof Ae.Uri ? [t.toString(), t, r] : [t.uri.toString(), t.uri, t.version],
          u = i.get(s);
        return u === void 0 && (u = {
          document: o,
          pulledVersion: a,
          resultId: void 0
        }, i.set(s, u)), u;
      }
      update(e, t, r, i) {
        let s = e === nt.document ? this.documentPullStates : this.workspacePullStates,
          [o, a, u, l] = t instanceof Ae.Uri ? [t.toString(), t, r, i] : [t.uri.toString(), t.uri, t.version, r],
          f = s.get(o);
        f === void 0 ? (f = {
          document: a,
          pulledVersion: u,
          resultId: l
        }, s.set(o, f)) : (f.pulledVersion = u, f.resultId = l);
      }
      unTrack(e, t) {
        let r = Dn.asKey(t);
        (e === nt.document ? this.documentPullStates : this.workspacePullStates).delete(r);
      }
      tracks(e, t) {
        let r = Dn.asKey(t);
        return (e === nt.document ? this.documentPullStates : this.workspacePullStates).has(r);
      }
      tracksSameVersion(e, t) {
        let r = t.uri.toString(),
          s = (e === nt.document ? this.documentPullStates : this.workspacePullStates).get(r);
        return s !== void 0 && s.pulledVersion === t.version;
      }
      getResultId(e, t) {
        let r = Dn.asKey(t);
        return (e === nt.document ? this.documentPullStates : this.workspacePullStates).get(r)?.resultId;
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
    vd = class {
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
        this.client = e, this.visibleDocuments = t, this.options = r, this.isDisposed = !1, this.onDidChangeDiagnosticsEmitter = new Ae.EventEmitter(), this.provider = this.createProvider(), this.diagnostics = this.createDiagnosticCollection(), this.openRequests = new Map(), this.pendingDocumentForgets = new Map(), this.documentStates = new yd(), this.workspaceErrorCounter = 0;
      }
      createDiagnosticCollection() {
        return this.client.clientOptions.diagnosticCollectionProvider === void 0 ? Ae.languages.createDiagnosticCollection(this.options.identifier) : this.client.clientOptions.diagnosticCollectionProvider.create(this.options.identifier, Ds.DiagnosticCollectionSource.pull);
      }
      knows(e, t) {
        let r = t instanceof Ae.Uri ? t : t.uri;
        return this.documentStates.tracks(e, t) || this.openRequests.has(r.toString());
      }
      knowsSameVersion(e, t) {
        let r = this.openRequests.get(t.uri.toString());
        return r === void 0 ? this.documentStates.tracksSameVersion(e, t) : r.state === dt.reschedule ? !0 : r.state === dt.outDated ? !1 : r.version === t.version;
      }
      forget(e, t) {
        this.documentStates.unTrack(e, t);
      }
      cancelPendingForget(e) {
        this.pendingDocumentForgets.delete(Dn.asKey(e));
      }
      pull(e, t) {
        if (this.isDisposed) return;
        let r = e instanceof Ae.Uri ? e : e.uri;
        this.pullAsync(e).then(() => {
          t && t();
        }, i => {
          this.client.error(`Document pull failed for text document ${r.toString()}`, i, !1);
        });
      }
      async pullAsync(e, t) {
        if (this.isDisposed) return;
        let r = e instanceof Ae.Uri,
          i = r ? e : e.uri,
          s = i.toString();
        t = r ? t : e.version;
        let o = this.openRequests.get(s),
          a = r ? this.documentStates.track(nt.document, e, t) : this.documentStates.track(nt.document, e);
        if (o === void 0) {
          let u = new Ae.CancellationTokenSource();
          this.openRequests.set(s, {
            state: dt.active,
            document: e,
            version: t,
            tokenSource: u
          });
          let l, f;
          try {
            l = (await this.provider.provideDiagnostics(e, a.resultId, u.token)) ?? {
              kind: Bt.DocumentDiagnosticReportKind.full,
              items: []
            };
          } catch (h) {
            if (h instanceof Ds.LSPCancellationError && ke.DiagnosticServerCancellationData.is(h.data) && h.data.retriggerRequest === !1 && (f = {
              state: dt.outDated,
              document: e
            }), f === void 0 && h instanceof Ae.CancellationError) f = {
              state: dt.reschedule,
              document: e
            };else throw h;
          }
          if (f = f ?? this.openRequests.get(s), f === void 0) {
            this.client.error(`Lost request state in diagnostic pull model. Clearing diagnostics for ${s}`), this.diagnostics.delete(i);
            return;
          }
          if (this.openRequests.delete(s), !this.visibleDocuments.isVisible(e)) {
            this.documentStates.unTrack(nt.document, e);
            return;
          }
          if (f.state === dt.outDated) return;
          l !== void 0 && (l.kind === Bt.DocumentDiagnosticReportKind.full && this.diagnostics.set(i, l.items), a.pulledVersion = t, a.resultId = l.resultId), f.state === dt.reschedule && this.pull(e);
        } else o.state === dt.active ? (o.tokenSource.cancel(), this.openRequests.set(s, {
          state: dt.reschedule,
          document: o.document
        })) : o.state === dt.outDated && this.openRequests.set(s, {
          state: dt.reschedule,
          document: o.document
        });
      }
      forgetDocument(e) {
        if (this.isDisposed) return;
        let t = e instanceof Ae.Uri ? e : e.uri,
          r = t.toString(),
          i = this.openRequests.get(r);
        if (this.options.workspaceDiagnostics && t.scheme !== "untitled") {
          if (i !== void 0) this.openRequests.set(r, {
            state: dt.reschedule,
            document: e
          });else {
            let s = Symbol();
            this.pendingDocumentForgets.set(r, s), this.pull(e, () => {
              this.pendingDocumentForgets.get(r) === s && (this.pendingDocumentForgets.delete(r), this.forget(nt.document, e));
            });
          }
          this.forget(nt.workspace, e);
        } else i !== void 0 && (i.state === dt.active && i.tokenSource.cancel(), this.openRequests.set(r, {
          state: dt.outDated,
          document: e
        })), this.diagnostics.delete(t), this.forget(nt.document, e);
      }
      pullWorkspace() {
        this.isDisposed || this.pullWorkspaceAsync().then(() => {
          this.workspaceTimeout = (0, ke.RAL)().timer.setTimeout(() => {
            this.pullWorkspace();
          }, 2e3);
        }, e => {
          !(e instanceof Ds.LSPCancellationError) && !ke.DiagnosticServerCancellationData.is(e.data) && (this.client.error("Workspace diagnostic pull failed.", e, !1), this.workspaceErrorCounter++), this.workspaceErrorCounter <= 5 && (this.workspaceTimeout = (0, ke.RAL)().timer.setTimeout(() => {
            this.pullWorkspace();
          }, 2e3));
        });
      }
      async pullWorkspaceAsync() {
        if (!this.provider.provideWorkspaceDiagnostics || this.isDisposed) return;
        this.workspaceCancellation !== void 0 && (this.workspaceCancellation.cancel(), this.workspaceCancellation = void 0), this.workspaceCancellation = new Ae.CancellationTokenSource();
        let e = this.documentStates.getAllResultIds().map(t => ({
          uri: this.client.protocol2CodeConverter.asUri(t.uri),
          value: t.value
        }));
        await this.provider.provideWorkspaceDiagnostics(e, this.workspaceCancellation.token, t => {
          if (!(!t || this.isDisposed)) for (let r of t.items) r.kind === Bt.DocumentDiagnosticReportKind.full && (this.documentStates.tracks(nt.document, r.uri) || this.diagnostics.set(r.uri, r.items)), this.documentStates.update(nt.workspace, r.uri, r.version ?? void 0, r.resultId);
        });
      }
      createProvider() {
        let e = {
          onDidChangeDiagnostics: this.onDidChangeDiagnosticsEmitter.event,
          provideDiagnostics: (t, r, i) => {
            let s = (a, u, l) => {
                let f = {
                  identifier: this.options.identifier,
                  textDocument: {
                    uri: this.client.code2ProtocolConverter.asUri(a instanceof Ae.Uri ? a : a.uri)
                  },
                  previousResultId: u
                };
                return this.isDisposed === !0 || !this.client.isRunning() ? {
                  kind: Bt.DocumentDiagnosticReportKind.full,
                  items: []
                } : this.client.sendRequest(ke.DocumentDiagnosticRequest.type, f, l).then(async h => {
                  if (this.isDisposed) return {
                    kind: Bt.DocumentDiagnosticReportKind.full,
                    items: []
                  };
                  if (l.isCancellationRequested) throw new Ae.CancellationError();
                  return h == null ? {
                    kind: Bt.DocumentDiagnosticReportKind.full,
                    items: []
                  } : h.kind === ke.DocumentDiagnosticReportKind.Full ? {
                    kind: Bt.DocumentDiagnosticReportKind.full,
                    resultId: h.resultId,
                    items: await this.client.protocol2CodeConverter.asDiagnostics(h.items, l)
                  } : {
                    kind: Bt.DocumentDiagnosticReportKind.unChanged,
                    resultId: h.resultId
                  };
                }, h => this.client.handleFailedRequest(ke.DocumentDiagnosticRequest.type, l, h, {
                  kind: Bt.DocumentDiagnosticReportKind.full,
                  items: []
                }, !0, !0));
              },
              o = this.client.middleware;
            return o.provideDiagnostics ? o.provideDiagnostics(t, r, i, s) : s(t, r, i);
          }
        };
        return this.options.workspaceDiagnostics && (e.provideWorkspaceDiagnostics = (t, r, i) => {
          let s = async l => l.kind === ke.DocumentDiagnosticReportKind.Full ? {
              kind: Bt.DocumentDiagnosticReportKind.full,
              uri: this.client.protocol2CodeConverter.asUri(l.uri),
              resultId: l.resultId,
              version: l.version,
              items: await this.client.protocol2CodeConverter.asDiagnostics(l.items, r)
            } : {
              kind: Bt.DocumentDiagnosticReportKind.unChanged,
              uri: this.client.protocol2CodeConverter.asUri(l.uri),
              resultId: l.resultId,
              version: l.version
            },
            o = l => {
              let f = [];
              for (let h of l) f.push({
                uri: this.client.code2ProtocolConverter.asUri(h.uri),
                value: h.value
              });
              return f;
            },
            a = (l, f, h) => {
              let p = (0, aP.generateUuid)(),
                g = this.client.onProgress(ke.WorkspaceDiagnosticRequest.partialResult, p, async y => {
                  if (y == null) {
                    h(null);
                    return;
                  }
                  let D = {
                    items: []
                  };
                  for (let E of y.items) try {
                    D.items.push(await s(E));
                  } catch (C) {
                    this.client.error("Converting workspace diagnostics failed.", C);
                  }
                  h(D);
                }),
                _ = {
                  identifier: this.options.identifier,
                  previousResultIds: o(l),
                  partialResultToken: p
                };
              return this.isDisposed === !0 || !this.client.isRunning() ? {
                items: []
              } : this.client.sendRequest(ke.WorkspaceDiagnosticRequest.type, _, f).then(async y => {
                if (f.isCancellationRequested) return {
                  items: []
                };
                let D = {
                  items: []
                };
                for (let E of y.items) D.items.push(await s(E));
                return g.dispose(), h(D), {
                  items: []
                };
              }, y => (g.dispose(), this.client.handleFailedRequest(ke.DocumentDiagnosticRequest.type, f, y, {
                items: []
              })));
            },
            u = this.client.middleware;
          return u.provideWorkspaceDiagnostics ? u.provideWorkspaceDiagnostics(t, r, i, a) : a(t, r, i);
        }), e;
      }
      dispose() {
        this.isDisposed = !0, this.workspaceCancellation?.cancel(), this.workspaceTimeout?.dispose();
        for (let [e, t] of this.openRequests) t.state === dt.active && t.tokenSource.cancel(), this.openRequests.set(e, {
          state: dt.outDated,
          document: t.document
        });
        this.client.clientOptions.diagnosticCollectionProvider !== void 0 ? this.client.clientOptions.diagnosticCollectionProvider.dispose(this.diagnostics, Ds.DiagnosticCollectionSource.pull) : this.diagnostics.dispose();
      }
    },
    bd = class {
      client;
      diagnosticRequestor;
      lastDocumentToPull;
      documents;
      timeoutHandle;
      isDisposed;
      constructor(e, t) {
        this.client = e, this.diagnosticRequestor = t, this.documents = new ke.LinkedMap(), this.isDisposed = !1;
      }
      add(e) {
        if (this.isDisposed === !0) return;
        let t = Dn.asKey(e);
        this.documents.has(t) || (this.documents.set(t, e, ke.Touch.Last), this.lastDocumentToPull = e);
      }
      remove(e) {
        let t = Dn.asKey(e);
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
          this.lastDocumentToPull !== void 0 && this.timeoutHandle === void 0 && (this.timeoutHandle = (0, ke.RAL)().timer.setTimeout(() => {
            let e = this.documents.first;
            if (e === void 0) return;
            let t = Dn.asKey(e);
            this.diagnosticRequestor.pullAsync(e).catch(r => {
              this.client.error(`Document pull failed for text document ${t}`, r, !1);
            }).finally(() => {
              this.timeoutHandle = void 0, this.documents.set(t, e, ke.Touch.Last), t !== this.lastDocumentToPullKey() && this.runLoop();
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
        return this.lastDocumentToPull !== void 0 ? Dn.asKey(this.lastDocumentToPull) : void 0;
      }
    },
    Cd = class {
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
          a = (C, I) => !(typeof C == "string" || C.language !== void 0 && C.language !== "*" || C.scheme !== void 0 && C.scheme !== "*" && C.scheme !== I.scheme || C.pattern !== void 0 && !(0, cP.matchGlobPattern)(C.pattern, I)),
          u = C => {
            let I = r.documentSelector;
            if (i.match !== void 0) return i.match(I, C);
            for (let k of I) if (ke.TextDocumentFilter.is(k) && a(k, C)) return !0;
            return !1;
          },
          l = C => C instanceof Ae.Uri ? u(C) : Ae.languages.match(s, C) > 0 && t.isVisible(C),
          f = C => Ae.languages.match(s, C.document) > 0 && t.isVisible(C.notebook.uri),
          h = C => C instanceof Ae.Uri ? this.activeTextDocument?.uri.toString() === C.toString() : this.activeTextDocument === C;
        this.diagnosticRequestor = new vd(e, t, r), this.backgroundScheduler = new bd(e, this.diagnosticRequestor);
        let p = C => {
            !l(C) || !r.interFileDependencies || h(C) || i.onChange === !1 || this.backgroundScheduler.add(C);
          },
          g = (C, I) => (i.filter === void 0 || !i.filter(C, I)) && this.diagnosticRequestor.knows(nt.document, C);
        this.activeTextDocument = Ae.window.activeTextEditor?.document, o.push(Ae.window.onDidChangeActiveTextEditor(C => {
          let I = this.activeTextDocument;
          this.activeTextDocument = C?.document, I !== void 0 && p(I), this.activeTextDocument !== void 0 && (this.backgroundScheduler.remove(this.activeTextDocument), i.onFocus === !0 && l(this.activeTextDocument) && g(this.activeTextDocument, Ss.onFocus) && this.diagnosticRequestor.pull(this.activeTextDocument));
        }));
        let _ = e.getFeature(ke.DidOpenTextDocumentNotification.method);
        o.push(_.onNotificationSent(C => {
          let I = C.textDocument;
          if (l(I)) {
            if (this.diagnosticRequestor.cancelPendingForget(I), this.diagnosticRequestor.knowsSameVersion(nt.document, I)) return;
            this.diagnosticRequestor.pull(I, () => {
              p(I);
            });
          }
        }));
        let y = e.getFeature(ke.NotebookDocumentSyncRegistrationType.method);
        o.push(y.onOpenNotificationSent(C => {
          for (let I of C.getCells()) f(I) && (this.diagnosticRequestor.cancelPendingForget(I.document), this.diagnosticRequestor.pull(I.document, () => {
            p(I.document);
          }));
        })), o.push(t.onOpen(C => {
          for (let I of C) {
            if (this.diagnosticRequestor.knows(nt.document, I)) continue;
            let k = I.toString(),
              j;
            for (let ne of Ae.workspace.textDocuments) if (k === ne.uri.toString()) {
              j = ne;
              break;
            }
            j !== void 0 && l(j) && this.diagnosticRequestor.pull(j, () => {
              p(j);
            });
          }
        }));
        let D = new Set();
        for (let C of Ae.workspace.textDocuments) l(C) && (this.diagnosticRequestor.pull(C, () => {
          p(C);
        }), D.add(C.uri.toString()));
        for (let C of Ae.workspace.notebookDocuments) for (let I of C.getCells()) f(I) && (this.diagnosticRequestor.pull(I.document, () => {
          p(I.document);
        }), D.add(I.document.uri.toString()));
        if (i.onTabs === !0) for (let C of t.getResources()) !D.has(C.toString()) && l(C) && this.diagnosticRequestor.pull(C, () => {
          p(C);
        });
        if (i.onChange === !0) {
          let C = e.getFeature(ke.DidChangeTextDocumentNotification.method);
          o.push(C.onNotificationSent(async I => {
            let k = I.textDocument;
            g(k, Ss.onType) && this.diagnosticRequestor.pull(k, () => {
              this.backgroundScheduler.trigger();
            });
          })), o.push(y.onChangeNotificationSent(async I => {
            let j = (I.cells?.textContent || []).map(ye => I.notebook.getCells().find(qt => qt.document.uri.toString() === ye.document.uri.toString()));
            for (let ye of j) ye && f(ye) && this.diagnosticRequestor.pull(ye.document, () => {
              this.backgroundScheduler.trigger();
            });
            let ne = I.cells?.structure?.didClose || [];
            for (let ye of ne) this.diagnosticRequestor.forgetDocument(ye.document);
            let de = I.cells?.structure?.didOpen || [];
            for (let ye of de) f(ye) && this.diagnosticRequestor.pull(ye.document, () => {
              this.backgroundScheduler.trigger();
            });
          }));
        }
        if (i.onSave === !0) {
          let C = e.getFeature(ke.DidSaveTextDocumentNotification.method);
          o.push(C.onNotificationSent(I => {
            let k = I.textDocument;
            g(k, Ss.onSave) && this.diagnosticRequestor.pull(I.textDocument);
          })), o.push(y.onSaveNotificationSent(I => {
            for (let k of I.getCells()) f(k) && this.diagnosticRequestor.pull(k.document);
          }));
        }
        let E = e.getFeature(ke.DidCloseTextDocumentNotification.method);
        o.push(E.onAboutToSendNotification(C => {
          this.cleanUpDocument(C.textDocument);
        })), o.push(y.onCloseNotificationSent(C => {
          for (let I of C.getCells()) this.cleanUpDocument(I.document);
        })), o.push(t.onClose(C => {
          for (let I of C) this.cleanUpDocument(I);
        })), this.diagnosticRequestor.onDidChangeDiagnosticsEmitter.event(() => {
          for (let C of Ae.workspace.textDocuments) l(C) && this.diagnosticRequestor.pull(C);
        }), r.workspaceDiagnostics === !0 && r.identifier !== "da348dc5-c30a-4515-9d98-31ff3be38d14" && this.diagnosticRequestor.pullWorkspace(), this.disposable = Ae.Disposable.from(...o, this.backgroundScheduler, this.diagnosticRequestor);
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
        this.backgroundScheduler.remove(e), this.diagnosticRequestor.knows(nt.document, e) && this.diagnosticRequestor.forgetDocument(e);
      }
    },
    wd = class extends Ds.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ke.DocumentDiagnosticRequest.type);
      }
      fillClientCapabilities(e) {
        let t = Yo(Yo(e, "textDocument"), "diagnostic");
        t.relatedInformation = !0, t.tagSupport = {
          valueSet: [ke.DiagnosticTag.Unnecessary, ke.DiagnosticTag.Deprecated]
        }, t.codeDescriptionSupport = !0, t.dataSupport = !0, t.dynamicRegistration = !0, t.relatedDocumentSupport = !1, t.markupMessageSupport = !1, Yo(Yo(e, "workspace"), "diagnostics").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(ke.DiagnosticRefreshRequest.type, async () => {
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
        let t = new Cd(this._client, this._client.visibleDocuments, e);
        return [t.disposable, t];
      }
    };
  Lr.DiagnosticFeature = wd;
});