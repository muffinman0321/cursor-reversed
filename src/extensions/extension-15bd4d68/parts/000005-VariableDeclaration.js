var ft = f(on => {
  "use strict";

  Object.defineProperty(on, "__esModule", {
    value: !0
  });
  on.ProtocolNotificationType = on.ProtocolNotificationType0 = on.ProtocolRequestType = on.ProtocolRequestType0 = on.RegistrationType = on.MessageDirection = void 0;
  var Ii = Kr(),
    CP;
  (function (t) {
    t.clientToServer = "clientToServer", t.serverToClient = "serverToClient", t.both = "both";
  })(CP = on.MessageDirection || (on.MessageDirection = {}));
  var r_ = class {
    constructor(e) {
      this.method = e;
    }
  };
  on.RegistrationType = r_;
  var i_ = class extends Ii.RequestType0 {
    constructor(e) {
      super(e);
    }
  };
  on.ProtocolRequestType0 = i_;
  var o_ = class extends Ii.RequestType {
    constructor(e) {
      super(e, Ii.ParameterStructures.byName);
    }
  };
  on.ProtocolRequestType = o_;
  var a_ = class extends Ii.NotificationType0 {
    constructor(e) {
      super(e);
    }
  };
  on.ProtocolNotificationType0 = a_;
  var s_ = class extends Ii.NotificationType {
    constructor(e) {
      super(e, Ii.ParameterStructures.byName);
    }
  };
  on.ProtocolNotificationType = s_;
});
var ds = f(It => {
  "use strict";

  Object.defineProperty(It, "__esModule", {
    value: !0
  });
  It.objectLiteral = It.typedArray = It.stringArray = It.array = It.func = It.error = It.number = It.string = It.boolean = void 0;
  function vP(t) {
    return t === !0 || t === !1;
  }
  It.boolean = vP;
  function OE(t) {
    return typeof t == "string" || t instanceof String;
  }
  It.string = OE;
  function RP(t) {
    return typeof t == "number" || t instanceof Number;
  }
  It.number = RP;
  function yP(t) {
    return t instanceof Error;
  }
  It.error = yP;
  function OP(t) {
    return typeof t == "function";
  }
  It.func = OP;
  function NE(t) {
    return Array.isArray(t);
  }
  It.array = NE;
  function NP(t) {
    return NE(t) && t.every(e => OE(e));
  }
  It.stringArray = NP;
  function IP(t, e) {
    return Array.isArray(t) && t.every(e);
  }
  It.typedArray = IP;
  function AP(t) {
    return t !== null && typeof t == "object";
  }
  It.objectLiteral = AP;
});
var AE = f(wo => {
  "use strict";

  Object.defineProperty(wo, "__esModule", {
    value: !0
  });
  wo.ImplementationRequest = void 0;
  var IE = ft(),
    DP;
  (function (t) {
    t.method = "textDocument/implementation", t.messageDirection = IE.MessageDirection.clientToServer, t.type = new IE.ProtocolRequestType(t.method);
  })(DP = wo.ImplementationRequest || (wo.ImplementationRequest = {}));
});
var wE = f(xo => {
  "use strict";

  Object.defineProperty(xo, "__esModule", {
    value: !0
  });
  xo.TypeDefinitionRequest = void 0;
  var DE = ft(),
    wP;
  (function (t) {
    t.method = "textDocument/typeDefinition", t.messageDirection = DE.MessageDirection.clientToServer, t.type = new DE.ProtocolRequestType(t.method);
  })(wP = xo.TypeDefinitionRequest || (xo.TypeDefinitionRequest = {}));
});
var xE = f(wr => {
  "use strict";

  Object.defineProperty(wr, "__esModule", {
    value: !0
  });
  wr.DidChangeWorkspaceFoldersNotification = wr.WorkspaceFoldersRequest = void 0;
  var us = ft(),
    xP;
  (function (t) {
    t.method = "workspace/workspaceFolders", t.messageDirection = us.MessageDirection.serverToClient, t.type = new us.ProtocolRequestType0(t.method);
  })(xP = wr.WorkspaceFoldersRequest || (wr.WorkspaceFoldersRequest = {}));
  var MP;
  (function (t) {
    t.method = "workspace/didChangeWorkspaceFolders", t.messageDirection = us.MessageDirection.clientToServer, t.type = new us.ProtocolNotificationType(t.method);
  })(MP = wr.DidChangeWorkspaceFoldersNotification || (wr.DidChangeWorkspaceFoldersNotification = {}));
});
var PE = f(Mo => {
  "use strict";

  Object.defineProperty(Mo, "__esModule", {
    value: !0
  });
  Mo.ConfigurationRequest = void 0;
  var ME = ft(),
    PP;
  (function (t) {
    t.method = "workspace/configuration", t.messageDirection = ME.MessageDirection.serverToClient, t.type = new ME.ProtocolRequestType(t.method);
  })(PP = Mo.ConfigurationRequest || (Mo.ConfigurationRequest = {}));
});
var LE = f(xr => {
  "use strict";

  Object.defineProperty(xr, "__esModule", {
    value: !0
  });
  xr.ColorPresentationRequest = xr.DocumentColorRequest = void 0;
  var _s = ft(),
    LP;
  (function (t) {
    t.method = "textDocument/documentColor", t.messageDirection = _s.MessageDirection.clientToServer, t.type = new _s.ProtocolRequestType(t.method);
  })(LP = xr.DocumentColorRequest || (xr.DocumentColorRequest = {}));
  var kP;
  (function (t) {
    t.method = "textDocument/colorPresentation", t.messageDirection = _s.MessageDirection.clientToServer, t.type = new _s.ProtocolRequestType(t.method);
  })(kP = xr.ColorPresentationRequest || (xr.ColorPresentationRequest = {}));
});
var FE = f(Po => {
  "use strict";

  Object.defineProperty(Po, "__esModule", {
    value: !0
  });
  Po.FoldingRangeRequest = void 0;
  var kE = ft(),
    FP;
  (function (t) {
    t.method = "textDocument/foldingRange", t.messageDirection = kE.MessageDirection.clientToServer, t.type = new kE.ProtocolRequestType(t.method);
  })(FP = Po.FoldingRangeRequest || (Po.FoldingRangeRequest = {}));
});
var BE = f(Lo => {
  "use strict";

  Object.defineProperty(Lo, "__esModule", {
    value: !0
  });
  Lo.DeclarationRequest = void 0;
  var UE = ft(),
    UP;
  (function (t) {
    t.method = "textDocument/declaration", t.messageDirection = UE.MessageDirection.clientToServer, t.type = new UE.ProtocolRequestType(t.method);
  })(UP = Lo.DeclarationRequest || (Lo.DeclarationRequest = {}));
});
var GE = f(ko => {
  "use strict";

  Object.defineProperty(ko, "__esModule", {
    value: !0
  });
  ko.SelectionRangeRequest = void 0;
  var qE = ft(),
    BP;
  (function (t) {
    t.method = "textDocument/selectionRange", t.messageDirection = qE.MessageDirection.clientToServer, t.type = new qE.ProtocolRequestType(t.method);
  })(BP = ko.SelectionRangeRequest || (ko.SelectionRangeRequest = {}));
});
var YE = f(Yn => {
  "use strict";

  Object.defineProperty(Yn, "__esModule", {
    value: !0
  });
  Yn.WorkDoneProgressCancelNotification = Yn.WorkDoneProgressCreateRequest = Yn.WorkDoneProgress = void 0;
  var qP = Kr(),
    ps = ft(),
    GP;
  (function (t) {
    t.type = new qP.ProgressType();
    function e(n) {
      return n === t.type;
    }
    t.is = e;
  })(GP = Yn.WorkDoneProgress || (Yn.WorkDoneProgress = {}));
  var YP;
  (function (t) {
    t.method = "window/workDoneProgress/create", t.messageDirection = ps.MessageDirection.serverToClient, t.type = new ps.ProtocolRequestType(t.method);
  })(YP = Yn.WorkDoneProgressCreateRequest || (Yn.WorkDoneProgressCreateRequest = {}));
  var HP;
  (function (t) {
    t.method = "window/workDoneProgress/cancel", t.messageDirection = ps.MessageDirection.clientToServer, t.type = new ps.ProtocolNotificationType(t.method);
  })(HP = Yn.WorkDoneProgressCancelNotification || (Yn.WorkDoneProgressCancelNotification = {}));
});
var HE = f(Hn => {
  "use strict";

  Object.defineProperty(Hn, "__esModule", {
    value: !0
  });
  Hn.CallHierarchyOutgoingCallsRequest = Hn.CallHierarchyIncomingCallsRequest = Hn.CallHierarchyPrepareRequest = void 0;
  var Ai = ft(),
    VP;
  (function (t) {
    t.method = "textDocument/prepareCallHierarchy", t.messageDirection = Ai.MessageDirection.clientToServer, t.type = new Ai.ProtocolRequestType(t.method);
  })(VP = Hn.CallHierarchyPrepareRequest || (Hn.CallHierarchyPrepareRequest = {}));
  var $P;
  (function (t) {
    t.method = "callHierarchy/incomingCalls", t.messageDirection = Ai.MessageDirection.clientToServer, t.type = new Ai.ProtocolRequestType(t.method);
  })($P = Hn.CallHierarchyIncomingCallsRequest || (Hn.CallHierarchyIncomingCallsRequest = {}));
  var WP;
  (function (t) {
    t.method = "callHierarchy/outgoingCalls", t.messageDirection = Ai.MessageDirection.clientToServer, t.type = new Ai.ProtocolRequestType(t.method);
  })(WP = Hn.CallHierarchyOutgoingCallsRequest || (Hn.CallHierarchyOutgoingCallsRequest = {}));
});
var VE = f(At => {
  "use strict";

  Object.defineProperty(At, "__esModule", {
    value: !0
  });
  At.SemanticTokensRefreshRequest = At.SemanticTokensRangeRequest = At.SemanticTokensDeltaRequest = At.SemanticTokensRequest = At.SemanticTokensRegistrationType = At.TokenFormat = void 0;
  var hr = ft(),
    zP;
  (function (t) {
    t.Relative = "relative";
  })(zP = At.TokenFormat || (At.TokenFormat = {}));
  var ms;
  (function (t) {
    t.method = "textDocument/semanticTokens", t.type = new hr.RegistrationType(t.method);
  })(ms = At.SemanticTokensRegistrationType || (At.SemanticTokensRegistrationType = {}));
  var KP;
  (function (t) {
    t.method = "textDocument/semanticTokens/full", t.messageDirection = hr.MessageDirection.clientToServer, t.type = new hr.ProtocolRequestType(t.method), t.registrationMethod = ms.method;
  })(KP = At.SemanticTokensRequest || (At.SemanticTokensRequest = {}));
  var QP;
  (function (t) {
    t.method = "textDocument/semanticTokens/full/delta", t.messageDirection = hr.MessageDirection.clientToServer, t.type = new hr.ProtocolRequestType(t.method), t.registrationMethod = ms.method;
  })(QP = At.SemanticTokensDeltaRequest || (At.SemanticTokensDeltaRequest = {}));
  var XP;
  (function (t) {
    t.method = "textDocument/semanticTokens/range", t.messageDirection = hr.MessageDirection.clientToServer, t.type = new hr.ProtocolRequestType(t.method), t.registrationMethod = ms.method;
  })(XP = At.SemanticTokensRangeRequest || (At.SemanticTokensRangeRequest = {}));
  var ZP;
  (function (t) {
    t.method = "workspace/semanticTokens/refresh", t.messageDirection = hr.MessageDirection.serverToClient, t.type = new hr.ProtocolRequestType0(t.method);
  })(ZP = At.SemanticTokensRefreshRequest || (At.SemanticTokensRefreshRequest = {}));
});
var WE = f(Fo => {
  "use strict";

  Object.defineProperty(Fo, "__esModule", {
    value: !0
  });
  Fo.ShowDocumentRequest = void 0;
  var $E = ft(),
    jP;
  (function (t) {
    t.method = "window/showDocument", t.messageDirection = $E.MessageDirection.serverToClient, t.type = new $E.ProtocolRequestType(t.method);
  })(jP = Fo.ShowDocumentRequest || (Fo.ShowDocumentRequest = {}));
});
var KE = f(Uo => {
  "use strict";

  Object.defineProperty(Uo, "__esModule", {
    value: !0
  });
  Uo.LinkedEditingRangeRequest = void 0;
  var zE = ft(),
    JP;
  (function (t) {
    t.method = "textDocument/linkedEditingRange", t.messageDirection = zE.MessageDirection.clientToServer, t.type = new zE.ProtocolRequestType(t.method);
  })(JP = Uo.LinkedEditingRangeRequest || (Uo.LinkedEditingRangeRequest = {}));
});
var QE = f(Et => {
  "use strict";

  Object.defineProperty(Et, "__esModule", {
    value: !0
  });
  Et.WillDeleteFilesRequest = Et.DidDeleteFilesNotification = Et.DidRenameFilesNotification = Et.WillRenameFilesRequest = Et.DidCreateFilesNotification = Et.WillCreateFilesRequest = Et.FileOperationPatternKind = void 0;
  var wn = ft(),
    eL;
  (function (t) {
    t.file = "file", t.folder = "folder";
  })(eL = Et.FileOperationPatternKind || (Et.FileOperationPatternKind = {}));
  var tL;
  (function (t) {
    t.method = "workspace/willCreateFiles", t.messageDirection = wn.MessageDirection.clientToServer, t.type = new wn.ProtocolRequestType(t.method);
  })(tL = Et.WillCreateFilesRequest || (Et.WillCreateFilesRequest = {}));
  var nL;
  (function (t) {
    t.method = "workspace/didCreateFiles", t.messageDirection = wn.MessageDirection.clientToServer, t.type = new wn.ProtocolNotificationType(t.method);
  })(nL = Et.DidCreateFilesNotification || (Et.DidCreateFilesNotification = {}));
  var rL;
  (function (t) {
    t.method = "workspace/willRenameFiles", t.messageDirection = wn.MessageDirection.clientToServer, t.type = new wn.ProtocolRequestType(t.method);
  })(rL = Et.WillRenameFilesRequest || (Et.WillRenameFilesRequest = {}));
  var iL;
  (function (t) {
    t.method = "workspace/didRenameFiles", t.messageDirection = wn.MessageDirection.clientToServer, t.type = new wn.ProtocolNotificationType(t.method);
  })(iL = Et.DidRenameFilesNotification || (Et.DidRenameFilesNotification = {}));
  var oL;
  (function (t) {
    t.method = "workspace/didDeleteFiles", t.messageDirection = wn.MessageDirection.clientToServer, t.type = new wn.ProtocolNotificationType(t.method);
  })(oL = Et.DidDeleteFilesNotification || (Et.DidDeleteFilesNotification = {}));
  var aL;
  (function (t) {
    t.method = "workspace/willDeleteFiles", t.messageDirection = wn.MessageDirection.clientToServer, t.type = new wn.ProtocolRequestType(t.method);
  })(aL = Et.WillDeleteFilesRequest || (Et.WillDeleteFilesRequest = {}));
});
var ZE = f(Vn => {
  "use strict";

  Object.defineProperty(Vn, "__esModule", {
    value: !0
  });
  Vn.MonikerRequest = Vn.MonikerKind = Vn.UniquenessLevel = void 0;
  var XE = ft(),
    sL;
  (function (t) {
    t.document = "document", t.project = "project", t.group = "group", t.scheme = "scheme", t.global = "global";
  })(sL = Vn.UniquenessLevel || (Vn.UniquenessLevel = {}));
  var cL;
  (function (t) {
    t.$import = "import", t.$export = "export", t.local = "local";
  })(cL = Vn.MonikerKind || (Vn.MonikerKind = {}));
  var lL;
  (function (t) {
    t.method = "textDocument/moniker", t.messageDirection = XE.MessageDirection.clientToServer, t.type = new XE.ProtocolRequestType(t.method);
  })(lL = Vn.MonikerRequest || (Vn.MonikerRequest = {}));
});
var jE = f($n => {
  "use strict";

  Object.defineProperty($n, "__esModule", {
    value: !0
  });
  $n.TypeHierarchySubtypesRequest = $n.TypeHierarchySupertypesRequest = $n.TypeHierarchyPrepareRequest = void 0;
  var Di = ft(),
    dL;
  (function (t) {
    t.method = "textDocument/prepareTypeHierarchy", t.messageDirection = Di.MessageDirection.clientToServer, t.type = new Di.ProtocolRequestType(t.method);
  })(dL = $n.TypeHierarchyPrepareRequest || ($n.TypeHierarchyPrepareRequest = {}));
  var uL;
  (function (t) {
    t.method = "typeHierarchy/supertypes", t.messageDirection = Di.MessageDirection.clientToServer, t.type = new Di.ProtocolRequestType(t.method);
  })(uL = $n.TypeHierarchySupertypesRequest || ($n.TypeHierarchySupertypesRequest = {}));
  var _L;
  (function (t) {
    t.method = "typeHierarchy/subtypes", t.messageDirection = Di.MessageDirection.clientToServer, t.type = new Di.ProtocolRequestType(t.method);
  })(_L = $n.TypeHierarchySubtypesRequest || ($n.TypeHierarchySubtypesRequest = {}));
});
var JE = f(Mr => {
  "use strict";

  Object.defineProperty(Mr, "__esModule", {
    value: !0
  });
  Mr.InlineValueRefreshRequest = Mr.InlineValueRequest = void 0;
  var gs = ft(),
    pL;
  (function (t) {
    t.method = "textDocument/inlineValue", t.messageDirection = gs.MessageDirection.clientToServer, t.type = new gs.ProtocolRequestType(t.method);
  })(pL = Mr.InlineValueRequest || (Mr.InlineValueRequest = {}));
  var mL;
  (function (t) {
    t.method = "workspace/inlineValue/refresh", t.messageDirection = gs.MessageDirection.serverToClient, t.type = new gs.ProtocolRequestType0(t.method);
  })(mL = Mr.InlineValueRefreshRequest || (Mr.InlineValueRefreshRequest = {}));
});
var eS = f(Wn => {
  "use strict";

  Object.defineProperty(Wn, "__esModule", {
    value: !0
  });
  Wn.InlayHintRefreshRequest = Wn.InlayHintResolveRequest = Wn.InlayHintRequest = void 0;
  var wi = ft(),
    gL;
  (function (t) {
    t.method = "textDocument/inlayHint", t.messageDirection = wi.MessageDirection.clientToServer, t.type = new wi.ProtocolRequestType(t.method);
  })(gL = Wn.InlayHintRequest || (Wn.InlayHintRequest = {}));
  var fL;
  (function (t) {
    t.method = "inlayHint/resolve", t.messageDirection = wi.MessageDirection.clientToServer, t.type = new wi.ProtocolRequestType(t.method);
  })(fL = Wn.InlayHintResolveRequest || (Wn.InlayHintResolveRequest = {}));
  var EL;
  (function (t) {
    t.method = "workspace/inlayHint/refresh", t.messageDirection = wi.MessageDirection.serverToClient, t.type = new wi.ProtocolRequestType0(t.method);
  })(EL = Wn.InlayHintRefreshRequest || (Wn.InlayHintRefreshRequest = {}));
});
var nS = f(Vt => {
  "use strict";

  Object.defineProperty(Vt, "__esModule", {
    value: !0
  });
  Vt.DiagnosticRefreshRequest = Vt.WorkspaceDiagnosticRequest = Vt.DocumentDiagnosticRequest = Vt.DocumentDiagnosticReportKind = Vt.DiagnosticServerCancellationData = void 0;
  var tS = Kr(),
    SL = ds(),
    xi = ft(),
    hL;
  (function (t) {
    function e(n) {
      let r = n;
      return r && SL.boolean(r.retriggerRequest);
    }
    t.is = e;
  })(hL = Vt.DiagnosticServerCancellationData || (Vt.DiagnosticServerCancellationData = {}));
  var TL;
  (function (t) {
    t.Full = "full", t.Unchanged = "unchanged";
  })(TL = Vt.DocumentDiagnosticReportKind || (Vt.DocumentDiagnosticReportKind = {}));
  var bL;
  (function (t) {
    t.method = "textDocument/diagnostic", t.messageDirection = xi.MessageDirection.clientToServer, t.type = new xi.ProtocolRequestType(t.method), t.partialResult = new tS.ProgressType();
  })(bL = Vt.DocumentDiagnosticRequest || (Vt.DocumentDiagnosticRequest = {}));
  var CL;
  (function (t) {
    t.method = "workspace/diagnostic", t.messageDirection = xi.MessageDirection.clientToServer, t.type = new xi.ProtocolRequestType(t.method), t.partialResult = new tS.ProgressType();
  })(CL = Vt.WorkspaceDiagnosticRequest || (Vt.WorkspaceDiagnosticRequest = {}));
  var vL;
  (function (t) {
    t.method = "workspace/diagnostic/refresh", t.messageDirection = xi.MessageDirection.serverToClient, t.type = new xi.ProtocolRequestType0(t.method);
  })(vL = Vt.DiagnosticRefreshRequest || (Vt.DiagnosticRefreshRequest = {}));
});
var oS = f(Ye => {
  "use strict";

  Object.defineProperty(Ye, "__esModule", {
    value: !0
  });
  Ye.DidCloseNotebookDocumentNotification = Ye.DidSaveNotebookDocumentNotification = Ye.DidChangeNotebookDocumentNotification = Ye.NotebookCellArrayChange = Ye.DidOpenNotebookDocumentNotification = Ye.NotebookDocumentSyncRegistrationType = Ye.NotebookDocument = Ye.NotebookCell = Ye.ExecutionSummary = Ye.NotebookCellKind = void 0;
  var Bo = (ls(), Ba(cs)),
    zn = ds(),
    tr = ft(),
    rS;
  (function (t) {
    t.Markup = 1, t.Code = 2;
    function e(n) {
      return n === 1 || n === 2;
    }
    t.is = e;
  })(rS = Ye.NotebookCellKind || (Ye.NotebookCellKind = {}));
  var iS;
  (function (t) {
    function e(i, o) {
      let a = {
        executionOrder: i
      };
      return (o === !0 || o === !1) && (a.success = o), a;
    }
    t.create = e;
    function n(i) {
      let o = i;
      return zn.objectLiteral(o) && Bo.uinteger.is(o.executionOrder) && (o.success === void 0 || zn.boolean(o.success));
    }
    t.is = n;
    function r(i, o) {
      return i === o ? !0 : i == null || o === null || o === void 0 ? !1 : i.executionOrder === o.executionOrder && i.success === o.success;
    }
    t.equals = r;
  })(iS = Ye.ExecutionSummary || (Ye.ExecutionSummary = {}));
  var c_;
  (function (t) {
    function e(o, a) {
      return {
        kind: o,
        document: a
      };
    }
    t.create = e;
    function n(o) {
      let a = o;
      return zn.objectLiteral(a) && rS.is(a.kind) && Bo.DocumentUri.is(a.document) && (a.metadata === void 0 || zn.objectLiteral(a.metadata));
    }
    t.is = n;
    function r(o, a) {
      let s = new Set();
      return o.document !== a.document && s.add("document"), o.kind !== a.kind && s.add("kind"), o.executionSummary !== a.executionSummary && s.add("executionSummary"), (o.metadata !== void 0 || a.metadata !== void 0) && !i(o.metadata, a.metadata) && s.add("metadata"), (o.executionSummary !== void 0 || a.executionSummary !== void 0) && !iS.equals(o.executionSummary, a.executionSummary) && s.add("executionSummary"), s;
    }
    t.diff = r;
    function i(o, a) {
      if (o === a) return !0;
      if (o == null || a === null || a === void 0 || typeof o != typeof a || typeof o != "object") return !1;
      let s = Array.isArray(o),
        c = Array.isArray(a);
      if (s !== c) return !1;
      if (s && c) {
        if (o.length !== a.length) return !1;
        for (let l = 0; l < o.length; l++) if (!i(o[l], a[l])) return !1;
      }
      if (zn.objectLiteral(o) && zn.objectLiteral(a)) {
        let l = Object.keys(o),
          d = Object.keys(a);
        if (l.length !== d.length || (l.sort(), d.sort(), !i(l, d))) return !1;
        for (let _ = 0; _ < l.length; _++) {
          let u = l[_];
          if (!i(o[u], a[u])) return !1;
        }
      }
      return !0;
    }
  })(c_ = Ye.NotebookCell || (Ye.NotebookCell = {}));
  var RL;
  (function (t) {
    function e(r, i, o, a) {
      return {
        uri: r,
        notebookType: i,
        version: o,
        cells: a
      };
    }
    t.create = e;
    function n(r) {
      let i = r;
      return zn.objectLiteral(i) && zn.string(i.uri) && Bo.integer.is(i.version) && zn.typedArray(i.cells, c_.is);
    }
    t.is = n;
  })(RL = Ye.NotebookDocument || (Ye.NotebookDocument = {}));
  var qo;
  (function (t) {
    t.method = "notebookDocument/sync", t.messageDirection = tr.MessageDirection.clientToServer, t.type = new tr.RegistrationType(t.method);
  })(qo = Ye.NotebookDocumentSyncRegistrationType || (Ye.NotebookDocumentSyncRegistrationType = {}));
  var yL;
  (function (t) {
    t.method = "notebookDocument/didOpen", t.messageDirection = tr.MessageDirection.clientToServer, t.type = new tr.ProtocolNotificationType(t.method), t.registrationMethod = qo.method;
  })(yL = Ye.DidOpenNotebookDocumentNotification || (Ye.DidOpenNotebookDocumentNotification = {}));
  var OL;
  (function (t) {
    function e(r) {
      let i = r;
      return zn.objectLiteral(i) && Bo.uinteger.is(i.start) && Bo.uinteger.is(i.deleteCount) && (i.cells === void 0 || zn.typedArray(i.cells, c_.is));
    }
    t.is = e;
    function n(r, i, o) {
      let a = {
        start: r,
        deleteCount: i
      };
      return o !== void 0 && (a.cells = o), a;
    }
    t.create = n;
  })(OL = Ye.NotebookCellArrayChange || (Ye.NotebookCellArrayChange = {}));
  var NL;
  (function (t) {
    t.method = "notebookDocument/didChange", t.messageDirection = tr.MessageDirection.clientToServer, t.type = new tr.ProtocolNotificationType(t.method), t.registrationMethod = qo.method;
  })(NL = Ye.DidChangeNotebookDocumentNotification || (Ye.DidChangeNotebookDocumentNotification = {}));
  var IL;
  (function (t) {
    t.method = "notebookDocument/didSave", t.messageDirection = tr.MessageDirection.clientToServer, t.type = new tr.ProtocolNotificationType(t.method), t.registrationMethod = qo.method;
  })(IL = Ye.DidSaveNotebookDocumentNotification || (Ye.DidSaveNotebookDocumentNotification = {}));
  var AL;
  (function (t) {
    t.method = "notebookDocument/didClose", t.messageDirection = tr.MessageDirection.clientToServer, t.type = new tr.ProtocolNotificationType(t.method), t.registrationMethod = qo.method;
  })(AL = Ye.DidCloseNotebookDocumentNotification || (Ye.DidCloseNotebookDocumentNotification = {}));
});