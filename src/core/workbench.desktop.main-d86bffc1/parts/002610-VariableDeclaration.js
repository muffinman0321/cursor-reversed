var kum = (e, t, n, i, r) => IS(() => {
  const s = xr(),
    [o, a] = $t(void 0);
  il(async () => {
    if (r?.gitMode) {
      a(r.gitMode === "diffWithMain" ? Fg.DiffWithMain : Fg.All);
      return;
    }
    if (r?.fromBugbot) {
      a(Fg.DiffWithMain);
      return;
    }
    if (r?.fromBackgroundAgent) {
      a(Fg.All);
      return;
    }
    if (n) {
      const u = await s.reviewChangesService.getInitialMode(n);
      a(u);
    } else a(Fg.All);
  });
  const [c, l] = $t(!1);
  return il(() => {
    if (s.composerEventService.isComposerServiceInitialized()) l(!0);else {
      const h = s.composerEventService.onDidComposerServiceFinishInitializing(() => {
        l(!0), h.dispose();
      });
    }
  }), _e(Dt, {
    get when() {
      return Wr(() => !!c())() && o() !== void 0;
    },
    get fallback() {
      return _e(bra, {
        textOverride: "Loading changes..."
      });
    },
    get children() {
      return _e(xkS, {
        composerId: n,
        parentComposerId: i,
        get initialMode() {
          return o();
        },
        get fromBugbot() {
          return r?.fromBugbot;
        },
        get scrollToFile() {
          return r?.scrollToFile;
        },
        get scrollToLine() {
          return r?.scrollToLine;
        },
        get scrollToReviewFile() {
          return r?.scrollToReviewFile;
        },
        get fromBackgroundAgent() {
          return r?.fromBackgroundAgent;
        },
        get gitMode() {
          return r?.gitMode;
        },
        get gitModeLabel() {
          return r?.gitModeLabel;
        }
      });
    }
  });
}, e, t);
I();
function fCr(e, t) {
  return e?.fromBugbot === !0 != (t?.fromBugbot === !0) ? !1 : !!e?.gitMode == !!t?.gitMode;
}
p$e();
var AkS = "workbench.editor.reviewchanges",
  pda = class {
    constructor(e) {
      this.instantiationService = e;
    }
    canSerialize(e) {
      return e instanceof z4;
    }
    serialize(e) {
      if (e instanceof z4) return JSON.stringify({
        composerIdOverride: e.composerIdOverride,
        parentComposerId: e.parentComposerId,
        options: e.options
      });
    }
    deserialize(e, t) {
      const {
        composerIdOverride: n,
        parentComposerId: i,
        options: r
      } = JSON.parse(t);
      return e.createInstance(z4, n, i, r);
    }
  };
pda = re([C(0, wt)], pda);
var z4 = class extends p0 {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.composerDataService = i, this.reactiveStorageService = r, this.reviewChangesService = s, this.aiSettingsService = o, this.logService = a, this.nameListener = this._register(new on()), this.updateListener = this._register(new on()), this.options = n ? {
      ...n
    } : void 0, this.composerIdOverride = e, this.parentComposerId = t, this.composerId = e ?? i.selectedComposerId, this.setupNameListener(), this.setupUpdateListener();
  }
  get typeId() {
    return z4.ID;
  }
  get resource() {
    const e = this.options?.fromBugbot ? "agent-review" : this.options?.gitMode ? "git-changes" : "review-changes";
    return Ae.from({
      scheme: ft.reviewChanges,
      path: e
    });
  }
  get capabilities() {
    return this.options?.gitMode ? 2 : 10;
  }
  matches(e) {
    return super.matches(e) ? !0 : e instanceof z4 ? this.options?.gitMode || e.options?.gitMode ? this.options?.gitMode === e.options?.gitMode && this.options?.gitModeLabel === e.options?.gitModeLabel : fCr(this.options, e.options) : !(e instanceof p0) && "resource" in e && e.resource ? e.resource.scheme === ft.reviewChanges && e.resource.path === this.resource.path : !1;
  }
  _getFullName() {
    if (this.options?.fromBugbot) return "Agent Review";
    if (this.options?.gitMode) return this.options.gitModeLabel || "Git Changes";
    const e = this.composerId ?? this.composerDataService.selectedComposerId,
      t = this.composerDataService.getComposerTitle(e),
      i = this.composerDataService.allComposersData.allComposers.find(o => o.composerId === e)?.subtitle,
      r = this.composerDataService.getComposerDataIfLoaded(e);
    let s;
    if (r) {
      const o = r.gitWorktree !== void 0,
        a = r.isBestOfNParent === !0 || r.isBestOfNSubcomposer === !0;
      if (o || a) {
        const c = r.modelConfig?.modelName;
        typeof c == "string" && c.trim() !== "" && (s = this._toDisplayedModelName(c.trim()));
      }
    }
    return s ? `${s}${t ? `: ${t}` : ""}` : `Review${t ? `: ${t}` : ""}`;
  }
  getName() {
    const e = this._getFullName();
    return e.length <= 50 ? e : e.substring(0, 47) + "...";
  }
  getTitle(e) {
    const t = this._getFullName();
    return e === 2 || t.length <= 50 ? t : t.substring(0, 47) + "...";
  }
  _toDisplayedModelName(e) {
    if (e.includes(",")) {
      const t = e.split(",").map(i => i.trim()).filter(i => i.length > 0);
      return Array.from(new Set(t)).map(i => {
        const r = t.filter(o => o === i).length,
          s = this._toDisplayedModelNameSingle(i);
        return r > 1 ? `${r}\xD7${s}` : s;
      }).join(", ");
    }
    return this._toDisplayedModelNameSingle(e);
  }
  _toDisplayedModelNameSingle(e) {
    if (e === "default") return "Auto";
    let t = e;
    try {
      const i = this.aiSettingsService.getAvailableModelsWithStatus().find(r => r.name === e);
      i && i.clientDisplayName && (t = i.clientDisplayName);
    } catch {}
    return t.includes("-thinking") && (t = t.replace("-thinking", "")), t.includes("(MAX)") && (t = t.replace("(MAX)", "")), t.trim();
  }
  getIcon() {
    return R3p;
  }
  toJSON() {
    return {
      composerIdOverride: this.composerIdOverride,
      parentComposerId: this.parentComposerId,
      options: this.options
    };
  }
  toUntyped() {
    return {
      resource: this.resource,
      options: {
        override: z4.ID,
        pinned: !0
      }
    };
  }
  copy() {
    return new z4(this.composerIdOverride, this.parentComposerId, this.options, this.composerDataService, this.reactiveStorageService, this.reviewChangesService, this.aiSettingsService, this.logService);
  }
  dispose() {
    vj(this.logService, "ReviewChangesEditorInput.dispose", {
      fromBugbot: this.options?.fromBugbot === !0,
      gitMode: this.options?.gitMode,
      composerId: this.composerId,
      name: this.getName()
    }), super.dispose();
  }
  setupNameListener() {
    this.nameListener.value = this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => {
        const e = this.composerId ?? this.composerDataService.selectedComposerId,
          t = this.composerDataService.getComposerDataIfLoaded(e),
          n = E4n(this.composerDataService, e),
          i = t?.modelConfig?.modelName,
          r = t?.gitWorktree !== void 0,
          s = t?.isBestOfNParent === !0 || t?.isBestOfNSubcomposer === !0,
          o = t?.subtitle ?? n?.subtitle,
          a = {
            activeComposerId: e,
            name: t?.name ?? n?.name,
            modelName: i,
            isWorktree: r,
            isBestOfN: s,
            subtitle: o
          };
        return {
          value: a,
          serialized: JSON.stringify(a)
        };
      }],
      onChange: async ({
        deps: [e],
        prevDeps: [t] = [void 0]
      }) => {
        e.serialized !== t?.serialized && this._onDidChangeLabel.fire();
      }
    });
  }
  setupUpdateListener() {
    this.updateListener.value = this.reviewChangesService.onDidRequestUpdate(e => {
      if (!fCr(this.options, e.options)) {
        vj(this.logService, "ReviewChangesEditorInput.ignoreCrossKindUpdate", {
          inputFromBugbot: this.options?.fromBugbot === !0,
          eventFromBugbot: e.options?.fromBugbot === !0,
          inputGitMode: this.options?.gitMode
        });
        return;
      }
      const t = this.composerId !== e.composerId,
        n = this.parentComposerId !== e.parentComposerId,
        i = JSON.stringify(this.options) !== JSON.stringify(e.options),
        r = this.options?.fromBugbot === !0,
        s = e.options?.fromBugbot === !0;
      (r !== s || r && i) && vj(this.logService, "ReviewChangesEditorInput.fromBugbotUpdate", {
        prevFromBugbot: r,
        nextFromBugbot: s,
        composerIdChanged: t,
        optionsChanged: i,
        prevComposerId: this.composerId,
        nextComposerId: e.composerId,
        prevGitMode: this.options?.gitMode
      }), (t || n || i) && (this.composerId = e.composerId, this.composerIdOverride = e.composerId, this.parentComposerId = e.parentComposerId, this.options = e.options, this._onDidChangeLabel.fire());
    });
  }
};
z4.ID = "workbench.editor.reviewchanges.input", z4 = re([C(3, Qs), C(4, Co), C(5, uye), C(6, oP), C(7, Gn)], z4);
var _tn = class extends jx {
  constructor(e, t, n, i, r, s, o) {
    super(_tn.ID, e, t, n), this._instantiationService = i, this.reviewChangesService = r, this.composerDataService = s, this.logService = o, this._solidDisposable = this._register(new on()), this._updateListener = this._register(new on()), this._inputDisposable = this._register(new on());
  }
  createEditor(e) {}
  async setInput(e, t, n, i) {
    await super.setInput(e, {
      ...t,
      pinned: !0
    }, n, i);
    const r = this.getContainer();
    if (!r) return;
    this._updateListener.value = this.reviewChangesService.onDidRequestUpdate(u => {
      if (!fCr(this._currentOptions, u.options)) {
        vj(this.logService, "ReviewChangesEditor.ignoreCrossKindUpdate", {
          inputFromBugbot: this._currentOptions?.fromBugbot === !0,
          eventFromBugbot: u.options?.fromBugbot === !0
        });
        return;
      }
      const h = this._currentComposerId !== u.composerId,
        p = JSON.stringify(this._currentOptions) !== JSON.stringify(u.options),
        g = this._currentOptions?.fromBugbot === !0,
        f = u.options?.fromBugbot === !0,
        v = g !== f;
      if ((v || g || f) && vj(this.logService, "ReviewChangesEditor.onDidRequestUpdate", {
        fromBugbotToggled: v,
        prevFromBugbot: g,
        nextFromBugbot: f,
        composerIdChanged: h,
        optionsChanged: p,
        prevComposerId: this._currentComposerId,
        nextComposerId: u.composerId
      }), h || v) this._solidDisposable.clear(), r.replaceChildren(), this._currentComposerId = u.composerId, this._currentOptions = u.options, this._solidDisposable.value = kum(r, this._instantiationService, u.composerId, u.parentComposerId, u.options);else {
        this._currentOptions = u.options;
        const b = u.options?.scrollToFile,
          y = u.options?.scrollToLine;
        if (b) {
          const E = u.options?.fromBugbot ? "bugbot-scroll-to-file" : "review-changes-scroll-to-file",
            x = new CustomEvent(E, {
              detail: {
                file: b,
                startLine: y,
                endLine: y
              }
            });
          Ii(r.ownerDocument).dispatchEvent(x);
        }
        const w = u.options?.scrollToReviewFile;
        if (w) {
          const E = new CustomEvent("review-changes-scroll-to-file", {
            detail: {
              file: w,
              startLine: y,
              endLine: y
            }
          });
          Ii(r.ownerDocument).dispatchEvent(E);
        }
      }
    });
    const s = e.options?.gitMode ? void 0 : e.composerIdOverride ?? this.composerDataService.selectedComposerId,
      o = e.parentComposerId,
      a = this._currentComposerId !== s,
      c = JSON.stringify(this._currentOptions) !== JSON.stringify(e.options),
      l = !this._solidDisposable.value || a || c;
    l && (e.options?.fromBugbot === !0 || this._currentOptions?.fromBugbot === !0) && vj(this.logService, "ReviewChangesEditor.setInput.recreate", {
      fromBugbot: e.options?.fromBugbot === !0,
      previousFromBugbot: this._currentOptions?.fromBugbot === !0,
      composerIdChanged: a,
      optionsChanged: c,
      hadExistingPane: !!this._solidDisposable.value,
      composerId: s
    }), l && (this._solidDisposable.clear(), r.replaceChildren(), this._currentComposerId = s, this._currentOptions = e.options, this._solidDisposable.value = kum(r, this._instantiationService, s, o, e.options)), this._inputDisposable.value = e.onWillDispose(() => {
      this._solidDisposable.clear();
    });
  }
  layout(e) {}
  focus() {
    super.focus(), this.getContainer()?.focus();
  }
  dispose() {
    this._currentOptions?.fromBugbot === !0 && vj(this.logService, "ReviewChangesEditor.dispose", {
      composerId: this._currentComposerId
    }), this._solidDisposable.clear(), this._composerIdListener?.dispose(), this._updateListener.clear(), this._inputDisposable.clear(), super.dispose();
  }
};
_tn.ID = AkS, _tn = re([C(1, Gr), C(2, _n), C(3, wt), C(4, uye), C(5, Qs), C(6, Gn)], _tn);
function wum(e) {
  return e.find(t => t.toolFormerData?.tool === ct.TODO_WRITE && t.todos !== void 0 && t.todos.length > 0)?.bubbleId;
}
function Cum(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    const n = e[t]?.todos;
    if (n !== void 0 && n.length > 0) return [...n];
  }
  return [];
}
async function Tum({
  additionalPendingTodos: e = [],
  composerId: t,
  todos: n,
  vsContext: i
}) {
  const r = new Map();
  for (const s of n) s.id && r.set(s.id, s.status);
  for (const s of e) s.id && !r.has(s.id) && r.set(s.id, "pending");
  r.size > 0 && (await i.composerPlanService.syncTodoUpdatesToFile(t, r));
}
async function RkS(e) {
  const {
      bubbleId: t,
      composerDataHandle: n,
      planUri: i,
      vsContext: r
    } = e,
    s = [...(n.data.todos ?? [])];
  if (await r.composerCheckpointService.checkoutToCheckpoint(n, t), n.data.currentBubbleId !== t) return;
  r.composerDataService.updateComposerData(n, {
    editingBubbleId: void 0
  });
  const o = r.composerDataService.getLoadedConversation(n),
    a = o.findIndex(g => g.bubbleId === t),
    c = a === -1 ? [] : o.slice(0, a),
    l = a === -1 ? void 0 : o[o.length - 1];
  l !== void 0 && r.composerDataService.updateComposerBubble(n, l.bubbleId, {
    todos: s
  });
  const u = Cum(c);
  r.composerDataService.updateComposerData(n, {
    todos: u,
    firstTodoWriteBubble: wum(c)
  });
  const h = n.data.composerId;
  if (await Tum({
    vsContext: r,
    composerId: h,
    todos: u,
    additionalPendingTodos: s
  }), n.data.isNAL) {
    const g = r.composerDataService.getComposerBubble(n, t);
    g && r.composerDataService.updateComposerDataSetStore(n, f => f("conversationState", g.conversationState), {
      reason: "restore_or_rewind",
      hostOwned: "unknown"
    });
  }
  r.composerDataService.updateComposerDataSetStore(n, g => {
    g("plan", f => f === void 0 ? f : {
      ...f,
      executionState: void 0
    });
  }), r.composerModesService.setComposerUnifiedMode(n, "plan");
  const p = r.instantiationService?.invokeFunction(g => g.get(Gn));
  for (const g of r.editorGroupService.groups) for (const f of g.editors) f instanceof z4 && f.composerId === h && f.options?.fromBugbot !== !0 && (p && vj(p, "checkpoint.closeReviewTab", {
    fromBugbot: !1,
    composerId: f.composerId,
    name: f.getName(),
    groupId: g.id
  }), await r.editorService.closeEditor({
    editor: f,
    groupId: g.id
  }));
  i !== void 0 && !r.editorGroupService.groups.some(g => g.editors.some(f => f.resource?.toString() === i.toString())) && (await r.composerPlanService.openPlanInEditor(i, {
    composerId: h
  }));
}
async function MkS(e) {
  const {
    composerDataHandle: t,
    vsContext: n
  } = e;
  await n.composerCheckpointService.checkoutToLatest(t);
  const i = n.composerDataService.getLoadedConversation(t),
    r = Cum(i);
  if (n.composerDataService.updateComposerData(t, {
    todos: r,
    firstTodoWriteBubble: wum(i)
  }), await Tum({
    vsContext: n,
    composerId: t.data.composerId,
    todos: r
  }), t.data.isNAL) for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s]?.conversationState;
    if (o) {
      n.composerDataService.updateComposerDataSetStore(t, a => a("conversationState", o), {
        reason: "restore_or_rewind",
        hostOwned: "unknown"
      });
      break;
    }
  }
}
I(), FBn(), lL(), YUo(), vae(), pTt(), fEe(), em();
function DkS(e) {
  return e[0] === 137 && e[1] === 80 && e[2] === 78 && e[3] === 71 ? {
    extension: "png",
    type: "image/png"
  } : e[0] === 255 && e[1] === 216 && e[2] === 255 ? {
    extension: "jpg",
    type: "image/jpeg"
  } : e[0] === 71 && e[1] === 73 && e[2] === 70 && e[3] === 56 ? {
    extension: "gif",
    type: "image/gif"
  } : e[0] === 82 && e[1] === 73 && e[2] === 70 && e[3] === 70 && e[8] === 87 && e[9] === 69 && e[10] === 66 && e[11] === 80 ? {
    extension: "webp",
    type: "image/webp"
  } : {
    extension: "bin",
    type: "application/octet-stream"
  };
}
function Eum(e) {
  if (e.data.length === 0) return;
  const t = new Uint8Array(e.data),
    n = DkS(t);
  return new File([t], `${e.uuid || "image"}.${n.extension}`, {
    type: n.type
  });
}
async function PkS(e) {
  const {
      payload: {
        text: t,
        richText: n,
        newImageFiles: i,
        keptContextImages: r,
        removedImageIds: s,
        newVideoAttachments: o,
        removedVideoIds: a,
        commands: c,
        mentions: l
      },
      handle: u,
      bubbleId: h,
      message: p,
      isCloudAgent: g,
      cloudResubmitGateEnabled: f,
      currentBubbleId: v,
      agentReference: b,
      updateCurrentComposer: y,
      vsContext: w
    } = e,
    E = w.instantiationService.invokeFunction(q => q.get(Yh)),
    x = g ? Sko(p) : void 0;
  if (g && (!f || x === void 0)) {
    w.notificationService.error("This message is no longer available to edit and resubmit"), y({
      editingBubbleId: void 0,
      lastFocusedBubbleId: void 0
    });
    return;
  }
  const A = x !== void 0;
  let M = !1,
    D;
  if (!A && L2h(w.composerModesService.getComposerUnifiedMode(u.data.composerId))) {
    const q = b?.workspaceFactory.workspace.value;
    D = await (q ? wK_(q, Git) : w.composerCheckpointService).validateCheckpointContent(u, h);
    const Y = D.isSame;
    if (!Y && v !== h) {
      const Z = await w.prettyDialogService.openDialog({
        title: "Revert files to this message?",
        message: "Later messages in this chat will be removed. File changes after this message can be reverted so they match, or kept as they are.",
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        },
        primaryButton: {
          id: "continue",
          label: "Revert Files"
        },
        extraButtons: [{
          id: "continue-without-reverting",
          label: "Keep Files",
          type: "secondary",
          keybinding: "\u21E7\u23CE"
        }],
        dialogKey: "submit-from-previous-message-2",
        shouldShowDontAskAgain: !0,
        checkboxAtBottom: !0,
        dontAskAgainTooltip: "Always revert",
        width: "480px"
      });
      if (Z === "cancel") return;
      M = Z !== "continue-without-reverting";
    } else M = !Y;
  }
  const L = w.composerDataService.getComposerBubble(u, h)?.context;
  if (!A) {
    if (w.composerDataService.updateComposerBubble(u, h, {
      text: t,
      richText: n
    }), s.length > 0) {
      const q = new Set(s),
        z = w.composerDataService.getComposerBubble(u, h)?.context?.selectedImages ?? [];
      w.composerDataService.updateComposerBubbleSetStore(u, h, Y => Y("context", "selectedImages", z.filter(Z => !q.has(Z.uuid))));
    }
    if (a.length > 0) {
      const q = new Set(a),
        z = w.composerDataService.getComposerBubble(u, h)?.context?.selectedVideos ?? [];
      w.composerDataService.updateComposerBubbleSetStore(u, h, Y => Y("context", "selectedVideos", z.filter(Z => !q.has(Z.uuid))));
    }
    if (o.length > 0) {
      const q = w.composerDataService.getComposerBubble(u, h)?.context?.selectedVideos ?? [];
      w.composerDataService.updateComposerBubbleSetStore(u, h, z => z("context", "selectedVideos", [...q, ...o]));
    }
  }
  const O = b ? u.data.modelConfig : w.modelConfigService.getModelConfig("composer"),
    F = O?.selectedModels?.[0]?.modelId ? O.selectedModels.map(q => q.modelId).join(",") : O?.modelName || void 0,
    H = q => {
      const z = A ? {
          ...(L ?? zS()),
          selectedImages: r,
          selectedVideos: [...(L?.selectedVideos?.filter(Z => !a.includes(Z.uuid)) ?? []), ...o]
        } : w.composerDataService.getComposerBubble(u, h)?.context,
        Y = SiS(z, c, l).context;
      if (z?.browserSelections && z.browserSelections.length > 0) {
        const Z = Y.browserSelections ?? [],
          X = new Set(Z.map(K => K.browserId));
        Y.browserSelections = [...Z, ...z.browserSelections.filter(K => !X.has(K.browserId))];
      }
      b ? b.submitMessage(t, {
        messageId: x ?? h,
        richText: n,
        context: Y,
        ...(A ? {
          images: q
        } : {
          shouldCheckout: M,
          checkpointValidation: D
        }),
        modelConfig: u.data.modelConfig
      }) : w.composerChatService.submitChatMaybeAbortCurrent(u.data.composerId, t, {
        richText: n,
        bubbleId: h,
        contextOverride: Y,
        shouldCheckout: M,
        checkpointValidation: D,
        modelOverride: F,
        maxModeOverride: O?.maxMode,
        skipFocusAfterSubmission: !0
      }), y({
        editingBubbleId: void 0,
        lastFocusedBubbleId: void 0
      });
    };
  if (A) {
    const q = (p.images ?? []).filter(K => !s.includes(K.uuid)),
      z = new Map(q.map(K => [K.uuid, K])),
      Y = (await Promise.all(r.map(async K => {
        try {
          return await Jor(K, w.fileService);
        } catch (Q) {
          const te = z.get(K.uuid);
          if (te !== void 0) return Eum(te);
          E.error("background_composer", "Human row: failed to read kept image for cloud resubmit", Q instanceof Error ? Q : void 0, {
            imageUuid: K.uuid
          });
          return;
        }
      }))).filter(K => K !== void 0),
      Z = new Set(r.map(K => K.uuid)),
      X = q.filter(K => !Z.has(K.uuid)).map(Eum).filter(K => K !== void 0);
    if (Y.length !== r.length || X.length !== q.filter(K => !Z.has(K.uuid)).length) {
      w.notificationService.error("Some images could not be attached. Remove them or try again.");
      return;
    }
    H([...Y, ...X, ...i]);
    return;
  }
  let B = [];
  i.length > 0 && (B = await EFo(i, {
    fileService: w.fileService,
    environmentService: w.environmentService,
    workspaceContextService: w.workspaceContextService,
    pathService: w.pathService
  }));
  const G = [...r, ...B];
  w.composerDataService.getComposerBubble(u, h)?.context !== void 0 ? w.composerDataService.updateComposerBubbleSetStore(u, h, q => q("context", "selectedImages", G)) : G.length > 0 && w.composerDataService.updateComposerBubbleSetStore(u, h, q => q("context", {
    ...zS(),
    selectedImages: G
  })), H();
}
function LkS(e, t) {
  const n = MAt(() => e.agents, []),
    i = He(() => n().find(a => a.id === t) ?? e.getAgentHeader(t)),
    r = MAt(() => i()?.name, ""),
    s = MAt(() => i()?.isProject, !1);
  return He(() => {
    const a = i();
    if (a !== void 0) return {
      isProjectRoot: s() && !a.subagentParentId?.trim(),
      name: r() || void 0
    };
  });
}
function NkS(e, t) {
  const n = MAt(() => e.agents, []);
  return He(() => {
    const i = t();
    return i === void 0 ? void 0 : (n().find(s => s.id === i) ?? e.getAgentHeader(i))?.subagentParentId?.trim() || void 0;
  });
}
function OkS(e) {
  const {
      vsContext: t,
      messageContext: n,
      standaloneComposerState: i,
      agentReference: r
    } = e,
    s = n.composerDataHandle,
    o = t.workbenchEnvironmentService.isGlass === !0,
    a = t.instantiationService.invokeFunction(F => F.get(zs)),
    c = t.instantiationService.invokeFunction(F => F.get(BR)),
    l = t.instantiationService.invokeFunction(F => F.get(FZ)),
    u = t.instantiationService.invokeFunction(F => F.get(ql)),
    h = t.instantiationService.invokeFunction(F => F.get(iEe)),
    p = ybS(t, a),
    [g, f] = $t(0),
    v = () => {
      f(F => F + 1);
    },
    y = t.environmentService.isGlass ? It.filter(t.composerEventService.onDidFinishStreamChatForWorkspace, F => F.workspaceIdentifier.id === t.workspaceContextService.getWorkspace().id) : t.composerEventService.onDidFinishStreamChat,
    w = [t.composerEventService.onDidRegisterNewCodeBlock(v), t.composerEventService.onDidDeleteFileToolCall(v), t.composerEventService.onDidFinishAiEditToolCall(v), y(v)];
  Rn(() => {
    for (const F of w) F.dispose();
  });
  const E = DMe(),
    x = t.instantiationService.invokeFunction(F => F.get($f)),
    A = new Map(),
    M = F => {
      let H = A.get(F);
      return H === void 0 && (H = PMe(E, () => LkS(x, F)) ?? (() => {}), A.set(F, H)), H();
    },
    D = NkS(x, () => r()?.header.id ?? e.resolvedBcId()),
    L = {
      composerDataHandle: s,
      messageContext: n,
      isStandalone: i.isStandalone,
      cloudAgentResubmitGateEnabled: i.cloudAgentResubmitGateEnabled,
      agentReference: r,
      isGlass: o,
      resolvedBcId: e.resolvedBcId,
      firstWithReviewRequestBubbleId: () => {},
      lastWithReviewRequestBubbleId: () => {},
      senderAttributionEnabled: e.senderAttributionEnabled,
      projectFilledBubbleEnabled: e.projectFilledBubbleEnabled,
      agentSender: M,
      parentAgentId: D,
      checkpointRevision: g,
      checkpointReadServices: {
        composerDataService: t.composerDataService,
        composerCodeBlockService: t.composerCodeBlockService
      },
      isExecutionBlockedByReview: () => !1,
      getBubbleIndex: F => t.composerDataService.getComposerBubbleIndex(s(), F),
      getBubble: F => t.composerDataService.getComposerBubble(s(), F),
      isLastHumanBubble: F => {
        const H = n.currentComposer().fullConversationHeadersOnly;
        for (let B = H.length - 1; B >= 0; B--) if (H[B].type === kr.HUMAN) return H[B].bubbleId === F;
        return !1;
      },
      cancelStepKeybindingLabel: () => t.keybindingService.lookupKeybinding(r8e)?.getLabel() ?? void 0
    };
  return {
    inputs: L,
    actions: {
      startEditing: (F, H) => {
        H && t.composerModesService.setComposerUnifiedMode(s(), "plan"), n.updateCurrentComposer({
          editingBubbleId: F,
          lastFocusedBubbleId: F
        });
      },
      cancelEditing: F => {
        const H = yr(() => i.isStandalone());
        n.updateCurrentComposer({
          editingBubbleId: void 0,
          lastFocusedBubbleId: void 0,
          selectedBubbleId: H ? void 0 : F
        }), H || iVt({
          composerId: s().data.composerId,
          bubbleId: F
        });
      },
      selectPromptEditMode: F => {
        t.composerModesService.setComposerUnifiedMode(s(), F ?? "agent");
      },
      submitEditedMessage: (F, H) => {
        const B = t.composerDataService.getComposerBubble(s(), F);
        B !== void 0 && PkS({
          payload: H,
          handle: s(),
          bubbleId: F,
          message: B,
          isCloudAgent: yr(r)?.header?.source === "cloud",
          cloudResubmitGateEnabled: yr(i.cloudAgentResubmitGateEnabled),
          currentBubbleId: yr(() => n.currentComposer().currentBubbleId),
          agentReference: yr(r),
          updateCurrentComposer: G => n.updateCurrentComposer(G),
          vsContext: t
        });
      },
      selectBubble: F => {
        n.updateCurrentComposer({
          selectedBubbleId: F
        }), iVt({
          composerId: s().data.composerId,
          bubbleId: F
        });
      },
      revertToCheckpoint: async F => {
        const H = yr(r);
        if (H) {
          await H.restoreToCheckpoint(F);
          return;
        }
        await t.composerCheckpointService.checkoutToCheckpoint(s(), F);
      },
      checkoutToLatest: () => t.composerCheckpointService.checkoutToLatest(s()),
      stopGenerating: () => {
        const F = t.composerDataService.getPendingUserDecisionGroup(s());
        for (const H of F) H.reject();
        t.composerService.cancelChat(s().data.composerId);
      },
      loadPlanExecutionTitle: async F => {
        const H = Ae.parse(F),
          B = await t.composerPlanService.getPlanByUri(H),
          G = B.name?.trim();
        if (G) return G;
        const j = B.body?.trim();
        return j ? t.composerPlanService.getPlanTitle(j) : void 0;
      },
      revertPlanExecution: async (F, H) => {
        let B;
        if (H) try {
          B = Ae.parse(H);
        } catch {
          B = void 0;
        }
        await RkS({
          bubbleId: F,
          composerDataHandle: s(),
          planUri: B,
          vsContext: t
        });
      },
      redoPlanExecution: () => MkS({
        composerDataHandle: s(),
        vsContext: t
      }),
      onPlaceholderDisplayed: F => {
        yr(() => n.currentComposer().onPlaceholderDisplayed)?.(F).catch(() => {});
      },
      openHumanMessageLink: (F, H) => {
        yMo(p, H, F);
      },
      openSubscriptionEventUrl: F => {
        BZ(a, F, {
          openExternal: !0
        });
      },
      openSlackUserMention: F => {
        VnS(F, H => t.hostService.cursorHasExternalProtocolHandler(H)).then(H => BZ(a, H, {
          openExternal: !0
        }));
      },
      onMentionChipAction: (F, H) => {
        xlm(F, void 0, p, H);
      },
      onCommandChipClick: F => {
        const H = SbS(yr(r), {
          commandService: t.commandService,
          cursorRulesService: c,
          cursorCommandsService: l,
          openerService: a,
          environmentService: t.workbenchEnvironmentService,
          workspaceContextService: t.workspaceContextService,
          pathService: u,
          composerFileService: t.composerFileService
        });
        H && m2h(F, H);
      },
      isCommandChipClickable: F => Vx_(F, l),
      mentionChipResolve: F => {
        const H = Alm(F, h);
        return {
          ...nrS(F, H),
          statusDot: void 0
        };
      },
      buildGlassPromptMenuSections: (F, H, B) => {
        const G = yr(() => n.currentComposer()),
          j = t.composerDataService.getComposerBubble(s(), F),
          q = tum({
            composer: G,
            bubbleId: F,
            isLastHumanMessage: yr(() => L.isLastHumanBubble(F))
          });
        return ySS({
          clipboardService: t.clipboardService,
          notificationService: t.notificationService,
          promptText: j?.text ?? "",
          promptRichText: j?.richText,
          requestId: q,
          selectedText: H,
          addToChat: Enm({
            selectedText: H,
            chatSelectionAddToChatService: B,
            keybindingService: t.keybindingService,
            targetWindow: t.window
          })
        });
      },
      reportAutoRoutingResultFeedback: (F, H, B) => {
        const G = yr(() => n.currentComposer()),
          j = t.instantiationService.invokeFunction(q => q.get(ju));
        eiS(j, {
          requestId: tum({
            composer: G,
            bubbleId: F,
            isLastHumanMessage: yr(() => L.isLastHumanBubble(F))
          }),
          displayedModelLabel: H,
          rating: B,
          source: o ? "glass" : "ide"
        });
      },
      openImageViewer: (F, H) => {
        _SS({
          images: F,
          initialIndex: H,
          instantiationService: t.instantiationService,
          portalElement: t.portalElement
        });
      },
      openVideo: F => {
        const H = vYt(F.path, F.loadedAt);
        ISr({
          videoUrl: H,
          title: F.name,
          onVideoContextMenu: B => gnm({
            contextMenuService: t.contextMenuService,
            event: B,
            sections: Qkr({
              kind: "video",
              src: H
            }, {
              instantiationService: t.instantiationService,
              artifactAgentId: void 0,
              agentReference: yr(r)
            }),
            portalElement: t.portalElement
          }),
          instantiationService: t.instantiationService,
          portalElement: t.portalElement
        });
      }
    },
    editServices: {
      workbench: {
        workspaceIdentifier: t.workspaceContextService.getWorkspace(),
        displayName: "Edit",
        instantiationService: t.instantiationService
      },
      modelConfigService: t.modelConfigService,
      reactiveStorageService: t.reactiveStorageService,
      commandService: t.commandService
    }
  };
}
I(), e_(), ro(), we(), I(), e_(), Jt();
var FkS = 1,
  BkS = ".aislash-editor-input-readonly, .markdown-root, [data-message-kind]";
function UkS(e) {
  const t = Ii(e.scrollElement),
    n = e.scrollElement.querySelector(BkS) ?? e.scrollElement,
    i = yqn(t.getComputedStyle(n), "normal"),
    r = yqn(t.getComputedStyle(e.scrollElement.querySelector("h1") ?? n), "normal"),
    s = yqn(t.getComputedStyle(e.scrollElement.querySelector("h2") ?? n), "normal"),
    o = yqn(t.getComputedStyle(e.scrollElement.querySelector("pre, code") ?? n), "pre-wrap"),
    a = e.scrollElement.querySelector("li") ?? n,
    c = yqn(t.getComputedStyle(a, "::marker"), "normal"),
    l = JSON.stringify([e.identityKey, i, r, s, o, c]);
  return Uhr({
    contentWidthPx: $kS(e.contentWidthPx, "Composer geometry content width"),
    typography: {
      epoch: lgp(l),
      body: i,
      heading1: r,
      heading2: s,
      code: o,
      marker: c
    },
    zoomFactor: aee(t),
    dprBucket: Math.round(t.devicePixelRatio * 100) / 100,
    schemaVersion: FkS
  });
}
function yqn(e, t) {
  const n = Number.parseFloat(e.fontSize) || 14,
    i = Number.parseFloat(e.lineHeight) || n * 1.2,
    r = e.letterSpacing === "normal" ? 0 : Number.parseFloat(e.letterSpacing) || 0;
  return {
    font: e.font.trim().length > 0 ? e.font : `${e.fontWeight || "400"} ${n}px ${e.fontFamily || "sans-serif"}`,
    lineHeightPx: i,
    letterSpacingPx: r,
    whiteSpace: e.whiteSpace === "pre-wrap" ? "pre-wrap" : t,
    wordBreak: e.wordBreak === "keep-all" ? "keep-all" : "normal",
    overflowWrap: e.overflowWrap === "break-word" ? "break-word" : "normal",
    fontKerning: "none",
    fontVariantLigatures: "none"
  };
}
function $kS(e, t) {
  if (!Number.isFinite(e) || e < 0) throw new RangeError(`${t} must be finite and non-negative, got ${e}`);
  return e;
}
function HkS(e) {
  const t = new We(),
    n = new Set();
  let i = 0,
    r = !1,
    s;
  const o = () => {
    if (!r) {
      i += 1;
      for (const l of n) l();
    }
  };
  t.add(e.themeService.onDidColorThemeChange(o)), t.add(e.configurationService.onDidChangeConfiguration(o));
  const a = Mfe(e.targetWindow);
  t.add(tYe(l => {
    l === a && o();
  })), e.targetWindow.addEventListener("resize", o);
  const c = e.targetWindow.document.fonts;
  return c?.addEventListener("loadingdone", o), {
    subscribe: l => r ? () => {} : (n.add(l), () => {
      n.delete(l);
    }),
    getRevision: () => i,
    capture: (l, u) => {
      if (s !== void 0 && s.revision === i && s.contentWidthPx === u) return s.epoch;
      const h = UkS({
        scrollElement: l,
        contentWidthPx: u,
        identityKey: e.identityKey
      });
      return s = {
        revision: i,
        contentWidthPx: u,
        epoch: h
      }, h;
    },
    invalidate: o,
    dispose: () => {
      r || (r = !0, e.targetWindow.removeEventListener("resize", o), c?.removeEventListener("loadingdone", o), n.clear(), t.dispose());
    }
  };
}
I(), mi(), ti(), Nu(), we(), bu(), NPo(), I(), mi(), Nu(), we();
var WkS = 64;
function Ium(e) {
  let t = 0;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const i = e[n];
    if (i !== void 0 && pBi(i) && !F_e(i)) {
      t = n + 1;
      break;
    }
  }
  return t = Math.max(t, e.length - WkS), e.slice(t);
}
function GkS(e) {
  const t = new Set();
  for (const n of Ium(e)) if (!(n.kind === "workGroup" && n.presentation !== "project")) for (const i of n.sourceIds) t.add(i);
  return [...t];
}
function jkS(e) {
  const t = new Set(e.activeToolBubbleIds);
  for (const n of e.generatingBubbleIds) t.add(n);
  return GkS(e.rows).filter(n => t.has(n));
}
var VkS = {
  approval: void 0,
  tailStatus: void 0,
  tailStatusHostRowId: void 0
};