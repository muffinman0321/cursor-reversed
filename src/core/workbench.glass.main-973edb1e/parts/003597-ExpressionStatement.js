wmt.TelemetryEventName = "taskService", wmt.ProcessVarName = "__process__", wmt._shellQuotes = {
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
}, wmt._osShellQuotes = {
  Linux: wmt._shellQuotes.bash,
  Mac: wmt._shellQuotes.bash,
  Windows: wmt._shellQuotes.powershell
}, wmt.WellKnownCommands = {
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
var hZs = wmt;
function YOb(t, e) {
  return (t.close === void 0 || t.close === !1) && (t.reveal !== zMe.Never || !e.isBackground || t.close === !1) ? t.panel === LTe.New ? XOb(D(9954, null)) : t.showReuseMessage ? XOb(D(9955, null)) : !0 : !t.close;
}
function XOb(t) {
  return e => `${E$n("D", e.toString())}${t}`;
}
function nJc(t) {
  return t.shellLaunchConfig.attachPersistentProcess?.reconnectionProperties?.data;
}
Gu(), Vi(), I3i(), Xn(), fo(), Jxn(), Yi(), na(), Pm(), kt(), Xi(), UC(), jl(), qx(), ug(), cd(), dk(), YT(), E(), Lt(), sp(), U9e(), Eo(), $9e(), Gu(), ur(), Ve(), qt(), Gs(), vs(), jl(), na(), v_(), _d(), Ext(), er();
var QOb = "task.quickOpen.detail",
  iJc = "task.quickOpen.skip";
function ZOb(t) {
  return "uri" in t;
}
var rJc = D(9912, null),
  sJc = Xa("tasks-list-configure", yt.gear, D(9913, null)),
  JOb = Xa("tasks-remove", yt.close, D(9914, null)),
  xCI = "runTaskStorageKey",
  fQ = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this._taskService = t, this._configurationService = e, this._quickInputService = n, this._notificationService = i, this._themeService = r, this._dialogService = s, this._storageService = o, this._sorter = this._taskService.createSorter();
    }
    _showDetail() {
      return !!this._configurationService.getValue(QOb);
    }
    _guessTaskLabel(t) {
      if (t._label) return t._label;
      if (LX.is(t)) {
        let e = t.configures.type;
        const n = Zh(t.configures);
        return delete n._key, delete n.type, Object.keys(n).forEach(i => e += `: ${n[i]}`), e;
      }
      return "";
    }
    static getTaskLabelWithIcon(t, e) {
      const n = e || t._label,
        i = t.configurationProperties.icon;
      return i ? i.id ? `$(${i.id}) ${n}` : `$(${yt.tools.id}) ${n}` : `${n}`;
    }
    static applyColorStyles(t, e, n) {
      if (t.configurationProperties.icon?.color) {
        const i = n.getColorTheme(),
          r = AAl(i);
        return e.iconClasses = [FVe(t.configurationProperties.icon.color)], r;
      }
    }
    _createTaskEntry(t, e = []) {
      const n = [{
          iconClass: ni.asClassName(sJc),
          tooltip: D(9915, null)
        }, ...e],
        i = {
          label: fQ.getTaskLabelWithIcon(t, this._guessTaskLabel(t)),
          description: this._taskService.getTaskDescription(t),
          task: t,
          detail: this._showDetail() ? t.configurationProperties.detail : void 0,
          buttons: n
        },
        r = fQ.applyColorStyles(t, i, this._themeService);
      return r && this._register(r), i;
    }
    _createEntriesForGroup(t, e, n, i = []) {
      t.push({
        type: "separator",
        label: n
      }), e.forEach(r => {
        r.configurationProperties.hide || t.push(this._createTaskEntry(r, i));
      });
    }
    _createTypeEntries(t, e) {
      t.push({
        type: "separator",
        label: D(9916, null)
      }), e.forEach(n => {
        t.push({
          label: `$(folder) ${n}`,
          task: n,
          ariaLabel: D(9917, null, n)
        });
      }), t.push({
        label: rJc,
        task: rJc,
        alwaysShow: !0
      });
    }
    _handleFolderTaskResult(t) {
      const e = [];
      return Array.from(t).forEach(([n, i]) => {
        if (i.set && e.push(...i.set.tasks), i.configurations) for (const r in i.configurations.byIdentifier) e.push(i.configurations.byIdentifier[r]);
      }), e;
    }
    _dedupeConfiguredAndRecent(t, e) {
      let n = [];
      const i = Array(t.length).fill(!1);
      for (let s = 0; s < e.length; s++) {
        const o = e[s].getWorkspaceFolder()?.uri.toString(),
          a = e[s].getDefinition()?._key,
          l = e[s].type,
          c = e[s]._label,
          u = e[s].getKey(),
          d = t.findIndex(h => o && a && h.getWorkspaceFolder()?.uri.toString() === o && (h.getDefinition()?._key === a || h.type === l && h._label === c) || u && h.getKey() === u);
        d === -1 ? n.push(e[s]) : (t[d] = e[s], i[d] = !0);
      }
      n = n.sort((s, o) => this._sorter.compare(s, o));
      const r = [];
      for (let s = 0; s < t.length; s++) (i[s] || LX.is(t[s])) && r.push(t[s]);
      return {
        configuredTasks: n,
        recentTasks: r
      };
    }
    async getTopLevelEntries(t) {
      if (this._topLevelEntries !== void 0) return {
        entries: this._topLevelEntries
      };
      let e = (await this._taskService.getSavedTasks("historical")).reverse();
      const n = this._handleFolderTaskResult(await this._taskService.getWorkspaceTasks()),
        i = this._taskService.taskTypes();
      this._topLevelEntries = [];
      const r = this._dedupeConfiguredAndRecent(e, n),
        s = r.configuredTasks;
      if (e = r.recentTasks, e.length > 0) {
        const o = {
          iconClass: ni.asClassName(JOb),
          tooltip: D(9918, null)
        };
        this._createEntriesForGroup(this._topLevelEntries, e, D(9919, null), [o]);
      }
      return n.length > 0 && s.length > 0 && this._createEntriesForGroup(this._topLevelEntries, s, D(9920, null)), t && n.length === 0 && (this._topLevelEntries.push({
        type: "separator",
        label: D(9921, null)
      }), this._topLevelEntries.push(t)), i.length > 0 && this._createTypeEntries(this._topLevelEntries, i), {
        entries: this._topLevelEntries,
        isSingleConfigured: n.length === 1 ? n[0] : void 0
      };
    }
    async handleSettingOption(t) {
      const {
        confirmed: e
      } = await this._dialogService.confirm({
        type: ii.Warning,
        message: D(9922, null, t),
        cancelButton: D(9923, null)
      });
      if (e) return await this._configurationService.updateValue(`${t}.autoDetect`, "on"), await new Promise(n => setTimeout(() => n(), 100)), this.show(D(9924, null), void 0, t);
    }
    async show(t, e, n, i) {
      const r = new Pt(),
        s = r.add(this._quickInputService.createQuickPick({
          useSeparators: !0
        }));
      s.placeholder = t, s.matchOnDescription = !0, s.ignoreFocusOut = !1, r.add(s.onDidTriggerItemButton(async a => {
        const l = a.item.task;
        if (a.button.iconClass === ni.asClassName(JOb)) {
          const c = l && !Zo(l) ? l.getKey() : void 0;
          c && this._taskService.removeRecentlyUsedTask(c);
          const u = s.items.indexOf(a.item);
          u >= 0 && (s.items = [...s.items.slice(0, u), ...s.items.slice(u + 1)]);
        } else if (a.button.iconClass === ni.asClassName(sJc)) {
          if (this._quickInputService.cancel(), B$.is(l)) this._taskService.customize(l, void 0, !0);else if (sx.is(l) || LX.is(l)) {
            let c = !1;
            try {
              c = await this._taskService.openConfig(l);
            } catch {}
            c || this._taskService.customize(l, void 0, !0);
          }
        }
      })), i && (s.value = i);
      let o = n;
      if (!o) {
        const a = await this.getTopLevelEntries(e);
        if (a.isSingleConfigured && this._configurationService.getValue(iJc)) return r.dispose(), this._toTask(a.isSingleConfigured);
        const l = a.entries;
        o = await this._doPickerFirstLevel(s, l, r);
      }
      do if (Zo(o)) {
        if (i) {
          await this._doPickerFirstLevel(s, (await this.getTopLevelEntries(e)).entries, r), r.dispose();
          return;
        }
        const a = await this.doPickerSecondLevel(s, r, o);
        if (a && !a.settingType && a.task === null) s.value = "", o = await this._doPickerFirstLevel(s, (await this.getTopLevelEntries(e)).entries, r);else return a && Zo(a.settingType) ? (r.dispose(), this.handleSettingOption(a.settingType)) : (r.dispose(), a?.task && !Zo(a?.task) ? this._toTask(a?.task) : void 0);
      } else return o ? (r.dispose(), this._toTask(o)) : (r.dispose(), o); while (!0);
    }
    async _doPickerFirstLevel(t, e, n) {
      return t.items = e, n.add(_Lb(this._storageService, xCI, t, !0)), (await new Promise(r => {
        n.add(sn.once(t.onDidAccept)(async () => {
          r(t.selectedItems ? t.selectedItems[0] : void 0);
        }));
      }))?.task;
    }
    async doPickerSecondLevel(t, e, n, i) {
      if (t.busy = !0, n === rJc) {
        const s = (await this._taskService.tasks()).filter(o => !o.configurationProperties.hide).sort((o, a) => this._sorter.compare(o, a)).map(o => this._createTaskEntry(o));
        s.push(...fQ.allSettingEntries(this._configurationService)), t.items = s;
      } else t.value = i || "", t.items = await this._getEntriesForProvider(n);
      return await t.show(), t.busy = !1, await new Promise(s => {
        e.add(sn.once(t.onDidAccept)(async () => {
          s(t.selectedItems ? t.selectedItems[0] : void 0);
        }));
      });
    }
    static allSettingEntries(t) {
      const e = [],
        n = fQ.getSettingEntry(t, "grunt");
      n && e.push(n);
      const i = fQ.getSettingEntry(t, "gulp");
      i && e.push(i);
      const r = fQ.getSettingEntry(t, "jake");
      return r && e.push(r), e;
    }
    static getSettingEntry(t, e) {
      if (t.getValue(`${e}.autoDetect`) === "off") return {
        label: D(9925, null, e[0].toUpperCase() + e.slice(1), e),
        task: null,
        settingType: e,
        alwaysShow: !0
      };
    }
    async _getEntriesForProvider(t) {
      const e = (await this._taskService.tasks({
        type: t
      })).sort((r, s) => this._sorter.compare(r, s));
      let n = [];
      if (e.length > 0) {
        for (const r of e) r.configurationProperties.hide || n.push(this._createTaskEntry(r));
        n.push({
          type: "separator"
        }, {
          label: D(9926, null),
          task: null,
          alwaysShow: !0
        });
      } else n = [{
        label: D(9927, null, t),
        task: null,
        alwaysShow: !0
      }];
      const i = fQ.getSettingEntry(this._configurationService, t);
      return i && n.push(i), n;
    }
    async _toTask(t) {
      if (!LX.is(t)) return t;
      const e = await this._taskService.tryResolveTask(t);
      return e || this._notificationService.error(D(9928, null, t.type)), e;
    }
  };
fQ = Ae([F(0, j9e), F(1, fi), F(2, Pl), F(3, $r), F(4, Ul), F(5, ud), F(6, yi)], fQ), ao(), jp(), r7(), sh(), jM(), If(), bi();
var pZs = "task.quickOpen.history",
  oJc = "task.problemMatchers.neverPrompt",
  ACI = "task.quickOpen.showAll",
  pon;
(t => {
  t.ID = "workbench.action.tasks.configureTaskRunner", t.TEXT = xt(9860, "Configure Task");
})(pon || (pon = {}));