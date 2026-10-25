BXi.properties.customize = {
  type: "string",
  deprecationMessage: D(10033, null)
}, BXi.required || (BXi.required = []), BXi.required.push("customize"), _$n.push(BXi);
var cue = Zh(WZc),
  oZs = cue.taskDescription;
oZs.required = ["label"];
var EK = oZs.properties;
EK.label = Zh(sCI), EK.command = Zh(rCI), EK.args = Zh(MOb), EK.isShellCommand = Zh($Zc), EK.dependsOn = TOb, EK.hide = Zh(wOb), EK.dependsOrder = EOb, EK.identifier = Zh(NOb), EK.type = Zh(POb), EK.presentation = Zh(sZs), EK.terminal = AOb, EK.icon = Zh(xOb), EK.group = Zh(HZc), EK.runOptions = Zh(LOb), EK.detail = IOb, EK.taskName.deprecationMessage = D(10034, null);
var aZs = Zh(oZs);
oZs.default = {
  label: "My Task",
  type: "shell",
  command: "echo Hello",
  problemMatcher: []
}, cue.showOutputType.deprecationMessage = D(10035, null), EK.echoCommand.deprecationMessage = D(10036, null), EK.suppressTaskName.deprecationMessage = D(10037, null), EK.isBuildCommand.deprecationMessage = D(10038, null), EK.isTestCommand.deprecationMessage = D(10039, null), aZs.properties.type = {
  type: "string",
  enum: ["process"],
  default: "process",
  description: D(10040, null)
}, aZs.required.push("command"), aZs.required.push("type"), _$n.push(aZs), _$n.push({
  $ref: "#/definitions/taskDescription"
});
var ymt = cue.taskRunnerConfiguration.properties,
  aCI = ymt.tasks;
aCI.items = {
  oneOf: _$n
}, ymt.inputs = nCI.definitions.inputs, cue.commandConfiguration.properties.isShellCommand = Zh($Zc), cue.commandConfiguration.properties.args = Zh(MOb), cue.options.properties.shell = {
  $ref: "#/definitions/shellConfiguration"
}, ymt.isShellCommand = Zh($Zc), ymt.type = Zh(POb), ymt.group = Zh(HZc), ymt.presentation = Zh(sZs), ymt.suppressTaskName.deprecationMessage = D(10041, null), ymt.taskSelector.deprecationMessage = D(10042, null);
var GZc = Zh(cue.taskRunnerConfiguration);
delete GZc.properties.tasks, GZc.additionalProperties = !1, cue.osSpecificTaskRunnerConfiguration = GZc, ymt.version = Zh(DOb);
var qZc = {
  oneOf: [{
    allOf: [{
      type: "object",
      required: ["version"],
      properties: {
        version: Zh(DOb),
        windows: {
          $ref: "#/definitions/osSpecificTaskRunnerConfiguration",
          description: D(10043, null)
        },
        osx: {
          $ref: "#/definitions/osSpecificTaskRunnerConfiguration",
          description: D(10044, null)
        },
        linux: {
          $ref: "#/definitions/osSpecificTaskRunnerConfiguration",
          description: D(10045, null)
        }
      }
    }, {
      $ref: "#/definitions/taskRunnerConfiguration"
    }]
  }]
};
qZc.definitions = cue;
function UOb(t, e) {
  const n = t[e].properties;
  n ? Object.keys(n).forEach(i => {
    UOb(n, i);
  }) : tCI(t[e]);
}
Object.getOwnPropertyNames(cue).forEach(t => {
  const e = t + "2";
  cue[e] = cue[t], delete cue[t], UOb(cue, e);
}), rZs(qZc);
function jOb() {
  try {
    const t = Pre.keys().map(e => "$" + e);
    cue.problemMatcherType2.oneOf[0].enum = t, cue.problemMatcherType2.oneOf[2].items.anyOf[0].enum = t;
  } catch {
    console.log("Installing problem matcher ids failed");
  }
}
Pre.onReady().then(() => {
  jOb();
});
var $Ob = qZc;
E(), gu(), qt(), WB(), PM(), Ve(), hu(), sp(), Ri(), rys(), Rr(), rb(), Eo(), Sn(), ta(), Lt(), ds(), ur(), fs(), oT(), sb(), To(), er(), zv(), id(), _d(), Gs(), kc(), Ep(), wr(), wle(), $o(), aN(), y_(), xv(), wR(), U9e(), $9e(), E();
var HOb = class {
    constructor(t, e, n) {
      this.task = t, this.resolver = e, this.trigger = n;
    }
    verify() {
      let t = !1;
      return this.trigger && this.resolvedVariables && this.workspaceFolder && this.shellLaunchConfig !== void 0 && (t = !0), t;
    }
    getVerifiedTask() {
      if (this.verify()) return {
        task: this.task,
        resolver: this.resolver,
        trigger: this.trigger,
        resolvedVariables: this.resolvedVariables,
        systemInfo: this.systemInfo,
        workspaceFolder: this.workspaceFolder,
        shellLaunchConfig: this.shellLaunchConfig
      };
      throw new Error("VerifiedTask was not checked. verify must be checked before getVerifiedTask.");
    }
  },
  O8e = class {
    constructor(t, e, n) {
      this.severity = t, this.message = e, this.code = n;
    }
  },
  b$n;
(t => {
  t.shortcut = "shortcut", t.command = "command", t.reconnect = "reconnect";
})(b$n || (b$n = {})), E(), Lt();
var lCI = {
    id: "dotnetCore",
    label: ".NET Core",
    sort: "NET Core",
    autoDetect: !1,
    description: D(10187, null),
    content: ["{", "	// See https://go.microsoft.com/fwlink/?LinkId=733558", "	// for the documentation about the tasks.json format", '	"version": "2.0.0",', '	"tasks": [', "		{", '			"label": "build",', '			"command": "dotnet",', '			"type": "shell",', '			"args": [', '				"build",', "				// Ask dotnet build to generate full paths for file names.", '				"/property:GenerateFullPaths=true",', "				// Do not generate summary otherwise it leads to duplicate errors in Problems panel", '				"/consoleloggerparameters:NoSummary"', "			],", '			"group": "build",', '			"presentation": {', '				"reveal": "silent"', "			},", '			"problemMatcher": "$msCompile"', "		}", "	]", "}"].join(`
`)
  },
  cCI = {
    id: "msbuild",
    label: "MSBuild",
    autoDetect: !1,
    description: D(10188, null),
    content: ["{", "	// See https://go.microsoft.com/fwlink/?LinkId=733558", "	// for the documentation about the tasks.json format", '	"version": "2.0.0",', '	"tasks": [', "		{", '			"label": "build",', '			"type": "shell",', '			"command": "msbuild",', '			"args": [', "				// Ask msbuild to generate full paths for file names.", '				"/property:GenerateFullPaths=true",', '				"/t:build",', "				// Do not generate summary otherwise it leads to duplicate errors in Problems panel", '				"/consoleloggerparameters:NoSummary"', "			],", '			"group": "build",', '			"presentation": {', "				// Reveal the output only if unrecognized errors occur.", '				"reveal": "silent"', "			},", "			// Use the standard MS compiler pattern to detect errors, warnings and infos", '			"problemMatcher": "$msCompile"', "		}", "	]", "}"].join(`
`)
  },
  uCI = {
    id: "externalCommand",
    label: "Others",
    autoDetect: !1,
    description: D(10189, null),
    content: ["{", "	// See https://go.microsoft.com/fwlink/?LinkId=733558", "	// for the documentation about the tasks.json format", '	"version": "2.0.0",', '	"tasks": [', "		{", '			"label": "echo",', '			"type": "shell",', '			"command": "echo Hello"', "		}", "	]", "}"].join(`
`)
  },
  dCI = {
    id: "maven",
    label: "maven",
    sort: "MVN",
    autoDetect: !1,
    description: D(10190, null),
    content: ["{", "	// See https://go.microsoft.com/fwlink/?LinkId=733558", "	// for the documentation about the tasks.json format", '	"version": "2.0.0",', '	"tasks": [', "		{", '			"label": "verify",', '			"type": "shell",', '			"command": "mvn -B verify",', '			"group": "build"', "		},", "		{", '			"label": "test",', '			"type": "shell",', '			"command": "mvn -B test",', '			"group": "test"', "		}", "	]", "}"].join(`
`)
  },
  lZs = null;
function hCI() {
  return lZs || (lZs = [lCI, cCI, dCI].sort((t, e) => (t.sort || t.label).localeCompare(e.sort || e.label)), lZs.push(uCI)), lZs;
}
E(), Lt(), sp(), Ri(), Eo(), ta(), U9e(), I3i(), $9e();
var zZc;
(t => {
  function e(n) {
    return n !== void 0 && Zo(n.type);
  }
  t.is = e;
})(zZc || (zZc = {}));
var WOb;
(t => {
  function e(n) {
    return Zo(n) ? n : o$e(n) ? n.join(" ") : Zo(n.value) ? n.value : n.value.join(" ");
  }
  t.value = e;
})(WOb || (WOb = {}));
var VZc = [];
Object.freeze(VZc);
function vIe(t, e, n) {
  const i = e[n];
  i !== void 0 && (t[n] = i);
}
function NQe(t, e, n) {
  const i = e[n];
  t[n] === void 0 && i !== void 0 && (t[n] = i);
}
function Smt(t, e, n = !1) {
  if (t == null || e === void 0) return !0;
  for (const i of e) {
    const r = t[i.property];
    if (r != null) {
      if (i.type !== void 0 && !i.type.isEmpty(r)) return !1;
      if (!Array.isArray(r) || r.length > 0 || n) return !1;
    }
  }
  return !0;
}
function KZc(t, e, n) {
  if (!e || Smt(e, n)) return t;
  if (!t || Smt(t, n)) return e;
  for (const i of n) {
    const r = i.property;
    let s;
    i.type !== void 0 ? s = i.type.assignProperties(t[r], e[r]) : s = e[r], s != null && (t[r] = s);
  }
  return t;
}
function UXi(t, e, n, i = !1) {
  if (!e || Smt(e, n)) return t;
  if (!t || Smt(t, n, i)) return e;
  for (const r of n) {
    const s = r.property;
    let o;
    r.type ? o = r.type.fillProperties(t[s], e[s]) : t[s] === void 0 && (o = e[s]), o != null && (t[s] = o);
  }
  return t;
}
function GOb(t, e, n, i) {
  if (t && Object.isFrozen(t)) return t;
  if (t == null || e === void 0 || e === null) return e != null ? Zh(e) : void 0;
  for (const r of n) {
    const s = r.property;
    if (t[s] !== void 0) continue;
    let o;
    r.type ? o = r.type.fillDefaults(t[s], i) : o = e[s], o != null && (t[s] = o);
  }
  return t;
}
function YZc(t, e) {
  if (t != null) {
    if (Object.isFrozen(t)) return t;
    for (const n of e) if (n.type) {
      const i = t[n.property];
      i && n.type.freeze(i);
    }
    return Object.freeze(t), t;
  }
}
var XZc;
(t => {
  function e(n) {
    if (!n) return Kxt.default;
    switch (n.toLowerCase()) {
      case "folderopen":
        return Kxt.folderOpen;
      case "default":
      default:
        return Kxt.default;
    }
  }
  t.fromString = e;
})(XZc || (XZc = {}));
var y$n;
(t => {
  const e = [{
    property: "reevaluateOnRerun"
  }, {
    property: "runOn"
  }, {
    property: "instanceLimit"
  }];
  function n(s) {
    return {
      reevaluateOnRerun: s ? s.reevaluateOnRerun : !0,
      runOn: s ? XZc.fromString(s.runOn) : Kxt.default,
      instanceLimit: s ? s.instanceLimit : 1
    };
  }
  t.fromConfiguration = n;
  function i(s, o) {
    return KZc(s, o, e);
  }
  t.assignProperties = i;
  function r(s, o) {
    return UXi(s, o, e);
  }
  t.fillProperties = r;
})(y$n || (y$n = {}));
var lNt;
(t => {
  const e = [{
    property: "executable"
  }, {
    property: "args"
  }, {
    property: "quoting"
  }];
  function n(c) {
    const u = c;
    return u && (Zo(u.executable) || o$e(u.args));
  }
  t.is = n;
  function i(c, u) {
    if (!n(c)) return;
    const d = {};
    return c.executable !== void 0 && (d.executable = c.executable), c.args !== void 0 && (d.args = c.args.slice()), c.quoting !== void 0 && (d.quoting = Zh(c.quoting)), d;
  }
  t.from = i;
  function r(c) {
    return Smt(c, e, !0);
  }
  t.isEmpty = r;
  function s(c, u) {
    return KZc(c, u, e);
  }
  t.assignProperties = s;
  function o(c, u) {
    return UXi(c, u, e, !0);
  }
  t.fillProperties = o;
  function a(c, u) {
    return c;
  }
  t.fillDefaults = a;
  function l(c) {
    if (c) return Object.freeze(c);
  }
  t.freeze = l;
})(lNt || (lNt = {}));
var LQe;
(t => {
  const e = [{
      property: "cwd"
    }, {
      property: "env"
    }, {
      property: "shell",
      type: lNt
    }],
    n = {
      cwd: "${workspaceFolder}"
    };
  function i(c, u) {
    const d = {};
    return c.cwd !== void 0 && (Zo(c.cwd) ? d.cwd = c.cwd : u.taskLoadIssues.push(D(10156, null, c.cwd))), c.env !== void 0 && (d.env = Zh(c.env)), d.shell = lNt.from(c.shell, u), r(d) ? void 0 : d;
  }
  t.from = i;
  function r(c) {
    return Smt(c, e);
  }
  t.isEmpty = r;
  function s(c, u) {
    if (u === void 0 || r(u)) return c;
    if (c === void 0 || r(c)) return u;
    if (vIe(c, u, "cwd"), c.env === void 0) c.env = u.env;else if (u.env !== void 0) {
      const d = Object.create(null);
      c.env !== void 0 && Object.keys(c.env).forEach(h => d[h] = c.env[h]), u.env !== void 0 && Object.keys(u.env).forEach(h => d[h] = u.env[h]), c.env = d;
    }
    return c.shell = lNt.assignProperties(c.shell, u.shell), c;
  }
  t.assignProperties = s;
  function o(c, u) {
    return UXi(c, u, e);
  }
  t.fillProperties = o;
  function a(c, u) {
    return GOb(c, n, e, u);
  }
  t.fillDefaults = a;
  function l(c) {
    return YZc(c, e);
  }
  t.freeze = l;
})(LQe || (LQe = {}));
var _Ie;
(t => {
  let e;
  (p => {
    const f = [{
      property: "echo"
    }, {
      property: "reveal"
    }, {
      property: "revealProblems"
    }, {
      property: "focus"
    }, {
      property: "panel"
    }, {
      property: "showReuseMessage"
    }, {
      property: "clear"
    }, {
      property: "group"
    }, {
      property: "close"
    }];
    function g(w, T) {
      let I,
        A,
        P,
        M,
        N,
        O,
        U,
        j,
        $,
        H = !1;
      lP(w.echoCommand) && (I = w.echoCommand, H = !0), Zo(w.showOutput) && (A = zMe.fromString(w.showOutput), H = !0);
      const W = w.presentation || w.terminal;
      if (W && (lP(W.echo) && (I = W.echo), Zo(W.reveal) && (A = zMe.fromString(W.reveal)), Zo(W.revealProblems) && (P = Lct.fromString(W.revealProblems)), lP(W.focus) && (M = W.focus), Zo(W.panel) && (N = LTe.fromString(W.panel)), lP(W.showReuseMessage) && (O = W.showReuseMessage), lP(W.clear) && (U = W.clear), Zo(W.group) && (j = W.group), lP(W.close) && ($ = W.close), H = !0), !!H) return {
        echo: I,
        reveal: A,
        revealProblems: P,
        focus: M,
        panel: N,
        showReuseMessage: O,
        clear: U,
        group: j,
        close: $
      };
    }
    p.from = g;
    function _(w, T) {
      return KZc(w, T, f);
    }
    p.assignProperties = _;
    function b(w, T) {
      return UXi(w, T, f);
    }
    p.fillProperties = b;
    function y(w, T) {
      const I = T.engine === U$.Terminal;
      return GOb(w, {
        echo: I,
        reveal: zMe.Always,
        revealProblems: Lct.Never,
        focus: !1,
        panel: LTe.Shared,
        showReuseMessage: !0,
        clear: !1
      }, f, T);
    }
    p.fillDefaults = y;
    function S(w) {
      return YZc(w, f);
    }
    p.freeze = S;
    function k(w) {
      return Smt(w, f);
    }
    p.isEmpty = k;
  })(e = t.PresentationOptions || (t.PresentationOptions = {}));
  let n;
  (p => {
    function f(g) {
      if (g != null) {
        if (Zo(g)) return g;
        if (o$e(g)) return g.join(" ");
        {
          const _ = Dct.from(g.quoting),
            b = Zo(g.value) ? g.value : o$e(g.value) ? g.value.join(" ") : void 0;
          return b ? {
            value: b,
            quoting: _
          } : void 0;
        }
      }
    }
    p.from = f;
  })(n || (n = {}));
  const i = [{
    property: "runtime"
  }, {
    property: "name"
  }, {
    property: "options",
    type: LQe
  }, {
    property: "args"
  }, {
    property: "taskSelector"
  }, {
    property: "suppressTaskName"
  }, {
    property: "presentation",
    type: e
  }];
  function r(p, f) {
    let g = s(p, f),
      _;
    return p.windows && f.platform === EC.Windows ? _ = s(p.windows, f) : p.osx && f.platform === EC.Mac ? _ = s(p.osx, f) : p.linux && f.platform === EC.Linux && (_ = s(p.linux, f)), _ && (g = l(g, _, f.schemaVersion === vye.V2_0_0)), a(g) ? void 0 : g;
  }
  t.from = r;
  function s(p, f) {
    const g = n.from(p.command);
    let _;
    Zo(p.type) && (p.type === "shell" || p.type === "process") && (_ = h5.fromString(p.type)), lP(p.isShellCommand) || lNt.is(p.isShellCommand) ? _ = h5.Shell : p.isShellCommand !== void 0 && (_ = p.isShellCommand ? h5.Shell : h5.Process);
    const b = {
      name: g,
      runtime: _,
      presentation: e.from(p, f)
    };
    if (p.args !== void 0) {
      b.args = [];
      for (const y of p.args) {
        const S = n.from(y);
        S !== void 0 ? b.args.push(S) : f.taskLoadIssues.push(D(10157, null, y ? JSON.stringify(y, void 0, 4) : "undefined"));
      }
    }
    return p.options !== void 0 && (b.options = LQe.from(p.options, f), b.options && b.options.shell === void 0 && lNt.is(p.isShellCommand) && (b.options.shell = lNt.from(p.isShellCommand, f), f.engine !== U$.Terminal && f.taskLoadIssues.push(D(10158, null)))), Zo(p.taskSelector) && (b.taskSelector = p.taskSelector), lP(p.suppressTaskName) && (b.suppressTaskName = p.suppressTaskName), a(b) ? void 0 : b;
  }
  function o(p) {
    return p && !!p.name;
  }
  t.hasCommand = o;
  function a(p) {
    return Smt(p, i);
  }
  t.isEmpty = a;
  function l(p, f, g) {
    return a(f) ? p : a(p) ? f : (vIe(p, f, "name"), vIe(p, f, "runtime"), vIe(p, f, "taskSelector"), vIe(p, f, "suppressTaskName"), f.args !== void 0 && (p.args === void 0 || g ? p.args = f.args : p.args = p.args.concat(f.args)), p.presentation = e.assignProperties(p.presentation, f.presentation), p.options = LQe.assignProperties(p.options, f.options), p);
  }
  t.assignProperties = l;
  function c(p, f) {
    return UXi(p, f, i);
  }
  t.fillProperties = c;
  function u(p, f, g) {
    if (f === void 0 || a(f)) return p;
    if (p = p || {
      name: void 0,
      runtime: void 0,
      presentation: void 0
    }, p.name === void 0) {
      NQe(p, f, "name"), NQe(p, f, "taskSelector"), NQe(p, f, "suppressTaskName");
      let _ = f.args ? f.args.slice() : [];
      !p.suppressTaskName && g && (p.taskSelector !== void 0 ? _.push(p.taskSelector + g) : _.push(g)), p.args && (_ = _.concat(p.args)), p.args = _;
    }
    return NQe(p, f, "runtime"), p.presentation = e.fillProperties(p.presentation, f.presentation), p.options = LQe.fillProperties(p.options, f.options), p;
  }
  t.fillGlobals = u;
  function d(p, f) {
    !p || Object.isFrozen(p) || (p.name !== void 0 && p.runtime === void 0 && (p.runtime = h5.Process), p.presentation = e.fillDefaults(p.presentation, f), a(p) || (p.options = LQe.fillDefaults(p.options, f)), p.args === void 0 && (p.args = VZc), p.suppressTaskName === void 0 && (p.suppressTaskName = f.schemaVersion === vye.V2_0_0));
  }
  t.fillDefaults = d;
  function h(p) {
    return YZc(p, i);
  }
  t.freeze = h;
})(_Ie || (_Ie = {}));
var S$n;
(t => {
  function e(o, a) {
    const l = Object.create(null);
    return Array.isArray(o) && o.forEach(c => {
      const u = new MZc(a.problemReporter).parse(c);
      mOb(u) ? l[u.name] = u : a.problemReporter.error(D(10159, null, JSON.stringify(c, void 0, 4)));
    }), l;
  }
  t.namedFrom = e;
  function n(o, a) {
    let l = {};
    return o.windows && o.windows.problemMatcher && a.platform === EC.Windows ? l = i(o.windows.problemMatcher, a) : o.osx && o.osx.problemMatcher && a.platform === EC.Mac ? l = i(o.osx.problemMatcher, a) : o.linux && o.linux.problemMatcher && a.platform === EC.Linux ? l = i(o.linux.problemMatcher, a) : o.problemMatcher && (l = i(o.problemMatcher, a)), l;
  }
  t.fromWithOsConfig = n;
  function i(o, a) {
    const l = [];
    if (o === void 0) return {
      value: l
    };
    const c = [];
    function u(h) {
      h.value && l.push(h.value), h.errors && c.push(...h.errors);
    }
    const d = r(o);
    if (d === 0) {
      const h = D(10160, null, JSON.stringify(o, null, 4));
      a.problemReporter.warn(h);
    } else d === 1 || d === 2 ? u(s(o, a)) : d === 3 && o.forEach(p => {
      u(s(p, a));
    });
    return {
      value: l,
      errors: c
    };
  }
  t.from = i;
  function r(o) {
    return Zo(o) ? 1 : Array.isArray(o) ? 3 : Dv(o) ? 0 : 2;
  }
  function s(o, a) {
    if (Zo(o)) {
      let l = o;
      if (l.length > 1 && l[0] === "$") {
        l = l.substring(1);
        const c = Pre.get(l);
        if (c) return {
          value: Zh(c)
        };
        let u = a.namedProblemMatchers[l];
        if (u) return u = Zh(u), delete u.name, {
          value: u
        };
      }
      return {
        errors: [D(10161, null, o)]
      };
    } else {
      const l = o;
      return {
        value: new MZc(a.problemReporter).parse(l)
      };
    }
  }
})(S$n || (S$n = {}));
var k$n;
(t => {
  function e(i) {
    if (i !== void 0) {
      if (Zo(i) && GO.is(i)) return {
        _id: i,
        isDefault: !1
      };
      if (Zo(i.kind) && GO.is(i.kind)) {
        const r = i.kind,
          s = Dv(i.isDefault) ? !1 : i.isDefault;
        return {
          _id: r,
          isDefault: s
        };
      }
    }
  }
  t.from = e;
  function n(i) {
    return Zo(i) ? i : i.isDefault ? {
      kind: i._id,
      isDefault: i.isDefault
    } : i._id;
  }
  t.to = n;
})(k$n || (k$n = {}));
var cZs;
(t => {
  function e(i, r) {
    switch (r) {
      case 2:
        return zVe;
      case 0:
        return i.workspaceFolder.uri;
      default:
        return i.workspace && i.workspace.configuration ? i.workspace.configuration : i.workspaceFolder.uri;
    }
  }
  function n(i, r, s) {
    return Zo(i) ? {
      uri: e(r, s),
      task: i
    } : zZc.is(i) ? {
      uri: e(r, s),
      task: Oct.createTaskIdentifier(i, r.problemReporter)
    } : void 0;
  }
  t.from = n;
})(cZs || (cZs = {}));
var QZc;
(t => {
  function e(n) {
    switch (n) {
      case UDn.sequence:
        return UDn.sequence;
      case UDn.parallel:
      default:
        return UDn.parallel;
    }
  }
  t.from = e;
})(QZc || (QZc = {}));
var uZs;
(t => {
  const e = [{
    property: "name"
  }, {
    property: "identifier"
  }, {
    property: "group"
  }, {
    property: "isBackground"
  }, {
    property: "promptOnClose"
  }, {
    property: "dependsOn"
  }, {
    property: "presentation",
    type: _Ie.PresentationOptions
  }, {
    property: "problemMatchers"
  }, {
    property: "options"
  }, {
    property: "icon"
  }, {
    property: "hide"
  }];
  function n(r, s, o, a, l) {
    if (!r) return {};
    const c = {};
    if (l) for (const d of Object.keys(l)) r[d] !== void 0 && (c[d] = Zh(r[d]));
    if (Zo(r.taskName) && (c.name = r.taskName), Zo(r.label) && s.schemaVersion === vye.V2_0_0 && (c.name = r.label), Zo(r.identifier) && (c.identifier = r.identifier), c.icon = r.icon, c.hide = r.hide, r.isBackground !== void 0 && (c.isBackground = !!r.isBackground), r.promptOnClose !== void 0 && (c.promptOnClose = !!r.promptOnClose), c.group = k$n.from(r.group), r.dependsOn !== void 0) if (Array.isArray(r.dependsOn)) c.dependsOn = r.dependsOn.reduce((d, h) => {
      const p = cZs.from(h, s, a);
      return p && d.push(p), d;
    }, []);else {
      const d = cZs.from(r.dependsOn, s, a);
      c.dependsOn = d ? [d] : void 0;
    }
    c.dependsOrder = QZc.from(r.dependsOrder), o && (r.presentation !== void 0 || r.terminal !== void 0) && (c.presentation = _Ie.PresentationOptions.from(r, s)), o && r.options !== void 0 && (c.options = LQe.from(r.options, s));
    const u = S$n.fromWithOsConfig(r, s);
    return u.value !== void 0 && (c.problemMatchers = u.value), r.detail && (c.detail = r.detail), i(c) ? {} : {
      value: c,
      errors: u.errors
    };
  }
  t.from = n;
  function i(r) {
    return Smt(r, e);
  }
  t.isEmpty = i;
})(uZs || (uZs = {}));
var w$n = "Workspace",
  ZZc;
(t => {
  const e = "grunt.",
    n = "jake.",
    i = "gulp.",
    r = "vscode.npm.",
    s = "vscode.typescript.";
  function o(a, l, c, u, d) {
    if (!a) return;
    const h = a.type,
      p = a.customize;
    if (!h && !p) {
      l.problemReporter.error(D(10162, null, JSON.stringify(a, null, 4)));
      return;
    }
    const f = h ? d?.get?.(h) || B9e.get(h) : void 0;
    if (!f) {
      const w = D(10163, null, h);
      l.problemReporter.error(w);
      return;
    }
    let g;
    if (Zo(p) ? p.indexOf(e) === 0 ? g = {
      type: "grunt",
      task: p.substring(e.length)
    } : p.indexOf(n) === 0 ? g = {
      type: "jake",
      task: p.substring(n.length)
    } : p.indexOf(i) === 0 ? g = {
      type: "gulp",
      task: p.substring(i.length)
    } : p.indexOf(r) === 0 ? g = {
      type: "npm",
      script: p.substring(r.length + 4)
    } : p.indexOf(s) === 0 && (g = {
      type: "typescript",
      tsconfig: p.substring(s.length + 6)
    }) : Zo(a.type) && (g = a), g === void 0) {
      l.problemReporter.error(D(10164, null, JSON.stringify(a, void 0, 0)));
      return;
    }
    const _ = Oct.createTaskIdentifier(g, l.problemReporter);
    if (_ === void 0) {
      l.problemReporter.error(D(10165, null, JSON.stringify(a, void 0, 0)));
      return;
    }
    const b = {
      workspaceFolder: l.workspaceFolder,
      file: ".vscode/tasks.json",
      index: c,
      element: a
    };
    let y;
    switch (u) {
      case 2:
        {
          y = {
            kind: iw.User,
            config: b,
            label: w$n
          };
          break;
        }
      case 1:
        {
          y = {
            kind: iw.WorkspaceFile,
            config: b,
            label: w$n
          };
          break;
        }
      default:
        {
          y = {
            kind: iw.Workspace,
            config: b,
            label: w$n
          };
          break;
        }
    }
    const S = new LX(`${f.extensionId}.${_._key}`, y, void 0, h, _, y$n.fromConfiguration(a.runOptions), {
        hide: a.hide
      }),
      k = uZs.from(a, l, !0, u, f.properties);
    if (S.addTaskLoadMessages(k.errors), k.value) {
      if (S.configurationProperties = Object.assign(S.configurationProperties, k.value), S.configurationProperties.name) S._label = S.configurationProperties.name;else {
        let w = S.configures.type;
        if (f.required && f.required.length > 0) for (const T of f.required) {
          const I = S.configures[T];
          if (I) {
            w = w + ": " + I;
            break;
          }
        }
        S._label = w;
      }
      S.configurationProperties.identifier || (S.configurationProperties.identifier = _._key);
    }
    return S;
  }
  t.from = o;
})(ZZc || (ZZc = {}));
var cNt;
(t => {
  function e(s, o, a, l) {
    if (!s) return;
    let c = s.type;
    if (c == null && (c = Nct), c !== Nct && c !== "shell" && c !== "process") {
      o.problemReporter.error(D(10166, null, JSON.stringify(s, null, 4)));
      return;
    }
    let u = s.taskName;
    if (Zo(s.label) && o.schemaVersion === vye.V2_0_0 && (u = s.label), !u) {
      o.problemReporter.error(D(10167, null, JSON.stringify(s, null, 4)));
      return;
    }
    let d;
    switch (l) {
      case 2:
        {
          d = {
            kind: iw.User,
            config: {
              index: a,
              element: s,
              file: ".vscode/tasks.json",
              workspaceFolder: o.workspaceFolder
            },
            label: w$n
          };
          break;
        }
      case 1:
        {
          d = {
            kind: iw.WorkspaceFile,
            config: {
              index: a,
              element: s,
              file: ".vscode/tasks.json",
              workspaceFolder: o.workspaceFolder,
              workspace: o.workspace
            },
            label: w$n
          };
          break;
        }
      default:
        {
          d = {
            kind: iw.Workspace,
            config: {
              index: a,
              element: s,
              file: ".vscode/tasks.json",
              workspaceFolder: o.workspaceFolder
            },
            label: w$n
          };
          break;
        }
    }
    const h = new sx(o.uuidMap.getUUID(u), d, u, Nct, void 0, !1, y$n.fromConfiguration(s.runOptions), {
        name: u,
        identifier: u
      }),
      p = uZs.from(s, o, !1, l);
    if (h.addTaskLoadMessages(p.errors), p.value && (h.configurationProperties = Object.assign(h.configurationProperties, p.value)), !0) {
      const _ = s;
      h.configurationProperties.isBackground === void 0 && _.isWatching !== void 0 && (h.configurationProperties.isBackground = !!_.isWatching), h.configurationProperties.group === void 0 && (_.isBuildCommand === !0 ? h.configurationProperties.group = GO.Build : _.isTestCommand === !0 && (h.configurationProperties.group = GO.Test));
    }
    const g = _Ie.from(s, o);
    return g && (h.command = g), s.command !== void 0 && (g.suppressTaskName = !0), h;
  }
  t.from = e;
  function n(s, o) {
    (_Ie.hasCommand(s.command) || s.configurationProperties.dependsOn === void 0) && (s.command = _Ie.fillGlobals(s.command, o.command, s.configurationProperties.name)), s.configurationProperties.problemMatchers === void 0 && o.problemMatcher !== void 0 && (s.configurationProperties.problemMatchers = Zh(o.problemMatcher), s.hasDefinedMatchers = !0), s.configurationProperties.promptOnClose === void 0 && s.configurationProperties.isBackground === void 0 && o.promptOnClose !== void 0 && (s.configurationProperties.promptOnClose = o.promptOnClose);
  }
  t.fillGlobals = n;
  function i(s, o) {
    _Ie.fillDefaults(s.command, o), s.configurationProperties.promptOnClose === void 0 && (s.configurationProperties.promptOnClose = s.configurationProperties.isBackground !== void 0 ? !s.configurationProperties.isBackground : !0), s.configurationProperties.isBackground === void 0 && (s.configurationProperties.isBackground = !1), s.configurationProperties.problemMatchers === void 0 && (s.configurationProperties.problemMatchers = VZc);
  }
  t.fillDefaults = i;
  function r(s, o) {
    const a = new sx(o._id, Object.assign({}, o._source, {
      customizes: s.defines
    }), o.configurationProperties.name || s._label, Nct, s.command, !1, s.runOptions, {
      name: o.configurationProperties.name || s.configurationProperties.name,
      identifier: o.configurationProperties.identifier || s.configurationProperties.identifier,
      icon: o.configurationProperties.icon,
      hide: o.configurationProperties.hide
    });
    a.addTaskLoadMessages(o.taskLoadMessages);
    const l = a.configurationProperties;
    vIe(l, o.configurationProperties, "group"), vIe(l, o.configurationProperties, "isBackground"), vIe(l, o.configurationProperties, "dependsOn"), vIe(l, o.configurationProperties, "problemMatchers"), vIe(l, o.configurationProperties, "promptOnClose"), vIe(l, o.configurationProperties, "detail"), a.command.presentation = _Ie.PresentationOptions.assignProperties(a.command.presentation, o.configurationProperties.presentation), a.command.options = LQe.assignProperties(a.command.options, o.configurationProperties.options), a.runOptions = y$n.assignProperties(a.runOptions, o.runOptions);
    const c = s.configurationProperties;
    return NQe(l, c, "group"), NQe(l, c, "isBackground"), NQe(l, c, "dependsOn"), NQe(l, c, "problemMatchers"), NQe(l, c, "promptOnClose"), NQe(l, c, "detail"), a.command.presentation = _Ie.PresentationOptions.fillProperties(a.command.presentation, c.presentation), a.command.options = LQe.fillProperties(a.command.options, c.options), a.runOptions = y$n.fillProperties(a.runOptions, s.runOptions), s.hasDefinedMatchers === !0 && (a.hasDefinedMatchers = !0), a;
  }
  t.createCustomTask = r;
})(cNt || (cNt = {}));
var hon;
(t => {
  function e(s) {
    const o = s.type;
    return s.customize === void 0 && (o == null || o === Nct || o === "shell" || o === "process");
  }
  const n = {
    shell: jDn,
    process: M3i
  };
  function i(s, o, a, l, c) {
    const u = {
      custom: [],
      configured: []
    };
    if (!s) return u;
    const d = {
        task: void 0,
        rank: -1
      },
      h = {
        task: void 0,
        rank: -1
      },
      p = a.schemaVersion === vye.V2_0_0,
      f = Zh(a.taskLoadIssues);
    for (let b = 0; b < s.length; b++) {
      const y = s[b],
        S = y.type ? c?.get?.(y.type) || B9e.get(y.type) : void 0;
      let k = !1;
      if (S && S.when && !a.contextKeyService.contextMatchesRules(S.when)) k = !0;else if (!S && y.type) {
        for (const w of Object.keys(n)) if (y.type === w) {
          k = !jDn.evaluate(a.contextKeyService.getContext(null));
          break;
        }
      }
      if (k) {
        a.problemReporter.info(D(10168, null, y.type));
        continue;
      }
      if (e(y)) {
        const w = cNt.from(y, a, b, l);
        if (w) {
          if (cNt.fillGlobals(w, o), cNt.fillDefaults(w, a), p) {
            if ((w.command === void 0 || w.command.name === void 0) && (w.configurationProperties.dependsOn === void 0 || w.configurationProperties.dependsOn.length === 0)) {
              a.problemReporter.error(D(10169, null, w.configurationProperties.name, JSON.stringify(y, void 0, 4)));
              continue;
            }
          } else if (w.command === void 0 || w.command.name === void 0) {
            a.problemReporter.warn(D(10170, null, w.configurationProperties.name, JSON.stringify(y, void 0, 4)));
            continue;
          }
          w.configurationProperties.group === GO.Build && d.rank < 2 ? (d.task = w, d.rank = 2) : w.configurationProperties.group === GO.Test && h.rank < 2 ? (h.task = w, h.rank = 2) : w.configurationProperties.name === "build" && d.rank < 1 ? (d.task = w, d.rank = 1) : w.configurationProperties.name === "test" && h.rank < 1 && (h.task = w, h.rank = 1), w.addTaskLoadMessages(a.taskLoadIssues), u.custom.push(w);
        }
      } else {
        const w = ZZc.from(y, a, b, l, c);
        w && (w.addTaskLoadMessages(a.taskLoadIssues), u.configured.push(w));
      }
      a.taskLoadIssues = Zh(f);
    }
    const g = Zo(d.task?.configurationProperties.group) ? d.task?.configurationProperties.group : d.task?.configurationProperties.group?._id,
      _ = Zo(h.task?.configurationProperties.group) ? h.task?.configurationProperties.group : h.task?.configurationProperties.group?._id;
    return g !== GO.Build._id && d.rank > -1 && d.rank < 2 && d.task ? d.task.configurationProperties.group = GO.Build : _ !== GO.Test._id && h.rank > -1 && h.rank < 2 && h.task && (h.task.configurationProperties.group = GO.Test), u;
  }
  t.from = i;
  function r(s, o) {
    if (o === void 0 || o.length === 0) return s;
    if (s === void 0 || s.length === 0) return o;
    if (o) {
      const a = Object.create(null);
      s.forEach(c => {
        a[c.configurationProperties.name] = c;
      }), o.forEach(c => {
        a[c.configurationProperties.name] = c;
      });
      const l = [];
      s.forEach(c => {
        l.push(a[c.configurationProperties.name]), delete a[c.configurationProperties.name];
      }), Object.keys(a).forEach(c => l.push(a[c])), s = l;
    }
    return s;
  }
  t.assignTasks = r;
})(hon || (hon = {}));
var JZc;
(t => {
  function e(a, l) {
    let c = n(a, l),
      u;
    a.windows && l.platform === EC.Windows ? u = n(a.windows, l) : a.osx && l.platform === EC.Mac ? u = n(a.osx, l) : a.linux && l.platform === EC.Linux && (u = n(a.linux, l)), u && (c = t.assignProperties(c, u));
    const d = _Ie.from(a, l);
    return d && (c.command = d), t.fillDefaults(c, l), t.freeze(c), c;
  }
  t.from = e;
  function n(a, l) {
    const c = {};
    return a.suppressTaskName !== void 0 && (c.suppressTaskName = !!a.suppressTaskName), a.promptOnClose !== void 0 && (c.promptOnClose = !!a.promptOnClose), a.problemMatcher && (c.problemMatcher = S$n.from(a.problemMatcher, l).value), c;
  }
  t.fromBase = n;
  function i(a) {
    return !a || a.command === void 0 && a.promptOnClose === void 0 && a.suppressTaskName === void 0;
  }
  t.isEmpty = i;
  function r(a, l) {
    return i(l) ? a : i(a) ? l : (vIe(a, l, "promptOnClose"), vIe(a, l, "suppressTaskName"), a);
  }
  t.assignProperties = r;
  function s(a, l) {
    a && (_Ie.fillDefaults(a.command, l), a.suppressTaskName === void 0 && (a.suppressTaskName = l.schemaVersion === vye.V2_0_0), a.promptOnClose === void 0 && (a.promptOnClose = !0));
  }
  t.fillDefaults = s;
  function o(a) {
    Object.freeze(a), a.command && _Ie.freeze(a.command);
  }
  t.freeze = o;
})(JZc || (JZc = {}));
var C$n;
(t => {
  function e(n) {
    const i = n.runner || n._runner;
    let r;
    if (i) switch (i) {
      case "terminal":
        r = U$.Terminal;
        break;
      case "process":
        r = U$.Process;
        break;
    }
    const s = jXi.from(n);
    if (s === vye.V0_1_0) return r || U$.Process;
    if (s === vye.V2_0_0) return U$.Terminal;
    throw new Error("Shouldn't happen.");
  }
  t.from = e;
})(C$n || (C$n = {}));
var jXi;
(t => {
  const e = vye.V2_0_0;
  function n(i) {
    const r = i.version;
    if (!r) return e;
    switch (r) {
      case "0.1.0":
        return vye.V0_1_0;
      case "2.0.0":
        return vye.V2_0_0;
      default:
        return e;
    }
  }
  t.from = n;
})(jXi || (jXi = {}));