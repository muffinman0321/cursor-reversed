KU.RecentlyUsedTasks_Key = "workbench.tasks.recentlyUsedTasks", KU.RecentlyUsedTasks_KeyV2 = "workbench.tasks.recentlyUsedTasks2", KU.PersistentTasks_Key = "workbench.tasks.persistentTasks", KU.IgnoreTask010DonotShowAgain_key = "workbench.tasks.ignoreTask010Shown", KU.OutputChannelId = "tasks", KU.OutputChannelLabel = D(9757, null), KU._nextHandle = 0, KU = Ae([F(0, fi), F(1, q3), F(2, KT), F(3, jO), F(4, bb), F(5, sr), F(6, mr), F(7, Vr), F(8, kr), F(9, Ov), F(10, lv), F(11, ld), F(12, nd), F(13, Pl), F(14, rme), F(15, uy), F(16, IV), F(17, yi), F(18, HS), F(19, oc), F(20, ud), F(21, $r), F(22, Dr), F(23, cs), F(24, hTe), F(25, yd), F(26, zh), F(27, xy), F(28, KS), F(29, zCe), F(30, NM), F(31, Ni), F(32, Ul), F(33, Cp), F(34, Fh), F(35, _n)], KU), Jf(), ug(), qqe(), E(), Lt(), Gu(), cVt(), hF(), id(), $9e(), U9e(), ur(), Eo(), Gs(), _d(), jl(), er();
var I$n = class extends lVt {
  constructor(t, e, n, i, r, s, o, a) {
    super(I$n.PREFIX, {
      noResultsPick: {
        label: D(9929, null)
      }
    }), this._taskService = e, this._configurationService = n, this._quickInputService = i, this._notificationService = r, this._dialogService = s, this._themeService = o, this._storageService = a;
  }
  async _getPicks(t, e, n) {
    if (n.isCancellationRequested) return [];
    const i = new fQ(this._taskService, this._configurationService, this._quickInputService, this._notificationService, this._themeService, this._dialogService, this._storageService),
      r = await i.getTopLevelEntries(),
      s = [];
    for (const o of r.entries) {
      const a = DRr(t, o.label);
      if (!a) continue;
      o.type === "separator" && s.push(o);
      const l = o.task,
        c = o;
      c.highlights = {
        label: a
      }, c.trigger = u => {
        if (u === 1 && c.buttons?.length === 2) {
          const d = l && !Zo(l) ? l.getKey() : void 0;
          return d && this._taskService.removeRecentlyUsedTask(d), Rpe.REFRESH_PICKER;
        } else return B$.is(l) ? this._taskService.customize(l, void 0, !0) : sx.is(l) && this._taskService.openConfig(l), Rpe.CLOSE_PICKER;
      }, c.accept = async () => {
        if (Zo(l)) {
          const u = await i.show(D(9930, null), void 0, l);
          u && this._taskService.run(u, {
            attachProblemMatcher: !0
          });
        } else this._taskService.run(await this._toTask(l), {
          attachProblemMatcher: !0
        });
      }, s.push(c);
    }
    return s;
  }
  async _toTask(t) {
    return LX.is(t) ? this._taskService.tryResolveTask(t) : t;
  }
};
I$n.PREFIX = "task ", I$n = Ae([F(0, nd), F(1, j9e), F(2, fi), F(3, Pl), F(4, $r), F(5, ud), F(6, Ul), F(7, yi)], I$n), Vi(), I3i(), Eo(), Xn(), ex(), xv();
var aJc = Ui.as(gf.Workbench);
aJc.registerWorkbenchContribution(NZc, 4, {
  disableInGlass: !0
}), Ht(OZc), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: OZc.ID,
    title: OZc.LABEL,
    category: Wle
  },
  when: UF
});
var lJc = class extends at {
  constructor(t, e, n) {
    super(), this._taskService = t, this._statusbarService = e, this._progressService = n, this._activeTasksCount = 0, this._registerListeners();
  }
  _registerListeners() {
    let t, e;
    this._register(this._taskService.onDidStateChange(n => {
      if (n.kind === Kx.Changed && this._updateRunningTasksStatus(), !this._ignoreEventForUpdateRunningTasksCount(n)) switch (n.kind) {
        case Kx.Active:
          this._activeTasksCount++, this._activeTasksCount === 1 && (t || ({
            promise: t,
            resolve: e
          } = $Oe()));
          break;
        case Kx.Inactive:
          this._activeTasksCount > 0 && (this._activeTasksCount--, this._activeTasksCount === 0 && t && e && e());
          break;
        case Kx.Terminated:
          this._activeTasksCount !== 0 && (this._activeTasksCount = 0, t && e && e());
          break;
      }
      t && n.kind === Kx.Active && this._activeTasksCount === 1 && this._progressService.withProgress({
        location: 10,
        command: "workbench.action.tasks.showTasks"
      }, i => (i.report({
        message: D(9864, null)
      }), t)).then(() => {
        t = void 0;
      });
    }));
  }
  async _updateRunningTasksStatus() {
    const t = await this._taskService.getActiveTasks();
    if (t.length === 0) this._runningTasksStatusItem && (this._runningTasksStatusItem.dispose(), this._runningTasksStatusItem = void 0);else {
      const e = {
        name: D(9865, null),
        text: `$(tools) ${t.length}`,
        ariaLabel: D(9866, null, t.length),
        tooltip: D(9867, null),
        command: "workbench.action.tasks.showTasks"
      };
      this._runningTasksStatusItem ? this._runningTasksStatusItem.update(e) : this._runningTasksStatusItem = this._statusbarService.addEntry(e, "status.runningTasks", 0, {
        location: {
          id: "status.problems",
          priority: 50
        },
        alignment: 1
      });
    }
  }
  _ignoreEventForUpdateRunningTasksCount(t) {
    return !this._taskService.inTerminal() || t.kind === Kx.Changed ? !1 : (Zo(t.group) ? t.group : t.group?._id) !== GO.Build._id ? !0 : t.__task.configurationProperties.problemMatchers === void 0 || t.__task.configurationProperties.problemMatchers.length === 0;
  }
};
lJc = Ae([F(0, j9e), F(1, zD), F(2, HS)], lJc), aJc.registerWorkbenchContribution(lJc, 3, {
  disableInGlass: !0
}), Gi.appendMenuItem(Nt.MenubarTerminalMenu, {
  group: "3_run",
  command: {
    id: "workbench.action.tasks.runTask",
    title: D(9868, null)
  },
  order: 1,
  when: UF
}), Gi.appendMenuItem(Nt.MenubarTerminalMenu, {
  group: "3_run",
  command: {
    id: "workbench.action.tasks.build",
    title: D(9869, null)
  },
  order: 2,
  when: UF
}), Gi.appendMenuItem(Nt.MenubarTerminalMenu, {
  group: "5_manage",
  command: {
    precondition: x3i,
    id: "workbench.action.tasks.showTasks",
    title: D(9870, null)
  },
  order: 1,
  when: UF
}), Gi.appendMenuItem(Nt.MenubarTerminalMenu, {
  group: "5_manage",
  command: {
    precondition: x3i,
    id: "workbench.action.tasks.restartTask",
    title: D(9871, null)
  },
  order: 2,
  when: UF
}), Gi.appendMenuItem(Nt.MenubarTerminalMenu, {
  group: "5_manage",
  command: {
    precondition: x3i,
    id: "workbench.action.tasks.terminate",
    title: D(9872, null)
  },
  order: 3,
  when: UF
}), Gi.appendMenuItem(Nt.MenubarTerminalMenu, {
  group: "7_configure",
  command: {
    id: "workbench.action.tasks.configureTaskRunner",
    title: D(9873, null)
  },
  order: 1,
  when: UF
}), Gi.appendMenuItem(Nt.MenubarTerminalMenu, {
  group: "7_configure",
  command: {
    id: "workbench.action.tasks.configureDefaultBuildTask",
    title: D(9874, null)
  },
  order: 2,
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.openWorkspaceFileTasks",
    title: xt(9899, "Open Workspace Tasks"),
    category: Wle
  },
  when: ft.and(Y4.isEqualTo("workspace"), UF)
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: pon.ID,
    title: pon.TEXT,
    category: Wle
  },
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.showLog",
    title: xt(9900, "Show Task Log"),
    category: Wle
  },
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.runTask",
    title: xt(9901, "Run Task"),
    category: Wle
  }
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.reRunTask",
    title: xt(9902, "Rerun Last Task"),
    category: Wle
  },
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.restartTask",
    title: xt(9903, "Restart Running Task"),
    category: Wle
  },
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.showTasks",
    title: xt(9904, "Show Running Tasks"),
    category: Wle
  },
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.terminate",
    title: xt(9905, "Terminate Task"),
    category: Wle
  },
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.build",
    title: xt(9906, "Run Build Task"),
    category: Wle
  },
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.test",
    title: xt(9907, "Run Test Task"),
    category: Wle
  },
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.configureDefaultBuildTask",
    title: xt(9908, "Configure Default Build Task"),
    category: Wle
  },
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.configureDefaultTestTask",
    title: xt(9909, "Configure Default Test Task"),
    category: Wle
  },
  when: UF
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: "workbench.action.tasks.openUserTasks",
    title: xt(9910, "Open User Tasks"),
    category: Wle
  },
  when: UF
});
var RCI = class extends at {
  constructor() {
    super(), this.registerActions();
  }
  registerActions() {
    const t = "workbench.action.tasks.openUserTasks",
      e = D(9875, null);
    this._register(Gi.appendMenuItem(Nt.GlobalActivity, {
      command: {
        id: t,
        title: e
      },
      when: UF,
      group: "2_configuration",
      order: 6
    })), this._register(Gi.appendMenuItem(Nt.MenubarPreferencesMenu, {
      command: {
        id: t,
        title: e
      },
      when: UF,
      group: "2_configuration",
      order: 6
    }));
  }
};
aJc.registerWorkbenchContribution(RCI, 3), Ga.registerKeybindingRule({
  id: "workbench.action.tasks.build",
  weight: 200,
  when: P2l,
  primary: dt.CtrlCmd | dt.Shift | Xe.KeyB
});
var PCI = Ui.as(r4e.Quickaccess),
  MCI = "inTasksPicker";
PCI.registerQuickAccessProvider({
  ctor: I$n,
  prefix: I$n.PREFIX,
  contextKey: MCI,
  placeholder: D(9876, null),
  helpEntries: [{
    description: D(9877, null),
    commandCenterOrder: 60
  }]
});
var cJc = {
  id: eVi,
  description: "Task definition file",
  type: "object",
  allowTrailingCommas: !0,
  allowComments: !0,
  default: {
    version: "2.0.0",
    tasks: [{
      label: "My Task",
      command: "echo hello",
      type: "shell",
      args: [],
      problemMatcher: ["$tsc"],
      presentation: {
        reveal: "always"
      },
      group: "build"
    }]
  }
};
cJc.definitions = {
  ...yOb.definitions,
  ...$Ob.definitions
}, cJc.oneOf = [...($Ob.oneOf || []), ...(yOb.oneOf || [])];
var uJc = Ui.as(w8.JSONContribution);
uJc.registerSchema(eVi, cJc);
var dJc = class extends at {
  constructor() {
    super(), this._register(Pre.onMatcherChanged(() => {
      jOb(), uJc.notifySchemaChanged(eVi);
    })), this._register(B9e.onDefinitionsChanged(() => {
      BOb(), uJc.notifySchemaChanged(eVi);
    }));
  }
};
dJc.ID = "taskRegistryContribution", Wo(dJc.ID, dJc, Ho.AfterRestored);
var DCI = Ui.as(_p.Configuration);
DCI.registerConfiguration({
  id: "task",
  order: 100,
  title: D(9878, null),
  type: "object",
  properties: {
    "task.problemMatchers.neverPrompt": {
      markdownDescription: D(9879, null),
      oneOf: [{
        type: "boolean",
        markdownDescription: D(9880, null)
      }, {
        type: "object",
        patternProperties: {
          ".*": {
            type: "boolean"
          }
        },
        markdownDescription: D(9881, null),
        default: {
          shell: !0
        }
      }],
      default: !1
    },
    "task.autoDetect": {
      markdownDescription: D(9882, null),
      type: "string",
      enum: ["on", "off"],
      default: "on"
    },
    "task.slowProviderWarning": {
      markdownDescription: D(9883, null),
      oneOf: [{
        type: "boolean",
        markdownDescription: D(9884, null)
      }, {
        type: "array",
        items: {
          type: "string",
          markdownDescription: D(9885, null)
        }
      }],
      default: !0
    },
    "task.quickOpen.history": {
      markdownDescription: D(9886, null),
      type: "number",
      default: 30,
      minimum: 0,
      maximum: 30
    },
    "task.quickOpen.detail": {
      markdownDescription: D(9887, null),
      type: "boolean",
      default: !0
    },
    "task.quickOpen.skip": {
      type: "boolean",
      description: D(9888, null),
      default: !1
    },
    "task.quickOpen.showAll": {
      type: "boolean",
      description: D(9889, null),
      default: !1
    },
    "task.allowAutomaticTasks": {
      type: "string",
      enum: ["on", "off"],
      enumDescriptions: [D(9890, null), D(9891, null)],
      description: D(9892, null),
      default: "on",
      restricted: !0
    },
    "task.reconnection": {
      type: "boolean",
      description: D(9893, null),
      default: !0
    },
    "task.saveBeforeRun": {
      markdownDescription: D(9894, null),
      type: "string",
      enum: ["always", "never", "prompt"],
      enumDescriptions: [D(9895, null), D(9896, null), D(9897, null)],
      default: "always"
    },
    "task.verboseLogging": {
      type: "boolean",
      description: D(9898, null),
      default: !1
    }
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: A2l,
      icon: x2l,
      title: xt(9911, "Rerun Task"),
      precondition: W1s,
      menu: [{
        id: Nt.TerminalInstanceContext,
        when: W1s
      }],
      keybinding: {
        when: is.focus,
        primary: dt.CtrlCmd | dt.Shift | Xe.KeyR,
        mac: {
          primary: dt.WinCtrl | dt.Shift | Xe.KeyR
        },
        weight: 200
      }
    });
  }
  async run(t, e) {
    const n = t.get(uy),
      i = t.get(j9e),
      r = e ?? n.activeInstance;
    r && (await i.rerun(r.instanceId));
  }
}), E(), qt(), Un(), E(), kt(), qt(), er(), l9e(), ss(), ds(), Vi(), Ve(), Sn(), Rr(), Yi(), By(), E(), Lt(), vs();
var NCI = class {
    constructor() {
      this.providers = new Map();
    }
    registerProvider(t, e) {
      this.providers.set(t, e);
    }
    getProvider(t) {
      return this.providers.get(t);
    }
  },
  PqR = new NCI(),
  MqR = [{
    id: "welcome.showNewFileEntries",
    title: D(11722, null),
    description: D(11723, null),
    icon: yt.newFile,
    content: {
      type: "startEntry",
      command: "command:welcome.showNewFileEntries"
    }
  }, {
    id: "topLevelOpenMac",
    title: D(11724, null),
    description: D(11725, null),
    icon: yt.folderOpened,
    when: "!isWeb && isMac",
    content: {
      type: "startEntry",
      command: "command:workbench.action.files.openFileFolder"
    }
  }, {
    id: "topLevelOpenFile",
    title: D(11726, null),
    description: D(11727, null),
    icon: yt.goToFile,
    when: "isWeb || !isMac",
    content: {
      type: "startEntry",
      command: "command:workbench.action.files.openFile"
    }
  }, {
    id: "topLevelOpenFolder",
    title: D(11728, null),
    description: D(11729, null),
    icon: yt.folderOpened,
    when: "!isWeb && !isMac",
    content: {
      type: "startEntry",
      command: "command:workbench.action.files.openFolder"
    }
  }, {
    id: "topLevelOpenFolderWeb",
    title: D(11730, null),
    description: D(11731, null),
    icon: yt.folderOpened,
    when: "!openFolderWorkspaceSupport && workbenchState == 'workspace'",
    content: {
      type: "startEntry",
      command: "command:workbench.action.files.openFolderViaWorkspace"
    }
  }, {
    id: "topLevelGitClone",
    title: D(11732, null),
    description: D(11733, null),
    when: "config.git.enabled && !git.missing",
    icon: yt.sourceControl,
    content: {
      type: "startEntry",
      command: "command:git.clone"
    }
  }, {
    id: "topLevelGitOpen",
    title: D(11734, null),
    description: D(11735, null),
    when: "workspacePlatform == 'webworker'",
    icon: yt.sourceControl,
    content: {
      type: "startEntry",
      command: "command:remoteHub.openRepository"
    }
  }, {
    id: "topLevelShowWalkthroughs",
    title: D(11736, null),
    description: D(11737, null),
    icon: yt.checklist,
    when: "allWalkthroughsHidden",
    content: {
      type: "startEntry",
      command: "command:welcome.showAllWalkthroughs"
    }
  }, {
    id: "topLevelRemoteOpen",
    title: D(11738, null),
    description: D(11739, null),
    when: "!isWeb",
    icon: yt.remote,
    content: {
      type: "startEntry",
      command: "command:workbench.action.remote.showMenu"
    }
  }, {
    id: "topLevelOpenTunnel",
    title: D(11740, null),
    description: D(11741, null),
    when: "isWeb && showRemoteStartEntryInWeb",
    icon: yt.remote,
    content: {
      type: "startEntry",
      command: "command:workbench.action.remote.showWebStartEntryActions"
    }
  }],
  t6b = [];
bd(), ur(), fQt(), E(), Lt(), d5();
var x$n = D(11676, null),
  LCI = vI.registerExtensionPoint({
    extensionPoint: "walkthroughs",
    jsonSchema: {
      description: D(11677, null),
      type: "array",
      items: {
        type: "object",
        required: ["id", "title", "description", "steps"],
        defaultSnippets: [{
          body: {
            id: "$1",
            title: "$2",
            description: "$3",
            steps: []
          }
        }],
        properties: {
          id: {
            type: "string",
            description: D(11678, null)
          },
          title: {
            type: "string",
            description: D(11679, null)
          },
          icon: {
            type: "string",
            description: D(11680, null)
          },
          description: {
            type: "string",
            description: D(11681, null)
          },
          featuredFor: {
            type: "array",
            description: D(11682, null),
            items: {
              type: "string"
            }
          },
          when: {
            type: "string",
            description: D(11683, null)
          },
          steps: {
            type: "array",
            description: D(11684, null),
            items: {
              type: "object",
              required: ["id", "title", "media"],
              defaultSnippets: [{
                body: {
                  id: "$1",
                  title: "$2",
                  description: "$3",
                  completionEvents: ["$5"],
                  media: {}
                }
              }],
              properties: {
                id: {
                  type: "string",
                  description: D(11685, null)
                },
                title: {
                  type: "string",
                  description: D(11686, null)
                },
                description: {
                  type: "string",
                  description: D(11687, null, `[${x$n}](command:myext.command)`, `[${x$n}](command:toSide:myext.command)`, `[${x$n}](https://aka.ms)`)
                },
                button: {
                  deprecationMessage: D(11688, null, `[${x$n}](command:myext.command)`, `[${x$n}](command:toSide:myext.command)`, `[${x$n}](https://aka.ms)`)
                },
                media: {
                  type: "object",
                  description: D(11689, null),
                  oneOf: [{
                    required: ["image", "altText"],
                    additionalProperties: !1,
                    properties: {
                      path: {
                        deprecationMessage: D(11690, null)
                      },
                      image: {
                        description: D(11691, null),
                        oneOf: [{
                          type: "string"
                        }, {
                          type: "object",
                          required: ["dark", "light", "hc", "hcLight"],
                          properties: {
                            dark: {
                              description: D(11692, null),
                              type: "string"
                            },
                            light: {
                              description: D(11693, null),
                              type: "string"
                            },
                            hc: {
                              description: D(11694, null),
                              type: "string"
                            },
                            hcLight: {
                              description: D(11695, null),
                              type: "string"
                            }
                          }
                        }]
                      },
                      altText: {
                        type: "string",
                        description: D(11696, null)
                      }
                    }
                  }, {
                    required: ["svg", "altText"],
                    additionalProperties: !1,
                    properties: {
                      svg: {
                        description: D(11697, null),
                        type: "string"
                      },
                      altText: {
                        type: "string",
                        description: D(11698, null)
                      }
                    }
                  }, {
                    required: ["markdown"],
                    additionalProperties: !1,
                    properties: {
                      path: {
                        deprecationMessage: D(11699, null)
                      },
                      markdown: {
                        description: D(11700, null),
                        type: "string"
                      }
                    }
                  }]
                },
                completionEvents: {
                  description: D(11701, null),
                  type: "array",
                  items: {
                    type: "string",
                    defaultSnippets: [{
                      label: "onCommand",
                      description: D(11702, null),
                      body: "onCommand:${1:commandId}"
                    }, {
                      label: "onLink",
                      description: D(11703, null),
                      body: "onLink:${2:linkId}"
                    }, {
                      label: "onView",
                      description: D(11704, null),
                      body: "onView:${2:viewId}"
                    }, {
                      label: "onSettingChanged",
                      description: D(11705, null),
                      body: "onSettingChanged:${2:settingName}"
                    }, {
                      label: "onContext",
                      description: D(11706, null),
                      body: "onContext:${2:key}"
                    }, {
                      label: "onExtensionInstalled",
                      description: D(11707, null),
                      body: "onExtensionInstalled:${3:extensionId}"
                    }, {
                      label: "onStepSelected",
                      description: D(11708, null),
                      body: "onStepSelected"
                    }]
                  }
                },
                doneOn: {
                  description: D(11709, null),
                  deprecationMessage: D(11710, null),
                  type: "object",
                  required: ["command"],
                  defaultSnippets: [{
                    body: {
                      command: "$1"
                    }
                  }],
                  properties: {
                    command: {
                      description: D(11711, null),
                      type: "string"
                    }
                  }
                },
                when: {
                  type: "string",
                  description: D(11712, null)
                }
              }
            }
          }
        }
      }
    },
    activationEventsGenerator: (t, e) => {
      for (const n of t) n.id && e.push(`onWalkthrough:${n.id}`);
    }
  });
Gl(), ho(), YT(), Lt(), zv(), wr(), fo(), FA(), E(), T0(), Yi(), Sn();
var n6b = "vscode-cdn.net",
  i6b = `vscode-resource.${n6b}`,
  OCI = `'self' https://*.${n6b}`;
function FCI(t, e) {
  return t.scheme === Mt.http || t.scheme === Mt.https ? t : (e && e.authority && e.isRemote && t.scheme === Mt.file && (t = st.from({
    scheme: Mt.vscodeRemote,
    authority: e.authority,
    path: t.path
  })), st.from({
    scheme: Mt.https,
    authority: `${t.scheme}+${BCI(t.authority)}.${i6b}`,
    path: t.path,
    fragment: t.fragment,
    query: t.query
  }));
}
function BCI(t) {
  return t.replace(/./g, e => {
    const n = e.charCodeAt(0);
    return n >= li.a && n <= li.z || n >= li.A && n <= li.Z || n >= li.Digit0 && n <= li.Digit9 ? e : "-" + n.toString(16).padStart(4, "0");
  });
}
function UCI(t) {
  return t.replace(/-([0-9a-f]{4})/g, (e, n) => String.fromCharCode(parseInt(n, 16)));
}
Iv();