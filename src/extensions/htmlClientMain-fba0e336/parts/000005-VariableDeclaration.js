var Le = E(Rt => {
  "use strict";

  Object.defineProperty(Rt, "__esModule", {
    value: !0
  });
  Rt.CM = Rt.ProtocolNotificationType = Rt.ProtocolNotificationType0 = Rt.ProtocolRequestType = Rt.ProtocolRequestType0 = Rt.RegistrationType = Rt.MessageDirection = void 0;
  var wi = Xn(),
    Cp;
  (function (n) {
    n.clientToServer = "clientToServer", n.serverToClient = "serverToClient", n.both = "both";
  })(Cp || (Rt.MessageDirection = Cp = {}));
  var Qu = class {
    ____;
    method;
    constructor(e) {
      this.method = e;
    }
  };
  Rt.RegistrationType = Qu;
  var Yu = class extends wi.RequestType0 {
    __;
    ___;
    ____;
    _pr;
    constructor(e) {
      super(e);
    }
  };
  Rt.ProtocolRequestType0 = Yu;
  var Zu = class extends wi.RequestType {
    __;
    ___;
    ____;
    _pr;
    constructor(e) {
      super(e, wi.ParameterStructures.byName);
    }
  };
  Rt.ProtocolRequestType = Zu;
  var el = class extends wi.NotificationType0 {
    ___;
    ____;
    constructor(e) {
      super(e);
    }
  };
  Rt.ProtocolNotificationType0 = el;
  var tl = class extends wi.NotificationType {
    ___;
    ____;
    constructor(e) {
      super(e, wi.ParameterStructures.byName);
    }
  };
  Rt.ProtocolNotificationType = tl;
  var wp;
  (function (n) {
    function e(t, r) {
      return {
        client: t,
        server: r
      };
    }
    n.create = e;
  })(wp || (Rt.CM = wp = {}));
});
var So = E(un => {
  "use strict";

  Object.defineProperty(un, "__esModule", {
    value: !0
  });
  un.boolean = KC;
  un.string = Dp;
  un.number = BC;
  un.error = VC;
  un.func = GC;
  un.array = Sp;
  un.stringArray = XC;
  un.typedArray = JC;
  un.objectLiteral = QC;
  function KC(n) {
    return n === !0 || n === !1;
  }
  function Dp(n) {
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
  function Sp(n) {
    return Array.isArray(n);
  }
  function XC(n) {
    return Sp(n) && n.every(e => Dp(e));
  }
  function JC(n, e) {
    return Array.isArray(n) && n.every(e);
  }
  function QC(n) {
    return n !== null && typeof n == "object";
  }
});
var Rp = E(Po => {
  "use strict";

  Object.defineProperty(Po, "__esModule", {
    value: !0
  });
  Po.ImplementationRequest = void 0;
  var nl = Le(),
    Pp;
  (function (n) {
    n.method = "textDocument/implementation", n.messageDirection = nl.MessageDirection.clientToServer, n.type = new nl.ProtocolRequestType(n.method), n.capabilities = nl.CM.create("textDocument.implementation", "implementationProvider");
  })(Pp || (Po.ImplementationRequest = Pp = {}));
});
var Op = E(Ro => {
  "use strict";

  Object.defineProperty(Ro, "__esModule", {
    value: !0
  });
  Ro.TypeDefinitionRequest = void 0;
  var rl = Le(),
    Tp;
  (function (n) {
    n.method = "textDocument/typeDefinition", n.messageDirection = rl.MessageDirection.clientToServer, n.type = new rl.ProtocolRequestType(n.method), n.capabilities = rl.CM.create("textDocument.typeDefinition", "typeDefinitionProvider");
  })(Tp || (Ro.TypeDefinitionRequest = Tp = {}));
});
var qp = E(Si => {
  "use strict";

  Object.defineProperty(Si, "__esModule", {
    value: !0
  });
  Si.DidChangeWorkspaceFoldersNotification = Si.WorkspaceFoldersRequest = void 0;
  var Di = Le(),
    Ep;
  (function (n) {
    n.method = "workspace/workspaceFolders", n.messageDirection = Di.MessageDirection.serverToClient, n.type = new Di.ProtocolRequestType0(n.method), n.capabilities = Di.CM.create("workspace.workspaceFolders", "workspace.workspaceFolders");
  })(Ep || (Si.WorkspaceFoldersRequest = Ep = {}));
  var xp;
  (function (n) {
    n.method = "workspace/didChangeWorkspaceFolders", n.messageDirection = Di.MessageDirection.clientToServer, n.type = new Di.ProtocolNotificationType(n.method), n.capabilities = Di.CM.create(void 0, "workspace.workspaceFolders.changeNotifications");
  })(xp || (Si.DidChangeWorkspaceFoldersNotification = xp = {}));
});
var Ip = E(To => {
  "use strict";

  Object.defineProperty(To, "__esModule", {
    value: !0
  });
  To.ConfigurationRequest = void 0;
  var il = Le(),
    Mp;
  (function (n) {
    n.method = "workspace/configuration", n.messageDirection = il.MessageDirection.serverToClient, n.type = new il.ProtocolRequestType(n.method), n.capabilities = il.CM.create("workspace.configuration", void 0);
  })(Mp || (To.ConfigurationRequest = Mp = {}));
});
var Fp = E(Ri => {
  "use strict";

  Object.defineProperty(Ri, "__esModule", {
    value: !0
  });
  Ri.ColorPresentationRequest = Ri.DocumentColorRequest = void 0;
  var Pi = Le(),
    Np;
  (function (n) {
    n.method = "textDocument/documentColor", n.messageDirection = Pi.MessageDirection.clientToServer, n.type = new Pi.ProtocolRequestType(n.method), n.capabilities = Pi.CM.create("textDocument.colorProvider", "colorProvider");
  })(Np || (Ri.DocumentColorRequest = Np = {}));
  var jp;
  (function (n) {
    n.method = "textDocument/colorPresentation", n.messageDirection = Pi.MessageDirection.clientToServer, n.type = new Pi.ProtocolRequestType(n.method), n.capabilities = Pi.CM.create("textDocument.colorProvider", "colorProvider");
  })(jp || (Ri.ColorPresentationRequest = jp = {}));
});
var kp = E(Oi => {
  "use strict";

  Object.defineProperty(Oi, "__esModule", {
    value: !0
  });
  Oi.FoldingRangeRefreshRequest = Oi.FoldingRangeRequest = void 0;
  var Ti = Le(),
    Lp;
  (function (n) {
    n.method = "textDocument/foldingRange", n.messageDirection = Ti.MessageDirection.clientToServer, n.type = new Ti.ProtocolRequestType(n.method), n.capabilities = Ti.CM.create("textDocument.foldingRange", "foldingRangeProvider");
  })(Lp || (Oi.FoldingRangeRequest = Lp = {}));
  var Ap;
  (function (n) {
    n.method = "workspace/foldingRange/refresh", n.messageDirection = Ti.MessageDirection.serverToClient, n.type = new Ti.ProtocolRequestType0(n.method), n.capabilities = Ti.CM.create("workspace.foldingRange.refreshSupport", void 0);
  })(Ap || (Oi.FoldingRangeRefreshRequest = Ap = {}));
});
var Hp = E(Oo => {
  "use strict";

  Object.defineProperty(Oo, "__esModule", {
    value: !0
  });
  Oo.DeclarationRequest = void 0;
  var sl = Le(),
    $p;
  (function (n) {
    n.method = "textDocument/declaration", n.messageDirection = sl.MessageDirection.clientToServer, n.type = new sl.ProtocolRequestType(n.method), n.capabilities = sl.CM.create("textDocument.declaration", "declarationProvider");
  })($p || (Oo.DeclarationRequest = $p = {}));
});
var Wp = E(Eo => {
  "use strict";

  Object.defineProperty(Eo, "__esModule", {
    value: !0
  });
  Eo.SelectionRangeRequest = void 0;
  var ol = Le(),
    Up;
  (function (n) {
    n.method = "textDocument/selectionRange", n.messageDirection = ol.MessageDirection.clientToServer, n.type = new ol.ProtocolRequestType(n.method), n.capabilities = ol.CM.create("textDocument.selectionRange", "selectionRangeProvider");
  })(Up || (Eo.SelectionRangeRequest = Up = {}));
});
var Vp = E(Er => {
  "use strict";

  Object.defineProperty(Er, "__esModule", {
    value: !0
  });
  Er.WorkDoneProgressCancelNotification = Er.WorkDoneProgressCreateRequest = Er.WorkDoneProgress = void 0;
  var YC = Xn(),
    ds = Le(),
    zp;
  (function (n) {
    n.type = new YC.ProgressType();
    function e(t) {
      return t === n.type;
    }
    n.is = e;
  })(zp || (Er.WorkDoneProgress = zp = {}));
  var Kp;
  (function (n) {
    n.method = "window/workDoneProgress/create", n.messageDirection = ds.MessageDirection.serverToClient, n.type = new ds.ProtocolRequestType(n.method), n.capabilities = ds.CM.create("window.workDoneProgress", void 0);
  })(Kp || (Er.WorkDoneProgressCreateRequest = Kp = {}));
  var Bp;
  (function (n) {
    n.method = "window/workDoneProgress/cancel", n.messageDirection = ds.MessageDirection.clientToServer, n.type = new ds.ProtocolNotificationType(n.method);
  })(Bp || (Er.WorkDoneProgressCancelNotification = Bp = {}));
});
var Qp = E(xr => {
  "use strict";

  Object.defineProperty(xr, "__esModule", {
    value: !0
  });
  xr.CallHierarchyOutgoingCallsRequest = xr.CallHierarchyIncomingCallsRequest = xr.CallHierarchyPrepareRequest = void 0;
  var Qn = Le(),
    Gp;
  (function (n) {
    n.method = "textDocument/prepareCallHierarchy", n.messageDirection = Qn.MessageDirection.clientToServer, n.type = new Qn.ProtocolRequestType(n.method), n.capabilities = Qn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(Gp || (xr.CallHierarchyPrepareRequest = Gp = {}));
  var Xp;
  (function (n) {
    n.method = "callHierarchy/incomingCalls", n.messageDirection = Qn.MessageDirection.clientToServer, n.type = new Qn.ProtocolRequestType(n.method), n.capabilities = Qn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(Xp || (xr.CallHierarchyIncomingCallsRequest = Xp = {}));
  var Jp;
  (function (n) {
    n.method = "callHierarchy/outgoingCalls", n.messageDirection = Qn.MessageDirection.clientToServer, n.type = new Qn.ProtocolRequestType(n.method), n.capabilities = Qn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(Jp || (xr.CallHierarchyOutgoingCallsRequest = Jp = {}));
});
var rg = E(At => {
  "use strict";

  Object.defineProperty(At, "__esModule", {
    value: !0
  });
  At.SemanticTokensRefreshRequest = At.SemanticTokensRangeRequest = At.SemanticTokensDeltaRequest = At.SemanticTokensRequest = At.SemanticTokensRegistrationType = At.TokenFormat = void 0;
  var Bt = Le(),
    Yp;
  (function (n) {
    n.Relative = "relative";
  })(Yp || (At.TokenFormat = Yp = {}));
  var fs;
  (function (n) {
    n.method = "textDocument/semanticTokens", n.type = new Bt.RegistrationType(n.method);
  })(fs || (At.SemanticTokensRegistrationType = fs = {}));
  var Zp;
  (function (n) {
    n.method = "textDocument/semanticTokens/full", n.messageDirection = Bt.MessageDirection.clientToServer, n.type = new Bt.ProtocolRequestType(n.method), n.registrationMethod = fs.method, n.capabilities = Bt.CM.create("textDocument.semanticTokens", "semanticTokensProvider");
  })(Zp || (At.SemanticTokensRequest = Zp = {}));
  var eg;
  (function (n) {
    n.method = "textDocument/semanticTokens/full/delta", n.messageDirection = Bt.MessageDirection.clientToServer, n.type = new Bt.ProtocolRequestType(n.method), n.registrationMethod = fs.method, n.capabilities = Bt.CM.create("textDocument.semanticTokens.requests.full.delta", "semanticTokensProvider.full.delta");
  })(eg || (At.SemanticTokensDeltaRequest = eg = {}));
  var tg;
  (function (n) {
    n.method = "textDocument/semanticTokens/range", n.messageDirection = Bt.MessageDirection.clientToServer, n.type = new Bt.ProtocolRequestType(n.method), n.registrationMethod = fs.method, n.capabilities = Bt.CM.create("textDocument.semanticTokens.requests.range", "semanticTokensProvider.range");
  })(tg || (At.SemanticTokensRangeRequest = tg = {}));
  var ng;
  (function (n) {
    n.method = "workspace/semanticTokens/refresh", n.messageDirection = Bt.MessageDirection.serverToClient, n.type = new Bt.ProtocolRequestType0(n.method), n.capabilities = Bt.CM.create("workspace.semanticTokens.refreshSupport", void 0);
  })(ng || (At.SemanticTokensRefreshRequest = ng = {}));
});
var sg = E(xo => {
  "use strict";

  Object.defineProperty(xo, "__esModule", {
    value: !0
  });
  xo.ShowDocumentRequest = void 0;
  var al = Le(),
    ig;
  (function (n) {
    n.method = "window/showDocument", n.messageDirection = al.MessageDirection.serverToClient, n.type = new al.ProtocolRequestType(n.method), n.capabilities = al.CM.create("window.showDocument.support", void 0);
  })(ig || (xo.ShowDocumentRequest = ig = {}));
});
var ag = E(qo => {
  "use strict";

  Object.defineProperty(qo, "__esModule", {
    value: !0
  });
  qo.LinkedEditingRangeRequest = void 0;
  var cl = Le(),
    og;
  (function (n) {
    n.method = "textDocument/linkedEditingRange", n.messageDirection = cl.MessageDirection.clientToServer, n.type = new cl.ProtocolRequestType(n.method), n.capabilities = cl.CM.create("textDocument.linkedEditingRange", "linkedEditingRangeProvider");
  })(og || (qo.LinkedEditingRangeRequest = og = {}));
});
var gg = E(Tt => {
  "use strict";

  Object.defineProperty(Tt, "__esModule", {
    value: !0
  });
  Tt.WillDeleteFilesRequest = Tt.DidDeleteFilesNotification = Tt.DidRenameFilesNotification = Tt.WillRenameFilesRequest = Tt.DidCreateFilesNotification = Tt.WillCreateFilesRequest = Tt.FileOperationPatternKind = void 0;
  var dt = Le(),
    cg;
  (function (n) {
    n.file = "file", n.folder = "folder";
  })(cg || (Tt.FileOperationPatternKind = cg = {}));
  var ug;
  (function (n) {
    n.method = "workspace/willCreateFiles", n.messageDirection = dt.MessageDirection.clientToServer, n.type = new dt.ProtocolRequestType(n.method), n.capabilities = dt.CM.create("workspace.fileOperations.willCreate", "workspace.fileOperations.willCreate");
  })(ug || (Tt.WillCreateFilesRequest = ug = {}));
  var lg;
  (function (n) {
    n.method = "workspace/didCreateFiles", n.messageDirection = dt.MessageDirection.clientToServer, n.type = new dt.ProtocolNotificationType(n.method), n.capabilities = dt.CM.create("workspace.fileOperations.didCreate", "workspace.fileOperations.didCreate");
  })(lg || (Tt.DidCreateFilesNotification = lg = {}));
  var dg;
  (function (n) {
    n.method = "workspace/willRenameFiles", n.messageDirection = dt.MessageDirection.clientToServer, n.type = new dt.ProtocolRequestType(n.method), n.capabilities = dt.CM.create("workspace.fileOperations.willRename", "workspace.fileOperations.willRename");
  })(dg || (Tt.WillRenameFilesRequest = dg = {}));
  var fg;
  (function (n) {
    n.method = "workspace/didRenameFiles", n.messageDirection = dt.MessageDirection.clientToServer, n.type = new dt.ProtocolNotificationType(n.method), n.capabilities = dt.CM.create("workspace.fileOperations.didRename", "workspace.fileOperations.didRename");
  })(fg || (Tt.DidRenameFilesNotification = fg = {}));
  var hg;
  (function (n) {
    n.method = "workspace/didDeleteFiles", n.messageDirection = dt.MessageDirection.clientToServer, n.type = new dt.ProtocolNotificationType(n.method), n.capabilities = dt.CM.create("workspace.fileOperations.didDelete", "workspace.fileOperations.didDelete");
  })(hg || (Tt.DidDeleteFilesNotification = hg = {}));
  var pg;
  (function (n) {
    n.method = "workspace/willDeleteFiles", n.messageDirection = dt.MessageDirection.clientToServer, n.type = new dt.ProtocolRequestType(n.method), n.capabilities = dt.CM.create("workspace.fileOperations.willDelete", "workspace.fileOperations.willDelete");
  })(pg || (Tt.WillDeleteFilesRequest = pg = {}));
});
var vg = E(qr => {
  "use strict";

  Object.defineProperty(qr, "__esModule", {
    value: !0
  });
  qr.MonikerRequest = qr.MonikerKind = qr.UniquenessLevel = void 0;
  var ul = Le(),
    mg;
  (function (n) {
    n.document = "document", n.project = "project", n.group = "group", n.scheme = "scheme", n.global = "global";
  })(mg || (qr.UniquenessLevel = mg = {}));
  var yg;
  (function (n) {
    n.$import = "import", n.$export = "export", n.local = "local";
  })(yg || (qr.MonikerKind = yg = {}));
  var _g;
  (function (n) {
    n.method = "textDocument/moniker", n.messageDirection = ul.MessageDirection.clientToServer, n.type = new ul.ProtocolRequestType(n.method), n.capabilities = ul.CM.create("textDocument.moniker", "monikerProvider");
  })(_g || (qr.MonikerRequest = _g = {}));
});
var Dg = E(Mr => {
  "use strict";

  Object.defineProperty(Mr, "__esModule", {
    value: !0
  });
  Mr.TypeHierarchySubtypesRequest = Mr.TypeHierarchySupertypesRequest = Mr.TypeHierarchyPrepareRequest = void 0;
  var Br = Le(),
    bg;
  (function (n) {
    n.method = "textDocument/prepareTypeHierarchy", n.messageDirection = Br.MessageDirection.clientToServer, n.type = new Br.ProtocolRequestType(n.method), n.capabilities = Br.CM.create("textDocument.typeHierarchy", "typeHierarchyProvider");
  })(bg || (Mr.TypeHierarchyPrepareRequest = bg = {}));
  var Cg;
  (function (n) {
    n.method = "typeHierarchy/supertypes", n.messageDirection = Br.MessageDirection.clientToServer, n.type = new Br.ProtocolRequestType(n.method);
  })(Cg || (Mr.TypeHierarchySupertypesRequest = Cg = {}));
  var wg;
  (function (n) {
    n.method = "typeHierarchy/subtypes", n.messageDirection = Br.MessageDirection.clientToServer, n.type = new Br.ProtocolRequestType(n.method);
  })(wg || (Mr.TypeHierarchySubtypesRequest = wg = {}));
});
var Rg = E(xi => {
  "use strict";

  Object.defineProperty(xi, "__esModule", {
    value: !0
  });
  xi.InlineValueRefreshRequest = xi.InlineValueRequest = void 0;
  var Ei = Le(),
    Sg;
  (function (n) {
    n.method = "textDocument/inlineValue", n.messageDirection = Ei.MessageDirection.clientToServer, n.type = new Ei.ProtocolRequestType(n.method), n.capabilities = Ei.CM.create("textDocument.inlineValue", "inlineValueProvider");
  })(Sg || (xi.InlineValueRequest = Sg = {}));
  var Pg;
  (function (n) {
    n.method = "workspace/inlineValue/refresh", n.messageDirection = Ei.MessageDirection.serverToClient, n.type = new Ei.ProtocolRequestType0(n.method), n.capabilities = Ei.CM.create("workspace.inlineValue.refreshSupport", void 0);
  })(Pg || (xi.InlineValueRefreshRequest = Pg = {}));
});
var xg = E(Ir => {
  "use strict";

  Object.defineProperty(Ir, "__esModule", {
    value: !0
  });
  Ir.InlayHintRefreshRequest = Ir.InlayHintResolveRequest = Ir.InlayHintRequest = void 0;
  var Yn = Le(),
    Tg;
  (function (n) {
    n.method = "textDocument/inlayHint", n.messageDirection = Yn.MessageDirection.clientToServer, n.type = new Yn.ProtocolRequestType(n.method), n.capabilities = Yn.CM.create("textDocument.inlayHint", "inlayHintProvider");
  })(Tg || (Ir.InlayHintRequest = Tg = {}));
  var Og;
  (function (n) {
    n.method = "inlayHint/resolve", n.messageDirection = Yn.MessageDirection.clientToServer, n.type = new Yn.ProtocolRequestType(n.method), n.capabilities = Yn.CM.create("textDocument.inlayHint.resolveSupport", "inlayHintProvider.resolveProvider");
  })(Og || (Ir.InlayHintResolveRequest = Og = {}));
  var Eg;
  (function (n) {
    n.method = "workspace/inlayHint/refresh", n.messageDirection = Yn.MessageDirection.serverToClient, n.type = new Yn.ProtocolRequestType0(n.method), n.capabilities = Yn.CM.create("workspace.inlayHint.refreshSupport", void 0);
  })(Eg || (Ir.InlayHintRefreshRequest = Eg = {}));
});
var Lg = E(ft => {
  "use strict";

  var ZC = ft && ft.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    ew = ft && ft.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    tw = ft && ft.__importStar || (function () {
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
  Object.defineProperty(ft, "__esModule", {
    value: !0
  });
  ft.DiagnosticRefreshRequest = ft.WorkspaceDiagnosticRequest = ft.DocumentDiagnosticRequest = ft.DocumentDiagnosticReportKind = ft.DiagnosticServerCancellationData = void 0;
  var Fg = Xn(),
    nw = tw(So()),
    Zn = Le(),
    qg;
  (function (n) {
    function e(t) {
      let r = t;
      return r && nw.boolean(r.retriggerRequest);
    }
    n.is = e;
  })(qg || (ft.DiagnosticServerCancellationData = qg = {}));
  var Mg;
  (function (n) {
    n.Full = "full", n.Unchanged = "unchanged";
  })(Mg || (ft.DocumentDiagnosticReportKind = Mg = {}));
  var Ig;
  (function (n) {
    n.method = "textDocument/diagnostic", n.messageDirection = Zn.MessageDirection.clientToServer, n.type = new Zn.ProtocolRequestType(n.method), n.partialResult = new Fg.ProgressType(), n.capabilities = Zn.CM.create("textDocument.diagnostic", "diagnosticProvider");
  })(Ig || (ft.DocumentDiagnosticRequest = Ig = {}));
  var Ng;
  (function (n) {
    n.method = "workspace/diagnostic", n.messageDirection = Zn.MessageDirection.clientToServer, n.type = new Zn.ProtocolRequestType(n.method), n.partialResult = new Fg.ProgressType(), n.capabilities = Zn.CM.create("workspace.diagnostics", "diagnosticProvider.workspaceDiagnostics");
  })(Ng || (ft.WorkspaceDiagnosticRequest = Ng = {}));
  var jg;
  (function (n) {
    n.method = "workspace/diagnostic/refresh", n.messageDirection = Zn.MessageDirection.serverToClient, n.type = new Zn.ProtocolRequestType0(n.method), n.capabilities = Zn.CM.create("workspace.diagnostics.refreshSupport", void 0);
  })(jg || (ft.DiagnosticRefreshRequest = jg = {}));
});
var zg = E(Te => {
  "use strict";

  var rw = Te && Te.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    iw = Te && Te.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    sw = Te && Te.__importStar || (function () {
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
  Object.defineProperty(Te, "__esModule", {
    value: !0
  });
  Te.DidCloseNotebookDocumentNotification = Te.DidSaveNotebookDocumentNotification = Te.DidChangeNotebookDocumentNotification = Te.NotebookCellArrayChange = Te.DidOpenNotebookDocumentNotification = Te.NotebookDocumentSyncRegistrationType = Te.NotebookDocument = Te.NotebookCell = Te.ExecutionSummary = Te.NotebookCellKind = void 0;
  var hs = (Do(), Qi(wo)),
    ln = sw(So()),
    Cn = Le(),
    ll;
  (function (n) {
    n.Markup = 1, n.Code = 2;
    function e(t) {
      return t === 1 || t === 2;
    }
    n.is = e;
  })(ll || (Te.NotebookCellKind = ll = {}));
  var dl;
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
      return ln.objectLiteral(s) && hs.uinteger.is(s.executionOrder) && (s.success === void 0 || ln.boolean(s.success));
    }
    n.is = t;
    function r(i, s) {
      return i === s ? !0 : i == null || s === null || s === void 0 ? !1 : i.executionOrder === s.executionOrder && i.success === s.success;
    }
    n.equals = r;
  })(dl || (Te.ExecutionSummary = dl = {}));
  var Mo;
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
      return ln.objectLiteral(o) && ll.is(o.kind) && hs.DocumentUri.is(o.document) && (o.metadata === void 0 || ln.objectLiteral(o.metadata));
    }
    n.is = t;
    function r(s, o) {
      let a = new Set();
      return s.document !== o.document && a.add("document"), s.kind !== o.kind && a.add("kind"), s.executionSummary !== o.executionSummary && a.add("executionSummary"), (s.metadata !== void 0 || o.metadata !== void 0) && !i(s.metadata, o.metadata) && a.add("metadata"), (s.executionSummary !== void 0 || o.executionSummary !== void 0) && !dl.equals(s.executionSummary, o.executionSummary) && a.add("executionSummary"), a;
    }
    n.diff = r;
    function i(s, o) {
      if (s === o) return !0;
      if (s == null || o === null || o === void 0 || typeof s != typeof o || typeof s != "object") return !1;
      let a = Array.isArray(s),
        c = Array.isArray(o);
      if (a !== c) return !1;
      if (a && c) {
        if (s.length !== o.length) return !1;
        for (let u = 0; u < s.length; u++) if (!i(s[u], o[u])) return !1;
      }
      if (ln.objectLiteral(s) && ln.objectLiteral(o)) {
        let u = Object.keys(s),
          f = Object.keys(o);
        if (u.length !== f.length || (u.sort(), f.sort(), !i(u, f))) return !1;
        for (let p = 0; p < u.length; p++) {
          let h = u[p];
          if (!i(s[h], o[h])) return !1;
        }
      }
      return !0;
    }
  })(Mo || (Te.NotebookCell = Mo = {}));
  var Ag;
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
      return ln.objectLiteral(i) && ln.string(i.uri) && hs.integer.is(i.version) && ln.typedArray(i.cells, Mo.is);
    }
    n.is = t;
  })(Ag || (Te.NotebookDocument = Ag = {}));
  var qi;
  (function (n) {
    n.method = "notebookDocument/sync", n.messageDirection = Cn.MessageDirection.clientToServer, n.type = new Cn.RegistrationType(n.method);
  })(qi || (Te.NotebookDocumentSyncRegistrationType = qi = {}));
  var kg;
  (function (n) {
    n.method = "notebookDocument/didOpen", n.messageDirection = Cn.MessageDirection.clientToServer, n.type = new Cn.ProtocolNotificationType(n.method), n.registrationMethod = qi.method;
  })(kg || (Te.DidOpenNotebookDocumentNotification = kg = {}));
  var $g;
  (function (n) {
    function e(r) {
      let i = r;
      return ln.objectLiteral(i) && hs.uinteger.is(i.start) && hs.uinteger.is(i.deleteCount) && (i.cells === void 0 || ln.typedArray(i.cells, Mo.is));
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
  })($g || (Te.NotebookCellArrayChange = $g = {}));
  var Hg;
  (function (n) {
    n.method = "notebookDocument/didChange", n.messageDirection = Cn.MessageDirection.clientToServer, n.type = new Cn.ProtocolNotificationType(n.method), n.registrationMethod = qi.method;
  })(Hg || (Te.DidChangeNotebookDocumentNotification = Hg = {}));
  var Ug;
  (function (n) {
    n.method = "notebookDocument/didSave", n.messageDirection = Cn.MessageDirection.clientToServer, n.type = new Cn.ProtocolNotificationType(n.method), n.registrationMethod = qi.method;
  })(Ug || (Te.DidSaveNotebookDocumentNotification = Ug = {}));
  var Wg;
  (function (n) {
    n.method = "notebookDocument/didClose", n.messageDirection = Cn.MessageDirection.clientToServer, n.type = new Cn.ProtocolNotificationType(n.method), n.registrationMethod = qi.method;
  })(Wg || (Te.DidCloseNotebookDocumentNotification = Wg = {}));
});
var Bg = E(Io => {
  "use strict";

  Object.defineProperty(Io, "__esModule", {
    value: !0
  });
  Io.InlineCompletionRequest = void 0;
  var fl = Le(),
    Kg;
  (function (n) {
    n.method = "textDocument/inlineCompletion", n.messageDirection = fl.MessageDirection.clientToServer, n.type = new fl.ProtocolRequestType(n.method), n.capabilities = fl.CM.create("textDocument.inlineCompletion", "inlineCompletionProvider");
  })(Kg || (Io.InlineCompletionRequest = Kg = {}));
});
var Xg = E(Mi => {
  "use strict";

  Object.defineProperty(Mi, "__esModule", {
    value: !0
  });
  Mi.TextDocumentContentRefreshRequest = Mi.TextDocumentContentRequest = void 0;
  var ps = Le(),
    Vg;
  (function (n) {
    n.method = "workspace/textDocumentContent", n.messageDirection = ps.MessageDirection.clientToServer, n.type = new ps.ProtocolRequestType(n.method), n.capabilities = ps.CM.create("workspace.textDocumentContent", "workspace.textDocumentContent");
  })(Vg || (Mi.TextDocumentContentRequest = Vg = {}));
  var Gg;
  (function (n) {
    n.method = "workspace/textDocumentContent/refresh", n.messageDirection = ps.MessageDirection.serverToClient, n.type = new ps.ProtocolRequestType(n.method);
  })(Gg || (Mi.TextDocumentContentRefreshRequest = Gg = {}));
});