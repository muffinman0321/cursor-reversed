var Rg = ne(_ => {
  "use strict";

  var Q2 = _ && _.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    ev = _ && _.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    tv = _ && _.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && Q2(n, e, i[r]);
        return ev(n, e), n;
      };
    })();
  Object.defineProperty(_, "__esModule", {
    value: !0
  });
  _.CodeActionRequest = _.DocumentSymbolRequest = _.DocumentHighlightRequest = _.ReferencesRequest = _.DefinitionRequest = _.SignatureHelpRequest = _.SignatureHelpTriggerKind = _.HoverRequest = _.CompletionResolveRequest = _.CompletionRequest = _.CompletionTriggerKind = _.PublishDiagnosticsNotification = _.WatchKind = _.GlobPattern = _.RelativePattern = _.FileChangeType = _.DidChangeWatchedFilesNotification = _.WillSaveTextDocumentWaitUntilRequest = _.WillSaveTextDocumentNotification = _.TextDocumentSaveReason = _.DidSaveTextDocumentNotification = _.DidCloseTextDocumentNotification = _.DidChangeTextDocumentNotification = _.TextDocumentContentChangeEvent = _.DidOpenTextDocumentNotification = _.TextDocumentSyncKind = _.TelemetryEventNotification = _.LogMessageNotification = _.ShowMessageRequest = _.ShowMessageNotification = _.MessageType = _.DidChangeConfigurationNotification = _.ExitNotification = _.ShutdownRequest = _.InitializedNotification = _.InitializeErrorCodes = _.InitializeRequest = _.WorkDoneProgressOptions = _.TextDocumentRegistrationOptions = _.StaticRegistrationOptions = _.PositionEncodingKind = _.RegularExpressionEngineKind = _.FailureHandlingKind = _.ResourceOperationKind = _.UnregistrationRequest = _.RegistrationRequest = _.DocumentSelector = _.NotebookCellTextDocumentFilter = _.NotebookDocumentFilter = _.TextDocumentFilter = void 0;
  _.UniquenessLevel = _.WillDeleteFilesRequest = _.DidDeleteFilesNotification = _.WillRenameFilesRequest = _.DidRenameFilesNotification = _.WillCreateFilesRequest = _.DidCreateFilesNotification = _.FileOperationPatternKind = _.LinkedEditingRangeRequest = _.ShowDocumentRequest = _.SemanticTokensRegistrationType = _.SemanticTokensRefreshRequest = _.SemanticTokensRangeRequest = _.SemanticTokensDeltaRequest = _.SemanticTokensRequest = _.TokenFormat = _.CallHierarchyPrepareRequest = _.CallHierarchyOutgoingCallsRequest = _.CallHierarchyIncomingCallsRequest = _.WorkDoneProgressCancelNotification = _.WorkDoneProgressCreateRequest = _.WorkDoneProgress = _.SelectionRangeRequest = _.DeclarationRequest = _.FoldingRangeRefreshRequest = _.FoldingRangeRequest = _.ColorPresentationRequest = _.DocumentColorRequest = _.ConfigurationRequest = _.DidChangeWorkspaceFoldersNotification = _.WorkspaceFoldersRequest = _.TypeDefinitionRequest = _.ImplementationRequest = _.ApplyWorkspaceEditRequest = _.ExecuteCommandRequest = _.PrepareRenameRequest = _.RenameRequest = _.PrepareSupportDefaultBehavior = _.DocumentOnTypeFormattingRequest = _.DocumentRangesFormattingRequest = _.DocumentRangeFormattingRequest = _.DocumentFormattingRequest = _.DocumentLinkResolveRequest = _.DocumentLinkRequest = _.CodeLensRefreshRequest = _.CodeLensResolveRequest = _.CodeLensRequest = _.WorkspaceSymbolResolveRequest = _.WorkspaceSymbolRequest = _.CodeActionResolveRequest = void 0;
  _.TextDocumentContentRefreshRequest = _.TextDocumentContentRequest = _.InlineCompletionRequest = _.DidCloseNotebookDocumentNotification = _.DidSaveNotebookDocumentNotification = _.DidChangeNotebookDocumentNotification = _.NotebookCellArrayChange = _.DidOpenNotebookDocumentNotification = _.NotebookDocumentSyncRegistrationType = _.NotebookDocument = _.NotebookCell = _.ExecutionSummary = _.NotebookCellKind = _.DiagnosticRefreshRequest = _.WorkspaceDiagnosticRequest = _.DocumentDiagnosticRequest = _.DocumentDiagnosticReportKind = _.DiagnosticServerCancellationData = _.InlayHintRefreshRequest = _.InlayHintResolveRequest = _.InlayHintRequest = _.InlineValueRefreshRequest = _.InlineValueRequest = _.TypeHierarchySupertypesRequest = _.TypeHierarchySubtypesRequest = _.TypeHierarchyPrepareRequest = _.MonikerRequest = _.MonikerKind = void 0;
  var N = Te(),
    _f = (or(), Vl(za)),
    Qe = tv(Na()),
    nv = Kp();
  Object.defineProperty(_, "ImplementationRequest", {
    enumerable: !0,
    get: function () {
      return nv.ImplementationRequest;
    }
  });
  var iv = Yp();
  Object.defineProperty(_, "TypeDefinitionRequest", {
    enumerable: !0,
    get: function () {
      return iv.TypeDefinitionRequest;
    }
  });
  var kg = Qp();
  Object.defineProperty(_, "WorkspaceFoldersRequest", {
    enumerable: !0,
    get: function () {
      return kg.WorkspaceFoldersRequest;
    }
  });
  Object.defineProperty(_, "DidChangeWorkspaceFoldersNotification", {
    enumerable: !0,
    get: function () {
      return kg.DidChangeWorkspaceFoldersNotification;
    }
  });
  var rv = tm();
  Object.defineProperty(_, "ConfigurationRequest", {
    enumerable: !0,
    get: function () {
      return rv.ConfigurationRequest;
    }
  });
  var Eg = rm();
  Object.defineProperty(_, "DocumentColorRequest", {
    enumerable: !0,
    get: function () {
      return Eg.DocumentColorRequest;
    }
  });
  Object.defineProperty(_, "ColorPresentationRequest", {
    enumerable: !0,
    get: function () {
      return Eg.ColorPresentationRequest;
    }
  });
  var Mg = om();
  Object.defineProperty(_, "FoldingRangeRequest", {
    enumerable: !0,
    get: function () {
      return Mg.FoldingRangeRequest;
    }
  });
  Object.defineProperty(_, "FoldingRangeRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Mg.FoldingRangeRefreshRequest;
    }
  });
  var sv = cm();
  Object.defineProperty(_, "DeclarationRequest", {
    enumerable: !0,
    get: function () {
      return sv.DeclarationRequest;
    }
  });
  var av = dm();
  Object.defineProperty(_, "SelectionRangeRequest", {
    enumerable: !0,
    get: function () {
      return av.SelectionRangeRequest;
    }
  });
  var Zh = fm();
  Object.defineProperty(_, "WorkDoneProgress", {
    enumerable: !0,
    get: function () {
      return Zh.WorkDoneProgress;
    }
  });
  Object.defineProperty(_, "WorkDoneProgressCreateRequest", {
    enumerable: !0,
    get: function () {
      return Zh.WorkDoneProgressCreateRequest;
    }
  });
  Object.defineProperty(_, "WorkDoneProgressCancelNotification", {
    enumerable: !0,
    get: function () {
      return Zh.WorkDoneProgressCancelNotification;
    }
  });
  var Qh = _m();
  Object.defineProperty(_, "CallHierarchyIncomingCallsRequest", {
    enumerable: !0,
    get: function () {
      return Qh.CallHierarchyIncomingCallsRequest;
    }
  });
  Object.defineProperty(_, "CallHierarchyOutgoingCallsRequest", {
    enumerable: !0,
    get: function () {
      return Qh.CallHierarchyOutgoingCallsRequest;
    }
  });
  Object.defineProperty(_, "CallHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return Qh.CallHierarchyPrepareRequest;
    }
  });
  var _r = Am();
  Object.defineProperty(_, "TokenFormat", {
    enumerable: !0,
    get: function () {
      return _r.TokenFormat;
    }
  });
  Object.defineProperty(_, "SemanticTokensRequest", {
    enumerable: !0,
    get: function () {
      return _r.SemanticTokensRequest;
    }
  });
  Object.defineProperty(_, "SemanticTokensDeltaRequest", {
    enumerable: !0,
    get: function () {
      return _r.SemanticTokensDeltaRequest;
    }
  });
  Object.defineProperty(_, "SemanticTokensRangeRequest", {
    enumerable: !0,
    get: function () {
      return _r.SemanticTokensRangeRequest;
    }
  });
  Object.defineProperty(_, "SemanticTokensRefreshRequest", {
    enumerable: !0,
    get: function () {
      return _r.SemanticTokensRefreshRequest;
    }
  });
  Object.defineProperty(_, "SemanticTokensRegistrationType", {
    enumerable: !0,
    get: function () {
      return _r.SemanticTokensRegistrationType;
    }
  });
  var ov = km();
  Object.defineProperty(_, "ShowDocumentRequest", {
    enumerable: !0,
    get: function () {
      return ov.ShowDocumentRequest;
    }
  });
  var lv = Mm();
  Object.defineProperty(_, "LinkedEditingRangeRequest", {
    enumerable: !0,
    get: function () {
      return lv.LinkedEditingRangeRequest;
    }
  });
  var ki = Nm();
  Object.defineProperty(_, "FileOperationPatternKind", {
    enumerable: !0,
    get: function () {
      return ki.FileOperationPatternKind;
    }
  });
  Object.defineProperty(_, "DidCreateFilesNotification", {
    enumerable: !0,
    get: function () {
      return ki.DidCreateFilesNotification;
    }
  });
  Object.defineProperty(_, "WillCreateFilesRequest", {
    enumerable: !0,
    get: function () {
      return ki.WillCreateFilesRequest;
    }
  });
  Object.defineProperty(_, "DidRenameFilesNotification", {
    enumerable: !0,
    get: function () {
      return ki.DidRenameFilesNotification;
    }
  });
  Object.defineProperty(_, "WillRenameFilesRequest", {
    enumerable: !0,
    get: function () {
      return ki.WillRenameFilesRequest;
    }
  });
  Object.defineProperty(_, "DidDeleteFilesNotification", {
    enumerable: !0,
    get: function () {
      return ki.DidDeleteFilesNotification;
    }
  });
  Object.defineProperty(_, "WillDeleteFilesRequest", {
    enumerable: !0,
    get: function () {
      return ki.WillDeleteFilesRequest;
    }
  });
  var ed = qm();
  Object.defineProperty(_, "UniquenessLevel", {
    enumerable: !0,
    get: function () {
      return ed.UniquenessLevel;
    }
  });
  Object.defineProperty(_, "MonikerKind", {
    enumerable: !0,
    get: function () {
      return ed.MonikerKind;
    }
  });
  Object.defineProperty(_, "MonikerRequest", {
    enumerable: !0,
    get: function () {
      return ed.MonikerRequest;
    }
  });
  var td = $m();
  Object.defineProperty(_, "TypeHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return td.TypeHierarchyPrepareRequest;
    }
  });
  Object.defineProperty(_, "TypeHierarchySubtypesRequest", {
    enumerable: !0,
    get: function () {
      return td.TypeHierarchySubtypesRequest;
    }
  });
  Object.defineProperty(_, "TypeHierarchySupertypesRequest", {
    enumerable: !0,
    get: function () {
      return td.TypeHierarchySupertypesRequest;
    }
  });
  var Tg = Km();
  Object.defineProperty(_, "InlineValueRequest", {
    enumerable: !0,
    get: function () {
      return Tg.InlineValueRequest;
    }
  });
  Object.defineProperty(_, "InlineValueRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Tg.InlineValueRefreshRequest;
    }
  });
  var nd = Zm();
  Object.defineProperty(_, "InlayHintRequest", {
    enumerable: !0,
    get: function () {
      return nd.InlayHintRequest;
    }
  });
  Object.defineProperty(_, "InlayHintResolveRequest", {
    enumerable: !0,
    get: function () {
      return nd.InlayHintResolveRequest;
    }
  });
  Object.defineProperty(_, "InlayHintRefreshRequest", {
    enumerable: !0,
    get: function () {
      return nd.InlayHintRefreshRequest;
    }
  });
  var Cs = af();
  Object.defineProperty(_, "DiagnosticServerCancellationData", {
    enumerable: !0,
    get: function () {
      return Cs.DiagnosticServerCancellationData;
    }
  });
  Object.defineProperty(_, "DocumentDiagnosticReportKind", {
    enumerable: !0,
    get: function () {
      return Cs.DocumentDiagnosticReportKind;
    }
  });
  Object.defineProperty(_, "DocumentDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return Cs.DocumentDiagnosticRequest;
    }
  });
  Object.defineProperty(_, "WorkspaceDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return Cs.WorkspaceDiagnosticRequest;
    }
  });
  Object.defineProperty(_, "DiagnosticRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Cs.DiagnosticRefreshRequest;
    }
  });
  var on = pf();
  Object.defineProperty(_, "NotebookCellKind", {
    enumerable: !0,
    get: function () {
      return on.NotebookCellKind;
    }
  });
  Object.defineProperty(_, "ExecutionSummary", {
    enumerable: !0,
    get: function () {
      return on.ExecutionSummary;
    }
  });
  Object.defineProperty(_, "NotebookCell", {
    enumerable: !0,
    get: function () {
      return on.NotebookCell;
    }
  });
  Object.defineProperty(_, "NotebookDocument", {
    enumerable: !0,
    get: function () {
      return on.NotebookDocument;
    }
  });
  Object.defineProperty(_, "NotebookDocumentSyncRegistrationType", {
    enumerable: !0,
    get: function () {
      return on.NotebookDocumentSyncRegistrationType;
    }
  });
  Object.defineProperty(_, "DidOpenNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return on.DidOpenNotebookDocumentNotification;
    }
  });
  Object.defineProperty(_, "NotebookCellArrayChange", {
    enumerable: !0,
    get: function () {
      return on.NotebookCellArrayChange;
    }
  });
  Object.defineProperty(_, "DidChangeNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return on.DidChangeNotebookDocumentNotification;
    }
  });
  Object.defineProperty(_, "DidSaveNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return on.DidSaveNotebookDocumentNotification;
    }
  });
  Object.defineProperty(_, "DidCloseNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return on.DidCloseNotebookDocumentNotification;
    }
  });
  var cv = ff();
  Object.defineProperty(_, "InlineCompletionRequest", {
    enumerable: !0,
    get: function () {
      return cv.InlineCompletionRequest;
    }
  });
  var Dg = wf();
  Object.defineProperty(_, "TextDocumentContentRequest", {
    enumerable: !0,
    get: function () {
      return Dg.TextDocumentContentRequest;
    }
  });
  Object.defineProperty(_, "TextDocumentContentRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Dg.TextDocumentContentRefreshRequest;
    }
  });
  var Vh;
  (function (t) {
    function e(n) {
      let i = n;
      return Qe.string(i) || Qe.string(i.language) || Qe.string(i.scheme) || Xh.is(i.pattern);
    }
    t.is = e;
  })(Vh || (_.TextDocumentFilter = Vh = {}));
  var Gh;
  (function (t) {
    function e(n) {
      let i = n;
      return Qe.objectLiteral(i) && (Qe.string(i.notebookType) || Qe.string(i.scheme) || Qe.string(i.pattern));
    }
    t.is = e;
  })(Gh || (_.NotebookDocumentFilter = Gh = {}));
  var Kh;
  (function (t) {
    function e(n) {
      let i = n;
      return Qe.objectLiteral(i) && (Qe.string(i.notebook) || Gh.is(i.notebook)) && (i.language === void 0 || Qe.string(i.language));
    }
    t.is = e;
  })(Kh || (_.NotebookCellTextDocumentFilter = Kh = {}));
  var Jh;
  (function (t) {
    function e(n) {
      if (!Array.isArray(n)) return !1;
      for (let i of n) if (!Qe.string(i) && !Vh.is(i) && !Kh.is(i)) return !1;
      return !0;
    }
    t.is = e;
  })(Jh || (_.DocumentSelector = Jh = {}));
  var vf;
  (function (t) {
    t.method = "client/registerCapability", t.messageDirection = N.MessageDirection.serverToClient, t.type = new N.ProtocolRequestType(t.method);
  })(vf || (_.RegistrationRequest = vf = {}));
  var Sf;
  (function (t) {
    t.method = "client/unregisterCapability", t.messageDirection = N.MessageDirection.serverToClient, t.type = new N.ProtocolRequestType(t.method);
  })(Sf || (_.UnregistrationRequest = Sf = {}));
  var yf;
  (function (t) {
    t.Create = "create", t.Rename = "rename", t.Delete = "delete";
  })(yf || (_.ResourceOperationKind = yf = {}));
  var Ff;
  (function (t) {
    t.Abort = "abort", t.Transactional = "transactional", t.TextOnlyTransactional = "textOnlyTransactional", t.Undo = "undo";
  })(Ff || (_.FailureHandlingKind = Ff = {}));
  var Cf;
  (function (t) {
    t.ES2020 = "ES2020";
  })(Cf || (_.RegularExpressionEngineKind = Cf = {}));
  var Af;
  (function (t) {
    t.UTF8 = "utf-8", t.UTF16 = "utf-16", t.UTF32 = "utf-32";
  })(Af || (_.PositionEncodingKind = Af = {}));
  var xf;
  (function (t) {
    function e(n) {
      let i = n;
      return i && Qe.string(i.id) && i.id.length > 0;
    }
    t.hasId = e;
  })(xf || (_.StaticRegistrationOptions = xf = {}));
  var kf;
  (function (t) {
    function e(n) {
      let i = n;
      return i && (i.documentSelector === null || Jh.is(i.documentSelector));
    }
    t.is = e;
  })(kf || (_.TextDocumentRegistrationOptions = kf = {}));
  var Ef;
  (function (t) {
    function e(i) {
      let r = i;
      return Qe.objectLiteral(r) && (r.workDoneProgress === void 0 || Qe.boolean(r.workDoneProgress));
    }
    t.is = e;
    function n(i) {
      let r = i;
      return r && Qe.boolean(r.workDoneProgress);
    }
    t.hasWorkDoneProgress = n;
  })(Ef || (_.WorkDoneProgressOptions = Ef = {}));
  var Mf;
  (function (t) {
    t.method = "initialize", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method);
  })(Mf || (_.InitializeRequest = Mf = {}));
  var Tf;
  (function (t) {
    t.unknownProtocolVersion = 1;
  })(Tf || (_.InitializeErrorCodes = Tf = {}));
  var Df;
  (function (t) {
    t.method = "initialized", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolNotificationType(t.method);
  })(Df || (_.InitializedNotification = Df = {}));
  var Rf;
  (function (t) {
    t.method = "shutdown", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType0(t.method);
  })(Rf || (_.ShutdownRequest = Rf = {}));
  var If;
  (function (t) {
    t.method = "exit", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolNotificationType0(t.method);
  })(If || (_.ExitNotification = If = {}));
  var Pf;
  (function (t) {
    t.method = "workspace/didChangeConfiguration", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolNotificationType(t.method), t.capabilities = N.CM.create("workspace.didChangeConfiguration", void 0);
  })(Pf || (_.DidChangeConfigurationNotification = Pf = {}));
  var Of;
  (function (t) {
    t.Error = 1, t.Warning = 2, t.Info = 3, t.Log = 4, t.Debug = 5;
  })(Of || (_.MessageType = Of = {}));
  var zf;
  (function (t) {
    t.method = "window/showMessage", t.messageDirection = N.MessageDirection.serverToClient, t.type = new N.ProtocolNotificationType(t.method), t.capabilities = N.CM.create("window.showMessage", void 0);
  })(zf || (_.ShowMessageNotification = zf = {}));
  var Nf;
  (function (t) {
    t.method = "window/showMessageRequest", t.messageDirection = N.MessageDirection.serverToClient, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("window.showMessage", void 0);
  })(Nf || (_.ShowMessageRequest = Nf = {}));
  var Lf;
  (function (t) {
    t.method = "window/logMessage", t.messageDirection = N.MessageDirection.serverToClient, t.type = new N.ProtocolNotificationType(t.method);
  })(Lf || (_.LogMessageNotification = Lf = {}));
  var Wf;
  (function (t) {
    t.method = "telemetry/event", t.messageDirection = N.MessageDirection.serverToClient, t.type = new N.ProtocolNotificationType(t.method);
  })(Wf || (_.TelemetryEventNotification = Wf = {}));
  var Uf;
  (function (t) {
    t.None = 0, t.Full = 1, t.Incremental = 2;
  })(Uf || (_.TextDocumentSyncKind = Uf = {}));
  var qf;
  (function (t) {
    t.method = "textDocument/didOpen", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolNotificationType(t.method), t.capabilities = N.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(qf || (_.DidOpenTextDocumentNotification = qf = {}));
  var Hf;
  (function (t) {
    function e(i) {
      let r = i;
      return r != null && typeof r.text == "string" && r.range !== void 0 && (r.rangeLength === void 0 || typeof r.rangeLength == "number");
    }
    t.isIncremental = e;
    function n(i) {
      let r = i;
      return r != null && typeof r.text == "string" && r.range === void 0 && r.rangeLength === void 0;
    }
    t.isFull = n;
  })(Hf || (_.TextDocumentContentChangeEvent = Hf = {}));
  var Bf;
  (function (t) {
    t.method = "textDocument/didChange", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolNotificationType(t.method), t.capabilities = N.CM.create("textDocument.synchronization", "textDocumentSync");
  })(Bf || (_.DidChangeTextDocumentNotification = Bf = {}));
  var jf;
  (function (t) {
    t.method = "textDocument/didClose", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolNotificationType(t.method), t.capabilities = N.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(jf || (_.DidCloseTextDocumentNotification = jf = {}));
  var $f;
  (function (t) {
    t.method = "textDocument/didSave", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolNotificationType(t.method), t.capabilities = N.CM.create("textDocument.synchronization.didSave", "textDocumentSync.save");
  })($f || (_.DidSaveTextDocumentNotification = $f = {}));
  var Vf;
  (function (t) {
    t.Manual = 1, t.AfterDelay = 2, t.FocusOut = 3;
  })(Vf || (_.TextDocumentSaveReason = Vf = {}));
  var Gf;
  (function (t) {
    t.method = "textDocument/willSave", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolNotificationType(t.method), t.capabilities = N.CM.create("textDocument.synchronization.willSave", "textDocumentSync.willSave");
  })(Gf || (_.WillSaveTextDocumentNotification = Gf = {}));
  var Kf;
  (function (t) {
    t.method = "textDocument/willSaveWaitUntil", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.synchronization.willSaveWaitUntil", "textDocumentSync.willSaveWaitUntil");
  })(Kf || (_.WillSaveTextDocumentWaitUntilRequest = Kf = {}));
  var Jf;
  (function (t) {
    t.method = "workspace/didChangeWatchedFiles", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolNotificationType(t.method), t.capabilities = N.CM.create("workspace.didChangeWatchedFiles", void 0);
  })(Jf || (_.DidChangeWatchedFilesNotification = Jf = {}));
  var Yf;
  (function (t) {
    t.Created = 1, t.Changed = 2, t.Deleted = 3;
  })(Yf || (_.FileChangeType = Yf = {}));
  var Yh;
  (function (t) {
    function e(n) {
      let i = n;
      return Qe.objectLiteral(i) && (_f.URI.is(i.baseUri) || _f.WorkspaceFolder.is(i.baseUri)) && Qe.string(i.pattern);
    }
    t.is = e;
  })(Yh || (_.RelativePattern = Yh = {}));
  var Xh;
  (function (t) {
    function e(n) {
      let i = n;
      return Qe.string(i) || Yh.is(i);
    }
    t.is = e;
  })(Xh || (_.GlobPattern = Xh = {}));
  var Xf;
  (function (t) {
    t.Create = 1, t.Change = 2, t.Delete = 4;
  })(Xf || (_.WatchKind = Xf = {}));
  var Zf;
  (function (t) {
    t.method = "textDocument/publishDiagnostics", t.messageDirection = N.MessageDirection.serverToClient, t.type = new N.ProtocolNotificationType(t.method), t.capabilities = N.CM.create("textDocument.publishDiagnostics", void 0);
  })(Zf || (_.PublishDiagnosticsNotification = Zf = {}));
  var Qf;
  (function (t) {
    t.Invoked = 1, t.TriggerCharacter = 2, t.TriggerForIncompleteCompletions = 3;
  })(Qf || (_.CompletionTriggerKind = Qf = {}));
  var eg;
  (function (t) {
    t.method = "textDocument/completion", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.completion", "completionProvider");
  })(eg || (_.CompletionRequest = eg = {}));
  var tg;
  (function (t) {
    t.method = "completionItem/resolve", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.completion.completionItem.resolveSupport", "completionProvider.resolveProvider");
  })(tg || (_.CompletionResolveRequest = tg = {}));
  var ng;
  (function (t) {
    t.method = "textDocument/hover", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.hover", "hoverProvider");
  })(ng || (_.HoverRequest = ng = {}));
  var ig;
  (function (t) {
    t.Invoked = 1, t.TriggerCharacter = 2, t.ContentChange = 3;
  })(ig || (_.SignatureHelpTriggerKind = ig = {}));
  var rg;
  (function (t) {
    t.method = "textDocument/signatureHelp", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.signatureHelp", "signatureHelpProvider");
  })(rg || (_.SignatureHelpRequest = rg = {}));
  var sg;
  (function (t) {
    t.method = "textDocument/definition", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.definition", "definitionProvider");
  })(sg || (_.DefinitionRequest = sg = {}));
  var ag;
  (function (t) {
    t.method = "textDocument/references", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.references", "referencesProvider");
  })(ag || (_.ReferencesRequest = ag = {}));
  var og;
  (function (t) {
    t.method = "textDocument/documentHighlight", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.documentHighlight", "documentHighlightProvider");
  })(og || (_.DocumentHighlightRequest = og = {}));
  var lg;
  (function (t) {
    t.method = "textDocument/documentSymbol", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.documentSymbol", "documentSymbolProvider");
  })(lg || (_.DocumentSymbolRequest = lg = {}));
  var cg;
  (function (t) {
    t.method = "textDocument/codeAction", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.codeAction", "codeActionProvider");
  })(cg || (_.CodeActionRequest = cg = {}));
  var hg;
  (function (t) {
    t.method = "codeAction/resolve", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.codeAction.resolveSupport", "codeActionProvider.resolveProvider");
  })(hg || (_.CodeActionResolveRequest = hg = {}));
  var dg;
  (function (t) {
    t.method = "workspace/symbol", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("workspace.symbol", "workspaceSymbolProvider");
  })(dg || (_.WorkspaceSymbolRequest = dg = {}));
  var ug;
  (function (t) {
    t.method = "workspaceSymbol/resolve", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("workspace.symbol.resolveSupport", "workspaceSymbolProvider.resolveProvider");
  })(ug || (_.WorkspaceSymbolResolveRequest = ug = {}));
  var pg;
  (function (t) {
    t.method = "textDocument/codeLens", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.codeLens", "codeLensProvider");
  })(pg || (_.CodeLensRequest = pg = {}));
  var mg;
  (function (t) {
    t.method = "codeLens/resolve", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.codeLens.resolveSupport", "codeLensProvider.resolveProvider");
  })(mg || (_.CodeLensResolveRequest = mg = {}));
  var fg;
  (function (t) {
    t.method = "workspace/codeLens/refresh", t.messageDirection = N.MessageDirection.serverToClient, t.type = new N.ProtocolRequestType0(t.method), t.capabilities = N.CM.create("workspace.codeLens", void 0);
  })(fg || (_.CodeLensRefreshRequest = fg = {}));
  var gg;
  (function (t) {
    t.method = "textDocument/documentLink", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.documentLink", "documentLinkProvider");
  })(gg || (_.DocumentLinkRequest = gg = {}));
  var bg;
  (function (t) {
    t.method = "documentLink/resolve", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.documentLink", "documentLinkProvider.resolveProvider");
  })(bg || (_.DocumentLinkResolveRequest = bg = {}));
  var wg;
  (function (t) {
    t.method = "textDocument/formatting", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.formatting", "documentFormattingProvider");
  })(wg || (_.DocumentFormattingRequest = wg = {}));
  var _g;
  (function (t) {
    t.method = "textDocument/rangeFormatting", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.rangeFormatting", "documentRangeFormattingProvider");
  })(_g || (_.DocumentRangeFormattingRequest = _g = {}));
  var vg;
  (function (t) {
    t.method = "textDocument/rangesFormatting", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.rangeFormatting.rangesSupport", "documentRangeFormattingProvider.rangesSupport");
  })(vg || (_.DocumentRangesFormattingRequest = vg = {}));
  var Sg;
  (function (t) {
    t.method = "textDocument/onTypeFormatting", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.onTypeFormatting", "documentOnTypeFormattingProvider");
  })(Sg || (_.DocumentOnTypeFormattingRequest = Sg = {}));
  var yg;
  (function (t) {
    t.Identifier = 1;
  })(yg || (_.PrepareSupportDefaultBehavior = yg = {}));
  var Fg;
  (function (t) {
    t.method = "textDocument/rename", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.rename", "renameProvider");
  })(Fg || (_.RenameRequest = Fg = {}));
  var Cg;
  (function (t) {
    t.method = "textDocument/prepareRename", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("textDocument.rename.prepareSupport", "renameProvider.prepareProvider");
  })(Cg || (_.PrepareRenameRequest = Cg = {}));
  var Ag;
  (function (t) {
    t.method = "workspace/executeCommand", t.messageDirection = N.MessageDirection.clientToServer, t.type = new N.ProtocolRequestType(t.method), t.capabilities = N.CM.create("workspace.executeCommand", "executeCommandProvider");
  })(Ag || (_.ExecuteCommandRequest = Ag = {}));
  var xg;
  (function (t) {
    t.method = "workspace/applyEdit", t.messageDirection = N.MessageDirection.serverToClient, t.type = new N.ProtocolRequestType("workspace/applyEdit"), t.capabilities = N.CM.create("workspace.applyEdit", void 0);
  })(xg || (_.ApplyWorkspaceEditRequest = xg = {}));
});
var Pg = ne(id => {
  "use strict";

  Object.defineProperty(id, "__esModule", {
    value: !0
  });
  id.createProtocolConnection = hv;
  var Ig = bn();
  function hv(t, e, n, i) {
    return Ig.ConnectionStrategy.is(i) && (i = {
      connectionStrategy: i
    }), (0, Ig.createMessageConnection)(t, e, n, i);
  }
});
var qe = ne(Ft => {
  "use strict";

  var dv = Ft && Ft.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    Ga = Ft && Ft.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && dv(e, t, n);
    };
  Object.defineProperty(Ft, "__esModule", {
    value: !0
  });
  Ft.LSPErrorCodes = Ft.createProtocolConnection = void 0;
  Ga(bn(), Ft);
  Ga((or(), Vl(za)), Ft);
  Ga(Te(), Ft);
  Ga(Rg(), Ft);
  var uv = Pg();
  Object.defineProperty(Ft, "createProtocolConnection", {
    enumerable: !0,
    get: function () {
      return uv.createProtocolConnection;
    }
  });
  var Og;
  (function (t) {
    t.lspReservedErrorRangeStart = -32899, t.RequestFailed = -32803, t.ServerCancelled = -32802, t.ContentModified = -32801, t.RequestCancelled = -32800, t.lspReservedErrorRangeEnd = -32800;
  })(Og || (Ft.LSPErrorCodes = Og = {}));
});
var sd = ne(Zn => {
  "use strict";

  Object.defineProperty(Zn, "__esModule", {
    value: !0
  });
  Zn.empty = void 0;
  Zn.v4 = zg;
  Zn.isUUID = Ng;
  Zn.parse = mv;
  Zn.generateUuid = fv;
  var As = class {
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
    rd = class t extends As {
      static _chars = ["0", "1", "2", "3", "4", "5", "6", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
      static _timeHighBits = ["8", "9", "a", "b"];
      static _oneOf(e) {
        return e[Math.floor(e.length * Math.random())];
      }
      static _randomHex() {
        return t._oneOf(t._chars);
      }
      constructor() {
        super([t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), "-", t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), "-", "4", t._randomHex(), t._randomHex(), t._randomHex(), "-", t._oneOf(t._timeHighBits), t._randomHex(), t._randomHex(), t._randomHex(), "-", t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex()].join(""));
      }
    };
  Zn.empty = new As("00000000-0000-0000-0000-000000000000");
  function zg() {
    return new rd();
  }
  var pv = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function Ng(t) {
    return pv.test(t);
  }
  function mv(t) {
    if (!Ng(t)) throw new Error("invalid uuid");
    return new As(t);
  }
  function fv() {
    return zg().asHex();
  }
});