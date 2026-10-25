function tNS() {
  var e = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    t = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (c) {
          return Promise.reject(c);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e: t,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var l = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(l).then(a, c);
          } else o |= 1;
        } catch (u) {
          return c(u);
        }
        if (o === 1) return s !== t ? Promise.reject(s) : Promise.resolve();
        if (s !== t) throw s;
      }
      function c(l) {
        return s = s !== t ? new e(l, s) : l, a();
      }
      return a();
    }
  };
}
var Omm = (e, t, n, i) => IS(() => {
    try {
      var r = tNS();
      const s = r.u(GT("renderComposerPane")),
        o = xr(),
        [a, c] = $t(!1);
      il(() => {
        if (o.composerEventService.isComposerServiceInitialized()) c(!0);else {
          const h = o.composerEventService.onDidComposerServiceFinishInitializing(() => {
            c(!0), h.dispose();
          });
        }
      });
      const l = yr(() => o.composerDataService.allComposersData.allComposers.find(u => u.composerId === i));
      return _e(Dt, {
        get when() {
          return a();
        },
        get fallback() {
          return _e(bra, {});
        },
        children: u => _e(JLS, {
          location: n,
          composerId: i,
          composerHeader: l
        })
      });
    } catch (s) {
      r.e = s;
    } finally {
      r.d();
    }
  }, e, t),
  Mtn = "workbench.editor.composer",
  jCr = new Set();
function nNS(e) {
  return jCr.has(e);
}
function iNS(e, t) {
  const n = jCr.has(e);
  return t ? n ? !1 : (jCr.add(e), !0) : n ? (jCr.delete(e), !0) : !1;
}
var _pa = class {
  constructor(e) {
    this.instantiationService = e;
  }
  canSerialize(e) {
    return e instanceof eS;
  }
  serialize(e) {
    if (e instanceof eS) return JSON.stringify(e.toJSON());
  }
  deserialize(e, t) {
    const {
        composerId: n,
        restoreInRegularEditorGroup: i
      } = JSON.parse(t),
      r = e.invokeFunction(c => c.get(_n)),
      s = e.invokeFunction(c => c.get(zr));
    if (!(!aI(r, s) && !(i === !0)) && n) return e.createInstance(eS, n);
  }
};
_pa = re([C(0, wt)], _pa);
var eS = class extends p0 {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this.composerId = e, this.composerDataService = t, this.reactiveStorageService = n, this.storageService = i, this.experimentService = r, this.editorGroupsService = s, this.editorService = o, this.layoutService = a, this.instantiationService = c, this.embeddedAuxBarEditorPartService = l, this.backgroundComposerDataService = u, this.nameListeners = this._register(new on()), this._onDidChangeLabelEmitter = this._register(new be({
      onWillAddFirstListener: () => this.setupNameListener(),
      onDidRemoveLastListener: () => this.nameListeners.clear()
    })), this.onDidChangeLabel = this._onDidChangeLabelEmitter.event, this.closeHandler = this;
  }
  isChatMaximized() {
    return !this.layoutService.isVisible("workbench.parts.editor", rn);
  }
  getTotalChatEditorCount() {
    let e = 0;
    const t = this.embeddedAuxBarEditorPartService.getPart();
    if (t) for (const n of t.groups) for (const i of n.editors) i instanceof eS && e++;
    return e;
  }
  isEmptyChat() {
    const e = this.composerDataService.getComposerDataIfLoaded(this.composerId);
    return e ? IFn(e) : !1;
  }
  showConfirm() {
    return !this.isChatMaximized() || !aI(this.storageService, this.experimentService) ? !1 : this.getTotalChatEditorCount() <= 1;
  }
  async confirm(e) {
    if (!aI(this.storageService, this.experimentService) || !this.isChatMaximized() || this.getTotalChatEditorCount() > 1 || this.isEmptyChat()) return 1;
    try {
      await this.instantiationService.invokeFunction(n => n.get(Hh)).createComposer({
        openInNewTab: !1,
        skipShowAndFocus: !0
      });
    } catch {}
    return 1;
  }
  get typeId() {
    return eS.ID;
  }
  get editorId() {
    return Mtn;
  }
  get resource() {
    return Brp(this.composerId);
  }
  get capabilities() {
    return 2;
  }
  toUntyped() {
    return {
      resource: this.resource,
      options: {
        override: Mtn
      }
    };
  }
  matches(e) {
    return super.matches(e) ? !0 : e instanceof eS && e.composerId === this.composerId;
  }
  isSubagent() {
    return !!Dsr(this.composerDataService, this.backgroundComposerDataService, this.composerId).isSubagent;
  }
  getName() {
    return this.composerDataService.getComposerTitle(this.composerId);
  }
  getIcon() {
    const e = Dsr(this.composerDataService, this.backgroundComposerDataService, this.composerId),
      t = e.isCloudAgent ? Oe.cloudTwo : Oe.chat;
    if (e.isSubagent) return Oe.chat;
    if (this.isEmptyChat() && !e.isGenerating && !e.isBlocked) return t;
    const n = cSr(e);
    return n.id === Oe.checkCircled.id ? t : n;
  }
  getLabelExtraClasses() {
    const e = [];
    return this.isEmptyChat() && e.push("composer-empty-chat"), nNS(this.composerId) && e.push("composer-finished-tab-unread"), e;
  }
  toJSON() {
    const e = this.editorGroupsService.getGroups(0).some(t => t.editors.some(n => n instanceof eS && n.composerId === this.composerId));
    return {
      composerId: this.composerId,
      restoreInRegularEditorGroup: e
    };
  }
  setupNameListener() {
    const e = new We();
    e.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => {
        const t = this.composerDataService.getComposerDataIfLoaded(this.composerId),
          n = E4n(this.composerDataService, this.composerId),
          i = n?.createdFromBackgroundAgent?.bcId;
        return `${t?.name ?? n?.name}|${t !== void 0}|${t?.status}|${!!n?.hasBlockingPendingActions}|${!!n?.isDraft}|${!!n?.isArchived}|${i}|${u2o(this.backgroundComposerDataService, i)}`;
      }],
      onChange: () => {
        this._onDidChangeLabelEmitter.fire();
      }
    })), e.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => {
        const t = this.composerDataService.getComposerDataIfLoaded(this.composerId),
          i = E4n(this.composerDataService, this.composerId)?.createdFromBackgroundAgent?.bcId;
        return x7h({
          backgroundComposerStatus: u2o(this.backgroundComposerDataService, i),
          loadedComposerStatus: t?.status
        });
      }],
      onChange: ({
        deps: t,
        prevDeps: n
      }) => {
        const i = t[0],
          r = n?.[0];
        if (i) {
          this.setUnreadFinishedTabState(!1);
          return;
        }
        r && !this.isActiveComposerEditorFocused() && this.setUnreadFinishedTabState(!0);
      }
    })), this.nameListeners.value = e;
  }
  clearUnreadFinishedTabState() {
    this.setUnreadFinishedTabState(!1);
  }
  setUnreadFinishedTabState(e) {
    iNS(this.composerId, e) && this._onDidChangeLabelEmitter.fire();
  }
  isActiveComposerEditorFocused() {
    return !!(this.editorService.activeEditor?.matches(this) && this.editorService.activeEditorPane?.hasFocus());
  }
  copy() {
    return this.instantiationService.createInstance(eS, this.composerId);
  }
};
eS.ID = sN, eS = re([C(1, Qs), C(2, Co), C(3, _n), C(4, zr), C(5, ys), C(6, hn), C(7, Vc), C(8, wt), C(9, Fte), C(10, iE)], eS);
var YAt = class extends jx {
  constructor(e, t, n, i, r, s, o, a) {
    super(YAt.ID, e, t, n), this._instantiationService = i, this.composerService = r, this.composerDataService = s, this.composerViewsService = o, this.reactiveStorageService = a, this._solidDisposable = this._register(new on()), this.inputDisposable = this._register(new on()), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => {
        const c = this._input?.resource?.path;
        if (c) return this.composerViewsService.getComposerLocation(c);
      }],
      onChange: ({
        deps: c,
        prevDeps: l
      }) => {
        const u = c[0],
          h = l?.[0];
        u && u !== h && this.dispose();
      }
    }));
  }
  createEditor(e) {
    this._register(this.onDidFocus(() => {
      const t = this._input;
      t instanceof eS && (this.composerDataService.setLastFocusedComposerId(t.composerId), t.clearUnreadFinishedTabState());
    }));
  }
  focus() {
    if (!this._input) return;
    this._input instanceof eS && this._input.clearUnreadFinishedTabState();
    const e = this._input.resource.path;
    this.composerViewsService.focus(e);
  }
  async setInput(e, t, n, i) {
    await super.setInput(e, {
      ...t,
      pinned: !0
    }, n, i), e.clearUnreadFinishedTabState();
    const r = e.resource.path,
      s = this.getContainer();
    if (!s) {
      this._solidDisposable.clear();
      return;
    }
    this._solidDisposable.value = Omm(s, this._instantiationService, "editor", r), this.inputDisposable.value = e.onWillDispose(() => {
      this._solidDisposable.clear();
    });
  }
  get minimumWidth() {
    return 300;
  }
  layout(e) {}
  getActionViewItem(e, t) {
    if (e.id !== zkt) return super.getActionViewItem(e, t);
    const n = this.group.id,
      i = () => this._input instanceof eS ? this._input.composerId : this._input?.resource?.path,
      r = i();
    class s extends lSr {
      render(a) {
        super.render(a), a.setAttribute(VMe, this._action.id), a.setAttribute("data-history-menu-alignment", "left-edge-below"), a.setAttribute("data-history-group-id", String(n)), r && a.setAttribute("data-history-composer-id", r), this.element && (this.element.setAttribute(VMe, this._action.id), this.element.setAttribute("data-history-menu-alignment", "left-edge-below"), this.element.setAttribute("data-history-group-id", String(n)), r && this.element.setAttribute("data-history-composer-id", r));
      }
    }
    return this._instantiationService.createInstance(s, void 0, e, {
      icon: !0,
      label: !1,
      ...t
    }, i);
  }
};
YAt.ID = Mtn, YAt = re([C(1, Gr), C(2, _n), C(3, wt), C(4, Hh), C(5, Qs), C(6, v_), C(7, Co)], YAt);
var bpa = class extends Ee {
  constructor(e) {
    super(), this.editor = e;
  }
};
bpa.ID = "editor.contrib.composer", EC(), h5h(), DA(), HNe(), p9(), WI(), dTt(), I(), uu(), Oit();
function Fmm(e) {
  const t = e?.toolFormerData;
  return t?.tool === ct.RUN_TERMINAL_COMMAND_V2 ? t : void 0;
}
function Bmm(e) {
  const t = Fmm(e);
  if (!t) return;
  const n = t.additionalData?.sessionId,
    i = t.additionalData?.status;
  if (n && (i === "running" || i === "loading") && !t.params?.isBackground) return n;
}
async function rNS(e, t) {
  const n = TDo(e, ct.RUN_TERMINAL_COMMAND_V2);
  if (n.length === 0) return [];
  const {
      bodies: i
    } = await t(n),
    r = [];
  for (const s of n) {
    const o = Bmm(i.get(s));
    o && r.push({
      bubbleId: s,
      sessionId: o
    });
  }
  return r;
}
I(), uu(), Vqt(), dTt(), Oit();
async function ypa(e, t, n) {
  const i = e.getComposerData(t);
  if (!i) return;
  const r = qM_(i.fullConversationHeadersOnly);
  if (r.length === 0) return;
  const s = await CKt(e, t, r),
    o = {
      updateComposerBubbleSetStore: e.updateComposerBubbleSetStore.bind(e),
      getComposerBubble: (a, c) => e.getComposerBubble(a, c) ?? s.bodies.get(c),
      getHandleIfLoaded: e.getHandleIfLoaded.bind(e)
    };
  for (let a = r.length - 1; a >= 0; a--) {
    const c = o.getComposerBubble(t, r[a]);
    if (!c) continue;
    const l = c.toolFormerData;
    if (!l || l.tool !== ct.TASK_V2) continue;
    const u = l.additionalData?.composerData;
    if (!u?.composerId) continue;
    const h = eer(o, t, c.bubbleId, u.composerId, l.params?.model);
    await n(h, c);
  }
}
I(), brt(), Xn(), Kw(), a9(), Yw(), Ty();
function Umm(e, t) {
  e.emit({
    type: "bugbotPickWorkspaceAndRetryDeeplinkRequested",
    payload: t
  });
}
function $mm(e) {
  const t = e?.repoOwner?.trim().toLowerCase(),
    n = e?.repoName?.trim().toLowerCase();
  if (!(!t || !n)) return `/${t}/${n}`;
}
function Hmm(e, t) {
  for (const n of e) {
    const i = a0(n);
    if (i.length > 0 && i.endsWith(t)) return !0;
  }
  return !1;
}
function Wmm(e, t) {
  if (e === void 0) return !1;
  const n = t.toLowerCase(),
    i = e.replace(/\.git$/i, "").toLowerCase();
  return i === n || i.endsWith(`/${n}`) || fcr(e)?.toLowerCase() === n;
}
var sNS = 1e4,
  oNS = "No full commit provider registered";
async function aNS(e) {
  const {
      folders: t,
      repoOwner: n,
      repoName: i,
      git: r,
      logError: s
    } = e,
    o = `${n}/${i}`.toLowerCase();
  if (t.length > 0) try {
    await r.waitForGitContextProvider(sNS);
  } catch (a) {
    s("[composer] Timed out waiting for the git context provider before Bugbot workspace lookup", a);
  }
  for (const a of t) {
    const c = a.uri.scheme === "file" ? a.uri.fsPath : a.uri.path;
    try {
      const l = await r.getGitUpstreamURL(c);
      if (Wmm(l, o)) return a;
    } catch (l) {
      if (l instanceof Error && l.message === oNS) {
        s("[composer] Git context provider was not registered during Bugbot workspace lookup", l);
        return;
      }
    }
  }
}
function cNS(e, t) {
  const n = $mm(t);
  if (!n) return;
  let i;
  for (const r of e) {
    if (!(r.source === "cloud" && r.subagentParentId === void 0)) continue;
    const o = RNe(r.trackedGitRepos.value);
    Hmm(o, n) && (i === void 0 || r.lastUpdatedAt.value > i.lastUpdatedAt.value) && (i = r);
  }
  return i?.environment.value;
}
function Gmm(e, t, n) {
  const i = $mm(t);
  if (i) {
    const r = e.findMaterializedLocalWorkspace((o, a) => Hmm(a, i));
    if (r) return r;
    const s = cNS(n, t);
    if (s) return s;
  }
  return e.getFallbackWorkspaceIdentifier();
}
async function jmm(e, t, n, i) {
  const r = e.get(Hh),
    s = e.get(Gn);
  if (!t) {
    const c = await n(r);
    return i && (await Promise.resolve(i(c))), c;
  }
  const o = e.get(oz);
  let a;
  try {
    a = await o.createWorkspaceReference(t, P1.Uri | P1.Composer);
    const l = await a.object.instantiationService.invokeFunction(u => n(u.get(Hh)));
    return i && (await Promise.resolve(i(l))), l;
  } catch (c) {
    s.warn("[bugbot deeplink] Failed to route Bugbot deeplink into Glass workspace", c);
    const l = await n(r);
    return i && (await Promise.resolve(i(l))), l;
  } finally {
    a?.dispose();
  }
}
VNe(), I(), nt();
var Spa = Zu("glassWorkspacesService");
YG(), I(), aT(), Qt(), NQi();
async function lNS(e, t, n) {
  const {
      fileDialogService: i,
      notificationService: r,
      pathService: s
    } = n,
    o = LQi(t),
    a = await uNS(o, {
      fileDialogService: i,
      pathService: s
    });
  if (a) {
    await e(a);
    try {
      const c = await s.userHome({
          preferLocal: !0
        }),
        l = Let(a.fsPath, c.fsPath);
      r.info(`Chat exported to ${l}`);
    } catch {
      r.info("Chat exported");
    }
  }
}
async function uNS(e, t) {
  const {
      fileDialogService: n,
      pathService: i
    } = t,
    s = `cursor_chat_${dNS(LQi(e))}.json`,
    o = await i.userHome({
      preferLocal: !0
    }),
    a = Ae.joinPath(o, "Downloads"),
    c = Ae.joinPath(a, s);
  return n.showSaveDialog({
    saveLabel: "Export",
    title: "Export Chat",
    defaultUri: c,
    filters: [{
      name: "Cursor Chat",
      extensions: ["json"]
    }]
  });
}
function dNS(e) {
  return e.toLowerCase().replace(/[^a-z0-9]/g, "_").replace(/_+/g, "_").substring(0, 32).replace(/^_+|_+$/g, "") || "chat";
}
Tg(), ZG(), I(), fm(), rl(), wo(), I1(), $i(), qp(), $u(), $I(), Su(), If(), Ks();
var hNS = [{
  label: "Team",
  value: L2.TEAM,
  description: "All team members can access"
}, {
  label: "Public",
  value: L2.PUBLIC,
  description: "Anyone with the link can access"
}];
function pNS(e, t) {
  return hNS.filter(n => e !== void 0 ? (t?.allowedVisibilities ?? []).includes(n.value) : n.value === L2.PUBLIC);
}
function mNS(e, t) {
  if (!Jst()) return {
    success: !1,
    reason: "Share feature is not available in local mode."
  };
  const n = e.get(Qs),
    i = e.get(Xs),
    r = e.get(kw),
    s = e.get(hn);
  if (!e.get(zr).checkFeatureGate("shared_chats", {
    disableExposureLog: !1
  })) return {
    success: !1,
    reason: "This feature is not available."
  };
  const a = i.membershipType();
  if (a === Ji.FREE || a === Ji.FREE_TRIAL) return {
    success: !1,
    reason: "Share feature is only available for Pro, Business, and Enterprise users."
  };
  if (i.granularPrivacyModeRawEnum() === bl.NO_STORAGE) return {
    success: !1,
    reason: "Share feature requires data storage. Please adjust your privacy settings to enable sharing."
  };
  const l = r.getCached().sharedConversationSettings,
    u = i.getTeamId();
  if (u !== void 0 && l?.enabled !== !0) return {
    success: !1,
    reason: "Shared conversations are disabled for your team."
  };
  let h = t;
  if (!h) {
    const f = s.activeEditor;
    f instanceof eS && (h = f?.resource?.path);
  }
  h || (h = n.selectedComposerId), h && (h = n.resolveComposerIdToSelected(h));
  const p = h ? n.getComposerDataIfLoaded(h) : void 0;
  if (!p) return {
    success: !1,
    reason: "No chat found to share"
  };
  const g = pNS(u, l);
  return g.length === 0 ? {
    success: !1,
    reason: "No visibility options are available. Please contact your team admin."
  } : {
    success: !0,
    composerId: h,
    composerData: p,
    visibilityOptions: g,
    teamId: u
  };
}
function gNS(e) {
  return e.find(t => t.value === L2.PUBLIC)?.value ?? e[0]?.value ?? L2.PUBLIC;
}
function fNS(e) {
  return e.find(t => t.value === L2.TEAM)?.value ?? e[0]?.value ?? L2.PUBLIC;
}
function vNS(e) {
  return e.some(t => t.value === L2.TEAM) && e.some(t => t.value === L2.PUBLIC);
}
function VCr(e) {
  return e === L2.TEAM ? "Share with team" : "Public link";
}
function XAt(e, t) {
  return e === L2.TEAM ? t ? `Anyone in ${t} can view this transcript.` : "Anyone on your team can view this transcript." : "Anyone with the link can view this transcript.";
}
function Lqn(e, t) {
  return e === "private" ? "Only you can view this transcript." : XAt(e === "team" ? L2.TEAM : L2.PUBLIC, t);
}
function _NS(e, t) {
  return t ? e === L2.TEAM ? "team" : "public" : "private";
}
function bNS(e) {
  return e === "team" ? L2.TEAM : L2.PUBLIC;
}
function Vmm(e) {
  const t = e.websiteUrl.replace(/\/$/, ""),
    n = encodeURIComponent(e.shareId);
  return e.visibility === L2.PUBLIC ? `${t}/s/${n}` : `${t}/dashboard/shared-chats?shareId=${n}`;
}
function yNS(e) {
  return e instanceof Wo && e.code === ps.NotFound;
}
var qmm = "Share exceeds content limits";
function SNS(e) {
  if (!(e instanceof Wo) || e.code !== ps.InvalidArgument) return !1;
  if (e.rawMessage.includes(qmm)) return !0;
  try {
    return e.findDetails(Mb).some(t => (t.details?.detail ?? "").includes(qmm));
  } catch {
    return !1;
  }
}
function kNS(e) {
  return e instanceof Error && e.message === "No content to share" ? "Failed to share transcript. Agent conversation is empty." : SNS(e) ? "This chat is too large to share. Try sharing a shorter chat." : "Failed to share transcript. Try again later.";
}
function wNS(e) {
  return e.map(t => {
    const n = Ktt(t.toolFormerData);
    let i = t.text;
    return i.trim().length === 0 && n !== void 0 && (i = n.message), {
      ...t,
      text: i,
      toolFormerData: void 0,
      images: [],
      toolResults: t.toolResults?.map(r => ({
        ...r,
        images: []
      })),
      notepads: t.notepads?.map(r => ({
        ...r,
        images: []
      }))
    };
  });
}
I();
var zmm = 28;
function CNS(e) {
  const t = e.trim() || "Untitled Chat";
  return t.length <= zmm ? `Share "${t}"` : `Share "${t.slice(0, zmm - 1)}\u2026"`;
}
one(), I(), Si(), qm(), uu(), sd(), Na(), Vn(), Ks(), WR(), g9(), I();
var ZAt = (e => (e.ASK_EVERY_TIME = "ask_every_time", e.USE_ALLOWLIST = "use_allowlist", e.SMART_AUTO = "smart_auto", e.RUN_EVERYTHING = "run_everything", e))(ZAt || {});
rl(), DA(), WI(), one();
function TNS(e) {
  switch (e) {
    case ZAt.ASK_EVERY_TIME:
      return "Ask Every Time";
    case ZAt.USE_ALLOWLIST:
      return "Allowlist";
    case ZAt.SMART_AUTO:
      return "Auto";
    case ZAt.RUN_EVERYTHING:
      return "Run Everything";
    default:
      return e;
  }
}
function ENS(e, t) {
  if (e === ZAt.USE_ALLOWLIST) return lNo(t);
}
async function kpa(e, t, n) {
  const i = e.get(Qs),
    r = e.get(zr),
    s = e.get(yz),
    o = e.get(PC),
    a = e.get(v_),
    c = e.get(m0),
    l = e.get(_n),
    u = e.get(Co),
    h = n ?? i.getHandleIfLoaded(i.resolveComposerIdToSelected(i.selectedComposerId));
  if (!h) return;
  const p = i.getComposerCapability(h, fs.TOOL_FORMER);
  if (!p) return;
  const g = p.getPendingUserDecisionGroup()(),
    f = ymm(g);
  if (!f) return;
  if (f.clientSideTool !== ct.RUN_TERMINAL_COMMAND_V2) {
    if (!bmm(f.clientSideTool)) return;
    const O = t === "skip" ? "skip" : t === "allowlist" ? "allowlist" : "run";
    npm({
      composerDataHandle: h,
      composerDataService: i,
      toolCallHumanReviewService: s,
      reactiveStorageService: u
    }).onApprovalDecision(f.toolCallId, O), a.focus(h.composerId, !0);
    return;
  }
  const v = f,
    b = p.getBubbleIdByToolCallId(v.toolCallId);
  if (!b) return;
  const y = s.getTerminalReviewModelForBubble(h, b);
  if (!y) return;
  const w = y.getHumanReviewData();
  if (w?.status !== pg.REQUESTED) return;
  const E = () => a.focus(h.composerId, !0);
  if (t === "skip") {
    y.setSelectedOption(cT.SKIP);
    return;
  }
  if (t === "run") {
    y.setSelectedOption(cT.RUN), E();
    return;
  }
  if ((w.candidatesForAllowlist ?? []).length === 0) return;
  const A = o.getComposerFullAutoRun(h.composerId),
    M = o.getComposerAutoRun(h.composerId),
    D = u.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1,
    L = ph(l, "sandboxSupported") === !0 && r.checkFeatureGate("composer_sandbox_settings_visible", {
      disableExposureLog: !0
    }) && !D && lE().sandboxingControls?.sandboxing !== "disabled";
  if (!A) {
    if (!M) {
      if (!r.checkFeatureGate("allowlist_in_ask_every_time_mode", {
        disableExposureLog: !1
      }) || (await Jrr({
        prettyDialogService: c
      })) === "cancelled") return;
      const F = ZAt.USE_ALLOWLIST,
        H = ENS(F, L),
        B = TNS(F),
        G = L ? "Enable Sandboxing" : `Enable ${B}`;
      if (H && (await c.openDialog({
        title: G,
        primaryButton: {
          id: "continue",
          label: "Continue"
        },
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        },
        dialogIcon: Oe.info,
        dialogIconColor: "var(--cursor-text-secondary)",
        message: H
      })) === "cancel" || !(y.getHumanReviewData()?.status === pg.REQUESTED)) return;
      o.setComposerAutoRun(!0), o.setComposerFullAutoRun(!1), o.setComposerSmartModeAutoRun(!1), L && Lv(l, "sandboxAutoRunSettingEnabled", !0), y.setSelectedOption(cT.ALLOWLIST_COMMANDS), E();
      return;
    }
    y.setSelectedOption(cT.ALLOWLIST_COMMANDS), E();
  }
}
CC();
var Nqn = "navigation",
  Kmm = class extends vt {
    constructor() {
      super({
        id: Vkt,
        title: {
          value: "Open Chat",
          original: "Open Chat"
        }
      });
    }
    async run(e, t, n) {
      if (e.get(nr).isGlass) {
        if (t !== void 0) return;
        await e.get(Wn).executeCommand(h6n);
        return;
      }
      const r = e.get(Hh),
        s = e.get(v_),
        o = e.get(Qs),
        a = e.get(PC),
        c = e.get(Git),
        l = e.get(vT),
        u = e.get(iE),
        h = e.get(Fne),
        p = e.get(Af),
        g = e.get(Wn),
        f = e.get(Yo);
      if (l.bcIdForThisWindow()) {
        if (l.isFocused()) l.hideAndBlur();else {
          const j = p.getActiveInstance()?.hasFocus ?? !1;
          l.insertSelectionIntoBackgroundComposerFollowUp({
            origin: j ? "terminal" : "editor"
          }), l.showAndFocus();
        }
        return;
      }
      let b = o.selectedComposerId;
      const y = G => o.getComposerDataIfLoaded(G) ?? o.allComposersData.allComposers.find(j => j.composerId === G),
        w = y(b);
      if (w && o7(w)) {
        const G = o.selectedComposerIds.filter(K => K !== b),
          j = new Set(G),
          q = o.getLastFocusedComposerIds().filter(K => j.has(K)),
          z = G.filter(K => !q.includes(K)),
          Y = [...q, ...z],
          Z = Y.find(K => {
            if (s.getComposerLocation(K) !== "pane") return !1;
            const Q = y(K);
            return Q ? !o7(Q) : !1;
          }),
          X = Y.find(K => {
            const Q = y(K);
            return Q ? !o7(Q) : !1;
          });
        b = Z ?? X ?? b;
      }
      const E = o.getHandleIfLoaded(b) ?? (await o.getComposerHandleById(b));
      if (!E) {
        await g.executeCommand(rbe);
        return;
      }
      const x = a.getComposerUnifiedMode(b),
        A = r.isComposerConversationEmpty(b),
        M = s.isFocused(b);
      t !== void 0 && t !== x && s.isFocused(o.selectedComposerId) && (n = {
        neverClose: !0
      });
      const L = o.getComposerData(E),
        O = !!L?.createdFromBackgroundAgent?.bcId && L.createdFromBackgroundAgent.shouldStreamMessages,
        F = u.data.backgroundComposerFollowUpInputBoxDelegate;
      if (O && F.isFocused()) {
        u.focusBackgroundComposerFollowUp();
        return;
      }
      if (O && s.isShowing(b)) {
        u.focusBackgroundComposerFollowUp();
        return;
      }
      if (s.isFocused(b) && n?.neverClose !== !0) {
        try {
          f.trackEvent("composer.close_chat_sidebar", {
            source: "keyboard_shortcut"
          });
        } catch {}
        s.getComposerLocation(b) === "editor" ? await h.hideChatEditorGroup() : s.hideAndBlur(b);
        return;
      } else if (s.isPrevBubbleFocused(b)) if (t && x !== t) o.updateComposerData(E, {
        unifiedMode: t
      });else {
        s.focus(b, !0), o.updateComposerDataSetStore(E, G => G("editingBubbleId", void 0)), c.checkoutToLatest(E);
        return;
      }
      const H = s.getDefaultLocation();
      if (t === "background" && x !== "background" && !A) {
        await r.createComposer({
          openInNewTab: !0,
          insertSelection: !0,
          view: H
        });
        return;
      }
      if (t === "debug" && !A) {
        const G = await r.createComposer({
          openInNewTab: !0,
          insertSelection: !0,
          view: H
        });
        if (G?.composerId) {
          const j = o.getHandleIfLoaded(G.composerId);
          j && a.setComposerUnifiedMode(j, "debug");
        }
        return;
      }
      if (t === "debug" && A) {
        await r.openComposer(b, {
          insertSelection: !0,
          view: H
        });
        const G = o.getHandleIfLoaded(b);
        G && a.setComposerUnifiedMode(G, "debug");
        return;
      }
      const B = !s.isShowing(b) && o.selectedComposerIds.includes(b) && (L?.context?.selections?.length ?? 0) + (L?.context?.terminalSelections?.length ?? 0) > 0;
      await r.openComposer(b, {
        insertSelection: !B,
        ...(M ? {
          unifiedMode: t
        } : {}),
        view: H
      });
    }
  };
re([Zs(Vkt)], Kmm.prototype, "run", null), xi.registerCommand("deeplink.prompt.prefill", async (e, t) => {
  const n = e.get(Hh),
    i = e.get(v_),
    r = e.get(m0),
    s = e.get(Yo),
    o = e.get(Qy),
    a = e.get(PC),
    c = e.get(gb),
    u = e.get(nr).isGlass ? e.get(dae) : void 0,
    h = crypto.randomUUID(),
    {
      internalUnifiedMode: p,
      unifiedModeLabel: g,
      isValidRequestedMode: f
    } = uOy(t.mode, a.getAllModes()),
    v = f ? dOy(t.text ?? "", t.mode) : t.text ?? "",
    b = v.trim().length > 0,
    y = v.length,
    w = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v)).then(D => Array.from(new Uint8Array(D)).map(L => L.toString(16).padStart(2, "0")).join(""));
  s.trackEvent("deeplink.opened", {
    type: "prompt",
    correlationId: h,
    promptLength: y,
    promptHash: w
  });
  const E = [{
    message: p === "agent" ? "This will create a new chat with the following prompt:" : `This will create a new chat in ${g} mode with the following prompt:`
  }, {
    message: v,
    className: T1i
  }];
  if (b && E.push({
    message: "Review this external prompt carefully before proceeding",
    type: "callout",
    icon: Oe.warningTwo,
    iconColor: "var(--vscode-editorWarning-foreground)"
  }), (await r.openDialog({
    title: p === "agent" ? "Create chat with prompt" : `Create ${g} chat with prompt`,
    message: E,
    width: "min(520px, calc(100vw - 64px))",
    dialogClass: "pretty-dialog-modal--no-top-margin",
    dialogParentClass: "pretty-dialog-parent--center",
    primaryButton: {
      id: "create",
      label: "Create Chat"
    },
    cancelButton: {
      id: "cancel",
      label: "Cancel"
    }
  })) !== "create") {
    s.trackEvent("deeplink.declined", {
      type: "prompt",
      correlationId: h,
      promptHash: w
    });
    return;
  }
  if (s.trackEvent("deeplink.accepted", {
    type: "prompt",
    correlationId: h,
    promptHash: w
  }), u) {
    hOy(u, v, p);
    return;
  }
  const A = await n.createComposer({
    unifiedMode: p,
    partialState: {
      unifiedMode: p,
      text: v,
      richText: v,
      analyticsMetadata: {
        source: "deeplink",
        correlationId: h,
        promptHash: w
      }
    },
    openInNewTab: !0
  });
  if (!A) {
    c.error("[composer] Failed to create composer for deeplink prefill");
    return;
  }
  const M = A.composerId;
  o.fireShouldForceText({
    composerId: M
  }), await i.showAndFocus(M);
}), xi.registerCommand("workbench.action.chat.open", async (e, t) => {
  const n = e.get(Hh),
    i = e.get(v_),
    r = e.get(Qy),
    s = e.get(gb),
    o = typeof t == "string" ? t : t?.query,
    a = await n.createComposer({
      partialState: o ? {
        text: o,
        richText: o
      } : void 0,
      openInNewTab: !0
    });
  if (!a) {
    s.error("[composer] Failed to create composer for workbench.action.chat.open");
    return;
  }
  const c = a.composerId;
  o && r.fireShouldForceText({
    composerId: c
  }), await i.showAndFocus(c);
}), Ye(Kmm);
var Ymm = class extends vt {
  constructor() {
    super({
      id: qYs,
      title: {
        value: "Developer: Test Chat Open with Prompt",
        original: "Developer: Test Chat Open with Prompt"
      },
      category: Kn.Developer,
      f1: !0,
      precondition: he.or(wg, sy)
    });
  }
  async run(e) {
    const t = e.get(Wn),
      i = await e.get(Vs).input({
        prompt: "Enter a test prompt to send to chat.open",
        placeHolder: 'e.g., "Help me refactor this code"',
        value: "This is a test prompt from workbench.action.chat.open"
      });
    i && (await t.executeCommand(DBu, {
      query: i
    }));
  }
};
re([Zs(qYs)], Ymm.prototype, "run", null), Ye(Ymm);
var INS = class extends vt {
  constructor() {
    super({
      id: PBu,
      title: {
        value: "Test Composer Notification",
        original: "Test Composer Notification"
      },
      category: Kn.Developer,
      f1: !0,
      precondition: he.or(wg, sy)
    });
  }
  async run(e) {
    const t = e.get(Vs),
      n = e.get(Qtt),
      r = e.get(Qs).selectedComposerId;
    if (!r) return;
    const s = [{
        label: "MCP Notification",
        value: jw.MCP
      }, {
        label: "Network Access Notification",
        value: jw.NetworkAccess
      }, {
        label: "GitHub Auth Notification",
        value: jw.GitHubAuth
      }, {
        label: "Mode Nudge - Plan (nudge variant)",
        value: "mode_nudge_plan"
      }, {
        label: "Mode Nudge - Debug (nudge variant)",
        value: "mode_nudge_debug"
      }, {
        label: "Mode Control - Plan (control variant)",
        value: "mode_control_plan"
      }, {
        label: "Mode Control - Debug (control variant)",
        value: "mode_control_debug"
      }, {
        label: "Clear Notification",
        value: "clear"
      }],
      o = await t.pick(s.map(a => ({
        label: a.label,
        value: a.value
      })), {
        placeHolder: "Select notification type to test"
      });
    if (o) switch (o.value) {
      case jw.MCP:
        n.showNotification({
          type: jw.MCP,
          composerId: r,
          url: "https://example.com/test-mcp-server",
          mcpInfo: {
            name: "Test MCP Server",
            description: "This is a test MCP notification for development",
            icon: "",
            endpoint: "https://example.com/mcp",
            isFeatured: !1
          },
          priority: WLe.ACTION
        });
        break;
      case jw.NetworkAccess:
        n.showNotification({
          type: jw.NetworkAccess,
          composerId: r
        });
        break;
      case jw.GitHubAuth:
        n.showNotification({
          type: jw.GitHubAuth,
          composerId: r,
          prUrl: "https://github.com/test/repo/pull/123",
          repository: "test/repo"
        });
        break;
      case "mode_nudge_plan":
        n.showNotification({
          type: jw.ModeNudge,
          composerId: r,
          suggestedMode: "plan",
          variant: "nudge",
          priority: WLe.INFO
        });
        break;
      case "mode_nudge_debug":
        n.showNotification({
          type: jw.ModeNudge,
          composerId: r,
          suggestedMode: "debug",
          variant: "nudge",
          priority: WLe.INFO
        });
        break;
      case "mode_control_plan":
        n.showNotification({
          type: jw.ModeNudge,
          composerId: r,
          suggestedMode: "plan",
          variant: "control",
          priority: WLe.INFO
        });
        break;
      case "mode_control_debug":
        n.showNotification({
          type: jw.ModeNudge,
          composerId: r,
          suggestedMode: "debug",
          variant: "control",
          priority: WLe.INFO
        });
        break;
      case "clear":
        n.clearNotification();
        break;
    }
  }
};
Ye(INS);