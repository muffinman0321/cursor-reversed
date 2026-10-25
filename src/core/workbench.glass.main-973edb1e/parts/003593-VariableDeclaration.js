var _Ob = vI.registerExtensionPoint({
    extensionPoint: "problemPatterns",
    jsonSchema: {
      description: D(10134, null),
      type: "array",
      items: {
        anyOf: [don.NamedProblemPattern, don.NamedMultiLineProblemPattern]
      }
    }
  }),
  QwI = class {
    constructor() {
      this.patterns = Object.create(null), this.fillDefaults(), this.readyPromise = new Promise((t, e) => {
        _Ob.setHandler((n, i) => {
          try {
            i.removed.forEach(r => {
              const s = r.value;
              for (const o of s) this.patterns[o.name] && delete this.patterns[o.name];
            }), i.added.forEach(r => {
              const s = r.value,
                o = new gOb(new vOb(r.collector));
              for (const a of s) {
                if (_mt.NamedMultiLineCheckedProblemPattern.is(a)) {
                  const l = o.parse(a);
                  o.problemReporter.status.state < gIe.Error ? this.add(l.name, l.patterns) : (r.collector.error(D(10135, null)), r.collector.error(JSON.stringify(a, void 0, 4)));
                } else if (_mt.NamedProblemPattern.is(a)) {
                  const l = o.parse(a);
                  o.problemReporter.status.state < gIe.Error ? this.add(a.name, l) : (r.collector.error(D(10136, null)), r.collector.error(JSON.stringify(a, void 0, 4)));
                }
                o.reset();
              }
            });
          } catch {}
          t(void 0);
        });
      });
    }
    onReady() {
      return this.readyPromise;
    }
    add(t, e) {
      this.patterns[t] = e;
    }
    get(t) {
      return this.patterns[t];
    }
    fillDefaults() {
      this.add("msCompile", {
        regexp: /^(?:\s*\d+>)?(\S.*)\((\d+|\d+,\d+|\d+,\d+,\d+,\d+)\)\s*:\s+((?:fatal +)?error|warning|info)\s+(\w+\d+)\s*:\s*(.*)$/,
        kind: 1,
        file: 1,
        location: 2,
        severity: 3,
        code: 4,
        message: 5
      }), this.add("gulp-tsc", {
        regexp: /^([^\s].*)\((\d+|\d+,\d+|\d+,\d+,\d+,\d+)\):\s+(\d+)\s+(.*)$/,
        kind: 1,
        file: 1,
        location: 2,
        code: 3,
        message: 4
      }), this.add("cpp", {
        regexp: /^(\S.*)\((\d+|\d+,\d+|\d+,\d+,\d+,\d+)\):\s+(error|warning|info)\s+(C\d+)\s*:\s*(.*)$/,
        kind: 1,
        file: 1,
        location: 2,
        severity: 3,
        code: 4,
        message: 5
      }), this.add("csc", {
        regexp: /^(\S.*)\((\d+|\d+,\d+|\d+,\d+,\d+,\d+)\):\s+(error|warning|info)\s+(CS\d+)\s*:\s*(.*)$/,
        kind: 1,
        file: 1,
        location: 2,
        severity: 3,
        code: 4,
        message: 5
      }), this.add("vb", {
        regexp: /^(\S.*)\((\d+|\d+,\d+|\d+,\d+,\d+,\d+)\):\s+(error|warning|info)\s+(BC\d+)\s*:\s*(.*)$/,
        kind: 1,
        file: 1,
        location: 2,
        severity: 3,
        code: 4,
        message: 5
      }), this.add("lessCompile", {
        regexp: /^\s*(.*) in file (.*) line no. (\d+)$/,
        kind: 1,
        message: 1,
        file: 2,
        line: 3
      }), this.add("jshint", {
        regexp: /^(.*):\s+line\s+(\d+),\s+col\s+(\d+),\s(.+?)(?:\s+\((\w)(\d+)\))?$/,
        kind: 1,
        file: 1,
        line: 2,
        character: 3,
        message: 4,
        severity: 5,
        code: 6
      }), this.add("jshint-stylish", [{
        regexp: /^(.+)$/,
        kind: 1,
        file: 1
      }, {
        regexp: /^\s+line\s+(\d+)\s+col\s+(\d+)\s+(.+?)(?:\s+\((\w)(\d+)\))?$/,
        line: 1,
        character: 2,
        message: 3,
        severity: 4,
        code: 5,
        loop: !0
      }]), this.add("eslint-compact", {
        regexp: /^(.+):\sline\s(\d+),\scol\s(\d+),\s(Error|Warning|Info)\s-\s(.+)\s\((.+)\)$/,
        file: 1,
        kind: 1,
        line: 2,
        character: 3,
        severity: 4,
        message: 5,
        code: 6
      }), this.add("eslint-stylish", [{
        regexp: /^((?:[a-zA-Z]:)*[./\\]+.*?)$/,
        kind: 1,
        file: 1
      }, {
        regexp: /^\s+(\d+):(\d+)\s+(error|warning|info)\s+(.+?)(?:\s\s+(.*))?$/,
        line: 1,
        character: 2,
        severity: 3,
        message: 4,
        code: 5,
        loop: !0
      }]), this.add("go", {
        regexp: /^([^:]*: )?((.:)?[^:]*):(\d+)(:(\d+))?: (.*)$/,
        kind: 1,
        file: 2,
        line: 4,
        character: 6,
        message: 7
      });
    }
  },
  DQe = new QwI(),
  MZc = class extends pOb {
    constructor(t) {
      super(t);
    }
    parse(t) {
      const e = this.createProblemMatcher(t);
      if (this.checkProblemMatcherValid(t, e)) return this.addWatchingMatcher(t, e), e;
    }
    checkProblemMatcherValid(t, e) {
      return e ? e.pattern ? e.owner ? Dv(e.fileLocation) ? (this.error(D(10140, null, JSON.stringify(t, null, 4))), !1) : !0 : (this.error(D(10139, null, JSON.stringify(t, null, 4))), !1) : (this.error(D(10138, null, JSON.stringify(t, null, 4))), !1) : (this.error(D(10137, null, JSON.stringify(t, null, 4))), !1);
    }
    createProblemMatcher(t) {
      let e = null;
      const n = Zo(t.owner) ? t.owner : xi(),
        i = Zo(t.source) ? t.source : void 0;
      let r = Zo(t.applyTo) ? sNe.fromString(t.applyTo) : 0;
      r || (r = 0);
      let s, o, a;
      if (Dv(t.fileLocation)) s = 1, o = "${workspaceFolder}";else if (Zo(t.fileLocation)) a = v$n.fromString(t.fileLocation), a && (s = a, a === 1 || a === 3 ? o = "${workspaceFolder}" : a === 4 && (o = {
        include: ["${workspaceFolder}"]
      }));else if (o$e(t.fileLocation)) {
        const u = t.fileLocation;
        u.length > 0 && (a = v$n.fromString(u[0]), u.length === 1 && a === 2 ? s = a : u.length === 2 && (a === 1 || a === 3) && u[1] && (s = a, o = u[1]));
      } else Array.isArray(t.fileLocation) && v$n.fromString(t.fileLocation[0]) === 4 && (s = 4, o = t.fileLocation[1] ?? {
        include: ["${workspaceFolder}"]
      });
      const l = t.pattern ? this.createProblemPattern(t.pattern) : void 0;
      let c = t.severity ? Wa.fromValue(t.severity) : void 0;
      if (c === Wa.Ignore && (this.info(D(10141, null, t.severity)), c = Wa.Error), Zo(t.base)) {
        const u = t.base;
        if (u.length > 1 && u[0] === "$") {
          const d = Pre.get(u.substring(1));
          d && (e = Zh(d), t.owner !== void 0 && n !== void 0 && (e.owner = n), t.source !== void 0 && i !== void 0 && (e.source = i), t.fileLocation !== void 0 && s !== void 0 && (e.fileLocation = s, e.filePrefix = o), t.pattern !== void 0 && l !== void 0 && l !== null && (e.pattern = l), t.severity !== void 0 && c !== void 0 && (e.severity = c), t.applyTo !== void 0 && r !== void 0 && (e.applyTo = r));
        }
      } else s && l && (e = {
        owner: n,
        applyTo: r,
        fileLocation: s,
        pattern: l
      }, i && (e.source = i), o && (e.filePrefix = o), c && (e.severity = c));
      return _mt.isNamedProblemMatcher(t) && (e.name = t.name, e.label = Zo(t.label) ? t.label : t.name), e;
    }
    createProblemPattern(t) {
      if (Zo(t)) {
        const e = t;
        if (e.length > 1 && e[0] === "$") {
          const n = DQe.get(e.substring(1));
          return n || this.error(D(10142, null, e)), n;
        } else e.length === 0 ? this.error(D(10143, null)) : this.error(D(10144, null, e));
      } else if (t) {
        const e = new gOb(this.problemReporter);
        return Array.isArray(t), e.parse(t);
      }
      return null;
    }
    addWatchingMatcher(t, e) {
      const n = this.createRegularExpression(t.watchedTaskBeginsRegExp),
        i = this.createRegularExpression(t.watchedTaskEndsRegExp);
      if (n && i) {
        e.watching = {
          activeOnStart: !1,
          beginsPattern: {
            regexp: n
          },
          endsPattern: {
            regexp: i
          }
        };
        return;
      }
      const r = t.background || t.watching;
      if (G0(r)) return;
      const s = this.createWatchingPattern(r.beginsPattern),
        o = this.createWatchingPattern(r.endsPattern);
      if (s && o) {
        e.watching = {
          activeOnStart: lP(r.activeOnStart) ? r.activeOnStart : !1,
          beginsPattern: s,
          endsPattern: o
        };
        return;
      }
      (s || o) && this.error(D(10145, null));
    }
    createWatchingPattern(t) {
      if (G0(t)) return null;
      let e, n;
      return Zo(t) ? e = this.createRegularExpression(t) : (e = this.createRegularExpression(t.regexp), ZR(t.file) && (n = t.file)), e ? n ? {
        regexp: e,
        file: n
      } : {
        regexp: e,
        file: 1
      } : null;
    }
    createRegularExpression(t) {
      let e = null;
      if (!t) return e;
      try {
        e = new RegExp(t);
      } catch {
        this.error(D(10146, null, t));
      }
      return e;
    }
  },
  ZwI = vI.registerExtensionPoint({
    extensionPoint: "problemMatchers",
    deps: [_Ob],
    jsonSchema: {
      description: D(10147, null),
      type: "array",
      items: don.NamedProblemMatcher
    }
  }),
  JwI = class {
    constructor() {
      this._onMatchersChanged = new Ze(), this.onMatcherChanged = this._onMatchersChanged.event, this.matchers = Object.create(null), this.fillDefaults(), this.readyPromise = new Promise((t, e) => {
        ZwI.setHandler((n, i) => {
          try {
            i.removed.forEach(s => {
              const o = s.value;
              for (const a of o) this.matchers[a.name] && delete this.matchers[a.name];
            }), i.added.forEach(s => {
              const o = s.value,
                a = new MZc(new vOb(s.collector));
              for (const l of o) {
                const c = a.parse(l);
                c && mOb(c) && this.add(c);
              }
            }), (i.removed.length > 0 || i.added.length > 0) && this._onMatchersChanged.fire();
          } catch {}
          const r = this.get("tsc-watch");
          r && (r.tscWatch = !0), t(void 0);
        });
      });
    }
    onReady() {
      return DQe.onReady(), this.readyPromise;
    }
    add(t) {
      this.matchers[t.name] = t;
    }
    get(t) {
      return this.matchers[t];
    }
    keys() {
      return Object.keys(this.matchers);
    }
    fillDefaults() {
      this.add({
        name: "msCompile",
        label: D(10148, null),
        owner: "msCompile",
        source: "cpp",
        applyTo: 0,
        fileLocation: 2,
        pattern: DQe.get("msCompile")
      }), this.add({
        name: "lessCompile",
        label: D(10149, null),
        deprecated: !0,
        owner: "lessCompile",
        source: "less",
        applyTo: 0,
        fileLocation: 2,
        pattern: DQe.get("lessCompile"),
        severity: Wa.Error
      }), this.add({
        name: "gulp-tsc",
        label: D(10150, null),
        owner: "typescript",
        source: "ts",
        applyTo: 2,
        fileLocation: 1,
        filePrefix: "${workspaceFolder}",
        pattern: DQe.get("gulp-tsc")
      }), this.add({
        name: "jshint",
        label: D(10151, null),
        owner: "jshint",
        source: "jshint",
        applyTo: 0,
        fileLocation: 2,
        pattern: DQe.get("jshint")
      }), this.add({
        name: "jshint-stylish",
        label: D(10152, null),
        owner: "jshint",
        source: "jshint",
        applyTo: 0,
        fileLocation: 2,
        pattern: DQe.get("jshint-stylish")
      }), this.add({
        name: "eslint-compact",
        label: D(10153, null),
        owner: "eslint",
        source: "eslint",
        applyTo: 0,
        fileLocation: 2,
        filePrefix: "${workspaceFolder}",
        pattern: DQe.get("eslint-compact")
      }), this.add({
        name: "eslint-stylish",
        label: D(10154, null),
        owner: "eslint",
        source: "eslint",
        applyTo: 0,
        fileLocation: 2,
        pattern: DQe.get("eslint-stylish")
      }), this.add({
        name: "go",
        label: D(10155, null),
        owner: "go",
        source: "go",
        applyTo: 0,
        fileLocation: 1,
        filePrefix: "${workspaceFolder}",
        pattern: DQe.get("go")
      });
    }
  },
  Pre = new JwI();
sb(), hW(), fL(), U9e(), $9e(), sa(), E(), Lt(), Rr(), Ve(), $9e(), U9e(), Gu(), ss(), qx(), ur(), qt(), Xi();
var DZc = "task.allowAutomaticTasks",
  NZc = class extends at {
    constructor(t, e, n, i) {
      super(), this._taskService = t, this._configurationService = e, this._workspaceTrustManagementService = n, this._logService = i, this._hasRunTasks = !1, this._taskService.isReconnected ? this._tryRunTasks() : this._register(sn.once(this._taskService.onDidReconnectToTasks)(async () => await this._tryRunTasks())), this._register(this._workspaceTrustManagementService.onDidChangeTrust(async () => await this._tryRunTasks()));
    }
    async _tryRunTasks() {
      if (!this._workspaceTrustManagementService.isWorkspaceTrusted() || this._hasRunTasks || this._configurationService.getValue(DZc) === "off") return;
      this._hasRunTasks = !0, this._logService.trace("RunAutomaticTasks: Trying to run tasks."), this._taskService.hasTaskSystemInfo || (this._logService.trace("RunAutomaticTasks: Awaiting task system info."), await sn.toPromise(sn.once(this._taskService.onDidChangeTaskSystemInfo)));
      let t = await this._taskService.getWorkspaceTasks(2);
      this._logService.trace(`RunAutomaticTasks: Found ${t.size} automatic tasks`);
      let e = this._findAutoTasks(this._taskService, t);
      if (this._logService.trace(`RunAutomaticTasks: taskNames=${JSON.stringify(e.taskNames)}`), e.taskNames.length === 0) {
        if (!(await Promise.race([new Promise(i => {
          sn.toPromise(sn.once(this._taskService.onDidChangeTaskConfig)).then(() => i(!0));
        }), new Promise(i => {
          const r = setTimeout(() => {
            clearTimeout(r), i(!1);
          }, 1e4);
        })]))) {
          this._logService.trace("RunAutomaticTasks: waited some extra time, but no update of tasks configuration");
          return;
        }
        t = await this._taskService.getWorkspaceTasks(2), e = this._findAutoTasks(this._taskService, t), this._logService.trace(`RunAutomaticTasks: updated taskNames=${JSON.stringify(e.taskNames)}`);
      }
      this._runWithPermission(this._taskService, this._configurationService, e.tasks, e.taskNames);
    }
    _runTasks(t, e) {
      e.forEach(n => {
        n instanceof Promise ? n.then(i => {
          i && t.run(i);
        }) : t.run(n);
      });
    }
    _getTaskSource(t) {
      switch (iw.toConfigurationTarget(t.kind)) {
        case 6:
          return js(t.config.workspaceFolder.uri, t.config.file);
        case 5:
          return t.config.workspace?.configuration ?? void 0;
      }
    }
    _findAutoTasks(t, e) {
      const n = new Array(),
        i = new Array(),
        r = new Map();
      return e && e.forEach(s => {
        if (s.set && s.set.tasks.forEach(o => {
          if (o.runOptions.runOn === Kxt.folderOpen) {
            n.push(o), i.push(o._label);
            const a = this._getTaskSource(o._source);
            a && r.set(a.fsPath, a);
          }
        }), s.configurations) {
          for (const o of Object.values(s.configurations.byIdentifier)) if (o.runOptions.runOn === Kxt.folderOpen) {
            n.push(new Promise(l => {
              t.getTask(s.workspaceFolder, o._id, !0).then(c => l(c));
            })), o._label ? i.push(o._label) : i.push(o.configures.task);
            const a = this._getTaskSource(o._source);
            a && r.set(a.fsPath, a);
          }
        }
      }), {
        tasks: n,
        taskNames: i,
        locations: r
      };
    }
    async _runWithPermission(t, e, n, i) {
      i.length !== 0 && e.getValue(DZc) !== "off" && this._runTasks(t, n);
    }
  };
NZc = Ae([F(0, j9e), F(1, fi), F(2, NM), F(3, Ni)], NZc);
var LZc = class V_u extends ln {
  constructor() {
    super({
      id: V_u.ID,
      title: V_u.LABEL,
      category: Wle
    });
  }
  async run(e) {
    const n = e.get(Pl),
      i = e.get(fi),
      r = {
        label: D(9862, null)
      },
      s = {
        label: D(9863, null)
      },
      o = await n.pick([r, s], {
        canPickMany: !1
      });
    o && i.updateValue(DZc, o === r ? "on" : "off", 2);
  }
};
LZc.ID = "workbench.action.tasks.manageAutomaticRunning", LZc.LABEL = D(9861, null);
var OZc = LZc;
NT(), Oa(), E(), Lt(), sp(), E(), Lt();
var eCI = {
    definitions: {
      showOutputType: {
        type: "string",
        enum: ["always", "silent", "never"]
      },
      options: {
        type: "object",
        description: D(10046, null),
        properties: {
          cwd: {
            type: "string",
            description: D(10047, null)
          },
          env: {
            type: "object",
            additionalProperties: {
              type: "string"
            },
            description: D(10048, null)
          }
        },
        additionalProperties: {
          type: ["string", "array", "object"]
        }
      },
      problemMatcherType: {
        oneOf: [{
          type: "string",
          errorMessage: D(10049, null)
        }, don.LegacyProblemMatcher, {
          type: "array",
          items: {
            anyOf: [{
              type: "string",
              errorMessage: D(10050, null)
            }, don.LegacyProblemMatcher]
          }
        }]
      },
      shellConfiguration: {
        type: "object",
        additionalProperties: !1,
        description: D(10051, null),
        properties: {
          executable: {
            type: "string",
            description: D(10052, null)
          },
          args: {
            type: "array",
            description: D(10053, null),
            items: {
              type: "string"
            }
          }
        }
      },
      commandConfiguration: {
        type: "object",
        additionalProperties: !1,
        properties: {
          command: {
            type: "string",
            description: D(10054, null)
          },
          args: {
            type: "array",
            description: D(10055, null),
            items: {
              type: "string"
            }
          },
          options: {
            $ref: "#/definitions/options"
          }
        }
      },
      taskDescription: {
        type: "object",
        required: ["taskName"],
        additionalProperties: !1,
        properties: {
          taskName: {
            type: "string",
            description: D(10056, null)
          },
          command: {
            type: "string",
            description: D(10057, null)
          },
          args: {
            type: "array",
            description: D(10058, null),
            items: {
              type: "string"
            }
          },
          options: {
            $ref: "#/definitions/options"
          },
          windows: {
            anyOf: [{
              $ref: "#/definitions/commandConfiguration",
              description: D(10059, null)
            }, {
              properties: {
                problemMatcher: {
                  $ref: "#/definitions/problemMatcherType",
                  description: D(10060, null)
                }
              }
            }]
          },
          osx: {
            anyOf: [{
              $ref: "#/definitions/commandConfiguration",
              description: D(10061, null)
            }, {
              properties: {
                problemMatcher: {
                  $ref: "#/definitions/problemMatcherType",
                  description: D(10062, null)
                }
              }
            }]
          },
          linux: {
            anyOf: [{
              $ref: "#/definitions/commandConfiguration",
              description: D(10063, null)
            }, {
              properties: {
                problemMatcher: {
                  $ref: "#/definitions/problemMatcherType",
                  description: D(10064, null)
                }
              }
            }]
          },
          suppressTaskName: {
            type: "boolean",
            description: D(10065, null),
            default: !0
          },
          showOutput: {
            $ref: "#/definitions/showOutputType",
            description: D(10066, null)
          },
          echoCommand: {
            type: "boolean",
            description: D(10067, null),
            default: !0
          },
          isWatching: {
            type: "boolean",
            deprecationMessage: D(10068, null),
            description: D(10069, null),
            default: !0
          },
          isBackground: {
            type: "boolean",
            description: D(10070, null),
            default: !0
          },
          promptOnClose: {
            type: "boolean",
            description: D(10071, null),
            default: !1
          },
          isBuildCommand: {
            type: "boolean",
            description: D(10072, null),
            default: !0
          },
          isTestCommand: {
            type: "boolean",
            description: D(10073, null),
            default: !0
          },
          problemMatcher: {
            $ref: "#/definitions/problemMatcherType",
            description: D(10074, null)
          }
        }
      },
      taskRunnerConfiguration: {
        type: "object",
        required: [],
        properties: {
          command: {
            type: "string",
            description: D(10075, null)
          },
          args: {
            type: "array",
            description: D(10076, null),
            items: {
              type: "string"
            }
          },
          options: {
            $ref: "#/definitions/options"
          },
          showOutput: {
            $ref: "#/definitions/showOutputType",
            description: D(10077, null)
          },
          isWatching: {
            type: "boolean",
            deprecationMessage: D(10078, null),
            description: D(10079, null),
            default: !0
          },
          isBackground: {
            type: "boolean",
            description: D(10080, null),
            default: !0
          },
          promptOnClose: {
            type: "boolean",
            description: D(10081, null),
            default: !1
          },
          echoCommand: {
            type: "boolean",
            description: D(10082, null),
            default: !0
          },
          suppressTaskName: {
            type: "boolean",
            description: D(10083, null),
            default: !0
          },
          taskSelector: {
            type: "string",
            description: D(10084, null)
          },
          problemMatcher: {
            $ref: "#/definitions/problemMatcherType",
            description: D(10085, null)
          },
          tasks: {
            type: "array",
            description: D(10086, null),
            items: {
              type: "object",
              $ref: "#/definitions/taskDescription"
            }
          }
        }
      }
    }
  },
  bOb = eCI,
  iZs = {
    oneOf: [{
      allOf: [{
        type: "object",
        required: ["version"],
        properties: {
          version: {
            type: "string",
            enum: ["0.1.0"],
            deprecationMessage: D(9956, null),
            description: D(9957, null)
          },
          _runner: {
            deprecationMessage: D(9958, null)
          },
          runner: {
            type: "string",
            enum: ["process", "terminal"],
            default: "process",
            description: D(9959, null)
          },
          windows: {
            $ref: "#/definitions/taskRunnerConfiguration",
            description: D(9960, null)
          },
          osx: {
            $ref: "#/definitions/taskRunnerConfiguration",
            description: D(9961, null)
          },
          linux: {
            $ref: "#/definitions/taskRunnerConfiguration",
            description: D(9962, null)
          }
        }
      }, {
        $ref: "#/definitions/taskRunnerConfiguration"
      }]
    }]
  },
  FZc = {
    type: "boolean",
    default: !0,
    description: D(9963, null)
  };
iZs.definitions = Zh(bOb.definitions);
var bmt = iZs.definitions;
bmt.commandConfiguration.properties.isShellCommand = Zh(FZc), bmt.taskDescription.properties.isShellCommand = Zh(FZc), bmt.taskRunnerConfiguration.properties.isShellCommand = Zh(FZc), Object.getOwnPropertyNames(bmt).forEach(t => {
  const e = t + "1";
  bmt[e] = bmt[t], delete bmt[t];
});
function BZc(t) {
  Array.isArray(t) ? t.forEach(BZc) : typeof t == "object" && (t.$ref && (t.$ref = t.$ref + "1"), Object.getOwnPropertyNames(t).forEach(e => {
    const n = t[e];
    (Array.isArray(n) || typeof n == "object") && BZc(n);
  }));
}
BZc(iZs), Pre.onReady().then(() => {
  try {
    const t = Pre.keys().map(e => "$" + e);
    bmt.problemMatcherType1.oneOf[0].enum = t, bmt.problemMatcherType1.oneOf[2].items.anyOf[1].enum = t;
  } catch {
    console.log("Installing problem matcher ids failed");
  }
});
var yOb = iZs;
E(), Lt(), sp(), I3i(), E(), Lt();
function tCI(t) {
  t.pattern = t.pattern || "^(?!.*\\$\\{(env|config|command)\\.)", t.patternErrorMessage = t.patternErrorMessage || D(12324, null);
}
E(), Lt();
var UZc = D(12308, null),
  jZc = D(12309, null),
  SOb = D(12310, null),
  kOb = D(12311, null),
  nCI = {
    definitions: {
      inputs: {
        type: "array",
        description: D(12312, null),
        items: {
          oneOf: [{
            type: "object",
            required: ["id", "type", "description"],
            additionalProperties: !1,
            properties: {
              id: {
                type: "string",
                description: UZc
              },
              type: {
                type: "string",
                description: jZc,
                enum: ["promptString"],
                enumDescriptions: [D(12313, null)]
              },
              description: {
                type: "string",
                description: SOb
              },
              default: {
                type: "string",
                description: kOb
              },
              password: {
                type: "boolean",
                description: D(12314, null)
              }
            }
          }, {
            type: "object",
            required: ["id", "type", "description", "options"],
            additionalProperties: !1,
            properties: {
              id: {
                type: "string",
                description: UZc
              },
              type: {
                type: "string",
                description: jZc,
                enum: ["pickString"],
                enumDescriptions: [D(12315, null)]
              },
              description: {
                type: "string",
                description: SOb
              },
              default: {
                type: "string",
                description: kOb
              },
              options: {
                type: "array",
                description: D(12316, null),
                items: {
                  oneOf: [{
                    type: "string"
                  }, {
                    type: "object",
                    required: ["value"],
                    additionalProperties: !1,
                    properties: {
                      label: {
                        type: "string",
                        description: D(12317, null)
                      },
                      value: {
                        type: "string",
                        description: D(12318, null)
                      }
                    }
                  }]
                }
              }
            }
          }, {
            type: "object",
            required: ["id", "type", "command"],
            additionalProperties: !1,
            properties: {
              id: {
                type: "string",
                description: UZc
              },
              type: {
                type: "string",
                description: jZc,
                enum: ["command"],
                enumDescriptions: [D(12319, null)]
              },
              command: {
                type: "string",
                description: D(12320, null)
              },
              args: {
                oneOf: [{
                  type: "object",
                  description: D(12321, null)
                }, {
                  type: "array",
                  description: D(12322, null)
                }, {
                  type: "string",
                  description: D(12323, null)
                }]
              }
            }
          }]
        }
      }
    }
  };
vs();
function iCI(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function rZs(t) {
  if (Array.isArray(t)) {
    for (const n of t) rZs(n);
    return;
  }
  if (!iCI(t)) return;
  const e = t.$ref;
  typeof e == "string" && e.length > 0 && (t.$ref = e + "2");
  for (const n of Object.values(t)) rZs(n);
}
var $Zc = {
    anyOf: [{
      type: "boolean",
      default: !0,
      description: D(9964, null)
    }, {
      $ref: "#/definitions/shellConfiguration"
    }],
    deprecationMessage: D(9965, null)
  },
  wOb = {
    type: "boolean",
    description: D(9966, null),
    default: !0
  },
  COb = {
    type: "object",
    additionalProperties: !0,
    properties: {
      type: {
        type: "string",
        description: D(9967, null)
      }
    }
  },
  TOb = {
    anyOf: [{
      type: "string",
      description: D(9968, null)
    }, COb, {
      type: "array",
      description: D(9969, null),
      items: {
        anyOf: [{
          type: "string"
        }, COb]
      }
    }],
    description: D(9970, null)
  },
  EOb = {
    type: "string",
    enum: ["parallel", "sequence"],
    enumDescriptions: [D(9971, null), D(9972, null)],
    default: "parallel",
    description: D(9973, null)
  },
  IOb = {
    type: "string",
    description: D(9974, null)
  },
  xOb = {
    type: "object",
    description: D(9975, null),
    properties: {
      id: {
        description: D(9976, null),
        type: ["string", "null"],
        enum: Array.from(HIr(), t => t.id),
        markdownEnumDescriptions: Array.from(HIr(), t => `$(${t.id})`)
      },
      color: {
        description: D(9977, null),
        type: ["string", "null"],
        enum: ["terminal.ansiBlack", "terminal.ansiRed", "terminal.ansiGreen", "terminal.ansiYellow", "terminal.ansiBlue", "terminal.ansiMagenta", "terminal.ansiCyan", "terminal.ansiWhite"]
      }
    }
  },
  sZs = {
    type: "object",
    default: {
      echo: !0,
      reveal: "always",
      focus: !1,
      panel: "shared",
      showReuseMessage: !0,
      clear: !1
    },
    description: D(9978, null),
    additionalProperties: !1,
    properties: {
      echo: {
        type: "boolean",
        default: !0,
        description: D(9979, null)
      },
      focus: {
        type: "boolean",
        default: !1,
        description: D(9980, null)
      },
      revealProblems: {
        type: "string",
        enum: ["always", "onProblem", "never"],
        enumDescriptions: [D(9981, null), D(9982, null), D(9983, null)],
        default: "never",
        description: D(9984, null)
      },
      reveal: {
        type: "string",
        enum: ["always", "silent", "never"],
        enumDescriptions: [D(9985, null), D(9986, null), D(9987, null)],
        default: "always",
        description: D(9988, null)
      },
      panel: {
        type: "string",
        enum: ["shared", "dedicated", "new"],
        default: "shared",
        description: D(9989, null)
      },
      showReuseMessage: {
        type: "boolean",
        default: !0,
        description: D(9990, null)
      },
      clear: {
        type: "boolean",
        default: !1,
        description: D(9991, null)
      },
      group: {
        type: "string",
        description: D(9992, null)
      },
      close: {
        type: "boolean",
        description: D(9993, null)
      }
    }
  },
  AOb = Zh(sZs);
AOb.deprecationMessage = D(9994, null);
var ROb = {
    type: "string",
    enum: ["build", "test", "none"],
    enumDescriptions: [D(9995, null), D(9996, null), D(9997, null)],
    description: D(9998, null)
  },
  HZc = {
    oneOf: [ROb, {
      type: "object",
      properties: {
        kind: ROb,
        isDefault: {
          type: ["boolean", "string"],
          default: !1,
          description: D(9999, null)
        }
      }
    }],
    defaultSnippets: [{
      body: {
        kind: "build",
        isDefault: !0
      },
      description: D(1e4, null)
    }, {
      body: {
        kind: "test",
        isDefault: !0
      },
      description: D(10001, null)
    }],
    description: D(10002, null)
  },
  POb = {
    type: "string",
    enum: ["shell"],
    default: "process",
    description: D(10003, null)
  },
  rCI = {
    oneOf: [{
      oneOf: [{
        type: "string"
      }, {
        type: "array",
        items: {
          type: "string"
        },
        description: D(10004, null)
      }]
    }, {
      type: "object",
      required: ["value", "quoting"],
      properties: {
        value: {
          oneOf: [{
            type: "string"
          }, {
            type: "array",
            items: {
              type: "string"
            },
            description: D(10005, null)
          }],
          description: D(10006, null)
        },
        quoting: {
          type: "string",
          enum: ["escape", "strong", "weak"],
          enumDescriptions: [D(10007, null), D(10008, null), D(10009, null)],
          default: "strong",
          description: D(10010, null)
        }
      }
    }],
    description: D(10011, null)
  },
  MOb = {
    type: "array",
    items: {
      oneOf: [{
        type: "string"
      }, {
        type: "object",
        required: ["value", "quoting"],
        properties: {
          value: {
            type: "string",
            description: D(10012, null)
          },
          quoting: {
            type: "string",
            enum: ["escape", "strong", "weak"],
            enumDescriptions: [D(10013, null), D(10014, null), D(10015, null)],
            default: "strong",
            description: D(10016, null)
          }
        }
      }]
    },
    description: D(10017, null)
  },
  sCI = {
    type: "string",
    description: D(10018, null)
  },
  DOb = {
    type: "string",
    enum: ["2.0.0"],
    description: D(10019, null)
  },
  NOb = {
    type: "string",
    description: D(10020, null),
    deprecationMessage: D(10021, null)
  },
  LOb = {
    type: "object",
    additionalProperties: !1,
    properties: {
      reevaluateOnRerun: {
        type: "boolean",
        description: D(10022, null),
        default: !0
      },
      runOn: {
        type: "string",
        enum: ["default", "folderOpen"],
        description: D(10023, null),
        default: "default"
      },
      instanceLimit: {
        type: "number",
        description: D(10024, null),
        default: 1
      }
    },
    description: D(10025, null)
  },
  WZc = bOb.definitions,
  OOb = Zh(WZc.options),
  oCI = OOb.properties;
oCI.shell = Zh(WZc.shellConfiguration);
var FOb = {
    type: "object",
    additionalProperties: !1,
    properties: {
      label: {
        type: "string",
        description: D(10026, null)
      },
      taskName: {
        type: "string",
        description: D(10027, null),
        deprecationMessage: D(10028, null)
      },
      identifier: Zh(NOb),
      group: Zh(HZc),
      isBackground: {
        type: "boolean",
        description: D(10029, null),
        default: !0
      },
      promptOnClose: {
        type: "boolean",
        description: D(10030, null),
        default: !1
      },
      presentation: Zh(sZs),
      icon: Zh(xOb),
      hide: Zh(wOb),
      options: OOb,
      problemMatcher: {
        $ref: "#/definitions/problemMatcherType",
        description: D(10031, null)
      },
      runOptions: Zh(LOb),
      dependsOn: Zh(TOb),
      dependsOrder: Zh(EOb),
      detail: Zh(IOb)
    }
  },
  _$n = [];
B9e.onReady().then(() => {
  BOb();
});
function BOb() {
  for (const t of B9e.all()) {
    if (_$n.find(i => i.properties?.type?.enum?.find ? i.properties?.type.enum.find(r => r === t.taskType) : void 0)) continue;
    const e = Zh(FOb),
      n = e.properties;
    if (n.type = {
      type: "string",
      description: D(10032, null),
      enum: [t.taskType]
    }, t.required ? e.required = t.required.slice() : e.required = [], e.required.push("type"), t.properties) for (const i of Object.keys(t.properties)) {
      const r = t.properties[i];
      n[i] = Zh(r);
    }
    rZs(e), _$n.push(e);
  }
}
var BXi = Zh(FOb);