var UWp = class {
  constructor(e, t, n) {
    this.debugService = t, this.visualizerService = n, this._toDispose = new We(), this._debugAdaptersHandleCounter = 1, this._debugConfigurationProviders = this._toDispose.add(new fo()), this._debugAdapterDescriptorFactories = this._toDispose.add(new fo()), this._visualizerHandles = this._toDispose.add(new fo()), this._visualizerTreeHandles = this._toDispose.add(new fo()), this._proxy = e.getProxy(og.ExtHostDebugService);
    const i = new fo();
    this._toDispose.add(i), this._toDispose.add(t.onDidNewSession(s => {
      this._proxy.$acceptDebugSessionStarted(this.getSessionDto(s)), i.get(s)?.add(s.onDidChangeName(a => {
        this._proxy.$acceptDebugSessionNameChanged(this.getSessionDto(s), a);
      }));
    })), this._toDispose.add(t.onWillNewSession(s => {
      let o = i.get(s);
      o || (o = new We(), i.set(s, o)), o.add(s.onDidCustomEvent(a => this._proxy.$acceptDebugSessionCustomEvent(this.getSessionDto(s), a)));
    })), this._toDispose.add(t.onDidEndSession(({
      session: s,
      restart: o
    }) => {
      this._proxy.$acceptDebugSessionTerminated(this.getSessionDto(s)), this._extHostKnownSessions.delete(s.getId()), o || i.deleteAndDispose(s);
      for (const [a, c] of this._debugAdapters) c.session === s && this._debugAdapters.delete(a);
    })), this._toDispose.add(t.getViewModel().onDidFocusSession(s => {
      this._proxy.$acceptDebugSessionActiveChanged(this.getSessionDto(s));
    })), this._toDispose.add(en(() => {
      for (const [s, o] of this._debugAdapters) o.fireError(s, new Error("Extension host shut down"));
    })), this._debugAdapters = new Map(), this._extHostKnownSessions = new Set();
    const r = this.debugService.getViewModel();
    this._toDispose.add(It.any(r.onDidFocusStackFrame, r.onDidFocusThread)(() => {
      const s = r.focusedStackFrame,
        o = r.focusedThread;
      s ? this._proxy.$acceptStackFrameFocus({
        kind: "stackFrame",
        threadId: s.thread.threadId,
        frameId: s.frameId,
        sessionId: s.thread.session.getId()
      }) : o ? this._proxy.$acceptStackFrameFocus({
        kind: "thread",
        threadId: o.threadId,
        sessionId: o.session.getId()
      }) : this._proxy.$acceptStackFrameFocus(void 0);
    })), this.sendBreakpointsAndListen();
  }
  $registerDebugVisualizerTree(e, t) {
    this._visualizerTreeHandles.set(e, this.visualizerService.registerTree(e, {
      disposeItem: n => this._proxy.$disposeVisualizedTree(n),
      getChildren: n => this._proxy.$getVisualizerTreeItemChildren(e, n),
      getTreeItem: n => this._proxy.$getVisualizerTreeItem(e, n),
      editItem: t ? (n, i) => this._proxy.$editVisualizerTreeItem(n, i) : void 0
    }));
  }
  $unregisterDebugVisualizerTree(e) {
    this._visualizerTreeHandles.deleteAndDispose(e);
  }
  $registerDebugVisualizer(e, t) {
    const n = this.visualizerService.register({
      extensionId: new Bu(e),
      id: t,
      disposeDebugVisualizers: i => this._proxy.$disposeDebugVisualizers(i),
      executeDebugVisualizerCommand: i => this._proxy.$executeDebugVisualizerCommand(i),
      provideDebugVisualizers: (i, r) => this._proxy.$provideDebugVisualizers(e, t, i, r).then(s => s.map(Cta.deserialize)),
      resolveDebugVisualizer: (i, r) => this._proxy.$resolveDebugVisualizer(i.id, r)
    });
    this._visualizerHandles.set(`${e}/${t}`, n);
  }
  $unregisterDebugVisualizer(e, t) {
    this._visualizerHandles.deleteAndDispose(`${e}/${t}`);
  }
  sendBreakpointsAndListen() {
    this._toDispose.add(this.debugService.getModel().onDidChangeBreakpoints(i => {
      if (i && !i.sessionOnly) {
        const r = {};
        i.added && (r.added = this.convertToDto(i.added)), i.removed && (r.removed = i.removed.map(s => s.getId())), i.changed && (r.changed = this.convertToDto(i.changed)), (r.added || r.removed || r.changed) && this._proxy.$acceptBreakpointsDelta(r);
      }
    }));
    const e = this.debugService.getModel().getBreakpoints(),
      t = this.debugService.getModel().getFunctionBreakpoints(),
      n = this.debugService.getModel().getDataBreakpoints();
    (e.length > 0 || t.length > 0) && this._proxy.$acceptBreakpointsDelta({
      added: this.convertToDto(e).concat(this.convertToDto(t)).concat(this.convertToDto(n))
    });
  }
  dispose() {
    this._toDispose.dispose();
  }
  createDebugAdapter(e) {
    const t = this._debugAdaptersHandleCounter++,
      n = new qxy(this, t, this._proxy, e);
    return this._debugAdapters.set(t, n), n;
  }
  substituteVariables(e, t) {
    return Promise.resolve(this._proxy.$substituteVariables(e ? e.uri : void 0, t));
  }
  runInTerminal(e, t) {
    return this._proxy.$runInTerminal(e, t);
  }
  $registerDebugTypes(e) {
    this._toDispose.add(this.debugService.getAdapterManager().registerDebugAdapterFactory(e, this));
  }
  $registerBreakpoints(e) {
    for (const t of e) if (t.type === "sourceMulti") {
      const n = t.lines.map(i => ({
        id: i.id,
        enabled: i.enabled,
        lineNumber: i.line + 1,
        column: i.character > 0 ? i.character + 1 : void 0,
        condition: i.condition,
        hitCondition: i.hitCondition,
        logMessage: i.logMessage,
        mode: i.mode
      }));
      this.debugService.addBreakpoints(Ae.revive(t.uri), n);
    } else t.type === "function" ? this.debugService.addFunctionBreakpoint({
      name: t.functionName,
      mode: t.mode,
      condition: t.condition,
      hitCondition: t.hitCondition,
      enabled: t.enabled,
      logMessage: t.logMessage
    }, t.id) : t.type === "data" && this.debugService.addDataBreakpoint({
      description: t.label,
      src: {
        type: 0,
        dataId: t.dataId
      },
      canPersist: t.canPersist,
      accessTypes: t.accessTypes,
      accessType: t.accessType,
      mode: t.mode
    });
    return Promise.resolve();
  }
  $unregisterBreakpoints(e, t, n) {
    return e.forEach(i => this.debugService.removeBreakpoints(i)), t.forEach(i => this.debugService.removeFunctionBreakpoints(i)), n.forEach(i => this.debugService.removeDataBreakpoints(i)), Promise.resolve();
  }
  $registerDebugConfigurationProvider(e, t, n, i, r, s) {
    const o = {
      type: e,
      triggerKind: t
    };
    return n && (o.provideDebugConfigurations = (a, c) => this._proxy.$provideDebugConfigurations(s, a, c)), i && (o.resolveDebugConfiguration = (a, c, l) => this._proxy.$resolveDebugConfiguration(s, a, c, l)), r && (o.resolveDebugConfigurationWithSubstitutedVariables = (a, c, l) => this._proxy.$resolveDebugConfigurationWithSubstitutedVariables(s, a, c, l)), this._debugConfigurationProviders.set(s, this.debugService.getConfigurationManager().registerDebugConfigurationProvider(o)), Promise.resolve(void 0);
  }
  $unregisterDebugConfigurationProvider(e) {
    this._debugConfigurationProviders.deleteAndDispose(e);
  }
  $registerDebugAdapterDescriptorFactory(e, t) {
    const n = {
      type: e,
      createDebugAdapterDescriptor: i => Promise.resolve(this._proxy.$provideDebugAdapter(t, this.getSessionDto(i)))
    };
    return this._debugAdapterDescriptorFactories.set(t, this.debugService.getAdapterManager().registerDebugAdapterDescriptorFactory(n)), Promise.resolve(void 0);
  }
  $unregisterDebugAdapterDescriptorFactory(e) {
    this._debugAdapterDescriptorFactories.deleteAndDispose(e);
  }
  getSession(e) {
    if (e) return this.debugService.getModel().getSession(e, !0);
  }
  async $startDebugging(e, t, n) {
    const i = e ? Ae.revive(e) : void 0,
      r = this.debugService.getConfigurationManager().getLaunch(i),
      s = this.getSession(n.parentSessionID),
      o = typeof n.suppressSaveBeforeStart == "boolean" ? !n.suppressSaveBeforeStart : void 0,
      a = {
        noDebug: n.noDebug,
        parentSession: s,
        lifecycleManagedByParent: n.lifecycleManagedByParent,
        repl: n.repl,
        compact: n.compact,
        compoundRoot: s?.compoundRoot,
        saveBeforeRestart: o,
        testRun: n.testRun,
        suppressDebugStatusbar: n.suppressDebugStatusbar,
        suppressDebugToolbar: n.suppressDebugToolbar,
        suppressDebugView: n.suppressDebugView
      };
    try {
      return this.debugService.startDebugging(r, t, a, o);
    } catch (c) {
      throw new $T(c && c.message ? c.message : "cannot start debugging");
    }
  }
  $setDebugSessionName(e, t) {
    this.debugService.getModel().getSession(e)?.setName(t);
  }
  $customDebugAdapterRequest(e, t, n) {
    const i = this.debugService.getModel().getSession(e, !0);
    return i ? i.customRequest(t, n).then(r => r && r.success ? r.body : Promise.reject(new $T(r ? r.message : "custom request failed"))) : Promise.reject(new $T("debug session not found"));
  }
  $getDebugProtocolBreakpoint(e, t) {
    const n = this.debugService.getModel().getSession(e, !0);
    return n ? Promise.resolve(n.getDebugProtocolBreakpoint(t)) : Promise.reject(new $T("debug session not found"));
  }
  $stopDebugging(e) {
    if (e) {
      const t = this.debugService.getModel().getSession(e, !0);
      if (t) return this.debugService.stopSession(t, Qbr(t));
    } else return this.debugService.stopSession(void 0);
    return Promise.reject(new $T("debug session not found"));
  }
  $appendDebugConsole(e) {
    this.debugService.getViewModel().focusedSession?.appendToRepl({
      output: e,
      sev: Ws.Warning
    });
  }
  $acceptDAMessage(e, t) {
    this.getDebugAdapter(e).acceptMessage(Oxy(t, !1));
  }
  $acceptDAError(e, t, n, i) {
    this._debugAdapters.get(e)?.fireError(e, new Error(`${t}: ${n}
${i}`));
  }
  $acceptDAExit(e, t, n) {
    this._debugAdapters.get(e)?.fireExit(e, t, n);
  }
  getDebugAdapter(e) {
    const t = this._debugAdapters.get(e);
    if (!t) throw new Error("Invalid debug adapter");
    return t;
  }
  $sessionCached(e) {
    this._extHostKnownSessions.add(e);
  }
  getSessionDto(e) {
    if (e) {
      const t = e.getId();
      return this._extHostKnownSessions.has(t) ? t : {
        id: t,
        type: e.configuration.type,
        name: e.name,
        folderUri: e.root ? e.root.uri : void 0,
        configuration: e.configuration,
        parent: e.parentSession?.getId()
      };
    }
  }
  convertToDto(e) {
    return e.map(t => {
      if ("name" in t) {
        const n = t;
        return {
          type: "function",
          id: n.getId(),
          enabled: n.enabled,
          condition: n.condition,
          hitCondition: n.hitCondition,
          logMessage: n.logMessage,
          functionName: n.name
        };
      } else if ("src" in t) {
        const n = t;
        return {
          type: "data",
          id: n.getId(),
          dataId: n.src.type === 0 ? n.src.dataId : n.src.address,
          enabled: n.enabled,
          condition: n.condition,
          hitCondition: n.hitCondition,
          logMessage: n.logMessage,
          accessType: n.accessType,
          label: n.description,
          canPersist: n.canPersist
        };
      } else if ("uri" in t) {
        const n = t;
        return {
          type: "source",
          id: n.getId(),
          enabled: n.enabled,
          condition: n.condition,
          hitCondition: n.hitCondition,
          logMessage: n.logMessage,
          uri: n.uri,
          line: n.lineNumber > 0 ? n.lineNumber - 1 : 0,
          character: typeof n.column == "number" && n.column > 0 ? n.column - 1 : 0
        };
      } else return;
    }).filter(Pl);
  }
};
UWp = re([Wg(zp.MainThreadDebugService), C(1, nu), C(2, eyr)], UWp);
var qxy = class extends xxy {
  constructor(e, t, n, i) {
    super(), this._ds = e, this._handle = t, this._proxy = n, this.session = i;
  }
  fireError(e, t) {
    this._onError.fire(t);
  }
  fireExit(e, t, n) {
    this._onExit.fire(t);
  }
  startSession() {
    return Promise.resolve(this._proxy.$startDASession(this._handle, this._ds.getSessionDto(this.session)));
  }
  sendMessage(e) {
    this._proxy.$sendDAMessage(this._handle, Nxy(e, !0));
  }
  async stopSession() {
    return await this.cancelPendingRequests(), Promise.resolve(this._proxy.$stopDASession(this._handle));
  }
};
I(), Ct(), we(), Qt(), rr(), Vp(), I(), nt(), Ct(), we(), rr(), Lr(), I(), ni();
var Mta = class {
  constructor(e) {
    this.menuService = e;
  }
  getCommentThreadTitleActions(e) {
    return this.getMenu(Le.CommentThreadTitle, e);
  }
  getCommentThreadActions(e) {
    return this.getMenu(Le.CommentThreadActions, e);
  }
  getCommentEditorActions(e) {
    return this.getMenu(Le.CommentEditorActions, e);
  }
  getCommentThreadAdditionalActions(e) {
    return this.getMenu(Le.CommentThreadAdditionalActions, e, {
      emitEventsForSubmenuChanges: !0
    });
  }
  getCommentTitleActions(e, t) {
    return this.getMenu(Le.CommentTitle, t);
  }
  getCommentActions(e, t) {
    return this.getMenu(Le.CommentActions, t);
  }
  getCommentThreadTitleContextActions(e) {
    return this.getActions(Le.CommentThreadTitleContext, e, {
      shouldForwardArgs: !0
    });
  }
  getMenu(e, t, n) {
    return this.menuService.createMenu(e, t, n);
  }
  getActions(e, t, n) {
    return this.menuService.getMenuActions(e, t, n).map(i => i[1]).flat();
  }
  dispose() {}
};
Mta = re([C(0, hu)], Mta), ep(), Sn(), I();
var NGn = "comments";
dn(), Vn(), I(), ut(), dn();
var zI;
(e => {
  e.activeCursorHasCommentingRange = new Mt("activeCursorHasCommentingRange", !1, {
    description: k(5232, null),
    type: "boolean"
  }), e.activeCursorHasComment = new Mt("activeCursorHasComment", !1, {
    description: k(5233, null),
    type: "boolean"
  }), e.activeEditorHasCommentingRange = new Mt("activeEditorHasCommentingRange", !1, {
    description: k(5234, null),
    type: "boolean"
  }), e.WorkspaceHasCommenting = new Mt("workspaceHasCommenting", !1, {
    description: k(5235, null),
    type: "boolean"
  }), e.commentThreadIsEmpty = new Mt("commentThreadIsEmpty", !1, {
    type: "boolean",
    description: k(5236, null)
  }), e.commentIsEmpty = new Mt("commentIsEmpty", !1, {
    type: "boolean",
    description: k(5237, null)
  }), e.commentContext = new Mt("comment", void 0, {
    type: "string",
    description: k(5238, null)
  }), e.commentThreadContext = new Mt("commentThread", void 0, {
    type: "string",
    description: k(5239, null)
  }), e.commentControllerContext = new Mt("commentController", void 0, {
    type: "string",
    description: k(5240, null)
  }), e.commentFocused = new Mt("commentFocused", !1, {
    type: "boolean",
    description: k(5241, null)
  }), e.commentingEnabled = new Mt("commentingEnabled", !0, {
    description: k(5242, null),
    type: "boolean"
  });
})(zI || (zI = {})), Xn(), I(), br(), Qt(), ut(), I();
var _Se = class {
    constructor(e, t, n, i, r) {
      this.uniqueOwner = e, this.owner = t, this.resource = n, this.comment = i, this.thread = r, this.isRoot = !1, this.replies = [], this.threadId = r.threadId, this.range = r.range, this.threadState = r.state, this.threadRelevance = r.applicability, this.contextValue = r.contextValue, this.controllerHandle = r.controllerHandle, this.threadHandle = r.commentThreadHandle;
    }
    hasReply() {
      return this.replies && this.replies.length !== 0;
    }
    get lastUpdatedAt() {
      if (this._lastUpdatedAt === void 0) {
        let e = this.comment.timestamp || "";
        if (this.replies.length) {
          const n = this.replies[this.replies.length - 1].lastUpdatedAt;
          n > e && (e = n);
        }
        this._lastUpdatedAt = e;
      }
      return this._lastUpdatedAt;
    }
  },
  Yae = class zQm {
    constructor(t, n, i, r) {
      this.uniqueOwner = t, this.owner = n, this.id = i.toString(), this.resource = i, this.commentThreads = r.filter(s => s.comments && s.comments.length).map(s => zQm.createCommentNode(t, n, i, s));
    }
    static createCommentNode(t, n, i, r) {
      const {
          comments: s
        } = r,
        o = s.map(a => new _Se(t, n, i, a, r));
      return o.length > 1 && (o[0].replies = o.slice(1, o.length)), o[0].isRoot = !0, o[0];
    }
    get lastUpdatedAt() {
      if (this._lastUpdatedAt === void 0) {
        let t = "";
        if (!this.commentThreads.length) return t;
        for (const n of this.commentThreads) {
          const i = n.lastUpdatedAt;
          i && i > t && (t = i);
        }
        this._lastUpdatedAt = t;
      }
      return this._lastUpdatedAt;
    }
  };
we(), kg();
function Dta(e) {
  return !!e.comments && !!e.comments.length && e.comments.some(t => JT(t.body) ? t.body.value.length > 0 : t.body.length > 0);
}
var OGn = class KQm extends Ee {
  get resourceCommentThreads() {
    return this._resourceCommentThreads;
  }
  constructor() {
    super(), this._resourceCommentThreads = [], this.commentThreadsMap = new Map();
  }
  updateResourceCommentThreads() {
    const t = this.commentThreadsMap.size > 1;
    this._resourceCommentThreads = [...this.commentThreadsMap.values()].map(n => n.resourceWithCommentThreads.map(i => (i.ownerLabel = t ? n.ownerLabel : void 0, i)).flat()).flat();
  }
  setCommentThreads(t, n, i, r) {
    this.commentThreadsMap.set(t, {
      ownerLabel: i,
      resourceWithCommentThreads: this.groupByResource(t, n, r)
    }), this.updateResourceCommentThreads();
  }
  deleteCommentsByOwner(t) {
    if (t) {
      const n = this.commentThreadsMap.get(t);
      this.commentThreadsMap.set(t, {
        ownerLabel: n?.ownerLabel,
        resourceWithCommentThreads: []
      });
    } else this.commentThreadsMap.clear();
    this.updateResourceCommentThreads();
  }
  updateCommentThreads(t) {
    const {
        uniqueOwner: n,
        owner: i,
        ownerLabel: r,
        removed: s,
        changed: o,
        added: a
      } = t,
      c = this.commentThreadsMap.get(n)?.resourceWithCommentThreads || [];
    return s.forEach(l => {
      const u = c.findIndex(g => g.id === l.resource),
        h = u >= 0 ? c[u] : void 0,
        p = h?.commentThreads.findIndex(g => g.threadId === l.threadId) ?? 0;
      p >= 0 && h?.commentThreads.splice(p, 1), h?.commentThreads.length === 0 && c.splice(u, 1);
    }), o.forEach(l => {
      const u = c.findIndex(g => g.id === l.resource),
        h = u >= 0 ? c[u] : void 0;
      if (!h) return;
      const p = h.commentThreads.findIndex(g => g.threadId === l.threadId);
      p >= 0 ? h.commentThreads[p] = Yae.createCommentNode(n, i, Ae.parse(h.id), l) : l.comments && l.comments.length && h.commentThreads.push(Yae.createCommentNode(n, i, Ae.parse(h.id), l));
    }), a.forEach(l => {
      const u = c.filter(h => h.resource.toString() === l.resource);
      if (u.length) {
        const h = u[0];
        l.comments && l.comments.length && h.commentThreads.push(Yae.createCommentNode(n, i, h.resource, l));
      } else c.push(new Yae(n, i, Ae.parse(l.resource), [l]));
    }), this.commentThreadsMap.set(n, {
      ownerLabel: r,
      resourceWithCommentThreads: c
    }), this.updateResourceCommentThreads(), s.length > 0 || o.length > 0 || a.length > 0;
  }
  hasCommentThreads() {
    return !!this._resourceCommentThreads.length && this._resourceCommentThreads.some(t => t.commentThreads.length > 0 && t.commentThreads.some(n => Dta(n.thread)));
  }
  getMessage() {
    return this._resourceCommentThreads.length ? "" : k(5173, null);
  }
  groupByResource(t, n, i) {
    const r = [],
      s = new Map();
    for (const o of $re(i, KQm._compareURIs)) s.set(o[0].resource, new Yae(t, n, Ae.parse(o[0].resource), o));
    return s.forEach((o, a, c) => {
      r.push(o);
    }), r;
  }
  static _compareURIs(t, n) {
    const i = t.resource.toString(),
      r = n.resource.toString();
    return i < r ? -1 : i > r ? 1 : 0;
  }
};
Gl(), hi();
var yQ = vn("commentService"),
  Pta = "comments.continueOnComments",
  Lta = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.instantiationService = e, this.layoutService = t, this.configurationService = n, this.storageService = r, this.logService = s, this.modelService = o, this._onDidSetDataProvider = this._register(new be()), this.onDidSetDataProvider = this._onDidSetDataProvider.event, this._onDidDeleteDataProvider = this._register(new be()), this.onDidDeleteDataProvider = this._onDidDeleteDataProvider.event, this._onDidSetResourceCommentInfos = this._register(new be()), this.onDidSetResourceCommentInfos = this._onDidSetResourceCommentInfos.event, this._onDidSetAllCommentThreads = this._register(new be()), this.onDidSetAllCommentThreads = this._onDidSetAllCommentThreads.event, this._onDidUpdateCommentThreads = this._register(new be()), this.onDidUpdateCommentThreads = this._onDidUpdateCommentThreads.event, this._onDidUpdateNotebookCommentThreads = this._register(new be()), this.onDidUpdateNotebookCommentThreads = this._onDidUpdateNotebookCommentThreads.event, this._onDidUpdateCommentingRanges = this._register(new be()), this.onDidUpdateCommentingRanges = this._onDidUpdateCommentingRanges.event, this._onDidChangeActiveEditingCommentThread = this._register(new be()), this.onDidChangeActiveEditingCommentThread = this._onDidChangeActiveEditingCommentThread.event, this._onDidChangeCurrentCommentThread = this._register(new be()), this.onDidChangeCurrentCommentThread = this._onDidChangeCurrentCommentThread.event, this._onDidChangeCommentingEnabled = this._register(new be()), this.onDidChangeCommentingEnabled = this._onDidChangeCommentingEnabled.event, this._onResourceHasCommentingRanges = this._register(new be()), this.onResourceHasCommentingRanges = this._onResourceHasCommentingRanges.event, this._onDidChangeActiveCommentingRange = this._register(new be()), this.onDidChangeActiveCommentingRange = this._onDidChangeActiveCommentingRange.event, this._commentControls = new Map(), this._commentMenus = new Map(), this._isCommentingEnabled = !0, this._continueOnComments = new Map(), this._continueOnCommentProviders = new Set(), this._commentsModel = this._register(new OGn()), this.commentsModel = this._commentsModel, this._commentingRangeResources = new Set(), this._commentingRangeResourceHintSchemes = new Set(), this._handleConfiguration(), this._handleZenMode(), this._workspaceHasCommenting = zI.WorkspaceHasCommenting.bindTo(i), this._commentingEnabled = zI.commentingEnabled.bindTo(i);
      const a = this._register(new We()),
        c = It.debounce(this.storageService.onDidChangeValue(1, Pta, a), (l, u) => l?.external ? l : u, 500);
      a.add(c(l => {
        if (!l.external) return;
        const u = this.storageService.getObject(Pta, 1);
        if (!u) return;
        this.logService.debug(`Comments: URIs of continue on comments from storage ${u.map(p => p.uri.toString()).join(", ")}.`);
        const h = this._addContinueOnComments(u, this._continueOnComments);
        for (const p of h) {
          const g = this._commentControls.get(p);
          if (!g) continue;
          const f = {
            uniqueOwner: p,
            owner: g.owner,
            ownerLabel: g.label,
            pending: this._continueOnComments.get(p) || [],
            added: [],
            removed: [],
            changed: []
          };
          this.updateModelThreads(f);
        }
      })), this._register(r.onWillSaveState(() => {
        const l = new Map();
        for (const u of this._continueOnCommentProviders) {
          const h = u.provideContinueOnComments();
          this._addContinueOnComments(h, l);
        }
        this._saveContinueOnComments(l);
      })), this._register(this.modelService.onModelAdded(l => {
        l.uri.scheme !== ft.vscodeSourceControl && (l.skipLSPSync || l.skipLSPRegistration || this._commentingRangeResources.has(l.uri.toString()) || this.getDocumentComments(l.uri));
      }));
    }
    _updateResourcesWithCommentingRanges(e, t) {
      let n = !1;
      for (const i of t) i && (i.commentingRanges.ranges.length > 0 || i.threads.length > 0) && (this._commentingRangeResources.add(e.toString()), n = !0);
      n && this._onResourceHasCommentingRanges.fire();
    }
    _handleConfiguration() {
      this._isCommentingEnabled = this._defaultCommentingEnablement, this._register(this.configurationService.onDidChangeConfiguration(e => {
        e.affectsConfiguration("comments.visible") && this.enableCommenting(this._defaultCommentingEnablement);
      }));
    }
    _handleZenMode() {
      let e = this._isCommentingEnabled;
      this._register(this.layoutService.onDidChangeZenMode(t => {
        t ? (e = this._isCommentingEnabled, this.enableCommenting(!1)) : this.enableCommenting(e);
      }));
    }
    get _defaultCommentingEnablement() {
      return !!this.configurationService.getValue(NGn)?.visible;
    }
    get isCommentingEnabled() {
      return this._isCommentingEnabled;
    }
    enableCommenting(e) {
      e !== this._isCommentingEnabled && (this._isCommentingEnabled = e, this._commentingEnabled.set(e), this._onDidChangeCommentingEnabled.fire(e));
    }
    setCurrentCommentThread(e) {
      this._onDidChangeCurrentCommentThread.fire(e);
    }
    setActiveEditingCommentThread(e) {
      this._onDidChangeActiveEditingCommentThread.fire(e);
    }
    get lastActiveCommentcontroller() {
      return this._lastActiveCommentController;
    }
    async setActiveCommentAndThread(e, t) {
      const n = this._commentControls.get(e);
      if (n) return n !== this._lastActiveCommentController && (await this._lastActiveCommentController?.setActiveCommentAndThread(void 0)), this._lastActiveCommentController = n, n.setActiveCommentAndThread(t);
    }
    setDocumentComments(e, t) {
      this._onDidSetResourceCommentInfos.fire({
        resource: e,
        commentInfos: t
      });
    }
    setModelThreads(e, t, n, i) {
      this._commentsModel.setCommentThreads(e, t, n, i), this._onDidSetAllCommentThreads.fire({
        ownerId: e,
        ownerLabel: n,
        commentThreads: i
      });
    }
    updateModelThreads(e) {
      this._commentsModel.updateCommentThreads(e), this._onDidUpdateCommentThreads.fire(e);
    }
    setWorkspaceComments(e, t) {
      t.length && this._workspaceHasCommenting.set(!0);
      const n = this._commentControls.get(e);
      n && this.setModelThreads(e, n.owner, n.label, t);
    }
    removeWorkspaceComments(e) {
      const t = this._commentControls.get(e);
      t && this.setModelThreads(e, t.owner, t.label, []);
    }
    registerCommentController(e, t) {
      this._commentControls.set(e, t), this._onDidSetDataProvider.fire();
    }
    unregisterCommentController(e) {
      e ? this._commentControls.delete(e) : this._commentControls.clear(), this._commentsModel.deleteCommentsByOwner(e), this._onDidDeleteDataProvider.fire(e);
    }
    getCommentController(e) {
      return this._commentControls.get(e);
    }
    async createCommentThreadTemplate(e, t, n, i) {
      const r = this._commentControls.get(e);
      if (r) return r.createCommentThreadTemplate(t, n, i);
    }
    async updateCommentThreadTemplate(e, t, n) {
      const i = this._commentControls.get(e);
      i && (await i.updateCommentThreadTemplate(t, n));
    }
    disposeCommentThread(e, t) {
      this.getCommentController(e)?.deleteCommentThreadMain(t);
    }
    getCommentMenus(e) {
      if (this._commentMenus.get(e)) return this._commentMenus.get(e);
      const t = this.instantiationService.createInstance(Mta);
      return this._commentMenus.set(e, t), t;
    }
    updateComments(e, t) {
      const n = this._commentControls.get(e);
      if (n) {
        const i = Object.assign({}, t, {
          uniqueOwner: e,
          ownerLabel: n.label,
          owner: n.owner
        });
        this.updateModelThreads(i);
      }
    }
    updateNotebookComments(e, t) {
      const n = Object.assign({}, t, {
        uniqueOwner: e
      });
      this._onDidUpdateNotebookCommentThreads.fire(n);
    }
    updateCommentingRanges(e, t) {
      if (t?.schemes && t.schemes.length > 0) for (const n of t.schemes) this._commentingRangeResourceHintSchemes.add(n);
      this._workspaceHasCommenting.set(!0), this._onDidUpdateCommentingRanges.fire({
        uniqueOwner: e
      });
    }
    async toggleReaction(e, t, n, i, r) {
      const s = this._commentControls.get(e);
      if (s) return s.toggleReaction(t, n, i, r, ur.None);
      throw new Error("Not supported");
    }
    hasReactionHandler(e) {
      const t = this._commentControls.get(e);
      return t ? !!t.features.reactionHandler : !1;
    }
    async getDocumentComments(e) {
      const t = [];
      for (const i of this._commentControls.values()) t.push(i.getDocumentComments(e, ur.None).then(r => {
        for (const o of r.threads) o.comments?.length === 0 && o.range && this.removeContinueOnComment({
          range: o.range,
          uri: e,
          uniqueOwner: r.uniqueOwner
        });
        const s = this._continueOnComments.get(r.uniqueOwner);
        return r.pendingCommentThreads = s?.filter(o => o.uri.toString() === e.toString()), r;
      }).catch(r => null));
      const n = await Promise.all(t);
      return this._updateResourcesWithCommentingRanges(e, n), n;
    }
    async getNotebookComments(e) {
      const t = [];
      return this._commentControls.forEach(n => {
        t.push(n.getNotebookComments(e, ur.None).catch(i => null));
      }), Promise.all(t);
    }
    registerContinueOnCommentProvider(e) {
      return this._continueOnCommentProviders.add(e), {
        dispose: () => {
          this._continueOnCommentProviders.delete(e);
        }
      };
    }
    _saveContinueOnComments(e) {
      const t = [];
      for (const n of e.values()) t.push(...n);
      this.logService.debug(`Comments: URIs of continue on comments to add to storage ${t.map(n => n.uri.toString()).join(", ")}.`), this.storageService.store(Pta, t, 1, 0);
    }
    removeContinueOnComment(e) {
      const t = this._continueOnComments.get(e.uniqueOwner);
      if (t) {
        const n = t.findIndex(i => i.uri.toString() === e.uri.toString() && _t.equalsRange(i.range, e.range) && (e.isReply === void 0 || i.isReply === e.isReply));
        if (n > -1) return t.splice(n, 1)[0];
      }
    }
    _addContinueOnComments(e, t) {
      const n = new Set();
      for (const i of e) if (!t.has(i.uniqueOwner)) t.set(i.uniqueOwner, [i]), n.add(i.uniqueOwner);else {
        const r = t.get(i.uniqueOwner);
        r.every(s => s.uri.toString() !== i.uri.toString() || !_t.equalsRange(s.range, i.range)) && (r.push(i), n.add(i.uniqueOwner));
      }
      return n;
    }
    resourceHasCommentingRanges(e) {
      return this._commentingRangeResourceHintSchemes.has(e.scheme) || this._commentingRangeResources.has(e.toString());
    }
  };
Lta = re([C(0, wt), C(1, Vc), C(2, qt), C(3, Tn), C(4, _n), C(5, Gn), C(6, yc)], Lta), I(), Ct(), we(), ut(), dn();
var HA = "workbench.panel.comments",
  Nta = De(5126, "Comments"),
  Ota = new Mt("commentsFilterFocus", !1),
  $Wp = new Mt("commentsView.showResolvedFilter", !0),
  HWp = new Mt("commentsView.showUnResolvedFilter", !0),
  Fta = new Mt("commentsView.sortBy", "resourceAscending"),
  zxy = class extends Ee {
    constructor(e, t) {
      super(), this.contextKeyService = t, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._showUnresolved = HWp.bindTo(this.contextKeyService), this._showResolved = $Wp.bindTo(this.contextKeyService), this._sortBy = Fta.bindTo(this.contextKeyService), this._showResolved.set(e.showResolved), this._showUnresolved.set(e.showUnresolved), this._sortBy.set(e.sortBy);
    }
    get showUnresolved() {
      return !!this._showUnresolved.get();
    }
    set showUnresolved(e) {
      this._showUnresolved.get() !== e && (this._showUnresolved.set(e), this._onDidChange.fire({
        showUnresolved: !0
      }));
    }
    get showResolved() {
      return !!this._showResolved.get();
    }
    set showResolved(e) {
      this._showResolved.get() !== e && (this._showResolved.set(e), this._onDidChange.fire({
        showResolved: !0
      }));
    }
    get sortBy() {
      return this._sortBy.get() ?? "resourceAscending";
    }
    set sortBy(e) {
      this._sortBy.get() !== e && (this._sortBy.set(e), this._onDidChange.fire({
        sortBy: e
      }));
    }
  },
  Bta;
function Kxy(e) {
  Bta = e;
}
function Yxy() {
  return Bta ? (Bta(), !0) : !1;
}
bd(), UF(), hi(), Op(), I(), zo(), br(), HT(), gn(), ii(), we(), Dv(), kd(), rr(), zCe(), Av(), Vp(), ut(), ka(), nt(), tc(), I(), ut(), Tm(), Ab(), Av(), oc(), us(), Vp(), we(), Ct();
var Xxy = Nt("editorGutter.commentRangeForeground", {
    dark: z3t(WW, Fh),
    light: g2(z3t(WW, Fh), .05),
    hcDark: Ri.white,
    hcLight: Ri.black
  }, k(5094, null)),
  WWp = Nt("editorOverviewRuler.commentForeground", Xxy, k(5095, null)),
  Zxy = Nt("editorOverviewRuler.commentUnresolvedForeground", WWp, k(5096, null)),
  Qxy = Nt("editorGutter.commentGlyphForeground", {
    dark: l1,
    light: l1,
    hcDark: Ri.black,
    hcLight: Ri.white
  }, k(5097, null));
Nt("editorGutter.commentUnresolvedGlyphForeground", Qxy, k(5098, null));
var GWp = class YQm extends Ee {
  constructor(t, n) {
    super(), this._onDidChangeLineNumber = this._register(new be()), this.onDidChangeLineNumber = this._onDidChangeLineNumber.event, this._commentsOptions = this.createDecorationOptions(), this._editor = t, this._commentsDecorations = this._editor.createDecorationsCollection(), this._register(this._commentsDecorations.onDidChange(i => {
      const r = this._commentsDecorations.length > 0 ? this._commentsDecorations.getRange(0) : null;
      r && r.endLineNumber !== this._lineNumber && (this._lineNumber = r.endLineNumber, this._onDidChangeLineNumber.fire(this._lineNumber));
    })), this._register(en(() => this._commentsDecorations.clear())), this.setLineNumber(n);
  }
  createDecorationOptions() {
    const t = this._threadState === qW.Unresolved,
      n = {
        description: YQm.description,
        isWholeLine: !0,
        overviewRuler: {
          color: jS(t ? Zxy : WWp),
          position: ME.Center
        },
        collapseOnReplaceEdit: !0,
        linesDecorationsClassName: `comment-range-glyph comment-thread${t ? "-unresolved" : ""}`
      };
    return Zd.createDynamic(n);
  }
  setThreadState(t) {
    this._threadState !== t && (this._threadState = t, this._commentsOptions = this.createDecorationOptions(), this._updateDecorations());
  }
  _updateDecorations() {
    const t = [{
      range: {
        startLineNumber: this._lineNumber,
        startColumn: 1,
        endLineNumber: this._lineNumber,
        endColumn: 1
      },
      options: this._commentsOptions
    }];
    this._commentsDecorations.set(t);
  }
  setLineNumber(t) {
    this._lineNumber = t, this._updateDecorations();
  }
  getPosition() {
    const t = this._commentsDecorations.length > 0 ? this._commentsDecorations.getRange(0) : null;
    return {
      position: {
        lineNumber: t ? t.endLineNumber : this._lineNumber,
        column: 1
      },
      preference: [0]
    };
  }
};
GWp.description = "comment-glyph-widget";
var Uta = GWp;
I(), Tm(), Ct(), we(), Dv(), rr(), Vp(), mkn(), dn(), nt(), us(), d1(), XC(), I(), Jt(), cw(), Ct(), we(), Vp(), I(), Jt(), Ff(), p5t(), we(), UF(), hi(), Qt(), eo(), jl(), ut(), Sn(), ao(), I(), zo(), we(), ni(), rf();