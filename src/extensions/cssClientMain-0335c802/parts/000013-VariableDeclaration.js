var ly = T(Sn => {
  "use strict";

  var uP = Sn && Sn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    lP = Sn && Sn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    na = Sn && Sn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && uP(t, e, r[i]);
        return lP(t, e), t;
      };
    })();
  Object.defineProperty(Sn, "__esModule", {
    value: !0
  });
  Sn.NotebookDocumentSyncFeature = void 0;
  var He = na(require("vscode")),
    cr = na(oe()),
    dP = na(Le()),
    cy = na(Zt()),
    fP = _d();
  function uy(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  var ji;
  (function (n) {
    let e;
    (function (t) {
      function r(p, g) {
        return {
          version: p.version,
          uri: g.asUri(p.uri)
        };
      }
      t.asVersionedNotebookDocumentIdentifier = r;
      function i(p, g, _) {
        let y = cr.NotebookDocument.create(_.asUri(p.uri), p.notebookType, p.version, s(g, _));
        return Object.keys(p.metadata).length > 0 && (y.metadata = o(p.metadata)), y;
      }
      t.asNotebookDocument = i;
      function s(p, g) {
        return p.map(_ => a(_, g));
      }
      t.asNotebookCells = s;
      function o(p) {
        return l(new Set(), p);
      }
      t.asMetadata = o;
      function a(p, g) {
        let _ = cr.NotebookCell.create(u(p.kind), g.asUri(p.document.uri));
        return Object.keys(p.metadata).length > 0 && (_.metadata = o(p.metadata)), p.executionSummary !== void 0 && cy.number(p.executionSummary.executionOrder) && cy.boolean(p.executionSummary.success) && (_.executionSummary = {
          executionOrder: p.executionSummary.executionOrder,
          success: p.executionSummary.success
        }), _;
      }
      t.asNotebookCell = a;
      function u(p) {
        switch (p) {
          case He.NotebookCellKind.Markup:
            return cr.NotebookCellKind.Markup;
          case He.NotebookCellKind.Code:
            return cr.NotebookCellKind.Code;
        }
      }
      function l(p, g) {
        if (p.has(g)) throw new Error("Can't deep copy cyclic structures.");
        if (Array.isArray(g)) {
          let _ = [];
          for (let y of g) if (y !== null && typeof y == "object" || Array.isArray(y)) _.push(l(p, y));else {
            if (y instanceof RegExp) throw new Error("Can't transfer regular expressions to the server");
            _.push(y);
          }
          return _;
        } else {
          let _ = Object.keys(g),
            y = Object.create(null);
          for (let D of _) {
            let E = g[D];
            if (E !== null && typeof E == "object" || Array.isArray(E)) y[D] = l(p, E);else {
              if (E instanceof RegExp) throw new Error("Can't transfer regular expressions to the server");
              y[D] = E;
            }
          }
          return y;
        }
      }
      function f(p, g) {
        let _ = g.asChangeTextDocumentParams(p, p.document.uri, p.document.version);
        return {
          document: _.textDocument,
          changes: _.contentChanges
        };
      }
      t.asTextContentChange = f;
      function h(p, g) {
        let _ = Object.create(null);
        if (p.metadata && (_.metadata = n.c2p.asMetadata(p.metadata)), p.cells !== void 0) {
          let y = Object.create(null),
            D = p.cells;
          D.structure && (y.structure = {
            array: {
              start: D.structure.array.start,
              deleteCount: D.structure.array.deleteCount,
              cells: D.structure.array.cells !== void 0 ? D.structure.array.cells.map(E => n.c2p.asNotebookCell(E, g)) : void 0
            },
            didOpen: D.structure.didOpen !== void 0 ? D.structure.didOpen.map(E => g.asOpenTextDocumentParams(E.document).textDocument) : void 0,
            didClose: D.structure.didClose !== void 0 ? D.structure.didClose.map(E => g.asCloseTextDocumentParams(E.document).textDocument) : void 0
          }), D.data !== void 0 && (y.data = D.data.map(E => n.c2p.asNotebookCell(E, g))), D.textContent !== void 0 && (y.textContent = D.textContent.map(E => n.c2p.asTextContentChange(E, g))), Object.keys(y).length > 0 && (_.cells = y);
        }
        return _;
      }
      t.asNotebookDocumentChangeEvent = h;
    })(e = n.c2p || (n.c2p = {}));
  })(ji || (ji = {}));
  var Sd;
  (function (n) {
    function e(a, u, l) {
      let f = a.length,
        h = u.length,
        p = 0;
      for (; p < h && p < f && t(a[p], u[p], l);) p++;
      if (p < h && p < f) {
        let g = f - 1,
          _ = h - 1;
        for (; g >= 0 && _ >= 0 && t(a[g], u[_], l);) g--, _--;
        let y = g + 1 - p,
          D = p === _ + 1 ? void 0 : u.slice(p, _ + 1);
        return D !== void 0 ? {
          start: p,
          deleteCount: y,
          cells: D
        } : {
          start: p,
          deleteCount: y
        };
      } else return p < h ? {
        start: p,
        deleteCount: 0,
        cells: u.slice(p)
      } : p < f ? {
        start: p,
        deleteCount: f - p
      } : void 0;
    }
    n.computeDiff = e;
    function t(a, u, l = !0) {
      return a.kind !== u.kind || a.document.uri.toString() !== u.document.uri.toString() || a.document.languageId !== u.document.languageId || !r(a.executionSummary, u.executionSummary) ? !1 : !l || l && s(a.metadata, u.metadata);
    }
    function r(a, u) {
      return a === u ? !0 : a === void 0 || u === void 0 ? !1 : a.executionOrder === u.executionOrder && a.success === u.success && i(a.timing, u.timing);
    }
    function i(a, u) {
      return a === u ? !0 : a === void 0 || u === void 0 ? !1 : a.startTime === u.startTime && a.endTime === u.endTime;
    }
    function s(a, u) {
      if (a === u) return !0;
      if (a == null || u === null || u === void 0 || typeof a != typeof u || typeof a != "object") return !1;
      let l = Array.isArray(a),
        f = Array.isArray(u);
      if (l !== f) return !1;
      if (l && f) {
        if (a.length !== u.length) return !1;
        for (let h = 0; h < a.length; h++) if (!s(a[h], u[h])) return !1;
      }
      if (o(a) && o(u)) {
        let h = Object.keys(a),
          p = Object.keys(u);
        if (h.length !== p.length || (h.sort(), p.sort(), !s(h, p))) return !1;
        for (let g = 0; g < h.length; g++) {
          let _ = h[g];
          if (!s(a[_], u[_])) return !1;
        }
        return !0;
      }
      return !1;
    }
    function o(a) {
      return a !== null && typeof a == "object";
    }
    n.isObjectLiteral = o;
  })(Sd || (Sd = {}));
  var Zo;
  (function (n) {
    function e(t, r) {
      if (typeof t == "string") return t === "*" || r.notebookType === t;
      if (t.notebookType !== void 0 && t.notebookType !== "*" && r.notebookType !== t.notebookType) return !1;
      let i = r.uri;
      return !(t.scheme !== void 0 && t.scheme !== "*" && i.scheme !== t.scheme || t.pattern !== void 0 && !(0, fP.matchGlobPattern)(t.pattern, i));
    }
    n.matchNotebook = e;
  })(Zo || (Zo = {}));
  var ea;
  (function (n) {
    function e(r) {
      let i = r.notebookSelector,
        s = [];
      for (let o of i) {
        let a = (typeof o.notebook == "string" ? o.notebook : o.notebook?.notebookType) ?? "*",
          u = typeof o.notebook == "string" ? void 0 : o.notebook?.scheme,
          l = typeof o.notebook == "string" ? void 0 : o.notebook?.pattern;
        if (o.cells !== void 0) for (let f of o.cells) s.push(t(a, u, l, f.language));else s.push(t(a, u, l, void 0));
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
  })(ea || (ea = {}));
  var ta;
  (function (n) {
    function e(t) {
      return {
        cells: t,
        uris: new Set(t.map(r => r.document.uri.toString()))
      };
    }
    n.create = e;
  })(ta || (ta = {}));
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
        this.client = e, this.options = t, this.notebookSyncInfo = new Map(), this.notebookDidOpen = new Set(), this.disposables = [], this.selector = e.protocol2CodeConverter.asDocumentSelector(ea.asDocumentSelector(t)), this.onChangeNotificationSent = r, this.onOpenNotificationSent = i, this.onCloseNotificationSent = s, this.onSaveNotificationSent = o, He.workspace.onDidOpenNotebookDocument(a => {
          this.notebookDidOpen.add(a.uri.toString()), this.didOpen(a);
        }, void 0, this.disposables);
        for (let a of He.workspace.notebookDocuments) this.notebookDidOpen.add(a.uri.toString()), this.didOpen(a);
        He.workspace.onDidChangeNotebookDocument(a => this.didChangeNotebookDocument(a), void 0, this.disposables), this.options.save === !0 && He.workspace.onDidSaveNotebookDocument(a => this.didSave(a), void 0, this.disposables), He.workspace.onDidCloseNotebookDocument(a => {
          this.didClose(a), this.notebookDidOpen.delete(a.uri.toString());
        }, void 0, this.disposables);
      }
      getState() {
        for (let e of He.workspace.notebookDocuments) if (this.getMatchingCellsConsideringSyncInfo(e) !== void 0) return {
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
        if (He.languages.match(this.selector, e) > 0) return !0;
        let t = e.uri.toString();
        for (let r of this.notebookSyncInfo.values()) if (r.uris.has(t)) return !0;
        return !1;
      }
      didOpenNotebookCellTextDocument(e, t) {
        if (He.languages.match(this.selector, t.document) === 0 || !this.notebookDidOpen.has(e.uri.toString())) return;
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
        if (He.languages.match(this.selector, r.document) === 0) return;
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
            let a = o.map(u => this.client.code2ProtocolConverter.asTextDocumentItem(u.document));
            try {
              await this.client.sendNotification(cr.DidOpenNotebookDocumentNotification.type, {
                notebookDocument: ji.c2p.asNotebookDocument(s, o, this.client.code2ProtocolConverter),
                cellTextDocuments: a
              }), this.onOpenNotificationSent.fire(s);
            } catch (u) {
              throw this.client.error("Sending DidOpenNotebookDocumentNotification failed", u), u;
            }
          },
          i = this.client.middleware?.notebooks;
        return this.notebookSyncInfo.set(e.uri.toString(), ta.create(t)), i?.didOpen !== void 0 ? i.didOpen(e, t, r) : r(e, t);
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
                notebookDocument: ji.c2p.asVersionedNotebookDocumentIdentifier(s.notebook, this.client.code2ProtocolConverter),
                change: ji.c2p.asNotebookDocumentChangeEvent(s, this.client.code2ProtocolConverter)
              }), this.onChangeNotificationSent.fire(s);
            } catch (o) {
              throw this.client.error("Sending DidChangeNotebookDocumentNotification failed", o), o;
            }
          },
          i = this.client.middleware?.notebooks;
        return e.cells?.structure !== void 0 && this.notebookSyncInfo.set(e.notebook.uri.toString(), ta.create(t)), i?.didChange !== void 0 ? i?.didChange(e, r) : r(e);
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
        t?.metadata !== void 0 && (s.metadata = ji.c2p.asMetadata(t.metadata));
        let o;
        if (t?.cellChanges !== void 0 && t.cellChanges.length > 0) {
          let a = [];
          o = new Set(i.map(u => u.document.uri.toString()));
          for (let u of t.cellChanges) o.has(u.cell.document.uri.toString()) && (u.executionSummary !== void 0 || u.metadata !== void 0) && a.push(u.cell);
          a.length > 0 && (s.cells = s.cells ?? {}, s.cells.data = a);
        }
        if ((t?.contentChanges !== void 0 && t.contentChanges.length > 0 || t === void 0) && r !== void 0 && i !== void 0) {
          let a = r.cells,
            u = i,
            l = Sd.computeDiff(a, u, !1),
            f,
            h;
          if (l !== void 0) {
            f = l.cells === void 0 ? new Map() : new Map(l.cells.map(_ => [_.document.uri.toString(), _])), h = l.deleteCount === 0 ? new Map() : new Map(a.slice(l.start, l.start + l.deleteCount).map(_ => [_.document.uri.toString(), _]));
            for (let _ of Array.from(h.keys())) f.has(_) && (h.delete(_), f.delete(_));
            s.cells = s.cells ?? {};
            let p = [],
              g = [];
            if (f.size > 0 || h.size > 0) {
              for (let _ of f.values()) p.push(_);
              for (let _ of h.values()) g.push(_);
            }
            s.cells.structure = {
              array: l,
              didOpen: p,
              didClose: g
            };
          }
        }
        return Object.keys(s).length > 1 ? s : void 0;
      }
      getMatchingCells(e, t = e.getCells()) {
        if (this.options.notebookSelector !== void 0) {
          for (let r of this.options.notebookSelector) if (r.notebook === void 0 || Zo.matchNotebook(r.notebook, e)) {
            let i = this.filterCells(e, t, r.cells);
            return i.length === 0 ? void 0 : i;
          }
        }
      }
      getMatchingCellsFromEvent(e, t, r) {
        if (this.options.notebookSelector === void 0) return;
        let i;
        for (let u of this.options.notebookSelector) if (u.notebook === void 0 || Zo.matchNotebook(u.notebook, e)) {
          i = u;
          break;
        }
        if (i === void 0) return;
        if ((r.cellChanges === void 0 || r.cellChanges.length === 0) && (r.contentChanges === void 0 || r.contentChanges.length === 0)) return t.cells;
        let s;
        if (r.cellChanges !== void 0 && r.cellChanges.length > 0) {
          let u = r.cellChanges.map(f => f.cell),
            l = this.filterCells(e, u, i.cells);
          if (l.length !== u.length) {
            s = new Set(t.uris);
            for (let f of u) s.delete(f.document.uri.toString());
            for (let f of l) s.add(f.document.uri.toString());
          }
        }
        if (r.contentChanges !== void 0 && r.contentChanges.length > 0) {
          s === void 0 && (s = new Set(t.uris));
          for (let u of r.contentChanges) {
            for (let f of u.removedCells) s.delete(f.document.uri.toString());
            let l = this.filterCells(e, new Array(...u.addedCells), i.cells);
            for (let f of l) s.add(f.document.uri.toString());
          }
        }
        if (s === void 0) return t.cells;
        let o = [],
          a = e.getCells();
        for (let u of a) s.has(u.document.uri.toString()) && o.push(u);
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
    Pd = class n {
      static CellScheme = "vscode-notebook-cell";
      client;
      registrations;
      dedicatedChannel;
      _onChangeNotificationSent;
      _onOpenNotificationSent;
      _onCloseNotificationSent;
      _onSaveNotificationSent;
      constructor(e) {
        this.client = e, this.registrations = new Map(), this.registrationType = cr.NotebookDocumentSyncRegistrationType.type, this._onChangeNotificationSent = new He.EventEmitter(), this._onOpenNotificationSent = new He.EventEmitter(), this._onCloseNotificationSent = new He.EventEmitter(), this._onSaveNotificationSent = new He.EventEmitter(), He.workspace.onDidOpenTextDocument(t => {
          if (t.uri.scheme !== n.CellScheme) return;
          let [r, i] = this.findNotebookDocumentAndCell(t);
          if (!(r === void 0 || i === void 0)) for (let s of this.registrations.values()) s instanceof Fi && s.didOpenNotebookCellTextDocument(r, i);
        }), He.workspace.onDidChangeTextDocument(t => {
          if (t.contentChanges.length === 0) return;
          let r = t.document;
          if (r.uri.scheme !== n.CellScheme) return;
          let [i, s] = this.findNotebookDocumentAndCell(r);
          if (!(i === void 0 || s === void 0)) for (let o of this.registrations.values()) o instanceof Fi && o.didChangeNotebookCellTextDocument(i, s, t);
        }), He.workspace.onDidCloseTextDocument(t => {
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
        let t = uy(uy(e, "notebookDocument"), "synchronization");
        t.dynamicRegistration = !0, t.executionSummarySupport = !0;
      }
      preInitialize(e) {
        let t = e.notebookDocumentSync;
        t !== void 0 && (this.dedicatedChannel = this.client.protocol2CodeConverter.asDocumentSelector(ea.asDocumentSelector(t)));
      }
      initialize(e) {
        let t = e.notebookDocumentSync;
        if (t === void 0) return;
        let r = t.id ?? dP.generateUuid();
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
        this.registrations.clear(), this._onChangeNotificationSent.dispose(), this._onChangeNotificationSent = new He.EventEmitter(), this._onOpenNotificationSent.dispose(), this._onOpenNotificationSent = new He.EventEmitter(), this._onCloseNotificationSent.dispose(), this._onCloseNotificationSent = new He.EventEmitter(), this._onSaveNotificationSent.dispose(), this._onSaveNotificationSent = new He.EventEmitter();
      }
      handles(e) {
        if (e.uri.scheme !== n.CellScheme) return !1;
        if (this.dedicatedChannel !== void 0 && He.languages.match(this.dedicatedChannel, e) > 0) return !0;
        for (let t of this.registrations.values()) if (t.handles(e)) return !0;
        return !1;
      }
      getProvider(e) {
        for (let t of this.registrations.values()) if (t.handles(e.document)) return t;
      }
      findNotebookDocumentAndCell(e) {
        let t = e.uri.toString();
        for (let r of He.workspace.notebookDocuments) for (let i of r.getCells()) if (i.document.uri.toString() === t) return [r, i];
        return [void 0, void 0];
      }
    };
  Sn.NotebookDocumentSyncFeature = Pd;
});
var hy = T(Vt => {
  "use strict";

  var hP = Vt && Vt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    pP = Vt && Vt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    fy = Vt && Vt.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && hP(t, e, r[i]);
        return pP(t, e), t;
      };
    })();
  Object.defineProperty(Vt, "__esModule", {
    value: !0
  });
  Vt.SyncConfigurationFeature = Vt.ConfigurationFeature = void 0;
  Vt.toJSONObject = Yr;
  var Li = require("vscode"),
    Ps = oe(),
    gP = fy(Zt()),
    mP = fy(Le()),
    dy = me(),
    Rd = class {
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
        e.onRequest(Ps.ConfigurationRequest.type, (t, r) => {
          let i = o => {
              let a = [];
              for (let u of o.items) {
                let l = u.scopeUri !== void 0 && u.scopeUri !== null ? this._client.protocol2CodeConverter.asUri(u.scopeUri) : void 0;
                a.push(this.getConfiguration(l, u.section !== null ? u.section : void 0));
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
  Vt.ConfigurationFeature = Rd;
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
  var Td = class {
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
      return Ps.DidChangeConfigurationNotification.type;
    }
    fillClientCapabilities(e) {
      (0, dy.ensure)((0, dy.ensure)(e, "workspace"), "didChangeConfiguration").dynamicRegistration = !0;
    }
    initialize() {
      this.isCleared = !1;
      let e = this._client.clientOptions.synchronize?.configurationSection;
      e !== void 0 && this.register({
        id: mP.generateUuid(),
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
      if (gP.string(e) ? r = [e] : r = e, r !== void 0 && t !== void 0 && !r.some(a => t.affectsConfiguration(a))) return;
      let i = async o => o === void 0 ? this._client.sendNotification(Ps.DidChangeConfigurationNotification.type, {
          settings: null
        }) : this._client.sendNotification(Ps.DidChangeConfigurationNotification.type, {
          settings: this.extractSettingsInformation(o)
        }),
        s = this._client.middleware.workspace?.didChangeConfiguration;
      (s ? s(r, i) : i(r)).catch(o => {
        this._client.error(`Sending notification ${Ps.DidChangeConfigurationNotification.type.method} failed`, o);
      });
    }
    extractSettingsInformation(e) {
      function t(s, o) {
        let a = s;
        for (let u = 0; u < o.length - 1; u++) {
          let l = a[o[u]];
          l || (l = Object.create(null), a[o[u]] = l), a = l;
        }
        return a;
      }
      let r = this._client.clientOptions.workspaceFolder ? this._client.clientOptions.workspaceFolder.uri : void 0,
        i = Object.create(null);
      for (let s = 0; s < e.length; s++) {
        let o = e[s],
          a = o.indexOf("."),
          u = null;
        if (a >= 0 ? u = Li.workspace.getConfiguration(o.substr(0, a), r).get(o.substr(a + 1)) : u = Li.workspace.getConfiguration(void 0, r).get(o), u) {
          let l = e[s].split(".");
          t(i, l)[l[l.length - 1]] = Yr(u);
        }
      }
      return i;
    }
  };
  Vt.SyncConfigurationFeature = Td;
});
var _y = {};
Va(_y, {
  TextDocument: () => Od
});
function Ed(n, e) {
  if (n.length <= 1) return n;
  let t = n.length / 2 | 0,
    r = n.slice(0, t),
    i = n.slice(t);
  Ed(r, e), Ed(i, e);
  let s = 0,
    o = 0,
    a = 0;
  for (; s < r.length && o < i.length;) e(r[s], i[o]) <= 0 ? n[a++] = r[s++] : n[a++] = i[o++];
  for (; s < r.length;) n[a++] = r[s++];
  for (; o < i.length;) n[a++] = i[o++];
  return n;
}
function py(n, e, t = 0) {
  let r = e ? [t] : [];
  for (let i = 0; i < n.length; i++) {
    let s = n.charCodeAt(i);
    gy(s) && (s === 13 && i + 1 < n.length && n.charCodeAt(i + 1) === 10 && i++, r.push(t + i + 1));
  }
  return r;
}
function gy(n) {
  return n === 13 || n === 10;
}
function my(n) {
  let e = n.start,
    t = n.end;
  return e.line > t.line || e.line === t.line && e.character > t.character ? {
    start: t,
    end: e
  } : n;
}
function _P(n) {
  let e = my(n.range);
  return e !== n.range ? {
    newText: n.newText,
    range: e
  } : n;
}