var ve = $(nt => {
  "use strict";

  Object.defineProperty(nt, "__esModule", {
    value: !0
  });
  nt.CM = nt.ProtocolNotificationType = nt.ProtocolNotificationType0 = nt.ProtocolRequestType = nt.ProtocolRequestType0 = nt.RegistrationType = nt.MessageDirection = void 0;
  var Li = cn(),
    iu;
  (function (t) {
    t.clientToServer = "clientToServer", t.serverToClient = "serverToClient", t.both = "both";
  })(iu || (nt.MessageDirection = iu = {}));
  var dd = class {
    ____;
    method;
    constructor(e) {
      this.method = e;
    }
  };
  nt.RegistrationType = dd;
  var hd = class extends Li.RequestType0 {
    __;
    ___;
    ____;
    _pr;
    constructor(e) {
      super(e);
    }
  };
  nt.ProtocolRequestType0 = hd;
  var pd = class extends Li.RequestType {
    __;
    ___;
    ____;
    _pr;
    constructor(e) {
      super(e, Li.ParameterStructures.byName);
    }
  };
  nt.ProtocolRequestType = pd;
  var ud = class extends Li.NotificationType0 {
    ___;
    ____;
    constructor(e) {
      super(e);
    }
  };
  nt.ProtocolNotificationType0 = ud;
  var md = class extends Li.NotificationType {
    ___;
    ____;
    constructor(e) {
      super(e, Li.ParameterStructures.byName);
    }
  };
  nt.ProtocolNotificationType = md;
  var ru;
  (function (t) {
    function e(n, i) {
      return {
        client: n,
        server: i
      };
    }
    t.create = e;
  })(ru || (nt.CM = ru = {}));
});
var ma = $(qt => {
  "use strict";

  Object.defineProperty(qt, "__esModule", {
    value: !0
  });
  qt.boolean = Iw;
  qt.string = su;
  qt.number = Tw;
  qt.error = zw;
  qt.func = Nw;
  qt.array = au;
  qt.stringArray = Ww;
  qt.typedArray = Lw;
  qt.objectLiteral = qw;
  function Iw(t) {
    return t === !0 || t === !1;
  }
  function su(t) {
    return typeof t == "string" || t instanceof String;
  }
  function Tw(t) {
    return typeof t == "number" || t instanceof Number;
  }
  function zw(t) {
    return t instanceof Error;
  }
  function Nw(t) {
    return typeof t == "function";
  }
  function au(t) {
    return Array.isArray(t);
  }
  function Ww(t) {
    return au(t) && t.every(e => su(e));
  }
  function Lw(t, e) {
    return Array.isArray(t) && t.every(e);
  }
  function qw(t) {
    return t !== null && typeof t == "object";
  }
});
var lu = $(fa => {
  "use strict";

  Object.defineProperty(fa, "__esModule", {
    value: !0
  });
  fa.ImplementationRequest = void 0;
  var fd = ve(),
    ou;
  (function (t) {
    t.method = "textDocument/implementation", t.messageDirection = fd.MessageDirection.clientToServer, t.type = new fd.ProtocolRequestType(t.method), t.capabilities = fd.CM.create("textDocument.implementation", "implementationProvider");
  })(ou || (fa.ImplementationRequest = ou = {}));
});
var du = $(ba => {
  "use strict";

  Object.defineProperty(ba, "__esModule", {
    value: !0
  });
  ba.TypeDefinitionRequest = void 0;
  var bd = ve(),
    cu;
  (function (t) {
    t.method = "textDocument/typeDefinition", t.messageDirection = bd.MessageDirection.clientToServer, t.type = new bd.ProtocolRequestType(t.method), t.capabilities = bd.CM.create("textDocument.typeDefinition", "typeDefinitionProvider");
  })(cu || (ba.TypeDefinitionRequest = cu = {}));
});
var uu = $(ji => {
  "use strict";

  Object.defineProperty(ji, "__esModule", {
    value: !0
  });
  ji.DidChangeWorkspaceFoldersNotification = ji.WorkspaceFoldersRequest = void 0;
  var qi = ve(),
    hu;
  (function (t) {
    t.method = "workspace/workspaceFolders", t.messageDirection = qi.MessageDirection.serverToClient, t.type = new qi.ProtocolRequestType0(t.method), t.capabilities = qi.CM.create("workspace.workspaceFolders", "workspace.workspaceFolders");
  })(hu || (ji.WorkspaceFoldersRequest = hu = {}));
  var pu;
  (function (t) {
    t.method = "workspace/didChangeWorkspaceFolders", t.messageDirection = qi.MessageDirection.clientToServer, t.type = new qi.ProtocolNotificationType(t.method), t.capabilities = qi.CM.create(void 0, "workspace.workspaceFolders.changeNotifications");
  })(pu || (ji.DidChangeWorkspaceFoldersNotification = pu = {}));
});
var fu = $(ga => {
  "use strict";

  Object.defineProperty(ga, "__esModule", {
    value: !0
  });
  ga.ConfigurationRequest = void 0;
  var gd = ve(),
    mu;
  (function (t) {
    t.method = "workspace/configuration", t.messageDirection = gd.MessageDirection.serverToClient, t.type = new gd.ProtocolRequestType(t.method), t.capabilities = gd.CM.create("workspace.configuration", void 0);
  })(mu || (ga.ConfigurationRequest = mu = {}));
});
var wu = $(Ui => {
  "use strict";

  Object.defineProperty(Ui, "__esModule", {
    value: !0
  });
  Ui.ColorPresentationRequest = Ui.DocumentColorRequest = void 0;
  var $i = ve(),
    bu;
  (function (t) {
    t.method = "textDocument/documentColor", t.messageDirection = $i.MessageDirection.clientToServer, t.type = new $i.ProtocolRequestType(t.method), t.capabilities = $i.CM.create("textDocument.colorProvider", "colorProvider");
  })(bu || (Ui.DocumentColorRequest = bu = {}));
  var gu;
  (function (t) {
    t.method = "textDocument/colorPresentation", t.messageDirection = $i.MessageDirection.clientToServer, t.type = new $i.ProtocolRequestType(t.method), t.capabilities = $i.CM.create("textDocument.colorProvider", "colorProvider");
  })(gu || (Ui.ColorPresentationRequest = gu = {}));
});
var yu = $(Vi => {
  "use strict";

  Object.defineProperty(Vi, "__esModule", {
    value: !0
  });
  Vi.FoldingRangeRefreshRequest = Vi.FoldingRangeRequest = void 0;
  var Bi = ve(),
    _u;
  (function (t) {
    t.method = "textDocument/foldingRange", t.messageDirection = Bi.MessageDirection.clientToServer, t.type = new Bi.ProtocolRequestType(t.method), t.capabilities = Bi.CM.create("textDocument.foldingRange", "foldingRangeProvider");
  })(_u || (Vi.FoldingRangeRequest = _u = {}));
  var Su;
  (function (t) {
    t.method = "workspace/foldingRange/refresh", t.messageDirection = Bi.MessageDirection.serverToClient, t.type = new Bi.ProtocolRequestType0(t.method), t.capabilities = Bi.CM.create("workspace.foldingRange.refreshSupport", void 0);
  })(Su || (Vi.FoldingRangeRefreshRequest = Su = {}));
});
var Fu = $(wa => {
  "use strict";

  Object.defineProperty(wa, "__esModule", {
    value: !0
  });
  wa.DeclarationRequest = void 0;
  var wd = ve(),
    vu;
  (function (t) {
    t.method = "textDocument/declaration", t.messageDirection = wd.MessageDirection.clientToServer, t.type = new wd.ProtocolRequestType(t.method), t.capabilities = wd.CM.create("textDocument.declaration", "declarationProvider");
  })(vu || (wa.DeclarationRequest = vu = {}));
});
var xu = $(_a => {
  "use strict";

  Object.defineProperty(_a, "__esModule", {
    value: !0
  });
  _a.SelectionRangeRequest = void 0;
  var _d = ve(),
    Cu;
  (function (t) {
    t.method = "textDocument/selectionRange", t.messageDirection = _d.MessageDirection.clientToServer, t.type = new _d.ProtocolRequestType(t.method), t.capabilities = _d.CM.create("textDocument.selectionRange", "selectionRangeProvider");
  })(Cu || (_a.SelectionRangeRequest = Cu = {}));
});
var Mu = $(zn => {
  "use strict";

  Object.defineProperty(zn, "__esModule", {
    value: !0
  });
  zn.WorkDoneProgressCancelNotification = zn.WorkDoneProgressCreateRequest = zn.WorkDoneProgress = void 0;
  var jw = cn(),
    Jr = ve(),
    Au;
  (function (t) {
    t.type = new jw.ProgressType();
    function e(n) {
      return n === t.type;
    }
    t.is = e;
  })(Au || (zn.WorkDoneProgress = Au = {}));
  var Eu;
  (function (t) {
    t.method = "window/workDoneProgress/create", t.messageDirection = Jr.MessageDirection.serverToClient, t.type = new Jr.ProtocolRequestType(t.method), t.capabilities = Jr.CM.create("window.workDoneProgress", void 0);
  })(Eu || (zn.WorkDoneProgressCreateRequest = Eu = {}));
  var ku;
  (function (t) {
    t.method = "window/workDoneProgress/cancel", t.messageDirection = Jr.MessageDirection.clientToServer, t.type = new Jr.ProtocolNotificationType(t.method);
  })(ku || (zn.WorkDoneProgressCancelNotification = ku = {}));
});
var Ou = $(Nn => {
  "use strict";

  Object.defineProperty(Nn, "__esModule", {
    value: !0
  });
  Nn.CallHierarchyOutgoingCallsRequest = Nn.CallHierarchyIncomingCallsRequest = Nn.CallHierarchyPrepareRequest = void 0;
  var un = ve(),
    Ru;
  (function (t) {
    t.method = "textDocument/prepareCallHierarchy", t.messageDirection = un.MessageDirection.clientToServer, t.type = new un.ProtocolRequestType(t.method), t.capabilities = un.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(Ru || (Nn.CallHierarchyPrepareRequest = Ru = {}));
  var Du;
  (function (t) {
    t.method = "callHierarchy/incomingCalls", t.messageDirection = un.MessageDirection.clientToServer, t.type = new un.ProtocolRequestType(t.method), t.capabilities = un.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(Du || (Nn.CallHierarchyIncomingCallsRequest = Du = {}));
  var Pu;
  (function (t) {
    t.method = "callHierarchy/outgoingCalls", t.messageDirection = un.MessageDirection.clientToServer, t.type = new un.ProtocolRequestType(t.method), t.capabilities = un.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
  })(Pu || (Nn.CallHierarchyOutgoingCallsRequest = Pu = {}));
});
var Lu = $(ut => {
  "use strict";

  Object.defineProperty(ut, "__esModule", {
    value: !0
  });
  ut.SemanticTokensRefreshRequest = ut.SemanticTokensRangeRequest = ut.SemanticTokensDeltaRequest = ut.SemanticTokensRequest = ut.SemanticTokensRegistrationType = ut.TokenFormat = void 0;
  var St = ve(),
    Iu;
  (function (t) {
    t.Relative = "relative";
  })(Iu || (ut.TokenFormat = Iu = {}));
  var Yr;
  (function (t) {
    t.method = "textDocument/semanticTokens", t.type = new St.RegistrationType(t.method);
  })(Yr || (ut.SemanticTokensRegistrationType = Yr = {}));
  var Tu;
  (function (t) {
    t.method = "textDocument/semanticTokens/full", t.messageDirection = St.MessageDirection.clientToServer, t.type = new St.ProtocolRequestType(t.method), t.registrationMethod = Yr.method, t.capabilities = St.CM.create("textDocument.semanticTokens", "semanticTokensProvider");
  })(Tu || (ut.SemanticTokensRequest = Tu = {}));
  var zu;
  (function (t) {
    t.method = "textDocument/semanticTokens/full/delta", t.messageDirection = St.MessageDirection.clientToServer, t.type = new St.ProtocolRequestType(t.method), t.registrationMethod = Yr.method, t.capabilities = St.CM.create("textDocument.semanticTokens.requests.full.delta", "semanticTokensProvider.full.delta");
  })(zu || (ut.SemanticTokensDeltaRequest = zu = {}));
  var Nu;
  (function (t) {
    t.method = "textDocument/semanticTokens/range", t.messageDirection = St.MessageDirection.clientToServer, t.type = new St.ProtocolRequestType(t.method), t.registrationMethod = Yr.method, t.capabilities = St.CM.create("textDocument.semanticTokens.requests.range", "semanticTokensProvider.range");
  })(Nu || (ut.SemanticTokensRangeRequest = Nu = {}));
  var Wu;
  (function (t) {
    t.method = "workspace/semanticTokens/refresh", t.messageDirection = St.MessageDirection.serverToClient, t.type = new St.ProtocolRequestType0(t.method), t.capabilities = St.CM.create("workspace.semanticTokens.refreshSupport", void 0);
  })(Wu || (ut.SemanticTokensRefreshRequest = Wu = {}));
});
var ju = $(Sa => {
  "use strict";

  Object.defineProperty(Sa, "__esModule", {
    value: !0
  });
  Sa.ShowDocumentRequest = void 0;
  var Sd = ve(),
    qu;
  (function (t) {
    t.method = "window/showDocument", t.messageDirection = Sd.MessageDirection.serverToClient, t.type = new Sd.ProtocolRequestType(t.method), t.capabilities = Sd.CM.create("window.showDocument.support", void 0);
  })(qu || (Sa.ShowDocumentRequest = qu = {}));
});
var Uu = $(ya => {
  "use strict";

  Object.defineProperty(ya, "__esModule", {
    value: !0
  });
  ya.LinkedEditingRangeRequest = void 0;
  var yd = ve(),
    $u;
  (function (t) {
    t.method = "textDocument/linkedEditingRange", t.messageDirection = yd.MessageDirection.clientToServer, t.type = new yd.ProtocolRequestType(t.method), t.capabilities = yd.CM.create("textDocument.linkedEditingRange", "linkedEditingRangeProvider");
  })($u || (ya.LinkedEditingRangeRequest = $u = {}));
});
var Xu = $(it => {
  "use strict";

  Object.defineProperty(it, "__esModule", {
    value: !0
  });
  it.WillDeleteFilesRequest = it.DidDeleteFilesNotification = it.DidRenameFilesNotification = it.WillRenameFilesRequest = it.DidCreateFilesNotification = it.WillCreateFilesRequest = it.FileOperationPatternKind = void 0;
  var je = ve(),
    Bu;
  (function (t) {
    t.file = "file", t.folder = "folder";
  })(Bu || (it.FileOperationPatternKind = Bu = {}));
  var Vu;
  (function (t) {
    t.method = "workspace/willCreateFiles", t.messageDirection = je.MessageDirection.clientToServer, t.type = new je.ProtocolRequestType(t.method), t.capabilities = je.CM.create("workspace.fileOperations.willCreate", "workspace.fileOperations.willCreate");
  })(Vu || (it.WillCreateFilesRequest = Vu = {}));
  var Hu;
  (function (t) {
    t.method = "workspace/didCreateFiles", t.messageDirection = je.MessageDirection.clientToServer, t.type = new je.ProtocolNotificationType(t.method), t.capabilities = je.CM.create("workspace.fileOperations.didCreate", "workspace.fileOperations.didCreate");
  })(Hu || (it.DidCreateFilesNotification = Hu = {}));
  var Gu;
  (function (t) {
    t.method = "workspace/willRenameFiles", t.messageDirection = je.MessageDirection.clientToServer, t.type = new je.ProtocolRequestType(t.method), t.capabilities = je.CM.create("workspace.fileOperations.willRename", "workspace.fileOperations.willRename");
  })(Gu || (it.WillRenameFilesRequest = Gu = {}));
  var Ku;
  (function (t) {
    t.method = "workspace/didRenameFiles", t.messageDirection = je.MessageDirection.clientToServer, t.type = new je.ProtocolNotificationType(t.method), t.capabilities = je.CM.create("workspace.fileOperations.didRename", "workspace.fileOperations.didRename");
  })(Ku || (it.DidRenameFilesNotification = Ku = {}));
  var Ju;
  (function (t) {
    t.method = "workspace/didDeleteFiles", t.messageDirection = je.MessageDirection.clientToServer, t.type = new je.ProtocolNotificationType(t.method), t.capabilities = je.CM.create("workspace.fileOperations.didDelete", "workspace.fileOperations.didDelete");
  })(Ju || (it.DidDeleteFilesNotification = Ju = {}));
  var Yu;
  (function (t) {
    t.method = "workspace/willDeleteFiles", t.messageDirection = je.MessageDirection.clientToServer, t.type = new je.ProtocolRequestType(t.method), t.capabilities = je.CM.create("workspace.fileOperations.willDelete", "workspace.fileOperations.willDelete");
  })(Yu || (it.WillDeleteFilesRequest = Yu = {}));
});
var tm = $(Wn => {
  "use strict";

  Object.defineProperty(Wn, "__esModule", {
    value: !0
  });
  Wn.MonikerRequest = Wn.MonikerKind = Wn.UniquenessLevel = void 0;
  var vd = ve(),
    Zu;
  (function (t) {
    t.document = "document", t.project = "project", t.group = "group", t.scheme = "scheme", t.global = "global";
  })(Zu || (Wn.UniquenessLevel = Zu = {}));
  var Qu;
  (function (t) {
    t.$import = "import", t.$export = "export", t.local = "local";
  })(Qu || (Wn.MonikerKind = Qu = {}));
  var em;
  (function (t) {
    t.method = "textDocument/moniker", t.messageDirection = vd.MessageDirection.clientToServer, t.type = new vd.ProtocolRequestType(t.method), t.capabilities = vd.CM.create("textDocument.moniker", "monikerProvider");
  })(em || (Wn.MonikerRequest = em = {}));
});
var sm = $(Ln => {
  "use strict";

  Object.defineProperty(Ln, "__esModule", {
    value: !0
  });
  Ln.TypeHierarchySubtypesRequest = Ln.TypeHierarchySupertypesRequest = Ln.TypeHierarchyPrepareRequest = void 0;
  var oi = ve(),
    nm;
  (function (t) {
    t.method = "textDocument/prepareTypeHierarchy", t.messageDirection = oi.MessageDirection.clientToServer, t.type = new oi.ProtocolRequestType(t.method), t.capabilities = oi.CM.create("textDocument.typeHierarchy", "typeHierarchyProvider");
  })(nm || (Ln.TypeHierarchyPrepareRequest = nm = {}));
  var im;
  (function (t) {
    t.method = "typeHierarchy/supertypes", t.messageDirection = oi.MessageDirection.clientToServer, t.type = new oi.ProtocolRequestType(t.method);
  })(im || (Ln.TypeHierarchySupertypesRequest = im = {}));
  var rm;
  (function (t) {
    t.method = "typeHierarchy/subtypes", t.messageDirection = oi.MessageDirection.clientToServer, t.type = new oi.ProtocolRequestType(t.method);
  })(rm || (Ln.TypeHierarchySubtypesRequest = rm = {}));
});
var lm = $(Gi => {
  "use strict";

  Object.defineProperty(Gi, "__esModule", {
    value: !0
  });
  Gi.InlineValueRefreshRequest = Gi.InlineValueRequest = void 0;
  var Hi = ve(),
    am;
  (function (t) {
    t.method = "textDocument/inlineValue", t.messageDirection = Hi.MessageDirection.clientToServer, t.type = new Hi.ProtocolRequestType(t.method), t.capabilities = Hi.CM.create("textDocument.inlineValue", "inlineValueProvider");
  })(am || (Gi.InlineValueRequest = am = {}));
  var om;
  (function (t) {
    t.method = "workspace/inlineValue/refresh", t.messageDirection = Hi.MessageDirection.serverToClient, t.type = new Hi.ProtocolRequestType0(t.method), t.capabilities = Hi.CM.create("workspace.inlineValue.refreshSupport", void 0);
  })(om || (Gi.InlineValueRefreshRequest = om = {}));
});
var pm = $(qn => {
  "use strict";

  Object.defineProperty(qn, "__esModule", {
    value: !0
  });
  qn.InlayHintRefreshRequest = qn.InlayHintResolveRequest = qn.InlayHintRequest = void 0;
  var mn = ve(),
    cm;
  (function (t) {
    t.method = "textDocument/inlayHint", t.messageDirection = mn.MessageDirection.clientToServer, t.type = new mn.ProtocolRequestType(t.method), t.capabilities = mn.CM.create("textDocument.inlayHint", "inlayHintProvider");
  })(cm || (qn.InlayHintRequest = cm = {}));
  var dm;
  (function (t) {
    t.method = "inlayHint/resolve", t.messageDirection = mn.MessageDirection.clientToServer, t.type = new mn.ProtocolRequestType(t.method), t.capabilities = mn.CM.create("textDocument.inlayHint.resolveSupport", "inlayHintProvider.resolveProvider");
  })(dm || (qn.InlayHintResolveRequest = dm = {}));
  var hm;
  (function (t) {
    t.method = "workspace/inlayHint/refresh", t.messageDirection = mn.MessageDirection.serverToClient, t.type = new mn.ProtocolRequestType0(t.method), t.capabilities = mn.CM.create("workspace.inlayHint.refreshSupport", void 0);
  })(hm || (qn.InlayHintRefreshRequest = hm = {}));
});
var _m = $($e => {
  "use strict";

  var $w = $e && $e.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    Uw = $e && $e.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    Bw = $e && $e.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && $w(n, e, i[r]);
        return Uw(n, e), n;
      };
    })();
  Object.defineProperty($e, "__esModule", {
    value: !0
  });
  $e.DiagnosticRefreshRequest = $e.WorkspaceDiagnosticRequest = $e.DocumentDiagnosticRequest = $e.DocumentDiagnosticReportKind = $e.DiagnosticServerCancellationData = void 0;
  var wm = cn(),
    Vw = Bw(ma()),
    fn = ve(),
    um;
  (function (t) {
    function e(n) {
      let i = n;
      return i && Vw.boolean(i.retriggerRequest);
    }
    t.is = e;
  })(um || ($e.DiagnosticServerCancellationData = um = {}));
  var mm;
  (function (t) {
    t.Full = "full", t.Unchanged = "unchanged";
  })(mm || ($e.DocumentDiagnosticReportKind = mm = {}));
  var fm;
  (function (t) {
    t.method = "textDocument/diagnostic", t.messageDirection = fn.MessageDirection.clientToServer, t.type = new fn.ProtocolRequestType(t.method), t.partialResult = new wm.ProgressType(), t.capabilities = fn.CM.create("textDocument.diagnostic", "diagnosticProvider");
  })(fm || ($e.DocumentDiagnosticRequest = fm = {}));
  var bm;
  (function (t) {
    t.method = "workspace/diagnostic", t.messageDirection = fn.MessageDirection.clientToServer, t.type = new fn.ProtocolRequestType(t.method), t.partialResult = new wm.ProgressType(), t.capabilities = fn.CM.create("workspace.diagnostics", "diagnosticProvider.workspaceDiagnostics");
  })(bm || ($e.WorkspaceDiagnosticRequest = bm = {}));
  var gm;
  (function (t) {
    t.method = "workspace/diagnostic/refresh", t.messageDirection = fn.MessageDirection.serverToClient, t.type = new fn.ProtocolRequestType0(t.method), t.capabilities = fn.CM.create("workspace.diagnostics.refreshSupport", void 0);
  })(gm || ($e.DiagnosticRefreshRequest = gm = {}));
});
var Am = $(ge => {
  "use strict";

  var Hw = ge && ge.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    Gw = ge && ge.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    Kw = ge && ge.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && Hw(n, e, i[r]);
        return Gw(n, e), n;
      };
    })();
  Object.defineProperty(ge, "__esModule", {
    value: !0
  });
  ge.DidCloseNotebookDocumentNotification = ge.DidSaveNotebookDocumentNotification = ge.DidChangeNotebookDocumentNotification = ge.NotebookCellArrayChange = ge.DidOpenNotebookDocumentNotification = ge.NotebookDocumentSyncRegistrationType = ge.NotebookDocument = ge.NotebookCell = ge.ExecutionSummary = ge.NotebookCellKind = void 0;
  var Xr = (Kr(), Fl(ua)),
    jt = Kw(ma()),
    Jt = ve(),
    Fd;
  (function (t) {
    t.Markup = 1, t.Code = 2;
    function e(n) {
      return n === 1 || n === 2;
    }
    t.is = e;
  })(Fd || (ge.NotebookCellKind = Fd = {}));
  var Cd;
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
      return jt.objectLiteral(s) && Xr.uinteger.is(s.executionOrder) && (s.success === void 0 || jt.boolean(s.success));
    }
    t.is = n;
    function i(r, s) {
      return r === s ? !0 : r == null || s === null || s === void 0 ? !1 : r.executionOrder === s.executionOrder && r.success === s.success;
    }
    t.equals = i;
  })(Cd || (ge.ExecutionSummary = Cd = {}));
  var va;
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
      return jt.objectLiteral(a) && Fd.is(a.kind) && Xr.DocumentUri.is(a.document) && (a.metadata === void 0 || jt.objectLiteral(a.metadata));
    }
    t.is = n;
    function i(s, a) {
      let o = new Set();
      return s.document !== a.document && o.add("document"), s.kind !== a.kind && o.add("kind"), s.executionSummary !== a.executionSummary && o.add("executionSummary"), (s.metadata !== void 0 || a.metadata !== void 0) && !r(s.metadata, a.metadata) && o.add("metadata"), (s.executionSummary !== void 0 || a.executionSummary !== void 0) && !Cd.equals(s.executionSummary, a.executionSummary) && o.add("executionSummary"), o;
    }
    t.diff = i;
    function r(s, a) {
      if (s === a) return !0;
      if (s == null || a === null || a === void 0 || typeof s != typeof a || typeof s != "object") return !1;
      let o = Array.isArray(s),
        l = Array.isArray(a);
      if (o !== l) return !1;
      if (o && l) {
        if (s.length !== a.length) return !1;
        for (let c = 0; c < s.length; c++) if (!r(s[c], a[c])) return !1;
      }
      if (jt.objectLiteral(s) && jt.objectLiteral(a)) {
        let c = Object.keys(s),
          h = Object.keys(a);
        if (c.length !== h.length || (c.sort(), h.sort(), !r(c, h))) return !1;
        for (let m = 0; m < c.length; m++) {
          let w = c[m];
          if (!r(s[w], a[w])) return !1;
        }
      }
      return !0;
    }
  })(va || (ge.NotebookCell = va = {}));
  var Sm;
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
      return jt.objectLiteral(r) && jt.string(r.uri) && Xr.integer.is(r.version) && jt.typedArray(r.cells, va.is);
    }
    t.is = n;
  })(Sm || (ge.NotebookDocument = Sm = {}));
  var Ki;
  (function (t) {
    t.method = "notebookDocument/sync", t.messageDirection = Jt.MessageDirection.clientToServer, t.type = new Jt.RegistrationType(t.method);
  })(Ki || (ge.NotebookDocumentSyncRegistrationType = Ki = {}));
  var ym;
  (function (t) {
    t.method = "notebookDocument/didOpen", t.messageDirection = Jt.MessageDirection.clientToServer, t.type = new Jt.ProtocolNotificationType(t.method), t.registrationMethod = Ki.method;
  })(ym || (ge.DidOpenNotebookDocumentNotification = ym = {}));
  var vm;
  (function (t) {
    function e(i) {
      let r = i;
      return jt.objectLiteral(r) && Xr.uinteger.is(r.start) && Xr.uinteger.is(r.deleteCount) && (r.cells === void 0 || jt.typedArray(r.cells, va.is));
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
  })(vm || (ge.NotebookCellArrayChange = vm = {}));
  var Fm;
  (function (t) {
    t.method = "notebookDocument/didChange", t.messageDirection = Jt.MessageDirection.clientToServer, t.type = new Jt.ProtocolNotificationType(t.method), t.registrationMethod = Ki.method;
  })(Fm || (ge.DidChangeNotebookDocumentNotification = Fm = {}));
  var Cm;
  (function (t) {
    t.method = "notebookDocument/didSave", t.messageDirection = Jt.MessageDirection.clientToServer, t.type = new Jt.ProtocolNotificationType(t.method), t.registrationMethod = Ki.method;
  })(Cm || (ge.DidSaveNotebookDocumentNotification = Cm = {}));
  var xm;
  (function (t) {
    t.method = "notebookDocument/didClose", t.messageDirection = Jt.MessageDirection.clientToServer, t.type = new Jt.ProtocolNotificationType(t.method), t.registrationMethod = Ki.method;
  })(xm || (ge.DidCloseNotebookDocumentNotification = xm = {}));
});
var km = $(Fa => {
  "use strict";

  Object.defineProperty(Fa, "__esModule", {
    value: !0
  });
  Fa.InlineCompletionRequest = void 0;
  var xd = ve(),
    Em;
  (function (t) {
    t.method = "textDocument/inlineCompletion", t.messageDirection = xd.MessageDirection.clientToServer, t.type = new xd.ProtocolRequestType(t.method), t.capabilities = xd.CM.create("textDocument.inlineCompletion", "inlineCompletionProvider");
  })(Em || (Fa.InlineCompletionRequest = Em = {}));
});
var Dm = $(Ji => {
  "use strict";

  Object.defineProperty(Ji, "__esModule", {
    value: !0
  });
  Ji.TextDocumentContentRefreshRequest = Ji.TextDocumentContentRequest = void 0;
  var Zr = ve(),
    Mm;
  (function (t) {
    t.method = "workspace/textDocumentContent", t.messageDirection = Zr.MessageDirection.clientToServer, t.type = new Zr.ProtocolRequestType(t.method), t.capabilities = Zr.CM.create("workspace.textDocumentContent", "workspace.textDocumentContent");
  })(Mm || (Ji.TextDocumentContentRequest = Mm = {}));
  var Rm;
  (function (t) {
    t.method = "workspace/textDocumentContent/refresh", t.messageDirection = Zr.MessageDirection.serverToClient, t.type = new Zr.ProtocolRequestType(t.method);
  })(Rm || (Ji.TextDocumentContentRefreshRequest = Rm = {}));
});