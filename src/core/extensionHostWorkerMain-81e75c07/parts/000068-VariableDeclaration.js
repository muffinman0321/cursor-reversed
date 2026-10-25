var noopChatRequestHandler = () => {},
  stubChatDisposable = {
    dispose() {}
  },
  emptyChatSessionItemCollection = {
    size: 0,
    replace() {},
    forEach() {},
    add() {},
    delete() {},
    get() {},
    [Symbol.iterator]() {
      return [][Symbol.iterator]();
    }
  };
function createStubChatParticipant(e, a = noopChatRequestHandler) {
  let n,
    t = a,
    s,
    r,
    o,
    i,
    l,
    m,
    d,
    c,
    u,
    _;
  return {
    get id() {
      return e;
    },
    get iconPath() {
      return n;
    },
    set iconPath(T) {
      n = T;
    },
    get requestHandler() {
      return t;
    },
    set requestHandler(T) {
      t = T;
    },
    get followupProvider() {
      return s;
    },
    set followupProvider(T) {
      s = T;
    },
    get helpTextPrefix() {
      return r;
    },
    set helpTextPrefix(T) {
      r = T;
    },
    get helpTextVariablesPrefix() {
      return o;
    },
    set helpTextVariablesPrefix(T) {
      o = T;
    },
    get helpTextPostfix() {
      return i;
    },
    set helpTextPostfix(T) {
      i = T;
    },
    get welcomeMessageProvider() {
      return l;
    },
    set welcomeMessageProvider(T) {
      l = T;
    },
    get welcomeMessageContent() {
      return m;
    },
    set welcomeMessageContent(T) {
      m = T;
    },
    get titleProvider() {
      return d;
    },
    set titleProvider(T) {
      d = T;
    },
    get requester() {
      return c;
    },
    set requester(T) {
      c = T;
    },
    get supportIssueReporting() {
      return u;
    },
    set supportIssueReporting(T) {
      u = T;
    },
    get participantVariableProvider() {
      return _;
    },
    set participantVariableProvider(T) {
      _ = T;
    },
    get onDidReceiveFeedback() {
      return Event2.None;
    },
    get onDidPerformAction() {
      return Event2.None;
    },
    get onDidChangePauseState() {
      return Event2.None;
    },
    dispose() {}
  };
}
function createStubChatStatusItem(e) {
  let a = "",
    n = "",
    t;
  return {
    get id() {
      return e;
    },
    get title() {
      return a;
    },
    set title(s) {
      a = s;
    },
    get description() {
      return n;
    },
    set description(s) {
      n = s;
    },
    get detail() {
      return t;
    },
    set detail(s) {
      t = s;
    },
    show() {},
    hide() {},
    dispose() {}
  };
}
function createStubChatSessionItemController(e, a) {
  return {
    id: e,
    items: emptyChatSessionItemCollection,
    refreshHandler: a,
    onDidChangeChatSessionItemState: Event2.None,
    dispose() {},
    createChatSessionItem(n, t) {
      return {
        resource: n,
        label: t
      };
    },
    createChatSessionInputState(n) {
      return {
        sessionResource: void 0,
        groups: n,
        onDidDispose: Event2.None,
        onDidChange: Event2.None
      };
    }
  };
}
var NOTEBOOKS_UNAVAILABLE_IN_GLASS = "not available in Cursor Glass",
  stubNotebookDisposable = {
    dispose() {}
  };
function notebooksUnavailableError() {
  return new Error(`Notebooks are ${NOTEBOOKS_UNAVAILABLE_IN_GLASS}`);
}
function notebookApiUnavailableMessage(e) {
  return `${e} is ${NOTEBOOKS_UNAVAILABLE_IN_GLASS}`;
}
function createStubNotebookController(e, a, n, t, s, r) {
  const o = () => {};
  let i = t || e.identifier.value,
    l,
    m,
    d,
    c,
    u = s ?? o,
    _,
    T;
  const v = r ? [...r] : [];
  return {
    get id() {
      return a;
    },
    get notebookType() {
      return n;
    },
    onDidChangeSelectedNotebooks: Event2.None,
    get label() {
      return i;
    },
    set label(g) {
      i = g ?? e.displayName ?? e.name;
    },
    get detail() {
      return m ?? "";
    },
    set detail(g) {
      m = g;
    },
    get description() {
      return l ?? "";
    },
    set description(g) {
      l = g;
    },
    get supportedLanguages() {
      return d;
    },
    set supportedLanguages(g) {
      d = g;
    },
    get supportsExecutionOrder() {
      return c ?? !1;
    },
    set supportsExecutionOrder(g) {
      c = g;
    },
    get rendererScripts() {
      return v;
    },
    get executeHandler() {
      return u;
    },
    set executeHandler(g) {
      u = g ?? o;
    },
    get interruptHandler() {
      return _;
    },
    set interruptHandler(g) {
      _ = g;
    },
    set variableProvider(g) {
      checkProposedApiEnabled(e, "notebookVariableProvider"), T = g;
    },
    get variableProvider() {
      return T;
    },
    createNotebookCellExecution() {
      throw notebooksUnavailableError();
    },
    createNotebookExecution() {
      throw checkProposedApiEnabled(e, "notebookExecution"), notebooksUnavailableError();
    },
    dispose() {},
    updateNotebookAffinity(g, h) {
      h === NotebookControllerAffinity2.Hidden && checkProposedApiEnabled(e, "notebookControllerAffinityHidden");
    },
    onDidReceiveMessage: Event2.None,
    postMessage() {
      return checkProposedApiEnabled(e, "notebookMessaging"), Promise.resolve(!1);
    },
    asWebviewUri(g) {
      return checkProposedApiEnabled(e, "notebookMessaging"), g;
    }
  };
}
function createStubNotebookRendererMessaging() {
  return {
    onDidReceiveMessage: Event2.None,
    postMessage() {
      return Promise.resolve(!1);
    }
  };
}
function createStubNotebookControllerDetectionTask() {
  return {
    dispose() {}
  };
}
var ExtHostClipboard = class {
    constructor(e) {
      const a = e.getProxy(MainContext.MainThreadClipboard);
      this.value = Object.freeze({
        readText() {
          return a.$readText();
        },
        writeText(n) {
          return a.$writeText(n);
        }
      });
    }
  },
  webviewResourceBaseHost = "vscode-cdn.net",
  webviewRootResourceAuthority = `vscode-resource.${webviewResourceBaseHost}`,
  webviewGenericCspSource = `'self' https://*.${webviewResourceBaseHost}`;
function asWebviewUri(e, a) {
  return e.scheme === Schemas.http || e.scheme === Schemas.https ? e : (a && a.authority && a.isRemote && e.scheme === Schemas.file && (e = URI.from({
    scheme: Schemas.vscodeRemote,
    authority: a.authority,
    path: e.path
  })), URI.from({
    scheme: Schemas.https,
    authority: `${e.scheme}+${encodeAuthority(e.authority)}.${webviewRootResourceAuthority}`,
    path: e.path,
    fragment: e.fragment,
    query: e.query
  }));
}
function encodeAuthority(e) {
  return e.replace(/./g, a => {
    const n = a.charCodeAt(0);
    return n >= CharCode.a && n <= CharCode.z || n >= CharCode.A && n <= CharCode.Z || n >= CharCode.Digit0 && n <= CharCode.Digit9 ? a : "-" + n.toString(16).padStart(4, "0");
  });
}
var ExtHostEditorInsets = class {
  constructor(e, a, n) {
    this._proxy = e, this._editors = a, this._remoteInfo = n, this._handlePool = 0, this._disposables = new DisposableStore(), this._insets = new Map(), this._disposables.add(a.onDidChangeVisibleTextEditors(() => {
      const t = a.getVisibleTextEditors();
      for (const s of this._insets.values()) t.indexOf(s.editor) < 0 && s.inset.dispose();
    }));
  }
  dispose() {
    this._insets.forEach(e => e.inset.dispose()), this._disposables.dispose();
  }
  createWebviewEditorInset(e, a, n, t, s) {
    let r;
    for (const u of this._editors.getVisibleTextEditors(!0)) if (u.value === e) {
      r = u;
      break;
    }
    if (!r) throw new Error("not a visible editor");
    const o = this,
      i = this._handlePool++,
      l = new Emitter(),
      m = new Emitter(),
      d = new class {
        constructor() {
          this._html = "", this._options = Object.create(null);
        }
        asWebviewUri(u) {
          return asWebviewUri(u, o._remoteInfo);
        }
        get cspSource() {
          return webviewGenericCspSource;
        }
        set options(u) {
          this._options = u, o._proxy.$setOptions(i, u);
        }
        get options() {
          return this._options;
        }
        set html(u) {
          this._html = u, o._proxy.$setHtml(i, u);
        }
        get html() {
          return this._html;
        }
        get onDidReceiveMessage() {
          return l.event;
        }
        postMessage(u) {
          return o._proxy.$postMessage(i, u);
        }
      }(),
      c = new class {
        constructor() {
          this.editor = e, this.line = a, this.height = n, this.webview = d, this.onDidDispose = m.event;
        }
        dispose() {
          o._insets.has(i) && (o._insets.delete(i), o._proxy.$disposeEditorInset(i), m.fire(), m.dispose(), l.dispose());
        }
      }();
    return this._proxy.$createEditorInset(i, r.id, r.value.document.uri, a + 1, n, t || {}, s.identifier, s.extensionLocation), this._insets.set(i, {
      editor: e,
      inset: c,
      onDidReceiveMessage: l
    }), c;
  }
  $onDidDispose(e) {
    const a = this._insets.get(e);
    a && a.inset.dispose();
  }
  $onDidReceiveMessage(e, a) {
    this._insets.get(e)?.onDidReceiveMessage.fire(a);
  }
};
function createExtHostComments(e, a, n) {
  const t = e.getProxy(MainContext.MainThreadComments),
    s = class Rs {
      constructor() {
        this._commentControllers = new Map(), a.registerArgumentProcessor({
          processArgument: g => {
            if (g && g.$mid === MarshalledId.CommentController) {
              const h = this._commentControllers.get(g.handle);
              return h ? h.value : g;
            } else if (g && g.$mid === MarshalledId.CommentThread) {
              const h = g,
                S = this._commentControllers.get(h.commentControlHandle);
              if (!S) return h;
              const y = S.getCommentThread(h.commentThreadHandle);
              return y ? y.value : h;
            } else if (g && (g.$mid === MarshalledId.CommentThreadReply || g.$mid === MarshalledId.CommentThreadInstance)) {
              const h = this._commentControllers.get(g.thread.commentControlHandle);
              if (!h) return g;
              const S = h.getCommentThread(g.thread.commentThreadHandle);
              return S ? g.$mid === MarshalledId.CommentThreadInstance ? S.value : {
                thread: S.value,
                text: g.text
              } : g;
            } else if (g && g.$mid === MarshalledId.CommentNode) {
              const h = this._commentControllers.get(g.thread.commentControlHandle);
              if (!h) return g;
              const S = h.getCommentThread(g.thread.commentThreadHandle);
              if (!S) return g;
              const y = g.commentUniqueId,
                A = S.getCommentByUniqueId(y);
              return A || g;
            } else if (g && g.$mid === MarshalledId.CommentThreadNode) {
              const h = this._commentControllers.get(g.thread.commentControlHandle);
              if (!h) return g;
              const S = h.getCommentThread(g.thread.commentThreadHandle);
              if (!S) return g;
              const y = g.text,
                A = g.commentUniqueId,
                C = S.getCommentByUniqueId(A);
              return C ? (typeof C.body == "string" ? C.body = y : C.body = new MarkdownString2(y), C) : g;
            }
            return g;
          }
        });
      }
      createCommentController(g, h, S) {
        const y = Rs.handlePool++,
          A = new l(g, y, h, S, () => {
            this._commentControllers.delete(y);
          });
        return this._commentControllers.set(A.handle, A), A.value;
      }
      async $createCommentThreadTemplate(g, h, S, y) {
        const A = this._commentControllers.get(g);
        A && A.$createCommentThreadTemplate(h, S, y);
      }
      async $setActiveComment(g, h) {
        const S = this._commentControllers.get(g);
        S && S.$setActiveComment(h ?? void 0);
      }
      async $updateCommentThreadTemplate(g, h, S) {
        const y = this._commentControllers.get(g);
        y && y.$updateCommentThreadTemplate(h, S);
      }
      $deleteCommentThread(g, h) {
        this._commentControllers.get(g)?.$deleteCommentThread(h);
      }
      async $updateCommentThread(g, h, S) {
        this._commentControllers.get(g)?.$updateCommentThread(h, S);
      }
      async $provideCommentingRanges(g, h, S) {
        const y = this._commentControllers.get(g);
        if (!y || !y.commentingRangeProvider) return Promise.resolve(void 0);
        const A = await n.ensureDocumentData(URI.revive(h));
        return asPromise(async () => {
          const C = await y.commentingRangeProvider?.provideCommentingRanges(A.document, S);
          let M;
          return Array.isArray(C) ? M = {
            ranges: C,
            fileComments: !1
          } : C ? M = {
            ranges: C.ranges || [],
            fileComments: C.enableFileComments || !1
          } : M = C ?? void 0, M;
        }).then(C => {
          let M;
          return C && (M = {
            ranges: C.ranges.map(b => Range3.from(b)),
            fileComments: C.fileComments
          }), M;
        });
      }
      $toggleReaction(g, h, S, y, A) {
        const C = this._commentControllers.get(g);
        return !C || !C.reactionHandler ? Promise.resolve(void 0) : asPromise(() => {
          const M = C.getCommentThread(h);
          if (M) {
            const b = M.getCommentByUniqueId(y.uniqueIdInThread);
            if (C !== void 0 && b && C.reactionHandler) return C.reactionHandler(b, c(A));
          }
          return Promise.resolve(void 0);
        });
      }
    };
  s.handlePool = 0;
  let r = s;
  const o = class Ss {
    constructor(g, h, S, y, A, C, M, b, U, G) {
      this._commentControllerHandle = h, this._id = S, this._uri = y, this._range = A, this._comments = C, this.extensionDescription = M, this._isTemplate = b, this.handle = Ss._handlePool++, this.commentHandle = 0, this.modifications = Object.create(null), this._onDidUpdateCommentThread = new Emitter(), this.onDidUpdateCommentThread = this._onDidUpdateCommentThread.event, this._canReply = !0, this._localDisposables = new DisposableStore(), this._commentsMap = new Map(), this._acceptInputDisposables = new MutableDisposable(), this._acceptInputDisposables.value = new DisposableStore(), this._id === void 0 && (this._id = `${g}.${this.handle}`), t.$createCommentThread(h, this.handle, this._id, this._uri, Range3.from(this._range), this._comments.map(F => m(this, F, this._commentsMap, this.extensionDescription)), M.identifier, this._isTemplate, G), this._isDiposed = !1, this._localDisposables.add({
        dispose: U
      }), this._localDisposables.add(this.onDidUpdateCommentThread(() => {
        this.eventuallyUpdateCommentThread();
      })), this._localDisposables.add({
        dispose: () => {
          t.$deleteCommentThread(h, this.handle);
        }
      });
      const x = this;
      this.value = {
        get uri() {
          return x.uri;
        },
        get range() {
          return x.range;
        },
        set range(F) {
          x.range = F;
        },
        get comments() {
          return x.comments;
        },
        set comments(F) {
          x.comments = F;
        },
        get collapsibleState() {
          return x.collapsibleState;
        },
        set collapsibleState(F) {
          x.collapsibleState = F;
        },
        get canReply() {
          return x.canReply;
        },
        set canReply(F) {
          x.canReply = F;
        },
        get contextValue() {
          return x.contextValue;
        },
        set contextValue(F) {
          x.contextValue = F;
        },
        get label() {
          return x.label;
        },
        set label(F) {
          x.label = F;
        },
        get state() {
          return x.state;
        },
        set state(F) {
          x.state = F;
        },
        reveal: (F, V) => x.reveal(F, V),
        hide: () => x.hide(),
        dispose: () => {
          x.dispose();
        }
      };
    }
    set threadId(g) {
      this._id = g;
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
    set range(g) {
      (g === void 0 != (this._range === void 0) || !g || !this._range || !g.isEqual(this._range)) && (this._range = g, this.modifications.range = g, this._onDidUpdateCommentThread.fire());
    }
    get range() {
      return this._range;
    }
    set canReply(g) {
      this._canReply !== g && (this._canReply = g, this.modifications.canReply = g, this._onDidUpdateCommentThread.fire());
    }
    get canReply() {
      return this._canReply;
    }
    get label() {
      return this._label;
    }
    set label(g) {
      this._label = g, this.modifications.label = g, this._onDidUpdateCommentThread.fire();
    }
    get contextValue() {
      return this._contextValue;
    }
    set contextValue(g) {
      this._contextValue = g, this.modifications.contextValue = g, this._onDidUpdateCommentThread.fire();
    }
    get comments() {
      return this._comments;
    }
    set comments(g) {
      this._comments = g, this.modifications.comments = g, this._onDidUpdateCommentThread.fire();
    }
    get collapsibleState() {
      return this._collapseState;
    }
    set collapsibleState(g) {
      this._collapseState !== g && (this._collapseState = g, this.modifications.collapsibleState = g, this._onDidUpdateCommentThread.fire());
    }
    get state() {
      return this._state;
    }
    set state(g) {
      this._state = g, typeof g == "object" ? (checkProposedApiEnabled(this.extensionDescription, "commentThreadApplicability"), this.modifications.state = g.resolved, this.modifications.applicability = g.applicability) : this.modifications.state = g, this._onDidUpdateCommentThread.fire();
    }
    get isDisposed() {
      return this._isDiposed;
    }
    updateIsTemplate() {
      this._isTemplate && (this._isTemplate = !1, this.modifications.isTemplate = !1);
    }
    eventuallyUpdateCommentThread() {
      if (this._isDiposed) return;
      this.updateIsTemplate(), this._acceptInputDisposables.value || (this._acceptInputDisposables.value = new DisposableStore());
      const g = S => Object.prototype.hasOwnProperty.call(this.modifications, S),
        h = {};
      g("range") && (h.range = Range3.from(this._range)), g("label") && (h.label = this.label), g("contextValue") && (h.contextValue = this.contextValue ?? null), g("comments") && (h.comments = this._comments.map(S => m(this, S, this._commentsMap, this.extensionDescription))), g("collapsibleState") && (h.collapseState = u(this._collapseState)), g("canReply") && (h.canReply = this.canReply), g("state") && (h.state = _(this._state)), g("applicability") && (h.applicability = T(this._state)), g("isTemplate") && (h.isTemplate = this._isTemplate), this.modifications = {}, t.$updateCommentThread(this._commentControllerHandle, this.handle, this._id, this._uri, h);
    }
    getCommentByUniqueId(g) {
      for (const h of this._commentsMap) {
        const S = h[0],
          y = h[1];
        if (g === y) return S;
      }
    }
    async reveal(g, h) {
      checkProposedApiEnabled(this.extensionDescription, "commentReveal");
      let S;
      g && g.body !== void 0 ? S = g : h = h ?? g;
      let y = S ? this._commentsMap.get(S) : void 0;
      y ??= this._commentsMap.get(this._comments[0]);
      let A = !0,
        C = !1;
      return h?.focus === CommentThreadFocus.Reply ? (C = !0, A = !1) : h?.focus === CommentThreadFocus.Comment && (A = !1), t.$revealCommentThread(this._commentControllerHandle, this.handle, y, {
        preserveFocus: A,
        focusReply: C
      });
    }
    async hide() {
      return t.$hideCommentThread(this._commentControllerHandle, this.handle);
    }
    dispose() {
      this._isDiposed || (this._isDiposed = !0, this._acceptInputDisposables.dispose(), this._onDidUpdateCommentThread.dispose(), this._localDisposables.dispose());
    }
  };
  o._handlePool = 0, __decorate([debounce2(100)], o.prototype, "eventuallyUpdateCommentThread", null);
  let i = o;
  class l {
    constructor(g, h, S, y, A) {
      this._extension = g, this._handle = h, this._id = S, this._label = y, this._threads = new Map(), this._localDisposables = new DisposableStore(), t.$registerCommentController(this.handle, S, y, this._extension.identifier.value);
      const C = this;
      this.value = Object.freeze({
        id: C.id,
        label: C.label,
        get options() {
          return C.options;
        },
        set options(M) {
          C.options = M;
        },
        get commentingRangeProvider() {
          return C.commentingRangeProvider;
        },
        set commentingRangeProvider(M) {
          C.commentingRangeProvider = M;
        },
        get reactionHandler() {
          return C.reactionHandler;
        },
        set reactionHandler(M) {
          C.reactionHandler = M;
        },
        get activeCommentThread() {
          return C.activeCommentThread;
        },
        createCommentThread(M, b, U) {
          return C.createCommentThread(M, b, U).value;
        },
        dispose: () => {
          C.dispose();
        }
      }), this._localDisposables.add({
        dispose: () => {
          t.$unregisterCommentController(this.handle);
        }
      }), this._localDisposables.add({
        dispose: A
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
    set commentingRangeProvider(g) {
      this._commentingRangeProvider = g, g?.resourceHints && checkProposedApiEnabled(this._extension, "commentingRangeHint"), t.$updateCommentingRanges(this.handle, g?.resourceHints);
    }
    get reactionHandler() {
      return this._reactionHandler;
    }
    set reactionHandler(g) {
      this._reactionHandler = g, t.$updateCommentControllerFeatures(this.handle, {
        reactionHandler: !!g
      });
    }
    get options() {
      return this._options;
    }
    set options(g) {
      this._options = g, t.$updateCommentControllerFeatures(this.handle, {
        options: this._options
      });
    }
    get activeComment() {
      return checkProposedApiEnabled(this._extension, "activeComment"), this._activeComment;
    }
    get activeCommentThread() {
      return checkProposedApiEnabled(this._extension, "activeComment"), this._activeThread?.value;
    }
    createCommentThread(g, h, S) {
      const y = new i(this.id, this.handle, void 0, g, h, S, this._extension, !1, () => {
        this._threads.delete(y.handle);
      });
      return this._threads.set(y.handle, y), y;
    }
    $setActiveComment(g) {
      if (!g) {
        this._activeComment = void 0, this._activeThread = void 0;
        return;
      }
      const h = this._threads.get(g.commentThreadHandle);
      h && (this._activeComment = g.uniqueIdInThread ? h.getCommentByUniqueId(g.uniqueIdInThread) : void 0, this._activeThread = h);
    }
    $createCommentThreadTemplate(g, h, S) {
      const y = new i(this.id, this.handle, void 0, URI.revive(g), Range3.to(h), [], this._extension, !0, () => {
        this._threads.delete(y.handle);
      }, S);
      return y.collapsibleState = CommentThreadCollapsibleState.Expanded, this._threads.set(y.handle, y), y;
    }
    $updateCommentThreadTemplate(g, h) {
      const S = this._threads.get(g);
      S && (S.range = Range3.to(h));
    }
    $updateCommentThread(g, h) {
      const S = this._threads.get(g);
      if (!S) return;
      (A => Object.prototype.hasOwnProperty.call(h, A))("collapseState") && (S.collapsibleState = u(h.collapseState));
    }
    $deleteCommentThread(g) {
      this._threads.get(g)?.dispose(), this._threads.delete(g);
    }
    getCommentThread(g) {
      return this._threads.get(g);
    }
    dispose() {
      this._threads.forEach(g => {
        g.dispose();
      }), this._localDisposables.dispose();
    }
  }
  function m(v, g, h, S) {
    let y = h.get(g);
    return y || (y = ++v.commentHandle, h.set(g, y)), g.state !== void 0 && checkProposedApiEnabled(S, "commentsDraftState"), g.reactions?.some(A => A.reactors !== void 0) && checkProposedApiEnabled(S, "commentReactor"), {
      mode: g.mode,
      contextValue: g.contextValue,
      uniqueIdInThread: y,
      body: typeof g.body == "string" ? g.body : MarkdownString3.from(g.body),
      userName: g.author.name,
      userIconPath: g.author.iconPath,
      label: g.label,
      commentReactions: g.reactions ? g.reactions.map(A => d(A)) : void 0,
      state: g.state,
      timestamp: g.timestamp?.toJSON()
    };
  }
  function d(v) {
    return {
      label: v.label,
      iconPath: v.iconPath ? pathOrURIToURI(v.iconPath) : void 0,
      count: v.count,
      hasReacted: v.authorHasReacted,
      reactors: v.reactors && v.reactors.length > 0 && typeof v.reactors[0] != "string" ? v.reactors.map(g => g.name) : v.reactors
    };
  }
  function c(v) {
    return {
      label: v.label || "",
      count: v.count || 0,
      iconPath: v.iconPath ? URI.revive(v.iconPath) : "",
      authorHasReacted: v.hasReacted || !1,
      reactors: v.reactors?.map(g => ({
        name: g
      }))
    };
  }
  function u(v) {
    if (v !== void 0) switch (v) {
      case CommentThreadCollapsibleState2.Expanded:
        return CommentThreadCollapsibleState.Expanded;
      case CommentThreadCollapsibleState2.Collapsed:
        return CommentThreadCollapsibleState.Collapsed;
    }
    return CommentThreadCollapsibleState.Collapsed;
  }
  function _(v) {
    let g;
    if (typeof v == "object" ? g = v.resolved : g = v, g !== void 0) switch (g) {
      case CommentThreadState2.Unresolved:
        return CommentThreadState.Unresolved;
      case CommentThreadState2.Resolved:
        return CommentThreadState.Resolved;
    }
    return CommentThreadState.Unresolved;
  }
  function T(v) {
    let g;
    if (typeof v == "object" && (g = v.applicability), g !== void 0) switch (g) {
      case CommentThreadApplicability2.Current:
        return CommentThreadApplicability.Current;
      case CommentThreadApplicability2.Outdated:
        return CommentThreadApplicability.Outdated;
    }
    return CommentThreadApplicability.Current;
  }
  return new r();
}
var Code = (e => (e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated", e))(Code || {});
function codeToString(e) {
  const a = Code[e];
  return typeof a != "string" ? e.toString() : a[0].toLowerCase() + a.substring(1).replace(/[A-Z]/g, n => "_" + n.toLowerCase());
}
var ConnectError = class je extends Error {
  constructor(a, n = Code.Unknown, t, s, r) {
    super(createMessage(a, n)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = a, this.code = n, this.metadata = new Headers(t ?? {}), this.details = s ?? [], this.cause = r;
  }
  static from(a, n = Code.Unknown) {
    return a instanceof je ? a : a instanceof Error ? a.name == "AbortError" ? new je(a.message, Code.Canceled) : new je(a.message, n, void 0, void 0, a) : new je(String(a), n, void 0, void 0, a);
  }
  static [Symbol.hasInstance](a) {
    return a instanceof Error ? Object.getPrototypeOf(a) === je.prototype ? !0 : a.name === "ConnectError" && "code" in a && typeof a.code == "number" && "metadata" in a && "details" in a && Array.isArray(a.details) && "rawMessage" in a && typeof a.rawMessage == "string" && "cause" in a : !1;
  }
  findDetails(a) {
    const n = "typeName" in a ? {
        findMessage: s => s === a.typeName ? a : void 0
      } : a,
      t = [];
    for (const s of this.details) {
      if ("getType" in s) {
        n.findMessage(s.getType().typeName) && t.push(s);
        continue;
      }
      const r = n.findMessage(s.type);
      if (r) try {
        t.push(r.fromBinary(s.value));
      } catch {}
    }
    return t;
  }
};
function createMessage(e, a) {
  return e.length ? `[${codeToString(a)}] ${e}` : `[${codeToString(a)}]`;
}
var _Status = class Tn extends Message {
  constructor(a) {
    super(), this.code = 0, this.message = "", this.details = [], proto3.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new Tn().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Tn().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Tn().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(Tn, a, n);
  }
};
_Status.runtime = proto3, _Status.typeName = "google.rpc.Status", _Status.fields = proto3.util.newFieldList(() => [{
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
  T: Any,
  repeated: !0
}]);