var Lg = ne(Sr => {
  "use strict";

  Object.defineProperty(Sr, "__esModule", {
    value: !0
  });
  Sr.ProgressFeature = void 0;
  Sr.attachWorkDone = bv;
  Sr.attachPartialResult = _v;
  var Qn = qe(),
    gv = sd(),
    vr = class t {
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
        typeof n == "number" && (s.percentage = Math.round(n)), this._connection.sendProgress(Qn.WorkDoneProgress.type, this._token, s);
      }
      report(e, n) {
        let i = {
          kind: "report"
        };
        typeof e == "number" ? (i.percentage = Math.round(e), n !== void 0 && (i.message = n)) : i.message = e, this._connection.sendProgress(Qn.WorkDoneProgress.type, this._token, i);
      }
      done() {
        t.Instances.delete(this._token), this._connection.sendProgress(Qn.WorkDoneProgress.type, this._token, {
          kind: "end"
        });
      }
    },
    Ka = class extends vr {
      _source;
      constructor(e, n) {
        super(e, n), this._source = new Qn.CancellationTokenSource();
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
    xs = class {
      constructor() {}
      begin() {}
      report() {}
      done() {}
    },
    Ja = class extends xs {
      _source;
      constructor() {
        super(), this._source = new Qn.CancellationTokenSource();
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
  function bv(t, e) {
    if (e === void 0 || e.workDoneToken === void 0) return new xs();
    let n = e.workDoneToken;
    return delete e.workDoneToken, new vr(t, n);
  }
  var wv = t => class extends t {
    _progressSupported;
    constructor() {
      super(), this._progressSupported = !1;
    }
    initialize(e) {
      super.initialize(e), e?.window?.workDoneProgress === !0 && (this._progressSupported = !0, this.connection.onNotification(Qn.WorkDoneProgressCancelNotification.type, n => {
        let i = vr.Instances.get(n.token);
        (i instanceof Ka || i instanceof Ja) && i.cancel();
      }));
    }
    attachWorkDoneProgress(e) {
      return e === void 0 ? new xs() : new vr(this.connection, e);
    }
    createWorkDoneProgress() {
      if (this._progressSupported) {
        let e = (0, gv.generateUuid)();
        return this.connection.sendRequest(Qn.WorkDoneProgressCreateRequest.type, {
          token: e
        }).then(() => new Ka(this.connection, e));
      } else return Promise.resolve(new Ja());
    }
  };
  Sr.ProgressFeature = wv;
  var ad;
  (function (t) {
    t.type = new Qn.ProgressType();
  })(ad || (ad = {}));
  var od = class {
    _connection;
    _token;
    constructor(e, n) {
      this._connection = e, this._token = n;
    }
    report(e) {
      this._connection.sendProgress(ad.type, this._token, e);
    }
  };
  function _v(t, e) {
    if (e === void 0 || e.partialResultToken === void 0) return;
    let n = e.partialResultToken;
    return delete e.partialResultToken, new od(t, n);
  }
});
var Wg = ne(ln => {
  "use strict";

  var vv = ln && ln.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    Sv = ln && ln.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    yv = ln && ln.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && vv(n, e, i[r]);
        return Sv(n, e), n;
      };
    })();
  Object.defineProperty(ln, "__esModule", {
    value: !0
  });
  ln.ConfigurationFeature = void 0;
  var Fv = qe(),
    Cv = yv(ha()),
    Av = t => class extends t {
      getConfiguration(e) {
        return e ? Cv.string(e) ? this._getConfiguration({
          section: e
        }) : this._getConfiguration(e) : this._getConfiguration({});
      }
      _getConfiguration(e) {
        let n = {
          items: Array.isArray(e) ? e : [e]
        };
        return this.connection.sendRequest(Fv.ConfigurationRequest.type, n).then(i => Array.isArray(i) ? Array.isArray(e) ? i : i[0] : Array.isArray(e) ? [] : null);
      }
    };
  ln.ConfigurationFeature = Av;
});
var Ug = ne(Xa => {
  "use strict";

  Object.defineProperty(Xa, "__esModule", {
    value: !0
  });
  Xa.WorkspaceFoldersFeature = void 0;
  var Ya = qe(),
    xv = t => class extends t {
      _onDidChangeWorkspaceFolders;
      _unregistration;
      _notificationIsAutoRegistered;
      constructor() {
        super(), this._notificationIsAutoRegistered = !1;
      }
      initialize(e) {
        super.initialize(e);
        let n = e.workspace;
        n && n.workspaceFolders && (this._onDidChangeWorkspaceFolders = new Ya.Emitter(), this.connection.onNotification(Ya.DidChangeWorkspaceFoldersNotification.type, i => {
          this._onDidChangeWorkspaceFolders.fire(i.event);
        }));
      }
      fillServerCapabilities(e) {
        super.fillServerCapabilities(e);
        let n = e.workspace?.workspaceFolders?.changeNotifications;
        this._notificationIsAutoRegistered = n === !0 || typeof n == "string";
      }
      getWorkspaceFolders() {
        return this.connection.sendRequest(Ya.WorkspaceFoldersRequest.type);
      }
      get onDidChangeWorkspaceFolders() {
        if (!this._onDidChangeWorkspaceFolders) throw new Error("Client doesn't support sending workspace folder change events.");
        return !this._notificationIsAutoRegistered && !this._unregistration && (this._unregistration = this.connection.client.register(Ya.DidChangeWorkspaceFoldersNotification.type)), this._onDidChangeWorkspaceFolders.event;
      }
    };
  Xa.WorkspaceFoldersFeature = xv;
});
var qg = ne(Za => {
  "use strict";

  Object.defineProperty(Za, "__esModule", {
    value: !0
  });
  Za.CallHierarchyFeature = void 0;
  var ld = qe(),
    kv = t => class extends t {
      get callHierarchy() {
        return {
          onPrepare: e => this.connection.onRequest(ld.CallHierarchyPrepareRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n), void 0)),
          onIncomingCalls: e => {
            let n = ld.CallHierarchyIncomingCallsRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          },
          onOutgoingCalls: e => {
            let n = ld.CallHierarchyOutgoingCallsRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          }
        };
      }
    };
  Za.CallHierarchyFeature = kv;
});
var hd = ne(ei => {
  "use strict";

  Object.defineProperty(ei, "__esModule", {
    value: !0
  });
  ei.SemanticTokensBuilder = ei.SemanticTokensDiff = ei.SemanticTokensFeature = void 0;
  var Qa = qe(),
    Ev = t => class extends t {
      get semanticTokens() {
        return {
          refresh: () => this.connection.sendRequest(Qa.SemanticTokensRefreshRequest.type),
          on: e => {
            let n = Qa.SemanticTokensRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          },
          onDelta: e => {
            let n = Qa.SemanticTokensDeltaRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          },
          onRange: e => {
            let n = Qa.SemanticTokensRangeRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          }
        };
      }
    };
  ei.SemanticTokensFeature = Ev;
  var eo = class {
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
          l = this.modifiedSequence.slice(i, s + 1);
        return l.length === 1 && l[0] === this.originalSequence[r] ? [{
          start: i,
          deleteCount: a - 1
        }] : [{
          start: i,
          deleteCount: a,
          data: l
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
  ei.SemanticTokensDiff = eo;
  var cd = class t {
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
        l = n;
      this._dataIsSortedAndDeltaEncoded && this._dataLen > 0 && (a -= this._prevLine, a === 0 && (l -= this._prevChar));
      let o = this._dataIsSortedAndDeltaEncoded ? this._data : this._dataNonDelta;
      o[this._dataLen++] = a, o[this._dataLen++] = l, o[this._dataLen++] = i, o[this._dataLen++] = r, o[this._dataLen++] = s, this._prevLine = e, this._prevChar = n;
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
        let l = 5 * a,
          o = e[l],
          c = e[l + 1];
        o === 0 ? (o = i, c += r) : o += i;
        let h = e[l + 2],
          d = e[l + 3],
          u = e[l + 4];
        s[l + 0] = o, s[l + 1] = c, s[l + 2] = h, s[l + 3] = d, s[l + 4] = u, i = o, r = c;
      }
      return s;
    }
    static _sortAndDeltaEncode(e) {
      let n = [],
        i = e.length / 5 | 0;
      for (let l = 0; l < i; l++) n[l] = l;
      n.sort((l, o) => {
        let c = e[5 * l],
          h = e[5 * o];
        if (c === h) {
          let d = e[5 * l + 1],
            u = e[5 * o + 1];
          return d - u;
        }
        return c - h;
      });
      let r = [],
        s = 0,
        a = 0;
      for (let l = 0; l < i; l++) {
        let o = 5 * n[l],
          c = e[o + 0],
          h = e[o + 1],
          d = e[o + 2],
          u = e[o + 3],
          b = e[o + 4],
          M = c - s,
          y = M === 0 ? h - a : h,
          P = 5 * l;
        r[P + 0] = M, r[P + 1] = y, r[P + 2] = d, r[P + 3] = u, r[P + 4] = b, s = c, a = h;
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
        edits: new eo(this._prevData, this.getFinalDataDelta()).computeDiff()
      } : this.build();
    }
  };
  ei.SemanticTokensBuilder = cd;
});
var Hg = ne(to => {
  "use strict";

  Object.defineProperty(to, "__esModule", {
    value: !0
  });
  to.ShowDocumentFeature = void 0;
  var Mv = qe(),
    Tv = t => class extends t {
      showDocument(e) {
        return this.connection.sendRequest(Mv.ShowDocumentRequest.type, e);
      }
    };
  to.ShowDocumentFeature = Tv;
});
var Bg = ne(no => {
  "use strict";

  Object.defineProperty(no, "__esModule", {
    value: !0
  });
  no.FileOperationsFeature = void 0;
  var yr = qe(),
    Dv = t => class extends t {
      onDidCreateFiles(e) {
        return this.connection.onNotification(yr.DidCreateFilesNotification.type, n => e(n));
      }
      onDidRenameFiles(e) {
        return this.connection.onNotification(yr.DidRenameFilesNotification.type, n => e(n));
      }
      onDidDeleteFiles(e) {
        return this.connection.onNotification(yr.DidDeleteFilesNotification.type, n => e(n));
      }
      onWillCreateFiles(e) {
        return this.connection.onRequest(yr.WillCreateFilesRequest.type, (n, i) => e(n, i));
      }
      onWillRenameFiles(e) {
        return this.connection.onRequest(yr.WillRenameFilesRequest.type, (n, i) => e(n, i));
      }
      onWillDeleteFiles(e) {
        return this.connection.onRequest(yr.WillDeleteFilesRequest.type, (n, i) => e(n, i));
      }
    };
  no.FileOperationsFeature = Dv;
});
var jg = ne(io => {
  "use strict";

  Object.defineProperty(io, "__esModule", {
    value: !0
  });
  io.LinkedEditingRangeFeature = void 0;
  var Rv = qe(),
    Iv = t => class extends t {
      onLinkedEditingRange(e) {
        return this.connection.onRequest(Rv.LinkedEditingRangeRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n), void 0));
      }
    };
  io.LinkedEditingRangeFeature = Iv;
});
var $g = ne(ro => {
  "use strict";

  Object.defineProperty(ro, "__esModule", {
    value: !0
  });
  ro.TypeHierarchyFeature = void 0;
  var dd = qe(),
    Pv = t => class extends t {
      get typeHierarchy() {
        return {
          onPrepare: e => this.connection.onRequest(dd.TypeHierarchyPrepareRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n), void 0)),
          onSupertypes: e => {
            let n = dd.TypeHierarchySupertypesRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          },
          onSubtypes: e => {
            let n = dd.TypeHierarchySubtypesRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          }
        };
      }
    };
  ro.TypeHierarchyFeature = Pv;
});
var Gg = ne(so => {
  "use strict";

  Object.defineProperty(so, "__esModule", {
    value: !0
  });
  so.InlineValueFeature = void 0;
  var Vg = qe(),
    Ov = t => class extends t {
      get inlineValue() {
        return {
          refresh: () => this.connection.sendRequest(Vg.InlineValueRefreshRequest.type),
          on: e => this.connection.onRequest(Vg.InlineValueRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n)))
        };
      }
    };
  so.InlineValueFeature = Ov;
});
var Jg = ne(ao => {
  "use strict";

  Object.defineProperty(ao, "__esModule", {
    value: !0
  });
  ao.FoldingRangeFeature = void 0;
  var Kg = qe(),
    zv = t => class extends t {
      get foldingRange() {
        return {
          refresh: () => this.connection.sendRequest(Kg.FoldingRangeRefreshRequest.type),
          on: e => {
            let n = Kg.FoldingRangeRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          }
        };
      }
    };
  ao.FoldingRangeFeature = zv;
});
var Yg = ne(oo => {
  "use strict";

  Object.defineProperty(oo, "__esModule", {
    value: !0
  });
  oo.InlayHintFeature = void 0;
  var ud = qe(),
    Nv = t => class extends t {
      get inlayHint() {
        return {
          refresh: () => this.connection.sendRequest(ud.InlayHintRefreshRequest.type),
          on: e => this.connection.onRequest(ud.InlayHintRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n))),
          resolve: e => this.connection.onRequest(ud.InlayHintResolveRequest.type, (n, i) => e(n, i))
        };
      }
    };
  oo.InlayHintFeature = Nv;
});
var Xg = ne(lo => {
  "use strict";

  Object.defineProperty(lo, "__esModule", {
    value: !0
  });
  lo.DiagnosticFeature = void 0;
  var ks = qe(),
    Lv = t => class extends t {
      get diagnostics() {
        return {
          refresh: () => this.connection.sendRequest(ks.DiagnosticRefreshRequest.type),
          on: e => this.connection.onRequest(ks.DocumentDiagnosticRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n), this.attachPartialResultProgress(ks.DocumentDiagnosticRequest.partialResult, n))),
          onWorkspace: e => this.connection.onRequest(ks.WorkspaceDiagnosticRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n), this.attachPartialResultProgress(ks.WorkspaceDiagnosticRequest.partialResult, n)))
        };
      }
    };
  lo.DiagnosticFeature = Lv;
});
var md = ne(co => {
  "use strict";

  Object.defineProperty(co, "__esModule", {
    value: !0
  });
  co.TextDocuments = void 0;
  var Ei = qe(),
    pd = class {
      _configuration;
      _syncedDocuments;
      _onDidChangeContent;
      _onDidOpen;
      _onDidClose;
      _onDidSave;
      _onWillSave;
      _willSaveWaitUntil;
      constructor(e) {
        this._configuration = e, this._syncedDocuments = new Map(), this._onDidChangeContent = new Ei.Emitter(), this._onDidOpen = new Ei.Emitter(), this._onDidClose = new Ei.Emitter(), this._onDidSave = new Ei.Emitter(), this._onWillSave = new Ei.Emitter();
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
        e.__textDocumentSync = Ei.TextDocumentSyncKind.Incremental;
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
          let l = this._syncedDocuments.get(r.uri);
          l !== void 0 && (l = this._configuration.update(l, s, a), this._syncedDocuments.set(r.uri, l), this._onDidChangeContent.fire(Object.freeze({
            document: l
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
        })), Ei.Disposable.create(() => {
          n.forEach(i => i.dispose());
        });
      }
    };
  co.TextDocuments = pd;
});
var bd = ne(Fr => {
  "use strict";

  Object.defineProperty(Fr, "__esModule", {
    value: !0
  });
  Fr.NotebookDocuments = Fr.NotebookSyncFeature = void 0;
  var Ot = qe(),
    Zg = md(),
    Wv = t => class extends t {
      get synchronization() {
        return {
          onDidOpenNotebookDocument: e => this.connection.onNotification(Ot.DidOpenNotebookDocumentNotification.type, n => e(n)),
          onDidChangeNotebookDocument: e => this.connection.onNotification(Ot.DidChangeNotebookDocumentNotification.type, n => e(n)),
          onDidSaveNotebookDocument: e => this.connection.onNotification(Ot.DidSaveNotebookDocumentNotification.type, n => e(n)),
          onDidCloseNotebookDocument: e => this.connection.onNotification(Ot.DidCloseNotebookDocumentNotification.type, n => e(n))
        };
      }
    };
  Fr.NotebookSyncFeature = Wv;
  var fd = class t {
      static NULL_DISPOSE = Object.freeze({
        dispose: () => {}
      });
      openHandler;
      changeHandler;
      closeHandler;
      onDidOpenTextDocument(e) {
        return this.openHandler = e, Ot.Disposable.create(() => {
          this.openHandler = void 0;
        });
      }
      openTextDocument(e) {
        return this.openHandler && this.openHandler(e);
      }
      onDidChangeTextDocument(e) {
        return this.changeHandler = e, Ot.Disposable.create(() => {
          this.changeHandler = e;
        });
      }
      changeTextDocument(e) {
        return this.changeHandler && this.changeHandler(e);
      }
      onDidCloseTextDocument(e) {
        return this.closeHandler = e, Ot.Disposable.create(() => {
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
    gd = class {
      notebookDocuments;
      notebookCellMap;
      _onDidOpen;
      _onDidSave;
      _onDidChange;
      _onDidClose;
      _cellTextDocuments;
      constructor(e) {
        e instanceof Zg.TextDocuments ? this._cellTextDocuments = e : this._cellTextDocuments = new Zg.TextDocuments(e), this.notebookDocuments = new Map(), this.notebookCellMap = new Map(), this._onDidOpen = new Ot.Emitter(), this._onDidChange = new Ot.Emitter(), this._onDidSave = new Ot.Emitter(), this._onDidClose = new Ot.Emitter();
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
        let n = new fd(),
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
            l = !1,
            o = r.change;
          o.metadata !== void 0 && (l = !0, s.metadata = o.metadata);
          let c = [],
            h = [],
            d = [],
            u = [];
          if (o.cells !== void 0) {
            let T = o.cells;
            if (T.structure !== void 0) {
              let m = T.structure.array;
              if (s.cells.splice(m.start, m.deleteCount, ...(m.cells !== void 0 ? m.cells : [])), T.structure.didOpen !== void 0) for (let v of T.structure.didOpen) await n.openTextDocument({
                textDocument: v
              }), c.push(v.uri);
              if (T.structure.didClose) for (let v of T.structure.didClose) await n.closeTextDocument({
                textDocument: v
              }), h.push(v.uri);
            }
            if (T.data !== void 0) {
              let m = new Map(T.data.map(v => [v.document, v]));
              for (let v = 0; v <= s.cells.length; v++) {
                let I = m.get(s.cells[v].document);
                if (I !== void 0) {
                  let $ = s.cells.splice(v, 1, I);
                  if (d.push({
                    old: $[0],
                    new: I
                  }), m.delete(I.document), m.size === 0) break;
                }
              }
            }
            if (T.textContent !== void 0) for (let m of T.textContent) await n.changeTextDocument({
              textDocument: m.document,
              contentChanges: m.changes
            }), u.push(m.document.uri);
          }
          this.updateCellMap(s);
          let b = {
            notebookDocument: s
          };
          l && (b.metadata = {
            old: a,
            new: s.metadata
          });
          let M = [];
          for (let T of c) M.push(this.getNotebookCell(T));
          let y = [];
          for (let T of h) y.push(this.getNotebookCell(T));
          let P = [];
          for (let T of u) P.push(this.getNotebookCell(T));
          (M.length > 0 || y.length > 0 || d.length > 0 || P.length > 0) && (b.cells = {
            added: M,
            removed: y,
            changed: {
              data: d,
              textContent: P
            }
          }), (b.metadata !== void 0 || b.cells !== void 0) && this._onDidChange.fire(b);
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
        })), Ot.Disposable.create(() => {
          i.forEach(r => r.dispose());
        });
      }
      updateCellMap(e) {
        for (let n of e.cells) this.notebookCellMap.set(n.document, [n, e]);
      }
    };
  Fr.NotebookDocuments = gd;
});
var Qg = ne(ho => {
  "use strict";

  Object.defineProperty(ho, "__esModule", {
    value: !0
  });
  ho.MonikerFeature = void 0;
  var Uv = qe(),
    qv = t => class extends t {
      get moniker() {
        return {
          on: e => {
            let n = Uv.MonikerRequest.type;
            return this.connection.onRequest(n, (i, r) => e(i, r, this.attachWorkDoneProgress(i), this.attachPartialResultProgress(n, i)));
          }
        };
      }
    };
  ho.MonikerFeature = qv;
});
var eb = ne(uo => {
  "use strict";

  Object.defineProperty(uo, "__esModule", {
    value: !0
  });
  uo.InlineCompletionFeature = void 0;
  var Hv = qe(),
    Bv = t => class extends t {
      get inlineCompletion() {
        return {
          on: e => this.connection.onRequest(Hv.InlineCompletionRequest.type, (n, i) => e(n, i, this.attachWorkDoneProgress(n)))
        };
      }
    };
  uo.InlineCompletionFeature = Bv;
});
var nb = ne(po => {
  "use strict";

  Object.defineProperty(po, "__esModule", {
    value: !0
  });
  po.TextDocumentContentFeature = void 0;
  var tb = qe(),
    jv = t => class extends t {
      get textDocumentContent() {
        return {
          refresh: e => this.connection.sendRequest(tb.TextDocumentContentRefreshRequest.type, {
            uri: e
          }),
          on: e => this.connection.onRequest(tb.TextDocumentContentRequest.type, (n, i) => e(n, i))
        };
      }
    };
  po.TextDocumentContentFeature = jv;
});