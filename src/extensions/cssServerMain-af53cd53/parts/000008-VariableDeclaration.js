var Zf = $(Zi => {
  "use strict";

  Object.defineProperty(Zi, "__esModule", {
    value: !0
  });
  Zi.ProgressFeature = void 0;
  Zi.attachWorkDone = u_;
  Zi.attachPartialResult = f_;
  var $n = Re(),
    p_ = Ld(),
    Xi = class t {
      _connection;
      _token;
      static Instances = new Map();
      constructor(e, n) {
        this._connection = e, this._token = n, t.Instances.set(this._token, this);
      }
      begin(e, n, i, r) {
        let s = {
          kind: "begin",
          title: e,
          message: i,
          cancellable: r
        };
        typeof n == "number" && (s.percentage = Math.round(n)), this._connection.sendProgress($n.WorkDoneProgress.type, this._token, s);
      }
      report(e, n) {
        let i = {
          kind: "report"
        };
        typeof e == "number" ? (i.percentage = Math.round(e), n !== void 0 && (i.message = n)) : i.message = e, this._connection.sendProgress($n.WorkDoneProgress.type, this._token, i);
      }
      done() {
        t.Instances.delete(this._token), this._connection.sendProgress($n.WorkDoneProgress.type, this._token, {
          kind: "end"
        });
      }
    },
    xa = class extends Xi {
      _source;
      constructor(e, n) {
        super(e, n), this._source = new $n.CancellationTokenSource();
      }
      get token() {
        return this._source.token;
      }
      done() {
        this._source.dispose(), super.done();
      }
      cancel() {
        this._source.cancel();
      }
    },
    ts = class {
      constructor() {}
      begin() {}
      report() {}
      done() {}
    },
    Aa = class extends ts {
      _source;
      constructor() {
        super(), this._source = new $n.CancellationTokenSource();
      }
      get token() {
        return this._source.token;
      }
      done() {
        this._source.dispose();
      }
      cancel() {
        this._source.cancel();
      }
    };
  function u_(t, e) {
    if (e === void 0 || e.workDoneToken === void 0) return new ts();
    let n = e.workDoneToken;
    return delete e.workDoneToken, new Xi(t, n);
  }
  var m_ = t => class extends t {
    _progressSupported;
    constructor() {
      super(), this._progressSupported = !1;
    }
    initialize(e) {
      super.initialize(e), e?.window?.workDoneProgress === !0 && (this._progressSupported = !0, this.connection.onNotification($n.WorkDoneProgressCancelNotification.type, n => {
        let i = Xi.Instances.get(n.token);
        (i instanceof xa || i instanceof Aa) && i.cancel();
      }));
    }
    attachWorkDoneProgress(e) {
      return e === void 0 ? new ts() : new Xi(this.connection, e);
    }
    createWorkDoneProgress() {
      if (this._progressSupported) {
        let e = (0, p_.generateUuid)();
        return this.connection.sendRequest($n.WorkDoneProgressCreateRequest.type, {
          token: e
        }).then(() => new xa(this.connection, e));
      } else return Promise.resolve(new Aa());
    }
  };
  Zi.ProgressFeature = m_;
  var qd;
  (function (t) {
    t.type = new $n.ProgressType();
  })(qd || (qd = {}));
  var jd = class {
    _connection;
    _token;
    constructor(e, n) {
      this._connection = e, this._token = n;
    }
    report(e) {
      this._connection.sendProgress(qd.type, this._token, e);
    }
  };
  function f_(t, e) {
    if (e === void 0 || e.partialResultToken === void 0) return;
    let n = e.partialResultToken;
    return delete e.partialResultToken, new jd(t, n);
  }
});
var Qf = $(Xt => {
  "use strict";

  var b_ = Xt && Xt.__createBinding || (Object.create ? (function (t, e, n, i) {
      i === void 0 && (i = n);
      var r = Object.getOwnPropertyDescriptor(e, n);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, i, r);
    }) : (function (t, e, n, i) {
      i === void 0 && (i = n), t[i] = e[n];
    })),
    g_ = Xt && Xt.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    w_ = Xt && Xt.__importStar || (function () {
      var t = function (e) {
        return t = Object.getOwnPropertyNames || function (n) {
          var i = [];
          for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (i[i.length] = r);
          return i;
        }, t(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var n = {};
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && b_(n, e, i[r]);
        return g_(n, e), n;
      };
    })();
  Object.defineProperty(Xt, "__esModule", {
    value: !0
  });
  Xt.ConfigurationFeature = void 0;
  var __ = Re(),
    S_ = w_(Ps()),
    y_ = t => class extends t {
      getConfiguration(e) {
        return e ? S_.string(e) ? this._getConfiguration({
          section: e
        }) : this._getConfiguration(e) : this._getConfiguration({});
      }
      _getConfiguration(e) {
        let n = {
          items: Array.isArray(e) ? e : [e]
        };
        return this.connection.sendRequest(__.ConfigurationRequest.type, n).then(i => Array.isArray(i) ? Array.isArray(e) ? i : i[0] : Array.isArray(e) ? [] : null);
      }
    };
  Xt.ConfigurationFeature = y_;
});
var eb = $(ka => {
  "use strict";

  Object.defineProperty(ka, "__esModule", {
    value: !0
  });
  ka.WorkspaceFoldersFeature = void 0;
  var Ea = Re(),
    v_ = t => class extends t {
      _onDidChangeWorkspaceFolders;
      _unregistration;
      _notificationIsAutoRegistered;
      constructor() {
        super(), this._notificationIsAutoRegistered = !1;
      }
      initialize(e) {
        super.initialize(e);
        let n = e.workspace;
        n && n.workspaceFolders && (this._onDidChangeWorkspaceFolders = new Ea.Emitter(), this.connection.onNotification(Ea.DidChangeWorkspaceFoldersNotification.type, i => {
          this._onDidChangeWorkspaceFolders.fire(i.event);
        }));
      }
      fillServerCapabilities(e) {
        super.fillServerCapabilities(e);
        let n = e.workspace?.workspaceFolders?.changeNotifications;
        this._notificationIsAutoRegistered = n === !0 || typeof n == "string";
      }
      getWorkspaceFolders() {
        return this.connection.sendRequest(Ea.WorkspaceFoldersRequest.type);
      }
      get onDidChangeWorkspaceFolders() {
        if (!this._onDidChangeWorkspaceFolders) throw new Error("Client doesn't support sending workspace folder change events.");
        return !this._notificationIsAutoRegistered && !this._unregistration && (this._unregistration = this.connection.client.register(Ea.DidChangeWorkspaceFoldersNotification.type)), this._onDidChangeWorkspaceFolders.event;
      }
    };
  ka.WorkspaceFoldersFeature = v_;
});
var tb = $(Ma => {
  "use strict";

  Object.defineProperty(Ma, "__esModule", {
    value: !0
  });
  Ma.CallHierarchyFeature = void 0;
  var $d = Re(),
    F_ = t => class extends t {
      get callHierarchy() {
        return {
          onPrepare: e => this.connection.onRequest($d.CallHierarchyPrepareRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n), void 0)),
          onIncomingCalls: e => {
            let n = $d.CallHierarchyIncomingCallsRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          },
          onOutgoingCalls: e => {
            let n = $d.CallHierarchyOutgoingCallsRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          }
        };
      }
    };
  Ma.CallHierarchyFeature = F_;
});
var Bd = $(Un => {
  "use strict";

  Object.defineProperty(Un, "__esModule", {
    value: !0
  });
  Un.SemanticTokensBuilder = Un.SemanticTokensDiff = Un.SemanticTokensFeature = void 0;
  var Ra = Re(),
    C_ = t => class extends t {
      get semanticTokens() {
        return {
          refresh: () => this.connection.sendRequest(Ra.SemanticTokensRefreshRequest.type),
          on: e => {
            let n = Ra.SemanticTokensRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          },
          onDelta: e => {
            let n = Ra.SemanticTokensDeltaRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          },
          onRange: e => {
            let n = Ra.SemanticTokensRangeRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          }
        };
      }
    };
  Un.SemanticTokensFeature = C_;
  var Da = class {
    originalSequence;
    modifiedSequence;
    constructor(e, n) {
      this.originalSequence = e, this.modifiedSequence = n;
    }
    computeDiff() {
      let e = this.originalSequence.length,
        n = this.modifiedSequence.length,
        i = 0;
      for (; i < n && i < e && this.originalSequence[i] === this.modifiedSequence[i];) i++;
      if (i < n && i < e) {
        let r = e - 1,
          s = n - 1;
        for (; r >= i && s >= i && this.originalSequence[r] === this.modifiedSequence[s];) r--, s--;
        (r < i || s < i) && (r++, s++);
        let a = r - i + 1,
          o = this.modifiedSequence.slice(i, s + 1);
        return o.length === 1 && o[0] === this.originalSequence[r] ? [{
          start: i,
          deleteCount: a - 1
        }] : [{
          start: i,
          deleteCount: a,
          data: o
        }];
      } else return i < n ? [{
        start: i,
        deleteCount: 0,
        data: this.modifiedSequence.slice(i)
      }] : i < e ? [{
        start: i,
        deleteCount: e - i
      }] : [];
    }
  };
  Un.SemanticTokensDiff = Da;
  var Ud = class t {
    _id;
    _prevLine;
    _prevChar;
    _dataIsSortedAndDeltaEncoded;
    _data;
    _dataNonDelta;
    _dataLen;
    _prevData;
    constructor() {
      this._prevData = void 0, this.initialize();
    }
    initialize() {
      this._id = Date.now(), this._prevLine = 0, this._prevChar = 0, this._data = [], this._dataNonDelta = [], this._dataLen = 0, this._dataIsSortedAndDeltaEncoded = !0;
    }
    push(e, n, i, r, s) {
      this._dataIsSortedAndDeltaEncoded && (e < this._prevLine || e === this._prevLine && n < this._prevChar) && (this._dataIsSortedAndDeltaEncoded = !1, this._dataNonDelta = t._deltaDecode(this._data));
      let a = e,
        o = n;
      this._dataIsSortedAndDeltaEncoded && this._dataLen > 0 && (a -= this._prevLine, a === 0 && (o -= this._prevChar));
      let l = this._dataIsSortedAndDeltaEncoded ? this._data : this._dataNonDelta;
      l[this._dataLen++] = a, l[this._dataLen++] = o, l[this._dataLen++] = i, l[this._dataLen++] = r, l[this._dataLen++] = s, this._prevLine = e, this._prevChar = n;
    }
    get id() {
      return this._id.toString();
    }
    static _deltaDecode(e) {
      let n = e.length / 5 | 0,
        i = 0,
        r = 0,
        s = [];
      for (let a = 0; a < n; a++) {
        let o = 5 * a,
          l = e[o],
          c = e[o + 1];
        l === 0 ? (l = i, c += r) : l += i;
        let h = e[o + 2],
          m = e[o + 3],
          w = e[o + 4];
        s[o + 0] = l, s[o + 1] = c, s[o + 2] = h, s[o + 3] = m, s[o + 4] = w, i = l, r = c;
      }
      return s;
    }
    static _sortAndDeltaEncode(e) {
      let n = [],
        i = e.length / 5 | 0;
      for (let o = 0; o < i; o++) n[o] = o;
      n.sort((o, l) => {
        let c = e[5 * o],
          h = e[5 * l];
        if (c === h) {
          let m = e[5 * o + 1],
            w = e[5 * l + 1];
          return m - w;
        }
        return c - h;
      });
      let r = [],
        s = 0,
        a = 0;
      for (let o = 0; o < i; o++) {
        let l = 5 * n[o],
          c = e[l + 0],
          h = e[l + 1],
          m = e[l + 2],
          w = e[l + 3],
          y = e[l + 4],
          O = c - s,
          H = O === 0 ? h - a : h,
          oe = 5 * o;
        r[oe + 0] = O, r[oe + 1] = H, r[oe + 2] = m, r[oe + 3] = w, r[oe + 4] = y, s = c, a = h;
      }
      return r;
    }
    getFinalDataDelta() {
      return this._dataIsSortedAndDeltaEncoded ? this._data : t._sortAndDeltaEncode(this._dataNonDelta);
    }
    previousResult(e) {
      this.id === e && (this._prevData = this.getFinalDataDelta()), this.initialize();
    }
    build() {
      return this._prevData = void 0, {
        resultId: this.id,
        data: this.getFinalDataDelta()
      };
    }
    canBuildEdits() {
      return this._prevData !== void 0;
    }
    buildEdits() {
      return this._prevData !== void 0 ? {
        resultId: this.id,
        edits: new Da(this._prevData, this.getFinalDataDelta()).computeDiff()
      } : this.build();
    }
  };
  Un.SemanticTokensBuilder = Ud;
});
var nb = $(Pa => {
  "use strict";

  Object.defineProperty(Pa, "__esModule", {
    value: !0
  });
  Pa.ShowDocumentFeature = void 0;
  var x_ = Re(),
    A_ = t => class extends t {
      showDocument(e) {
        return this.connection.sendRequest(x_.ShowDocumentRequest.type, e);
      }
    };
  Pa.ShowDocumentFeature = A_;
});
var ib = $(Oa => {
  "use strict";

  Object.defineProperty(Oa, "__esModule", {
    value: !0
  });
  Oa.FileOperationsFeature = void 0;
  var Qi = Re(),
    E_ = t => class extends t {
      onDidCreateFiles(e) {
        return this.connection.onNotification(Qi.DidCreateFilesNotification.type, n => e(n));
      }
      onDidRenameFiles(e) {
        return this.connection.onNotification(Qi.DidRenameFilesNotification.type, n => e(n));
      }
      onDidDeleteFiles(e) {
        return this.connection.onNotification(Qi.DidDeleteFilesNotification.type, n => e(n));
      }
      onWillCreateFiles(e) {
        return this.connection.onRequest(Qi.WillCreateFilesRequest.type, (n, i) => e(n, i));
      }
      onWillRenameFiles(e) {
        return this.connection.onRequest(Qi.WillRenameFilesRequest.type, (n, i) => e(n, i));
      }
      onWillDeleteFiles(e) {
        return this.connection.onRequest(Qi.WillDeleteFilesRequest.type, (n, i) => e(n, i));
      }
    };
  Oa.FileOperationsFeature = E_;
});
var rb = $(Ia => {
  "use strict";

  Object.defineProperty(Ia, "__esModule", {
    value: !0
  });
  Ia.LinkedEditingRangeFeature = void 0;
  var k_ = Re(),
    M_ = t => class extends t {
      onLinkedEditingRange(e) {
        return this.connection.onRequest(k_.LinkedEditingRangeRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n), void 0));
      }
    };
  Ia.LinkedEditingRangeFeature = M_;
});
var sb = $(Ta => {
  "use strict";

  Object.defineProperty(Ta, "__esModule", {
    value: !0
  });
  Ta.TypeHierarchyFeature = void 0;
  var Vd = Re(),
    R_ = t => class extends t {
      get typeHierarchy() {
        return {
          onPrepare: e => this.connection.onRequest(Vd.TypeHierarchyPrepareRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n), void 0)),
          onSupertypes: e => {
            let n = Vd.TypeHierarchySupertypesRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          },
          onSubtypes: e => {
            let n = Vd.TypeHierarchySubtypesRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          }
        };
      }
    };
  Ta.TypeHierarchyFeature = R_;
});
var ob = $(za => {
  "use strict";

  Object.defineProperty(za, "__esModule", {
    value: !0
  });
  za.InlineValueFeature = void 0;
  var ab = Re(),
    D_ = t => class extends t {
      get inlineValue() {
        return {
          refresh: () => this.connection.sendRequest(ab.InlineValueRefreshRequest.type),
          on: e => this.connection.onRequest(ab.InlineValueRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n)))
        };
      }
    };
  za.InlineValueFeature = D_;
});
var cb = $(Na => {
  "use strict";

  Object.defineProperty(Na, "__esModule", {
    value: !0
  });
  Na.FoldingRangeFeature = void 0;
  var lb = Re(),
    P_ = t => class extends t {
      get foldingRange() {
        return {
          refresh: () => this.connection.sendRequest(lb.FoldingRangeRefreshRequest.type),
          on: e => {
            let n = lb.FoldingRangeRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          }
        };
      }
    };
  Na.FoldingRangeFeature = P_;
});
var db = $(Wa => {
  "use strict";

  Object.defineProperty(Wa, "__esModule", {
    value: !0
  });
  Wa.InlayHintFeature = void 0;
  var Hd = Re(),
    O_ = t => class extends t {
      get inlayHint() {
        return {
          refresh: () => this.connection.sendRequest(Hd.InlayHintRefreshRequest.type),
          on: e => this.connection.onRequest(Hd.InlayHintRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n))),
          resolve: e => this.connection.onRequest(Hd.InlayHintResolveRequest.type, (n, i) => e(n, i))
        };
      }
    };
  Wa.InlayHintFeature = O_;
});
var hb = $(La => {
  "use strict";

  Object.defineProperty(La, "__esModule", {
    value: !0
  });
  La.DiagnosticFeature = void 0;
  var ns = Re(),
    I_ = t => class extends t {
      get diagnostics() {
        return {
          refresh: () => this.connection.sendRequest(ns.DiagnosticRefreshRequest.type),
          on: e => this.connection.onRequest(ns.DocumentDiagnosticRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n), this.attachPartialResultProgress(ns.DocumentDiagnosticRequest.partialResult, n))),
          onWorkspace: e => this.connection.onRequest(ns.WorkspaceDiagnosticRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n), this.attachPartialResultProgress(ns.WorkspaceDiagnosticRequest.partialResult, n)))
        };
      }
    };
  La.DiagnosticFeature = I_;
});
var Kd = $(qa => {
  "use strict";

  Object.defineProperty(qa, "__esModule", {
    value: !0
  });
  qa.TextDocuments = void 0;
  var ci = Re(),
    Gd = class {
      _configuration;
      _syncedDocuments;
      _onDidChangeContent;
      _onDidOpen;
      _onDidClose;
      _onDidSave;
      _onWillSave;
      _willSaveWaitUntil;
      constructor(e) {
        this._configuration = e, this._syncedDocuments = new Map(), this._onDidChangeContent = new ci.Emitter(), this._onDidOpen = new ci.Emitter(), this._onDidClose = new ci.Emitter(), this._onDidSave = new ci.Emitter(), this._onWillSave = new ci.Emitter();
      }
      get onDidOpen() {
        return this._onDidOpen.event;
      }
      get onDidChangeContent() {
        return this._onDidChangeContent.event;
      }
      get onWillSave() {
        return this._onWillSave.event;
      }
      onWillSaveWaitUntil(e) {
        this._willSaveWaitUntil = e;
      }
      get onDidSave() {
        return this._onDidSave.event;
      }
      get onDidClose() {
        return this._onDidClose.event;
      }
      get(e) {
        return this._syncedDocuments.get(e);
      }
      all() {
        return Array.from(this._syncedDocuments.values());
      }
      keys() {
        return Array.from(this._syncedDocuments.keys());
      }
      listen(e) {
        e.__textDocumentSync = ci.TextDocumentSyncKind.Incremental;
        let n = [];
        return n.push(e.onDidOpenTextDocument(i => {
          let r = i.textDocument,
            s = this._configuration.create(r.uri, r.languageId, r.version, r.text);
          this._syncedDocuments.set(r.uri, s);
          let a = Object.freeze({
            document: s
          });
          this._onDidOpen.fire(a), this._onDidChangeContent.fire(a);
        })), n.push(e.onDidChangeTextDocument(i => {
          let r = i.textDocument,
            s = i.contentChanges;
          if (s.length === 0) return;
          let {
            version: a
          } = r;
          if (a == null) throw new Error(`Received document change event for ${r.uri} without valid version identifier`);
          let o = this._syncedDocuments.get(r.uri);
          o !== void 0 && (o = this._configuration.update(o, s, a), this._syncedDocuments.set(r.uri, o), this._onDidChangeContent.fire(Object.freeze({
            document: o
          })));
        })), n.push(e.onDidCloseTextDocument(i => {
          let r = this._syncedDocuments.get(i.textDocument.uri);
          r !== void 0 && (this._syncedDocuments.delete(i.textDocument.uri), this._onDidClose.fire(Object.freeze({
            document: r
          })));
        })), n.push(e.onWillSaveTextDocument(i => {
          let r = this._syncedDocuments.get(i.textDocument.uri);
          r !== void 0 && this._onWillSave.fire(Object.freeze({
            document: r,
            reason: i.reason
          }));
        })), n.push(e.onWillSaveTextDocumentWaitUntil((i, r) => {
          let s = this._syncedDocuments.get(i.textDocument.uri);
          return s !== void 0 && this._willSaveWaitUntil ? this._willSaveWaitUntil(Object.freeze({
            document: s,
            reason: i.reason
          }), r) : [];
        })), n.push(e.onDidSaveTextDocument(i => {
          let r = this._syncedDocuments.get(i.textDocument.uri);
          r !== void 0 && this._onDidSave.fire(Object.freeze({
            document: r
          }));
        })), ci.Disposable.create(() => {
          n.forEach(i => i.dispose());
        });
      }
    };
  qa.TextDocuments = Gd;
});
var Xd = $(er => {
  "use strict";

  Object.defineProperty(er, "__esModule", {
    value: !0
  });
  er.NotebookDocuments = er.NotebookSyncFeature = void 0;
  var Mt = Re(),
    pb = Kd(),
    T_ = t => class extends t {
      get synchronization() {
        return {
          onDidOpenNotebookDocument: e => this.connection.onNotification(Mt.DidOpenNotebookDocumentNotification.type, n => e(n)),
          onDidChangeNotebookDocument: e => this.connection.onNotification(Mt.DidChangeNotebookDocumentNotification.type, n => e(n)),
          onDidSaveNotebookDocument: e => this.connection.onNotification(Mt.DidSaveNotebookDocumentNotification.type, n => e(n)),
          onDidCloseNotebookDocument: e => this.connection.onNotification(Mt.DidCloseNotebookDocumentNotification.type, n => e(n))
        };
      }
    };
  er.NotebookSyncFeature = T_;
  var Jd = class t {
      static NULL_DISPOSE = Object.freeze({
        dispose: () => {}
      });
      openHandler;
      changeHandler;
      closeHandler;
      onDidOpenTextDocument(e) {
        return this.openHandler = e, Mt.Disposable.create(() => {
          this.openHandler = void 0;
        });
      }
      openTextDocument(e) {
        return this.openHandler && this.openHandler(e);
      }
      onDidChangeTextDocument(e) {
        return this.changeHandler = e, Mt.Disposable.create(() => {
          this.changeHandler = e;
        });
      }
      changeTextDocument(e) {
        return this.changeHandler && this.changeHandler(e);
      }
      onDidCloseTextDocument(e) {
        return this.closeHandler = e, Mt.Disposable.create(() => {
          this.closeHandler = void 0;
        });
      }
      closeTextDocument(e) {
        return this.closeHandler && this.closeHandler(e);
      }
      onWillSaveTextDocument() {
        return t.NULL_DISPOSE;
      }
      onWillSaveTextDocumentWaitUntil() {
        return t.NULL_DISPOSE;
      }
      onDidSaveTextDocument() {
        return t.NULL_DISPOSE;
      }
    },
    Yd = class {
      notebookDocuments;
      notebookCellMap;
      _onDidOpen;
      _onDidSave;
      _onDidChange;
      _onDidClose;
      _cellTextDocuments;
      constructor(e) {
        e instanceof pb.TextDocuments ? this._cellTextDocuments = e : this._cellTextDocuments = new pb.TextDocuments(e), this.notebookDocuments = new Map(), this.notebookCellMap = new Map(), this._onDidOpen = new Mt.Emitter(), this._onDidChange = new Mt.Emitter(), this._onDidSave = new Mt.Emitter(), this._onDidClose = new Mt.Emitter();
      }
      get cellTextDocuments() {
        return this._cellTextDocuments;
      }
      getCellTextDocument(e) {
        return this._cellTextDocuments.get(e.document);
      }
      getNotebookDocument(e) {
        return this.notebookDocuments.get(e);
      }
      getNotebookCell(e) {
        let n = this.notebookCellMap.get(e);
        return n && n[0];
      }
      findNotebookDocumentForCell(e) {
        let n = typeof e == "string" ? e : e.document,
          i = this.notebookCellMap.get(n);
        return i && i[1];
      }
      get onDidOpen() {
        return this._onDidOpen.event;
      }
      get onDidSave() {
        return this._onDidSave.event;
      }
      get onDidChange() {
        return this._onDidChange.event;
      }
      get onDidClose() {
        return this._onDidClose.event;
      }
      listen(e) {
        let n = new Jd(),
          i = [];
        return i.push(this.cellTextDocuments.listen(n)), i.push(e.notebooks.synchronization.onDidOpenNotebookDocument(async r => {
          this.notebookDocuments.set(r.notebookDocument.uri, r.notebookDocument);
          for (let s of r.cellTextDocuments) await n.openTextDocument({
            textDocument: s
          });
          this.updateCellMap(r.notebookDocument), this._onDidOpen.fire(r.notebookDocument);
        })), i.push(e.notebooks.synchronization.onDidChangeNotebookDocument(async r => {
          let s = this.notebookDocuments.get(r.notebookDocument.uri);
          if (s === void 0) return;
          s.version = r.notebookDocument.version;
          let a = s.metadata,
            o = !1,
            l = r.change;
          l.metadata !== void 0 && (o = !0, s.metadata = l.metadata);
          let c = [],
            h = [],
            m = [],
            w = [];
          if (l.cells !== void 0) {
            let X = l.cells;
            if (X.structure !== void 0) {
              let S = X.structure.array;
              if (s.cells.splice(S.start, S.deleteCount, ...(S.cells !== void 0 ? S.cells : [])), X.structure.didOpen !== void 0) for (let _ of X.structure.didOpen) await n.openTextDocument({
                textDocument: _
              }), c.push(_.uri);
              if (X.structure.didClose) for (let _ of X.structure.didClose) await n.closeTextDocument({
                textDocument: _
              }), h.push(_.uri);
            }
            if (X.data !== void 0) {
              let S = new Map(X.data.map(_ => [_.document, _]));
              for (let _ = 0; _ <= s.cells.length; _++) {
                let b = S.get(s.cells[_].document);
                if (b !== void 0) {
                  let R = s.cells.splice(_, 1, b);
                  if (m.push({
                    old: R[0],
                    new: b
                  }), S.delete(b.document), S.size === 0) break;
                }
              }
            }
            if (X.textContent !== void 0) for (let S of X.textContent) await n.changeTextDocument({
              textDocument: S.document,
              contentChanges: S.changes
            }), w.push(S.document.uri);
          }
          this.updateCellMap(s);
          let y = {
            notebookDocument: s
          };
          o && (y.metadata = {
            old: a,
            new: s.metadata
          });
          let O = [];
          for (let X of c) O.push(this.getNotebookCell(X));
          let H = [];
          for (let X of h) H.push(this.getNotebookCell(X));
          let oe = [];
          for (let X of w) oe.push(this.getNotebookCell(X));
          (O.length > 0 || H.length > 0 || m.length > 0 || oe.length > 0) && (y.cells = {
            added: O,
            removed: H,
            changed: {
              data: m,
              textContent: oe
            }
          }), (y.metadata !== void 0 || y.cells !== void 0) && this._onDidChange.fire(y);
        })), i.push(e.notebooks.synchronization.onDidSaveNotebookDocument(r => {
          let s = this.notebookDocuments.get(r.notebookDocument.uri);
          s !== void 0 && this._onDidSave.fire(s);
        })), i.push(e.notebooks.synchronization.onDidCloseNotebookDocument(async r => {
          let s = this.notebookDocuments.get(r.notebookDocument.uri);
          if (s !== void 0) {
            this._onDidClose.fire(s);
            for (let a of r.cellTextDocuments) await n.closeTextDocument({
              textDocument: a
            });
            this.notebookDocuments.delete(r.notebookDocument.uri);
            for (let a of s.cells) this.notebookCellMap.delete(a.document);
          }
        })), Mt.Disposable.create(() => {
          i.forEach(r => r.dispose());
        });
      }
      updateCellMap(e) {
        for (let n of e.cells) this.notebookCellMap.set(n.document, [n, e]);
      }
    };
  er.NotebookDocuments = Yd;
});
var ub = $(ja => {
  "use strict";

  Object.defineProperty(ja, "__esModule", {
    value: !0
  });
  ja.MonikerFeature = void 0;
  var z_ = Re(),
    N_ = t => class extends t {
      get moniker() {
        return {
          on: e => {
            let n = z_.MonikerRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          }
        };
      }
    };
  ja.MonikerFeature = N_;
});
var mb = $($a => {
  "use strict";

  Object.defineProperty($a, "__esModule", {
    value: !0
  });
  $a.InlineCompletionFeature = void 0;
  var W_ = Re(),
    L_ = t => class extends t {
      get inlineCompletion() {
        return {
          on: e => this.connection.onRequest(W_.InlineCompletionRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n)))
        };
      }
    };
  $a.InlineCompletionFeature = L_;
});
var bb = $(Ua => {
  "use strict";

  Object.defineProperty(Ua, "__esModule", {
    value: !0
  });
  Ua.TextDocumentContentFeature = void 0;
  var fb = Re(),
    q_ = t => class extends t {
      get textDocumentContent() {
        return {
          refresh: e => this.connection.sendRequest(fb.TextDocumentContentRefreshRequest.type, {
            uri: e
          }),
          on: e => this.connection.onRequest(fb.TextDocumentContentRequest.type, (n, i) => e(n, i))
        };
      }
    };
  Ua.TextDocumentContentFeature = q_;
});