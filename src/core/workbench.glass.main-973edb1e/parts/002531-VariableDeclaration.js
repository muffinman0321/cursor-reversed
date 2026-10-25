var Mpv,
  Dpv,
  Npv,
  Lpv,
  Opv,
  Fpv,
  Bpv,
  Upv,
  jpv,
  $pv,
  Hpv,
  Wpv,
  $fw = L({
    "ReviewChangesPane.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), qn(), x0(), gu(), vs(), ba(), Ve(), Xte(), na(), Sn(), Xi(), Xk(), uye(), lFi(), kIl(), S3n(), uAt(), $B(), Vmw(), hhv(), LC(), Fqe(), BB(), Vo(), vhv(), tfw(), C3n(), c5(), W1(), BF(), FF(), XD(), qut(), afw(), mFi(), Uhv(), ffw(), Tfw(), bpv(), Ppv(), eKl(), Mpv = Ct("<div class=agent-layout-multi-diff-mode-button>"), Dpv = Ct("<span class=agent-layout-multi-diff-badge>Latest"), Npv = Ct("<span class=agent-layout-multi-diff-badge>"), Lpv = Ct("<span>"), Opv = Ct('<div class="agent-layout-multi-diff-mode-button agent-layout-multi-diff-mode-button-with-badge">'), Fpv = Ct("<span class=agent-layout-multi-diff-badge-indicator>"), Bpv = Ct('<div class="agent-layout-multi-diff-mode-button agent-layout-multi-diff-mode-button-with-badge non-interactive"><span>'), Upv = Ct("<div class=diff-review-primary-actions><div class=review-issues-stepper><span class=review-issues-stepper-label>"), jpv = Ct("<div class=review-changes-quick-action-icons>"), $pv = Ct("<div class=bugbot-button-container>"), Hpv = Ct("<div class=agent-layout-multi-diff-loading-container>"), Wpv = Ct('<div class="agent-layout-multi-diff-container agent-layout"><div class=agent-layout-multi-diff-mode-switcher><div class=diff-review-leading-actions></div><div class=diff-review-trailing-actions><div class=diff-review-primary-actions></div><div class=agent-layout-multi-diff-ellipsis-button><div class=agent-layout-multi-diff-ellipsis-icon><span></span></div></div></div></div><div class=agent-layout-multi-diff-content-area>');
    }
  }),
  tKl,
  Hfw = L({
    "renderReviewChangesPane.js"() {
      "use strict";

      E(), ut(), ut(), _i(), ba(), vLl(), nx(), $fw(), tKl = (t, e, n, i, r) => mC(() => {
        const s = as(),
          [o, a] = Yt(void 0);
        tu(async () => {
          if (r?.gitMode) {
            a(r.gitMode === "diffWithMain" ? i_.DiffWithMain : i_.All);
            return;
          }
          if (r?.fromBugbot) {
            a(i_.DiffWithMain);
            return;
          }
          if (r?.fromBackgroundAgent) {
            a(i_.All);
            return;
          }
          if (n) {
            const u = await s.reviewChangesService.getInitialMode(n);
            a(u);
          } else a(i_.All);
        });
        const [l, c] = Yt(!1);
        return tu(() => {
          if (s.composerEventService.isComposerServiceInitialized()) c(!0);else {
            const d = s.composerEventService.onDidComposerServiceFinishInitializing(() => {
              c(!0), d.dispose();
            });
          }
        }), Ie(Bt, {
          get when() {
            return Kr(() => !!l())() && o() !== void 0;
          },
          get fallback() {
            return Ie(dks, {
              textOverride: "Loading changes..."
            });
          },
          get children() {
            return Ie(jfw, {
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
      }, t, e);
    }
  });
function mAs(t, e) {
  return t?.fromBugbot === !0 != (e?.fromBugbot === !0) ? !1 : !!t?.gitMode == !!e?.gitMode;
}
var Gpv = L({
    "reviewChangesTabIdentity.js"() {
      "use strict";

      E();
    }
  }),
  qpv,
  fAs,
  ZV,
  bJt,
  mFi = L({
    "reviewChangesEditor.js"() {
      "use strict";

      E(), qn(), Ve(), Yi(), Sn(), kt(), Ja(), er(), jl(), BJ(), BO(), Xi(), NA(), S3n(), Hl(), cIt(), Bag(), Hfw(), Gpv(), flt(), qpv = "workbench.editor.reviewchanges", fAs = class {
        constructor(t) {
          this.instantiationService = t;
        }
        canSerialize(t) {
          return t instanceof ZV;
        }
        serialize(t) {
          if (t instanceof ZV) return JSON.stringify({
            composerIdOverride: t.composerIdOverride,
            parentComposerId: t.parentComposerId,
            options: t.options
          });
        }
        deserialize(t, e) {
          const {
            composerIdOverride: n,
            parentComposerId: i,
            options: r
          } = JSON.parse(e);
          return t.createInstance(ZV, n, i, r);
        }
      }, fAs = Ae([F(0, _n)], fAs), ZV = class extends MA {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this.composerDataService = i, this.reactiveStorageService = r, this.reviewChangesService = s, this.aiSettingsService = o, this.logService = a, this.nameListener = this._register(new ei()), this.updateListener = this._register(new ei()), this.options = n ? {
            ...n
          } : void 0, this.composerIdOverride = t, this.parentComposerId = e, this.composerId = t ?? i.selectedComposerId, this.setupNameListener(), this.setupUpdateListener();
        }
        get typeId() {
          return ZV.ID;
        }
        get resource() {
          const t = this.options?.fromBugbot ? "agent-review" : this.options?.gitMode ? "git-changes" : "review-changes";
          return st.from({
            scheme: Mt.reviewChanges,
            path: t
          });
        }
        get capabilities() {
          return this.options?.gitMode ? 2 : 10;
        }
        matches(t) {
          return super.matches(t) ? !0 : t instanceof ZV ? this.options?.gitMode || t.options?.gitMode ? this.options?.gitMode === t.options?.gitMode && this.options?.gitModeLabel === t.options?.gitModeLabel : mAs(this.options, t.options) : !(t instanceof MA) && "resource" in t && t.resource ? t.resource.scheme === Mt.reviewChanges && t.resource.path === this.resource.path : !1;
        }
        _getFullName() {
          if (this.options?.fromBugbot) return "Agent Review";
          if (this.options?.gitMode) return this.options.gitModeLabel || "Git Changes";
          const t = this.composerId ?? this.composerDataService.selectedComposerId,
            e = this.composerDataService.getComposerTitle(t),
            i = this.composerDataService.allComposersData.allComposers.find(o => o.composerId === t)?.subtitle,
            r = this.composerDataService.getComposerDataIfLoaded(t);
          let s;
          if (r) {
            const o = r.gitWorktree !== void 0,
              a = r.isBestOfNParent === !0 || r.isBestOfNSubcomposer === !0;
            if (o || a) {
              const l = r.modelConfig?.modelName;
              typeof l == "string" && l.trim() !== "" && (s = this._toDisplayedModelName(l.trim()));
            }
          }
          return s ? `${s}${e ? `: ${e}` : ""}` : `Review${e ? `: ${e}` : ""}`;
        }
        getName() {
          const t = this._getFullName();
          return t.length <= 50 ? t : t.substring(0, 47) + "...";
        }
        getTitle(t) {
          const e = this._getFullName();
          return t === 2 || e.length <= 50 ? e : e.substring(0, 47) + "...";
        }
        _toDisplayedModelName(t) {
          if (t.includes(",")) {
            const e = t.split(",").map(i => i.trim()).filter(i => i.length > 0);
            return Array.from(new Set(e)).map(i => {
              const r = e.filter(o => o === i).length,
                s = this._toDisplayedModelNameSingle(i);
              return r > 1 ? `${r}\xD7${s}` : s;
            }).join(", ");
          }
          return this._toDisplayedModelNameSingle(t);
        }
        _toDisplayedModelNameSingle(t) {
          if (t === "default") return "Auto";
          let e = t;
          try {
            const i = this.aiSettingsService.getAvailableModelsWithStatus().find(r => r.name === t);
            i && i.clientDisplayName && (e = i.clientDisplayName);
          } catch {}
          return e.includes("-thinking") && (e = e.replace("-thinking", "")), e.includes("(MAX)") && (e = e.replace("(MAX)", "")), e.trim();
        }
        getIcon() {
          return k2l;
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
              override: ZV.ID,
              pinned: !0
            }
          };
        }
        copy() {
          return new ZV(this.composerIdOverride, this.parentComposerId, this.options, this.composerDataService, this.reactiveStorageService, this.reviewChangesService, this.aiSettingsService, this.logService);
        }
        dispose() {
          zJ(this.logService, "ReviewChangesEditorInput.dispose", {
            fromBugbot: this.options?.fromBugbot === !0,
            gitMode: this.options?.gitMode,
            composerId: this.composerId,
            name: this.getName()
          }), super.dispose();
        }
        setupNameListener() {
          this.nameListener.value = this.reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => {
              const t = this.composerId ?? this.composerDataService.selectedComposerId,
                e = this.composerDataService.getComposerDataIfLoaded(t),
                n = J2n(this.composerDataService, t),
                i = e?.modelConfig?.modelName,
                r = e?.gitWorktree !== void 0,
                s = e?.isBestOfNParent === !0 || e?.isBestOfNSubcomposer === !0,
                o = e?.subtitle ?? n?.subtitle,
                a = {
                  activeComposerId: t,
                  name: e?.name ?? n?.name,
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
              deps: [t],
              prevDeps: [e] = [void 0]
            }) => {
              t.serialized !== e?.serialized && this._onDidChangeLabel.fire();
            }
          });
        }
        setupUpdateListener() {
          this.updateListener.value = this.reviewChangesService.onDidRequestUpdate(t => {
            if (!mAs(this.options, t.options)) {
              zJ(this.logService, "ReviewChangesEditorInput.ignoreCrossKindUpdate", {
                inputFromBugbot: this.options?.fromBugbot === !0,
                eventFromBugbot: t.options?.fromBugbot === !0,
                inputGitMode: this.options?.gitMode
              });
              return;
            }
            const e = this.composerId !== t.composerId,
              n = this.parentComposerId !== t.parentComposerId,
              i = JSON.stringify(this.options) !== JSON.stringify(t.options),
              r = this.options?.fromBugbot === !0,
              s = t.options?.fromBugbot === !0;
            (r !== s || r && i) && zJ(this.logService, "ReviewChangesEditorInput.fromBugbotUpdate", {
              prevFromBugbot: r,
              nextFromBugbot: s,
              composerIdChanged: e,
              optionsChanged: i,
              prevComposerId: this.composerId,
              nextComposerId: t.composerId,
              prevGitMode: this.options?.gitMode
            }), (e || n || i) && (this.composerId = t.composerId, this.composerIdOverride = t.composerId, this.parentComposerId = t.parentComposerId, this.options = t.options, this._onDidChangeLabel.fire());
          });
        }
      }, ZV.ID = "workbench.editor.reviewchanges.input", ZV = Ae([F(3, no), F(4, ia), F(5, rMe), F(6, LE), F(7, Ni)], ZV), bJt = class extends xX {
        constructor(t, e, n, i, r, s, o) {
          super(bJt.ID, t, e, n), this._instantiationService = i, this.reviewChangesService = r, this.composerDataService = s, this.logService = o, this._solidDisposable = this._register(new ei()), this._updateListener = this._register(new ei()), this._inputDisposable = this._register(new ei());
        }
        createEditor(t) {}
        async setInput(t, e, n, i) {
          await super.setInput(t, {
            ...e,
            pinned: !0
          }, n, i);
          const r = this.getContainer();
          if (!r) return;
          this._updateListener.value = this.reviewChangesService.onDidRequestUpdate(u => {
            if (!mAs(this._currentOptions, u.options)) {
              zJ(this.logService, "ReviewChangesEditor.ignoreCrossKindUpdate", {
                inputFromBugbot: this._currentOptions?.fromBugbot === !0,
                eventFromBugbot: u.options?.fromBugbot === !0
              });
              return;
            }
            const d = this._currentComposerId !== u.composerId,
              h = JSON.stringify(this._currentOptions) !== JSON.stringify(u.options),
              p = this._currentOptions?.fromBugbot === !0,
              f = u.options?.fromBugbot === !0,
              g = p !== f;
            if ((g || p || f) && zJ(this.logService, "ReviewChangesEditor.onDidRequestUpdate", {
              fromBugbotToggled: g,
              prevFromBugbot: p,
              nextFromBugbot: f,
              composerIdChanged: d,
              optionsChanged: h,
              prevComposerId: this._currentComposerId,
              nextComposerId: u.composerId
            }), d || g) this._solidDisposable.clear(), r.replaceChildren(), this._currentComposerId = u.composerId, this._currentOptions = u.options, this._solidDisposable.value = tKl(r, this._instantiationService, u.composerId, u.parentComposerId, u.options);else {
              this._currentOptions = u.options;
              const _ = u.options?.scrollToFile,
                b = u.options?.scrollToLine;
              if (_) {
                const S = u.options?.fromBugbot ? "bugbot-scroll-to-file" : "review-changes-scroll-to-file",
                  k = new CustomEvent(S, {
                    detail: {
                      file: _,
                      startLine: b,
                      endLine: b
                    }
                  });
                Qr(r.ownerDocument).dispatchEvent(k);
              }
              const y = u.options?.scrollToReviewFile;
              if (y) {
                const S = new CustomEvent("review-changes-scroll-to-file", {
                  detail: {
                    file: y,
                    startLine: b,
                    endLine: b
                  }
                });
                Qr(r.ownerDocument).dispatchEvent(S);
              }
            }
          });
          const s = t.options?.gitMode ? void 0 : t.composerIdOverride ?? this.composerDataService.selectedComposerId,
            o = t.parentComposerId,
            a = this._currentComposerId !== s,
            l = JSON.stringify(this._currentOptions) !== JSON.stringify(t.options),
            c = !this._solidDisposable.value || a || l;
          c && (t.options?.fromBugbot === !0 || this._currentOptions?.fromBugbot === !0) && zJ(this.logService, "ReviewChangesEditor.setInput.recreate", {
            fromBugbot: t.options?.fromBugbot === !0,
            previousFromBugbot: this._currentOptions?.fromBugbot === !0,
            composerIdChanged: a,
            optionsChanged: l,
            hadExistingPane: !!this._solidDisposable.value,
            composerId: s
          }), c && (this._solidDisposable.clear(), r.replaceChildren(), this._currentComposerId = s, this._currentOptions = t.options, this._solidDisposable.value = tKl(r, this._instantiationService, s, o, t.options)), this._inputDisposable.value = t.onWillDispose(() => {
            this._solidDisposable.clear();
          });
        }
        layout(t) {}
        focus() {
          super.focus(), this.getContainer()?.focus();
        }
        dispose() {
          this._currentOptions?.fromBugbot === !0 && zJ(this.logService, "ReviewChangesEditor.dispose", {
            composerId: this._currentComposerId
          }), this._solidDisposable.clear(), this._composerIdListener?.dispose(), this._updateListener.clear(), this._inputDisposable.clear(), super.dispose();
        }
      }, bJt.ID = qpv, bJt = Ae([F(1, Ul), F(2, yi), F(3, _n), F(4, rMe), F(5, no), F(6, Ni)], bJt);
    }
  });
function zpv(t) {
  return t.find(e => e.toolFormerData?.tool === St.TODO_WRITE && e.todos !== void 0 && e.todos.length > 0)?.bubbleId;
}
function Vpv(t) {
  for (let e = t.length - 1; e >= 0; e--) {
    const n = t[e]?.todos;
    if (n !== void 0 && n.length > 0) return [...n];
  }
  return [];
}
async function Kpv({
  additionalPendingTodos: t = [],
  composerId: e,
  todos: n,
  vsContext: i
}) {
  const r = new Map();
  for (const s of n) s.id && r.set(s.id, s.status);
  for (const s of t) s.id && !r.has(s.id) && r.set(s.id, "pending");
  r.size > 0 && (await i.composerPlanService.syncTodoUpdatesToFile(e, r));
}
async function Wfw(t) {
  const {
      bubbleId: e,
      composerDataHandle: n,
      planUri: i,
      vsContext: r
    } = t,
    s = [...(n.data.todos ?? [])];
  if (await r.composerCheckpointService.checkoutToCheckpoint(n, e), n.data.currentBubbleId !== e) return;
  r.composerDataService.updateComposerData(n, {
    editingBubbleId: void 0
  });
  const o = r.composerDataService.getLoadedConversation(n),
    a = o.findIndex(p => p.bubbleId === e),
    l = a === -1 ? [] : o.slice(0, a),
    c = a === -1 ? void 0 : o[o.length - 1];
  c !== void 0 && r.composerDataService.updateComposerBubble(n, c.bubbleId, {
    todos: s
  });
  const u = Vpv(l);
  r.composerDataService.updateComposerData(n, {
    todos: u,
    firstTodoWriteBubble: zpv(l)
  });
  const d = n.data.composerId;
  if (await Kpv({
    vsContext: r,
    composerId: d,
    todos: u,
    additionalPendingTodos: s
  }), n.data.isNAL) {
    const p = r.composerDataService.getComposerBubble(n, e);
    p && r.composerDataService.updateComposerDataSetStore(n, f => f("conversationState", p.conversationState), {
      reason: "restore_or_rewind",
      hostOwned: "unknown"
    });
  }
  r.composerDataService.updateComposerDataSetStore(n, p => {
    p("plan", f => f === void 0 ? f : {
      ...f,
      executionState: void 0
    });
  }), r.composerModesService.setComposerUnifiedMode(n, "plan");
  const h = r.instantiationService?.invokeFunction(p => p.get(Ni));
  for (const p of r.editorGroupService.groups) for (const f of p.editors) f instanceof ZV && f.composerId === d && f.options?.fromBugbot !== !0 && (h && zJ(h, "checkpoint.closeReviewTab", {
    fromBugbot: !1,
    composerId: f.composerId,
    name: f.getName(),
    groupId: p.id
  }), await r.editorService.closeEditor({
    editor: f,
    groupId: p.id
  }));
  i !== void 0 && !r.editorGroupService.groups.some(p => p.editors.some(f => f.resource?.toString() === i.toString())) && (await r.composerPlanService.openPlanInEditor(i, {
    composerId: d
  }));
}
async function Gfw(t) {
  const {
    composerDataHandle: e,
    vsContext: n
  } = t;
  await n.composerCheckpointService.checkoutToLatest(e);
  const i = n.composerDataService.getLoadedConversation(e),
    r = Vpv(i);
  if (n.composerDataService.updateComposerData(e, {
    todos: r,
    firstTodoWriteBubble: zpv(i)
  }), await Kpv({
    vsContext: n,
    composerId: e.data.composerId,
    todos: r
  }), e.data.isNAL) for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s]?.conversationState;
    if (o) {
      n.composerDataService.updateComposerDataSetStore(e, a => a("conversationState", o), {
        reason: "restore_or_rewind",
        hostOwned: "unknown"
      });
      break;
    }
  }
}
var qfw = L({
  "composerPlanExecutionCheckpointActions.js"() {
    "use strict";

    E(), Lu(), Xi(), mFi(), S3n();
  }
});
function zfw(t) {
  return t[0] === 137 && t[1] === 80 && t[2] === 78 && t[3] === 71 ? {
    extension: "png",
    type: "image/png"
  } : t[0] === 255 && t[1] === 216 && t[2] === 255 ? {
    extension: "jpg",
    type: "image/jpeg"
  } : t[0] === 71 && t[1] === 73 && t[2] === 70 && t[3] === 56 ? {
    extension: "gif",
    type: "image/gif"
  } : t[0] === 82 && t[1] === 73 && t[2] === 70 && t[3] === 70 && t[8] === 87 && t[9] === 69 && t[10] === 66 && t[11] === 80 ? {
    extension: "webp",
    type: "image/webp"
  } : {
    extension: "bin",
    type: "application/octet-stream"
  };
}
function Ypv(t) {
  if (t.data.length === 0) return;
  const e = new Uint8Array(t.data),
    n = zfw(e);
  return new File([e], `${t.uuid || "image"}.${n.extension}`, {
    type: n.type
  });
}
async function Vfw(t) {
  const {
      payload: {
        text: e,
        richText: n,
        newImageFiles: i,
        keptContextImages: r,
        removedImageIds: s,
        newVideoAttachments: o,
        removedVideoIds: a,
        commands: l,
        mentions: c
      },
      handle: u,
      bubbleId: d,
      message: h,
      isCloudAgent: p,
      cloudResubmitGateEnabled: f,
      currentBubbleId: g,
      agentReference: _,
      updateCurrentComposer: b,
      vsContext: y
    } = t,
    S = y.instantiationService.invokeFunction($ => $.get(qh)),
    k = p ? mrl(h) : void 0;
  if (p && (!f || k === void 0)) {
    y.notificationService.error("This message is no longer available to edit and resubmit"), b({
      editingBubbleId: void 0,
      lastFocusedBubbleId: void 0
    });
    return;
  }
  const w = k !== void 0;
  let T = !1,
    I;
  if (!w && _Rf(y.composerModesService.getComposerUnifiedMode(u.data.composerId))) {
    const $ = _?.workspaceFactory.workspace.value;
    I = await ($ ? t9($, Slt) : y.composerCheckpointService).validateCheckpointContent(u, d);
    const W = I.isSame;
    if (!W && g !== d) {
      const z = await y.prettyDialogService.openDialog({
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
      if (z === "cancel") return;
      T = z !== "continue-without-reverting";
    } else T = !W;
  }
  const A = y.composerDataService.getComposerBubble(u, d)?.context;
  if (!w) {
    if (y.composerDataService.updateComposerBubble(u, d, {
      text: e,
      richText: n
    }), s.length > 0) {
      const $ = new Set(s),
        H = y.composerDataService.getComposerBubble(u, d)?.context?.selectedImages ?? [];
      y.composerDataService.updateComposerBubbleSetStore(u, d, W => W("context", "selectedImages", H.filter(z => !$.has(z.uuid))));
    }
    if (a.length > 0) {
      const $ = new Set(a),
        H = y.composerDataService.getComposerBubble(u, d)?.context?.selectedVideos ?? [];
      y.composerDataService.updateComposerBubbleSetStore(u, d, W => W("context", "selectedVideos", H.filter(z => !$.has(z.uuid))));
    }
    if (o.length > 0) {
      const $ = y.composerDataService.getComposerBubble(u, d)?.context?.selectedVideos ?? [];
      y.composerDataService.updateComposerBubbleSetStore(u, d, H => H("context", "selectedVideos", [...$, ...o]));
    }
  }
  const P = _ ? u.data.modelConfig : y.modelConfigService.getModelConfig("composer"),
    M = P?.selectedModels?.[0]?.modelId ? P.selectedModels.map($ => $.modelId).join(",") : P?.modelName || void 0,
    N = $ => {
      const H = w ? {
          ...(A ?? Ly()),
          selectedImages: r,
          selectedVideos: [...(A?.selectedVideos?.filter(z => !a.includes(z.uuid)) ?? []), ...o]
        } : y.composerDataService.getComposerBubble(u, d)?.context,
        W = BLn(H, l, c).context;
      if (H?.browserSelections && H.browserSelections.length > 0) {
        const z = W.browserSelections ?? [],
          K = new Set(z.map(G => G.browserId));
        W.browserSelections = [...z, ...H.browserSelections.filter(G => !K.has(G.browserId))];
      }
      _ ? _.submitMessage(e, {
        messageId: k ?? d,
        richText: n,
        context: W,
        ...(w ? {
          images: $
        } : {
          shouldCheckout: T,
          checkpointValidation: I
        }),
        modelConfig: u.data.modelConfig
      }) : y.composerChatService.submitChatMaybeAbortCurrent(u.data.composerId, e, {
        richText: n,
        bubbleId: d,
        contextOverride: W,
        shouldCheckout: T,
        checkpointValidation: I,
        modelOverride: M,
        maxModeOverride: P?.maxMode,
        skipFocusAfterSubmission: !0
      }), b({
        editingBubbleId: void 0,
        lastFocusedBubbleId: void 0
      });
    };
  if (w) {
    const $ = (h.images ?? []).filter(G => !s.includes(G.uuid)),
      H = new Map($.map(G => [G.uuid, G])),
      W = (await Promise.all(r.map(async G => {
        try {
          return await oPi(G, y.fileService);
        } catch (Y) {
          const Q = H.get(G.uuid);
          if (Q !== void 0) return Ypv(Q);
          S.error("background_composer", "Human row: failed to read kept image for cloud resubmit", Y instanceof Error ? Y : void 0, {
            imageUuid: G.uuid
          });
          return;
        }
      }))).filter(G => G !== void 0),
      z = new Set(r.map(G => G.uuid)),
      K = $.filter(G => !z.has(G.uuid)).map(Ypv).filter(G => G !== void 0);
    if (W.length !== r.length || K.length !== $.filter(G => !z.has(G.uuid)).length) {
      y.notificationService.error("Some images could not be attached. Remove them or try again.");
      return;
    }
    N([...W, ...K, ...i]);
    return;
  }
  let O = [];
  i.length > 0 && (O = await aPi(i, {
    fileService: y.fileService,
    environmentService: y.environmentService,
    workspaceContextService: y.workspaceContextService,
    pathService: y.pathService
  }));
  const U = [...r, ...O];
  y.composerDataService.getComposerBubble(u, d)?.context !== void 0 ? y.composerDataService.updateComposerBubbleSetStore(u, d, $ => $("context", "selectedImages", U)) : U.length > 0 && y.composerDataService.updateComposerBubbleSetStore(u, d, $ => $("context", {
    ...Ly(),
    selectedImages: U
  })), N();
}
var Kfw = L({
  "submitComposerHumanRowEdit.js"() {
    "use strict";

    E(), uAn(), IM(), XRl(), LJ(), JEt(), ZPe(), jm(), G6i();
  }
});
function Yfw(t, e) {
  const n = VZt(() => t.agents, []),
    i = vt(() => n().find(a => a.id === e) ?? t.getAgentHeader(e)),
    r = VZt(() => i()?.name, ""),
    s = VZt(() => i()?.isProject, !1);
  return vt(() => {
    const a = i();
    if (a !== void 0) return {
      isProjectRoot: s() && !a.subagentParentId?.trim(),
      name: r() || void 0
    };
  });
}
function Xfw(t, e) {
  const n = VZt(() => t.agents, []);
  return vt(() => {
    const i = e();
    return i === void 0 ? void 0 : (n().find(s => s.id === i) ?? t.getAgentHeader(i))?.subagentParentId?.trim() || void 0;
  });
}