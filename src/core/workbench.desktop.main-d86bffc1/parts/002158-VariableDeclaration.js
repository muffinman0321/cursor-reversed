var $Et = W({
    "terminalUri.js"() {
      "use strict";

      I(), hi(), Qt();
    }
  }),
  j4o,
  $8n,
  H8n,
  adr,
  cdr,
  ldr,
  udr,
  Wsp = W({
    "terminalTabsList.js"() {
      "use strict";

      I(), BY(), Jt(), tg(), Rb(), sG(), m6e(), gXe(), zo(), gn(), Si(), Ct(), r$(), Hr(), we(), hi(), Zp(), Ar(), Qt(), ut(), mm(), ni(), wi(), Sn(), dn(), ka(), pN(), yu(), nt(), ao(), Em(), Vn(), Tw(), rf(), us(), TH(), OEe(), Nd(), jI(), Mpe(), rg(), BEt(), vHe(), W4o(), odr(), $Et(), j4o = ze, $8n = (e => (e[e.TabHeight = 22] = "TabHeight", e[e.NarrowViewWidth = 46] = "NarrowViewWidth", e[e.WideViewMinimumWidth = 80] = "WideViewMinimumWidth", e[e.DefaultWidth = 120] = "DefaultWidth", e[e.MidpointViewWidth = 63] = "MidpointViewWidth", e[e.ActionbarMinimumWidth = 105] = "ActionbarMinimumWidth", e[e.MaximumWidth = 500] = "MaximumWidth", e))($8n || {}), H8n = class extends WV {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
          super("TerminalTabsList", e, {
            getHeight: () => 22,
            getTemplateId: () => "terminal.tabs"
          }, [o.createInstance(adr, e, o.createInstance(CH, UEt), () => this.getSelectedElements(), () => this.hasText, () => this.hasActionBar)], {
            horizontalScrolling: !1,
            supportDynamicHeights: !1,
            selectionNavigation: !0,
            identityProvider: {
              getId: g => g?.instanceId
            },
            accessibilityProvider: o.createInstance(cdr),
            smoothScrolling: i.getValue("workbench.list.smoothScrolling"),
            multipleSelectionSupport: !0,
            paddingBottom: 22,
            dnd: o.createInstance(ldr),
            openOnSingleClick: !0
          }, t, n, i, o), this._configurationService = i, this._terminalService = r, this._terminalGroupService = s, this._themeService = c, this._storageService = l, this._hoverService = h, this._hasText = !0, this._hasActionBar = !0;
          const p = [this._terminalGroupService.onDidChangeInstances(() => this.refresh()), this._terminalGroupService.onDidChangeGroups(() => this.refresh()), this._terminalGroupService.onDidShow(() => this.refresh()), this._terminalGroupService.onDidChangeInstanceCapability(() => this.refresh()), this._terminalService.onAnyInstanceTitleChange(() => this.refresh()), this._terminalService.onAnyInstanceIconChange(() => this.refresh()), this._terminalService.onAnyInstancePrimaryStatusChange(() => this.refresh()), this._terminalService.onDidChangeConnectionState(() => this.refresh()), this._themeService.onDidColorThemeChange(() => this.refresh()), this._terminalGroupService.onDidChangeActiveInstance(g => {
            if (g) {
              const f = this._terminalGroupService.instances.indexOf(g);
              this.setSelection([f]), this.reveal(f);
            }
            this.refresh();
          }), this._storageService.onDidChangeValue(-1, "terminal.integrated.tabs.showDetailed", this.disposables)(() => this.refresh())];
          this.disposables.add(u.onWillShutdown(g => {
            Oo(p), p.length = 0;
          })), this.disposables.add(en(() => {
            Oo(p), p.length = 0;
          })), this.disposables.add(this.onMouseDblClick(async g => {
            if (this.getFocus().length === 0) {
              const v = await this._terminalService.createTerminal({
                location: Mf.Panel
              });
              this._terminalGroupService.setActiveInstance(v), await v.focusWhenReady();
            }
            this._terminalService.getEditingTerminal()?.instanceId !== g.element?.instanceId && this._getFocusMode() === "doubleClick" && this.getFocus().length === 1 && g.element?.focus(!0);
          })), this.disposables.add(this.onMouseClick(async g => {
            this._terminalService.getEditingTerminal()?.instanceId !== g.element?.instanceId && (g.browserEvent.altKey && g.element ? await this._terminalService.createTerminal({
              location: {
                parentTerminal: g.element
              }
            }) : this._getFocusMode() === "singleClick" && this.getSelection().length <= 1 && g.element?.focus(!0));
          })), this.disposables.add(this.onContextMenu(g => {
            if (!g.element) {
              this.setSelection([]);
              return;
            }
            const f = this.getSelectedElements();
            (!f || !f.find(v => g.element === v)) && this.setFocus(g.index !== void 0 ? [g.index] : []);
          })), this._terminalTabsSingleSelectedContextKey = Or.tabsSingularSelection.bindTo(t), this._isSplitContextKey = Or.splitTerminalTabFocused.bindTo(t), this.disposables.add(this.onDidChangeSelection(g => this._updateContextKey())), this.disposables.add(this.onDidChangeFocus(() => this._updateContextKey())), this.disposables.add(this.onDidOpen(async g => {
            const f = g.element;
            f && (this._terminalGroupService.setActiveInstance(f), g.editorOptions.preserveFocus || (await f.focusWhenReady()));
          })), this._decorationsProvider || (this._decorationsProvider = this.disposables.add(o.createInstance(udr)), this.disposables.add(a.registerDecorationsProvider(this._decorationsProvider))), this.refresh();
        }
        get hasText() {
          return this._hasText;
        }
        get hasActionBar() {
          return this._hasActionBar;
        }
        _getFocusMode() {
          return this._configurationService.getValue("terminal.integrated.tabs.focusMode");
        }
        refresh(e = !0) {
          e && this._terminalService.isEditable(void 0) && this.domFocus(), this.splice(0, this.length, this._terminalGroupService.instances.slice());
        }
        focusHover() {
          const e = this.getSelectedElements()[0];
          e && this._hoverService.showInstantHover({
            ...sdr(e, this._storageService),
            target: this.getHTMLElement(),
            trapFocus: !0
          }, !0);
        }
        _updateContextKey() {
          this._terminalTabsSingleSelectedContextKey.set(this.getSelectedElements().length === 1);
          const e = this.getFocusedElements();
          this._isSplitContextKey.set(e.length > 0 && this._terminalGroupService.instanceIsSplit(e[0]));
        }
        layout(e, t) {
          super.layout(e, t);
          const n = t ?? this.getHTMLElement().clientWidth,
            i = n >= 63,
            r = n > 105;
          (this._hasText !== i || this._hasActionBar !== r) && (this._hasText = i, this._hasActionBar = r, this.refresh());
        }
      }, H8n = re([C(1, Tn), C(2, fu), C(3, qt), C(4, Af), C(5, rP), C(6, wt), C(7, _ae), C(8, Gr), C(9, _n), C(10, Ed), C(11, _a)], H8n), adr = class {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
          this._labels = t, this._getSelection = n, this._getHasText = i, this._getHasActionBar = r, this._instantiationService = s, this._terminalConfigurationService = o, this._terminalService = a, this._terminalGroupService = c, this._hoverService = l, this._keybindingService = u, this._listService = h, this._storageService = p, this._themeService = g, this._contextViewService = f, this._commandService = v, this.templateId = "terminal.tabs";
        }
        renderTemplate(e) {
          const t = Ze(e, j4o(".terminal-tabs-entry")),
            n = {},
            i = new We(),
            r = i.add(this._labels.create(t, {
              supportHighlights: !0,
              supportDescriptionHighlights: !0,
              supportIcons: !0,
              hoverDelegate: {
                delay: 0,
                showHover: a => this._hoverService.showDelayedHover({
                  ...a,
                  actions: n.hoverActions,
                  target: t,
                  appearance: {
                    showPointer: !0
                  },
                  position: {
                    hoverPosition: this._terminalConfigurationService.config.tabs.location === "left" ? Al.RIGHT : Al.LEFT
                  }
                }, {
                  groupId: "terminal-tabs-list"
                })
              }
            })),
            s = Ze(r.element, j4o(".actions")),
            o = i.add(new pm(s, {
              actionRunner: i.add(new edr()),
              actionViewItemProvider: (a, c) => a instanceof iv ? i.add(this._instantiationService.createInstance(V3, a, {
                hoverDelegate: c.hoverDelegate
              })) : void 0
            }));
          return {
            element: t,
            label: r,
            actionBar: o,
            context: n,
            elementDisposables: new We(),
            templateDisposables: i
          };
        }
        renderElement(e, t, n) {
          const i = this._getHasText(),
            r = this._getHasActionBar(),
            s = this._terminalGroupService.getGroupForInstance(e);
          if (!s) throw new Error(`Could not find group for instance "${e.instanceId}"`);
          n.element.classList.toggle("has-text", i), n.element.classList.toggle("is-active", this._terminalGroupService.activeInstance === e), n.element.classList.toggle("terminal-contribution-needs-attention", e.hasContributedAttention);
          let o = "";
          if (s.terminalInstances.length > 1) {
            const f = s.terminalInstances.indexOf(e);
            f === 0 ? o = "\u250C " : f === s.terminalInstances.length - 1 ? o = "\u2514 " : o = "\u251C ";
          }
          const a = sdr(e, this._storageService);
          n.context.hoverActions = a.actions;
          const c = ist(e, this._themeService.getColorTheme().type),
            l = this._instantiationService.invokeFunction(U4o, e);
          let u = "";
          if (i) this.fillActionBar(e, n), u = o, e.icon && (u += `$(${l}) ${e.title}`);else {
            const f = e.statusList.primary;
            f && f.severity > Ws.Ignore ? u = `${o}$(${f.icon?.id || l})` : u = `${o}$(${l})`;
          }
          r || n.actionBar.clear(), n.elementDisposables.add(Yt(n.element, On.AUXCLICK, f => {
            f.stopImmediatePropagation(), f.button === 1 && this._terminalService.safeDisposeTerminal(e);
          }));
          const h = [],
            p = Uye(e);
          p && h.push(p), c && h.push(...c), (e.hasContributedActions || e.hasContributedAttention) && h.push("terminal-contribution-icon"), n.label.setResource({
            resource: e.resource,
            name: u,
            description: i ? e.description : void 0
          }, {
            fileDecorations: {
              colors: !0,
              badges: i
            },
            title: {
              markdown: a.content,
              markdownNotSupportedFallback: void 0
            },
            extraClasses: h
          });
          const g = this._terminalService.getEditableData(e);
          n.label.element.classList.toggle("editable-tab", !!g), g && (n.elementDisposables.add(this._renderInputBox(n.label.element.querySelector(".monaco-icon-label-container"), e, g)), n.actionBar.clear());
        }
        _renderInputBox(e, t, n) {
          const i = t.title || "",
            r = new L5(e, this._contextViewService, {
              validationOptions: {
                validation: c => {
                  const l = n.validationMessage(c);
                  return !l || l.severity !== Ws.Error ? null : {
                    content: l.content,
                    formatContent: !0,
                    type: ZP.ERROR
                  };
                }
              },
              ariaLabel: k(10368, null),
              inputBoxStyles: uN
            });
          r.element.style.height = "22px", r.value = i, r.focus(), r.select({
            start: 0,
            end: i.length
          });
          const s = f6((c, l) => {
              r.element.style.display = "none";
              const u = r.value;
              Oo(a), r.element.remove(), l && n.onFinish(u, c);
            }),
            o = () => {
              if (r.isInputValid()) {
                const c = n.validationMessage(r.value);
                c ? r.showMessage({
                  content: c.content,
                  formatContent: !0,
                  type: c.severity === Ws.Info ? ZP.INFO : c.severity === Ws.Warning ? ZP.WARNING : ZP.ERROR
                }) : r.hideMessage();
              }
            };
          o();
          const a = [r, Xp(r.inputElement, On.KEY_DOWN, c => {
            c.stopPropagation(), c.equals(ve.Enter) ? s(r.isInputValid(), !0) : c.equals(ve.Escape) && s(!1, !0);
          }), Xp(r.inputElement, On.KEY_UP, c => {
            o();
          }), Yt(r.inputElement, On.BLUR, () => {
            s(r.isInputValid(), !0);
          })];
          return en(() => {
            s(!1, !1);
          });
        }
        disposeElement(e, t, n) {
          n.elementDisposables.clear(), n.actionBar.clear();
        }
        disposeTemplate(e) {
          e.elementDisposables.dispose(), e.templateDisposables.dispose();
        }
        fillActionBar(e, t) {
          const n = [t.elementDisposables.add(new dr("workbench.action.terminal.splitActiveTab", Bm.split.short, Ft.asClassName(Oe.splitHorizontal), !0, async () => {
            this._runForSelectionOrInstance(e, async i => {
              this._terminalService.createTerminal({
                location: {
                  parentTerminal: i
                }
              });
            });
          }))];
          if (e.shellLaunchConfig.tabActions) for (const i of e.shellLaunchConfig.tabActions) n.push(t.elementDisposables.add(new dr(i.id, i.label, i.icon ? Ft.asClassName(i.icon) : void 0, !0, async () => {
            this._runForSelectionOrInstance(e, r => this._commandService.executeCommand(i.id, e));
          })));
          n.push(t.elementDisposables.add(new dr("workbench.action.terminal.killActiveTab", Bm.kill.short, Ft.asClassName(Oe.trashcan), !0, async () => {
            this._runForSelectionOrInstance(e, i => this._terminalService.safeDisposeTerminal(i));
          }))), t.actionBar.clear();
          for (const i of n) t.actionBar.push(i, {
            icon: !0,
            label: !1,
            keybinding: this._keybindingService.lookupKeybinding(i.id)?.getLabel()
          });
        }
        _runForSelectionOrInstance(e, t) {
          const n = this._getSelection();
          if (n.includes(e)) for (const i of n) i && t(i);else t(e);
          this._terminalGroupService.focusTabs(), this._listService.lastFocusedList?.focusNext();
        }
      }, adr = re([C(5, wt), C(6, N8), C(7, Af), C(8, rP), C(9, _a), C(10, Yr), C(11, fu), C(12, _n), C(13, Gr), C(14, Mv), C(15, Wn)], adr), cdr = class {
        constructor(e) {
          this._terminalGroupService = e;
        }
        getWidgetAriaLabel() {
          return k(10369, null);
        }
        getAriaLabel(e) {
          let t = "";
          const n = this._terminalGroupService.getGroupForInstance(e);
          if (n && n.terminalInstances?.length > 1) {
            const i = n.terminalInstances.indexOf(e);
            t = k(10370, null, e.instanceId, e.title, i + 1, n.terminalInstances.length);
          } else t = k(10371, null, e.instanceId, e.title);
          return t;
        }
      }, cdr = re([C(0, rP)], cdr), ldr = class extends Ee {
        constructor(e, t, n) {
          super(), this._terminalService = e, this._terminalGroupService = t, this._listService = n, this._autoFocusDisposable = this._register(new on()), this._primaryBackend = this._terminalService.getPrimaryBackend();
        }
        getDragURI(e) {
          return this._terminalService.getEditingTerminal()?.instanceId === e.instanceId ? null : e.resource.toString();
        }
        getDragLabel(e, t) {
          return e.length === 1 ? e[0].title : void 0;
        }
        onDragLeave() {
          this._autoFocusInstance = void 0, this._autoFocusDisposable.clear();
        }
        onDragStart(e, t) {
          if (!t.dataTransfer) return;
          const n = e.getData();
          if (!Array.isArray(n)) return;
          const i = n.filter(r => "instanceId" in r);
          i.length > 0 && t.dataTransfer.setData("Terminals", JSON.stringify(i.map(r => r.resource.toString())));
        }
        onDragOver(e, t, n, i, r) {
          if (e instanceof L5t && !EXe(r, CM.FILES, CM.RESOURCES, "Terminals", T$.FILES)) return !1;
          const s = this._autoFocusInstance !== t;
          return s && (this._autoFocusDisposable.clear(), this._autoFocusInstance = t), !t && !EXe(r, "Terminals") ? e instanceof vve : (s && t && (this._autoFocusDisposable.value = nl(() => {
            this._terminalService.setActiveInstance(t), this._autoFocusInstance = void 0;
          }, 500)), {
            feedback: n ? [n] : void 0,
            accept: !0,
            effect: {
              type: WMe.Move,
              position: Aue.Over
            }
          });
        }
        async drop(e, t, n, i, r) {
          this._autoFocusDisposable.clear(), this._autoFocusInstance = void 0;
          let s;
          const o = [],
            a = Hsp(r);
          if (a) for (const l of a) {
            const u = this._terminalService.getInstanceFromResource(l);
            if (u) Array.isArray(s) ? s.push(u) : s = [u], this._terminalService.moveToTerminalView(u);else if (this._primaryBackend) {
              const h = U8n(l);
              h.instanceId && o.push(this._primaryBackend.requestDetachInstance(h.workspaceId, h.instanceId));
            }
          }
          if (o.length) {
            let l = await Promise.all(o);
            l = l.filter(h => h !== void 0);
            let u;
            for (const h of l) u = await this._terminalService.createTerminal({
              config: {
                attachPersistentProcess: h
              }
            });
            u && this._terminalService.setActiveInstance(u);
            return;
          }
          if (s === void 0) {
            if (!(e instanceof vve)) {
              this._handleExternalDrop(t, r);
              return;
            }
            const l = e.getData();
            if (!l || !Array.isArray(l)) return;
            s = [];
            for (const u of l) "instanceId" in u && s.push(u);
          }
          if (!t) {
            this._terminalGroupService.moveGroupToEnd(s), this._terminalService.setActiveInstance(s[0]);
            const l = this._terminalGroupService.getGroupForInstance(s[0]);
            if (l) {
              const u = this._terminalGroupService.groups.indexOf(l);
              this._listService.lastFocusedList?.setSelection([u]);
            }
            return;
          }
          this._terminalGroupService.moveGroup(s, t), this._terminalService.setActiveInstance(s[0]);
          const c = this._terminalGroupService.getGroupForInstance(s[0]);
          if (c) {
            const l = this._terminalGroupService.groups.indexOf(c);
            this._listService.lastFocusedList?.setSelection([l]);
          }
        }
        async _handleExternalDrop(e, t) {
          if (!e || !t.dataTransfer) return;
          let n;
          const i = t.dataTransfer.getData(CM.RESOURCES);
          i && (n = Ae.parse(JSON.parse(i)[0]));
          const r = t.dataTransfer.getData(T$.FILES);
          !n && r && (n = Ae.file(JSON.parse(r)[0])), !n && t.dataTransfer.files.length > 0 && Nue(t.dataTransfer.files[0]) && (n = Ae.file(Nue(t.dataTransfer.files[0]))), n && (this._terminalService.setActiveInstance(e), e.focus(), await e.sendPath(n, !1));
        }
      }, ldr = re([C(0, Af), C(1, rP), C(2, fu)], ldr), udr = class extends Ee {
        constructor(e) {
          super(), this._terminalService = e, this.label = k(10372, null), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._register(this._terminalService.onAnyInstancePrimaryStatusChange(t => this._onDidChange.fire([t.resource])));
        }
        provideDecorations(e) {
          if (e.scheme !== ft.vscodeTerminal) return;
          const t = this._terminalService.getInstanceFromResource(e);
          if (!t) return;
          const n = t?.statusList?.primary;
          if (n?.icon) return {
            color: Usp(n.severity),
            letter: n.icon,
            tooltip: n.tooltip
          };
        }
      }, udr = re([C(0, Af)], udr);
    }
  });
async function Gsp(e, t, n, i) {
  switch (i.config.splitCwd) {
    case "workspaceRoot":
      if (t !== void 0 && n !== void 0) {
        if (t.length === 1) return t[0].uri;
        if (t.length > 1) {
          const r = {
              placeHolder: k(10210, null)
            },
            s = await n.executeCommand(sHe, [r]);
          return s ? Promise.resolve(s.uri) : void 0;
        }
      }
      return "";
    case "initial":
      return e.getInitialCwd();
    case "inherited":
      return e.getSpeculativeCwd();
  }
}
function Yg(e) {
  e.f1 = e.f1 ?? !0, e.category = e.category ?? Ysp, e.precondition = e.precondition ?? Or.processSupported;
  const t = e.run,
    n = e;
  return delete n.run, Ye(class extends vt {
    constructor() {
      super(n);
    }
    run(i, r, s) {
      return t(jsp(i), i, r, s);
    }
  });
}
function Zq_(e) {
  if (Array.isArray(e)) {
    if (e.every(t => t instanceof YXt)) return e;
  } else if (e instanceof YXt) return [e];
}
function ddr(e) {
  const t = e.run;
  return Yg({
    ...e,
    run: async (n, i, r, s) => {
      let o = Jq_(i, s);
      if (!o) {
        const c = (e.activeInstanceType === "view" ? n.groupService : e.activeInstanceType === "editor" ? n.editorService : n.service).activeInstance;
        if (!c) return;
        o = [c];
      }
      const a = [];
      for (const c of o) a.push(t(c, n, i, r));
      await Promise.all(a), e.runAfter && e.runAfter(o, n, i, r);
    }
  });
}
function eC(e) {
  const t = e.run;
  return Yg({
    ...e,
    run: (n, i, r) => {
      const s = n.service.activeInstance;
      if (s) return t(s, n, i, r);
    }
  });
}
function z8(e) {
  const t = e.run;
  return Yg({
    ...e,
    run: (n, i, r) => {
      const s = ba.find(n.service.detachedInstances, a => a.xterm.isFocused);
      if (s) return t(s.xterm, i, s, r);
      const o = n.service.activeInstance;
      if (o?.xterm) return t(o.xterm, i, o, r);
    }
  });
}
function jsp(e) {
  return {
    service: e.get(Af),
    configService: e.get(N8),
    groupService: e.get(rP),
    instanceService: e.get(dz),
    editorService: e.get(a$e),
    profileService: e.get(Cye),
    profileResolverService: e.get(lne)
  };
}