var ZRa = class extends Ee {
  constructor(e, t) {
    super(), this.outputService = e, this.editorService = t, this.registerActions();
  }
  registerActions() {
    this.registerSwitchOutputAction(), this.registerAddCompoundLogAction(), this.registerRemoveLogAction(), this.registerShowOutputChannelsAction(), this.registerClearOutputAction(), this.registerToggleAutoScrollAction(), this.registerOpenActiveOutputFileAction(), this.registerOpenActiveOutputFileInAuxWindowAction(), this.registerSaveActiveOutputAsAction(), this.registerShowLogsAction(), this.registerOpenLogFileAction(), this.registerConfigureActiveOutputLogLevelAction(), this.registerLogLevelFilterActions(), this.registerClearFilterActions(), this.registerExportLogsAction(), this.registerImportLogAction();
  }
  registerSwitchOutputAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.output.action.switchBetweenOutputs",
          title: k(8430, null)
        });
      }
      async run(r, s) {
        s && r.get(Vk).showChannel(s, !0);
      }
    }));
    const e = new Le("workbench.output.menu.switchOutput");
    this._register(Fn.appendMenuItem(Le.ViewTitle, {
      submenu: e,
      title: k(8431, null),
      group: "navigation",
      when: he.equals("view", LC),
      order: 1,
      isSelection: !0
    }));
    const t = new Map();
    this._register(en(() => Oo(t.values())));
    const n = r => {
      for (const s of r) {
        const o = s.label,
          a = s.user ? "2_user_outputchannels" : s.extensionId ? "0_ext_outputchannels" : "1_core_outputchannels";
        t.set(s.id, Ye(class extends vt {
          constructor() {
            super({
              id: `workbench.action.output.show.${s.id}`,
              title: o,
              toggled: fIo.isEqualTo(s.id),
              menu: {
                id: e,
                group: a
              }
            });
          }
          async run(c) {
            return c.get(Vk).showChannel(s.id, !0);
          }
        }));
      }
    };
    n(this.outputService.getChannelDescriptors());
    const i = yn.as(o9.OutputChannels);
    this._register(i.onDidRegisterChannel(r => {
      const s = this.outputService.getChannelDescriptor(r);
      s && n([s]);
    })), this._register(i.onDidRemoveChannel(r => {
      t.get(r.id)?.dispose(), t.delete(r.id);
    }));
  }
  registerAddCompoundLogAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.output.addCompoundLog",
          title: De(8453, "Add Compound Log..."),
          category: De(8454, "Output"),
          f1: !0,
          menu: [{
            id: Le.ViewTitle,
            when: he.equals("view", LC),
            group: "2_add"
          }]
        });
      }
      async run(e) {
        const t = e.get(Vk),
          n = e.get(Vs),
          i = [],
          r = [];
        for (const a of t.getChannelDescriptors()) a.log && !a.user && (a.extensionId ? i.push(a) : r.push(a));
        const s = [];
        for (const a of r.sort((c, l) => c.label.localeCompare(l.label))) s.push(a);
        i.length && r.length && s.push({
          type: "separator",
          label: k(8432, null)
        });
        for (const a of i.sort((c, l) => c.label.localeCompare(l.label))) s.push(a);
        const o = await n.pick(s, {
          placeHolder: k(8433, null),
          canPickMany: !0
        });
        o?.length && t.showChannel(t.registerCompoundLogChannel(o));
      }
    }));
  }
  registerRemoveLogAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.output.remove",
          title: De(8455, "Remove Output..."),
          category: De(8456, "Output"),
          f1: !0
        });
      }
      async run(e) {
        const t = e.get(Vk),
          n = e.get(Vs),
          i = e.get(pi),
          r = t.getChannelDescriptors().filter(a => a.user);
        if (r.length === 0) {
          i.info(k(8434, null));
          return;
        }
        const s = await n.pick(r, {
          placeHolder: k(8435, null),
          canPickMany: !0
        });
        if (!s?.length) return;
        const o = yn.as(o9.OutputChannels);
        for (const a of s) o.removeChannel(a.id);
      }
    }));
  }
  registerShowOutputChannelsAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.showOutputChannels",
          title: De(8457, "Show Output Channels..."),
          category: De(8458, "Output"),
          f1: !0
        });
      }
      async run(e) {
        const t = e.get(Vk),
          n = e.get(Vs),
          i = [],
          r = [];
        for (const a of t.getChannelDescriptors()) a.extensionId ? i.push(a) : r.push(a);
        const s = [];
        for (const {
          id: a,
          label: c
        } of i) s.push({
          id: a,
          label: c
        });
        i.length && r.length && s.push({
          type: "separator"
        });
        for (const {
          id: a,
          label: c
        } of r) s.push({
          id: a,
          label: c
        });
        const o = await n.pick(s, {
          placeHolder: k(8436, null)
        });
        if (o) return t.showChannel(o.id);
      }
    }));
  }
  registerClearOutputAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.output.action.clearOutput",
          title: De(8459, "Clear Output"),
          category: Kn.View,
          menu: [{
            id: Le.ViewTitle,
            when: he.equals("view", LC),
            group: "navigation",
            order: 2
          }, {
            id: Le.CommandPalette
          }, {
            id: Le.EditorContext,
            when: uIo
          }],
          icon: Oe.clearAll
        });
      }
      async run(e) {
        const t = e.get(Vk),
          n = e.get(P0),
          i = t.getActiveChannel();
        i && (i.clear(), n.playSignal(Of.clear));
      }
    }));
  }
  registerToggleAutoScrollAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.output.action.toggleAutoScroll",
          title: De(8460, "Toggle Auto Scrolling"),
          tooltip: k(8437, null),
          menu: {
            id: Le.ViewTitle,
            when: he.and(he.equals("view", LC)),
            group: "navigation",
            order: 3
          },
          icon: Oe.lock,
          toggled: {
            condition: gIo,
            icon: Oe.unlock,
            tooltip: k(8438, null)
          }
        });
      }
      async run(e) {
        const t = e.get(Oc).getActiveViewWithId(LC);
        t.scrollLock = !t.scrollLock;
      }
    }));
  }
  registerOpenActiveOutputFileAction() {
    const e = this;
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openActiveLogOutputFile",
          title: De(8461, "Open Output in Editor"),
          menu: [{
            id: Le.ViewTitle,
            when: he.equals("view", LC),
            group: "navigation",
            order: 4,
            isHiddenByDefault: !0
          }],
          icon: Oe.goToFile
        });
      }
      async run() {
        e.openActiveOutput();
      }
    }));
  }
  registerOpenActiveOutputFileInAuxWindowAction() {
    const e = this;
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openActiveLogOutputFileInNewWindow",
          title: De(8462, "Open Output in New Window"),
          menu: [{
            id: Le.ViewTitle,
            when: he.equals("view", LC),
            group: "navigation",
            order: 5,
            isHiddenByDefault: !0
          }],
          icon: Oe.emptyWindow
        });
      }
      async run() {
        e.openActiveOutput(WEi);
      }
    }));
  }
  registerSaveActiveOutputAsAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.saveActiveLogOutputAs",
          title: De(8463, "Save Output As..."),
          menu: [{
            id: Le.ViewTitle,
            when: he.equals("view", LC),
            group: "1_export",
            order: 1
          }]
        });
      }
      async run(e) {
        const t = e.get(Vk),
          n = t.getActiveChannel();
        if (n) {
          const i = t.getChannelDescriptors().find(r => r.id === n.id);
          i && (await t.saveOutputAs(i));
        }
      }
    }));
  }
  async openActiveOutput(e) {
    const t = this.outputService.getActiveChannel();
    t && (await this.editorService.openEditor({
      resource: t.uri,
      options: {
        pinned: !0
      }
    }, e));
  }
  registerConfigureActiveOutputLogLevelAction() {
    const e = new Le("workbench.output.menu.logLevel");
    this._register(Fn.appendMenuItem(Le.ViewTitle, {
      submenu: e,
      title: k(8439, null),
      group: "navigation",
      when: he.and(he.equals("view", LC), hIo),
      icon: Oe.gear,
      order: 6
    }));
    let t = 0;
    const n = i => {
      this._register(Ye(class extends vt {
        constructor() {
          super({
            id: `workbench.action.output.activeOutputLogLevel.${i}`,
            title: Grs(i).value,
            toggled: pIo.isEqualTo(Qfe(i)),
            menu: {
              id: e,
              order: t++,
              group: "0_level"
            }
          });
        }
        async run(r) {
          const s = r.get(Vk),
            o = s.getActiveChannel();
          if (o) {
            const a = s.getChannelDescriptor(o.id);
            a && s.setLogLevel(a, i);
          }
        }
      }));
    };
    n(Nh.Trace), n(Nh.Debug), n(Nh.Info), n(Nh.Warning), n(Nh.Error), n(Nh.Off), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.output.activeOutputLogLevelDefault",
          title: k(8440, null),
          menu: {
            id: e,
            order: t,
            group: "1_default"
          },
          precondition: mIo.negate()
        });
      }
      async run(i) {
        const r = i.get(Vk),
          s = i.get(c1),
          o = i.get(jXn),
          a = r.getActiveChannel();
        if (a) {
          const c = r.getChannelDescriptor(a.id);
          if (c && INe(c)) {
            const l = s.getLogLevel(c.source.resource);
            return await o.setDefaultLogLevel(l, c.extensionId);
          }
        }
      }
    }));
  }
  registerShowLogsAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.showLogs",
          title: De(8464, "Show Logs..."),
          category: Kn.Developer,
          menu: {
            id: Le.CommandPalette
          }
        });
      }
      async run(e) {
        const t = e.get(Vk),
          n = e.get(Vs),
          i = [],
          r = [];
        for (const a of t.getChannelDescriptors()) a.log && (a.extensionId ? i.push(a) : r.push(a));
        const s = [];
        for (const {
          id: a,
          label: c
        } of r) s.push({
          id: a,
          label: c
        });
        i.length && r.length && s.push({
          type: "separator",
          label: k(8441, null)
        });
        for (const {
          id: a,
          label: c
        } of i) s.push({
          id: a,
          label: c
        });
        const o = await n.pick(s, {
          placeHolder: k(8442, null)
        });
        if (o) return t.showChannel(o.id);
      }
    }));
  }
  registerOpenLogFileAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openLogFile",
          title: De(8465, "Open Log..."),
          category: Kn.Developer,
          menu: {
            id: Le.CommandPalette
          },
          metadata: {
            description: "workbench.action.openLogFile",
            args: [{
              name: "logFile",
              schema: {
                markdownDescription: k(8443, null),
                type: "string"
              }
            }]
          }
        });
      }
      async run(e, t) {
        const n = e.get(Vk),
          i = e.get(Vs),
          r = e.get(hn);
        let s;
        const o = t && typeof t == "string" ? t : void 0,
          a = [],
          c = [];
        for (const l of n.getChannelDescriptors()) if (l.log) {
          const u = {
            id: l.id,
            label: l.label
          };
          l.extensionId ? a.push(u) : c.push(u), u.id === o && (s = u);
        }
        if (!s) {
          const l = [...a.sort((u, h) => u.label.localeCompare(h.label))];
          l.length && c.length && (l.push({
            type: "separator"
          }), l.push(...c.sort((u, h) => u.label.localeCompare(h.label)))), s = await i.pick(l, {
            placeHolder: k(8444, null)
          });
        }
        if (s?.id) {
          const l = n.getChannel(s.id);
          l && (await r.openEditor({
            resource: l.uri,
            options: {
              pinned: !0
            }
          }));
        }
      }
    }));
  }
  registerLogLevelFilterActions() {
    let e = 0;
    const t = (n, i) => {
      this._register(Ye(class extends Rm {
        constructor() {
          super({
            id: `workbench.actions.${LC}.toggle.${Qfe(n)}`,
            title: Grs(n).value,
            metadata: {
              description: De(8466, "Show or hide {0} messages in the output", Qfe(n))
            },
            toggled: i,
            menu: {
              id: ySe,
              group: "2_log_filter",
              when: he.and(he.equals("view", LC), dIo),
              order: e++
            },
            viewId: LC
          });
        }
        async runInView(r, s) {
          this.toggleLogLevelFilter(r.get(Vk), n);
        }
        toggleLogLevelFilter(r, s) {
          switch (s) {
            case Nh.Trace:
              r.filters.trace = !r.filters.trace;
              break;
            case Nh.Debug:
              r.filters.debug = !r.filters.debug;
              break;
            case Nh.Info:
              r.filters.info = !r.filters.info;
              break;
            case Nh.Warning:
              r.filters.warning = !r.filters.warning;
              break;
            case Nh.Error:
              r.filters.error = !r.filters.error;
              break;
          }
        }
      }));
    };
    t(Nh.Trace, vIo), t(Nh.Debug, _Io), t(Nh.Info, bIo), t(Nh.Warning, yIo), t(Nh.Error, SIo);
  }
  registerClearFilterActions() {
    this._register(Ye(class extends Rm {
      constructor() {
        super({
          id: `workbench.actions.${LC}.clearFilterText`,
          title: k(8445, null),
          keybinding: {
            when: kIo,
            weight: 200,
            primary: ve.Escape
          },
          viewId: LC
        });
      }
      async runInView(e, t) {
        t.clearFilterText();
      }
    }));
  }
  registerExportLogsAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.exportLogs",
          title: De(8467, "Export Logs..."),
          f1: !0,
          category: Kn.Developer,
          menu: [{
            id: Le.ViewTitle,
            when: he.equals("view", LC),
            group: "1_export",
            order: 2
          }]
        });
      }
      async run(e) {
        const t = e.get(Vk),
          n = e.get(Vs),
          i = [],
          r = [],
          s = [];
        for (const c of t.getChannelDescriptors()) c.log && (c.extensionId ? i.push(c) : c.user ? s.push(c) : r.push(c));
        const o = [];
        for (const c of r.sort((l, u) => l.label.localeCompare(u.label))) o.push(c);
        i.length && r.length && o.push({
          type: "separator",
          label: k(8446, null)
        });
        for (const c of i.sort((l, u) => l.label.localeCompare(u.label))) o.push(c);
        s.length && (i.length || r.length) && o.push({
          type: "separator",
          label: k(8447, null)
        });
        for (const c of s.sort((l, u) => l.label.localeCompare(u.label))) o.push(c);
        const a = await n.pick(o, {
          placeHolder: k(8448, null),
          canPickMany: !0
        });
        a?.length && (await t.saveOutputAs(...a));
      }
    }));
  }
  registerImportLogAction() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.importLog",
          title: De(8468, "Import Log..."),
          f1: !0,
          category: Kn.Developer,
          menu: [{
            id: Le.ViewTitle,
            when: he.equals("view", LC),
            group: "2_add",
            order: 2
          }]
        });
      }
      async run(e) {
        const t = e.get(Vk),
          n = e.get(Uf),
          i = e.get(ei),
          r = await n.showOpenDialog({
            title: k(8449, null),
            canSelectFiles: !0,
            canSelectFolders: !1,
            canSelectMany: !0,
            filters: [{
              name: k(8450, null),
              extensions: ["log"]
            }]
          });
        if (r?.length) {
          const s = _o(r[0]),
            o = i.getWorkspace().id,
            a = Jbe(`${VTk}${Date.now()}`, o);
          yn.as(o9.OutputChannels).registerChannel({
            id: a,
            label: s,
            log: !0,
            user: !0,
            workspaceId: o,
            source: r.length === 1 ? {
              resource: r[0]
            } : r.map(c => ({
              resource: c,
              name: _o(c).split(".")[0]
            }))
          }), t.showChannel(a);
        }
      }
    }));
  }
};
ZRa = re([C(0, Vk), C(1, hn)], ZRa), yn.as(Mu.Workbench).registerWorkbenchContribution(ZRa, 3, {
  disableInGlass: !0
}), yn.as(gu.Configuration).registerConfiguration({
  id: "output",
  order: 30,
  title: k(8451, null),
  type: "object",
  properties: {
    "output.smartScroll.enabled": {
      type: "boolean",
      description: k(8452, null),
      default: !0,
      scope: 4,
      tags: ["output"]
    }
  }
}), rs.registerKeybindingRule({
  id: "cursorWordAccessibilityLeft",
  when: he.and(mn.textInputFocus, AE, xve, he.equals(bT.key, LC)),
  primary: Me.CtrlCmd | ve.LeftArrow,
  weight: 200
}), rs.registerKeybindingRule({
  id: "cursorWordAccessibilityLeftSelect",
  when: he.and(mn.textInputFocus, AE, xve, he.equals(bT.key, LC)),
  primary: Me.CtrlCmd | Me.Shift | ve.LeftArrow,
  weight: 200
}), rs.registerKeybindingRule({
  id: "cursorWordAccessibilityRight",
  when: he.and(mn.textInputFocus, AE, xve, he.equals(bT.key, LC)),
  primary: Me.CtrlCmd | ve.RightArrow,
  weight: 200
}), rs.registerKeybindingRule({
  id: "cursorWordAccessibilityRightSelect",
  when: he.and(mn.textInputFocus, AE, xve, he.equals(bT.key, LC)),
  primary: Me.CtrlCmd | Me.Shift | ve.RightArrow,
  weight: 200
}), I(), Hr(), ut(), Si(), wm(), pr(), hh(), bd(), OA(), I(), ut(), Vn(), L_(), nt(), dn(), OA(), us(), Sn(), Gc(), $i(), ao(), ka(), bd(), hHe(), lo(), Jt(), gn(), Wi(), Id(), XC(), W0(), yu(), ut(), we(), Xn(), Cc(), rr(), gXs(), Iz(), ni(), Ls();
var QRa = class extends ten {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    const p = new b9(bm.MARKERS_VIEW_STORAGE_ID, h),
      g = p.getMemento(1, 1);
    super({
      ...e,
      filterOptions: {
        placeholder: k(8474, null),
        focusContextKey: kIo.key,
        text: g.filter || "",
        history: []
      }
    }, t, n, i, r, s, o, a, c, l), this.outputService = u, this.editorPromise = null, this.editorListeners = this._register(new We()), this.memento = p, this.panelState = g;
    const f = u.filters;
    f.text = this.panelState.filter || "", f.trace = this.panelState.showTrace ?? !0, f.debug = this.panelState.showDebug ?? !0, f.info = this.panelState.showInfo ?? !0, f.warning = this.panelState.showWarning ?? !0, f.error = this.panelState.showError ?? !0, f.categories = this.panelState.categories ?? "", this.scrollLockContextKey = gIo.bindTo(this.contextKeyService);
    const v = this._register(o.createChild(new wy([Tn, this.scopedContextKeyService])));
    this.editor = this._register(v.createInstance(JRa)), this._register(this.editor.onTitleAreaUpdate(() => {
      this.updateTitle(this.editor.getTitle()), this.updateActions();
    })), this._register(this.onDidChangeBodyVisibility(() => this.onDidChangeVisibility(this.isBodyVisible()))), this._register(this.filterWidget.onDidChangeFilterText(b => u.filters.text = b)), this.checkMoreFilters(), this._register(u.filters.onDidChange(() => this.checkMoreFilters()));
  }
  get scrollLock() {
    return !!this.scrollLockContextKey.get();
  }
  set scrollLock(e) {
    this.scrollLockContextKey.set(e);
  }
  showChannel(e, t) {
    this.channelId !== e.id && this.setInput(e), t || this.focus();
  }
  focus() {
    super.focus(), this.editorPromise?.then(() => this.editor.focus());
  }
  clearFilterText() {
    this.filterWidget.setFilterText("");
  }
  renderBody(e) {
    super.renderBody(e), this.editor.create(e), e.classList.add("output-view");
    const t = this.editor.getControl();
    t.setAriaOptions({
      role: "document",
      activeDescendant: void 0
    }), this.editorListeners.clear(), this.editorListeners.add(t.onDidChangeModelContent(() => {
      this.scrollLock || this.editor.revealLastLine();
    })), this.editorListeners.add(t.onDidChangeCursorPosition(n => {
      if (n.reason !== 3 || !this.configurationService.getValue("output.smartScroll.enabled")) return;
      const i = t.getModel();
      if (i) {
        const r = n.position.lineNumber,
          s = i.getLineCount();
        this.scrollLock = s !== r;
      }
    }));
  }
  layoutBodyContent(e, t) {
    this.editor.layout(new Pc(t, e));
  }
  onDidChangeVisibility(e) {
    this.editor.setVisible(e), e || this.clearInput();
  }
  setInput(e) {
    this.channelId = e.id, this.checkMoreFilters();
    const t = this.createInput(e);
    (!this.editor.input || !t.matches(this.editor.input)) && (this.editorPromise?.cancel(), this.editorPromise = Vb(n => this.editor.setInput(t, {
      preserveFocus: !0
    }, Object.create(null), n).then(() => this.editor)));
  }
  checkMoreFilters() {
    const e = this.outputService.filters;
    this.filterWidget.checkMoreFilters(!e.trace || !e.debug || !e.info || !e.warning || !e.error || !!this.channelId && e.categories.includes(`,${this.channelId}:`));
  }
  clearInput() {
    this.channelId = void 0, this.editor.clearInput(), this.editorPromise = null;
  }
  dispose() {
    this.editorPromise?.cancel(), this.editorPromise = null, super.dispose();
  }
  createInput(e) {
    return this.instantiationService.createInstance(Oye, e.uri, k(8475, null, e.label), k(8476, null, e.label), void 0, void 0);
  }
  saveState() {
    const e = this.outputService.filters;
    this.panelState.filter = e.text, this.panelState.showTrace = e.trace, this.panelState.showDebug = e.debug, this.panelState.showInfo = e.info, this.panelState.showWarning = e.warning, this.panelState.showError = e.error, this.panelState.categories = e.categories, this.memento.saveMemento(), super.saveState();
  }
};
QRa = re([C(1, Yr), C(2, Jo), C(3, qt), C(4, Tn), C(5, ah), C(6, wt), C(7, zs), C(8, Gr), C(9, _a), C(10, Vk), C(11, _n)], QRa);
var JRa = class extends zyr {
  constructor(e, t, n, i, r, s, o, a) {
    super(LC, s.activeGroup, e, t, i, r, s, o, a), this.configurationService = n, this.resourceContext = this._register(e.createInstance(Ru));
  }
  getId() {
    return LC;
  }
  getTitle() {
    return k(8477, null);
  }
  getConfigurationOverrides(e) {
    const t = super.getConfigurationOverrides(e);
    t.wordWrap = "on", t.lineNumbers = "off", t.glyphMargin = !1, t.lineDecorationsWidth = 20, t.rulers = [], t.folding = !1, t.scrollBeyondLastLine = !1, t.renderLineHighlight = "none", t.minimap = {
      enabled: !1
    }, t.renderValidationDecorations = "editable", t.padding = void 0, t.readOnly = !0, t.unicodeHighlight = {
      nonBasicASCII: !1,
      invisibleCharacters: !1,
      ambiguousCharacters: !1
    };
    const n = this.configurationService.getValue("[Log]");
    return n && (n["editor.minimap.enabled"] && (t.minimap = {
      enabled: !0
    }), "editor.wordWrap" in n && (t.wordWrap = n["editor.wordWrap"])), t;
  }
  getAriaLabel() {
    return this.input ? this.input.getAriaLabel() : k(8478, null);
  }
  computeAriaLabel() {
    return this.input ? rlr(this.input, void 0, void 0, this.editorGroupService.count) : this.getAriaLabel();
  }
  async setInput(e, t, n, i) {
    const r = !(t && t.preserveFocus);
    this.input && e.matches(this.input) || (this.input && this.input.dispose(), await super.setInput(e, t, n, i), !i.isCancellationRequested && (this.resourceContext.set(e.resource), r && this.focus(), this.revealLastLine()));
  }
  clearInput() {
    this.input && this.input.dispose(), super.clearInput(), this.resourceContext.reset();
  }
  createEditor(e) {
    e.setAttribute("role", "document"), super.createEditor(e);
    const t = this.scopedContextKeyService;
    t && uIo.bindTo(t).set(!0);
  }
  _getContributions() {
    return [...YC.getEditorContributions(), {
      id: EQn.ID,
      ctor: EQn,
      instantiation: 0
    }];
  }
  getCodeEditorWidgetOptions() {
    return {
      contributions: this._getContributions()
    };
  }
};
JRa = re([C(0, wt), C(1, _n), C(2, qt), C(3, Fv), C(4, Gr), C(5, ys), C(6, hn), C(7, Mi)], JRa);
var EQn = class extends Ee {
  constructor(e, t) {
    super(), this.editor = e, this.outputService = t, this.modelDisposables = this._register(new We()), this.hiddenAreas = [], this.categories = new Map(), this.decorationsCollection = e.createDecorationsCollection(), this._register(e.onDidChangeModel(() => this.onDidChangeModel())), this._register(this.outputService.filters.onDidChange(() => e.hasModel() && this.filter(e.getModel())));
  }
  onDidChangeModel() {
    if (this.modelDisposables.clear(), this.hiddenAreas = [], this.categories.clear(), !this.editor.hasModel()) return;
    const e = this.editor.getModel();
    this.filter(e);
    const t = () => {
      const i = e.getLineCount();
      return i > 1 && e.getLineMaxColumn(i) === 1 ? i - 1 : i;
    };
    let n = t();
    this.modelDisposables.add(e.onDidChangeContent(i => {
      i.changes.every(r => r.range.startLineNumber > n) ? this.filterIncremental(e, n + 1) : this.filter(e), n = t();
    }));
  }
  filter(e) {
    this.hiddenAreas = [], this.decorationsCollection.clear(), this.filterIncremental(e, 1);
  }
  filterIncremental(e, t) {
    const {
      findMatches: n,
      hiddenAreas: i,
      categories: r
    } = this.compute(e, t);
    if (this.hiddenAreas.push(...i), this.editor.setHiddenAreas(this.hiddenAreas, this), n.length && this.decorationsCollection.append(n), r.size) {
      const s = this;
      for (const [o, a] of r) this.categories.has(o) || (this.categories.set(o, a), this.modelDisposables.add(Ye(class extends vt {
        constructor() {
          super({
            id: `workbench.actions.${LC}.toggle.${o}`,
            title: a,
            toggled: he.regex(wIo.key, new RegExp(`.*,${KC(o)},.*`)).negate(),
            menu: {
              id: ySe,
              group: "1_category_filter",
              when: he.and(he.equals("view", LC))
            }
          });
        }
        async run() {
          s.outputService.filters.toggleCategory(o);
        }
      })));
    }
  }
  compute(e, t) {
    const n = this.outputService.filters,
      i = this.outputService.getActiveChannel(),
      r = [],
      s = [],
      o = new Map(),
      a = i?.getLogEntries();
    if (i && a?.length) {
      const l = !n.trace || !n.debug || !n.info || !n.warning || !n.error,
        u = a.findIndex(h => t >= h.range.startLineNumber && t <= h.range.endLineNumber);
      if (u === -1) return {
        findMatches: r,
        hiddenAreas: s,
        categories: o
      };
      for (let h = u; h < a.length; h++) {
        const p = a[h];
        if (p.category && o.set(`${i.id}:${p.category}`, p.category), l && !this.shouldShowLogLevel(p, n)) {
          s.push(p.range);
          continue;
        }
        if (!this.shouldShowCategory(i.id, p, n)) {
          s.push(p.range);
          continue;
        }
        if (n.text) {
          const g = e.findMatches(n.text, p.range, !1, !1, null, !1);
          if (g.length) for (const f of g) r.push({
            range: f.range,
            options: AWt._FIND_MATCH_DECORATION
          });else s.push(p.range);
        }
      }
      return {
        findMatches: r,
        hiddenAreas: s,
        categories: o
      };
    }
    if (!n.text) return {
      findMatches: r,
      hiddenAreas: s,
      categories: o
    };
    const c = e.getLineCount();
    for (let l = t; l <= c; l++) {
      const u = new _t(l, 1, l, e.getLineMaxColumn(l)),
        h = e.findMatches(n.text, u, !1, !1, null, !1);
      if (h.length) for (const p of h) r.push({
        range: p.range,
        options: AWt._FIND_MATCH_DECORATION
      });else s.push(u);
    }
    return {
      findMatches: r,
      hiddenAreas: s,
      categories: o
    };
  }
  shouldShowLogLevel(e, t) {
    switch (e.logLevel) {
      case Nh.Trace:
        return t.trace;
      case Nh.Debug:
        return t.debug;
      case Nh.Info:
        return t.info;
      case Nh.Warning:
        return t.warning;
      case Nh.Error:
        return t.error;
    }
    return !0;
  }
  shouldShowCategory(e, t, n) {
    return t.category ? !n.hasCategory(`${e}:${t.category}`) : !0;
  }
};
EQn.ID = "output.editor.contrib.filterController", EQn = re([C(1, Vk)], EQn);
var PFm = Fi("output-view-icon", Oe.output, k(8469, null)),
  qTk = yn.as(Am.ViewContainersRegistry).registerViewContainer({
    id: LC,
    title: De(8471, "Output"),
    icon: PFm,
    order: 1,
    ctorDescriptor: new uc(s7, [LC, {
      mergeViewWithContainerWhenSingleView: !0
    }]),
    storageId: LC,
    hideIfEmpty: !0
  }, 1, {
    doNotRegisterOpenCommand: !0
  });
yn.as(Am.ViewsRegistry).registerViews([{
  id: LC,
  name: De(8472, "Output"),
  containerIcon: PFm,
  canMoveView: !0,
  canToggleVisibility: !0,
  ctorDescriptor: new uc(QRa),
  openCommandActionDescriptor: {
    id: "workbench.action.output.toggleOutput",
    mnemonicTitle: k(8470, null),
    keybindings: {
      primary: Me.CtrlCmd | Me.Shift | ve.KeyU,
      linux: {
        primary: Js(Pd, Me.CtrlCmd | ve.KeyH)
      }
    },
    order: 1
  }
}], qTk), I(), $ft(), hi(), Qt(), pN(), wm(), Mn(), pr(), Tw(), I(), we(), Ct(), ut(), Xn(), di(), tf(), Ui();
var eMa = class extends Ee {
  constructor(e, t, n) {
    super(), this._loggerService = e, this._logger = this._loggerService.createLogger(Zr(n.logsHome, "terminal.log"), {
      id: "terminal",
      name: k(2255, null)
    }), this._register(It.runAndSubscribe(t.onDidChangeWorkspaceFolders, () => {
      this._workspaceId = t.getWorkspace().id.substring(0, 7);
    }));
  }
  get onDidChangeLogLevel() {
    return this._logger.onDidChangeLogLevel;
  }
  get isDisposed() {
    return this._store.isDisposed;
  }
  getLevel() {
    return this._logger.getLevel();
  }
  setLevel(e) {
    this._logger.setLevel(e);
  }
  flush() {
    this._logger.flush();
  }
  trace(e, ...t) {
    this._logger.trace(this._formatMessage(e), t);
  }
  debug(e, ...t) {
    this._logger.debug(this._formatMessage(e), t);
  }
  info(e, ...t) {
    this._logger.info(this._formatMessage(e), t);
  }
  warn(e, ...t) {
    this._logger.warn(this._formatMessage(e), t);
  }
  error(e, ...t) {
    if (e instanceof Error) {
      this._logger.error(this._formatMessage(""), e, t);
      return;
    }
    this._logger.error(this._formatMessage(e), t);
  }
  _formatMessage(e) {
    return this._logger.getLevel() === Nh.Trace ? `[${this._workspaceId}] ${e}` : e;
  }
};
eMa = re([C(0, c1), C(1, ei), C(2, rv)], eMa), I(), Si(), qn(), ut(), _h(), pr(), vur();
var LFm = {
    type: ["string", "null"],
    enum: ["terminal.ansiBlack", "terminal.ansiRed", "terminal.ansiGreen", "terminal.ansiYellow", "terminal.ansiBlue", "terminal.ansiMagenta", "terminal.ansiCyan", "terminal.ansiWhite"],
    default: null
  },
  NFm = {
    type: "string",
    enum: Array.from(XSi(), e => e.id),
    markdownEnumDescriptions: Array.from(XSi(), e => `$(${e.id})`)
  },
  fsn = {
    args: {
      description: k(2256, null),
      type: "array",
      items: {
        type: "string"
      }
    },
    overrideName: {
      description: k(2257, null),
      type: "boolean"
    },
    icon: {
      description: k(2258, null),
      ...NFm
    },
    color: {
      description: k(2259, null),
      ...LFm
    },
    env: {
      markdownDescription: k(2260, null),
      type: "object",
      additionalProperties: {
        type: ["string", "null"]
      },
      default: {}
    }
  },
  tMa = {
    type: "object",
    required: ["path"],
    properties: {
      path: {
        description: k(2261, null),
        type: ["string", "array"],
        items: {
          type: "string"
        }
      },
      ...fsn
    }
  },
  nMa = {
    type: "object",
    required: ["path"],
    properties: {
      path: {
        description: k(2262, null),
        type: ["string"],
        items: {
          type: "string"
        }
      },
      ...fsn
    }
  };
function iMa(e) {
  const t = e === dS.Linux ? "linux" : e === dS.Mac ? "osx" : "windows";
  return k(2263, null, Gvn(e), '```json\n"terminal.integrated.profile.' + t + '": {\n  "bash": null\n}\n```', "[", "](https://code.visualstudio.com/docs/terminal/profiles)");
}