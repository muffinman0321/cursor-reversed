var Jd = B(b => {
  "use strict";

  var ly = b && b.__createBinding || (Object.create ? (function (e, t, n, r) {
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
    fy = b && b.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    dy = b && b.__importStar || (function () {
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
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && ly(n, t, r[i]);
        return fy(n, t), n;
      };
    })();
  Object.defineProperty(b, "__esModule", {
    value: !0
  });
  b.CodeActionRequest = b.DocumentSymbolRequest = b.DocumentHighlightRequest = b.ReferencesRequest = b.DefinitionRequest = b.SignatureHelpRequest = b.SignatureHelpTriggerKind = b.HoverRequest = b.CompletionResolveRequest = b.CompletionRequest = b.CompletionTriggerKind = b.PublishDiagnosticsNotification = b.WatchKind = b.GlobPattern = b.RelativePattern = b.FileChangeType = b.DidChangeWatchedFilesNotification = b.WillSaveTextDocumentWaitUntilRequest = b.WillSaveTextDocumentNotification = b.TextDocumentSaveReason = b.DidSaveTextDocumentNotification = b.DidCloseTextDocumentNotification = b.DidChangeTextDocumentNotification = b.TextDocumentContentChangeEvent = b.DidOpenTextDocumentNotification = b.TextDocumentSyncKind = b.TelemetryEventNotification = b.LogMessageNotification = b.ShowMessageRequest = b.ShowMessageNotification = b.MessageType = b.DidChangeConfigurationNotification = b.ExitNotification = b.ShutdownRequest = b.InitializedNotification = b.InitializeErrorCodes = b.InitializeRequest = b.WorkDoneProgressOptions = b.TextDocumentRegistrationOptions = b.StaticRegistrationOptions = b.PositionEncodingKind = b.RegularExpressionEngineKind = b.FailureHandlingKind = b.ResourceOperationKind = b.UnregistrationRequest = b.RegistrationRequest = b.DocumentSelector = b.NotebookCellTextDocumentFilter = b.NotebookDocumentFilter = b.TextDocumentFilter = void 0;
  b.UniquenessLevel = b.WillDeleteFilesRequest = b.DidDeleteFilesNotification = b.WillRenameFilesRequest = b.DidRenameFilesNotification = b.WillCreateFilesRequest = b.DidCreateFilesNotification = b.FileOperationPatternKind = b.LinkedEditingRangeRequest = b.ShowDocumentRequest = b.SemanticTokensRegistrationType = b.SemanticTokensRefreshRequest = b.SemanticTokensRangeRequest = b.SemanticTokensDeltaRequest = b.SemanticTokensRequest = b.TokenFormat = b.CallHierarchyPrepareRequest = b.CallHierarchyOutgoingCallsRequest = b.CallHierarchyIncomingCallsRequest = b.WorkDoneProgressCancelNotification = b.WorkDoneProgressCreateRequest = b.WorkDoneProgress = b.SelectionRangeRequest = b.DeclarationRequest = b.FoldingRangeRefreshRequest = b.FoldingRangeRequest = b.ColorPresentationRequest = b.DocumentColorRequest = b.ConfigurationRequest = b.DidChangeWorkspaceFoldersNotification = b.WorkspaceFoldersRequest = b.TypeDefinitionRequest = b.ImplementationRequest = b.ApplyWorkspaceEditRequest = b.ExecuteCommandRequest = b.PrepareRenameRequest = b.RenameRequest = b.PrepareSupportDefaultBehavior = b.DocumentOnTypeFormattingRequest = b.DocumentRangesFormattingRequest = b.DocumentRangeFormattingRequest = b.DocumentFormattingRequest = b.DocumentLinkResolveRequest = b.DocumentLinkRequest = b.CodeLensRefreshRequest = b.CodeLensResolveRequest = b.CodeLensRequest = b.WorkspaceSymbolResolveRequest = b.WorkspaceSymbolRequest = b.CodeActionResolveRequest = void 0;
  b.TextDocumentContentRefreshRequest = b.TextDocumentContentRequest = b.InlineCompletionRequest = b.DidCloseNotebookDocumentNotification = b.DidSaveNotebookDocumentNotification = b.DidChangeNotebookDocumentNotification = b.NotebookCellArrayChange = b.DidOpenNotebookDocumentNotification = b.NotebookDocumentSyncRegistrationType = b.NotebookDocument = b.NotebookCell = b.ExecutionSummary = b.NotebookCellKind = b.DiagnosticRefreshRequest = b.WorkspaceDiagnosticRequest = b.DocumentDiagnosticRequest = b.DocumentDiagnosticReportKind = b.DiagnosticServerCancellationData = b.InlayHintRefreshRequest = b.InlayHintResolveRequest = b.InlayHintRequest = b.InlineValueRefreshRequest = b.InlineValueRequest = b.TypeHierarchySupertypesRequest = b.TypeHierarchySubtypesRequest = b.TypeHierarchyPrepareRequest = b.MonikerRequest = b.MonikerKind = void 0;
  var I = he(),
    Ef = ($n(), Zo(Ai)),
    Ce = dy(qi()),
    py = ul();
  Object.defineProperty(b, "ImplementationRequest", {
    enumerable: !0,
    get: function () {
      return py.ImplementationRequest;
    }
  });
  var hy = fl();
  Object.defineProperty(b, "TypeDefinitionRequest", {
    enumerable: !0,
    get: function () {
      return hy.TypeDefinitionRequest;
    }
  });
  var Wd = hl();
  Object.defineProperty(b, "WorkspaceFoldersRequest", {
    enumerable: !0,
    get: function () {
      return Wd.WorkspaceFoldersRequest;
    }
  });
  Object.defineProperty(b, "DidChangeWorkspaceFoldersNotification", {
    enumerable: !0,
    get: function () {
      return Wd.DidChangeWorkspaceFoldersNotification;
    }
  });
  var my = gl();
  Object.defineProperty(b, "ConfigurationRequest", {
    enumerable: !0,
    get: function () {
      return my.ConfigurationRequest;
    }
  });
  var Ud = vl();
  Object.defineProperty(b, "DocumentColorRequest", {
    enumerable: !0,
    get: function () {
      return Ud.DocumentColorRequest;
    }
  });
  Object.defineProperty(b, "ColorPresentationRequest", {
    enumerable: !0,
    get: function () {
      return Ud.ColorPresentationRequest;
    }
  });
  var Hd = Dl();
  Object.defineProperty(b, "FoldingRangeRequest", {
    enumerable: !0,
    get: function () {
      return Hd.FoldingRangeRequest;
    }
  });
  Object.defineProperty(b, "FoldingRangeRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Hd.FoldingRangeRefreshRequest;
    }
  });
  var gy = Pl();
  Object.defineProperty(b, "DeclarationRequest", {
    enumerable: !0,
    get: function () {
      return gy.DeclarationRequest;
    }
  });
  var yy = Tl();
  Object.defineProperty(b, "SelectionRangeRequest", {
    enumerable: !0,
    get: function () {
      return yy.SelectionRangeRequest;
    }
  });
  var oc = Ml();
  Object.defineProperty(b, "WorkDoneProgress", {
    enumerable: !0,
    get: function () {
      return oc.WorkDoneProgress;
    }
  });
  Object.defineProperty(b, "WorkDoneProgressCreateRequest", {
    enumerable: !0,
    get: function () {
      return oc.WorkDoneProgressCreateRequest;
    }
  });
  Object.defineProperty(b, "WorkDoneProgressCancelNotification", {
    enumerable: !0,
    get: function () {
      return oc.WorkDoneProgressCancelNotification;
    }
  });
  var sc = El();
  Object.defineProperty(b, "CallHierarchyIncomingCallsRequest", {
    enumerable: !0,
    get: function () {
      return sc.CallHierarchyIncomingCallsRequest;
    }
  });
  Object.defineProperty(b, "CallHierarchyOutgoingCallsRequest", {
    enumerable: !0,
    get: function () {
      return sc.CallHierarchyOutgoingCallsRequest;
    }
  });
  Object.defineProperty(b, "CallHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return sc.CallHierarchyPrepareRequest;
    }
  });
  var Yn = $l();
  Object.defineProperty(b, "TokenFormat", {
    enumerable: !0,
    get: function () {
      return Yn.TokenFormat;
    }
  });
  Object.defineProperty(b, "SemanticTokensRequest", {
    enumerable: !0,
    get: function () {
      return Yn.SemanticTokensRequest;
    }
  });
  Object.defineProperty(b, "SemanticTokensDeltaRequest", {
    enumerable: !0,
    get: function () {
      return Yn.SemanticTokensDeltaRequest;
    }
  });
  Object.defineProperty(b, "SemanticTokensRangeRequest", {
    enumerable: !0,
    get: function () {
      return Yn.SemanticTokensRangeRequest;
    }
  });
  Object.defineProperty(b, "SemanticTokensRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Yn.SemanticTokensRefreshRequest;
    }
  });
  Object.defineProperty(b, "SemanticTokensRegistrationType", {
    enumerable: !0,
    get: function () {
      return Yn.SemanticTokensRegistrationType;
    }
  });
  var by = Wl();
  Object.defineProperty(b, "ShowDocumentRequest", {
    enumerable: !0,
    get: function () {
      return by.ShowDocumentRequest;
    }
  });
  var vy = Hl();
  Object.defineProperty(b, "LinkedEditingRangeRequest", {
    enumerable: !0,
    get: function () {
      return vy.LinkedEditingRangeRequest;
    }
  });
  var gn = Yl();
  Object.defineProperty(b, "FileOperationPatternKind", {
    enumerable: !0,
    get: function () {
      return gn.FileOperationPatternKind;
    }
  });
  Object.defineProperty(b, "DidCreateFilesNotification", {
    enumerable: !0,
    get: function () {
      return gn.DidCreateFilesNotification;
    }
  });
  Object.defineProperty(b, "WillCreateFilesRequest", {
    enumerable: !0,
    get: function () {
      return gn.WillCreateFilesRequest;
    }
  });
  Object.defineProperty(b, "DidRenameFilesNotification", {
    enumerable: !0,
    get: function () {
      return gn.DidRenameFilesNotification;
    }
  });
  Object.defineProperty(b, "WillRenameFilesRequest", {
    enumerable: !0,
    get: function () {
      return gn.WillRenameFilesRequest;
    }
  });
  Object.defineProperty(b, "DidDeleteFilesNotification", {
    enumerable: !0,
    get: function () {
      return gn.DidDeleteFilesNotification;
    }
  });
  Object.defineProperty(b, "WillDeleteFilesRequest", {
    enumerable: !0,
    get: function () {
      return gn.WillDeleteFilesRequest;
    }
  });
  var ac = nf();
  Object.defineProperty(b, "UniquenessLevel", {
    enumerable: !0,
    get: function () {
      return ac.UniquenessLevel;
    }
  });
  Object.defineProperty(b, "MonikerKind", {
    enumerable: !0,
    get: function () {
      return ac.MonikerKind;
    }
  });
  Object.defineProperty(b, "MonikerRequest", {
    enumerable: !0,
    get: function () {
      return ac.MonikerRequest;
    }
  });
  var cc = af();
  Object.defineProperty(b, "TypeHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return cc.TypeHierarchyPrepareRequest;
    }
  });
  Object.defineProperty(b, "TypeHierarchySubtypesRequest", {
    enumerable: !0,
    get: function () {
      return cc.TypeHierarchySubtypesRequest;
    }
  });
  Object.defineProperty(b, "TypeHierarchySupertypesRequest", {
    enumerable: !0,
    get: function () {
      return cc.TypeHierarchySupertypesRequest;
    }
  });
  var Bd = lf();
  Object.defineProperty(b, "InlineValueRequest", {
    enumerable: !0,
    get: function () {
      return Bd.InlineValueRequest;
    }
  });
  Object.defineProperty(b, "InlineValueRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Bd.InlineValueRefreshRequest;
    }
  });
  var uc = hf();
  Object.defineProperty(b, "InlayHintRequest", {
    enumerable: !0,
    get: function () {
      return uc.InlayHintRequest;
    }
  });
  Object.defineProperty(b, "InlayHintResolveRequest", {
    enumerable: !0,
    get: function () {
      return uc.InlayHintResolveRequest;
    }
  });
  Object.defineProperty(b, "InlayHintRefreshRequest", {
    enumerable: !0,
    get: function () {
      return uc.InlayHintRefreshRequest;
    }
  });
  var Cr = wf();
  Object.defineProperty(b, "DiagnosticServerCancellationData", {
    enumerable: !0,
    get: function () {
      return Cr.DiagnosticServerCancellationData;
    }
  });
  Object.defineProperty(b, "DocumentDiagnosticReportKind", {
    enumerable: !0,
    get: function () {
      return Cr.DocumentDiagnosticReportKind;
    }
  });
  Object.defineProperty(b, "DocumentDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return Cr.DocumentDiagnosticRequest;
    }
  });
  Object.defineProperty(b, "WorkspaceDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return Cr.WorkspaceDiagnosticRequest;
    }
  });
  Object.defineProperty(b, "DiagnosticRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Cr.DiagnosticRefreshRequest;
    }
  });
  var Pt = Of();
  Object.defineProperty(b, "NotebookCellKind", {
    enumerable: !0,
    get: function () {
      return Pt.NotebookCellKind;
    }
  });
  Object.defineProperty(b, "ExecutionSummary", {
    enumerable: !0,
    get: function () {
      return Pt.ExecutionSummary;
    }
  });
  Object.defineProperty(b, "NotebookCell", {
    enumerable: !0,
    get: function () {
      return Pt.NotebookCell;
    }
  });
  Object.defineProperty(b, "NotebookDocument", {
    enumerable: !0,
    get: function () {
      return Pt.NotebookDocument;
    }
  });
  Object.defineProperty(b, "NotebookDocumentSyncRegistrationType", {
    enumerable: !0,
    get: function () {
      return Pt.NotebookDocumentSyncRegistrationType;
    }
  });
  Object.defineProperty(b, "DidOpenNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Pt.DidOpenNotebookDocumentNotification;
    }
  });
  Object.defineProperty(b, "NotebookCellArrayChange", {
    enumerable: !0,
    get: function () {
      return Pt.NotebookCellArrayChange;
    }
  });
  Object.defineProperty(b, "DidChangeNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Pt.DidChangeNotebookDocumentNotification;
    }
  });
  Object.defineProperty(b, "DidSaveNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Pt.DidSaveNotebookDocumentNotification;
    }
  });
  Object.defineProperty(b, "DidCloseNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Pt.DidCloseNotebookDocumentNotification;
    }
  });
  var _y = Mf();
  Object.defineProperty(b, "InlineCompletionRequest", {
    enumerable: !0,
    get: function () {
      return _y.InlineCompletionRequest;
    }
  });
  var zd = jf();
  Object.defineProperty(b, "TextDocumentContentRequest", {
    enumerable: !0,
    get: function () {
      return zd.TextDocumentContentRequest;
    }
  });
  Object.defineProperty(b, "TextDocumentContentRefreshRequest", {
    enumerable: !0,
    get: function () {
      return zd.TextDocumentContentRefreshRequest;
    }
  });
  var Ka;
  (function (e) {
    function t(n) {
      let r = n;
      return Ce.string(r) || Ce.string(r.language) || Ce.string(r.scheme) || ic.is(r.pattern);
    }
    e.is = t;
  })(Ka || (b.TextDocumentFilter = Ka = {}));
  var ec;
  (function (e) {
    function t(n) {
      let r = n;
      return Ce.objectLiteral(r) && (Ce.string(r.notebookType) || Ce.string(r.scheme) || Ce.string(r.pattern));
    }
    e.is = t;
  })(ec || (b.NotebookDocumentFilter = ec = {}));
  var tc;
  (function (e) {
    function t(n) {
      let r = n;
      return Ce.objectLiteral(r) && (Ce.string(r.notebook) || ec.is(r.notebook)) && (r.language === void 0 || Ce.string(r.language));
    }
    e.is = t;
  })(tc || (b.NotebookCellTextDocumentFilter = tc = {}));
  var nc;
  (function (e) {
    function t(n) {
      if (!Array.isArray(n)) return !1;
      for (let r of n) if (!Ce.string(r) && !Ka.is(r) && !tc.is(r)) return !1;
      return !0;
    }
    e.is = t;
  })(nc || (b.DocumentSelector = nc = {}));
  var Af;
  (function (e) {
    e.method = "client/registerCapability", e.messageDirection = I.MessageDirection.serverToClient, e.type = new I.ProtocolRequestType(e.method);
  })(Af || (b.RegistrationRequest = Af = {}));
  var qf;
  (function (e) {
    e.method = "client/unregisterCapability", e.messageDirection = I.MessageDirection.serverToClient, e.type = new I.ProtocolRequestType(e.method);
  })(qf || (b.UnregistrationRequest = qf = {}));
  var If;
  (function (e) {
    e.Create = "create", e.Rename = "rename", e.Delete = "delete";
  })(If || (b.ResourceOperationKind = If = {}));
  var Lf;
  (function (e) {
    e.Abort = "abort", e.Transactional = "transactional", e.TextOnlyTransactional = "textOnlyTransactional", e.Undo = "undo";
  })(Lf || (b.FailureHandlingKind = Lf = {}));
  var Ff;
  (function (e) {
    e.ES2020 = "ES2020";
  })(Ff || (b.RegularExpressionEngineKind = Ff = {}));
  var $f;
  (function (e) {
    e.UTF8 = "utf-8", e.UTF16 = "utf-16", e.UTF32 = "utf-32";
  })($f || (b.PositionEncodingKind = $f = {}));
  var Vf;
  (function (e) {
    function t(n) {
      let r = n;
      return r && Ce.string(r.id) && r.id.length > 0;
    }
    e.hasId = t;
  })(Vf || (b.StaticRegistrationOptions = Vf = {}));
  var Wf;
  (function (e) {
    function t(n) {
      let r = n;
      return r && (r.documentSelector === null || nc.is(r.documentSelector));
    }
    e.is = t;
  })(Wf || (b.TextDocumentRegistrationOptions = Wf = {}));
  var Uf;
  (function (e) {
    function t(r) {
      let i = r;
      return Ce.objectLiteral(i) && (i.workDoneProgress === void 0 || Ce.boolean(i.workDoneProgress));
    }
    e.is = t;
    function n(r) {
      let i = r;
      return i && Ce.boolean(i.workDoneProgress);
    }
    e.hasWorkDoneProgress = n;
  })(Uf || (b.WorkDoneProgressOptions = Uf = {}));
  var Hf;
  (function (e) {
    e.method = "initialize", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method);
  })(Hf || (b.InitializeRequest = Hf = {}));
  var Bf;
  (function (e) {
    e.unknownProtocolVersion = 1;
  })(Bf || (b.InitializeErrorCodes = Bf = {}));
  var zf;
  (function (e) {
    e.method = "initialized", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolNotificationType(e.method);
  })(zf || (b.InitializedNotification = zf = {}));
  var Jf;
  (function (e) {
    e.method = "shutdown", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType0(e.method);
  })(Jf || (b.ShutdownRequest = Jf = {}));
  var Gf;
  (function (e) {
    e.method = "exit", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolNotificationType0(e.method);
  })(Gf || (b.ExitNotification = Gf = {}));
  var Xf;
  (function (e) {
    e.method = "workspace/didChangeConfiguration", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolNotificationType(e.method), e.capabilities = I.CM.create("workspace.didChangeConfiguration", void 0);
  })(Xf || (b.DidChangeConfigurationNotification = Xf = {}));
  var Zf;
  (function (e) {
    e.Error = 1, e.Warning = 2, e.Info = 3, e.Log = 4, e.Debug = 5;
  })(Zf || (b.MessageType = Zf = {}));
  var Qf;
  (function (e) {
    e.method = "window/showMessage", e.messageDirection = I.MessageDirection.serverToClient, e.type = new I.ProtocolNotificationType(e.method), e.capabilities = I.CM.create("window.showMessage", void 0);
  })(Qf || (b.ShowMessageNotification = Qf = {}));
  var Yf;
  (function (e) {
    e.method = "window/showMessageRequest", e.messageDirection = I.MessageDirection.serverToClient, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("window.showMessage", void 0);
  })(Yf || (b.ShowMessageRequest = Yf = {}));
  var Kf;
  (function (e) {
    e.method = "window/logMessage", e.messageDirection = I.MessageDirection.serverToClient, e.type = new I.ProtocolNotificationType(e.method);
  })(Kf || (b.LogMessageNotification = Kf = {}));
  var ed;
  (function (e) {
    e.method = "telemetry/event", e.messageDirection = I.MessageDirection.serverToClient, e.type = new I.ProtocolNotificationType(e.method);
  })(ed || (b.TelemetryEventNotification = ed = {}));
  var td;
  (function (e) {
    e.None = 0, e.Full = 1, e.Incremental = 2;
  })(td || (b.TextDocumentSyncKind = td = {}));
  var nd;
  (function (e) {
    e.method = "textDocument/didOpen", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolNotificationType(e.method), e.capabilities = I.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(nd || (b.DidOpenTextDocumentNotification = nd = {}));
  var rd;
  (function (e) {
    function t(r) {
      let i = r;
      return i != null && typeof i.text == "string" && i.range !== void 0 && (i.rangeLength === void 0 || typeof i.rangeLength == "number");
    }
    e.isIncremental = t;
    function n(r) {
      let i = r;
      return i != null && typeof i.text == "string" && i.range === void 0 && i.rangeLength === void 0;
    }
    e.isFull = n;
  })(rd || (b.TextDocumentContentChangeEvent = rd = {}));
  var id;
  (function (e) {
    e.method = "textDocument/didChange", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolNotificationType(e.method), e.capabilities = I.CM.create("textDocument.synchronization", "textDocumentSync");
  })(id || (b.DidChangeTextDocumentNotification = id = {}));
  var od;
  (function (e) {
    e.method = "textDocument/didClose", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolNotificationType(e.method), e.capabilities = I.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(od || (b.DidCloseTextDocumentNotification = od = {}));
  var sd;
  (function (e) {
    e.method = "textDocument/didSave", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolNotificationType(e.method), e.capabilities = I.CM.create("textDocument.synchronization.didSave", "textDocumentSync.save");
  })(sd || (b.DidSaveTextDocumentNotification = sd = {}));
  var ad;
  (function (e) {
    e.Manual = 1, e.AfterDelay = 2, e.FocusOut = 3;
  })(ad || (b.TextDocumentSaveReason = ad = {}));
  var cd;
  (function (e) {
    e.method = "textDocument/willSave", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolNotificationType(e.method), e.capabilities = I.CM.create("textDocument.synchronization.willSave", "textDocumentSync.willSave");
  })(cd || (b.WillSaveTextDocumentNotification = cd = {}));
  var ud;
  (function (e) {
    e.method = "textDocument/willSaveWaitUntil", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.synchronization.willSaveWaitUntil", "textDocumentSync.willSaveWaitUntil");
  })(ud || (b.WillSaveTextDocumentWaitUntilRequest = ud = {}));
  var ld;
  (function (e) {
    e.method = "workspace/didChangeWatchedFiles", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolNotificationType(e.method), e.capabilities = I.CM.create("workspace.didChangeWatchedFiles", void 0);
  })(ld || (b.DidChangeWatchedFilesNotification = ld = {}));
  var fd;
  (function (e) {
    e.Created = 1, e.Changed = 2, e.Deleted = 3;
  })(fd || (b.FileChangeType = fd = {}));
  var rc;
  (function (e) {
    function t(n) {
      let r = n;
      return Ce.objectLiteral(r) && (Ef.URI.is(r.baseUri) || Ef.WorkspaceFolder.is(r.baseUri)) && Ce.string(r.pattern);
    }
    e.is = t;
  })(rc || (b.RelativePattern = rc = {}));
  var ic;
  (function (e) {
    function t(n) {
      let r = n;
      return Ce.string(r) || rc.is(r);
    }
    e.is = t;
  })(ic || (b.GlobPattern = ic = {}));
  var dd;
  (function (e) {
    e.Create = 1, e.Change = 2, e.Delete = 4;
  })(dd || (b.WatchKind = dd = {}));
  var pd;
  (function (e) {
    e.method = "textDocument/publishDiagnostics", e.messageDirection = I.MessageDirection.serverToClient, e.type = new I.ProtocolNotificationType(e.method), e.capabilities = I.CM.create("textDocument.publishDiagnostics", void 0);
  })(pd || (b.PublishDiagnosticsNotification = pd = {}));
  var hd;
  (function (e) {
    e.Invoked = 1, e.TriggerCharacter = 2, e.TriggerForIncompleteCompletions = 3;
  })(hd || (b.CompletionTriggerKind = hd = {}));
  var md;
  (function (e) {
    e.method = "textDocument/completion", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.completion", "completionProvider");
  })(md || (b.CompletionRequest = md = {}));
  var gd;
  (function (e) {
    e.method = "completionItem/resolve", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.completion.completionItem.resolveSupport", "completionProvider.resolveProvider");
  })(gd || (b.CompletionResolveRequest = gd = {}));
  var yd;
  (function (e) {
    e.method = "textDocument/hover", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.hover", "hoverProvider");
  })(yd || (b.HoverRequest = yd = {}));
  var bd;
  (function (e) {
    e.Invoked = 1, e.TriggerCharacter = 2, e.ContentChange = 3;
  })(bd || (b.SignatureHelpTriggerKind = bd = {}));
  var vd;
  (function (e) {
    e.method = "textDocument/signatureHelp", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.signatureHelp", "signatureHelpProvider");
  })(vd || (b.SignatureHelpRequest = vd = {}));
  var _d;
  (function (e) {
    e.method = "textDocument/definition", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.definition", "definitionProvider");
  })(_d || (b.DefinitionRequest = _d = {}));
  var wd;
  (function (e) {
    e.method = "textDocument/references", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.references", "referencesProvider");
  })(wd || (b.ReferencesRequest = wd = {}));
  var Dd;
  (function (e) {
    e.method = "textDocument/documentHighlight", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.documentHighlight", "documentHighlightProvider");
  })(Dd || (b.DocumentHighlightRequest = Dd = {}));
  var Sd;
  (function (e) {
    e.method = "textDocument/documentSymbol", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.documentSymbol", "documentSymbolProvider");
  })(Sd || (b.DocumentSymbolRequest = Sd = {}));
  var Pd;
  (function (e) {
    e.method = "textDocument/codeAction", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.codeAction", "codeActionProvider");
  })(Pd || (b.CodeActionRequest = Pd = {}));
  var xd;
  (function (e) {
    e.method = "codeAction/resolve", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.codeAction.resolveSupport", "codeActionProvider.resolveProvider");
  })(xd || (b.CodeActionResolveRequest = xd = {}));
  var Td;
  (function (e) {
    e.method = "workspace/symbol", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("workspace.symbol", "workspaceSymbolProvider");
  })(Td || (b.WorkspaceSymbolRequest = Td = {}));
  var kd;
  (function (e) {
    e.method = "workspaceSymbol/resolve", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("workspace.symbol.resolveSupport", "workspaceSymbolProvider.resolveProvider");
  })(kd || (b.WorkspaceSymbolResolveRequest = kd = {}));
  var Od;
  (function (e) {
    e.method = "textDocument/codeLens", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.codeLens", "codeLensProvider");
  })(Od || (b.CodeLensRequest = Od = {}));
  var Rd;
  (function (e) {
    e.method = "codeLens/resolve", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.codeLens.resolveSupport", "codeLensProvider.resolveProvider");
  })(Rd || (b.CodeLensResolveRequest = Rd = {}));
  var Md;
  (function (e) {
    e.method = "workspace/codeLens/refresh", e.messageDirection = I.MessageDirection.serverToClient, e.type = new I.ProtocolRequestType0(e.method), e.capabilities = I.CM.create("workspace.codeLens", void 0);
  })(Md || (b.CodeLensRefreshRequest = Md = {}));
  var Nd;
  (function (e) {
    e.method = "textDocument/documentLink", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.documentLink", "documentLinkProvider");
  })(Nd || (b.DocumentLinkRequest = Nd = {}));
  var Cd;
  (function (e) {
    e.method = "documentLink/resolve", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.documentLink", "documentLinkProvider.resolveProvider");
  })(Cd || (b.DocumentLinkResolveRequest = Cd = {}));
  var jd;
  (function (e) {
    e.method = "textDocument/formatting", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.formatting", "documentFormattingProvider");
  })(jd || (b.DocumentFormattingRequest = jd = {}));
  var Ed;
  (function (e) {
    e.method = "textDocument/rangeFormatting", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.rangeFormatting", "documentRangeFormattingProvider");
  })(Ed || (b.DocumentRangeFormattingRequest = Ed = {}));
  var Ad;
  (function (e) {
    e.method = "textDocument/rangesFormatting", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.rangeFormatting.rangesSupport", "documentRangeFormattingProvider.rangesSupport");
  })(Ad || (b.DocumentRangesFormattingRequest = Ad = {}));
  var qd;
  (function (e) {
    e.method = "textDocument/onTypeFormatting", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.onTypeFormatting", "documentOnTypeFormattingProvider");
  })(qd || (b.DocumentOnTypeFormattingRequest = qd = {}));
  var Id;
  (function (e) {
    e.Identifier = 1;
  })(Id || (b.PrepareSupportDefaultBehavior = Id = {}));
  var Ld;
  (function (e) {
    e.method = "textDocument/rename", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.rename", "renameProvider");
  })(Ld || (b.RenameRequest = Ld = {}));
  var Fd;
  (function (e) {
    e.method = "textDocument/prepareRename", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("textDocument.rename.prepareSupport", "renameProvider.prepareProvider");
  })(Fd || (b.PrepareRenameRequest = Fd = {}));
  var $d;
  (function (e) {
    e.method = "workspace/executeCommand", e.messageDirection = I.MessageDirection.clientToServer, e.type = new I.ProtocolRequestType(e.method), e.capabilities = I.CM.create("workspace.executeCommand", "executeCommandProvider");
  })($d || (b.ExecuteCommandRequest = $d = {}));
  var Vd;
  (function (e) {
    e.method = "workspace/applyEdit", e.messageDirection = I.MessageDirection.serverToClient, e.type = new I.ProtocolRequestType("workspace/applyEdit"), e.capabilities = I.CM.create("workspace.applyEdit", void 0);
  })(Vd || (b.ApplyWorkspaceEditRequest = Vd = {}));
});
var Xd = B(lc => {
  "use strict";

  Object.defineProperty(lc, "__esModule", {
    value: !0
  });
  lc.createProtocolConnection = wy;
  var Gd = jt();
  function wy(e, t, n, r) {
    return Gd.ConnectionStrategy.is(r) && (r = {
      connectionStrategy: r
    }), (0, Gd.createMessageConnection)(e, t, n, r);
  }
});
var De = B(Ye => {
  "use strict";

  var Dy = Ye && Ye.__createBinding || (Object.create ? (function (e, t, n, r) {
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
    zi = Ye && Ye.__exportStar || function (e, t) {
      for (var n in e) n !== "default" && !Object.prototype.hasOwnProperty.call(t, n) && Dy(t, e, n);
    };
  Object.defineProperty(Ye, "__esModule", {
    value: !0
  });
  Ye.LSPErrorCodes = Ye.createProtocolConnection = void 0;
  zi(jt(), Ye);
  zi(($n(), Zo(Ai)), Ye);
  zi(he(), Ye);
  zi(Jd(), Ye);
  var Sy = Xd();
  Object.defineProperty(Ye, "createProtocolConnection", {
    enumerable: !0,
    get: function () {
      return Sy.createProtocolConnection;
    }
  });
  var Zd;
  (function (e) {
    e.lspReservedErrorRangeStart = -32899, e.RequestFailed = -32803, e.ServerCancelled = -32802, e.ContentModified = -32801, e.RequestCancelled = -32800, e.lspReservedErrorRangeEnd = -32800;
  })(Zd || (Ye.LSPErrorCodes = Zd = {}));
});
var dc = B(rn => {
  "use strict";

  Object.defineProperty(rn, "__esModule", {
    value: !0
  });
  rn.empty = void 0;
  rn.v4 = Qd;
  rn.isUUID = Yd;
  rn.parse = xy;
  rn.generateUuid = Ty;
  var jr = class {
      _value;
      constructor(t) {
        this._value = t;
      }
      asHex() {
        return this._value;
      }
      equals(t) {
        return this.asHex() === t.asHex();
      }
    },
    fc = class e extends jr {
      static _chars = ["0", "1", "2", "3", "4", "5", "6", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
      static _timeHighBits = ["8", "9", "a", "b"];
      static _oneOf(t) {
        return t[Math.floor(t.length * Math.random())];
      }
      static _randomHex() {
        return e._oneOf(e._chars);
      }
      constructor() {
        super([e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), "-", e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), "-", "4", e._randomHex(), e._randomHex(), e._randomHex(), "-", e._oneOf(e._timeHighBits), e._randomHex(), e._randomHex(), e._randomHex(), "-", e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex(), e._randomHex()].join(""));
      }
    };
  rn.empty = new jr("00000000-0000-0000-0000-000000000000");
  function Qd() {
    return new fc();
  }
  var Py = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function Yd(e) {
    return Py.test(e);
  }
  function xy(e) {
    if (!Yd(e)) throw new Error("invalid uuid");
    return new jr(e);
  }
  function Ty() {
    return Qd().asHex();
  }
});