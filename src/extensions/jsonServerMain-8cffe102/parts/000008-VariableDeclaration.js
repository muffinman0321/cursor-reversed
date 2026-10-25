var Kd = B(er => {
  "use strict";

  Object.defineProperty(er, "__esModule", {
    value: !0
  });
  er.ProgressFeature = void 0;
  er.attachWorkDone = Oy;
  er.attachPartialResult = My;
  var on = De(),
    ky = dc(),
    Kn = class e {
      _connection;
      _token;
      static Instances = new Map();
      constructor(t, n) {
        this._connection = t, this._token = n, e.Instances.set(this._token, this);
      }
      begin(t, n, r, i) {
        let o = {
          kind: "begin",
          title: t,
          message: r,
          cancellable: i
        };
        typeof n == "number" && (o.percentage = Math.round(n)), this._connection.sendProgress(on.WorkDoneProgress.type, this._token, o);
      }
      report(t, n) {
        let r = {
          kind: "report"
        };
        typeof t == "number" ? (r.percentage = Math.round(t), n !== void 0 && (r.message = n)) : r.message = t, this._connection.sendProgress(on.WorkDoneProgress.type, this._token, r);
      }
      done() {
        e.Instances.delete(this._token), this._connection.sendProgress(on.WorkDoneProgress.type, this._token, {
          kind: "end"
        });
      }
    },
    Ji = class extends Kn {
      _source;
      constructor(t, n) {
        super(t, n), this._source = new on.CancellationTokenSource();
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
    Er = class {
      constructor() {}
      begin() {}
      report() {}
      done() {}
    },
    Gi = class extends Er {
      _source;
      constructor() {
        super(), this._source = new on.CancellationTokenSource();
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
  function Oy(e, t) {
    if (t === void 0 || t.workDoneToken === void 0) return new Er();
    let n = t.workDoneToken;
    return delete t.workDoneToken, new Kn(e, n);
  }
  var Ry = e => class extends e {
    _progressSupported;
    constructor() {
      super(), this._progressSupported = !1;
    }
    initialize(t) {
      super.initialize(t), t?.window?.workDoneProgress === !0 && (this._progressSupported = !0, this.connection.onNotification(on.WorkDoneProgressCancelNotification.type, n => {
        let r = Kn.Instances.get(n.token);
        (r instanceof Ji || r instanceof Gi) && r.cancel();
      }));
    }
    attachWorkDoneProgress(t) {
      return t === void 0 ? new Er() : new Kn(this.connection, t);
    }
    createWorkDoneProgress() {
      if (this._progressSupported) {
        let t = (0, ky.generateUuid)();
        return this.connection.sendRequest(on.WorkDoneProgressCreateRequest.type, {
          token: t
        }).then(() => new Ji(this.connection, t));
      } else return Promise.resolve(new Gi());
    }
  };
  er.ProgressFeature = Ry;
  var pc;
  (function (e) {
    e.type = new on.ProgressType();
  })(pc || (pc = {}));
  var hc = class {
    _connection;
    _token;
    constructor(t, n) {
      this._connection = t, this._token = n;
    }
    report(t) {
      this._connection.sendProgress(pc.type, this._token, t);
    }
  };
  function My(e, t) {
    if (t === void 0 || t.partialResultToken === void 0) return;
    let n = t.partialResultToken;
    return delete t.partialResultToken, new hc(e, n);
  }
});
var ep = B(xt => {
  "use strict";

  var Ny = xt && xt.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    Cy = xt && xt.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    jy = xt && xt.__importStar || (function () {
      var e = function (t) {
        return e = Object.getOwnPropertyNames || function (n) {
          var r = [];
          for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (r[r.length] = i);
          return r;
        }, e(t);
      };
      return function (t) {
        if (t && t.__esModule) return t;
        var n = {};
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && Ny(n, t, r[i]);
        return Cy(n, t), n;
      };
    })();
  Object.defineProperty(xt, "__esModule", {
    value: !0
  });
  xt.ConfigurationFeature = void 0;
  var Ey = De(),
    Ay = jy(Qr()),
    qy = e => class extends e {
      getConfiguration(t) {
        return t ? Ay.string(t) ? this._getConfiguration({
          section: t
        }) : this._getConfiguration(t) : this._getConfiguration({});
      }
      _getConfiguration(t) {
        let n = {
          items: Array.isArray(t) ? t : [t]
        };
        return this.connection.sendRequest(Ey.ConfigurationRequest.type, n).then(r => Array.isArray(r) ? Array.isArray(t) ? r : r[0] : Array.isArray(t) ? [] : null);
      }
    };
  xt.ConfigurationFeature = qy;
});
var tp = B(Zi => {
  "use strict";

  Object.defineProperty(Zi, "__esModule", {
    value: !0
  });
  Zi.WorkspaceFoldersFeature = void 0;
  var Xi = De(),
    Iy = e => class extends e {
      _onDidChangeWorkspaceFolders;
      _unregistration;
      _notificationIsAutoRegistered;
      constructor() {
        super(), this._notificationIsAutoRegistered = !1;
      }
      initialize(t) {
        super.initialize(t);
        let n = t.workspace;
        n && n.workspaceFolders && (this._onDidChangeWorkspaceFolders = new Xi.Emitter(), this.connection.onNotification(Xi.DidChangeWorkspaceFoldersNotification.type, r => {
          this._onDidChangeWorkspaceFolders.fire(r.event);
        }));
      }
      fillServerCapabilities(t) {
        super.fillServerCapabilities(t);
        let n = t.workspace?.workspaceFolders?.changeNotifications;
        this._notificationIsAutoRegistered = n === !0 || typeof n == "string";
      }
      getWorkspaceFolders() {
        return this.connection.sendRequest(Xi.WorkspaceFoldersRequest.type);
      }
      get onDidChangeWorkspaceFolders() {
        if (!this._onDidChangeWorkspaceFolders) throw new Error("Client doesn't support sending workspace folder change events.");
        return !this._notificationIsAutoRegistered && !this._unregistration && (this._unregistration = this.connection.client.register(Xi.DidChangeWorkspaceFoldersNotification.type)), this._onDidChangeWorkspaceFolders.event;
      }
    };
  Zi.WorkspaceFoldersFeature = Iy;
});
var np = B(Qi => {
  "use strict";

  Object.defineProperty(Qi, "__esModule", {
    value: !0
  });
  Qi.CallHierarchyFeature = void 0;
  var mc = De(),
    Ly = e => class extends e {
      get callHierarchy() {
        return {
          onPrepare: t => this.connection.onRequest(mc.CallHierarchyPrepareRequest.type, (n, r) => t(n, r, this.attachWorkDoneProgress(n), void 0)),
          onIncomingCalls: t => {
            let n = mc.CallHierarchyIncomingCallsRequest.type;
            return this.connection.onRequest(n, (r, i) => t(r, i, this.attachWorkDoneProgress(r), this.attachPartialResultProgress(n, r)));
          },
          onOutgoingCalls: t => {
            let n = mc.CallHierarchyOutgoingCallsRequest.type;
            return this.connection.onRequest(n, (r, i) => t(r, i, this.attachWorkDoneProgress(r), this.attachPartialResultProgress(n, r)));
          }
        };
      }
    };
  Qi.CallHierarchyFeature = Ly;
});
var yc = B(sn => {
  "use strict";

  Object.defineProperty(sn, "__esModule", {
    value: !0
  });
  sn.SemanticTokensBuilder = sn.SemanticTokensDiff = sn.SemanticTokensFeature = void 0;
  var Yi = De(),
    Fy = e => class extends e {
      get semanticTokens() {
        return {
          refresh: () => this.connection.sendRequest(Yi.SemanticTokensRefreshRequest.type),
          on: t => {
            let n = Yi.SemanticTokensRequest.type;
            return this.connection.onRequest(n, (r, i) => t(r, i, this.attachWorkDoneProgress(r), this.attachPartialResultProgress(n, r)));
          },
          onDelta: t => {
            let n = Yi.SemanticTokensDeltaRequest.type;
            return this.connection.onRequest(n, (r, i) => t(r, i, this.attachWorkDoneProgress(r), this.attachPartialResultProgress(n, r)));
          },
          onRange: t => {
            let n = Yi.SemanticTokensRangeRequest.type;
            return this.connection.onRequest(n, (r, i) => t(r, i, this.attachWorkDoneProgress(r), this.attachPartialResultProgress(n, r)));
          }
        };
      }
    };
  sn.SemanticTokensFeature = Fy;
  var Ki = class {
    originalSequence;
    modifiedSequence;
    constructor(t, n) {
      this.originalSequence = t, this.modifiedSequence = n;
    }
    computeDiff() {
      let t = this.originalSequence.length,
        n = this.modifiedSequence.length,
        r = 0;
      for (; r < n && r < t && this.originalSequence[r] === this.modifiedSequence[r];) r++;
      if (r < n && r < t) {
        let i = t - 1,
          o = n - 1;
        for (; i >= r && o >= r && this.originalSequence[i] === this.modifiedSequence[o];) i--, o--;
        (i < r || o < r) && (i++, o++);
        let s = i - r + 1,
          a = this.modifiedSequence.slice(r, o + 1);
        return a.length === 1 && a[0] === this.originalSequence[i] ? [{
          start: r,
          deleteCount: s - 1
        }] : [{
          start: r,
          deleteCount: s,
          data: a
        }];
      } else return r < n ? [{
        start: r,
        deleteCount: 0,
        data: this.modifiedSequence.slice(r)
      }] : r < t ? [{
        start: r,
        deleteCount: t - r
      }] : [];
    }
  };
  sn.SemanticTokensDiff = Ki;
  var gc = class e {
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
    push(t, n, r, i, o) {
      this._dataIsSortedAndDeltaEncoded && (t < this._prevLine || t === this._prevLine && n < this._prevChar) && (this._dataIsSortedAndDeltaEncoded = !1, this._dataNonDelta = e._deltaDecode(this._data));
      let s = t,
        a = n;
      this._dataIsSortedAndDeltaEncoded && this._dataLen > 0 && (s -= this._prevLine, s === 0 && (a -= this._prevChar));
      let p = this._dataIsSortedAndDeltaEncoded ? this._data : this._dataNonDelta;
      p[this._dataLen++] = s, p[this._dataLen++] = a, p[this._dataLen++] = r, p[this._dataLen++] = i, p[this._dataLen++] = o, this._prevLine = t, this._prevChar = n;
    }
    get id() {
      return this._id.toString();
    }
    static _deltaDecode(t) {
      let n = t.length / 5 | 0,
        r = 0,
        i = 0,
        o = [];
      for (let s = 0; s < n; s++) {
        let a = 5 * s,
          p = t[a],
          c = t[a + 1];
        p === 0 ? (p = r, c += i) : p += r;
        let l = t[a + 2],
          x = t[a + 3],
          f = t[a + 4];
        o[a + 0] = p, o[a + 1] = c, o[a + 2] = l, o[a + 3] = x, o[a + 4] = f, r = p, i = c;
      }
      return o;
    }
    static _sortAndDeltaEncode(t) {
      let n = [],
        r = t.length / 5 | 0;
      for (let a = 0; a < r; a++) n[a] = a;
      n.sort((a, p) => {
        let c = t[5 * a],
          l = t[5 * p];
        if (c === l) {
          let x = t[5 * a + 1],
            f = t[5 * p + 1];
          return x - f;
        }
        return c - l;
      });
      let i = [],
        o = 0,
        s = 0;
      for (let a = 0; a < r; a++) {
        let p = 5 * n[a],
          c = t[p + 0],
          l = t[p + 1],
          x = t[p + 2],
          f = t[p + 3],
          _ = t[p + 4],
          y = c - o,
          w = y === 0 ? l - s : l,
          S = 5 * a;
        i[S + 0] = y, i[S + 1] = w, i[S + 2] = x, i[S + 3] = f, i[S + 4] = _, o = c, s = l;
      }
      return i;
    }
    getFinalDataDelta() {
      return this._dataIsSortedAndDeltaEncoded ? this._data : e._sortAndDeltaEncode(this._dataNonDelta);
    }
    previousResult(t) {
      this.id === t && (this._prevData = this.getFinalDataDelta()), this.initialize();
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
        edits: new Ki(this._prevData, this.getFinalDataDelta()).computeDiff()
      } : this.build();
    }
  };
  sn.SemanticTokensBuilder = gc;
});
var rp = B(eo => {
  "use strict";

  Object.defineProperty(eo, "__esModule", {
    value: !0
  });
  eo.ShowDocumentFeature = void 0;
  var $y = De(),
    Vy = e => class extends e {
      showDocument(t) {
        return this.connection.sendRequest($y.ShowDocumentRequest.type, t);
      }
    };
  eo.ShowDocumentFeature = Vy;
});
var ip = B(to => {
  "use strict";

  Object.defineProperty(to, "__esModule", {
    value: !0
  });
  to.FileOperationsFeature = void 0;
  var tr = De(),
    Wy = e => class extends e {
      onDidCreateFiles(t) {
        return this.connection.onNotification(tr.DidCreateFilesNotification.type, n => t(n));
      }
      onDidRenameFiles(t) {
        return this.connection.onNotification(tr.DidRenameFilesNotification.type, n => t(n));
      }
      onDidDeleteFiles(t) {
        return this.connection.onNotification(tr.DidDeleteFilesNotification.type, n => t(n));
      }
      onWillCreateFiles(t) {
        return this.connection.onRequest(tr.WillCreateFilesRequest.type, (n, r) => t(n, r));
      }
      onWillRenameFiles(t) {
        return this.connection.onRequest(tr.WillRenameFilesRequest.type, (n, r) => t(n, r));
      }
      onWillDeleteFiles(t) {
        return this.connection.onRequest(tr.WillDeleteFilesRequest.type, (n, r) => t(n, r));
      }
    };
  to.FileOperationsFeature = Wy;
});
var op = B(no => {
  "use strict";

  Object.defineProperty(no, "__esModule", {
    value: !0
  });
  no.LinkedEditingRangeFeature = void 0;
  var Uy = De(),
    Hy = e => class extends e {
      onLinkedEditingRange(t) {
        return this.connection.onRequest(Uy.LinkedEditingRangeRequest.type, (n, r) => t(n, r, this.attachWorkDoneProgress(n), void 0));
      }
    };
  no.LinkedEditingRangeFeature = Hy;
});
var sp = B(ro => {
  "use strict";

  Object.defineProperty(ro, "__esModule", {
    value: !0
  });
  ro.TypeHierarchyFeature = void 0;
  var bc = De(),
    By = e => class extends e {
      get typeHierarchy() {
        return {
          onPrepare: t => this.connection.onRequest(bc.TypeHierarchyPrepareRequest.type, (n, r) => t(n, r, this.attachWorkDoneProgress(n), void 0)),
          onSupertypes: t => {
            let n = bc.TypeHierarchySupertypesRequest.type;
            return this.connection.onRequest(n, (r, i) => t(r, i, this.attachWorkDoneProgress(r), this.attachPartialResultProgress(n, r)));
          },
          onSubtypes: t => {
            let n = bc.TypeHierarchySubtypesRequest.type;
            return this.connection.onRequest(n, (r, i) => t(r, i, this.attachWorkDoneProgress(r), this.attachPartialResultProgress(n, r)));
          }
        };
      }
    };
  ro.TypeHierarchyFeature = By;
});
var cp = B(io => {
  "use strict";

  Object.defineProperty(io, "__esModule", {
    value: !0
  });
  io.InlineValueFeature = void 0;
  var ap = De(),
    zy = e => class extends e {
      get inlineValue() {
        return {
          refresh: () => this.connection.sendRequest(ap.InlineValueRefreshRequest.type),
          on: t => this.connection.onRequest(ap.InlineValueRequest.type, (n, r) => t(n, r, this.attachWorkDoneProgress(n)))
        };
      }
    };
  io.InlineValueFeature = zy;
});
var lp = B(oo => {
  "use strict";

  Object.defineProperty(oo, "__esModule", {
    value: !0
  });
  oo.FoldingRangeFeature = void 0;
  var up = De(),
    Jy = e => class extends e {
      get foldingRange() {
        return {
          refresh: () => this.connection.sendRequest(up.FoldingRangeRefreshRequest.type),
          on: t => {
            let n = up.FoldingRangeRequest.type;
            return this.connection.onRequest(n, (r, i) => t(r, i, this.attachWorkDoneProgress(r), this.attachPartialResultProgress(n, r)));
          }
        };
      }
    };
  oo.FoldingRangeFeature = Jy;
});
var fp = B(so => {
  "use strict";

  Object.defineProperty(so, "__esModule", {
    value: !0
  });
  so.InlayHintFeature = void 0;
  var vc = De(),
    Gy = e => class extends e {
      get inlayHint() {
        return {
          refresh: () => this.connection.sendRequest(vc.InlayHintRefreshRequest.type),
          on: t => this.connection.onRequest(vc.InlayHintRequest.type, (n, r) => t(n, r, this.attachWorkDoneProgress(n))),
          resolve: t => this.connection.onRequest(vc.InlayHintResolveRequest.type, (n, r) => t(n, r))
        };
      }
    };
  so.InlayHintFeature = Gy;
});
var dp = B(ao => {
  "use strict";

  Object.defineProperty(ao, "__esModule", {
    value: !0
  });
  ao.DiagnosticFeature = void 0;
  var Ar = De(),
    Xy = e => class extends e {
      get diagnostics() {
        return {
          refresh: () => this.connection.sendRequest(Ar.DiagnosticRefreshRequest.type),
          on: t => this.connection.onRequest(Ar.DocumentDiagnosticRequest.type, (n, r) => t(n, r, this.attachWorkDoneProgress(n), this.attachPartialResultProgress(Ar.DocumentDiagnosticRequest.partialResult, n))),
          onWorkspace: t => this.connection.onRequest(Ar.WorkspaceDiagnosticRequest.type, (n, r) => t(n, r, this.attachWorkDoneProgress(n), this.attachPartialResultProgress(Ar.WorkspaceDiagnosticRequest.partialResult, n)))
        };
      }
    };
  ao.DiagnosticFeature = Xy;
});
var wc = B(co => {
  "use strict";

  Object.defineProperty(co, "__esModule", {
    value: !0
  });
  co.TextDocuments = void 0;
  var yn = De(),
    _c = class {
      _configuration;
      _syncedDocuments;
      _onDidChangeContent;
      _onDidOpen;
      _onDidClose;
      _onDidSave;
      _onWillSave;
      _willSaveWaitUntil;
      constructor(t) {
        this._configuration = t, this._syncedDocuments = new Map(), this._onDidChangeContent = new yn.Emitter(), this._onDidOpen = new yn.Emitter(), this._onDidClose = new yn.Emitter(), this._onDidSave = new yn.Emitter(), this._onWillSave = new yn.Emitter();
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
      onWillSaveWaitUntil(t) {
        this._willSaveWaitUntil = t;
      }
      get onDidSave() {
        return this._onDidSave.event;
      }
      get onDidClose() {
        return this._onDidClose.event;
      }
      get(t) {
        return this._syncedDocuments.get(t);
      }
      all() {
        return Array.from(this._syncedDocuments.values());
      }
      keys() {
        return Array.from(this._syncedDocuments.keys());
      }
      listen(t) {
        t.__textDocumentSync = yn.TextDocumentSyncKind.Incremental;
        let n = [];
        return n.push(t.onDidOpenTextDocument(r => {
          let i = r.textDocument,
            o = this._configuration.create(i.uri, i.languageId, i.version, i.text);
          this._syncedDocuments.set(i.uri, o);
          let s = Object.freeze({
            document: o
          });
          this._onDidOpen.fire(s), this._onDidChangeContent.fire(s);
        })), n.push(t.onDidChangeTextDocument(r => {
          let i = r.textDocument,
            o = r.contentChanges;
          if (o.length === 0) return;
          let {
            version: s
          } = i;
          if (s == null) throw new Error(`Received document change event for ${i.uri} without valid version identifier`);
          let a = this._syncedDocuments.get(i.uri);
          a !== void 0 && (a = this._configuration.update(a, o, s), this._syncedDocuments.set(i.uri, a), this._onDidChangeContent.fire(Object.freeze({
            document: a
          })));
        })), n.push(t.onDidCloseTextDocument(r => {
          let i = this._syncedDocuments.get(r.textDocument.uri);
          i !== void 0 && (this._syncedDocuments.delete(r.textDocument.uri), this._onDidClose.fire(Object.freeze({
            document: i
          })));
        })), n.push(t.onWillSaveTextDocument(r => {
          let i = this._syncedDocuments.get(r.textDocument.uri);
          i !== void 0 && this._onWillSave.fire(Object.freeze({
            document: i,
            reason: r.reason
          }));
        })), n.push(t.onWillSaveTextDocumentWaitUntil((r, i) => {
          let o = this._syncedDocuments.get(r.textDocument.uri);
          return o !== void 0 && this._willSaveWaitUntil ? this._willSaveWaitUntil(Object.freeze({
            document: o,
            reason: r.reason
          }), i) : [];
        })), n.push(t.onDidSaveTextDocument(r => {
          let i = this._syncedDocuments.get(r.textDocument.uri);
          i !== void 0 && this._onDidSave.fire(Object.freeze({
            document: i
          }));
        })), yn.Disposable.create(() => {
          n.forEach(r => r.dispose());
        });
      }
    };
  co.TextDocuments = _c;
});
var Pc = B(nr => {
  "use strict";

  Object.defineProperty(nr, "__esModule", {
    value: !0
  });
  nr.NotebookDocuments = nr.NotebookSyncFeature = void 0;
  var ct = De(),
    pp = wc(),
    Zy = e => class extends e {
      get synchronization() {
        return {
          onDidOpenNotebookDocument: t => this.connection.onNotification(ct.DidOpenNotebookDocumentNotification.type, n => t(n)),
          onDidChangeNotebookDocument: t => this.connection.onNotification(ct.DidChangeNotebookDocumentNotification.type, n => t(n)),
          onDidSaveNotebookDocument: t => this.connection.onNotification(ct.DidSaveNotebookDocumentNotification.type, n => t(n)),
          onDidCloseNotebookDocument: t => this.connection.onNotification(ct.DidCloseNotebookDocumentNotification.type, n => t(n))
        };
      }
    };
  nr.NotebookSyncFeature = Zy;
  var Dc = class e {
      static NULL_DISPOSE = Object.freeze({
        dispose: () => {}
      });
      openHandler;
      changeHandler;
      closeHandler;
      onDidOpenTextDocument(t) {
        return this.openHandler = t, ct.Disposable.create(() => {
          this.openHandler = void 0;
        });
      }
      openTextDocument(t) {
        return this.openHandler && this.openHandler(t);
      }
      onDidChangeTextDocument(t) {
        return this.changeHandler = t, ct.Disposable.create(() => {
          this.changeHandler = t;
        });
      }
      changeTextDocument(t) {
        return this.changeHandler && this.changeHandler(t);
      }
      onDidCloseTextDocument(t) {
        return this.closeHandler = t, ct.Disposable.create(() => {
          this.closeHandler = void 0;
        });
      }
      closeTextDocument(t) {
        return this.closeHandler && this.closeHandler(t);
      }
      onWillSaveTextDocument() {
        return e.NULL_DISPOSE;
      }
      onWillSaveTextDocumentWaitUntil() {
        return e.NULL_DISPOSE;
      }
      onDidSaveTextDocument() {
        return e.NULL_DISPOSE;
      }
    },
    Sc = class {
      notebookDocuments;
      notebookCellMap;
      _onDidOpen;
      _onDidSave;
      _onDidChange;
      _onDidClose;
      _cellTextDocuments;
      constructor(t) {
        t instanceof pp.TextDocuments ? this._cellTextDocuments = t : this._cellTextDocuments = new pp.TextDocuments(t), this.notebookDocuments = new Map(), this.notebookCellMap = new Map(), this._onDidOpen = new ct.Emitter(), this._onDidChange = new ct.Emitter(), this._onDidSave = new ct.Emitter(), this._onDidClose = new ct.Emitter();
      }
      get cellTextDocuments() {
        return this._cellTextDocuments;
      }
      getCellTextDocument(t) {
        return this._cellTextDocuments.get(t.document);
      }
      getNotebookDocument(t) {
        return this.notebookDocuments.get(t);
      }
      getNotebookCell(t) {
        let n = this.notebookCellMap.get(t);
        return n && n[0];
      }
      findNotebookDocumentForCell(t) {
        let n = typeof t == "string" ? t : t.document,
          r = this.notebookCellMap.get(n);
        return r && r[1];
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
      listen(t) {
        let n = new Dc(),
          r = [];
        return r.push(this.cellTextDocuments.listen(n)), r.push(t.notebooks.synchronization.onDidOpenNotebookDocument(async i => {
          this.notebookDocuments.set(i.notebookDocument.uri, i.notebookDocument);
          for (let o of i.cellTextDocuments) await n.openTextDocument({
            textDocument: o
          });
          this.updateCellMap(i.notebookDocument), this._onDidOpen.fire(i.notebookDocument);
        })), r.push(t.notebooks.synchronization.onDidChangeNotebookDocument(async i => {
          let o = this.notebookDocuments.get(i.notebookDocument.uri);
          if (o === void 0) return;
          o.version = i.notebookDocument.version;
          let s = o.metadata,
            a = !1,
            p = i.change;
          p.metadata !== void 0 && (a = !0, o.metadata = p.metadata);
          let c = [],
            l = [],
            x = [],
            f = [];
          if (p.cells !== void 0) {
            let T = p.cells;
            if (T.structure !== void 0) {
              let m = T.structure.array;
              if (o.cells.splice(m.start, m.deleteCount, ...(m.cells !== void 0 ? m.cells : [])), T.structure.didOpen !== void 0) for (let u of T.structure.didOpen) await n.openTextDocument({
                textDocument: u
              }), c.push(u.uri);
              if (T.structure.didClose) for (let u of T.structure.didClose) await n.closeTextDocument({
                textDocument: u
              }), l.push(u.uri);
            }
            if (T.data !== void 0) {
              let m = new Map(T.data.map(u => [u.document, u]));
              for (let u = 0; u <= o.cells.length; u++) {
                let v = m.get(o.cells[u].document);
                if (v !== void 0) {
                  let D = o.cells.splice(u, 1, v);
                  if (x.push({
                    old: D[0],
                    new: v
                  }), m.delete(v.document), m.size === 0) break;
                }
              }
            }
            if (T.textContent !== void 0) for (let m of T.textContent) await n.changeTextDocument({
              textDocument: m.document,
              contentChanges: m.changes
            }), f.push(m.document.uri);
          }
          this.updateCellMap(o);
          let _ = {
            notebookDocument: o
          };
          a && (_.metadata = {
            old: s,
            new: o.metadata
          });
          let y = [];
          for (let T of c) y.push(this.getNotebookCell(T));
          let w = [];
          for (let T of l) w.push(this.getNotebookCell(T));
          let S = [];
          for (let T of f) S.push(this.getNotebookCell(T));
          (y.length > 0 || w.length > 0 || x.length > 0 || S.length > 0) && (_.cells = {
            added: y,
            removed: w,
            changed: {
              data: x,
              textContent: S
            }
          }), (_.metadata !== void 0 || _.cells !== void 0) && this._onDidChange.fire(_);
        })), r.push(t.notebooks.synchronization.onDidSaveNotebookDocument(i => {
          let o = this.notebookDocuments.get(i.notebookDocument.uri);
          o !== void 0 && this._onDidSave.fire(o);
        })), r.push(t.notebooks.synchronization.onDidCloseNotebookDocument(async i => {
          let o = this.notebookDocuments.get(i.notebookDocument.uri);
          if (o !== void 0) {
            this._onDidClose.fire(o);
            for (let s of i.cellTextDocuments) await n.closeTextDocument({
              textDocument: s
            });
            this.notebookDocuments.delete(i.notebookDocument.uri);
            for (let s of o.cells) this.notebookCellMap.delete(s.document);
          }
        })), ct.Disposable.create(() => {
          r.forEach(i => i.dispose());
        });
      }
      updateCellMap(t) {
        for (let n of t.cells) this.notebookCellMap.set(n.document, [n, t]);
      }
    };
  nr.NotebookDocuments = Sc;
});
var hp = B(uo => {
  "use strict";

  Object.defineProperty(uo, "__esModule", {
    value: !0
  });
  uo.MonikerFeature = void 0;
  var Qy = De(),
    Yy = e => class extends e {
      get moniker() {
        return {
          on: t => {
            let n = Qy.MonikerRequest.type;
            return this.connection.onRequest(n, (r, i) => t(r, i, this.attachWorkDoneProgress(r), this.attachPartialResultProgress(n, r)));
          }
        };
      }
    };
  uo.MonikerFeature = Yy;
});
var mp = B(lo => {
  "use strict";

  Object.defineProperty(lo, "__esModule", {
    value: !0
  });
  lo.InlineCompletionFeature = void 0;
  var Ky = De(),
    eb = e => class extends e {
      get inlineCompletion() {
        return {
          on: t => this.connection.onRequest(Ky.InlineCompletionRequest.type, (n, r) => t(n, r, this.attachWorkDoneProgress(n)))
        };
      }
    };
  lo.InlineCompletionFeature = eb;
});
var yp = B(fo => {
  "use strict";

  Object.defineProperty(fo, "__esModule", {
    value: !0
  });
  fo.TextDocumentContentFeature = void 0;
  var gp = De(),
    tb = e => class extends e {
      get textDocumentContent() {
        return {
          refresh: t => this.connection.sendRequest(gp.TextDocumentContentRefreshRequest.type, {
            uri: t
          }),
          on: t => this.connection.onRequest(gp.TextDocumentContentRequest.type, (n, r) => t(n, r))
        };
      }
    };
  fo.TextDocumentContentFeature = tb;
});