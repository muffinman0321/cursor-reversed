var ta,
  Dd,
  p_ = Qh(() => {
    "use strict";

    ta = class n {
      constructor(e, t, r, i) {
        this._uri = e, this._languageId = t, this._version = r, this._content = i, this._lineOffsets = void 0;
      }
      get uri() {
        return this._uri;
      }
      get languageId() {
        return this._languageId;
      }
      get version() {
        return this._version;
      }
      getText(e) {
        if (e) {
          let t = this.offsetAt(e.start),
            r = this.offsetAt(e.end);
          return this._content.substring(t, r);
        }
        return this._content;
      }
      update(e, t) {
        for (let r of e) if (n.isIncremental(r)) {
          let i = f_(r.range),
            s = this.offsetAt(i.start),
            o = this.offsetAt(i.end);
          this._content = this._content.substring(0, s) + r.text + this._content.substring(o, this._content.length);
          let a = Math.max(i.start.line, 0),
            c = Math.max(i.end.line, 0),
            u = this._lineOffsets,
            f = l_(r.text, !1, s);
          if (c - a === f.length) for (let h = 0, g = f.length; h < g; h++) u[h + a + 1] = f[h];else f.length < 1e4 ? u.splice(a + 1, c - a, ...f) : this._lineOffsets = u = u.slice(0, a + 1).concat(f, u.slice(c + 1));
          let p = r.text.length - (o - s);
          if (p !== 0) for (let h = a + 1 + f.length, g = u.length; h < g; h++) u[h] = u[h] + p;
        } else if (n.isFull(r)) this._content = r.text, this._lineOffsets = void 0;else throw new Error("Unknown change event received");
        this._version = t;
      }
      getLineOffsets() {
        return this._lineOffsets === void 0 && (this._lineOffsets = l_(this._content, !0)), this._lineOffsets;
      }
      positionAt(e) {
        e = Math.max(Math.min(e, this._content.length), 0);
        let t = this.getLineOffsets(),
          r = 0,
          i = t.length;
        if (i === 0) return {
          line: 0,
          character: e
        };
        for (; r < i;) {
          let o = Math.floor((r + i) / 2);
          t[o] > e ? i = o : r = o + 1;
        }
        let s = r - 1;
        return e = this.ensureBeforeEOL(e, t[s]), {
          line: s,
          character: e - t[s]
        };
      }
      offsetAt(e) {
        let t = this.getLineOffsets();
        if (e.line >= t.length) return this._content.length;
        if (e.line < 0) return 0;
        let r = t[e.line];
        if (e.character <= 0) return r;
        let i = e.line + 1 < t.length ? t[e.line + 1] : this._content.length,
          s = Math.min(r + e.character, i);
        return this.ensureBeforeEOL(s, r);
      }
      getLineRange(e) {
        let t = this.getLineOffsets();
        if (e >= t.length) {
          let o = t.length - 1;
          return {
            start: {
              line: o,
              character: 0
            },
            end: {
              line: o,
              character: this._content.length - t[o]
            }
          };
        } else if (e < 0) return {
          start: {
            line: 0,
            character: 0
          },
          end: {
            line: 0,
            character: 0
          }
        };
        let r = t[e],
          i = e + 1 < t.length ? t[e + 1] : this._content.length,
          s = this.ensureBeforeEOL(i, r);
        return {
          start: {
            line: e,
            character: 0
          },
          end: {
            line: e,
            character: s - r
          }
        };
      }
      getEOLCharacters(e) {
        let t = this.getLineOffsets();
        if (e >= t.length) return "";
        if (e < 0) return "";
        let r = e + 1 < t.length ? t[e + 1] : this._content.length,
          i = this.ensureBeforeEOL(r, t[e]);
        return this._content.substring(i, r);
      }
      ensureBeforeEOL(e, t) {
        for (; e > t && d_(this._content.charCodeAt(e - 1));) e--;
        return e;
      }
      get lineCount() {
        return this.getLineOffsets().length;
      }
      static isIncremental(e) {
        let t = e;
        return t != null && typeof t.text == "string" && t.range !== void 0 && (t.rangeLength === void 0 || typeof t.rangeLength == "number");
      }
      static isFull(e) {
        let t = e;
        return t != null && typeof t.text == "string" && t.range === void 0 && t.rangeLength === void 0;
      }
    };
    (function (n) {
      function e(i, s, o, a) {
        return new ta(i, s, o, a);
      }
      n.create = e;
      function t(i, s, o) {
        if (i instanceof ta) return i.update(s, o), i;
        throw new Error("TextDocument.update: document must be created by TextDocument.create");
      }
      n.update = t;
      function r(i, s) {
        let o = i.getText(),
          a = Sd(s.map(DP), (f, p) => {
            let h = f.range.start.line - p.range.start.line;
            return h === 0 ? f.range.start.character - p.range.start.character : h;
          }),
          c = 0,
          u = [];
        for (let f of a) {
          let p = i.offsetAt(f.range.start);
          if (p < c) throw new Error("Overlapping edit");
          p > c && u.push(o.substring(c, p)), f.newText.length && u.push(f.newText), c = i.offsetAt(f.range.end);
        }
        return u.push(o.substr(c)), u.join("");
      }
      n.applyEdits = r;
    })(Dd || (Dd = {}));
  });
var g_ = E(st => {
  "use strict";

  var SP = st && st.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    PP = st && st.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    RP = st && st.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && SP(t, e, r[i]);
        return PP(t, e), t;
      };
    })();
  Object.defineProperty(st, "__esModule", {
    value: !0
  });
  st.DidSaveTextDocumentFeature = st.WillSaveWaitUntilFeature = st.WillSaveFeature = st.DidChangeTextDocumentFeature = st.DidCloseTextDocumentFeature = st.DidOpenTextDocumentFeature = void 0;
  var et = require("vscode"),
    Oe = ue(),
    Ge = ye(),
    Li = RP(Ae()),
    TP = (p_(), Qi(h_)),
    Pd = class extends Ge.TextDocumentEventFeature {
      _syncedDocuments;
      _pendingOpenNotifications;
      _delayOpen;
      _pendingOpenListeners;
      constructor(e, t) {
        super(e, et.workspace.onDidOpenTextDocument, Oe.DidOpenTextDocumentNotification.type, () => e.middleware.didOpen, r => e.code2ProtocolConverter.asOpenTextDocumentParams(r), r => r, Ge.TextDocumentEventFeature.textDocumentFilter), this._syncedDocuments = t, this._pendingOpenNotifications = new Map(), this._delayOpen = e.clientOptions.textSynchronization?.delayOpenNotifications ?? !1;
      }
      async callback(e) {
        if (this._delayOpen) {
          if (!this.matches(e)) return;
          if (this._client.visibleDocuments.isVisible(e)) return super.callback(e);
          {
            let r = new qd(e);
            this._pendingOpenNotifications.set(r.uri.toString(), r);
          }
        } else return super.callback(e);
      }
      get openDocuments() {
        return this._syncedDocuments.values();
      }
      fillClientCapabilities(e) {
        (0, Ge.ensure)((0, Ge.ensure)(e, "textDocument"), "synchronization").dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = e.resolvedTextDocumentSync;
        t && r && r.openClose && this.register({
          id: Li.generateUuid(),
          registerOptions: {
            documentSelector: t
          }
        });
      }
      get registrationType() {
        return Oe.DidOpenTextDocumentNotification.type;
      }
      register(e) {
        if (super.register(e), !e.registerOptions.documentSelector) return;
        let t = this._client.protocol2CodeConverter.asDocumentSelector(e.registerOptions.documentSelector);
        if (et.workspace.textDocuments.forEach(r => {
          let i = r.uri.toString();
          if (!this._syncedDocuments.has(i) && et.languages.match(t, r) > 0 && !this._client.hasDedicatedTextSynchronizationFeature(r)) if (this._client.visibleDocuments.isVisible(r)) {
            let o = this._client.middleware,
              a = c => this._client.sendNotification(this._type, this._createParams(c));
            (o.didOpen ? o.didOpen(r, a) : a(r)).catch(c => {
              this._client.error(`Sending document notification ${this._type.method} failed`, c);
            }), this._syncedDocuments.set(i, r);
          } else this._pendingOpenNotifications.set(i, r);
        }), this._delayOpen && this._pendingOpenListeners === void 0) {
          this._pendingOpenListeners = [];
          let r = this._client.visibleDocuments;
          this._pendingOpenListeners.push(r.onClose(i => {
            for (let s of i) this._pendingOpenNotifications.delete(s.toString());
          })), this._pendingOpenListeners.push(r.onOpen(i => {
            for (let s of i) {
              let o = this._pendingOpenNotifications.get(s.toString());
              o !== void 0 && (super.callback(o).catch(a => {
                this._client.error(`Sending document notification ${this._type.method} failed`, a);
              }), this._pendingOpenNotifications.delete(s.toString()));
            }
          })), this._pendingOpenListeners.push(et.workspace.onDidCloseTextDocument(i => {
            this._pendingOpenNotifications.delete(i.uri.toString());
          }));
        }
      }
      async sendPendingOpenNotifications(e) {
        let t = Array.from(this._pendingOpenNotifications.values());
        this._pendingOpenNotifications.clear();
        let r = !1;
        for (let i of t) {
          if (e !== void 0 && i.uri.toString() === e) {
            r = !0;
            continue;
          }
          await super.callback(i);
        }
        return r;
      }
      getTextDocument(e) {
        return e;
      }
      notificationSent(e, t, r) {
        this._syncedDocuments.set(e.uri.toString(), e), super.notificationSent(e, t, r);
      }
      clear() {
        if (this._pendingOpenNotifications.clear(), this._pendingOpenListeners !== void 0) {
          for (let e of this._pendingOpenListeners) e.dispose();
          this._pendingOpenListeners = void 0;
        }
        super.clear();
      }
    };
  st.DidOpenTextDocumentFeature = Pd;
  var Rd = class extends Ge.TextDocumentEventFeature {
    _syncedDocuments;
    _pendingTextDocumentChanges;
    constructor(e, t, r) {
      super(e, et.workspace.onDidCloseTextDocument, Oe.DidCloseTextDocumentNotification.type, () => e.middleware.didClose, i => e.code2ProtocolConverter.asCloseTextDocumentParams(i), i => i, Ge.TextDocumentEventFeature.textDocumentFilter), this._syncedDocuments = t, this._pendingTextDocumentChanges = r;
    }
    get registrationType() {
      return Oe.DidCloseTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      (0, Ge.ensure)((0, Ge.ensure)(e, "textDocument"), "synchronization").dynamicRegistration = !0;
    }
    initialize(e, t) {
      let r = e.resolvedTextDocumentSync;
      t && r && r.openClose && this.register({
        id: Li.generateUuid(),
        registerOptions: {
          documentSelector: t
        }
      });
    }
    async callback(e) {
      await super.callback(e), this._pendingTextDocumentChanges.delete(e.uri.toString());
    }
    getTextDocument(e) {
      return e;
    }
    notificationSent(e, t, r) {
      this._syncedDocuments.delete(e.uri.toString()), super.notificationSent(e, t, r);
    }
    unregister(e) {
      let t = this._selectors.get(e);
      if (t === void 0) return;
      super.unregister(e);
      let r = this._selectors.values();
      this._syncedDocuments.forEach(i => {
        if (et.languages.match(t, i) > 0 && !this._selectorFilter(r, i) && !this._client.hasDedicatedTextSynchronizationFeature(i)) {
          let s = this._client.middleware,
            o = a => this._client.sendNotification(this._type, this._createParams(a));
          this._syncedDocuments.delete(i.uri.toString()), (s.didClose ? s.didClose(i, o) : o(i)).catch(a => {
            this._client.error(`Sending document notification ${this._type.method} failed`, a);
          });
        }
      });
    }
  };
  st.DidCloseTextDocumentFeature = Rd;
  var Td = class extends Ge.DynamicDocumentFeature {
    _listener;
    _changeData;
    _onAboutToSendNotification;
    _onNotificationSent;
    _onPendingChangeAdded;
    _pendingTextDocumentChanges;
    _syncKind;
    constructor(e, t) {
      super(e), this._changeData = new Map(), this._onAboutToSendNotification = new et.EventEmitter(), this._onNotificationSent = new et.EventEmitter(), this._onPendingChangeAdded = new et.EventEmitter(), this._pendingTextDocumentChanges = t, this._syncKind = Oe.TextDocumentSyncKind.None;
    }
    get onAboutToSendNotification() {
      return this._onAboutToSendNotification.event;
    }
    get onNotificationSent() {
      return this._onNotificationSent.event;
    }
    get onPendingChangeAdded() {
      return this._onPendingChangeAdded.event;
    }
    get syncKind() {
      return this._syncKind;
    }
    get registrationType() {
      return Oe.DidChangeTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      (0, Ge.ensure)((0, Ge.ensure)(e, "textDocument"), "synchronization").dynamicRegistration = !0;
    }
    initialize(e, t) {
      let r = e.resolvedTextDocumentSync;
      t && r && r.change !== void 0 && r.change !== Oe.TextDocumentSyncKind.None && this.register({
        id: Li.generateUuid(),
        registerOptions: Object.assign({}, {
          documentSelector: t
        }, {
          syncKind: r.change
        })
      });
    }
    register(e) {
      e.registerOptions.documentSelector && (this._listener || (this._listener = et.workspace.onDidChangeTextDocument(this.callback, this)), this._changeData.set(e.id, {
        syncKind: e.registerOptions.syncKind,
        documentSelector: this._client.protocol2CodeConverter.asDocumentSelector(e.registerOptions.documentSelector)
      }), this.updateSyncKind(e.registerOptions.syncKind));
    }
    *getDocumentSelectors() {
      for (let e of this._changeData.values()) yield e.documentSelector;
    }
    async callback(e) {
      if (e.contentChanges.length === 0) return;
      let t = e.document.uri,
        r = e.document.version,
        i = [];
      for (let s of this._changeData.values()) if (et.languages.match(s.documentSelector, e.document) > 0 && !this._client.hasDedicatedTextSynchronizationFeature(e.document)) {
        let o = this._client.middleware;
        if (s.syncKind === Oe.TextDocumentSyncKind.Incremental) {
          let a = async c => {
            let u = this._client.code2ProtocolConverter.asChangeTextDocumentParams(c, t, r);
            this.aboutToSendNotification(c.document, Oe.DidChangeTextDocumentNotification.type, u), await this._client.sendNotification(Oe.DidChangeTextDocumentNotification.type, u), this.notificationSent(c.document, Oe.DidChangeTextDocumentNotification.type, u);
          };
          i.push(o.didChange ? o.didChange(e, c => a(c)) : a(e));
        } else if (s.syncKind === Oe.TextDocumentSyncKind.Full) {
          let a = async c => {
            let u = c.document.uri.toString();
            this._pendingTextDocumentChanges.set(u, c.document), this._onPendingChangeAdded.fire();
          };
          i.push(o.didChange ? o.didChange(e, c => a(c)) : a(e));
        }
      }
      return Promise.all(i).then(void 0, s => {
        throw this._client.error(`Sending document notification ${Oe.DidChangeTextDocumentNotification.type.method} failed`, s), s;
      });
    }
    aboutToSendNotification(e, t, r) {
      this._onAboutToSendNotification.fire({
        textDocument: e,
        type: t,
        params: r
      });
    }
    notificationSent(e, t, r) {
      this._onNotificationSent.fire({
        textDocument: e,
        type: t,
        params: r
      });
    }
    unregister(e) {
      if (this._changeData.delete(e), this._changeData.size === 0) this._listener && (this._listener.dispose(), this._listener = void 0), this._syncKind = Oe.TextDocumentSyncKind.None;else {
        this._syncKind = Oe.TextDocumentSyncKind.None;
        for (let t of this._changeData.values()) if (this.updateSyncKind(t.syncKind), this._syncKind === Oe.TextDocumentSyncKind.Full) break;
      }
    }
    clear() {
      this._pendingTextDocumentChanges.clear(), this._changeData.clear(), this._syncKind = Oe.TextDocumentSyncKind.None, this._listener && (this._listener.dispose(), this._listener = void 0);
    }
    getPendingDocumentChanges(e) {
      if (this._pendingTextDocumentChanges.size === 0) return [];
      let t;
      if (e.size === 0) t = Array.from(this._pendingTextDocumentChanges.values()), this._pendingTextDocumentChanges.clear();else {
        t = [];
        for (let r of this._pendingTextDocumentChanges) e.has(r[0]) || (t.push(r[1]), this._pendingTextDocumentChanges.delete(r[0]));
      }
      return t;
    }
    getProvider(e) {
      for (let t of this._changeData.values()) if (et.languages.match(t.documentSelector, e) > 0) return {
        send: r => this.callback(r)
      };
    }
    updateSyncKind(e) {
      if (this._syncKind !== Oe.TextDocumentSyncKind.Full) switch (e) {
        case Oe.TextDocumentSyncKind.Full:
          this._syncKind = e;
          break;
        case Oe.TextDocumentSyncKind.Incremental:
          this._syncKind === Oe.TextDocumentSyncKind.None && (this._syncKind = Oe.TextDocumentSyncKind.Incremental);
          break;
      }
    }
  };
  st.DidChangeTextDocumentFeature = Td;
  var Od = class extends Ge.TextDocumentEventFeature {
    constructor(e) {
      super(e, et.workspace.onWillSaveTextDocument, Oe.WillSaveTextDocumentNotification.type, () => e.middleware.willSave, t => e.code2ProtocolConverter.asWillSaveTextDocumentParams(t), t => t.document, (t, r) => Ge.TextDocumentEventFeature.textDocumentFilter(t, r.document));
    }
    get registrationType() {
      return Oe.WillSaveTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      let t = (0, Ge.ensure)((0, Ge.ensure)(e, "textDocument"), "synchronization");
      t.willSave = !0;
    }
    initialize(e, t) {
      let r = e.resolvedTextDocumentSync;
      t && r && r.willSave && this.register({
        id: Li.generateUuid(),
        registerOptions: {
          documentSelector: t
        }
      });
    }
    getTextDocument(e) {
      return e.document;
    }
  };
  st.WillSaveFeature = Od;
  var Ed = class extends Ge.DynamicDocumentFeature {
    _listener;
    _selectors;
    constructor(e) {
      super(e), this._selectors = new Map();
    }
    getDocumentSelectors() {
      return this._selectors.values();
    }
    get registrationType() {
      return Oe.WillSaveTextDocumentWaitUntilRequest.type;
    }
    fillClientCapabilities(e) {
      let t = (0, Ge.ensure)((0, Ge.ensure)(e, "textDocument"), "synchronization");
      t.willSaveWaitUntil = !0;
    }
    initialize(e, t) {
      let r = e.resolvedTextDocumentSync;
      t && r && r.willSaveWaitUntil && this.register({
        id: Li.generateUuid(),
        registerOptions: {
          documentSelector: t
        }
      });
    }
    register(e) {
      e.registerOptions.documentSelector && (this._listener || (this._listener = et.workspace.onWillSaveTextDocument(this.callback, this)), this._selectors.set(e.id, this._client.protocol2CodeConverter.asDocumentSelector(e.registerOptions.documentSelector)));
    }
    callback(e) {
      if (Ge.TextDocumentEventFeature.textDocumentFilter(this._selectors.values(), e.document) && !this._client.hasDedicatedTextSynchronizationFeature(e.document)) {
        let t = this._client.middleware,
          r = i => this._client.sendRequest(Oe.WillSaveTextDocumentWaitUntilRequest.type, this._client.code2ProtocolConverter.asWillSaveTextDocumentParams(i)).then(async s => {
            let o = await this._client.protocol2CodeConverter.asTextEdits(s);
            return o === void 0 ? [] : o;
          });
        e.waitUntil(t.willSaveWaitUntil ? t.willSaveWaitUntil(e, r) : r(e));
      }
    }
    unregister(e) {
      this._selectors.delete(e), this._selectors.size === 0 && this._listener && (this._listener.dispose(), this._listener = void 0);
    }
    clear() {
      this._selectors.clear(), this._listener && (this._listener.dispose(), this._listener = void 0);
    }
  };
  st.WillSaveWaitUntilFeature = Ed;
  var xd = class extends Ge.TextDocumentEventFeature {
    _includeText;
    constructor(e) {
      super(e, et.workspace.onDidSaveTextDocument, Oe.DidSaveTextDocumentNotification.type, () => e.middleware.didSave, t => e.code2ProtocolConverter.asSaveTextDocumentParams(t, this._includeText), t => t, Ge.TextDocumentEventFeature.textDocumentFilter), this._includeText = !1;
    }
    get registrationType() {
      return Oe.DidSaveTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      (0, Ge.ensure)((0, Ge.ensure)(e, "textDocument"), "synchronization").didSave = !0;
    }
    initialize(e, t) {
      let r = e.resolvedTextDocumentSync;
      if (t && r && r.save) {
        let i = typeof r.save == "boolean" ? {
          includeText: !1
        } : {
          includeText: !!r.save.includeText
        };
        this.register({
          id: Li.generateUuid(),
          registerOptions: Object.assign({}, {
            documentSelector: t
          }, i)
        });
      }
    }
    register(e) {
      this._includeText = !!e.registerOptions.includeText, super.register(e);
    }
    getTextDocument(e) {
      return e;
    }
  };
  st.DidSaveTextDocumentFeature = xd;
  var OP = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?";
  function EP(n = "") {
    let e = "(-?\\d*\\.\\d\\w*)|([^";
    for (let t of OP) n.indexOf(t) >= 0 || (e += "\\" + t);
    return e += "\\s]+)", new RegExp(e, "g");
  }
  var xP = EP(),
    qd = class n {
      _extTextDocument;
      _capturedTextDocument;
      _content;
      _uri;
      _fileName;
      _languageId;
      _version;
      _eol;
      _isUntitled;
      _encoding;
      _isDirty;
      _isClosed;
      constructor(e) {
        this._extTextDocument = e, this._content = e.getText(), this._uri = e.uri, this._fileName = e.fileName, this._languageId = e.languageId, this._version = e.version, this._eol = e.eol, this._isUntitled = e.isUntitled, this._encoding = e.encoding, this._isDirty = e.isDirty, this._isClosed = e.isClosed, this._capturedTextDocument = TP.TextDocument.create(this._uri.toString(), this._languageId, this._version, this._content);
      }
      get uri() {
        return this._uri;
      }
      get languageId() {
        return this._languageId;
      }
      get version() {
        return this._version;
      }
      get eol() {
        return this._eol;
      }
      get isUntitled() {
        return this._isUntitled;
      }
      get encoding() {
        return this._encoding;
      }
      get fileName() {
        return this._fileName;
      }
      get isDirty() {
        return this._isDirty;
      }
      get isClosed() {
        return this._isClosed;
      }
      save() {
        return this.version === this._extTextDocument.version ? this._extTextDocument.save() : Promise.resolve(!1);
      }
      get lineCount() {
        return this._capturedTextDocument.lineCount;
      }
      offsetAt(e) {
        return this._capturedTextDocument.offsetAt(e);
      }
      positionAt(e) {
        let t = this._capturedTextDocument.positionAt(e);
        return new et.Position(t.line, t.character);
      }
      getText(e) {
        return this._capturedTextDocument.getText(e);
      }
      lineAt(e) {
        let t = typeof e == "number" ? e : this.validatePosition(e).line;
        if (t < 0 || t >= this.lineCount) throw new RangeError(`Illegal value for line: ${t}`);
        let r = this._capturedTextDocument.getLineRange(t),
          i = this._capturedTextDocument.getText(r),
          s = i.search(/\S/),
          o = new et.Range(r.start.line, r.start.character, r.end.line, r.end.character),
          a = t + 1 < this.lineCount ? new et.Range(o.start.line, o.start.character, t + 1, 0) : o;
        return {
          lineNumber: t,
          text: i,
          range: o,
          rangeIncludingLineBreak: a,
          firstNonWhitespaceCharacterIndex: s === -1 ? i.length : s,
          isEmptyOrWhitespace: s === -1
        };
      }
      getWordRangeAtPosition(e, t) {
        let r = this.validatePosition(e).line,
          i = this.lineAt(r).text,
          s = n.getWordRegExp(t),
          o;
        for (s.lastIndex = 0; (o = s.exec(i)) !== null;) if (o.index <= e.character && s.lastIndex >= e.character) return new et.Range(r, o.index, r, s.lastIndex);
      }
      validateRange(e) {
        let t = this.validatePosition(e.start),
          r = this.validatePosition(e.end);
        return t === e.start && r === e.end ? e : new et.Range(t.line, t.character, r.line, r.character);
      }
      validatePosition(e) {
        let t = Math.min(Math.max(e.line, 0), this.lineCount - 1),
          r = this._capturedTextDocument.getLineRange(t),
          i = Math.min(Math.max(e.character, 0), r.end.character);
        return t === e.line && i === e.character ? e : new et.Position(t, i);
      }
      static getWordRegExp(e) {
        let t = e ?? xP;
        if (t.flags.includes("g")) return t;
        let r = `${t.flags}g`;
        return new RegExp(t.source, r);
      }
    };
});
var m_ = E(Rn => {
  "use strict";

  var qP = Rn && Rn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    MP = Rn && Rn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    IP = Rn && Rn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && qP(t, e, r[i]);
        return MP(t, e), t;
      };
    })();
  Object.defineProperty(Rn, "__esModule", {
    value: !0
  });
  Rn.CompletionItemFeature = void 0;
  var NP = require("vscode"),
    me = ue(),
    Md = ye(),
    jP = IP(Ae()),
    FP = [me.CompletionItemKind.Text, me.CompletionItemKind.Method, me.CompletionItemKind.Function, me.CompletionItemKind.Constructor, me.CompletionItemKind.Field, me.CompletionItemKind.Variable, me.CompletionItemKind.Class, me.CompletionItemKind.Interface, me.CompletionItemKind.Module, me.CompletionItemKind.Property, me.CompletionItemKind.Unit, me.CompletionItemKind.Value, me.CompletionItemKind.Enum, me.CompletionItemKind.Keyword, me.CompletionItemKind.Snippet, me.CompletionItemKind.Color, me.CompletionItemKind.File, me.CompletionItemKind.Reference, me.CompletionItemKind.Folder, me.CompletionItemKind.EnumMember, me.CompletionItemKind.Constant, me.CompletionItemKind.Struct, me.CompletionItemKind.Event, me.CompletionItemKind.Operator, me.CompletionItemKind.TypeParameter],
    Id = class extends Md.TextDocumentLanguageFeature {
      labelDetailsSupport;
      constructor(e) {
        super(e, me.CompletionRequest.type), this.labelDetailsSupport = new Map();
      }
      fillClientCapabilities(e) {
        let t = (0, Md.ensure)((0, Md.ensure)(e, "textDocument"), "completion");
        t.dynamicRegistration = !0, t.contextSupport = !0, t.completionItem = {
          snippetSupport: !0,
          commitCharactersSupport: !0,
          documentationFormat: [me.MarkupKind.Markdown, me.MarkupKind.PlainText],
          deprecatedSupport: !0,
          preselectSupport: !0,
          tagSupport: {
            valueSet: [me.CompletionItemTag.Deprecated]
          },
          insertReplaceSupport: !0,
          resolveSupport: {
            properties: ["documentation", "detail", "additionalTextEdits"]
          },
          insertTextModeSupport: {
            valueSet: [me.InsertTextMode.asIs, me.InsertTextMode.adjustIndentation]
          },
          labelDetailsSupport: !0
        }, t.insertTextMode = me.InsertTextMode.adjustIndentation, t.completionItemKind = {
          valueSet: FP
        }, t.completionList = {
          itemDefaults: ["commitCharacters", "editRange", "insertTextFormat", "insertTextMode", "data"],
          applyKindSupport: !0
        };
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.completionProvider);
        r && this.register({
          id: jP.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e, t) {
        this.labelDetailsSupport.set(t, !!e.completionItem?.labelDetailsSupport);
        let r = e.triggerCharacters ?? [],
          i = e.allCommitCharacters,
          s = e.documentSelector,
          o = {
            provideCompletionItems: (a, c, u, f) => {
              let p = this._client,
                h = this._client.middleware,
                g = (y, _, D, S) => p.sendRequest(me.CompletionRequest.type, p.code2ProtocolConverter.asCompletionParams(y, _, D), S).then(C => S.isCancellationRequested ? null : p.protocol2CodeConverter.asCompletionResult(C, i, S), C => p.handleFailedRequest(me.CompletionRequest.type, S, C, null));
              return h.provideCompletionItem ? h.provideCompletionItem(a, c, f, u, g) : g(a, c, f, u);
            },
            resolveCompletionItem: e.resolveProvider ? (a, c) => {
              let u = this._client,
                f = this._client.middleware,
                p = (h, g) => u.sendRequest(me.CompletionResolveRequest.type, u.code2ProtocolConverter.asCompletionItem(h, !!this.labelDetailsSupport.get(t)), g).then(y => g.isCancellationRequested ? null : u.protocol2CodeConverter.asCompletionItem(y), y => u.handleFailedRequest(me.CompletionResolveRequest.type, g, y, h));
              return f.resolveCompletionItem ? f.resolveCompletionItem(a, c, p) : p(a, c);
            } : void 0
          };
        return [NP.languages.registerCompletionItemProvider(this._client.protocol2CodeConverter.asDocumentSelector(s), o, ...r), o];
      }
    };
  Rn.CompletionItemFeature = Id;
});
var y_ = E(Tn => {
  "use strict";

  var LP = Tn && Tn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    AP = Tn && Tn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    kP = Tn && Tn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && LP(t, e, r[i]);
        return AP(t, e), t;
      };
    })();
  Object.defineProperty(Tn, "__esModule", {
    value: !0
  });
  Tn.HoverFeature = void 0;
  var $P = require("vscode"),
    Ps = ue(),
    Nd = ye(),
    HP = kP(Ae()),
    jd = class extends Nd.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Ps.HoverRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Nd.ensure)((0, Nd.ensure)(e, "textDocument"), "hover");
        t.dynamicRegistration = !0, t.contentFormat = [Ps.MarkupKind.Markdown, Ps.MarkupKind.PlainText];
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.hoverProvider);
        r && this.register({
          id: HP.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideHover: (i, s, o) => {
              let a = this._client,
                c = (f, p, h) => a.sendRequest(Ps.HoverRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, p), h).then(g => h.isCancellationRequested ? null : a.protocol2CodeConverter.asHover(g), g => a.handleFailedRequest(Ps.HoverRequest.type, h, g, null)),
                u = a.middleware;
              return u.provideHover ? u.provideHover(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return $P.languages.registerHoverProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  Tn.HoverFeature = jd;
});