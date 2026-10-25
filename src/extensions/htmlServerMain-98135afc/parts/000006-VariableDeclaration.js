var Te = ne(ut => {
  "use strict";

  Object.defineProperty(ut, "__esModule", {
    value: !0
  });
  ut.CM = ut.ProtocolNotificationType = ut.ProtocolNotificationType0 = ut.ProtocolRequestType = ut.ProtocolRequestType0 = ut.RegistrationType = ut.MessageDirection = void 0;
  var lr = bn(),
    Bp;
  (function (t) {
    t.clientToServer = "clientToServer", t.serverToClient = "serverToClient", t.both = "both";
  })(Bp || (ut.MessageDirection = Bp = {}));
  var Th = class {
    ____;
    method;
    constructor(e) {
      this.method = e;
    }
  };
  ut.RegistrationType = Th;
  var Dh = class extends lr.RequestType0 {
    __;
    ___;
    ____;
    _pr;
    constructor(e) {
      super(e);
    }
  };
  ut.ProtocolRequestType0 = Dh;
  var Rh = class extends lr.RequestType {
    __;
    ___;
    ____;
    _pr;
    constructor(e) {
      super(e, lr.ParameterStructures.byName);
    }
  };
  ut.ProtocolRequestType = Rh;
  var Ih = class extends lr.NotificationType0 {
    ___;
    ____;
    constructor(e) {
      super(e);
    }
  };
  ut.ProtocolNotificationType0 = Ih;
  var Ph = class extends lr.NotificationType {
    ___;
    ____;
    constructor(e) {
      super(e, lr.ParameterStructures.byName);
    }
  };
  ut.ProtocolNotificationType = Ph;
  var jp;
  (function (t) {
    function e(n, i) {
      return {
        client: n,
        server: i
      };
    }
    t.create = e;
  })(jp || (ut.CM = jp = {}));
});
var Na = ne(Gt => {
  "use strict";

  Object.defineProperty(Gt, "__esModule", {
    value: !0
  });
  Gt.boolean = L2;
  Gt.string = $p;
  Gt.number = W2;
  Gt.error = U2;
  Gt.func = q2;
  Gt.array = Vp;
  Gt.stringArray = H2;
  Gt.typedArray = B2;
  Gt.objectLiteral = j2;
  function L2(t) {
    return t === !0 || t === !1;
  }
  function $p(t) {
    return typeof t == "string" || t instanceof String;
  }
  function W2(t) {
    return typeof t == "number" || t instanceof Number;
  }
  function U2(t) {
    return t instanceof Error;
  }
  function q2(t) {
    return typeof t == "function";
  }
  function Vp(t) {
    return Array.isArray(t);
  }
  function H2(t) {
    return Vp(t) && t.every(e => $p(e));
  }
  function B2(t, e) {
    return Array.isArray(t) && t.every(e);
  }
  function j2(t) {
    return t !== null && typeof t == "object";
  }
});
var Kp = ne(La => {
  "use strict";

  Object.defineProperty(La, "__esModule", {
    value: !0
  });
  La.ImplementationRequest = void 0;
  var Oh = Te(),
    Gp;
  (function (t) {
    t.method = "textDocument/implementation", t.messageDirection = Oh.MessageDirection.clientToServer, t.type = new Oh.ProtocolRequestType(t.method), t.capabilities = Oh.CM.create("textDocument.implementation", "implementationProvider");
  })(Gp || (La.ImplementationRequest = Gp = {}));
});
var Yp = ne(Wa => {
  "use strict";

  Object.defineProperty(Wa, "__esModule", {
    value: !0
  });
  Wa.TypeDefinitionRequest = void 0;
  var zh = Te(),
    Jp;
  (function (t) {
    t.method = "textDocument/typeDefinition", t.messageDirection = zh.MessageDirection.clientToServer, t.type = new zh.ProtocolRequestType(t.method), t.capabilities = zh.CM.create("textDocument.typeDefinition", "typeDefinitionProvider");
  })(Jp || (Wa.TypeDefinitionRequest = Jp = {}));
});
var Qp = ne(hr => {
  "use strict";

  Object.defineProperty(hr, "__esModule", {
    value: !0
  });
  hr.DidChangeWorkspaceFoldersNotification = hr.WorkspaceFoldersRequest = void 0;
  var cr = Te(),
    Xp;
  (function (t) {
    t.method = "workspace/workspaceFolders", t.messageDirection = cr.MessageDirection.serverToClient, t.type = new cr.ProtocolRequestType0(t.method), t.capabilities = cr.CM.create("workspace.workspaceFolders", "workspace.workspaceFolders");
  })(Xp || (hr.WorkspaceFoldersRequest = Xp = {}));
  var Zp;
  (function (t) {
    t.method = "workspace/didChangeWorkspaceFolders", t.messageDirection = cr.MessageDirection.clientToServer, t.type = new cr.ProtocolNotificationType(t.method), t.capabilities = cr.CM.create(void 0, "workspace.workspaceFolders.changeNotifications");
  })(Zp || (hr.DidChangeWorkspaceFoldersNotification = Zp = {}));
});
var tm = ne(Ua => {
  "use strict";

  Object.defineProperty(Ua, "__esModule", {
    value: !0
  });
  Ua.ConfigurationRequest = void 0;
  var Nh = Te(),
    em;
  (function (t) {
    t.method = "workspace/configuration", t.messageDirection = Nh.MessageDirection.serverToClient, t.type = new Nh.ProtocolRequestType(t.method), t.capabilities = Nh.CM.create("workspace.configuration", void 0);
  })(em || (Ua.ConfigurationRequest = em = {}));
});
var rm = ne(ur => {
  "use strict";

  Object.defineProperty(ur, "__esModule", {
    value: !0
  });
  ur.ColorPresentationRequest = ur.DocumentColorRequest = void 0;
  var dr = Te(),
    nm;
  (function (t) {
    t.method = "textDocument/documentColor", t.messageDirection = dr.MessageDirection.clientToServer, t.type = new dr.ProtocolRequestType(t.method), t.capabilities = dr.CM.create("textDocument.colorProvider", "colorProvider");
  })(nm || (ur.DocumentColorRequest = nm = {}));
  var im;
  (function (t) {
    t.method = "textDocument/colorPresentation", t.messageDirection = dr.MessageDirection.clientToServer, t.type = new dr.ProtocolRequestType(t.method), t.capabilities = dr.CM.create("textDocument.colorProvider", "colorProvider");
  })(im || (ur.ColorPresentationRequest = im = {}));
});
var om = ne(mr => {
  "use strict";

  Object.defineProperty(mr, "__esModule", {
    value: !0
  });
  mr.FoldingRangeRefreshRequest = mr.FoldingRangeRequest = void 0;
  var pr = Te(),
    sm;
  (function (t) {
    t.method = "textDocument/foldingRange", t.messageDirection = pr.MessageDirection.clientToServer, t.type = new pr.ProtocolRequestType(t.method), t.capabilities = pr.CM.create("textDocument.foldingRange", "foldingRangeProvider");
  })(sm || (mr.FoldingRangeRequest = sm = {}));
  var am;
  (function (t) {
    t.method = "workspace/foldingRange/refresh", t.messageDirection = pr.MessageDirection.serverToClient, t.type = new pr.ProtocolRequestType0(t.method), t.capabilities = pr.CM.create("workspace.foldingRange.refreshSupport", void 0);
  })(am || (mr.FoldingRangeRefreshRequest = am = {}));
});
var cm = ne(qa => {
  "use strict";

  Object.defineProperty(qa, "__esModule", {
    value: !0
  });
  qa.DeclarationRequest = void 0;
  var Lh = Te(),
    lm;
  (function (t) {
    t.method = "textDocument/declaration", t.messageDirection = Lh.MessageDirection.clientToServer, t.type = new Lh.ProtocolRequestType(t.method), t.capabilities = Lh.CM.create("textDocument.declaration", "declarationProvider");
  })(lm || (qa.DeclarationRequest = lm = {}));
});
var dm = ne(Ha => {
  "use strict";

  Object.defineProperty(Ha, "__esModule", {
    value: !0
  });
  Ha.SelectionRangeRequest = void 0;
  var Wh = Te(),
    hm;
  (function (t) {
    t.method = "textDocument/selectionRange", t.messageDirection = Wh.MessageDirection.clientToServer, t.type = new Wh.ProtocolRequestType(t.method), t.capabilities = Wh.CM.create("textDocument.selectionRange", "selectionRangeProvider");
  })(hm || (Ha.SelectionRangeRequest = hm = {}));
});
var fm = ne(Gn => {
  "use strict";

  Object.defineProperty(Gn, "__esModule", {
    value: !0
  });
  Gn.WorkDoneProgressCancelNotification = Gn.WorkDoneProgressCreateRequest = Gn.WorkDoneProgress = void 0;
  var $2 = bn(),
    vs = Te(),
    um;
  (function (t) {
    t.type = new $2.ProgressType();
    function e(n) {
      return n === t.type;
    }
    t.is = e;
  })(um || (Gn.WorkDoneProgress = um = {}));
  var pm;
  (function (t) {
    t.method = "window/workDoneProgress/create", t.messageDirection = vs.MessageDirection.serverToClient, t.type = new vs.ProtocolRequestType(t.method), t.capabilities = vs.CM.create("window.workDoneProgress", void 0);
  })(pm || (Gn.WorkDoneProgressCreateRequest = pm = {}));
  var mm;
  (function (t) {
    t.method = "window/workDoneProgress/cancel", t.messageDirection = vs.MessageDirection.clientToServer, t.type = new vs.ProtocolNotificationType(t.method);
  })(mm || (Gn.WorkDoneProgressCancelNotification = mm = {}));
});
var _m = ne(Kn => {
  "use strict";

  Object.defineProperty(Kn, "__esModule", {
    value: !0
  });
  Kn.CallHierarchyOutgoingCallsRequest = Kn.CallHierarchyIncomingCallsRequest = Kn.CallHierarchyPrepareRequest = void 0;
  var vn = Te(),
    gm;
  (function (t) {
    t.method = "textDocument/prepareCallHierarchy", t.messageDirection = vn.MessageDirection.clientToServer, t.type = new vn.ProtocolRequestType(t.method), t.capabilities = vn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(gm || (Kn.CallHierarchyPrepareRequest = gm = {}));
  var bm;
  (function (t) {
    t.method = "callHierarchy/incomingCalls", t.messageDirection = vn.MessageDirection.clientToServer, t.type = new vn.ProtocolRequestType(t.method), t.capabilities = vn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(bm || (Kn.CallHierarchyIncomingCallsRequest = bm = {}));
  var wm;
  (function (t) {
    t.method = "callHierarchy/outgoingCalls", t.messageDirection = vn.MessageDirection.clientToServer, t.type = new vn.ProtocolRequestType(t.method), t.capabilities = vn.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(wm || (Kn.CallHierarchyOutgoingCallsRequest = wm = {}));
});
var Am = ne(yt => {
  "use strict";

  Object.defineProperty(yt, "__esModule", {
    value: !0
  });
  yt.SemanticTokensRefreshRequest = yt.SemanticTokensRangeRequest = yt.SemanticTokensDeltaRequest = yt.SemanticTokensRequest = yt.SemanticTokensRegistrationType = yt.TokenFormat = void 0;
  var Mt = Te(),
    vm;
  (function (t) {
    t.Relative = "relative";
  })(vm || (yt.TokenFormat = vm = {}));
  var Ss;
  (function (t) {
    t.method = "textDocument/semanticTokens", t.type = new Mt.RegistrationType(t.method);
  })(Ss || (yt.SemanticTokensRegistrationType = Ss = {}));
  var Sm;
  (function (t) {
    t.method = "textDocument/semanticTokens/full", t.messageDirection = Mt.MessageDirection.clientToServer, t.type = new Mt.ProtocolRequestType(t.method), t.registrationMethod = Ss.method, t.capabilities = Mt.CM.create("textDocument.semanticTokens", "semanticTokensProvider");
  })(Sm || (yt.SemanticTokensRequest = Sm = {}));
  var ym;
  (function (t) {
    t.method = "textDocument/semanticTokens/full/delta", t.messageDirection = Mt.MessageDirection.clientToServer, t.type = new Mt.ProtocolRequestType(t.method), t.registrationMethod = Ss.method, t.capabilities = Mt.CM.create("textDocument.semanticTokens.requests.full.delta", "semanticTokensProvider.full.delta");
  })(ym || (yt.SemanticTokensDeltaRequest = ym = {}));
  var Fm;
  (function (t) {
    t.method = "textDocument/semanticTokens/range", t.messageDirection = Mt.MessageDirection.clientToServer, t.type = new Mt.ProtocolRequestType(t.method), t.registrationMethod = Ss.method, t.capabilities = Mt.CM.create("textDocument.semanticTokens.requests.range", "semanticTokensProvider.range");
  })(Fm || (yt.SemanticTokensRangeRequest = Fm = {}));
  var Cm;
  (function (t) {
    t.method = "workspace/semanticTokens/refresh", t.messageDirection = Mt.MessageDirection.serverToClient, t.type = new Mt.ProtocolRequestType0(t.method), t.capabilities = Mt.CM.create("workspace.semanticTokens.refreshSupport", void 0);
  })(Cm || (yt.SemanticTokensRefreshRequest = Cm = {}));
});
var km = ne(Ba => {
  "use strict";

  Object.defineProperty(Ba, "__esModule", {
    value: !0
  });
  Ba.ShowDocumentRequest = void 0;
  var Uh = Te(),
    xm;
  (function (t) {
    t.method = "window/showDocument", t.messageDirection = Uh.MessageDirection.serverToClient, t.type = new Uh.ProtocolRequestType(t.method), t.capabilities = Uh.CM.create("window.showDocument.support", void 0);
  })(xm || (Ba.ShowDocumentRequest = xm = {}));
});
var Mm = ne(ja => {
  "use strict";

  Object.defineProperty(ja, "__esModule", {
    value: !0
  });
  ja.LinkedEditingRangeRequest = void 0;
  var qh = Te(),
    Em;
  (function (t) {
    t.method = "textDocument/linkedEditingRange", t.messageDirection = qh.MessageDirection.clientToServer, t.type = new qh.ProtocolRequestType(t.method), t.capabilities = qh.CM.create("textDocument.linkedEditingRange", "linkedEditingRangeProvider");
  })(Em || (ja.LinkedEditingRangeRequest = Em = {}));
});
var Nm = ne(pt => {
  "use strict";

  Object.defineProperty(pt, "__esModule", {
    value: !0
  });
  pt.WillDeleteFilesRequest = pt.DidDeleteFilesNotification = pt.DidRenameFilesNotification = pt.WillRenameFilesRequest = pt.DidCreateFilesNotification = pt.WillCreateFilesRequest = pt.FileOperationPatternKind = void 0;
  var Xe = Te(),
    Tm;
  (function (t) {
    t.file = "file", t.folder = "folder";
  })(Tm || (pt.FileOperationPatternKind = Tm = {}));
  var Dm;
  (function (t) {
    t.method = "workspace/willCreateFiles", t.messageDirection = Xe.MessageDirection.clientToServer, t.type = new Xe.ProtocolRequestType(t.method), t.capabilities = Xe.CM.create("workspace.fileOperations.willCreate", "workspace.fileOperations.willCreate");
  })(Dm || (pt.WillCreateFilesRequest = Dm = {}));
  var Rm;
  (function (t) {
    t.method = "workspace/didCreateFiles", t.messageDirection = Xe.MessageDirection.clientToServer, t.type = new Xe.ProtocolNotificationType(t.method), t.capabilities = Xe.CM.create("workspace.fileOperations.didCreate", "workspace.fileOperations.didCreate");
  })(Rm || (pt.DidCreateFilesNotification = Rm = {}));
  var Im;
  (function (t) {
    t.method = "workspace/willRenameFiles", t.messageDirection = Xe.MessageDirection.clientToServer, t.type = new Xe.ProtocolRequestType(t.method), t.capabilities = Xe.CM.create("workspace.fileOperations.willRename", "workspace.fileOperations.willRename");
  })(Im || (pt.WillRenameFilesRequest = Im = {}));
  var Pm;
  (function (t) {
    t.method = "workspace/didRenameFiles", t.messageDirection = Xe.MessageDirection.clientToServer, t.type = new Xe.ProtocolNotificationType(t.method), t.capabilities = Xe.CM.create("workspace.fileOperations.didRename", "workspace.fileOperations.didRename");
  })(Pm || (pt.DidRenameFilesNotification = Pm = {}));
  var Om;
  (function (t) {
    t.method = "workspace/didDeleteFiles", t.messageDirection = Xe.MessageDirection.clientToServer, t.type = new Xe.ProtocolNotificationType(t.method), t.capabilities = Xe.CM.create("workspace.fileOperations.didDelete", "workspace.fileOperations.didDelete");
  })(Om || (pt.DidDeleteFilesNotification = Om = {}));
  var zm;
  (function (t) {
    t.method = "workspace/willDeleteFiles", t.messageDirection = Xe.MessageDirection.clientToServer, t.type = new Xe.ProtocolRequestType(t.method), t.capabilities = Xe.CM.create("workspace.fileOperations.willDelete", "workspace.fileOperations.willDelete");
  })(zm || (pt.WillDeleteFilesRequest = zm = {}));
});
var qm = ne(Jn => {
  "use strict";

  Object.defineProperty(Jn, "__esModule", {
    value: !0
  });
  Jn.MonikerRequest = Jn.MonikerKind = Jn.UniquenessLevel = void 0;
  var Hh = Te(),
    Lm;
  (function (t) {
    t.document = "document", t.project = "project", t.group = "group", t.scheme = "scheme", t.global = "global";
  })(Lm || (Jn.UniquenessLevel = Lm = {}));
  var Wm;
  (function (t) {
    t.$import = "import", t.$export = "export", t.local = "local";
  })(Wm || (Jn.MonikerKind = Wm = {}));
  var Um;
  (function (t) {
    t.method = "textDocument/moniker", t.messageDirection = Hh.MessageDirection.clientToServer, t.type = new Hh.ProtocolRequestType(t.method), t.capabilities = Hh.CM.create("textDocument.moniker", "monikerProvider");
  })(Um || (Jn.MonikerRequest = Um = {}));
});
var $m = ne(Yn => {
  "use strict";

  Object.defineProperty(Yn, "__esModule", {
    value: !0
  });
  Yn.TypeHierarchySubtypesRequest = Yn.TypeHierarchySupertypesRequest = Yn.TypeHierarchyPrepareRequest = void 0;
  var xi = Te(),
    Hm;
  (function (t) {
    t.method = "textDocument/prepareTypeHierarchy", t.messageDirection = xi.MessageDirection.clientToServer, t.type = new xi.ProtocolRequestType(t.method), t.capabilities = xi.CM.create("textDocument.typeHierarchy", "typeHierarchyProvider");
  })(Hm || (Yn.TypeHierarchyPrepareRequest = Hm = {}));
  var Bm;
  (function (t) {
    t.method = "typeHierarchy/supertypes", t.messageDirection = xi.MessageDirection.clientToServer, t.type = new xi.ProtocolRequestType(t.method);
  })(Bm || (Yn.TypeHierarchySupertypesRequest = Bm = {}));
  var jm;
  (function (t) {
    t.method = "typeHierarchy/subtypes", t.messageDirection = xi.MessageDirection.clientToServer, t.type = new xi.ProtocolRequestType(t.method);
  })(jm || (Yn.TypeHierarchySubtypesRequest = jm = {}));
});
var Km = ne(gr => {
  "use strict";

  Object.defineProperty(gr, "__esModule", {
    value: !0
  });
  gr.InlineValueRefreshRequest = gr.InlineValueRequest = void 0;
  var fr = Te(),
    Vm;
  (function (t) {
    t.method = "textDocument/inlineValue", t.messageDirection = fr.MessageDirection.clientToServer, t.type = new fr.ProtocolRequestType(t.method), t.capabilities = fr.CM.create("textDocument.inlineValue", "inlineValueProvider");
  })(Vm || (gr.InlineValueRequest = Vm = {}));
  var Gm;
  (function (t) {
    t.method = "workspace/inlineValue/refresh", t.messageDirection = fr.MessageDirection.serverToClient, t.type = new fr.ProtocolRequestType0(t.method), t.capabilities = fr.CM.create("workspace.inlineValue.refreshSupport", void 0);
  })(Gm || (gr.InlineValueRefreshRequest = Gm = {}));
});
var Zm = ne(Xn => {
  "use strict";

  Object.defineProperty(Xn, "__esModule", {
    value: !0
  });
  Xn.InlayHintRefreshRequest = Xn.InlayHintResolveRequest = Xn.InlayHintRequest = void 0;
  var Sn = Te(),
    Jm;
  (function (t) {
    t.method = "textDocument/inlayHint", t.messageDirection = Sn.MessageDirection.clientToServer, t.type = new Sn.ProtocolRequestType(t.method), t.capabilities = Sn.CM.create("textDocument.inlayHint", "inlayHintProvider");
  })(Jm || (Xn.InlayHintRequest = Jm = {}));
  var Ym;
  (function (t) {
    t.method = "inlayHint/resolve", t.messageDirection = Sn.MessageDirection.clientToServer, t.type = new Sn.ProtocolRequestType(t.method), t.capabilities = Sn.CM.create("textDocument.inlayHint.resolveSupport", "inlayHintProvider.resolveProvider");
  })(Ym || (Xn.InlayHintResolveRequest = Ym = {}));
  var Xm;
  (function (t) {
    t.method = "workspace/inlayHint/refresh", t.messageDirection = Sn.MessageDirection.serverToClient, t.type = new Sn.ProtocolRequestType0(t.method), t.capabilities = Sn.CM.create("workspace.inlayHint.refreshSupport", void 0);
  })(Xm || (Xn.InlayHintRefreshRequest = Xm = {}));
});
var af = ne(Ze => {
  "use strict";

  var V2 = Ze && Ze.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    G2 = Ze && Ze.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    K2 = Ze && Ze.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && V2(n, e, i[r]);
        return G2(n, e), n;
      };
    })();
  Object.defineProperty(Ze, "__esModule", {
    value: !0
  });
  Ze.DiagnosticRefreshRequest = Ze.WorkspaceDiagnosticRequest = Ze.DocumentDiagnosticRequest = Ze.DocumentDiagnosticReportKind = Ze.DiagnosticServerCancellationData = void 0;
  var sf = bn(),
    J2 = K2(Na()),
    yn = Te(),
    Qm;
  (function (t) {
    function e(n) {
      let i = n;
      return i && J2.boolean(i.retriggerRequest);
    }
    t.is = e;
  })(Qm || (Ze.DiagnosticServerCancellationData = Qm = {}));
  var ef;
  (function (t) {
    t.Full = "full", t.Unchanged = "unchanged";
  })(ef || (Ze.DocumentDiagnosticReportKind = ef = {}));
  var tf;
  (function (t) {
    t.method = "textDocument/diagnostic", t.messageDirection = yn.MessageDirection.clientToServer, t.type = new yn.ProtocolRequestType(t.method), t.partialResult = new sf.ProgressType(), t.capabilities = yn.CM.create("textDocument.diagnostic", "diagnosticProvider");
  })(tf || (Ze.DocumentDiagnosticRequest = tf = {}));
  var nf;
  (function (t) {
    t.method = "workspace/diagnostic", t.messageDirection = yn.MessageDirection.clientToServer, t.type = new yn.ProtocolRequestType(t.method), t.partialResult = new sf.ProgressType(), t.capabilities = yn.CM.create("workspace.diagnostics", "diagnosticProvider.workspaceDiagnostics");
  })(nf || (Ze.WorkspaceDiagnosticRequest = nf = {}));
  var rf;
  (function (t) {
    t.method = "workspace/diagnostic/refresh", t.messageDirection = yn.MessageDirection.serverToClient, t.type = new yn.ProtocolRequestType0(t.method), t.capabilities = yn.CM.create("workspace.diagnostics.refreshSupport", void 0);
  })(rf || (Ze.DiagnosticRefreshRequest = rf = {}));
});
var pf = ne(Ce => {
  "use strict";

  var Y2 = Ce && Ce.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    X2 = Ce && Ce.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    Z2 = Ce && Ce.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && Y2(n, e, i[r]);
        return X2(n, e), n;
      };
    })();
  Object.defineProperty(Ce, "__esModule", {
    value: !0
  });
  Ce.DidCloseNotebookDocumentNotification = Ce.DidSaveNotebookDocumentNotification = Ce.DidChangeNotebookDocumentNotification = Ce.NotebookCellArrayChange = Ce.DidOpenNotebookDocumentNotification = Ce.NotebookDocumentSyncRegistrationType = Ce.NotebookDocument = Ce.NotebookCell = Ce.ExecutionSummary = Ce.NotebookCellKind = void 0;
  var ys = (or(), Vl(za)),
    Kt = Z2(Na()),
    an = Te(),
    Bh;
  (function (t) {
    t.Markup = 1, t.Code = 2;
    function e(n) {
      return n === 1 || n === 2;
    }
    t.is = e;
  })(Bh || (Ce.NotebookCellKind = Bh = {}));
  var jh;
  (function (t) {
    function e(r, s) {
      let a = {
        executionOrder: r
      };
      return (s === !0 || s === !1) && (a.success = s), a;
    }
    t.create = e;
    function n(r) {
      let s = r;
      return Kt.objectLiteral(s) && ys.uinteger.is(s.executionOrder) && (s.success === void 0 || Kt.boolean(s.success));
    }
    t.is = n;
    function i(r, s) {
      return r === s ? !0 : r == null || s === null || s === void 0 ? !1 : r.executionOrder === s.executionOrder && r.success === s.success;
    }
    t.equals = i;
  })(jh || (Ce.ExecutionSummary = jh = {}));
  var $a;
  (function (t) {
    function e(s, a) {
      return {
        kind: s,
        document: a
      };
    }
    t.create = e;
    function n(s) {
      let a = s;
      return Kt.objectLiteral(a) && Bh.is(a.kind) && ys.DocumentUri.is(a.document) && (a.metadata === void 0 || Kt.objectLiteral(a.metadata));
    }
    t.is = n;
    function i(s, a) {
      let l = new Set();
      return s.document !== a.document && l.add("document"), s.kind !== a.kind && l.add("kind"), s.executionSummary !== a.executionSummary && l.add("executionSummary"), (s.metadata !== void 0 || a.metadata !== void 0) && !r(s.metadata, a.metadata) && l.add("metadata"), (s.executionSummary !== void 0 || a.executionSummary !== void 0) && !jh.equals(s.executionSummary, a.executionSummary) && l.add("executionSummary"), l;
    }
    t.diff = i;
    function r(s, a) {
      if (s === a) return !0;
      if (s == null || a === null || a === void 0 || typeof s != typeof a || typeof s != "object") return !1;
      let l = Array.isArray(s),
        o = Array.isArray(a);
      if (l !== o) return !1;
      if (l && o) {
        if (s.length !== a.length) return !1;
        for (let c = 0; c < s.length; c++) if (!r(s[c], a[c])) return !1;
      }
      if (Kt.objectLiteral(s) && Kt.objectLiteral(a)) {
        let c = Object.keys(s),
          h = Object.keys(a);
        if (c.length !== h.length || (c.sort(), h.sort(), !r(c, h))) return !1;
        for (let d = 0; d < c.length; d++) {
          let u = c[d];
          if (!r(s[u], a[u])) return !1;
        }
      }
      return !0;
    }
  })($a || (Ce.NotebookCell = $a = {}));
  var of;
  (function (t) {
    function e(i, r, s, a) {
      return {
        uri: i,
        notebookType: r,
        version: s,
        cells: a
      };
    }
    t.create = e;
    function n(i) {
      let r = i;
      return Kt.objectLiteral(r) && Kt.string(r.uri) && ys.integer.is(r.version) && Kt.typedArray(r.cells, $a.is);
    }
    t.is = n;
  })(of || (Ce.NotebookDocument = of = {}));
  var br;
  (function (t) {
    t.method = "notebookDocument/sync", t.messageDirection = an.MessageDirection.clientToServer, t.type = new an.RegistrationType(t.method);
  })(br || (Ce.NotebookDocumentSyncRegistrationType = br = {}));
  var lf;
  (function (t) {
    t.method = "notebookDocument/didOpen", t.messageDirection = an.MessageDirection.clientToServer, t.type = new an.ProtocolNotificationType(t.method), t.registrationMethod = br.method;
  })(lf || (Ce.DidOpenNotebookDocumentNotification = lf = {}));
  var cf;
  (function (t) {
    function e(i) {
      let r = i;
      return Kt.objectLiteral(r) && ys.uinteger.is(r.start) && ys.uinteger.is(r.deleteCount) && (r.cells === void 0 || Kt.typedArray(r.cells, $a.is));
    }
    t.is = e;
    function n(i, r, s) {
      let a = {
        start: i,
        deleteCount: r
      };
      return s !== void 0 && (a.cells = s), a;
    }
    t.create = n;
  })(cf || (Ce.NotebookCellArrayChange = cf = {}));
  var hf;
  (function (t) {
    t.method = "notebookDocument/didChange", t.messageDirection = an.MessageDirection.clientToServer, t.type = new an.ProtocolNotificationType(t.method), t.registrationMethod = br.method;
  })(hf || (Ce.DidChangeNotebookDocumentNotification = hf = {}));
  var df;
  (function (t) {
    t.method = "notebookDocument/didSave", t.messageDirection = an.MessageDirection.clientToServer, t.type = new an.ProtocolNotificationType(t.method), t.registrationMethod = br.method;
  })(df || (Ce.DidSaveNotebookDocumentNotification = df = {}));
  var uf;
  (function (t) {
    t.method = "notebookDocument/didClose", t.messageDirection = an.MessageDirection.clientToServer, t.type = new an.ProtocolNotificationType(t.method), t.registrationMethod = br.method;
  })(uf || (Ce.DidCloseNotebookDocumentNotification = uf = {}));
});
var ff = ne(Va => {
  "use strict";

  Object.defineProperty(Va, "__esModule", {
    value: !0
  });
  Va.InlineCompletionRequest = void 0;
  var $h = Te(),
    mf;
  (function (t) {
    t.method = "textDocument/inlineCompletion", t.messageDirection = $h.MessageDirection.clientToServer, t.type = new $h.ProtocolRequestType(t.method), t.capabilities = $h.CM.create("textDocument.inlineCompletion", "inlineCompletionProvider");
  })(mf || (Va.InlineCompletionRequest = mf = {}));
});
var wf = ne(wr => {
  "use strict";

  Object.defineProperty(wr, "__esModule", {
    value: !0
  });
  wr.TextDocumentContentRefreshRequest = wr.TextDocumentContentRequest = void 0;
  var Fs = Te(),
    gf;
  (function (t) {
    t.method = "workspace/textDocumentContent", t.messageDirection = Fs.MessageDirection.clientToServer, t.type = new Fs.ProtocolRequestType(t.method), t.capabilities = Fs.CM.create("workspace.textDocumentContent", "workspace.textDocumentContent");
  })(gf || (wr.TextDocumentContentRequest = gf = {}));
  var bf;
  (function (t) {
    t.method = "workspace/textDocumentContent/refresh", t.messageDirection = Fs.MessageDirection.serverToClient, t.type = new Fs.ProtocolRequestType(t.method);
  })(bf || (wr.TextDocumentContentRefreshRequest = bf = {}));
});