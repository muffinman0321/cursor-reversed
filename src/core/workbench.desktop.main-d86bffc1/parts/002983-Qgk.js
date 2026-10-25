function Qgk(e) {
  const t = xr(),
    [n, i] = $t(t.composerDataService.selectedComposerId),
    r = t.composerDataService.onDidChangeLastFocusedComposerId(() => {
      i(t.composerDataService.selectedComposerId);
    });
  Rn(() => r.dispose());
  const s = He(() => {
      const X = n();
      return t.composerDataService.getHandleIfLoaded(X)?.data.createdFromBackgroundAgent?.bcId;
    }),
    o = He(() => Ygk({
      pinnedOwnerAgentId: e.ownerAgentId,
      selectedComposerAgentId: e.canvasPath === void 0 ? s() : void 0,
      dedicatedWindowAgentId: e.canvasPath === void 0 ? t.backgroundComposerService.bcIdForThisWindow() : void 0
    })),
    [a, c] = $t(),
    l = async X => {
      if (t.backgroundComposerService.bcIdForThisWindow() === X) return Vzt(t.workspaceContextService.getWorkspace(), t.pathService);
      const K = t.backgroundComposerDataService.data.backgroundComposers.find(Q => Q.bcId === X);
      return B7o({
        ownerAgentId: X,
        workspaceRootPath: K?.workspaceRootPath
      });
    };
  let u;
  sn(() => {
    const X = o();
    if (X === void 0) {
      u = void 0, c(void 0);
      return;
    }
    if (X !== u && (u = X, c(void 0)), !e.isActive()) return;
    let K = !1,
      Q;
    l(X).then(te => {
      if (K) return;
      const ee = t.canvasService.getCloudCanvasIndex({
        ownerAgentId: X,
        sourceDirectory: te
      });
      Q = ee.onDidChange(c), c(ee.getSnapshot());
    }, () => {
      K || c({
        status: "unavailable"
      });
    }), Rn(() => {
      K = !0, Q?.dispose();
    });
  });
  const h = t.storageService.getBoolean(VDm, -1, !0),
    [p, g] = $t(h),
    [f, v] = $t(t.contextKeyService.getContextKeyValue(Jgr.key) === !0),
    b = {
      experimentService: t.experimentService,
      cursorAuthenticationService: t.cursorAuthenticationService,
      adminSettingsService: t.adminSettingsService
    },
    [y, w] = $t(YBo(b).valid),
    E = t.contextKeyService.onDidChangeContext(X => {
      X.affectsSome(new Set([Jgr.key])) && v(t.contextKeyService.getContextKeyValue(Jgr.key) === !0);
    });
  Rn(() => E.dispose()), Rn(Wgk(b, () => {
    w(YBo(b).valid);
  }));
  const x = () => {
      g(X => {
        const K = !X;
        return t.storageService.store(VDm, K, -1, 0), K;
      });
    },
    A = () => {
      if (e.canvasPath === void 0 || Ert(e.canvasPath) === void 0) return;
      const X = Ae.file(e.canvasPath);
      return zwn(X, {
        kind: "bundle",
        resource: Zr(fl(X), KBo)
      });
    },
    M = () => {
      const X = e.canvasPath;
      if (X === void 0) return;
      const K = t.canvasService.getCanvasIndexSnapshot();
      if (K.status === "ready") return K.entries.find(Q => Rvt(Q.file.path, X))?.name;
    },
    D = () => {
      const X = a(),
        K = e.canvasPath;
      if (K === void 0 || X?.status !== "ready") return;
      const Q = X.entries.find(te => Rvt(te.file.path, K));
      return Q === void 0 || e.sourceResource === void 0 ? Q?.file : zwn(e.sourceResource, {
        kind: "bundle",
        resource: Q.file.preview.resource
      });
    },
    L = async ({
      ownerAgentId: X,
      actionId: K,
      sourceBasename: Q
    }) => {
      if (t.backgroundComposerService.bcIdForThisWindow() === X) {
        await t.commandService.executeCommand(K, Q);
        return;
      }
      const te = await t.backgroundComposerService.showWindowForBcId({
        bcId: X,
        forceDisableWindowInWindow: !0
      });
      if (te.windowId === void 0) throw new Error(`Could not open cloud agent ${X}`);
      await t.backgroundComposerService.runActionInWindow({
        windowId: te.windowId,
        actionId: K,
        args: Q
      });
    },
    O = X => {
      const K = o(),
        Q = a(),
        te = Q?.status === "ready" ? Q.entries.find(ee => Rvt(ee.file.path, X))?.file : void 0;
      t.canvasService.openCanvasPath(X, {
        ownerAgentId: K,
        sourceResource: te?.resource
      });
    },
    F = async X => {
      const {
          file: K
        } = X,
        {
          path: Q
        } = K,
        te = o(),
        ee = t.canvasService.findCanvasEditorsForPath(Q, te);
      return (X.origin === "cloud" && te === void 0 ? await Kgk(X, {
        canvasService: t.canvasService,
        dialogService: t.dialogService,
        fileService: t.fileService,
        prettyDialogService: t.prettyDialogService
      }) : await qgk(K, {
        dialogService: t.dialogService,
        fileService: te === void 0 ? t.fileService : {
          hasCapability: () => !1,
          del: async () => {
            await L({
              ownerAgentId: te,
              actionId: qBo,
              sourceBasename: _o(K.resource)
            });
          }
        },
        prettyDialogService: t.prettyDialogService
      })) ? (t.analyticsService.trackEvent("canvas_deleted", {
        viewMode: "classic",
        cloud: zBo(Q)
      }), ee.length > 0 && (await t.editorService.closeEditors(ee)), t.composerEventService.fireDidDeleteCanvasFile({
        resource: K.resource
      }), !0) : !1;
    },
    H = X => {
      const K = o();
      K !== void 0 && L({
        ownerAgentId: K,
        actionId: VBo,
        sourceBasename: _o(X.resource)
      });
    },
    B = X => {
      (async () => {
        const K = t.composerDataService.selectedComposerId;
        t.composerDataService.getHandleIfLoaded(K) ? t.composerService.handleOpenComposer(K) : await t.agentLayoutService.createNewComposer(), await t.composerService.sendFormattedCanvasFixPrompt(X);
      })();
    },
    G = X => {
      t.composerExtensibilityService.openComposerWithSkillMention({
        skillId: X,
        initialPrompt: ""
      });
    },
    j = X => Hgk({
      canvasService: t.canvasService,
      notificationService: t.notificationService,
      shareId: X
    }),
    q = X => $gk({
      clipboardService: t.clipboardService,
      notificationService: t.notificationService,
      shareUrl: X
    }),
    z = () => f() && y(),
    Y = () => e.canvasPath === void 0 ? void 0 : H$_(e.canvasPath),
    Z = () => {
      const X = Y();
      if (X !== void 0) {
        try {
          if (!t.experimentService.checkFeatureGate($Ee, {
            disableExposureLog: !0
          })) return;
        } catch {
          return;
        }
        return Lmk(UDm, {
          target: X,
          canvasService: t.canvasService,
          clipboardService: t.clipboardService,
          openerService: t.openerService,
          notificationService: t.notificationService
        });
      }
    };
  return _e(aj, {
    reactComponent: ODm,
    get reactProps() {
      return {
        canvasPath: e.canvasPath,
        canvasFile: A() ?? D(),
        cloudShareMenu: Z(),
        displayName: M(),
        canvasIndexSnapshotOverride: a() ?? (o() === void 0 ? void 0 : {
          status: "loading"
        }),
        isActive: e.isActive(),
        ownerAgentId: o(),
        canvasService: t.canvasService,
        browserViewStore: t.browserViewStore,
        fileService: t.fileService,
        pathService: t.pathService,
        workspaceContextService: t.workspaceContextService,
        experimentService: t.experimentService,
        isReadOnlyPreview: o() !== void 0 && A() === void 0,
        isShareEnabled: o() === void 0 && Y() === void 0 && z(),
        isSidebarOpen: p(),
        onToggleSidebar: x,
        onOpenCanvas: O,
        onCreateCanvas: G.bind(null, "canvas"),
        onDeleteCanvas: F,
        onFixWithAgent: B,
        onSendPrompt: B,
        onInsertSkillMention: G,
        onOpenSource: o() === void 0 ? void 0 : H,
        onDeleteCanvasShare: j,
        onCopyCanvasShareLink: q,
        onShareCanvas: (X, K) => t.commandService.executeCommand(Mgs, X, K)
      };
    },
    get portalRoot() {
      return t.portalElement;
    }
  });
}
ti();
function Jgk(e, t, n) {
  const [i, r] = $t(!1),
    [s, o] = $t(n.previewEpoch),
    a = n.onDidChangePreviewEpoch(() => o(n.previewEpoch)),
    c = IS(() => _e(Xgk, {
      get canvasPath() {
        return n.canvasPath;
      },
      get cloudCanvasAddress() {
        return n.cloudCanvasAddress;
      },
      isActive: i,
      onCloudCanvasTitleResolved: l => n.setCloudCanvasTitle(l),
      get ownerAgentId() {
        return n.ownerAgentId;
      },
      previewEpoch: s,
      get sourceResource() {
        return n.sourceResource;
      }
    }), e, t);
  return {
    dispose: () => {
      a.dispose(), c.dispose();
    },
    setActive: r
  };
}
var orn = class extends jx {
  constructor(e, t, n, i) {
    super(orn.ID, e, t, n), this.instantiationService = i;
  }
  createEditor(e) {
    this._register(Yt(e, On.MOUSE_DOWN, () => {
      this._onDidFocus?.fire();
    }, !0));
  }
  async setInput(e, t, n, i) {
    if (await super.setInput(e, t, n, i), i.isCancellationRequested) return;
    const r = this.getContainer();
    if (!r) return;
    const s = e.resource.toString();
    this._currentCanvasInputKey !== s && (this._render?.dispose(), this._render = void 0), this._render || (this._currentCanvasInputKey = s, this._render = Jgk(r, this.instantiationService, e), this.isVisible() && this._render.setActive(!0));
  }
  clearInput() {
    this._render?.dispose(), this._render = void 0, this._currentCanvasInputKey = void 0, super.clearInput();
  }
  layout(e) {}
  focus() {
    this._render?.focus?.();
  }
  setEditorVisible(e) {
    super.setEditorVisible(e), this._render?.setActive(e);
  }
  dispose() {
    this._render?.dispose(), this._render = void 0, this._currentCanvasInputKey = void 0, super.dispose();
  }
};
orn.ID = wpe.EditorID, orn = re([C(1, Gr), C(2, _n), C(3, wt)], orn), ni(), ut(), Uu(), jr(), wi(), $i(), I(), Si(), ni(), ut(), Xn(), bp(), tr(), Lp(), f2e(), S2(), Pcr(), Tp();
function Dme(e, t) {
  e.increment({
    stat: "shared_canvases.ide.share",
    tags: {
      outcome: t.outcome,
      ...(t.reason ? {
        reason: t.reason
      } : {})
    }
  });
}
var efk = class extends vt {
  constructor() {
    super({
      id: Mgs,
      title: {
        value: "Share Canvas",
        original: "Share Canvas"
      },
      f1: !1,
      icon: Oe.link
    });
  }
  async run(e, ...t) {
    const n = e.get(yH),
      i = e.get(pi),
      r = e.get(Gn),
      s = e.get(Om),
      o = e.get(yp),
      a = e.get(Fu),
      c = typeof t[0] == "string" ? t[0] : void 0,
      {
        copyToClipboard: l = !0
      } = j$_(t[1]);
    if (!c) {
      Dme(o, {
        outcome: "blocked",
        reason: "missing_canvas_path"
      }), i.info("No canvas selected to share.");
      return;
    }
    Dme(o, {
      outcome: "clicked"
    });
    const u = V$_(e);
    if (!u.valid) {
      Dme(o, {
        outcome: "blocked",
        reason: "validation_failed"
      }), i.info(u.reason);
      return;
    }
    const h = Mvt(c);
    let p;
    try {
      Dme(o, {
        outcome: "attempted"
      });
      const g = await s.withProgress({
        location: 10,
        title: k(4922, null)
      }, () => n.shareCanvas(c, {
        title: h,
        visibility: "team"
      }));
      if (g.kind === "failure") switch (g.reason) {
        case "cancelled":
          Dme(o, {
            outcome: "failed",
            reason: "cancelled"
          });
          return;
        case "timed_out":
          Dme(o, {
            outcome: "failed",
            reason: "timed_out"
          }), i.error("Sharing canvas timed out. Try again.");
          return;
        case "provider_unavailable":
          Dme(o, {
            outcome: "failed",
            reason: "artifact_unavailable"
          }), i.error(g.message ?? "Failed to get canvas content for sharing.");
          return;
        default:
          return g.reason;
      }
      const f = g.result;
      switch (f.status) {
        case "shared":
          p = f.shareUrl;
          break;
        case "compile-error":
          Dme(o, {
            outcome: "failed",
            reason: "compile_error"
          }), i.error("Canvas has errors. Please fix them before sharing.");
          return;
        case "runtime-error":
          Dme(o, {
            outcome: "failed",
            reason: "runtime_error"
          }), i.error("Canvas has errors. Please fix them before sharing.");
          return;
        case "canvas-missing":
          Dme(o, {
            outcome: "failed",
            reason: "canvas_missing"
          }), i.error("Canvas file not found.");
          return;
        case "content-too-large":
          Dme(o, {
            outcome: "failed",
            reason: "content_too_large"
          }), i.error("This canvas is too large to share. Try reducing data or simplifying the canvas.");
          return;
        default:
          return f;
      }
    } catch (g) {
      const f = g instanceof Error ? g.name : typeof g;
      r.error(`[ShareCanvasAction] Failed to share canvas (${f})`), Dme(o, {
        outcome: "failed",
        reason: "exception"
      }), i.error("Failed to share canvas. Try again later.");
      return;
    }
    if (Dme(o, {
      outcome: "succeeded"
    }), l) try {
      await a.writeText(p), i.info(k(4923, null));
    } catch (g) {
      const f = g instanceof Error ? g.name : typeof g;
      r.warn(`[ShareCanvasAction] Failed to copy share URL to clipboard (${f})`), i.info(k(4924, null));
    } else i.info(k(4925, null));
    return p;
  }
};
Rcr(), I(), gn(), Lr(), Ct(), t_(), we(), Mn(), Eit(), T9n(), m2e(), f2e();
var tfk = "canvas:",
  nfk = 3e3;
function ifk(e) {
  const t = new Zre();
  return t.update(e.toString()), `${tfk}${t.digest()}`;
}
function rfk(e) {
  const t = [],
    n = new Map();
  for (const i of e.entries) {
    const r = ifk(i.file.resource);
    t.push({
      referenceId: r,
      name: i.name,
      updatedAt: i.lastModifiedAt
    }), n.set(r, i);
  }
  return {
    snapshot: e,
    candidates: t,
    byReferenceId: n
  };
}
var K1a = class extends Ee {
  constructor(e) {
    super(), this.canvasService = e, this._listening = !1;
  }
  ensureIndexListening() {
    this._listening || (this._listening = !0, this._register(this.canvasService.onDidChangeCanvasIndex(() => {})));
  }
  async awaitSettledSnapshot(e) {
    this.ensureIndexListening();
    let t = this.canvasService.getCanvasIndexSnapshot();
    if (t.status !== "loading" || e.isCancellationRequested) return t;
    const n = new We();
    try {
      const i = It.toPromise(It.filter(this.canvasService.onDidChangeCanvasIndex, r => r.status !== "loading"), n);
      return t = this.canvasService.getCanvasIndexSnapshot(), t.status !== "loading" ? t : (await Pk(i, e, t)) ?? t;
    } finally {
      n.dispose();
    }
  }
  getReadyProjection(e) {
    if (this._readyProjection?.snapshot === e) return this._readyProjection;
    const t = rfk(e);
    return this._readyProjection = t, t;
  }
  async queryCanvases(e) {
    this.ensureIndexListening();
    let t = this.canvasService.getCanvasIndexSnapshot();
    switch (e.strategy) {
      case "fast":
        if (t.status === "loading") return [];
        break;
      case "full":
        t = await this.awaitSettledSnapshot(e.cancellationToken);
        break;
      default:
        return e.strategy;
    }
    if (e.cancellationToken.isCancellationRequested) return [];
    switch (t.status) {
      case "loading":
      case "unavailable":
        return [];
      case "ready":
        {
          const n = this.getReadyProjection(t),
            i = K9n(e.query),
            r = [];
          for (const s of n.candidates) if (VDh(i, s.name)) {
            if (r.length >= e.limit) break;
            r.push(s);
          }
          return r;
        }
      default:
        return t;
    }
  }
  async openCanvasReference(e) {
    const t = await this.awaitSettledSnapshot(ur.None);
    switch (t.status) {
      case "loading":
      case "unavailable":
        return {
          status: "unavailable"
        };
      case "ready":
        try {
          const i = this.getReadyProjection(t).byReferenceId.get(e);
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
        return t;
    }
  }
  async findCloudCanvas(e) {
    const t = Mcr(e);
    if (t === void 0) return;
    const n = new We(),
      i = n.add(new So());
    n.add(nl(() => i.cancel(), nfk));
    let r;
    try {
      r = await this.awaitSettledSnapshot(i.token);
    } finally {
      n.dispose();
    }
    if (r.status === "ready") {
      for (const [s, o] of this.getReadyProjection(r).byReferenceId) if (Mcr(o.file.path) === t) return {
        referenceId: s,
        name: o.name,
        updatedAt: o.lastModifiedAt
      };
    }
  }
};
K1a = re([C(0, yH)], K1a), un(A1t, K1a, 1), f2e(), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(orn, orn.ID, "Canvas"), [new uc(wpe)]), yn.as(Bh.EditorFactory).registerEditorSerializer(wpe.TypeID, rQh), Ye(efk), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.openCanvas",
      title: De(4920, "Open Canvas"),
      category: Kn.View,
      f1: !0
    });
  }
  async run(t) {
    if (t.get(nr).isGlass) {
      await t.get(Wn).executeCommand("glass.openCanvasTab");
      return;
    }
    await t.get(hn).openEditor(new wpe(), {
      pinned: !0,
      revealIfOpened: !0,
      revealIfVisible: !0
    }, f1);
  }
}), I(), wm(), pr(), W0(), Nc(), I(), we(), BA(), nt(), Vn(), us(), I(), Ve(), Ve(), Ve(), _0(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), I(), I(), yT(), I();
var Pme = {
    markdownFormatKind: null,
    regEx: /(?:)/,
    regExForAutoFormatting: /(?:)/,
    requiresParagraphStart: !1
  },
  Lme = {
    ...Pme,
    requiresParagraphStart: !0
  },
  $RC = {
    ...Lme,
    export: arn(1),
    markdownFormatKind: "paragraphH1",
    regEx: /^(?:# )/,
    regExForAutoFormatting: /^(?:# )/
  },
  HRC = {
    ...Lme,
    export: arn(2),
    markdownFormatKind: "paragraphH2",
    regEx: /^(?:## )/,
    regExForAutoFormatting: /^(?:## )/
  },
  WRC = {
    ...Lme,
    export: arn(3),
    markdownFormatKind: "paragraphH3",
    regEx: /^(?:### )/,
    regExForAutoFormatting: /^(?:### )/
  },
  GRC = {
    ...Lme,
    export: arn(4),
    markdownFormatKind: "paragraphH4",
    regEx: /^(?:#### )/,
    regExForAutoFormatting: /^(?:#### )/
  },
  jRC = {
    ...Lme,
    export: arn(5),
    markdownFormatKind: "paragraphH5",
    regEx: /^(?:##### )/,
    regExForAutoFormatting: /^(?:##### )/
  },
  VRC = {
    ...Lme,
    export: arn(6),
    markdownFormatKind: "paragraphH6",
    regEx: /^(?:###### )/,
    regExForAutoFormatting: /^(?:###### )/
  },
  qRC = {
    ...Lme,
    export: ofk,
    markdownFormatKind: "paragraphBlockQuote",
    regEx: /^(?:> )/,
    regExForAutoFormatting: /^(?:> )/
  },
  zRC = {
    ...Lme,
    export: Y1a,
    markdownFormatKind: "paragraphUnorderedList",
    regEx: /^(\s{0,10})(?:- )/,
    regExForAutoFormatting: /^(\s{0,10})(?:- )/
  },
  KRC = {
    ...Lme,
    export: Y1a,
    markdownFormatKind: "paragraphUnorderedList",
    regEx: /^(\s{0,10})(?:\* )/,
    regExForAutoFormatting: /^(\s{0,10})(?:\* )/
  },
  YRC = {
    ...Lme,
    export: afk,
    markdownFormatKind: "paragraphCodeBlock",
    regEx: /^(```)$/,
    regExForAutoFormatting: /^(```)([a-z]*)( )/
  },
  XRC = {
    ...Lme,
    export: Y1a,
    markdownFormatKind: "paragraphOrderedList",
    regEx: /^(\s{0,10})(\d+)\.\s/,
    regExForAutoFormatting: /^(\s{0,10})(\d+)\.\s/
  },
  ZRC = {
    ...Lme,
    markdownFormatKind: "horizontalRule",
    regEx: /^(?:\*\*\*)$/,
    regExForAutoFormatting: /^(?:\*\*\* )/
  },
  QRC = {
    ...Lme,
    markdownFormatKind: "horizontalRule",
    regEx: /^(?:---)$/,
    regExForAutoFormatting: /^(?:--- )/
  },
  JRC = {
    ...Pme,
    exportFormat: "code",
    exportTag: "`",
    markdownFormatKind: "code",
    regEx: /(`)(\s*)([^`]*)(\s*)(`)()/,
    regExForAutoFormatting: /(`)(\s*\b)([^`]*)(\b\s*)(`)(\s)$/
  },
  eMC = {
    ...Pme,
    exportFormat: "bold",
    exportTag: "**",
    markdownFormatKind: "bold",
    regEx: /(\*\*)(\s*)([^**]*)(\s*)(\*\*)()/,
    regExForAutoFormatting: /(\*\*)(\s*\b)([^**]*)(\b\s*)(\*\*)(\s)$/
  },
  tMC = {
    ...Pme,
    exportFormat: "italic",
    exportTag: "*",
    markdownFormatKind: "italic",
    regEx: /(\*)(\s*)([^*]*)(\s*)(\*)()/,
    regExForAutoFormatting: /(\*)(\s*\b)([^*]*)(\b\s*)(\*)(\s)$/
  },
  nMC = {
    ...Pme,
    exportFormat: "bold",
    exportTag: "_",
    markdownFormatKind: "bold",
    regEx: /(__)(\s*)([^__]*)(\s*)(__)()/,
    regExForAutoFormatting: /(__)(\s*)([^__]*)(\s*)(__)(\s)$/
  },
  iMC = {
    ...Pme,
    exportFormat: "italic",
    exportTag: "_",
    markdownFormatKind: "italic",
    regEx: /(_)()([^_]*)()(_)()/,
    regExForAutoFormatting: /(_)()([^_]*)()(_)(\s)$/
  },
  rMC = {
    ...Pme,
    exportFormat: "underline",
    exportTag: "<u>",
    exportTagClose: "</u>",
    markdownFormatKind: "underline",
    regEx: /(<u>)(\s*)([^<]*)(\s*)(<\/u>)()/,
    regExForAutoFormatting: /(<u>)(\s*\b)([^<]*)(\b\s*)(<\/u>)(\s)$/
  },
  sMC = {
    ...Pme,
    exportFormat: "strikethrough",
    exportTag: "~~",
    markdownFormatKind: "strikethrough",
    regEx: /(~~)(\s*)([^~~]*)(\s*)(~~)()/,
    regExForAutoFormatting: /(~~)(\s*\b)([^~~]*)(\b\s*)(~~)(\s)$/
  },
  oMC = {
    ...Pme,
    markdownFormatKind: "strikethrough_italic_bold",
    regEx: /(~~_\*\*)(\s*\b)([^~~_**][^**_~~]*)(\b\s*)(\*\*_~~)()/,
    regExForAutoFormatting: /(~~_\*\*)(\s*\b)([^~~_**][^**_~~]*)(\b\s*)(\*\*_~~)(\s)$/
  },
  aMC = {
    ...Pme,
    markdownFormatKind: "italic_bold",
    regEx: /(_\*\*)(\s*\b)([^_**][^**_]*)(\b\s*)(\*\*_)/,
    regExForAutoFormatting: /(_\*\*)(\s*\b)([^_**][^**_]*)(\b\s*)(\*\*_)(\s)$/
  },
  cMC = {
    ...Pme,
    markdownFormatKind: "strikethrough_italic",
    regEx: /(~~_)(\s*)([^~~_][^_~~]*)(\s*)(_~~)/,
    regExForAutoFormatting: /(~~_)(\s*)([^~~_][^_~~]*)(\s*)(_~~)(\s)$/
  },
  lMC = {
    ...Pme,
    markdownFormatKind: "strikethrough_bold",
    regEx: /(~~\*\*)(\s*\b)([^~~**][^**~~]*)(\b\s*)(\*\*~~)/,
    regExForAutoFormatting: /(~~\*\*)(\s*\b)([^~~**][^**~~]*)(\b\s*)(\*\*~~)(\s)$/
  },
  uMC = {
    ...Pme,
    markdownFormatKind: "link",
    regEx: /(\[)([^\]]*)(\]\()([^)]*)(\)*)()/,
    regExForAutoFormatting: /(\[)([^\]]*)(\]\()([^)]*)(\)*)(\s)$/
  };
function arn(e) {
  return (t, n) => null;
}
function Y1a(e, t) {
  return Bb(e) ? qDm(e, t, 0) : null;
}
var sfk = 4;
function qDm(e, t, n) {
  const i = [],
    r = e.getChildren();
  let s = 0;
  for (const o of r) if (kT(o)) {
    if (o.getChildrenSize() === 1) {
      const l = o.getFirstChild();
      if (Bb(l)) {
        i.push(qDm(l, t, n + 1));
        continue;
      }
    }
    const a = " ".repeat(n * sfk),
      c = e.getListType() === "bullet" ? "- " : `${e.getStart() + s}. `;
    i.push(a + c + t(o)), s++;
  }
  return i.join(`
`);
}
function ofk(e, t) {
  return null;
}
function afk(e) {
  return null;
}
function X1a(e, t) {
  const n = {};
  for (const i of e) {
    const r = t(i);
    n[r] ? n[r].push(i) : n[r] = [i];
  }
  return n;
}
function Z1a(e) {
  const t = X1a(e, n => n.type);
  return {
    element: t.element || [],
    textFormat: t["text-format"] || [],
    textMatch: t["text-match"] || []
  };
}
var OIr = /[!-/:-@[-`{-~\s]/;
function cfk(e) {
  const t = Z1a(e),
    n = t.textFormat.filter(i => i.format.length === 1);
  return i => {
    const r = [],
      s = (i || Qp()).getChildren();
    for (const o of s) {
      const a = lfk(o, t.element, n, t.textMatch);
      a != null && r.push(a);
    }
    return r.join(`

`);
  };
}
function lfk(e, t, n, i) {
  for (const r of t) {
    const s = r.export(e, o => FIr(o, n, i));
    if (s != null) return s;
  }
  return Yc(e) ? FIr(e, n, i) : Px(e) ? e.getTextContent() : null;
}
function FIr(e, t, n) {
  const i = [],
    r = e.getChildren();
  e: for (const s of r) {
    for (const o of n) {
      const a = o.export(s, c => FIr(c, t, n), (c, l) => zDm(c, l, t));
      if (a != null) {
        i.push(a);
        continue e;
      }
    }
    oB(s) ? i.push(`
`) : _l(s) ? i.push(zDm(s, s.getTextContent(), t)) : Yc(s) ? i.push(FIr(s, t, n)) : Px(s) && i.push(s.getTextContent());
  }
  return i.join("");
}
function zDm(e, t, n) {
  const i = t.trim();
  let r = i;
  const s = new Set();
  for (const o of n) {
    const a = o.format[0],
      c = o.tag;
    if (Q1a(e, a) && !s.has(a)) {
      s.add(a);
      const l = KDm(e, !0);
      Q1a(l, a) || (r = c + r);
      const u = KDm(e, !1);
      Q1a(u, a) || (r += c);
    }
  }
  return t.replace(i, () => r);
}
function KDm(e, t) {
  let n = t ? e.getPreviousSibling() : e.getNextSibling();
  if (!n) {
    const i = e.getParentOrThrow();
    i.isInline() && (n = t ? i.getPreviousSibling() : i.getNextSibling());
  }
  for (; n;) {
    if (Yc(n)) {
      if (!n.isInline()) break;
      const i = t ? n.getLastDescendant() : n.getFirstDescendant();
      if (_l(i)) return i;
      n = t ? n.getPreviousSibling() : n.getNextSibling();
    }
    if (_l(n)) return n;
    if (!Yc(n)) return null;
  }
  return null;
}
function Q1a(e, t) {
  return _l(e) && e.hasFormat(t);
}
I(), yT();
var YDm = !1,
  XDm = !1,
  ZDm = !1,
  ufk = /^\s{0,3}$/,
  QDm = /^```(\w{1,10})?\s?$/;
function dfk(e) {
  const t = Z1a(e),
    n = ffk(t.textFormat);
  return (i, r) => {
    const s = i.split(`
`),
      o = s.length,
      a = r || Qp();
    a.clear();
    for (let l = 0; l < o; l++) {
      const u = s[l],
        [h, p] = mfk(s, l, a);
      if (h != null) {
        l = p;
        continue;
      }
      pfk(u, a, t.element, n, t.textMatch);
    }
    const c = a.getChildren();
    for (const l of c) hfk(l) && a.getChildrenSize() > 1 && l.remove();
    dl() !== null && a.selectEnd();
  };
}
function hfk(e) {
  if (!Wet(e)) return !1;
  const t = e.getFirstChild();
  return t == null || e.getChildrenSize() === 1 && _l(t) && ufk.test(t.getTextContent());
}
function pfk(e, t, n, i, r) {
  const s = e.trim(),
    o = q_(s),
    a = Lx();
  a.append(o), t.append(a);
  for (const {
    regExp: c,
    replace: l
  } of n) {
    const u = e.match(c);
    if (u) {
      o.setTextContent(e.slice(u[0].length)), l(a, [o], u, !0);
      break;
    }
  }
  if (crn(o, i, r), a.isAttached() && s.length > 0) {
    const c = a.getPreviousSibling();
    if (Wet(c) || Bb(c)) {
      let l = c;
      if (Bb(c)) {
        const u = c.getLastDescendant();
        if (u == null) l = null;else {
          const h = JHe(u, kT);
          kT(h) ? l = h : l = null;
        }
      }
      l != null && l.getTextContentSize() > 0 && (l.splice(l.getChildrenSize(), 0, [hhe(), ...a.getChildren()]), a.remove());
    }
  }
}
function mfk(e, t, n) {
  if (e[t].match(QDm)) {
    let r = t;
    const s = e.length;
    for (; ++r < s;) {
      const o = e[r].match(QDm);
    }
  }
  return [null, t];
}
function crn(e, t, n) {
  const i = e.getTextContent();
  for (const l of n) {
    const u = i.match(l.importRegExp);
    if (u) {
      const h = u.index || 0,
        p = h + u[0].length,
        g = i.slice(0, h),
        f = i.slice(p),
        v = g.endsWith("`"),
        b = f.startsWith("`");
      let y = h,
        w = p,
        E = !1;
      v && b && (y = h - 1, w = p + 1, E = !0);
      let x, A, M;
      if (y === 0 ? [x, A] = e.splitText(w) : [M, x, A] = e.splitText(y, w), M && crn(M, t, n), A && crn(A, t, n), E) {
        const L = x.getTextContent().slice(1, -1);
        x.setTextContent(L);
        const O = L.match(l.importRegExp);
        if (O) {
          const F = x.getParent(),
            H = F ? x.getIndexWithinParent() : -1;
          if (l.replace(x, O), F && H >= 0) {
            const G = F.getChildren()[H];
            if (G && typeof G.getChildren == "function") {
              const j = G.getChildren();
              for (const q of j) _l(q) && q.toggleFormat("code");
            } else G && _l(G) && G.toggleFormat("code");
          }
        }
      } else l.replace(x, u);
      return;
    }
  }
  const r = gfk(i, t);
  if (!r) {
    JDm(e, n);
    return;
  }
  let s, o, a;
  if (r[0] === i) s = e;else {
    const l = r.index || 0,
      u = l + r[0].length;
    l === 0 ? [s, o] = e.splitText(u) : [a, s, o] = e.splitText(l, u);
  }
  s.setTextContent(r[2]);
  const c = t.transformersByTag[r[1]];
  if (c) for (const l of c.format) s.hasFormat(l) || s.toggleFormat(l);
  s.hasFormat("code") || crn(s, t, n), a && crn(a, t, n), o && crn(o, t, n);
}
function JDm(e, t) {
  let n = e;
  e: for (; n;) {
    for (const i of t) {
      const r = n.getTextContent().match(i.importRegExp);
      if (!r) continue;
      const s = r.index || 0,
        o = s + r[0].length;
      let a, c;
      s === 0 ? [a, n] = n.splitText(o) : [, a, c] = n.splitText(s, o), c && JDm(c, t), i.replace(a, r);
      continue e;
    }
    break;
  }
}
function gfk(e, t) {
  const n = e.match(t.openTagsRegExp);
  if (n == null) return null;
  for (const i of n) {
    const r = i.replace(/^\s/, ""),
      s = t.fullMatchRegExpByTag[r];
    if (s == null) continue;
    const o = e.match(s),
      a = t.transformersByTag[r];
    if (o != null && a != null) {
      if (a.intraword !== !1) return o;
      const {
          index: c = 0
        } = o,
        l = e[c - 1],
        u = e[c + o[0].length];
      if ((!l || OIr.test(l)) && (!u || OIr.test(u))) return o;
    }
  }
  return null;
}
function ffk(e) {
  const t = {},
    n = {},
    i = [],
    r = "(?<![\\\\])";
  for (const s of e) {
    const {
      tag: o
    } = s;
    t[o] = s;
    const a = o.replace(/(\*|\^|\+)/g, "\\$1");
    i.push(a), ZDm || XDm || YDm ? n[o] = new RegExp(`(${a})(?![${a}\\s])(.*?[^${a}\\s])${a}(?!${a})`) : n[o] = new RegExp(`(?<![\\\\${a}])(${a})((\\\\${a})?.*?[^${a}\\s](\\\\${a})?)((?<!\\\\)|(?<=\\\\\\\\))(${a})(?![\\\\${a}])`);
  }
  return {
    fullMatchRegExpByTag: n,
    openTagsRegExp: new RegExp((ZDm || XDm || YDm ? "" : `${r}`) + "(" + i.join("|") + ")", "g"),
    transformersByTag: t
  };
}
I(), yT();
function vfk(e, t, n, i) {
  const r = e.getParent();
  if (!fte(r) || e.getFirstChild() !== t) return !1;
  const s = t.getTextContent();
  if (s[n - 1] !== " ") return !1;
  for (const {
    regExp: o,
    replace: a
  } of i) {
    const c = s.match(o);
    if (c && c[0].length === n) {
      const l = t.getNextSiblings(),
        [u, h] = t.splitText(n);
      u.remove();
      const p = h ? [h, ...l] : l;
      return a(e, p, c, !1), !0;
    }
  }
  return !1;
}
function _fk(e, t, n) {
  let i = e.getTextContent();
  const r = i[t - 1],
    s = n[r];
  if (s == null) return !1;
  t < i.length && (i = i.slice(0, t));
  for (const o of s) {
    const a = i.match(o.regExp);
    if (a === null) continue;
    const c = a.index || 0,
      l = c + a[0].length;
    let u;
    return c === 0 ? [u] = e.splitText(l) : [, u] = e.splitText(c, l), u.selectNext(0, 0), o.replace(u, a), !0;
  }
  return !1;
}
function bfk(e, t, n) {
  const i = e.getTextContent(),
    r = t - 1,
    s = i[r],
    o = n[s];
  if (!o) return !1;
  for (const a of o) {
    const {
        tag: c
      } = a,
      l = c.length,
      u = r - l + 1;
    if (l > 1 && !tPm(i, u, c, 0, l) || i[u - 1] === " ") continue;
    const h = i[r + 1];
    if (a.intraword === !1 && h && !OIr.test(h)) continue;
    const p = e;
    let g = p,
      f = ePm(i, u, c),
      v = g;
    for (; f < 0 && (v = v.getPreviousSibling()) && !oB(v);) if (_l(v)) {
      const L = v.getTextContent();
      g = v, f = ePm(L, L.length, c);
    }
    if (f < 0 || g === p && f + l === u) continue;
    const b = g.getTextContent();
    if (f > 0 && b[f - 1] === s) continue;
    const y = b[f - 1];
    if (a.intraword === !1 && y && !OIr.test(y)) continue;
    const w = p.getTextContent(),
      E = w.slice(0, u) + w.slice(r + 1);
    p.setTextContent(E);
    const x = g === p ? E : b;
    g.setTextContent(x.slice(0, f) + x.slice(f + l));
    const A = dl(),
      M = aZs();
    yoe(M);
    const D = r - l * (g === p ? 2 : 1) + 1;
    M.anchor.set(g.__key, f, "text"), M.focus.set(p.__key, D, "text");
    for (const L of a.format) M.hasFormat(L) || M.formatText(L);
    M.anchor.set(M.focus.key, M.focus.offset, M.focus.type);
    for (const L of a.format) M.hasFormat(L) && M.toggleFormat(L);
    return kc(A) && (M.format = A.format), !0;
  }
  return !1;
}
function ePm(e, t, n) {
  const i = n.length;
  for (let r = t; r >= i; r--) {
    const s = r - i;
    if (tPm(e, s, n, 0, i) && e[s + i] !== " ") return s;
  }
  return -1;
}
function tPm(e, t, n, i, r) {
  for (let s = 0; s < r; s++) if (e[t + s] !== n[i + s]) return !1;
  return !0;
}
function yfk(e, t) {
  const n = Z1a(t),
    i = X1a(n.textFormat, ({
      tag: o
    }) => o[o.length - 1]),
    r = X1a(n.textMatch, ({
      trigger: o
    }) => o),
    s = (o, a, c) => {
      vfk(o, a, c, n.element) || _fk(a, c, r) || bfk(a, c, i);
    };
  return e.registerUpdateListener(({
    tags: o,
    dirtyLeaves: a,
    editorState: c,
    prevEditorState: l
  }) => {
    if (o.has("collaboration") || o.has("historic") || e.isComposing()) return;
    const u = c.read(dl),
      h = l.read(dl);
    if (!kc(h) || !kc(u) || !u.isCollapsed()) return;
    const p = u.anchor.key,
      g = u.anchor.offset,
      f = c._nodeMap.get(p);
    !_l(f) || !a.has(p) || g !== 1 && g > h.anchor.offset + 1 || e.update(() => {
      if (f.hasFormat("code")) return;
      const v = f.getParent();
      v !== null && s(v, f, u.anchor.offset);
    });
  });
}
I();
var nPm = 4,
  J1a = e => (t, n, i) => {
    const r = t.getPreviousSibling(),
      s = t.getNextSibling(),
      o = rSe(e === "check" ? i[3] === "x" : void 0);
    if (Bb(s) && s.getListType() === e) {
      const c = s.getFirstChild();
      c !== null ? c.insertBefore(o) : s.append(o), t.remove();
    } else if (Bb(r) && r.getListType() === e) r.append(o), t.remove();else {
      const c = Tne(e, e === "number" ? Number(i[2]) : void 0);
      c.append(o), t.replace(c);
    }
    o.append(...n), o.select(0, 0);
    const a = Math.floor(i[1].length / nPm);
    a && o.setIndent(a);
  },
  BIr = (e, t, n) => {
    const i = [],
      r = e.getChildren();
    let s = 0;
    for (const o of r) if (kT(o)) {
      if (o.getChildrenSize() === 1) {
        const u = o.getFirstChild();
        if (Bb(u)) {
          i.push(BIr(u, t, n + 1));
          continue;
        }
      }
      const a = " ".repeat(n * nPm),
        c = e.getListType(),
        l = c === "number" ? `${e.getStart() + s}. ` : c === "check" ? `- [${o.getChecked() ? "x" : " "}] ` : "- ";
      i.push(a + l + t(o)), s++;
    }
    return i.join(`
`);
  },
  eTa = {
    dependencies: [jIt, oot],
    export: (e, t) => Bb(e) ? BIr(e, t, 0) : null,
    regExp: /^(\s*)[-*+]\s/,
    replace: J1a("bullet"),
    type: "element"
  },
  iPm = {
    dependencies: [jIt, oot],
    export: (e, t) => Bb(e) ? BIr(e, t, 0) : null,
    regExp: /^(\s*)(?:-\s)?\s?(\[(\s|x)?\])\s/i,
    replace: J1a("check"),
    type: "element"
  },
  tTa = {
    dependencies: [jIt, oot],
    export: (e, t) => Bb(e) ? BIr(e, t, 0) : null,
    regExp: /^(\s*)(\d{1,})\.\s/,
    replace: J1a("number"),
    type: "element"
  },
  nTa = {
    format: ["code"],
    tag: "`",
    type: "text-format"
  },
  Sfk = {
    format: ["highlight"],
    tag: "==",
    type: "text-format"
  },
  iTa = {
    format: ["bold", "italic"],
    tag: "***",
    type: "text-format"
  },
  rTa = {
    format: ["bold", "italic"],
    intraword: !1,
    tag: "___",
    type: "text-format"
  },
  sTa = {
    format: ["bold"],
    tag: "**",
    type: "text-format"
  },
  oTa = {
    format: ["bold"],
    intraword: !1,
    tag: "__",
    type: "text-format"
  },
  aTa = {
    format: ["strikethrough"],
    tag: "~~",
    type: "text-format"
  },
  cTa = {
    format: ["italic"],
    tag: "*",
    type: "text-format"
  },
  lTa = {
    format: ["italic"],
    intraword: !1,
    tag: "_",
    type: "text-format"
  },
  kfk = [eTa, tTa],
  wfk = [nTa, iTa, rTa, sTa, oTa, Sfk, cTa, lTa, aTa],
  Cfk = [],
  uTa = [...kfk, ...wfk, ...Cfk];
function rPm(e, t = uTa, n) {
  return dfk(t)(e, n);
}
function Tfk(e = uTa, t) {
  return cfk(e)(t);
}
I(), yT(), I();