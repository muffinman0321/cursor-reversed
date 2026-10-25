var Ne = I(St => {
  "use strict";

  Object.defineProperty(St, "__esModule", {
    value: !0
  });
  St.CM = St.ProtocolNotificationType = St.ProtocolNotificationType0 = St.ProtocolRequestType = St.ProtocolRequestType0 = St.RegistrationType = St.MessageDirection = void 0;
  var Si = Vn(),
    Ep;
  (function (n) {
    n.clientToServer = "clientToServer", n.serverToClient = "serverToClient", n.both = "both";
  })(Ep || (St.MessageDirection = Ep = {}));
  var il = class {
    ____;
    method;
    constructor(e) {
      this.method = e;
    }
  };
  St.RegistrationType = il;
  var sl = class extends Si.RequestType0 {
    __;
    ___;
    ____;
    _pr;
    constructor(e) {
      super(e);
    }
  };
  St.ProtocolRequestType0 = sl;
  var ol = class extends Si.RequestType {
    __;
    ___;
    ____;
    _pr;
    constructor(e) {
      super(e, Si.ParameterStructures.byName);
    }
  };
  St.ProtocolRequestType = ol;
  var al = class extends Si.NotificationType0 {
    ___;
    ____;
    constructor(e) {
      super(e);
    }
  };
  St.ProtocolNotificationType0 = al;
  var cl = class extends Si.NotificationType {
    ___;
    ____;
    constructor(e) {
      super(e, Si.ParameterStructures.byName);
    }
  };
  St.ProtocolNotificationType = cl;
  var xp;
  (function (n) {
    function e(t, r) {
      return {
        client: t,
        server: r
      };
    }
    n.create = e;
  })(xp || (St.CM = xp = {}));
});
var Oo = I(sn => {
  "use strict";

  Object.defineProperty(sn, "__esModule", {
    value: !0
  });
  sn.boolean = ew;
  sn.string = qp;
  sn.number = tw;
  sn.error = nw;
  sn.func = rw;
  sn.array = Mp;
  sn.stringArray = iw;
  sn.typedArray = sw;
  sn.objectLiteral = ow;
  function ew(n) {
    return n === !0 || n === !1;
  }
  function qp(n) {
    return typeof n == "string" || n instanceof String;
  }
  function tw(n) {
    return typeof n == "number" || n instanceof Number;
  }
  function nw(n) {
    return n instanceof Error;
  }
  function rw(n) {
    return typeof n == "function";
  }
  function Mp(n) {
    return Array.isArray(n);
  }
  function iw(n) {
    return Mp(n) && n.every(e => qp(e));
  }
  function sw(n, e) {
    return Array.isArray(n) && n.every(e);
  }
  function ow(n) {
    return n !== null && typeof n == "object";
  }
});
var jp = I(Eo => {
  "use strict";

  Object.defineProperty(Eo, "__esModule", {
    value: !0
  });
  Eo.ImplementationRequest = void 0;
  var ul = Ne(),
    Ip;
  (function (n) {
    n.method = "textDocument/implementation", n.messageDirection = ul.MessageDirection.clientToServer, n.type = new ul.ProtocolRequestType(n.method), n.capabilities = ul.CM.create("textDocument.implementation", "implementationProvider");
  })(Ip || (Eo.ImplementationRequest = Ip = {}));
});
var Fp = I(xo => {
  "use strict";

  Object.defineProperty(xo, "__esModule", {
    value: !0
  });
  xo.TypeDefinitionRequest = void 0;
  var ll = Ne(),
    Np;
  (function (n) {
    n.method = "textDocument/typeDefinition", n.messageDirection = ll.MessageDirection.clientToServer, n.type = new ll.ProtocolRequestType(n.method), n.capabilities = ll.CM.create("textDocument.typeDefinition", "typeDefinitionProvider");
  })(Np || (xo.TypeDefinitionRequest = Np = {}));
});
var kp = I(Pi => {
  "use strict";

  Object.defineProperty(Pi, "__esModule", {
    value: !0
  });
  Pi.DidChangeWorkspaceFoldersNotification = Pi.WorkspaceFoldersRequest = void 0;
  var Di = Ne(),
    Lp;
  (function (n) {
    n.method = "workspace/workspaceFolders", n.messageDirection = Di.MessageDirection.serverToClient, n.type = new Di.ProtocolRequestType0(n.method), n.capabilities = Di.CM.create("workspace.workspaceFolders", "workspace.workspaceFolders");
  })(Lp || (Pi.WorkspaceFoldersRequest = Lp = {}));
  var Ap;
  (function (n) {
    n.method = "workspace/didChangeWorkspaceFolders", n.messageDirection = Di.MessageDirection.clientToServer, n.type = new Di.ProtocolNotificationType(n.method), n.capabilities = Di.CM.create(void 0, "workspace.workspaceFolders.changeNotifications");
  })(Ap || (Pi.DidChangeWorkspaceFoldersNotification = Ap = {}));
});
var Hp = I(qo => {
  "use strict";

  Object.defineProperty(qo, "__esModule", {
    value: !0
  });
  qo.ConfigurationRequest = void 0;
  var dl = Ne(),
    $p;
  (function (n) {
    n.method = "workspace/configuration", n.messageDirection = dl.MessageDirection.serverToClient, n.type = new dl.ProtocolRequestType(n.method), n.capabilities = dl.CM.create("workspace.configuration", void 0);
  })($p || (qo.ConfigurationRequest = $p = {}));
});
var zp = I(Ti => {
  "use strict";

  Object.defineProperty(Ti, "__esModule", {
    value: !0
  });
  Ti.ColorPresentationRequest = Ti.DocumentColorRequest = void 0;
  var Ri = Ne(),
    Up;
  (function (n) {
    n.method = "textDocument/documentColor", n.messageDirection = Ri.MessageDirection.clientToServer, n.type = new Ri.ProtocolRequestType(n.method), n.capabilities = Ri.CM.create("textDocument.colorProvider", "colorProvider");
  })(Up || (Ti.DocumentColorRequest = Up = {}));
  var Wp;
  (function (n) {
    n.method = "textDocument/colorPresentation", n.messageDirection = Ri.MessageDirection.clientToServer, n.type = new Ri.ProtocolRequestType(n.method), n.capabilities = Ri.CM.create("textDocument.colorProvider", "colorProvider");
  })(Wp || (Ti.ColorPresentationRequest = Wp = {}));
});
var Gp = I(Ei => {
  "use strict";

  Object.defineProperty(Ei, "__esModule", {
    value: !0
  });
  Ei.FoldingRangeRefreshRequest = Ei.FoldingRangeRequest = void 0;
  var Oi = Ne(),
    Kp;
  (function (n) {
    n.method = "textDocument/foldingRange", n.messageDirection = Oi.MessageDirection.clientToServer, n.type = new Oi.ProtocolRequestType(n.method), n.capabilities = Oi.CM.create("textDocument.foldingRange", "foldingRangeProvider");
  })(Kp || (Ei.FoldingRangeRequest = Kp = {}));
  var Bp;
  (function (n) {
    n.method = "workspace/foldingRange/refresh", n.messageDirection = Oi.MessageDirection.serverToClient, n.type = new Oi.ProtocolRequestType0(n.method), n.capabilities = Oi.CM.create("workspace.foldingRange.refreshSupport", void 0);
  })(Bp || (Ei.FoldingRangeRefreshRequest = Bp = {}));
});
var Xp = I(Mo => {
  "use strict";

  Object.defineProperty(Mo, "__esModule", {
    value: !0
  });
  Mo.DeclarationRequest = void 0;
  var fl = Ne(),
    Vp;
  (function (n) {
    n.method = "textDocument/declaration", n.messageDirection = fl.MessageDirection.clientToServer, n.type = new fl.ProtocolRequestType(n.method), n.capabilities = fl.CM.create("textDocument.declaration", "declarationProvider");
  })(Vp || (Mo.DeclarationRequest = Vp = {}));
});
var Qp = I(Io => {
  "use strict";

  Object.defineProperty(Io, "__esModule", {
    value: !0
  });
  Io.SelectionRangeRequest = void 0;
  var hl = Ne(),
    Jp;
  (function (n) {
    n.method = "textDocument/selectionRange", n.messageDirection = hl.MessageDirection.clientToServer, n.type = new hl.ProtocolRequestType(n.method), n.capabilities = hl.CM.create("textDocument.selectionRange", "selectionRangeProvider");
  })(Jp || (Io.SelectionRangeRequest = Jp = {}));
});
var tg = I(Er => {
  "use strict";

  Object.defineProperty(Er, "__esModule", {
    value: !0
  });
  Er.WorkDoneProgressCancelNotification = Er.WorkDoneProgressCreateRequest = Er.WorkDoneProgress = void 0;
  var aw = Vn(),
    hs = Ne(),
    Yp;
  (function (n) {
    n.type = new aw.ProgressType();
    function e(t) {
      return t === n.type;
    }
    n.is = e;
  })(Yp || (Er.WorkDoneProgress = Yp = {}));
  var Zp;
  (function (n) {
    n.method = "window/workDoneProgress/create", n.messageDirection = hs.MessageDirection.serverToClient, n.type = new hs.ProtocolRequestType(n.method), n.capabilities = hs.CM.create("window.workDoneProgress", void 0);
  })(Zp || (Er.WorkDoneProgressCreateRequest = Zp = {}));
  var eg;
  (function (n) {
    n.method = "window/workDoneProgress/cancel", n.messageDirection = hs.MessageDirection.clientToServer, n.type = new hs.ProtocolNotificationType(n.method);
  })(eg || (Er.WorkDoneProgressCancelNotification = eg = {}));
});
var sg = I(xr => {
  "use strict";

  Object.defineProperty(xr, "__esModule", {
    value: !0
  });
  xr.CallHierarchyOutgoingCallsRequest = xr.CallHierarchyIncomingCallsRequest = xr.CallHierarchyPrepareRequest = void 0;
  var Jn = Ne(),
    ng;
  (function (n) {
    n.method = "textDocument/prepareCallHierarchy", n.messageDirection = Jn.MessageDirection.clientToServer, n.type = new Jn.ProtocolRequestType(n.method), n.capabilities = Jn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(ng || (xr.CallHierarchyPrepareRequest = ng = {}));
  var rg;
  (function (n) {
    n.method = "callHierarchy/incomingCalls", n.messageDirection = Jn.MessageDirection.clientToServer, n.type = new Jn.ProtocolRequestType(n.method), n.capabilities = Jn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(rg || (xr.CallHierarchyIncomingCallsRequest = rg = {}));
  var ig;
  (function (n) {
    n.method = "callHierarchy/outgoingCalls", n.messageDirection = Jn.MessageDirection.clientToServer, n.type = new Jn.ProtocolRequestType(n.method), n.capabilities = Jn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(ig || (xr.CallHierarchyOutgoingCallsRequest = ig = {}));
});
var dg = I(Nt => {
  "use strict";

  Object.defineProperty(Nt, "__esModule", {
    value: !0
  });
  Nt.SemanticTokensRefreshRequest = Nt.SemanticTokensRangeRequest = Nt.SemanticTokensDeltaRequest = Nt.SemanticTokensRequest = Nt.SemanticTokensRegistrationType = Nt.TokenFormat = void 0;
  var Ut = Ne(),
    og;
  (function (n) {
    n.Relative = "relative";
  })(og || (Nt.TokenFormat = og = {}));
  var ps;
  (function (n) {
    n.method = "textDocument/semanticTokens", n.type = new Ut.RegistrationType(n.method);
  })(ps || (Nt.SemanticTokensRegistrationType = ps = {}));
  var ag;
  (function (n) {
    n.method = "textDocument/semanticTokens/full", n.messageDirection = Ut.MessageDirection.clientToServer, n.type = new Ut.ProtocolRequestType(n.method), n.registrationMethod = ps.method, n.capabilities = Ut.CM.create("textDocument.semanticTokens", "semanticTokensProvider");
  })(ag || (Nt.SemanticTokensRequest = ag = {}));
  var cg;
  (function (n) {
    n.method = "textDocument/semanticTokens/full/delta", n.messageDirection = Ut.MessageDirection.clientToServer, n.type = new Ut.ProtocolRequestType(n.method), n.registrationMethod = ps.method, n.capabilities = Ut.CM.create("textDocument.semanticTokens.requests.full.delta", "semanticTokensProvider.full.delta");
  })(cg || (Nt.SemanticTokensDeltaRequest = cg = {}));
  var ug;
  (function (n) {
    n.method = "textDocument/semanticTokens/range", n.messageDirection = Ut.MessageDirection.clientToServer, n.type = new Ut.ProtocolRequestType(n.method), n.registrationMethod = ps.method, n.capabilities = Ut.CM.create("textDocument.semanticTokens.requests.range", "semanticTokensProvider.range");
  })(ug || (Nt.SemanticTokensRangeRequest = ug = {}));
  var lg;
  (function (n) {
    n.method = "workspace/semanticTokens/refresh", n.messageDirection = Ut.MessageDirection.serverToClient, n.type = new Ut.ProtocolRequestType0(n.method), n.capabilities = Ut.CM.create("workspace.semanticTokens.refreshSupport", void 0);
  })(lg || (Nt.SemanticTokensRefreshRequest = lg = {}));
});
var hg = I(jo => {
  "use strict";

  Object.defineProperty(jo, "__esModule", {
    value: !0
  });
  jo.ShowDocumentRequest = void 0;
  var pl = Ne(),
    fg;
  (function (n) {
    n.method = "window/showDocument", n.messageDirection = pl.MessageDirection.serverToClient, n.type = new pl.ProtocolRequestType(n.method), n.capabilities = pl.CM.create("window.showDocument.support", void 0);
  })(fg || (jo.ShowDocumentRequest = fg = {}));
});
var gg = I(No => {
  "use strict";

  Object.defineProperty(No, "__esModule", {
    value: !0
  });
  No.LinkedEditingRangeRequest = void 0;
  var gl = Ne(),
    pg;
  (function (n) {
    n.method = "textDocument/linkedEditingRange", n.messageDirection = gl.MessageDirection.clientToServer, n.type = new gl.ProtocolRequestType(n.method), n.capabilities = gl.CM.create("textDocument.linkedEditingRange", "linkedEditingRangeProvider");
  })(pg || (No.LinkedEditingRangeRequest = pg = {}));
});
var Sg = I(Dt => {
  "use strict";

  Object.defineProperty(Dt, "__esModule", {
    value: !0
  });
  Dt.WillDeleteFilesRequest = Dt.DidDeleteFilesNotification = Dt.DidRenameFilesNotification = Dt.WillRenameFilesRequest = Dt.DidCreateFilesNotification = Dt.WillCreateFilesRequest = Dt.FileOperationPatternKind = void 0;
  var at = Ne(),
    mg;
  (function (n) {
    n.file = "file", n.folder = "folder";
  })(mg || (Dt.FileOperationPatternKind = mg = {}));
  var yg;
  (function (n) {
    n.method = "workspace/willCreateFiles", n.messageDirection = at.MessageDirection.clientToServer, n.type = new at.ProtocolRequestType(n.method), n.capabilities = at.CM.create("workspace.fileOperations.willCreate", "workspace.fileOperations.willCreate");
  })(yg || (Dt.WillCreateFilesRequest = yg = {}));
  var _g;
  (function (n) {
    n.method = "workspace/didCreateFiles", n.messageDirection = at.MessageDirection.clientToServer, n.type = new at.ProtocolNotificationType(n.method), n.capabilities = at.CM.create("workspace.fileOperations.didCreate", "workspace.fileOperations.didCreate");
  })(_g || (Dt.DidCreateFilesNotification = _g = {}));
  var vg;
  (function (n) {
    n.method = "workspace/willRenameFiles", n.messageDirection = at.MessageDirection.clientToServer, n.type = new at.ProtocolRequestType(n.method), n.capabilities = at.CM.create("workspace.fileOperations.willRename", "workspace.fileOperations.willRename");
  })(vg || (Dt.WillRenameFilesRequest = vg = {}));
  var bg;
  (function (n) {
    n.method = "workspace/didRenameFiles", n.messageDirection = at.MessageDirection.clientToServer, n.type = new at.ProtocolNotificationType(n.method), n.capabilities = at.CM.create("workspace.fileOperations.didRename", "workspace.fileOperations.didRename");
  })(bg || (Dt.DidRenameFilesNotification = bg = {}));
  var Cg;
  (function (n) {
    n.method = "workspace/didDeleteFiles", n.messageDirection = at.MessageDirection.clientToServer, n.type = new at.ProtocolNotificationType(n.method), n.capabilities = at.CM.create("workspace.fileOperations.didDelete", "workspace.fileOperations.didDelete");
  })(Cg || (Dt.DidDeleteFilesNotification = Cg = {}));
  var wg;
  (function (n) {
    n.method = "workspace/willDeleteFiles", n.messageDirection = at.MessageDirection.clientToServer, n.type = new at.ProtocolRequestType(n.method), n.capabilities = at.CM.create("workspace.fileOperations.willDelete", "workspace.fileOperations.willDelete");
  })(wg || (Dt.WillDeleteFilesRequest = wg = {}));
});
var Tg = I(qr => {
  "use strict";

  Object.defineProperty(qr, "__esModule", {
    value: !0
  });
  qr.MonikerRequest = qr.MonikerKind = qr.UniquenessLevel = void 0;
  var ml = Ne(),
    Dg;
  (function (n) {
    n.document = "document", n.project = "project", n.group = "group", n.scheme = "scheme", n.global = "global";
  })(Dg || (qr.UniquenessLevel = Dg = {}));
  var Pg;
  (function (n) {
    n.$import = "import", n.$export = "export", n.local = "local";
  })(Pg || (qr.MonikerKind = Pg = {}));
  var Rg;
  (function (n) {
    n.method = "textDocument/moniker", n.messageDirection = ml.MessageDirection.clientToServer, n.type = new ml.ProtocolRequestType(n.method), n.capabilities = ml.CM.create("textDocument.moniker", "monikerProvider");
  })(Rg || (qr.MonikerRequest = Rg = {}));
});
var qg = I(Mr => {
  "use strict";

  Object.defineProperty(Mr, "__esModule", {
    value: !0
  });
  Mr.TypeHierarchySubtypesRequest = Mr.TypeHierarchySupertypesRequest = Mr.TypeHierarchyPrepareRequest = void 0;
  var Gr = Ne(),
    Og;
  (function (n) {
    n.method = "textDocument/prepareTypeHierarchy", n.messageDirection = Gr.MessageDirection.clientToServer, n.type = new Gr.ProtocolRequestType(n.method), n.capabilities = Gr.CM.create("textDocument.typeHierarchy", "typeHierarchyProvider");
  })(Og || (Mr.TypeHierarchyPrepareRequest = Og = {}));
  var Eg;
  (function (n) {
    n.method = "typeHierarchy/supertypes", n.messageDirection = Gr.MessageDirection.clientToServer, n.type = new Gr.ProtocolRequestType(n.method);
  })(Eg || (Mr.TypeHierarchySupertypesRequest = Eg = {}));
  var xg;
  (function (n) {
    n.method = "typeHierarchy/subtypes", n.messageDirection = Gr.MessageDirection.clientToServer, n.type = new Gr.ProtocolRequestType(n.method);
  })(xg || (Mr.TypeHierarchySubtypesRequest = xg = {}));
});
var jg = I(qi => {
  "use strict";

  Object.defineProperty(qi, "__esModule", {
    value: !0
  });
  qi.InlineValueRefreshRequest = qi.InlineValueRequest = void 0;
  var xi = Ne(),
    Mg;
  (function (n) {
    n.method = "textDocument/inlineValue", n.messageDirection = xi.MessageDirection.clientToServer, n.type = new xi.ProtocolRequestType(n.method), n.capabilities = xi.CM.create("textDocument.inlineValue", "inlineValueProvider");
  })(Mg || (qi.InlineValueRequest = Mg = {}));
  var Ig;
  (function (n) {
    n.method = "workspace/inlineValue/refresh", n.messageDirection = xi.MessageDirection.serverToClient, n.type = new xi.ProtocolRequestType0(n.method), n.capabilities = xi.CM.create("workspace.inlineValue.refreshSupport", void 0);
  })(Ig || (qi.InlineValueRefreshRequest = Ig = {}));
});
var Ag = I(Ir => {
  "use strict";

  Object.defineProperty(Ir, "__esModule", {
    value: !0
  });
  Ir.InlayHintRefreshRequest = Ir.InlayHintResolveRequest = Ir.InlayHintRequest = void 0;
  var Qn = Ne(),
    Ng;
  (function (n) {
    n.method = "textDocument/inlayHint", n.messageDirection = Qn.MessageDirection.clientToServer, n.type = new Qn.ProtocolRequestType(n.method), n.capabilities = Qn.CM.create("textDocument.inlayHint", "inlayHintProvider");
  })(Ng || (Ir.InlayHintRequest = Ng = {}));
  var Fg;
  (function (n) {
    n.method = "inlayHint/resolve", n.messageDirection = Qn.MessageDirection.clientToServer, n.type = new Qn.ProtocolRequestType(n.method), n.capabilities = Qn.CM.create("textDocument.inlayHint.resolveSupport", "inlayHintProvider.resolveProvider");
  })(Fg || (Ir.InlayHintResolveRequest = Fg = {}));
  var Lg;
  (function (n) {
    n.method = "workspace/inlayHint/refresh", n.messageDirection = Qn.MessageDirection.serverToClient, n.type = new Qn.ProtocolRequestType0(n.method), n.capabilities = Qn.CM.create("workspace.inlayHint.refreshSupport", void 0);
  })(Lg || (Ir.InlayHintRefreshRequest = Lg = {}));
});
var Kg = I(ct => {
  "use strict";

  var cw = ct && ct.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    uw = ct && ct.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    lw = ct && ct.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && cw(t, e, r[i]);
        return uw(t, e), t;
      };
    })();
  Object.defineProperty(ct, "__esModule", {
    value: !0
  });
  ct.DiagnosticRefreshRequest = ct.WorkspaceDiagnosticRequest = ct.DocumentDiagnosticRequest = ct.DocumentDiagnosticReportKind = ct.DiagnosticServerCancellationData = void 0;
  var zg = Vn(),
    dw = lw(Oo()),
    Yn = Ne(),
    kg;
  (function (n) {
    function e(t) {
      let r = t;
      return r && dw.boolean(r.retriggerRequest);
    }
    n.is = e;
  })(kg || (ct.DiagnosticServerCancellationData = kg = {}));
  var $g;
  (function (n) {
    n.Full = "full", n.Unchanged = "unchanged";
  })($g || (ct.DocumentDiagnosticReportKind = $g = {}));
  var Hg;
  (function (n) {
    n.method = "textDocument/diagnostic", n.messageDirection = Yn.MessageDirection.clientToServer, n.type = new Yn.ProtocolRequestType(n.method), n.partialResult = new zg.ProgressType(), n.capabilities = Yn.CM.create("textDocument.diagnostic", "diagnosticProvider");
  })(Hg || (ct.DocumentDiagnosticRequest = Hg = {}));
  var Ug;
  (function (n) {
    n.method = "workspace/diagnostic", n.messageDirection = Yn.MessageDirection.clientToServer, n.type = new Yn.ProtocolRequestType(n.method), n.partialResult = new zg.ProgressType(), n.capabilities = Yn.CM.create("workspace.diagnostics", "diagnosticProvider.workspaceDiagnostics");
  })(Ug || (ct.WorkspaceDiagnosticRequest = Ug = {}));
  var Wg;
  (function (n) {
    n.method = "workspace/diagnostic/refresh", n.messageDirection = Yn.MessageDirection.serverToClient, n.type = new Yn.ProtocolRequestType0(n.method), n.capabilities = Yn.CM.create("workspace.diagnostics.refreshSupport", void 0);
  })(Wg || (ct.DiagnosticRefreshRequest = Wg = {}));
});
var Yg = I(Pe => {
  "use strict";

  var fw = Pe && Pe.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    hw = Pe && Pe.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    pw = Pe && Pe.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && fw(t, e, r[i]);
        return hw(t, e), t;
      };
    })();
  Object.defineProperty(Pe, "__esModule", {
    value: !0
  });
  Pe.DidCloseNotebookDocumentNotification = Pe.DidSaveNotebookDocumentNotification = Pe.DidChangeNotebookDocumentNotification = Pe.NotebookCellArrayChange = Pe.DidOpenNotebookDocumentNotification = Pe.NotebookDocumentSyncRegistrationType = Pe.NotebookDocument = Pe.NotebookCell = Pe.ExecutionSummary = Pe.NotebookCellKind = void 0;
  var gs = (To(), Zi(Ro)),
    on = pw(Oo()),
    vn = Ne(),
    yl;
  (function (n) {
    n.Markup = 1, n.Code = 2;
    function e(t) {
      return t === 1 || t === 2;
    }
    n.is = e;
  })(yl || (Pe.NotebookCellKind = yl = {}));
  var _l;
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
      return on.objectLiteral(s) && gs.uinteger.is(s.executionOrder) && (s.success === void 0 || on.boolean(s.success));
    }
    n.is = t;
    function r(i, s) {
      return i === s ? !0 : i == null || s === null || s === void 0 ? !1 : i.executionOrder === s.executionOrder && i.success === s.success;
    }
    n.equals = r;
  })(_l || (Pe.ExecutionSummary = _l = {}));
  var Fo;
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
      return on.objectLiteral(o) && yl.is(o.kind) && gs.DocumentUri.is(o.document) && (o.metadata === void 0 || on.objectLiteral(o.metadata));
    }
    n.is = t;
    function r(s, o) {
      let a = new Set();
      return s.document !== o.document && a.add("document"), s.kind !== o.kind && a.add("kind"), s.executionSummary !== o.executionSummary && a.add("executionSummary"), (s.metadata !== void 0 || o.metadata !== void 0) && !i(s.metadata, o.metadata) && a.add("metadata"), (s.executionSummary !== void 0 || o.executionSummary !== void 0) && !_l.equals(s.executionSummary, o.executionSummary) && a.add("executionSummary"), a;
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
        for (let l = 0; l < s.length; l++) if (!i(s[l], o[l])) return !1;
      }
      if (on.objectLiteral(s) && on.objectLiteral(o)) {
        let l = Object.keys(s),
          d = Object.keys(o);
        if (l.length !== d.length || (l.sort(), d.sort(), !i(l, d))) return !1;
        for (let h = 0; h < l.length; h++) {
          let p = l[h];
          if (!i(s[p], o[p])) return !1;
        }
      }
      return !0;
    }
  })(Fo || (Pe.NotebookCell = Fo = {}));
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
      return on.objectLiteral(i) && on.string(i.uri) && gs.integer.is(i.version) && on.typedArray(i.cells, Fo.is);
    }
    n.is = t;
  })(Bg || (Pe.NotebookDocument = Bg = {}));
  var Mi;
  (function (n) {
    n.method = "notebookDocument/sync", n.messageDirection = vn.MessageDirection.clientToServer, n.type = new vn.RegistrationType(n.method);
  })(Mi || (Pe.NotebookDocumentSyncRegistrationType = Mi = {}));
  var Gg;
  (function (n) {
    n.method = "notebookDocument/didOpen", n.messageDirection = vn.MessageDirection.clientToServer, n.type = new vn.ProtocolNotificationType(n.method), n.registrationMethod = Mi.method;
  })(Gg || (Pe.DidOpenNotebookDocumentNotification = Gg = {}));
  var Vg;
  (function (n) {
    function e(r) {
      let i = r;
      return on.objectLiteral(i) && gs.uinteger.is(i.start) && gs.uinteger.is(i.deleteCount) && (i.cells === void 0 || on.typedArray(i.cells, Fo.is));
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
  })(Vg || (Pe.NotebookCellArrayChange = Vg = {}));
  var Xg;
  (function (n) {
    n.method = "notebookDocument/didChange", n.messageDirection = vn.MessageDirection.clientToServer, n.type = new vn.ProtocolNotificationType(n.method), n.registrationMethod = Mi.method;
  })(Xg || (Pe.DidChangeNotebookDocumentNotification = Xg = {}));
  var Jg;
  (function (n) {
    n.method = "notebookDocument/didSave", n.messageDirection = vn.MessageDirection.clientToServer, n.type = new vn.ProtocolNotificationType(n.method), n.registrationMethod = Mi.method;
  })(Jg || (Pe.DidSaveNotebookDocumentNotification = Jg = {}));
  var Qg;
  (function (n) {
    n.method = "notebookDocument/didClose", n.messageDirection = vn.MessageDirection.clientToServer, n.type = new vn.ProtocolNotificationType(n.method), n.registrationMethod = Mi.method;
  })(Qg || (Pe.DidCloseNotebookDocumentNotification = Qg = {}));
});
var em = I(Lo => {
  "use strict";

  Object.defineProperty(Lo, "__esModule", {
    value: !0
  });
  Lo.InlineCompletionRequest = void 0;
  var vl = Ne(),
    Zg;
  (function (n) {
    n.method = "textDocument/inlineCompletion", n.messageDirection = vl.MessageDirection.clientToServer, n.type = new vl.ProtocolRequestType(n.method), n.capabilities = vl.CM.create("textDocument.inlineCompletion", "inlineCompletionProvider");
  })(Zg || (Lo.InlineCompletionRequest = Zg = {}));
});
var rm = I(Ii => {
  "use strict";

  Object.defineProperty(Ii, "__esModule", {
    value: !0
  });
  Ii.TextDocumentContentRefreshRequest = Ii.TextDocumentContentRequest = void 0;
  var ms = Ne(),
    tm;
  (function (n) {
    n.method = "workspace/textDocumentContent", n.messageDirection = ms.MessageDirection.clientToServer, n.type = new ms.ProtocolRequestType(n.method), n.capabilities = ms.CM.create("workspace.textDocumentContent", "workspace.textDocumentContent");
  })(tm || (Ii.TextDocumentContentRequest = tm = {}));
  var nm;
  (function (n) {
    n.method = "workspace/textDocumentContent/refresh", n.messageDirection = ms.MessageDirection.serverToClient, n.type = new ms.ProtocolRequestType(n.method);
  })(nm || (Ii.TextDocumentContentRefreshRequest = nm = {}));
});