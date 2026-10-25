var he = B(Ue => {
  "use strict";

  Object.defineProperty(Ue, "__esModule", {
    value: !0
  });
  Ue.CM = Ue.ProtocolNotificationType = Ue.ProtocolNotificationType0 = Ue.ProtocolRequestType = Ue.ProtocolRequestType0 = Ue.RegistrationType = Ue.MessageDirection = void 0;
  var Vn = jt(),
    il;
  (function (e) {
    e.clientToServer = "clientToServer", e.serverToClient = "serverToClient", e.both = "both";
  })(il || (Ue.MessageDirection = il = {}));
  var Ia = class {
    ____;
    method;
    constructor(t) {
      this.method = t;
    }
  };
  Ue.RegistrationType = Ia;
  var La = class extends Vn.RequestType0 {
    __;
    ___;
    ____;
    _pr;
    constructor(t) {
      super(t);
    }
  };
  Ue.ProtocolRequestType0 = La;
  var Fa = class extends Vn.RequestType {
    __;
    ___;
    ____;
    _pr;
    constructor(t) {
      super(t, Vn.ParameterStructures.byName);
    }
  };
  Ue.ProtocolRequestType = Fa;
  var $a = class extends Vn.NotificationType0 {
    ___;
    ____;
    constructor(t) {
      super(t);
    }
  };
  Ue.ProtocolNotificationType0 = $a;
  var Va = class extends Vn.NotificationType {
    ___;
    ____;
    constructor(t) {
      super(t, Vn.ParameterStructures.byName);
    }
  };
  Ue.ProtocolNotificationType = Va;
  var ol;
  (function (e) {
    function t(n, r) {
      return {
        client: n,
        server: r
      };
    }
    e.create = t;
  })(ol || (Ue.CM = ol = {}));
});
var qi = B(mt => {
  "use strict";

  Object.defineProperty(mt, "__esModule", {
    value: !0
  });
  mt.boolean = Xg;
  mt.string = sl;
  mt.number = Zg;
  mt.error = Qg;
  mt.func = Yg;
  mt.array = al;
  mt.stringArray = Kg;
  mt.typedArray = ey;
  mt.objectLiteral = ty;
  function Xg(e) {
    return e === !0 || e === !1;
  }
  function sl(e) {
    return typeof e == "string" || e instanceof String;
  }
  function Zg(e) {
    return typeof e == "number" || e instanceof Number;
  }
  function Qg(e) {
    return e instanceof Error;
  }
  function Yg(e) {
    return typeof e == "function";
  }
  function al(e) {
    return Array.isArray(e);
  }
  function Kg(e) {
    return al(e) && e.every(t => sl(t));
  }
  function ey(e, t) {
    return Array.isArray(e) && e.every(t);
  }
  function ty(e) {
    return e !== null && typeof e == "object";
  }
});
var ul = B(Ii => {
  "use strict";

  Object.defineProperty(Ii, "__esModule", {
    value: !0
  });
  Ii.ImplementationRequest = void 0;
  var Wa = he(),
    cl;
  (function (e) {
    e.method = "textDocument/implementation", e.messageDirection = Wa.MessageDirection.clientToServer, e.type = new Wa.ProtocolRequestType(e.method), e.capabilities = Wa.CM.create("textDocument.implementation", "implementationProvider");
  })(cl || (Ii.ImplementationRequest = cl = {}));
});
var fl = B(Li => {
  "use strict";

  Object.defineProperty(Li, "__esModule", {
    value: !0
  });
  Li.TypeDefinitionRequest = void 0;
  var Ua = he(),
    ll;
  (function (e) {
    e.method = "textDocument/typeDefinition", e.messageDirection = Ua.MessageDirection.clientToServer, e.type = new Ua.ProtocolRequestType(e.method), e.capabilities = Ua.CM.create("textDocument.typeDefinition", "typeDefinitionProvider");
  })(ll || (Li.TypeDefinitionRequest = ll = {}));
});
var hl = B(Un => {
  "use strict";

  Object.defineProperty(Un, "__esModule", {
    value: !0
  });
  Un.DidChangeWorkspaceFoldersNotification = Un.WorkspaceFoldersRequest = void 0;
  var Wn = he(),
    dl;
  (function (e) {
    e.method = "workspace/workspaceFolders", e.messageDirection = Wn.MessageDirection.serverToClient, e.type = new Wn.ProtocolRequestType0(e.method), e.capabilities = Wn.CM.create("workspace.workspaceFolders", "workspace.workspaceFolders");
  })(dl || (Un.WorkspaceFoldersRequest = dl = {}));
  var pl;
  (function (e) {
    e.method = "workspace/didChangeWorkspaceFolders", e.messageDirection = Wn.MessageDirection.clientToServer, e.type = new Wn.ProtocolNotificationType(e.method), e.capabilities = Wn.CM.create(void 0, "workspace.workspaceFolders.changeNotifications");
  })(pl || (Un.DidChangeWorkspaceFoldersNotification = pl = {}));
});
var gl = B(Fi => {
  "use strict";

  Object.defineProperty(Fi, "__esModule", {
    value: !0
  });
  Fi.ConfigurationRequest = void 0;
  var Ha = he(),
    ml;
  (function (e) {
    e.method = "workspace/configuration", e.messageDirection = Ha.MessageDirection.serverToClient, e.type = new Ha.ProtocolRequestType(e.method), e.capabilities = Ha.CM.create("workspace.configuration", void 0);
  })(ml || (Fi.ConfigurationRequest = ml = {}));
});
var vl = B(Bn => {
  "use strict";

  Object.defineProperty(Bn, "__esModule", {
    value: !0
  });
  Bn.ColorPresentationRequest = Bn.DocumentColorRequest = void 0;
  var Hn = he(),
    yl;
  (function (e) {
    e.method = "textDocument/documentColor", e.messageDirection = Hn.MessageDirection.clientToServer, e.type = new Hn.ProtocolRequestType(e.method), e.capabilities = Hn.CM.create("textDocument.colorProvider", "colorProvider");
  })(yl || (Bn.DocumentColorRequest = yl = {}));
  var bl;
  (function (e) {
    e.method = "textDocument/colorPresentation", e.messageDirection = Hn.MessageDirection.clientToServer, e.type = new Hn.ProtocolRequestType(e.method), e.capabilities = Hn.CM.create("textDocument.colorProvider", "colorProvider");
  })(bl || (Bn.ColorPresentationRequest = bl = {}));
});
var Dl = B(Jn => {
  "use strict";

  Object.defineProperty(Jn, "__esModule", {
    value: !0
  });
  Jn.FoldingRangeRefreshRequest = Jn.FoldingRangeRequest = void 0;
  var zn = he(),
    _l;
  (function (e) {
    e.method = "textDocument/foldingRange", e.messageDirection = zn.MessageDirection.clientToServer, e.type = new zn.ProtocolRequestType(e.method), e.capabilities = zn.CM.create("textDocument.foldingRange", "foldingRangeProvider");
  })(_l || (Jn.FoldingRangeRequest = _l = {}));
  var wl;
  (function (e) {
    e.method = "workspace/foldingRange/refresh", e.messageDirection = zn.MessageDirection.serverToClient, e.type = new zn.ProtocolRequestType0(e.method), e.capabilities = zn.CM.create("workspace.foldingRange.refreshSupport", void 0);
  })(wl || (Jn.FoldingRangeRefreshRequest = wl = {}));
});
var Pl = B($i => {
  "use strict";

  Object.defineProperty($i, "__esModule", {
    value: !0
  });
  $i.DeclarationRequest = void 0;
  var Ba = he(),
    Sl;
  (function (e) {
    e.method = "textDocument/declaration", e.messageDirection = Ba.MessageDirection.clientToServer, e.type = new Ba.ProtocolRequestType(e.method), e.capabilities = Ba.CM.create("textDocument.declaration", "declarationProvider");
  })(Sl || ($i.DeclarationRequest = Sl = {}));
});
var Tl = B(Vi => {
  "use strict";

  Object.defineProperty(Vi, "__esModule", {
    value: !0
  });
  Vi.SelectionRangeRequest = void 0;
  var za = he(),
    xl;
  (function (e) {
    e.method = "textDocument/selectionRange", e.messageDirection = za.MessageDirection.clientToServer, e.type = new za.ProtocolRequestType(e.method), e.capabilities = za.CM.create("textDocument.selectionRange", "selectionRangeProvider");
  })(xl || (Vi.SelectionRangeRequest = xl = {}));
});
var Ml = B(Yt => {
  "use strict";

  Object.defineProperty(Yt, "__esModule", {
    value: !0
  });
  Yt.WorkDoneProgressCancelNotification = Yt.WorkDoneProgressCreateRequest = Yt.WorkDoneProgress = void 0;
  var ny = jt(),
    Or = he(),
    kl;
  (function (e) {
    e.type = new ny.ProgressType();
    function t(n) {
      return n === e.type;
    }
    e.is = t;
  })(kl || (Yt.WorkDoneProgress = kl = {}));
  var Ol;
  (function (e) {
    e.method = "window/workDoneProgress/create", e.messageDirection = Or.MessageDirection.serverToClient, e.type = new Or.ProtocolRequestType(e.method), e.capabilities = Or.CM.create("window.workDoneProgress", void 0);
  })(Ol || (Yt.WorkDoneProgressCreateRequest = Ol = {}));
  var Rl;
  (function (e) {
    e.method = "window/workDoneProgress/cancel", e.messageDirection = Or.MessageDirection.clientToServer, e.type = new Or.ProtocolNotificationType(e.method);
  })(Rl || (Yt.WorkDoneProgressCancelNotification = Rl = {}));
});
var El = B(Kt => {
  "use strict";

  Object.defineProperty(Kt, "__esModule", {
    value: !0
  });
  Kt.CallHierarchyOutgoingCallsRequest = Kt.CallHierarchyIncomingCallsRequest = Kt.CallHierarchyPrepareRequest = void 0;
  var It = he(),
    Nl;
  (function (e) {
    e.method = "textDocument/prepareCallHierarchy", e.messageDirection = It.MessageDirection.clientToServer, e.type = new It.ProtocolRequestType(e.method), e.capabilities = It.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(Nl || (Kt.CallHierarchyPrepareRequest = Nl = {}));
  var Cl;
  (function (e) {
    e.method = "callHierarchy/incomingCalls", e.messageDirection = It.MessageDirection.clientToServer, e.type = new It.ProtocolRequestType(e.method), e.capabilities = It.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(Cl || (Kt.CallHierarchyIncomingCallsRequest = Cl = {}));
  var jl;
  (function (e) {
    e.method = "callHierarchy/outgoingCalls", e.messageDirection = It.MessageDirection.clientToServer, e.type = new It.ProtocolRequestType(e.method), e.capabilities = It.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(jl || (Kt.CallHierarchyOutgoingCallsRequest = jl = {}));
});
var $l = B(Qe => {
  "use strict";

  Object.defineProperty(Qe, "__esModule", {
    value: !0
  });
  Qe.SemanticTokensRefreshRequest = Qe.SemanticTokensRangeRequest = Qe.SemanticTokensDeltaRequest = Qe.SemanticTokensRequest = Qe.SemanticTokensRegistrationType = Qe.TokenFormat = void 0;
  var rt = he(),
    Al;
  (function (e) {
    e.Relative = "relative";
  })(Al || (Qe.TokenFormat = Al = {}));
  var Rr;
  (function (e) {
    e.method = "textDocument/semanticTokens", e.type = new rt.RegistrationType(e.method);
  })(Rr || (Qe.SemanticTokensRegistrationType = Rr = {}));
  var ql;
  (function (e) {
    e.method = "textDocument/semanticTokens/full", e.messageDirection = rt.MessageDirection.clientToServer, e.type = new rt.ProtocolRequestType(e.method), e.registrationMethod = Rr.method, e.capabilities = rt.CM.create("textDocument.semanticTokens", "semanticTokensProvider");
  })(ql || (Qe.SemanticTokensRequest = ql = {}));
  var Il;
  (function (e) {
    e.method = "textDocument/semanticTokens/full/delta", e.messageDirection = rt.MessageDirection.clientToServer, e.type = new rt.ProtocolRequestType(e.method), e.registrationMethod = Rr.method, e.capabilities = rt.CM.create("textDocument.semanticTokens.requests.full.delta", "semanticTokensProvider.full.delta");
  })(Il || (Qe.SemanticTokensDeltaRequest = Il = {}));
  var Ll;
  (function (e) {
    e.method = "textDocument/semanticTokens/range", e.messageDirection = rt.MessageDirection.clientToServer, e.type = new rt.ProtocolRequestType(e.method), e.registrationMethod = Rr.method, e.capabilities = rt.CM.create("textDocument.semanticTokens.requests.range", "semanticTokensProvider.range");
  })(Ll || (Qe.SemanticTokensRangeRequest = Ll = {}));
  var Fl;
  (function (e) {
    e.method = "workspace/semanticTokens/refresh", e.messageDirection = rt.MessageDirection.serverToClient, e.type = new rt.ProtocolRequestType0(e.method), e.capabilities = rt.CM.create("workspace.semanticTokens.refreshSupport", void 0);
  })(Fl || (Qe.SemanticTokensRefreshRequest = Fl = {}));
});
var Wl = B(Wi => {
  "use strict";

  Object.defineProperty(Wi, "__esModule", {
    value: !0
  });
  Wi.ShowDocumentRequest = void 0;
  var Ja = he(),
    Vl;
  (function (e) {
    e.method = "window/showDocument", e.messageDirection = Ja.MessageDirection.serverToClient, e.type = new Ja.ProtocolRequestType(e.method), e.capabilities = Ja.CM.create("window.showDocument.support", void 0);
  })(Vl || (Wi.ShowDocumentRequest = Vl = {}));
});
var Hl = B(Ui => {
  "use strict";

  Object.defineProperty(Ui, "__esModule", {
    value: !0
  });
  Ui.LinkedEditingRangeRequest = void 0;
  var Ga = he(),
    Ul;
  (function (e) {
    e.method = "textDocument/linkedEditingRange", e.messageDirection = Ga.MessageDirection.clientToServer, e.type = new Ga.ProtocolRequestType(e.method), e.capabilities = Ga.CM.create("textDocument.linkedEditingRange", "linkedEditingRangeProvider");
  })(Ul || (Ui.LinkedEditingRangeRequest = Ul = {}));
});
var Yl = B(He => {
  "use strict";

  Object.defineProperty(He, "__esModule", {
    value: !0
  });
  He.WillDeleteFilesRequest = He.DidDeleteFilesNotification = He.DidRenameFilesNotification = He.WillRenameFilesRequest = He.DidCreateFilesNotification = He.WillCreateFilesRequest = He.FileOperationPatternKind = void 0;
  var Me = he(),
    Bl;
  (function (e) {
    e.file = "file", e.folder = "folder";
  })(Bl || (He.FileOperationPatternKind = Bl = {}));
  var zl;
  (function (e) {
    e.method = "workspace/willCreateFiles", e.messageDirection = Me.MessageDirection.clientToServer, e.type = new Me.ProtocolRequestType(e.method), e.capabilities = Me.CM.create("workspace.fileOperations.willCreate", "workspace.fileOperations.willCreate");
  })(zl || (He.WillCreateFilesRequest = zl = {}));
  var Jl;
  (function (e) {
    e.method = "workspace/didCreateFiles", e.messageDirection = Me.MessageDirection.clientToServer, e.type = new Me.ProtocolNotificationType(e.method), e.capabilities = Me.CM.create("workspace.fileOperations.didCreate", "workspace.fileOperations.didCreate");
  })(Jl || (He.DidCreateFilesNotification = Jl = {}));
  var Gl;
  (function (e) {
    e.method = "workspace/willRenameFiles", e.messageDirection = Me.MessageDirection.clientToServer, e.type = new Me.ProtocolRequestType(e.method), e.capabilities = Me.CM.create("workspace.fileOperations.willRename", "workspace.fileOperations.willRename");
  })(Gl || (He.WillRenameFilesRequest = Gl = {}));
  var Xl;
  (function (e) {
    e.method = "workspace/didRenameFiles", e.messageDirection = Me.MessageDirection.clientToServer, e.type = new Me.ProtocolNotificationType(e.method), e.capabilities = Me.CM.create("workspace.fileOperations.didRename", "workspace.fileOperations.didRename");
  })(Xl || (He.DidRenameFilesNotification = Xl = {}));
  var Zl;
  (function (e) {
    e.method = "workspace/didDeleteFiles", e.messageDirection = Me.MessageDirection.clientToServer, e.type = new Me.ProtocolNotificationType(e.method), e.capabilities = Me.CM.create("workspace.fileOperations.didDelete", "workspace.fileOperations.didDelete");
  })(Zl || (He.DidDeleteFilesNotification = Zl = {}));
  var Ql;
  (function (e) {
    e.method = "workspace/willDeleteFiles", e.messageDirection = Me.MessageDirection.clientToServer, e.type = new Me.ProtocolRequestType(e.method), e.capabilities = Me.CM.create("workspace.fileOperations.willDelete", "workspace.fileOperations.willDelete");
  })(Ql || (He.WillDeleteFilesRequest = Ql = {}));
});
var nf = B(en => {
  "use strict";

  Object.defineProperty(en, "__esModule", {
    value: !0
  });
  en.MonikerRequest = en.MonikerKind = en.UniquenessLevel = void 0;
  var Xa = he(),
    Kl;
  (function (e) {
    e.document = "document", e.project = "project", e.group = "group", e.scheme = "scheme", e.global = "global";
  })(Kl || (en.UniquenessLevel = Kl = {}));
  var ef;
  (function (e) {
    e.$import = "import", e.$export = "export", e.local = "local";
  })(ef || (en.MonikerKind = ef = {}));
  var tf;
  (function (e) {
    e.method = "textDocument/moniker", e.messageDirection = Xa.MessageDirection.clientToServer, e.type = new Xa.ProtocolRequestType(e.method), e.capabilities = Xa.CM.create("textDocument.moniker", "monikerProvider");
  })(tf || (en.MonikerRequest = tf = {}));
});
var af = B(tn => {
  "use strict";

  Object.defineProperty(tn, "__esModule", {
    value: !0
  });
  tn.TypeHierarchySubtypesRequest = tn.TypeHierarchySupertypesRequest = tn.TypeHierarchyPrepareRequest = void 0;
  var mn = he(),
    rf;
  (function (e) {
    e.method = "textDocument/prepareTypeHierarchy", e.messageDirection = mn.MessageDirection.clientToServer, e.type = new mn.ProtocolRequestType(e.method), e.capabilities = mn.CM.create("textDocument.typeHierarchy", "typeHierarchyProvider");
  })(rf || (tn.TypeHierarchyPrepareRequest = rf = {}));
  var of;
  (function (e) {
    e.method = "typeHierarchy/supertypes", e.messageDirection = mn.MessageDirection.clientToServer, e.type = new mn.ProtocolRequestType(e.method);
  })(of || (tn.TypeHierarchySupertypesRequest = of = {}));
  var sf;
  (function (e) {
    e.method = "typeHierarchy/subtypes", e.messageDirection = mn.MessageDirection.clientToServer, e.type = new mn.ProtocolRequestType(e.method);
  })(sf || (tn.TypeHierarchySubtypesRequest = sf = {}));
});
var lf = B(Xn => {
  "use strict";

  Object.defineProperty(Xn, "__esModule", {
    value: !0
  });
  Xn.InlineValueRefreshRequest = Xn.InlineValueRequest = void 0;
  var Gn = he(),
    cf;
  (function (e) {
    e.method = "textDocument/inlineValue", e.messageDirection = Gn.MessageDirection.clientToServer, e.type = new Gn.ProtocolRequestType(e.method), e.capabilities = Gn.CM.create("textDocument.inlineValue", "inlineValueProvider");
  })(cf || (Xn.InlineValueRequest = cf = {}));
  var uf;
  (function (e) {
    e.method = "workspace/inlineValue/refresh", e.messageDirection = Gn.MessageDirection.serverToClient, e.type = new Gn.ProtocolRequestType0(e.method), e.capabilities = Gn.CM.create("workspace.inlineValue.refreshSupport", void 0);
  })(uf || (Xn.InlineValueRefreshRequest = uf = {}));
});
var hf = B(nn => {
  "use strict";

  Object.defineProperty(nn, "__esModule", {
    value: !0
  });
  nn.InlayHintRefreshRequest = nn.InlayHintResolveRequest = nn.InlayHintRequest = void 0;
  var Lt = he(),
    ff;
  (function (e) {
    e.method = "textDocument/inlayHint", e.messageDirection = Lt.MessageDirection.clientToServer, e.type = new Lt.ProtocolRequestType(e.method), e.capabilities = Lt.CM.create("textDocument.inlayHint", "inlayHintProvider");
  })(ff || (nn.InlayHintRequest = ff = {}));
  var df;
  (function (e) {
    e.method = "inlayHint/resolve", e.messageDirection = Lt.MessageDirection.clientToServer, e.type = new Lt.ProtocolRequestType(e.method), e.capabilities = Lt.CM.create("textDocument.inlayHint.resolveSupport", "inlayHintProvider.resolveProvider");
  })(df || (nn.InlayHintResolveRequest = df = {}));
  var pf;
  (function (e) {
    e.method = "workspace/inlayHint/refresh", e.messageDirection = Lt.MessageDirection.serverToClient, e.type = new Lt.ProtocolRequestType0(e.method), e.capabilities = Lt.CM.create("workspace.inlayHint.refreshSupport", void 0);
  })(pf || (nn.InlayHintRefreshRequest = pf = {}));
});
var wf = B(Ne => {
  "use strict";

  var ry = Ne && Ne.__createBinding || (Object.create ? (function (e, t, n, r) {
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
    iy = Ne && Ne.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    oy = Ne && Ne.__importStar || (function () {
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
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && ry(n, t, r[i]);
        return iy(n, t), n;
      };
    })();
  Object.defineProperty(Ne, "__esModule", {
    value: !0
  });
  Ne.DiagnosticRefreshRequest = Ne.WorkspaceDiagnosticRequest = Ne.DocumentDiagnosticRequest = Ne.DocumentDiagnosticReportKind = Ne.DiagnosticServerCancellationData = void 0;
  var _f = jt(),
    sy = oy(qi()),
    Ft = he(),
    mf;
  (function (e) {
    function t(n) {
      let r = n;
      return r && sy.boolean(r.retriggerRequest);
    }
    e.is = t;
  })(mf || (Ne.DiagnosticServerCancellationData = mf = {}));
  var gf;
  (function (e) {
    e.Full = "full", e.Unchanged = "unchanged";
  })(gf || (Ne.DocumentDiagnosticReportKind = gf = {}));
  var yf;
  (function (e) {
    e.method = "textDocument/diagnostic", e.messageDirection = Ft.MessageDirection.clientToServer, e.type = new Ft.ProtocolRequestType(e.method), e.partialResult = new _f.ProgressType(), e.capabilities = Ft.CM.create("textDocument.diagnostic", "diagnosticProvider");
  })(yf || (Ne.DocumentDiagnosticRequest = yf = {}));
  var bf;
  (function (e) {
    e.method = "workspace/diagnostic", e.messageDirection = Ft.MessageDirection.clientToServer, e.type = new Ft.ProtocolRequestType(e.method), e.partialResult = new _f.ProgressType(), e.capabilities = Ft.CM.create("workspace.diagnostics", "diagnosticProvider.workspaceDiagnostics");
  })(bf || (Ne.WorkspaceDiagnosticRequest = bf = {}));
  var vf;
  (function (e) {
    e.method = "workspace/diagnostic/refresh", e.messageDirection = Ft.MessageDirection.serverToClient, e.type = new Ft.ProtocolRequestType0(e.method), e.capabilities = Ft.CM.create("workspace.diagnostics.refreshSupport", void 0);
  })(vf || (Ne.DiagnosticRefreshRequest = vf = {}));
});
var Of = B(le => {
  "use strict";

  var ay = le && le.__createBinding || (Object.create ? (function (e, t, n, r) {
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
    cy = le && le.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    uy = le && le.__importStar || (function () {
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
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && ay(n, t, r[i]);
        return cy(n, t), n;
      };
    })();
  Object.defineProperty(le, "__esModule", {
    value: !0
  });
  le.DidCloseNotebookDocumentNotification = le.DidSaveNotebookDocumentNotification = le.DidChangeNotebookDocumentNotification = le.NotebookCellArrayChange = le.DidOpenNotebookDocumentNotification = le.NotebookDocumentSyncRegistrationType = le.NotebookDocument = le.NotebookCell = le.ExecutionSummary = le.NotebookCellKind = void 0;
  var Mr = ($n(), Zo(Ai)),
    gt = uy(qi()),
    St = he(),
    Za;
  (function (e) {
    e.Markup = 1, e.Code = 2;
    function t(n) {
      return n === 1 || n === 2;
    }
    e.is = t;
  })(Za || (le.NotebookCellKind = Za = {}));
  var Qa;
  (function (e) {
    function t(i, o) {
      let s = {
        executionOrder: i
      };
      return (o === !0 || o === !1) && (s.success = o), s;
    }
    e.create = t;
    function n(i) {
      let o = i;
      return gt.objectLiteral(o) && Mr.uinteger.is(o.executionOrder) && (o.success === void 0 || gt.boolean(o.success));
    }
    e.is = n;
    function r(i, o) {
      return i === o ? !0 : i == null || o === null || o === void 0 ? !1 : i.executionOrder === o.executionOrder && i.success === o.success;
    }
    e.equals = r;
  })(Qa || (le.ExecutionSummary = Qa = {}));
  var Hi;
  (function (e) {
    function t(o, s) {
      return {
        kind: o,
        document: s
      };
    }
    e.create = t;
    function n(o) {
      let s = o;
      return gt.objectLiteral(s) && Za.is(s.kind) && Mr.DocumentUri.is(s.document) && (s.metadata === void 0 || gt.objectLiteral(s.metadata));
    }
    e.is = n;
    function r(o, s) {
      let a = new Set();
      return o.document !== s.document && a.add("document"), o.kind !== s.kind && a.add("kind"), o.executionSummary !== s.executionSummary && a.add("executionSummary"), (o.metadata !== void 0 || s.metadata !== void 0) && !i(o.metadata, s.metadata) && a.add("metadata"), (o.executionSummary !== void 0 || s.executionSummary !== void 0) && !Qa.equals(o.executionSummary, s.executionSummary) && a.add("executionSummary"), a;
    }
    e.diff = r;
    function i(o, s) {
      if (o === s) return !0;
      if (o == null || s === null || s === void 0 || typeof o != typeof s || typeof o != "object") return !1;
      let a = Array.isArray(o),
        p = Array.isArray(s);
      if (a !== p) return !1;
      if (a && p) {
        if (o.length !== s.length) return !1;
        for (let c = 0; c < o.length; c++) if (!i(o[c], s[c])) return !1;
      }
      if (gt.objectLiteral(o) && gt.objectLiteral(s)) {
        let c = Object.keys(o),
          l = Object.keys(s);
        if (c.length !== l.length || (c.sort(), l.sort(), !i(c, l))) return !1;
        for (let x = 0; x < c.length; x++) {
          let f = c[x];
          if (!i(o[f], s[f])) return !1;
        }
      }
      return !0;
    }
  })(Hi || (le.NotebookCell = Hi = {}));
  var Df;
  (function (e) {
    function t(r, i, o, s) {
      return {
        uri: r,
        notebookType: i,
        version: o,
        cells: s
      };
    }
    e.create = t;
    function n(r) {
      let i = r;
      return gt.objectLiteral(i) && gt.string(i.uri) && Mr.integer.is(i.version) && gt.typedArray(i.cells, Hi.is);
    }
    e.is = n;
  })(Df || (le.NotebookDocument = Df = {}));
  var Zn;
  (function (e) {
    e.method = "notebookDocument/sync", e.messageDirection = St.MessageDirection.clientToServer, e.type = new St.RegistrationType(e.method);
  })(Zn || (le.NotebookDocumentSyncRegistrationType = Zn = {}));
  var Sf;
  (function (e) {
    e.method = "notebookDocument/didOpen", e.messageDirection = St.MessageDirection.clientToServer, e.type = new St.ProtocolNotificationType(e.method), e.registrationMethod = Zn.method;
  })(Sf || (le.DidOpenNotebookDocumentNotification = Sf = {}));
  var Pf;
  (function (e) {
    function t(r) {
      let i = r;
      return gt.objectLiteral(i) && Mr.uinteger.is(i.start) && Mr.uinteger.is(i.deleteCount) && (i.cells === void 0 || gt.typedArray(i.cells, Hi.is));
    }
    e.is = t;
    function n(r, i, o) {
      let s = {
        start: r,
        deleteCount: i
      };
      return o !== void 0 && (s.cells = o), s;
    }
    e.create = n;
  })(Pf || (le.NotebookCellArrayChange = Pf = {}));
  var xf;
  (function (e) {
    e.method = "notebookDocument/didChange", e.messageDirection = St.MessageDirection.clientToServer, e.type = new St.ProtocolNotificationType(e.method), e.registrationMethod = Zn.method;
  })(xf || (le.DidChangeNotebookDocumentNotification = xf = {}));
  var Tf;
  (function (e) {
    e.method = "notebookDocument/didSave", e.messageDirection = St.MessageDirection.clientToServer, e.type = new St.ProtocolNotificationType(e.method), e.registrationMethod = Zn.method;
  })(Tf || (le.DidSaveNotebookDocumentNotification = Tf = {}));
  var kf;
  (function (e) {
    e.method = "notebookDocument/didClose", e.messageDirection = St.MessageDirection.clientToServer, e.type = new St.ProtocolNotificationType(e.method), e.registrationMethod = Zn.method;
  })(kf || (le.DidCloseNotebookDocumentNotification = kf = {}));
});
var Mf = B(Bi => {
  "use strict";

  Object.defineProperty(Bi, "__esModule", {
    value: !0
  });
  Bi.InlineCompletionRequest = void 0;
  var Ya = he(),
    Rf;
  (function (e) {
    e.method = "textDocument/inlineCompletion", e.messageDirection = Ya.MessageDirection.clientToServer, e.type = new Ya.ProtocolRequestType(e.method), e.capabilities = Ya.CM.create("textDocument.inlineCompletion", "inlineCompletionProvider");
  })(Rf || (Bi.InlineCompletionRequest = Rf = {}));
});
var jf = B(Qn => {
  "use strict";

  Object.defineProperty(Qn, "__esModule", {
    value: !0
  });
  Qn.TextDocumentContentRefreshRequest = Qn.TextDocumentContentRequest = void 0;
  var Nr = he(),
    Nf;
  (function (e) {
    e.method = "workspace/textDocumentContent", e.messageDirection = Nr.MessageDirection.clientToServer, e.type = new Nr.ProtocolRequestType(e.method), e.capabilities = Nr.CM.create("workspace.textDocumentContent", "workspace.textDocumentContent");
  })(Nf || (Qn.TextDocumentContentRequest = Nf = {}));
  var Cf;
  (function (e) {
    e.method = "workspace/textDocumentContent/refresh", e.messageDirection = Nr.MessageDirection.serverToClient, e.type = new Nr.ProtocolRequestType(e.method);
  })(Cf || (Qn.TextDocumentContentRefreshRequest = Cf = {}));
});