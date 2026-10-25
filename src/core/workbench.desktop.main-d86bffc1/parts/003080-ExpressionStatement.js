Rje.TelemetryEventName = "taskService", Rje.ProcessVarName = "__process__", Rje._shellQuotes = {
  cmd: {
    strong: '"'
  },
  powershell: {
    escape: {
      escapeChar: "`",
      charsToEscape: ` "'()`
    },
    strong: "'",
    weak: '"'
  },
  bash: {
    escape: {
      escapeChar: "\\",
      charsToEscape: ` "'`
    },
    strong: "'",
    weak: '"'
  },
  zsh: {
    escape: {
      escapeChar: "\\",
      charsToEscape: ` "'`
    },
    strong: "'",
    weak: '"'
  }
}, Rje._osShellQuotes = {
  Linux: Rje._shellQuotes.bash,
  Mac: Rje._shellQuotes.bash,
  Windows: Rje._shellQuotes.powershell
}, Rje.WellKnownCommands = {
  ant: !0,
  cmake: !0,
  eslint: !0,
  gradle: !0,
  grunt: !0,
  gulp: !0,
  jake: !0,
  jenkins: !0,
  jshint: !0,
  make: !0,
  maven: !0,
  msbuild: !0,
  msc: !0,
  nmake: !0,
  npm: !0,
  rake: !0,
  tsc: !0,
  xbuild: !0
};
var kAr = Rje;
function xBm(e, t) {
  return (e.close === void 0 || e.close === !1) && (e.reveal !== TIe.Never || !t.isBackground || e.close === !1) ? e.panel === hSe.New ? ABm(k(9954, null)) : e.showReuseMessage ? ABm(k(9955, null)) : !0 : !e.close;
}
function ABm(e) {
  return t => `${Hsn("D", t.toString())}${e}`;
}
function LDa(e) {
  return e.shellLaunchConfig.attachPersistentProcess?.reconnectionProperties?.data;
}
tc(), dn(), gn(), Lr(), uqt(), hi(), Ar(), jl(), nt(), Xn(), Tw(), us(), OC(), Id(), Nc(), bd(), Op(), I(), ut(), bu(), Ir(), tc(), Sn(), we(), Ct(), tr(), Si(), us(), Ar(), hh(), jc(), vHe(), Vn();
var RBm = "task.quickOpen.detail",
  NDa = "task.quickOpen.skip";
function MBm(e) {
  return "uri" in e;
}
var ODa = k(9912, null),
  FDa = Fi("tasks-list-configure", Oe.gear, k(9913, null)),
  DBm = Fi("tasks-remove", Oe.close, k(9914, null)),
  HAk = "runTaskStorageKey",
  qH = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this._taskService = e, this._configurationService = t, this._quickInputService = n, this._notificationService = i, this._themeService = r, this._dialogService = s, this._storageService = o, this._sorter = this._taskService.createSorter();
    }
    _showDetail() {
      return !!this._configurationService.getValue(RBm);
    }
    _guessTaskLabel(e) {
      if (e._label) return e._label;
      if (gj.is(e)) {
        let t = e.configures.type;
        const n = lu(e.configures);
        return delete n._key, delete n.type, Object.keys(n).forEach(i => t += `: ${n[i]}`), t;
      }
      return "";
    }
    static getTaskLabelWithIcon(e, t) {
      const n = t || e._label,
        i = e.configurationProperties.icon;
      return i ? i.id ? `$(${i.id}) ${n}` : `$(${Oe.tools.id}) ${n}` : `${n}`;
    }
    static applyColorStyles(e, t, n) {
      if (e.configurationProperties.icon?.color) {
        const i = n.getColorTheme(),
          r = B4o(i);
        return t.iconClasses = [Uye(e.configurationProperties.icon.color)], r;
      }
    }
    _createTaskEntry(e, t = []) {
      const n = [{
          iconClass: Ft.asClassName(FDa),
          tooltip: k(9915, null)
        }, ...t],
        i = {
          label: qH.getTaskLabelWithIcon(e, this._guessTaskLabel(e)),
          description: this._taskService.getTaskDescription(e),
          task: e,
          detail: this._showDetail() ? e.configurationProperties.detail : void 0,
          buttons: n
        },
        r = qH.applyColorStyles(e, i, this._themeService);
      return r && this._register(r), i;
    }
    _createEntriesForGroup(e, t, n, i = []) {
      e.push({
        type: "separator",
        label: n
      }), t.forEach(r => {
        r.configurationProperties.hide || e.push(this._createTaskEntry(r, i));
      });
    }
    _createTypeEntries(e, t) {
      e.push({
        type: "separator",
        label: k(9916, null)
      }), t.forEach(n => {
        e.push({
          label: `$(folder) ${n}`,
          task: n,
          ariaLabel: k(9917, null, n)
        });
      }), e.push({
        label: ODa,
        task: ODa,
        alwaysShow: !0
      });
    }
    _handleFolderTaskResult(e) {
      const t = [];
      return Array.from(e).forEach(([n, i]) => {
        if (i.set && t.push(...i.set.tasks), i.configurations) for (const r in i.configurations.byIdentifier) t.push(i.configurations.byIdentifier[r]);
      }), t;
    }
    _dedupeConfiguredAndRecent(e, t) {
      let n = [];
      const i = Array(e.length).fill(!1);
      for (let s = 0; s < t.length; s++) {
        const o = t[s].getWorkspaceFolder()?.uri.toString(),
          a = t[s].getDefinition()?._key,
          c = t[s].type,
          l = t[s]._label,
          u = t[s].getKey(),
          h = e.findIndex(p => o && a && p.getWorkspaceFolder()?.uri.toString() === o && (p.getDefinition()?._key === a || p.type === c && p._label === l) || u && p.getKey() === u);
        h === -1 ? n.push(t[s]) : (e[h] = t[s], i[h] = !0);
      }
      n = n.sort((s, o) => this._sorter.compare(s, o));
      const r = [];
      for (let s = 0; s < e.length; s++) (i[s] || gj.is(e[s])) && r.push(e[s]);
      return {
        configuredTasks: n,
        recentTasks: r
      };
    }
    async getTopLevelEntries(e) {
      if (this._topLevelEntries !== void 0) return {
        entries: this._topLevelEntries
      };
      let t = (await this._taskService.getSavedTasks("historical")).reverse();
      const n = this._handleFolderTaskResult(await this._taskService.getWorkspaceTasks()),
        i = this._taskService.taskTypes();
      this._topLevelEntries = [];
      const r = this._dedupeConfiguredAndRecent(t, n),
        s = r.configuredTasks;
      if (t = r.recentTasks, t.length > 0) {
        const o = {
          iconClass: Ft.asClassName(DBm),
          tooltip: k(9918, null)
        };
        this._createEntriesForGroup(this._topLevelEntries, t, k(9919, null), [o]);
      }
      return n.length > 0 && s.length > 0 && this._createEntriesForGroup(this._topLevelEntries, s, k(9920, null)), e && n.length === 0 && (this._topLevelEntries.push({
        type: "separator",
        label: k(9921, null)
      }), this._topLevelEntries.push(e)), i.length > 0 && this._createTypeEntries(this._topLevelEntries, i), {
        entries: this._topLevelEntries,
        isSingleConfigured: n.length === 1 ? n[0] : void 0
      };
    }
    async handleSettingOption(e) {
      const {
        confirmed: t
      } = await this._dialogService.confirm({
        type: _i.Warning,
        message: k(9922, null, e),
        cancelButton: k(9923, null)
      });
      if (t) return await this._configurationService.updateValue(`${e}.autoDetect`, "on"), await new Promise(n => setTimeout(() => n(), 100)), this.show(k(9924, null), void 0, e);
    }
    async show(e, t, n, i) {
      const r = new We(),
        s = r.add(this._quickInputService.createQuickPick({
          useSeparators: !0
        }));
      s.placeholder = e, s.matchOnDescription = !0, s.ignoreFocusOut = !1, r.add(s.onDidTriggerItemButton(async a => {
        const c = a.item.task;
        if (a.button.iconClass === Ft.asClassName(DBm)) {
          const l = c && !ns(c) ? c.getKey() : void 0;
          l && this._taskService.removeRecentlyUsedTask(l);
          const u = s.items.indexOf(a.item);
          u >= 0 && (s.items = [...s.items.slice(0, u), ...s.items.slice(u + 1)]);
        } else if (a.button.iconClass === Ft.asClassName(FDa)) {
          if (this._quickInputService.cancel(), F4.is(c)) this._taskService.customize(c, void 0, !0);else if (VR.is(c) || gj.is(c)) {
            let l = !1;
            try {
              l = await this._taskService.openConfig(c);
            } catch {}
            l || this._taskService.customize(c, void 0, !0);
          }
        }
      })), i && (s.value = i);
      let o = n;
      if (!o) {
        const a = await this.getTopLevelEntries(t);
        if (a.isSingleConfigured && this._configurationService.getValue(NDa)) return r.dispose(), this._toTask(a.isSingleConfigured);
        const c = a.entries;
        o = await this._doPickerFirstLevel(s, c, r);
      }
      do if (ns(o)) {
        if (i) {
          await this._doPickerFirstLevel(s, (await this.getTopLevelEntries(t)).entries, r), r.dispose();
          return;
        }
        const a = await this.doPickerSecondLevel(s, r, o);
        if (a && !a.settingType && a.task === null) s.value = "", o = await this._doPickerFirstLevel(s, (await this.getTopLevelEntries(t)).entries, r);else return a && ns(a.settingType) ? (r.dispose(), this.handleSettingOption(a.settingType)) : (r.dispose(), a?.task && !ns(a?.task) ? this._toTask(a?.task) : void 0);
      } else return o ? (r.dispose(), this._toTask(o)) : (r.dispose(), o); while (!0);
    }
    async _doPickerFirstLevel(e, t, n) {
      return e.items = t, n.add(XFm(this._storageService, HAk, e, !0)), (await new Promise(r => {
        n.add(It.once(e.onDidAccept)(async () => {
          r(e.selectedItems ? e.selectedItems[0] : void 0);
        }));
      }))?.task;
    }
    async doPickerSecondLevel(e, t, n, i) {
      if (e.busy = !0, n === ODa) {
        const s = (await this._taskService.tasks()).filter(o => !o.configurationProperties.hide).sort((o, a) => this._sorter.compare(o, a)).map(o => this._createTaskEntry(o));
        s.push(...qH.allSettingEntries(this._configurationService)), e.items = s;
      } else e.value = i || "", e.items = await this._getEntriesForProvider(n);
      return await e.show(), e.busy = !1, await new Promise(s => {
        t.add(It.once(e.onDidAccept)(async () => {
          s(e.selectedItems ? e.selectedItems[0] : void 0);
        }));
      });
    }
    static allSettingEntries(e) {
      const t = [],
        n = qH.getSettingEntry(e, "grunt");
      n && t.push(n);
      const i = qH.getSettingEntry(e, "gulp");
      i && t.push(i);
      const r = qH.getSettingEntry(e, "jake");
      return r && t.push(r), t;
    }
    static getSettingEntry(e, t) {
      if (e.getValue(`${t}.autoDetect`) === "off") return {
        label: k(9925, null, t[0].toUpperCase() + t.slice(1), t),
        task: null,
        settingType: t,
        alwaysShow: !0
      };
    }
    async _getEntriesForProvider(e) {
      const t = (await this._taskService.tasks({
        type: e
      })).sort((r, s) => this._sorter.compare(r, s));
      let n = [];
      if (t.length > 0) {
        for (const r of t) r.configurationProperties.hide || n.push(this._createTaskEntry(r));
        n.push({
          type: "separator"
        }, {
          label: k(9926, null),
          task: null,
          alwaysShow: !0
        });
      } else n = [{
        label: k(9927, null, e),
        task: null,
        alwaysShow: !0
      }];
      const i = qH.getSettingEntry(this._configurationService, e);
      return i && n.push(i), n;
    }
    async _toTask(e) {
      if (!gj.is(e)) return e;
      const t = await this._taskService.tryResolveTask(e);
      return t || this._notificationService.error(k(9928, null, e.type)), t;
    }
  };
qH = re([C(0, dOe), C(1, qt), C(2, Vs), C(3, pi), C(4, Gr), C(5, Mc), C(6, _n)], qH), jr(), Nd(), Gx(), Tu(), QS(), Mp(), ii();
var wAr = "task.quickOpen.history",
  BDa = "task.problemMatchers.neverPrompt",
  WAk = "task.quickOpen.showAll",
  YMt;
(e => {
  e.ID = "workbench.action.tasks.configureTaskRunner", e.TEXT = De(9860, "Configure Task");
})(YMt || (YMt = {}));