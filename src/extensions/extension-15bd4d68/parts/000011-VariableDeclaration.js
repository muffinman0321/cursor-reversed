var JS = f(Ds => {
  "use strict";

  Object.defineProperty(Ds, "__esModule", {
    value: !0
  });
  Ds.NotebookDocumentSyncFeature = void 0;
  var Jt = require("vscode"),
    a0 = ys(),
    br = Re(),
    s0 = St(),
    ZS = An();
  function jS(t, e) {
    return t[e] === void 0 && (t[e] = {}), t[e];
  }
  var ki;
  (function (t) {
    let e;
    (function (n) {
      function r(u, p) {
        return {
          version: u.version,
          uri: p.asUri(u.uri)
        };
      }
      n.asVersionedNotebookDocumentIdentifier = r;
      function i(u, p, g) {
        let S = br.NotebookDocument.create(g.asUri(u.uri), u.notebookType, u.version, o(p, g));
        return Object.keys(u.metadata).length > 0 && (S.metadata = a(u.metadata)), S;
      }
      n.asNotebookDocument = i;
      function o(u, p) {
        return u.map(g => s(g, p));
      }
      n.asNotebookCells = o;
      function a(u) {
        return l(new Set(), u);
      }
      n.asMetadata = a;
      function s(u, p) {
        let g = br.NotebookCell.create(c(u.kind), p.asUri(u.document.uri));
        return Object.keys(u.metadata).length > 0 && (g.metadata = a(u.metadata)), u.executionSummary !== void 0 && ZS.number(u.executionSummary.executionOrder) && ZS.boolean(u.executionSummary.success) && (g.executionSummary = {
          executionOrder: u.executionSummary.executionOrder,
          success: u.executionSummary.success
        }), g;
      }
      n.asNotebookCell = s;
      function c(u) {
        switch (u) {
          case Jt.NotebookCellKind.Markup:
            return br.NotebookCellKind.Markup;
          case Jt.NotebookCellKind.Code:
            return br.NotebookCellKind.Code;
        }
      }
      function l(u, p) {
        if (u.has(p)) throw new Error("Can't deep copy cyclic structures.");
        if (Array.isArray(p)) {
          let g = [];
          for (let S of p) if (S !== null && typeof S == "object" || Array.isArray(S)) g.push(l(u, S));else {
            if (S instanceof RegExp) throw new Error("Can't transfer regular expressions to the server");
            g.push(S);
          }
          return g;
        } else {
          let g = Object.keys(p),
            S = Object.create(null);
          for (let T of g) {
            let N = p[T];
            if (N !== null && typeof N == "object" || Array.isArray(N)) S[T] = l(u, N);else {
              if (N instanceof RegExp) throw new Error("Can't transfer regular expressions to the server");
              S[T] = N;
            }
          }
          return S;
        }
      }
      function d(u, p) {
        let g = p.asChangeTextDocumentParams(u, u.document.uri, u.document.version);
        return {
          document: g.textDocument,
          changes: g.contentChanges
        };
      }
      n.asTextContentChange = d;
      function _(u, p) {
        let g = Object.create(null);
        if (u.metadata && (g.metadata = t.c2p.asMetadata(u.metadata)), u.cells !== void 0) {
          let S = Object.create(null),
            T = u.cells;
          T.structure && (S.structure = {
            array: {
              start: T.structure.array.start,
              deleteCount: T.structure.array.deleteCount,
              cells: T.structure.array.cells !== void 0 ? T.structure.array.cells.map(N => t.c2p.asNotebookCell(N, p)) : void 0
            },
            didOpen: T.structure.didOpen !== void 0 ? T.structure.didOpen.map(N => p.asOpenTextDocumentParams(N.document).textDocument) : void 0,
            didClose: T.structure.didClose !== void 0 ? T.structure.didClose.map(N => p.asCloseTextDocumentParams(N.document).textDocument) : void 0
          }), T.data !== void 0 && (S.data = T.data.map(N => t.c2p.asNotebookCell(N, p))), T.textContent !== void 0 && (S.textContent = T.textContent.map(N => t.c2p.asTextContentChange(N, p))), Object.keys(S).length > 0 && (g.cells = S);
        }
        return g;
      }
      n.asNotebookDocumentChangeEvent = _;
    })(e = t.c2p || (t.c2p = {}));
  })(ki || (ki = {}));
  var fp;
  (function (t) {
    function e(s, c, l) {
      let d = s.length,
        _ = c.length,
        u = 0;
      for (; u < _ && u < d && n(s[u], c[u], l);) u++;
      if (u < _ && u < d) {
        let p = d - 1,
          g = _ - 1;
        for (; p >= 0 && g >= 0 && n(s[p], c[g], l);) p--, g--;
        let S = p + 1 - u,
          T = u === g + 1 ? void 0 : c.slice(u, g + 1);
        return T !== void 0 ? {
          start: u,
          deleteCount: S,
          cells: T
        } : {
          start: u,
          deleteCount: S
        };
      } else return u < _ ? {
        start: u,
        deleteCount: 0,
        cells: c.slice(u)
      } : u < d ? {
        start: u,
        deleteCount: d - u
      } : void 0;
    }
    t.computeDiff = e;
    function n(s, c, l = !0) {
      return s.kind !== c.kind || s.document.uri.toString() !== c.document.uri.toString() || s.document.languageId !== c.document.languageId || !r(s.executionSummary, c.executionSummary) ? !1 : !l || l && o(s.metadata, c.metadata);
    }
    function r(s, c) {
      return s === c ? !0 : s === void 0 || c === void 0 ? !1 : s.executionOrder === c.executionOrder && s.success === c.success && i(s.timing, c.timing);
    }
    function i(s, c) {
      return s === c ? !0 : s === void 0 || c === void 0 ? !1 : s.startTime === c.startTime && s.endTime === c.endTime;
    }
    function o(s, c) {
      if (s === c) return !0;
      if (s == null || c === null || c === void 0 || typeof s != typeof c || typeof s != "object") return !1;
      let l = Array.isArray(s),
        d = Array.isArray(c);
      if (l !== d) return !1;
      if (l && d) {
        if (s.length !== c.length) return !1;
        for (let _ = 0; _ < s.length; _++) if (!o(s[_], c[_])) return !1;
      }
      if (a(s) && a(c)) {
        let _ = Object.keys(s),
          u = Object.keys(c);
        if (_.length !== u.length || (_.sort(), u.sort(), !o(_, u))) return !1;
        for (let p = 0; p < _.length; p++) {
          let g = _[p];
          if (!o(s[g], c[g])) return !1;
        }
        return !0;
      }
      return !1;
    }
    function a(s) {
      return s !== null && typeof s == "object";
    }
    t.isObjectLiteral = a;
  })(fp || (fp = {}));
  var Ep;
  (function (t) {
    function e(n, r) {
      if (typeof n == "string") return n === "*" || r.notebookType === n;
      if (n.notebookType !== void 0 && n.notebookType !== "*" && r.notebookType !== n.notebookType) return !1;
      let i = r.uri;
      if (n.scheme !== void 0 && n.scheme !== "*" && i.scheme !== n.scheme) return !1;
      if (n.pattern !== void 0) {
        let o = new a0.Minimatch(n.pattern, {
          noext: !0
        });
        if (!o.makeRe() || !o.match(i.fsPath)) return !1;
      }
      return !0;
    }
    t.matchNotebook = e;
  })(Ep || (Ep = {}));
  var Ns;
  (function (t) {
    function e(r) {
      let i = r.notebookSelector,
        o = [];
      for (let a of i) {
        let s = (typeof a.notebook == "string" ? a.notebook : a.notebook?.notebookType) ?? "*",
          c = typeof a.notebook == "string" ? void 0 : a.notebook?.scheme,
          l = typeof a.notebook == "string" ? void 0 : a.notebook?.pattern;
        if (a.cells !== void 0) for (let d of a.cells) o.push(n(s, c, l, d.language));else o.push(n(s, c, l, void 0));
      }
      return o;
    }
    t.asDocumentSelector = e;
    function n(r, i, o, a) {
      return i === void 0 && o === void 0 ? {
        notebook: r,
        language: a
      } : {
        notebook: {
          notebookType: r,
          scheme: i,
          pattern: o
        },
        language: a
      };
    }
  })(Ns || (Ns = {}));
  var Is;
  (function (t) {
    function e(n) {
      return {
        cells: n,
        uris: new Set(n.map(r => r.document.uri.toString()))
      };
    }
    t.create = e;
  })(Is || (Is = {}));
  var Fi = class {
      constructor(e, n) {
        this.client = e, this.options = n, this.notebookSyncInfo = new Map(), this.notebookDidOpen = new Set(), this.disposables = [], this.selector = e.protocol2CodeConverter.asDocumentSelector(Ns.asDocumentSelector(n)), Jt.workspace.onDidOpenNotebookDocument(r => {
          this.notebookDidOpen.add(r.uri.toString()), this.didOpen(r);
        }, void 0, this.disposables);
        for (let r of Jt.workspace.notebookDocuments) this.notebookDidOpen.add(r.uri.toString()), this.didOpen(r);
        Jt.workspace.onDidChangeNotebookDocument(r => this.didChangeNotebookDocument(r), void 0, this.disposables), this.options.save === !0 && Jt.workspace.onDidSaveNotebookDocument(r => this.didSave(r), void 0, this.disposables), Jt.workspace.onDidCloseNotebookDocument(r => {
          this.didClose(r), this.notebookDidOpen.delete(r.uri.toString());
        }, void 0, this.disposables);
      }
      getState() {
        for (let e of Jt.workspace.notebookDocuments) if (this.getMatchingCells(e) !== void 0) return {
          kind: "document",
          id: "$internal",
          registrations: !0,
          matches: !0
        };
        return {
          kind: "document",
          id: "$internal",
          registrations: !0,
          matches: !1
        };
      }
      get mode() {
        return "notebook";
      }
      handles(e) {
        return Jt.languages.match(this.selector, e) > 0;
      }
      didOpenNotebookCellTextDocument(e, n) {
        if (Jt.languages.match(this.selector, n.document) === 0 || !this.notebookDidOpen.has(e.uri.toString())) return;
        let r = this.notebookSyncInfo.get(e.uri.toString()),
          i = this.cellMatches(e, n);
        if (r !== void 0) {
          let o = r.uris.has(n.document.uri.toString());
          if (i && o || !i && !o) return;
          if (i) {
            let a = this.getMatchingCells(e);
            if (a !== void 0) {
              let s = this.asNotebookDocumentChangeEvent(e, void 0, r, a);
              s !== void 0 && this.doSendChange(s, a).catch(() => {});
            }
          }
        } else i && this.doSendOpen(e, [n]).catch(() => {});
      }
      didChangeNotebookCellTextDocument(e, n) {
        Jt.languages.match(this.selector, n.document) !== 0 && this.doSendChange({
          notebook: e,
          cells: {
            textContent: [n]
          }
        }, void 0).catch(() => {});
      }
      didCloseNotebookCellTextDocument(e, n) {
        let r = this.notebookSyncInfo.get(e.uri.toString());
        if (r === void 0) return;
        let i = n.document.uri,
          o = r.cells.findIndex(a => a.document.uri.toString() === i.toString());
        if (o !== -1) if (o === 0 && r.cells.length === 1) this.doSendClose(e, r.cells).catch(() => {});else {
          let a = r.cells.slice(),
            s = a.splice(o, 1);
          this.doSendChange({
            notebook: e,
            cells: {
              structure: {
                array: {
                  start: o,
                  deleteCount: 1
                },
                didClose: s
              }
            }
          }, a).catch(() => {});
        }
      }
      dispose() {
        for (let e of this.disposables) e.dispose();
      }
      didOpen(e, n = this.getMatchingCells(e), r = this.notebookSyncInfo.get(e.uri.toString())) {
        if (r !== void 0) {
          if (n !== void 0) {
            let i = this.asNotebookDocumentChangeEvent(e, void 0, r, n);
            i !== void 0 && this.doSendChange(i, n).catch(() => {});
          } else this.doSendClose(e, []).catch(() => {});
        } else {
          if (n === void 0) return;
          this.doSendOpen(e, n).catch(() => {});
        }
      }
      didChangeNotebookDocument(e) {
        let n = e.notebook,
          r = this.notebookSyncInfo.get(n.uri.toString());
        if (r === void 0) {
          if (e.contentChanges.length === 0) return;
          let i = this.getMatchingCells(n);
          if (i === void 0) return;
          this.didOpen(n, i, r);
        } else {
          let i = this.getMatchingCells(n);
          if (i === void 0) {
            this.didClose(n, r);
            return;
          }
          let o = this.asNotebookDocumentChangeEvent(e.notebook, e, r, i);
          o !== void 0 && this.doSendChange(o, i).catch(() => {});
        }
      }
      didSave(e) {
        this.notebookSyncInfo.get(e.uri.toString()) !== void 0 && this.doSendSave(e).catch(() => {});
      }
      didClose(e, n = this.notebookSyncInfo.get(e.uri.toString())) {
        if (n === void 0) return;
        let r = e.getCells().filter(i => n.uris.has(i.document.uri.toString()));
        this.doSendClose(e, r).catch(() => {});
      }
      async sendDidOpenNotebookDocument(e) {
        let n = this.getMatchingCells(e);
        if (n !== void 0) return this.doSendOpen(e, n);
      }
      async doSendOpen(e, n) {
        let r = async (o, a) => {
            let s = ki.c2p.asNotebookDocument(o, a, this.client.code2ProtocolConverter),
              c = a.map(l => this.client.code2ProtocolConverter.asTextDocumentItem(l.document));
            try {
              await this.client.sendNotification(br.DidOpenNotebookDocumentNotification.type, {
                notebookDocument: s,
                cellTextDocuments: c
              });
            } catch (l) {
              throw this.client.error("Sending DidOpenNotebookDocumentNotification failed", l), l;
            }
          },
          i = this.client.middleware?.notebooks;
        return this.notebookSyncInfo.set(e.uri.toString(), Is.create(n)), i?.didOpen !== void 0 ? i.didOpen(e, n, r) : r(e, n);
      }
      async sendDidChangeNotebookDocument(e) {
        return this.doSendChange(e, void 0);
      }
      async doSendChange(e, n = this.getMatchingCells(e.notebook)) {
        let r = async o => {
            try {
              await this.client.sendNotification(br.DidChangeNotebookDocumentNotification.type, {
                notebookDocument: ki.c2p.asVersionedNotebookDocumentIdentifier(o.notebook, this.client.code2ProtocolConverter),
                change: ki.c2p.asNotebookDocumentChangeEvent(o, this.client.code2ProtocolConverter)
              });
            } catch (a) {
              throw this.client.error("Sending DidChangeNotebookDocumentNotification failed", a), a;
            }
          },
          i = this.client.middleware?.notebooks;
        return e.cells?.structure !== void 0 && this.notebookSyncInfo.set(e.notebook.uri.toString(), Is.create(n ?? [])), i?.didChange !== void 0 ? i?.didChange(e, r) : r(e);
      }
      async sendDidSaveNotebookDocument(e) {
        return this.doSendSave(e);
      }
      async doSendSave(e) {
        let n = async i => {
            try {
              await this.client.sendNotification(br.DidSaveNotebookDocumentNotification.type, {
                notebookDocument: {
                  uri: this.client.code2ProtocolConverter.asUri(i.uri)
                }
              });
            } catch (o) {
              throw this.client.error("Sending DidSaveNotebookDocumentNotification failed", o), o;
            }
          },
          r = this.client.middleware?.notebooks;
        return r?.didSave !== void 0 ? r.didSave(e, n) : n(e);
      }
      async sendDidCloseNotebookDocument(e) {
        return this.doSendClose(e, this.getMatchingCells(e) ?? []);
      }
      async doSendClose(e, n) {
        let r = async (o, a) => {
            try {
              await this.client.sendNotification(br.DidCloseNotebookDocumentNotification.type, {
                notebookDocument: {
                  uri: this.client.code2ProtocolConverter.asUri(o.uri)
                },
                cellTextDocuments: a.map(s => this.client.code2ProtocolConverter.asTextDocumentIdentifier(s.document))
              });
            } catch (s) {
              throw this.client.error("Sending DidCloseNotebookDocumentNotification failed", s), s;
            }
          },
          i = this.client.middleware?.notebooks;
        return this.notebookSyncInfo.delete(e.uri.toString()), i?.didClose !== void 0 ? i.didClose(e, n, r) : r(e, n);
      }
      asNotebookDocumentChangeEvent(e, n, r, i) {
        if (n !== void 0 && n.notebook !== e) throw new Error("Notebook must be identical");
        let o = {
          notebook: e
        };
        n?.metadata !== void 0 && (o.metadata = ki.c2p.asMetadata(n.metadata));
        let a;
        if (n?.cellChanges !== void 0 && n.cellChanges.length > 0) {
          let s = [];
          a = new Set(i.map(c => c.document.uri.toString()));
          for (let c of n.cellChanges) a.has(c.cell.document.uri.toString()) && (c.executionSummary !== void 0 || c.metadata !== void 0) && s.push(c.cell);
          s.length > 0 && (o.cells = o.cells ?? {}, o.cells.data = s);
        }
        if ((n?.contentChanges !== void 0 && n.contentChanges.length > 0 || n === void 0) && r !== void 0 && i !== void 0) {
          let s = r.cells,
            c = i,
            l = fp.computeDiff(s, c, !1),
            d,
            _;
          if (l !== void 0) {
            d = l.cells === void 0 ? new Map() : new Map(l.cells.map(g => [g.document.uri.toString(), g])), _ = l.deleteCount === 0 ? new Map() : new Map(s.slice(l.start, l.start + l.deleteCount).map(g => [g.document.uri.toString(), g]));
            for (let g of Array.from(_.keys())) d.has(g) && (_.delete(g), d.delete(g));
            o.cells = o.cells ?? {};
            let u = [],
              p = [];
            if (d.size > 0 || _.size > 0) {
              for (let g of d.values()) u.push(g);
              for (let g of _.values()) p.push(g);
            }
            o.cells.structure = {
              array: l,
              didOpen: u,
              didClose: p
            };
          }
        }
        return Object.keys(o).length > 1 ? o : void 0;
      }
      getMatchingCells(e, n = e.getCells()) {
        if (this.options.notebookSelector !== void 0) {
          for (let r of this.options.notebookSelector) if (r.notebook === void 0 || Ep.matchNotebook(r.notebook, e)) {
            let i = this.filterCells(e, n, r.cells);
            return i.length === 0 ? void 0 : i;
          }
        }
      }
      cellMatches(e, n) {
        let r = this.getMatchingCells(e, [n]);
        return r !== void 0 && r[0] === n;
      }
      filterCells(e, n, r) {
        let i = r !== void 0 ? n.filter(o => {
          let a = o.document.languageId;
          return r.some(s => s.language === "*" || a === s.language);
        }) : n;
        return typeof this.client.clientOptions.notebookDocumentOptions?.filterCells == "function" ? this.client.clientOptions.notebookDocumentOptions.filterCells(e, i) : i;
      }
    },
    As = class t {
      constructor(e) {
        this.client = e, this.registrations = new Map(), this.registrationType = br.NotebookDocumentSyncRegistrationType.type, Jt.workspace.onDidOpenTextDocument(n => {
          if (n.uri.scheme !== t.CellScheme) return;
          let [r, i] = this.findNotebookDocumentAndCell(n);
          if (!(r === void 0 || i === void 0)) for (let o of this.registrations.values()) o instanceof Fi && o.didOpenNotebookCellTextDocument(r, i);
        }), Jt.workspace.onDidChangeTextDocument(n => {
          if (n.contentChanges.length === 0) return;
          let r = n.document;
          if (r.uri.scheme !== t.CellScheme) return;
          let [i] = this.findNotebookDocumentAndCell(r);
          if (i !== void 0) for (let o of this.registrations.values()) o instanceof Fi && o.didChangeNotebookCellTextDocument(i, n);
        }), Jt.workspace.onDidCloseTextDocument(n => {
          if (n.uri.scheme !== t.CellScheme) return;
          let [r, i] = this.findNotebookDocumentAndCell(n);
          if (!(r === void 0 || i === void 0)) for (let o of this.registrations.values()) o instanceof Fi && o.didCloseNotebookCellTextDocument(r, i);
        });
      }
      getState() {
        if (this.registrations.size === 0) return {
          kind: "document",
          id: this.registrationType.method,
          registrations: !1,
          matches: !1
        };
        for (let e of this.registrations.values()) {
          let n = e.getState();
          if (n.kind === "document" && n.registrations === !0 && n.matches === !0) return {
            kind: "document",
            id: this.registrationType.method,
            registrations: !0,
            matches: !0
          };
        }
        return {
          kind: "document",
          id: this.registrationType.method,
          registrations: !0,
          matches: !1
        };
      }
      fillClientCapabilities(e) {
        let n = jS(jS(e, "notebookDocument"), "synchronization");
        n.dynamicRegistration = !0, n.executionSummarySupport = !0;
      }
      preInitialize(e) {
        let n = e.notebookDocumentSync;
        n !== void 0 && (this.dedicatedChannel = this.client.protocol2CodeConverter.asDocumentSelector(Ns.asDocumentSelector(n)));
      }
      initialize(e) {
        let n = e.notebookDocumentSync;
        if (n === void 0) return;
        let r = n.id ?? s0.generateUuid();
        this.register({
          id: r,
          registerOptions: n
        });
      }
      register(e) {
        let n = new Fi(this.client, e.registerOptions);
        this.registrations.set(e.id, n);
      }
      unregister(e) {
        let n = this.registrations.get(e);
        n && n.dispose();
      }
      dispose() {
        for (let e of this.registrations.values()) e.dispose();
        this.registrations.clear();
      }
      handles(e) {
        if (e.uri.scheme !== t.CellScheme) return !1;
        if (this.dedicatedChannel !== void 0 && Jt.languages.match(this.dedicatedChannel, e) > 0) return !0;
        for (let n of this.registrations.values()) if (n.handles(e)) return !0;
        return !1;
      }
      getProvider(e) {
        for (let n of this.registrations.values()) if (n.handles(e.document)) return n;
      }
      findNotebookDocumentAndCell(e) {
        let n = e.uri.toString();
        for (let r of Jt.workspace.notebookDocuments) for (let i of r.getCells()) if (i.document.uri.toString() === n) return [r, i];
        return [void 0, void 0];
      }
    };
  Ds.NotebookDocumentSyncFeature = As;
  As.CellScheme = "vscode-notebook-cell";
});
var th = f(Lr => {
  "use strict";

  Object.defineProperty(Lr, "__esModule", {
    value: !0
  });
  Lr.SyncConfigurationFeature = Lr.toJSONObject = Lr.ConfigurationFeature = void 0;
  var Ui = require("vscode"),
    Ko = Re(),
    c0 = An(),
    l0 = St(),
    eh = qe(),
    Sp = class {
      constructor(e) {
        this._client = e;
      }
      getState() {
        return {
          kind: "static"
        };
      }
      fillClientCapabilities(e) {
        e.workspace = e.workspace || {}, e.workspace.configuration = !0;
      }
      initialize() {
        let e = this._client;
        e.onRequest(Ko.ConfigurationRequest.type, (n, r) => {
          let i = a => {
              let s = [];
              for (let c of a.items) {
                let l = c.scopeUri !== void 0 && c.scopeUri !== null ? this._client.protocol2CodeConverter.asUri(c.scopeUri) : void 0;
                s.push(this.getConfiguration(l, c.section !== null ? c.section : void 0));
              }
              return s;
            },
            o = e.middleware.workspace;
          return o && o.configuration ? o.configuration(n, r, i) : i(n, r);
        });
      }
      getConfiguration(e, n) {
        let r = null;
        if (n) {
          let i = n.lastIndexOf(".");
          if (i === -1) r = ei(Ui.workspace.getConfiguration(void 0, e).get(n));else {
            let o = Ui.workspace.getConfiguration(n.substr(0, i), e);
            o && (r = ei(o.get(n.substr(i + 1))));
          }
        } else {
          let i = Ui.workspace.getConfiguration(void 0, e);
          r = {};
          for (let o of Object.keys(i)) i.has(o) && (r[o] = ei(i.get(o)));
        }
        return r === void 0 && (r = null), r;
      }
      dispose() {}
    };
  Lr.ConfigurationFeature = Sp;
  function ei(t) {
    if (t) {
      if (Array.isArray(t)) return t.map(ei);
      if (typeof t == "object") {
        let e = Object.create(null);
        for (let n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = ei(t[n]));
        return e;
      }
    }
    return t;
  }
  Lr.toJSONObject = ei;
  var hp = class {
    constructor(e) {
      this._client = e, this.isDisposed = !1, this._listeners = new Map();
    }
    getState() {
      return {
        kind: "workspace",
        id: this.registrationType.method,
        registrations: this._listeners.size > 0
      };
    }
    get registrationType() {
      return Ko.DidChangeConfigurationNotification.type;
    }
    fillClientCapabilities(e) {
      (0, eh.ensure)((0, eh.ensure)(e, "workspace"), "didChangeConfiguration").dynamicRegistration = !0;
    }
    initialize() {
      let e = this._client.clientOptions.synchronize?.configurationSection;
      e !== void 0 && this.register({
        id: l0.generateUuid(),
        registerOptions: {
          section: e
        }
      });
    }
    register(e) {
      let n = Ui.workspace.onDidChangeConfiguration(r => {
        this.onDidChangeConfiguration(e.registerOptions.section, r);
      });
      this._listeners.set(e.id, n), e.registerOptions.section !== void 0 && this.onDidChangeConfiguration(e.registerOptions.section, void 0);
    }
    unregister(e) {
      let n = this._listeners.get(e);
      n && (this._listeners.delete(e), n.dispose());
    }
    dispose() {
      for (let e of this._listeners.values()) e.dispose();
      this._listeners.clear(), this.isDisposed = !0;
    }
    onDidChangeConfiguration(e, n) {
      if (this.isDisposed) return;
      let r;
      if (c0.string(e) ? r = [e] : r = e, r !== void 0 && n !== void 0 && !r.some(s => n.affectsConfiguration(s))) return;
      let i = async a => a === void 0 ? this._client.sendNotification(Ko.DidChangeConfigurationNotification.type, {
          settings: null
        }) : this._client.sendNotification(Ko.DidChangeConfigurationNotification.type, {
          settings: this.extractSettingsInformation(a)
        }),
        o = this._client.middleware.workspace?.didChangeConfiguration;
      (o ? o(r, i) : i(r)).catch(a => {
        this._client.error(`Sending notification ${Ko.DidChangeConfigurationNotification.type.method} failed`, a);
      });
    }
    extractSettingsInformation(e) {
      function n(o, a) {
        let s = o;
        for (let c = 0; c < a.length - 1; c++) {
          let l = s[a[c]];
          l || (l = Object.create(null), s[a[c]] = l), s = l;
        }
        return s;
      }
      let r = this._client.clientOptions.workspaceFolder ? this._client.clientOptions.workspaceFolder.uri : void 0,
        i = Object.create(null);
      for (let o = 0; o < e.length; o++) {
        let a = e[o],
          s = a.indexOf("."),
          c = null;
        if (s >= 0 ? c = Ui.workspace.getConfiguration(a.substr(0, s), r).get(a.substr(s + 1)) : c = Ui.workspace.getConfiguration(void 0, r).get(a), c) {
          let l = e[o].split(".");
          n(i, l)[l[l.length - 1]] = ei(c);
        }
      }
      return i;
    }
  };
  Lr.SyncConfigurationFeature = hp;
});