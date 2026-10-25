var __ = T(m => {
  "use strict";

  var ow = m && m.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    aw = m && m.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    cw = m && m.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && ow(t, e, r[i]);
        return aw(t, e), t;
      };
    })();
  Object.defineProperty(m, "__esModule", {
    value: !0
  });
  m.CodeActionRequest = m.DocumentSymbolRequest = m.DocumentHighlightRequest = m.ReferencesRequest = m.DefinitionRequest = m.SignatureHelpRequest = m.SignatureHelpTriggerKind = m.HoverRequest = m.CompletionResolveRequest = m.CompletionRequest = m.CompletionTriggerKind = m.PublishDiagnosticsNotification = m.WatchKind = m.GlobPattern = m.RelativePattern = m.FileChangeType = m.DidChangeWatchedFilesNotification = m.WillSaveTextDocumentWaitUntilRequest = m.WillSaveTextDocumentNotification = m.TextDocumentSaveReason = m.DidSaveTextDocumentNotification = m.DidCloseTextDocumentNotification = m.DidChangeTextDocumentNotification = m.TextDocumentContentChangeEvent = m.DidOpenTextDocumentNotification = m.TextDocumentSyncKind = m.TelemetryEventNotification = m.LogMessageNotification = m.ShowMessageRequest = m.ShowMessageNotification = m.MessageType = m.DidChangeConfigurationNotification = m.ExitNotification = m.ShutdownRequest = m.InitializedNotification = m.InitializeErrorCodes = m.InitializeRequest = m.WorkDoneProgressOptions = m.TextDocumentRegistrationOptions = m.StaticRegistrationOptions = m.PositionEncodingKind = m.RegularExpressionEngineKind = m.FailureHandlingKind = m.ResourceOperationKind = m.UnregistrationRequest = m.RegistrationRequest = m.DocumentSelector = m.NotebookCellTextDocumentFilter = m.NotebookDocumentFilter = m.TextDocumentFilter = void 0;
  m.UniquenessLevel = m.WillDeleteFilesRequest = m.DidDeleteFilesNotification = m.WillRenameFilesRequest = m.DidRenameFilesNotification = m.WillCreateFilesRequest = m.DidCreateFilesNotification = m.FileOperationPatternKind = m.LinkedEditingRangeRequest = m.ShowDocumentRequest = m.SemanticTokensRegistrationType = m.SemanticTokensRefreshRequest = m.SemanticTokensRangeRequest = m.SemanticTokensDeltaRequest = m.SemanticTokensRequest = m.TokenFormat = m.CallHierarchyPrepareRequest = m.CallHierarchyOutgoingCallsRequest = m.CallHierarchyIncomingCallsRequest = m.WorkDoneProgressCancelNotification = m.WorkDoneProgressCreateRequest = m.WorkDoneProgress = m.SelectionRangeRequest = m.DeclarationRequest = m.FoldingRangeRefreshRequest = m.FoldingRangeRequest = m.ColorPresentationRequest = m.DocumentColorRequest = m.ConfigurationRequest = m.DidChangeWorkspaceFoldersNotification = m.WorkspaceFoldersRequest = m.TypeDefinitionRequest = m.ImplementationRequest = m.ApplyWorkspaceEditRequest = m.ExecuteCommandRequest = m.PrepareRenameRequest = m.RenameRequest = m.PrepareSupportDefaultBehavior = m.DocumentOnTypeFormattingRequest = m.DocumentRangesFormattingRequest = m.DocumentRangeFormattingRequest = m.DocumentFormattingRequest = m.DocumentLinkResolveRequest = m.DocumentLinkRequest = m.CodeLensRefreshRequest = m.CodeLensResolveRequest = m.CodeLensRequest = m.WorkspaceSymbolResolveRequest = m.WorkspaceSymbolRequest = m.CodeActionResolveRequest = void 0;
  m.TextDocumentContentRefreshRequest = m.TextDocumentContentRequest = m.InlineCompletionRequest = m.DidCloseNotebookDocumentNotification = m.DidSaveNotebookDocumentNotification = m.DidChangeNotebookDocumentNotification = m.NotebookCellArrayChange = m.DidOpenNotebookDocumentNotification = m.NotebookDocumentSyncRegistrationType = m.NotebookDocument = m.NotebookCell = m.ExecutionSummary = m.NotebookCellKind = m.DiagnosticRefreshRequest = m.WorkspaceDiagnosticRequest = m.DocumentDiagnosticRequest = m.DocumentDiagnosticReportKind = m.DiagnosticServerCancellationData = m.InlayHintRefreshRequest = m.InlayHintResolveRequest = m.InlayHintRequest = m.InlineValueRefreshRequest = m.InlineValueRequest = m.TypeHierarchySupertypesRequest = m.TypeHierarchySubtypesRequest = m.TypeHierarchyPrepareRequest = m.MonikerRequest = m.MonikerKind = void 0;
  var x = Fe(),
    im = (Po(), Yi(So)),
    lt = cw(Ro()),
    uw = Np();
  Object.defineProperty(m, "ImplementationRequest", {
    enumerable: !0,
    get: function () {
      return uw.ImplementationRequest;
    }
  });
  var lw = Fp();
  Object.defineProperty(m, "TypeDefinitionRequest", {
    enumerable: !0,
    get: function () {
      return lw.TypeDefinitionRequest;
    }
  });
  var f_ = kp();
  Object.defineProperty(m, "WorkspaceFoldersRequest", {
    enumerable: !0,
    get: function () {
      return f_.WorkspaceFoldersRequest;
    }
  });
  Object.defineProperty(m, "DidChangeWorkspaceFoldersNotification", {
    enumerable: !0,
    get: function () {
      return f_.DidChangeWorkspaceFoldersNotification;
    }
  });
  var dw = Hp();
  Object.defineProperty(m, "ConfigurationRequest", {
    enumerable: !0,
    get: function () {
      return dw.ConfigurationRequest;
    }
  });
  var h_ = zp();
  Object.defineProperty(m, "DocumentColorRequest", {
    enumerable: !0,
    get: function () {
      return h_.DocumentColorRequest;
    }
  });
  Object.defineProperty(m, "ColorPresentationRequest", {
    enumerable: !0,
    get: function () {
      return h_.ColorPresentationRequest;
    }
  });
  var p_ = Vp();
  Object.defineProperty(m, "FoldingRangeRequest", {
    enumerable: !0,
    get: function () {
      return p_.FoldingRangeRequest;
    }
  });
  Object.defineProperty(m, "FoldingRangeRefreshRequest", {
    enumerable: !0,
    get: function () {
      return p_.FoldingRangeRefreshRequest;
    }
  });
  var fw = Xp();
  Object.defineProperty(m, "DeclarationRequest", {
    enumerable: !0,
    get: function () {
      return fw.DeclarationRequest;
    }
  });
  var hw = Qp();
  Object.defineProperty(m, "SelectionRangeRequest", {
    enumerable: !0,
    get: function () {
      return hw.SelectionRangeRequest;
    }
  });
  var Sl = tg();
  Object.defineProperty(m, "WorkDoneProgress", {
    enumerable: !0,
    get: function () {
      return Sl.WorkDoneProgress;
    }
  });
  Object.defineProperty(m, "WorkDoneProgressCreateRequest", {
    enumerable: !0,
    get: function () {
      return Sl.WorkDoneProgressCreateRequest;
    }
  });
  Object.defineProperty(m, "WorkDoneProgressCancelNotification", {
    enumerable: !0,
    get: function () {
      return Sl.WorkDoneProgressCancelNotification;
    }
  });
  var Pl = sg();
  Object.defineProperty(m, "CallHierarchyIncomingCallsRequest", {
    enumerable: !0,
    get: function () {
      return Pl.CallHierarchyIncomingCallsRequest;
    }
  });
  Object.defineProperty(m, "CallHierarchyOutgoingCallsRequest", {
    enumerable: !0,
    get: function () {
      return Pl.CallHierarchyOutgoingCallsRequest;
    }
  });
  Object.defineProperty(m, "CallHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return Pl.CallHierarchyPrepareRequest;
    }
  });
  var Ni = dg();
  Object.defineProperty(m, "TokenFormat", {
    enumerable: !0,
    get: function () {
      return Ni.TokenFormat;
    }
  });
  Object.defineProperty(m, "SemanticTokensRequest", {
    enumerable: !0,
    get: function () {
      return Ni.SemanticTokensRequest;
    }
  });
  Object.defineProperty(m, "SemanticTokensDeltaRequest", {
    enumerable: !0,
    get: function () {
      return Ni.SemanticTokensDeltaRequest;
    }
  });
  Object.defineProperty(m, "SemanticTokensRangeRequest", {
    enumerable: !0,
    get: function () {
      return Ni.SemanticTokensRangeRequest;
    }
  });
  Object.defineProperty(m, "SemanticTokensRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Ni.SemanticTokensRefreshRequest;
    }
  });
  Object.defineProperty(m, "SemanticTokensRegistrationType", {
    enumerable: !0,
    get: function () {
      return Ni.SemanticTokensRegistrationType;
    }
  });
  var pw = hg();
  Object.defineProperty(m, "ShowDocumentRequest", {
    enumerable: !0,
    get: function () {
      return pw.ShowDocumentRequest;
    }
  });
  var gw = gg();
  Object.defineProperty(m, "LinkedEditingRangeRequest", {
    enumerable: !0,
    get: function () {
      return gw.LinkedEditingRangeRequest;
    }
  });
  var Gr = Dg();
  Object.defineProperty(m, "FileOperationPatternKind", {
    enumerable: !0,
    get: function () {
      return Gr.FileOperationPatternKind;
    }
  });
  Object.defineProperty(m, "DidCreateFilesNotification", {
    enumerable: !0,
    get: function () {
      return Gr.DidCreateFilesNotification;
    }
  });
  Object.defineProperty(m, "WillCreateFilesRequest", {
    enumerable: !0,
    get: function () {
      return Gr.WillCreateFilesRequest;
    }
  });
  Object.defineProperty(m, "DidRenameFilesNotification", {
    enumerable: !0,
    get: function () {
      return Gr.DidRenameFilesNotification;
    }
  });
  Object.defineProperty(m, "WillRenameFilesRequest", {
    enumerable: !0,
    get: function () {
      return Gr.WillRenameFilesRequest;
    }
  });
  Object.defineProperty(m, "DidDeleteFilesNotification", {
    enumerable: !0,
    get: function () {
      return Gr.DidDeleteFilesNotification;
    }
  });
  Object.defineProperty(m, "WillDeleteFilesRequest", {
    enumerable: !0,
    get: function () {
      return Gr.WillDeleteFilesRequest;
    }
  });
  var Rl = Tg();
  Object.defineProperty(m, "UniquenessLevel", {
    enumerable: !0,
    get: function () {
      return Rl.UniquenessLevel;
    }
  });
  Object.defineProperty(m, "MonikerKind", {
    enumerable: !0,
    get: function () {
      return Rl.MonikerKind;
    }
  });
  Object.defineProperty(m, "MonikerRequest", {
    enumerable: !0,
    get: function () {
      return Rl.MonikerRequest;
    }
  });
  var Tl = xg();
  Object.defineProperty(m, "TypeHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return Tl.TypeHierarchyPrepareRequest;
    }
  });
  Object.defineProperty(m, "TypeHierarchySubtypesRequest", {
    enumerable: !0,
    get: function () {
      return Tl.TypeHierarchySubtypesRequest;
    }
  });
  Object.defineProperty(m, "TypeHierarchySupertypesRequest", {
    enumerable: !0,
    get: function () {
      return Tl.TypeHierarchySupertypesRequest;
    }
  });
  var g_ = Ng();
  Object.defineProperty(m, "InlineValueRequest", {
    enumerable: !0,
    get: function () {
      return g_.InlineValueRequest;
    }
  });
  Object.defineProperty(m, "InlineValueRefreshRequest", {
    enumerable: !0,
    get: function () {
      return g_.InlineValueRefreshRequest;
    }
  });
  var Ol = Ag();
  Object.defineProperty(m, "InlayHintRequest", {
    enumerable: !0,
    get: function () {
      return Ol.InlayHintRequest;
    }
  });
  Object.defineProperty(m, "InlayHintResolveRequest", {
    enumerable: !0,
    get: function () {
      return Ol.InlayHintResolveRequest;
    }
  });
  Object.defineProperty(m, "InlayHintRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Ol.InlayHintRefreshRequest;
    }
  });
  var ms = Kg();
  Object.defineProperty(m, "DiagnosticServerCancellationData", {
    enumerable: !0,
    get: function () {
      return ms.DiagnosticServerCancellationData;
    }
  });
  Object.defineProperty(m, "DocumentDiagnosticReportKind", {
    enumerable: !0,
    get: function () {
      return ms.DocumentDiagnosticReportKind;
    }
  });
  Object.defineProperty(m, "DocumentDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return ms.DocumentDiagnosticRequest;
    }
  });
  Object.defineProperty(m, "WorkspaceDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return ms.WorkspaceDiagnosticRequest;
    }
  });
  Object.defineProperty(m, "DiagnosticRefreshRequest", {
    enumerable: !0,
    get: function () {
      return ms.DiagnosticRefreshRequest;
    }
  });
  var Cn = Yg();
  Object.defineProperty(m, "NotebookCellKind", {
    enumerable: !0,
    get: function () {
      return Cn.NotebookCellKind;
    }
  });
  Object.defineProperty(m, "ExecutionSummary", {
    enumerable: !0,
    get: function () {
      return Cn.ExecutionSummary;
    }
  });
  Object.defineProperty(m, "NotebookCell", {
    enumerable: !0,
    get: function () {
      return Cn.NotebookCell;
    }
  });
  Object.defineProperty(m, "NotebookDocument", {
    enumerable: !0,
    get: function () {
      return Cn.NotebookDocument;
    }
  });
  Object.defineProperty(m, "NotebookDocumentSyncRegistrationType", {
    enumerable: !0,
    get: function () {
      return Cn.NotebookDocumentSyncRegistrationType;
    }
  });
  Object.defineProperty(m, "DidOpenNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Cn.DidOpenNotebookDocumentNotification;
    }
  });
  Object.defineProperty(m, "NotebookCellArrayChange", {
    enumerable: !0,
    get: function () {
      return Cn.NotebookCellArrayChange;
    }
  });
  Object.defineProperty(m, "DidChangeNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Cn.DidChangeNotebookDocumentNotification;
    }
  });
  Object.defineProperty(m, "DidSaveNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Cn.DidSaveNotebookDocumentNotification;
    }
  });
  Object.defineProperty(m, "DidCloseNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return Cn.DidCloseNotebookDocumentNotification;
    }
  });
  var mw = em();
  Object.defineProperty(m, "InlineCompletionRequest", {
    enumerable: !0,
    get: function () {
      return mw.InlineCompletionRequest;
    }
  });
  var m_ = rm();
  Object.defineProperty(m, "TextDocumentContentRequest", {
    enumerable: !0,
    get: function () {
      return m_.TextDocumentContentRequest;
    }
  });
  Object.defineProperty(m, "TextDocumentContentRefreshRequest", {
    enumerable: !0,
    get: function () {
      return m_.TextDocumentContentRefreshRequest;
    }
  });
  var yl;
  (function (n) {
    function e(t) {
      let r = t;
      return lt.string(r) || lt.string(r.language) || lt.string(r.scheme) || Dl.is(r.pattern);
    }
    n.is = e;
  })(yl || (m.TextDocumentFilter = yl = {}));
  var vl;
  (function (n) {
    function e(t) {
      let r = t;
      return lt.objectLiteral(r) && (lt.string(r.notebookType) || lt.string(r.scheme) || lt.string(r.pattern));
    }
    n.is = e;
  })(vl || (m.NotebookDocumentFilter = vl = {}));
  var bl;
  (function (n) {
    function e(t) {
      let r = t;
      return lt.objectLiteral(r) && (lt.string(r.notebook) || vl.is(r.notebook)) && (r.language === void 0 || lt.string(r.language));
    }
    n.is = e;
  })(bl || (m.NotebookCellTextDocumentFilter = bl = {}));
  var Cl;
  (function (n) {
    function e(t) {
      if (!Array.isArray(t)) return !1;
      for (let r of t) if (!lt.string(r) && !yl.is(r) && !bl.is(r)) return !1;
      return !0;
    }
    n.is = e;
  })(Cl || (m.DocumentSelector = Cl = {}));
  var sm;
  (function (n) {
    n.method = "client/registerCapability", n.messageDirection = x.MessageDirection.serverToClient, n.type = new x.ProtocolRequestType(n.method);
  })(sm || (m.RegistrationRequest = sm = {}));
  var om;
  (function (n) {
    n.method = "client/unregisterCapability", n.messageDirection = x.MessageDirection.serverToClient, n.type = new x.ProtocolRequestType(n.method);
  })(om || (m.UnregistrationRequest = om = {}));
  var am;
  (function (n) {
    n.Create = "create", n.Rename = "rename", n.Delete = "delete";
  })(am || (m.ResourceOperationKind = am = {}));
  var cm;
  (function (n) {
    n.Abort = "abort", n.Transactional = "transactional", n.TextOnlyTransactional = "textOnlyTransactional", n.Undo = "undo";
  })(cm || (m.FailureHandlingKind = cm = {}));
  var um;
  (function (n) {
    n.ES2020 = "ES2020";
  })(um || (m.RegularExpressionEngineKind = um = {}));
  var lm;
  (function (n) {
    n.UTF8 = "utf-8", n.UTF16 = "utf-16", n.UTF32 = "utf-32";
  })(lm || (m.PositionEncodingKind = lm = {}));
  var dm;
  (function (n) {
    function e(t) {
      let r = t;
      return r && lt.string(r.id) && r.id.length > 0;
    }
    n.hasId = e;
  })(dm || (m.StaticRegistrationOptions = dm = {}));
  var fm;
  (function (n) {
    function e(t) {
      let r = t;
      return r && (r.documentSelector === null || Cl.is(r.documentSelector));
    }
    n.is = e;
  })(fm || (m.TextDocumentRegistrationOptions = fm = {}));
  var hm;
  (function (n) {
    function e(r) {
      let i = r;
      return lt.objectLiteral(i) && (i.workDoneProgress === void 0 || lt.boolean(i.workDoneProgress));
    }
    n.is = e;
    function t(r) {
      let i = r;
      return i && lt.boolean(i.workDoneProgress);
    }
    n.hasWorkDoneProgress = t;
  })(hm || (m.WorkDoneProgressOptions = hm = {}));
  var pm;
  (function (n) {
    n.method = "initialize", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method);
  })(pm || (m.InitializeRequest = pm = {}));
  var gm;
  (function (n) {
    n.unknownProtocolVersion = 1;
  })(gm || (m.InitializeErrorCodes = gm = {}));
  var mm;
  (function (n) {
    n.method = "initialized", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolNotificationType(n.method);
  })(mm || (m.InitializedNotification = mm = {}));
  var _m;
  (function (n) {
    n.method = "shutdown", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType0(n.method);
  })(_m || (m.ShutdownRequest = _m = {}));
  var ym;
  (function (n) {
    n.method = "exit", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolNotificationType0(n.method);
  })(ym || (m.ExitNotification = ym = {}));
  var vm;
  (function (n) {
    n.method = "workspace/didChangeConfiguration", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolNotificationType(n.method), n.capabilities = x.CM.create("workspace.didChangeConfiguration", void 0);
  })(vm || (m.DidChangeConfigurationNotification = vm = {}));
  var bm;
  (function (n) {
    n.Error = 1, n.Warning = 2, n.Info = 3, n.Log = 4, n.Debug = 5;
  })(bm || (m.MessageType = bm = {}));
  var Cm;
  (function (n) {
    n.method = "window/showMessage", n.messageDirection = x.MessageDirection.serverToClient, n.type = new x.ProtocolNotificationType(n.method), n.capabilities = x.CM.create("window.showMessage", void 0);
  })(Cm || (m.ShowMessageNotification = Cm = {}));
  var wm;
  (function (n) {
    n.method = "window/showMessageRequest", n.messageDirection = x.MessageDirection.serverToClient, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("window.showMessage", void 0);
  })(wm || (m.ShowMessageRequest = wm = {}));
  var Dm;
  (function (n) {
    n.method = "window/logMessage", n.messageDirection = x.MessageDirection.serverToClient, n.type = new x.ProtocolNotificationType(n.method);
  })(Dm || (m.LogMessageNotification = Dm = {}));
  var Sm;
  (function (n) {
    n.method = "telemetry/event", n.messageDirection = x.MessageDirection.serverToClient, n.type = new x.ProtocolNotificationType(n.method);
  })(Sm || (m.TelemetryEventNotification = Sm = {}));
  var Pm;
  (function (n) {
    n.None = 0, n.Full = 1, n.Incremental = 2;
  })(Pm || (m.TextDocumentSyncKind = Pm = {}));
  var Rm;
  (function (n) {
    n.method = "textDocument/didOpen", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolNotificationType(n.method), n.capabilities = x.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(Rm || (m.DidOpenTextDocumentNotification = Rm = {}));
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
  })(Tm || (m.TextDocumentContentChangeEvent = Tm = {}));
  var Om;
  (function (n) {
    n.method = "textDocument/didChange", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolNotificationType(n.method), n.capabilities = x.CM.create("textDocument.synchronization", "textDocumentSync");
  })(Om || (m.DidChangeTextDocumentNotification = Om = {}));
  var Em;
  (function (n) {
    n.method = "textDocument/didClose", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolNotificationType(n.method), n.capabilities = x.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(Em || (m.DidCloseTextDocumentNotification = Em = {}));
  var qm;
  (function (n) {
    n.method = "textDocument/didSave", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolNotificationType(n.method), n.capabilities = x.CM.create("textDocument.synchronization.didSave", "textDocumentSync.save");
  })(qm || (m.DidSaveTextDocumentNotification = qm = {}));
  var xm;
  (function (n) {
    n.Manual = 1, n.AfterDelay = 2, n.FocusOut = 3;
  })(xm || (m.TextDocumentSaveReason = xm = {}));
  var Mm;
  (function (n) {
    n.method = "textDocument/willSave", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolNotificationType(n.method), n.capabilities = x.CM.create("textDocument.synchronization.willSave", "textDocumentSync.willSave");
  })(Mm || (m.WillSaveTextDocumentNotification = Mm = {}));
  var Im;
  (function (n) {
    n.method = "textDocument/willSaveWaitUntil", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.synchronization.willSaveWaitUntil", "textDocumentSync.willSaveWaitUntil");
  })(Im || (m.WillSaveTextDocumentWaitUntilRequest = Im = {}));
  var Nm;
  (function (n) {
    n.method = "workspace/didChangeWatchedFiles", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolNotificationType(n.method), n.capabilities = x.CM.create("workspace.didChangeWatchedFiles", void 0);
  })(Nm || (m.DidChangeWatchedFilesNotification = Nm = {}));
  var jm;
  (function (n) {
    n.Created = 1, n.Changed = 2, n.Deleted = 3;
  })(jm || (m.FileChangeType = jm = {}));
  var wl;
  (function (n) {
    function e(t) {
      let r = t;
      return lt.objectLiteral(r) && (im.URI.is(r.baseUri) || im.WorkspaceFolder.is(r.baseUri)) && lt.string(r.pattern);
    }
    n.is = e;
  })(wl || (m.RelativePattern = wl = {}));
  var Dl;
  (function (n) {
    function e(t) {
      let r = t;
      return lt.string(r) || wl.is(r);
    }
    n.is = e;
  })(Dl || (m.GlobPattern = Dl = {}));
  var Fm;
  (function (n) {
    n.Create = 1, n.Change = 2, n.Delete = 4;
  })(Fm || (m.WatchKind = Fm = {}));
  var Lm;
  (function (n) {
    n.method = "textDocument/publishDiagnostics", n.messageDirection = x.MessageDirection.serverToClient, n.type = new x.ProtocolNotificationType(n.method), n.capabilities = x.CM.create("textDocument.publishDiagnostics", void 0);
  })(Lm || (m.PublishDiagnosticsNotification = Lm = {}));
  var Am;
  (function (n) {
    n.Invoked = 1, n.TriggerCharacter = 2, n.TriggerForIncompleteCompletions = 3;
  })(Am || (m.CompletionTriggerKind = Am = {}));
  var km;
  (function (n) {
    n.method = "textDocument/completion", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.completion", "completionProvider");
  })(km || (m.CompletionRequest = km = {}));
  var $m;
  (function (n) {
    n.method = "completionItem/resolve", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.completion.completionItem.resolveSupport", "completionProvider.resolveProvider");
  })($m || (m.CompletionResolveRequest = $m = {}));
  var Hm;
  (function (n) {
    n.method = "textDocument/hover", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.hover", "hoverProvider");
  })(Hm || (m.HoverRequest = Hm = {}));
  var Um;
  (function (n) {
    n.Invoked = 1, n.TriggerCharacter = 2, n.ContentChange = 3;
  })(Um || (m.SignatureHelpTriggerKind = Um = {}));
  var Wm;
  (function (n) {
    n.method = "textDocument/signatureHelp", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.signatureHelp", "signatureHelpProvider");
  })(Wm || (m.SignatureHelpRequest = Wm = {}));
  var zm;
  (function (n) {
    n.method = "textDocument/definition", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.definition", "definitionProvider");
  })(zm || (m.DefinitionRequest = zm = {}));
  var Km;
  (function (n) {
    n.method = "textDocument/references", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.references", "referencesProvider");
  })(Km || (m.ReferencesRequest = Km = {}));
  var Bm;
  (function (n) {
    n.method = "textDocument/documentHighlight", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.documentHighlight", "documentHighlightProvider");
  })(Bm || (m.DocumentHighlightRequest = Bm = {}));
  var Vm;
  (function (n) {
    n.method = "textDocument/documentSymbol", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.documentSymbol", "documentSymbolProvider");
  })(Vm || (m.DocumentSymbolRequest = Vm = {}));
  var Gm;
  (function (n) {
    n.method = "textDocument/codeAction", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.codeAction", "codeActionProvider");
  })(Gm || (m.CodeActionRequest = Gm = {}));
  var Xm;
  (function (n) {
    n.method = "codeAction/resolve", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.codeAction.resolveSupport", "codeActionProvider.resolveProvider");
  })(Xm || (m.CodeActionResolveRequest = Xm = {}));
  var Jm;
  (function (n) {
    n.method = "workspace/symbol", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("workspace.symbol", "workspaceSymbolProvider");
  })(Jm || (m.WorkspaceSymbolRequest = Jm = {}));
  var Qm;
  (function (n) {
    n.method = "workspaceSymbol/resolve", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("workspace.symbol.resolveSupport", "workspaceSymbolProvider.resolveProvider");
  })(Qm || (m.WorkspaceSymbolResolveRequest = Qm = {}));
  var Ym;
  (function (n) {
    n.method = "textDocument/codeLens", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.codeLens", "codeLensProvider");
  })(Ym || (m.CodeLensRequest = Ym = {}));
  var Zm;
  (function (n) {
    n.method = "codeLens/resolve", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.codeLens.resolveSupport", "codeLensProvider.resolveProvider");
  })(Zm || (m.CodeLensResolveRequest = Zm = {}));
  var e_;
  (function (n) {
    n.method = "workspace/codeLens/refresh", n.messageDirection = x.MessageDirection.serverToClient, n.type = new x.ProtocolRequestType0(n.method), n.capabilities = x.CM.create("workspace.codeLens", void 0);
  })(e_ || (m.CodeLensRefreshRequest = e_ = {}));
  var t_;
  (function (n) {
    n.method = "textDocument/documentLink", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.documentLink", "documentLinkProvider");
  })(t_ || (m.DocumentLinkRequest = t_ = {}));
  var n_;
  (function (n) {
    n.method = "documentLink/resolve", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.documentLink", "documentLinkProvider.resolveProvider");
  })(n_ || (m.DocumentLinkResolveRequest = n_ = {}));
  var r_;
  (function (n) {
    n.method = "textDocument/formatting", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.formatting", "documentFormattingProvider");
  })(r_ || (m.DocumentFormattingRequest = r_ = {}));
  var i_;
  (function (n) {
    n.method = "textDocument/rangeFormatting", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.rangeFormatting", "documentRangeFormattingProvider");
  })(i_ || (m.DocumentRangeFormattingRequest = i_ = {}));
  var s_;
  (function (n) {
    n.method = "textDocument/rangesFormatting", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.rangeFormatting.rangesSupport", "documentRangeFormattingProvider.rangesSupport");
  })(s_ || (m.DocumentRangesFormattingRequest = s_ = {}));
  var o_;
  (function (n) {
    n.method = "textDocument/onTypeFormatting", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.onTypeFormatting", "documentOnTypeFormattingProvider");
  })(o_ || (m.DocumentOnTypeFormattingRequest = o_ = {}));
  var a_;
  (function (n) {
    n.Identifier = 1;
  })(a_ || (m.PrepareSupportDefaultBehavior = a_ = {}));
  var c_;
  (function (n) {
    n.method = "textDocument/rename", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.rename", "renameProvider");
  })(c_ || (m.RenameRequest = c_ = {}));
  var u_;
  (function (n) {
    n.method = "textDocument/prepareRename", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("textDocument.rename.prepareSupport", "renameProvider.prepareProvider");
  })(u_ || (m.PrepareRenameRequest = u_ = {}));
  var l_;
  (function (n) {
    n.method = "workspace/executeCommand", n.messageDirection = x.MessageDirection.clientToServer, n.type = new x.ProtocolRequestType(n.method), n.capabilities = x.CM.create("workspace.executeCommand", "executeCommandProvider");
  })(l_ || (m.ExecuteCommandRequest = l_ = {}));
  var d_;
  (function (n) {
    n.method = "workspace/applyEdit", n.messageDirection = x.MessageDirection.serverToClient, n.type = new x.ProtocolRequestType("workspace/applyEdit"), n.capabilities = x.CM.create("workspace.applyEdit", void 0);
  })(d_ || (m.ApplyWorkspaceEditRequest = d_ = {}));
});
var v_ = T(El => {
  "use strict";

  Object.defineProperty(El, "__esModule", {
    value: !0
  });
  El.createProtocolConnection = _w;
  var y_ = Gn();
  function _w(n, e, t, r) {
    return y_.ConnectionStrategy.is(r) && (r = {
      connectionStrategy: r
    }), (0, y_.createMessageConnection)(n, e, t, r);
  }
});
var oe = T(Ft => {
  "use strict";

  var yw = Ft && Ft.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    Fo = Ft && Ft.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && yw(e, n, t);
    };
  Object.defineProperty(Ft, "__esModule", {
    value: !0
  });
  Ft.LSPErrorCodes = Ft.createProtocolConnection = void 0;
  Fo(Gn(), Ft);
  Fo((Po(), Yi(So)), Ft);
  Fo(Fe(), Ft);
  Fo(__(), Ft);
  var vw = v_();
  Object.defineProperty(Ft, "createProtocolConnection", {
    enumerable: !0,
    get: function () {
      return vw.createProtocolConnection;
    }
  });
  var b_;
  (function (n) {
    n.lspReservedErrorRangeStart = -32899, n.RequestFailed = -32803, n.ServerCancelled = -32802, n.ContentModified = -32801, n.RequestCancelled = -32800, n.lspReservedErrorRangeEnd = -32800;
  })(b_ || (Ft.LSPErrorCodes = b_ = {}));
});