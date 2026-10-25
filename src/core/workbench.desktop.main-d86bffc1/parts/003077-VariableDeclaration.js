var SBm = class {
    constructor(e, t, n) {
      this.task = e, this.resolver = t, this.trigger = n;
    }
    verify() {
      let e = !1;
      return this.trigger && this.resolvedVariables && this.workspaceFolder && this.shellLaunchConfig !== void 0 && (e = !0), e;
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
  Rxe = class {
    constructor(e, t, n) {
      this.severity = e, this.message = t, this.code = n;
    }
  },
  Lsn;
(e => {
  e.shortcut = "shortcut", e.command = "command", e.reconnect = "reconnect";
})(Lsn || (Lsn = {})), I(), ut();
var SAk = {
    id: "dotnetCore",
    label: ".NET Core",
    sort: "NET Core",
    autoDetect: !1,
    description: k(10187, null),
    content: ["{", "	// See https://go.microsoft.com/fwlink/?LinkId=733558", "	// for the documentation about the tasks.json format", '	"version": "2.0.0",', '	"tasks": [', "		{", '			"label": "build",', '			"command": "dotnet",', '			"type": "shell",', '			"args": [', '				"build",', "				// Ask dotnet build to generate full paths for file names.", '				"/property:GenerateFullPaths=true",', "				// Do not generate summary otherwise it leads to duplicate errors in Problems panel", '				"/consoleloggerparameters:NoSummary"', "			],", '			"group": "build",', '			"presentation": {', '				"reveal": "silent"', "			},", '			"problemMatcher": "$msCompile"', "		}", "	]", "}"].join(`
`)
  },
  kAk = {
    id: "msbuild",
    label: "MSBuild",
    autoDetect: !1,
    description: k(10188, null),
    content: ["{", "	// See https://go.microsoft.com/fwlink/?LinkId=733558", "	// for the documentation about the tasks.json format", '	"version": "2.0.0",', '	"tasks": [', "		{", '			"label": "build",', '			"type": "shell",', '			"command": "msbuild",', '			"args": [', "				// Ask msbuild to generate full paths for file names.", '				"/property:GenerateFullPaths=true",', '				"/t:build",', "				// Do not generate summary otherwise it leads to duplicate errors in Problems panel", '				"/consoleloggerparameters:NoSummary"', "			],", '			"group": "build",', '			"presentation": {', "				// Reveal the output only if unrecognized errors occur.", '				"reveal": "silent"', "			},", "			// Use the standard MS compiler pattern to detect errors, warnings and infos", '			"problemMatcher": "$msCompile"', "		}", "	]", "}"].join(`
`)
  },
  wAk = {
    id: "externalCommand",
    label: "Others",
    autoDetect: !1,
    description: k(10189, null),
    content: ["{", "	// See https://go.microsoft.com/fwlink/?LinkId=733558", "	// for the documentation about the tasks.json format", '	"version": "2.0.0",', '	"tasks": [', "		{", '			"label": "echo",', '			"type": "shell",', '			"command": "echo Hello"', "		}", "	]", "}"].join(`
`)
  },
  CAk = {
    id: "maven",
    label: "maven",
    sort: "MVN",
    autoDetect: !1,
    description: k(10190, null),
    content: ["{", "	// See https://go.microsoft.com/fwlink/?LinkId=733558", "	// for the documentation about the tasks.json format", '	"version": "2.0.0",', '	"tasks": [', "		{", '			"label": "verify",', '			"type": "shell",', '			"command": "mvn -B verify",', '			"group": "build"', "		},", "		{", '			"label": "test",', '			"type": "shell",', '			"command": "mvn -B test",', '			"group": "test"', "		}", "	]", "}"].join(`
`)
  },
  _Ar = null;
function TAk() {
  return _Ar || (_Ar = [SAk, kAk, CAk].sort((e, t) => (e.sort || e.label).localeCompare(t.sort || t.label)), _Ar.push(wAk)), _Ar;
}
I(), ut(), bu(), qn(), Ir(), eo();
var CDa;
(e => {
  function t(n) {
    return n !== void 0 && ns(n.type);
  }
  e.is = t;
})(CDa || (CDa = {}));
var kBm;
(e => {
  function t(n) {
    return ns(n) ? n : XRe(n) ? n.join(" ") : ns(n.value) ? n.value : n.value.join(" ");
  }
  e.value = t;
})(kBm || (kBm = {}));
var TDa = [];
Object.freeze(TDa);
function Kme(e, t, n) {
  const i = t[n];
  i !== void 0 && (e[n] = i);
}
function OFe(e, t, n) {
  const i = t[n];
  e[n] === void 0 && i !== void 0 && (e[n] = i);
}
function xje(e, t, n = !1) {
  if (e == null || t === void 0) return !0;
  for (const i of t) {
    const r = e[i.property];
    if (r != null) {
      if (i.type !== void 0 && !i.type.isEmpty(r)) return !1;
      if (!Array.isArray(r) || r.length > 0 || n) return !1;
    }
  }
  return !0;
}
function EDa(e, t, n) {
  if (!t || xje(t, n)) return e;
  if (!e || xje(e, n)) return t;
  for (const i of n) {
    const r = i.property;
    let s;
    i.type !== void 0 ? s = i.type.assignProperties(e[r], t[r]) : s = t[r], s != null && (e[r] = s);
  }
  return e;
}
function zQn(e, t, n, i = !1) {
  if (!t || xje(t, n)) return e;
  if (!e || xje(e, n, i)) return t;
  for (const r of n) {
    const s = r.property;
    let o;
    r.type ? o = r.type.fillProperties(e[s], t[s]) : e[s] === void 0 && (o = t[s]), o != null && (e[s] = o);
  }
  return e;
}
function wBm(e, t, n, i) {
  if (e && Object.isFrozen(e)) return e;
  if (e == null || t === void 0 || t === null) return t != null ? lu(t) : void 0;
  for (const r of n) {
    const s = r.property;
    if (e[s] !== void 0) continue;
    let o;
    r.type ? o = r.type.fillDefaults(e[s], i) : o = t[s], o != null && (e[s] = o);
  }
  return e;
}
function IDa(e, t) {
  if (e != null) {
    if (Object.isFrozen(e)) return e;
    for (const n of t) if (n.type) {
      const i = e[n.property];
      i && n.type.freeze(i);
    }
    return Object.freeze(e), e;
  }
}
var xDa;
(e => {
  function t(n) {
    if (!n) return dxt.default;
    switch (n.toLowerCase()) {
      case "folderopen":
        return dxt.folderOpen;
      case "default":
      default:
        return dxt.default;
    }
  }
  e.fromString = t;
})(xDa || (xDa = {}));
var Nsn;
(e => {
  const t = [{
    property: "reevaluateOnRerun"
  }, {
    property: "runOn"
  }, {
    property: "instanceLimit"
  }];
  function n(s) {
    return {
      reevaluateOnRerun: s ? s.reevaluateOnRerun : !0,
      runOn: s ? xDa.fromString(s.runOn) : dxt.default,
      instanceLimit: s ? s.instanceLimit : 1
    };
  }
  e.fromConfiguration = n;
  function i(s, o) {
    return EDa(s, o, t);
  }
  e.assignProperties = i;
  function r(s, o) {
    return zQn(s, o, t);
  }
  e.fillProperties = r;
})(Nsn || (Nsn = {}));
var ilt;
(e => {
  const t = [{
    property: "executable"
  }, {
    property: "args"
  }, {
    property: "quoting"
  }];
  function n(l) {
    const u = l;
    return u && (ns(u.executable) || XRe(u.args));
  }
  e.is = n;
  function i(l, u) {
    if (!n(l)) return;
    const h = {};
    return l.executable !== void 0 && (h.executable = l.executable), l.args !== void 0 && (h.args = l.args.slice()), l.quoting !== void 0 && (h.quoting = lu(l.quoting)), h;
  }
  e.from = i;
  function r(l) {
    return xje(l, t, !0);
  }
  e.isEmpty = r;
  function s(l, u) {
    return EDa(l, u, t);
  }
  e.assignProperties = s;
  function o(l, u) {
    return zQn(l, u, t, !0);
  }
  e.fillProperties = o;
  function a(l, u) {
    return l;
  }
  e.fillDefaults = a;
  function c(l) {
    if (l) return Object.freeze(l);
  }
  e.freeze = c;
})(ilt || (ilt = {}));
var FFe;
(e => {
  const t = [{
      property: "cwd"
    }, {
      property: "env"
    }, {
      property: "shell",
      type: ilt
    }],
    n = {
      cwd: "${workspaceFolder}"
    };
  function i(l, u) {
    const h = {};
    return l.cwd !== void 0 && (ns(l.cwd) ? h.cwd = l.cwd : u.taskLoadIssues.push(k(10156, null, l.cwd))), l.env !== void 0 && (h.env = lu(l.env)), h.shell = ilt.from(l.shell, u), r(h) ? void 0 : h;
  }
  e.from = i;
  function r(l) {
    return xje(l, t);
  }
  e.isEmpty = r;
  function s(l, u) {
    if (u === void 0 || r(u)) return l;
    if (l === void 0 || r(l)) return u;
    if (Kme(l, u, "cwd"), l.env === void 0) l.env = u.env;else if (u.env !== void 0) {
      const h = Object.create(null);
      l.env !== void 0 && Object.keys(l.env).forEach(p => h[p] = l.env[p]), u.env !== void 0 && Object.keys(u.env).forEach(p => h[p] = u.env[p]), l.env = h;
    }
    return l.shell = ilt.assignProperties(l.shell, u.shell), l;
  }
  e.assignProperties = s;
  function o(l, u) {
    return zQn(l, u, t);
  }
  e.fillProperties = o;
  function a(l, u) {
    return wBm(l, n, t, u);
  }
  e.fillDefaults = a;
  function c(l) {
    return IDa(l, t);
  }
  e.freeze = c;
})(FFe || (FFe = {}));
var Yme;
(e => {
  let t;
  (g => {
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
    function v(A, M) {
      let D,
        L,
        O,
        F,
        H,
        B,
        G,
        j,
        q,
        z = !1;
      kI(A.echoCommand) && (D = A.echoCommand, z = !0), ns(A.showOutput) && (L = TIe.fromString(A.showOutput), z = !0);
      const Y = A.presentation || A.terminal;
      if (Y && (kI(Y.echo) && (D = Y.echo), ns(Y.reveal) && (L = TIe.fromString(Y.reveal)), ns(Y.revealProblems) && (O = kot.fromString(Y.revealProblems)), kI(Y.focus) && (F = Y.focus), ns(Y.panel) && (H = hSe.fromString(Y.panel)), kI(Y.showReuseMessage) && (B = Y.showReuseMessage), kI(Y.clear) && (G = Y.clear), ns(Y.group) && (j = Y.group), kI(Y.close) && (q = Y.close), z = !0), !!z) return {
        echo: D,
        reveal: L,
        revealProblems: O,
        focus: F,
        panel: H,
        showReuseMessage: B,
        clear: G,
        group: j,
        close: q
      };
    }
    g.from = v;
    function b(A, M) {
      return EDa(A, M, f);
    }
    g.assignProperties = b;
    function y(A, M) {
      return zQn(A, M, f);
    }
    g.fillProperties = y;
    function w(A, M) {
      const D = M.engine === B4.Terminal;
      return wBm(A, {
        echo: D,
        reveal: TIe.Always,
        revealProblems: kot.Never,
        focus: !1,
        panel: hSe.Shared,
        showReuseMessage: !0,
        clear: !1
      }, f, M);
    }
    g.fillDefaults = w;
    function E(A) {
      return IDa(A, f);
    }
    g.freeze = E;
    function x(A) {
      return xje(A, f);
    }
    g.isEmpty = x;
  })(t = e.PresentationOptions || (e.PresentationOptions = {}));
  let n;
  (g => {
    function f(v) {
      if (v != null) {
        if (ns(v)) return v;
        if (XRe(v)) return v.join(" ");
        {
          const b = yot.from(v.quoting),
            y = ns(v.value) ? v.value : XRe(v.value) ? v.value.join(" ") : void 0;
          return y ? {
            value: y,
            quoting: b
          } : void 0;
        }
      }
    }
    g.from = f;
  })(n || (n = {}));
  const i = [{
    property: "runtime"
  }, {
    property: "name"
  }, {
    property: "options",
    type: FFe
  }, {
    property: "args"
  }, {
    property: "taskSelector"
  }, {
    property: "suppressTaskName"
  }, {
    property: "presentation",
    type: t
  }];
  function r(g, f) {
    let v = s(g, f),
      b;
    return g.windows && f.platform === dS.Windows ? b = s(g.windows, f) : g.osx && f.platform === dS.Mac ? b = s(g.osx, f) : g.linux && f.platform === dS.Linux && (b = s(g.linux, f)), b && (v = c(v, b, f.schemaVersion === Zpe.V2_0_0)), a(v) ? void 0 : v;
  }
  e.from = r;
  function s(g, f) {
    const v = n.from(g.command);
    let b;
    ns(g.type) && (g.type === "shell" || g.type === "process") && (b = zF.fromString(g.type)), kI(g.isShellCommand) || ilt.is(g.isShellCommand) ? b = zF.Shell : g.isShellCommand !== void 0 && (b = g.isShellCommand ? zF.Shell : zF.Process);
    const y = {
      name: v,
      runtime: b,
      presentation: t.from(g, f)
    };
    if (g.args !== void 0) {
      y.args = [];
      for (const w of g.args) {
        const E = n.from(w);
        E !== void 0 ? y.args.push(E) : f.taskLoadIssues.push(k(10157, null, w ? JSON.stringify(w, void 0, 4) : "undefined"));
      }
    }
    return g.options !== void 0 && (y.options = FFe.from(g.options, f), y.options && y.options.shell === void 0 && ilt.is(g.isShellCommand) && (y.options.shell = ilt.from(g.isShellCommand, f), f.engine !== B4.Terminal && f.taskLoadIssues.push(k(10158, null)))), ns(g.taskSelector) && (y.taskSelector = g.taskSelector), kI(g.suppressTaskName) && (y.suppressTaskName = g.suppressTaskName), a(y) ? void 0 : y;
  }
  function o(g) {
    return g && !!g.name;
  }
  e.hasCommand = o;
  function a(g) {
    return xje(g, i);
  }
  e.isEmpty = a;
  function c(g, f, v) {
    return a(f) ? g : a(g) ? f : (Kme(g, f, "name"), Kme(g, f, "runtime"), Kme(g, f, "taskSelector"), Kme(g, f, "suppressTaskName"), f.args !== void 0 && (g.args === void 0 || v ? g.args = f.args : g.args = g.args.concat(f.args)), g.presentation = t.assignProperties(g.presentation, f.presentation), g.options = FFe.assignProperties(g.options, f.options), g);
  }
  e.assignProperties = c;
  function l(g, f) {
    return zQn(g, f, i);
  }
  e.fillProperties = l;
  function u(g, f, v) {
    if (f === void 0 || a(f)) return g;
    if (g = g || {
      name: void 0,
      runtime: void 0,
      presentation: void 0
    }, g.name === void 0) {
      OFe(g, f, "name"), OFe(g, f, "taskSelector"), OFe(g, f, "suppressTaskName");
      let b = f.args ? f.args.slice() : [];
      !g.suppressTaskName && v && (g.taskSelector !== void 0 ? b.push(g.taskSelector + v) : b.push(v)), g.args && (b = b.concat(g.args)), g.args = b;
    }
    return OFe(g, f, "runtime"), g.presentation = t.fillProperties(g.presentation, f.presentation), g.options = FFe.fillProperties(g.options, f.options), g;
  }
  e.fillGlobals = u;
  function h(g, f) {
    !g || Object.isFrozen(g) || (g.name !== void 0 && g.runtime === void 0 && (g.runtime = zF.Process), g.presentation = t.fillDefaults(g.presentation, f), a(g) || (g.options = FFe.fillDefaults(g.options, f)), g.args === void 0 && (g.args = TDa), g.suppressTaskName === void 0 && (g.suppressTaskName = f.schemaVersion === Zpe.V2_0_0));
  }
  e.fillDefaults = h;
  function p(g) {
    return IDa(g, i);
  }
  e.freeze = p;
})(Yme || (Yme = {}));
var Osn;
(e => {
  function t(o, a) {
    const c = Object.create(null);
    return Array.isArray(o) && o.forEach(l => {
      const u = new hDa(a.problemReporter).parse(l);
      Y3m(u) ? c[u.name] = u : a.problemReporter.error(k(10159, null, JSON.stringify(l, void 0, 4)));
    }), c;
  }
  e.namedFrom = t;
  function n(o, a) {
    let c = {};
    return o.windows && o.windows.problemMatcher && a.platform === dS.Windows ? c = i(o.windows.problemMatcher, a) : o.osx && o.osx.problemMatcher && a.platform === dS.Mac ? c = i(o.osx.problemMatcher, a) : o.linux && o.linux.problemMatcher && a.platform === dS.Linux ? c = i(o.linux.problemMatcher, a) : o.problemMatcher && (c = i(o.problemMatcher, a)), c;
  }
  e.fromWithOsConfig = n;
  function i(o, a) {
    const c = [];
    if (o === void 0) return {
      value: c
    };
    const l = [];
    function u(p) {
      p.value && c.push(p.value), p.errors && l.push(...p.errors);
    }
    const h = r(o);
    if (h === 0) {
      const p = k(10160, null, JSON.stringify(o, null, 4));
      a.problemReporter.warn(p);
    } else h === 1 || h === 2 ? u(s(o, a)) : h === 3 && o.forEach(g => {
      u(s(g, a));
    });
    return {
      value: c,
      errors: l
    };
  }
  e.from = i;
  function r(o) {
    return ns(o) ? 1 : Array.isArray(o) ? 3 : dm(o) ? 0 : 2;
  }
  function s(o, a) {
    if (ns(o)) {
      let c = o;
      if (c.length > 1 && c[0] === "$") {
        c = c.substring(1);
        const l = dK.get(c);
        if (l) return {
          value: lu(l)
        };
        let u = a.namedProblemMatchers[c];
        if (u) return u = lu(u), delete u.name, {
          value: u
        };
      }
      return {
        errors: [k(10161, null, o)]
      };
    } else {
      const c = o;
      return {
        value: new hDa(a.problemReporter).parse(c)
      };
    }
  }
})(Osn || (Osn = {}));
var Fsn;
(e => {
  function t(i) {
    if (i !== void 0) {
      if (ns(i) && gP.is(i)) return {
        _id: i,
        isDefault: !1
      };
      if (ns(i.kind) && gP.is(i.kind)) {
        const r = i.kind,
          s = dm(i.isDefault) ? !1 : i.isDefault;
        return {
          _id: r,
          isDefault: s
        };
      }
    }
  }
  e.from = t;
  function n(i) {
    return ns(i) ? i : i.isDefault ? {
      kind: i._id,
      isDefault: i.isDefault
    } : i._id;
  }
  e.to = n;
})(Fsn || (Fsn = {}));
var bAr;
(e => {
  function t(i, r) {
    switch (r) {
      case 2:
        return lWe;
      case 0:
        return i.workspaceFolder.uri;
      default:
        return i.workspace && i.workspace.configuration ? i.workspace.configuration : i.workspaceFolder.uri;
    }
  }
  function n(i, r, s) {
    return ns(i) ? {
      uri: t(r, s),
      task: i
    } : CDa.is(i) ? {
      uri: t(r, s),
      task: uWe.createTaskIdentifier(i, r.problemReporter)
    } : void 0;
  }
  e.from = n;
})(bAr || (bAr = {}));
var ADa;
(e => {
  function t(n) {
    switch (n) {
      case VWn.sequence:
        return VWn.sequence;
      case VWn.parallel:
      default:
        return VWn.parallel;
    }
  }
  e.from = t;
})(ADa || (ADa = {}));
var yAr;
(e => {
  const t = [{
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
    type: Yme.PresentationOptions
  }, {
    property: "problemMatchers"
  }, {
    property: "options"
  }, {
    property: "icon"
  }, {
    property: "hide"
  }];
  function n(r, s, o, a, c) {
    if (!r) return {};
    const l = {};
    if (c) for (const h of Object.keys(c)) r[h] !== void 0 && (l[h] = lu(r[h]));
    if (ns(r.taskName) && (l.name = r.taskName), ns(r.label) && s.schemaVersion === Zpe.V2_0_0 && (l.name = r.label), ns(r.identifier) && (l.identifier = r.identifier), l.icon = r.icon, l.hide = r.hide, r.isBackground !== void 0 && (l.isBackground = !!r.isBackground), r.promptOnClose !== void 0 && (l.promptOnClose = !!r.promptOnClose), l.group = Fsn.from(r.group), r.dependsOn !== void 0) if (Array.isArray(r.dependsOn)) l.dependsOn = r.dependsOn.reduce((h, p) => {
      const g = bAr.from(p, s, a);
      return g && h.push(g), h;
    }, []);else {
      const h = bAr.from(r.dependsOn, s, a);
      l.dependsOn = h ? [h] : void 0;
    }
    l.dependsOrder = ADa.from(r.dependsOrder), o && (r.presentation !== void 0 || r.terminal !== void 0) && (l.presentation = Yme.PresentationOptions.from(r, s)), o && r.options !== void 0 && (l.options = FFe.from(r.options, s));
    const u = Osn.fromWithOsConfig(r, s);
    return u.value !== void 0 && (l.problemMatchers = u.value), r.detail && (l.detail = r.detail), i(l) ? {} : {
      value: l,
      errors: u.errors
    };
  }
  e.from = n;
  function i(r) {
    return xje(r, t);
  }
  e.isEmpty = i;
})(yAr || (yAr = {}));
var Bsn = "Workspace",
  RDa;
(e => {
  const t = "grunt.",
    n = "jake.",
    i = "gulp.",
    r = "vscode.npm.",
    s = "vscode.typescript.";
  function o(a, c, l, u, h) {
    if (!a) return;
    const p = a.type,
      g = a.customize;
    if (!p && !g) {
      c.problemReporter.error(k(10162, null, JSON.stringify(a, null, 4)));
      return;
    }
    const f = p ? h?.get?.(p) || CIe.get(p) : void 0;
    if (!f) {
      const A = k(10163, null, p);
      c.problemReporter.error(A);
      return;
    }
    let v;
    if (ns(g) ? g.indexOf(t) === 0 ? v = {
      type: "grunt",
      task: g.substring(t.length)
    } : g.indexOf(n) === 0 ? v = {
      type: "jake",
      task: g.substring(n.length)
    } : g.indexOf(i) === 0 ? v = {
      type: "gulp",
      task: g.substring(i.length)
    } : g.indexOf(r) === 0 ? v = {
      type: "npm",
      script: g.substring(r.length + 4)
    } : g.indexOf(s) === 0 && (v = {
      type: "typescript",
      tsconfig: g.substring(s.length + 6)
    }) : ns(a.type) && (v = a), v === void 0) {
      c.problemReporter.error(k(10164, null, JSON.stringify(a, void 0, 0)));
      return;
    }
    const b = uWe.createTaskIdentifier(v, c.problemReporter);
    if (b === void 0) {
      c.problemReporter.error(k(10165, null, JSON.stringify(a, void 0, 0)));
      return;
    }
    const y = {
      workspaceFolder: c.workspaceFolder,
      file: ".vscode/tasks.json",
      index: l,
      element: a
    };
    let w;
    switch (u) {
      case 2:
        {
          w = {
            kind: MS.User,
            config: y,
            label: Bsn
          };
          break;
        }
      case 1:
        {
          w = {
            kind: MS.WorkspaceFile,
            config: y,
            label: Bsn
          };
          break;
        }
      default:
        {
          w = {
            kind: MS.Workspace,
            config: y,
            label: Bsn
          };
          break;
        }
    }
    const E = new gj(`${f.extensionId}.${b._key}`, w, void 0, p, b, Nsn.fromConfiguration(a.runOptions), {
        hide: a.hide
      }),
      x = yAr.from(a, c, !0, u, f.properties);
    if (E.addTaskLoadMessages(x.errors), x.value) {
      if (E.configurationProperties = Object.assign(E.configurationProperties, x.value), E.configurationProperties.name) E._label = E.configurationProperties.name;else {
        let A = E.configures.type;
        if (f.required && f.required.length > 0) for (const M of f.required) {
          const D = E.configures[M];
          if (D) {
            A = A + ": " + D;
            break;
          }
        }
        E._label = A;
      }
      E.configurationProperties.identifier || (E.configurationProperties.identifier = b._key);
    }
    return E;
  }
  e.from = o;
})(RDa || (RDa = {}));
var rlt;
(e => {
  function t(s, o, a, c) {
    if (!s) return;
    let l = s.type;
    if (l == null && (l = Sot), l !== Sot && l !== "shell" && l !== "process") {
      o.problemReporter.error(k(10166, null, JSON.stringify(s, null, 4)));
      return;
    }
    let u = s.taskName;
    if (ns(s.label) && o.schemaVersion === Zpe.V2_0_0 && (u = s.label), !u) {
      o.problemReporter.error(k(10167, null, JSON.stringify(s, null, 4)));
      return;
    }
    let h;
    switch (c) {
      case 2:
        {
          h = {
            kind: MS.User,
            config: {
              index: a,
              element: s,
              file: ".vscode/tasks.json",
              workspaceFolder: o.workspaceFolder
            },
            label: Bsn
          };
          break;
        }
      case 1:
        {
          h = {
            kind: MS.WorkspaceFile,
            config: {
              index: a,
              element: s,
              file: ".vscode/tasks.json",
              workspaceFolder: o.workspaceFolder,
              workspace: o.workspace
            },
            label: Bsn
          };
          break;
        }
      default:
        {
          h = {
            kind: MS.Workspace,
            config: {
              index: a,
              element: s,
              file: ".vscode/tasks.json",
              workspaceFolder: o.workspaceFolder
            },
            label: Bsn
          };
          break;
        }
    }
    const p = new VR(o.uuidMap.getUUID(u), h, u, Sot, void 0, !1, Nsn.fromConfiguration(s.runOptions), {
        name: u,
        identifier: u
      }),
      g = yAr.from(s, o, !1, c);
    if (p.addTaskLoadMessages(g.errors), g.value && (p.configurationProperties = Object.assign(p.configurationProperties, g.value)), !0) {
      const b = s;
      p.configurationProperties.isBackground === void 0 && b.isWatching !== void 0 && (p.configurationProperties.isBackground = !!b.isWatching), p.configurationProperties.group === void 0 && (b.isBuildCommand === !0 ? p.configurationProperties.group = gP.Build : b.isTestCommand === !0 && (p.configurationProperties.group = gP.Test));
    }
    const v = Yme.from(s, o);
    return v && (p.command = v), s.command !== void 0 && (v.suppressTaskName = !0), p;
  }
  e.from = t;
  function n(s, o) {
    (Yme.hasCommand(s.command) || s.configurationProperties.dependsOn === void 0) && (s.command = Yme.fillGlobals(s.command, o.command, s.configurationProperties.name)), s.configurationProperties.problemMatchers === void 0 && o.problemMatcher !== void 0 && (s.configurationProperties.problemMatchers = lu(o.problemMatcher), s.hasDefinedMatchers = !0), s.configurationProperties.promptOnClose === void 0 && s.configurationProperties.isBackground === void 0 && o.promptOnClose !== void 0 && (s.configurationProperties.promptOnClose = o.promptOnClose);
  }
  e.fillGlobals = n;
  function i(s, o) {
    Yme.fillDefaults(s.command, o), s.configurationProperties.promptOnClose === void 0 && (s.configurationProperties.promptOnClose = s.configurationProperties.isBackground !== void 0 ? !s.configurationProperties.isBackground : !0), s.configurationProperties.isBackground === void 0 && (s.configurationProperties.isBackground = !1), s.configurationProperties.problemMatchers === void 0 && (s.configurationProperties.problemMatchers = TDa);
  }
  e.fillDefaults = i;
  function r(s, o) {
    const a = new VR(o._id, Object.assign({}, o._source, {
      customizes: s.defines
    }), o.configurationProperties.name || s._label, Sot, s.command, !1, s.runOptions, {
      name: o.configurationProperties.name || s.configurationProperties.name,
      identifier: o.configurationProperties.identifier || s.configurationProperties.identifier,
      icon: o.configurationProperties.icon,
      hide: o.configurationProperties.hide
    });
    a.addTaskLoadMessages(o.taskLoadMessages);
    const c = a.configurationProperties;
    Kme(c, o.configurationProperties, "group"), Kme(c, o.configurationProperties, "isBackground"), Kme(c, o.configurationProperties, "dependsOn"), Kme(c, o.configurationProperties, "problemMatchers"), Kme(c, o.configurationProperties, "promptOnClose"), Kme(c, o.configurationProperties, "detail"), a.command.presentation = Yme.PresentationOptions.assignProperties(a.command.presentation, o.configurationProperties.presentation), a.command.options = FFe.assignProperties(a.command.options, o.configurationProperties.options), a.runOptions = Nsn.assignProperties(a.runOptions, o.runOptions);
    const l = s.configurationProperties;
    return OFe(c, l, "group"), OFe(c, l, "isBackground"), OFe(c, l, "dependsOn"), OFe(c, l, "problemMatchers"), OFe(c, l, "promptOnClose"), OFe(c, l, "detail"), a.command.presentation = Yme.PresentationOptions.fillProperties(a.command.presentation, l.presentation), a.command.options = FFe.fillProperties(a.command.options, l.options), a.runOptions = Nsn.fillProperties(a.runOptions, s.runOptions), s.hasDefinedMatchers === !0 && (a.hasDefinedMatchers = !0), a;
  }
  e.createCustomTask = r;
})(rlt || (rlt = {}));
var KMt;
(e => {
  function t(s) {
    const o = s.type;
    return s.customize === void 0 && (o == null || o === Sot || o === "shell" || o === "process");
  }
  const n = {
    shell: zWn,
    process: D_r
  };
  function i(s, o, a, c, l) {
    const u = {
      custom: [],
      configured: []
    };
    if (!s) return u;
    const h = {
        task: void 0,
        rank: -1
      },
      p = {
        task: void 0,
        rank: -1
      },
      g = a.schemaVersion === Zpe.V2_0_0,
      f = lu(a.taskLoadIssues);
    for (let y = 0; y < s.length; y++) {
      const w = s[y],
        E = w.type ? l?.get?.(w.type) || CIe.get(w.type) : void 0;
      let x = !1;
      if (E && E.when && !a.contextKeyService.contextMatchesRules(E.when)) x = !0;else if (!E && w.type) {
        for (const A of Object.keys(n)) if (w.type === A) {
          x = !zWn.evaluate(a.contextKeyService.getContext(null));
          break;
        }
      }
      if (x) {
        a.problemReporter.info(k(10168, null, w.type));
        continue;
      }
      if (t(w)) {
        const A = rlt.from(w, a, y, c);
        if (A) {
          if (rlt.fillGlobals(A, o), rlt.fillDefaults(A, a), g) {
            if ((A.command === void 0 || A.command.name === void 0) && (A.configurationProperties.dependsOn === void 0 || A.configurationProperties.dependsOn.length === 0)) {
              a.problemReporter.error(k(10169, null, A.configurationProperties.name, JSON.stringify(w, void 0, 4)));
              continue;
            }
          } else if (A.command === void 0 || A.command.name === void 0) {
            a.problemReporter.warn(k(10170, null, A.configurationProperties.name, JSON.stringify(w, void 0, 4)));
            continue;
          }
          A.configurationProperties.group === gP.Build && h.rank < 2 ? (h.task = A, h.rank = 2) : A.configurationProperties.group === gP.Test && p.rank < 2 ? (p.task = A, p.rank = 2) : A.configurationProperties.name === "build" && h.rank < 1 ? (h.task = A, h.rank = 1) : A.configurationProperties.name === "test" && p.rank < 1 && (p.task = A, p.rank = 1), A.addTaskLoadMessages(a.taskLoadIssues), u.custom.push(A);
        }
      } else {
        const A = RDa.from(w, a, y, c, l);
        A && (A.addTaskLoadMessages(a.taskLoadIssues), u.configured.push(A));
      }
      a.taskLoadIssues = lu(f);
    }
    const v = ns(h.task?.configurationProperties.group) ? h.task?.configurationProperties.group : h.task?.configurationProperties.group?._id,
      b = ns(p.task?.configurationProperties.group) ? p.task?.configurationProperties.group : p.task?.configurationProperties.group?._id;
    return v !== gP.Build._id && h.rank > -1 && h.rank < 2 && h.task ? h.task.configurationProperties.group = gP.Build : b !== gP.Test._id && p.rank > -1 && p.rank < 2 && p.task && (p.task.configurationProperties.group = gP.Test), u;
  }
  e.from = i;
  function r(s, o) {
    if (o === void 0 || o.length === 0) return s;
    if (s === void 0 || s.length === 0) return o;
    if (o) {
      const a = Object.create(null);
      s.forEach(l => {
        a[l.configurationProperties.name] = l;
      }), o.forEach(l => {
        a[l.configurationProperties.name] = l;
      });
      const c = [];
      s.forEach(l => {
        c.push(a[l.configurationProperties.name]), delete a[l.configurationProperties.name];
      }), Object.keys(a).forEach(l => c.push(a[l])), s = c;
    }
    return s;
  }
  e.assignTasks = r;
})(KMt || (KMt = {}));
var MDa;
(e => {
  function t(a, c) {
    let l = n(a, c),
      u;
    a.windows && c.platform === dS.Windows ? u = n(a.windows, c) : a.osx && c.platform === dS.Mac ? u = n(a.osx, c) : a.linux && c.platform === dS.Linux && (u = n(a.linux, c)), u && (l = e.assignProperties(l, u));
    const h = Yme.from(a, c);
    return h && (l.command = h), e.fillDefaults(l, c), e.freeze(l), l;
  }
  e.from = t;
  function n(a, c) {
    const l = {};
    return a.suppressTaskName !== void 0 && (l.suppressTaskName = !!a.suppressTaskName), a.promptOnClose !== void 0 && (l.promptOnClose = !!a.promptOnClose), a.problemMatcher && (l.problemMatcher = Osn.from(a.problemMatcher, c).value), l;
  }
  e.fromBase = n;
  function i(a) {
    return !a || a.command === void 0 && a.promptOnClose === void 0 && a.suppressTaskName === void 0;
  }
  e.isEmpty = i;
  function r(a, c) {
    return i(c) ? a : i(a) ? c : (Kme(a, c, "promptOnClose"), Kme(a, c, "suppressTaskName"), a);
  }
  e.assignProperties = r;
  function s(a, c) {
    a && (Yme.fillDefaults(a.command, c), a.suppressTaskName === void 0 && (a.suppressTaskName = c.schemaVersion === Zpe.V2_0_0), a.promptOnClose === void 0 && (a.promptOnClose = !0));
  }
  e.fillDefaults = s;
  function o(a) {
    Object.freeze(a), a.command && Yme.freeze(a.command);
  }
  e.freeze = o;
})(MDa || (MDa = {}));
var Usn;
(e => {
  function t(n) {
    const i = n.runner || n._runner;
    let r;
    if (i) switch (i) {
      case "terminal":
        r = B4.Terminal;
        break;
      case "process":
        r = B4.Process;
        break;
    }
    const s = KQn.from(n);
    if (s === Zpe.V0_1_0) return r || B4.Process;
    if (s === Zpe.V2_0_0) return B4.Terminal;
    throw new Error("Shouldn't happen.");
  }
  e.from = t;
})(Usn || (Usn = {}));
var KQn;
(e => {
  const t = Zpe.V2_0_0;
  function n(i) {
    const r = i.version;
    if (!r) return t;
    switch (r) {
      case "0.1.0":
        return Zpe.V0_1_0;
      case "2.0.0":
        return Zpe.V2_0_0;
      default:
        return t;
    }
  }
  e.from = n;
})(KQn || (KQn = {}));
var EAk = class {
    constructor(e) {
      if (this.current = Object.create(null), e) for (const t of Object.keys(e.current)) {
        const n = e.current[t];
        Array.isArray(n) ? this.current[t] = n.slice() : this.current[t] = n;
      }
    }
    start() {
      this.last = this.current, this.current = Object.create(null);
    }
    getUUID(e) {
      const t = this.last ? this.last[e] : void 0;
      let n;
      t !== void 0 && (Array.isArray(t) ? (n = t.shift(), t.length === 0 && delete this.last[e]) : (n = t, delete this.last[e])), n === void 0 && (n = zn());
      const i = this.current[e];
      if (i === void 0) this.current[e] = n;else if (Array.isArray(i)) i.push(n);else {
        const r = [i];
        r.push(n), this.current[e] = r;
      }
      return n;
    }
    finish() {
      this.last = void 0;
    }
  },
  Aje = (e => (e[e.TasksJson = 0] = "TasksJson", e[e.WorkspaceFile = 1] = "WorkspaceFile", e[e.User = 2] = "User", e))(Aje || {}),
  IAk = class {
    constructor(e, t, n, i, r) {
      this.workspaceFolder = e, this.workspace = t, this.platform = n, this.problemReporter = i, this.uuidMap = r;
    }
    run(e, t, n) {
      const i = Usn.from(e),
        r = KQn.from(e),
        s = {
          workspaceFolder: this.workspaceFolder,
          workspace: this.workspace,
          problemReporter: this.problemReporter,
          uuidMap: this.uuidMap,
          namedProblemMatchers: {},
          engine: i,
          schemaVersion: r,
          platform: this.platform,
          taskLoadIssues: [],
          contextKeyService: n
        },
        o = this.createTaskRunnerConfiguration(e, s, t);
      return {
        validationStatus: this.problemReporter.status,
        custom: o.custom,
        configured: o.configured,
        engine: i
      };
    }
    createTaskRunnerConfiguration(e, t, n) {
      const i = MDa.from(e, t);
      if (this.problemReporter.status.isFatal()) return {
        custom: [],
        configured: []
      };
      t.namedProblemMatchers = Osn.namedFrom(e.declares, t);
      let r, s;
      if (e.windows && t.platform === dS.Windows ? (r = KMt.from(e.windows.tasks, i, t, n).custom, s = e.windows.tasks) : e.osx && t.platform === dS.Mac ? (r = KMt.from(e.osx.tasks, i, t, n).custom, s = e.osx.tasks) : e.linux && t.platform === dS.Linux && (r = KMt.from(e.linux.tasks, i, t, n).custom, s = e.linux.tasks), t.schemaVersion === Zpe.V2_0_0 && r && r.length > 0 && s && s.length > 0) {
        const a = [];
        for (const c of s) a.push(JSON.stringify(c, null, 4));
        t.problemReporter.error(k(10171, null, a.join(`
`)));
      }
      let o = {
        custom: [],
        configured: []
      };
      if (e.tasks && (o = KMt.from(e.tasks, i, t, n)), r && (o.custom = KMt.assignTasks(o.custom, r)), (!o.custom || o.custom.length === 0) && i.command && i.command.name) {
        const a = Osn.from(e.problemMatcher, t).value ?? [],
          c = e.isBackground ? !!e.isBackground : e.isWatching ? !!e.isWatching : void 0,
          l = wot.value(i.command.name),
          u = new VR(t.uuidMap.getUUID(l), Object.assign({}, n, "workspace", {
            config: {
              index: -1,
              element: e,
              workspaceFolder: t.workspaceFolder
            }
          }), l, Sot, {
            name: void 0,
            runtime: void 0,
            presentation: void 0,
            suppressTaskName: !0
          }, !1, {
            reevaluateOnRerun: !0
          }, {
            name: l,
            identifier: l,
            group: gP.Build,
            isBackground: c,
            problemMatchers: a
          }),
          h = Fsn.from(e.group);
        h !== void 0 ? u.configurationProperties.group = h : e.group === "none" && (u.configurationProperties.group = void 0), rlt.fillGlobals(u, i), rlt.fillDefaults(u, t), o.custom = [u];
      }
      return o.custom = o.custom || [], o.configured = o.configured || [], o;
    }
  },
  xAk = new Map(),
  AAk = new Map();