function n4e(e, n, a) {
  const r = e.getProxy(Te.MainThreadComments),
    s = class Y_e {
      constructor() {
        this._commentControllers = new Map(), n.registerArgumentProcessor({
          processArgument: E => {
            if (E && E.$mid === Vn.CommentController) {
              const S = this._commentControllers.get(E.handle);
              return S ? S.value : E;
            } else if (E && E.$mid === Vn.CommentThread) {
              const S = E,
                C = this._commentControllers.get(S.commentControlHandle);
              if (!C) return S;
              const I = C.getCommentThread(S.commentThreadHandle);
              return I ? I.value : S;
            } else if (E && (E.$mid === Vn.CommentThreadReply || E.$mid === Vn.CommentThreadInstance)) {
              const S = this._commentControllers.get(E.thread.commentControlHandle);
              if (!S) return E;
              const C = S.getCommentThread(E.thread.commentThreadHandle);
              return C ? E.$mid === Vn.CommentThreadInstance ? C.value : {
                thread: C.value,
                text: E.text
              } : E;
            } else if (E && E.$mid === Vn.CommentNode) {
              const S = this._commentControllers.get(E.thread.commentControlHandle);
              if (!S) return E;
              const C = S.getCommentThread(E.thread.commentThreadHandle);
              if (!C) return E;
              const I = E.commentUniqueId,
                M = C.getCommentByUniqueId(I);
              return M || E;
            } else if (E && E.$mid === Vn.CommentThreadNode) {
              const S = this._commentControllers.get(E.thread.commentControlHandle);
              if (!S) return E;
              const C = S.getCommentThread(E.thread.commentThreadHandle);
              if (!C) return E;
              const I = E.text,
                M = E.commentUniqueId,
                N = C.getCommentByUniqueId(M);
              return N ? (typeof N.body == "string" ? N.body = I : N.body = new At(I), N) : E;
            }
            return E;
          }
        });
      }
      createCommentController(E, S, C) {
        const I = Y_e.handlePool++,
          M = new m(E, I, S, C, () => {
            this._commentControllers.delete(I);
          });
        return this._commentControllers.set(M.handle, M), M.value;
      }
      async $createCommentThreadTemplate(E, S, C, I) {
        const M = this._commentControllers.get(E);
        M && M.$createCommentThreadTemplate(S, C, I);
      }
      async $setActiveComment(E, S) {
        const C = this._commentControllers.get(E);
        C && C.$setActiveComment(S ?? void 0);
      }
      async $updateCommentThreadTemplate(E, S, C) {
        const I = this._commentControllers.get(E);
        I && I.$updateCommentThreadTemplate(S, C);
      }
      $deleteCommentThread(E, S) {
        this._commentControllers.get(E)?.$deleteCommentThread(S);
      }
      async $updateCommentThread(E, S, C) {
        this._commentControllers.get(E)?.$updateCommentThread(S, C);
      }
      async $provideCommentingRanges(E, S, C) {
        const I = this._commentControllers.get(E);
        if (!I || !I.commentingRangeProvider) return Promise.resolve(void 0);
        const M = await a.ensureDocumentData(A.revive(S));
        return at(async () => {
          const N = await I.commentingRangeProvider?.provideCommentingRanges(M.document, C);
          let U;
          return Array.isArray(N) ? U = {
            ranges: N,
            fileComments: !1
          } : N ? U = {
            ranges: N.ranges || [],
            fileComments: N.enableFileComments || !1
          } : U = N ?? void 0, U;
        }).then(N => {
          let U;
          return N && (U = {
            ranges: N.ranges.map(B => se.from(B)),
            fileComments: N.fileComments
          }), U;
        });
      }
      $toggleReaction(E, S, C, I, M) {
        const N = this._commentControllers.get(E);
        return !N || !N.reactionHandler ? Promise.resolve(void 0) : at(() => {
          const U = N.getCommentThread(S);
          if (U) {
            const B = U.getCommentByUniqueId(I.uniqueIdInThread);
            if (N !== void 0 && B && N.reactionHandler) return N.reactionHandler(B, p(M));
          }
          return Promise.resolve(void 0);
        });
      }
    };
  s.handlePool = 0;
  let o = s;
  const i = class j_e {
    constructor(E, S, C, I, M, N, U, B, q, H) {
      this._commentControllerHandle = S, this._id = C, this._uri = I, this._range = M, this._comments = N, this.extensionDescription = U, this._isTemplate = B, this.handle = j_e._handlePool++, this.commentHandle = 0, this.modifications = Object.create(null), this._onDidUpdateCommentThread = new w(), this.onDidUpdateCommentThread = this._onDidUpdateCommentThread.event, this._canReply = !0, this._localDisposables = new ke(), this._commentsMap = new Map(), this._acceptInputDisposables = new va(), this._acceptInputDisposables.value = new ke(), this._id === void 0 && (this._id = `${E}.${this.handle}`), r.$createCommentThread(S, this.handle, this._id, this._uri, se.from(this._range), this._comments.map(ee => d(this, ee, this._commentsMap, this.extensionDescription)), U.identifier, this._isTemplate, H), this._isDiposed = !1, this._localDisposables.add({
        dispose: q
      }), this._localDisposables.add(this.onDidUpdateCommentThread(() => {
        this.eventuallyUpdateCommentThread();
      })), this._localDisposables.add({
        dispose: () => {
          r.$deleteCommentThread(S, this.handle);
        }
      });
      const W = this;
      this.value = {
        get uri() {
          return W.uri;
        },
        get range() {
          return W.range;
        },
        set range(ee) {
          W.range = ee;
        },
        get comments() {
          return W.comments;
        },
        set comments(ee) {
          W.comments = ee;
        },
        get collapsibleState() {
          return W.collapsibleState;
        },
        set collapsibleState(ee) {
          W.collapsibleState = ee;
        },
        get canReply() {
          return W.canReply;
        },
        set canReply(ee) {
          W.canReply = ee;
        },
        get contextValue() {
          return W.contextValue;
        },
        set contextValue(ee) {
          W.contextValue = ee;
        },
        get label() {
          return W.label;
        },
        set label(ee) {
          W.label = ee;
        },
        get state() {
          return W.state;
        },
        set state(ee) {
          W.state = ee;
        },
        reveal: (ee, re) => W.reveal(ee, re),
        hide: () => W.hide(),
        dispose: () => {
          W.dispose();
        }
      };
    }
    set threadId(E) {
      this._id = E;
    }
    get threadId() {
      return this._id;
    }
    get id() {
      return this._id;
    }
    get resource() {
      return this._uri;
    }
    get uri() {
      return this._uri;
    }
    set range(E) {
      (E === void 0 != (this._range === void 0) || !E || !this._range || !E.isEqual(this._range)) && (this._range = E, this.modifications.range = E, this._onDidUpdateCommentThread.fire());
    }
    get range() {
      return this._range;
    }
    set canReply(E) {
      this._canReply !== E && (this._canReply = E, this.modifications.canReply = E, this._onDidUpdateCommentThread.fire());
    }
    get canReply() {
      return this._canReply;
    }
    get label() {
      return this._label;
    }
    set label(E) {
      this._label = E, this.modifications.label = E, this._onDidUpdateCommentThread.fire();
    }
    get contextValue() {
      return this._contextValue;
    }
    set contextValue(E) {
      this._contextValue = E, this.modifications.contextValue = E, this._onDidUpdateCommentThread.fire();
    }
    get comments() {
      return this._comments;
    }
    set comments(E) {
      this._comments = E, this.modifications.comments = E, this._onDidUpdateCommentThread.fire();
    }
    get collapsibleState() {
      return this._collapseState;
    }
    set collapsibleState(E) {
      this._collapseState !== E && (this._collapseState = E, this.modifications.collapsibleState = E, this._onDidUpdateCommentThread.fire());
    }
    get state() {
      return this._state;
    }
    set state(E) {
      this._state = E, typeof E == "object" ? (Q(this.extensionDescription, "commentThreadApplicability"), this.modifications.state = E.resolved, this.modifications.applicability = E.applicability) : this.modifications.state = E, this._onDidUpdateCommentThread.fire();
    }
    get isDisposed() {
      return this._isDiposed;
    }
    updateIsTemplate() {
      this._isTemplate && (this._isTemplate = !1, this.modifications.isTemplate = !1);
    }
    eventuallyUpdateCommentThread() {
      if (this._isDiposed) return;
      this.updateIsTemplate(), this._acceptInputDisposables.value || (this._acceptInputDisposables.value = new ke());
      const E = C => Object.prototype.hasOwnProperty.call(this.modifications, C),
        S = {};
      E("range") && (S.range = se.from(this._range)), E("label") && (S.label = this.label), E("contextValue") && (S.contextValue = this.contextValue ?? null), E("comments") && (S.comments = this._comments.map(C => d(this, C, this._commentsMap, this.extensionDescription))), E("collapsibleState") && (S.collapseState = _(this._collapseState)), E("canReply") && (S.canReply = this.canReply), E("state") && (S.state = g(this._state)), E("applicability") && (S.applicability = v(this._state)), E("isTemplate") && (S.isTemplate = this._isTemplate), this.modifications = {}, r.$updateCommentThread(this._commentControllerHandle, this.handle, this._id, this._uri, S);
    }
    getCommentByUniqueId(E) {
      for (const S of this._commentsMap) {
        const C = S[0],
          I = S[1];
        if (E === I) return C;
      }
    }
    async reveal(E, S) {
      Q(this.extensionDescription, "commentReveal");
      let C;
      E && E.body !== void 0 ? C = E : S = S ?? E;
      let I = C ? this._commentsMap.get(C) : void 0;
      I ??= this._commentsMap.get(this._comments[0]);
      let M = !0,
        N = !1;
      return S?.focus === DE.Reply ? (N = !0, M = !1) : S?.focus === DE.Comment && (M = !1), r.$revealCommentThread(this._commentControllerHandle, this.handle, I, {
        preserveFocus: M,
        focusReply: N
      });
    }
    async hide() {
      return r.$hideCommentThread(this._commentControllerHandle, this.handle);
    }
    dispose() {
      this._isDiposed || (this._isDiposed = !0, this._acceptInputDisposables.dispose(), this._onDidUpdateCommentThread.dispose(), this._localDisposables.dispose());
    }
  };
  i._handlePool = 0, J([Fh(100)], i.prototype, "eventuallyUpdateCommentThread", null);
  let l = i;
  class m {
    constructor(E, S, C, I, M) {
      this._extension = E, this._handle = S, this._id = C, this._label = I, this._threads = new Map(), this._localDisposables = new ke(), r.$registerCommentController(this.handle, C, I, this._extension.identifier.value);
      const N = this;
      this.value = Object.freeze({
        id: N.id,
        label: N.label,
        get options() {
          return N.options;
        },
        set options(U) {
          N.options = U;
        },
        get commentingRangeProvider() {
          return N.commentingRangeProvider;
        },
        set commentingRangeProvider(U) {
          N.commentingRangeProvider = U;
        },
        get reactionHandler() {
          return N.reactionHandler;
        },
        set reactionHandler(U) {
          N.reactionHandler = U;
        },
        get activeCommentThread() {
          return N.activeCommentThread;
        },
        createCommentThread(U, B, q) {
          return N.createCommentThread(U, B, q).value;
        },
        dispose: () => {
          N.dispose();
        }
      }), this._localDisposables.add({
        dispose: () => {
          r.$unregisterCommentController(this.handle);
        }
      }), this._localDisposables.add({
        dispose: M
      });
    }
    get id() {
      return this._id;
    }
    get label() {
      return this._label;
    }
    get handle() {
      return this._handle;
    }
    get commentingRangeProvider() {
      return this._commentingRangeProvider;
    }
    set commentingRangeProvider(E) {
      this._commentingRangeProvider = E, E?.resourceHints && Q(this._extension, "commentingRangeHint"), r.$updateCommentingRanges(this.handle, E?.resourceHints);
    }
    get reactionHandler() {
      return this._reactionHandler;
    }
    set reactionHandler(E) {
      this._reactionHandler = E, r.$updateCommentControllerFeatures(this.handle, {
        reactionHandler: !!E
      });
    }
    get options() {
      return this._options;
    }
    set options(E) {
      this._options = E, r.$updateCommentControllerFeatures(this.handle, {
        options: this._options
      });
    }
    get activeComment() {
      return Q(this._extension, "activeComment"), this._activeComment;
    }
    get activeCommentThread() {
      return Q(this._extension, "activeComment"), this._activeThread?.value;
    }
    createCommentThread(E, S, C) {
      const I = new l(this.id, this.handle, void 0, E, S, C, this._extension, !1, () => {
        this._threads.delete(I.handle);
      });
      return this._threads.set(I.handle, I), I;
    }
    $setActiveComment(E) {
      if (!E) {
        this._activeComment = void 0, this._activeThread = void 0;
        return;
      }
      const S = this._threads.get(E.commentThreadHandle);
      S && (this._activeComment = E.uniqueIdInThread ? S.getCommentByUniqueId(E.uniqueIdInThread) : void 0, this._activeThread = S);
    }
    $createCommentThreadTemplate(E, S, C) {
      const I = new l(this.id, this.handle, void 0, A.revive(E), se.to(S), [], this._extension, !0, () => {
        this._threads.delete(I.handle);
      }, C);
      return I.collapsibleState = o_.Expanded, this._threads.set(I.handle, I), I;
    }
    $updateCommentThreadTemplate(E, S) {
      const C = this._threads.get(E);
      C && (C.range = se.to(S));
    }
    $updateCommentThread(E, S) {
      const C = this._threads.get(E);
      if (!C) return;
      (M => Object.prototype.hasOwnProperty.call(S, M))("collapseState") && (C.collapsibleState = _(S.collapseState));
    }
    $deleteCommentThread(E) {
      this._threads.get(E)?.dispose(), this._threads.delete(E);
    }
    getCommentThread(E) {
      return this._threads.get(E);
    }
    dispose() {
      this._threads.forEach(E => {
        E.dispose();
      }), this._localDisposables.dispose();
    }
  }
  function d(R, E, S, C) {
    let I = S.get(E);
    return I || (I = ++R.commentHandle, S.set(E, I)), E.state !== void 0 && Q(C, "commentsDraftState"), E.reactions?.some(M => M.reactors !== void 0) && Q(C, "commentReactor"), {
      mode: E.mode,
      contextValue: E.contextValue,
      uniqueIdInThread: I,
      body: typeof E.body == "string" ? E.body : fn.from(E.body),
      userName: E.author.name,
      userIconPath: E.author.iconPath,
      label: E.label,
      commentReactions: E.reactions ? E.reactions.map(M => u(M)) : void 0,
      state: E.state,
      timestamp: E.timestamp?.toJSON()
    };
  }
  function u(R) {
    return {
      label: R.label,
      iconPath: R.iconPath ? XE(R.iconPath) : void 0,
      count: R.count,
      hasReacted: R.authorHasReacted,
      reactors: R.reactors && R.reactors.length > 0 && typeof R.reactors[0] != "string" ? R.reactors.map(E => E.name) : R.reactors
    };
  }
  function p(R) {
    return {
      label: R.label || "",
      count: R.count || 0,
      iconPath: R.iconPath ? A.revive(R.iconPath) : "",
      authorHasReacted: R.hasReacted || !1,
      reactors: R.reactors?.map(E => ({
        name: E
      }))
    };
  }
  function _(R) {
    if (R !== void 0) switch (R) {
      case OE.Expanded:
        return o_.Expanded;
      case OE.Collapsed:
        return o_.Collapsed;
    }
    return o_.Collapsed;
  }
  function g(R) {
    let E;
    if (typeof R == "object" ? E = R.resolved : E = R, E !== void 0) switch (E) {
      case PE.Unresolved:
        return Mf.Unresolved;
      case PE.Resolved:
        return Mf.Resolved;
    }
    return Mf.Unresolved;
  }
  function v(R) {
    let E;
    if (typeof R == "object" && (E = R.applicability), E !== void 0) switch (E) {
      case bE.Current:
        return Of.Current;
      case bE.Outdated:
        return Of.Outdated;
    }
    return Of.Current;
  }
  return new o();
}
T(), T(), T(), T(), T();
var Dt = (e => (e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated", e))(Dt || {});
T();
function P$(e) {
  const n = Dt[e];
  return typeof n != "string" ? e.toString() : n[0].toLowerCase() + n.substring(1).replace(/[A-Z]/g, a => "_" + a.toLowerCase());
}
var VT = class op extends Error {
  constructor(n, a = Dt.Unknown, r, s, o) {
    super(a4e(n, a)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = n, this.code = a, this.metadata = new Headers(r ?? {}), this.details = s ?? [], this.cause = o;
  }
  static from(n, a = Dt.Unknown) {
    return n instanceof op ? n : n instanceof Error ? n.name == "AbortError" ? new op(n.message, Dt.Canceled) : new op(n.message, a, void 0, void 0, n) : new op(String(n), a, void 0, void 0, n);
  }
  static [Symbol.hasInstance](n) {
    return n instanceof Error ? Object.getPrototypeOf(n) === op.prototype ? !0 : n.name === "ConnectError" && "code" in n && typeof n.code == "number" && "metadata" in n && "details" in n && Array.isArray(n.details) && "rawMessage" in n && typeof n.rawMessage == "string" && "cause" in n : !1;
  }
  findDetails(n) {
    const a = "typeName" in n ? {
        findMessage: s => s === n.typeName ? n : void 0
      } : n,
      r = [];
    for (const s of this.details) {
      if ("getType" in s) {
        a.findMessage(s.getType().typeName) && r.push(s);
        continue;
      }
      const o = a.findMessage(s.type);
      if (o) try {
        r.push(o.fromBinary(s.value));
      } catch {}
    }
    return r;
  }
};
function a4e(e, n) {
  return e.length ? `[${P$(n)}] ${e}` : `[${P$(n)}]`;
}
T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T();
var j9 = class wv extends be {
  constructor(n) {
    super(), this.code = 0, this.message = "", this.details = [], t.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new wv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new wv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new wv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(wv, n, a);
  }
};
j9.runtime = t, j9.typeName = "google.rpc.Status", j9.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "code",
  kind: "scalar",
  T: 5
}, {
  no: 2,
  name: "message",
  kind: "scalar",
  T: 9
}, {
  no: 3,
  name: "details",
  kind: "message",
  T: j7,
  repeated: !0
}]), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T();
var Pr = t.makeEnum("aiserver.v1.PrivacyMode", [{
  no: 0,
  name: "PRIVACY_MODE_UNSPECIFIED",
  localName: "UNSPECIFIED"
}, {
  no: 1,
  name: "PRIVACY_MODE_NO_STORAGE",
  localName: "NO_STORAGE"
}, {
  no: 2,
  name: "PRIVACY_MODE_NO_TRAINING",
  localName: "NO_TRAINING"
}, {
  no: 3,
  name: "PRIVACY_MODE_USAGE_DATA_TRAINING_ALLOWED",
  localName: "USAGE_DATA_TRAINING_ALLOWED"
}, {
  no: 4,
  name: "PRIVACY_MODE_USAGE_CODEBASE_TRAINING_ALLOWED",
  localName: "USAGE_CODEBASE_TRAINING_ALLOWED"
}]);
T(), T(), T(), T();
var X9 = t.makeMessageType("agent.v1.Range", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: X1
  }, {
    no: 2,
    name: "end",
    kind: "message",
    T: X1
  }]),
  X1 = t.makeMessageType("agent.v1.Position", () => [{
    no: 1,
    name: "line",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "column",
    kind: "scalar",
    T: 13
  }]),
  Dm = t.makeMessageType("agent.v1.OutputLocation", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "line_count",
    kind: "scalar",
    T: 3
  }]),
  WT = t.makeMessageType("agent.v1.SmartModeApproval", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  b$ = t.makeEnum("agent.v1.DiagnosticSeverity", [{
    no: 0,
    name: "DIAGNOSTIC_SEVERITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DIAGNOSTIC_SEVERITY_ERROR",
    localName: "ERROR"
  }, {
    no: 2,
    name: "DIAGNOSTIC_SEVERITY_WARNING",
    localName: "WARNING"
  }, {
    no: 3,
    name: "DIAGNOSTIC_SEVERITY_INFORMATION",
    localName: "INFORMATION"
  }, {
    no: 4,
    name: "DIAGNOSTIC_SEVERITY_HINT",
    localName: "HINT"
  }]),
  J9 = t.makeMessageType("agent.v1.DiagnosticsArgs", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  Q9 = t.makeMessageType("agent.v1.DiagnosticsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: t4e,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: r4e,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: s4e,
    oneof: "result"
  }, {
    no: 4,
    name: "file_not_found",
    kind: "message",
    T: o4e,
    oneof: "result"
  }, {
    no: 5,
    name: "permission_denied",
    kind: "message",
    T: i4e,
    oneof: "result"
  }]),
  t4e = t.makeMessageType("agent.v1.DiagnosticsSuccess", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagnostics",
    kind: "message",
    T: D$,
    repeated: !0
  }, {
    no: 3,
    name: "total_diagnostics",
    kind: "scalar",
    T: 5
  }]),
  D$ = t.makeMessageType("agent.v1.Diagnostic", () => [{
    no: 1,
    name: "severity",
    kind: "enum",
    T: t.getEnumType(b$)
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: X9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "is_stale",
    kind: "scalar",
    T: 8
  }]),
  r4e = t.makeMessageType("agent.v1.DiagnosticsError", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  s4e = t.makeMessageType("agent.v1.DiagnosticsRejected", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  o4e = t.makeMessageType("agent.v1.DiagnosticsFileNotFound", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  i4e = t.makeMessageType("agent.v1.DiagnosticsPermissionDenied", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]);
T(), T(), T(), T();
var l4e = t.makeMessageType("agent.v1.NetworkPolicyLoggingConfig", () => [{
    no: 1,
    name: "decision_log_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "log_format",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  m4e = t.makeMessageType("agent.v1.NetworkPolicy", () => [{
    no: 1,
    name: "version",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 2,
    name: "default_action",
    kind: "enum",
    T: t.getEnumType(c4e),
    opt: !0
  }, {
    no: 3,
    name: "deny",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "allow",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "logging",
    kind: "message",
    T: l4e,
    opt: !0
  }]),
  c4e = t.makeEnum("agent.v1.NetworkPolicy.DefaultAction", [{
    no: 0,
    name: "DEFAULT_ACTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DEFAULT_ACTION_ALLOW",
    localName: "ALLOW"
  }, {
    no: 2,
    name: "DEFAULT_ACTION_DENY",
    localName: "DENY"
  }]),
  Qs = t.makeMessageType("agent.v1.SandboxPolicy", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: t.getEnumType(Um)
  }, {
    no: 2,
    name: "network_access",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "additional_readwrite_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "additional_readonly_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "debug_output_dir",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "disable_tmp_write",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "allowlist_escalated",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "enable_shared_build_cache",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "network_policy",
    kind: "message",
    T: m4e,
    opt: !0
  }, {
    no: 11,
    name: "network_policy_strict",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "capture_denies",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 13,
    name: "skip_statsig_defaults",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 14,
    name: "read_boundary",
    kind: "enum",
    T: t.getEnumType(d4e)
  }, {
    no: 15,
    name: "additional_read_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Um = t.makeEnum("agent.v1.SandboxPolicy.Type", [{
    no: 0,
    name: "TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TYPE_INSECURE_NONE",
    localName: "INSECURE_NONE"
  }, {
    no: 2,
    name: "TYPE_WORKSPACE_READWRITE",
    localName: "WORKSPACE_READWRITE"
  }, {
    no: 3,
    name: "TYPE_WORKSPACE_READONLY",
    localName: "WORKSPACE_READONLY"
  }]),
  d4e = t.makeEnum("agent.v1.SandboxPolicy.ReadBoundaryMode", [{
    no: 0,
    name: "READ_BOUNDARY_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "READ_BOUNDARY_MODE_SYSTEM",
    localName: "SYSTEM"
  }, {
    no: 2,
    name: "READ_BOUNDARY_MODE_WORKSPACE",
    localName: "WORKSPACE"
  }]);
T();