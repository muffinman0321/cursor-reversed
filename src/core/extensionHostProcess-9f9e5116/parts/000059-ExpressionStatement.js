Ya.add(kW.ExtensionsRegistry, new E2e());
var R2e = Ya.as(kW.ExtensionsRegistry);
WD.registerSchema(gW, $D), WD.registerSchema(k2e, {
  properties: {
    extensionEnabledApiProposals: {
      description: h(12786, null),
      type: "object",
      properties: {},
      additionalProperties: {
        anyOf: [{
          type: "array",
          uniqueItems: !0,
          items: {
            type: "string",
            enum: Object.keys(u1),
            markdownEnumDescriptions: Object.values(u1).map(e => e.proposal)
          }
        }]
      }
    }
  }
});
var S2e = {
    type: "object",
    additionalProperties: !1,
    properties: {
      type: {
        type: "string",
        description: h(10172, null)
      },
      required: {
        type: "array",
        items: {
          type: "string"
        }
      },
      properties: {
        type: "object",
        description: h(10173, null),
        additionalProperties: {
          $ref: "http://json-schema.org/draft-07/schema#"
        }
      },
      when: {
        type: "string",
        markdownDescription: h(10174, null),
        default: ""
      }
    }
  },
  zD;
(e => {
  function n(a, r, s) {
    if (!a) return;
    const o = Ke(a.type) ? a.type : void 0;
    if (!o || o.length === 0) {
      s.error(h(10175, null));
      return;
    }
    const i = [];
    if (Array.isArray(a.required)) for (const l of a.required) Ke(l) && i.push(l);
    return {
      extensionId: r.value,
      taskType: o,
      required: i,
      properties: a.properties ? Rn(a.properties) : {},
      when: a.when ? za.deserialize(a.when) : void 0
    };
  }
  e.from = n;
})(zD || (zD = {}));
var y2e = R2e.registerExtensionPoint({
    extensionPoint: "taskDefinitions",
    activationEventsGenerator: (e, n) => {
      for (const a of e) a.type && n.push(`onTaskType:${a.type}`);
    },
    jsonSchema: {
      description: h(10176, null),
      type: "array",
      items: S2e
    }
  }),
  C2e = class {
    constructor() {
      this._onDefinitionsChanged = new w(), this.onDefinitionsChanged = this._onDefinitionsChanged.event, this.taskTypes = Object.create(null), this.readyPromise = new Promise((e, n) => {
        y2e.setHandler((a, r) => {
          this._schema = void 0;
          try {
            for (const s of r.removed) {
              const o = s.value;
              for (const i of o) this.taskTypes && i.type && this.taskTypes[i.type] && delete this.taskTypes[i.type];
            }
            for (const s of r.added) {
              const o = s.value;
              for (const i of o) {
                const l = zD.from(i, s.description.identifier, s.collector);
                l && (this.taskTypes[l.taskType] = l);
              }
            }
            (r.removed.length > 0 || r.added.length > 0) && this._onDefinitionsChanged.fire();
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
        for (const n of this.all()) {
          const a = {
            type: "object",
            additionalProperties: !1
          };
          n.required.length > 0 && (a.required = n.required.slice(0)), n.properties !== void 0 ? a.properties = Rn(n.properties) : a.properties = Object.create(null), a.properties.type = {
            type: "string",
            enum: [n.taskType]
          }, e.push(a);
        }
        this._schema = {
          oneOf: e
        };
      }
      return this._schema;
    }
  },
  I2e = new C2e();
T();
var A2e = {
    IconContribution: "base.contributions.icons"
  },
  vW;
(e => {
  function n(a, r) {
    let s = a.defaults;
    for (; dt.isThemeIcon(s);) {
      const o = ou.getIcon(s.id);
      if (!o) return;
      s = o.defaults;
    }
    return s;
  }
  e.getDefinition = n;
})(vW || (vW = {}));
var hW;
(e => {
  function n(r) {
    return {
      weight: r.weight,
      style: r.style,
      src: r.src.map(s => ({
        format: s.format,
        location: s.location.toString()
      }))
    };
  }
  e.toJSONObject = n;
  function a(r) {
    const s = o => Ke(o) ? o : void 0;
    if (r && Array.isArray(r.src) && r.src.every(o => Ke(o.format) && Ke(o.location))) return {
      weight: s(r.weight),
      style: s(r.style),
      src: r.src.map(o => ({
        format: o.format,
        location: A.parse(o.location)
      }))
    };
  }
  e.fromJSONObject = a;
})(hW || (hW = {}));
var N2e = /^([\w_-]+)$/,
  M2e = h(2541, null),
  O2e = class extends pe {
    constructor() {
      super(), this._onDidChange = this._register(new w()), this.onDidChange = this._onDidChange.event, this.iconSchema = {
        definitions: {
          icons: {
            type: "object",
            properties: {
              fontId: {
                type: "string",
                description: h(2542, null),
                pattern: N2e.source,
                patternErrorMessage: M2e
              },
              fontCharacter: {
                type: "string",
                description: h(2543, null)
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
        pattern: `^${dt.iconNameExpression}$`,
        enum: [],
        enumDescriptions: []
      }, this.iconsById = {}, this.iconFontsById = {};
    }
    registerIcon(e, n, a, r) {
      const s = this.iconsById[e];
      if (s) {
        if (a && !s.description) {
          s.description = a, this.iconSchema.properties[e].markdownDescription = `${a} $(${e})`;
          const l = this.iconReferenceSchema.enum.indexOf(e);
          l !== -1 && (this.iconReferenceSchema.enumDescriptions[l] = a), this._onDidChange.fire();
        }
        return s;
      }
      const o = {
        id: e,
        description: a,
        defaults: n,
        deprecationMessage: r
      };
      this.iconsById[e] = o;
      const i = {
        $ref: "#/definitions/icons"
      };
      return r && (i.deprecationMessage = r), a && (i.markdownDescription = `${a}: $(${e})`), this.iconSchema.properties[e] = i, this.iconReferenceSchema.enum.push(e), this.iconReferenceSchema.enumDescriptions.push(a || ""), this._onDidChange.fire(), {
        id: e
      };
    }
    deregisterIcon(e) {
      delete this.iconsById[e], delete this.iconSchema.properties[e];
      const n = this.iconReferenceSchema.enum.indexOf(e);
      n !== -1 && (this.iconReferenceSchema.enum.splice(n, 1), this.iconReferenceSchema.enumDescriptions.splice(n, 1)), this._onDidChange.fire();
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
    registerIconFont(e, n) {
      const a = this.iconFontsById[e];
      return a || (this.iconFontsById[e] = n, this._onDidChange.fire(), n);
    }
    deregisterIconFont(e) {
      delete this.iconFontsById[e];
    }
    getIconFont(e) {
      return this.iconFontsById[e];
    }
    toString() {
      const e = (s, o) => s.id.localeCompare(o.id),
        n = s => {
          for (; dt.isThemeIcon(s.defaults);) s = this.iconsById[s.defaults.id];
          return `codicon codicon-${s ? s.id : ""}`;
        },
        a = [];
      a.push("| preview     | identifier                        | default codicon ID                | description"), a.push("| ----------- | --------------------------------- | --------------------------------- | --------------------------------- |");
      const r = Object.keys(this.iconsById).map(s => this.iconsById[s]);
      for (const s of r.filter(o => !!o.description).sort(e)) a.push(`|<i class="${n(s)}"></i>|${s.id}|${dt.isThemeIcon(s.defaults) ? s.defaults.id : s.id}|${s.description || ""}|`);
      a.push("| preview     | identifier                        "), a.push("| ----------- | --------------------------------- |");
      for (const s of r.filter(o => !dt.isThemeIcon(o.defaults)).sort(e)) a.push(`|<i class="${n(s)}"></i>|${s.id}|`);
      return a.join(`
`);
    }
  },
  ou = new O2e();
Ya.add(A2e.IconContribution, ou);
function bT(e, n, a, r) {
  return ou.registerIcon(e, n, a, r);
}
function P2e() {
  const e = KCe();
  for (const n in e) {
    const a = "\\" + e[n].toString(16);
    ou.registerIcon(n, {
      fontCharacter: a
    });
  }
}
P2e();
var fW = "vscode://schemas/icons",
  EW = Ya.as(xS.JSONContribution);
EW.registerSchema(fW, ou.getIconSchema());
var RW = new yo(() => EW.notifySchemaChanged(fW), 200);
ou.onDidChange(() => {
  RW.isScheduled() || RW.schedule();
});
var rvt = bT("widget-close", Ne.close, h(2544, null)),
  svt = bT("goto-previous-location", Ne.arrowUp, h(2545, null)),
  ovt = bT("goto-next-location", Ne.arrowDown, h(2546, null)),
  ivt = dt.modify(Ne.sync, "spin"),
  lvt = dt.modify(Ne.loading, "spin"),
  b2e = "settings",
  mvt = new ve("taskRunning", !1, h(10177, null)),
  cvt = new ve("taskTerminalActive", !1, h(10178, null)),
  dvt = EA(10181, "Tasks"),
  YD = (e => (e[e.Escape = 1] = "Escape", e[e.Strong = 2] = "Strong", e[e.Weak = 3] = "Weak", e))(YD || {});
(e => {
  function n(a) {
    if (!a) return 2;
    switch (a.toLowerCase()) {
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
  e.from = n;
})(YD || (YD = {}));
var SW;
(e => {
  e.defaults = {
    cwd: "${workspaceFolder}"
  };
})(SW || (SW = {}));
var jD = (e => (e[e.Always = 1] = "Always", e[e.Silent = 2] = "Silent", e[e.Never = 3] = "Never", e))(jD || {});
(e => {
  function n(a) {
    switch (a.toLowerCase()) {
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
  e.fromString = n;
})(jD || (jD = {}));
var XD = (e => (e[e.Never = 1] = "Never", e[e.OnProblem = 2] = "OnProblem", e[e.Always = 3] = "Always", e))(XD || {});
(e => {
  function n(a) {
    switch (a.toLowerCase()) {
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
  e.fromString = n;
})(XD || (XD = {}));
var JD = (e => (e[e.Shared = 1] = "Shared", e[e.Dedicated = 2] = "Dedicated", e[e.New = 3] = "New", e))(JD || {});
(e => {
  function n(a) {
    switch (a.toLowerCase()) {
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
  e.fromString = n;
})(JD || (JD = {}));
var yW;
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
})(yW || (yW = {}));
var QD = (e => (e[e.Shell = 1] = "Shell", e[e.Process = 2] = "Process", e[e.CustomExecution = 3] = "CustomExecution", e))(QD || {});
(e => {
  function n(r) {
    switch (r.toLowerCase()) {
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
  e.fromString = n;
  function a(r) {
    switch (r) {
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
  e.toString = a;
})(QD || (QD = {}));
var CW;
(e => {
  function n(a) {
    return Ke(a) ? a : a.value;
  }
  e.value = n;
})(CW || (CW = {}));
var IW;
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
  function n(r) {
    return r === e.Clean._id || r === e.Build._id || r === e.Rebuild._id || r === e.Test._id;
  }
  e.is = n;
  function a(r) {
    if (r !== void 0) return Ke(r) ? n(r) ? {
      _id: r,
      isDefault: !1
    } : void 0 : r;
  }
  e.from = a;
})(IW || (IW = {}));
var AW;
(e => {
  e.Workspace = "workspace", e.Extension = "extension", e.InMemory = "inMemory", e.WorkspaceFile = "workspaceFile", e.User = "user";
  function n(a) {
    switch (a) {
      case e.User:
        return 2;
      case e.WorkspaceFile:
        return 5;
      default:
        return 6;
    }
  }
  e.toConfigurationTarget = n;
})(AW || (AW = {}));
var NW;
(e => {
  e.defaults = {
    reevaluateOnRerun: !0,
    runOn: 1,
    instanceLimit: 1
  };
})(NW || (NW = {}));
var ZD = (e => (e[e.Process = 1] = "Process", e[e.Terminal = 2] = "Terminal", e))(ZD || {});
(e => {
  e._default = 2;
})(ZD || (ZD = {}));
var MW;
(e => {
  function n(m) {
    return {
      taskId: m._id,
      taskName: m.configurationProperties.name,
      runType: m.configurationProperties.isBackground ? "background" : "singleRun",
      group: m.configurationProperties.group,
      __task: m
    };
  }
  function a(m, d, u) {
    return {
      ...n(m),
      kind: "start",
      terminalId: d,
      resolvedVariables: u
    };
  }
  e.start = a;
  function r(m, d, u) {
    return {
      ...n(m),
      kind: "processStarted",
      terminalId: d,
      processId: u
    };
  }
  e.processStarted = r;
  function s(m, d, u) {
    return {
      ...n(m),
      kind: "processEnded",
      terminalId: d,
      exitCode: u
    };
  }
  e.processEnded = s;
  function o(m, d, u) {
    return {
      ...n(m),
      kind: "terminated",
      exitReason: u,
      terminalId: d
    };
  }
  e.terminated = o;
  function i(m, d, u) {
    return {
      ...n(d),
      kind: m,
      terminalId: u
    };
  }
  e.general = i;
  function l() {
    return {
      kind: "changed"
    };
  }
  e.changed = l;
})(MW || (MW = {}));
var p1;
(e => {
  function n(r) {
    const s = Object.keys(r).sort();
    let o = "";
    for (const i of s) {
      let l = r[i];
      l instanceof Object ? l = n(l) : typeof l == "string" && (l = l.replace(/,/g, ",,")), o += i + "," + l + ",";
    }
    return o;
  }
  function a(r) {
    const o = {
      _key: n(r),
      type: r.taskType
    };
    return Object.assign(o, r), o;
  }
  e.create = a;
})(p1 || (p1 = {}));
var OW;
(e => {
  function n(a, r) {
    const s = I2e.get(a.type);
    if (s === void 0) {
      const m = Rn(a);
      return delete m._key, p1.create(m);
    }
    const o = Object.create(null);
    o.type = s.taskType;
    const i = new Set();
    s.required.forEach(m => i.add(m));
    const l = s.properties;
    for (const m of Object.keys(l)) {
      const d = a[m];
      if (d != null) o[m] = d;else if (i.has(m)) {
        const u = l[m];
        if (u.default !== void 0) o[m] = Rn(u.default);else switch (u.type) {
          case "boolean":
            o[m] = !1;
            break;
          case "number":
          case "integer":
            o[m] = 0;
            break;
          case "string":
            o[m] = "";
            break;
          default:
            r.error(h(10179, null, JSON.stringify(a, void 0, 0), m));
            return;
        }
      }
    }
    return p1.create(o);
  }
  e.createTaskIdentifier = n;
})(OW || (OW = {}));
var uvt = bT("rerun-task", Ne.refresh, h(10180, null)),
  _1;
(e => {
  function n(r) {
    if (r != null) return r;
  }
  e.from = n;
  function a(r) {
    if (r != null) return r;
  }
  e.to = a;
})(_1 || (_1 = {}));
var T1;
(e => {
  function n(r) {
    if (r != null) return r;
  }
  e.from = n;
  function a(r) {
    if (r != null) return r;
  }
  e.to = a;
})(T1 || (T1 = {}));
var e9;
(e => {
  function n(r) {
    if (r != null) return r;
  }
  e.from = n;
  function a(r) {
    if (r != null) return r;
  }
  e.to = a;
})(e9 || (e9 = {}));
var DT;
(e => {
  function n(s) {
    if (s) {
      const o = s;
      return o && !!o.process;
    } else return !1;
  }
  e.is = n;
  function a(s) {
    if (s == null) return;
    const o = {
      process: s.process,
      args: s.args
    };
    return s.options && (o.options = e9.from(s.options)), o;
  }
  e.from = a;
  function r(s) {
    if (s != null) return new Td(s.process, s.args, s.options);
  }
  e.to = r;
})(DT || (DT = {}));
var n9;
(e => {
  function n(r) {
    if (r != null) return r;
  }
  e.from = n;
  function a(r) {
    if (r != null) return r;
  }
  e.to = a;
})(n9 || (n9 = {}));
var UT;
(e => {
  function n(s) {
    if (s) {
      const o = s;
      return o && (!!o.commandLine || !!o.command);
    } else return !1;
  }
  e.is = n;
  function a(s) {
    if (s == null) return;
    const o = {};
    return s.commandLine !== void 0 ? o.commandLine = s.commandLine : (o.command = s.command, o.args = s.args), s.options && (o.options = n9.from(s.options)), o;
  }
  e.from = a;
  function r(s) {
    if (!(s == null || s.command === void 0 && s.commandLine === void 0)) return s.commandLine ? new lm(s.commandLine, s.options) : new lm(s.command, s.args ? s.args : [], s.options);
  }
  e.to = r;
})(UT || (UT = {}));
var us;
(e => {
  function n(s) {
    if (s) {
      const o = s;
      return o && o.customExecution === "customExecution";
    } else return !1;
  }
  e.is = n;
  function a(s) {
    return {
      customExecution: "customExecution"
    };
  }
  e.from = a;
  function r(s, o) {
    return o.get(s);
  }
  e.to = r;
})(us || (us = {}));
var a9;
(e => {
  function n(a, r) {
    let s;
    return a.scope !== void 0 && typeof a.scope != "number" ? s = a.scope.uri : a.scope !== void 0 && typeof a.scope == "number" && (a.scope === S_.Workspace && r && r.workspaceFile ? s = r.workspaceFile : s = b2e), {
      id: a._id,
      workspaceFolder: s
    };
  }
  e.from = n;
})(a9 || (a9 = {}));
var t9;
(e => {
  function n(a) {
    if (a != null) return {
      _id: a.id,
      isDefault: a.isDefault
    };
  }
  e.from = n;
})(t9 || (t9 = {}));
var Js;
(e => {
  function n(s, o) {
    if (s == null) return [];
    const i = [];
    for (const l of s) {
      const m = a(l, o);
      m && i.push(m);
    }
    return i;
  }
  e.fromMany = n;
  function a(s, o) {
    if (s == null) return;
    let i;
    s.execution instanceof Td ? i = DT.from(s.execution) : s.execution instanceof lm ? i = UT.from(s.execution) : s.execution && s.execution instanceof CO && (i = us.from(s.execution));
    const l = _1.from(s.definition);
    let m;
    return s.scope ? typeof s.scope == "number" ? m = s.scope : m = s.scope.uri : m = S_.Workspace, !l || !m ? void 0 : {
      _id: s._id,
      definition: l,
      name: s.name,
      source: {
        extensionId: o.identifier.value,
        label: s.source,
        scope: m
      },
      execution: i,
      isBackground: s.isBackground,
      group: t9.from(s.group),
      presentationOptions: T1.from(s.presentationOptions),
      problemMatchers: As(s.problemMatchers),
      hasDefinedMatchers: s.hasDefinedMatchers,
      runOptions: s.runOptions ? s.runOptions : {
        reevaluateOnRerun: !0
      },
      detail: s.detail
    };
  }
  e.from = a;
  async function r(s, o, i) {
    if (s == null) return;
    let l;
    DT.is(s.execution) ? l = DT.to(s.execution) : UT.is(s.execution) ? l = UT.to(s.execution) : us.is(s.execution) && (l = us.to(s._id, i));
    const m = _1.to(s.definition);
    let d;
    if (s.source && (s.source.scope !== void 0 ? typeof s.source.scope == "number" ? d = s.source.scope : d = await o.resolveWorkspaceFolder(A.revive(s.source.scope)) : d = S_.Workspace), !m || !d) return;
    const u = new Tt(m, d, s.name, s.source.label, l, s.problemMatchers);
    return s.isBackground !== void 0 && (u.isBackground = s.isBackground), s.group !== void 0 && (u.group = st.from(s.group._id), u.group && s.group.isDefault && (u.group = new st(u.group.id, u.group.label), s.group.isDefault === !0 && (u.group.isDefault = s.group.isDefault))), s.presentationOptions && (u.presentationOptions = T1.to(s.presentationOptions)), s._id && (u._id = s._id), s.detail && (u.detail = s.detail), u;
  }
  e.to = r;
})(Js || (Js = {}));
var r9;
(e => {
  function n(r) {
    return r;
  }
  e.from = n;
  function a(r) {
    if (r) return Object.assign(Object.create(null), r);
  }
  e.to = a;
})(r9 || (r9 = {}));
var s9 = class {
    constructor(e, n, a) {
      this._id = n, this._task = a, this.#e = e;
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
  D2e = 5e3,
  g1 = class {
    constructor(e, n, a, r, s, o, i, l) {
      this._onDidExecuteTask = new w(), this._onDidTerminateTask = new w(), this._onDidTaskProcessStarted = new w(), this._onDidTaskProcessEnded = new w(), this._onDidStartTaskProblemMatchers = new w(), this._onDidEndTaskProblemMatchers = new w(), this._proxy = e.getProxy(Te.MainThreadTask), this._workspaceProvider = a, this._editorService = r, this._configurationService = s, this._terminalService = o, this._handleCounter = 0, this._handlers = new Map(), this._taskExecutions = new Map(), this._taskExecutionPromises = new Map(), this._providedCustomExecutions2 = new Map(), this._notProvidedCustomExecutions = new Set(), this._activeCustomExecutions2 = new Map(), this._logService = i, this._deprecationService = l, this._proxy.$registerSupportedExecutions(!0);
    }
    registerTaskProvider(e, n, a) {
      if (!a) return new Xe(() => {});
      const r = this.nextHandle();
      return this._handlers.set(r, {
        type: n,
        provider: a,
        extension: e
      }), this._proxy.$registerTaskProvider(r, n), new Xe(() => {
        this._handlers.delete(r), this._proxy.$unregisterTaskProvider(r);
      });
    }
    registerTaskSystem(e, n) {
      this._proxy.$registerTaskSystem(e, n);
    }
    fetchTasks(e) {
      return this._proxy.$fetchTasks(r9.from(e)).then(async n => {
        const a = [];
        for (const r of n) {
          const s = await Js.to(r, this._workspaceProvider, this._providedCustomExecutions2);
          s && a.push(s);
        }
        return a;
      });
    }
    get taskExecutions() {
      const e = [];
      return this._taskExecutions.forEach(n => e.push(n)), e;
    }
    terminateTask(e) {
      if (!(e instanceof s9)) throw new Error("No valid task execution provided");
      return this._proxy.$terminateTask(e._id);
    }
    get onDidStartTask() {
      return this._onDidExecuteTask.event;
    }
    async $onDidStartTask(e, n, a) {
      const r = this._providedCustomExecutions2.get(e.id);
      r && (this._activeCustomExecutions2.set(e.id, r), this._terminalService.attachPtyToTerminal(n, await r.callback(a))), this._lastStartedTask = e.id, this._onDidExecuteTask.fire({
        execution: await this.getTaskExecution(e)
      });
    }
    get onDidEndTask() {
      return this._onDidTerminateTask.event;
    }
    async $OnDidEndTask(e) {
      if (!this._taskExecutionPromises.has(e.id)) return;
      const n = await this.getTaskExecution(e);
      this._taskExecutionPromises.delete(e.id), this._taskExecutions.delete(e.id), this.customExecutionComplete(e), this._onDidTerminateTask.fire({
        execution: n
      });
    }
    get onDidStartTaskProcess() {
      return this._onDidTaskProcessStarted.event;
    }
    async $onDidStartTaskProcess(e) {
      const n = await this.getTaskExecution(e.id);
      this._onDidTaskProcessStarted.fire({
        execution: n,
        processId: e.processId
      });
    }
    get onDidEndTaskProcess() {
      return this._onDidTaskProcessEnded.event;
    }
    async $onDidEndTaskProcess(e) {
      const n = await this.getTaskExecution(e.id);
      this._onDidTaskProcessEnded.fire({
        execution: n,
        exitCode: e.exitCode
      });
    }
    get onDidStartTaskProblemMatchers() {
      return this._onDidStartTaskProblemMatchers.event;
    }
    async $onDidStartTaskProblemMatchers(e) {
      let n;
      try {
        n = await this.getTaskExecution(e.execution.id);
      } catch {
        return;
      }
      this._onDidStartTaskProblemMatchers.fire({
        execution: n
      });
    }
    get onDidEndTaskProblemMatchers() {
      return this._onDidEndTaskProblemMatchers.event;
    }
    async $onDidEndTaskProblemMatchers(e) {
      let n;
      try {
        n = await this.getTaskExecution(e.execution.id);
      } catch {
        return;
      }
      this._onDidEndTaskProblemMatchers.fire({
        execution: n,
        hasErrors: e.hasErrors
      });
    }
    $provideTasks(e, n) {
      const a = this._handlers.get(e);
      if (!a) return Promise.reject(new Error("no handler found"));
      const r = [],
        s = new on();
      return pfe(at(() => a.provider.provideTasks(s.token)), D2e, () => s.cancel()).then(i => this.provideTasksInternal(n, r, a, i)).then(async i => (await Promise.all(r), i)).finally(() => {
        s.dispose();
      });
    }
    async $resolveTask(e, n) {
      const a = this._handlers.get(e);
      if (!a) return Promise.reject(new Error("no handler found"));
      if (n.definition.type !== a.type) throw new Error(`Unexpected: Task of type [${n.definition.type}] cannot be resolved by provider of type [${a.type}].`);
      const r = await Js.to(n, this._workspaceProvider, this._providedCustomExecutions2);
      if (!r) throw new Error("Unexpected: Task cannot be resolved.");
      const s = await a.provider.resolveTask(r, Cn.None);
      if (!s) return;
      this.checkDeprecation(s, a);
      const o = Js.from(s, a.extension);
      if (!o) throw new Error("Unexpected: Task cannot be resolved.");
      if (s.definition !== r.definition) throw new Error("Unexpected: The resolved task definition must be the same object as the original task definition. The task definition cannot be changed.");
      return us.is(o.execution) && (await this.addCustomExecution(o, s, !0)), await this.resolveTaskInternal(o);
    }
    nextHandle() {
      return this._handleCounter++;
    }
    async addCustomExecution(e, n, a) {
      const r = await this._proxy.$createTaskId(e);
      !a && !this._providedCustomExecutions2.has(r) && (this._notProvidedCustomExecutions.add(r), this._activeCustomExecutions2.set(r, n.execution)), this._providedCustomExecutions2.set(r, n.execution);
    }
    async getTaskExecution(e, n) {
      if (typeof e == "string") {
        const s = this._taskExecutionPromises.get(e);
        if (!s) throw new zr("Unexpected: The specified task is missing an execution");
        return s;
      }
      const a = this._taskExecutionPromises.get(e.id);
      if (a) return a;
      let r;
      return n ? r = Promise.resolve(new s9(this, e.id, n)) : r = Js.to(e.task, this._workspaceProvider, this._providedCustomExecutions2).then(s => {
        if (!s) throw new zr("Unexpected: Task does not exist.");
        return new s9(this, e.id, s);
      }), this._taskExecutionPromises.set(e.id, r), r.then(s => (this._taskExecutions.set(e.id, s), s));
    }
    checkDeprecation(e, n) {
      e._deprecated && this._deprecationService.report("Task.constructor", n.extension, "Use the Task constructor that takes a `scope` instead.");
    }
    customExecutionComplete(e) {
      this._activeCustomExecutions2.get(e.id) && this._activeCustomExecutions2.delete(e.id), this._notProvidedCustomExecutions.has(e.id) && this._lastStartedTask !== e.id && (this._providedCustomExecutions2.delete(e.id), this._notProvidedCustomExecutions.delete(e.id));
      const a = this._notProvidedCustomExecutions.values();
      let r = a.next();
      for (; !r.done;) !this._activeCustomExecutions2.has(r.value) && this._lastStartedTask !== r.value && (this._providedCustomExecutions2.delete(r.value), this._notProvidedCustomExecutions.delete(r.value)), r = a.next();
    }
  };
g1 = J([L(0, ze), L(1, Ea), L(2, _r), L(3, Am), L(4, er), L(5, js), L(6, en), L(7, PT)], g1);
var o9 = class extends g1 {
  constructor(e, n, a, r, s, o, i, l) {
    super(e, n, a, r, s, o, i, l), this.registerTaskSystem(ue.vscodeRemote, {
      scheme: ue.vscodeRemote,
      authority: "",
      platform: uke(lh.Web)
    });
  }
  async executeTask(e, n) {
    if (!n.execution) throw new Error("Tasks to execute must include an execution");
    const a = Js.from(n, e);
    if (a === void 0) throw new Error("Task is not valid");
    if (us.is(a.execution)) await this.addCustomExecution(a, n, !1);else throw new UA();
    const r = await this.getTaskExecution(await this._proxy.$getTaskExecution(a), n);
    return this._proxy.$executeTask(a).catch(s => {
      throw new Error(s);
    }), r;
  }
  provideTasksInternal(e, n, a, r) {
    const s = [];
    if (r) for (const o of r) {
      if (this.checkDeprecation(o, a), !o.definition || !e[o.definition.type]) {
        const l = o.source ? o.source : "No task source";
        this._logService.warn(`The task [${l}, ${o.name}] uses an undefined task type. The task will be ignored in the future.`);
      }
      const i = Js.from(o, a.extension);
      i && us.is(i.execution) ? (s.push(i), n.push(this.addCustomExecution(i, o, !0))) : this._logService.warn("Only custom execution tasks supported.");
    }
    return {
      tasks: s,
      extension: a.extension
    };
  }
  async resolveTaskInternal(e) {
    if (us.is(e.execution)) return e;
    this._logService.warn("Only custom execution tasks supported.");
  }
  async $resolveVariables(e, n) {
    return {
      process: void 0,
      variables: Object.create(null)
    };
  }
  async $jsonTasksSupported() {
    return !1;
  }
  async $findExecutable(e, n, a) {}
};
o9 = J([L(0, ze), L(1, Ea), L(2, _r), L(3, Am), L(4, er), L(5, js), L(6, en), L(7, PT)], o9);
var i9 = _e("IExtHostTask");
T(), T(), T();
function U2e(e) {
  return "uri" in e && "ranges" in e && "preview" in e;
}
function w2e(e) {
  return e.folderOptions.map(n => ({
    folder: n.folder,
    excludes: n.excludes.map(a => typeof a == "string" ? a : a.pattern),
    includes: n.includes,
    useGlobalIgnoreFiles: n.useIgnoreFiles.global,
    useIgnoreFiles: n.useIgnoreFiles.local,
    useParentIgnoreFiles: n.useIgnoreFiles.parent,
    followSymlinks: n.followSymlinks,
    maxResults: e.maxResults,
    session: e.session
  }));
}
var PW = class {
  constructor(e) {
    this.provider = e;
  }
  provideFileSearchResults(e, n, a) {
    return (async () => {
      const s = w2e(n);
      return Promise.all(s.map(o => this.provider.provideFileSearchResults({
        pattern: e
      }, o, a)));
    })().then(s => ka(s).flat());
  }
};
function L2e(e) {
  return e.folderOptions.map(n => ({
    folder: n.folder,
    excludes: n.excludes.map(a => typeof a == "string" ? a : a.pattern),
    includes: n.includes,
    useGlobalIgnoreFiles: n.useIgnoreFiles.global,
    useIgnoreFiles: n.useIgnoreFiles.local,
    useParentIgnoreFiles: n.useIgnoreFiles.parent,
    followSymlinks: n.followSymlinks,
    maxResults: e.maxResults,
    previewOptions: bW(e.previewOptions),
    maxFileSize: e.maxFileSize,
    encoding: n.encoding,
    afterContext: e.surroundingContext,
    beforeContext: e.surroundingContext
  }));
}
function bW(e) {
  return {
    matchLines: e?.matchLines ?? UP.matchLines,
    charsPerLine: e?.charsPerLine ?? UP.charsPerLine
  };
}
function G2e(e) {
  if (U2e(e)) {
    const n = As(e.ranges).map((a, r) => {
      const o = As(e.preview.matches)[r];
      return {
        sourceRange: a,
        previewRange: o
      };
    });
    return new Lo(e.uri, n, e.preview.text);
  } else return new kR(e.uri, e.text, e.lineNumber);
}
var x2e = class {
  constructor(e) {
    this.provider = e;
  }
  provideTextSearchResults(e, n, a, r) {
    const s = l => {
      B2e(l) && a.report(G2e(l));
    };
    return (async () => ka(await Promise.all(L2e(n).map(l => this.provider.provideTextSearchResults(e, l, {
      report: m => s(m)
    }, r)))).reduce((l, m) => ({
      limitHit: l.limitHit || m.limitHit
    }), {
      limitHit: !1
    }))().then(l => ({
      limitHit: l.limitHit,
      message: ka(As(l.message))
    }));
  }
};
function B2e(e) {
  if (F2e(e)) {
    if (Array.isArray(e.ranges)) {
      if (!Array.isArray(e.preview.matches)) return console.warn("INVALID - A text search provider match's`ranges` and`matches` properties must have the same type."), !1;
      if (e.preview.matches.length !== e.ranges.length) return console.warn("INVALID - A text search provider match's`ranges` and`matches` properties must have the same length."), !1;
    } else if (Array.isArray(e.preview.matches)) return console.warn("INVALID - A text search provider match's`ranges` and`matches` properties must have the same length."), !1;
  }
  return !0;
}
function F2e(e) {
  return !!e.preview;
}
T();