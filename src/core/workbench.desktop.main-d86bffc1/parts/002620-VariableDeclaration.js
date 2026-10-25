var dce = class extends T2e {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(dce.ID, e, dce.VIEW_STATE_PREFERENCE_KEY, i, n, h, t, l, u), this.contextKeyService = r, this.planEditorModeService = s, this.composerDataService = o, this.composerPlanService = a, this.fileService = c, this.planChangeListener = this._register(new on()), this.fileWatcher = this._register(new on()), this.globalMarkdownPlanEditorActiveContextKey = Pat.bindTo(this.contextKeyService);
  }
  get scopedContextKeyService() {
    return this._scopedContextKeyService;
  }
  computeEditorViewState(e) {
    if (!this.markdownPlanRendering) return;
    const t = this.markdownPlanRendering.getViewState?.();
    if (t) return t;
  }
  tracksEditorViewState(e) {
    return e instanceof _9;
  }
  tracksDisposedEditorViewState() {
    return !0;
  }
  toEditorViewStateResource(e) {
    return e.resource;
  }
  createEditor(e) {
    this._scopedContextKeyService = this.contextKeyService.createScoped(e), this.markdownPlanEditorActiveContextKey = Pat.bindTo(this._scopedContextKeyService);
  }
  async setInput(e, t, n, i) {
    if (this.planEditorModeService.getMode(e.resource) === Cpe.RAW) {
      const c = t?.override;
      if (c === _9.EditorID || c === dce.ID) this.planEditorModeService.setMode(e.resource, Cpe.RICH);else {
        await this.editorService.openEditor({
          resource: e.resource,
          options: {
            ...t,
            override: yS.id
          }
        });
        return;
      }
    }
    if (!(await this.fileService.exists(e.resource))) {
      console.log("[MarkdownPlanEditor] File does not exist, attempting redirect resolution for:", e.resource.toString());
      try {
        const c = await this.composerPlanService.resolveCurrentUri(e.resource);
        if (c.toString() !== e.resource.toString()) {
          console.log("[MarkdownPlanEditor] Redirecting to resolved URI:", c.toString());
          const l = this.editorService.findEditors(c);
          if (l.length > 0) {
            console.log("[MarkdownPlanEditor] Resolved URI already open, focusing existing editor");
            const h = l[0];
            await this.group.closeEditor(e), await this.editorService.openEditor(h.editor, {
              preserveFocus: t?.preserveFocus
            }, h.groupId);
            return;
          }
          const u = this.instantiationService.createInstance(_9, c);
          await this.group.replaceEditors([{
            editor: e,
            replacement: u,
            options: {
              ...t,
              preserveFocus: t?.preserveFocus
            }
          }]);
          return;
        }
      } catch (c) {
        console.warn("[MarkdownPlanEditor] Failed to resolve redirect:", c);
      }
    }
    const o = this.loadEditorViewState(e, n);
    await super.setInput(e, t, n, i), this.markdownPlanRendering && this.markdownPlanRendering.dispose();
    const a = this.getContainer();
    a && (a.tabIndex = 0, a.setAttribute("role", "document"), a.style.outline = "none", this.markdownPlanRendering = lES(a, this.instantiationService, e, this), this.setupPlanChangeListener(e), this.setupFileWatcher(e.resource), this.setupFindWidget(a), this.markdownPlanEditorActiveContextKey?.set(!0), this.globalMarkdownPlanEditorActiveContextKey?.set(!0), o && this.markdownPlanRendering.setViewState && this.markdownPlanRendering.setViewState(o));
  }
  clearInput() {
    super.clearInput(), this.markdownPlanRendering?.dispose(), this.markdownPlanRendering = void 0, this.cleanupPlanChangeListener(), this.cleanupFileWatcher(), this.cleanupFindWidget(), this.markdownPlanEditorActiveContextKey?.set(!1), this.globalMarkdownPlanEditorActiveContextKey?.set(!1);
  }
  setupFileWatcher(e) {
    this.cleanupFileWatcher(), this.fileWatcher.value = this.fileService.onDidFilesChange(async t => {
      t.contains(e) && this.markdownPlanRendering?.reload && (await this.markdownPlanRendering.reload());
    });
  }
  cleanupFileWatcher() {
    this.fileWatcher.clear();
  }
  layout(e) {
    this.findController?.layout(e.width);
  }
  focus() {
    super.focus();
    const e = this.getContainer();
    e && e.focus();
  }
  setEditorVisible(e) {
    super.setEditorVisible(e), this.markdownPlanEditorActiveContextKey?.set(e), this.globalMarkdownPlanEditorActiveContextKey?.set(e);
  }
  setupPlanChangeListener(e) {
    if (e.resource.scheme !== ft.cursorPlan) return;
    const t = this.composerPlanService.onDidPlanUpdate(async n => {
      n.uri.toString() === e.resource.toString() && (await e.save(this.group.id));
    });
    this.planChangeListener.value = t;
  }
  cleanupPlanChangeListener() {
    this.planChangeListener.clear();
  }
  setupFindWidget(e) {
    this.findController?.dispose(), this.findController = this.instantiationService.createInstance(Kda, {
      getContainer: () => this.getContainer()
    }), this.findController.mount(e);
  }
  cleanupFindWidget() {
    this.findController?.dispose(), this.findController = void 0;
  }
  revealFindWidget() {
    this.findController?.reveal();
  }
  getFindWidget() {
    return this.findController?.getWidget();
  }
  dispose() {
    this.markdownPlanRendering?.dispose(), this.markdownPlanRendering = void 0, this.cleanupPlanChangeListener(), this.cleanupFileWatcher(), this.cleanupFindWidget(), this.markdownPlanEditorActiveContextKey?.set(!1), this.globalMarkdownPlanEditorActiveContextKey?.set(!1), super.dispose();
  }
};
dce.ID = "markdownPlanEditor", dce.VIEW_STATE_PREFERENCE_KEY = "markdownPlanEditorViewState", dce = re([C(1, Gr), C(2, _n), C(3, wt), C(4, Tn), C(5, jUn), C(6, Qs), C(7, gz), C(8, Mi), C(9, hn), C(10, ys), C(11, Fv)], dce), GUn(), VUn(), ut(), Jt(), Id();
var Pat = new Mt("markdownPlanEditorActive", !1),
  gES = "planEditor.toggleMode",
  Yda = "planEditor.acceptPlan",
  fES = "planEditor.actions.find",
  vES = "planEditor.findNext",
  _ES = "planEditor.findPrevious",
  bES = "planEditor.closeFindWidget",
  yES = he.and(he.or(he.has(Pat.key), he.and(Ru.LangId.isEqualTo("markdown"), he.regex(Ru.Path.key, /\.plan\.md$/i))));
function SES() {
  Ye(class extends vt {
    constructor() {
      super({
        id: gES,
        title: De(5348, "Toggle Editor Mode"),
        category: De(5349, "Markdown Plan Editor"),
        precondition: yES,
        keybinding: {
          weight: 600,
          primary: Me.CtrlCmd | Me.Shift | ve.KeyV
        },
        f1: !0
      });
    }
    async run(t) {
      const n = t.get(hn),
        i = t.get(jUn),
        r = n.activeEditor?.resource;
      if (!r) return;
      const o = i.getMode(r) === Cpe.RICH ? Cpe.RAW : Cpe.RICH;
      await i.switchEditorMode(r, o);
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: Yda,
        title: De(5350, "Build Plan"),
        category: De(5351, "Markdown Plan Editor"),
        precondition: he.has(Pat.key),
        keybinding: {
          weight: 600,
          primary: Me.CtrlCmd | ve.Enter
        },
        f1: !0
      });
    }
    async run(t) {
      if (ua().document.activeElement?.classList.contains("plan-todo-edit-textarea")) return;
      const s = t.get(hn).activeEditorPane;
      if (s instanceof dce && s.input instanceof _9) {
        const a = s.getContainer();
        if (a) {
          const c = new CustomEvent("acceptPlan");
          a.dispatchEvent(c);
        }
      }
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: fES,
        title: De(5352, "Find"),
        category: De(5353, "Markdown Plan Editor"),
        precondition: he.has(Pat.key),
        keybinding: {
          weight: 600,
          primary: Me.CtrlCmd | ve.KeyF
        },
        f1: !0
      });
    }
    async run(t) {
      const i = t.get(hn).activeEditorPane;
      i instanceof dce && i.revealFindWidget();
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: vES,
        title: De(5354, "Find Next"),
        category: De(5355, "Markdown Plan Editor"),
        precondition: he.has(Pat.key),
        keybinding: {
          weight: 600,
          primary: ve.F3,
          secondary: [Me.CtrlCmd | ve.KeyG]
        },
        f1: !0
      });
    }
    async run(t) {
      const i = t.get(hn).activeEditorPane;
      if (i instanceof dce) {
        const r = i.getFindWidget();
        r && r.find(!1);
      }
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: _ES,
        title: De(5356, "Find Previous"),
        category: De(5357, "Markdown Plan Editor"),
        precondition: he.has(Pat.key),
        keybinding: {
          weight: 600,
          primary: Me.Shift | ve.F3,
          secondary: [Me.CtrlCmd | Me.Shift | ve.KeyG]
        },
        f1: !0
      });
    }
    async run(t) {
      const i = t.get(hn).activeEditorPane;
      if (i instanceof dce) {
        const r = i.getFindWidget();
        r && r.find(!0);
      }
    }
  }), Ye(class extends vt {
    constructor() {
      super({
        id: bES,
        title: De(5358, "Close Find Widget"),
        category: De(5359, "Markdown Plan Editor"),
        precondition: he.has(Pat.key),
        keybinding: {
          weight: 600,
          primary: ve.Escape
        },
        f1: !1
      });
    }
    async run(t) {
      const i = t.get(hn).activeEditorPane;
      if (i instanceof dce) {
        const r = i.getFindWidget();
        r && r.isVisible() && r.hide();
      }
    }
  });
}
rl(), sae(), ZG(), I();
function hhm(e) {
  return e.path.match(/\/([^/]+)\.plan\.md$/)?.[1];
}
function Xda({
  trackedUri: e,
  trackedPlanId: t,
  changedUri: n,
  changedPlanId: i
}) {
  const r = t ?? hhm(e),
    s = i ?? hhm(n);
  return r && s ? r === s : n.fsPath === e.fsPath;
}
wF(), I(), Md(), SVh(), Jhe();
var kES = "Build";
function phm(e) {
  const t = e?.data;
  return t?.isProject === !0 && H5n(t.subagentInfo?.parentComposerId) ? "agent" : "multitask";
}
function mhm(e) {
  return phm(e) === "multitask";
}
async function ghm({
  composerDataHandle: e,
  submitChatMaybeAbortCurrent: t,
  submitEventCtx: n
}) {
  const i = phm(e),
    r = e.data.unifiedMode,
    s = r !== i;
  s && e.setData("unifiedMode", i);
  try {
    await t(e.data.composerId, kES, {
      ignoreQueuing: !0,
      isPlanExecution: !0,
      simulatedMsgReason: Jp.BUILD_IN_PARALLEL,
      submitEventCtx: n
    });
  } catch (o) {
    throw s && e.setData("unifiedMode", r), o;
  }
}
import { jsx as fhm } from "./react-runtime/react/esm-jsx-runtime-production.js";
function wES(e, t, n, i) {
  const r = t.getComposerBubble(n, i)?.toolFormerData,
    s = r?.tool === ct.CREATE_PLAN ? r.params?.plan : void 0;
  return s ? e.getPlanTitle(s) : "Plan";
}
function vhm(e, t, n, i) {
  const r = e.getComposerBubble(t, n)?.toolFormerData;
  if (r?.tool !== ct.CREATE_PLAN) return;
  const s = r,
    o = s.toolCall?.tool,
    a = i === "glass" && o?.case === "createPlanToolCall" ? o.value.result?.planUri : void 0;
  return s.additionalData?.planUri || a || void 0;
}
function CES({
  bubbleId: e,
  composerDataHandle: t,
  detail: n,
  instantiationService: i,
  vm: r
}) {
  const s = Udm(() => i.invokeFunction(B => ({
      commandService: B.get(Wn),
      composerChatService: B.get($R),
      composerDataService: B.get(Qs),
      composerPlanService: B.get(gz),
      experimentService: B.get(zr),
      keybindingService: B.get(Yr)
    })), [i]),
    o = vhm(s.composerDataService, t, e, n),
    a = Udm(() => o ? gZ(o) : void 0, [o]),
    [c, l] = $dm();
  Bdm(() => {
    const B = a;
    if (!B || !o) return;
    let G = !1;
    return s.composerPlanService.resolveCurrentUri(B).then(j => {
      G || l({
        source: o,
        uri: j
      });
    }).catch(() => {}), () => {
      G = !0;
    };
  }, [s.composerPlanService, a, o]);
  const u = c && c.source === o ? c.uri : a,
    [h, p] = $dm(),
    g = u && h && xc(h.uri, u) ? h : void 0,
    f = g?.data ?? null,
    v = g?.buildStatus ?? NF.NONE;
  Bdm(() => {
    if (!u) return;
    let B = !1;
    const G = async () => {
      try {
        const [q, z] = await Promise.all([s.composerPlanService.getPlanByUri(u), s.composerPlanService.getPlanBuildStatus(u)]);
        B || p({
          uri: u,
          data: q,
          buildStatus: z
        });
      } catch {
        B || p({
          uri: u,
          data: null,
          buildStatus: NF.NONE
        });
      }
    };
    G();
    const j = s.composerPlanService.onDidPlanUpdate(({
      planId: q,
      uri: z
    }) => {
      Xda({
        trackedUri: u,
        changedUri: z,
        changedPlanId: q
      }) && G();
    });
    return () => {
      B = !0, j.dispose();
    };
  }, [u, s.composerPlanService]);
  const b = FH(t, B => B.data.createdFromBackgroundAgent?.bcId),
    y = n === "ide" && !b,
    w = mhm(t),
    E = f?.name?.trim() || r.name?.trim() || wES(s.composerPlanService, s.composerDataService, t, e),
    x = f?.overview?.trim() || r.overview?.trim(),
    A = n === "ide" && u !== void 0 && v !== NF.COMPLETE,
    M = oGe(B => {
      const G = s.keybindingService.onDidUpdateKeybindings(B);
      return () => G.dispose();
    }, () => s.keybindingService.lookupDefaultKeybindings(Yda).at(0)?.getLabel() ?? void 0, [s.keybindingService]),
    D = () => {
      const B = vhm(s.composerDataService, t, e, "glass"),
        G = s.composerPlanService.getMostRecentPlanBubbleId(t) === e;
      !B && !G || s.commandService.executeCommand(FNh, {
        agentId: t.data.composerId,
        planUri: B ? gZ(B).toString() : void 0
      });
    },
    L = u ? () => void s.composerPlanService.openPlanInEditor(u, {
      composerId: t.data.composerId,
      stealFocus: !0
    }) : void 0,
    O = B => {
      if (!u) return;
      const G = t.data.createdFromBackgroundAgent?.bcId ? "background" : B;
      s.composerPlanService.acceptPlan(t, u, e, "manual", {
        unifiedMode: G
      });
    },
    F = () => {
      ghm({
        composerDataHandle: t,
        submitChatMaybeAbortCurrent: (B, G, j) => s.composerChatService.submitChatMaybeAbortCurrent(B, G, j),
        submitEventCtx: {
          entry: "click",
          source: "unknown"
        }
      }).then(async () => {
        u && (await s.composerPlanService.acceptPlan(t, u, e, "manual", {
          unifiedMode: "multitask"
        }));
      });
    },
    H = v === NF.ACTIVE;
  return fhm(Mou, {
    buildControls: A ? fhm(DTS, {
      buildStatus: H ? "active" : "none",
      disabled: H,
      kbs: M,
      menuPlacement: "top-end",
      onBuild: O,
      onBuildParallel: y ? F : void 0,
      showParallelBuild: y,
      parallelBuildUsesMultitask: w
    }) : void 0,
    detail: n,
    onOpen: n === "glass" ? D : L,
    overview: x,
    title: E
  });
}
I(), mi(), uu(), we(), jc(), Xn(), lo(), Xa(), Na(), us();
import { useEffect as _hm, useMemo as bhm, useRef as TES, useState as ECr } from "./react-runtime/react/esm-index-production.js";
NA(), Tp(), sae(), rl(), JKt(), EC(), I(), Jt(), JZ(), we(), Qt(), eo(), yC(), j9n(), CC(), YKt();
var EES = "2026-01-26",
  IES = "ui/notifications/host-context-changed",
  yhm = "mcp-attachment",
  xES = 1 * 1024 * 1024,
  AES = 4 * 1024 * 1024,
  Shm = 800,
  RES = 0,
  khm = new Map(),
  MES = e => e !== null && typeof e == "object" && !Array.isArray(e);
function DES(e) {
  const t = e.length;
  try {
    const n = JSON.parse(e);
    if (MES(n)) return {
      value: n,
      estimatedByteLength: t
    };
  } catch {}
  return {
    value: {
      content: [{
        type: "text",
        text: e
      }]
    },
    estimatedByteLength: t
  };
}
function PES(e) {
  const t = e?.meta?.ui?.resourceUri ?? e?.meta?.["ui/resourceUri"];
  return typeof t == "string" && t.startsWith("ui://") ? t : void 0;
}
function LES(e, t, n) {
  if (t.includes(e)) return e;
  const i = n.find(o => o.name === e || o.identifier === e);
  if (i) return i.identifier;
  const r = O1t(e);
  return n.find(o => o.identifier === r || O1t(o.name) === r)?.identifier ?? e;
}