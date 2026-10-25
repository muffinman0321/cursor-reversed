var Vl = E(jr => {
  "use strict";

  Object.defineProperty(jr, "__esModule", {
    value: !0
  });
  jr.DiagnosticFeature = jr.DiagnosticPullMode = jr.vsdiag = void 0;
  var ke = require("vscode"),
    $e = ue(),
    iS = Ae(),
    sS = Hl(),
    bs = ye();
  function Ko(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  var Vt;
  (function (n) {
    let e;
    (function (t) {
      t.full = "full", t.unChanged = "unChanged";
    })(e = n.DocumentDiagnosticReportKind || (n.DocumentDiagnosticReportKind = {}));
  })(Vt || (jr.vsdiag = Vt = {}));
  var Cs;
  (function (n) {
    n.onType = "onType", n.onSave = "onSave", n.onFocus = "onFocus";
  })(Cs || (jr.DiagnosticPullMode = Cs = {}));
  var pt;
  (function (n) {
    n.active = "open", n.reschedule = "reschedule", n.outDated = "drop";
  })(pt || (pt = {}));
  var it;
  (function (n) {
    n[n.document = 1] = "document", n[n.workspace = 2] = "workspace";
  })(it || (it = {}));
  var Dn;
  (function (n) {
    function e(t) {
      return t instanceof ke.Uri ? t.toString() : t.uri.toString();
    }
    n.asKey = e;
  })(Dn || (Dn = {}));
  var Ul = class {
      documentPullStates;
      workspacePullStates;
      constructor() {
        this.documentPullStates = new Map(), this.workspacePullStates = new Map();
      }
      track(e, t, r) {
        let i = e === it.document ? this.documentPullStates : this.workspacePullStates,
          [s, o, a] = t instanceof ke.Uri ? [t.toString(), t, r] : [t.uri.toString(), t.uri, t.version],
          c = i.get(s);
        return c === void 0 && (c = {
          document: o,
          pulledVersion: a,
          resultId: void 0
        }, i.set(s, c)), c;
      }
      update(e, t, r, i) {
        let s = e === it.document ? this.documentPullStates : this.workspacePullStates,
          [o, a, c, u] = t instanceof ke.Uri ? [t.toString(), t, r, i] : [t.uri.toString(), t.uri, t.version, r],
          f = s.get(o);
        f === void 0 ? (f = {
          document: a,
          pulledVersion: c,
          resultId: u
        }, s.set(o, f)) : (f.pulledVersion = c, f.resultId = u);
      }
      unTrack(e, t) {
        let r = Dn.asKey(t);
        (e === it.document ? this.documentPullStates : this.workspacePullStates).delete(r);
      }
      tracks(e, t) {
        let r = Dn.asKey(t);
        return (e === it.document ? this.documentPullStates : this.workspacePullStates).has(r);
      }
      tracksSameVersion(e, t) {
        let r = t.uri.toString(),
          s = (e === it.document ? this.documentPullStates : this.workspacePullStates).get(r);
        return s !== void 0 && s.pulledVersion === t.version;
      }
      getResultId(e, t) {
        let r = Dn.asKey(t);
        return (e === it.document ? this.documentPullStates : this.workspacePullStates).get(r)?.resultId;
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
    Wl = class {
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
        this.client = e, this.visibleDocuments = t, this.options = r, this.isDisposed = !1, this.onDidChangeDiagnosticsEmitter = new ke.EventEmitter(), this.provider = this.createProvider(), this.diagnostics = this.createDiagnosticCollection(), this.openRequests = new Map(), this.pendingDocumentForgets = new Map(), this.documentStates = new Ul(), this.workspaceErrorCounter = 0;
      }
      createDiagnosticCollection() {
        return this.client.clientOptions.diagnosticCollectionProvider === void 0 ? ke.languages.createDiagnosticCollection(this.options.identifier) : this.client.clientOptions.diagnosticCollectionProvider.create(this.options.identifier, bs.DiagnosticCollectionSource.pull);
      }
      knows(e, t) {
        let r = t instanceof ke.Uri ? t : t.uri;
        return this.documentStates.tracks(e, t) || this.openRequests.has(r.toString());
      }
      knowsSameVersion(e, t) {
        let r = this.openRequests.get(t.uri.toString());
        return r === void 0 ? this.documentStates.tracksSameVersion(e, t) : r.state === pt.reschedule ? !0 : r.state === pt.outDated ? !1 : r.version === t.version;
      }
      forget(e, t) {
        this.documentStates.unTrack(e, t);
      }
      cancelPendingForget(e) {
        this.pendingDocumentForgets.delete(Dn.asKey(e));
      }
      pull(e, t) {
        if (this.isDisposed) return;
        let r = e instanceof ke.Uri ? e : e.uri;
        this.pullAsync(e).then(() => {
          t && t();
        }, i => {
          this.client.error(`Document pull failed for text document ${r.toString()}`, i, !1);
        });
      }
      async pullAsync(e, t) {
        if (this.isDisposed) return;
        let r = e instanceof ke.Uri,
          i = r ? e : e.uri,
          s = i.toString();
        t = r ? t : e.version;
        let o = this.openRequests.get(s),
          a = r ? this.documentStates.track(it.document, e, t) : this.documentStates.track(it.document, e);
        if (o === void 0) {
          let c = new ke.CancellationTokenSource();
          this.openRequests.set(s, {
            state: pt.active,
            document: e,
            version: t,
            tokenSource: c
          });
          let u, f;
          try {
            u = (await this.provider.provideDiagnostics(e, a.resultId, c.token)) ?? {
              kind: Vt.DocumentDiagnosticReportKind.full,
              items: []
            };
          } catch (p) {
            if (p instanceof bs.LSPCancellationError && $e.DiagnosticServerCancellationData.is(p.data) && p.data.retriggerRequest === !1 && (f = {
              state: pt.outDated,
              document: e
            }), f === void 0 && p instanceof ke.CancellationError) f = {
              state: pt.reschedule,
              document: e
            };else throw p;
          }
          if (f = f ?? this.openRequests.get(s), f === void 0) {
            this.client.error(`Lost request state in diagnostic pull model. Clearing diagnostics for ${s}`), this.diagnostics.delete(i);
            return;
          }
          if (this.openRequests.delete(s), !this.visibleDocuments.isVisible(e)) {
            this.documentStates.unTrack(it.document, e);
            return;
          }
          if (f.state === pt.outDated) return;
          u !== void 0 && (u.kind === Vt.DocumentDiagnosticReportKind.full && this.diagnostics.set(i, u.items), a.pulledVersion = t, a.resultId = u.resultId), f.state === pt.reschedule && this.pull(e);
        } else o.state === pt.active ? (o.tokenSource.cancel(), this.openRequests.set(s, {
          state: pt.reschedule,
          document: o.document
        })) : o.state === pt.outDated && this.openRequests.set(s, {
          state: pt.reschedule,
          document: o.document
        });
      }
      forgetDocument(e) {
        if (this.isDisposed) return;
        let t = e instanceof ke.Uri ? e : e.uri,
          r = t.toString(),
          i = this.openRequests.get(r);
        if (this.options.workspaceDiagnostics && t.scheme !== "untitled") {
          if (i !== void 0) this.openRequests.set(r, {
            state: pt.reschedule,
            document: e
          });else {
            let s = Symbol();
            this.pendingDocumentForgets.set(r, s), this.pull(e, () => {
              this.pendingDocumentForgets.get(r) === s && (this.pendingDocumentForgets.delete(r), this.forget(it.document, e));
            });
          }
          this.forget(it.workspace, e);
        } else i !== void 0 && (i.state === pt.active && i.tokenSource.cancel(), this.openRequests.set(r, {
          state: pt.outDated,
          document: e
        })), this.diagnostics.delete(t), this.forget(it.document, e);
      }
      pullWorkspace() {
        this.isDisposed || this.pullWorkspaceAsync().then(() => {
          this.workspaceTimeout = (0, $e.RAL)().timer.setTimeout(() => {
            this.pullWorkspace();
          }, 2e3);
        }, e => {
          !(e instanceof bs.LSPCancellationError) && !$e.DiagnosticServerCancellationData.is(e.data) && (this.client.error("Workspace diagnostic pull failed.", e, !1), this.workspaceErrorCounter++), this.workspaceErrorCounter <= 5 && (this.workspaceTimeout = (0, $e.RAL)().timer.setTimeout(() => {
            this.pullWorkspace();
          }, 2e3));
        });
      }
      async pullWorkspaceAsync() {
        if (!this.provider.provideWorkspaceDiagnostics || this.isDisposed) return;
        this.workspaceCancellation !== void 0 && (this.workspaceCancellation.cancel(), this.workspaceCancellation = void 0), this.workspaceCancellation = new ke.CancellationTokenSource();
        let e = this.documentStates.getAllResultIds().map(t => ({
          uri: this.client.protocol2CodeConverter.asUri(t.uri),
          value: t.value
        }));
        await this.provider.provideWorkspaceDiagnostics(e, this.workspaceCancellation.token, t => {
          if (!(!t || this.isDisposed)) for (let r of t.items) r.kind === Vt.DocumentDiagnosticReportKind.full && (this.documentStates.tracks(it.document, r.uri) || this.diagnostics.set(r.uri, r.items)), this.documentStates.update(it.workspace, r.uri, r.version ?? void 0, r.resultId);
        });
      }
      createProvider() {
        let e = {
          onDidChangeDiagnostics: this.onDidChangeDiagnosticsEmitter.event,
          provideDiagnostics: (t, r, i) => {
            let s = (a, c, u) => {
                let f = {
                  identifier: this.options.identifier,
                  textDocument: {
                    uri: this.client.code2ProtocolConverter.asUri(a instanceof ke.Uri ? a : a.uri)
                  },
                  previousResultId: c
                };
                return this.isDisposed === !0 || !this.client.isRunning() ? {
                  kind: Vt.DocumentDiagnosticReportKind.full,
                  items: []
                } : this.client.sendRequest($e.DocumentDiagnosticRequest.type, f, u).then(async p => {
                  if (this.isDisposed) return {
                    kind: Vt.DocumentDiagnosticReportKind.full,
                    items: []
                  };
                  if (u.isCancellationRequested) throw new ke.CancellationError();
                  return p == null ? {
                    kind: Vt.DocumentDiagnosticReportKind.full,
                    items: []
                  } : p.kind === $e.DocumentDiagnosticReportKind.Full ? {
                    kind: Vt.DocumentDiagnosticReportKind.full,
                    resultId: p.resultId,
                    items: await this.client.protocol2CodeConverter.asDiagnostics(p.items, u)
                  } : {
                    kind: Vt.DocumentDiagnosticReportKind.unChanged,
                    resultId: p.resultId
                  };
                }, p => this.client.handleFailedRequest($e.DocumentDiagnosticRequest.type, u, p, {
                  kind: Vt.DocumentDiagnosticReportKind.full,
                  items: []
                }, !0, !0));
              },
              o = this.client.middleware;
            return o.provideDiagnostics ? o.provideDiagnostics(t, r, i, s) : s(t, r, i);
          }
        };
        return this.options.workspaceDiagnostics && (e.provideWorkspaceDiagnostics = (t, r, i) => {
          let s = async u => u.kind === $e.DocumentDiagnosticReportKind.Full ? {
              kind: Vt.DocumentDiagnosticReportKind.full,
              uri: this.client.protocol2CodeConverter.asUri(u.uri),
              resultId: u.resultId,
              version: u.version,
              items: await this.client.protocol2CodeConverter.asDiagnostics(u.items, r)
            } : {
              kind: Vt.DocumentDiagnosticReportKind.unChanged,
              uri: this.client.protocol2CodeConverter.asUri(u.uri),
              resultId: u.resultId,
              version: u.version
            },
            o = u => {
              let f = [];
              for (let p of u) f.push({
                uri: this.client.code2ProtocolConverter.asUri(p.uri),
                value: p.value
              });
              return f;
            },
            a = (u, f, p) => {
              let h = (0, iS.generateUuid)(),
                g = this.client.onProgress($e.WorkspaceDiagnosticRequest.partialResult, h, async _ => {
                  if (_ == null) {
                    p(null);
                    return;
                  }
                  let D = {
                    items: []
                  };
                  for (let S of _.items) try {
                    D.items.push(await s(S));
                  } catch (C) {
                    this.client.error("Converting workspace diagnostics failed.", C);
                  }
                  p(D);
                }),
                y = {
                  identifier: this.options.identifier,
                  previousResultIds: o(u),
                  partialResultToken: h
                };
              return this.isDisposed === !0 || !this.client.isRunning() ? {
                items: []
              } : this.client.sendRequest($e.WorkspaceDiagnosticRequest.type, y, f).then(async _ => {
                if (f.isCancellationRequested) return {
                  items: []
                };
                let D = {
                  items: []
                };
                for (let S of _.items) D.items.push(await s(S));
                return g.dispose(), p(D), {
                  items: []
                };
              }, _ => (g.dispose(), this.client.handleFailedRequest($e.DocumentDiagnosticRequest.type, f, _, {
                items: []
              })));
            },
            c = this.client.middleware;
          return c.provideWorkspaceDiagnostics ? c.provideWorkspaceDiagnostics(t, r, i, a) : a(t, r, i);
        }), e;
      }
      dispose() {
        this.isDisposed = !0, this.workspaceCancellation?.cancel(), this.workspaceTimeout?.dispose();
        for (let [e, t] of this.openRequests) t.state === pt.active && t.tokenSource.cancel(), this.openRequests.set(e, {
          state: pt.outDated,
          document: t.document
        });
        this.client.clientOptions.diagnosticCollectionProvider !== void 0 ? this.client.clientOptions.diagnosticCollectionProvider.dispose(this.diagnostics, bs.DiagnosticCollectionSource.pull) : this.diagnostics.dispose();
      }
    },
    zl = class {
      client;
      diagnosticRequestor;
      lastDocumentToPull;
      documents;
      timeoutHandle;
      isDisposed;
      constructor(e, t) {
        this.client = e, this.diagnosticRequestor = t, this.documents = new $e.LinkedMap(), this.isDisposed = !1;
      }
      add(e) {
        if (this.isDisposed === !0) return;
        let t = Dn.asKey(e);
        this.documents.has(t) || (this.documents.set(t, e, $e.Touch.Last), this.lastDocumentToPull = e);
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
          this.lastDocumentToPull !== void 0 && this.timeoutHandle === void 0 && (this.timeoutHandle = (0, $e.RAL)().timer.setTimeout(() => {
            let e = this.documents.first;
            if (e === void 0) return;
            let t = Dn.asKey(e);
            this.diagnosticRequestor.pullAsync(e).catch(r => {
              this.client.error(`Document pull failed for text document ${t}`, r, !1);
            }).finally(() => {
              this.timeoutHandle = void 0, this.documents.set(t, e, $e.Touch.Last), t !== this.lastDocumentToPullKey() && this.runLoop();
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
    Kl = class {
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
          a = (C, R) => !(typeof C == "string" || C.language !== void 0 && C.language !== "*" || C.scheme !== void 0 && C.scheme !== "*" && C.scheme !== R.scheme || C.pattern !== void 0 && !(0, sS.matchGlobPattern)(C.pattern, R)),
          c = C => {
            let R = r.documentSelector;
            if (i.match !== void 0) return i.match(R, C);
            for (let A of R) if ($e.TextDocumentFilter.is(A) && a(A, C)) return !0;
            return !1;
          },
          u = C => C instanceof ke.Uri ? c(C) : ke.languages.match(s, C) > 0 && t.isVisible(C),
          f = C => ke.languages.match(s, C.document) > 0 && t.isVisible(C.notebook.uri),
          p = C => C instanceof ke.Uri ? this.activeTextDocument?.uri.toString() === C.toString() : this.activeTextDocument === C;
        this.diagnosticRequestor = new Wl(e, t, r), this.backgroundScheduler = new zl(e, this.diagnosticRequestor);
        let h = C => {
            !u(C) || !r.interFileDependencies || p(C) || i.onChange === !1 || this.backgroundScheduler.add(C);
          },
          g = (C, R) => (i.filter === void 0 || !i.filter(C, R)) && this.diagnosticRequestor.knows(it.document, C);
        this.activeTextDocument = ke.window.activeTextEditor?.document, o.push(ke.window.onDidChangeActiveTextEditor(C => {
          let R = this.activeTextDocument;
          this.activeTextDocument = C?.document, R !== void 0 && h(R), this.activeTextDocument !== void 0 && (this.backgroundScheduler.remove(this.activeTextDocument), i.onFocus === !0 && u(this.activeTextDocument) && g(this.activeTextDocument, Cs.onFocus) && this.diagnosticRequestor.pull(this.activeTextDocument));
        }));
        let y = e.getFeature($e.DidOpenTextDocumentNotification.method);
        o.push(y.onNotificationSent(C => {
          let R = C.textDocument;
          if (u(R)) {
            if (this.diagnosticRequestor.cancelPendingForget(R), this.diagnosticRequestor.knowsSameVersion(it.document, R)) return;
            this.diagnosticRequestor.pull(R, () => {
              h(R);
            });
          }
        }));
        let _ = e.getFeature($e.NotebookDocumentSyncRegistrationType.method);
        o.push(_.onOpenNotificationSent(C => {
          for (let R of C.getCells()) f(R) && (this.diagnosticRequestor.cancelPendingForget(R.document), this.diagnosticRequestor.pull(R.document, () => {
            h(R.document);
          }));
        })), o.push(t.onOpen(C => {
          for (let R of C) {
            if (this.diagnosticRequestor.knows(it.document, R)) continue;
            let A = R.toString(),
              F;
            for (let ee of ke.workspace.textDocuments) if (A === ee.uri.toString()) {
              F = ee;
              break;
            }
            F !== void 0 && u(F) && this.diagnosticRequestor.pull(F, () => {
              h(F);
            });
          }
        }));
        let D = new Set();
        for (let C of ke.workspace.textDocuments) u(C) && (this.diagnosticRequestor.pull(C, () => {
          h(C);
        }), D.add(C.uri.toString()));
        for (let C of ke.workspace.notebookDocuments) for (let R of C.getCells()) f(R) && (this.diagnosticRequestor.pull(R.document, () => {
          h(R.document);
        }), D.add(R.document.uri.toString()));
        if (i.onTabs === !0) for (let C of t.getResources()) !D.has(C.toString()) && u(C) && this.diagnosticRequestor.pull(C, () => {
          h(C);
        });
        if (i.onChange === !0) {
          let C = e.getFeature($e.DidChangeTextDocumentNotification.method);
          o.push(C.onNotificationSent(async R => {
            let A = R.textDocument;
            g(A, Cs.onType) && this.diagnosticRequestor.pull(A, () => {
              this.backgroundScheduler.trigger();
            });
          })), o.push(_.onChangeNotificationSent(async R => {
            let F = (R.cells?.textContent || []).map(ie => R.notebook.getCells().find(Re => Re.document.uri.toString() === ie.document.uri.toString()));
            for (let ie of F) ie && f(ie) && this.diagnosticRequestor.pull(ie.document, () => {
              this.backgroundScheduler.trigger();
            });
            let ee = R.cells?.structure?.didClose || [];
            for (let ie of ee) this.diagnosticRequestor.forgetDocument(ie.document);
            let re = R.cells?.structure?.didOpen || [];
            for (let ie of re) f(ie) && this.diagnosticRequestor.pull(ie.document, () => {
              this.backgroundScheduler.trigger();
            });
          }));
        }
        if (i.onSave === !0) {
          let C = e.getFeature($e.DidSaveTextDocumentNotification.method);
          o.push(C.onNotificationSent(R => {
            let A = R.textDocument;
            g(A, Cs.onSave) && this.diagnosticRequestor.pull(R.textDocument);
          })), o.push(_.onSaveNotificationSent(R => {
            for (let A of R.getCells()) f(A) && this.diagnosticRequestor.pull(A.document);
          }));
        }
        let S = e.getFeature($e.DidCloseTextDocumentNotification.method);
        o.push(S.onAboutToSendNotification(C => {
          this.cleanUpDocument(C.textDocument);
        })), o.push(_.onCloseNotificationSent(C => {
          for (let R of C.getCells()) this.cleanUpDocument(R.document);
        })), o.push(t.onClose(C => {
          for (let R of C) this.cleanUpDocument(R);
        })), this.diagnosticRequestor.onDidChangeDiagnosticsEmitter.event(() => {
          for (let C of ke.workspace.textDocuments) u(C) && this.diagnosticRequestor.pull(C);
        }), r.workspaceDiagnostics === !0 && r.identifier !== "da348dc5-c30a-4515-9d98-31ff3be38d14" && this.diagnosticRequestor.pullWorkspace(), this.disposable = ke.Disposable.from(...o, this.backgroundScheduler, this.diagnosticRequestor);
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
        this.backgroundScheduler.remove(e), this.diagnosticRequestor.knows(it.document, e) && this.diagnosticRequestor.forgetDocument(e);
      }
    },
    Bl = class extends bs.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, $e.DocumentDiagnosticRequest.type);
      }
      fillClientCapabilities(e) {
        let t = Ko(Ko(e, "textDocument"), "diagnostic");
        t.relatedInformation = !0, t.tagSupport = {
          valueSet: [$e.DiagnosticTag.Unnecessary, $e.DiagnosticTag.Deprecated]
        }, t.codeDescriptionSupport = !0, t.dataSupport = !0, t.dynamicRegistration = !0, t.relatedDocumentSupport = !1, t.markupMessageSupport = !1, Ko(Ko(e, "workspace"), "diagnostics").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest($e.DiagnosticRefreshRequest.type, async () => {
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
        let t = new Kl(this._client, this._client.visibleDocuments, e);
        return [t.disposable, t];
      }
    };
  jr.DiagnosticFeature = Bl;
});
var Bo = E(fn => {
  "use strict";

  Object.defineProperty(fn, "__esModule", {
    value: !0
  });
  fn.Semaphore = fn.Delayer = void 0;
  fn.setTestMode = oS;
  fn.clearTestMode = aS;
  fn.map = cS;
  fn.mapAsync = uS;
  fn.forEach = lS;
  var Ds = ue(),
    Gl = class {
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
        })), (t >= 0 || this.timeout === void 0) && (this.timeout = (0, Ds.RAL)().timer.setTimeout(() => {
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
  fn.Delayer = Gl;
  var Xl = class {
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
      this._waiting.length === 0 || this._active === this._capacity || (0, Ds.RAL)().timer.setImmediate(() => this.doRunNext());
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
  fn.Semaphore = Xl;
  var Jl = !1;
  function oS() {
    Jl = !0;
  }
  function aS() {
    Jl = !1;
  }
  var Ky = 15,
    ws = class {
      yieldAfter;
      startTime;
      counter;
      total;
      counterInterval;
      constructor(e = Ky) {
        this.yieldAfter = Jl === !0 ? Math.max(e, 2) : Math.max(e, Ky), this.startTime = Date.now(), this.counter = 0, this.total = 0, this.counterInterval = 1;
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
  async function cS(n, e, t, r) {
    if (n.length === 0) return [];
    let i = new Array(n.length),
      s = new ws(r?.yieldAfter);
    function o(c) {
      s.start();
      for (let u = c; u < n.length; u++) if (i[u] = e(n[u]), s.shouldYield()) return r?.yieldCallback && r.yieldCallback(), u + 1;
      return -1;
    }
    let a = o(0);
    for (; a !== -1 && !(t !== void 0 && t.isCancellationRequested);) a = await new Promise(c => {
      (0, Ds.RAL)().timer.setImmediate(() => {
        t !== void 0 && t.isCancellationRequested ? c(-1) : c(o(a));
      });
    });
    return i;
  }
  async function uS(n, e, t, r) {
    if (n.length === 0) return [];
    let i = new Array(n.length),
      s = new ws(r?.yieldAfter);
    async function o(c) {
      s.start();
      for (let u = c; u < n.length; u++) if (i[u] = await e(n[u], t), s.shouldYield()) return r?.yieldCallback && r.yieldCallback(), u + 1;
      return -1;
    }
    let a = await o(0);
    for (; a !== -1 && !(t !== void 0 && t.isCancellationRequested);) a = await new Promise(c => {
      (0, Ds.RAL)().timer.setImmediate(() => {
        t !== void 0 && t.isCancellationRequested ? c(-1) : c(o(a));
      });
    });
    return i;
  }
  async function lS(n, e, t, r) {
    if (n.length === 0) return;
    let i = new ws(r?.yieldAfter);
    function s(a) {
      i.start();
      for (let c = a; c < n.length; c++) if (e(n[c]), i.shouldYield()) return r?.yieldCallback && r.yieldCallback(), c + 1;
      return -1;
    }
    let o = s(0);
    for (; o !== -1 && !(t !== void 0 && t.isCancellationRequested);) o = await new Promise(a => {
      (0, Ds.RAL)().timer.setImmediate(() => {
        t !== void 0 && t.isCancellationRequested ? a(-1) : a(s(o));
      });
    });
  }
});
var Yl = E(tr => {
  "use strict";

  var dS = tr && tr.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    fS = tr && tr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    hS = tr && tr.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && dS(t, e, r[i]);
        return fS(t, e), t;
      };
    })();
  Object.defineProperty(tr, "__esModule", {
    value: !0
  });
  var pS = hS(require("vscode")),
    Ql = class extends pS.CompletionItem {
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
  tr.default = Ql;
});
var ed = E(nr => {
  "use strict";

  var gS = nr && nr.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    mS = nr && nr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    yS = nr && nr.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && gS(t, e, r[i]);
        return mS(t, e), t;
      };
    })();
  Object.defineProperty(nr, "__esModule", {
    value: !0
  });
  var _S = yS(require("vscode")),
    Zl = class extends _S.CodeLens {
      data;
      constructor(e) {
        super(e);
      }
    };
  nr.default = Zl;
});
var nd = E(rr => {
  "use strict";

  var vS = rr && rr.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    bS = rr && rr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    CS = rr && rr.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && vS(t, e, r[i]);
        return bS(t, e), t;
      };
    })();
  Object.defineProperty(rr, "__esModule", {
    value: !0
  });
  var wS = CS(require("vscode")),
    td = class extends wS.DocumentLink {
      data;
      constructor(e, t) {
        super(e, t);
      }
    };
  rr.default = td;
});
var id = E(ir => {
  "use strict";

  var DS = ir && ir.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    SS = ir && ir.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    PS = ir && ir.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && DS(t, e, r[i]);
        return SS(t, e), t;
      };
    })();
  Object.defineProperty(ir, "__esModule", {
    value: !0
  });
  var RS = PS(require("vscode")),
    rd = class extends RS.CodeAction {
      data;
      constructor(e, t) {
        super(e), this.data = t;
      }
    };
  ir.default = rd;
});