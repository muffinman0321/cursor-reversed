DJt,
  UFi,
  a2s,
  jk,
  PRt,
  l2s,
  MRt = L({
    "composerEditor.js"() {
      "use strict";

      E(), Ns(), vs(), ba(), qt(), Ve(), kt(), Ja(), er(), jl(), RC(), Yqe(), BJ(), BO(), Nd(), $o(), bs(), Iv(), gLl(), _L(), jB(), gct(), g1(), H2g(), Bg(), Vg(), Hl(), cIt(), C2(), $Sv(), DJt = "workbench.editor.composer", UFi = new Set(), a2s = class {
        constructor(t) {
          this.instantiationService = t;
        }
        canSerialize(t) {
          return t instanceof jk;
        }
        serialize(t) {
          if (t instanceof jk) return JSON.stringify(t.toJSON());
        }
        deserialize(t, e) {
          const {
              composerId: n,
              restoreInRegularEditorGroup: i
            } = JSON.parse(e),
            r = t.invokeFunction(l => l.get(yi)),
            s = t.invokeFunction(l => l.get(Pr));
          if (!(!NP(r, s) && !(i === !0)) && n) return t.createInstance(jk, n);
        }
      }, a2s = Ae([F(0, _n)], a2s), jk = class extends MA {
        constructor(t, e, n, i, r, s, o, a, l, c, u) {
          super(), this.composerId = t, this.composerDataService = e, this.reactiveStorageService = n, this.storageService = i, this.experimentService = r, this.editorGroupsService = s, this.editorService = o, this.layoutService = a, this.instantiationService = l, this.embeddedAuxBarEditorPartService = c, this.backgroundComposerDataService = u, this.nameListeners = this._register(new ei()), this._onDidChangeLabelEmitter = this._register(new Ze({
            onWillAddFirstListener: () => this.setupNameListener(),
            onDidRemoveLastListener: () => this.nameListeners.clear()
          })), this.onDidChangeLabel = this._onDidChangeLabelEmitter.event, this.closeHandler = this;
        }
        isChatMaximized() {
          return !this.layoutService.isVisible("workbench.parts.editor", Ut);
        }
        getTotalChatEditorCount() {
          let t = 0;
          const e = this.embeddedAuxBarEditorPartService.getPart();
          if (e) for (const n of e.groups) for (const i of n.editors) i instanceof jk && t++;
          return t;
        }
        isEmptyChat() {
          const t = this.composerDataService.getComposerDataIfLoaded(this.composerId);
          return t ? iTi(t) : !1;
        }
        showConfirm() {
          return !this.isChatMaximized() || !NP(this.storageService, this.experimentService) ? !1 : this.getTotalChatEditorCount() <= 1;
        }
        async confirm(t) {
          if (!NP(this.storageService, this.experimentService) || !this.isChatMaximized() || this.getTotalChatEditorCount() > 1 || this.isEmptyChat()) return 1;
          try {
            await this.instantiationService.invokeFunction(n => n.get(ep)).createComposer({
              openInNewTab: !1,
              skipShowAndFocus: !0
            });
          } catch {}
          return 1;
        }
        get typeId() {
          return jk.ID;
        }
        get editorId() {
          return DJt;
        }
        get resource() {
          return Ang(this.composerId);
        }
        get capabilities() {
          return 2;
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: DJt
            }
          };
        }
        matches(t) {
          return super.matches(t) ? !0 : t instanceof jk && t.composerId === this.composerId;
        }
        isSubagent() {
          return !!y1l(this.composerDataService, this.backgroundComposerDataService, this.composerId).isSubagent;
        }
        getName() {
          return this.composerDataService.getComposerTitle(this.composerId);
        }
        getIcon() {
          const t = y1l(this.composerDataService, this.backgroundComposerDataService, this.composerId),
            e = t.isCloudAgent ? yt.cloudTwo : yt.chat;
          if (t.isSubagent) return yt.chat;
          if (this.isEmptyChat() && !t.isGenerating && !t.isBlocked) return e;
          const n = U2g(t);
          return n.id === yt.checkCircled.id ? e : n;
        }
        getLabelExtraClasses() {
          const t = [];
          return this.isEmptyChat() && t.push("composer-empty-chat"), dEw(this.composerId) && t.push("composer-finished-tab-unread"), t;
        }
        toJSON() {
          const t = this.editorGroupsService.getGroups(0).some(e => e.editors.some(n => n instanceof jk && n.composerId === this.composerId));
          return {
            composerId: this.composerId,
            restoreInRegularEditorGroup: t
          };
        }
        setupNameListener() {
          const t = new Pt();
          t.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => {
              const e = this.composerDataService.getComposerDataIfLoaded(this.composerId),
                n = J2n(this.composerDataService, this.composerId),
                i = n?.createdFromBackgroundAgent?.bcId;
              return `${e?.name ?? n?.name}|${e !== void 0}|${e?.status}|${!!n?.hasBlockingPendingActions}|${!!n?.isDraft}|${!!n?.isArchived}|${i}|${Ops(this.backgroundComposerDataService, i)}`;
            }],
            onChange: () => {
              this._onDidChangeLabelEmitter.fire();
            }
          })), t.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => {
              const e = this.composerDataService.getComposerDataIfLoaded(this.composerId),
                i = J2n(this.composerDataService, this.composerId)?.createdFromBackgroundAgent?.bcId;
              return b1l({
                backgroundComposerStatus: Ops(this.backgroundComposerDataService, i),
                loadedComposerStatus: e?.status
              });
            }],
            onChange: ({
              deps: e,
              prevDeps: n
            }) => {
              const i = e[0],
                r = n?.[0];
              if (i) {
                this.setUnreadFinishedTabState(!1);
                return;
              }
              r && !this.isActiveComposerEditorFocused() && this.setUnreadFinishedTabState(!0);
            }
          })), this.nameListeners.value = t;
        }
        clearUnreadFinishedTabState() {
          this.setUnreadFinishedTabState(!1);
        }
        setUnreadFinishedTabState(t) {
          hEw(this.composerId, t) && this._onDidChangeLabelEmitter.fire();
        }
        isActiveComposerEditorFocused() {
          return !!(this.editorService.activeEditor?.matches(this) && this.editorService.activeEditorPane?.hasFocus());
        }
        copy() {
          return this.instantiationService.createInstance(jk, this.composerId);
        }
      }, jk.ID = iF, jk = Ae([F(1, no), F(2, ia), F(3, yi), F(4, Pr), F(5, wa), F(6, mr), F(7, Td), F(8, _n), F(9, Ppe), F(10, RA)], jk), PRt = class extends xX {
        constructor(t, e, n, i, r, s, o, a) {
          super(PRt.ID, t, e, n), this._instantiationService = i, this.composerService = r, this.composerDataService = s, this.composerViewsService = o, this.reactiveStorageService = a, this._solidDisposable = this._register(new ei()), this.inputDisposable = this._register(new ei()), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => {
              const l = this._input?.resource?.path;
              if (l) return this.composerViewsService.getComposerLocation(l);
            }],
            onChange: ({
              deps: l,
              prevDeps: c
            }) => {
              const u = l[0],
                d = c?.[0];
              u && u !== d && this.dispose();
            }
          }));
        }
        createEditor(t) {
          this._register(this.onDidFocus(() => {
            const e = this._input;
            e instanceof jk && (this.composerDataService.setLastFocusedComposerId(e.composerId), e.clearUnreadFinishedTabState());
          }));
        }
        focus() {
          if (!this._input) return;
          this._input instanceof jk && this._input.clearUnreadFinishedTabState();
          const t = this._input.resource.path;
          this.composerViewsService.focus(t);
        }
        async setInput(t, e, n, i) {
          await super.setInput(t, {
            ...e,
            pinned: !0
          }, n, i), t.clearUnreadFinishedTabState();
          const r = t.resource.path,
            s = this.getContainer();
          if (!s) {
            this._solidDisposable.clear();
            return;
          }
          this._solidDisposable.value = BQl(s, this._instantiationService, "editor", r), this.inputDisposable.value = t.onWillDispose(() => {
            this._solidDisposable.clear();
          });
        }
        get minimumWidth() {
          return 300;
        }
        layout(t) {}
        getActionViewItem(t, e) {
          if (t.id !== XGt) return super.getActionViewItem(t, e);
          const n = this.group.id,
            i = () => this._input instanceof jk ? this._input.composerId : this._input?.resource?.path,
            r = i();
          class s extends xNi {
            render(a) {
              super.render(a), a.setAttribute(THe, this._action.id), a.setAttribute("data-history-menu-alignment", "left-edge-below"), a.setAttribute("data-history-group-id", String(n)), r && a.setAttribute("data-history-composer-id", r), this.element && (this.element.setAttribute(THe, this._action.id), this.element.setAttribute("data-history-menu-alignment", "left-edge-below"), this.element.setAttribute("data-history-group-id", String(n)), r && this.element.setAttribute("data-history-composer-id", r));
            }
          }
          return this._instantiationService.createInstance(s, void 0, t, {
            icon: !0,
            label: !1,
            ...e
          }, i);
        }
      }, PRt.ID = DJt, PRt = Ae([F(1, Ul), F(2, yi), F(3, _n), F(4, ep), F(5, no), F(6, Uy), F(7, ia)], PRt), l2s = class extends at {
        constructor(t) {
          super(), this.editor = t;
        }
      }, l2s.ID = "editor.contrib.composer";
    }
  }),
  nre,
  UQl,
  NJt,
  HSv,
  HKe,
  jFi