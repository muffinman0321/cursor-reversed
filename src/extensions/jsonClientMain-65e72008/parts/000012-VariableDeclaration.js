var p_ = I(Sn => {
  "use strict";

  var DP = Sn && Sn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    PP = Sn && Sn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    ia = Sn && Sn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && DP(t, e, r[i]);
        return PP(t, e), t;
      };
    })();
  Object.defineProperty(Sn, "__esModule", {
    value: !0
  });
  Sn.NotebookDocumentSyncFeature = void 0;
  var $e = ia(require("vscode")),
    cr = ia(ae()),
    RP = ia(Fe()),
    f_ = ia(Yt()),
    TP = Vl();
  function h_(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  var Ni;
  (function (n) {
    let e;
    (function (t) {
      function r(p, m) {
        return {
          version: p.version,
          uri: m.asUri(p.uri)
        };
      }
      t.asVersionedNotebookDocumentIdentifier = r;
      function i(p, m, g) {
        let y = cr.NotebookDocument.create(g.asUri(p.uri), p.notebookType, p.version, s(m, g));
        return Object.keys(p.metadata).length > 0 && (y.metadata = o(p.metadata)), y;
      }
      t.asNotebookDocument = i;
      function s(p, m) {
        return p.map(g => a(g, m));
      }
      t.asNotebookCells = s;
      function o(p) {
        return l(new Set(), p);
      }
      t.asMetadata = o;
      function a(p, m) {
        let g = cr.NotebookCell.create(c(p.kind), m.asUri(p.document.uri));
        return Object.keys(p.metadata).length > 0 && (g.metadata = o(p.metadata)), p.executionSummary !== void 0 && f_.number(p.executionSummary.executionOrder) && f_.boolean(p.executionSummary.success) && (g.executionSummary = {
          executionOrder: p.executionSummary.executionOrder,
          success: p.executionSummary.success
        }), g;
      }
      t.asNotebookCell = a;
      function c(p) {
        switch (p) {
          case $e.NotebookCellKind.Markup:
            return cr.NotebookCellKind.Markup;
          case $e.NotebookCellKind.Code:
            return cr.NotebookCellKind.Code;
        }
      }
      function l(p, m) {
        if (p.has(m)) throw new Error("Can't deep copy cyclic structures.");
        if (Array.isArray(m)) {
          let g = [];
          for (let y of m) if (y !== null && typeof y == "object" || Array.isArray(y)) g.push(l(p, y));else {
            if (y instanceof RegExp) throw new Error("Can't transfer regular expressions to the server");
            g.push(y);
          }
          return g;
        } else {
          let g = Object.keys(m),
            y = Object.create(null);
          for (let R of g) {
            let T = m[R];
            if (T !== null && typeof T == "object" || Array.isArray(T)) y[R] = l(p, T);else {
              if (T instanceof RegExp) throw new Error("Can't transfer regular expressions to the server");
              y[R] = T;
            }
          }
          return y;
        }
      }
      function d(p, m) {
        let g = m.asChangeTextDocumentParams(p, p.document.uri, p.document.version);
        return {
          document: g.textDocument,
          changes: g.contentChanges
        };
      }
      t.asTextContentChange = d;
      function h(p, m) {
        let g = Object.create(null);
        if (p.metadata && (g.metadata = n.c2p.asMetadata(p.metadata)), p.cells !== void 0) {
          let y = Object.create(null),
            R = p.cells;
          R.structure && (y.structure = {
            array: {
              start: R.structure.array.start,
              deleteCount: R.structure.array.deleteCount,
              cells: R.structure.array.cells !== void 0 ? R.structure.array.cells.map(T => n.c2p.asNotebookCell(T, m)) : void 0
            },
            didOpen: R.structure.didOpen !== void 0 ? R.structure.didOpen.map(T => m.asOpenTextDocumentParams(T.document).textDocument) : void 0,
            didClose: R.structure.didClose !== void 0 ? R.structure.didClose.map(T => m.asCloseTextDocumentParams(T.document).textDocument) : void 0
          }), R.data !== void 0 && (y.data = R.data.map(T => n.c2p.asNotebookCell(T, m))), R.textContent !== void 0 && (y.textContent = R.textContent.map(T => n.c2p.asTextContentChange(T, m))), Object.keys(y).length > 0 && (g.cells = y);
        }
        return g;
      }
      t.asNotebookDocumentChangeEvent = h;
    })(e = n.c2p || (n.c2p = {}));
  })(Ni || (Ni = {}));
  var Rd;
  (function (n) {
    function e(a, c, l) {
      let d = a.length,
        h = c.length,
        p = 0;
      for (; p < h && p < d && t(a[p], c[p], l);) p++;
      if (p < h && p < d) {
        let m = d - 1,
          g = h - 1;
        for (; m >= 0 && g >= 0 && t(a[m], c[g], l);) m--, g--;
        let y = m + 1 - p,
          R = p === g + 1 ? void 0 : c.slice(p, g + 1);
        return R !== void 0 ? {
          start: p,
          deleteCount: y,
          cells: R
        } : {
          start: p,
          deleteCount: y
        };
      } else return p < h ? {
        start: p,
        deleteCount: 0,
        cells: c.slice(p)
      } : p < d ? {
        start: p,
        deleteCount: d - p
      } : void 0;
    }
    n.computeDiff = e;
    function t(a, c, l = !0) {
      return a.kind !== c.kind || a.document.uri.toString() !== c.document.uri.toString() || a.document.languageId !== c.document.languageId || !r(a.executionSummary, c.executionSummary) ? !1 : !l || l && s(a.metadata, c.metadata);
    }
    function r(a, c) {
      return a === c ? !0 : a === void 0 || c === void 0 ? !1 : a.executionOrder === c.executionOrder && a.success === c.success && i(a.timing, c.timing);
    }
    function i(a, c) {
      return a === c ? !0 : a === void 0 || c === void 0 ? !1 : a.startTime === c.startTime && a.endTime === c.endTime;
    }
    function s(a, c) {
      if (a === c) return !0;
      if (a == null || c === null || c === void 0 || typeof a != typeof c || typeof a != "object") return !1;
      let l = Array.isArray(a),
        d = Array.isArray(c);
      if (l !== d) return !1;
      if (l && d) {
        if (a.length !== c.length) return !1;
        for (let h = 0; h < a.length; h++) if (!s(a[h], c[h])) return !1;
      }
      if (o(a) && o(c)) {
        let h = Object.keys(a),
          p = Object.keys(c);
        if (h.length !== p.length || (h.sort(), p.sort(), !s(h, p))) return !1;
        for (let m = 0; m < h.length; m++) {
          let g = h[m];
          if (!s(a[g], c[g])) return !1;
        }
        return !0;
      }
      return !1;
    }
    function o(a) {
      return a !== null && typeof a == "object";
    }
    n.isObjectLiteral = o;
  })(Rd || (Rd = {}));
  var ta;
  (function (n) {
    function e(t, r) {
      if (typeof t == "string") return t === "*" || r.notebookType === t;
      if (t.notebookType !== void 0 && t.notebookType !== "*" && r.notebookType !== t.notebookType) return !1;
      let i = r.uri;
      return !(t.scheme !== void 0 && t.scheme !== "*" && i.scheme !== t.scheme || t.pattern !== void 0 && !(0, TP.matchGlobPattern)(t.pattern, i));
    }
    n.matchNotebook = e;
  })(ta || (ta = {}));
  var na;
  (function (n) {
    function e(r) {
      let i = r.notebookSelector,
        s = [];
      for (let o of i) {
        let a = (typeof o.notebook == "string" ? o.notebook : o.notebook?.notebookType) ?? "*",
          c = typeof o.notebook == "string" ? void 0 : o.notebook?.scheme,
          l = typeof o.notebook == "string" ? void 0 : o.notebook?.pattern;
        if (o.cells !== void 0) for (let d of o.cells) s.push(t(a, c, l, d.language));else s.push(t(a, c, l, void 0));
      }
      return s;
    }
    n.asDocumentSelector = e;
    function t(r, i, s, o) {
      return i === void 0 && s === void 0 ? {
        notebook: r,
        language: o
      } : {
        notebook: {
          notebookType: r,
          scheme: i,
          pattern: s
        },
        language: o
      };
    }
  })(na || (na = {}));
  var ra;
  (function (n) {
    function e(t) {
      return {
        cells: t,
        uris: new Set(t.map(r => r.document.uri.toString()))
      };
    }
    n.create = e;
  })(ra || (ra = {}));
  var Fi = class {
      client;
      options;
      notebookSyncInfo;
      notebookDidOpen;
      disposables;
      selector;
      onChangeNotificationSent;
      onOpenNotificationSent;
      onCloseNotificationSent;
      onSaveNotificationSent;
      constructor(e, t, r, i, s, o) {
        this.client = e, this.options = t, this.notebookSyncInfo = new Map(), this.notebookDidOpen = new Set(), this.disposables = [], this.selector = e.protocol2CodeConverter.asDocumentSelector(na.asDocumentSelector(t)), this.onChangeNotificationSent = r, this.onOpenNotificationSent = i, this.onCloseNotificationSent = s, this.onSaveNotificationSent = o, $e.workspace.onDidOpenNotebookDocument(a => {
          this.notebookDidOpen.add(a.uri.toString()), this.didOpen(a);
        }, void 0, this.disposables);
        for (let a of $e.workspace.notebookDocuments) this.notebookDidOpen.add(a.uri.toString()), this.didOpen(a);
        $e.workspace.onDidChangeNotebookDocument(a => this.didChangeNotebookDocument(a), void 0, this.disposables), this.options.save === !0 && $e.workspace.onDidSaveNotebookDocument(a => this.didSave(a), void 0, this.disposables), $e.workspace.onDidCloseNotebookDocument(a => {
          this.didClose(a), this.notebookDidOpen.delete(a.uri.toString());
        }, void 0, this.disposables);
      }
      getState() {
        for (let e of $e.workspace.notebookDocuments) if (this.getMatchingCellsConsideringSyncInfo(e) !== void 0) return {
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
        if ($e.languages.match(this.selector, e) > 0) return !0;
        let t = e.uri.toString();
        for (let r of this.notebookSyncInfo.values()) if (r.uris.has(t)) return !0;
        return !1;
      }
      didOpenNotebookCellTextDocument(e, t) {
        if ($e.languages.match(this.selector, t.document) === 0 || !this.notebookDidOpen.has(e.uri.toString())) return;
        let r = this.getSyncInfo(e),
          i = this.cellMatches(e, t);
        if (r !== void 0) {
          let s = r.uris.has(t.document.uri.toString());
          if (i && s || !i && !s) return;
          if (i) {
            let o = this.mergeCells(e, r, [t]);
            if (o !== void 0) {
              let a = this.asNotebookDocumentChangeEvent(e, void 0, r, o);
              a !== void 0 && this.doSendChange(a, o).catch(() => {});
            }
          }
        } else i && this.doSendOpen(e, [t]).catch(() => {});
      }
      didChangeNotebookCellTextDocument(e, t, r) {
        if ($e.languages.match(this.selector, r.document) === 0) return;
        let i = this.getSyncInfo(e);
        i === void 0 || !i.uris.has(t.document.uri.toString()) || this.doSendChange({
          notebook: e,
          cells: {
            textContent: [r]
          }
        }, i.cells).catch(() => {});
      }
      didCloseNotebookCellTextDocument(e, t) {
        let r = this.getSyncInfo(e);
        if (r === void 0) return;
        let i = t.document.uri,
          s = r.cells.findIndex(o => o.document.uri.toString() === i.toString());
        if (s !== -1) if (s === 0 && r.cells.length === 1) this.doSendClose(e, r.cells).catch(() => {});else {
          let o = r.cells.slice(),
            a = o.splice(s, 1);
          this.doSendChange({
            notebook: e,
            cells: {
              structure: {
                array: {
                  start: s,
                  deleteCount: 1
                },
                didClose: a
              }
            }
          }, o).catch(() => {});
        }
      }
      dispose() {
        for (let e of this.disposables) e.dispose();
      }
      didOpen(e, t, r = this.getSyncInfo(e)) {
        if (r !== void 0) {
          if (t === void 0 && (t = r.cells.slice()), t !== void 0) {
            let i = this.asNotebookDocumentChangeEvent(e, void 0, r, t);
            i !== void 0 && this.doSendChange(i, t).catch(() => {});
          } else this.doSendClose(e, []).catch(() => {});
        } else {
          if (t = this.getMatchingCells(e), t === void 0) return;
          this.doSendOpen(e, t).catch(() => {});
        }
      }
      didChangeNotebookDocument(e) {
        let t = e.notebook,
          r = this.getSyncInfo(t);
        if (r === void 0) {
          if (e.contentChanges.length === 0) return;
          let i = this.getMatchingCells(t);
          if (i === void 0) return;
          this.didOpen(t, i, r);
        } else {
          let i = this.getMatchingCellsFromEvent(t, r, e);
          if (i === void 0) {
            this.didClose(t, r);
            return;
          }
          let s = this.asNotebookDocumentChangeEvent(e.notebook, e, r, i);
          s !== void 0 && this.doSendChange(s, i).catch(() => {});
        }
      }
      didSave(e) {
        this.getSyncInfo(e) !== void 0 && this.doSendSave(e).catch(() => {});
      }
      didClose(e, t = this.getSyncInfo(e)) {
        if (t === void 0) return;
        let r = e.getCells().filter(i => t.uris.has(i.document.uri.toString()));
        this.doSendClose(e, r).catch(() => {});
      }
      async sendDidOpenNotebookDocument(e) {
        if (this.getSyncInfo(e) !== void 0) throw new Error(`Notebook document ${e.uri.toString()} is already open`);
        let r = this.getMatchingCells(e);
        if (r !== void 0) return this.doSendOpen(e, r);
      }
      async doSendOpen(e, t) {
        let r = async (s, o) => {
            let a = o.map(c => this.client.code2ProtocolConverter.asTextDocumentItem(c.document));
            try {
              await this.client.sendNotification(cr.DidOpenNotebookDocumentNotification.type, {
                notebookDocument: Ni.c2p.asNotebookDocument(s, o, this.client.code2ProtocolConverter),
                cellTextDocuments: a
              }), this.onOpenNotificationSent.fire(s);
            } catch (c) {
              throw this.client.error("Sending DidOpenNotebookDocumentNotification failed", c), c;
            }
          },
          i = this.client.middleware?.notebooks;
        return this.notebookSyncInfo.set(e.uri.toString(), ra.create(t)), i?.didOpen !== void 0 ? i.didOpen(e, t, r) : r(e, t);
      }
      async sendDidChangeNotebookDocument(e) {
        let t = this.getMatchingCellsFromSyncInfo(e.notebook);
        if (t === void 0) throw new Error(`Received changed event for un-synced notebook ${e.notebook.uri.toString()}`);
        return this.doSendChange(e, t);
      }
      async doSendChange(e, t) {
        let r = async s => {
            try {
              await this.client.sendNotification(cr.DidChangeNotebookDocumentNotification.type, {
                notebookDocument: Ni.c2p.asVersionedNotebookDocumentIdentifier(s.notebook, this.client.code2ProtocolConverter),
                change: Ni.c2p.asNotebookDocumentChangeEvent(s, this.client.code2ProtocolConverter)
              }), this.onChangeNotificationSent.fire(s);
            } catch (o) {
              throw this.client.error("Sending DidChangeNotebookDocumentNotification failed", o), o;
            }
          },
          i = this.client.middleware?.notebooks;
        return e.cells?.structure !== void 0 && this.notebookSyncInfo.set(e.notebook.uri.toString(), ra.create(t)), i?.didChange !== void 0 ? i?.didChange(e, r) : r(e);
      }
      async sendDidSaveNotebookDocument(e) {
        return this.doSendSave(e);
      }
      async doSendSave(e) {
        let t = async i => {
            try {
              await this.client.sendNotification(cr.DidSaveNotebookDocumentNotification.type, {
                notebookDocument: {
                  uri: this.client.code2ProtocolConverter.asUri(i.uri)
                }
              }), this.onSaveNotificationSent.fire(i);
            } catch (s) {
              throw this.client.error("Sending DidSaveNotebookDocumentNotification failed", s), s;
            }
          },
          r = this.client.middleware?.notebooks;
        return r?.didSave !== void 0 ? r.didSave(e, t) : t(e);
      }
      async sendDidCloseNotebookDocument(e) {
        let t = this.getMatchingCellsFromSyncInfo(e);
        if (t === void 0) throw new Error(`Received close event for un-synced notebook ${e.uri.toString()}`);
        return this.doSendClose(e, t);
      }
      async doSendClose(e, t) {
        let r = async (s, o) => {
            try {
              await this.client.sendNotification(cr.DidCloseNotebookDocumentNotification.type, {
                notebookDocument: {
                  uri: this.client.code2ProtocolConverter.asUri(s.uri)
                },
                cellTextDocuments: o.map(a => this.client.code2ProtocolConverter.asTextDocumentIdentifier(a.document))
              }), this.onCloseNotificationSent.fire(s);
            } catch (a) {
              throw this.client.error("Sending DidCloseNotebookDocumentNotification failed", a), a;
            }
          },
          i = this.client.middleware?.notebooks;
        return this.notebookSyncInfo.delete(e.uri.toString()), i?.didClose !== void 0 ? i.didClose(e, t, r) : r(e, t);
      }
      getSynchronizedCells(e) {
        return this.getSyncInfo(e)?.cells;
      }
      asNotebookDocumentChangeEvent(e, t, r, i) {
        if (t !== void 0 && t.notebook !== e) throw new Error("Notebook must be identical");
        let s = {
          notebook: e
        };
        t?.metadata !== void 0 && (s.metadata = Ni.c2p.asMetadata(t.metadata));
        let o;
        if (t?.cellChanges !== void 0 && t.cellChanges.length > 0) {
          let a = [];
          o = new Set(i.map(c => c.document.uri.toString()));
          for (let c of t.cellChanges) o.has(c.cell.document.uri.toString()) && (c.executionSummary !== void 0 || c.metadata !== void 0) && a.push(c.cell);
          a.length > 0 && (s.cells = s.cells ?? {}, s.cells.data = a);
        }
        if ((t?.contentChanges !== void 0 && t.contentChanges.length > 0 || t === void 0) && r !== void 0 && i !== void 0) {
          let a = r.cells,
            c = i,
            l = Rd.computeDiff(a, c, !1),
            d,
            h;
          if (l !== void 0) {
            d = l.cells === void 0 ? new Map() : new Map(l.cells.map(g => [g.document.uri.toString(), g])), h = l.deleteCount === 0 ? new Map() : new Map(a.slice(l.start, l.start + l.deleteCount).map(g => [g.document.uri.toString(), g]));
            for (let g of Array.from(h.keys())) d.has(g) && (h.delete(g), d.delete(g));
            s.cells = s.cells ?? {};
            let p = [],
              m = [];
            if (d.size > 0 || h.size > 0) {
              for (let g of d.values()) p.push(g);
              for (let g of h.values()) m.push(g);
            }
            s.cells.structure = {
              array: l,
              didOpen: p,
              didClose: m
            };
          }
        }
        return Object.keys(s).length > 1 ? s : void 0;
      }
      getMatchingCells(e, t = e.getCells()) {
        if (this.options.notebookSelector !== void 0) {
          for (let r of this.options.notebookSelector) if (r.notebook === void 0 || ta.matchNotebook(r.notebook, e)) {
            let i = this.filterCells(e, t, r.cells);
            return i.length === 0 ? void 0 : i;
          }
        }
      }
      getMatchingCellsFromEvent(e, t, r) {
        if (this.options.notebookSelector === void 0) return;
        let i;
        for (let c of this.options.notebookSelector) if (c.notebook === void 0 || ta.matchNotebook(c.notebook, e)) {
          i = c;
          break;
        }
        if (i === void 0) return;
        if ((r.cellChanges === void 0 || r.cellChanges.length === 0) && (r.contentChanges === void 0 || r.contentChanges.length === 0)) return t.cells;
        let s;
        if (r.cellChanges !== void 0 && r.cellChanges.length > 0) {
          let c = r.cellChanges.map(d => d.cell),
            l = this.filterCells(e, c, i.cells);
          if (l.length !== c.length) {
            s = new Set(t.uris);
            for (let d of c) s.delete(d.document.uri.toString());
            for (let d of l) s.add(d.document.uri.toString());
          }
        }
        if (r.contentChanges !== void 0 && r.contentChanges.length > 0) {
          s === void 0 && (s = new Set(t.uris));
          for (let c of r.contentChanges) {
            for (let d of c.removedCells) s.delete(d.document.uri.toString());
            let l = this.filterCells(e, new Array(...c.addedCells), i.cells);
            for (let d of l) s.add(d.document.uri.toString());
          }
        }
        if (s === void 0) return t.cells;
        let o = [],
          a = e.getCells();
        for (let c of a) s.has(c.document.uri.toString()) && o.push(c);
        return o;
      }
      getMatchingCellsFromSyncInfo(e) {
        let t = this.getSyncInfo(e);
        return t !== void 0 ? t.cells : void 0;
      }
      getMatchingCellsConsideringSyncInfo(e) {
        let t = this.getSyncInfo(e);
        return t !== void 0 ? t.cells : this.getMatchingCells(e);
      }
      mergeCells(e, t, r) {
        let i = [],
          s = new Set(t.uris);
        for (let o of r) s.add(o.document.uri.toString());
        for (let o of e.getCells()) s.has(o.document.uri.toString()) && i.push(o);
        return i;
      }
      cellMatches(e, t) {
        let r = this.getMatchingCells(e, [t]);
        return r !== void 0 && r[0] === t;
      }
      filterCells(e, t, r) {
        let i = r !== void 0 ? t.filter(s => {
          let o = s.document.languageId;
          return r.some(a => a.language === "*" || o === a.language);
        }) : t;
        return typeof this.client.clientOptions.notebookDocumentOptions?.filterCells == "function" ? this.client.clientOptions.notebookDocumentOptions.filterCells(e, i) : i;
      }
      getSyncInfo(e) {
        return this.notebookSyncInfo.get(e.uri.toString());
      }
    },
    Td = class n {
      static CellScheme = "vscode-notebook-cell";
      client;
      registrations;
      dedicatedChannel;
      _onChangeNotificationSent;
      _onOpenNotificationSent;
      _onCloseNotificationSent;
      _onSaveNotificationSent;
      constructor(e) {
        this.client = e, this.registrations = new Map(), this.registrationType = cr.NotebookDocumentSyncRegistrationType.type, this._onChangeNotificationSent = new $e.EventEmitter(), this._onOpenNotificationSent = new $e.EventEmitter(), this._onCloseNotificationSent = new $e.EventEmitter(), this._onSaveNotificationSent = new $e.EventEmitter(), $e.workspace.onDidOpenTextDocument(t => {
          if (t.uri.scheme !== n.CellScheme) return;
          let [r, i] = this.findNotebookDocumentAndCell(t);
          if (!(r === void 0 || i === void 0)) for (let s of this.registrations.values()) s instanceof Fi && s.didOpenNotebookCellTextDocument(r, i);
        }), $e.workspace.onDidChangeTextDocument(t => {
          if (t.contentChanges.length === 0) return;
          let r = t.document;
          if (r.uri.scheme !== n.CellScheme) return;
          let [i, s] = this.findNotebookDocumentAndCell(r);
          if (!(i === void 0 || s === void 0)) for (let o of this.registrations.values()) o instanceof Fi && o.didChangeNotebookCellTextDocument(i, s, t);
        }), $e.workspace.onDidCloseTextDocument(t => {
          if (t.uri.scheme !== n.CellScheme) return;
          let [r, i] = this.findNotebookDocumentAndCell(t);
          if (!(r === void 0 || i === void 0)) for (let s of this.registrations.values()) s instanceof Fi && s.didCloseNotebookCellTextDocument(r, i);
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
          let t = e.getState();
          if (t.kind === "document" && t.registrations === !0 && t.matches === !0) return {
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
      registrationType;
      get onOpenNotificationSent() {
        return this._onOpenNotificationSent.event;
      }
      get onChangeNotificationSent() {
        return this._onChangeNotificationSent.event;
      }
      get onCloseNotificationSent() {
        return this._onCloseNotificationSent.event;
      }
      get onSaveNotificationSent() {
        return this._onSaveNotificationSent.event;
      }
      fillClientCapabilities(e) {
        let t = h_(h_(e, "notebookDocument"), "synchronization");
        t.dynamicRegistration = !0, t.executionSummarySupport = !0;
      }
      preInitialize(e) {
        let t = e.notebookDocumentSync;
        t !== void 0 && (this.dedicatedChannel = this.client.protocol2CodeConverter.asDocumentSelector(na.asDocumentSelector(t)));
      }
      initialize(e) {
        let t = e.notebookDocumentSync;
        if (t === void 0) return;
        let r = t.id ?? RP.generateUuid();
        this.register({
          id: r,
          registerOptions: t
        });
      }
      register(e) {
        let t = new Fi(this.client, e.registerOptions, this._onChangeNotificationSent, this._onOpenNotificationSent, this._onCloseNotificationSent, this._onSaveNotificationSent);
        this.registrations.set(e.id, t);
      }
      unregister(e) {
        let t = this.registrations.get(e);
        t !== void 0 && (this.registrations.delete(e), t.dispose());
      }
      clear() {
        for (let e of this.registrations.values()) e.dispose();
        this.registrations.clear(), this._onChangeNotificationSent.dispose(), this._onChangeNotificationSent = new $e.EventEmitter(), this._onOpenNotificationSent.dispose(), this._onOpenNotificationSent = new $e.EventEmitter(), this._onCloseNotificationSent.dispose(), this._onCloseNotificationSent = new $e.EventEmitter(), this._onSaveNotificationSent.dispose(), this._onSaveNotificationSent = new $e.EventEmitter();
      }
      handles(e) {
        if (e.uri.scheme !== n.CellScheme) return !1;
        if (this.dedicatedChannel !== void 0 && $e.languages.match(this.dedicatedChannel, e) > 0) return !0;
        for (let t of this.registrations.values()) if (t.handles(e)) return !0;
        return !1;
      }
      getProvider(e) {
        for (let t of this.registrations.values()) if (t.handles(e.document)) return t;
      }
      findNotebookDocumentAndCell(e) {
        let t = e.uri.toString();
        for (let r of $e.workspace.notebookDocuments) for (let i of r.getCells()) if (i.document.uri.toString() === t) return [r, i];
        return [void 0, void 0];
      }
    };
  Sn.NotebookDocumentSyncFeature = Td;
});
var y_ = I(Kt => {
  "use strict";

  var OP = Kt && Kt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    EP = Kt && Kt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    m_ = Kt && Kt.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && OP(t, e, r[i]);
        return EP(t, e), t;
      };
    })();
  Object.defineProperty(Kt, "__esModule", {
    value: !0
  });
  Kt.SyncConfigurationFeature = Kt.ConfigurationFeature = void 0;
  Kt.toJSONObject = Yr;
  var Li = require("vscode"),
    Rs = ae(),
    xP = m_(Yt()),
    qP = m_(Fe()),
    g_ = ye(),
    Od = class {
      _client;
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
        e.onRequest(Rs.ConfigurationRequest.type, (t, r) => {
          let i = o => {
              let a = [];
              for (let c of o.items) {
                let l = c.scopeUri !== void 0 && c.scopeUri !== null ? this._client.protocol2CodeConverter.asUri(c.scopeUri) : void 0;
                a.push(this.getConfiguration(l, c.section !== null ? c.section : void 0));
              }
              return a;
            },
            s = e.middleware.workspace;
          return s && s.configuration ? s.configuration(t, r, i) : i(t, r);
        });
      }
      getConfiguration(e, t) {
        let r = null;
        if (t) {
          let i = t.lastIndexOf(".");
          if (i === -1) r = Yr(Li.workspace.getConfiguration(void 0, e).get(t));else {
            let s = Li.workspace.getConfiguration(t.substr(0, i), e);
            s && (r = Yr(s.get(t.substr(i + 1))));
          }
        } else {
          let i = Li.workspace.getConfiguration(void 0, e);
          r = {};
          for (let s of Object.keys(i)) i.has(s) && (r[s] = Yr(i.get(s)));
        }
        return r === void 0 && (r = null), r;
      }
      clear() {}
    };
  Kt.ConfigurationFeature = Od;
  function Yr(n) {
    if (n) {
      if (Array.isArray(n)) return n.map(Yr);
      if (typeof n == "object") {
        let e = Object.create(null);
        for (let t in n) Object.prototype.hasOwnProperty.call(n, t) && (e[t] = Yr(n[t]));
        return e;
      }
    }
    return n;
  }
  var Ed = class {
    _client;
    isCleared;
    _listeners;
    constructor(e) {
      this._client = e, this.isCleared = !1, this._listeners = new Map();
    }
    getState() {
      return {
        kind: "workspace",
        id: this.registrationType.method,
        registrations: this._listeners.size > 0
      };
    }
    get registrationType() {
      return Rs.DidChangeConfigurationNotification.type;
    }
    fillClientCapabilities(e) {
      (0, g_.ensure)((0, g_.ensure)(e, "workspace"), "didChangeConfiguration").dynamicRegistration = !0;
    }
    initialize() {
      this.isCleared = !1;
      let e = this._client.clientOptions.synchronize?.configurationSection;
      e !== void 0 && this.register({
        id: qP.generateUuid(),
        registerOptions: {
          section: e
        }
      });
    }
    register(e) {
      let t = Li.workspace.onDidChangeConfiguration(r => {
        this.onDidChangeConfiguration(e.registerOptions.section, r);
      });
      this._listeners.set(e.id, t), e.registerOptions.section !== void 0 && this.onDidChangeConfiguration(e.registerOptions.section, void 0);
    }
    unregister(e) {
      let t = this._listeners.get(e);
      t && (this._listeners.delete(e), t.dispose());
    }
    clear() {
      for (let e of this._listeners.values()) e.dispose();
      this._listeners.clear(), this.isCleared = !0;
    }
    onDidChangeConfiguration(e, t) {
      if (this.isCleared) return;
      let r;
      if (xP.string(e) ? r = [e] : r = e, r !== void 0 && t !== void 0 && !r.some(a => t.affectsConfiguration(a))) return;
      let i = async o => o === void 0 ? this._client.sendNotification(Rs.DidChangeConfigurationNotification.type, {
          settings: null
        }) : this._client.sendNotification(Rs.DidChangeConfigurationNotification.type, {
          settings: this.extractSettingsInformation(o)
        }),
        s = this._client.middleware.workspace?.didChangeConfiguration;
      (s ? s(r, i) : i(r)).catch(o => {
        this._client.error(`Sending notification ${Rs.DidChangeConfigurationNotification.type.method} failed`, o);
      });
    }
    extractSettingsInformation(e) {
      function t(s, o) {
        let a = s;
        for (let c = 0; c < o.length - 1; c++) {
          let l = a[o[c]];
          l || (l = Object.create(null), a[o[c]] = l), a = l;
        }
        return a;
      }
      let r = this._client.clientOptions.workspaceFolder ? this._client.clientOptions.workspaceFolder.uri : void 0,
        i = Object.create(null);
      for (let s = 0; s < e.length; s++) {
        let o = e[s],
          a = o.indexOf("."),
          c = null;
        if (a >= 0 ? c = Li.workspace.getConfiguration(o.substr(0, a), r).get(o.substr(a + 1)) : c = Li.workspace.getConfiguration(void 0, r).get(o), c) {
          let l = e[s].split(".");
          t(i, l)[l[l.length - 1]] = Yr(c);
        }
      }
      return i;
    }
  };
  Kt.SyncConfigurationFeature = Ed;
});
var C_ = {};
Xa(C_, {
  TextDocument: () => xd
});
function qd(n, e) {
  if (n.length <= 1) return n;
  let t = n.length / 2 | 0,
    r = n.slice(0, t),
    i = n.slice(t);
  qd(r, e), qd(i, e);
  let s = 0,
    o = 0,
    a = 0;
  for (; s < r.length && o < i.length;) e(r[s], i[o]) <= 0 ? n[a++] = r[s++] : n[a++] = i[o++];
  for (; s < r.length;) n[a++] = r[s++];
  for (; o < i.length;) n[a++] = i[o++];
  return n;
}
function __(n, e, t = 0) {
  let r = e ? [t] : [];
  for (let i = 0; i < n.length; i++) {
    let s = n.charCodeAt(i);
    v_(s) && (s === 13 && i + 1 < n.length && n.charCodeAt(i + 1) === 10 && i++, r.push(t + i + 1));
  }
  return r;
}
function v_(n) {
  return n === 13 || n === 10;
}
function b_(n) {
  let e = n.start,
    t = n.end;
  return e.line > t.line || e.line === t.line && e.character > t.character ? {
    start: t,
    end: e
  } : n;
}
function MP(n) {
  let e = b_(n.range);
  return e !== n.range ? {
    newText: n.newText,
    range: e
  } : n;
}