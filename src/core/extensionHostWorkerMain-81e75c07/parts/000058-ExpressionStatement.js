Registry.add(PRExtensions.ExtensionsRegistry, new ExtensionsRegistryImpl());
var ExtensionsRegistry = Registry.as(PRExtensions.ExtensionsRegistry);
schemaRegistry.registerSchema(schemaId, schema), schemaRegistry.registerSchema(productSchemaId, {
  properties: {
    extensionEnabledApiProposals: {
      description: localize(12786, null),
      type: "object",
      properties: {},
      additionalProperties: {
        anyOf: [{
          type: "array",
          uniqueItems: !0,
          items: {
            type: "string",
            enum: Object.keys(allApiProposals),
            markdownEnumDescriptions: Object.values(allApiProposals).map(e => e.proposal)
          }
        }]
      }
    }
  }
});
var taskDefinitionSchema = {
    type: "object",
    additionalProperties: !1,
    properties: {
      type: {
        type: "string",
        description: localize(10172, null)
      },
      required: {
        type: "array",
        items: {
          type: "string"
        }
      },
      properties: {
        type: "object",
        description: localize(10173, null),
        additionalProperties: {
          $ref: "http://json-schema.org/draft-07/schema#"
        }
      },
      when: {
        type: "string",
        markdownDescription: localize(10174, null),
        default: ""
      }
    }
  },
  Configuration2;
(e => {
  function a(n, t, s) {
    if (!n) return;
    const r = isString(n.type) ? n.type : void 0;
    if (!r || r.length === 0) {
      s.error(localize(10175, null));
      return;
    }
    const o = [];
    if (Array.isArray(n.required)) for (const i of n.required) isString(i) && o.push(i);
    return {
      extensionId: t.value,
      taskType: r,
      required: o,
      properties: n.properties ? deepClone(n.properties) : {},
      when: n.when ? ContextKeyExpr.deserialize(n.when) : void 0
    };
  }
  e.from = a;
})(Configuration2 || (Configuration2 = {}));
var taskDefinitionsExtPoint = ExtensionsRegistry.registerExtensionPoint({
    extensionPoint: "taskDefinitions",
    activationEventsGenerator: (e, a) => {
      for (const n of e) n.type && a.push(`onTaskType:${n.type}`);
    },
    jsonSchema: {
      description: localize(10176, null),
      type: "array",
      items: taskDefinitionSchema
    }
  }),
  TaskDefinitionRegistryImpl = class {
    constructor() {
      this._onDefinitionsChanged = new Emitter(), this.onDefinitionsChanged = this._onDefinitionsChanged.event, this.taskTypes = Object.create(null), this.readyPromise = new Promise((e, a) => {
        taskDefinitionsExtPoint.setHandler((n, t) => {
          this._schema = void 0;
          try {
            for (const s of t.removed) {
              const r = s.value;
              for (const o of r) this.taskTypes && o.type && this.taskTypes[o.type] && delete this.taskTypes[o.type];
            }
            for (const s of t.added) {
              const r = s.value;
              for (const o of r) {
                const i = Configuration2.from(o, s.description.identifier, s.collector);
                i && (this.taskTypes[i.taskType] = i);
              }
            }
            (t.removed.length > 0 || t.added.length > 0) && this._onDefinitionsChanged.fire();
          } catch {}
          e(void 0);
        });
      });
    }
    onReady() {
      return this.readyPromise;
    }
    get(e) {
      return this.taskTypes[e];
    }
    all() {
      return Object.keys(this.taskTypes).map(e => this.taskTypes[e]);
    }
    getJsonSchema() {
      if (this._schema === void 0) {
        const e = [];
        for (const a of this.all()) {
          const n = {
            type: "object",
            additionalProperties: !1
          };
          a.required.length > 0 && (n.required = a.required.slice(0)), a.properties !== void 0 ? n.properties = deepClone(a.properties) : n.properties = Object.create(null), n.properties.type = {
            type: "string",
            enum: [a.taskType]
          }, e.push(n);
        }
        this._schema = {
          oneOf: e
        };
      }
      return this._schema;
    }
  },
  TaskDefinitionRegistry = new TaskDefinitionRegistryImpl(),
  Extensions4 = {
    IconContribution: "base.contributions.icons"
  },
  IconContribution;
(e => {
  function a(n, t) {
    let s = n.defaults;
    for (; ThemeIcon.isThemeIcon(s);) {
      const r = iconRegistry.getIcon(s.id);
      if (!r) return;
      s = r.defaults;
    }
    return s;
  }
  e.getDefinition = a;
})(IconContribution || (IconContribution = {}));
var IconFontDefinition;
(e => {
  function a(t) {
    return {
      weight: t.weight,
      style: t.style,
      src: t.src.map(s => ({
        format: s.format,
        location: s.location.toString()
      }))
    };
  }
  e.toJSONObject = a;
  function n(t) {
    const s = r => isString(r) ? r : void 0;
    if (t && Array.isArray(t.src) && t.src.every(r => isString(r.format) && isString(r.location))) return {
      weight: s(t.weight),
      style: s(t.style),
      src: t.src.map(r => ({
        format: r.format,
        location: URI.parse(r.location)
      }))
    };
  }
  e.fromJSONObject = n;
})(IconFontDefinition || (IconFontDefinition = {}));
var fontIdRegex = /^([\w_-]+)$/,
  fontIdErrorMessage = localize(2541, null),
  IconRegistry = class extends Disposable {
    constructor() {
      super(), this._onDidChange = this._register(new Emitter()), this.onDidChange = this._onDidChange.event, this.iconSchema = {
        definitions: {
          icons: {
            type: "object",
            properties: {
              fontId: {
                type: "string",
                description: localize(2542, null),
                pattern: fontIdRegex.source,
                patternErrorMessage: fontIdErrorMessage
              },
              fontCharacter: {
                type: "string",
                description: localize(2543, null)
              }
            },
            additionalProperties: !1,
            defaultSnippets: [{
              body: {
                fontCharacter: "\\\\e030"
              }
            }]
          }
        },
        type: "object",
        properties: {}
      }, this.iconReferenceSchema = {
        type: "string",
        pattern: `^${ThemeIcon.iconNameExpression}$`,
        enum: [],
        enumDescriptions: []
      }, this.iconsById = {}, this.iconFontsById = {};
    }
    registerIcon(e, a, n, t) {
      const s = this.iconsById[e];
      if (s) {
        if (n && !s.description) {
          s.description = n, this.iconSchema.properties[e].markdownDescription = `${n} $(${e})`;
          const i = this.iconReferenceSchema.enum.indexOf(e);
          i !== -1 && (this.iconReferenceSchema.enumDescriptions[i] = n), this._onDidChange.fire();
        }
        return s;
      }
      const r = {
        id: e,
        description: n,
        defaults: a,
        deprecationMessage: t
      };
      this.iconsById[e] = r;
      const o = {
        $ref: "#/definitions/icons"
      };
      return t && (o.deprecationMessage = t), n && (o.markdownDescription = `${n}: $(${e})`), this.iconSchema.properties[e] = o, this.iconReferenceSchema.enum.push(e), this.iconReferenceSchema.enumDescriptions.push(n || ""), this._onDidChange.fire(), {
        id: e
      };
    }
    deregisterIcon(e) {
      delete this.iconsById[e], delete this.iconSchema.properties[e];
      const a = this.iconReferenceSchema.enum.indexOf(e);
      a !== -1 && (this.iconReferenceSchema.enum.splice(a, 1), this.iconReferenceSchema.enumDescriptions.splice(a, 1)), this._onDidChange.fire();
    }
    getIcons() {
      return Object.keys(this.iconsById).map(e => this.iconsById[e]);
    }
    getIcon(e) {
      return this.iconsById[e];
    }
    getIconSchema() {
      return this.iconSchema;
    }
    getIconReferenceSchema() {
      return this.iconReferenceSchema;
    }
    registerIconFont(e, a) {
      const n = this.iconFontsById[e];
      return n || (this.iconFontsById[e] = a, this._onDidChange.fire(), a);
    }
    deregisterIconFont(e) {
      delete this.iconFontsById[e];
    }
    getIconFont(e) {
      return this.iconFontsById[e];
    }
    toString() {
      const e = (s, r) => s.id.localeCompare(r.id),
        a = s => {
          for (; ThemeIcon.isThemeIcon(s.defaults);) s = this.iconsById[s.defaults.id];
          return `codicon codicon-${s ? s.id : ""}`;
        },
        n = [];
      n.push("| preview     | identifier                        | default codicon ID                | description"), n.push("| ----------- | --------------------------------- | --------------------------------- | --------------------------------- |");
      const t = Object.keys(this.iconsById).map(s => this.iconsById[s]);
      for (const s of t.filter(r => !!r.description).sort(e)) n.push(`|<i class="${a(s)}"></i>|${s.id}|${ThemeIcon.isThemeIcon(s.defaults) ? s.defaults.id : s.id}|${s.description || ""}|`);
      n.push("| preview     | identifier                        "), n.push("| ----------- | --------------------------------- |");
      for (const s of t.filter(r => !ThemeIcon.isThemeIcon(r.defaults)).sort(e)) n.push(`|<i class="${a(s)}"></i>|${s.id}|`);
      return n.join(`
`);
    }
  },
  iconRegistry = new IconRegistry();
Registry.add(Extensions4.IconContribution, iconRegistry);
function registerIcon(e, a, n, t) {
  return iconRegistry.registerIcon(e, a, n, t);
}
function initialize() {
  const e = getCodiconFontCharacters();
  for (const a in e) {
    const n = "\\" + e[a].toString(16);
    iconRegistry.registerIcon(a, {
      fontCharacter: n
    });
  }
}
initialize();
var iconsSchemaId = "vscode://schemas/icons",
  schemaRegistry2 = Registry.as(Extensions.JSONContribution);
schemaRegistry2.registerSchema(iconsSchemaId, iconRegistry.getIconSchema());
var delayer = new RunOnceScheduler(() => schemaRegistry2.notifySchemaChanged(iconsSchemaId), 200);
iconRegistry.onDidChange(() => {
  delayer.isScheduled() || delayer.schedule();
});
var widgetClose = registerIcon("widget-close", Codicon.close, localize(2544, null)),
  gotoPreviousLocation = registerIcon("goto-previous-location", Codicon.arrowUp, localize(2545, null)),
  gotoNextLocation = registerIcon("goto-next-location", Codicon.arrowDown, localize(2546, null)),
  syncing = ThemeIcon.modify(Codicon.sync, "spin"),
  spinningLoading = ThemeIcon.modify(Codicon.loading, "spin"),
  USER_TASKS_GROUP_KEY = "settings",
  TASK_RUNNING_STATE = new RawContextKey("taskRunning", !1, localize(10177, null)),
  TASK_TERMINAL_ACTIVE = new RawContextKey("taskTerminalActive", !1, localize(10178, null)),
  TASKS_CATEGORY = localize2(10181, "Tasks"),
  ShellQuoting2 = (e => (e[e.Escape = 1] = "Escape", e[e.Strong = 2] = "Strong", e[e.Weak = 3] = "Weak", e))(ShellQuoting2 || {});
(e => {
  function a(n) {
    if (!n) return 2;
    switch (n.toLowerCase()) {
      case "escape":
        return 1;
      case "strong":
        return 2;
      case "weak":
        return 3;
      default:
        return 2;
    }
  }
  e.from = a;
})(ShellQuoting2 || (ShellQuoting2 = {}));
var CommandOptions;
(e => {
  e.defaults = {
    cwd: "${workspaceFolder}"
  };
})(CommandOptions || (CommandOptions = {}));
var RevealKind = (e => (e[e.Always = 1] = "Always", e[e.Silent = 2] = "Silent", e[e.Never = 3] = "Never", e))(RevealKind || {});
(e => {
  function a(n) {
    switch (n.toLowerCase()) {
      case "always":
        return 1;
      case "silent":
        return 2;
      case "never":
        return 3;
      default:
        return 1;
    }
  }
  e.fromString = a;
})(RevealKind || (RevealKind = {}));
var RevealProblemKind = (e => (e[e.Never = 1] = "Never", e[e.OnProblem = 2] = "OnProblem", e[e.Always = 3] = "Always", e))(RevealProblemKind || {});
(e => {
  function a(n) {
    switch (n.toLowerCase()) {
      case "always":
        return 3;
      case "never":
        return 1;
      case "onproblem":
        return 2;
      default:
        return 2;
    }
  }
  e.fromString = a;
})(RevealProblemKind || (RevealProblemKind = {}));
var PanelKind = (e => (e[e.Shared = 1] = "Shared", e[e.Dedicated = 2] = "Dedicated", e[e.New = 3] = "New", e))(PanelKind || {});
(e => {
  function a(n) {
    switch (n.toLowerCase()) {
      case "shared":
        return 1;
      case "dedicated":
        return 2;
      case "new":
        return 3;
      default:
        return 1;
    }
  }
  e.fromString = a;
})(PanelKind || (PanelKind = {}));
var PresentationOptions;
(e => {
  e.defaults = {
    echo: !0,
    reveal: 1,
    revealProblems: 1,
    focus: !1,
    panel: 1,
    showReuseMessage: !0,
    clear: !1
  };
})(PresentationOptions || (PresentationOptions = {}));
var RuntimeType = (e => (e[e.Shell = 1] = "Shell", e[e.Process = 2] = "Process", e[e.CustomExecution = 3] = "CustomExecution", e))(RuntimeType || {});
(e => {
  function a(t) {
    switch (t.toLowerCase()) {
      case "shell":
        return 1;
      case "process":
        return 2;
      case "customExecution":
        return 3;
      default:
        return 2;
    }
  }
  e.fromString = a;
  function n(t) {
    switch (t) {
      case 1:
        return "shell";
      case 2:
        return "process";
      case 3:
        return "customExecution";
      default:
        return "process";
    }
  }
  e.toString = n;
})(RuntimeType || (RuntimeType = {}));
var CommandString;
(e => {
  function a(n) {
    return isString(n) ? n : n.value;
  }
  e.value = a;
})(CommandString || (CommandString = {}));
var TaskGroup2;
(e => {
  e.Clean = {
    _id: "clean",
    isDefault: !1
  }, e.Build = {
    _id: "build",
    isDefault: !1
  }, e.Rebuild = {
    _id: "rebuild",
    isDefault: !1
  }, e.Test = {
    _id: "test",
    isDefault: !1
  };
  function a(t) {
    return t === e.Clean._id || t === e.Build._id || t === e.Rebuild._id || t === e.Test._id;
  }
  e.is = a;
  function n(t) {
    if (t !== void 0) return isString(t) ? a(t) ? {
      _id: t,
      isDefault: !1
    } : void 0 : t;
  }
  e.from = n;
})(TaskGroup2 || (TaskGroup2 = {}));
var TaskSourceKind;
(e => {
  e.Workspace = "workspace", e.Extension = "extension", e.InMemory = "inMemory", e.WorkspaceFile = "workspaceFile", e.User = "user";
  function a(n) {
    switch (n) {
      case e.User:
        return 2;
      case e.WorkspaceFile:
        return 5;
      default:
        return 6;
    }
  }
  e.toConfigurationTarget = a;
})(TaskSourceKind || (TaskSourceKind = {}));
var RunOptions;
(e => {
  e.defaults = {
    reevaluateOnRerun: !0,
    runOn: 1,
    instanceLimit: 1
  };
})(RunOptions || (RunOptions = {}));
var ExecutionEngine = (e => (e[e.Process = 1] = "Process", e[e.Terminal = 2] = "Terminal", e))(ExecutionEngine || {});
(e => {
  e._default = 2;
})(ExecutionEngine || (ExecutionEngine = {}));
var TaskEvent;
(e => {
  function a(l) {
    return {
      taskId: l._id,
      taskName: l.configurationProperties.name,
      runType: l.configurationProperties.isBackground ? "background" : "singleRun",
      group: l.configurationProperties.group,
      __task: l
    };
  }
  function n(l, m, d) {
    return {
      ...a(l),
      kind: "start",
      terminalId: m,
      resolvedVariables: d
    };
  }
  e.start = n;
  function t(l, m, d) {
    return {
      ...a(l),
      kind: "processStarted",
      terminalId: m,
      processId: d
    };
  }
  e.processStarted = t;
  function s(l, m, d) {
    return {
      ...a(l),
      kind: "processEnded",
      terminalId: m,
      exitCode: d
    };
  }
  e.processEnded = s;
  function r(l, m, d) {
    return {
      ...a(l),
      kind: "terminated",
      exitReason: d,
      terminalId: m
    };
  }
  e.terminated = r;
  function o(l, m, d) {
    return {
      ...a(m),
      kind: l,
      terminalId: d
    };
  }
  e.general = o;
  function i() {
    return {
      kind: "changed"
    };
  }
  e.changed = i;
})(TaskEvent || (TaskEvent = {}));
var KeyedTaskIdentifier;
(e => {
  function a(t) {
    const s = Object.keys(t).sort();
    let r = "";
    for (const o of s) {
      let i = t[o];
      i instanceof Object ? i = a(i) : typeof i == "string" && (i = i.replace(/,/g, ",,")), r += o + "," + i + ",";
    }
    return r;
  }
  function n(t) {
    const r = {
      _key: a(t),
      type: t.taskType
    };
    return Object.assign(r, t), r;
  }
  e.create = n;
})(KeyedTaskIdentifier || (KeyedTaskIdentifier = {}));
var TaskDefinition;
(e => {
  function a(n, t) {
    const s = TaskDefinitionRegistry.get(n.type);
    if (s === void 0) {
      const l = deepClone(n);
      return delete l._key, KeyedTaskIdentifier.create(l);
    }
    const r = Object.create(null);
    r.type = s.taskType;
    const o = new Set();
    s.required.forEach(l => o.add(l));
    const i = s.properties;
    for (const l of Object.keys(i)) {
      const m = n[l];
      if (m != null) r[l] = m;else if (o.has(l)) {
        const d = i[l];
        if (d.default !== void 0) r[l] = deepClone(d.default);else switch (d.type) {
          case "boolean":
            r[l] = !1;
            break;
          case "number":
          case "integer":
            r[l] = 0;
            break;
          case "string":
            r[l] = "";
            break;
          default:
            t.error(localize(10179, null, JSON.stringify(n, void 0, 0), l));
            return;
        }
      }
    }
    return KeyedTaskIdentifier.create(r);
  }
  e.createTaskIdentifier = a;
})(TaskDefinition || (TaskDefinition = {}));
var rerunTaskIcon = registerIcon("rerun-task", Codicon.refresh, localize(10180, null)),
  TaskDefinitionDTO;
(e => {
  function a(t) {
    if (t != null) return t;
  }
  e.from = a;
  function n(t) {
    if (t != null) return t;
  }
  e.to = n;
})(TaskDefinitionDTO || (TaskDefinitionDTO = {}));
var TaskPresentationOptionsDTO;
(e => {
  function a(t) {
    if (t != null) return t;
  }
  e.from = a;
  function n(t) {
    if (t != null) return t;
  }
  e.to = n;
})(TaskPresentationOptionsDTO || (TaskPresentationOptionsDTO = {}));
var ProcessExecutionOptionsDTO;
(e => {
  function a(t) {
    if (t != null) return t;
  }
  e.from = a;
  function n(t) {
    if (t != null) return t;
  }
  e.to = n;
})(ProcessExecutionOptionsDTO || (ProcessExecutionOptionsDTO = {}));
var ProcessExecutionDTO;
(e => {
  function a(s) {
    if (s) {
      const r = s;
      return r && !!r.process;
    } else return !1;
  }
  e.is = a;
  function n(s) {
    if (s == null) return;
    const r = {
      process: s.process,
      args: s.args
    };
    return s.options && (r.options = ProcessExecutionOptionsDTO.from(s.options)), r;
  }
  e.from = n;
  function t(s) {
    if (s != null) return new ProcessExecution(s.process, s.args, s.options);
  }
  e.to = t;
})(ProcessExecutionDTO || (ProcessExecutionDTO = {}));
var ShellExecutionOptionsDTO;
(e => {
  function a(t) {
    if (t != null) return t;
  }
  e.from = a;
  function n(t) {
    if (t != null) return t;
  }
  e.to = n;
})(ShellExecutionOptionsDTO || (ShellExecutionOptionsDTO = {}));
var ShellExecutionDTO;
(e => {
  function a(s) {
    if (s) {
      const r = s;
      return r && (!!r.commandLine || !!r.command);
    } else return !1;
  }
  e.is = a;
  function n(s) {
    if (s == null) return;
    const r = {};
    return s.commandLine !== void 0 ? r.commandLine = s.commandLine : (r.command = s.command, r.args = s.args), s.options && (r.options = ShellExecutionOptionsDTO.from(s.options)), r;
  }
  e.from = n;
  function t(s) {
    if (!(s == null || s.command === void 0 && s.commandLine === void 0)) return s.commandLine ? new ShellExecution(s.commandLine, s.options) : new ShellExecution(s.command, s.args ? s.args : [], s.options);
  }
  e.to = t;
})(ShellExecutionDTO || (ShellExecutionDTO = {}));
var CustomExecutionDTO;
(e => {
  function a(s) {
    if (s) {
      const r = s;
      return r && r.customExecution === "customExecution";
    } else return !1;
  }
  e.is = a;
  function n(s) {
    return {
      customExecution: "customExecution"
    };
  }
  e.from = n;
  function t(s, r) {
    return r.get(s);
  }
  e.to = t;
})(CustomExecutionDTO || (CustomExecutionDTO = {}));
var TaskHandleDTO;
(e => {
  function a(n, t) {
    let s;
    return n.scope !== void 0 && typeof n.scope != "number" ? s = n.scope.uri : n.scope !== void 0 && typeof n.scope == "number" && (n.scope === TaskScope.Workspace && t && t.workspaceFile ? s = t.workspaceFile : s = USER_TASKS_GROUP_KEY), {
      id: n._id,
      workspaceFolder: s
    };
  }
  e.from = a;
})(TaskHandleDTO || (TaskHandleDTO = {}));
var TaskGroupDTO;
(e => {
  function a(n) {
    if (n != null) return {
      _id: n.id,
      isDefault: n.isDefault
    };
  }
  e.from = a;
})(TaskGroupDTO || (TaskGroupDTO = {}));
var TaskDTO;
(e => {
  function a(s, r) {
    if (s == null) return [];
    const o = [];
    for (const i of s) {
      const l = n(i, r);
      l && o.push(l);
    }
    return o;
  }
  e.fromMany = a;
  function n(s, r) {
    if (s == null) return;
    let o;
    s.execution instanceof ProcessExecution ? o = ProcessExecutionDTO.from(s.execution) : s.execution instanceof ShellExecution ? o = ShellExecutionDTO.from(s.execution) : s.execution && s.execution instanceof CustomExecution && (o = CustomExecutionDTO.from(s.execution));
    const i = TaskDefinitionDTO.from(s.definition);
    let l;
    return s.scope ? typeof s.scope == "number" ? l = s.scope : l = s.scope.uri : l = TaskScope.Workspace, !i || !l ? void 0 : {
      _id: s._id,
      definition: i,
      name: s.name,
      source: {
        extensionId: r.identifier.value,
        label: s.source,
        scope: l
      },
      execution: o,
      isBackground: s.isBackground,
      group: TaskGroupDTO.from(s.group),
      presentationOptions: TaskPresentationOptionsDTO.from(s.presentationOptions),
      problemMatchers: asArray(s.problemMatchers),
      hasDefinedMatchers: s.hasDefinedMatchers,
      runOptions: s.runOptions ? s.runOptions : {
        reevaluateOnRerun: !0
      },
      detail: s.detail
    };
  }
  e.from = n;
  async function t(s, r, o) {
    if (s == null) return;
    let i;
    ProcessExecutionDTO.is(s.execution) ? i = ProcessExecutionDTO.to(s.execution) : ShellExecutionDTO.is(s.execution) ? i = ShellExecutionDTO.to(s.execution) : CustomExecutionDTO.is(s.execution) && (i = CustomExecutionDTO.to(s._id, o));
    const l = TaskDefinitionDTO.to(s.definition);
    let m;
    if (s.source && (s.source.scope !== void 0 ? typeof s.source.scope == "number" ? m = s.source.scope : m = await r.resolveWorkspaceFolder(URI.revive(s.source.scope)) : m = TaskScope.Workspace), !l || !m) return;
    const d = new Task(l, m, s.name, s.source.label, i, s.problemMatchers);
    return s.isBackground !== void 0 && (d.isBackground = s.isBackground), s.group !== void 0 && (d.group = TaskGroup.from(s.group._id), d.group && s.group.isDefault && (d.group = new TaskGroup(d.group.id, d.group.label), s.group.isDefault === !0 && (d.group.isDefault = s.group.isDefault))), s.presentationOptions && (d.presentationOptions = TaskPresentationOptionsDTO.to(s.presentationOptions)), s._id && (d._id = s._id), s.detail && (d.detail = s.detail), d;
  }
  e.to = t;
})(TaskDTO || (TaskDTO = {}));
var TaskFilterDTO;
(e => {
  function a(t) {
    return t;
  }
  e.from = a;
  function n(t) {
    if (t) return Object.assign(Object.create(null), t);
  }
  e.to = n;
})(TaskFilterDTO || (TaskFilterDTO = {}));
var TaskExecutionImpl = class {
    constructor(e, a, n) {
      this._id = a, this._task = n, this.#e = e;
    }
    #e;
    get task() {
      return this._task;
    }
    terminate() {
      this.#e.terminateTask(this);
    }
    fireDidStartProcess(e) {}
    fireDidEndProcess(e) {}
  },
  taskProviderTimeout = 5e3,
  ExtHostTaskBase = class {
    constructor(e, a, n, t, s, r, o, i) {
      this._onDidExecuteTask = new Emitter(), this._onDidTerminateTask = new Emitter(), this._onDidTaskProcessStarted = new Emitter(), this._onDidTaskProcessEnded = new Emitter(), this._onDidStartTaskProblemMatchers = new Emitter(), this._onDidEndTaskProblemMatchers = new Emitter(), this._proxy = e.getProxy(MainContext.MainThreadTask), this._workspaceProvider = n, this._editorService = t, this._configurationService = s, this._terminalService = r, this._handleCounter = 0, this._handlers = new Map(), this._taskExecutions = new Map(), this._taskExecutionPromises = new Map(), this._providedCustomExecutions2 = new Map(), this._notProvidedCustomExecutions = new Set(), this._activeCustomExecutions2 = new Map(), this._logService = o, this._deprecationService = i, this._proxy.$registerSupportedExecutions(!0);
    }
    registerTaskProvider(e, a, n) {
      if (!n) return new Disposable2(() => {});
      const t = this.nextHandle();
      return this._handlers.set(t, {
        type: a,
        provider: n,
        extension: e
      }), this._proxy.$registerTaskProvider(t, a), new Disposable2(() => {
        this._handlers.delete(t), this._proxy.$unregisterTaskProvider(t);
      });
    }
    registerTaskSystem(e, a) {
      this._proxy.$registerTaskSystem(e, a);
    }
    fetchTasks(e) {
      return this._proxy.$fetchTasks(TaskFilterDTO.from(e)).then(async a => {
        const n = [];
        for (const t of a) {
          const s = await TaskDTO.to(t, this._workspaceProvider, this._providedCustomExecutions2);
          s && n.push(s);
        }
        return n;
      });
    }
    get taskExecutions() {
      const e = [];
      return this._taskExecutions.forEach(a => e.push(a)), e;
    }
    terminateTask(e) {
      if (!(e instanceof TaskExecutionImpl)) throw new Error("No valid task execution provided");
      return this._proxy.$terminateTask(e._id);
    }
    get onDidStartTask() {
      return this._onDidExecuteTask.event;
    }
    async $onDidStartTask(e, a, n) {
      const t = this._providedCustomExecutions2.get(e.id);
      t && (this._activeCustomExecutions2.set(e.id, t), this._terminalService.attachPtyToTerminal(a, await t.callback(n))), this._lastStartedTask = e.id, this._onDidExecuteTask.fire({
        execution: await this.getTaskExecution(e)
      });
    }
    get onDidEndTask() {
      return this._onDidTerminateTask.event;
    }
    async $OnDidEndTask(e) {
      if (!this._taskExecutionPromises.has(e.id)) return;
      const a = await this.getTaskExecution(e);
      this._taskExecutionPromises.delete(e.id), this._taskExecutions.delete(e.id), this.customExecutionComplete(e), this._onDidTerminateTask.fire({
        execution: a
      });
    }
    get onDidStartTaskProcess() {
      return this._onDidTaskProcessStarted.event;
    }
    async $onDidStartTaskProcess(e) {
      const a = await this.getTaskExecution(e.id);
      this._onDidTaskProcessStarted.fire({
        execution: a,
        processId: e.processId
      });
    }
    get onDidEndTaskProcess() {
      return this._onDidTaskProcessEnded.event;
    }
    async $onDidEndTaskProcess(e) {
      const a = await this.getTaskExecution(e.id);
      this._onDidTaskProcessEnded.fire({
        execution: a,
        exitCode: e.exitCode
      });
    }
    get onDidStartTaskProblemMatchers() {
      return this._onDidStartTaskProblemMatchers.event;
    }
    async $onDidStartTaskProblemMatchers(e) {
      let a;
      try {
        a = await this.getTaskExecution(e.execution.id);
      } catch {
        return;
      }
      this._onDidStartTaskProblemMatchers.fire({
        execution: a
      });
    }
    get onDidEndTaskProblemMatchers() {
      return this._onDidEndTaskProblemMatchers.event;
    }
    async $onDidEndTaskProblemMatchers(e) {
      let a;
      try {
        a = await this.getTaskExecution(e.execution.id);
      } catch {
        return;
      }
      this._onDidEndTaskProblemMatchers.fire({
        execution: a,
        hasErrors: e.hasErrors
      });
    }
    $provideTasks(e, a) {
      const n = this._handlers.get(e);
      if (!n) return Promise.reject(new Error("no handler found"));
      const t = [],
        s = new CancellationTokenSource();
      return raceTimeout(asPromise(() => n.provider.provideTasks(s.token)), taskProviderTimeout, () => s.cancel()).then(o => this.provideTasksInternal(a, t, n, o)).then(async o => (await Promise.all(t), o)).finally(() => {
        s.dispose();
      });
    }
    async $resolveTask(e, a) {
      const n = this._handlers.get(e);
      if (!n) return Promise.reject(new Error("no handler found"));
      if (a.definition.type !== n.type) throw new Error(`Unexpected: Task of type [${a.definition.type}] cannot be resolved by provider of type [${n.type}].`);
      const t = await TaskDTO.to(a, this._workspaceProvider, this._providedCustomExecutions2);
      if (!t) throw new Error("Unexpected: Task cannot be resolved.");
      const s = await n.provider.resolveTask(t, CancellationToken.None);
      if (!s) return;
      this.checkDeprecation(s, n);
      const r = TaskDTO.from(s, n.extension);
      if (!r) throw new Error("Unexpected: Task cannot be resolved.");
      if (s.definition !== t.definition) throw new Error("Unexpected: The resolved task definition must be the same object as the original task definition. The task definition cannot be changed.");
      return CustomExecutionDTO.is(r.execution) && (await this.addCustomExecution(r, s, !0)), await this.resolveTaskInternal(r);
    }
    nextHandle() {
      return this._handleCounter++;
    }
    async addCustomExecution(e, a, n) {
      const t = await this._proxy.$createTaskId(e);
      !n && !this._providedCustomExecutions2.has(t) && (this._notProvidedCustomExecutions.add(t), this._activeCustomExecutions2.set(t, a.execution)), this._providedCustomExecutions2.set(t, a.execution);
    }
    async getTaskExecution(e, a) {
      if (typeof e == "string") {
        const s = this._taskExecutionPromises.get(e);
        if (!s) throw new ErrorNoTelemetry("Unexpected: The specified task is missing an execution");
        return s;
      }
      const n = this._taskExecutionPromises.get(e.id);
      if (n) return n;
      let t;
      return a ? t = Promise.resolve(new TaskExecutionImpl(this, e.id, a)) : t = TaskDTO.to(e.task, this._workspaceProvider, this._providedCustomExecutions2).then(s => {
        if (!s) throw new ErrorNoTelemetry("Unexpected: Task does not exist.");
        return new TaskExecutionImpl(this, e.id, s);
      }), this._taskExecutionPromises.set(e.id, t), t.then(s => (this._taskExecutions.set(e.id, s), s));
    }
    checkDeprecation(e, a) {
      e._deprecated && this._deprecationService.report("Task.constructor", a.extension, "Use the Task constructor that takes a `scope` instead.");
    }
    customExecutionComplete(e) {
      this._activeCustomExecutions2.get(e.id) && this._activeCustomExecutions2.delete(e.id), this._notProvidedCustomExecutions.has(e.id) && this._lastStartedTask !== e.id && (this._providedCustomExecutions2.delete(e.id), this._notProvidedCustomExecutions.delete(e.id));
      const n = this._notProvidedCustomExecutions.values();
      let t = n.next();
      for (; !t.done;) !this._activeCustomExecutions2.has(t.value) && this._lastStartedTask !== t.value && (this._providedCustomExecutions2.delete(t.value), this._notProvidedCustomExecutions.delete(t.value)), t = n.next();
    }
  };
ExtHostTaskBase = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostInitDataService), __param(2, IExtHostWorkspace), __param(3, IExtHostDocumentsAndEditors), __param(4, IExtHostConfiguration), __param(5, IExtHostTerminalService), __param(6, ILogService), __param(7, IExtHostApiDeprecationService)], ExtHostTaskBase);
var WorkerExtHostTask = class extends ExtHostTaskBase {
  constructor(e, a, n, t, s, r, o, i) {
    super(e, a, n, t, s, r, o, i), this.registerTaskSystem(Schemas.vscodeRemote, {
      scheme: Schemas.vscodeRemote,
      authority: "",
      platform: PlatformToString(Platform.Web)
    });
  }
  async executeTask(e, a) {
    if (!a.execution) throw new Error("Tasks to execute must include an execution");
    const n = TaskDTO.from(a, e);
    if (n === void 0) throw new Error("Task is not valid");
    if (CustomExecutionDTO.is(n.execution)) await this.addCustomExecution(n, a, !1);else throw new NotSupportedError();
    const t = await this.getTaskExecution(await this._proxy.$getTaskExecution(n), a);
    return this._proxy.$executeTask(n).catch(s => {
      throw new Error(s);
    }), t;
  }
  provideTasksInternal(e, a, n, t) {
    const s = [];
    if (t) for (const r of t) {
      if (this.checkDeprecation(r, n), !r.definition || !e[r.definition.type]) {
        const i = r.source ? r.source : "No task source";
        this._logService.warn(`The task [${i}, ${r.name}] uses an undefined task type. The task will be ignored in the future.`);
      }
      const o = TaskDTO.from(r, n.extension);
      o && CustomExecutionDTO.is(o.execution) ? (s.push(o), a.push(this.addCustomExecution(o, r, !0))) : this._logService.warn("Only custom execution tasks supported.");
    }
    return {
      tasks: s,
      extension: n.extension
    };
  }
  async resolveTaskInternal(e) {
    if (CustomExecutionDTO.is(e.execution)) return e;
    this._logService.warn("Only custom execution tasks supported.");
  }
  async $resolveVariables(e, a) {
    return {
      process: void 0,
      variables: Object.create(null)
    };
  }
  async $jsonTasksSupported() {
    return !1;
  }
  async $findExecutable(e, a, n) {}
};
WorkerExtHostTask = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostInitDataService), __param(2, IExtHostWorkspace), __param(3, IExtHostDocumentsAndEditors), __param(4, IExtHostConfiguration), __param(5, IExtHostTerminalService), __param(6, ILogService), __param(7, IExtHostApiDeprecationService)], WorkerExtHostTask);
var IExtHostTask = createDecorator("IExtHostTask");
function isTextSearchMatch(e) {
  return "uri" in e && "ranges" in e && "preview" in e;
}
function newToOldFileProviderOptions(e) {
  return e.folderOptions.map(a => ({
    folder: a.folder,
    excludes: a.excludes.map(n => typeof n == "string" ? n : n.pattern),
    includes: a.includes,
    useGlobalIgnoreFiles: a.useIgnoreFiles.global,
    useIgnoreFiles: a.useIgnoreFiles.local,
    useParentIgnoreFiles: a.useIgnoreFiles.parent,
    followSymlinks: a.followSymlinks,
    maxResults: e.maxResults,
    session: e.session
  }));
}
var OldFileSearchProviderConverter = class {
  constructor(e) {
    this.provider = e;
  }
  provideFileSearchResults(e, a, n) {
    return (async () => {
      const s = newToOldFileProviderOptions(a);
      return Promise.all(s.map(r => this.provider.provideFileSearchResults({
        pattern: e
      }, r, n)));
    })().then(s => coalesce(s).flat());
  }
};
function newToOldTextProviderOptions(e) {
  return e.folderOptions.map(a => ({
    folder: a.folder,
    excludes: a.excludes.map(n => typeof n == "string" ? n : n.pattern),
    includes: a.includes,
    useGlobalIgnoreFiles: a.useIgnoreFiles.global,
    useIgnoreFiles: a.useIgnoreFiles.local,
    useParentIgnoreFiles: a.useIgnoreFiles.parent,
    followSymlinks: a.followSymlinks,
    maxResults: e.maxResults,
    previewOptions: newToOldPreviewOptions(e.previewOptions),
    maxFileSize: e.maxFileSize,
    encoding: a.encoding,
    afterContext: e.surroundingContext,
    beforeContext: e.surroundingContext
  }));
}
function newToOldPreviewOptions(e) {
  return {
    matchLines: e?.matchLines ?? DEFAULT_TEXT_SEARCH_PREVIEW_OPTIONS.matchLines,
    charsPerLine: e?.charsPerLine ?? DEFAULT_TEXT_SEARCH_PREVIEW_OPTIONS.charsPerLine
  };
}
function oldToNewTextSearchResult(e) {
  if (isTextSearchMatch(e)) {
    const a = asArray(e.ranges).map((n, t) => {
      const r = asArray(e.preview.matches)[t];
      return {
        sourceRange: n,
        previewRange: r
      };
    });
    return new TextSearchMatch2(e.uri, a, e.preview.text);
  } else return new TextSearchContext2(e.uri, e.text, e.lineNumber);
}
var OldTextSearchProviderConverter = class {
  constructor(e) {
    this.provider = e;
  }
  provideTextSearchResults(e, a, n, t) {
    const s = i => {
      validateProviderResult(i) && n.report(oldToNewTextSearchResult(i));
    };
    return (async () => coalesce(await Promise.all(newToOldTextProviderOptions(a).map(i => this.provider.provideTextSearchResults(e, i, {
      report: l => s(l)
    }, t)))).reduce((i, l) => ({
      limitHit: i.limitHit || l.limitHit
    }), {
      limitHit: !1
    }))().then(i => ({
      limitHit: i.limitHit,
      message: coalesce(asArray(i.message))
    }));
  }
};