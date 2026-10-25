var mS = f(h => {
  "use strict";

  Object.defineProperty(h, "__esModule", {
    value: !0
  });
  h.WorkspaceSymbolRequest = h.CodeActionResolveRequest = h.CodeActionRequest = h.DocumentSymbolRequest = h.DocumentHighlightRequest = h.ReferencesRequest = h.DefinitionRequest = h.SignatureHelpRequest = h.SignatureHelpTriggerKind = h.HoverRequest = h.CompletionResolveRequest = h.CompletionRequest = h.CompletionTriggerKind = h.PublishDiagnosticsNotification = h.WatchKind = h.RelativePattern = h.FileChangeType = h.DidChangeWatchedFilesNotification = h.WillSaveTextDocumentWaitUntilRequest = h.WillSaveTextDocumentNotification = h.TextDocumentSaveReason = h.DidSaveTextDocumentNotification = h.DidCloseTextDocumentNotification = h.DidChangeTextDocumentNotification = h.TextDocumentContentChangeEvent = h.DidOpenTextDocumentNotification = h.TextDocumentSyncKind = h.TelemetryEventNotification = h.LogMessageNotification = h.ShowMessageRequest = h.ShowMessageNotification = h.MessageType = h.DidChangeConfigurationNotification = h.ExitNotification = h.ShutdownRequest = h.InitializedNotification = h.InitializeErrorCodes = h.InitializeRequest = h.WorkDoneProgressOptions = h.TextDocumentRegistrationOptions = h.StaticRegistrationOptions = h.PositionEncodingKind = h.FailureHandlingKind = h.ResourceOperationKind = h.UnregistrationRequest = h.RegistrationRequest = h.DocumentSelector = h.NotebookCellTextDocumentFilter = h.NotebookDocumentFilter = h.TextDocumentFilter = void 0;
  h.TypeHierarchySubtypesRequest = h.TypeHierarchyPrepareRequest = h.MonikerRequest = h.MonikerKind = h.UniquenessLevel = h.WillDeleteFilesRequest = h.DidDeleteFilesNotification = h.WillRenameFilesRequest = h.DidRenameFilesNotification = h.WillCreateFilesRequest = h.DidCreateFilesNotification = h.FileOperationPatternKind = h.LinkedEditingRangeRequest = h.ShowDocumentRequest = h.SemanticTokensRegistrationType = h.SemanticTokensRefreshRequest = h.SemanticTokensRangeRequest = h.SemanticTokensDeltaRequest = h.SemanticTokensRequest = h.TokenFormat = h.CallHierarchyPrepareRequest = h.CallHierarchyOutgoingCallsRequest = h.CallHierarchyIncomingCallsRequest = h.WorkDoneProgressCancelNotification = h.WorkDoneProgressCreateRequest = h.WorkDoneProgress = h.SelectionRangeRequest = h.DeclarationRequest = h.FoldingRangeRequest = h.ColorPresentationRequest = h.DocumentColorRequest = h.ConfigurationRequest = h.DidChangeWorkspaceFoldersNotification = h.WorkspaceFoldersRequest = h.TypeDefinitionRequest = h.ImplementationRequest = h.ApplyWorkspaceEditRequest = h.ExecuteCommandRequest = h.PrepareRenameRequest = h.RenameRequest = h.PrepareSupportDefaultBehavior = h.DocumentOnTypeFormattingRequest = h.DocumentRangeFormattingRequest = h.DocumentFormattingRequest = h.DocumentLinkResolveRequest = h.DocumentLinkRequest = h.CodeLensRefreshRequest = h.CodeLensResolveRequest = h.CodeLensRequest = h.WorkspaceSymbolResolveRequest = void 0;
  h.DidCloseNotebookDocumentNotification = h.DidSaveNotebookDocumentNotification = h.DidChangeNotebookDocumentNotification = h.NotebookCellArrayChange = h.DidOpenNotebookDocumentNotification = h.NotebookDocumentSyncRegistrationType = h.NotebookDocument = h.NotebookCell = h.ExecutionSummary = h.NotebookCellKind = h.DiagnosticRefreshRequest = h.WorkspaceDiagnosticRequest = h.DocumentDiagnosticRequest = h.DocumentDiagnosticReportKind = h.DiagnosticServerCancellationData = h.InlayHintRefreshRequest = h.InlayHintResolveRequest = h.InlayHintRequest = h.InlineValueRefreshRequest = h.InlineValueRequest = h.TypeHierarchySupertypesRequest = void 0;
  var te = ft(),
    aS = (ls(), Ba(cs)),
    $t = ds(),
    DL = AE();
  Object.defineProperty(h, "ImplementationRequest", {
    enumerable: !0,
    get: function () {
      return DL.ImplementationRequest;
    }
  });
  var wL = wE();
  Object.defineProperty(h, "TypeDefinitionRequest", {
    enumerable: !0,
    get: function () {
      return wL.TypeDefinitionRequest;
    }
  });
  var sS = xE();
  Object.defineProperty(h, "WorkspaceFoldersRequest", {
    enumerable: !0,
    get: function () {
      return sS.WorkspaceFoldersRequest;
    }
  });
  Object.defineProperty(h, "DidChangeWorkspaceFoldersNotification", {
    enumerable: !0,
    get: function () {
      return sS.DidChangeWorkspaceFoldersNotification;
    }
  });
  var xL = PE();
  Object.defineProperty(h, "ConfigurationRequest", {
    enumerable: !0,
    get: function () {
      return xL.ConfigurationRequest;
    }
  });
  var cS = LE();
  Object.defineProperty(h, "DocumentColorRequest", {
    enumerable: !0,
    get: function () {
      return cS.DocumentColorRequest;
    }
  });
  Object.defineProperty(h, "ColorPresentationRequest", {
    enumerable: !0,
    get: function () {
      return cS.ColorPresentationRequest;
    }
  });
  var ML = FE();
  Object.defineProperty(h, "FoldingRangeRequest", {
    enumerable: !0,
    get: function () {
      return ML.FoldingRangeRequest;
    }
  });
  var PL = BE();
  Object.defineProperty(h, "DeclarationRequest", {
    enumerable: !0,
    get: function () {
      return PL.DeclarationRequest;
    }
  });
  var LL = GE();
  Object.defineProperty(h, "SelectionRangeRequest", {
    enumerable: !0,
    get: function () {
      return LL.SelectionRangeRequest;
    }
  });
  var l_ = YE();
  Object.defineProperty(h, "WorkDoneProgress", {
    enumerable: !0,
    get: function () {
      return l_.WorkDoneProgress;
    }
  });
  Object.defineProperty(h, "WorkDoneProgressCreateRequest", {
    enumerable: !0,
    get: function () {
      return l_.WorkDoneProgressCreateRequest;
    }
  });
  Object.defineProperty(h, "WorkDoneProgressCancelNotification", {
    enumerable: !0,
    get: function () {
      return l_.WorkDoneProgressCancelNotification;
    }
  });
  var d_ = HE();
  Object.defineProperty(h, "CallHierarchyIncomingCallsRequest", {
    enumerable: !0,
    get: function () {
      return d_.CallHierarchyIncomingCallsRequest;
    }
  });
  Object.defineProperty(h, "CallHierarchyOutgoingCallsRequest", {
    enumerable: !0,
    get: function () {
      return d_.CallHierarchyOutgoingCallsRequest;
    }
  });
  Object.defineProperty(h, "CallHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return d_.CallHierarchyPrepareRequest;
    }
  });
  var Mi = VE();
  Object.defineProperty(h, "TokenFormat", {
    enumerable: !0,
    get: function () {
      return Mi.TokenFormat;
    }
  });
  Object.defineProperty(h, "SemanticTokensRequest", {
    enumerable: !0,
    get: function () {
      return Mi.SemanticTokensRequest;
    }
  });
  Object.defineProperty(h, "SemanticTokensDeltaRequest", {
    enumerable: !0,
    get: function () {
      return Mi.SemanticTokensDeltaRequest;
    }
  });
  Object.defineProperty(h, "SemanticTokensRangeRequest", {
    enumerable: !0,
    get: function () {
      return Mi.SemanticTokensRangeRequest;
    }
  });
  Object.defineProperty(h, "SemanticTokensRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Mi.SemanticTokensRefreshRequest;
    }
  });
  Object.defineProperty(h, "SemanticTokensRegistrationType", {
    enumerable: !0,
    get: function () {
      return Mi.SemanticTokensRegistrationType;
    }
  });
  var kL = WE();
  Object.defineProperty(h, "ShowDocumentRequest", {
    enumerable: !0,
    get: function () {
      return kL.ShowDocumentRequest;
    }
  });
  var FL = KE();
  Object.defineProperty(h, "LinkedEditingRangeRequest", {
    enumerable: !0,
    get: function () {
      return FL.LinkedEditingRangeRequest;
    }
  });
  var Zr = QE();
  Object.defineProperty(h, "FileOperationPatternKind", {
    enumerable: !0,
    get: function () {
      return Zr.FileOperationPatternKind;
    }
  });
  Object.defineProperty(h, "DidCreateFilesNotification", {
    enumerable: !0,
    get: function () {
      return Zr.DidCreateFilesNotification;
    }
  });
  Object.defineProperty(h, "WillCreateFilesRequest", {
    enumerable: !0,
    get: function () {
      return Zr.WillCreateFilesRequest;
    }
  });
  Object.defineProperty(h, "DidRenameFilesNotification", {
    enumerable: !0,
    get: function () {
      return Zr.DidRenameFilesNotification;
    }
  });
  Object.defineProperty(h, "WillRenameFilesRequest", {
    enumerable: !0,
    get: function () {
      return Zr.WillRenameFilesRequest;
    }
  });
  Object.defineProperty(h, "DidDeleteFilesNotification", {
    enumerable: !0,
    get: function () {
      return Zr.DidDeleteFilesNotification;
    }
  });
  Object.defineProperty(h, "WillDeleteFilesRequest", {
    enumerable: !0,
    get: function () {
      return Zr.WillDeleteFilesRequest;
    }
  });
  var u_ = ZE();
  Object.defineProperty(h, "UniquenessLevel", {
    enumerable: !0,
    get: function () {
      return u_.UniquenessLevel;
    }
  });
  Object.defineProperty(h, "MonikerKind", {
    enumerable: !0,
    get: function () {
      return u_.MonikerKind;
    }
  });
  Object.defineProperty(h, "MonikerRequest", {
    enumerable: !0,
    get: function () {
      return u_.MonikerRequest;
    }
  });
  var __ = jE();
  Object.defineProperty(h, "TypeHierarchyPrepareRequest", {
    enumerable: !0,
    get: function () {
      return __.TypeHierarchyPrepareRequest;
    }
  });
  Object.defineProperty(h, "TypeHierarchySubtypesRequest", {
    enumerable: !0,
    get: function () {
      return __.TypeHierarchySubtypesRequest;
    }
  });
  Object.defineProperty(h, "TypeHierarchySupertypesRequest", {
    enumerable: !0,
    get: function () {
      return __.TypeHierarchySupertypesRequest;
    }
  });
  var lS = JE();
  Object.defineProperty(h, "InlineValueRequest", {
    enumerable: !0,
    get: function () {
      return lS.InlineValueRequest;
    }
  });
  Object.defineProperty(h, "InlineValueRefreshRequest", {
    enumerable: !0,
    get: function () {
      return lS.InlineValueRefreshRequest;
    }
  });
  var p_ = eS();
  Object.defineProperty(h, "InlayHintRequest", {
    enumerable: !0,
    get: function () {
      return p_.InlayHintRequest;
    }
  });
  Object.defineProperty(h, "InlayHintResolveRequest", {
    enumerable: !0,
    get: function () {
      return p_.InlayHintResolveRequest;
    }
  });
  Object.defineProperty(h, "InlayHintRefreshRequest", {
    enumerable: !0,
    get: function () {
      return p_.InlayHintRefreshRequest;
    }
  });
  var Go = nS();
  Object.defineProperty(h, "DiagnosticServerCancellationData", {
    enumerable: !0,
    get: function () {
      return Go.DiagnosticServerCancellationData;
    }
  });
  Object.defineProperty(h, "DocumentDiagnosticReportKind", {
    enumerable: !0,
    get: function () {
      return Go.DocumentDiagnosticReportKind;
    }
  });
  Object.defineProperty(h, "DocumentDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return Go.DocumentDiagnosticRequest;
    }
  });
  Object.defineProperty(h, "WorkspaceDiagnosticRequest", {
    enumerable: !0,
    get: function () {
      return Go.WorkspaceDiagnosticRequest;
    }
  });
  Object.defineProperty(h, "DiagnosticRefreshRequest", {
    enumerable: !0,
    get: function () {
      return Go.DiagnosticRefreshRequest;
    }
  });
  var nr = oS();
  Object.defineProperty(h, "NotebookCellKind", {
    enumerable: !0,
    get: function () {
      return nr.NotebookCellKind;
    }
  });
  Object.defineProperty(h, "ExecutionSummary", {
    enumerable: !0,
    get: function () {
      return nr.ExecutionSummary;
    }
  });
  Object.defineProperty(h, "NotebookCell", {
    enumerable: !0,
    get: function () {
      return nr.NotebookCell;
    }
  });
  Object.defineProperty(h, "NotebookDocument", {
    enumerable: !0,
    get: function () {
      return nr.NotebookDocument;
    }
  });
  Object.defineProperty(h, "NotebookDocumentSyncRegistrationType", {
    enumerable: !0,
    get: function () {
      return nr.NotebookDocumentSyncRegistrationType;
    }
  });
  Object.defineProperty(h, "DidOpenNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return nr.DidOpenNotebookDocumentNotification;
    }
  });
  Object.defineProperty(h, "NotebookCellArrayChange", {
    enumerable: !0,
    get: function () {
      return nr.NotebookCellArrayChange;
    }
  });
  Object.defineProperty(h, "DidChangeNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return nr.DidChangeNotebookDocumentNotification;
    }
  });
  Object.defineProperty(h, "DidSaveNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return nr.DidSaveNotebookDocumentNotification;
    }
  });
  Object.defineProperty(h, "DidCloseNotebookDocumentNotification", {
    enumerable: !0,
    get: function () {
      return nr.DidCloseNotebookDocumentNotification;
    }
  });
  var dS;
  (function (t) {
    function e(n) {
      let r = n;
      return $t.string(r.language) || $t.string(r.scheme) || $t.string(r.pattern);
    }
    t.is = e;
  })(dS = h.TextDocumentFilter || (h.TextDocumentFilter = {}));
  var uS;
  (function (t) {
    function e(n) {
      let r = n;
      return $t.objectLiteral(r) && ($t.string(r.notebookType) || $t.string(r.scheme) || $t.string(r.pattern));
    }
    t.is = e;
  })(uS = h.NotebookDocumentFilter || (h.NotebookDocumentFilter = {}));
  var _S;
  (function (t) {
    function e(n) {
      let r = n;
      return $t.objectLiteral(r) && ($t.string(r.notebook) || uS.is(r.notebook)) && (r.language === void 0 || $t.string(r.language));
    }
    t.is = e;
  })(_S = h.NotebookCellTextDocumentFilter || (h.NotebookCellTextDocumentFilter = {}));
  var pS;
  (function (t) {
    function e(n) {
      if (!Array.isArray(n)) return !1;
      for (let r of n) if (!$t.string(r) && !dS.is(r) && !_S.is(r)) return !1;
      return !0;
    }
    t.is = e;
  })(pS = h.DocumentSelector || (h.DocumentSelector = {}));
  var UL;
  (function (t) {
    t.method = "client/registerCapability", t.messageDirection = te.MessageDirection.serverToClient, t.type = new te.ProtocolRequestType(t.method);
  })(UL = h.RegistrationRequest || (h.RegistrationRequest = {}));
  var BL;
  (function (t) {
    t.method = "client/unregisterCapability", t.messageDirection = te.MessageDirection.serverToClient, t.type = new te.ProtocolRequestType(t.method);
  })(BL = h.UnregistrationRequest || (h.UnregistrationRequest = {}));
  var qL;
  (function (t) {
    t.Create = "create", t.Rename = "rename", t.Delete = "delete";
  })(qL = h.ResourceOperationKind || (h.ResourceOperationKind = {}));
  var GL;
  (function (t) {
    t.Abort = "abort", t.Transactional = "transactional", t.TextOnlyTransactional = "textOnlyTransactional", t.Undo = "undo";
  })(GL = h.FailureHandlingKind || (h.FailureHandlingKind = {}));
  var YL;
  (function (t) {
    t.UTF8 = "utf-8", t.UTF16 = "utf-16", t.UTF32 = "utf-32";
  })(YL = h.PositionEncodingKind || (h.PositionEncodingKind = {}));
  var HL;
  (function (t) {
    function e(n) {
      let r = n;
      return r && $t.string(r.id) && r.id.length > 0;
    }
    t.hasId = e;
  })(HL = h.StaticRegistrationOptions || (h.StaticRegistrationOptions = {}));
  var VL;
  (function (t) {
    function e(n) {
      let r = n;
      return r && (r.documentSelector === null || pS.is(r.documentSelector));
    }
    t.is = e;
  })(VL = h.TextDocumentRegistrationOptions || (h.TextDocumentRegistrationOptions = {}));
  var $L;
  (function (t) {
    function e(r) {
      let i = r;
      return $t.objectLiteral(i) && (i.workDoneProgress === void 0 || $t.boolean(i.workDoneProgress));
    }
    t.is = e;
    function n(r) {
      let i = r;
      return i && $t.boolean(i.workDoneProgress);
    }
    t.hasWorkDoneProgress = n;
  })($L = h.WorkDoneProgressOptions || (h.WorkDoneProgressOptions = {}));
  var WL;
  (function (t) {
    t.method = "initialize", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(WL = h.InitializeRequest || (h.InitializeRequest = {}));
  var zL;
  (function (t) {
    t.unknownProtocolVersion = 1;
  })(zL = h.InitializeErrorCodes || (h.InitializeErrorCodes = {}));
  var KL;
  (function (t) {
    t.method = "initialized", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolNotificationType(t.method);
  })(KL = h.InitializedNotification || (h.InitializedNotification = {}));
  var QL;
  (function (t) {
    t.method = "shutdown", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType0(t.method);
  })(QL = h.ShutdownRequest || (h.ShutdownRequest = {}));
  var XL;
  (function (t) {
    t.method = "exit", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolNotificationType0(t.method);
  })(XL = h.ExitNotification || (h.ExitNotification = {}));
  var ZL;
  (function (t) {
    t.method = "workspace/didChangeConfiguration", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolNotificationType(t.method);
  })(ZL = h.DidChangeConfigurationNotification || (h.DidChangeConfigurationNotification = {}));
  var jL;
  (function (t) {
    t.Error = 1, t.Warning = 2, t.Info = 3, t.Log = 4;
  })(jL = h.MessageType || (h.MessageType = {}));
  var JL;
  (function (t) {
    t.method = "window/showMessage", t.messageDirection = te.MessageDirection.serverToClient, t.type = new te.ProtocolNotificationType(t.method);
  })(JL = h.ShowMessageNotification || (h.ShowMessageNotification = {}));
  var ek;
  (function (t) {
    t.method = "window/showMessageRequest", t.messageDirection = te.MessageDirection.serverToClient, t.type = new te.ProtocolRequestType(t.method);
  })(ek = h.ShowMessageRequest || (h.ShowMessageRequest = {}));
  var tk;
  (function (t) {
    t.method = "window/logMessage", t.messageDirection = te.MessageDirection.serverToClient, t.type = new te.ProtocolNotificationType(t.method);
  })(tk = h.LogMessageNotification || (h.LogMessageNotification = {}));
  var nk;
  (function (t) {
    t.method = "telemetry/event", t.messageDirection = te.MessageDirection.serverToClient, t.type = new te.ProtocolNotificationType(t.method);
  })(nk = h.TelemetryEventNotification || (h.TelemetryEventNotification = {}));
  var rk;
  (function (t) {
    t.None = 0, t.Full = 1, t.Incremental = 2;
  })(rk = h.TextDocumentSyncKind || (h.TextDocumentSyncKind = {}));
  var ik;
  (function (t) {
    t.method = "textDocument/didOpen", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolNotificationType(t.method);
  })(ik = h.DidOpenTextDocumentNotification || (h.DidOpenTextDocumentNotification = {}));
  var ok;
  (function (t) {
    function e(r) {
      let i = r;
      return i != null && typeof i.text == "string" && i.range !== void 0 && (i.rangeLength === void 0 || typeof i.rangeLength == "number");
    }
    t.isIncremental = e;
    function n(r) {
      let i = r;
      return i != null && typeof i.text == "string" && i.range === void 0 && i.rangeLength === void 0;
    }
    t.isFull = n;
  })(ok = h.TextDocumentContentChangeEvent || (h.TextDocumentContentChangeEvent = {}));
  var ak;
  (function (t) {
    t.method = "textDocument/didChange", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolNotificationType(t.method);
  })(ak = h.DidChangeTextDocumentNotification || (h.DidChangeTextDocumentNotification = {}));
  var sk;
  (function (t) {
    t.method = "textDocument/didClose", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolNotificationType(t.method);
  })(sk = h.DidCloseTextDocumentNotification || (h.DidCloseTextDocumentNotification = {}));
  var ck;
  (function (t) {
    t.method = "textDocument/didSave", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolNotificationType(t.method);
  })(ck = h.DidSaveTextDocumentNotification || (h.DidSaveTextDocumentNotification = {}));
  var lk;
  (function (t) {
    t.Manual = 1, t.AfterDelay = 2, t.FocusOut = 3;
  })(lk = h.TextDocumentSaveReason || (h.TextDocumentSaveReason = {}));
  var dk;
  (function (t) {
    t.method = "textDocument/willSave", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolNotificationType(t.method);
  })(dk = h.WillSaveTextDocumentNotification || (h.WillSaveTextDocumentNotification = {}));
  var uk;
  (function (t) {
    t.method = "textDocument/willSaveWaitUntil", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(uk = h.WillSaveTextDocumentWaitUntilRequest || (h.WillSaveTextDocumentWaitUntilRequest = {}));
  var _k;
  (function (t) {
    t.method = "workspace/didChangeWatchedFiles", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolNotificationType(t.method);
  })(_k = h.DidChangeWatchedFilesNotification || (h.DidChangeWatchedFilesNotification = {}));
  var pk;
  (function (t) {
    t.Created = 1, t.Changed = 2, t.Deleted = 3;
  })(pk = h.FileChangeType || (h.FileChangeType = {}));
  var mk;
  (function (t) {
    function e(n) {
      let r = n;
      return $t.objectLiteral(r) && (aS.URI.is(r.baseUri) || aS.WorkspaceFolder.is(r.baseUri)) && $t.string(r.pattern);
    }
    t.is = e;
  })(mk = h.RelativePattern || (h.RelativePattern = {}));
  var gk;
  (function (t) {
    t.Create = 1, t.Change = 2, t.Delete = 4;
  })(gk = h.WatchKind || (h.WatchKind = {}));
  var fk;
  (function (t) {
    t.method = "textDocument/publishDiagnostics", t.messageDirection = te.MessageDirection.serverToClient, t.type = new te.ProtocolNotificationType(t.method);
  })(fk = h.PublishDiagnosticsNotification || (h.PublishDiagnosticsNotification = {}));
  var Ek;
  (function (t) {
    t.Invoked = 1, t.TriggerCharacter = 2, t.TriggerForIncompleteCompletions = 3;
  })(Ek = h.CompletionTriggerKind || (h.CompletionTriggerKind = {}));
  var Sk;
  (function (t) {
    t.method = "textDocument/completion", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Sk = h.CompletionRequest || (h.CompletionRequest = {}));
  var hk;
  (function (t) {
    t.method = "completionItem/resolve", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(hk = h.CompletionResolveRequest || (h.CompletionResolveRequest = {}));
  var Tk;
  (function (t) {
    t.method = "textDocument/hover", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Tk = h.HoverRequest || (h.HoverRequest = {}));
  var bk;
  (function (t) {
    t.Invoked = 1, t.TriggerCharacter = 2, t.ContentChange = 3;
  })(bk = h.SignatureHelpTriggerKind || (h.SignatureHelpTriggerKind = {}));
  var Ck;
  (function (t) {
    t.method = "textDocument/signatureHelp", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Ck = h.SignatureHelpRequest || (h.SignatureHelpRequest = {}));
  var vk;
  (function (t) {
    t.method = "textDocument/definition", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(vk = h.DefinitionRequest || (h.DefinitionRequest = {}));
  var Rk;
  (function (t) {
    t.method = "textDocument/references", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Rk = h.ReferencesRequest || (h.ReferencesRequest = {}));
  var yk;
  (function (t) {
    t.method = "textDocument/documentHighlight", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(yk = h.DocumentHighlightRequest || (h.DocumentHighlightRequest = {}));
  var Ok;
  (function (t) {
    t.method = "textDocument/documentSymbol", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Ok = h.DocumentSymbolRequest || (h.DocumentSymbolRequest = {}));
  var Nk;
  (function (t) {
    t.method = "textDocument/codeAction", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Nk = h.CodeActionRequest || (h.CodeActionRequest = {}));
  var Ik;
  (function (t) {
    t.method = "codeAction/resolve", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Ik = h.CodeActionResolveRequest || (h.CodeActionResolveRequest = {}));
  var Ak;
  (function (t) {
    t.method = "workspace/symbol", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Ak = h.WorkspaceSymbolRequest || (h.WorkspaceSymbolRequest = {}));
  var Dk;
  (function (t) {
    t.method = "workspaceSymbol/resolve", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Dk = h.WorkspaceSymbolResolveRequest || (h.WorkspaceSymbolResolveRequest = {}));
  var wk;
  (function (t) {
    t.method = "textDocument/codeLens", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(wk = h.CodeLensRequest || (h.CodeLensRequest = {}));
  var xk;
  (function (t) {
    t.method = "codeLens/resolve", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(xk = h.CodeLensResolveRequest || (h.CodeLensResolveRequest = {}));
  var Mk;
  (function (t) {
    t.method = "workspace/codeLens/refresh", t.messageDirection = te.MessageDirection.serverToClient, t.type = new te.ProtocolRequestType0(t.method);
  })(Mk = h.CodeLensRefreshRequest || (h.CodeLensRefreshRequest = {}));
  var Pk;
  (function (t) {
    t.method = "textDocument/documentLink", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Pk = h.DocumentLinkRequest || (h.DocumentLinkRequest = {}));
  var Lk;
  (function (t) {
    t.method = "documentLink/resolve", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Lk = h.DocumentLinkResolveRequest || (h.DocumentLinkResolveRequest = {}));
  var kk;
  (function (t) {
    t.method = "textDocument/formatting", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(kk = h.DocumentFormattingRequest || (h.DocumentFormattingRequest = {}));
  var Fk;
  (function (t) {
    t.method = "textDocument/rangeFormatting", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Fk = h.DocumentRangeFormattingRequest || (h.DocumentRangeFormattingRequest = {}));
  var Uk;
  (function (t) {
    t.method = "textDocument/onTypeFormatting", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Uk = h.DocumentOnTypeFormattingRequest || (h.DocumentOnTypeFormattingRequest = {}));
  var Bk;
  (function (t) {
    t.Identifier = 1;
  })(Bk = h.PrepareSupportDefaultBehavior || (h.PrepareSupportDefaultBehavior = {}));
  var qk;
  (function (t) {
    t.method = "textDocument/rename", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(qk = h.RenameRequest || (h.RenameRequest = {}));
  var Gk;
  (function (t) {
    t.method = "textDocument/prepareRename", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Gk = h.PrepareRenameRequest || (h.PrepareRenameRequest = {}));
  var Yk;
  (function (t) {
    t.method = "workspace/executeCommand", t.messageDirection = te.MessageDirection.clientToServer, t.type = new te.ProtocolRequestType(t.method);
  })(Yk = h.ExecuteCommandRequest || (h.ExecuteCommandRequest = {}));
  var Hk;
  (function (t) {
    t.method = "workspace/applyEdit", t.messageDirection = te.MessageDirection.serverToClient, t.type = new te.ProtocolRequestType("workspace/applyEdit");
  })(Hk = h.ApplyWorkspaceEditRequest || (h.ApplyWorkspaceEditRequest = {}));
});
var fS = f(fs => {
  "use strict";

  Object.defineProperty(fs, "__esModule", {
    value: !0
  });
  fs.createProtocolConnection = void 0;
  var gS = Kr();
  function Vk(t, e, n, r) {
    return gS.ConnectionStrategy.is(r) && (r = {
      connectionStrategy: r
    }), (0, gS.createMessageConnection)(t, e, n, r);
  }
  fs.createProtocolConnection = Vk;
});
var ES = f(an => {
  "use strict";

  var $k = an && an.__createBinding || (Object.create ? (function (t, e, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(e, n);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, r, i);
    }) : (function (t, e, n, r) {
      r === void 0 && (r = n), t[r] = e[n];
    })),
    Es = an && an.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && $k(e, t, n);
    };
  Object.defineProperty(an, "__esModule", {
    value: !0
  });
  an.LSPErrorCodes = an.createProtocolConnection = void 0;
  Es(Kr(), an);
  Es((ls(), Ba(cs)), an);
  Es(ft(), an);
  Es(mS(), an);
  var Wk = fS();
  Object.defineProperty(an, "createProtocolConnection", {
    enumerable: !0,
    get: function () {
      return Wk.createProtocolConnection;
    }
  });
  var zk;
  (function (t) {
    t.lspReservedErrorRangeStart = -32899, t.RequestFailed = -32803, t.ServerCancelled = -32802, t.ContentModified = -32801, t.RequestCancelled = -32800, t.lspReservedErrorRangeEnd = -32800;
  })(zk = an.LSPErrorCodes || (an.LSPErrorCodes = {}));
});
var Re = f(rr => {
  "use strict";

  var Kk = rr && rr.__createBinding || (Object.create ? (function (t, e, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(e, n);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, r, i);
    }) : (function (t, e, n, r) {
      r === void 0 && (r = n), t[r] = e[n];
    })),
    SS = rr && rr.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && Kk(e, t, n);
    };
  Object.defineProperty(rr, "__esModule", {
    value: !0
  });
  rr.createProtocolConnection = void 0;
  var Qk = cu();
  SS(cu(), rr);
  SS(ES(), rr);
  function Xk(t, e, n, r) {
    return (0, Qk.createMessageConnection)(t, e, n, r);
  }
  rr.createProtocolConnection = Xk;
});
var Ss = f(Zt => {
  "use strict";

  Object.defineProperty(Zt, "__esModule", {
    value: !0
  });
  Zt.forEach = Zt.mapAsync = Zt.map = Zt.clearTestMode = Zt.setTestMode = Zt.Semaphore = Zt.Delayer = void 0;
  var Ho = Re(),
    m_ = class {
      constructor(e) {
        this.defaultDelay = e, this.timeout = void 0, this.completionPromise = void 0, this.onSuccess = void 0, this.task = void 0;
      }
      trigger(e, n = this.defaultDelay) {
        return this.task = e, n >= 0 && this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise(r => {
          this.onSuccess = r;
        }).then(() => {
          this.completionPromise = void 0, this.onSuccess = void 0;
          var r = this.task();
          return this.task = void 0, r;
        })), (n >= 0 || this.timeout === void 0) && (this.timeout = (0, Ho.RAL)().timer.setTimeout(() => {
          this.timeout = void 0, this.onSuccess(void 0);
        }, n >= 0 ? n : this.defaultDelay)), this.completionPromise;
      }
      forceDelivery() {
        if (!this.completionPromise) return;
        this.cancelTimeout();
        let e = this.task();
        return this.completionPromise = void 0, this.onSuccess = void 0, this.task = void 0, e;
      }
      isTriggered() {
        return this.timeout !== void 0;
      }
      cancel() {
        this.cancelTimeout(), this.completionPromise = void 0;
      }
      cancelTimeout() {
        this.timeout !== void 0 && (this.timeout.dispose(), this.timeout = void 0);
      }
    };
  Zt.Delayer = m_;
  var g_ = class {
    constructor(e = 1) {
      if (e <= 0) throw new Error("Capacity must be greater than 0");
      this._capacity = e, this._active = 0, this._waiting = [];
    }
    lock(e) {
      return new Promise((n, r) => {
        this._waiting.push({
          thunk: e,
          resolve: n,
          reject: r
        }), this.runNext();
      });
    }
    get active() {
      return this._active;
    }
    runNext() {
      this._waiting.length === 0 || this._active === this._capacity || (0, Ho.RAL)().timer.setImmediate(() => this.doRunNext());
    }
    doRunNext() {
      if (this._waiting.length === 0 || this._active === this._capacity) return;
      let e = this._waiting.shift();
      if (this._active++, this._active > this._capacity) throw new Error("To many thunks active");
      try {
        let n = e.thunk();
        n instanceof Promise ? n.then(r => {
          this._active--, e.resolve(r), this.runNext();
        }, r => {
          this._active--, e.reject(r), this.runNext();
        }) : (this._active--, e.resolve(n), this.runNext());
      } catch (n) {
        this._active--, e.reject(n), this.runNext();
      }
    }
  };
  Zt.Semaphore = g_;
  var f_ = !1;
  function Zk() {
    f_ = !0;
  }
  Zt.setTestMode = Zk;
  function jk() {
    f_ = !1;
  }
  Zt.clearTestMode = jk;
  var hS = 15,
    Yo = class {
      constructor(e = hS) {
        this.yieldAfter = f_ === !0 ? Math.max(e, 2) : Math.max(e, hS), this.startTime = Date.now(), this.counter = 0, this.total = 0, this.counterInterval = 1;
      }
      start() {
        this.counter = 0, this.total = 0, this.counterInterval = 1, this.startTime = Date.now();
      }
      shouldYield() {
        if (++this.counter >= this.counterInterval) {
          let e = Date.now() - this.startTime,
            n = Math.max(0, this.yieldAfter - e);
          if (this.total += this.counter, this.counter = 0, e >= this.yieldAfter || n <= 1) return this.counterInterval = 1, this.total = 0, !0;
          switch (e) {
            case 0:
            case 1:
              this.counterInterval = this.total * 2;
              break;
          }
        }
        return !1;
      }
    };
  async function Jk(t, e, n, r) {
    if (t.length === 0) return [];
    let i = new Array(t.length),
      o = new Yo(r?.yieldAfter);
    function a(c) {
      o.start();
      for (let l = c; l < t.length; l++) if (i[l] = e(t[l]), o.shouldYield()) return r?.yieldCallback && r.yieldCallback(), l + 1;
      return -1;
    }
    let s = a(0);
    for (; s !== -1 && !(n !== void 0 && n.isCancellationRequested);) s = await new Promise(c => {
      (0, Ho.RAL)().timer.setImmediate(() => {
        c(a(s));
      });
    });
    return i;
  }
  Zt.map = Jk;
  async function eF(t, e, n, r) {
    if (t.length === 0) return [];
    let i = new Array(t.length),
      o = new Yo(r?.yieldAfter);
    async function a(c) {
      o.start();
      for (let l = c; l < t.length; l++) if (i[l] = await e(t[l], n), o.shouldYield()) return r?.yieldCallback && r.yieldCallback(), l + 1;
      return -1;
    }
    let s = await a(0);
    for (; s !== -1 && !(n !== void 0 && n.isCancellationRequested);) s = await new Promise(c => {
      (0, Ho.RAL)().timer.setImmediate(() => {
        c(a(s));
      });
    });
    return i;
  }
  Zt.mapAsync = eF;
  async function tF(t, e, n, r) {
    if (t.length === 0) return;
    let i = new Yo(r?.yieldAfter);
    function o(s) {
      i.start();
      for (let c = s; c < t.length; c++) if (e(t[c]), i.shouldYield()) return r?.yieldCallback && r.yieldCallback(), c + 1;
      return -1;
    }
    let a = o(0);
    for (; a !== -1 && !(n !== void 0 && n.isCancellationRequested);) a = await new Promise(s => {
      (0, Ho.RAL)().timer.setImmediate(() => {
        s(o(a));
      });
    });
  }
  Zt.forEach = tF;
});
var h_ = f(S_ => {
  "use strict";

  Object.defineProperty(S_, "__esModule", {
    value: !0
  });
  var nF = require("vscode"),
    E_ = class extends nF.CompletionItem {
      constructor(e) {
        super(e);
      }
    };
  S_.default = E_;
});
var C_ = f(b_ => {
  "use strict";

  Object.defineProperty(b_, "__esModule", {
    value: !0
  });
  var rF = require("vscode"),
    T_ = class extends rF.CodeLens {
      constructor(e) {
        super(e);
      }
    };
  b_.default = T_;
});
var y_ = f(R_ => {
  "use strict";

  Object.defineProperty(R_, "__esModule", {
    value: !0
  });
  var iF = require("vscode"),
    v_ = class extends iF.DocumentLink {
      constructor(e, n) {
        super(e, n);
      }
    };
  R_.default = v_;
});