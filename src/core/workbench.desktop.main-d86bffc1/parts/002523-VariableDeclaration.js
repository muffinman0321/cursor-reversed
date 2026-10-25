var vjn = class extends GW {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(t), this.groupView = e, this.configurationService = n, this.instantiationService = i, this.editorService = r, this.editorGroupService = s, this.treeViewsDragAndDropService = o, this.contextService = a, this.reactiveStorageService = c, this.composerDataService = l, this.composerService = u, this.composerViewsService = h, this.backgroundComposerService = p, this.chatEditorGroupService = g, this.analyticsService = f, this.editorTransfer = SA.getInstance(), this.groupTransfer = SA.getInstance(), this.treeItemsTransfer = SA.getInstance(), this.compositeTransfer = SA.getInstance(), this.viewTransfer = SA.getInstance(), this.bcTransfer = SA.getInstance(), this.fgComposerTransfer = SA.getInstance(), this.cleanupOverlayScheduler = this._register(new sc(() => this.dispose(), 300)), this.enableDropIntoEditor = Izp(this.configurationService) && this.isDropIntoActiveEditorEnabled(), this.create();
  }
  get disposed() {
    return !!this._disposed;
  }
  create() {
    const e = this.getOverlayOffsetHeight(),
      t = this.container = ze("div", {
        id: vjn.OVERLAY_ID
      });
    t.style.top = `${e}px`, this.groupView.element.appendChild(t), this.groupView.element.classList.add("dragged-over"), this._register(en(() => {
      t.remove(), this.groupView.element.classList.remove("dragged-over");
    })), this.overlay = ze(".editor-group-overlay-indicator"), t.appendChild(this.overlay), this.enableDropIntoEditor && (this.dropIntoPromptElement = D0i(k(3676, null, Di ? "\u21E7" : "Shift"), {}), this.dropIntoPromptElement.classList.add("editor-group-overlay-drop-into-prompt"), this.overlay.appendChild(this.dropIntoPromptElement)), this.registerListeners(t), this.updateStyles();
  }
  updateStyles() {
    const e = al(this.overlay);
    e.style.backgroundColor = this.getColor(EEt) || "";
    const t = this.getColor(qb);
    if (e.style.outlineColor = t || "", e.style.outlineOffset = t ? "-2px" : "", e.style.outlineStyle = t ? "dashed" : "", e.style.outlineWidth = t ? "2px" : "", this.dropIntoPromptElement) {
      this.dropIntoPromptElement.style.backgroundColor = this.getColor(Kip) ?? "", this.dropIntoPromptElement.style.color = this.getColor(zip) ?? "";
      const n = this.getColor(Yip);
      n ? (this.dropIntoPromptElement.style.borderWidth = "1px", this.dropIntoPromptElement.style.borderStyle = "solid", this.dropIntoPromptElement.style.borderColor = n) : this.dropIntoPromptElement.style.borderWidth = "0";
    }
  }
  registerListeners(e) {
    this._register(new BW(e, {
      onDragOver: t => {
        if (this.enableDropIntoEditor && xzp(t)) {
          this.dispose();
          return;
        }
        const n = Jae() || UIe(),
          i = ua().document.elementsFromPoint(t.clientX, t.clientY),
          r = i.find(g => g.classList.contains("full-input-box"));
        if (!n && r && r.querySelector(".aislash-editor-input")) {
          const f = new DragEvent(t.type, t);
          r.dispatchEvent(f), this.hideOverlay();
          return;
        }
        const s = i.find(g => g.className === "aislash-editor-input");
        if (!n && s) {
          const g = new DragEvent(t.type, t);
          s.dispatchEvent(g), this.hideOverlay();
          return;
        }
        const o = this.groupTransfer.hasData(GF.prototype),
          a = this.editorTransfer.hasData(sI.prototype),
          c = this.compositeTransfer.hasData(sSe.prototype),
          l = this.viewTransfer.hasData(eOe.prototype),
          u = Jae();
        !a && !o && !c && !l && !u && t.dataTransfer && (t.dataTransfer.dropEffect = "copy");
        let h = !0;
        if (o) h = this.isCopyOperation(t);else if (a) {
          const g = this.editorTransfer.getData(sI.prototype);
          Array.isArray(g) && g.length > 0 && (h = this.isCopyOperation(t, g[0].identifier));
        }
        if (!h) {
          const g = this.findSourceGroupView();
          if (g === this.groupView && (o || a && g.count < 2)) {
            this.hideOverlay();
            return;
          }
        }
        let p = !!this.editorGroupService.partOptions.splitOnDragAndDrop;
        this.isToggleSplitOperation(t) && (p = !p), this.positionOverlay(t.offsetX, t.offsetY, o, p), this.cleanupOverlayScheduler.isScheduled() && this.cleanupOverlayScheduler.cancel();
      },
      onDragLeave: t => this.dispose(),
      onDragEnd: t => this.dispose(),
      onDrop: t => {
        const n = Jae() || UIe(),
          i = ua().document.elementsFromPoint(t.clientX, t.clientY),
          r = i.find(o => o.classList.contains("full-input-box"));
        if (!n && r && (t.preventDefault(), r.querySelector(".aislash-editor-input"))) {
          const a = new DragEvent(t.type, t);
          r.dispatchEvent(a), this.hideOverlay(), this.dispose();
          return;
        }
        const s = i.find(o => o.className === "aislash-editor-input");
        if (!n && s) {
          const o = new DragEvent(t.type, t);
          s.dispatchEvent(o), this.hideOverlay(), this.dispose();
          return;
        }
        Xc.stop(t, !0), this.dispose(), this.currentDropOperation && this.handleDrop(t, this.currentDropOperation.splitDirection);
      }
    })), this._register(Yt(e, On.MOUSE_OVER, () => {
      this.cleanupOverlayScheduler.isScheduled() || this.cleanupOverlayScheduler.schedule();
    }));
  }
  isDropIntoActiveEditorEnabled() {
    return !!this.groupView.activeEditor?.hasCapability(128);
  }
  findSourceGroupView() {
    if (this.groupTransfer.hasData(GF.prototype)) {
      const e = this.groupTransfer.getData(GF.prototype);
      if (Array.isArray(e) && e.length > 0) return this.editorGroupService.getGroup(e[0].identifier);
    } else if (this.editorTransfer.hasData(sI.prototype)) {
      const e = this.editorTransfer.getData(sI.prototype);
      if (Array.isArray(e) && e.length > 0) return this.editorGroupService.getGroup(e[0].identifier.groupId);
    }
  }
  async handleDrop(e, t) {
    const n = () => {
      let i;
      return typeof t == "number" ? i = this.editorGroupService.addGroup(this.groupView, t) : i = this.groupView, i;
    };
    if (this.groupTransfer.hasData(GF.prototype)) {
      const i = this.groupTransfer.getData(GF.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = this.editorGroupService.getGroup(i[0].identifier);
        if (r) {
          if (typeof t != "number" && r === this.groupView) return;
          const s = r.editors.length > 0 && r.editors.every(a => Rpe(a.typeId));
          let o;
          if (typeof t == "number") {
            if (this.isCopyOperation(e) ? o = this.editorGroupService.copyGroup(r, this.groupView, t) : o = this.editorGroupService.moveGroup(r, this.groupView, t), o && s) {
              const a = this.editorGroupService.getSize(o);
              this.editorGroupService.setSize(o, {
                width: hWt,
                height: a.height
              });
            }
            o && this.isChatGroup(r.id) && this.trackChatPaneSplitIfNeeded("chat_editor_group", t, o.id);
          } else {
            let a;
            this.isCopyOperation(e) && (a = {
              mode: 0
            }), this.editorGroupService.mergeGroup(r, this.groupView, a);
          }
          this.trackChatDraggedToEditorIfNeeded(r.id, (o ?? this.groupView).id, "editor_drop_target"), o && this.editorGroupService.activateGroup(o);
        }
        this.groupTransfer.clearData(GF.prototype);
      }
    } else if (this.editorTransfer.hasData(sI.prototype)) {
      const i = this.editorTransfer.getData(sI.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = i,
          s = i[0].identifier,
          o = this.editorGroupService.getGroup(s.groupId);
        if (o) {
          const a = this.isCopyOperation(e, s);
          let c;
          const l = r.some(u => Rpe(u.identifier.editor.typeId));
          if (this.editorGroupService.partOptions.closeEmptyGroups && o.count === 1 && typeof t == "number" && !a) c = this.editorGroupService.moveGroup(o, this.groupView, t);else {
            if (c = n(), o === c) return;
            if (l && typeof t == "number") {
              const h = this.editorGroupService.getSize(c);
              this.editorGroupService.setSize(c, {
                width: hWt,
                height: h.height
              });
            }
            const u = clr(this.groupView, r.map(h => h.identifier.editor));
            if (l) for (const h of u) a ? o.copyEditor(h.editor, c, h.options) : o.moveEditor(h.editor, c, h.options);else a ? o.copyEditors(u, c) : o.moveEditors(u, c);
          }
          c && (typeof t == "number" && this.isChatGroup(o.id) && this.trackChatPaneSplitIfNeeded("chat_editor_group", t, c.id), this.trackChatDraggedToEditorIfNeeded(o.id, c.id, "editor_drop_target")), c.focus();
        }
        this.editorTransfer.clearData(sI.prototype);
      }
    } else if (this.treeItemsTransfer.hasData(Qye.prototype)) {
      const i = this.treeItemsTransfer.getData(Qye.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = [];
        for (const s of i) {
          const o = await this.treeViewsDragAndDropService.removeDragOperationTransfer(s.identifier);
          if (o) {
            const a = await M2p(o);
            r.push(...a.map(c => ({
              ...c,
              options: {
                ...c.options,
                pinned: !0
              }
            })));
          }
        }
        r.length && this.editorService.openEditors(r, n(), {
          validateTrust: !0
        });
      }
      this.treeItemsTransfer.clearData(Qye.prototype);
    } else if (this.compositeTransfer.hasData(sSe.prototype)) {
      const i = this.compositeTransfer.getData(sSe.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = i[0].id;
        if (r.startsWith("workbench.panel.aichat")) {
          const o = yn.as(Am.ViewContainersRegistry).get(r);
          if (o) {
            const a = this.composerDataService.getComposerIdFromViewContainer(o);
            a && (await this.handleComposerDrop(a, n, !0, t));
          }
        }
      }
      this.compositeTransfer.clearData(sSe.prototype);
    } else if (this.viewTransfer.hasData(eOe.prototype)) {
      const i = this.viewTransfer.getData(eOe.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const s = i[0].id.match(/^workbench\.view\.composer\.pane\.(.+)$/);
        if (s) {
          const o = s[1];
          await this.handleComposerDrop(o, n, !0, t);
        }
      }
      this.viewTransfer.clearData(eOe.prototype);
    } else if (this.bcTransfer.hasData(IOe.prototype)) {
      const i = this.bcTransfer.getData(IOe.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = i[0].bcId,
          s = n();
        this.editorGroupService.activateGroup(s), await this.backgroundComposerService.openBackgroundComposerAsChat(r, {
          targetGroup: s
        });
      }
      this.bcTransfer.clearData(IOe.prototype);
    } else if (this.fgComposerTransfer.hasData(ame.prototype)) {
      const i = this.fgComposerTransfer.getData(ame.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = i[0].composerId;
        await this.handleComposerDrop(r, n, !1, t);
      }
      this.fgComposerTransfer.clearData(ame.prototype);
    } else this.instantiationService.createInstance(qIt, {
      allowWorkspaceOpen: !Fl || EMe(this.contextService.getWorkspace())
    }).handleDrop(e, Ii(this.groupView.element), () => n(), r => r?.focus());
  }
  async handleComposerDrop(e, t, n, i) {
    const r = t();
    this.editorGroupService.activateGroup(r), r.id !== this.groupView.id && this.trackChatPaneSplitIfNeeded("pane", i, r.id), this.isChatGroup(r.id) || this.analyticsService.trackEvent("composer.drag_to_editor", {
      source: "pane",
      target: "editor_drop_target"
    }), await this.composerService.handleOpenComposerEditor(e, {
      skipShowAndFocus: !1,
      openInNewTab: !0,
      targetGroup: r,
      createNewIfEmptyPane: n
    }), r.count === 0 && (await r.openEditor(this.composerViewsService.createEditorInput(e), {
      pinned: !0
    }));
  }
  isCopyOperation(e, t) {
    return t?.editor.hasCapability(8) ? !1 : e.ctrlKey && !Di || e.altKey && Di;
  }
  isChatGroup(e) {
    return this.chatEditorGroupService.getChatEditorGroupById(e) !== void 0;
  }
  getSplitOrientation(e) {
    switch (e) {
      case 2:
      case 3:
        return "vertical";
      case 0:
      case 1:
        return "horizontal";
      default:
        return;
    }
  }
  trackChatDraggedToEditorIfNeeded(e, t, n) {
    this.isChatGroup(e) && !this.isChatGroup(t) && this.analyticsService.trackEvent("composer.drag_to_editor", {
      source: "chat_editor_group",
      target: n
    });
  }
  trackChatPaneSplitIfNeeded(e, t, n) {
    const i = this.getSplitOrientation(t);
    i && this.isChatGroup(this.groupView.id) && this.isChatGroup(n) && this.analyticsService.trackEvent("composer.chat_editor_split", {
      source: e,
      orientation: i
    });
  }
  isToggleSplitOperation(e) {
    return e.altKey && !Di || e.shiftKey && Di;
  }
  positionOverlay(e, t, n, i) {
    const r = this.editorGroupService.partOptions.openSideBySideDirection === "right",
      s = this.groupView.element.clientWidth,
      o = this.groupView.element.clientHeight - this.getOverlayOffsetHeight();
    let a, c;
    i ? (n ? a = r ? .3 : .1 : a = .1, n ? c = r ? .1 : .3 : c = .1) : (a = 0, c = 0);
    const l = s * a,
      u = o * c,
      h = s / 3,
      p = o / 3;
    let g;
    switch (e > l && e < s - l && t > u && t < o - u ? g = void 0 : r ? e < h ? g = 2 : e > h * 2 ? g = 3 : t < o / 2 ? g = 0 : g = 1 : t < p ? g = 0 : t > p * 2 ? g = 1 : e < s / 2 ? g = 2 : g = 3, g) {
      case 0:
        this.doPositionOverlay({
          top: "0",
          left: "0",
          width: "100%",
          height: "50%"
        }), this.toggleDropIntoPrompt(!1);
        break;
      case 1:
        this.doPositionOverlay({
          top: "50%",
          left: "0",
          width: "100%",
          height: "50%"
        }), this.toggleDropIntoPrompt(!1);
        break;
      case 2:
        this.doPositionOverlay({
          top: "0",
          left: "0",
          width: "50%",
          height: "100%"
        }), this.toggleDropIntoPrompt(!1);
        break;
      case 3:
        this.doPositionOverlay({
          top: "0",
          left: "50%",
          width: "50%",
          height: "100%"
        }), this.toggleDropIntoPrompt(!1);
        break;
      default:
        this.doPositionOverlay({
          top: "0",
          left: "0",
          width: "100%",
          height: "100%"
        }), this.toggleDropIntoPrompt(!0);
    }
    const f = al(this.overlay);
    f.style.opacity = "1", setTimeout(() => f.classList.add("overlay-move-transition"), 0), this.currentDropOperation = {
      splitDirection: g
    };
  }
  doPositionOverlay(e) {
    const [t, n] = Qle(this.container, this.overlay),
      i = this.getOverlayOffsetHeight();
    i ? t.style.height = `calc(100% - ${i}px)` : t.style.height = "100%", n.style.top = e.top, n.style.left = e.left, n.style.width = e.width, n.style.height = e.height;
  }
  getOverlayOffsetHeight() {
    return !this.groupView.isEmpty && this.editorGroupService.partOptions.showTabs === "multiple" ? this.groupView.titleHeight.offset : 0;
  }
  hideOverlay() {
    const e = al(this.overlay);
    this.doPositionOverlay({
      top: "0",
      left: "0",
      width: "100%",
      height: "100%"
    }), e.style.opacity = "0", e.classList.remove("overlay-move-transition"), this.currentDropOperation = void 0;
  }
  toggleDropIntoPrompt(e) {
    this.dropIntoPromptElement && (this.dropIntoPromptElement.style.opacity = e ? "1" : "0");
  }
  contains(e) {
    return e === this.container || e === this.overlay;
  }
  dispose() {
    super.dispose(), this._disposed = !0;
  }
};
vjn.OVERLAY_ID = "monaco-workbench-editor-drop-overlay", vjn = re([C(1, Gr), C(2, qt), C(3, wt), C(4, hn), C(5, ys), C(6, uHn), C(7, ei), C(8, Co), C(9, Qs), C(10, Hh), C(11, v_), C(12, vT), C(13, Fne), C(14, Yo)], vjn);
var qia = class extends GW {
  constructor(e, t, n, i, r, s) {
    super(i), this.container = e, this.delegate = t, this.editorGroupService = n, this.configurationService = r, this.instantiationService = s, this.counter = 0, this.editorTransfer = SA.getInstance(), this.groupTransfer = SA.getInstance(), this.compositeTransfer = SA.getInstance(), this.viewTransfer = SA.getInstance(), this.bcTransfer = SA.getInstance(), this.fgComposerTransfer = SA.getInstance(), this.registerListeners();
  }
  get overlay() {
    if (this._overlay && !this._overlay.disposed) return this._overlay;
  }
  registerListeners() {
    this._register(Yt(this.container, On.DRAG_ENTER, e => this.onDragEnter(e))), this._register(Yt(this.container, On.DRAG_LEAVE, () => this.onDragLeave()));
    for (const e of [this.container, Ii(this.container)]) this._register(Yt(e, On.DRAG_END, () => this.onDragEnd()));
  }
  onDragEnter(e) {
    if (Izp(this.configurationService) && xzp(e)) return;
    if (this.counter++, !(this.editorTransfer.hasData(sI.prototype) || this.groupTransfer.hasData(GF.prototype) || this.compositeTransfer.hasData(sSe.prototype) || this.viewTransfer.hasData(eOe.prototype) || Jae()) && e.dataTransfer) {
      const i = yn.as(X5t.DragAndDropContribution).getAll(),
        r = Array.from(i).map(s => s.dataFormatKey);
      if (!EXe(e, CM.FILES, T$.FILES, CM.RESOURCES, T$.EDITORS, ...r)) {
        e.dataTransfer.dropEffect = "none";
        return;
      }
    }
    this.updateContainer(!0);
    const n = e.target;
    if (n && (this.overlay && !this.overlay.contains(n) && this.disposeOverlay(), !this.overlay)) {
      const i = this.findTargetGroupView(n);
      if (i) {
        const r = i.editors.length > 0 && i.editors.every(o => Rpe(o.typeId));
        let s = !1;
        if (this.compositeTransfer.hasData(sSe.prototype)) {
          const o = this.compositeTransfer.getData(sSe.prototype);
          s = Array.isArray(o) && o.some(a => typeof a.id == "string" && a.id.startsWith("workbench.panel.aichat"));
        }
        if (r && !Jae() && !UIe() && !s) return;
        this._overlay = this.instantiationService.createInstance(vjn, i);
      }
    }
  }
  onDragLeave() {
    this.counter--, this.counter === 0 && this.updateContainer(!1);
  }
  onDragEnd() {
    this.counter = 0, this.updateContainer(!1), this.disposeOverlay();
  }
  findTargetGroupView(e) {
    return this.editorGroupService.groups.find(n => lw(e, n.element) || this.delegate.containsGroup?.(n));
  }
  updateContainer(e) {
    this.container.classList.toggle("dragged-over", e);
  }
  dispose() {
    super.dispose(), this.disposeOverlay();
  }
  disposeOverlay() {
    this.overlay && (this.overlay.dispose(), this._overlay = void 0);
  }
};
qia = re([C(2, ys), C(3, Gr), C(4, qt), C(5, wt)], qia), I(), Jt(), ow(), xI(), tg(), br(), gn(), xo(), Ct(), we(), hi(), qn(), Ui(), ut(), mm(), ni(), Sn(), dn(), ka(), jc(), xD(), Wi(), nt(), XC(), ao(), Xn(), bp(), Vn(), rf(), oc(), us(), ul(), Id(), Nc(), Rz(), j8(), My(), uz(), Tg(), qx(), $i(), Ks(), aE(), Ul(), HEe(), I(), Jt(), we(), wi(), Sn(), dn(), nt(), ao(), di(), Gc(), Nd(), Mp(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Rb(), zo(), Si(), xo(), aT(), qn(), tr(), qp(), yC(), FR(), _0(), mi(), ut(), kB(), I(), $u();
var GNy = class {
  constructor(e) {
    this._opts = e, this._fetchId = 0;
  }
  refresh() {
    if (!this._opts.isSignedIn()) {
      this._fetchId++, this._opts.onValue(void 0);
      return;
    }
    const e = ++this._fetchId;
    (async () => {
      let t;
      try {
        t = (await (await this._opts.getClient()).getScmConnectionStatus(new pCt({}))).connected === !0;
      } catch {
        return;
      }
      e === this._fetchId && this._opts.onValue(t);
    })();
  }
};
I(), ii(), Qt(), ut(), tr();
var Azp = "git.clone",
  jNy = "https://git-scm.com/downloads";
async function VNy(e, t, n) {
  if (t.getContextKeyValue("git.missing") === !0) {
    Rzp(e, n);
    return;
  }
  try {
    await e.executeCommand(Azp);
  } catch (i) {
    if (qNy(i, Azp)) {
      Rzp(e, n);
      return;
    }
    Vr(i);
  }
}
function qNy(e, t) {
  return e instanceof Error && e.message === `command '${t}' not found`;
}
function Rzp(e, t) {
  t.prompt(_i.Warning, k(3350, null), [{
    label: k(3351, null),
    run: () => {
      e.executeCommand("vscode.open", Ae.parse(jNy)).catch(Vr);
    }
  }]);
}
wo(), qE(), t9(), m9(), BN(), $N(), I();
function zNy(e) {
  switch (e) {
    case "primary":
      return {
        buttonLabel: "Connect GitHub",
        skipModal: !1,
        modal: {
          title: "Connect GitHub",
          connectLabel: "Connect GitHub"
        }
      };
    case "secondary":
      return {
        buttonLabel: "Connect Your Repos",
        skipModal: !1,
        modal: {
          title: "Connect your Repos to Cursor",
          connectLabel: "Connect Repos"
        }
      };
    case "tertiary":
      return {
        buttonLabel: "Connect Your Repos",
        skipModal: !0,
        modal: {
          title: "Connect your Repos to Cursor",
          connectLabel: "Connect Repos"
        }
      };
    case "control":
    default:
      return null;
  }
}
I();
function KNy(e) {
  return e.signedIn && e.githubConnected !== void 0 && !e.isEligibleForConnectGitRepos && !e.isEligibleForNewProjectButton && !e.hasOpenedSteerFromCloudModal;
}
var Mzp = Et('<div class="flex gap-1.5 translate-x-[34px]"><div class="text-xs text-description-foreground font-light"></div><div class="flex flex-row gap-1.5 items-center text-description-foreground"><span class="w-0.5 h-0.5 rounded-full bg-description-foreground inline-block"></span><span class="text-xs text-text-link-foreground font-light hover:underline cursor-pointer opacity-80">Settings'),
  YNy = Et('<div class="flex gap-1.5 translate-x-[34px]"><div class="text-xs text-description-foreground font-light"></div><div class="flex flex-row gap-1.5 items-center text-description-foreground"><span class="w-0.5 h-0.5 rounded-full bg-description-foreground inline-block"></span><span class="text-xs text-text-link-foreground font-light hover:underline cursor-pointer opacity-80">Upgrade'),
  XNy = Et("<div>New project"),
  Dzp = Et("<div>Open project"),
  ZNy = Et("<div><div>"),
  QNy = Et("<div class=empty-screen-view-all>View all (<!>)"),
  JNy = Et("<div><div><div><span>Recent projects</span></div></div><div>"),
  e2y = Et('<div class=empty-screen-glass-cta>Try a new window for running parallel agents<span class="cursor-icon ui-icon"aria-hidden=true>'),
  t2y = Et('<div><div><div class="flex flex-col gap-1"><img class=h-[30px] alt="Cursor logo">'),
  n2y = Et('<div class="text-xs text-description-foreground font-light opacity-50 translate-x-[34px]">Loading...'),
  i2y = Et('<div class="text-xs text-text-link-foreground font-light hover:underline cursor-pointer opacity-80 text-description-foreground translate-x-[34px]">Sign in'),
  r2y = Et("<div>Clone repo"),
  s2y = Et("<div>Connect via SSH"),
  o2y = Et("<div>New Window"),
  a2y = Et("<div>Steer from iOS"),
  Pzp = Et("<div>"),
  c2y = Et('<span class="cursor-icon ui-icon"aria-hidden=true>'),
  l2y = Et("<div class=empty-screen-recent-item><div></div><div><span>"),
  Lzp = Aee("arrow-right-up"),
  u2y = ["workspacesService", "commandService", "contextKeyService", "labelService", "hostService", "contextMenuService", "remoteAgentService", "extensionService", "paneCompositeService", "fileService", "instantiationService", "extensionEnablementService", "extensionManagementService", "notificationService", "themeService", "storageService", "reactiveStorageService", "analyticsService", "experimentService", "uiOverlayService"];
function d2y(e, t) {
  return IS(() => _e(p2y, {}), e, t, {
    restrictToServices: u2y
  });
}
function h2y(e, t = 1e3) {
  const [n, i] = $t(!1),
    [r, s] = $t(Ji.FREE),
    [o, a] = $t(void 0),
    [c, l] = $t(!0),
    u = f => {
      l(!1), i(f);
    },
    h = f => {
      l(!1), s(f);
    },
    p = f => {
      l(!1), a(f);
    };
  let g;
  return sn(() => {
    const f = setTimeout(() => {
      e.invokeFunction(v => {
        g = v.get(Xs), g.addLoginChangedListener(u), g.addSubscriptionChangedListener(h), g.addSubscriptionStatusChangedListener(p), i(g.isAuthenticated()), s(g.membershipType()), a(g.subscriptionStatus()), l(!1);
      });
    }, t);
    Rn(() => {
      clearTimeout(f);
    }), Rn(() => {
      g?.removeLoginChangedListener(u), g?.removeSubscriptionChangedListener(h), g?.removeSubscriptionStatusChangedListener(p);
    });
  }), [n, r, c, o];
}