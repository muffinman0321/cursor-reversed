var uy = E(m => {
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
  var M = Le(),
    Jg = (Do(), Qi(wo)),
    ht = cw(So()),
    uw = Rp();
  Object.defineProperty(m, "ImplementationRequest", {
    enumerable: !0,
    get: function () {
      return uw.ImplementationRequest;
    }
  });
  var lw = Op();
  Object.defineProperty(m, "TypeDefinitionRequest", {
    enumerable: !0,
    get: function () {
      return lw.TypeDefinitionRequest;
    }
  });
  var iy = qp();
  Object.defineProperty(m, "WorkspaceFoldersRequest", {
    enumerable: !0,
    get: function () {
      return iy.WorkspaceFoldersRequest;
    }
  });
  Object.defineProperty(m, "DidChangeWorkspaceFoldersNotification", {
    enumerable: !0,
    get: function () {
      return iy.DidChangeWorkspaceFoldersNotification;
    }
  });
  var dw = Ip();
  Object.defineProperty(m, "ConfigurationRequest", {
    enumerable: !0,
    get: function () {
      return dw.ConfigurationRequest;
    }
  });
  var sy = Fp();
  Object.defineProperty(m, "DocumentColorRequest", {
    enumerable: !0,
    get: function () {
      return sy.DocumentColorRequest;
    }
  });
  Object.defineProperty(m, "ColorPresentationRequest", {
    enumerable: !0,
    get: function () {
      return sy.ColorPresentationRequest;
    }
  });
  var oy = kp();
  Object.defineProperty(m, "FoldingRangeRequest", {
    enumerable: !0,
    get: function () {
      return oy.FoldingRangeRequest;
    }
  });
  Object.defineProperty(m, "FoldingRangeRefreshRequest", {
    enumerable: !0,
    get: function () {
      return oy.FoldingRangeRefreshRequest;
    }
  });
  var fw = Hp();
  Object.defineProperty(m, "DeclarationRequest", {
    enumerable: !0,
    get: function () {
      return fw.DeclarationRequest;
    }
  });
  var hw = Wp();
  Object.defineProperty(m, "SelectionRangeRequest", {
    enumerable: !0,
    get: function () {
      return hw.SelectionRangeRequest;
    }
  });
  var vl = Vp();
  Object.defineProperty(m, "WorkDoneProgress", {
    enumerable: !0,
    get: function () {
      return vl.WorkDoneProgress;
    }
  });
  Object.defineProperty(m, "WorkDoneProgressCreateRequest", {
    enumerable: !0,
    get: function () {
      return vl.WorkDoneProgressCreateRequest;
    }
  });
  Object.defineProperty(m, "WorkDoneProgressCancelNotification", {
    enumerable: !0,
    get: function () {
      return vl.WorkDoneProgressCancelNotification;
    }
  });
  var bl = Qp();
  Object.defineProperty(m, "CallHierarchyIncomingCallsRequest", {
    enumerable: !0,
    get: function () {
      return bl.CallHierarchyIncomingCallsRequest;
    }
  });
  Object.defineProperty(m, "CallHierarchyOutgoingCallsRequest", {
    enumerable: !0,
    get: function () {
      return bl.CallHierarchyOutgoingCallsRequest;
    }
  });
  Object.defineProperty(m, "CallHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return bl.CallHierarchyPrepareRequest;
    }
  });
  var Ii = rg();
  Object.defineProperty(m, "TokenFormat", {
    enumerable: !0,
    get: function () {
      return Ii.TokenFormat;
    }
  });
  Object.defineProperty(m, "SemanticTokensRequest", {
    enumerable: !0,
    get: function () {
      return Ii.SemanticTokensRequest;
    }
  });
  Object.defineProperty(m, "SemanticTokensDeltaRequest", {
    enumerable: !0,
    get: function () {
      return Ii.SemanticTokensDeltaRequest;
    }
  });
  Object.defineProperty(m, "SemanticTokensRangeRequest", {
    enumerable: !0,
    get: function () {
      return Ii.SemanticTokensRangeRequest;
    }
  });
  Object.defineProperty(m, "SemanticTokensRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Ii.SemanticTokensRefreshRequest;
    }
  });
  Object.defineProperty(m, "SemanticTokensRegistrationType", {
    enumerable: !0,
    get: function () {
      return Ii.SemanticTokensRegistrationType;
    }
  });
  var pw = sg();
  Object.defineProperty(m, "ShowDocumentRequest", {
    enumerable: !0,
    get: function () {
      return pw.ShowDocumentRequest;
    }
  });
  var gw = ag();
  Object.defineProperty(m, "LinkedEditingRangeRequest", {
    enumerable: !0,
    get: function () {
      return gw.LinkedEditingRangeRequest;
    }
  });
  var Vr = gg();
  Object.defineProperty(m, "FileOperationPatternKind", {
    enumerable: !0,
    get: function () {
      return Vr.FileOperationPatternKind;
    }
  });
  Object.defineProperty(m, "DidCreateFilesNotification", {
    enumerable: !0,
    get: function () {
      return Vr.DidCreateFilesNotification;
    }
  });
  Object.defineProperty(m, "WillCreateFilesRequest", {
    enumerable: !0,
    get: function () {
      return Vr.WillCreateFilesRequest;
    }
  });
  Object.defineProperty(m, "DidRenameFilesNotification", {
    enumerable: !0,
    get: function () {
      return Vr.DidRenameFilesNotification;
    }
  });
  Object.defineProperty(m, "WillRenameFilesRequest", {
    enumerable: !0,
    get: function () {
      return Vr.WillRenameFilesRequest;
    }
  });
  Object.defineProperty(m, "DidDeleteFilesNotification", {
    enumerable: !0,
    get: function () {
      return Vr.DidDeleteFilesNotification;
    }
  });
  Object.defineProperty(m, "WillDeleteFilesRequest", {
    enumerable: !0,
    get: function () {
      return Vr.WillDeleteFilesRequest;
    }
  });
  var Cl = vg();
  Object.defineProperty(m, "UniquenessLevel", {
    enumerable: !0,
    get: function () {
      return Cl.UniquenessLevel;
    }
  });
  Object.defineProperty(m, "MonikerKind", {
    enumerable: !0,
    get: function () {
      return Cl.MonikerKind;
    }
  });
  Object.defineProperty(m, "MonikerRequest", {
    enumerable: !0,
    get: function () {
      return Cl.MonikerRequest;
    }
  });
  var wl = Dg();
  Object.defineProperty(m, "TypeHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return wl.TypeHierarchyPrepareRequest;
    }
  });
  Object.defineProperty(m, "TypeHierarchySubtypesRequest", {
    enumerable: !0,
    get: function () {
      return wl.TypeHierarchySubtypesRequest;
    }
  });
  Object.defineProperty(m, "TypeHierarchySupertypesRequest", {
    enumerable: !0,
    get: function () {
      return wl.TypeHierarchySupertypesRequest;
    }
  });
  var ay = Rg();
  Object.defineProperty(m, "InlineValueRequest", {
    enumerable: !0,
    get: function () {
      return ay.InlineValueRequest;
    }
  });
  Object.defineProperty(m, "InlineValueRefreshRequest", {
    enumerable: !0,
    get: function () {
      return ay.InlineValueRefreshRequest;
    }
  });
  var Dl = xg();
  Object.defineProperty(m, "InlayHintRequest", {
    enumerable: !0,
    get: function () {
      return Dl.InlayHintRequest;
    }
  });
  Object.defineProperty(m, "InlayHintResolveRequest", {
    enumerable: !0,
    get: function () {
      return Dl.InlayHintResolveRequest;
    }
  });
  Object.defineProperty(m, "InlayHintRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Dl.InlayHintRefreshRequest;
    }
  });
  var gs = Lg();
  Object.defineProperty(m, "DiagnosticServerCancellationData", {
    enumerable: !0,
    get: function () {
      return gs.DiagnosticServerCancellationData;
    }
  });
  Object.defineProperty(m, "DocumentDiagnosticReportKind", {
    enumerable: !0,
    get: function () {
      return gs.DocumentDiagnosticReportKind;
    }
  });
  Object.defineProperty(m, "DocumentDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return gs.DocumentDiagnosticRequest;
    }
  });
  Object.defineProperty(m, "WorkspaceDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return gs.WorkspaceDiagnosticRequest;
    }
  });
  Object.defineProperty(m, "DiagnosticRefreshRequest", {
    enumerable: !0,
    get: function () {
      return gs.DiagnosticRefreshRequest;
    }
  });
  var wn = zg();
  Object.defineProperty(m, "NotebookCellKind", {
    enumerable: !0,
    get: function () {
      return wn.NotebookCellKind;
    }
  });
  Object.defineProperty(m, "ExecutionSummary", {
    enumerable: !0,
    get: function () {
      return wn.ExecutionSummary;
    }
  });
  Object.defineProperty(m, "NotebookCell", {
    enumerable: !0,
    get: function () {
      return wn.NotebookCell;
    }
  });
  Object.defineProperty(m, "NotebookDocument", {
    enumerable: !0,
    get: function () {
      return wn.NotebookDocument;
    }
  });
  Object.defineProperty(m, "NotebookDocumentSyncRegistrationType", {
    enumerable: !0,
    get: function () {
      return wn.NotebookDocumentSyncRegistrationType;
    }
  });
  Object.defineProperty(m, "DidOpenNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return wn.DidOpenNotebookDocumentNotification;
    }
  });
  Object.defineProperty(m, "NotebookCellArrayChange", {
    enumerable: !0,
    get: function () {
      return wn.NotebookCellArrayChange;
    }
  });
  Object.defineProperty(m, "DidChangeNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return wn.DidChangeNotebookDocumentNotification;
    }
  });
  Object.defineProperty(m, "DidSaveNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return wn.DidSaveNotebookDocumentNotification;
    }
  });
  Object.defineProperty(m, "DidCloseNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return wn.DidCloseNotebookDocumentNotification;
    }
  });
  var mw = Bg();
  Object.defineProperty(m, "InlineCompletionRequest", {
    enumerable: !0,
    get: function () {
      return mw.InlineCompletionRequest;
    }
  });
  var cy = Xg();
  Object.defineProperty(m, "TextDocumentContentRequest", {
    enumerable: !0,
    get: function () {
      return cy.TextDocumentContentRequest;
    }
  });
  Object.defineProperty(m, "TextDocumentContentRefreshRequest", {
    enumerable: !0,
    get: function () {
      return cy.TextDocumentContentRefreshRequest;
    }
  });
  var hl;
  (function (n) {
    function e(t) {
      let r = t;
      return ht.string(r) || ht.string(r.language) || ht.string(r.scheme) || _l.is(r.pattern);
    }
    n.is = e;
  })(hl || (m.TextDocumentFilter = hl = {}));
  var pl;
  (function (n) {
    function e(t) {
      let r = t;
      return ht.objectLiteral(r) && (ht.string(r.notebookType) || ht.string(r.scheme) || ht.string(r.pattern));
    }
    n.is = e;
  })(pl || (m.NotebookDocumentFilter = pl = {}));
  var gl;
  (function (n) {
    function e(t) {
      let r = t;
      return ht.objectLiteral(r) && (ht.string(r.notebook) || pl.is(r.notebook)) && (r.language === void 0 || ht.string(r.language));
    }
    n.is = e;
  })(gl || (m.NotebookCellTextDocumentFilter = gl = {}));
  var ml;
  (function (n) {
    function e(t) {
      if (!Array.isArray(t)) return !1;
      for (let r of t) if (!ht.string(r) && !hl.is(r) && !gl.is(r)) return !1;
      return !0;
    }
    n.is = e;
  })(ml || (m.DocumentSelector = ml = {}));
  var Qg;
  (function (n) {
    n.method = "client/registerCapability", n.messageDirection = M.MessageDirection.serverToClient, n.type = new M.ProtocolRequestType(n.method);
  })(Qg || (m.RegistrationRequest = Qg = {}));
  var Yg;
  (function (n) {
    n.method = "client/unregisterCapability", n.messageDirection = M.MessageDirection.serverToClient, n.type = new M.ProtocolRequestType(n.method);
  })(Yg || (m.UnregistrationRequest = Yg = {}));
  var Zg;
  (function (n) {
    n.Create = "create", n.Rename = "rename", n.Delete = "delete";
  })(Zg || (m.ResourceOperationKind = Zg = {}));
  var em;
  (function (n) {
    n.Abort = "abort", n.Transactional = "transactional", n.TextOnlyTransactional = "textOnlyTransactional", n.Undo = "undo";
  })(em || (m.FailureHandlingKind = em = {}));
  var tm;
  (function (n) {
    n.ES2020 = "ES2020";
  })(tm || (m.RegularExpressionEngineKind = tm = {}));
  var nm;
  (function (n) {
    n.UTF8 = "utf-8", n.UTF16 = "utf-16", n.UTF32 = "utf-32";
  })(nm || (m.PositionEncodingKind = nm = {}));
  var rm;
  (function (n) {
    function e(t) {
      let r = t;
      return r && ht.string(r.id) && r.id.length > 0;
    }
    n.hasId = e;
  })(rm || (m.StaticRegistrationOptions = rm = {}));
  var im;
  (function (n) {
    function e(t) {
      let r = t;
      return r && (r.documentSelector === null || ml.is(r.documentSelector));
    }
    n.is = e;
  })(im || (m.TextDocumentRegistrationOptions = im = {}));
  var sm;
  (function (n) {
    function e(r) {
      let i = r;
      return ht.objectLiteral(i) && (i.workDoneProgress === void 0 || ht.boolean(i.workDoneProgress));
    }
    n.is = e;
    function t(r) {
      let i = r;
      return i && ht.boolean(i.workDoneProgress);
    }
    n.hasWorkDoneProgress = t;
  })(sm || (m.WorkDoneProgressOptions = sm = {}));
  var om;
  (function (n) {
    n.method = "initialize", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method);
  })(om || (m.InitializeRequest = om = {}));
  var am;
  (function (n) {
    n.unknownProtocolVersion = 1;
  })(am || (m.InitializeErrorCodes = am = {}));
  var cm;
  (function (n) {
    n.method = "initialized", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolNotificationType(n.method);
  })(cm || (m.InitializedNotification = cm = {}));
  var um;
  (function (n) {
    n.method = "shutdown", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType0(n.method);
  })(um || (m.ShutdownRequest = um = {}));
  var lm;
  (function (n) {
    n.method = "exit", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolNotificationType0(n.method);
  })(lm || (m.ExitNotification = lm = {}));
  var dm;
  (function (n) {
    n.method = "workspace/didChangeConfiguration", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolNotificationType(n.method), n.capabilities = M.CM.create("workspace.didChangeConfiguration", void 0);
  })(dm || (m.DidChangeConfigurationNotification = dm = {}));
  var fm;
  (function (n) {
    n.Error = 1, n.Warning = 2, n.Info = 3, n.Log = 4, n.Debug = 5;
  })(fm || (m.MessageType = fm = {}));
  var hm;
  (function (n) {
    n.method = "window/showMessage", n.messageDirection = M.MessageDirection.serverToClient, n.type = new M.ProtocolNotificationType(n.method), n.capabilities = M.CM.create("window.showMessage", void 0);
  })(hm || (m.ShowMessageNotification = hm = {}));
  var pm;
  (function (n) {
    n.method = "window/showMessageRequest", n.messageDirection = M.MessageDirection.serverToClient, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("window.showMessage", void 0);
  })(pm || (m.ShowMessageRequest = pm = {}));
  var gm;
  (function (n) {
    n.method = "window/logMessage", n.messageDirection = M.MessageDirection.serverToClient, n.type = new M.ProtocolNotificationType(n.method);
  })(gm || (m.LogMessageNotification = gm = {}));
  var mm;
  (function (n) {
    n.method = "telemetry/event", n.messageDirection = M.MessageDirection.serverToClient, n.type = new M.ProtocolNotificationType(n.method);
  })(mm || (m.TelemetryEventNotification = mm = {}));
  var ym;
  (function (n) {
    n.None = 0, n.Full = 1, n.Incremental = 2;
  })(ym || (m.TextDocumentSyncKind = ym = {}));
  var _m;
  (function (n) {
    n.method = "textDocument/didOpen", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolNotificationType(n.method), n.capabilities = M.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(_m || (m.DidOpenTextDocumentNotification = _m = {}));
  var vm;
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
  })(vm || (m.TextDocumentContentChangeEvent = vm = {}));
  var bm;
  (function (n) {
    n.method = "textDocument/didChange", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolNotificationType(n.method), n.capabilities = M.CM.create("textDocument.synchronization", "textDocumentSync");
  })(bm || (m.DidChangeTextDocumentNotification = bm = {}));
  var Cm;
  (function (n) {
    n.method = "textDocument/didClose", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolNotificationType(n.method), n.capabilities = M.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
  })(Cm || (m.DidCloseTextDocumentNotification = Cm = {}));
  var wm;
  (function (n) {
    n.method = "textDocument/didSave", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolNotificationType(n.method), n.capabilities = M.CM.create("textDocument.synchronization.didSave", "textDocumentSync.save");
  })(wm || (m.DidSaveTextDocumentNotification = wm = {}));
  var Dm;
  (function (n) {
    n.Manual = 1, n.AfterDelay = 2, n.FocusOut = 3;
  })(Dm || (m.TextDocumentSaveReason = Dm = {}));
  var Sm;
  (function (n) {
    n.method = "textDocument/willSave", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolNotificationType(n.method), n.capabilities = M.CM.create("textDocument.synchronization.willSave", "textDocumentSync.willSave");
  })(Sm || (m.WillSaveTextDocumentNotification = Sm = {}));
  var Pm;
  (function (n) {
    n.method = "textDocument/willSaveWaitUntil", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.synchronization.willSaveWaitUntil", "textDocumentSync.willSaveWaitUntil");
  })(Pm || (m.WillSaveTextDocumentWaitUntilRequest = Pm = {}));
  var Rm;
  (function (n) {
    n.method = "workspace/didChangeWatchedFiles", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolNotificationType(n.method), n.capabilities = M.CM.create("workspace.didChangeWatchedFiles", void 0);
  })(Rm || (m.DidChangeWatchedFilesNotification = Rm = {}));
  var Tm;
  (function (n) {
    n.Created = 1, n.Changed = 2, n.Deleted = 3;
  })(Tm || (m.FileChangeType = Tm = {}));
  var yl;
  (function (n) {
    function e(t) {
      let r = t;
      return ht.objectLiteral(r) && (Jg.URI.is(r.baseUri) || Jg.WorkspaceFolder.is(r.baseUri)) && ht.string(r.pattern);
    }
    n.is = e;
  })(yl || (m.RelativePattern = yl = {}));
  var _l;
  (function (n) {
    function e(t) {
      let r = t;
      return ht.string(r) || yl.is(r);
    }
    n.is = e;
  })(_l || (m.GlobPattern = _l = {}));
  var Om;
  (function (n) {
    n.Create = 1, n.Change = 2, n.Delete = 4;
  })(Om || (m.WatchKind = Om = {}));
  var Em;
  (function (n) {
    n.method = "textDocument/publishDiagnostics", n.messageDirection = M.MessageDirection.serverToClient, n.type = new M.ProtocolNotificationType(n.method), n.capabilities = M.CM.create("textDocument.publishDiagnostics", void 0);
  })(Em || (m.PublishDiagnosticsNotification = Em = {}));
  var xm;
  (function (n) {
    n.Invoked = 1, n.TriggerCharacter = 2, n.TriggerForIncompleteCompletions = 3;
  })(xm || (m.CompletionTriggerKind = xm = {}));
  var qm;
  (function (n) {
    n.method = "textDocument/completion", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.completion", "completionProvider");
  })(qm || (m.CompletionRequest = qm = {}));
  var Mm;
  (function (n) {
    n.method = "completionItem/resolve", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.completion.completionItem.resolveSupport", "completionProvider.resolveProvider");
  })(Mm || (m.CompletionResolveRequest = Mm = {}));
  var Im;
  (function (n) {
    n.method = "textDocument/hover", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.hover", "hoverProvider");
  })(Im || (m.HoverRequest = Im = {}));
  var Nm;
  (function (n) {
    n.Invoked = 1, n.TriggerCharacter = 2, n.ContentChange = 3;
  })(Nm || (m.SignatureHelpTriggerKind = Nm = {}));
  var jm;
  (function (n) {
    n.method = "textDocument/signatureHelp", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.signatureHelp", "signatureHelpProvider");
  })(jm || (m.SignatureHelpRequest = jm = {}));
  var Fm;
  (function (n) {
    n.method = "textDocument/definition", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.definition", "definitionProvider");
  })(Fm || (m.DefinitionRequest = Fm = {}));
  var Lm;
  (function (n) {
    n.method = "textDocument/references", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.references", "referencesProvider");
  })(Lm || (m.ReferencesRequest = Lm = {}));
  var Am;
  (function (n) {
    n.method = "textDocument/documentHighlight", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.documentHighlight", "documentHighlightProvider");
  })(Am || (m.DocumentHighlightRequest = Am = {}));
  var km;
  (function (n) {
    n.method = "textDocument/documentSymbol", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.documentSymbol", "documentSymbolProvider");
  })(km || (m.DocumentSymbolRequest = km = {}));
  var $m;
  (function (n) {
    n.method = "textDocument/codeAction", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.codeAction", "codeActionProvider");
  })($m || (m.CodeActionRequest = $m = {}));
  var Hm;
  (function (n) {
    n.method = "codeAction/resolve", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.codeAction.resolveSupport", "codeActionProvider.resolveProvider");
  })(Hm || (m.CodeActionResolveRequest = Hm = {}));
  var Um;
  (function (n) {
    n.method = "workspace/symbol", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("workspace.symbol", "workspaceSymbolProvider");
  })(Um || (m.WorkspaceSymbolRequest = Um = {}));
  var Wm;
  (function (n) {
    n.method = "workspaceSymbol/resolve", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("workspace.symbol.resolveSupport", "workspaceSymbolProvider.resolveProvider");
  })(Wm || (m.WorkspaceSymbolResolveRequest = Wm = {}));
  var zm;
  (function (n) {
    n.method = "textDocument/codeLens", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.codeLens", "codeLensProvider");
  })(zm || (m.CodeLensRequest = zm = {}));
  var Km;
  (function (n) {
    n.method = "codeLens/resolve", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.codeLens.resolveSupport", "codeLensProvider.resolveProvider");
  })(Km || (m.CodeLensResolveRequest = Km = {}));
  var Bm;
  (function (n) {
    n.method = "workspace/codeLens/refresh", n.messageDirection = M.MessageDirection.serverToClient, n.type = new M.ProtocolRequestType0(n.method), n.capabilities = M.CM.create("workspace.codeLens", void 0);
  })(Bm || (m.CodeLensRefreshRequest = Bm = {}));
  var Vm;
  (function (n) {
    n.method = "textDocument/documentLink", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.documentLink", "documentLinkProvider");
  })(Vm || (m.DocumentLinkRequest = Vm = {}));
  var Gm;
  (function (n) {
    n.method = "documentLink/resolve", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.documentLink", "documentLinkProvider.resolveProvider");
  })(Gm || (m.DocumentLinkResolveRequest = Gm = {}));
  var Xm;
  (function (n) {
    n.method = "textDocument/formatting", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.formatting", "documentFormattingProvider");
  })(Xm || (m.DocumentFormattingRequest = Xm = {}));
  var Jm;
  (function (n) {
    n.method = "textDocument/rangeFormatting", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.rangeFormatting", "documentRangeFormattingProvider");
  })(Jm || (m.DocumentRangeFormattingRequest = Jm = {}));
  var Qm;
  (function (n) {
    n.method = "textDocument/rangesFormatting", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.rangeFormatting.rangesSupport", "documentRangeFormattingProvider.rangesSupport");
  })(Qm || (m.DocumentRangesFormattingRequest = Qm = {}));
  var Ym;
  (function (n) {
    n.method = "textDocument/onTypeFormatting", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.onTypeFormatting", "documentOnTypeFormattingProvider");
  })(Ym || (m.DocumentOnTypeFormattingRequest = Ym = {}));
  var Zm;
  (function (n) {
    n.Identifier = 1;
  })(Zm || (m.PrepareSupportDefaultBehavior = Zm = {}));
  var ey;
  (function (n) {
    n.method = "textDocument/rename", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.rename", "renameProvider");
  })(ey || (m.RenameRequest = ey = {}));
  var ty;
  (function (n) {
    n.method = "textDocument/prepareRename", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("textDocument.rename.prepareSupport", "renameProvider.prepareProvider");
  })(ty || (m.PrepareRenameRequest = ty = {}));
  var ny;
  (function (n) {
    n.method = "workspace/executeCommand", n.messageDirection = M.MessageDirection.clientToServer, n.type = new M.ProtocolRequestType(n.method), n.capabilities = M.CM.create("workspace.executeCommand", "executeCommandProvider");
  })(ny || (m.ExecuteCommandRequest = ny = {}));
  var ry;
  (function (n) {
    n.method = "workspace/applyEdit", n.messageDirection = M.MessageDirection.serverToClient, n.type = new M.ProtocolRequestType("workspace/applyEdit"), n.capabilities = M.CM.create("workspace.applyEdit", void 0);
  })(ry || (m.ApplyWorkspaceEditRequest = ry = {}));
});
var dy = E(Sl => {
  "use strict";

  Object.defineProperty(Sl, "__esModule", {
    value: !0
  });
  Sl.createProtocolConnection = yw;
  var ly = Xn();
  function yw(n, e, t, r) {
    return ly.ConnectionStrategy.is(r) && (r = {
      connectionStrategy: r
    }), (0, ly.createMessageConnection)(n, e, t, r);
  }
});
var ue = E(kt => {
  "use strict";

  var _w = kt && kt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    No = kt && kt.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && _w(e, n, t);
    };
  Object.defineProperty(kt, "__esModule", {
    value: !0
  });
  kt.LSPErrorCodes = kt.createProtocolConnection = void 0;
  No(Xn(), kt);
  No((Do(), Qi(wo)), kt);
  No(Le(), kt);
  No(uy(), kt);
  var vw = dy();
  Object.defineProperty(kt, "createProtocolConnection", {
    enumerable: !0,
    get: function () {
      return vw.createProtocolConnection;
    }
  });
  var fy;
  (function (n) {
    n.lspReservedErrorRangeStart = -32899, n.RequestFailed = -32803, n.ServerCancelled = -32802, n.ContentModified = -32801, n.RequestCancelled = -32800, n.lspReservedErrorRangeEnd = -32800;
  })(fy || (kt.LSPErrorCodes = fy = {}));
});
var nn = E(tn => {
  "use strict";

  Object.defineProperty(tn, "__esModule", {
    value: !0
  });
  tn.boolean = bw;
  tn.string = hy;
  tn.number = Cw;
  tn.error = ww;
  tn.func = py;
  tn.array = gy;
  tn.stringArray = Dw;
  tn.typedArray = Sw;
  tn.thenable = my;
  tn.asPromise = Pw;
  function bw(n) {
    return n === !0 || n === !1;
  }
  function hy(n) {
    return typeof n == "string" || n instanceof String;
  }
  function Cw(n) {
    return typeof n == "number" || n instanceof Number;
  }
  function ww(n) {
    return n instanceof Error;
  }
  function py(n) {
    return typeof n == "function";
  }
  function gy(n) {
    return Array.isArray(n);
  }
  function Dw(n) {
    return gy(n) && n.every(e => hy(e));
  }
  function Sw(n, e) {
    return Array.isArray(n) && n.every(e);
  }
  function my(n) {
    return n && py(n.then);
  }
  function Pw(n) {
    return n instanceof Promise ? n : my(n) ? new Promise((e, t) => {
      n.then(r => e(r), r => t(r));
    }) : Promise.resolve(n);
  }
});
var Ae = E(Nr => {
  "use strict";

  Object.defineProperty(Nr, "__esModule", {
    value: !0
  });
  Nr.empty = void 0;
  Nr.v4 = yy;
  Nr.isUUID = _y;
  Nr.parse = Tw;
  Nr.generateUuid = Ow;
  var ms = class {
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
    Pl = class n extends ms {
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
  Nr.empty = new ms("00000000-0000-0000-0000-000000000000");
  function yy() {
    return new Pl();
  }
  var Rw = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function _y(n) {
    return Rw.test(n);
  }
  function Tw(n) {
    if (!_y(n)) throw new Error("invalid uuid");
    return new ms(n);
  }
  function Ow() {
    return yy().asHex();
  }
});