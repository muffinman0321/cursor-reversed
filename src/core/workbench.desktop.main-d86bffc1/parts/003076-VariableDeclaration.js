var J3m = Iw.registerExtensionPoint({
    extensionPoint: "problemPatterns",
    jsonSchema: {
      description: k(10134, null),
      type: "array",
      items: {
        anyOf: [zMt.NamedProblemPattern, zMt.NamedMultiLineProblemPattern]
      }
    }
  }),
  hAk = class {
    constructor() {
      this.patterns = Object.create(null), this.fillDefaults(), this.readyPromise = new Promise((e, t) => {
        J3m.setHandler((n, i) => {
          try {
            i.removed.forEach(r => {
              const s = r.value;
              for (const o of s) this.patterns[o.name] && delete this.patterns[o.name];
            }), i.added.forEach(r => {
              const s = r.value,
                o = new Z3m(new Q3m(r.collector));
              for (const a of s) {
                if (Tje.NamedMultiLineCheckedProblemPattern.is(a)) {
                  const c = o.parse(a);
                  o.problemReporter.status.state < zme.Error ? this.add(c.name, c.patterns) : (r.collector.error(k(10135, null)), r.collector.error(JSON.stringify(a, void 0, 4)));
                } else if (Tje.NamedProblemPattern.is(a)) {
                  const c = o.parse(a);
                  o.problemReporter.status.state < zme.Error ? this.add(a.name, c) : (r.collector.error(k(10136, null)), r.collector.error(JSON.stringify(a, void 0, 4)));
                }
                o.reset();
              }
            });
          } catch {}
          e(void 0);
        });
      });
    }
    onReady() {
      return this.readyPromise;
    }
    add(e, t) {
      this.patterns[e] = t;
    }
    get(e) {
      return this.patterns[e];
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
  NFe = new hAk(),
  hDa = class extends K3m {
    constructor(e) {
      super(e);
    }
    parse(e) {
      const t = this.createProblemMatcher(e);
      if (this.checkProblemMatcherValid(e, t)) return this.addWatchingMatcher(e, t), t;
    }
    checkProblemMatcherValid(e, t) {
      return t ? t.pattern ? t.owner ? dm(t.fileLocation) ? (this.error(k(10140, null, JSON.stringify(e, null, 4))), !1) : !0 : (this.error(k(10139, null, JSON.stringify(e, null, 4))), !1) : (this.error(k(10138, null, JSON.stringify(e, null, 4))), !1) : (this.error(k(10137, null, JSON.stringify(e, null, 4))), !1);
    }
    createProblemMatcher(e) {
      let t = null;
      const n = ns(e.owner) ? e.owner : zn(),
        i = ns(e.source) ? e.source : void 0;
      let r = ns(e.applyTo) ? ske.fromString(e.applyTo) : 0;
      r || (r = 0);
      let s, o, a;
      if (dm(e.fileLocation)) s = 1, o = "${workspaceFolder}";else if (ns(e.fileLocation)) a = Dsn.fromString(e.fileLocation), a && (s = a, a === 1 || a === 3 ? o = "${workspaceFolder}" : a === 4 && (o = {
        include: ["${workspaceFolder}"]
      }));else if (XRe(e.fileLocation)) {
        const u = e.fileLocation;
        u.length > 0 && (a = Dsn.fromString(u[0]), u.length === 1 && a === 2 ? s = a : u.length === 2 && (a === 1 || a === 3) && u[1] && (s = a, o = u[1]));
      } else Array.isArray(e.fileLocation) && Dsn.fromString(e.fileLocation[0]) === 4 && (s = 4, o = e.fileLocation[1] ?? {
        include: ["${workspaceFolder}"]
      });
      const c = e.pattern ? this.createProblemPattern(e.pattern) : void 0;
      let l = e.severity ? Ws.fromValue(e.severity) : void 0;
      if (l === Ws.Ignore && (this.info(k(10141, null, e.severity)), l = Ws.Error), ns(e.base)) {
        const u = e.base;
        if (u.length > 1 && u[0] === "$") {
          const h = dK.get(u.substring(1));
          h && (t = lu(h), e.owner !== void 0 && n !== void 0 && (t.owner = n), e.source !== void 0 && i !== void 0 && (t.source = i), e.fileLocation !== void 0 && s !== void 0 && (t.fileLocation = s, t.filePrefix = o), e.pattern !== void 0 && c !== void 0 && c !== null && (t.pattern = c), e.severity !== void 0 && l !== void 0 && (t.severity = l), e.applyTo !== void 0 && r !== void 0 && (t.applyTo = r));
        }
      } else s && c && (t = {
        owner: n,
        applyTo: r,
        fileLocation: s,
        pattern: c
      }, i && (t.source = i), o && (t.filePrefix = o), l && (t.severity = l));
      return Tje.isNamedProblemMatcher(e) && (t.name = e.name, t.label = ns(e.label) ? e.label : e.name), t;
    }
    createProblemPattern(e) {
      if (ns(e)) {
        const t = e;
        if (t.length > 1 && t[0] === "$") {
          const n = NFe.get(t.substring(1));
          return n || this.error(k(10142, null, t)), n;
        } else t.length === 0 ? this.error(k(10143, null)) : this.error(k(10144, null, t));
      } else if (e) {
        const t = new Z3m(this.problemReporter);
        return Array.isArray(e), t.parse(e);
      }
      return null;
    }
    addWatchingMatcher(e, t) {
      const n = this.createRegularExpression(e.watchedTaskBeginsRegExp),
        i = this.createRegularExpression(e.watchedTaskEndsRegExp);
      if (n && i) {
        t.watching = {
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
      const r = e.background || e.watching;
      if (wf(r)) return;
      const s = this.createWatchingPattern(r.beginsPattern),
        o = this.createWatchingPattern(r.endsPattern);
      if (s && o) {
        t.watching = {
          activeOnStart: kI(r.activeOnStart) ? r.activeOnStart : !1,
          beginsPattern: s,
          endsPattern: o
        };
        return;
      }
      (s || o) && this.error(k(10145, null));
    }
    createWatchingPattern(e) {
      if (wf(e)) return null;
      let t, n;
      return ns(e) ? t = this.createRegularExpression(e) : (t = this.createRegularExpression(e.regexp), R0(e.file) && (n = e.file)), t ? n ? {
        regexp: t,
        file: n
      } : {
        regexp: t,
        file: 1
      } : null;
    }
    createRegularExpression(e) {
      let t = null;
      if (!e) return t;
      try {
        t = new RegExp(e);
      } catch {
        this.error(k(10146, null, e));
      }
      return t;
    }
  },
  pAk = Iw.registerExtensionPoint({
    extensionPoint: "problemMatchers",
    deps: [J3m],
    jsonSchema: {
      description: k(10147, null),
      type: "array",
      items: zMt.NamedProblemMatcher
    }
  }),
  mAk = class {
    constructor() {
      this._onMatchersChanged = new be(), this.onMatcherChanged = this._onMatchersChanged.event, this.matchers = Object.create(null), this.fillDefaults(), this.readyPromise = new Promise((e, t) => {
        pAk.setHandler((n, i) => {
          try {
            i.removed.forEach(s => {
              const o = s.value;
              for (const a of o) this.matchers[a.name] && delete this.matchers[a.name];
            }), i.added.forEach(s => {
              const o = s.value,
                a = new hDa(new Q3m(s.collector));
              for (const c of o) {
                const l = a.parse(c);
                l && Y3m(l) && this.add(l);
              }
            }), (i.removed.length > 0 || i.added.length > 0) && this._onMatchersChanged.fire();
          } catch {}
          const r = this.get("tsc-watch");
          r && (r.tscWatch = !0), e(void 0);
        });
      });
    }
    onReady() {
      return NFe.onReady(), this.readyPromise;
    }
    add(e) {
      this.matchers[e.name] = e;
    }
    get(e) {
      return this.matchers[e];
    }
    keys() {
      return Object.keys(this.matchers);
    }
    fillDefaults() {
      this.add({
        name: "msCompile",
        label: k(10148, null),
        owner: "msCompile",
        source: "cpp",
        applyTo: 0,
        fileLocation: 2,
        pattern: NFe.get("msCompile")
      }), this.add({
        name: "lessCompile",
        label: k(10149, null),
        deprecated: !0,
        owner: "lessCompile",
        source: "less",
        applyTo: 0,
        fileLocation: 2,
        pattern: NFe.get("lessCompile"),
        severity: Ws.Error
      }), this.add({
        name: "gulp-tsc",
        label: k(10150, null),
        owner: "typescript",
        source: "ts",
        applyTo: 2,
        fileLocation: 1,
        filePrefix: "${workspaceFolder}",
        pattern: NFe.get("gulp-tsc")
      }), this.add({
        name: "jshint",
        label: k(10151, null),
        owner: "jshint",
        source: "jshint",
        applyTo: 0,
        fileLocation: 2,
        pattern: NFe.get("jshint")
      }), this.add({
        name: "jshint-stylish",
        label: k(10152, null),
        owner: "jshint",
        source: "jshint",
        applyTo: 0,
        fileLocation: 2,
        pattern: NFe.get("jshint-stylish")
      }), this.add({
        name: "eslint-compact",
        label: k(10153, null),
        owner: "eslint",
        source: "eslint",
        applyTo: 0,
        fileLocation: 2,
        filePrefix: "${workspaceFolder}",
        pattern: NFe.get("eslint-compact")
      }), this.add({
        name: "eslint-stylish",
        label: k(10154, null),
        owner: "eslint",
        source: "eslint",
        applyTo: 0,
        fileLocation: 2,
        pattern: NFe.get("eslint-stylish")
      }), this.add({
        name: "go",
        label: k(10155, null),
        owner: "go",
        source: "go",
        applyTo: 0,
        fileLocation: 1,
        filePrefix: "${workspaceFolder}",
        pattern: NFe.get("go")
      });
    }
  },
  dK = new mAk();
bp(), F3(), M1(), ms(), I(), ut(), Ui(), we(), tc(), ni(), OC(), Sn(), Ct(), Xn();
var pDa = "task.allowAutomaticTasks",
  mDa = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._taskService = e, this._configurationService = t, this._workspaceTrustManagementService = n, this._logService = i, this._hasRunTasks = !1, this._taskService.isReconnected ? this._tryRunTasks() : this._register(It.once(this._taskService.onDidReconnectToTasks)(async () => await this._tryRunTasks())), this._register(this._workspaceTrustManagementService.onDidChangeTrust(async () => await this._tryRunTasks()));
    }
    async _tryRunTasks() {
      if (!this._workspaceTrustManagementService.isWorkspaceTrusted() || this._hasRunTasks || this._configurationService.getValue(pDa) === "off") return;
      this._hasRunTasks = !0, this._logService.trace("RunAutomaticTasks: Trying to run tasks."), this._taskService.hasTaskSystemInfo || (this._logService.trace("RunAutomaticTasks: Awaiting task system info."), await It.toPromise(It.once(this._taskService.onDidChangeTaskSystemInfo)));
      let e = await this._taskService.getWorkspaceTasks(2);
      this._logService.trace(`RunAutomaticTasks: Found ${e.size} automatic tasks`);
      let t = this._findAutoTasks(this._taskService, e);
      if (this._logService.trace(`RunAutomaticTasks: taskNames=${JSON.stringify(t.taskNames)}`), t.taskNames.length === 0) {
        if (!(await Promise.race([new Promise(i => {
          It.toPromise(It.once(this._taskService.onDidChangeTaskConfig)).then(() => i(!0));
        }), new Promise(i => {
          const r = setTimeout(() => {
            clearTimeout(r), i(!1);
          }, 1e4);
        })]))) {
          this._logService.trace("RunAutomaticTasks: waited some extra time, but no update of tasks configuration");
          return;
        }
        e = await this._taskService.getWorkspaceTasks(2), t = this._findAutoTasks(this._taskService, e), this._logService.trace(`RunAutomaticTasks: updated taskNames=${JSON.stringify(t.taskNames)}`);
      }
      this._runWithPermission(this._taskService, this._configurationService, t.tasks, t.taskNames);
    }
    _runTasks(e, t) {
      t.forEach(n => {
        n instanceof Promise ? n.then(i => {
          i && e.run(i);
        }) : e.run(n);
      });
    }
    _getTaskSource(e) {
      switch (MS.toConfigurationTarget(e.kind)) {
        case 6:
          return Zr(e.config.workspaceFolder.uri, e.config.file);
        case 5:
          return e.config.workspace?.configuration ?? void 0;
      }
    }
    _findAutoTasks(e, t) {
      const n = new Array(),
        i = new Array(),
        r = new Map();
      return t && t.forEach(s => {
        if (s.set && s.set.tasks.forEach(o => {
          if (o.runOptions.runOn === dxt.folderOpen) {
            n.push(o), i.push(o._label);
            const a = this._getTaskSource(o._source);
            a && r.set(a.fsPath, a);
          }
        }), s.configurations) {
          for (const o of Object.values(s.configurations.byIdentifier)) if (o.runOptions.runOn === dxt.folderOpen) {
            n.push(new Promise(c => {
              e.getTask(s.workspaceFolder, o._id, !0).then(l => c(l));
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
    async _runWithPermission(e, t, n, i) {
      i.length !== 0 && t.getValue(pDa) !== "off" && this._runTasks(e, n);
    }
  };
mDa = re([C(0, dOe), C(1, qt), C(2, oE), C(3, Gn)], mDa);
var gDa = class S7a extends vt {
  constructor() {
    super({
      id: S7a.ID,
      title: S7a.LABEL,
      category: Mne
    });
  }
  async run(t) {
    const n = t.get(Vs),
      i = t.get(qt),
      r = {
        label: k(9862, null)
      },
      s = {
        label: k(9863, null)
      },
      o = await n.pick([r, s], {
        canPickMany: !1
      });
    o && i.updateValue(pDa, o === r ? "on" : "off", 2);
  }
};
gDa.ID = "workbench.action.tasks.manageAutomaticRunning", gDa.LABEL = k(9861, null);
var fDa = gDa;
ob(), Hr(), I(), ut(), bu(), I(), ut();
var gAk = {
    definitions: {
      showOutputType: {
        type: "string",
        enum: ["always", "silent", "never"]
      },
      options: {
        type: "object",
        description: k(10046, null),
        properties: {
          cwd: {
            type: "string",
            description: k(10047, null)
          },
          env: {
            type: "object",
            additionalProperties: {
              type: "string"
            },
            description: k(10048, null)
          }
        },
        additionalProperties: {
          type: ["string", "array", "object"]
        }
      },
      problemMatcherType: {
        oneOf: [{
          type: "string",
          errorMessage: k(10049, null)
        }, zMt.LegacyProblemMatcher, {
          type: "array",
          items: {
            anyOf: [{
              type: "string",
              errorMessage: k(10050, null)
            }, zMt.LegacyProblemMatcher]
          }
        }]
      },
      shellConfiguration: {
        type: "object",
        additionalProperties: !1,
        description: k(10051, null),
        properties: {
          executable: {
            type: "string",
            description: k(10052, null)
          },
          args: {
            type: "array",
            description: k(10053, null),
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
            description: k(10054, null)
          },
          args: {
            type: "array",
            description: k(10055, null),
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
            description: k(10056, null)
          },
          command: {
            type: "string",
            description: k(10057, null)
          },
          args: {
            type: "array",
            description: k(10058, null),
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
              description: k(10059, null)
            }, {
              properties: {
                problemMatcher: {
                  $ref: "#/definitions/problemMatcherType",
                  description: k(10060, null)
                }
              }
            }]
          },
          osx: {
            anyOf: [{
              $ref: "#/definitions/commandConfiguration",
              description: k(10061, null)
            }, {
              properties: {
                problemMatcher: {
                  $ref: "#/definitions/problemMatcherType",
                  description: k(10062, null)
                }
              }
            }]
          },
          linux: {
            anyOf: [{
              $ref: "#/definitions/commandConfiguration",
              description: k(10063, null)
            }, {
              properties: {
                problemMatcher: {
                  $ref: "#/definitions/problemMatcherType",
                  description: k(10064, null)
                }
              }
            }]
          },
          suppressTaskName: {
            type: "boolean",
            description: k(10065, null),
            default: !0
          },
          showOutput: {
            $ref: "#/definitions/showOutputType",
            description: k(10066, null)
          },
          echoCommand: {
            type: "boolean",
            description: k(10067, null),
            default: !0
          },
          isWatching: {
            type: "boolean",
            deprecationMessage: k(10068, null),
            description: k(10069, null),
            default: !0
          },
          isBackground: {
            type: "boolean",
            description: k(10070, null),
            default: !0
          },
          promptOnClose: {
            type: "boolean",
            description: k(10071, null),
            default: !1
          },
          isBuildCommand: {
            type: "boolean",
            description: k(10072, null),
            default: !0
          },
          isTestCommand: {
            type: "boolean",
            description: k(10073, null),
            default: !0
          },
          problemMatcher: {
            $ref: "#/definitions/problemMatcherType",
            description: k(10074, null)
          }
        }
      },
      taskRunnerConfiguration: {
        type: "object",
        required: [],
        properties: {
          command: {
            type: "string",
            description: k(10075, null)
          },
          args: {
            type: "array",
            description: k(10076, null),
            items: {
              type: "string"
            }
          },
          options: {
            $ref: "#/definitions/options"
          },
          showOutput: {
            $ref: "#/definitions/showOutputType",
            description: k(10077, null)
          },
          isWatching: {
            type: "boolean",
            deprecationMessage: k(10078, null),
            description: k(10079, null),
            default: !0
          },
          isBackground: {
            type: "boolean",
            description: k(10080, null),
            default: !0
          },
          promptOnClose: {
            type: "boolean",
            description: k(10081, null),
            default: !1
          },
          echoCommand: {
            type: "boolean",
            description: k(10082, null),
            default: !0
          },
          suppressTaskName: {
            type: "boolean",
            description: k(10083, null),
            default: !0
          },
          taskSelector: {
            type: "string",
            description: k(10084, null)
          },
          problemMatcher: {
            $ref: "#/definitions/problemMatcherType",
            description: k(10085, null)
          },
          tasks: {
            type: "array",
            description: k(10086, null),
            items: {
              type: "object",
              $ref: "#/definitions/taskDescription"
            }
          }
        }
      }
    }
  },
  eBm = gAk,
  pAr = {
    oneOf: [{
      allOf: [{
        type: "object",
        required: ["version"],
        properties: {
          version: {
            type: "string",
            enum: ["0.1.0"],
            deprecationMessage: k(9956, null),
            description: k(9957, null)
          },
          _runner: {
            deprecationMessage: k(9958, null)
          },
          runner: {
            type: "string",
            enum: ["process", "terminal"],
            default: "process",
            description: k(9959, null)
          },
          windows: {
            $ref: "#/definitions/taskRunnerConfiguration",
            description: k(9960, null)
          },
          osx: {
            $ref: "#/definitions/taskRunnerConfiguration",
            description: k(9961, null)
          },
          linux: {
            $ref: "#/definitions/taskRunnerConfiguration",
            description: k(9962, null)
          }
        }
      }, {
        $ref: "#/definitions/taskRunnerConfiguration"
      }]
    }]
  },
  vDa = {
    type: "boolean",
    default: !0,
    description: k(9963, null)
  };
pAr.definitions = lu(eBm.definitions);
var Eje = pAr.definitions;
Eje.commandConfiguration.properties.isShellCommand = lu(vDa), Eje.taskDescription.properties.isShellCommand = lu(vDa), Eje.taskRunnerConfiguration.properties.isShellCommand = lu(vDa), Object.getOwnPropertyNames(Eje).forEach(e => {
  const t = e + "1";
  Eje[t] = Eje[e], delete Eje[e];
});
function _Da(e) {
  Array.isArray(e) ? e.forEach(_Da) : typeof e == "object" && (e.$ref && (e.$ref = e.$ref + "1"), Object.getOwnPropertyNames(e).forEach(t => {
    const n = e[t];
    (Array.isArray(n) || typeof n == "object") && _Da(n);
  }));
}
_Da(pAr), dK.onReady().then(() => {
  try {
    const e = dK.keys().map(t => "$" + t);
    Eje.problemMatcherType1.oneOf[0].enum = e, Eje.problemMatcherType1.oneOf[2].items.anyOf[1].enum = e;
  } catch {
    console.log("Installing problem matcher ids failed");
  }
});
var tBm = pAr;
I(), ut(), bu(), Si();
function fAk(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function mAr(e) {
  if (Array.isArray(e)) {
    for (const n of e) mAr(n);
    return;
  }
  if (!fAk(e)) return;
  const t = e.$ref;
  typeof t == "string" && t.length > 0 && (e.$ref = t + "2");
  for (const n of Object.values(e)) mAr(n);
}
var bDa = {
    anyOf: [{
      type: "boolean",
      default: !0,
      description: k(9964, null)
    }, {
      $ref: "#/definitions/shellConfiguration"
    }],
    deprecationMessage: k(9965, null)
  },
  nBm = {
    type: "boolean",
    description: k(9966, null),
    default: !0
  },
  iBm = {
    type: "object",
    additionalProperties: !0,
    properties: {
      type: {
        type: "string",
        description: k(9967, null)
      }
    }
  },
  rBm = {
    anyOf: [{
      type: "string",
      description: k(9968, null)
    }, iBm, {
      type: "array",
      description: k(9969, null),
      items: {
        anyOf: [{
          type: "string"
        }, iBm]
      }
    }],
    description: k(9970, null)
  },
  sBm = {
    type: "string",
    enum: ["parallel", "sequence"],
    enumDescriptions: [k(9971, null), k(9972, null)],
    default: "parallel",
    description: k(9973, null)
  },
  oBm = {
    type: "string",
    description: k(9974, null)
  },
  aBm = {
    type: "object",
    description: k(9975, null),
    properties: {
      id: {
        description: k(9976, null),
        type: ["string", "null"],
        enum: Array.from(XSi(), e => e.id),
        markdownEnumDescriptions: Array.from(XSi(), e => `$(${e.id})`)
      },
      color: {
        description: k(9977, null),
        type: ["string", "null"],
        enum: ["terminal.ansiBlack", "terminal.ansiRed", "terminal.ansiGreen", "terminal.ansiYellow", "terminal.ansiBlue", "terminal.ansiMagenta", "terminal.ansiCyan", "terminal.ansiWhite"]
      }
    }
  },
  gAr = {
    type: "object",
    default: {
      echo: !0,
      reveal: "always",
      focus: !1,
      panel: "shared",
      showReuseMessage: !0,
      clear: !1
    },
    description: k(9978, null),
    additionalProperties: !1,
    properties: {
      echo: {
        type: "boolean",
        default: !0,
        description: k(9979, null)
      },
      focus: {
        type: "boolean",
        default: !1,
        description: k(9980, null)
      },
      revealProblems: {
        type: "string",
        enum: ["always", "onProblem", "never"],
        enumDescriptions: [k(9981, null), k(9982, null), k(9983, null)],
        default: "never",
        description: k(9984, null)
      },
      reveal: {
        type: "string",
        enum: ["always", "silent", "never"],
        enumDescriptions: [k(9985, null), k(9986, null), k(9987, null)],
        default: "always",
        description: k(9988, null)
      },
      panel: {
        type: "string",
        enum: ["shared", "dedicated", "new"],
        default: "shared",
        description: k(9989, null)
      },
      showReuseMessage: {
        type: "boolean",
        default: !0,
        description: k(9990, null)
      },
      clear: {
        type: "boolean",
        default: !1,
        description: k(9991, null)
      },
      group: {
        type: "string",
        description: k(9992, null)
      },
      close: {
        type: "boolean",
        description: k(9993, null)
      }
    }
  },
  cBm = lu(gAr);
cBm.deprecationMessage = k(9994, null);
var lBm = {
    type: "string",
    enum: ["build", "test", "none"],
    enumDescriptions: [k(9995, null), k(9996, null), k(9997, null)],
    description: k(9998, null)
  },
  yDa = {
    oneOf: [lBm, {
      type: "object",
      properties: {
        kind: lBm,
        isDefault: {
          type: ["boolean", "string"],
          default: !1,
          description: k(9999, null)
        }
      }
    }],
    defaultSnippets: [{
      body: {
        kind: "build",
        isDefault: !0
      },
      description: k(1e4, null)
    }, {
      body: {
        kind: "test",
        isDefault: !0
      },
      description: k(10001, null)
    }],
    description: k(10002, null)
  },
  uBm = {
    type: "string",
    enum: ["shell"],
    default: "process",
    description: k(10003, null)
  },
  vAk = {
    oneOf: [{
      oneOf: [{
        type: "string"
      }, {
        type: "array",
        items: {
          type: "string"
        },
        description: k(10004, null)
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
            description: k(10005, null)
          }],
          description: k(10006, null)
        },
        quoting: {
          type: "string",
          enum: ["escape", "strong", "weak"],
          enumDescriptions: [k(10007, null), k(10008, null), k(10009, null)],
          default: "strong",
          description: k(10010, null)
        }
      }
    }],
    description: k(10011, null)
  },
  dBm = {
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
            description: k(10012, null)
          },
          quoting: {
            type: "string",
            enum: ["escape", "strong", "weak"],
            enumDescriptions: [k(10013, null), k(10014, null), k(10015, null)],
            default: "strong",
            description: k(10016, null)
          }
        }
      }]
    },
    description: k(10017, null)
  },
  _Ak = {
    type: "string",
    description: k(10018, null)
  },
  hBm = {
    type: "string",
    enum: ["2.0.0"],
    description: k(10019, null)
  },
  pBm = {
    type: "string",
    description: k(10020, null),
    deprecationMessage: k(10021, null)
  },
  mBm = {
    type: "object",
    additionalProperties: !1,
    properties: {
      reevaluateOnRerun: {
        type: "boolean",
        description: k(10022, null),
        default: !0
      },
      runOn: {
        type: "string",
        enum: ["default", "folderOpen"],
        description: k(10023, null),
        default: "default"
      },
      instanceLimit: {
        type: "number",
        description: k(10024, null),
        default: 1
      }
    },
    description: k(10025, null)
  },
  SDa = eBm.definitions,
  gBm = lu(SDa.options),
  bAk = gBm.properties;
bAk.shell = lu(SDa.shellConfiguration);
var fBm = {
    type: "object",
    additionalProperties: !1,
    properties: {
      label: {
        type: "string",
        description: k(10026, null)
      },
      taskName: {
        type: "string",
        description: k(10027, null),
        deprecationMessage: k(10028, null)
      },
      identifier: lu(pBm),
      group: lu(yDa),
      isBackground: {
        type: "boolean",
        description: k(10029, null),
        default: !0
      },
      promptOnClose: {
        type: "boolean",
        description: k(10030, null),
        default: !1
      },
      presentation: lu(gAr),
      icon: lu(aBm),
      hide: lu(nBm),
      options: gBm,
      problemMatcher: {
        $ref: "#/definitions/problemMatcherType",
        description: k(10031, null)
      },
      runOptions: lu(mBm),
      dependsOn: lu(rBm),
      dependsOrder: lu(sBm),
      detail: lu(oBm)
    }
  },
  Psn = [];
CIe.onReady().then(() => {
  vBm();
});
function vBm() {
  for (const e of CIe.all()) {
    if (Psn.find(i => i.properties?.type?.enum?.find ? i.properties?.type.enum.find(r => r === e.taskType) : void 0)) continue;
    const t = lu(fBm),
      n = t.properties;
    if (n.type = {
      type: "string",
      description: k(10032, null),
      enum: [e.taskType]
    }, e.required ? t.required = e.required.slice() : t.required = [], t.required.push("type"), e.properties) for (const i of Object.keys(e.properties)) {
      const r = e.properties[i];
      n[i] = lu(r);
    }
    mAr(t), Psn.push(t);
  }
}
var qQn = lu(fBm);
qQn.properties.customize = {
  type: "string",
  deprecationMessage: k(10033, null)
}, qQn.required || (qQn.required = []), qQn.required.push("customize"), Psn.push(qQn);
var zQ = lu(SDa),
  fAr = zQ.taskDescription;
fAr.required = ["label"];
var w7 = fAr.properties;
w7.label = lu(_Ak), w7.command = lu(vAk), w7.args = lu(dBm), w7.isShellCommand = lu(bDa), w7.dependsOn = rBm, w7.hide = lu(nBm), w7.dependsOrder = sBm, w7.identifier = lu(pBm), w7.type = lu(uBm), w7.presentation = lu(gAr), w7.terminal = cBm, w7.icon = lu(aBm), w7.group = lu(yDa), w7.runOptions = lu(mBm), w7.detail = oBm, w7.taskName.deprecationMessage = k(10034, null);
var vAr = lu(fAr);
fAr.default = {
  label: "My Task",
  type: "shell",
  command: "echo Hello",
  problemMatcher: []
}, zQ.showOutputType.deprecationMessage = k(10035, null), w7.echoCommand.deprecationMessage = k(10036, null), w7.suppressTaskName.deprecationMessage = k(10037, null), w7.isBuildCommand.deprecationMessage = k(10038, null), w7.isTestCommand.deprecationMessage = k(10039, null), vAr.properties.type = {
  type: "string",
  enum: ["process"],
  default: "process",
  description: k(10040, null)
}, vAr.required.push("command"), vAr.required.push("type"), Psn.push(vAr), Psn.push({
  $ref: "#/definitions/taskDescription"
});
var Ije = zQ.taskRunnerConfiguration.properties,
  yAk = Ije.tasks;
yAk.items = {
  oneOf: Psn
}, Ije.inputs = J2m.definitions.inputs, zQ.commandConfiguration.properties.isShellCommand = lu(bDa), zQ.commandConfiguration.properties.args = lu(dBm), zQ.options.properties.shell = {
  $ref: "#/definitions/shellConfiguration"
}, Ije.isShellCommand = lu(bDa), Ije.type = lu(uBm), Ije.group = lu(yDa), Ije.presentation = lu(gAr), Ije.suppressTaskName.deprecationMessage = k(10041, null), Ije.taskSelector.deprecationMessage = k(10042, null);
var kDa = lu(zQ.taskRunnerConfiguration);
delete kDa.properties.tasks, kDa.additionalProperties = !1, zQ.osSpecificTaskRunnerConfiguration = kDa, Ije.version = lu(hBm);
var wDa = {
  oneOf: [{
    allOf: [{
      type: "object",
      required: ["version"],
      properties: {
        version: lu(hBm),
        windows: {
          $ref: "#/definitions/osSpecificTaskRunnerConfiguration",
          description: k(10043, null)
        },
        osx: {
          $ref: "#/definitions/osSpecificTaskRunnerConfiguration",
          description: k(10044, null)
        },
        linux: {
          $ref: "#/definitions/osSpecificTaskRunnerConfiguration",
          description: k(10045, null)
        }
      }
    }, {
      $ref: "#/definitions/taskRunnerConfiguration"
    }]
  }]
};
wDa.definitions = zQ;
function _Bm(e, t) {
  const n = e[t].properties;
  n ? Object.keys(n).forEach(i => {
    _Bm(n, i);
  }) : X2m(e[t]);
}
Object.getOwnPropertyNames(zQ).forEach(e => {
  const t = e + "2";
  zQ[t] = zQ[e], delete zQ[e], _Bm(zQ, t);
}), mAr(wDa);
function bBm() {
  try {
    const e = dK.keys().map(t => "$" + t);
    zQ.problemMatcherType2.oneOf[0].enum = e, zQ.problemMatcherType2.oneOf[2].items.anyOf[0].enum = e;
  } catch {
    console.log("Installing problem matcher ids failed");
  }
}
dK.onReady().then(() => {
  bBm();
});
var yBm = wDa;
I(), zo(), Ct(), ZD(), YE(), we(), lc(), bu(), qn(), gdr(), Ui(), Zp(), Ir(), Qt(), eo(), ut(), wi(), Sn(), Wi(), W_(), bp(), pr(), Vn(), ap(), mc(), jc(), tr(), lo(), Gl(), di(), tj(), $i(), OA(), Dg(), rg(), fT(), I();