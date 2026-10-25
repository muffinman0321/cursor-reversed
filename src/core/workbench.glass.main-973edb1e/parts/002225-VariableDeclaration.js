var Ixt = L({
    "terminalUri.js"() {
      "use strict";

      E(), Yi(), Sn();
    }
  }),
  DAl,
  Ybs,
  Xbs,
  Qbs,
  Zbs,
  Jbs,
  bE0 = L({
    "terminalTabsList.js"() {
      "use strict";

      E(), v0e(), qn(), FT(), x0(), Jnt(), Tch(), n2r(), gu(), Xn(), vs(), qt(), Nse(), Oa(), Ve(), Yi(), rb(), na(), Sn(), Lt(), RC(), ss(), ds(), ur(), Vi(), wg(), dO(), f1(), kt(), nu(), g2(), er(), UC(), pM(), jl(), BXt(), n9e(), jp(), ex(), cye(), xv(), aDn(), Ext(), Dig(), Lig(), Ixt(), DAl = wi, Ybs = class extends nit {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super("TerminalTabsList", t, {
            getHeight: () => 22,
            getTemplateId: () => "terminal.tabs"
          }, [o.createInstance(Xbs, t, o.createInstance(kct, uDn), () => this.getSelectedElements(), () => this.hasText, () => this.hasActionBar)], {
            horizontalScrolling: !1,
            supportDynamicHeights: !1,
            selectionNavigation: !0,
            identityProvider: {
              getId: p => p?.instanceId
            },
            accessibilityProvider: o.createInstance(Qbs),
            smoothScrolling: i.getValue("workbench.list.smoothScrolling"),
            multipleSelectionSupport: !0,
            paddingBottom: 22,
            dnd: o.createInstance(Zbs),
            openOnSingleClick: !0
          }, e, n, i, o), this._configurationService = i, this._terminalService = r, this._terminalGroupService = s, this._themeService = l, this._storageService = c, this._hoverService = d, this._hasText = !0, this._hasActionBar = !0;
          const h = [this._terminalGroupService.onDidChangeInstances(() => this.refresh()), this._terminalGroupService.onDidChangeGroups(() => this.refresh()), this._terminalGroupService.onDidShow(() => this.refresh()), this._terminalGroupService.onDidChangeInstanceCapability(() => this.refresh()), this._terminalService.onAnyInstanceTitleChange(() => this.refresh()), this._terminalService.onAnyInstanceIconChange(() => this.refresh()), this._terminalService.onAnyInstancePrimaryStatusChange(() => this.refresh()), this._terminalService.onDidChangeConnectionState(() => this.refresh()), this._themeService.onDidColorThemeChange(() => this.refresh()), this._terminalGroupService.onDidChangeActiveInstance(p => {
            if (p) {
              const f = this._terminalGroupService.instances.indexOf(p);
              this.setSelection([f]), this.reveal(f);
            }
            this.refresh();
          }), this._storageService.onDidChangeValue(-1, "terminal.integrated.tabs.showDetailed", this.disposables)(() => this.refresh())];
          this.disposables.add(u.onWillShutdown(p => {
            Bc(h), h.length = 0;
          })), this.disposables.add(On(() => {
            Bc(h), h.length = 0;
          })), this.disposables.add(this.onMouseDblClick(async p => {
            if (this.getFocus().length === 0) {
              const g = await this._terminalService.createTerminal({
                location: Jb.Panel
              });
              this._terminalGroupService.setActiveInstance(g), await g.focusWhenReady();
            }
            this._terminalService.getEditingTerminal()?.instanceId !== p.element?.instanceId && this._getFocusMode() === "doubleClick" && this.getFocus().length === 1 && p.element?.focus(!0);
          })), this.disposables.add(this.onMouseClick(async p => {
            this._terminalService.getEditingTerminal()?.instanceId !== p.element?.instanceId && (p.browserEvent.altKey && p.element ? await this._terminalService.createTerminal({
              location: {
                parentTerminal: p.element
              }
            }) : this._getFocusMode() === "singleClick" && this.getSelection().length <= 1 && p.element?.focus(!0));
          })), this.disposables.add(this.onContextMenu(p => {
            if (!p.element) {
              this.setSelection([]);
              return;
            }
            const f = this.getSelectedElements();
            (!f || !f.find(g => p.element === g)) && this.setFocus(p.index !== void 0 ? [p.index] : []);
          })), this._terminalTabsSingleSelectedContextKey = is.tabsSingularSelection.bindTo(e), this._isSplitContextKey = is.splitTerminalTabFocused.bindTo(e), this.disposables.add(this.onDidChangeSelection(p => this._updateContextKey())), this.disposables.add(this.onDidChangeFocus(() => this._updateContextKey())), this.disposables.add(this.onDidOpen(async p => {
            const f = p.element;
            f && (this._terminalGroupService.setActiveInstance(f), p.editorOptions.preserveFocus || (await f.focusWhenReady()));
          })), this._decorationsProvider || (this._decorationsProvider = this.disposables.add(o.createInstance(Jbs)), this.disposables.add(a.registerDecorationsProvider(this._decorationsProvider))), this.refresh();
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
        refresh(t = !0) {
          t && this._terminalService.isEditable(void 0) && this.domFocus(), this.splice(0, this.length, this._terminalGroupService.instances.slice());
        }
        focusHover() {
          const t = this.getSelectedElements()[0];
          t && this._hoverService.showInstantHover({
            ...Nig(t, this._storageService),
            target: this.getHTMLElement(),
            trapFocus: !0
          }, !0);
        }
        _updateContextKey() {
          this._terminalTabsSingleSelectedContextKey.set(this.getSelectedElements().length === 1);
          const t = this.getFocusedElements();
          this._isSplitContextKey.set(t.length > 0 && this._terminalGroupService.instanceIsSplit(t[0]));
        }
        layout(t, e) {
          super.layout(t, e);
          const n = e ?? this.getHTMLElement().clientWidth,
            i = n >= 63,
            r = n > 105;
          (this._hasText !== i || this._hasActionBar !== r) && (this._hasText = i, this._hasActionBar = r, this.refresh());
        }
      }, Ybs = Ae([F(1, Dr), F(2, pp), F(3, fi), F(4, uy), F(5, IV), F(6, _n), F(7, Zbe), F(8, Ul), F(9, yi), F(10, Cp), F(11, iv)], Ybs), Xbs = class {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
          this._labels = e, this._getSelection = n, this._getHasText = i, this._getHasActionBar = r, this._instantiationService = s, this._terminalConfigurationService = o, this._terminalService = a, this._terminalGroupService = l, this._hoverService = c, this._keybindingService = u, this._listService = d, this._storageService = h, this._themeService = p, this._contextViewService = f, this._commandService = g, this.templateId = "terminal.tabs";
        }
        renderTemplate(t) {
          const e = gr(t, DAl(".terminal-tabs-entry")),
            n = {},
            i = new Pt(),
            r = i.add(this._labels.create(e, {
              supportHighlights: !0,
              supportDescriptionHighlights: !0,
              supportIcons: !0,
              hoverDelegate: {
                delay: 0,
                showHover: a => this._hoverService.showDelayedHover({
                  ...a,
                  actions: n.hoverActions,
                  target: e,
                  appearance: {
                    showPointer: !0
                  },
                  position: {
                    hoverPosition: this._terminalConfigurationService.config.tabs.location === "left" ? $u.RIGHT : $u.LEFT
                  }
                }, {
                  groupId: "terminal-tabs-list"
                })
              }
            })),
            s = gr(r.element, DAl(".actions")),
            o = i.add(new cR(s, {
              actionRunner: i.add(new Gbs()),
              actionViewItemProvider: (a, l) => a instanceof cF ? i.add(this._instantiationService.createInstance(EHe, a, {
                hoverDelegate: l.hoverDelegate
              })) : void 0
            }));
          return {
            element: e,
            label: r,
            actionBar: o,
            context: n,
            elementDisposables: new Pt(),
            templateDisposables: i
          };
        }
        renderElement(t, e, n) {
          const i = this._getHasText(),
            r = this._getHasActionBar(),
            s = this._terminalGroupService.getGroupForInstance(t);
          if (!s) throw new Error(`Could not find group for instance "${t.instanceId}"`);
          n.element.classList.toggle("has-text", i), n.element.classList.toggle("is-active", this._terminalGroupService.activeInstance === t), n.element.classList.toggle("terminal-contribution-needs-attention", t.hasContributedAttention);
          let o = "";
          if (s.terminalInstances.length > 1) {
            const f = s.terminalInstances.indexOf(t);
            f === 0 ? o = "\u250C " : f === s.terminalInstances.length - 1 ? o = "\u2514 " : o = "\u251C ";
          }
          const a = Nig(t, this._storageService);
          n.context.hoverActions = a.actions;
          const l = cDn(t, this._themeService.getColorTheme().type),
            c = this._instantiationService.invokeFunction(RAl, t);
          let u = "";
          if (i) this.fillActionBar(t, n), u = o, t.icon && (u += `$(${c}) ${t.title}`);else {
            const f = t.statusList.primary;
            f && f.severity > Wa.Ignore ? u = `${o}$(${f.icon?.id || c})` : u = `${o}$(${c})`;
          }
          r || n.actionBar.clear(), n.elementDisposables.add(si(n.element, Mr.AUXCLICK, f => {
            f.stopImmediatePropagation(), f.button === 1 && this._terminalService.safeDisposeTerminal(t);
          }));
          const d = [],
            h = FVe(t);
          h && d.push(h), l && d.push(...l), (t.hasContributedActions || t.hasContributedAttention) && d.push("terminal-contribution-icon"), n.label.setResource({
            resource: t.resource,
            name: u,
            description: i ? t.description : void 0
          }, {
            fileDecorations: {
              colors: !0,
              badges: i
            },
            title: {
              markdown: a.content,
              markdownNotSupportedFallback: void 0
            },
            extraClasses: d
          });
          const p = this._terminalService.getEditableData(t);
          n.label.element.classList.toggle("editable-tab", !!p), p && (n.elementDisposables.add(this._renderInputBox(n.label.element.querySelector(".monaco-icon-label-container"), t, p)), n.actionBar.clear());
        }
        _renderInputBox(t, e, n) {
          const i = e.title || "",
            r = new Qbn(t, this._contextViewService, {
              validationOptions: {
                validation: l => {
                  const c = n.validationMessage(l);
                  return !c || c.severity !== Wa.Error ? null : {
                    content: c.content,
                    formatContent: !0,
                    type: Eoe.ERROR
                  };
                }
              },
              ariaLabel: D(10368, null),
              inputBoxStyles: gRe
            });
          r.element.style.height = "22px", r.value = i, r.focus(), r.select({
            start: 0,
            end: i.length
          });
          const s = aZ((l, c) => {
              r.element.style.display = "none";
              const u = r.value;
              Bc(a), r.element.remove(), c && n.onFinish(u, l);
            }),
            o = () => {
              if (r.isInputValid()) {
                const l = n.validationMessage(r.value);
                l ? r.showMessage({
                  content: l.content,
                  formatContent: !0,
                  type: l.severity === Wa.Info ? Eoe.INFO : l.severity === Wa.Warning ? Eoe.WARNING : Eoe.ERROR
                }) : r.hideMessage();
              }
            };
          o();
          const a = [r, X0(r.inputElement, Mr.KEY_DOWN, l => {
            l.stopPropagation(), l.equals(Xe.Enter) ? s(r.isInputValid(), !0) : l.equals(Xe.Escape) && s(!1, !0);
          }), X0(r.inputElement, Mr.KEY_UP, l => {
            o();
          }), si(r.inputElement, Mr.BLUR, () => {
            s(r.isInputValid(), !0);
          })];
          return On(() => {
            s(!1, !1);
          });
        }
        disposeElement(t, e, n) {
          n.elementDisposables.clear(), n.actionBar.clear();
        }
        disposeTemplate(t) {
          t.elementDisposables.dispose(), t.templateDisposables.dispose();
        }
        fillActionBar(t, e) {
          const n = [e.elementDisposables.add(new rl("workbench.action.terminal.splitActiveTab", jg.split.short, ni.asClassName(yt.splitHorizontal), !0, async () => {
            this._runForSelectionOrInstance(t, async i => {
              this._terminalService.createTerminal({
                location: {
                  parentTerminal: i
                }
              });
            });
          }))];
          if (t.shellLaunchConfig.tabActions) for (const i of t.shellLaunchConfig.tabActions) n.push(e.elementDisposables.add(new rl(i.id, i.label, i.icon ? ni.asClassName(i.icon) : void 0, !0, async () => {
            this._runForSelectionOrInstance(t, r => this._commandService.executeCommand(i.id, t));
          })));
          n.push(e.elementDisposables.add(new rl("workbench.action.terminal.killActiveTab", jg.kill.short, ni.asClassName(yt.trashcan), !0, async () => {
            this._runForSelectionOrInstance(t, i => this._terminalService.safeDisposeTerminal(i));
          }))), e.actionBar.clear();
          for (const i of n) e.actionBar.push(i, {
            icon: !0,
            label: !1,
            keybinding: this._keybindingService.lookupKeybinding(i.id)?.getLabel()
          });
        }
        _runForSelectionOrInstance(t, e) {
          const n = this._getSelection();
          if (n.includes(t)) for (const i of n) i && e(i);else e(t);
          this._terminalGroupService.focusTabs(), this._listService.lastFocusedList?.focusNext();
        }
      }, Xbs = Ae([F(5, _n), F(6, IJ), F(7, uy), F(8, IV), F(9, iv), F(10, Nl), F(11, pp), F(12, yi), F(13, Ul), F(14, XN), F(15, sr)], Xbs), Qbs = class {
        constructor(t) {
          this._terminalGroupService = t;
        }
        getWidgetAriaLabel() {
          return D(10369, null);
        }
        getAriaLabel(t) {
          let e = "";
          const n = this._terminalGroupService.getGroupForInstance(t);
          if (n && n.terminalInstances?.length > 1) {
            const i = n.terminalInstances.indexOf(t);
            e = D(10370, null, t.instanceId, t.title, i + 1, n.terminalInstances.length);
          } else e = D(10371, null, t.instanceId, t.title);
          return e;
        }
      }, Qbs = Ae([F(0, IV)], Qbs), Zbs = class extends at {
        constructor(t, e, n) {
          super(), this._terminalService = t, this._terminalGroupService = e, this._listService = n, this._autoFocusDisposable = this._register(new ei()), this._primaryBackend = this._terminalService.getPrimaryBackend();
        }
        getDragURI(t) {
          return this._terminalService.getEditingTerminal()?.instanceId === t.instanceId ? null : t.resource.toString();
        }
        getDragLabel(t, e) {
          return t.length === 1 ? t[0].title : void 0;
        }
        onDragLeave() {
          this._autoFocusInstance = void 0, this._autoFocusDisposable.clear();
        }
        onDragStart(t, e) {
          if (!e.dataTransfer) return;
          const n = t.getData();
          if (!Array.isArray(n)) return;
          const i = n.filter(r => "instanceId" in r);
          i.length > 0 && e.dataTransfer.setData("Terminals", JSON.stringify(i.map(r => r.resource.toString())));
        }
        onDragOver(t, e, n, i, r) {
          if (t instanceof AJo && !Nbn(r, dF.FILES, dF.RESOURCES, "Terminals", woe.FILES)) return !1;
          const s = this._autoFocusInstance !== e;
          return s && (this._autoFocusDisposable.clear(), this._autoFocusInstance = e), !e && !Nbn(r, "Terminals") ? t instanceof H1t : (s && e && (this._autoFocusDisposable.value = $l(() => {
            this._terminalService.setActiveInstance(e), this._autoFocusInstance = void 0;
          }, 500)), {
            feedback: n ? [n] : void 0,
            accept: !0,
            effect: {
              type: EJo.Move,
              position: IJo.Over
            }
          });
        }
        async drop(t, e, n, i, r) {
          this._autoFocusDisposable.clear(), this._autoFocusInstance = void 0;
          let s;
          const o = [],
            a = Fig(r);
          if (a) for (const c of a) {
            const u = this._terminalService.getInstanceFromResource(c);
            if (u) Array.isArray(s) ? s.push(u) : s = [u], this._terminalService.moveToTerminalView(u);else if (this._primaryBackend) {
              const d = dDn(c);
              d.instanceId && o.push(this._primaryBackend.requestDetachInstance(d.workspaceId, d.instanceId));
            }
          }
          if (o.length) {
            let c = await Promise.all(o);
            c = c.filter(d => d !== void 0);
            let u;
            for (const d of c) u = await this._terminalService.createTerminal({
              config: {
                attachPersistentProcess: d
              }
            });
            u && this._terminalService.setActiveInstance(u);
            return;
          }
          if (s === void 0) {
            if (!(t instanceof H1t)) {
              this._handleExternalDrop(e, r);
              return;
            }
            const c = t.getData();
            if (!c || !Array.isArray(c)) return;
            s = [];
            for (const u of c) "instanceId" in u && s.push(u);
          }
          if (!e) {
            this._terminalGroupService.moveGroupToEnd(s), this._terminalService.setActiveInstance(s[0]);
            const c = this._terminalGroupService.getGroupForInstance(s[0]);
            if (c) {
              const u = this._terminalGroupService.groups.indexOf(c);
              this._listService.lastFocusedList?.setSelection([u]);
            }
            return;
          }
          this._terminalGroupService.moveGroup(s, e), this._terminalService.setActiveInstance(s[0]);
          const l = this._terminalGroupService.getGroupForInstance(s[0]);
          if (l) {
            const c = this._terminalGroupService.groups.indexOf(l);
            this._listService.lastFocusedList?.setSelection([c]);
          }
        }
        async _handleExternalDrop(t, e) {
          if (!t || !e.dataTransfer) return;
          let n;
          const i = e.dataTransfer.getData(dF.RESOURCES);
          i && (n = st.parse(JSON.parse(i)[0]));
          const r = e.dataTransfer.getData(woe.FILES);
          !n && r && (n = st.file(JSON.parse(r)[0])), !n && e.dataTransfer.files.length > 0 && koe(e.dataTransfer.files[0]) && (n = st.file(koe(e.dataTransfer.files[0]))), n && (this._terminalService.setActiveInstance(t), t.focus(), await t.sendPath(n, !1));
        }
      }, Zbs = Ae([F(0, uy), F(1, IV), F(2, pp)], Zbs), Jbs = class extends at {
        constructor(t) {
          super(), this._terminalService = t, this.label = D(10372, null), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._register(this._terminalService.onAnyInstancePrimaryStatusChange(e => this._onDidChange.fire([e.resource])));
        }
        provideDecorations(t) {
          if (t.scheme !== Mt.vscodeTerminal) return;
          const e = this._terminalService.getInstanceFromResource(t);
          if (!e) return;
          const n = e?.statusList?.primary;
          if (n?.icon) return {
            color: gE0(n.severity),
            letter: n.icon,
            tooltip: n.tooltip
          };
        }
      }, Jbs = Ae([F(0, uy)], Jbs);
    }
  });
async function Big(t, e, n, i) {
  switch (i.config.splitCwd) {
    case "workspaceRoot":
      if (e !== void 0 && n !== void 0) {
        if (e.length === 1) return e[0].uri;
        if (e.length > 1) {
          const r = {
              placeHolder: D(10210, null)
            },
            s = await n.executeCommand(axt, [r]);
          return s ? Promise.resolve(s.uri) : void 0;
        }
      }
      return "";
    case "initial":
      return t.getInitialCwd();
    case "inherited":
      return t.getSpeculativeCwd();
  }
}
function k_(t) {
  t.f1 = t.f1 ?? !0, t.category = t.category ?? zig, t.precondition = t.precondition ?? is.processSupported;
  const e = t.run,
    n = t;
  return delete n.run, Ht(class extends ln {
    constructor() {
      super(n);
    }
    run(i, r, s) {
      return e(Uig(i), i, r, s);
    }
  });
}
function yE0(t) {
  if (Array.isArray(t)) {
    if (t.every(e => e instanceof oDn)) return t;
  } else if (t instanceof oDn) return [t];
}
function eys(t) {
  const e = t.run;
  return k_({
    ...t,
    run: async (n, i, r, s) => {
      let o = kE0(i, s);
      if (!o) {
        const l = (t.activeInstanceType === "view" ? n.groupService : t.activeInstanceType === "editor" ? n.editorService : n.service).activeInstance;
        if (!l) return;
        o = [l];
      }
      const a = [];
      for (const l of o) a.push(e(l, n, i, r));
      await Promise.all(a), t.runAfter && t.runAfter(o, n, i, r);
    }
  });
}
function ER(t) {
  const e = t.run;
  return k_({
    ...t,
    run: (n, i, r) => {
      const s = n.service.activeInstance;
      if (s) return e(s, n, i, r);
    }
  });
}
function UV(t) {
  const e = t.run;
  return k_({
    ...t,
    run: (n, i, r) => {
      const s = ip.find(n.service.detachedInstances, a => a.xterm.isFocused);
      if (s) return e(s.xterm, i, s, r);
      const o = n.service.activeInstance;
      if (o?.xterm) return e(o.xterm, i, o, r);
    }
  });
}
function Uig(t) {
  return {
    service: t.get(uy),
    configService: t.get(IJ),
    groupService: t.get(IV),
    instanceService: t.get(xJ),
    editorService: t.get(alt),
    profileService: t.get(mVe),
    profileResolverService: t.get(hTe)
  };
}