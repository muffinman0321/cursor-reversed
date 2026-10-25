var o_ = E(Pn => {
  "use strict";

  var gP = Pn && Pn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    mP = Pn && Pn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    ea = Pn && Pn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && gP(t, e, r[i]);
        return mP(t, e), t;
      };
    })();
  Object.defineProperty(Pn, "__esModule", {
    value: !0
  });
  Pn.NotebookDocumentSyncFeature = void 0;
  var Ue = ea(require("vscode")),
    ur = ea(ue()),
    yP = ea(Ae()),
    i_ = ea(nn()),
    _P = Hl();
  function s_(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  var Ni;
  (function (n) {
    let e;
    (function (t) {
      function r(h, g) {
        return {
          version: h.version,
          uri: g.asUri(h.uri)
        };
      }
      t.asVersionedNotebookDocumentIdentifier = r;
      function i(h, g, y) {
        let _ = ur.NotebookDocument.create(y.asUri(h.uri), h.notebookType, h.version, s(g, y));
        return Object.keys(h.metadata).length > 0 && (_.metadata = o(h.metadata)), _;
      }
      t.asNotebookDocument = i;
      function s(h, g) {
        return h.map(y => a(y, g));
      }
      t.asNotebookCells = s;
      function o(h) {
        return u(new Set(), h);
      }
      t.asMetadata = o;
      function a(h, g) {
        let y = ur.NotebookCell.create(c(h.kind), g.asUri(h.document.uri));
        return Object.keys(h.metadata).length > 0 && (y.metadata = o(h.metadata)), h.executionSummary !== void 0 && i_.number(h.executionSummary.executionOrder) && i_.boolean(h.executionSummary.success) && (y.executionSummary = {
          executionOrder: h.executionSummary.executionOrder,
          success: h.executionSummary.success
        }), y;
      }
      t.asNotebookCell = a;
      function c(h) {
        switch (h) {
          case Ue.NotebookCellKind.Markup:
            return ur.NotebookCellKind.Markup;
          case Ue.NotebookCellKind.Code:
            return ur.NotebookCellKind.Code;
        }
      }
      function u(h, g) {
        if (h.has(g)) throw new Error("Can't deep copy cyclic structures.");
        if (Array.isArray(g)) {
          let y = [];
          for (let _ of g) if (_ !== null && typeof _ == "object" || Array.isArray(_)) y.push(u(h, _));else {
            if (_ instanceof RegExp) throw new Error("Can't transfer regular expressions to the server");
            y.push(_);
          }
          return y;
        } else {
          let y = Object.keys(g),
            _ = Object.create(null);
          for (let D of y) {
            let S = g[D];
            if (S !== null && typeof S == "object" || Array.isArray(S)) _[D] = u(h, S);else {
              if (S instanceof RegExp) throw new Error("Can't transfer regular expressions to the server");
              _[D] = S;
            }
          }
          return _;
        }
      }
      function f(h, g) {
        let y = g.asChangeTextDocumentParams(h, h.document.uri, h.document.version);
        return {
          document: y.textDocument,
          changes: y.contentChanges
        };
      }
      t.asTextContentChange = f;
      function p(h, g) {
        let y = Object.create(null);
        if (h.metadata && (y.metadata = n.c2p.asMetadata(h.metadata)), h.cells !== void 0) {
          let _ = Object.create(null),
            D = h.cells;
          D.structure && (_.structure = {
            array: {
              start: D.structure.array.start,
              deleteCount: D.structure.array.deleteCount,
              cells: D.structure.array.cells !== void 0 ? D.structure.array.cells.map(S => n.c2p.asNotebookCell(S, g)) : void 0
            },
            didOpen: D.structure.didOpen !== void 0 ? D.structure.didOpen.map(S => g.asOpenTextDocumentParams(S.document).textDocument) : void 0,
            didClose: D.structure.didClose !== void 0 ? D.structure.didClose.map(S => g.asCloseTextDocumentParams(S.document).textDocument) : void 0
          }), D.data !== void 0 && (_.data = D.data.map(S => n.c2p.asNotebookCell(S, g))), D.textContent !== void 0 && (_.textContent = D.textContent.map(S => n.c2p.asTextContentChange(S, g))), Object.keys(_).length > 0 && (y.cells = _);
        }
        return y;
      }
      t.asNotebookDocumentChangeEvent = p;
    })(e = n.c2p || (n.c2p = {}));
  })(Ni || (Ni = {}));
  var vd;
  (function (n) {
    function e(a, c, u) {
      let f = a.length,
        p = c.length,
        h = 0;
      for (; h < p && h < f && t(a[h], c[h], u);) h++;
      if (h < p && h < f) {
        let g = f - 1,
          y = p - 1;
        for (; g >= 0 && y >= 0 && t(a[g], c[y], u);) g--, y--;
        let _ = g + 1 - h,
          D = h === y + 1 ? void 0 : c.slice(h, y + 1);
        return D !== void 0 ? {
          start: h,
          deleteCount: _,
          cells: D
        } : {
          start: h,
          deleteCount: _
        };
      } else return h < p ? {
        start: h,
        deleteCount: 0,
        cells: c.slice(h)
      } : h < f ? {
        start: h,
        deleteCount: f - h
      } : void 0;
    }
    n.computeDiff = e;
    function t(a, c, u = !0) {
      return a.kind !== c.kind || a.document.uri.toString() !== c.document.uri.toString() || a.document.languageId !== c.document.languageId || !r(a.executionSummary, c.executionSummary) ? !1 : !u || u && s(a.metadata, c.metadata);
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
      let u = Array.isArray(a),
        f = Array.isArray(c);
      if (u !== f) return !1;
      if (u && f) {
        if (a.length !== c.length) return !1;
        for (let p = 0; p < a.length; p++) if (!s(a[p], c[p])) return !1;
      }
      if (o(a) && o(c)) {
        let p = Object.keys(a),
          h = Object.keys(c);
        if (p.length !== h.length || (p.sort(), h.sort(), !s(p, h))) return !1;
        for (let g = 0; g < p.length; g++) {
          let y = p[g];
          if (!s(a[y], c[y])) return !1;
        }
        return !0;
      }
      return !1;
    }
    function o(a) {
      return a !== null && typeof a == "object";
    }
    n.isObjectLiteral = o;
  })(vd || (vd = {}));
  var Qo;
  (function (n) {
    function e(t, r) {
      if (typeof t == "string") return t === "*" || r.notebookType === t;
      if (t.notebookType !== void 0 && t.notebookType !== "*" && r.notebookType !== t.notebookType) return !1;
      let i = r.uri;
      return !(t.scheme !== void 0 && t.scheme !== "*" && i.scheme !== t.scheme || t.pattern !== void 0 && !(0, _P.matchGlobPattern)(t.pattern, i));
    }
    n.matchNotebook = e;
  })(Qo || (Qo = {}));
  var Yo;
  (function (n) {
    function e(r) {
      let i = r.notebookSelector,
        s = [];
      for (let o of i) {
        let a = (typeof o.notebook == "string" ? o.notebook : o.notebook?.notebookType) ?? "*",
          c = typeof o.notebook == "string" ? void 0 : o.notebook?.scheme,
          u = typeof o.notebook == "string" ? void 0 : o.notebook?.pattern;
        if (o.cells !== void 0) for (let f of o.cells) s.push(t(a, c, u, f.language));else s.push(t(a, c, u, void 0));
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
  })(Yo || (Yo = {}));
  var Zo;
  (function (n) {
    function e(t) {
      return {
        cells: t,
        uris: new Set(t.map(r => r.document.uri.toString()))
      };
    }
    n.create = e;
  })(Zo || (Zo = {}));
  var ji = class {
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
        this.client = e, this.options = t, this.notebookSyncInfo = new Map(), this.notebookDidOpen = new Set(), this.disposables = [], this.selector = e.protocol2CodeConverter.asDocumentSelector(Yo.asDocumentSelector(t)), this.onChangeNotificationSent = r, this.onOpenNotificationSent = i, this.onCloseNotificationSent = s, this.onSaveNotificationSent = o, Ue.workspace.onDidOpenNotebookDocument(a => {
          this.notebookDidOpen.add(a.uri.toString()), this.didOpen(a);
        }, void 0, this.disposables);
        for (let a of Ue.workspace.notebookDocuments) this.notebookDidOpen.add(a.uri.toString()), this.didOpen(a);
        Ue.workspace.onDidChangeNotebookDocument(a => this.didChangeNotebookDocument(a), void 0, this.disposables), this.options.save === !0 && Ue.workspace.onDidSaveNotebookDocument(a => this.didSave(a), void 0, this.disposables), Ue.workspace.onDidCloseNotebookDocument(a => {
          this.didClose(a), this.notebookDidOpen.delete(a.uri.toString());
        }, void 0, this.disposables);
      }
      getState() {
        for (let e of Ue.workspace.notebookDocuments) if (this.getMatchingCellsConsideringSyncInfo(e) !== void 0) return {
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
        if (Ue.languages.match(this.selector, e) > 0) return !0;
        let t = e.uri.toString();
        for (let r of this.notebookSyncInfo.values()) if (r.uris.has(t)) return !0;
        return !1;
      }
      didOpenNotebookCellTextDocument(e, t) {
        if (Ue.languages.match(this.selector, t.document) === 0 || !this.notebookDidOpen.has(e.uri.toString())) return;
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
        if (Ue.languages.match(this.selector, r.document) === 0) return;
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
              await this.client.sendNotification(ur.DidOpenNotebookDocumentNotification.type, {
                notebookDocument: Ni.c2p.asNotebookDocument(s, o, this.client.code2ProtocolConverter),
                cellTextDocuments: a
              }), this.onOpenNotificationSent.fire(s);
            } catch (c) {
              throw this.client.error("Sending DidOpenNotebookDocumentNotification failed", c), c;
            }
          },
          i = this.client.middleware?.notebooks;
        return this.notebookSyncInfo.set(e.uri.toString(), Zo.create(t)), i?.didOpen !== void 0 ? i.didOpen(e, t, r) : r(e, t);
      }
      async sendDidChangeNotebookDocument(e) {
        let t = this.getMatchingCellsFromSyncInfo(e.notebook);
        if (t === void 0) throw new Error(`Received changed event for un-synced notebook ${e.notebook.uri.toString()}`);
        return this.doSendChange(e, t);
      }
      async doSendChange(e, t) {
        let r = async s => {
            try {
              await this.client.sendNotification(ur.DidChangeNotebookDocumentNotification.type, {
                notebookDocument: Ni.c2p.asVersionedNotebookDocumentIdentifier(s.notebook, this.client.code2ProtocolConverter),
                change: Ni.c2p.asNotebookDocumentChangeEvent(s, this.client.code2ProtocolConverter)
              }), this.onChangeNotificationSent.fire(s);
            } catch (o) {
              throw this.client.error("Sending DidChangeNotebookDocumentNotification failed", o), o;
            }
          },
          i = this.client.middleware?.notebooks;
        return e.cells?.structure !== void 0 && this.notebookSyncInfo.set(e.notebook.uri.toString(), Zo.create(t)), i?.didChange !== void 0 ? i?.didChange(e, r) : r(e);
      }
      async sendDidSaveNotebookDocument(e) {
        return this.doSendSave(e);
      }
      async doSendSave(e) {
        let t = async i => {
            try {
              await this.client.sendNotification(ur.DidSaveNotebookDocumentNotification.type, {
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
              await this.client.sendNotification(ur.DidCloseNotebookDocumentNotification.type, {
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
            u = vd.computeDiff(a, c, !1),
            f,
            p;
          if (u !== void 0) {
            f = u.cells === void 0 ? new Map() : new Map(u.cells.map(y => [y.document.uri.toString(), y])), p = u.deleteCount === 0 ? new Map() : new Map(a.slice(u.start, u.start + u.deleteCount).map(y => [y.document.uri.toString(), y]));
            for (let y of Array.from(p.keys())) f.has(y) && (p.delete(y), f.delete(y));
            s.cells = s.cells ?? {};
            let h = [],
              g = [];
            if (f.size > 0 || p.size > 0) {
              for (let y of f.values()) h.push(y);
              for (let y of p.values()) g.push(y);
            }
            s.cells.structure = {
              array: u,
              didOpen: h,
              didClose: g
            };
          }
        }
        return Object.keys(s).length > 1 ? s : void 0;
      }
      getMatchingCells(e, t = e.getCells()) {
        if (this.options.notebookSelector !== void 0) {
          for (let r of this.options.notebookSelector) if (r.notebook === void 0 || Qo.matchNotebook(r.notebook, e)) {
            let i = this.filterCells(e, t, r.cells);
            return i.length === 0 ? void 0 : i;
          }
        }
      }
      getMatchingCellsFromEvent(e, t, r) {
        if (this.options.notebookSelector === void 0) return;
        let i;
        for (let c of this.options.notebookSelector) if (c.notebook === void 0 || Qo.matchNotebook(c.notebook, e)) {
          i = c;
          break;
        }
        if (i === void 0) return;
        if ((r.cellChanges === void 0 || r.cellChanges.length === 0) && (r.contentChanges === void 0 || r.contentChanges.length === 0)) return t.cells;
        let s;
        if (r.cellChanges !== void 0 && r.cellChanges.length > 0) {
          let c = r.cellChanges.map(f => f.cell),
            u = this.filterCells(e, c, i.cells);
          if (u.length !== c.length) {
            s = new Set(t.uris);
            for (let f of c) s.delete(f.document.uri.toString());
            for (let f of u) s.add(f.document.uri.toString());
          }
        }
        if (r.contentChanges !== void 0 && r.contentChanges.length > 0) {
          s === void 0 && (s = new Set(t.uris));
          for (let c of r.contentChanges) {
            for (let f of c.removedCells) s.delete(f.document.uri.toString());
            let u = this.filterCells(e, new Array(...c.addedCells), i.cells);
            for (let f of u) s.add(f.document.uri.toString());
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
    bd = class n {
      static CellScheme = "vscode-notebook-cell";
      client;
      registrations;
      dedicatedChannel;
      _onChangeNotificationSent;
      _onOpenNotificationSent;
      _onCloseNotificationSent;
      _onSaveNotificationSent;
      constructor(e) {
        this.client = e, this.registrations = new Map(), this.registrationType = ur.NotebookDocumentSyncRegistrationType.type, this._onChangeNotificationSent = new Ue.EventEmitter(), this._onOpenNotificationSent = new Ue.EventEmitter(), this._onCloseNotificationSent = new Ue.EventEmitter(), this._onSaveNotificationSent = new Ue.EventEmitter(), Ue.workspace.onDidOpenTextDocument(t => {
          if (t.uri.scheme !== n.CellScheme) return;
          let [r, i] = this.findNotebookDocumentAndCell(t);
          if (!(r === void 0 || i === void 0)) for (let s of this.registrations.values()) s instanceof ji && s.didOpenNotebookCellTextDocument(r, i);
        }), Ue.workspace.onDidChangeTextDocument(t => {
          if (t.contentChanges.length === 0) return;
          let r = t.document;
          if (r.uri.scheme !== n.CellScheme) return;
          let [i, s] = this.findNotebookDocumentAndCell(r);
          if (!(i === void 0 || s === void 0)) for (let o of this.registrations.values()) o instanceof ji && o.didChangeNotebookCellTextDocument(i, s, t);
        }), Ue.workspace.onDidCloseTextDocument(t => {
          if (t.uri.scheme !== n.CellScheme) return;
          let [r, i] = this.findNotebookDocumentAndCell(t);
          if (!(r === void 0 || i === void 0)) for (let s of this.registrations.values()) s instanceof ji && s.didCloseNotebookCellTextDocument(r, i);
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
        let t = s_(s_(e, "notebookDocument"), "synchronization");
        t.dynamicRegistration = !0, t.executionSummarySupport = !0;
      }
      preInitialize(e) {
        let t = e.notebookDocumentSync;
        t !== void 0 && (this.dedicatedChannel = this.client.protocol2CodeConverter.asDocumentSelector(Yo.asDocumentSelector(t)));
      }
      initialize(e) {
        let t = e.notebookDocumentSync;
        if (t === void 0) return;
        let r = t.id ?? yP.generateUuid();
        this.register({
          id: r,
          registerOptions: t
        });
      }
      register(e) {
        let t = new ji(this.client, e.registerOptions, this._onChangeNotificationSent, this._onOpenNotificationSent, this._onCloseNotificationSent, this._onSaveNotificationSent);
        this.registrations.set(e.id, t);
      }
      unregister(e) {
        let t = this.registrations.get(e);
        t !== void 0 && (this.registrations.delete(e), t.dispose());
      }
      clear() {
        for (let e of this.registrations.values()) e.dispose();
        this.registrations.clear(), this._onChangeNotificationSent.dispose(), this._onChangeNotificationSent = new Ue.EventEmitter(), this._onOpenNotificationSent.dispose(), this._onOpenNotificationSent = new Ue.EventEmitter(), this._onCloseNotificationSent.dispose(), this._onCloseNotificationSent = new Ue.EventEmitter(), this._onSaveNotificationSent.dispose(), this._onSaveNotificationSent = new Ue.EventEmitter();
      }
      handles(e) {
        if (e.uri.scheme !== n.CellScheme) return !1;
        if (this.dedicatedChannel !== void 0 && Ue.languages.match(this.dedicatedChannel, e) > 0) return !0;
        for (let t of this.registrations.values()) if (t.handles(e)) return !0;
        return !1;
      }
      getProvider(e) {
        for (let t of this.registrations.values()) if (t.handles(e.document)) return t;
      }
      findNotebookDocumentAndCell(e) {
        let t = e.uri.toString();
        for (let r of Ue.workspace.notebookDocuments) for (let i of r.getCells()) if (i.document.uri.toString() === t) return [r, i];
        return [void 0, void 0];
      }
    };
  Pn.NotebookDocumentSyncFeature = bd;
});
var u_ = E(Xt => {
  "use strict";

  var vP = Xt && Xt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    bP = Xt && Xt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    c_ = Xt && Xt.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && vP(t, e, r[i]);
        return bP(t, e), t;
      };
    })();
  Object.defineProperty(Xt, "__esModule", {
    value: !0
  });
  Xt.SyncConfigurationFeature = Xt.ConfigurationFeature = void 0;
  Xt.toJSONObject = Qr;
  var Fi = require("vscode"),
    Ss = ue(),
    CP = c_(nn()),
    wP = c_(Ae()),
    a_ = ye(),
    Cd = class {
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
        e.onRequest(Ss.ConfigurationRequest.type, (t, r) => {
          let i = o => {
              let a = [];
              for (let c of o.items) {
                let u = c.scopeUri !== void 0 && c.scopeUri !== null ? this._client.protocol2CodeConverter.asUri(c.scopeUri) : void 0;
                a.push(this.getConfiguration(u, c.section !== null ? c.section : void 0));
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
          if (i === -1) r = Qr(Fi.workspace.getConfiguration(void 0, e).get(t));else {
            let s = Fi.workspace.getConfiguration(t.substr(0, i), e);
            s && (r = Qr(s.get(t.substr(i + 1))));
          }
        } else {
          let i = Fi.workspace.getConfiguration(void 0, e);
          r = {};
          for (let s of Object.keys(i)) i.has(s) && (r[s] = Qr(i.get(s)));
        }
        return r === void 0 && (r = null), r;
      }
      clear() {}
    };
  Xt.ConfigurationFeature = Cd;
  function Qr(n) {
    if (n) {
      if (Array.isArray(n)) return n.map(Qr);
      if (typeof n == "object") {
        let e = Object.create(null);
        for (let t in n) Object.prototype.hasOwnProperty.call(n, t) && (e[t] = Qr(n[t]));
        return e;
      }
    }
    return n;
  }
  var wd = class {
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
      return Ss.DidChangeConfigurationNotification.type;
    }
    fillClientCapabilities(e) {
      (0, a_.ensure)((0, a_.ensure)(e, "workspace"), "didChangeConfiguration").dynamicRegistration = !0;
    }
    initialize() {
      this.isCleared = !1;
      let e = this._client.clientOptions.synchronize?.configurationSection;
      e !== void 0 && this.register({
        id: wP.generateUuid(),
        registerOptions: {
          section: e
        }
      });
    }
    register(e) {
      let t = Fi.workspace.onDidChangeConfiguration(r => {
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
      if (CP.string(e) ? r = [e] : r = e, r !== void 0 && t !== void 0 && !r.some(a => t.affectsConfiguration(a))) return;
      let i = async o => o === void 0 ? this._client.sendNotification(Ss.DidChangeConfigurationNotification.type, {
          settings: null
        }) : this._client.sendNotification(Ss.DidChangeConfigurationNotification.type, {
          settings: this.extractSettingsInformation(o)
        }),
        s = this._client.middleware.workspace?.didChangeConfiguration;
      (s ? s(r, i) : i(r)).catch(o => {
        this._client.error(`Sending notification ${Ss.DidChangeConfigurationNotification.type.method} failed`, o);
      });
    }
    extractSettingsInformation(e) {
      function t(s, o) {
        let a = s;
        for (let c = 0; c < o.length - 1; c++) {
          let u = a[o[c]];
          u || (u = Object.create(null), a[o[c]] = u), a = u;
        }
        return a;
      }
      let r = this._client.clientOptions.workspaceFolder ? this._client.clientOptions.workspaceFolder.uri : void 0,
        i = Object.create(null);
      for (let s = 0; s < e.length; s++) {
        let o = e[s],
          a = o.indexOf("."),
          c = null;
        if (a >= 0 ? c = Fi.workspace.getConfiguration(o.substr(0, a), r).get(o.substr(a + 1)) : c = Fi.workspace.getConfiguration(void 0, r).get(o), c) {
          let u = e[s].split(".");
          t(i, u)[u[u.length - 1]] = Qr(c);
        }
      }
      return i;
    }
  };
  Xt.SyncConfigurationFeature = wd;
});
var h_ = {};
Ua(h_, {
  TextDocument: () => Dd
});
function Sd(n, e) {
  if (n.length <= 1) return n;
  let t = n.length / 2 | 0,
    r = n.slice(0, t),
    i = n.slice(t);
  Sd(r, e), Sd(i, e);
  let s = 0,
    o = 0,
    a = 0;
  for (; s < r.length && o < i.length;) e(r[s], i[o]) <= 0 ? n[a++] = r[s++] : n[a++] = i[o++];
  for (; s < r.length;) n[a++] = r[s++];
  for (; o < i.length;) n[a++] = i[o++];
  return n;
}
function l_(n, e, t = 0) {
  let r = e ? [t] : [];
  for (let i = 0; i < n.length; i++) {
    let s = n.charCodeAt(i);
    d_(s) && (s === 13 && i + 1 < n.length && n.charCodeAt(i + 1) === 10 && i++, r.push(t + i + 1));
  }
  return r;
}
function d_(n) {
  return n === 13 || n === 10;
}
function f_(n) {
  let e = n.start,
    t = n.end;
  return e.line > t.line || e.line === t.line && e.character > t.character ? {
    start: t,
    end: e
  } : n;
}
function DP(n) {
  let e = f_(n.range);
  return e !== n.range ? {
    newText: n.newText,
    range: e
  } : n;
}