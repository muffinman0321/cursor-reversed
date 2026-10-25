var OAy = class {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      this.commentThreadHandle = e, this.controllerHandle = t, this.extensionId = n, this.threadId = i, this.resource = r, this._range = s, this._canReply = a, this._isTemplate = c, this.editorId = l, this._onDidChangeInput = new be(), this._onDidChangeLabel = new be(), this.onDidChangeLabel = this._onDidChangeLabel.event, this._onDidChangeComments = new be(), this._onDidChangeCanReply = new be(), this._collapsibleState = PU.Collapsed, this._onDidChangeCollapsibleState = new be(), this.onDidChangeCollapsibleState = this._onDidChangeCollapsibleState.event, this._onDidChangeInitialCollapsibleState = new be(), this.onDidChangeInitialCollapsibleState = this._onDidChangeInitialCollapsibleState.event, this._onDidChangeApplicability = new be(), this.onDidChangeApplicability = this._onDidChangeApplicability.event, this._onDidChangeState = new be(), this.onDidChangeState = this._onDidChangeState.event, this._isDisposed = !1, c ? this.comments = [] : o && (this._comments = o);
    }
    get input() {
      return this._input;
    }
    set input(e) {
      this._input = e, this._onDidChangeInput.fire(e);
    }
    get onDidChangeInput() {
      return this._onDidChangeInput.event;
    }
    get label() {
      return this._label;
    }
    set label(e) {
      this._label = e, this._onDidChangeLabel.fire(this._label);
    }
    get contextValue() {
      return this._contextValue;
    }
    set contextValue(e) {
      this._contextValue = e;
    }
    get comments() {
      return this._comments;
    }
    set comments(e) {
      this._comments = e, this._onDidChangeComments.fire(this._comments);
    }
    get onDidChangeComments() {
      return this._onDidChangeComments.event;
    }
    set range(e) {
      this._range = e;
    }
    get range() {
      return this._range;
    }
    get onDidChangeCanReply() {
      return this._onDidChangeCanReply.event;
    }
    set canReply(e) {
      this._canReply = e, this._onDidChangeCanReply.fire(!!this._canReply);
    }
    get canReply() {
      return this._canReply;
    }
    get collapsibleState() {
      return this._collapsibleState;
    }
    set collapsibleState(e) {
      this.initialCollapsibleState === void 0 && (this.initialCollapsibleState = e), e !== this._collapsibleState && (this._collapsibleState = e, this._onDidChangeCollapsibleState.fire(this._collapsibleState));
    }
    get initialCollapsibleState() {
      return this._initialCollapsibleState;
    }
    set initialCollapsibleState(e) {
      this._initialCollapsibleState = e, this._onDidChangeInitialCollapsibleState.fire(e);
    }
    get isDisposed() {
      return this._isDisposed;
    }
    isDocumentCommentThread() {
      return this._range === void 0 || _t.isIRange(this._range);
    }
    get state() {
      return this._state;
    }
    set state(e) {
      this._state = e, this._onDidChangeState.fire(this._state);
    }
    get applicability() {
      return this._applicability;
    }
    set applicability(e) {
      this._applicability = e, this._onDidChangeApplicability.fire(e);
    }
    get isTemplate() {
      return this._isTemplate;
    }
    batchUpdate(e) {
      const t = n => Object.prototype.hasOwnProperty.call(e, n);
      t("range") && (this._range = e.range), t("label") && (this._label = e.label), t("contextValue") && (this._contextValue = e.contextValue === null ? void 0 : e.contextValue), t("comments") && (this.comments = e.comments), t("collapseState") && (this.collapsibleState = e.collapseState), t("canReply") && (this.canReply = e.canReply), t("state") && (this.state = e.state), t("applicability") && (this.applicability = e.applicability), t("isTemplate") && (this._isTemplate = e.isTemplate);
    }
    hasComments() {
      return !!this.comments && this.comments.length > 0;
    }
    dispose() {
      this._isDisposed = !0, this._onDidChangeCollapsibleState.dispose(), this._onDidChangeComments.dispose(), this._onDidChangeInput.dispose(), this._onDidChangeLabel.dispose(), this._onDidChangeState.dispose();
    }
    toJSON() {
      return {
        $mid: G0.CommentThread,
        commentControlHandle: this.controllerHandle,
        commentThreadHandle: this.commentThreadHandle
      };
    }
  },
  FAy = class {
    constructor(e) {
      this.thread = e, this.disposableStore = new We();
    }
    dispose() {
      this.disposableStore.dispose();
    }
  },
  BAy = class {
    constructor(e, t, n, i, r, s, o) {
      this._proxy = e, this._commentService = t, this._handle = n, this._uniqueId = i, this._id = r, this._label = s, this._features = o, this._threads = new fo();
    }
    get handle() {
      return this._handle;
    }
    get id() {
      return this._id;
    }
    get contextValue() {
      return this._id;
    }
    get proxy() {
      return this._proxy;
    }
    get label() {
      return this._label;
    }
    get reactions() {
      return this._reactions;
    }
    set reactions(e) {
      this._reactions = e;
    }
    get options() {
      return this._features.options;
    }
    get features() {
      return this._features;
    }
    get owner() {
      return this._id;
    }
    get activeComment() {
      return this._activeComment;
    }
    async setActiveCommentAndThread(e) {
      return this._activeComment = e, this._proxy.$setActiveComment(this._handle, e ? {
        commentThreadHandle: e.thread.commentThreadHandle,
        uniqueIdInThread: e.comment?.uniqueIdInThread
      } : void 0);
    }
    updateFeatures(e) {
      this._features = e;
    }
    createCommentThread(e, t, n, i, r, s, o, a) {
      const c = new OAy(t, this.handle, e, n, Ae.revive(i).toString(), r, s, !0, o, a),
        l = new FAy(c);
      return this._threads.set(t, l), l.disposableStore.add(c.onDidChangeCollapsibleState(() => {
        this.proxy.$updateCommentThread(this.handle, c.commentThreadHandle, {
          collapseState: c.collapsibleState
        });
      })), c.isDocumentCommentThread() ? this._commentService.updateComments(this._uniqueId, {
        added: [c],
        removed: [],
        changed: [],
        pending: []
      }) : this._commentService.updateNotebookComments(this._uniqueId, {
        added: [c],
        removed: [],
        changed: [],
        pending: []
      }), c;
    }
    updateCommentThread(e, t, n, i) {
      const r = this.getKnownThread(e);
      r.batchUpdate(i), r.isDocumentCommentThread() ? this._commentService.updateComments(this._uniqueId, {
        added: [],
        removed: [],
        changed: [r],
        pending: []
      }) : this._commentService.updateNotebookComments(this._uniqueId, {
        added: [],
        removed: [],
        changed: [r],
        pending: []
      });
    }
    deleteCommentThread(e) {
      const t = this.getKnownThread(e);
      this._threads.deleteAndDispose(e), t.dispose(), t.isDocumentCommentThread() ? this._commentService.updateComments(this._uniqueId, {
        added: [],
        removed: [t],
        changed: [],
        pending: []
      }) : this._commentService.updateNotebookComments(this._uniqueId, {
        added: [],
        removed: [t],
        changed: [],
        pending: []
      });
    }
    deleteCommentThreadMain(e) {
      for (const {
        thread: t
      } of this._threads.values()) t.threadId === e && this._proxy.$deleteCommentThread(this._handle, t.commentThreadHandle);
    }
    updateInput(e) {
      const t = this.activeEditingCommentThread;
      if (t && t.input) {
        const n = t.input;
        n.value = e, t.input = n;
      }
    }
    updateCommentingRanges(e) {
      this._commentService.updateCommentingRanges(this._uniqueId, e);
    }
    getKnownThread(e) {
      const t = this._threads.get(e);
      if (!t) throw new Error("unknown thread");
      return t.thread;
    }
    async getDocumentComments(e, t) {
      if (e.scheme === ft.vscodeNotebookCell) return {
        uniqueOwner: this._uniqueId,
        label: this.label,
        threads: [],
        commentingRanges: {
          resource: e,
          ranges: [],
          fileComments: !1
        }
      };
      const n = [];
      for (const r of [...this._threads.keys()]) {
        const s = this._threads.get(r);
        s.thread.resource === e.toString() && s.thread.isDocumentCommentThread() && n.push(s.thread);
      }
      const i = await this._proxy.$provideCommentingRanges(this.handle, e, t);
      return {
        uniqueOwner: this._uniqueId,
        label: this.label,
        threads: n,
        commentingRanges: {
          resource: e,
          ranges: i?.ranges || [],
          fileComments: !!i?.fileComments
        }
      };
    }
    async getNotebookComments(e, t) {
      if (e.scheme !== ft.vscodeNotebookCell) return {
        uniqueOwner: this._uniqueId,
        label: this.label,
        threads: []
      };
      const n = [];
      for (const i of [...this._threads.keys()]) {
        const r = this._threads.get(i);
        r.thread.resource === e.toString() && (r.thread.isDocumentCommentThread() || n.push(r.thread));
      }
      return {
        uniqueOwner: this._uniqueId,
        label: this.label,
        threads: n
      };
    }
    async toggleReaction(e, t, n, i, r) {
      return this._proxy.$toggleReaction(this._handle, t.commentThreadHandle, e, n, i);
    }
    getAllComments() {
      const e = [];
      for (const t of [...this._threads.keys()]) e.push(this._threads.get(t).thread);
      return e;
    }
    createCommentThreadTemplate(e, t, n) {
      return this._proxy.$createCommentThreadTemplate(this.handle, e, t, n);
    }
    async updateCommentThreadTemplate(e, t) {
      await this._proxy.$updateCommentThreadTemplate(this.handle, e, t);
    }
    toJSON() {
      return {
        $mid: G0.CommentController,
        handle: this.handle
      };
    }
  },
  bGp = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._commentService = t, this._viewsService = n, this._viewDescriptorService = i, this._uriIdentityService = r, this._editorService = s, this._handlers = new Map(), this._commentControllers = new Map(), this._activeEditingCommentThreadDisposables = this._register(new We()), this._openViewListener = this._register(new on()), this._onChangeContainerListener = this._register(new on()), this._onChangeContainerLocationListener = this._register(new on()), this._proxy = e.getProxy(og.ExtHostComments), this._commentService.unregisterCommentController(), this._register(this._commentService.onDidChangeActiveEditingCommentThread(async o => {
        const a = o.controllerHandle,
          c = this._commentControllers.get(a);
        c && (this._activeEditingCommentThreadDisposables.clear(), this._activeEditingCommentThread = o, c.activeEditingCommentThread = this._activeEditingCommentThread);
      })), this._register(this._commentService.onResourceHasCommentingRanges(() => {
        this.registerView();
      })), this._register(this._commentService.onDidUpdateCommentThreads(() => {
        this.registerView();
      }));
    }
    $registerCommentController(e, t, n, i) {
      const r = `${t}-${i}`;
      this._handlers.set(e, r);
      const s = new BAy(this._proxy, this._commentService, e, r, t, n, {});
      this._commentService.registerCommentController(r, s), this._commentControllers.set(e, s), this._commentService.setWorkspaceComments(String(e), []);
    }
    $unregisterCommentController(e) {
      const t = this._handlers.get(e);
      this._handlers.delete(e), this._commentControllers.delete(e), typeof t == "string" && this._commentService.unregisterCommentController(t);
    }
    $updateCommentControllerFeatures(e, t) {
      const n = this._commentControllers.get(e);
      n && n.updateFeatures(t);
    }
    $createCommentThread(e, t, n, i, r, s, o, a, c) {
      const l = this._commentControllers.get(e);
      if (l) return l.createCommentThread(o.value, t, n, i, r, s, a, c);
    }
    $updateCommentThread(e, t, n, i, r) {
      const s = this._commentControllers.get(e);
      if (s) return s.updateCommentThread(t, n, i, r);
    }
    $deleteCommentThread(e, t) {
      const n = this._commentControllers.get(e);
      if (n) return n.deleteCommentThread(t);
    }
    $updateCommentingRanges(e, t) {
      const n = this._commentControllers.get(e);
      n && n.updateCommentingRanges(t);
    }
    async $revealCommentThread(e, t, n, i) {
      const r = this._commentControllers.get(e);
      if (!r) return Promise.resolve();
      const s = r.getAllComments().find(a => a.commentThreadHandle === t);
      if (!s || !s.isDocumentCommentThread()) return Promise.resolve();
      const o = s.comments?.find(a => a.uniqueIdInThread === n);
      cyr(this._commentService, this._editorService, this._uriIdentityService, s, o, i.focusReply, void 0, i.preserveFocus);
    }
    async $hideCommentThread(e, t) {
      const n = this._commentControllers.get(e);
      if (!n) return Promise.resolve();
      const i = n.getAllComments().find(r => r.commentThreadHandle === t);
      if (!i || !i.isDocumentCommentThread()) return Promise.resolve();
      i.collapsibleState = PU.Collapsed;
    }
    registerView() {
      const e = !!this._viewDescriptorService.getViewDescriptorById(HA);
      !e && !Yxy() || this.registerViewListeners(e);
    }
    setComments() {
      [...this._commentControllers.keys()].forEach(e => {
        const t = this._commentControllers.get(e).getAllComments();
        if (t.length) {
          const n = this.getHandler(e);
          this._commentService.setWorkspaceComments(n, t);
        }
      });
    }
    registerViewOpenedListener() {
      this._openViewListener.value || (this._openViewListener.value = this._viewsService.onDidChangeViewVisibility(e => {
        e.id === HA && e.visible && (this.setComments(), this._openViewListener && this._openViewListener.dispose());
      }));
    }
    registerViewListeners(e) {
      e || this.registerViewOpenedListener(), this._onChangeContainerListener.value || (this._onChangeContainerListener.value = this._viewDescriptorService.onDidChangeContainer(t => {
        t.views.find(n => n.id === HA) && (this.setComments(), this.registerViewOpenedListener());
      })), this._onChangeContainerLocationListener.value || (this._onChangeContainerLocationListener.value = this._viewDescriptorService.onDidChangeContainerLocation(t => {
        const n = this._viewDescriptorService.getViewContainerByViewId(HA);
        t.viewContainer.id === n?.id && (this.setComments(), this.registerViewOpenedListener());
      }));
    }
    getHandler(e) {
      if (!this._handlers.has(e)) throw new Error("Unknown handler");
      return this._handlers.get(e);
    }
  };
bGp = re([Wg(zp.MainThreadComments), C(1, yQ), C(2, Oc), C(3, ah), C(4, xa), C(5, hn)], bGp), I(), Ct(), we(), Ya(), Qt(), rr(), ul(), I(), Lr(), lc(), bu(), Ya(), Qt();
var yGp = 0,
  UAy = class {
    constructor(e, t, n, i) {
      this.result = e, this.fromTaskId = t, this.uriIdentityService = n, this.accessor = i, this.fileCoverage = new $c(), this.didAddCoverage = bY(this), this.tree = new aJt(), this.associatedData = new Map();
    }
    *allPerTestIDs() {
      const e = new Set();
      for (const t of this.tree.nodes) if (t.value && t.value.perTestData) for (const n of t.value.perTestData) e.has(n) || (e.add(n), yield n);
    }
    append(e, t) {
      const n = this.getComputedForUri(e.uri),
        i = this.result,
        r = (a, c) => {
          c[a] ? (c[a].covered += (e[a]?.covered || 0) - (n?.[a]?.covered || 0), c[a].total += (e[a]?.total || 0) - (n?.[a]?.total || 0)) : e[a] && (c[a] = {
            ...e[a]
          });
        },
        s = [...this.treePathForUri(e.uri, !0)],
        o = [];
      this.tree.mutatePath(this.treePathForUri(e.uri, !1), a => {
        if (o.push(a), o.length === s.length) {
          if (a.value) {
            const c = a.value;
            c.id = e.id, c.statement = e.statement, c.branch = e.branch, c.declaration = e.declaration;
          } else {
            const c = a.value = new HGn(e, i, this.accessor);
            this.fileCoverage.set(e.uri, c);
          }
        } else if (a.value) r("statement", a.value), r("branch", a.value), r("declaration", a.value), a.value.didChange.trigger(t);else {
          const c = lu(e);
          c.id = String(yGp++), c.uri = this.treePathToUri(s.slice(0, o.length)), a.value = new kGp(c, i);
        }
        if (e.testIds) {
          a.value.perTestData ??= new Set();
          for (const c of e.testIds) a.value.perTestData.add(c);
        }
      }), o && this.didAddCoverage.trigger(t, o);
    }
    filterTreeForTest(e) {
      const t = new aJt();
      for (const n of this.tree.values()) if (n instanceof HGn) {
        if (!n.perTestData?.has(e.toString())) continue;
        const i = [...this.treePathForUri(n.uri, !0)],
          r = [];
        t.mutatePath(this.treePathForUri(n.uri, !1), s => {
          r.push(s), s.value ??= new wGp(this.treePathToUri(i.slice(0, r.length)), n.fromResult);
        });
      }
      return t;
    }
    getAllFiles() {
      return this.fileCoverage;
    }
    getUri(e) {
      return this.fileCoverage.get(e);
    }
    getComputedForUri(e) {
      return this.tree.find(this.treePathForUri(e, !1));
    }
    *treePathForUri(e, t) {
      yield e.scheme, yield e.authority, yield* (!t && this.uriIdentityService.extUri.ignorePathCasing(e) ? e.path.toLowerCase() : e.path).split("/");
    }
    treePathToUri(e) {
      return Ae.from({
        scheme: e[0],
        authority: e[1],
        path: e.slice(2).join("/")
      });
    }
  },
  lna = (e, t, n) => {
    let i = e.covered,
      r = e.total;
    return t && (i += t.covered, r += t.total), n && (i += n.covered, r += n.total), r === 0 ? 1 : i / r;
  },
  SGp = class {
    constructor(e, t) {
      this.fromResult = t, this.didChange = bY(this), this.id = e.id, this.uri = e.uri, this.statement = e.statement, this.branch = e.branch, this.declaration = e.declaration;
    }
    get tpc() {
      return lna(this.statement, this.branch, this.declaration);
    }
  },
  kGp = class extends SGp {},
  wGp = class extends kGp {
    constructor(e, t) {
      super({
        id: String(yGp++),
        uri: e,
        statement: {
          covered: 0,
          total: 0
        }
      }, t);
    }
  },
  HGn = class extends SGp {
    constructor(e, t, n) {
      super(e, t), this.accessor = n;
    }
    get hasSynchronousDetails() {
      return this._details instanceof Array || this.resolved;
    }
    async detailsForTest(e, t = ur.None) {
      this._detailsForTest ??= new Map();
      const n = e.toString(),
        i = this._detailsForTest.get(n);
      if (i) return i;
      const r = (async () => {
        try {
          return await this.accessor.getCoverageDetails(this.id, n, t);
        } catch (s) {
          throw this._detailsForTest?.delete(n), s;
        }
      })();
      return this._detailsForTest.set(n, r), r;
    }
    async details(e = ur.None) {
      this._details ??= this.accessor.getCoverageDetails(this.id, void 0, e);
      try {
        const t = await this._details;
        return this.resolved = !0, t;
      } catch (t) {
        throw this._details = void 0, t;
      }
    }
  };
I(), Ct(), Ag(), we(), bu(), dn(), nt(), Vn(), I(), we(), Vn();
var $Ay = {
    deserialize: e => JSON.parse(e),
    serialize: e => JSON.stringify(e)
  },
  RIe = class extends Ee {
    constructor(e, t) {
      super(), this.storage = t, this.key = e.key, this.scope = e.scope, this.target = e.target, this.serialization = e.serialization ?? $Ay, this.onDidChange = this.storage.onDidChangeValue(this.scope, this.key, this._store);
    }
    get(e) {
      if (this.value === void 0) {
        const t = this.storage.get(this.key, this.scope);
        this.value = t === void 0 ? e : this.serialization.deserialize(t);
      }
      return this.value;
    }
    store(e) {
      this.value = e, this.storage.store(this.key, this.serialization.serialize(e), this.scope, this.target);
    }
    delete() {
      this.storage.remove(this.key, this.scope);
    }
  };
RIe = re([C(1, _n)], RIe), I(), ut(), dn();
var yl;
(e => {
  e.providerCount = new Mt("testing.providerCount", 0), e.canRefreshTests = new Mt("testing.canRefresh", !1, {
    type: "boolean",
    description: k(11228, null)
  }), e.isRefreshingTests = new Mt("testing.isRefreshing", !1, {
    type: "boolean",
    description: k(11229, null)
  }), e.isContinuousModeOn = new Mt("testing.isContinuousModeOn", !1, {
    type: "boolean",
    description: k(11230, null)
  }), e.hasDebuggableTests = new Mt("testing.hasDebuggableTests", !1, {
    type: "boolean",
    description: k(11231, null)
  }), e.hasRunnableTests = new Mt("testing.hasRunnableTests", !1, {
    type: "boolean",
    description: k(11232, null)
  }), e.hasCoverableTests = new Mt("testing.hasCoverableTests", !1, {
    type: "boolean",
    description: k(11233, null)
  }), e.hasNonDefaultProfile = new Mt("testing.hasNonDefaultProfile", !1, {
    type: "boolean",
    description: k(11234, null)
  }), e.hasConfigurableProfile = new Mt("testing.hasConfigurableProfile", !1, {
    type: "boolean",
    description: k(11235, null)
  }), e.supportsContinuousRun = new Mt("testing.supportsContinuousRun", !1, {
    type: "boolean",
    description: k(11236, null)
  }), e.isParentRunningContinuously = new Mt("testing.isParentRunningContinuously", !1, {
    type: "boolean",
    description: k(11237, null)
  }), e.activeEditorHasTests = new Mt("testing.activeEditorHasTests", !1, {
    type: "boolean",
    description: k(11238, null)
  }), e.cursorInsideTestRange = new Mt("testing.cursorInsideTestRange", !1, {
    type: "boolean",
    description: k(11239, null)
  }), e.isTestCoverageOpen = new Mt("testing.isTestCoverageOpen", !1, {
    type: "boolean",
    description: k(11240, null)
  }), e.hasPerTestCoverage = new Mt("testing.hasPerTestCoverage", !1, {
    type: "boolean",
    description: k(11241, null)
  }), e.isCoverageFilteredToTest = new Mt("testing.isCoverageFilteredToTest", !1, {
    type: "boolean",
    description: k(11242, null)
  }), e.coverageToolbarEnabled = new Mt("testing.coverageToolbarEnabled", !0, {
    type: "boolean",
    description: k(11243, null)
  }), e.inlineCoverageEnabled = new Mt("testing.inlineCoverageEnabled", !1, {
    type: "boolean",
    description: k(11244, null)
  }), e.canGoToRelatedCode = new Mt("testing.canGoToRelatedCode", !1, {
    type: "boolean",
    description: k(11245, null)
  }), e.canGoToRelatedTest = new Mt("testing.canGoToRelatedTest", !1, {
    type: "boolean",
    description: k(11246, null)
  }), e.peekHasStack = new Mt("testing.peekHasStack", !1, {
    type: "boolean",
    description: k(11247, null)
  }), e.capabilityToContextKey = {
    2: e.hasRunnableTests,
    8: e.hasCoverableTests,
    4: e.hasDebuggableTests,
    16: e.hasNonDefaultProfile,
    32: e.hasConfigurableProfile,
    64: e.supportsContinuousRun
  }, e.hasAnyResults = new Mt("testing.hasAnyResults", !1), e.viewMode = new Mt("testing.explorerViewMode", "list"), e.viewSorting = new Mt("testing.explorerViewSorting", "location"), e.isRunning = new Mt("testing.isRunning", !1), e.isInPeek = new Mt("testing.isInPeek", !1), e.isPeekVisible = new Mt("testing.isPeekVisible", !1), e.peekItemType = new Mt("peekItemType", void 0, {
    type: "string",
    description: k(11248, null)
  }), e.controllerId = new Mt("controllerId", void 0, {
    type: "string",
    description: k(11249, null)
  }), e.testItemExtId = new Mt("testId", void 0, {
    type: "string",
    description: k(11250, null)
  }), e.testItemHasUri = new Mt("testing.testItemHasUri", !1, {
    type: "boolean",
    description: k(11251, null)
  }), e.testItemIsHidden = new Mt("testing.testItemIsHidden", !1, {
    type: "boolean",
    description: k(11252, null)
  }), e.testMessageContext = new Mt("testMessage", void 0, {
    type: "string",
    description: k(11253, null)
  }), e.testResultOutdated = new Mt("testResultOutdated", void 0, {
    type: "boolean",
    description: k(11254, null)
  }), e.testResultState = new Mt("testResultState", void 0, {
    type: "string",
    description: k(11255, null)
  }), e.testProfileContextGroup = new Mt("testing.profile.context.group", void 0, {
    type: "string",
    description: k(11256, null)
  });
})(yl || (yl = {}));
var J2 = vn("testProfileService"),
  SWe = (e, t) => e.controllerId === t.controllerId && (RS.isRoot(t.item.extId) || !e.tag || t.item.tags.includes(e.tag)),
  una = (e, t) => e.isDefault !== t.isDefault ? e.isDefault ? -1 : 1 : e.label.localeCompare(t.label),
  CGp = e => [[yl.hasRunnableTests.key, (e & 2) !== 0], [yl.hasDebuggableTests.key, (e & 4) !== 0], [yl.hasCoverableTests.key, (e & 8) !== 0]],
  dna = class extends Ee {
    constructor(e, t) {
      super(), this.changeEmitter = this._register(new be()), this.controllerProfiles = new Map(), this.onDidChange = this.changeEmitter.event, t.remove("testingPreferredProfiles", 1), this.userDefaults = this._register(new RIe({
        key: "testingPreferredProfiles2",
        scope: 1,
        target: 1
      }, t)), this.capabilitiesContexts = {
        2: yl.hasRunnableTests.bindTo(e),
        4: yl.hasDebuggableTests.bindTo(e),
        8: yl.hasCoverableTests.bindTo(e),
        16: yl.hasNonDefaultProfile.bindTo(e),
        32: yl.hasConfigurableProfile.bindTo(e),
        64: yl.supportsContinuousRun.bindTo(e)
      }, this.refreshContextKeys();
    }
    addProfile(e, t) {
      const n = this.userDefaults.get()?.[e.id]?.[t.profileId],
        i = {
          ...t,
          isDefault: n ?? t.isDefault,
          wasInitiallyDefault: t.isDefault
        };
      let r = this.controllerProfiles.get(t.controllerId);
      r ? (r.profiles.push(i), r.profiles.sort(una)) : (r = {
        profiles: [i],
        controller: e
      }, this.controllerProfiles.set(t.controllerId, r)), this.refreshContextKeys(), this.changeEmitter.fire();
    }
    updateProfile(e, t, n) {
      const i = this.controllerProfiles.get(e);
      if (!i) return;
      const r = i.profiles.find(s => s.controllerId === e && s.profileId === t);
      if (r) {
        if (Object.assign(r, n), i.profiles.sort(una), n.isDefault !== void 0) {
          const s = lu(this.userDefaults.get({}));
          hna(s, r, n.isDefault), this.userDefaults.store(s);
        }
        this.changeEmitter.fire();
      }
    }
    configure(e, t) {
      this.controllerProfiles.get(e)?.controller.configureRunProfile(t);
    }
    removeProfile(e, t) {
      const n = this.controllerProfiles.get(e);
      if (!n) return;
      if (!t) {
        this.controllerProfiles.delete(e), this.changeEmitter.fire();
        return;
      }
      const i = n.profiles.findIndex(r => r.profileId === t);
      i !== -1 && (n.profiles.splice(i, 1), this.refreshContextKeys(), this.changeEmitter.fire());
    }
    capabilitiesForTest(e) {
      const t = this.controllerProfiles.get(RS.root(e.extId));
      if (!t) return 0;
      let n = 0;
      for (const i of t.profiles) (!i.tag || e.tags.includes(i.tag)) && (n |= n & i.group ? 16 : i.group);
      return n;
    }
    all() {
      return this.controllerProfiles.values();
    }
    getControllerProfiles(e) {
      return this.controllerProfiles.get(e)?.profiles ?? [];
    }
    getGroupDefaultProfiles(e, t) {
      const n = t ? this.controllerProfiles.get(t)?.profiles || [] : [...ba.flatMap(this.controllerProfiles.values(), r => r.profiles)],
        i = n.filter(r => r.group === e && r.isDefault);
      if (i.length === 0) {
        const r = n.find(s => s.group === e);
        r && i.push(r);
      }
      return i;
    }
    setGroupDefaultProfiles(e, t) {
      const n = {};
      for (const i of this.controllerProfiles.values()) {
        n[i.controller.id] = {};
        for (const r of i.profiles) r.group === e && hna(n, r, t.some(s => s.profileId === r.profileId));
        for (const r of i.profiles) {
          if (r.group === e) continue;
          const s = i.profiles.find(o => o.group === e && o.label === r.label);
          s && hna(n, r, s.isDefault);
        }
        i.profiles.sort(una);
      }
      this.userDefaults.store(n), this.changeEmitter.fire();
    }
    getDefaultProfileForTest(e, t) {
      return this.getControllerProfiles(t.controllerId).find(n => (n.group & e) !== 0 && SWe(n, t));
    }
    refreshContextKeys() {
      let e = 0;
      for (const {
        profiles: t
      } of this.controllerProfiles.values()) for (const n of t) e |= e & n.group ? 16 : n.group, e |= n.supportsContinuousRun ? 64 : 0;
      for (const t of q9b) this.capabilitiesContexts[t].set((e & t) !== 0);
    }
  };
dna = re([C(0, Tn), C(1, _n)], dna);
var hna = (e, t, n) => {
  t.isDefault = n, e[t.controllerId] ??= {}, t.isDefault !== t.wasInitiallyDefault ? e[t.controllerId][t.profileId] = t.isDefault : delete e[t.controllerId][t.profileId];
};
I(), gn(), Fo(), Ct(), zC(), we(), Ya(), qn(), ut(), ap(), I(), Ag(), I();