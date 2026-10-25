var zDb = Qn("markdownBreadcrumbManager"),
  $Yi = class extends at {
    constructor(t, e) {
      super(), this._instantiationService = t, this._editorGroupsService = e, this._groupStates = new Map(), this._register(this._editorGroupsService.onDidRemoveGroup(n => {
        this._forceCleanupState(n.id);
      }));
    }
    setupControls(t, e, n) {
      const i = e.toString();
      let r = this._groupStates.get(t);
      return r ? (r.pendingDisposalTimer !== void 0 && (clearTimeout(r.pendingDisposalTimer), r.pendingDisposalTimer = void 0), r.refCount++, r.renderDispose.dispose(), r.renderDispose = mC(() => qDb({
        uri: e
      }), r.container, this._instantiationService), r.currentUri = i, this._attachToMountTarget(r, n)) : (r = this._createState(e, n), this._groupStates.set(t, r)), On(() => {
        const s = this._groupStates.get(t);
        s && (s.refCount--, s.refCount <= 0 && this._scheduleCleanup(t));
      });
    }
    forceCleanup(t) {
      this._forceCleanupState(t);
    }
    _createState(t, e) {
      const n = document.createElement("div");
      n.setAttribute("data-markdown-breadcrumb-controls", "true");
      const i = this._ensureRowContainer(e, n),
        r = mC(() => qDb({
          uri: t
        }), n, this._instantiationService);
      return i && this._scrollBreadcrumbsToEnd(i), {
        container: n,
        rowContainer: i,
        renderDispose: r,
        currentUri: t.toString(),
        pendingDisposalTimer: void 0,
        refCount: 1
      };
    }
    _ensureRowContainer(t, e) {
      const n = t.querySelector(".breadcrumbs-control");
      let i = t.querySelector(".breadcrumbs-row");
      return i ? n && n.parentElement !== i && i.appendChild(n) : (i = document.createElement("div"), i.className = "breadcrumbs-row", n && n.parentElement ? (n.parentElement.insertBefore(i, n), i.appendChild(n)) : t.appendChild(i)), e.parentElement !== i && i.appendChild(e), i;
    }
    _attachToMountTarget(t, e) {
      t.rowContainer = this._ensureRowContainer(e, t.container), t.rowContainer && this._scrollBreadcrumbsToEnd(t.rowContainer);
    }
    _scrollBreadcrumbsToEnd(t) {
      try {
        const e = t.querySelector(".breadcrumbs-control.relative-path .monaco-breadcrumbs");
        if (e) {
          const n = e.ownerDocument.defaultView;
          n && n.requestAnimationFrame(() => {
            n.requestAnimationFrame(() => {
              e.scrollLeft = e.scrollWidth;
            });
          });
        }
      } catch {}
    }
    _scheduleCleanup(t) {
      const e = this._groupStates.get(t);
      e && (e.pendingDisposalTimer !== void 0 && clearTimeout(e.pendingDisposalTimer), e.pendingDisposalTimer = setTimeout(() => {
        const n = this._groupStates.get(t);
        n && n.refCount <= 0 && this._forceCleanupState(t);
      }, $Yi.DISPOSAL_DELAY_MS));
    }
    _forceCleanupState(t) {
      const e = this._groupStates.get(t);
      e && (e.pendingDisposalTimer !== void 0 && (clearTimeout(e.pendingDisposalTimer), e.pendingDisposalTimer = void 0), e.renderDispose.dispose(), e.container.parentElement && e.container.remove(), this._groupStates.delete(t));
    }
    dispose() {
      for (const t of this._groupStates.keys()) this._forceCleanupState(t);
      super.dispose();
    }
  };
$Yi.DISPOSAL_DELAY_MS = 150, $Yi = Ae([F(0, _n), F(1, wa)], $Yi), Cn(zDb, $Yi, 1), E(), qn(), Ve(), Nd(), sa(), sh(), wr(), sXt();
var HYi = class extends at {
  constructor(t, e, n, i) {
    super(), this._editorGroupsService = t, this._breadcrumbManager = e, this._pathService = n, this._workspaceContextService = i, this._groupStates = new Map(), this._groupListeners = this._register(new ua()), this._register(this._editorGroupsService.onDidAddGroup(r => {
      this._registerGroup(r);
    })), this._register(this._editorGroupsService.onDidRemoveGroup(r => {
      this._cleanupGroup(r.id);
    }));
    for (const r of this._editorGroupsService.groups) this._registerGroup(r);
  }
  _registerGroup(t) {
    const e = new Pt();
    e.add(t.onDidActiveEditorChange(() => {
      this._onGroupEditorChanged(t.id);
    })), this._groupListeners.set(t.id, e), this._onGroupEditorChanged(t.id);
  }
  _onGroupEditorChanged(t) {
    const e = this._editorGroupsService.getGroup(t);
    if (!e) return;
    const i = e.activeEditor?.resource;
    if (!i || !wy0(i, this._pathService.userHome({
      preferLocal: !0
    }), this._workspaceContextService.getWorkspace().folders.map(a => a.uri))) {
      this._cleanupGroupState(t);
      return;
    }
    const r = e.element;
    if (!r || !this._findMountTarget(r)) return;
    let o = this._groupStates.get(t);
    o || (o = {
      managerDispose: void 0,
      observerStore: void 0,
      titleEl: void 0,
      currentUri: void 0
    }, this._groupStates.set(t, o)), this._setupObserver(t, i, r), this._updateControls(t, i, r);
  }
  _findMountTarget(t) {
    const e = t.querySelector(".title"),
      n = t.querySelector(".label-container"),
      i = t.querySelector(".breadcrumbs-below-tabs"),
      r = e?.classList.contains("breadcrumbs") ?? !1,
      s = i?.querySelector(".breadcrumbs-control"),
      o = s && !s.classList.contains("hidden");
    if (r && n) return {
      target: n,
      inline: !0
    };
    if (o && i) return {
      target: i,
      inline: !1
    };
  }
  _setupObserver(t, e, n) {
    const i = this._groupStates.get(t);
    if (!i) return;
    i.observerStore?.dispose();
    const r = new Pt();
    i.observerStore = r;
    const s = n.querySelector(".title"),
      o = n.querySelector(".breadcrumbs-below-tabs");
    i.titleEl = s ?? void 0;
    const a = () => this._updateControls(t, e, n);
    s && r.add(aoe.observe(s, r, {
      attributes: !0,
      attributeFilter: ["class"]
    })(a)), o && r.add(aoe.observe(o, r, {
      subtree: !0,
      attributes: !0,
      attributeFilter: ["class"]
    })(a));
  }
  _updateControls(t, e, n) {
    const i = this._groupStates.get(t);
    if (!i) return;
    const r = this._findMountTarget(n),
      s = i.currentUri !== e.toString();
    r ? (i.titleEl?.classList.contains("breadcrumbs") && !i.titleEl.classList.contains("has-markdown-controls") && i.titleEl.classList.add("has-markdown-controls"), (!i.managerDispose || s) && (i.managerDispose?.dispose(), i.managerDispose = this._breadcrumbManager.setupControls(t, e, r.target), i.currentUri = e.toString())) : (i.titleEl?.classList.contains("has-markdown-controls") && i.titleEl.classList.remove("has-markdown-controls"), i.managerDispose?.dispose(), i.managerDispose = void 0);
  }
  _cleanupGroupState(t) {
    const e = this._groupStates.get(t);
    e && (e.managerDispose?.dispose(), e.managerDispose = void 0, e.observerStore?.dispose(), e.observerStore = void 0, e.currentUri = void 0, e.titleEl?.classList.contains("has-markdown-controls") && e.titleEl.classList.remove("has-markdown-controls"), this._groupStates.delete(t));
  }
  _cleanupGroup(t) {
    this._cleanupGroupState(t), this._groupListeners.deleteAndDispose(t);
  }
  dispose() {
    for (const t of this._groupStates.keys()) this._cleanupGroupState(t);
    super.dispose();
  }
};
HYi.ID = "markdownEditor.breadcrumbContribution", HYi = Ae([F(0, wa), F(1, zDb), F(2, yd), F(3, kr)], HYi), Wo(HYi.ID, HYi, Ho.AfterRestored), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(cmt, cmt.ID, "Markdown Editor"), [new qp(OG)]), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(lmt, lmt.ID, "Mermaid Editor"), [new qp(yVe)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(OG.TypeID, iVf), Ui.as(Vv.EditorFactory).registerEditorSerializer(XCl, rVf);
var WYi = class extends at {
  constructor(t, e, n, i) {
    super(), this.editorResolverService = t, this.instantiationService = e, this.pathService = n, this.workspaceContextService = i, this._editorRegistrations = this._register(new Pt()), this._registerEditorPatterns();
  }
  _registerEditorPatterns() {
    const t = ({
        resource: s,
        options: o
      }) => ({
        editor: this.instantiationService.createInstance(OG, s),
        options: o
      }),
      e = ({
        resource: s,
        options: o
      }) => ({
        editor: this.instantiationService.createInstance(yVe, s),
        options: o
      }),
      n = {
        singlePerResource: !0,
        canSupportResource: s => sVf(s, this.pathService.userHome({
          preferLocal: !0
        }), this.workspaceContextService.getWorkspace().folders.map(o => o.uri))
      },
      i = {
        id: OG.EditorID,
        label: "Markdown Editor",
        priority: nw.default
      },
      r = {
        id: yVe.EditorID,
        label: "Mermaid Editor",
        priority: nw.default
      };
    this._editorRegistrations.add(this.editorResolverService.registerEditor("file:/**/*.md", i, n, {
      createEditorInput: t
    })), this._editorRegistrations.add(this.editorResolverService.registerEditor("vscode-userdata:/**/*.md", i, n, {
      createEditorInput: t
    }));
    for (const s of ["file:/**/*.mmd", "file:/**/*.mermaid", "vscode-userdata:/**/*.mmd", "vscode-userdata:/**/*.mermaid"]) this._editorRegistrations.add(this.editorResolverService.registerEditor(s, r, {
      singlePerResource: !0,
      canSupportResource: o => rXt(o)
    }, {
      createEditorInput: e
    }));
  }
};
WYi.ID = "markdownEditor.resolverContribution", WYi = Ae([F(0, NF), F(1, _n), F(2, yd), F(3, kr)], WYi), Wo(WYi.ID, WYi, Ho.BlockRestore), avI(), E(), To(), US(), Q4(), cd(), CCl(), E(), qn(), kt(), er(), jl(), BJ(), CCl(), E(), ut(), nx(), E(), ut(), ut(), _i(), Rr(), Sn(), Pw(), Vo(), MTt(), ID(), Enc(), Anc(), GPv(), STe(), Mnc(), $gs(), KPv(), tMv(), Lgs(), A2();
import { createElement as cvI } from "./react-runtime/react/esm-index-production.js";
E();
function uvI({
  dedicatedWindowAgentId: t,
  pinnedOwnerAgentId: e,
  selectedComposerAgentId: n
}) {
  return e ?? n ?? t;
}
YQt();
var VDb = "cursor.canvas.classicSidebarExpanded";
function dvI(t) {
  return Kr(() => Kr(() => t.cloudCanvasAddress !== void 0)() ? Ie(hvI, {
    get address() {
      return t.cloudCanvasAddress;
    },
    get isActive() {
      return t.isActive;
    },
    get onTitleResolved() {
      return t.onCloudCanvasTitleResolved;
    },
    get previewEpoch() {
      return t.previewEpoch;
    }
  }) : Ie(pvI, {
    get canvasPath() {
      return t.canvasPath;
    },
    get isActive() {
      return t.isActive;
    },
    get ownerAgentId() {
      return t.ownerAgentId;
    },
    get sourceResource() {
      return t.sourceResource;
    }
  }));
}
function hvI(t) {
  const e = as();
  return Ie(FV, {
    reactComponent: L6w,
    get reactProps() {
      return {
        address: t.address,
        isActive: t.isActive(),
        previewEpoch: t.previewEpoch?.(),
        canvasService: e.canvasService,
        browserViewStore: e.browserViewStore,
        pathService: e.pathService,
        experimentService: e.experimentService,
        openerService: e.openerService,
        clipboardService: e.clipboardService,
        notificationService: e.notificationService,
        onTitleResolved: t.onTitleResolved
      };
    },
    get portalRoot() {
      return e.portalElement;
    }
  });
}
function pvI(t) {
  const e = as(),
    [n, i] = Yt(e.composerDataService.selectedComposerId),
    r = e.composerDataService.onDidChangeLastFocusedComposerId(() => {
      i(e.composerDataService.selectedComposerId);
    });
  Zn(() => r.dispose());
  const s = vt(() => {
      const K = n();
      return e.composerDataService.getHandleIfLoaded(K)?.data.createdFromBackgroundAgent?.bcId;
    }),
    o = vt(() => uvI({
      pinnedOwnerAgentId: t.ownerAgentId,
      selectedComposerAgentId: t.canvasPath === void 0 ? s() : void 0,
      dedicatedWindowAgentId: t.canvasPath === void 0 ? e.backgroundComposerService.bcIdForThisWindow() : void 0
    })),
    [a, l] = Yt(),
    c = async K => {
      if (e.backgroundComposerService.bcIdForThisWindow() === K) return REt(e.workspaceContextService.getWorkspace(), e.pathService);
      const G = e.backgroundComposerDataService.data.backgroundComposers.find(Y => Y.bcId === K);
      return S4l({
        ownerAgentId: K,
        workspaceRootPath: G?.workspaceRootPath
      });
    };
  let u;
  jn(() => {
    const K = o();
    if (K === void 0) {
      u = void 0, l(void 0);
      return;
    }
    if (K !== u && (u = K, l(void 0)), !t.isActive()) return;
    let G = !1,
      Y;
    c(K).then(Q => {
      if (G) return;
      const X = e.canvasService.getCloudCanvasIndex({
        ownerAgentId: K,
        sourceDirectory: Q
      });
      Y = X.onDidChange(l), l(X.getSnapshot());
    }, () => {
      G || l({
        status: "unavailable"
      });
    }), Zn(() => {
      G = !0, Y?.dispose();
    });
  });
  const d = e.storageService.getBoolean(VDb, -1, !0),
    [h, p] = Yt(d),
    [f, g] = Yt(e.contextKeyService.getContextKeyValue(Txn.key) === !0),
    _ = {
      experimentService: e.experimentService,
      cursorAuthenticationService: e.cursorAuthenticationService,
      adminSettingsService: e.adminSettingsService
    },
    [b, y] = Yt(jgs(_).valid),
    S = e.contextKeyService.onDidChangeContext(K => {
      K.affectsSome(new Set([Txn.key])) && g(e.contextKeyService.getContextKeyValue(Txn.key) === !0);
    });
  Zn(() => S.dispose()), Zn(VPv(_, () => {
    y(jgs(_).valid);
  }));
  const k = () => {
      p(K => {
        const G = !K;
        return e.storageService.store(VDb, G, -1, 0), G;
      });
    },
    w = () => {
      if (t.canvasPath === void 0 || s9e(t.canvasPath) === void 0) return;
      const K = st.file(t.canvasPath);
      return oyn(K, {
        kind: "bundle",
        resource: js(Dc(K), Ugs)
      });
    },
    T = () => {
      const K = t.canvasPath;
      if (K === void 0) return;
      const G = e.canvasService.getCanvasIndexSnapshot();
      if (G.status === "ready") return G.entries.find(Y => xRe(Y.file.path, K))?.name;
    },
    I = () => {
      const K = a(),
        G = t.canvasPath;
      if (G === void 0 || K?.status !== "ready") return;
      const Y = K.entries.find(Q => xRe(Q.file.path, G));
      return Y === void 0 || t.sourceResource === void 0 ? Y?.file : oyn(t.sourceResource, {
        kind: "bundle",
        resource: Y.file.preview.resource
      });
    },
    A = async ({
      ownerAgentId: K,
      actionId: G,
      sourceBasename: Y
    }) => {
      if (e.backgroundComposerService.bcIdForThisWindow() === K) {
        await e.commandService.executeCommand(G, Y);
        return;
      }
      const Q = await e.backgroundComposerService.showWindowForBcId({
        bcId: K,
        forceDisableWindowInWindow: !0
      });
      if (Q.windowId === void 0) throw new Error(`Could not open cloud agent ${K}`);
      await e.backgroundComposerService.runActionInWindow({
        windowId: Q.windowId,
        actionId: G,
        args: Y
      });
    },
    P = K => {
      const G = o(),
        Y = a(),
        Q = Y?.status === "ready" ? Y.entries.find(X => xRe(X.file.path, K))?.file : void 0;
      e.canvasService.openCanvasPath(K, {
        ownerAgentId: G,
        sourceResource: Q?.resource
      });
    },
    M = async K => {
      const {
          file: G
        } = K,
        {
          path: Y
        } = G,
        Q = o(),
        X = e.canvasService.findCanvasEditorsForPath(Y, Q);
      return (K.origin === "cloud" && Q === void 0 ? await QPv(K, {
        canvasService: e.canvasService,
        dialogService: e.dialogService,
        fileService: e.fileService,
        prettyDialogService: e.prettyDialogService
      }) : await XPv(G, {
        dialogService: e.dialogService,
        fileService: Q === void 0 ? e.fileService : {
          hasCapability: () => !1,
          del: async () => {
            await A({
              ownerAgentId: Q,
              actionId: wCl,
              sourceBasename: Ta(G.resource)
            });
          }
        },
        prettyDialogService: e.prettyDialogService
      })) ? (e.analyticsService.trackEvent("canvas_deleted", {
        viewMode: "classic",
        cloud: Ogs(Y)
      }), X.length > 0 && (await e.editorService.closeEditors(X)), e.composerEventService.fireDidDeleteCanvasFile({
        resource: G.resource
      }), !0) : !1;
    },
    N = K => {
      const G = o();
      G !== void 0 && A({
        ownerAgentId: G,
        actionId: kCl,
        sourceBasename: Ta(K.resource)
      });
    },
    O = K => {
      (async () => {
        const G = e.composerDataService.selectedComposerId;
        e.composerDataService.getHandleIfLoaded(G) ? e.composerService.handleOpenComposer(G) : await e.agentLayoutService.createNewComposer(), await e.composerService.sendFormattedCanvasFixPrompt(K);
      })();
    },
    U = K => {
      e.composerExtensibilityService.openComposerWithSkillMention({
        skillId: K,
        initialPrompt: ""
      });
    },
    j = K => qPv({
      canvasService: e.canvasService,
      notificationService: e.notificationService,
      shareId: K
    }),
    $ = K => Pnc({
      clipboardService: e.clipboardService,
      notificationService: e.notificationService,
      shareUrl: K
    }),
    H = () => f() && b(),
    W = () => t.canvasPath === void 0 ? void 0 : Yqf(t.canvasPath),
    z = () => {
      const K = W();
      if (K !== void 0) {
        try {
          if (!e.experimentService.checkFeatureGate(CMe, {
            disableExposureLog: !0
          })) return;
        } catch {
          return;
        }
        return cvI(xnc, {
          target: K,
          canvasService: e.canvasService,
          clipboardService: e.clipboardService,
          openerService: e.openerService,
          notificationService: e.notificationService
        });
      }
    };
  return Ie(FV, {
    reactComponent: wnc,
    get reactProps() {
      return {
        canvasPath: t.canvasPath,
        canvasFile: w() ?? I(),
        cloudShareMenu: z(),
        displayName: T(),
        canvasIndexSnapshotOverride: a() ?? (o() === void 0 ? void 0 : {
          status: "loading"
        }),
        isActive: t.isActive(),
        ownerAgentId: o(),
        canvasService: e.canvasService,
        browserViewStore: e.browserViewStore,
        fileService: e.fileService,
        pathService: e.pathService,
        workspaceContextService: e.workspaceContextService,
        experimentService: e.experimentService,
        isReadOnlyPreview: o() !== void 0 && w() === void 0,
        isShareEnabled: o() === void 0 && W() === void 0 && H(),
        isSidebarOpen: h(),
        onToggleSidebar: k,
        onOpenCanvas: P,
        onCreateCanvas: U.bind(null, "canvas"),
        onDeleteCanvas: M,
        onFixWithAgent: O,
        onSendPrompt: O,
        onInsertSkillMention: U,
        onOpenSource: o() === void 0 ? void 0 : N,
        onDeleteCanvasShare: j,
        onCopyCanvasShareLink: $,
        onShareCanvas: (K, G) => e.commandService.executeCommand(cMr, K, G)
      };
    },
    get portalRoot() {
      return e.portalElement;
    }
  });
}
_i();
function mvI(t, e, n) {
  const [i, r] = Yt(!1),
    [s, o] = Yt(n.previewEpoch),
    a = n.onDidChangePreviewEpoch(() => o(n.previewEpoch)),
    l = mC(() => Ie(dvI, {
      get canvasPath() {
        return n.canvasPath;
      },
      get cloudCanvasAddress() {
        return n.cloudCanvasAddress;
      },
      isActive: i,
      onCloudCanvasTitleResolved: c => n.setCloudCanvasTitle(c),
      get ownerAgentId() {
        return n.ownerAgentId;
      },
      previewEpoch: s,
      get sourceResource() {
        return n.sourceResource;
      }
    }), t, e);
  return {
    dispose: () => {
      a.dispose(), l.dispose();
    },
    setActive: r
  };
}
var Ojn = class extends xX {
  constructor(t, e, n, i) {
    super(Ojn.ID, t, e, n), this.instantiationService = i;
  }
  createEditor(t) {
    this._register(si(t, Mr.MOUSE_DOWN, () => {
      this._onDidFocus?.fire();
    }, !0));
  }
  async setInput(t, e, n, i) {
    if (await super.setInput(t, e, n, i), i.isCancellationRequested) return;
    const r = this.getContainer();
    if (!r) return;
    const s = t.resource.toString();
    this._currentCanvasInputKey !== s && (this._render?.dispose(), this._render = void 0), this._render || (this._currentCanvasInputKey = s, this._render = mvI(r, this.instantiationService, t), this.isVisible() && this._render.setActive(!0));
  }
  clearInput() {
    this._render?.dispose(), this._render = void 0, this._currentCanvasInputKey = void 0, super.clearInput();
  }
  layout(t) {}
  focus() {
    this._render?.focus?.();
  }
  setEditorVisible(t) {
    super.setEditorVisible(t), this._render?.setActive(t);
  }
  dispose() {
    this._render?.dispose(), this._render = void 0, this._currentCanvasInputKey = void 0, super.dispose();
  }
};
Ojn.ID = kTe.EditorID, Ojn = Ae([F(1, Ul), F(2, yi), F(3, _n)], Ojn), ss(), Lt(), Wm(), ao(), ds(), $o(), E(), vs(), ss(), Lt(), Xi(), sb(), Gs(), M_(), Mle(), ID(), $gs(), rp();
function cIe(t, e) {
  t.increment({
    stat: "shared_canvases.ide.share",
    tags: {
      outcome: e.outcome,
      ...(e.reason ? {
        reason: e.reason
      } : {})
    }
  });
}
var fvI = class extends ln {
  constructor() {
    super({
      id: cMr,
      title: {
        value: "Share Canvas",
        original: "Share Canvas"
      },
      f1: !1,
      icon: yt.link
    });
  }
  async run(t, ...e) {
    const n = t.get(a5),
      i = t.get($r),
      r = t.get(Ni),
      s = t.get(HS),
      o = t.get(Mh),
      a = t.get(Wf),
      l = typeof e[0] == "string" ? e[0] : void 0,
      {
        copyToClipboard: c = !0
      } = Eb0(e[1]);
    if (!l) {
      cIe(o, {
        outcome: "blocked",
        reason: "missing_canvas_path"
      }), i.info("No canvas selected to share.");
      return;
    }
    cIe(o, {
      outcome: "clicked"
    });
    const u = Ib0(t);
    if (!u.valid) {
      cIe(o, {
        outcome: "blocked",
        reason: "validation_failed"
      }), i.info(u.reason);
      return;
    }
    const d = oit(l);
    let h;
    try {
      cIe(o, {
        outcome: "attempted"
      });
      const p = await s.withProgress({
        location: 10,
        title: D(4922, null)
      }, () => n.shareCanvas(l, {
        title: d,
        visibility: "team"
      }));
      if (p.kind === "failure") switch (p.reason) {
        case "cancelled":
          cIe(o, {
            outcome: "failed",
            reason: "cancelled"
          });
          return;
        case "timed_out":
          cIe(o, {
            outcome: "failed",
            reason: "timed_out"
          }), i.error("Sharing canvas timed out. Try again.");
          return;
        case "provider_unavailable":
          cIe(o, {
            outcome: "failed",
            reason: "artifact_unavailable"
          }), i.error(p.message ?? "Failed to get canvas content for sharing.");
          return;
        default:
          return p.reason;
      }
      const f = p.result;
      switch (f.status) {
        case "shared":
          h = f.shareUrl;
          break;
        case "compile-error":
          cIe(o, {
            outcome: "failed",
            reason: "compile_error"
          }), i.error("Canvas has errors. Please fix them before sharing.");
          return;
        case "runtime-error":
          cIe(o, {
            outcome: "failed",
            reason: "runtime_error"
          }), i.error("Canvas has errors. Please fix them before sharing.");
          return;
        case "canvas-missing":
          cIe(o, {
            outcome: "failed",
            reason: "canvas_missing"
          }), i.error("Canvas file not found.");
          return;
        case "content-too-large":
          cIe(o, {
            outcome: "failed",
            reason: "content_too_large"
          }), i.error("This canvas is too large to share. Try reducing data or simplifying the canvas.");
          return;
        default:
          return f;
      }
    } catch (p) {
      const f = p instanceof Error ? p.name : typeof p;
      r.error(`[ShareCanvasAction] Failed to share canvas (${f})`), cIe(o, {
        outcome: "failed",
        reason: "exception"
      }), i.error("Failed to share canvas. Try again later.");
      return;
    }
    if (cIe(o, {
      outcome: "succeeded"
    }), c) try {
      await a.writeText(h), i.info(D(4923, null));
    } catch (p) {
      const f = p instanceof Error ? p.name : typeof p;
      r.warn(`[ShareCanvasAction] Failed to copy share URL to clipboard (${f})`), i.info(D(4924, null));
    } else i.info(D(4925, null));
    return h;
  }
};
Lgs(), E(), Xn(), fo(), qt(), yy(), Ve(), Un(), xEt(), IRn(), STe(), Mle();
var gvI = "canvas:",
  vvI = 3e3;
function _vI(t) {
  const e = new Bse();
  return e.update(t.toString()), `${gvI}${e.digest()}`;
}
function bvI(t) {
  const e = [],
    n = new Map();
  for (const i of t.entries) {
    const r = _vI(i.file.resource);
    e.push({
      referenceId: r,
      name: i.name,
      updatedAt: i.lastModifiedAt
    }), n.set(r, i);
  }
  return {
    snapshot: t,
    candidates: e,
    byReferenceId: n
  };
}
var XKc = class extends at {
  constructor(t) {
    super(), this.canvasService = t, this._listening = !1;
  }
  ensureIndexListening() {
    this._listening || (this._listening = !0, this._register(this.canvasService.onDidChangeCanvasIndex(() => {})));
  }
  async awaitSettledSnapshot(t) {
    this.ensureIndexListening();
    let e = this.canvasService.getCanvasIndexSnapshot();
    if (e.status !== "loading" || t.isCancellationRequested) return e;
    const n = new Pt();
    try {
      const i = sn.toPromise(sn.filter(this.canvasService.onDidChangeCanvasIndex, r => r.status !== "loading"), n);
      return e = this.canvasService.getCanvasIndexSnapshot(), e.status !== "loading" ? e : (await QE(i, t, e)) ?? e;
    } finally {
      n.dispose();
    }
  }
  getReadyProjection(t) {
    if (this._readyProjection?.snapshot === t) return this._readyProjection;
    const e = bvI(t);
    return this._readyProjection = e, e;
  }
  async queryCanvases(t) {
    this.ensureIndexListening();
    let e = this.canvasService.getCanvasIndexSnapshot();
    switch (t.strategy) {
      case "fast":
        if (e.status === "loading") return [];
        break;
      case "full":
        e = await this.awaitSettledSnapshot(t.cancellationToken);
        break;
      default:
        return t.strategy;
    }
    if (t.cancellationToken.isCancellationRequested) return [];
    switch (e.status) {
      case "loading":
      case "unavailable":
        return [];
      case "ready":
        {
          const n = this.getReadyProjection(e),
            i = DAi(t.query),
            r = [];
          for (const s of n.candidates) if ($Ef(i, s.name)) {
            if (r.length >= t.limit) break;
            r.push(s);
          }
          return r;
        }
      default:
        return e;
    }
  }
  async openCanvasReference(t) {
    const e = await this.awaitSettledSnapshot(Qs.None);
    switch (e.status) {
      case "loading":
      case "unavailable":
        return {
          status: "unavailable"
        };
      case "ready":
        try {
          const i = this.getReadyProjection(e).byReferenceId.get(t);
          return i === void 0 ? {
            status: "unavailable"
          } : (await this.canvasService.openCanvasPath(i.file.path)) ? {
            status: "opened"
          } : {
            status: "failed"
          };
        } catch {
          return {
            status: "failed"
          };
        }
      default:
        return e;
    }
  }
  async findCloudCanvas(t) {
    const e = o9e(t);
    if (e === void 0) return;
    const n = new Pt(),
      i = n.add(new Al());
    n.add($l(() => i.cancel(), vvI));
    let r;
    try {
      r = await this.awaitSettledSnapshot(i.token);
    } finally {
      n.dispose();
    }
    if (r.status === "ready") {
      for (const [s, o] of this.getReadyProjection(r).byReferenceId) if (o9e(o.file.path) === e) return {
        referenceId: s,
        name: o.name,
        updatedAt: o.lastModifiedAt
      };
    }
  }
};
XKc = Ae([F(0, a5)], XKc), Cn(TEt, XKc, 1), Mle(), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(Ojn, Ojn.ID, "Canvas"), [new qp(kTe)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(kTe.TypeID, nzf), Ht(fvI), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.openCanvas",
      title: xt(4920, "Open Canvas"),
      category: Zi.View,
      f1: !0
    });
  }
  async run(e) {
    if (e.get(cs).isGlass) {
      await e.get(sr).executeCommand("glass.openCanvasTab");
      return;
    }
    await e.get(mr).openEditor(new kTe(), {
      pinned: !0,
      revealIfOpened: !0,
      revealIfVisible: !0
    }, hB);
  }
}), E(), US(), To(), Q4(), cd(), E(), Ve(), BJ(), kt(), er(), jl(), E(), ut(), ut(), ut(), nx(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), rxt(), E(), E(), UA(), E(), rxt();
var uIe = {
    markdownFormatKind: null,
    regEx: /(?:)/,
    regExForAutoFormatting: /(?:)/,
    requiresParagraphStart: !1
  },
  dIe = {
    ...uIe,
    requiresParagraphStart: !0
  },
  WWR = {
    ...dIe,
    export: Fjn(1),
    markdownFormatKind: "paragraphH1",
    regEx: /^(?:# )/,
    regExForAutoFormatting: /^(?:# )/
  },
  GWR = {
    ...dIe,
    export: Fjn(2),
    markdownFormatKind: "paragraphH2",
    regEx: /^(?:## )/,
    regExForAutoFormatting: /^(?:## )/
  },
  qWR = {
    ...dIe,
    export: Fjn(3),
    markdownFormatKind: "paragraphH3",
    regEx: /^(?:### )/,
    regExForAutoFormatting: /^(?:### )/
  },
  zWR = {
    ...dIe,
    export: Fjn(4),
    markdownFormatKind: "paragraphH4",
    regEx: /^(?:#### )/,
    regExForAutoFormatting: /^(?:#### )/
  },
  VWR = {
    ...dIe,
    export: Fjn(5),
    markdownFormatKind: "paragraphH5",
    regEx: /^(?:##### )/,
    regExForAutoFormatting: /^(?:##### )/
  },
  KWR = {
    ...dIe,
    export: Fjn(6),
    markdownFormatKind: "paragraphH6",
    regEx: /^(?:###### )/,
    regExForAutoFormatting: /^(?:###### )/
  },
  YWR = {
    ...dIe,
    export: SvI,
    markdownFormatKind: "paragraphBlockQuote",
    regEx: /^(?:> )/,
    regExForAutoFormatting: /^(?:> )/
  },
  XWR = {
    ...dIe,
    export: QKc,
    markdownFormatKind: "paragraphUnorderedList",
    regEx: /^(\s{0,10})(?:- )/,
    regExForAutoFormatting: /^(\s{0,10})(?:- )/
  },
  QWR = {
    ...dIe,
    export: QKc,
    markdownFormatKind: "paragraphUnorderedList",
    regEx: /^(\s{0,10})(?:\* )/,
    regExForAutoFormatting: /^(\s{0,10})(?:\* )/
  },
  ZWR = {
    ...dIe,
    export: kvI,
    markdownFormatKind: "paragraphCodeBlock",
    regEx: /^(```)$/,
    regExForAutoFormatting: /^(```)([a-z]*)( )/
  },
  JWR = {
    ...dIe,
    export: QKc,
    markdownFormatKind: "paragraphOrderedList",
    regEx: /^(\s{0,10})(\d+)\.\s/,
    regExForAutoFormatting: /^(\s{0,10})(\d+)\.\s/
  },
  eGR = {
    ...dIe,
    markdownFormatKind: "horizontalRule",
    regEx: /^(?:\*\*\*)$/,
    regExForAutoFormatting: /^(?:\*\*\* )/
  },
  tGR = {
    ...dIe,
    markdownFormatKind: "horizontalRule",
    regEx: /^(?:---)$/,
    regExForAutoFormatting: /^(?:--- )/
  },
  nGR = {
    ...uIe,
    exportFormat: "code",
    exportTag: "`",
    markdownFormatKind: "code",
    regEx: /(`)(\s*)([^`]*)(\s*)(`)()/,
    regExForAutoFormatting: /(`)(\s*\b)([^`]*)(\b\s*)(`)(\s)$/
  },
  iGR = {
    ...uIe,
    exportFormat: "bold",
    exportTag: "**",
    markdownFormatKind: "bold",
    regEx: /(\*\*)(\s*)([^**]*)(\s*)(\*\*)()/,
    regExForAutoFormatting: /(\*\*)(\s*\b)([^**]*)(\b\s*)(\*\*)(\s)$/
  },
  rGR = {
    ...uIe,
    exportFormat: "italic",
    exportTag: "*",
    markdownFormatKind: "italic",
    regEx: /(\*)(\s*)([^*]*)(\s*)(\*)()/,
    regExForAutoFormatting: /(\*)(\s*\b)([^*]*)(\b\s*)(\*)(\s)$/
  },
  sGR = {
    ...uIe,
    exportFormat: "bold",
    exportTag: "_",
    markdownFormatKind: "bold",
    regEx: /(__)(\s*)([^__]*)(\s*)(__)()/,
    regExForAutoFormatting: /(__)(\s*)([^__]*)(\s*)(__)(\s)$/
  },
  oGR = {
    ...uIe,
    exportFormat: "italic",
    exportTag: "_",
    markdownFormatKind: "italic",
    regEx: /(_)()([^_]*)()(_)()/,
    regExForAutoFormatting: /(_)()([^_]*)()(_)(\s)$/
  },
  aGR = {
    ...uIe,
    exportFormat: "underline",
    exportTag: "<u>",
    exportTagClose: "</u>",
    markdownFormatKind: "underline",
    regEx: /(<u>)(\s*)([^<]*)(\s*)(<\/u>)()/,
    regExForAutoFormatting: /(<u>)(\s*\b)([^<]*)(\b\s*)(<\/u>)(\s)$/
  },
  lGR = {
    ...uIe,
    exportFormat: "strikethrough",
    exportTag: "~~",
    markdownFormatKind: "strikethrough",
    regEx: /(~~)(\s*)([^~~]*)(\s*)(~~)()/,
    regExForAutoFormatting: /(~~)(\s*\b)([^~~]*)(\b\s*)(~~)(\s)$/
  },
  cGR = {
    ...uIe,
    markdownFormatKind: "strikethrough_italic_bold",
    regEx: /(~~_\*\*)(\s*\b)([^~~_**][^**_~~]*)(\b\s*)(\*\*_~~)()/,
    regExForAutoFormatting: /(~~_\*\*)(\s*\b)([^~~_**][^**_~~]*)(\b\s*)(\*\*_~~)(\s)$/
  },
  uGR = {
    ...uIe,
    markdownFormatKind: "italic_bold",
    regEx: /(_\*\*)(\s*\b)([^_**][^**_]*)(\b\s*)(\*\*_)/,
    regExForAutoFormatting: /(_\*\*)(\s*\b)([^_**][^**_]*)(\b\s*)(\*\*_)(\s)$/
  },
  dGR = {
    ...uIe,
    markdownFormatKind: "strikethrough_italic",
    regEx: /(~~_)(\s*)([^~~_][^_~~]*)(\s*)(_~~)/,
    regExForAutoFormatting: /(~~_)(\s*)([^~~_][^_~~]*)(\s*)(_~~)(\s)$/
  },
  hGR = {
    ...uIe,
    markdownFormatKind: "strikethrough_bold",
    regEx: /(~~\*\*)(\s*\b)([^~~**][^**~~]*)(\b\s*)(\*\*~~)/,
    regExForAutoFormatting: /(~~\*\*)(\s*\b)([^~~**][^**~~]*)(\b\s*)(\*\*~~)(\s)$/
  },
  pGR = {
    ...uIe,
    markdownFormatKind: "link",
    regEx: /(\[)([^\]]*)(\]\()([^)]*)(\)*)()/,
    regExForAutoFormatting: /(\[)([^\]]*)(\]\()([^)]*)(\)*)(\s)$/
  };
function Fjn(t) {
  return (e, n) => null;
}
function QKc(t, e) {
  return ZS(t) ? KDb(t, e, 0) : null;
}
var yvI = 4;
function KDb(t, e, n) {
  const i = [],
    r = t.getChildren();
  let s = 0;
  for (const o of r) if (jA(o)) {
    if (o.getChildrenSize() === 1) {
      const c = o.getFirstChild();
      if (ZS(c)) {
        i.push(KDb(c, e, n + 1));
        continue;
      }
    }
    const a = " ".repeat(n * yvI),
      l = t.getListType() === "bullet" ? "- " : `${t.getStart() + s}. `;
    i.push(a + l + e(o)), s++;
  }
  return i.join(`
`);
}
function SvI(t, e) {
  return null;
}
function kvI(t) {
  return null;
}
function ZKc(t, e) {
  const n = {};
  for (const i of t) {
    const r = e(i);
    n[r] ? n[r].push(i) : n[r] = [i];
  }
  return n;
}
function JKc(t) {
  const e = ZKc(t, n => n.type);
  return {
    element: e.element || [],
    textFormat: e["text-format"] || [],
    textMatch: e["text-match"] || []
  };
}
var rQs = /[!-/:-@[-`{-~\s]/;
function wvI(t) {
  const e = JKc(t),
    n = e.textFormat.filter(i => i.format.length === 1);
  return i => {
    const r = [],
      s = (i || fg()).getChildren();
    for (const o of s) {
      const a = CvI(o, e.element, n, e.textMatch);
      a != null && r.push(a);
    }
    return r.join(`

`);
  };
}
function CvI(t, e, n, i) {
  for (const r of e) {
    const s = r.export(t, o => sQs(o, n, i));
    if (s != null) return s;
  }
  return Kc(t) ? sQs(t, n, i) : CM(t) ? t.getTextContent() : null;
}
function sQs(t, e, n) {
  const i = [],
    r = t.getChildren();
  e: for (const s of r) {
    for (const o of n) {
      const a = o.export(s, l => sQs(l, e, n), (l, c) => YDb(l, c, e));
      if (a != null) {
        i.push(a);
        continue e;
      }
    }
    iU(s) ? i.push(`
`) : Au(s) ? i.push(YDb(s, s.getTextContent(), e)) : Kc(s) ? i.push(sQs(s, e, n)) : CM(s) && i.push(s.getTextContent());
  }
  return i.join("");
}
function YDb(t, e, n) {
  const i = e.trim();
  let r = i;
  const s = new Set();
  for (const o of n) {
    const a = o.format[0],
      l = o.tag;
    if (eYc(t, a) && !s.has(a)) {
      s.add(a);
      const c = XDb(t, !0);
      eYc(c, a) || (r = l + r);
      const u = XDb(t, !1);
      eYc(u, a) || (r += l);
    }
  }
  return e.replace(i, () => r);
}
function XDb(t, e) {
  let n = e ? t.getPreviousSibling() : t.getNextSibling();
  if (!n) {
    const i = t.getParentOrThrow();
    i.isInline() && (n = e ? i.getPreviousSibling() : i.getNextSibling());
  }
  for (; n;) {
    if (Kc(n)) {
      if (!n.isInline()) break;
      const i = e ? n.getLastDescendant() : n.getFirstDescendant();
      if (Au(i)) return i;
      n = e ? n.getPreviousSibling() : n.getNextSibling();
    }
    if (Au(n)) return n;
    if (!Kc(n)) return null;
  }
  return null;
}
function eYc(t, e) {
  return Au(t) && t.hasFormat(e);
}
E(), rxt(), AX(), UA();
var QDb = !1,
  ZDb = !1,
  JDb = !1,
  TvI = /^\s{0,3}$/,
  e3b = /^```(\w{1,10})?\s?$/;