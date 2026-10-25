var yy = I(_ => {
  "use strict";

  var gw = _ && _.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    mw = _ && _.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    yw = _ && _.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && gw(t, e, r[i]);
        return mw(t, e), t;
      };
    })();
  Object.defineProperty(_, "__esModule", {
    value: !0
  });
  _.CodeActionRequest = _.DocumentSymbolRequest = _.DocumentHighlightRequest = _.ReferencesRequest = _.DefinitionRequest = _.SignatureHelpRequest = _.SignatureHelpTriggerKind = _.HoverRequest = _.CompletionResolveRequest = _.CompletionRequest = _.CompletionTriggerKind = _.PublishDiagnosticsNotification = _.WatchKind = _.GlobPattern = _.RelativePattern = _.FileChangeType = _.DidChangeWatchedFilesNotification = _.WillSaveTextDocumentWaitUntilRequest = _.WillSaveTextDocumentNotification = _.TextDocumentSaveReason = _.DidSaveTextDocumentNotification = _.DidCloseTextDocumentNotification = _.DidChangeTextDocumentNotification = _.TextDocumentContentChangeEvent = _.DidOpenTextDocumentNotification = _.TextDocumentSyncKind = _.TelemetryEventNotification = _.LogMessageNotification = _.ShowMessageRequest = _.ShowMessageNotification = _.MessageType = _.DidChangeConfigurationNotification = _.ExitNotification = _.ShutdownRequest = _.InitializedNotification = _.InitializeErrorCodes = _.InitializeRequest = _.WorkDoneProgressOptions = _.TextDocumentRegistrationOptions = _.StaticRegistrationOptions = _.PositionEncodingKind = _.RegularExpressionEngineKind = _.FailureHandlingKind = _.ResourceOperationKind = _.UnregistrationRequest = _.RegistrationRequest = _.DocumentSelector = _.NotebookCellTextDocumentFilter = _.NotebookDocumentFilter = _.TextDocumentFilter = void 0;
  _.UniquenessLevel = _.WillDeleteFilesRequest = _.DidDeleteFilesNotification = _.WillRenameFilesRequest = _.DidRenameFilesNotification = _.WillCreateFilesRequest = _.DidCreateFilesNotification = _.FileOperationPatternKind = _.LinkedEditingRangeRequest = _.ShowDocumentRequest = _.SemanticTokensRegistrationType = _.SemanticTokensRefreshRequest = _.SemanticTokensRangeRequest = _.SemanticTokensDeltaRequest = _.SemanticTokensRequest = _.TokenFormat = _.CallHierarchyPrepareRequest = _.CallHierarchyOutgoingCallsRequest = _.CallHierarchyIncomingCallsRequest = _.WorkDoneProgressCancelNotification = _.WorkDoneProgressCreateRequest = _.WorkDoneProgress = _.SelectionRangeRequest = _.DeclarationRequest = _.FoldingRangeRefreshRequest = _.FoldingRangeRequest = _.ColorPresentationRequest = _.DocumentColorRequest = _.ConfigurationRequest = _.DidChangeWorkspaceFoldersNotification = _.WorkspaceFoldersRequest = _.TypeDefinitionRequest = _.ImplementationRequest = _.ApplyWorkspaceEditRequest = _.ExecuteCommandRequest = _.PrepareRenameRequest = _.RenameRequest = _.PrepareSupportDefaultBehavior = _.DocumentOnTypeFormattingRequest = _.DocumentRangesFormattingRequest = _.DocumentRangeFormattingRequest = _.DocumentFormattingRequest = _.DocumentLinkResolveRequest = _.DocumentLinkRequest = _.CodeLensRefreshRequest = _.CodeLensResolveRequest = _.CodeLensRequest = _.WorkspaceSymbolResolveRequest = _.WorkspaceSymbolRequest = _.CodeActionResolveRequest = void 0;
  _.TextDocumentContentRefreshRequest = _.TextDocumentContentRequest = _.InlineCompletionRequest = _.DidCloseNotebookDocumentNotification = _.DidSaveNotebookDocumentNotification = _.DidChangeNotebookDocumentNotification = _.NotebookCellArrayChange = _.DidOpenNotebookDocumentNotification = _.NotebookDocumentSyncRegistrationType = _.NotebookDocument = _.NotebookCell = _.ExecutionSummary = _.NotebookCellKind = _.DiagnosticRefreshRequest = _.WorkspaceDiagnosticRequest = _.DocumentDiagnosticRequest = _.DocumentDiagnosticReportKind = _.DiagnosticServerCancellationData = _.InlayHintRefreshRequest = _.InlayHintResolveRequest = _.InlayHintRequest = _.InlineValueRefreshRequest = _.InlineValueRequest = _.TypeHierarchySupertypesRequest = _.TypeHierarchySubtypesRequest = _.TypeHierarchyPrepareRequest = _.MonikerRequest = _.MonikerKind = void 0;
  var N = Ne(),
    im = (To(), Zi(Ro)),
    ut = yw(Oo()),
    _w = jp();
  Object.defineProperty(_, "ImplementationRequest", {
    enumerable: !0,
    get: function () {
      return _w.ImplementationRequest;
    }
  });
  var vw = Fp();
  Object.defineProperty(_, "TypeDefinitionRequest", {
    enumerable: !0,
    get: function () {
      return vw.TypeDefinitionRequest;
    }
  });
  var fy = kp();
  Object.defineProperty(_, "WorkspaceFoldersRequest", {
    enumerable: !0,
    get: function () {
      return fy.WorkspaceFoldersRequest;
    }
  });
  Object.defineProperty(_, "DidChangeWorkspaceFoldersNotification", {
    enumerable: !0,
    get: function () {
      return fy.DidChangeWorkspaceFoldersNotification;
    }
  });
  var bw = Hp();
  Object.defineProperty(_, "ConfigurationRequest", {
    enumerable: !0,
    get: function () {
      return bw.ConfigurationRequest;
    }
  });
  var hy = zp();
  Object.defineProperty(_, "DocumentColorRequest", {
    enumerable: !0,
    get: function () {
      return hy.DocumentColorRequest;
    }
  });
  Object.defineProperty(_, "ColorPresentationRequest", {
    enumerable: !0,
    get: function () {
      return hy.ColorPresentationRequest;
    }
  });
  var py = Gp();
  Object.defineProperty(_, "FoldingRangeRequest", {
    enumerable: !0,
    get: function () {
      return py.FoldingRangeRequest;
    }
  });
  Object.defineProperty(_, "FoldingRangeRefreshRequest", {
    enumerable: !0,
    get: function () {
      return py.FoldingRangeRefreshRequest;
    }
  });
  var Cw = Xp();
  Object.defineProperty(_, "DeclarationRequest", {
    enumerable: !0,
    get: function () {
      return Cw.DeclarationRequest;
    }
  });
  var ww = Qp();
  Object.defineProperty(_, "SelectionRangeRequest", {
    enumerable: !0,
    get: function () {
      return ww.SelectionRangeRequest;
    }
  });
  var Rl = tg();
  Object.defineProperty(_, "WorkDoneProgress", {
    enumerable: !0,
    get: function () {
      return Rl.WorkDoneProgress;
    }
  });
  Object.defineProperty(_, "WorkDoneProgressCreateRequest", {
    enumerable: !0,
    get: function () {
      return Rl.WorkDoneProgressCreateRequest;
    }
  });
  Object.defineProperty(_, "WorkDoneProgressCancelNotification", {
    enumerable: !0,
    get: function () {
      return Rl.WorkDoneProgressCancelNotification;
    }
  });
  var Tl = sg();
  Object.defineProperty(_, "CallHierarchyIncomingCallsRequest", {
    enumerable: !0,
    get: function () {
      return Tl.CallHierarchyIncomingCallsRequest;
    }
  });
  Object.defineProperty(_, "CallHierarchyOutgoingCallsRequest", {
    enumerable: !0,
    get: function () {
      return Tl.CallHierarchyOutgoingCallsRequest;
    }
  });
  Object.defineProperty(_, "CallHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return Tl.CallHierarchyPrepareRequest;
    }
  });
  var ji = dg();
  Object.defineProperty(_, "TokenFormat", {
    enumerable: !0,
    get: function () {
      return ji.TokenFormat;
    }
  });
  Object.defineProperty(_, "SemanticTokensRequest", {
    enumerable: !0,
    get: function () {
      return ji.SemanticTokensRequest;
    }
  });
  Object.defineProperty(_, "SemanticTokensDeltaRequest", {
    enumerable: !0,
    get: function () {
      return ji.SemanticTokensDeltaRequest;
    }
  });
  Object.defineProperty(_, "SemanticTokensRangeRequest", {
    enumerable: !0,
    get: function () {
      return ji.SemanticTokensRangeRequest;
    }
  });
  Object.defineProperty(_, "SemanticTokensRefreshRequest", {
    enumerable: !0,
    get: function () {
      return ji.SemanticTokensRefreshRequest;
    }
  });
  Object.defineProperty(_, "SemanticTokensRegistrationType", {
    enumerable: !0,
    get: function () {
      return ji.SemanticTokensRegistrationType;
    }
  });
  var Sw = hg();
  Object.defineProperty(_, "ShowDocumentRequest", {
    enumerable: !0,
    get: function () {
      return Sw.ShowDocumentRequest;
    }
  });
  var Dw = gg();
  Object.defineProperty(_, "LinkedEditingRangeRequest", {
    enumerable: !0,
    get: function () {
      return Dw.LinkedEditingRangeRequest;
    }
  });
  var Vr = Sg();
  Object.defineProperty(_, "FileOperationPatternKind", {
    enumerable: !0,
    get: function () {
      return Vr.FileOperationPatternKind;
    }
  });
  Object.defineProperty(_, "DidCreateFilesNotification", {
    enumerable: !0,
    get: function () {
      return Vr.DidCreateFilesNotification;
    }
  });
  Object.defineProperty(_, "WillCreateFilesRequest", {
    enumerable: !0,
    get: function () {
      return Vr.WillCreateFilesRequest;
    }
  });
  Object.defineProperty(_, "DidRenameFilesNotification", {
    enumerable: !0,
    get: function () {
      return Vr.DidRenameFilesNotification;
    }
  });
  Object.defineProperty(_, "WillRenameFilesRequest", {
    enumerable: !0,
    get: function () {
      return Vr.WillRenameFilesRequest;
    }
  });
  Object.defineProperty(_, "DidDeleteFilesNotification", {
    enumerable: !0,
    get: function () {
      return Vr.DidDeleteFilesNotification;
    }
  });
  Object.defineProperty(_, "WillDeleteFilesRequest", {
    enumerable: !0,
    get: function () {
      return Vr.WillDeleteFilesRequest;
    }
  });
  var Ol = Tg();
  Object.defineProperty(_, "UniquenessLevel", {
    enumerable: !0,
    get: function () {
      return Ol.UniquenessLevel;
    }
  });
  Object.defineProperty(_, "MonikerKind", {
    enumerable: !0,
    get: function () {
      return Ol.MonikerKind;
    }
  });
  Object.defineProperty(_, "MonikerRequest", {
    enumerable: !0,
    get: function () {
      return Ol.MonikerRequest;
    }
  });
  var El = qg();
  Object.defineProperty(_, "TypeHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return El.TypeHierarchyPrepareRequest;
    }
  });
  Object.defineProperty(_, "TypeHierarchySubtypesRequest", {
    enumerable: !0,
    get: function () {
      return El.TypeHierarchySubtypesRequest;
    }
  });
  Object.defineProperty(_, "TypeHierarchySupertypesRequest", {
    enumerable: !0,
    get: function () {
      return El.TypeHierarchySupertypesRequest;
    }
  });
  var gy = jg();
  Object.defineProperty(_, "InlineValueRequest", {
    enumerable: !0,
    get: function () {
      return gy.InlineValueRequest;
    }
  });
  Object.defineProperty(_, "InlineValueRefreshRequest", {
    enumerable: !0,
    get: function () {
      return gy.InlineValueRefreshRequest;
    }
  });
  var xl = Ag();
  Object.defineProperty(_, "InlayHintRequest", {
    enumerable: !0,
    get: function () {
      return xl.InlayHintRequest;
    }
  });
  Object.defineProperty(_, "InlayHintResolveRequest", {
    enumerable: !0,
    get: function () {
      return xl.InlayHintResolveRequest;
    }
  });
  Object.defineProperty(_, "InlayHintRefreshRequest", {
    enumerable: !0,
    get: function () {
      return xl.InlayHintRefreshRequest;
    }
  });
  var ys = Kg();
  Object.defineProperty(_, "DiagnosticServerCancellationData", {
    enumerable: !0,
    get: function () {
      return ys.DiagnosticServerCancellationData;
    }
  });
  Object.defineProperty(_, "DocumentDiagnosticReportKind", {
    enumerable: !0,
    get: function () {
      return ys.DocumentDiagnosticReportKind;
    }
  });
  Object.defineProperty(_, "DocumentDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return ys.DocumentDiagnosticRequest;
    }
  });
  Object.defineProperty(_, "WorkspaceDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return ys.WorkspaceDiagnosticRequest;
    }
  });
  Object.defineProperty(_, "DiagnosticRefreshRequest", {
    enumerable: !0,
    get: function () {
      return ys.DiagnosticRefreshRequest;
    }
  });
  var bn = Yg();
  Object.defineProperty(_, "NotebookCellKind", {
    enumerable: !0,
    get: function () {
      return bn.NotebookCellKind;
    }
  });
  Object.defineProperty(_, "ExecutionSummary", {
    enumerable: !0,
    get: function () {
      return bn.ExecutionSummary;
    }
  });
  Object.defineProperty(_, "NotebookCell", {
    enumerable: !0,
    get: function () {
      return bn.NotebookCell;
    }
  });
  Object.defineProperty(_, "NotebookDocument", {
    enumerable: !0,
    get: function () {
      return bn.NotebookDocument;
    }
  });
  Object.defineProperty(_, "NotebookDocumentSyncRegistrationType", {
    enumerable: !0,
    get: function () {
      return bn.NotebookDocumentSyncRegistrationType;
    }
  });
  Object.defineProperty(_, "DidOpenNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return bn.DidOpenNotebookDocumentNotification;
    }
  });
  Object.defineProperty(_, "NotebookCellArrayChange", {
    enumerable: !0,
    get: function () {
      return bn.NotebookCellArrayChange;
    }
  });
  Object.defineProperty(_, "DidChangeNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return bn.DidChangeNotebookDocumentNotification;
    }
  });
  Object.defineProperty(_, "DidSaveNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return bn.DidSaveNotebookDocumentNotification;
    }
  });
  Object.defineProperty(_, "DidCloseNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return bn.DidCloseNotebookDocumentNotification;
    }
  });
  var Pw = em();
  Object.defineProperty(_, "InlineCompletionRequest", {
    enumerable: !0,
    get: function () {
      return Pw.InlineCompletionRequest;
    }
  });
  var my = rm();
  Object.defineProperty(_, "TextDocumentContentRequest", {
    enumerable: !0,
    get: function () {
      return my.TextDocumentContentRequest;
    }
  });
  Object.defineProperty(_, "TextDocumentContentRefreshRequest", {
    enumerable: !0,
    get: function () {
      return my.TextDocumentContentRefreshRequest;
    }
  });
  var bl;
  (function (n) {
    function e(t) {
      let r = t;
      return ut.string(r) || ut.string(r.language) || ut.string(r.scheme) || Pl.is(r.pattern);
    }
    n.is = e;
  })(bl || (_.TextDocumentFilter = bl = {}));
  var Cl;
  (function (n) {
    function e(t) {
      let r = t;
      return ut.objectLiteral(r) && (ut.string(r.notebookType) || ut.string(r.scheme) || ut.string(r.pattern));
    }
    n.is = e;
  })(Cl || (_.NotebookDocumentFilter = Cl = {}));
  var wl;
  (function (n) {
    function e(t) {
      let r = t;
      return ut.objectLiteral(r) && (ut.string(r.notebook) || Cl.is(r.notebook)) && (r.language === void 0 || ut.string(r.language));
    }
    n.is = e;
  })(wl || (_.NotebookCellTextDocumentFilter = wl = {}));
  var Sl;
  (function (n) {
    function e(t) {
      if (!Array.isArray(t)) return !1;
      for (let r of t) if (!ut.string(r) && !bl.is(r) && !wl.is(r)) return !1;
      return !0;
    }
    n.is = e;
  })(Sl || (_.DocumentSelector = Sl = {}));
  var sm;
  (function (n) {
    n.method = "client/registerCapability", n.messageDirection = N.MessageDirection.serverToClient, n.type = new N.ProtocolRequestType(n.method);
  })(sm || (_.RegistrationRequest = sm = {}));
  var om;
  (function (n) {
    n.method = "client/unregisterCapability", n.messageDirection = N.MessageDirection.serverToClient, n.type = new N.ProtocolRequestType(n.method);
  })(om || (_.UnregistrationRequest = om = {}));
  var am;
  (function (n) {
    n.Create = "create", n.Rename = "rename", n.Delete = "delete";
  })(am || (_.ResourceOperationKind = am = {}));
  var cm;
  (function (n) {
    n.Abort = "abort", n.Transactional = "transactional", n.TextOnlyTransactional = "textOnlyTransactional", n.Undo = "undo";
  })(cm || (_.FailureHandlingKind = cm = {}));
  var um;
  (function (n) {
    n.ES2020 = "ES2020";
  })(um || (_.RegularExpressionEngineKind = um = {}));
  var lm;
  (function (n) {
    n.UTF8 = "utf-8", n.UTF16 = "utf-16", n.UTF32 = "utf-32";
  })(lm || (_.PositionEncodingKind = lm = {}));
  var dm;
  (function (n) {
    function e(t) {
      let r = t;
      return r && ut.string(r.id) && r.id.length > 0;
    }
    n.hasId = e;
  })(dm || (_.StaticRegistrationOptions = dm = {}));
  var fm;
  (function (n) {
    function e(t) {
      let r = t;
      return r && (r.documentSelector === null || Sl.is(r.documentSelector));
    }
    n.is = e;
  })(fm || (_.TextDocumentRegistrationOptions = fm = {}));
  var hm;
  (function (n) {
    function e(r) {
      let i = r;
      return ut.objectLiteral(i) && (i.workDoneProgress === void 0 || ut.boolean(i.workDoneProgress));
    }
    n.is = e;
    function t(r) {
      let i = r;
      return i && ut.boolean(i.workDoneProgress);
    }
    n.hasWorkDoneProgress = t;
  })(hm || (_.WorkDoneProgressOptions = hm = {}));
  var pm;
  (function (n) {
    n.method = "initialize", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method);
  })(pm || (_.InitializeRequest = pm = {}));
  var gm;
  (function (n) {
    n.unknownProtocolVersion = 1;
  })(gm || (_.InitializeErrorCodes = gm = {}));
  var mm;
  (function (n) {
    n.method = "initialized", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolNotificationType(n.method);
  })(mm || (_.InitializedNotification = mm = {}));
  var ym;
  (function (n) {
    n.method = "shutdown", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType0(n.method);
  })(ym || (_.ShutdownRequest = ym = {}));
  var _m;
  (function (n) {
    n.method = "exit", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolNotificationType0(n.method);
  })(_m || (_.ExitNotification = _m = {}));
  var vm;
  (function (n) {
    n.method = "workspace/didChangeConfiguration", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolNotificationType(n.method), n.capabilities = N.CM.create("workspace.didChangeConfiguration", void 0);
  })(vm || (_.DidChangeConfigurationNotification = vm = {}));
  var bm;
  (function (n) {
    n.Error = 1, n.Warning = 2, n.Info = 3, n.Log = 4, n.Debug = 5;
  })(bm || (_.MessageType = bm = {}));
  var Cm;
  (function (n) {
    n.method = "window/showMessage", n.messageDirection = N.MessageDirection.serverToClient, n.type = new N.ProtocolNotificationType(n.method), n.capabilities = N.CM.create("window.showMessage", void 0);
  })(Cm || (_.ShowMessageNotification = Cm = {}));
  var wm;
  (function (n) {
    n.method = "window/showMessageRequest", n.messageDirection = N.MessageDirection.serverToClient, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("window.showMessage", void 0);
  })(wm || (_.ShowMessageRequest = wm = {}));
  var Sm;
  (function (n) {
    n.method = "window/logMessage", n.messageDirection = N.MessageDirection.serverToClient, n.type = new N.ProtocolNotificationType(n.method);
  })(Sm || (_.LogMessageNotification = Sm = {}));
  var Dm;
  (function (n) {
    n.method = "telemetry/event", n.messageDirection = N.MessageDirection.serverToClient, n.type = new N.ProtocolNotificationType(n.method);
  })(Dm || (_.TelemetryEventNotification = Dm = {}));
  var Pm;
  (function (n) {
    n.None = 0, n.Full = 1, n.Incremental = 2;
  })(Pm || (_.TextDocumentSyncKind = Pm = {}));
  var Rm;
  (function (n) {
    n.method = "textDocument/didOpen", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolNotificationType(n.method), n.capabilities = N.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(Rm || (_.DidOpenTextDocumentNotification = Rm = {}));
  var Tm;
  (function (n) {
    function e(r) {
      let i = r;
      return i != null && typeof i.text == "string" && i.range !== void 0 && (i.rangeLength === void 0 || typeof i.rangeLength == "number");
    }
    n.isIncremental = e;
    function t(r) {
      let i = r;
      return i != null && typeof i.text == "string" && i.range === void 0 && i.rangeLength === void 0;
    }
    n.isFull = t;
  })(Tm || (_.TextDocumentContentChangeEvent = Tm = {}));
  var Om;
  (function (n) {
    n.method = "textDocument/didChange", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolNotificationType(n.method), n.capabilities = N.CM.create("textDocument.synchronization", "textDocumentSync");
  })(Om || (_.DidChangeTextDocumentNotification = Om = {}));
  var Em;
  (function (n) {
    n.method = "textDocument/didClose", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolNotificationType(n.method), n.capabilities = N.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(Em || (_.DidCloseTextDocumentNotification = Em = {}));
  var xm;
  (function (n) {
    n.method = "textDocument/didSave", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolNotificationType(n.method), n.capabilities = N.CM.create("textDocument.synchronization.didSave", "textDocumentSync.save");
  })(xm || (_.DidSaveTextDocumentNotification = xm = {}));
  var qm;
  (function (n) {
    n.Manual = 1, n.AfterDelay = 2, n.FocusOut = 3;
  })(qm || (_.TextDocumentSaveReason = qm = {}));
  var Mm;
  (function (n) {
    n.method = "textDocument/willSave", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolNotificationType(n.method), n.capabilities = N.CM.create("textDocument.synchronization.willSave", "textDocumentSync.willSave");
  })(Mm || (_.WillSaveTextDocumentNotification = Mm = {}));
  var Im;
  (function (n) {
    n.method = "textDocument/willSaveWaitUntil", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.synchronization.willSaveWaitUntil", "textDocumentSync.willSaveWaitUntil");
  })(Im || (_.WillSaveTextDocumentWaitUntilRequest = Im = {}));
  var jm;
  (function (n) {
    n.method = "workspace/didChangeWatchedFiles", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolNotificationType(n.method), n.capabilities = N.CM.create("workspace.didChangeWatchedFiles", void 0);
  })(jm || (_.DidChangeWatchedFilesNotification = jm = {}));
  var Nm;
  (function (n) {
    n.Created = 1, n.Changed = 2, n.Deleted = 3;
  })(Nm || (_.FileChangeType = Nm = {}));
  var Dl;
  (function (n) {
    function e(t) {
      let r = t;
      return ut.objectLiteral(r) && (im.URI.is(r.baseUri) || im.WorkspaceFolder.is(r.baseUri)) && ut.string(r.pattern);
    }
    n.is = e;
  })(Dl || (_.RelativePattern = Dl = {}));
  var Pl;
  (function (n) {
    function e(t) {
      let r = t;
      return ut.string(r) || Dl.is(r);
    }
    n.is = e;
  })(Pl || (_.GlobPattern = Pl = {}));
  var Fm;
  (function (n) {
    n.Create = 1, n.Change = 2, n.Delete = 4;
  })(Fm || (_.WatchKind = Fm = {}));
  var Lm;
  (function (n) {
    n.method = "textDocument/publishDiagnostics", n.messageDirection = N.MessageDirection.serverToClient, n.type = new N.ProtocolNotificationType(n.method), n.capabilities = N.CM.create("textDocument.publishDiagnostics", void 0);
  })(Lm || (_.PublishDiagnosticsNotification = Lm = {}));
  var Am;
  (function (n) {
    n.Invoked = 1, n.TriggerCharacter = 2, n.TriggerForIncompleteCompletions = 3;
  })(Am || (_.CompletionTriggerKind = Am = {}));
  var km;
  (function (n) {
    n.method = "textDocument/completion", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.completion", "completionProvider");
  })(km || (_.CompletionRequest = km = {}));
  var $m;
  (function (n) {
    n.method = "completionItem/resolve", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.completion.completionItem.resolveSupport", "completionProvider.resolveProvider");
  })($m || (_.CompletionResolveRequest = $m = {}));
  var Hm;
  (function (n) {
    n.method = "textDocument/hover", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.hover", "hoverProvider");
  })(Hm || (_.HoverRequest = Hm = {}));
  var Um;
  (function (n) {
    n.Invoked = 1, n.TriggerCharacter = 2, n.ContentChange = 3;
  })(Um || (_.SignatureHelpTriggerKind = Um = {}));
  var Wm;
  (function (n) {
    n.method = "textDocument/signatureHelp", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.signatureHelp", "signatureHelpProvider");
  })(Wm || (_.SignatureHelpRequest = Wm = {}));
  var zm;
  (function (n) {
    n.method = "textDocument/definition", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.definition", "definitionProvider");
  })(zm || (_.DefinitionRequest = zm = {}));
  var Km;
  (function (n) {
    n.method = "textDocument/references", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.references", "referencesProvider");
  })(Km || (_.ReferencesRequest = Km = {}));
  var Bm;
  (function (n) {
    n.method = "textDocument/documentHighlight", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.documentHighlight", "documentHighlightProvider");
  })(Bm || (_.DocumentHighlightRequest = Bm = {}));
  var Gm;
  (function (n) {
    n.method = "textDocument/documentSymbol", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.documentSymbol", "documentSymbolProvider");
  })(Gm || (_.DocumentSymbolRequest = Gm = {}));
  var Vm;
  (function (n) {
    n.method = "textDocument/codeAction", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.codeAction", "codeActionProvider");
  })(Vm || (_.CodeActionRequest = Vm = {}));
  var Xm;
  (function (n) {
    n.method = "codeAction/resolve", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.codeAction.resolveSupport", "codeActionProvider.resolveProvider");
  })(Xm || (_.CodeActionResolveRequest = Xm = {}));
  var Jm;
  (function (n) {
    n.method = "workspace/symbol", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("workspace.symbol", "workspaceSymbolProvider");
  })(Jm || (_.WorkspaceSymbolRequest = Jm = {}));
  var Qm;
  (function (n) {
    n.method = "workspaceSymbol/resolve", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("workspace.symbol.resolveSupport", "workspaceSymbolProvider.resolveProvider");
  })(Qm || (_.WorkspaceSymbolResolveRequest = Qm = {}));
  var Ym;
  (function (n) {
    n.method = "textDocument/codeLens", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.codeLens", "codeLensProvider");
  })(Ym || (_.CodeLensRequest = Ym = {}));
  var Zm;
  (function (n) {
    n.method = "codeLens/resolve", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.codeLens.resolveSupport", "codeLensProvider.resolveProvider");
  })(Zm || (_.CodeLensResolveRequest = Zm = {}));
  var ey;
  (function (n) {
    n.method = "workspace/codeLens/refresh", n.messageDirection = N.MessageDirection.serverToClient, n.type = new N.ProtocolRequestType0(n.method), n.capabilities = N.CM.create("workspace.codeLens", void 0);
  })(ey || (_.CodeLensRefreshRequest = ey = {}));
  var ty;
  (function (n) {
    n.method = "textDocument/documentLink", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.documentLink", "documentLinkProvider");
  })(ty || (_.DocumentLinkRequest = ty = {}));
  var ny;
  (function (n) {
    n.method = "documentLink/resolve", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.documentLink", "documentLinkProvider.resolveProvider");
  })(ny || (_.DocumentLinkResolveRequest = ny = {}));
  var ry;
  (function (n) {
    n.method = "textDocument/formatting", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.formatting", "documentFormattingProvider");
  })(ry || (_.DocumentFormattingRequest = ry = {}));
  var iy;
  (function (n) {
    n.method = "textDocument/rangeFormatting", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.rangeFormatting", "documentRangeFormattingProvider");
  })(iy || (_.DocumentRangeFormattingRequest = iy = {}));
  var sy;
  (function (n) {
    n.method = "textDocument/rangesFormatting", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.rangeFormatting.rangesSupport", "documentRangeFormattingProvider.rangesSupport");
  })(sy || (_.DocumentRangesFormattingRequest = sy = {}));
  var oy;
  (function (n) {
    n.method = "textDocument/onTypeFormatting", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.onTypeFormatting", "documentOnTypeFormattingProvider");
  })(oy || (_.DocumentOnTypeFormattingRequest = oy = {}));
  var ay;
  (function (n) {
    n.Identifier = 1;
  })(ay || (_.PrepareSupportDefaultBehavior = ay = {}));
  var cy;
  (function (n) {
    n.method = "textDocument/rename", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.rename", "renameProvider");
  })(cy || (_.RenameRequest = cy = {}));
  var uy;
  (function (n) {
    n.method = "textDocument/prepareRename", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("textDocument.rename.prepareSupport", "renameProvider.prepareProvider");
  })(uy || (_.PrepareRenameRequest = uy = {}));
  var ly;
  (function (n) {
    n.method = "workspace/executeCommand", n.messageDirection = N.MessageDirection.clientToServer, n.type = new N.ProtocolRequestType(n.method), n.capabilities = N.CM.create("workspace.executeCommand", "executeCommandProvider");
  })(ly || (_.ExecuteCommandRequest = ly = {}));
  var dy;
  (function (n) {
    n.method = "workspace/applyEdit", n.messageDirection = N.MessageDirection.serverToClient, n.type = new N.ProtocolRequestType("workspace/applyEdit"), n.capabilities = N.CM.create("workspace.applyEdit", void 0);
  })(dy || (_.ApplyWorkspaceEditRequest = dy = {}));
});
var vy = I(ql => {
  "use strict";

  Object.defineProperty(ql, "__esModule", {
    value: !0
  });
  ql.createProtocolConnection = Rw;
  var _y = Vn();
  function Rw(n, e, t, r) {
    return _y.ConnectionStrategy.is(r) && (r = {
      connectionStrategy: r
    }), (0, _y.createMessageConnection)(n, e, t, r);
  }
});
var ae = I(Ft => {
  "use strict";

  var Tw = Ft && Ft.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    Ao = Ft && Ft.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && Tw(e, n, t);
    };
  Object.defineProperty(Ft, "__esModule", {
    value: !0
  });
  Ft.LSPErrorCodes = Ft.createProtocolConnection = void 0;
  Ao(Vn(), Ft);
  Ao((To(), Zi(Ro)), Ft);
  Ao(Ne(), Ft);
  Ao(yy(), Ft);
  var Ow = vy();
  Object.defineProperty(Ft, "createProtocolConnection", {
    enumerable: !0,
    get: function () {
      return Ow.createProtocolConnection;
    }
  });
  var by;
  (function (n) {
    n.lspReservedErrorRangeStart = -32899, n.RequestFailed = -32803, n.ServerCancelled = -32802, n.ContentModified = -32801, n.RequestCancelled = -32800, n.lspReservedErrorRangeEnd = -32800;
  })(by || (Ft.LSPErrorCodes = by = {}));
});
var Yt = I(Qt => {
  "use strict";

  Object.defineProperty(Qt, "__esModule", {
    value: !0
  });
  Qt.boolean = Ew;
  Qt.string = Cy;
  Qt.number = xw;
  Qt.error = qw;
  Qt.func = wy;
  Qt.array = Sy;
  Qt.stringArray = Mw;
  Qt.typedArray = Iw;
  Qt.thenable = Dy;
  Qt.asPromise = jw;
  function Ew(n) {
    return n === !0 || n === !1;
  }
  function Cy(n) {
    return typeof n == "string" || n instanceof String;
  }
  function xw(n) {
    return typeof n == "number" || n instanceof Number;
  }
  function qw(n) {
    return n instanceof Error;
  }
  function wy(n) {
    return typeof n == "function";
  }
  function Sy(n) {
    return Array.isArray(n);
  }
  function Mw(n) {
    return Sy(n) && n.every(e => Cy(e));
  }
  function Iw(n, e) {
    return Array.isArray(n) && n.every(e);
  }
  function Dy(n) {
    return n && wy(n.then);
  }
  function jw(n) {
    return n instanceof Promise ? n : Dy(n) ? new Promise((e, t) => {
      n.then(r => e(r), r => t(r));
    }) : Promise.resolve(n);
  }
});
var Fe = I(jr => {
  "use strict";

  Object.defineProperty(jr, "__esModule", {
    value: !0
  });
  jr.empty = void 0;
  jr.v4 = Py;
  jr.isUUID = Ry;
  jr.parse = Fw;
  jr.generateUuid = Lw;
  var _s = class {
      _value;
      constructor(e) {
        this._value = e;
      }
      asHex() {
        return this._value;
      }
      equals(e) {
        return this.asHex() === e.asHex();
      }
    },
    Ml = class n extends _s {
      static _chars = ["0", "1", "2", "3", "4", "5", "6", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
      static _timeHighBits = ["8", "9", "a", "b"];
      static _oneOf(e) {
        return e[Math.floor(e.length * Math.random())];
      }
      static _randomHex() {
        return n._oneOf(n._chars);
      }
      constructor() {
        super([n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), "-", n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), "-", "4", n._randomHex(), n._randomHex(), n._randomHex(), "-", n._oneOf(n._timeHighBits), n._randomHex(), n._randomHex(), n._randomHex(), "-", n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex()].join(""));
      }
    };
  jr.empty = new _s("00000000-0000-0000-0000-000000000000");
  function Py() {
    return new Ml();
  }
  var Nw = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function Ry(n) {
    return Nw.test(n);
  }
  function Fw(n) {
    if (!Ry(n)) throw new Error("invalid uuid");
    return new _s(n);
  }
  function Lw() {
    return Py().asHex();
  }
});