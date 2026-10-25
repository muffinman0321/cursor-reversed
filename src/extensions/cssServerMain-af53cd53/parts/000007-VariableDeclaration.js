var Hf = $(p => {
  "use strict";

  var Jw = p && p.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    Yw = p && p.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    Xw = p && p.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && Jw(n, e, i[r]);
        return Yw(n, e), n;
      };
    })();
  Object.defineProperty(p, "__esModule", {
    value: !0
  });
  p.CodeActionRequest = p.DocumentSymbolRequest = p.DocumentHighlightRequest = p.ReferencesRequest = p.DefinitionRequest = p.SignatureHelpRequest = p.SignatureHelpTriggerKind = p.HoverRequest = p.CompletionResolveRequest = p.CompletionRequest = p.CompletionTriggerKind = p.PublishDiagnosticsNotification = p.WatchKind = p.GlobPattern = p.RelativePattern = p.FileChangeType = p.DidChangeWatchedFilesNotification = p.WillSaveTextDocumentWaitUntilRequest = p.WillSaveTextDocumentNotification = p.TextDocumentSaveReason = p.DidSaveTextDocumentNotification = p.DidCloseTextDocumentNotification = p.DidChangeTextDocumentNotification = p.TextDocumentContentChangeEvent = p.DidOpenTextDocumentNotification = p.TextDocumentSyncKind = p.TelemetryEventNotification = p.LogMessageNotification = p.ShowMessageRequest = p.ShowMessageNotification = p.MessageType = p.DidChangeConfigurationNotification = p.ExitNotification = p.ShutdownRequest = p.InitializedNotification = p.InitializeErrorCodes = p.InitializeRequest = p.WorkDoneProgressOptions = p.TextDocumentRegistrationOptions = p.StaticRegistrationOptions = p.PositionEncodingKind = p.RegularExpressionEngineKind = p.FailureHandlingKind = p.ResourceOperationKind = p.UnregistrationRequest = p.RegistrationRequest = p.DocumentSelector = p.NotebookCellTextDocumentFilter = p.NotebookDocumentFilter = p.TextDocumentFilter = void 0;
  p.UniquenessLevel = p.WillDeleteFilesRequest = p.DidDeleteFilesNotification = p.WillRenameFilesRequest = p.DidRenameFilesNotification = p.WillCreateFilesRequest = p.DidCreateFilesNotification = p.FileOperationPatternKind = p.LinkedEditingRangeRequest = p.ShowDocumentRequest = p.SemanticTokensRegistrationType = p.SemanticTokensRefreshRequest = p.SemanticTokensRangeRequest = p.SemanticTokensDeltaRequest = p.SemanticTokensRequest = p.TokenFormat = p.CallHierarchyPrepareRequest = p.CallHierarchyOutgoingCallsRequest = p.CallHierarchyIncomingCallsRequest = p.WorkDoneProgressCancelNotification = p.WorkDoneProgressCreateRequest = p.WorkDoneProgress = p.SelectionRangeRequest = p.DeclarationRequest = p.FoldingRangeRefreshRequest = p.FoldingRangeRequest = p.ColorPresentationRequest = p.DocumentColorRequest = p.ConfigurationRequest = p.DidChangeWorkspaceFoldersNotification = p.WorkspaceFoldersRequest = p.TypeDefinitionRequest = p.ImplementationRequest = p.ApplyWorkspaceEditRequest = p.ExecuteCommandRequest = p.PrepareRenameRequest = p.RenameRequest = p.PrepareSupportDefaultBehavior = p.DocumentOnTypeFormattingRequest = p.DocumentRangesFormattingRequest = p.DocumentRangeFormattingRequest = p.DocumentFormattingRequest = p.DocumentLinkResolveRequest = p.DocumentLinkRequest = p.CodeLensRefreshRequest = p.CodeLensResolveRequest = p.CodeLensRequest = p.WorkspaceSymbolResolveRequest = p.WorkspaceSymbolRequest = p.CodeActionResolveRequest = void 0;
  p.TextDocumentContentRefreshRequest = p.TextDocumentContentRequest = p.InlineCompletionRequest = p.DidCloseNotebookDocumentNotification = p.DidSaveNotebookDocumentNotification = p.DidChangeNotebookDocumentNotification = p.NotebookCellArrayChange = p.DidOpenNotebookDocumentNotification = p.NotebookDocumentSyncRegistrationType = p.NotebookDocument = p.NotebookCell = p.ExecutionSummary = p.NotebookCellKind = p.DiagnosticRefreshRequest = p.WorkspaceDiagnosticRequest = p.DocumentDiagnosticRequest = p.DocumentDiagnosticReportKind = p.DiagnosticServerCancellationData = p.InlayHintRefreshRequest = p.InlayHintResolveRequest = p.InlayHintRequest = p.InlineValueRefreshRequest = p.InlineValueRequest = p.TypeHierarchySupertypesRequest = p.TypeHierarchySubtypesRequest = p.TypeHierarchyPrepareRequest = p.MonikerRequest = p.MonikerKind = void 0;
  var A = ve(),
    Pm = (Kr(), Fl(ua)),
    Ue = Xw(ma()),
    Zw = lu();
  Object.defineProperty(p, "ImplementationRequest", {
    enumerable: !0,
    get: function () {
      return Zw.ImplementationRequest;
    }
  });
  var Qw = du();
  Object.defineProperty(p, "TypeDefinitionRequest", {
    enumerable: !0,
    get: function () {
      return Qw.TypeDefinitionRequest;
    }
  });
  var jf = uu();
  Object.defineProperty(p, "WorkspaceFoldersRequest", {
    enumerable: !0,
    get: function () {
      return jf.WorkspaceFoldersRequest;
    }
  });
  Object.defineProperty(p, "DidChangeWorkspaceFoldersNotification", {
    enumerable: !0,
    get: function () {
      return jf.DidChangeWorkspaceFoldersNotification;
    }
  });
  var e_ = fu();
  Object.defineProperty(p, "ConfigurationRequest", {
    enumerable: !0,
    get: function () {
      return e_.ConfigurationRequest;
    }
  });
  var $f = wu();
  Object.defineProperty(p, "DocumentColorRequest", {
    enumerable: !0,
    get: function () {
      return $f.DocumentColorRequest;
    }
  });
  Object.defineProperty(p, "ColorPresentationRequest", {
    enumerable: !0,
    get: function () {
      return $f.ColorPresentationRequest;
    }
  });
  var Uf = yu();
  Object.defineProperty(p, "FoldingRangeRequest", {
    enumerable: !0,
    get: function () {
      return Uf.FoldingRangeRequest;
    }
  });
  Object.defineProperty(p, "FoldingRangeRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Uf.FoldingRangeRefreshRequest;
    }
  });
  var t_ = Fu();
  Object.defineProperty(p, "DeclarationRequest", {
    enumerable: !0,
    get: function () {
      return t_.DeclarationRequest;
    }
  });
  var n_ = xu();
  Object.defineProperty(p, "SelectionRangeRequest", {
    enumerable: !0,
    get: function () {
      return n_.SelectionRangeRequest;
    }
  });
  var Pd = Mu();
  Object.defineProperty(p, "WorkDoneProgress", {
    enumerable: !0,
    get: function () {
      return Pd.WorkDoneProgress;
    }
  });
  Object.defineProperty(p, "WorkDoneProgressCreateRequest", {
    enumerable: !0,
    get: function () {
      return Pd.WorkDoneProgressCreateRequest;
    }
  });
  Object.defineProperty(p, "WorkDoneProgressCancelNotification", {
    enumerable: !0,
    get: function () {
      return Pd.WorkDoneProgressCancelNotification;
    }
  });
  var Od = Ou();
  Object.defineProperty(p, "CallHierarchyIncomingCallsRequest", {
    enumerable: !0,
    get: function () {
      return Od.CallHierarchyIncomingCallsRequest;
    }
  });
  Object.defineProperty(p, "CallHierarchyOutgoingCallsRequest", {
    enumerable: !0,
    get: function () {
      return Od.CallHierarchyOutgoingCallsRequest;
    }
  });
  Object.defineProperty(p, "CallHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return Od.CallHierarchyPrepareRequest;
    }
  });
  var Yi = Lu();
  Object.defineProperty(p, "TokenFormat", {
    enumerable: !0,
    get: function () {
      return Yi.TokenFormat;
    }
  });
  Object.defineProperty(p, "SemanticTokensRequest", {
    enumerable: !0,
    get: function () {
      return Yi.SemanticTokensRequest;
    }
  });
  Object.defineProperty(p, "SemanticTokensDeltaRequest", {
    enumerable: !0,
    get: function () {
      return Yi.SemanticTokensDeltaRequest;
    }
  });
  Object.defineProperty(p, "SemanticTokensRangeRequest", {
    enumerable: !0,
    get: function () {
      return Yi.SemanticTokensRangeRequest;
    }
  });
  Object.defineProperty(p, "SemanticTokensRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Yi.SemanticTokensRefreshRequest;
    }
  });
  Object.defineProperty(p, "SemanticTokensRegistrationType", {
    enumerable: !0,
    get: function () {
      return Yi.SemanticTokensRegistrationType;
    }
  });
  var i_ = ju();
  Object.defineProperty(p, "ShowDocumentRequest", {
    enumerable: !0,
    get: function () {
      return i_.ShowDocumentRequest;
    }
  });
  var r_ = Uu();
  Object.defineProperty(p, "LinkedEditingRangeRequest", {
    enumerable: !0,
    get: function () {
      return r_.LinkedEditingRangeRequest;
    }
  });
  var li = Xu();
  Object.defineProperty(p, "FileOperationPatternKind", {
    enumerable: !0,
    get: function () {
      return li.FileOperationPatternKind;
    }
  });
  Object.defineProperty(p, "DidCreateFilesNotification", {
    enumerable: !0,
    get: function () {
      return li.DidCreateFilesNotification;
    }
  });
  Object.defineProperty(p, "WillCreateFilesRequest", {
    enumerable: !0,
    get: function () {
      return li.WillCreateFilesRequest;
    }
  });
  Object.defineProperty(p, "DidRenameFilesNotification", {
    enumerable: !0,
    get: function () {
      return li.DidRenameFilesNotification;
    }
  });
  Object.defineProperty(p, "WillRenameFilesRequest", {
    enumerable: !0,
    get: function () {
      return li.WillRenameFilesRequest;
    }
  });
  Object.defineProperty(p, "DidDeleteFilesNotification", {
    enumerable: !0,
    get: function () {
      return li.DidDeleteFilesNotification;
    }
  });
  Object.defineProperty(p, "WillDeleteFilesRequest", {
    enumerable: !0,
    get: function () {
      return li.WillDeleteFilesRequest;
    }
  });
  var Id = tm();
  Object.defineProperty(p, "UniquenessLevel", {
    enumerable: !0,
    get: function () {
      return Id.UniquenessLevel;
    }
  });
  Object.defineProperty(p, "MonikerKind", {
    enumerable: !0,
    get: function () {
      return Id.MonikerKind;
    }
  });
  Object.defineProperty(p, "MonikerRequest", {
    enumerable: !0,
    get: function () {
      return Id.MonikerRequest;
    }
  });
  var Td = sm();
  Object.defineProperty(p, "TypeHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return Td.TypeHierarchyPrepareRequest;
    }
  });
  Object.defineProperty(p, "TypeHierarchySubtypesRequest", {
    enumerable: !0,
    get: function () {
      return Td.TypeHierarchySubtypesRequest;
    }
  });
  Object.defineProperty(p, "TypeHierarchySupertypesRequest", {
    enumerable: !0,
    get: function () {
      return Td.TypeHierarchySupertypesRequest;
    }
  });
  var Bf = lm();
  Object.defineProperty(p, "InlineValueRequest", {
    enumerable: !0,
    get: function () {
      return Bf.InlineValueRequest;
    }
  });
  Object.defineProperty(p, "InlineValueRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Bf.InlineValueRefreshRequest;
    }
  });
  var zd = pm();
  Object.defineProperty(p, "InlayHintRequest", {
    enumerable: !0,
    get: function () {
      return zd.InlayHintRequest;
    }
  });
  Object.defineProperty(p, "InlayHintResolveRequest", {
    enumerable: !0,
    get: function () {
      return zd.InlayHintResolveRequest;
    }
  });
  Object.defineProperty(p, "InlayHintRefreshRequest", {
    enumerable: !0,
    get: function () {
      return zd.InlayHintRefreshRequest;
    }
  });
  var Qr = _m();
  Object.defineProperty(p, "DiagnosticServerCancellationData", {
    enumerable: !0,
    get: function () {
      return Qr.DiagnosticServerCancellationData;
    }
  });
  Object.defineProperty(p, "DocumentDiagnosticReportKind", {
    enumerable: !0,
    get: function () {
      return Qr.DocumentDiagnosticReportKind;
    }
  });
  Object.defineProperty(p, "DocumentDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return Qr.DocumentDiagnosticRequest;
    }
  });
  Object.defineProperty(p, "WorkspaceDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return Qr.WorkspaceDiagnosticRequest;
    }
  });
  Object.defineProperty(p, "DiagnosticRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Qr.DiagnosticRefreshRequest;
    }
  });
  var Yt = Am();
  Object.defineProperty(p, "NotebookCellKind", {
    enumerable: !0,
    get: function () {
      return Yt.NotebookCellKind;
    }
  });
  Object.defineProperty(p, "ExecutionSummary", {
    enumerable: !0,
    get: function () {
      return Yt.ExecutionSummary;
    }
  });
  Object.defineProperty(p, "NotebookCell", {
    enumerable: !0,
    get: function () {
      return Yt.NotebookCell;
    }
  });
  Object.defineProperty(p, "NotebookDocument", {
    enumerable: !0,
    get: function () {
      return Yt.NotebookDocument;
    }
  });
  Object.defineProperty(p, "NotebookDocumentSyncRegistrationType", {
    enumerable: !0,
    get: function () {
      return Yt.NotebookDocumentSyncRegistrationType;
    }
  });
  Object.defineProperty(p, "DidOpenNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Yt.DidOpenNotebookDocumentNotification;
    }
  });
  Object.defineProperty(p, "NotebookCellArrayChange", {
    enumerable: !0,
    get: function () {
      return Yt.NotebookCellArrayChange;
    }
  });
  Object.defineProperty(p, "DidChangeNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Yt.DidChangeNotebookDocumentNotification;
    }
  });
  Object.defineProperty(p, "DidSaveNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Yt.DidSaveNotebookDocumentNotification;
    }
  });
  Object.defineProperty(p, "DidCloseNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Yt.DidCloseNotebookDocumentNotification;
    }
  });
  var s_ = km();
  Object.defineProperty(p, "InlineCompletionRequest", {
    enumerable: !0,
    get: function () {
      return s_.InlineCompletionRequest;
    }
  });
  var Vf = Dm();
  Object.defineProperty(p, "TextDocumentContentRequest", {
    enumerable: !0,
    get: function () {
      return Vf.TextDocumentContentRequest;
    }
  });
  Object.defineProperty(p, "TextDocumentContentRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Vf.TextDocumentContentRefreshRequest;
    }
  });
  var Ad;
  (function (t) {
    function e(n) {
      let i = n;
      return Ue.string(i) || Ue.string(i.language) || Ue.string(i.scheme) || Dd.is(i.pattern);
    }
    t.is = e;
  })(Ad || (p.TextDocumentFilter = Ad = {}));
  var Ed;
  (function (t) {
    function e(n) {
      let i = n;
      return Ue.objectLiteral(i) && (Ue.string(i.notebookType) || Ue.string(i.scheme) || Ue.string(i.pattern));
    }
    t.is = e;
  })(Ed || (p.NotebookDocumentFilter = Ed = {}));
  var kd;
  (function (t) {
    function e(n) {
      let i = n;
      return Ue.objectLiteral(i) && (Ue.string(i.notebook) || Ed.is(i.notebook)) && (i.language === void 0 || Ue.string(i.language));
    }
    t.is = e;
  })(kd || (p.NotebookCellTextDocumentFilter = kd = {}));
  var Md;
  (function (t) {
    function e(n) {
      if (!Array.isArray(n)) return !1;
      for (let i of n) if (!Ue.string(i) && !Ad.is(i) && !kd.is(i)) return !1;
      return !0;
    }
    t.is = e;
  })(Md || (p.DocumentSelector = Md = {}));
  var Om;
  (function (t) {
    t.method = "client/registerCapability", t.messageDirection = A.MessageDirection.serverToClient, t.type = new A.ProtocolRequestType(t.method);
  })(Om || (p.RegistrationRequest = Om = {}));
  var Im;
  (function (t) {
    t.method = "client/unregisterCapability", t.messageDirection = A.MessageDirection.serverToClient, t.type = new A.ProtocolRequestType(t.method);
  })(Im || (p.UnregistrationRequest = Im = {}));
  var Tm;
  (function (t) {
    t.Create = "create", t.Rename = "rename", t.Delete = "delete";
  })(Tm || (p.ResourceOperationKind = Tm = {}));
  var zm;
  (function (t) {
    t.Abort = "abort", t.Transactional = "transactional", t.TextOnlyTransactional = "textOnlyTransactional", t.Undo = "undo";
  })(zm || (p.FailureHandlingKind = zm = {}));
  var Nm;
  (function (t) {
    t.ES2020 = "ES2020";
  })(Nm || (p.RegularExpressionEngineKind = Nm = {}));
  var Wm;
  (function (t) {
    t.UTF8 = "utf-8", t.UTF16 = "utf-16", t.UTF32 = "utf-32";
  })(Wm || (p.PositionEncodingKind = Wm = {}));
  var Lm;
  (function (t) {
    function e(n) {
      let i = n;
      return i && Ue.string(i.id) && i.id.length > 0;
    }
    t.hasId = e;
  })(Lm || (p.StaticRegistrationOptions = Lm = {}));
  var qm;
  (function (t) {
    function e(n) {
      let i = n;
      return i && (i.documentSelector === null || Md.is(i.documentSelector));
    }
    t.is = e;
  })(qm || (p.TextDocumentRegistrationOptions = qm = {}));
  var jm;
  (function (t) {
    function e(i) {
      let r = i;
      return Ue.objectLiteral(r) && (r.workDoneProgress === void 0 || Ue.boolean(r.workDoneProgress));
    }
    t.is = e;
    function n(i) {
      let r = i;
      return r && Ue.boolean(r.workDoneProgress);
    }
    t.hasWorkDoneProgress = n;
  })(jm || (p.WorkDoneProgressOptions = jm = {}));
  var $m;
  (function (t) {
    t.method = "initialize", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method);
  })($m || (p.InitializeRequest = $m = {}));
  var Um;
  (function (t) {
    t.unknownProtocolVersion = 1;
  })(Um || (p.InitializeErrorCodes = Um = {}));
  var Bm;
  (function (t) {
    t.method = "initialized", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolNotificationType(t.method);
  })(Bm || (p.InitializedNotification = Bm = {}));
  var Vm;
  (function (t) {
    t.method = "shutdown", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType0(t.method);
  })(Vm || (p.ShutdownRequest = Vm = {}));
  var Hm;
  (function (t) {
    t.method = "exit", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolNotificationType0(t.method);
  })(Hm || (p.ExitNotification = Hm = {}));
  var Gm;
  (function (t) {
    t.method = "workspace/didChangeConfiguration", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolNotificationType(t.method), t.capabilities = A.CM.create("workspace.didChangeConfiguration", void 0);
  })(Gm || (p.DidChangeConfigurationNotification = Gm = {}));
  var Km;
  (function (t) {
    t.Error = 1, t.Warning = 2, t.Info = 3, t.Log = 4, t.Debug = 5;
  })(Km || (p.MessageType = Km = {}));
  var Jm;
  (function (t) {
    t.method = "window/showMessage", t.messageDirection = A.MessageDirection.serverToClient, t.type = new A.ProtocolNotificationType(t.method), t.capabilities = A.CM.create("window.showMessage", void 0);
  })(Jm || (p.ShowMessageNotification = Jm = {}));
  var Ym;
  (function (t) {
    t.method = "window/showMessageRequest", t.messageDirection = A.MessageDirection.serverToClient, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("window.showMessage", void 0);
  })(Ym || (p.ShowMessageRequest = Ym = {}));
  var Xm;
  (function (t) {
    t.method = "window/logMessage", t.messageDirection = A.MessageDirection.serverToClient, t.type = new A.ProtocolNotificationType(t.method);
  })(Xm || (p.LogMessageNotification = Xm = {}));
  var Zm;
  (function (t) {
    t.method = "telemetry/event", t.messageDirection = A.MessageDirection.serverToClient, t.type = new A.ProtocolNotificationType(t.method);
  })(Zm || (p.TelemetryEventNotification = Zm = {}));
  var Qm;
  (function (t) {
    t.None = 0, t.Full = 1, t.Incremental = 2;
  })(Qm || (p.TextDocumentSyncKind = Qm = {}));
  var ef;
  (function (t) {
    t.method = "textDocument/didOpen", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolNotificationType(t.method), t.capabilities = A.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(ef || (p.DidOpenTextDocumentNotification = ef = {}));
  var tf;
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
  })(tf || (p.TextDocumentContentChangeEvent = tf = {}));
  var nf;
  (function (t) {
    t.method = "textDocument/didChange", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolNotificationType(t.method), t.capabilities = A.CM.create("textDocument.synchronization", "textDocumentSync");
  })(nf || (p.DidChangeTextDocumentNotification = nf = {}));
  var rf;
  (function (t) {
    t.method = "textDocument/didClose", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolNotificationType(t.method), t.capabilities = A.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(rf || (p.DidCloseTextDocumentNotification = rf = {}));
  var sf;
  (function (t) {
    t.method = "textDocument/didSave", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolNotificationType(t.method), t.capabilities = A.CM.create("textDocument.synchronization.didSave", "textDocumentSync.save");
  })(sf || (p.DidSaveTextDocumentNotification = sf = {}));
  var af;
  (function (t) {
    t.Manual = 1, t.AfterDelay = 2, t.FocusOut = 3;
  })(af || (p.TextDocumentSaveReason = af = {}));
  var of;
  (function (t) {
    t.method = "textDocument/willSave", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolNotificationType(t.method), t.capabilities = A.CM.create("textDocument.synchronization.willSave", "textDocumentSync.willSave");
  })(of || (p.WillSaveTextDocumentNotification = of = {}));
  var lf;
  (function (t) {
    t.method = "textDocument/willSaveWaitUntil", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.synchronization.willSaveWaitUntil", "textDocumentSync.willSaveWaitUntil");
  })(lf || (p.WillSaveTextDocumentWaitUntilRequest = lf = {}));
  var cf;
  (function (t) {
    t.method = "workspace/didChangeWatchedFiles", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolNotificationType(t.method), t.capabilities = A.CM.create("workspace.didChangeWatchedFiles", void 0);
  })(cf || (p.DidChangeWatchedFilesNotification = cf = {}));
  var df;
  (function (t) {
    t.Created = 1, t.Changed = 2, t.Deleted = 3;
  })(df || (p.FileChangeType = df = {}));
  var Rd;
  (function (t) {
    function e(n) {
      let i = n;
      return Ue.objectLiteral(i) && (Pm.URI.is(i.baseUri) || Pm.WorkspaceFolder.is(i.baseUri)) && Ue.string(i.pattern);
    }
    t.is = e;
  })(Rd || (p.RelativePattern = Rd = {}));
  var Dd;
  (function (t) {
    function e(n) {
      let i = n;
      return Ue.string(i) || Rd.is(i);
    }
    t.is = e;
  })(Dd || (p.GlobPattern = Dd = {}));
  var hf;
  (function (t) {
    t.Create = 1, t.Change = 2, t.Delete = 4;
  })(hf || (p.WatchKind = hf = {}));
  var pf;
  (function (t) {
    t.method = "textDocument/publishDiagnostics", t.messageDirection = A.MessageDirection.serverToClient, t.type = new A.ProtocolNotificationType(t.method), t.capabilities = A.CM.create("textDocument.publishDiagnostics", void 0);
  })(pf || (p.PublishDiagnosticsNotification = pf = {}));
  var uf;
  (function (t) {
    t.Invoked = 1, t.TriggerCharacter = 2, t.TriggerForIncompleteCompletions = 3;
  })(uf || (p.CompletionTriggerKind = uf = {}));
  var mf;
  (function (t) {
    t.method = "textDocument/completion", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.completion", "completionProvider");
  })(mf || (p.CompletionRequest = mf = {}));
  var ff;
  (function (t) {
    t.method = "completionItem/resolve", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.completion.completionItem.resolveSupport", "completionProvider.resolveProvider");
  })(ff || (p.CompletionResolveRequest = ff = {}));
  var bf;
  (function (t) {
    t.method = "textDocument/hover", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.hover", "hoverProvider");
  })(bf || (p.HoverRequest = bf = {}));
  var gf;
  (function (t) {
    t.Invoked = 1, t.TriggerCharacter = 2, t.ContentChange = 3;
  })(gf || (p.SignatureHelpTriggerKind = gf = {}));
  var wf;
  (function (t) {
    t.method = "textDocument/signatureHelp", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.signatureHelp", "signatureHelpProvider");
  })(wf || (p.SignatureHelpRequest = wf = {}));
  var _f;
  (function (t) {
    t.method = "textDocument/definition", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.definition", "definitionProvider");
  })(_f || (p.DefinitionRequest = _f = {}));
  var Sf;
  (function (t) {
    t.method = "textDocument/references", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.references", "referencesProvider");
  })(Sf || (p.ReferencesRequest = Sf = {}));
  var yf;
  (function (t) {
    t.method = "textDocument/documentHighlight", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.documentHighlight", "documentHighlightProvider");
  })(yf || (p.DocumentHighlightRequest = yf = {}));
  var vf;
  (function (t) {
    t.method = "textDocument/documentSymbol", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.documentSymbol", "documentSymbolProvider");
  })(vf || (p.DocumentSymbolRequest = vf = {}));
  var Ff;
  (function (t) {
    t.method = "textDocument/codeAction", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.codeAction", "codeActionProvider");
  })(Ff || (p.CodeActionRequest = Ff = {}));
  var Cf;
  (function (t) {
    t.method = "codeAction/resolve", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.codeAction.resolveSupport", "codeActionProvider.resolveProvider");
  })(Cf || (p.CodeActionResolveRequest = Cf = {}));
  var xf;
  (function (t) {
    t.method = "workspace/symbol", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("workspace.symbol", "workspaceSymbolProvider");
  })(xf || (p.WorkspaceSymbolRequest = xf = {}));
  var Af;
  (function (t) {
    t.method = "workspaceSymbol/resolve", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("workspace.symbol.resolveSupport", "workspaceSymbolProvider.resolveProvider");
  })(Af || (p.WorkspaceSymbolResolveRequest = Af = {}));
  var Ef;
  (function (t) {
    t.method = "textDocument/codeLens", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.codeLens", "codeLensProvider");
  })(Ef || (p.CodeLensRequest = Ef = {}));
  var kf;
  (function (t) {
    t.method = "codeLens/resolve", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.codeLens.resolveSupport", "codeLensProvider.resolveProvider");
  })(kf || (p.CodeLensResolveRequest = kf = {}));
  var Mf;
  (function (t) {
    t.method = "workspace/codeLens/refresh", t.messageDirection = A.MessageDirection.serverToClient, t.type = new A.ProtocolRequestType0(t.method), t.capabilities = A.CM.create("workspace.codeLens", void 0);
  })(Mf || (p.CodeLensRefreshRequest = Mf = {}));
  var Rf;
  (function (t) {
    t.method = "textDocument/documentLink", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.documentLink", "documentLinkProvider");
  })(Rf || (p.DocumentLinkRequest = Rf = {}));
  var Df;
  (function (t) {
    t.method = "documentLink/resolve", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.documentLink", "documentLinkProvider.resolveProvider");
  })(Df || (p.DocumentLinkResolveRequest = Df = {}));
  var Pf;
  (function (t) {
    t.method = "textDocument/formatting", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.formatting", "documentFormattingProvider");
  })(Pf || (p.DocumentFormattingRequest = Pf = {}));
  var Of;
  (function (t) {
    t.method = "textDocument/rangeFormatting", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.rangeFormatting", "documentRangeFormattingProvider");
  })(Of || (p.DocumentRangeFormattingRequest = Of = {}));
  var If;
  (function (t) {
    t.method = "textDocument/rangesFormatting", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.rangeFormatting.rangesSupport", "documentRangeFormattingProvider.rangesSupport");
  })(If || (p.DocumentRangesFormattingRequest = If = {}));
  var Tf;
  (function (t) {
    t.method = "textDocument/onTypeFormatting", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.onTypeFormatting", "documentOnTypeFormattingProvider");
  })(Tf || (p.DocumentOnTypeFormattingRequest = Tf = {}));
  var zf;
  (function (t) {
    t.Identifier = 1;
  })(zf || (p.PrepareSupportDefaultBehavior = zf = {}));
  var Nf;
  (function (t) {
    t.method = "textDocument/rename", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.rename", "renameProvider");
  })(Nf || (p.RenameRequest = Nf = {}));
  var Wf;
  (function (t) {
    t.method = "textDocument/prepareRename", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("textDocument.rename.prepareSupport", "renameProvider.prepareProvider");
  })(Wf || (p.PrepareRenameRequest = Wf = {}));
  var Lf;
  (function (t) {
    t.method = "workspace/executeCommand", t.messageDirection = A.MessageDirection.clientToServer, t.type = new A.ProtocolRequestType(t.method), t.capabilities = A.CM.create("workspace.executeCommand", "executeCommandProvider");
  })(Lf || (p.ExecuteCommandRequest = Lf = {}));
  var qf;
  (function (t) {
    t.method = "workspace/applyEdit", t.messageDirection = A.MessageDirection.serverToClient, t.type = new A.ProtocolRequestType("workspace/applyEdit"), t.capabilities = A.CM.create("workspace.applyEdit", void 0);
  })(qf || (p.ApplyWorkspaceEditRequest = qf = {}));
});
var Kf = $(Nd => {
  "use strict";

  Object.defineProperty(Nd, "__esModule", {
    value: !0
  });
  Nd.createProtocolConnection = a_;
  var Gf = cn();
  function a_(t, e, n, i) {
    return Gf.ConnectionStrategy.is(i) && (i = {
      connectionStrategy: i
    }), (0, Gf.createMessageConnection)(t, e, n, i);
  }
});
var Re = $(mt => {
  "use strict";

  var o_ = mt && mt.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    Ca = mt && mt.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && o_(e, t, n);
    };
  Object.defineProperty(mt, "__esModule", {
    value: !0
  });
  mt.LSPErrorCodes = mt.createProtocolConnection = void 0;
  Ca(cn(), mt);
  Ca((Kr(), Fl(ua)), mt);
  Ca(ve(), mt);
  Ca(Hf(), mt);
  var l_ = Kf();
  Object.defineProperty(mt, "createProtocolConnection", {
    enumerable: !0,
    get: function () {
      return l_.createProtocolConnection;
    }
  });
  var Jf;
  (function (t) {
    t.lspReservedErrorRangeStart = -32899, t.RequestFailed = -32803, t.ServerCancelled = -32802, t.ContentModified = -32801, t.RequestCancelled = -32800, t.lspReservedErrorRangeEnd = -32800;
  })(Jf || (mt.LSPErrorCodes = Jf = {}));
});
var Ld = $(jn => {
  "use strict";

  Object.defineProperty(jn, "__esModule", {
    value: !0
  });
  jn.empty = void 0;
  jn.v4 = Yf;
  jn.isUUID = Xf;
  jn.parse = d_;
  jn.generateUuid = h_;
  var es = class {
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
    Wd = class t extends es {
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
  jn.empty = new es("00000000-0000-0000-0000-000000000000");
  function Yf() {
    return new Wd();
  }
  var c_ = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function Xf(t) {
    return c_.test(t);
  }
  function d_(t) {
    if (!Xf(t)) throw new Error("invalid uuid");
    return new es(t);
  }
  function h_() {
    return Yf().asHex();
  }
});