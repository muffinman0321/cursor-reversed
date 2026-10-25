var sa,
  xd,
  w_ = sp(() => {
    "use strict";

    sa = class n {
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
          let i = b_(r.range),
            s = this.offsetAt(i.start),
            o = this.offsetAt(i.end);
          this._content = this._content.substring(0, s) + r.text + this._content.substring(o, this._content.length);
          let a = Math.max(i.start.line, 0),
            c = Math.max(i.end.line, 0),
            l = this._lineOffsets,
            d = __(r.text, !1, s);
          if (c - a === d.length) for (let p = 0, m = d.length; p < m; p++) l[p + a + 1] = d[p];else d.length < 1e4 ? l.splice(a + 1, c - a, ...d) : this._lineOffsets = l = l.slice(0, a + 1).concat(d, l.slice(c + 1));
          let h = r.text.length - (o - s);
          if (h !== 0) for (let p = a + 1 + d.length, m = l.length; p < m; p++) l[p] = l[p] + h;
        } else if (n.isFull(r)) this._content = r.text, this._lineOffsets = void 0;else throw new Error("Unknown change event received");
        this._version = t;
      }
      getLineOffsets() {
        return this._lineOffsets === void 0 && (this._lineOffsets = __(this._content, !0)), this._lineOffsets;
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
        for (; e > t && v_(this._content.charCodeAt(e - 1));) e--;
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
        return new sa(i, s, o, a);
      }
      n.create = e;
      function t(i, s, o) {
        if (i instanceof sa) return i.update(s, o), i;
        throw new Error("TextDocument.update: document must be created by TextDocument.create");
      }
      n.update = t;
      function r(i, s) {
        let o = i.getText(),
          a = qd(s.map(MP), (d, h) => {
            let p = d.range.start.line - h.range.start.line;
            return p === 0 ? d.range.start.character - h.range.start.character : p;
          }),
          c = 0,
          l = [];
        for (let d of a) {
          let h = i.offsetAt(d.range.start);
          if (h < c) throw new Error("Overlapping edit");
          h > c && l.push(o.substring(c, h)), d.newText.length && l.push(d.newText), c = i.offsetAt(d.range.end);
        }
        return l.push(o.substr(c)), l.join("");
      }
      n.applyEdits = r;
    })(xd || (xd = {}));
  });
var S_ = I(nt => {
  "use strict";

  var IP = nt && nt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    jP = nt && nt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    NP = nt && nt.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && IP(t, e, r[i]);
        return jP(t, e), t;
      };
    })();
  Object.defineProperty(nt, "__esModule", {
    value: !0
  });
  nt.DidSaveTextDocumentFeature = nt.WillSaveWaitUntilFeature = nt.WillSaveFeature = nt.DidChangeTextDocumentFeature = nt.DidCloseTextDocumentFeature = nt.DidOpenTextDocumentFeature = void 0;
  var Qe = require("vscode"),
    Re = ae(),
    Ke = ye(),
    Ai = NP(Fe()),
    FP = (w_(), Zi(C_)),
    Md = class extends Ke.TextDocumentEventFeature {
      _syncedDocuments;
      _pendingOpenNotifications;
      _delayOpen;
      _pendingOpenListeners;
      constructor(e, t) {
        super(e, Qe.workspace.onDidOpenTextDocument, Re.DidOpenTextDocumentNotification.type, () => e.middleware.didOpen, r => e.code2ProtocolConverter.asOpenTextDocumentParams(r), r => r, Ke.TextDocumentEventFeature.textDocumentFilter), this._syncedDocuments = t, this._pendingOpenNotifications = new Map(), this._delayOpen = e.clientOptions.textSynchronization?.delayOpenNotifications ?? !1;
      }
      async callback(e) {
        if (this._delayOpen) {
          if (!this.matches(e)) return;
          if (this._client.visibleDocuments.isVisible(e)) return super.callback(e);
          {
            let r = new Ad(e);
            this._pendingOpenNotifications.set(r.uri.toString(), r);
          }
        } else return super.callback(e);
      }
      get openDocuments() {
        return this._syncedDocuments.values();
      }
      fillClientCapabilities(e) {
        (0, Ke.ensure)((0, Ke.ensure)(e, "textDocument"), "synchronization").dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = e.resolvedTextDocumentSync;
        t && r && r.openClose && this.register({
          id: Ai.generateUuid(),
          registerOptions: {
            documentSelector: t
          }
        });
      }
      get registrationType() {
        return Re.DidOpenTextDocumentNotification.type;
      }
      register(e) {
        if (super.register(e), !e.registerOptions.documentSelector) return;
        let t = this._client.protocol2CodeConverter.asDocumentSelector(e.registerOptions.documentSelector);
        if (Qe.workspace.textDocuments.forEach(r => {
          let i = r.uri.toString();
          if (!this._syncedDocuments.has(i) && Qe.languages.match(t, r) > 0 && !this._client.hasDedicatedTextSynchronizationFeature(r)) if (this._client.visibleDocuments.isVisible(r)) {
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
          })), this._pendingOpenListeners.push(Qe.workspace.onDidCloseTextDocument(i => {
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
  nt.DidOpenTextDocumentFeature = Md;
  var Id = class extends Ke.TextDocumentEventFeature {
    _syncedDocuments;
    _pendingTextDocumentChanges;
    constructor(e, t, r) {
      super(e, Qe.workspace.onDidCloseTextDocument, Re.DidCloseTextDocumentNotification.type, () => e.middleware.didClose, i => e.code2ProtocolConverter.asCloseTextDocumentParams(i), i => i, Ke.TextDocumentEventFeature.textDocumentFilter), this._syncedDocuments = t, this._pendingTextDocumentChanges = r;
    }
    get registrationType() {
      return Re.DidCloseTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      (0, Ke.ensure)((0, Ke.ensure)(e, "textDocument"), "synchronization").dynamicRegistration = !0;
    }
    initialize(e, t) {
      let r = e.resolvedTextDocumentSync;
      t && r && r.openClose && this.register({
        id: Ai.generateUuid(),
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
        if (Qe.languages.match(t, i) > 0 && !this._selectorFilter(r, i) && !this._client.hasDedicatedTextSynchronizationFeature(i)) {
          let s = this._client.middleware,
            o = a => this._client.sendNotification(this._type, this._createParams(a));
          this._syncedDocuments.delete(i.uri.toString()), (s.didClose ? s.didClose(i, o) : o(i)).catch(a => {
            this._client.error(`Sending document notification ${this._type.method} failed`, a);
          });
        }
      });
    }
  };
  nt.DidCloseTextDocumentFeature = Id;
  var jd = class extends Ke.DynamicDocumentFeature {
    _listener;
    _changeData;
    _onAboutToSendNotification;
    _onNotificationSent;
    _onPendingChangeAdded;
    _pendingTextDocumentChanges;
    _syncKind;
    constructor(e, t) {
      super(e), this._changeData = new Map(), this._onAboutToSendNotification = new Qe.EventEmitter(), this._onNotificationSent = new Qe.EventEmitter(), this._onPendingChangeAdded = new Qe.EventEmitter(), this._pendingTextDocumentChanges = t, this._syncKind = Re.TextDocumentSyncKind.None;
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
      return Re.DidChangeTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      (0, Ke.ensure)((0, Ke.ensure)(e, "textDocument"), "synchronization").dynamicRegistration = !0;
    }
    initialize(e, t) {
      let r = e.resolvedTextDocumentSync;
      t && r && r.change !== void 0 && r.change !== Re.TextDocumentSyncKind.None && this.register({
        id: Ai.generateUuid(),
        registerOptions: Object.assign({}, {
          documentSelector: t
        }, {
          syncKind: r.change
        })
      });
    }
    register(e) {
      e.registerOptions.documentSelector && (this._listener || (this._listener = Qe.workspace.onDidChangeTextDocument(this.callback, this)), this._changeData.set(e.id, {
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
      for (let s of this._changeData.values()) if (Qe.languages.match(s.documentSelector, e.document) > 0 && !this._client.hasDedicatedTextSynchronizationFeature(e.document)) {
        let o = this._client.middleware;
        if (s.syncKind === Re.TextDocumentSyncKind.Incremental) {
          let a = async c => {
            let l = this._client.code2ProtocolConverter.asChangeTextDocumentParams(c, t, r);
            this.aboutToSendNotification(c.document, Re.DidChangeTextDocumentNotification.type, l), await this._client.sendNotification(Re.DidChangeTextDocumentNotification.type, l), this.notificationSent(c.document, Re.DidChangeTextDocumentNotification.type, l);
          };
          i.push(o.didChange ? o.didChange(e, c => a(c)) : a(e));
        } else if (s.syncKind === Re.TextDocumentSyncKind.Full) {
          let a = async c => {
            let l = c.document.uri.toString();
            this._pendingTextDocumentChanges.set(l, c.document), this._onPendingChangeAdded.fire();
          };
          i.push(o.didChange ? o.didChange(e, c => a(c)) : a(e));
        }
      }
      return Promise.all(i).then(void 0, s => {
        throw this._client.error(`Sending document notification ${Re.DidChangeTextDocumentNotification.type.method} failed`, s), s;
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
      if (this._changeData.delete(e), this._changeData.size === 0) this._listener && (this._listener.dispose(), this._listener = void 0), this._syncKind = Re.TextDocumentSyncKind.None;else {
        this._syncKind = Re.TextDocumentSyncKind.None;
        for (let t of this._changeData.values()) if (this.updateSyncKind(t.syncKind), this._syncKind === Re.TextDocumentSyncKind.Full) break;
      }
    }
    clear() {
      this._pendingTextDocumentChanges.clear(), this._changeData.clear(), this._syncKind = Re.TextDocumentSyncKind.None, this._listener && (this._listener.dispose(), this._listener = void 0);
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
      for (let t of this._changeData.values()) if (Qe.languages.match(t.documentSelector, e) > 0) return {
        send: r => this.callback(r)
      };
    }
    updateSyncKind(e) {
      if (this._syncKind !== Re.TextDocumentSyncKind.Full) switch (e) {
        case Re.TextDocumentSyncKind.Full:
          this._syncKind = e;
          break;
        case Re.TextDocumentSyncKind.Incremental:
          this._syncKind === Re.TextDocumentSyncKind.None && (this._syncKind = Re.TextDocumentSyncKind.Incremental);
          break;
      }
    }
  };
  nt.DidChangeTextDocumentFeature = jd;
  var Nd = class extends Ke.TextDocumentEventFeature {
    constructor(e) {
      super(e, Qe.workspace.onWillSaveTextDocument, Re.WillSaveTextDocumentNotification.type, () => e.middleware.willSave, t => e.code2ProtocolConverter.asWillSaveTextDocumentParams(t), t => t.document, (t, r) => Ke.TextDocumentEventFeature.textDocumentFilter(t, r.document));
    }
    get registrationType() {
      return Re.WillSaveTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      let t = (0, Ke.ensure)((0, Ke.ensure)(e, "textDocument"), "synchronization");
      t.willSave = !0;
    }
    initialize(e, t) {
      let r = e.resolvedTextDocumentSync;
      t && r && r.willSave && this.register({
        id: Ai.generateUuid(),
        registerOptions: {
          documentSelector: t
        }
      });
    }
    getTextDocument(e) {
      return e.document;
    }
  };
  nt.WillSaveFeature = Nd;
  var Fd = class extends Ke.DynamicDocumentFeature {
    _listener;
    _selectors;
    constructor(e) {
      super(e), this._selectors = new Map();
    }
    getDocumentSelectors() {
      return this._selectors.values();
    }
    get registrationType() {
      return Re.WillSaveTextDocumentWaitUntilRequest.type;
    }
    fillClientCapabilities(e) {
      let t = (0, Ke.ensure)((0, Ke.ensure)(e, "textDocument"), "synchronization");
      t.willSaveWaitUntil = !0;
    }
    initialize(e, t) {
      let r = e.resolvedTextDocumentSync;
      t && r && r.willSaveWaitUntil && this.register({
        id: Ai.generateUuid(),
        registerOptions: {
          documentSelector: t
        }
      });
    }
    register(e) {
      e.registerOptions.documentSelector && (this._listener || (this._listener = Qe.workspace.onWillSaveTextDocument(this.callback, this)), this._selectors.set(e.id, this._client.protocol2CodeConverter.asDocumentSelector(e.registerOptions.documentSelector)));
    }
    callback(e) {
      if (Ke.TextDocumentEventFeature.textDocumentFilter(this._selectors.values(), e.document) && !this._client.hasDedicatedTextSynchronizationFeature(e.document)) {
        let t = this._client.middleware,
          r = i => this._client.sendRequest(Re.WillSaveTextDocumentWaitUntilRequest.type, this._client.code2ProtocolConverter.asWillSaveTextDocumentParams(i)).then(async s => {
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
  nt.WillSaveWaitUntilFeature = Fd;
  var Ld = class extends Ke.TextDocumentEventFeature {
    _includeText;
    constructor(e) {
      super(e, Qe.workspace.onDidSaveTextDocument, Re.DidSaveTextDocumentNotification.type, () => e.middleware.didSave, t => e.code2ProtocolConverter.asSaveTextDocumentParams(t, this._includeText), t => t, Ke.TextDocumentEventFeature.textDocumentFilter), this._includeText = !1;
    }
    get registrationType() {
      return Re.DidSaveTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      (0, Ke.ensure)((0, Ke.ensure)(e, "textDocument"), "synchronization").didSave = !0;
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
          id: Ai.generateUuid(),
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
  nt.DidSaveTextDocumentFeature = Ld;
  var LP = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?";
  function AP(n = "") {
    let e = "(-?\\d*\\.\\d\\w*)|([^";
    for (let t of LP) n.indexOf(t) >= 0 || (e += "\\" + t);
    return e += "\\s]+)", new RegExp(e, "g");
  }
  var kP = AP(),
    Ad = class n {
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
        this._extTextDocument = e, this._content = e.getText(), this._uri = e.uri, this._fileName = e.fileName, this._languageId = e.languageId, this._version = e.version, this._eol = e.eol, this._isUntitled = e.isUntitled, this._encoding = e.encoding, this._isDirty = e.isDirty, this._isClosed = e.isClosed, this._capturedTextDocument = FP.TextDocument.create(this._uri.toString(), this._languageId, this._version, this._content);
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
        return new Qe.Position(t.line, t.character);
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
          o = new Qe.Range(r.start.line, r.start.character, r.end.line, r.end.character),
          a = t + 1 < this.lineCount ? new Qe.Range(o.start.line, o.start.character, t + 1, 0) : o;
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
        for (s.lastIndex = 0; (o = s.exec(i)) !== null;) if (o.index <= e.character && s.lastIndex >= e.character) return new Qe.Range(r, o.index, r, s.lastIndex);
      }
      validateRange(e) {
        let t = this.validatePosition(e.start),
          r = this.validatePosition(e.end);
        return t === e.start && r === e.end ? e : new Qe.Range(t.line, t.character, r.line, r.character);
      }
      validatePosition(e) {
        let t = Math.min(Math.max(e.line, 0), this.lineCount - 1),
          r = this._capturedTextDocument.getLineRange(t),
          i = Math.min(Math.max(e.character, 0), r.end.character);
        return t === e.line && i === e.character ? e : new Qe.Position(t, i);
      }
      static getWordRegExp(e) {
        let t = e ?? kP;
        if (t.flags.includes("g")) return t;
        let r = `${t.flags}g`;
        return new RegExp(t.source, r);
      }
    };
});
var D_ = I(Dn => {
  "use strict";

  var $P = Dn && Dn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    HP = Dn && Dn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    UP = Dn && Dn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && $P(t, e, r[i]);
        return HP(t, e), t;
      };
    })();
  Object.defineProperty(Dn, "__esModule", {
    value: !0
  });
  Dn.CompletionItemFeature = void 0;
  var WP = require("vscode"),
    me = ae(),
    kd = ye(),
    zP = UP(Fe()),
    KP = [me.CompletionItemKind.Text, me.CompletionItemKind.Method, me.CompletionItemKind.Function, me.CompletionItemKind.Constructor, me.CompletionItemKind.Field, me.CompletionItemKind.Variable, me.CompletionItemKind.Class, me.CompletionItemKind.Interface, me.CompletionItemKind.Module, me.CompletionItemKind.Property, me.CompletionItemKind.Unit, me.CompletionItemKind.Value, me.CompletionItemKind.Enum, me.CompletionItemKind.Keyword, me.CompletionItemKind.Snippet, me.CompletionItemKind.Color, me.CompletionItemKind.File, me.CompletionItemKind.Reference, me.CompletionItemKind.Folder, me.CompletionItemKind.EnumMember, me.CompletionItemKind.Constant, me.CompletionItemKind.Struct, me.CompletionItemKind.Event, me.CompletionItemKind.Operator, me.CompletionItemKind.TypeParameter],
    $d = class extends kd.TextDocumentLanguageFeature {
      labelDetailsSupport;
      constructor(e) {
        super(e, me.CompletionRequest.type), this.labelDetailsSupport = new Map();
      }
      fillClientCapabilities(e) {
        let t = (0, kd.ensure)((0, kd.ensure)(e, "textDocument"), "completion");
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
          valueSet: KP
        }, t.completionList = {
          itemDefaults: ["commitCharacters", "editRange", "insertTextFormat", "insertTextMode", "data"],
          applyKindSupport: !0
        };
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.completionProvider);
        r && this.register({
          id: zP.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e, t) {
        this.labelDetailsSupport.set(t, !!e.completionItem?.labelDetailsSupport);
        let r = e.triggerCharacters ?? [],
          i = e.allCommitCharacters,
          s = e.documentSelector,
          o = {
            provideCompletionItems: (a, c, l, d) => {
              let h = this._client,
                p = this._client.middleware,
                m = (g, y, R, T) => h.sendRequest(me.CompletionRequest.type, h.code2ProtocolConverter.asCompletionParams(g, y, R), T).then(v => T.isCancellationRequested ? null : h.protocol2CodeConverter.asCompletionResult(v, i, T), v => h.handleFailedRequest(me.CompletionRequest.type, T, v, null));
              return p.provideCompletionItem ? p.provideCompletionItem(a, c, d, l, m) : m(a, c, d, l);
            },
            resolveCompletionItem: e.resolveProvider ? (a, c) => {
              let l = this._client,
                d = this._client.middleware,
                h = (p, m) => l.sendRequest(me.CompletionResolveRequest.type, l.code2ProtocolConverter.asCompletionItem(p, !!this.labelDetailsSupport.get(t)), m).then(g => m.isCancellationRequested ? null : l.protocol2CodeConverter.asCompletionItem(g), g => l.handleFailedRequest(me.CompletionResolveRequest.type, m, g, p));
              return d.resolveCompletionItem ? d.resolveCompletionItem(a, c, h) : h(a, c);
            } : void 0
          };
        return [WP.languages.registerCompletionItemProvider(this._client.protocol2CodeConverter.asDocumentSelector(s), o, ...r), o];
      }
    };
  Dn.CompletionItemFeature = $d;
});
var P_ = I(Pn => {
  "use strict";

  var BP = Pn && Pn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    GP = Pn && Pn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    VP = Pn && Pn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && BP(t, e, r[i]);
        return GP(t, e), t;
      };
    })();
  Object.defineProperty(Pn, "__esModule", {
    value: !0
  });
  Pn.HoverFeature = void 0;
  var XP = require("vscode"),
    Ts = ae(),
    Hd = ye(),
    JP = VP(Fe()),
    Ud = class extends Hd.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Ts.HoverRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Hd.ensure)((0, Hd.ensure)(e, "textDocument"), "hover");
        t.dynamicRegistration = !0, t.contentFormat = [Ts.MarkupKind.Markdown, Ts.MarkupKind.PlainText];
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.hoverProvider);
        r && this.register({
          id: JP.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideHover: (i, s, o) => {
              let a = this._client,
                c = (d, h, p) => a.sendRequest(Ts.HoverRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(d, h), p).then(m => p.isCancellationRequested ? null : a.protocol2CodeConverter.asHover(m), m => a.handleFailedRequest(Ts.HoverRequest.type, p, m, null)),
                l = a.middleware;
              return l.provideHover ? l.provideHover(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return XP.languages.registerHoverProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  Pn.HoverFeature = Ud;
});