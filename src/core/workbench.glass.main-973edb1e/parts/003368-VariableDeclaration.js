var gVi = class extends eRe {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super(e), this.groupView = t, this.configurationService = n, this.instantiationService = i, this.editorService = r, this.editorGroupService = s, this.treeViewsDragAndDropService = o, this.contextService = a, this.reactiveStorageService = l, this.composerDataService = c, this.composerService = u, this.composerViewsService = d, this.backgroundComposerService = h, this.chatEditorGroupService = p, this.analyticsService = f, this.editorTransfer = TD.getInstance(), this.groupTransfer = TD.getInstance(), this.treeItemsTransfer = TD.getInstance(), this.compositeTransfer = TD.getInstance(), this.viewTransfer = TD.getInstance(), this.bcTransfer = TD.getInstance(), this.fgComposerTransfer = TD.getInstance(), this.cleanupOverlayScheduler = this._register(new Wu(() => this.dispose(), 300)), this.enableDropIntoEditor = bwb(this.configurationService) && this.isDropIntoActiveEditorEnabled(), this.create();
  }
  get disposed() {
    return !!this._disposed;
  }
  create() {
    const t = this.getOverlayOffsetHeight(),
      e = this.container = wi("div", {
        id: gVi.OVERLAY_ID
      });
    e.style.top = `${t}px`, this.groupView.element.appendChild(e), this.groupView.element.classList.add("dragged-over"), this._register(On(() => {
      e.remove(), this.groupView.element.classList.remove("dragged-over");
    })), this.overlay = wi(".editor-group-overlay-indicator"), e.appendChild(this.overlay), this.enableDropIntoEditor && (this.dropIntoPromptElement = SJo(D(3676, null, vr ? "\u21E7" : "Shift"), {}), this.dropIntoPromptElement.classList.add("editor-group-overlay-drop-into-prompt"), this.overlay.appendChild(this.dropIntoPromptElement)), this.registerListeners(e), this.updateStyles();
  }
  updateStyles() {
    const t = Pd(this.overlay);
    t.style.backgroundColor = this.getColor(xXt) || "";
    const e = this.getColor(xk);
    if (t.style.outlineColor = e || "", t.style.outlineOffset = e ? "-2px" : "", t.style.outlineStyle = e ? "dashed" : "", t.style.outlineWidth = e ? "2px" : "", this.dropIntoPromptElement) {
      this.dropIntoPromptElement.style.backgroundColor = this.getColor(Gtg) ?? "", this.dropIntoPromptElement.style.color = this.getColor(Wtg) ?? "";
      const n = this.getColor(qtg);
      n ? (this.dropIntoPromptElement.style.borderWidth = "1px", this.dropIntoPromptElement.style.borderStyle = "solid", this.dropIntoPromptElement.style.borderColor = n) : this.dropIntoPromptElement.style.borderWidth = "0";
    }
  }
  registerListeners(t) {
    this._register(new loe(t, {
      onDragOver: e => {
        if (this.enableDropIntoEditor && ywb(e)) {
          this.dispose();
          return;
        }
        const n = kye() || Y9e(),
          i = al().document.elementsFromPoint(e.clientX, e.clientY),
          r = i.find(p => p.classList.contains("full-input-box"));
        if (!n && r && r.querySelector(".aislash-editor-input")) {
          const f = new DragEvent(e.type, e);
          r.dispatchEvent(f), this.hideOverlay();
          return;
        }
        const s = i.find(p => p.className === "aislash-editor-input");
        if (!n && s) {
          const p = new DragEvent(e.type, e);
          s.dispatchEvent(p), this.hideOverlay();
          return;
        }
        const o = this.groupTransfer.hasData(e9.prototype),
          a = this.editorTransfer.hasData(TR.prototype),
          l = this.compositeTransfer.hasData(RTe.prototype),
          c = this.viewTransfer.hasData(v9e.prototype),
          u = kye();
        !a && !o && !l && !c && !u && e.dataTransfer && (e.dataTransfer.dropEffect = "copy");
        let d = !0;
        if (o) d = this.isCopyOperation(e);else if (a) {
          const p = this.editorTransfer.getData(TR.prototype);
          Array.isArray(p) && p.length > 0 && (d = this.isCopyOperation(e, p[0].identifier));
        }
        if (!d) {
          const p = this.findSourceGroupView();
          if (p === this.groupView && (o || a && p.count < 2)) {
            this.hideOverlay();
            return;
          }
        }
        let h = !!this.editorGroupService.partOptions.splitOnDragAndDrop;
        this.isToggleSplitOperation(e) && (h = !h), this.positionOverlay(e.offsetX, e.offsetY, o, h), this.cleanupOverlayScheduler.isScheduled() && this.cleanupOverlayScheduler.cancel();
      },
      onDragLeave: e => this.dispose(),
      onDragEnd: e => this.dispose(),
      onDrop: e => {
        const n = kye() || Y9e(),
          i = al().document.elementsFromPoint(e.clientX, e.clientY),
          r = i.find(o => o.classList.contains("full-input-box"));
        if (!n && r && (e.preventDefault(), r.querySelector(".aislash-editor-input"))) {
          const a = new DragEvent(e.type, e);
          r.dispatchEvent(a), this.hideOverlay(), this.dispose();
          return;
        }
        const s = i.find(o => o.className === "aislash-editor-input");
        if (!n && s) {
          const o = new DragEvent(e.type, e);
          s.dispatchEvent(o), this.hideOverlay(), this.dispose();
          return;
        }
        Md.stop(e, !0), this.dispose(), this.currentDropOperation && this.handleDrop(e, this.currentDropOperation.splitDirection);
      }
    })), this._register(si(t, Mr.MOUSE_OVER, () => {
      this.cleanupOverlayScheduler.isScheduled() || this.cleanupOverlayScheduler.schedule();
    }));
  }
  isDropIntoActiveEditorEnabled() {
    return !!this.groupView.activeEditor?.hasCapability(128);
  }
  findSourceGroupView() {
    if (this.groupTransfer.hasData(e9.prototype)) {
      const t = this.groupTransfer.getData(e9.prototype);
      if (Array.isArray(t) && t.length > 0) return this.editorGroupService.getGroup(t[0].identifier);
    } else if (this.editorTransfer.hasData(TR.prototype)) {
      const t = this.editorTransfer.getData(TR.prototype);
      if (Array.isArray(t) && t.length > 0) return this.editorGroupService.getGroup(t[0].identifier.groupId);
    }
  }
  async handleDrop(t, e) {
    const n = () => {
      let i;
      return typeof e == "number" ? i = this.editorGroupService.addGroup(this.groupView, e) : i = this.groupView, i;
    };
    if (this.groupTransfer.hasData(e9.prototype)) {
      const i = this.groupTransfer.getData(e9.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = this.editorGroupService.getGroup(i[0].identifier);
        if (r) {
          if (typeof e != "number" && r === this.groupView) return;
          const s = r.editors.length > 0 && r.editors.every(a => MTe(a.typeId));
          let o;
          if (typeof e == "number") {
            if (this.isCopyOperation(t) ? o = this.editorGroupService.copyGroup(r, this.groupView, e) : o = this.editorGroupService.moveGroup(r, this.groupView, e), o && s) {
              const a = this.editorGroupService.getSize(o);
              this.editorGroupService.setSize(o, {
                width: oEn,
                height: a.height
              });
            }
            o && this.isChatGroup(r.id) && this.trackChatPaneSplitIfNeeded("chat_editor_group", e, o.id);
          } else {
            let a;
            this.isCopyOperation(t) && (a = {
              mode: 0
            }), this.editorGroupService.mergeGroup(r, this.groupView, a);
          }
          this.trackChatDraggedToEditorIfNeeded(r.id, (o ?? this.groupView).id, "editor_drop_target"), o && this.editorGroupService.activateGroup(o);
        }
        this.groupTransfer.clearData(e9.prototype);
      }
    } else if (this.editorTransfer.hasData(TR.prototype)) {
      const i = this.editorTransfer.getData(TR.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = i,
          s = i[0].identifier,
          o = this.editorGroupService.getGroup(s.groupId);
        if (o) {
          const a = this.isCopyOperation(t, s);
          let l;
          const c = r.some(u => MTe(u.identifier.editor.typeId));
          if (this.editorGroupService.partOptions.closeEmptyGroups && o.count === 1 && typeof e == "number" && !a) l = this.editorGroupService.moveGroup(o, this.groupView, e);else {
            if (l = n(), o === l) return;
            if (c && typeof e == "number") {
              const d = this.editorGroupService.getSize(l);
              this.editorGroupService.setSize(l, {
                width: oEn,
                height: d.height
              });
            }
            const u = vvs(this.groupView, r.map(d => d.identifier.editor));
            if (c) for (const d of u) a ? o.copyEditor(d.editor, l, d.options) : o.moveEditor(d.editor, l, d.options);else a ? o.copyEditors(u, l) : o.moveEditors(u, l);
          }
          l && (typeof e == "number" && this.isChatGroup(o.id) && this.trackChatPaneSplitIfNeeded("chat_editor_group", e, l.id), this.trackChatDraggedToEditorIfNeeded(o.id, l.id, "editor_drop_target")), l.focus();
        }
        this.editorTransfer.clearData(TR.prototype);
      }
    } else if (this.treeItemsTransfer.hasData(F3e.prototype)) {
      const i = this.treeItemsTransfer.getData(F3e.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = [];
        for (const s of i) {
          const o = await this.treeViewsDragAndDropService.removeDragOperationTransfer(s.identifier);
          if (o) {
            const a = await oJf(o);
            r.push(...a.map(l => ({
              ...l,
              options: {
                ...l.options,
                pinned: !0
              }
            })));
          }
        }
        r.length && this.editorService.openEditors(r, n(), {
          validateTrust: !0
        });
      }
      this.treeItemsTransfer.clearData(F3e.prototype);
    } else if (this.compositeTransfer.hasData(RTe.prototype)) {
      const i = this.compositeTransfer.getData(RTe.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = i[0].id;
        if (r.startsWith("workbench.panel.aichat")) {
          const o = Ui.as(uC.ViewContainersRegistry).get(r);
          if (o) {
            const a = this.composerDataService.getComposerIdFromViewContainer(o);
            a && (await this.handleComposerDrop(a, n, !0, e));
          }
        }
      }
      this.compositeTransfer.clearData(RTe.prototype);
    } else if (this.viewTransfer.hasData(v9e.prototype)) {
      const i = this.viewTransfer.getData(v9e.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const s = i[0].id.match(/^workbench\.view\.composer\.pane\.(.+)$/);
        if (s) {
          const o = s[1];
          await this.handleComposerDrop(o, n, !0, e);
        }
      }
      this.viewTransfer.clearData(v9e.prototype);
    } else if (this.bcTransfer.hasData(X9e.prototype)) {
      const i = this.bcTransfer.getData(X9e.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = i[0].bcId,
          s = n();
        this.editorGroupService.activateGroup(s), await this.backgroundComposerService.openBackgroundComposerAsChat(r, {
          targetGroup: s
        });
      }
      this.bcTransfer.clearData(X9e.prototype);
    } else if (this.fgComposerTransfer.hasData(wye.prototype)) {
      const i = this.fgComposerTransfer.getData(wye.prototype);
      if (Array.isArray(i) && i.length > 0) {
        const r = i[0].composerId;
        await this.handleComposerDrop(r, n, !1, e);
      }
      this.fgComposerTransfer.clearData(wye.prototype);
    } else this.instantiationService.createInstance(OMn, {
      allowWorkspaceOpen: !ih || ybt(this.contextService.getWorkspace())
    }).handleDrop(t, Qr(this.groupView.element), () => n(), r => r?.focus());
  }
  async handleComposerDrop(t, e, n, i) {
    const r = e();
    this.editorGroupService.activateGroup(r), r.id !== this.groupView.id && this.trackChatPaneSplitIfNeeded("pane", i, r.id), this.isChatGroup(r.id) || this.analyticsService.trackEvent("composer.drag_to_editor", {
      source: "pane",
      target: "editor_drop_target"
    }), await this.composerService.handleOpenComposerEditor(t, {
      skipShowAndFocus: !1,
      openInNewTab: !0,
      targetGroup: r,
      createNewIfEmptyPane: n
    }), r.count === 0 && (await r.openEditor(this.composerViewsService.createEditorInput(t), {
      pinned: !0
    }));
  }
  isCopyOperation(t, e) {
    return e?.editor.hasCapability(8) ? !1 : t.ctrlKey && !vr || t.altKey && vr;
  }
  isChatGroup(t) {
    return this.chatEditorGroupService.getChatEditorGroupById(t) !== void 0;
  }
  getSplitOrientation(t) {
    switch (t) {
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
  trackChatDraggedToEditorIfNeeded(t, e, n) {
    this.isChatGroup(t) && !this.isChatGroup(e) && this.analyticsService.trackEvent("composer.drag_to_editor", {
      source: "chat_editor_group",
      target: n
    });
  }
  trackChatPaneSplitIfNeeded(t, e, n) {
    const i = this.getSplitOrientation(e);
    i && this.isChatGroup(this.groupView.id) && this.isChatGroup(n) && this.analyticsService.trackEvent("composer.chat_editor_split", {
      source: t,
      orientation: i
    });
  }
  isToggleSplitOperation(t) {
    return t.altKey && !vr || t.shiftKey && vr;
  }
  positionOverlay(t, e, n, i) {
    const r = this.editorGroupService.partOptions.openSideBySideDirection === "right",
      s = this.groupView.element.clientWidth,
      o = this.groupView.element.clientHeight - this.getOverlayOffsetHeight();
    let a, l;
    i ? (n ? a = r ? .3 : .1 : a = .1, n ? l = r ? .1 : .3 : l = .1) : (a = 0, l = 0);
    const c = s * a,
      u = o * l,
      d = s / 3,
      h = o / 3;
    let p;
    switch (t > c && t < s - c && e > u && e < o - u ? p = void 0 : r ? t < d ? p = 2 : t > d * 2 ? p = 3 : e < o / 2 ? p = 0 : p = 1 : e < h ? p = 0 : e > h * 2 ? p = 1 : t < s / 2 ? p = 2 : p = 3, p) {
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
    const f = Pd(this.overlay);
    f.style.opacity = "1", setTimeout(() => f.classList.add("overlay-move-transition"), 0), this.currentDropOperation = {
      splitDirection: p
    };
  }
  doPositionOverlay(t) {
    const [e, n] = wke(this.container, this.overlay),
      i = this.getOverlayOffsetHeight();
    i ? e.style.height = `calc(100% - ${i}px)` : e.style.height = "100%", n.style.top = t.top, n.style.left = t.left, n.style.width = t.width, n.style.height = t.height;
  }
  getOverlayOffsetHeight() {
    return !this.groupView.isEmpty && this.editorGroupService.partOptions.showTabs === "multiple" ? this.groupView.titleHeight.offset : 0;
  }
  hideOverlay() {
    const t = Pd(this.overlay);
    this.doPositionOverlay({
      top: "0",
      left: "0",
      width: "100%",
      height: "100%"
    }), t.style.opacity = "0", t.classList.remove("overlay-move-transition"), this.currentDropOperation = void 0;
  }
  toggleDropIntoPrompt(t) {
    this.dropIntoPromptElement && (this.dropIntoPromptElement.style.opacity = t ? "1" : "0");
  }
  contains(t) {
    return t === this.container || t === this.overlay;
  }
  dispose() {
    super.dispose(), this._disposed = !0;
  }
};
gVi.OVERLAY_ID = "monaco-workbench-editor-drop-overlay", gVi = Ae([F(1, Ul), F(2, fi), F(3, _n), F(4, mr), F(5, wa), F(6, vqi), F(7, kr), F(8, ia), F(9, no), F(10, ep), F(11, Uy), F(12, XS), F(13, zle), F(14, Zr)], gVi);
var Qjc = class extends eRe {
  constructor(t, e, n, i, r, s) {
    super(i), this.container = t, this.delegate = e, this.editorGroupService = n, this.configurationService = r, this.instantiationService = s, this.counter = 0, this.editorTransfer = TD.getInstance(), this.groupTransfer = TD.getInstance(), this.compositeTransfer = TD.getInstance(), this.viewTransfer = TD.getInstance(), this.bcTransfer = TD.getInstance(), this.fgComposerTransfer = TD.getInstance(), this.registerListeners();
  }
  get overlay() {
    if (this._overlay && !this._overlay.disposed) return this._overlay;
  }
  registerListeners() {
    this._register(si(this.container, Mr.DRAG_ENTER, t => this.onDragEnter(t))), this._register(si(this.container, Mr.DRAG_LEAVE, () => this.onDragLeave()));
    for (const t of [this.container, Qr(this.container)]) this._register(si(t, Mr.DRAG_END, () => this.onDragEnd()));
  }
  onDragEnter(t) {
    if (bwb(this.configurationService) && ywb(t)) return;
    if (this.counter++, !(this.editorTransfer.hasData(TR.prototype) || this.groupTransfer.hasData(e9.prototype) || this.compositeTransfer.hasData(RTe.prototype) || this.viewTransfer.hasData(v9e.prototype) || kye()) && t.dataTransfer) {
      const i = Ui.as(Lbn.DragAndDropContribution).getAll(),
        r = Array.from(i).map(s => s.dataFormatKey);
      if (!Nbn(t, dF.FILES, woe.FILES, dF.RESOURCES, woe.EDITORS, ...r)) {
        t.dataTransfer.dropEffect = "none";
        return;
      }
    }
    this.updateContainer(!0);
    const n = t.target;
    if (n && (this.overlay && !this.overlay.contains(n) && this.disposeOverlay(), !this.overlay)) {
      const i = this.findTargetGroupView(n);
      if (i) {
        const r = i.editors.length > 0 && i.editors.every(o => MTe(o.typeId));
        let s = !1;
        if (this.compositeTransfer.hasData(RTe.prototype)) {
          const o = this.compositeTransfer.getData(RTe.prototype);
          s = Array.isArray(o) && o.some(a => typeof a.id == "string" && a.id.startsWith("workbench.panel.aichat"));
        }
        if (r && !kye() && !Y9e() && !s) return;
        this._overlay = this.instantiationService.createInstance(gVi, i);
      }
    }
  }
  onDragLeave() {
    this.counter--, this.counter === 0 && this.updateContainer(!1);
  }
  onDragEnd() {
    this.counter = 0, this.updateContainer(!1), this.disposeOverlay();
  }
  findTargetGroupView(t) {
    return this.editorGroupService.groups.find(n => iI(t, n.element) || this.delegate.containsGroup?.(n));
  }
  updateContainer(t) {
    this.container.classList.toggle("dragged-over", t);
  }
  dispose() {
    super.dispose(), this.disposeOverlay();
  }
  disposeOverlay() {
    this.overlay && (this.overlay.dispose(), this._overlay = void 0);
  }
};
Qjc = Ae([F(2, wa), F(3, Ul), F(4, fi), F(5, _n)], Qjc), E(), qn(), l2(), lO(), FT(), SXt(), ho(), Xn(), ba(), qt(), Ve(), Yi(), Ri(), Rr(), Lt(), RC(), ss(), ur(), Vi(), wg(), _d(), dB(), fs(), kt(), IW(), nu(), Xi(), sb(), er(), pM(), Ip(), jl(), zp(), ug(), cd(), Fle(), OV(), L2(), ple(), Bg(), LF(), $o(), bs(), ZI(), bd(), VMi(), c9e(), E(), qn(), Ve(), ds(), ur(), Vi(), kt(), nu(), wr(), Nd(), jp(), If(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), x0(), gu(), vs(), ba(), jx(), Ri(), Gs(), Hm(), SE(), HD(), nx(), Rt(), Lt(), Ble(), F$(), FF(), u5(), E(), Mu();
var KzE = class {
  constructor(t) {
    this._opts = t, this._fetchId = 0;
  }
  refresh() {
    if (!this._opts.isSignedIn()) {
      this._fetchId++, this._opts.onValue(void 0);
      return;
    }
    const t = ++this._fetchId;
    (async () => {
      let e;
      try {
        e = (await (await this._opts.getClient()).getScmConnectionStatus(new Vqt({}))).connected === !0;
      } catch {
        return;
      }
      t === this._fetchId && this._opts.onValue(e);
    })();
  }
};
E(), bi(), Sn(), Lt(), Gs();
var Swb = "git.clone",
  YzE = "https://git-scm.com/downloads";
async function XzE(t, e, n) {
  if (e.getContextKeyValue("git.missing") === !0) {
    kwb(t, n);
    return;
  }
  try {
    await t.executeCommand(Swb);
  } catch (i) {
    if (QzE(i, Swb)) {
      kwb(t, n);
      return;
    }
    Sr(i);
  }
}
function QzE(t, e) {
  return t instanceof Error && t.message === `command '${e}' not found`;
}
function kwb(t, e) {
  e.prompt(ii.Warning, D(3350, null), [{
    label: D(3351, null),
    run: () => {
      t.executeCommand("vscode.open", st.parse(YzE)).catch(Sr);
    }
  }]);
}
Rs(), uI(), sU(), zx(), mI(), c5(), E();
function ZzE(t) {
  switch (t) {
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
E();
function JzE(t) {
  return t.signedIn && t.githubConnected !== void 0 && !t.isEligibleForConnectGitRepos && !t.isEligibleForNewProjectButton && !t.hasOpenedSteerFromCloudModal;
}
var wwb = Ct('<div class="flex gap-1.5 translate-x-[34px]"><div class="text-xs text-description-foreground font-light"></div><div class="flex flex-row gap-1.5 items-center text-description-foreground"><span class="w-0.5 h-0.5 rounded-full bg-description-foreground inline-block"></span><span class="text-xs text-text-link-foreground font-light hover:underline cursor-pointer opacity-80">Settings'),
  eVE = Ct('<div class="flex gap-1.5 translate-x-[34px]"><div class="text-xs text-description-foreground font-light"></div><div class="flex flex-row gap-1.5 items-center text-description-foreground"><span class="w-0.5 h-0.5 rounded-full bg-description-foreground inline-block"></span><span class="text-xs text-text-link-foreground font-light hover:underline cursor-pointer opacity-80">Upgrade'),
  tVE = Ct("<div>New project"),
  Cwb = Ct("<div>Open project"),
  nVE = Ct("<div><div>"),
  iVE = Ct("<div class=empty-screen-view-all>View all (<!>)"),
  rVE = Ct("<div><div><div><span>Recent projects</span></div></div><div>"),
  sVE = Ct('<div class=empty-screen-glass-cta>Try a new window for running parallel agents<span class="cursor-icon ui-icon"aria-hidden=true>'),
  oVE = Ct('<div><div><div class="flex flex-col gap-1"><img class=h-[30px] alt="Cursor logo">'),
  aVE = Ct('<div class="text-xs text-description-foreground font-light opacity-50 translate-x-[34px]">Loading...'),
  lVE = Ct('<div class="text-xs text-text-link-foreground font-light hover:underline cursor-pointer opacity-80 text-description-foreground translate-x-[34px]">Sign in'),
  cVE = Ct("<div>Clone repo"),
  uVE = Ct("<div>Connect via SSH"),
  dVE = Ct("<div>New Window"),
  hVE = Ct("<div>Steer from iOS"),
  Twb = Ct("<div>"),
  pVE = Ct('<span class="cursor-icon ui-icon"aria-hidden=true>'),
  mVE = Ct("<div class=empty-screen-recent-item><div></div><div><span>"),
  Ewb = ane("arrow-right-up"),
  fVE = ["workspacesService", "commandService", "contextKeyService", "labelService", "hostService", "contextMenuService", "remoteAgentService", "extensionService", "paneCompositeService", "fileService", "instantiationService", "extensionEnablementService", "extensionManagementService", "notificationService", "themeService", "storageService", "reactiveStorageService", "analyticsService", "experimentService", "uiOverlayService"];
function gVE(t, e) {
  return mC(() => Ie(_VE, {}), t, e, {
    restrictToServices: fVE
  });
}
function vVE(t, e = 1e3) {
  const [n, i] = Yt(!1),
    [r, s] = Yt(Ur.FREE),
    [o, a] = Yt(void 0),
    [l, c] = Yt(!0),
    u = f => {
      c(!1), i(f);
    },
    d = f => {
      c(!1), s(f);
    },
    h = f => {
      c(!1), a(f);
    };
  let p;
  return jn(() => {
    const f = setTimeout(() => {
      t.invokeFunction(g => {
        p = g.get(ts), p.addLoginChangedListener(u), p.addSubscriptionChangedListener(d), p.addSubscriptionStatusChangedListener(h), i(p.isAuthenticated()), s(p.membershipType()), a(p.subscriptionStatus()), c(!1);
      });
    }, e);
    Zn(() => {
      clearTimeout(f);
    }), Zn(() => {
      p?.removeLoginChangedListener(u), p?.removeSubscriptionChangedListener(d), p?.removeSubscriptionStatusChangedListener(h);
    });
  }), [n, r, l, o];
}