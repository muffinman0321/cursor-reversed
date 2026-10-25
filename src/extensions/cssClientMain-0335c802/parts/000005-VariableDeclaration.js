var Fe = T(wt => {
  "use strict";

  Object.defineProperty(wt, "__esModule", {
    value: !0
  });
  wt.CM = wt.ProtocolNotificationType = wt.ProtocolNotificationType0 = wt.ProtocolRequestType = wt.ProtocolRequestType0 = wt.RegistrationType = wt.MessageDirection = void 0;
  var Di = Gn(),
    Ep;
  (function (n) {
    n.clientToServer = "clientToServer", n.serverToClient = "serverToClient", n.both = "both";
  })(Ep || (wt.MessageDirection = Ep = {}));
  var nl = class {
    ____;
    method;
    constructor(e) {
      this.method = e;
    }
  };
  wt.RegistrationType = nl;
  var rl = class extends Di.RequestType0 {
    __;
    ___;
    ____;
    _pr;
    constructor(e) {
      super(e);
    }
  };
  wt.ProtocolRequestType0 = rl;
  var il = class extends Di.RequestType {
    __;
    ___;
    ____;
    _pr;
    constructor(e) {
      super(e, Di.ParameterStructures.byName);
    }
  };
  wt.ProtocolRequestType = il;
  var sl = class extends Di.NotificationType0 {
    ___;
    ____;
    constructor(e) {
      super(e);
    }
  };
  wt.ProtocolNotificationType0 = sl;
  var ol = class extends Di.NotificationType {
    ___;
    ____;
    constructor(e) {
      super(e, Di.ParameterStructures.byName);
    }
  };
  wt.ProtocolNotificationType = ol;
  var qp;
  (function (n) {
    function e(t, r) {
      return {
        client: t,
        server: r
      };
    }
    n.create = e;
  })(qp || (wt.CM = qp = {}));
});
var Ro = T(an => {
  "use strict";

  Object.defineProperty(an, "__esModule", {
    value: !0
  });
  an.boolean = KC;
  an.string = xp;
  an.number = BC;
  an.error = VC;
  an.func = GC;
  an.array = Mp;
  an.stringArray = XC;
  an.typedArray = JC;
  an.objectLiteral = QC;
  function KC(n) {
    return n === !0 || n === !1;
  }
  function xp(n) {
    return typeof n == "string" || n instanceof String;
  }
  function BC(n) {
    return typeof n == "number" || n instanceof Number;
  }
  function VC(n) {
    return n instanceof Error;
  }
  function GC(n) {
    return typeof n == "function";
  }
  function Mp(n) {
    return Array.isArray(n);
  }
  function XC(n) {
    return Mp(n) && n.every(e => xp(e));
  }
  function JC(n, e) {
    return Array.isArray(n) && n.every(e);
  }
  function QC(n) {
    return n !== null && typeof n == "object";
  }
});
var Np = T(To => {
  "use strict";

  Object.defineProperty(To, "__esModule", {
    value: !0
  });
  To.ImplementationRequest = void 0;
  var al = Fe(),
    Ip;
  (function (n) {
    n.method = "textDocument/implementation", n.messageDirection = al.MessageDirection.clientToServer, n.type = new al.ProtocolRequestType(n.method), n.capabilities = al.CM.create("textDocument.implementation", "implementationProvider");
  })(Ip || (To.ImplementationRequest = Ip = {}));
});
var Fp = T(Oo => {
  "use strict";

  Object.defineProperty(Oo, "__esModule", {
    value: !0
  });
  Oo.TypeDefinitionRequest = void 0;
  var cl = Fe(),
    jp;
  (function (n) {
    n.method = "textDocument/typeDefinition", n.messageDirection = cl.MessageDirection.clientToServer, n.type = new cl.ProtocolRequestType(n.method), n.capabilities = cl.CM.create("textDocument.typeDefinition", "typeDefinitionProvider");
  })(jp || (Oo.TypeDefinitionRequest = jp = {}));
});
var kp = T(Pi => {
  "use strict";

  Object.defineProperty(Pi, "__esModule", {
    value: !0
  });
  Pi.DidChangeWorkspaceFoldersNotification = Pi.WorkspaceFoldersRequest = void 0;
  var Si = Fe(),
    Lp;
  (function (n) {
    n.method = "workspace/workspaceFolders", n.messageDirection = Si.MessageDirection.serverToClient, n.type = new Si.ProtocolRequestType0(n.method), n.capabilities = Si.CM.create("workspace.workspaceFolders", "workspace.workspaceFolders");
  })(Lp || (Pi.WorkspaceFoldersRequest = Lp = {}));
  var Ap;
  (function (n) {
    n.method = "workspace/didChangeWorkspaceFolders", n.messageDirection = Si.MessageDirection.clientToServer, n.type = new Si.ProtocolNotificationType(n.method), n.capabilities = Si.CM.create(void 0, "workspace.workspaceFolders.changeNotifications");
  })(Ap || (Pi.DidChangeWorkspaceFoldersNotification = Ap = {}));
});
var Hp = T(Eo => {
  "use strict";

  Object.defineProperty(Eo, "__esModule", {
    value: !0
  });
  Eo.ConfigurationRequest = void 0;
  var ul = Fe(),
    $p;
  (function (n) {
    n.method = "workspace/configuration", n.messageDirection = ul.MessageDirection.serverToClient, n.type = new ul.ProtocolRequestType(n.method), n.capabilities = ul.CM.create("workspace.configuration", void 0);
  })($p || (Eo.ConfigurationRequest = $p = {}));
});
var zp = T(Ti => {
  "use strict";

  Object.defineProperty(Ti, "__esModule", {
    value: !0
  });
  Ti.ColorPresentationRequest = Ti.DocumentColorRequest = void 0;
  var Ri = Fe(),
    Up;
  (function (n) {
    n.method = "textDocument/documentColor", n.messageDirection = Ri.MessageDirection.clientToServer, n.type = new Ri.ProtocolRequestType(n.method), n.capabilities = Ri.CM.create("textDocument.colorProvider", "colorProvider");
  })(Up || (Ti.DocumentColorRequest = Up = {}));
  var Wp;
  (function (n) {
    n.method = "textDocument/colorPresentation", n.messageDirection = Ri.MessageDirection.clientToServer, n.type = new Ri.ProtocolRequestType(n.method), n.capabilities = Ri.CM.create("textDocument.colorProvider", "colorProvider");
  })(Wp || (Ti.ColorPresentationRequest = Wp = {}));
});
var Vp = T(Ei => {
  "use strict";

  Object.defineProperty(Ei, "__esModule", {
    value: !0
  });
  Ei.FoldingRangeRefreshRequest = Ei.FoldingRangeRequest = void 0;
  var Oi = Fe(),
    Kp;
  (function (n) {
    n.method = "textDocument/foldingRange", n.messageDirection = Oi.MessageDirection.clientToServer, n.type = new Oi.ProtocolRequestType(n.method), n.capabilities = Oi.CM.create("textDocument.foldingRange", "foldingRangeProvider");
  })(Kp || (Ei.FoldingRangeRequest = Kp = {}));
  var Bp;
  (function (n) {
    n.method = "workspace/foldingRange/refresh", n.messageDirection = Oi.MessageDirection.serverToClient, n.type = new Oi.ProtocolRequestType0(n.method), n.capabilities = Oi.CM.create("workspace.foldingRange.refreshSupport", void 0);
  })(Bp || (Ei.FoldingRangeRefreshRequest = Bp = {}));
});
var Xp = T(qo => {
  "use strict";

  Object.defineProperty(qo, "__esModule", {
    value: !0
  });
  qo.DeclarationRequest = void 0;
  var ll = Fe(),
    Gp;
  (function (n) {
    n.method = "textDocument/declaration", n.messageDirection = ll.MessageDirection.clientToServer, n.type = new ll.ProtocolRequestType(n.method), n.capabilities = ll.CM.create("textDocument.declaration", "declarationProvider");
  })(Gp || (qo.DeclarationRequest = Gp = {}));
});
var Qp = T(xo => {
  "use strict";

  Object.defineProperty(xo, "__esModule", {
    value: !0
  });
  xo.SelectionRangeRequest = void 0;
  var dl = Fe(),
    Jp;
  (function (n) {
    n.method = "textDocument/selectionRange", n.messageDirection = dl.MessageDirection.clientToServer, n.type = new dl.ProtocolRequestType(n.method), n.capabilities = dl.CM.create("textDocument.selectionRange", "selectionRangeProvider");
  })(Jp || (xo.SelectionRangeRequest = Jp = {}));
});
var tg = T(Er => {
  "use strict";

  Object.defineProperty(Er, "__esModule", {
    value: !0
  });
  Er.WorkDoneProgressCancelNotification = Er.WorkDoneProgressCreateRequest = Er.WorkDoneProgress = void 0;
  var YC = Gn(),
    fs = Fe(),
    Yp;
  (function (n) {
    n.type = new YC.ProgressType();
    function e(t) {
      return t === n.type;
    }
    n.is = e;
  })(Yp || (Er.WorkDoneProgress = Yp = {}));
  var Zp;
  (function (n) {
    n.method = "window/workDoneProgress/create", n.messageDirection = fs.MessageDirection.serverToClient, n.type = new fs.ProtocolRequestType(n.method), n.capabilities = fs.CM.create("window.workDoneProgress", void 0);
  })(Zp || (Er.WorkDoneProgressCreateRequest = Zp = {}));
  var eg;
  (function (n) {
    n.method = "window/workDoneProgress/cancel", n.messageDirection = fs.MessageDirection.clientToServer, n.type = new fs.ProtocolNotificationType(n.method);
  })(eg || (Er.WorkDoneProgressCancelNotification = eg = {}));
});
var sg = T(qr => {
  "use strict";

  Object.defineProperty(qr, "__esModule", {
    value: !0
  });
  qr.CallHierarchyOutgoingCallsRequest = qr.CallHierarchyIncomingCallsRequest = qr.CallHierarchyPrepareRequest = void 0;
  var Jn = Fe(),
    ng;
  (function (n) {
    n.method = "textDocument/prepareCallHierarchy", n.messageDirection = Jn.MessageDirection.clientToServer, n.type = new Jn.ProtocolRequestType(n.method), n.capabilities = Jn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(ng || (qr.CallHierarchyPrepareRequest = ng = {}));
  var rg;
  (function (n) {
    n.method = "callHierarchy/incomingCalls", n.messageDirection = Jn.MessageDirection.clientToServer, n.type = new Jn.ProtocolRequestType(n.method), n.capabilities = Jn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(rg || (qr.CallHierarchyIncomingCallsRequest = rg = {}));
  var ig;
  (function (n) {
    n.method = "callHierarchy/outgoingCalls", n.messageDirection = Jn.MessageDirection.clientToServer, n.type = new Jn.ProtocolRequestType(n.method), n.capabilities = Jn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(ig || (qr.CallHierarchyOutgoingCallsRequest = ig = {}));
});
var dg = T(jt => {
  "use strict";

  Object.defineProperty(jt, "__esModule", {
    value: !0
  });
  jt.SemanticTokensRefreshRequest = jt.SemanticTokensRangeRequest = jt.SemanticTokensDeltaRequest = jt.SemanticTokensRequest = jt.SemanticTokensRegistrationType = jt.TokenFormat = void 0;
  var zt = Fe(),
    og;
  (function (n) {
    n.Relative = "relative";
  })(og || (jt.TokenFormat = og = {}));
  var hs;
  (function (n) {
    n.method = "textDocument/semanticTokens", n.type = new zt.RegistrationType(n.method);
  })(hs || (jt.SemanticTokensRegistrationType = hs = {}));
  var ag;
  (function (n) {
    n.method = "textDocument/semanticTokens/full", n.messageDirection = zt.MessageDirection.clientToServer, n.type = new zt.ProtocolRequestType(n.method), n.registrationMethod = hs.method, n.capabilities = zt.CM.create("textDocument.semanticTokens", "semanticTokensProvider");
  })(ag || (jt.SemanticTokensRequest = ag = {}));
  var cg;
  (function (n) {
    n.method = "textDocument/semanticTokens/full/delta", n.messageDirection = zt.MessageDirection.clientToServer, n.type = new zt.ProtocolRequestType(n.method), n.registrationMethod = hs.method, n.capabilities = zt.CM.create("textDocument.semanticTokens.requests.full.delta", "semanticTokensProvider.full.delta");
  })(cg || (jt.SemanticTokensDeltaRequest = cg = {}));
  var ug;
  (function (n) {
    n.method = "textDocument/semanticTokens/range", n.messageDirection = zt.MessageDirection.clientToServer, n.type = new zt.ProtocolRequestType(n.method), n.registrationMethod = hs.method, n.capabilities = zt.CM.create("textDocument.semanticTokens.requests.range", "semanticTokensProvider.range");
  })(ug || (jt.SemanticTokensRangeRequest = ug = {}));
  var lg;
  (function (n) {
    n.method = "workspace/semanticTokens/refresh", n.messageDirection = zt.MessageDirection.serverToClient, n.type = new zt.ProtocolRequestType0(n.method), n.capabilities = zt.CM.create("workspace.semanticTokens.refreshSupport", void 0);
  })(lg || (jt.SemanticTokensRefreshRequest = lg = {}));
});
var hg = T(Mo => {
  "use strict";

  Object.defineProperty(Mo, "__esModule", {
    value: !0
  });
  Mo.ShowDocumentRequest = void 0;
  var fl = Fe(),
    fg;
  (function (n) {
    n.method = "window/showDocument", n.messageDirection = fl.MessageDirection.serverToClient, n.type = new fl.ProtocolRequestType(n.method), n.capabilities = fl.CM.create("window.showDocument.support", void 0);
  })(fg || (Mo.ShowDocumentRequest = fg = {}));
});
var gg = T(Io => {
  "use strict";

  Object.defineProperty(Io, "__esModule", {
    value: !0
  });
  Io.LinkedEditingRangeRequest = void 0;
  var hl = Fe(),
    pg;
  (function (n) {
    n.method = "textDocument/linkedEditingRange", n.messageDirection = hl.MessageDirection.clientToServer, n.type = new hl.ProtocolRequestType(n.method), n.capabilities = hl.CM.create("textDocument.linkedEditingRange", "linkedEditingRangeProvider");
  })(pg || (Io.LinkedEditingRangeRequest = pg = {}));
});
var Dg = T(Dt => {
  "use strict";

  Object.defineProperty(Dt, "__esModule", {
    value: !0
  });
  Dt.WillDeleteFilesRequest = Dt.DidDeleteFilesNotification = Dt.DidRenameFilesNotification = Dt.WillRenameFilesRequest = Dt.DidCreateFilesNotification = Dt.WillCreateFilesRequest = Dt.FileOperationPatternKind = void 0;
  var ct = Fe(),
    mg;
  (function (n) {
    n.file = "file", n.folder = "folder";
  })(mg || (Dt.FileOperationPatternKind = mg = {}));
  var _g;
  (function (n) {
    n.method = "workspace/willCreateFiles", n.messageDirection = ct.MessageDirection.clientToServer, n.type = new ct.ProtocolRequestType(n.method), n.capabilities = ct.CM.create("workspace.fileOperations.willCreate", "workspace.fileOperations.willCreate");
  })(_g || (Dt.WillCreateFilesRequest = _g = {}));
  var yg;
  (function (n) {
    n.method = "workspace/didCreateFiles", n.messageDirection = ct.MessageDirection.clientToServer, n.type = new ct.ProtocolNotificationType(n.method), n.capabilities = ct.CM.create("workspace.fileOperations.didCreate", "workspace.fileOperations.didCreate");
  })(yg || (Dt.DidCreateFilesNotification = yg = {}));
  var vg;
  (function (n) {
    n.method = "workspace/willRenameFiles", n.messageDirection = ct.MessageDirection.clientToServer, n.type = new ct.ProtocolRequestType(n.method), n.capabilities = ct.CM.create("workspace.fileOperations.willRename", "workspace.fileOperations.willRename");
  })(vg || (Dt.WillRenameFilesRequest = vg = {}));
  var bg;
  (function (n) {
    n.method = "workspace/didRenameFiles", n.messageDirection = ct.MessageDirection.clientToServer, n.type = new ct.ProtocolNotificationType(n.method), n.capabilities = ct.CM.create("workspace.fileOperations.didRename", "workspace.fileOperations.didRename");
  })(bg || (Dt.DidRenameFilesNotification = bg = {}));
  var Cg;
  (function (n) {
    n.method = "workspace/didDeleteFiles", n.messageDirection = ct.MessageDirection.clientToServer, n.type = new ct.ProtocolNotificationType(n.method), n.capabilities = ct.CM.create("workspace.fileOperations.didDelete", "workspace.fileOperations.didDelete");
  })(Cg || (Dt.DidDeleteFilesNotification = Cg = {}));
  var wg;
  (function (n) {
    n.method = "workspace/willDeleteFiles", n.messageDirection = ct.MessageDirection.clientToServer, n.type = new ct.ProtocolRequestType(n.method), n.capabilities = ct.CM.create("workspace.fileOperations.willDelete", "workspace.fileOperations.willDelete");
  })(wg || (Dt.WillDeleteFilesRequest = wg = {}));
});
var Tg = T(xr => {
  "use strict";

  Object.defineProperty(xr, "__esModule", {
    value: !0
  });
  xr.MonikerRequest = xr.MonikerKind = xr.UniquenessLevel = void 0;
  var pl = Fe(),
    Sg;
  (function (n) {
    n.document = "document", n.project = "project", n.group = "group", n.scheme = "scheme", n.global = "global";
  })(Sg || (xr.UniquenessLevel = Sg = {}));
  var Pg;
  (function (n) {
    n.$import = "import", n.$export = "export", n.local = "local";
  })(Pg || (xr.MonikerKind = Pg = {}));
  var Rg;
  (function (n) {
    n.method = "textDocument/moniker", n.messageDirection = pl.MessageDirection.clientToServer, n.type = new pl.ProtocolRequestType(n.method), n.capabilities = pl.CM.create("textDocument.moniker", "monikerProvider");
  })(Rg || (xr.MonikerRequest = Rg = {}));
});
var xg = T(Mr => {
  "use strict";

  Object.defineProperty(Mr, "__esModule", {
    value: !0
  });
  Mr.TypeHierarchySubtypesRequest = Mr.TypeHierarchySupertypesRequest = Mr.TypeHierarchyPrepareRequest = void 0;
  var Vr = Fe(),
    Og;
  (function (n) {
    n.method = "textDocument/prepareTypeHierarchy", n.messageDirection = Vr.MessageDirection.clientToServer, n.type = new Vr.ProtocolRequestType(n.method), n.capabilities = Vr.CM.create("textDocument.typeHierarchy", "typeHierarchyProvider");
  })(Og || (Mr.TypeHierarchyPrepareRequest = Og = {}));
  var Eg;
  (function (n) {
    n.method = "typeHierarchy/supertypes", n.messageDirection = Vr.MessageDirection.clientToServer, n.type = new Vr.ProtocolRequestType(n.method);
  })(Eg || (Mr.TypeHierarchySupertypesRequest = Eg = {}));
  var qg;
  (function (n) {
    n.method = "typeHierarchy/subtypes", n.messageDirection = Vr.MessageDirection.clientToServer, n.type = new Vr.ProtocolRequestType(n.method);
  })(qg || (Mr.TypeHierarchySubtypesRequest = qg = {}));
});
var Ng = T(xi => {
  "use strict";

  Object.defineProperty(xi, "__esModule", {
    value: !0
  });
  xi.InlineValueRefreshRequest = xi.InlineValueRequest = void 0;
  var qi = Fe(),
    Mg;
  (function (n) {
    n.method = "textDocument/inlineValue", n.messageDirection = qi.MessageDirection.clientToServer, n.type = new qi.ProtocolRequestType(n.method), n.capabilities = qi.CM.create("textDocument.inlineValue", "inlineValueProvider");
  })(Mg || (xi.InlineValueRequest = Mg = {}));
  var Ig;
  (function (n) {
    n.method = "workspace/inlineValue/refresh", n.messageDirection = qi.MessageDirection.serverToClient, n.type = new qi.ProtocolRequestType0(n.method), n.capabilities = qi.CM.create("workspace.inlineValue.refreshSupport", void 0);
  })(Ig || (xi.InlineValueRefreshRequest = Ig = {}));
});
var Ag = T(Ir => {
  "use strict";

  Object.defineProperty(Ir, "__esModule", {
    value: !0
  });
  Ir.InlayHintRefreshRequest = Ir.InlayHintResolveRequest = Ir.InlayHintRequest = void 0;
  var Qn = Fe(),
    jg;
  (function (n) {
    n.method = "textDocument/inlayHint", n.messageDirection = Qn.MessageDirection.clientToServer, n.type = new Qn.ProtocolRequestType(n.method), n.capabilities = Qn.CM.create("textDocument.inlayHint", "inlayHintProvider");
  })(jg || (Ir.InlayHintRequest = jg = {}));
  var Fg;
  (function (n) {
    n.method = "inlayHint/resolve", n.messageDirection = Qn.MessageDirection.clientToServer, n.type = new Qn.ProtocolRequestType(n.method), n.capabilities = Qn.CM.create("textDocument.inlayHint.resolveSupport", "inlayHintProvider.resolveProvider");
  })(Fg || (Ir.InlayHintResolveRequest = Fg = {}));
  var Lg;
  (function (n) {
    n.method = "workspace/inlayHint/refresh", n.messageDirection = Qn.MessageDirection.serverToClient, n.type = new Qn.ProtocolRequestType0(n.method), n.capabilities = Qn.CM.create("workspace.inlayHint.refreshSupport", void 0);
  })(Lg || (Ir.InlayHintRefreshRequest = Lg = {}));
});
var Kg = T(ut => {
  "use strict";

  var ZC = ut && ut.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    ew = ut && ut.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    tw = ut && ut.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && ZC(t, e, r[i]);
        return ew(t, e), t;
      };
    })();
  Object.defineProperty(ut, "__esModule", {
    value: !0
  });
  ut.DiagnosticRefreshRequest = ut.WorkspaceDiagnosticRequest = ut.DocumentDiagnosticRequest = ut.DocumentDiagnosticReportKind = ut.DiagnosticServerCancellationData = void 0;
  var zg = Gn(),
    nw = tw(Ro()),
    Yn = Fe(),
    kg;
  (function (n) {
    function e(t) {
      let r = t;
      return r && nw.boolean(r.retriggerRequest);
    }
    n.is = e;
  })(kg || (ut.DiagnosticServerCancellationData = kg = {}));
  var $g;
  (function (n) {
    n.Full = "full", n.Unchanged = "unchanged";
  })($g || (ut.DocumentDiagnosticReportKind = $g = {}));
  var Hg;
  (function (n) {
    n.method = "textDocument/diagnostic", n.messageDirection = Yn.MessageDirection.clientToServer, n.type = new Yn.ProtocolRequestType(n.method), n.partialResult = new zg.ProgressType(), n.capabilities = Yn.CM.create("textDocument.diagnostic", "diagnosticProvider");
  })(Hg || (ut.DocumentDiagnosticRequest = Hg = {}));
  var Ug;
  (function (n) {
    n.method = "workspace/diagnostic", n.messageDirection = Yn.MessageDirection.clientToServer, n.type = new Yn.ProtocolRequestType(n.method), n.partialResult = new zg.ProgressType(), n.capabilities = Yn.CM.create("workspace.diagnostics", "diagnosticProvider.workspaceDiagnostics");
  })(Ug || (ut.WorkspaceDiagnosticRequest = Ug = {}));
  var Wg;
  (function (n) {
    n.method = "workspace/diagnostic/refresh", n.messageDirection = Yn.MessageDirection.serverToClient, n.type = new Yn.ProtocolRequestType0(n.method), n.capabilities = Yn.CM.create("workspace.diagnostics.refreshSupport", void 0);
  })(Wg || (ut.DiagnosticRefreshRequest = Wg = {}));
});
var Yg = T(Re => {
  "use strict";

  var rw = Re && Re.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    iw = Re && Re.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    sw = Re && Re.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && rw(t, e, r[i]);
        return iw(t, e), t;
      };
    })();
  Object.defineProperty(Re, "__esModule", {
    value: !0
  });
  Re.DidCloseNotebookDocumentNotification = Re.DidSaveNotebookDocumentNotification = Re.DidChangeNotebookDocumentNotification = Re.NotebookCellArrayChange = Re.DidOpenNotebookDocumentNotification = Re.NotebookDocumentSyncRegistrationType = Re.NotebookDocument = Re.NotebookCell = Re.ExecutionSummary = Re.NotebookCellKind = void 0;
  var ps = (Po(), Yi(So)),
    cn = sw(Ro()),
    bn = Fe(),
    gl;
  (function (n) {
    n.Markup = 1, n.Code = 2;
    function e(t) {
      return t === 1 || t === 2;
    }
    n.is = e;
  })(gl || (Re.NotebookCellKind = gl = {}));
  var ml;
  (function (n) {
    function e(i, s) {
      let o = {
        executionOrder: i
      };
      return (s === !0 || s === !1) && (o.success = s), o;
    }
    n.create = e;
    function t(i) {
      let s = i;
      return cn.objectLiteral(s) && ps.uinteger.is(s.executionOrder) && (s.success === void 0 || cn.boolean(s.success));
    }
    n.is = t;
    function r(i, s) {
      return i === s ? !0 : i == null || s === null || s === void 0 ? !1 : i.executionOrder === s.executionOrder && i.success === s.success;
    }
    n.equals = r;
  })(ml || (Re.ExecutionSummary = ml = {}));
  var No;
  (function (n) {
    function e(s, o) {
      return {
        kind: s,
        document: o
      };
    }
    n.create = e;
    function t(s) {
      let o = s;
      return cn.objectLiteral(o) && gl.is(o.kind) && ps.DocumentUri.is(o.document) && (o.metadata === void 0 || cn.objectLiteral(o.metadata));
    }
    n.is = t;
    function r(s, o) {
      let a = new Set();
      return s.document !== o.document && a.add("document"), s.kind !== o.kind && a.add("kind"), s.executionSummary !== o.executionSummary && a.add("executionSummary"), (s.metadata !== void 0 || o.metadata !== void 0) && !i(s.metadata, o.metadata) && a.add("metadata"), (s.executionSummary !== void 0 || o.executionSummary !== void 0) && !ml.equals(s.executionSummary, o.executionSummary) && a.add("executionSummary"), a;
    }
    n.diff = r;
    function i(s, o) {
      if (s === o) return !0;
      if (s == null || o === null || o === void 0 || typeof s != typeof o || typeof s != "object") return !1;
      let a = Array.isArray(s),
        u = Array.isArray(o);
      if (a !== u) return !1;
      if (a && u) {
        if (s.length !== o.length) return !1;
        for (let l = 0; l < s.length; l++) if (!i(s[l], o[l])) return !1;
      }
      if (cn.objectLiteral(s) && cn.objectLiteral(o)) {
        let l = Object.keys(s),
          f = Object.keys(o);
        if (l.length !== f.length || (l.sort(), f.sort(), !i(l, f))) return !1;
        for (let h = 0; h < l.length; h++) {
          let p = l[h];
          if (!i(s[p], o[p])) return !1;
        }
      }
      return !0;
    }
  })(No || (Re.NotebookCell = No = {}));
  var Bg;
  (function (n) {
    function e(r, i, s, o) {
      return {
        uri: r,
        notebookType: i,
        version: s,
        cells: o
      };
    }
    n.create = e;
    function t(r) {
      let i = r;
      return cn.objectLiteral(i) && cn.string(i.uri) && ps.integer.is(i.version) && cn.typedArray(i.cells, No.is);
    }
    n.is = t;
  })(Bg || (Re.NotebookDocument = Bg = {}));
  var Mi;
  (function (n) {
    n.method = "notebookDocument/sync", n.messageDirection = bn.MessageDirection.clientToServer, n.type = new bn.RegistrationType(n.method);
  })(Mi || (Re.NotebookDocumentSyncRegistrationType = Mi = {}));
  var Vg;
  (function (n) {
    n.method = "notebookDocument/didOpen", n.messageDirection = bn.MessageDirection.clientToServer, n.type = new bn.ProtocolNotificationType(n.method), n.registrationMethod = Mi.method;
  })(Vg || (Re.DidOpenNotebookDocumentNotification = Vg = {}));
  var Gg;
  (function (n) {
    function e(r) {
      let i = r;
      return cn.objectLiteral(i) && ps.uinteger.is(i.start) && ps.uinteger.is(i.deleteCount) && (i.cells === void 0 || cn.typedArray(i.cells, No.is));
    }
    n.is = e;
    function t(r, i, s) {
      let o = {
        start: r,
        deleteCount: i
      };
      return s !== void 0 && (o.cells = s), o;
    }
    n.create = t;
  })(Gg || (Re.NotebookCellArrayChange = Gg = {}));
  var Xg;
  (function (n) {
    n.method = "notebookDocument/didChange", n.messageDirection = bn.MessageDirection.clientToServer, n.type = new bn.ProtocolNotificationType(n.method), n.registrationMethod = Mi.method;
  })(Xg || (Re.DidChangeNotebookDocumentNotification = Xg = {}));
  var Jg;
  (function (n) {
    n.method = "notebookDocument/didSave", n.messageDirection = bn.MessageDirection.clientToServer, n.type = new bn.ProtocolNotificationType(n.method), n.registrationMethod = Mi.method;
  })(Jg || (Re.DidSaveNotebookDocumentNotification = Jg = {}));
  var Qg;
  (function (n) {
    n.method = "notebookDocument/didClose", n.messageDirection = bn.MessageDirection.clientToServer, n.type = new bn.ProtocolNotificationType(n.method), n.registrationMethod = Mi.method;
  })(Qg || (Re.DidCloseNotebookDocumentNotification = Qg = {}));
});
var em = T(jo => {
  "use strict";

  Object.defineProperty(jo, "__esModule", {
    value: !0
  });
  jo.InlineCompletionRequest = void 0;
  var _l = Fe(),
    Zg;
  (function (n) {
    n.method = "textDocument/inlineCompletion", n.messageDirection = _l.MessageDirection.clientToServer, n.type = new _l.ProtocolRequestType(n.method), n.capabilities = _l.CM.create("textDocument.inlineCompletion", "inlineCompletionProvider");
  })(Zg || (jo.InlineCompletionRequest = Zg = {}));
});
var rm = T(Ii => {
  "use strict";

  Object.defineProperty(Ii, "__esModule", {
    value: !0
  });
  Ii.TextDocumentContentRefreshRequest = Ii.TextDocumentContentRequest = void 0;
  var gs = Fe(),
    tm;
  (function (n) {
    n.method = "workspace/textDocumentContent", n.messageDirection = gs.MessageDirection.clientToServer, n.type = new gs.ProtocolRequestType(n.method), n.capabilities = gs.CM.create("workspace.textDocumentContent", "workspace.textDocumentContent");
  })(tm || (Ii.TextDocumentContentRequest = tm = {}));
  var nm;
  (function (n) {
    n.method = "workspace/textDocumentContent/refresh", n.messageDirection = gs.MessageDirection.serverToClient, n.type = new gs.ProtocolRequestType(n.method);
  })(nm || (Ii.TextDocumentContentRefreshRequest = nm = {}));
});