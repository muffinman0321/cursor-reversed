_openTaskFile(t, e) {
      let n = !1;
      this._fileService.stat(t).then(i => i, () => {}).then(async i => {
        const r = !!i,
          s = this._configurationService.inspect("tasks", {
            resource: t
          });
        let o, a;
        switch (e) {
          case iw.User:
            o = this._configHasTasks(s.userValue), a = 2;
            break;
          case iw.WorkspaceFile:
            o = this._configHasTasks(s.workspaceValue), a = 5;
            break;
          default:
            o = this._configHasTasks(s.workspaceFolderValue), a = 6;
        }
        let l;
        if (!o) {
          const c = await this._quickInputService.pick(hCI(), {
            placeHolder: D(9844, null)
          });
          if (!c) return Promise.resolve(void 0);
          l = c.content;
          const u = this._configurationService.getValue();
          u.editor.insertSpaces && (l = l.replace(/(\n)(\t+)/g, (d, h, p) => h + " ".repeat(p.length * u.editor.tabSize))), n = !0;
        }
        if (!r && l) return this._textFileService.create([{
          resource: t,
          value: l
        }]).then(c => c[0].resource);
        if (r && (o || l)) {
          const c = i?.resource;
          return l && c && this._configurationService.updateValue("tasks", VT(l), {
            resource: c
          }, a), c;
        }
      }).then(i => {
        i && this._editorService.openEditor({
          resource: i,
          options: {
            pinned: n
          }
        });
      });
    }
    _isTaskEntry(t) {
      const e = t;
      return e && !!e.task;
    }
    _isSettingEntry(t) {
      const e = t;
      return e && !!e.settingType;
    }
    _configureTask(t) {
      B$.is(t) ? this.customize(t, void 0, !0) : sx.is(t) ? this.openConfig(t) : LX.is(t);
    }
    _handleSelection(t) {
      if (t) if (this._isTaskEntry(t)) this._configureTask(t.task);else if (this._isSettingEntry(t)) this._instantiationService.createInstance(fQ).handleSettingOption(t.settingType);else if (t.folder && this._contextService.getWorkbenchState() !== 1) this._openTaskFile(t.folder.toResource(".vscode/tasks.json"), iw.Workspace);else {
        const e = this._getResourceForKind(iw.User);
        e && this._openTaskFile(e, iw.User);
      }
    }
    getTaskDescription(t) {
      let e;
      if (t._source.kind === iw.User) e = D(9845, null);else if (t._source.kind === iw.WorkspaceFile) e = t.getWorkspaceFileName();else if (this.needsFolderQualification()) {
        const n = t.getWorkspaceFolder();
        n && (e = n.name);
      }
      return e;
    }
    async _runConfigureTasks() {
      if (!(await this._trust())) return;
      let t;
      this.schemaVersion === 2 ? t = this._getGroupedTasks() : t = Promise.resolve(new mon());
      const e = this._contextService.getWorkspace().folders.map(c => this._fileService.stat(c.toResource(".vscode/tasks.json")).then(u => u, () => {})),
        n = D(9846, null),
        i = D(9847, null),
        r = new Al(),
        s = r.token,
        o = Promise.all(e).then(c => t.then(u => {
          const d = [];
          let h = 0,
            p = u.all();
          if (p.length > 0) {
            p = p.sort((g, _) => g._label.localeCompare(_._label));
            for (const g of p) {
              const _ = {
                label: fQ.getTaskLabelWithIcon(g),
                task: g,
                description: this.getTaskDescription(g),
                detail: this._showDetail() ? g.configurationProperties.detail : void 0
              };
              fQ.applyColorStyles(g, _, this._themeService), d.push(_), B$.is(g) || h++;
            }
          }
          const f = h === 0;
          if (f || u.get(zVe).length === h) {
            const g = c[0] !== void 0 ? i : n;
            d.length && d.push({
              type: "separator"
            }), d.push({
              label: g,
              folder: this._contextService.getWorkspace().folders[0]
            });
          }
          return d.length === 1 && !f && r.cancel(), d;
        }));
      if (!(await Promise.race([new Promise(c => {
        o.then(() => c(!1));
      }), new Promise(c => {
        const u = setTimeout(() => {
          clearTimeout(u), c(!0);
        }, 200);
      })])) && (await o).length === 1 && this._configurationService.getValue(iJc)) {
        const c = (await o)[0];
        if (c.task) {
          this._handleSelection(c);
          return;
        }
      }
      const l = o.then(c => (c.push(...fQ.allSettingEntries(this._configurationService)), c));
      this._quickInputService.pick(l, {
        placeHolder: D(9848, null)
      }, s).then(async c => {
        if (s.isCancellationRequested) {
          const u = (await o)[0];
          u.task && (c = u);
        }
        this._handleSelection(c);
      });
    }
    _runConfigureDefaultBuildTask() {
      this.schemaVersion === 2 ? this.tasks().then(t => {
        if (t.length === 0) {
          this._runConfigureTasks();
          return;
        }
        const e = [];
        let n, i;
        this._showIgnoredFoldersMessage().then(async () => {
          const {
            globGroupTasks: r
          } = await this._getGlobTasks(GO.Build._id);
          let s = r;
          s?.length || (s = this._getDefaultTasks(t, !1));
          let o;
          if (s.length === 1) {
            const c = s[0].configurationProperties.group;
            c && (typeof c == "string" && GO.Build._id, o = s[0]);
          }
          for (const c of t) if (c === o) {
            const u = D(9849, null, fQ.getTaskLabelWithIcon(c, c.getQualifiedLabel()));
            n = c, i = {
              label: u,
              task: c,
              description: this.getTaskDescription(c),
              detail: this._showDetail() ? c.configurationProperties.detail : void 0
            }, fQ.applyColorStyles(c, i, this._themeService);
          } else {
            const u = {
              label: fQ.getTaskLabelWithIcon(c),
              task: c,
              description: this.getTaskDescription(c),
              detail: this._showDetail() ? c.configurationProperties.detail : void 0
            };
            fQ.applyColorStyles(c, u, this._themeService), e.push(u);
          }
          i && e.unshift(i);
          const l = new Al().token;
          this._quickInputService.pick(e, {
            placeHolder: D(9850, null)
          }, l).then(async c => {
            if (l.isCancellationRequested) {
              const d = (await e)[0];
              d.task && (c = d);
            }
            const u = c && "task" in c ? c.task : void 0;
            u != null && (u === n && sx.is(u) && this.openConfig(u), OTe.is(u) || this.customize(u, {
              group: {
                kind: "build",
                isDefault: !0
              }
            }, !0).then(() => {
              n && u !== n && !OTe.is(n) && this.customize(n, {
                group: "build"
              }, !1);
            }));
          }), this._quickInputService.pick(e, {
            placeHolder: D(9851, null)
          }).then(c => {
            const u = c && "task" in c ? c.task : void 0;
            u != null && (u === n && sx.is(u) && this.openConfig(u), OTe.is(u) || this.customize(u, {
              group: {
                kind: "build",
                isDefault: !0
              }
            }, !0).then(() => {
              n && u !== n && !OTe.is(n) && this.customize(n, {
                group: "build"
              }, !1);
            }));
          });
        });
      }) : this._runConfigureTasks();
    }
    _runConfigureDefaultTestTask() {
      this.schemaVersion === 2 ? this.tasks().then(t => {
        if (t.length === 0) {
          this._runConfigureTasks();
          return;
        }
        let e, n;
        for (const i of t) {
          const r = GO.from(i.configurationProperties.group);
          if (r && r.isDefault && r._id === GO.Test._id) {
            e = i;
            break;
          }
        }
        e && (n = {
          label: D(9852, null, e.getQualifiedLabel()),
          task: e,
          detail: this._showDetail() ? e.configurationProperties.detail : void 0
        }), this._showIgnoredFoldersMessage().then(() => {
          this._showQuickPick(t, D(9853, null), void 0, !0, !1, n).then(i => {
            const r = i ? i.task : void 0;
            r && (r === e && sx.is(r) && this.openConfig(r), OTe.is(r) || this.customize(r, {
              group: {
                kind: "test",
                isDefault: !0
              }
            }, !0).then(() => {
              e && r !== e && !OTe.is(e) && this.customize(e, {
                group: "test"
              }, !1);
            }));
          });
        });
      }) : this._runConfigureTasks();
    }
    async runShowTasks() {
      const t = this.getActiveTasks(),
        e = await t;
      let n;
      e.length === 1 ? this._taskSystem.revealTask(e[0]) : e.length && e.every(i => OTe.is(i) ? !1 : (n || (n = i.command.presentation?.group), i.command.presentation?.group && i.command.presentation.group === n)) ? this._taskSystem.revealTask(e[0]) : this._showQuickPick(t, D(9854, null), {
        label: D(9855, null),
        task: null
      }, !1, !0).then(i => {
        const r = i ? i.task : void 0;
        r != null && this._taskSystem.revealTask(r);
      });
    }
    async _createTasksDotOld(t) {
      const e = t.toResource(".vscode/tasks.json");
      if (await this._fileService.exists(e)) {
        const n = e.with({
          path: `${e.path}.old`
        });
        return await this._fileService.copy(e, n, !0), [n, e];
      }
    }
    _upgradeTask(t, e, n) {
      if (!sx.is(t)) return;
      const i = {
          label: t._label
        },
        r = new Set(["gulp", "jake", "grunt"]);
      Zo(t.command.name) && r.has(t.command.name) ? (i.type = t.command.name, i.task = t.command.args[0]) : (t.command.runtime === h5.Shell && (i.type = h5.toString(h5.Shell)), t.command.name && !e && !n.windows?.command && !n.osx?.command && !n.linux?.command ? i.command = t.command.name : e && (i.command = t._source.config.element.command), t.command.args && (!Array.isArray(t.command.args) || t.command.args.length > 0) && (!n.windows?.args && !n.osx?.args && !n.linux?.args ? i.args = t.command.args : i.args = t._source.config.element.args)), t.configurationProperties.presentation && (i.presentation = t.configurationProperties.presentation), t.configurationProperties.isBackground && (i.isBackground = t.configurationProperties.isBackground), t.configurationProperties.problemMatchers && (i.problemMatcher = t._source.config.element.problemMatcher), t.configurationProperties.group && (i.group = t.configurationProperties.group), t._source.config.element = i;
      const s = new sx(t._id, t._source, t._label, t.type, t.command, t.hasDefinedMatchers, t.runOptions, t.configurationProperties),
        o = this._createCustomizableTask(s);
      if (o) return o;
    }
    async _upgrade() {
      if (this.schemaVersion === 2) return;
      if (!this._workspaceTrustManagementService.isWorkspaceTrusted()) {
        this._upgradeOnTrust.value = sn.once(this._workspaceTrustManagementService.onDidChangeTrust)(n => {
          n && this._upgrade();
        });
        return;
      }
      const t = await this._getGroupedTasks(),
        e = [];
      for (const n of this.workspaceFolders) {
        const i = await this._createTasksDotOld(n);
        if (i && e.push(i), !i) continue;
        const r = [],
          s = !!this._configurationService.getValue("tasks.suppressTaskName", {
            resource: n.uri
          }),
          o = {
            windows: this._configurationService.getValue("tasks.windows", {
              resource: n.uri
            }),
            osx: this._configurationService.getValue("tasks.osx", {
              resource: n.uri
            }),
            linux: this._configurationService.getValue("tasks.linux", {
              resource: n.uri
            })
          };
        t.get(n).forEach(a => {
          const l = this._upgradeTask(a, s, o);
          l && r.push(l);
        }), this._taskSystem = void 0, this._workspaceTasksPromise = void 0, await this._writeConfiguration(n, "tasks.tasks", r), await this._writeConfiguration(n, "tasks.version", "2.0.0"), this._configurationService.getValue("tasks.showOutput", {
          resource: n.uri
        }) && (await this._configurationService.updateValue("tasks.showOutput", void 0, {
          resource: n.uri
        })), this._configurationService.getValue("tasks.isShellCommand", {
          resource: n.uri
        }) && (await this._configurationService.updateValue("tasks.isShellCommand", void 0, {
          resource: n.uri
        })), this._configurationService.getValue("tasks.suppressTaskName", {
          resource: n.uri
        }) && (await this._configurationService.updateValue("tasks.suppressTaskName", void 0, {
          resource: n.uri
        }));
      }
      this._updateSetup(), this._notificationService.prompt(Wa.Warning, e.length === 1 ? D(9856, null) : D(9857, null), [{
        label: e.length === 1 ? D(9858, null) : D(9859, null),
        run: async () => {
          for (const n of e) await this._editorService.openEditor({
            original: {
              resource: n[0]
            },
            modified: {
              resource: n[1]
            }
          });
        }
      }]);
    }