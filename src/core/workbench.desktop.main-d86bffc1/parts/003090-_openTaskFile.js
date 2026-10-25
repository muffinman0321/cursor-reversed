_openTaskFile(e, t) {
      let n = !1;
      this._fileService.stat(e).then(i => i, () => {}).then(async i => {
        const r = !!i,
          s = this._configurationService.inspect("tasks", {
            resource: e
          });
        let o, a;
        switch (t) {
          case MS.User:
            o = this._configHasTasks(s.userValue), a = 2;
            break;
          case MS.WorkspaceFile:
            o = this._configHasTasks(s.workspaceValue), a = 5;
            break;
          default:
            o = this._configHasTasks(s.workspaceFolderValue), a = 6;
        }
        let c;
        if (!o) {
          const l = await this._quickInputService.pick(TAk(), {
            placeHolder: k(9844, null)
          });
          if (!l) return Promise.resolve(void 0);
          c = l.content;
          const u = this._configurationService.getValue();
          u.editor.insertSpaces && (c = c.replace(/(\n)(\t+)/g, (h, p, g) => p + " ".repeat(g.length * u.editor.tabSize))), n = !0;
        }
        if (!r && c) return this._textFileService.create([{
          resource: e,
          value: c
        }]).then(l => l[0].resource);
        if (r && (o || c)) {
          const l = i?.resource;
          return c && l && this._configurationService.updateValue("tasks", jk(c), {
            resource: l
          }, a), l;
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
    _isTaskEntry(e) {
      const t = e;
      return t && !!t.task;
    }
    _isSettingEntry(e) {
      const t = e;
      return t && !!t.settingType;
    }
    _configureTask(e) {
      F4.is(e) ? this.customize(e, void 0, !0) : VR.is(e) ? this.openConfig(e) : gj.is(e);
    }
    _handleSelection(e) {
      if (e) if (this._isTaskEntry(e)) this._configureTask(e.task);else if (this._isSettingEntry(e)) this._instantiationService.createInstance(qH).handleSettingOption(e.settingType);else if (e.folder && this._contextService.getWorkbenchState() !== 1) this._openTaskFile(e.folder.toResource(".vscode/tasks.json"), MS.Workspace);else {
        const t = this._getResourceForKind(MS.User);
        t && this._openTaskFile(t, MS.User);
      }
    }
    getTaskDescription(e) {
      let t;
      if (e._source.kind === MS.User) t = k(9845, null);else if (e._source.kind === MS.WorkspaceFile) t = e.getWorkspaceFileName();else if (this.needsFolderQualification()) {
        const n = e.getWorkspaceFolder();
        n && (t = n.name);
      }
      return t;
    }
    async _runConfigureTasks() {
      if (!(await this._trust())) return;
      let e;
      this.schemaVersion === 2 ? e = this._getGroupedTasks() : e = Promise.resolve(new XMt());
      const t = this._contextService.getWorkspace().folders.map(l => this._fileService.stat(l.toResource(".vscode/tasks.json")).then(u => u, () => {})),
        n = k(9846, null),
        i = k(9847, null),
        r = new So(),
        s = r.token,
        o = Promise.all(t).then(l => e.then(u => {
          const h = [];
          let p = 0,
            g = u.all();
          if (g.length > 0) {
            g = g.sort((v, b) => v._label.localeCompare(b._label));
            for (const v of g) {
              const b = {
                label: qH.getTaskLabelWithIcon(v),
                task: v,
                description: this.getTaskDescription(v),
                detail: this._showDetail() ? v.configurationProperties.detail : void 0
              };
              qH.applyColorStyles(v, b, this._themeService), h.push(b), F4.is(v) || p++;
            }
          }
          const f = p === 0;
          if (f || u.get(lWe).length === p) {
            const v = l[0] !== void 0 ? i : n;
            h.length && h.push({
              type: "separator"
            }), h.push({
              label: v,
              folder: this._contextService.getWorkspace().folders[0]
            });
          }
          return h.length === 1 && !f && r.cancel(), h;
        }));
      if (!(await Promise.race([new Promise(l => {
        o.then(() => l(!1));
      }), new Promise(l => {
        const u = setTimeout(() => {
          clearTimeout(u), l(!0);
        }, 200);
      })])) && (await o).length === 1 && this._configurationService.getValue(NDa)) {
        const l = (await o)[0];
        if (l.task) {
          this._handleSelection(l);
          return;
        }
      }
      const c = o.then(l => (l.push(...qH.allSettingEntries(this._configurationService)), l));
      this._quickInputService.pick(c, {
        placeHolder: k(9848, null)
      }, s).then(async l => {
        if (s.isCancellationRequested) {
          const u = (await o)[0];
          u.task && (l = u);
        }
        this._handleSelection(l);
      });
    }
    _runConfigureDefaultBuildTask() {
      this.schemaVersion === 2 ? this.tasks().then(e => {
        if (e.length === 0) {
          this._runConfigureTasks();
          return;
        }
        const t = [];
        let n, i;
        this._showIgnoredFoldersMessage().then(async () => {
          const {
            globGroupTasks: r
          } = await this._getGlobTasks(gP.Build._id);
          let s = r;
          s?.length || (s = this._getDefaultTasks(e, !1));
          let o;
          if (s.length === 1) {
            const l = s[0].configurationProperties.group;
            l && (typeof l == "string" && gP.Build._id, o = s[0]);
          }
          for (const l of e) if (l === o) {
            const u = k(9849, null, qH.getTaskLabelWithIcon(l, l.getQualifiedLabel()));
            n = l, i = {
              label: u,
              task: l,
              description: this.getTaskDescription(l),
              detail: this._showDetail() ? l.configurationProperties.detail : void 0
            }, qH.applyColorStyles(l, i, this._themeService);
          } else {
            const u = {
              label: qH.getTaskLabelWithIcon(l),
              task: l,
              description: this.getTaskDescription(l),
              detail: this._showDetail() ? l.configurationProperties.detail : void 0
            };
            qH.applyColorStyles(l, u, this._themeService), t.push(u);
          }
          i && t.unshift(i);
          const c = new So().token;
          this._quickInputService.pick(t, {
            placeHolder: k(9850, null)
          }, c).then(async l => {
            if (c.isCancellationRequested) {
              const h = (await t)[0];
              h.task && (l = h);
            }
            const u = l && "task" in l ? l.task : void 0;
            u != null && (u === n && VR.is(u) && this.openConfig(u), pSe.is(u) || this.customize(u, {
              group: {
                kind: "build",
                isDefault: !0
              }
            }, !0).then(() => {
              n && u !== n && !pSe.is(n) && this.customize(n, {
                group: "build"
              }, !1);
            }));
          }), this._quickInputService.pick(t, {
            placeHolder: k(9851, null)
          }).then(l => {
            const u = l && "task" in l ? l.task : void 0;
            u != null && (u === n && VR.is(u) && this.openConfig(u), pSe.is(u) || this.customize(u, {
              group: {
                kind: "build",
                isDefault: !0
              }
            }, !0).then(() => {
              n && u !== n && !pSe.is(n) && this.customize(n, {
                group: "build"
              }, !1);
            }));
          });
        });
      }) : this._runConfigureTasks();
    }
    _runConfigureDefaultTestTask() {
      this.schemaVersion === 2 ? this.tasks().then(e => {
        if (e.length === 0) {
          this._runConfigureTasks();
          return;
        }
        let t, n;
        for (const i of e) {
          const r = gP.from(i.configurationProperties.group);
          if (r && r.isDefault && r._id === gP.Test._id) {
            t = i;
            break;
          }
        }
        t && (n = {
          label: k(9852, null, t.getQualifiedLabel()),
          task: t,
          detail: this._showDetail() ? t.configurationProperties.detail : void 0
        }), this._showIgnoredFoldersMessage().then(() => {
          this._showQuickPick(e, k(9853, null), void 0, !0, !1, n).then(i => {
            const r = i ? i.task : void 0;
            r && (r === t && VR.is(r) && this.openConfig(r), pSe.is(r) || this.customize(r, {
              group: {
                kind: "test",
                isDefault: !0
              }
            }, !0).then(() => {
              t && r !== t && !pSe.is(t) && this.customize(t, {
                group: "test"
              }, !1);
            }));
          });
        });
      }) : this._runConfigureTasks();
    }
    async runShowTasks() {
      const e = this.getActiveTasks(),
        t = await e;
      let n;
      t.length === 1 ? this._taskSystem.revealTask(t[0]) : t.length && t.every(i => pSe.is(i) ? !1 : (n || (n = i.command.presentation?.group), i.command.presentation?.group && i.command.presentation.group === n)) ? this._taskSystem.revealTask(t[0]) : this._showQuickPick(e, k(9854, null), {
        label: k(9855, null),
        task: null
      }, !1, !0).then(i => {
        const r = i ? i.task : void 0;
        r != null && this._taskSystem.revealTask(r);
      });
    }
    async _createTasksDotOld(e) {
      const t = e.toResource(".vscode/tasks.json");
      if (await this._fileService.exists(t)) {
        const n = t.with({
          path: `${t.path}.old`
        });
        return await this._fileService.copy(t, n, !0), [n, t];
      }
    }
    _upgradeTask(e, t, n) {
      if (!VR.is(e)) return;
      const i = {
          label: e._label
        },
        r = new Set(["gulp", "jake", "grunt"]);
      ns(e.command.name) && r.has(e.command.name) ? (i.type = e.command.name, i.task = e.command.args[0]) : (e.command.runtime === zF.Shell && (i.type = zF.toString(zF.Shell)), e.command.name && !t && !n.windows?.command && !n.osx?.command && !n.linux?.command ? i.command = e.command.name : t && (i.command = e._source.config.element.command), e.command.args && (!Array.isArray(e.command.args) || e.command.args.length > 0) && (!n.windows?.args && !n.osx?.args && !n.linux?.args ? i.args = e.command.args : i.args = e._source.config.element.args)), e.configurationProperties.presentation && (i.presentation = e.configurationProperties.presentation), e.configurationProperties.isBackground && (i.isBackground = e.configurationProperties.isBackground), e.configurationProperties.problemMatchers && (i.problemMatcher = e._source.config.element.problemMatcher), e.configurationProperties.group && (i.group = e.configurationProperties.group), e._source.config.element = i;
      const s = new VR(e._id, e._source, e._label, e.type, e.command, e.hasDefinedMatchers, e.runOptions, e.configurationProperties),
        o = this._createCustomizableTask(s);
      if (o) return o;
    }
    async _upgrade() {
      if (this.schemaVersion === 2) return;
      if (!this._workspaceTrustManagementService.isWorkspaceTrusted()) {
        this._upgradeOnTrust.value = It.once(this._workspaceTrustManagementService.onDidChangeTrust)(n => {
          n && this._upgrade();
        });
        return;
      }
      const e = await this._getGroupedTasks(),
        t = [];
      for (const n of this.workspaceFolders) {
        const i = await this._createTasksDotOld(n);
        if (i && t.push(i), !i) continue;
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
        e.get(n).forEach(a => {
          const c = this._upgradeTask(a, s, o);
          c && r.push(c);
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
      this._updateSetup(), this._notificationService.prompt(Ws.Warning, t.length === 1 ? k(9856, null) : k(9857, null), [{
        label: t.length === 1 ? k(9858, null) : k(9859, null),
        run: async () => {
          for (const n of t) await this._editorService.openEditor({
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