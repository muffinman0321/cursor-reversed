var UT = (r, e, t, n) => {
    let i = {
        type: "Identifier",
        name: "e"
      },
      s = n ? [{
        type: "TryStatement",
        block: {
          type: "BlockStatement",
          body: e
        },
        handler: {
          type: "CatchClause",
          param: i,
          body: {
            type: "BlockStatement",
            body: [{
              type: "ReturnStatement",
              argument: {
                type: "LogicalExpression",
                left: {
                  type: "LogicalExpression",
                  left: {
                    type: "MemberExpression",
                    object: i,
                    property: {
                      type: "Identifier",
                      name: "stack"
                    },
                    computed: !1,
                    optional: !1
                  },
                  operator: "||",
                  right: {
                    type: "MemberExpression",
                    object: i,
                    property: {
                      type: "Identifier",
                      name: "message"
                    },
                    computed: !1,
                    optional: !1
                  }
                },
                operator: "||",
                right: {
                  type: "CallExpression",
                  callee: {
                    type: "Identifier",
                    name: "String"
                  },
                  arguments: [i],
                  optional: !1
                }
              }
            }]
          }
        }
      }] : e;
    return t ? {
      type: "FunctionExpression",
      id: {
        type: "Identifier",
        name: "_generatedCode"
      },
      params: r.map(a => ({
        type: "Identifier",
        name: a
      })),
      body: {
        type: "BlockStatement",
        body: s
      }
    } : {
      type: "ArrowFunctionExpression",
      params: r.map(a => ({
        type: "Identifier",
        name: a
      })),
      expression: !1,
      body: {
        type: "BlockStatement",
        body: s
      }
    };
  },
  w9 = (r, e) => ({
    type: "CallExpression",
    arguments: r.map(t => ({
      type: "Identifier",
      name: t
    })),
    callee: e,
    optional: !1
  }),
  WT = (r, e, t) => w9(r, jT(r, e, t, !0));
function jT(r, e, t, n) {
  let i = e[e.length - 1];
  if (i.type !== "ReturnStatement") {
    let o = A9(i);
    o && (e = [...e.slice(0, -1), {
      type: "ReturnStatement",
      argument: o
    }]);
  }
  return UT(r, e, t, n);
}
function A9(r) {
  switch (r.type) {
    case "ExpressionStatement":
      return r.expression;
    case "BlockStatement":
      return {
        type: "CallExpression",
        arguments: [],
        callee: {
          type: "ArrowFunctionExpression",
          params: [],
          expression: !1,
          body: r
        },
        optional: !1
      };
    case "ReturnStatement":
      return r.argument || void 0;
    default:
      return;
  }
}
var zo = (r, e) => {
    sH(r, e);
  },
  cH = (r, e) => {
    let t = sH(r, e);
    return t && typeof t == "object" ? t.replace : r;
  },
  sH = (r, e, t) => {
    if (!r) return;
    let n = e.enter(r, t);
    if (n === 0) return 0;
    if (n && typeof n == "object") return n;
    if (n === 1) return;
    let i = fA[r.type];
    if (i) for (let o of i) {
      let s = r[o];
      if (s instanceof Array) for (let [a, c] of s.entries()) {
        let u = sH(c, e, r);
        if (u === 0) return 0;
        u && typeof u == "object" && (s[a] = u.replace);
      } else if (s) {
        let a = sH(s, e, r);
        if (a === 0) return 0;
        a && typeof a == "object" && (r[o] = a.replace);
      }
    }
    e.leave?.(r);
  };
var Zc = class r {
    constructor(e, t, n, i, o) {
      this.original = e;
      this.metadata = t;
      this.actualRoot = n;
      this.actualSources = i;
      this.hasNames = o;
      this.sourceActualToOriginal = new Map();
      this.sourceOriginalToActual = new Map();
      this.id = r.idCounter++;
      if (i.length !== e.sources.length) throw new Error("Expected actualSources.length === original.source.length");
      for (let s = 0; s < i.length; s++) {
        let a = i[s],
          c = e.sources[s];
        a !== null && c !== null && (this.sourceActualToOriginal.set(a, c), this.sourceOriginalToActual.set(c, a));
      }
    }
    static {
      this.idCounter = 0;
    }
    get sources() {
      return this.actualSources.slice();
    }
    get sourceRoot() {
      return this.actualRoot;
    }
    computedSourceUrl(e) {
      return pt(uH(qt(this.metadata.sourceMapUrl) ? this.metadata.compiledPath : this.metadata.sourceMapUrl, this.sourceRoot + e));
    }
    originalPositionFor(e) {
      let t = Zw(this.original, e);
      return t.source && (t.source = this.sourceOriginalToActual.get(t.source) ?? t.source), t;
    }
    generatedPositionFor(e) {
      let t = this.sourceActualToOriginal.get(e.source) ?? e.source;
      if (!isFinite(e.line)) {
        let n = e.bias || wi;
        return this.getBestGeneratedForOriginal(t, (i, o) => _9(i, o) * n);
      }
      return eA(this.original, {
        ...e,
        source: t
      });
    }
    allGeneratedPositionsFor(e) {
      return tA(this.original, {
        ...e,
        source: this.sourceActualToOriginal.get(e.source) ?? e.source
      });
    }
    sourceContentFor(e) {
      e = this.sourceActualToOriginal.get(e) ?? e;
      let t = this.original.sources.indexOf(e);
      return t === -1 ? null : this.original.sourcesContent?.[t] ?? null;
    }
    eachMapping(e) {
      rA(this.original, e);
    }
    decodedMappings() {
      return Nn(this.original);
    }
    names() {
      return this.original.names;
    }
    getBestGeneratedForOriginal(e, t) {
      let n;
      return this.eachMapping(i => {
        i.source === e && (!n || t(i, n) > 0) && (n = i);
      }), n ? {
        column: n.generatedColumn,
        line: n.generatedLine
      } : {
        column: null,
        line: null
      };
    }
  },
  _9 = ({
    originalLine: r,
    originalColumn: e
  }, {
    originalLine: t,
    originalColumn: n
  }) => (r || 0) - (t || 0) || (e || 0) - (n || 0);
async function qT(r, e, t, n) {
  let i = lH.Parser.parse(e, {
      locations: !0,
      ecmaVersion: "latest"
    }),
    o = new bd({
      file: r
    }),
    s = po(i, {
      sourceMap: {
        addMapping: a => uA(o, a.original.line - 1, a.original.column, r, a.generated.line - 1, a.generated.column)
      }
    });
  return lA(o, r, s), new Zc(new zm(rH(o)), {
    sourceMapUrl: n,
    compiledPath: t
  }, "", [r], !1);
}
function GT(r) {
  let e;
  try {
    e = Si(r);
  } catch {
    return;
  }
  let t = (c, u) => ({
      type: "ExpressionStatement",
      expression: {
        type: "AssignmentExpression",
        operator: "=",
        left: c,
        right: u
      }
    }),
    n = !1,
    i = !1,
    o = cH(e, {
      enter(c, u) {
        switch (c.type) {
          case "ClassDeclaration":
            return {
              replace: t(c.id || {
                type: "Identifier",
                name: "_default"
              }, {
                ...c,
                type: "ClassExpression"
              })
            };
          case "FunctionDeclaration":
            return {
              replace: t(c.id || {
                type: "Identifier",
                name: "_default"
              }, {
                ...c,
                type: "FunctionExpression"
              })
            };
          case "FunctionExpression":
          case "ArrowFunctionExpression":
          case "MethodDefinition":
            return 1;
          case "AwaitExpression":
            n = !0;
            return;
          case "ForOfStatement":
            c.await && (n = !0);
            return;
          case "ReturnStatement":
            i = !0;
            return;
          case "VariableDeclaration":
            if (!u || !("body" in u) || !(u.body instanceof Array)) return;
            let l = u.body,
              p = c.declarations.map(d => ({
                type: "ExpressionStatement",
                expression: {
                  type: "UnaryExpression",
                  operator: "void",
                  prefix: !0,
                  argument: {
                    type: "AssignmentExpression",
                    operator: "=",
                    left: d.id,
                    right: d.init || {
                      type: "Identifier",
                      name: "undefined"
                    }
                  }
                }
              }));
            l.splice(l.indexOf(c), 1, ...p);
        }
      }
    });
  if (!n || i) return;
  let s = e.body[e.body.length - 1];
  s.type === "ExpressionStatement" && (e.body[e.body.length - 1] = {
    type: "ReturnStatement",
    argument: s.expression
  });
  let a = {
    type: "ExpressionStatement",
    expression: {
      type: "CallExpression",
      callee: {
        type: "ArrowFunctionExpression",
        params: [],
        generator: !1,
        expression: !1,
        async: !0,
        body: {
          type: "BlockStatement",
          body: o.body
        }
      },
      arguments: [],
      optional: !1
    }
  };
  return po(a);
}
function Id(r) {
  try {
    let e = (0, lH.parseExpressionAt)(r, 0, hA);
    return e.end < r.length || e.type !== "ObjectExpression" ? r : `(${r})`;
  } catch {
    return r;
  }
}
function eu(r) {
  if (!r) return;
  let e = "sourceMappingURL",
    t = r.length,
    n = e.length,
    i = t,
    o = 0;
  for (;;) {
    if (i = r.lastIndexOf(e, i), i === -1 || i < 4) return;
    if (i -= 4, r[i] === "/" && r[i + 1] === "/" && !(r[i + 2] !== "#" && r[i + 2] !== "@") && !(r[i + 3] !== " " && r[i + 3] !== "	") && (o = i + 4 + n, !(o < t && r[o] !== "="))) break;
  }
  let s = r.substring(o + 1),
    a = s.indexOf(`
`);
  return a !== -1 && (s = s.substring(0, a)), s.trim();
}
function pH(r, e, t) {
  let n = t.generatedPositionFor({
      source: r,
      line: e.lineNumber,
      column: e.columnNumber - 1,
      bias: wi
    }),
    i = a => {
      if (a.line === null || a.column === null) return 1e11;
      let c = t.originalPositionFor(a);
      return c.line !== null ? Math.abs(e.lineNumber - c.line) : 1e11;
    },
    o = i(n),
    s = t.allGeneratedPositionsFor({
      source: r,
      line: e.lineNumber,
      column: e.columnNumber - 1
    }).filter(a => a.line !== null && a.column !== null).sort((a, c) => a.line !== c.line ? a.line - c.line : a.column - c.column).map(a => [a, i(a)]);
  return s.push([n, o]), s.sort(([a, c], [u, l]) => c - l || a.line - u.line || a.column - u.column), s[0][0];
}
var HA = (r, e) => !!e && ((e.type === "FunctionExpression" || e.type === "FunctionDeclaration" || e.type === "ArrowFunctionExpression") && e.params.includes(r) || (e.type === "ForInStatement" || e.type === "ForOfStatement") && e.left === r || e.type === "VariableDeclarator" && e.id === r || e.type === "AssignmentPattern" && e.left === r || e.type === "CatchClause" && e.param === r || "kind" in e && e.kind === "init" && e.value === r || e.type === "RestElement" && e.argument === r || e.type === "AssignmentPattern" && e.left === r);
function Jo(r) {
  try {
    new Function(r);
  } catch (e) {
    return e;
  }
}
function E9(r, e) {
  let t = Si(r),
    n,
    i;
  return zo(t, {
    enter: o => {
      let s = o;
      e >= s.start && e < s.end && (o.type === "CallExpression" || o.type === "NewExpression" ? i = o : n = o);
    }
  }), i || n;
}
var VT = /^[^()]+/g;
function KT(r, e) {
  try {
    let n = E9(r, e);
    if (n && "callee" in n) {
      let i = n.callee;
      return {
        text: `${r.slice(i.start, i.end)}(...)`,
        start: i.start,
        end: i.end
      };
    } else {
      let i = n;
      return {
        text: r.slice(i.start, i.end),
        start: i.start,
        end: i.end
      };
    }
  } catch {}
  VT.lastIndex = e - 1;
  let t = VT.exec(r);
  if (t) return {
    text: t[0],
    start: e,
    end: e + t[0].length
  };
}
var Ye = () => `
//# sourceURL=eval-${(0, zT.randomBytes)(4).toString("hex")}.cdp
`;
function fa(r) {
  return P9("" + r);
}
function P9(r) {
  let e = (0, XT.parseExpressionAt)(r, 0, {
    ecmaVersion: "latest",
    locations: !0
  });
  if (e.type !== "FunctionExpression") throw new Error(`Could not find function declaration for:

${r}`);
  let t = e.params.map(s => {
      if (s.type !== "Identifier") throw new Error("Parameter must be identifier");
      return s.name;
    }),
    {
      start: n,
      end: i
    } = e.body,
    o = s => `
    ${s.map((a, c) => `let ${t[c]} = ${a}`).join("; ")};
    ${r.slice(n + 1, i - 1)}
  `;
  return {
    expr: (...s) => `(()=>{${o(s)}})();
${Ye()}`,
    decl: (...s) => `function(...runtimeArgs){${o(s)};
${Ye()}}`
  };
}
var da = class extends Error {
    constructor(t) {
      super(t.text);
      this.details = t;
    }
  },
  wd = class {
    constructor(e) {
      this.objectId = e;
    }
  };
function Tt(r) {
  let e = "" + r,
    t = e.lastIndexOf("}");
  e = e.slice(0, t) + Ye() + e.slice(t);
  let n = async ({
    cdp: i,
    args: o,
    ...s
  }) => {
    let a = await i.Runtime.callFunctionOn({
      functionDeclaration: e,
      arguments: o.map(c => c instanceof wd ? {
        objectId: c.objectId
      } : {
        value: c
      }),
      ...s
    });
    if (!a) throw new da({
      exceptionId: 0,
      text: "No response from CDP",
      lineNumber: 0,
      columnNumber: 0
    });
    if (a.exceptionDetails) throw new da(a.exceptionDetails);
    return a.result;
  };
  return n.source = e, n;
}
var JT = () => "globalThis.__jsDebugIsReady = true; " + Ye();
var Ad = new Set(["page", "iframe", "worker", "service_worker"]),
  hH = new Set(["page", "iframe"]),
  gA = new Set(["page", "iframe"]),
  C9 = gA,
  mH = class r {
    constructor(e, t, n, i, o, s, a, c, u) {
      this._manager = e;
      this._targetInfo = t;
      this.launchConfig = s;
      this.sessionId = a;
      this.logger = c;
      this._attached = !1;
      this._onNameChangedEmitter = new D();
      this.onNameChanged = this._onNameChangedEmitter.event;
      this.entryBreakpoint = void 0;
      this._children = new Map();
      this.sourcePathResolver = this._manager._sourcePathResolver;
      this._cdp = n, n.pause(), this.parentTarget = i, this._waitingForDebugger = o, this._updateFromInfo(t), this._ondispose = u;
    }
    get targetInfo() {
      return this._targetInfo;
    }
    get targetId() {
      return this._targetInfo.targetId;
    }
    get independentLifeycle() {
      return gA.has(this.type());
    }
    get supplementalConfig() {
      let e = this.type();
      return {
        __browserTargetType: e,
        __usePerformanceFromParent: e !== "page"
      };
    }
    targetOrigin() {
      return this._manager._targetOrigin;
    }
    id() {
      return this.sessionId;
    }
    cdp() {
      return this._cdp;
    }
    name() {
      return this._computeName();
    }
    fileName() {
      return this._targetInfo.url;
    }
    type() {
      return this._targetInfo.type;
    }
    afterBind() {
      return this._cdp.resume(), Promise.resolve();
    }
    initialize() {
      return Promise.resolve();
    }
    async runIfWaitingForDebugger() {
      await Promise.all([this._cdp.Runtime.runIfWaitingForDebugger({}), this._cdp.Runtime.evaluate({
        expression: JT()
      })]);
    }
    parent() {
      return this.parentTarget && !Ad.has(this.parentTarget.type()) ? this.parentTarget.parentTarget : this.parentTarget;
    }
    children() {
      let e = [];
      for (let t of this._children.values()) Ad.has(t.type()) ? e.push(t) : e.push(...t.children());
      return e;
    }
    canStop() {
      return C9.has(this.type());
    }
    stop() {
      if (this._manager.targetList().includes(this)) if (this.type() === "service_worker") {
        if (this._manager.serviceWorkerModel.stopWorker(this.id()), !this.parentTarget) return;
        this._manager.serviceWorkerModel.stopWorker(this.parentTarget.id());
      } else this._cdp.Target.closeTarget({
        targetId: this._targetInfo.targetId
      });
    }
    canRestart() {
      return gA.has(this.type());
    }
    restart() {
      this._cdp.Page.reload({});
    }
    waitingForDebugger() {
      return this._waitingForDebugger;
    }
    canAttach() {
      return !this._attached;
    }
    async attach() {
      return this._waitingForDebugger = !1, this._attached = !0, Promise.resolve(this._cdp);
    }
    canDetach() {
      return this._attached;
    }
    async detach() {
      this._attached = !1, this._manager._detachedFromTarget(this.sessionId);
    }
    executionContextName(e) {
      let t = e.auxData,
        n = e.name;
      if (!t) return n;
      let i = t.frameId,
        o = i ? this._manager.frameModel.frameForId(i) : void 0;
      return o && t.isDefault && !o.parentFrame() ? "top" : o && t.isDefault ? o.displayName() : o ? `${n}` : n;
    }
    supportsCustomBreakpoints() {
      return hH.has(this.type());
    }
    supportsXHRBreakpoints() {
      return hH.has(this.type());
    }
    scriptUrlToUrl(e) {
      return Yo(this._targetInfo.url, e) || e;
    }
    _updateFromInfo(e) {
      this._targetInfo = {
        ...e,
        type: this._targetInfo.type
      }, this._onNameChangedEmitter.fire();
    }
    setComputeNameFn(e) {
      this._customNameComputeFn = e, this._onNameChangedEmitter.fire();
    }
    _computeName() {
      let e = this._customNameComputeFn?.(this);
      if (e) return e;
      if (this.type() === "service_worker") {
        let i = this._manager.serviceWorkerModel.version(this.id());
        if (i) return i.label() + " [Service Worker]";
      }
      let t = this._targetInfo.title;
      if (!(t && this._manager.targetList().some(i => i instanceof r && i !== this && i._targetInfo.title === this._targetInfo.title))) return t;
      try {
        let i = new YT.URL(this._targetInfo.url);
        i.protocol === "data:" ? t = " <data>" : i ? t += ` (${this._targetInfo.url.replace(/^[a-z]+:\/\/|\/$/gi, "")})` : t += ` (${this._targetInfo.url})`;
      } catch {
        t += ` (${this._targetInfo.url})`;
      }
      return t;
    }
    async _detached() {
      await this._manager.serviceWorkerModel.detached(this._cdp), this._ondispose(this);
    }
  };
function _d(r) {
  return r instanceof Array ? r : [r];
}
function QT(r, e, t) {
  let n = 0,
    i = r.length - 1;
  for (; n <= i;) {
    let o = (n + i) / 2 | 0,
      s = t(r[o], e);
    if (s < 0) n = o + 1;else if (s > 0) i = o - 1;else return o;
  }
  return n;
}
function ZT(r, e) {
  let t = new Map();
  for (let n of r) {
    let i = e(n),
      o = t.get(i);
    o ? o.push(n) : t.set(i, [n]);
  }
  return t;
}
function Qo(r) {
  return r.next().value;
}
function Ei(r, e) {
  return r.length <= e ? r : r.substr(0, e - 1) + "\u2026";
}
function tu(r, e) {
  if (r.length <= e) return r;
  let t = e >> 1,
    n = e - t - 1,
    i = r.codePointAt(r.length - n - 1);
  i && i >= 65536 && (--n, ++t);
  let o = r.codePointAt(t - 1);
  return t > 0 && o && o >= 65536 && --t, r.substr(0, t) + "\u2026" + r.substr(r.length - n, n);
}
var e$ = "/\\.?*()^${}|[]+",
  t$ = r => e$.includes(r);
function fr(r, e) {
  let t = e$.split("").filter(i => !e || e.indexOf(i) < 0).join("").replace(/[\\\]]/g, "\\$&"),
    n = new RegExp(`[${t}]`, "g");
  return r.replace(n, "\\$&");
}
var Zo = class {
  constructor(e) {
    this.source = e;
    this.lines = [];
    this.lines.push(0);
    for (let t = e.indexOf(`
`); t !== -1; t = e.indexOf(`
`, t + 1)) this.lines.push(t + 1);
  }
  getLineOffset(e) {
    return e >= this.lines.length ? this.source.length : this.lines[e];
  }
  convert(e) {
    let t = e.base0;
    if (t.lineNumber > this.lines.length) return this.source.length;
    let n = this.lines[t.lineNumber],
      i = this.lines[t.lineNumber + 1] ?? this.source.length + 1;
    return n + Math.min(i - n - 1, t.columnNumber);
  }
};
var gH = process.platform !== "win32";
function bA() {
  return gH;
}
function yH(r) {
  return gH ? r : r.toLowerCase();
}
function bH(r, e) {
  return gH ? r === e : r.toLowerCase() === e.toLowerCase();
}
function ha() {
  return bA() ? new Map() : new _i(yH);
}
var r$ = process.platform === "win32" ? process.env.PATHEXT?.toLowerCase().split(";") : void 0,
  vH = r => {
    let e = yH(Wr.basename(r));
    if (r$) {
      for (let t of r$) if (e.endsWith(t)) return e.slice(0, -t.length);
    }
    return e;
  },
  ma = async (r, e) => {
    for (;;) {
      let t = await e(r);
      if (t !== void 0) return t;
      let n = Wr.dirname(r);
      if (n === r) return;
      r = n;
    }
  },
  ru = (r, e, t) => ma(e, async n => (await r.exists(Wr.join(n, t))) ? n : void 0),
  D9 = new Set(["localhost", "127.0.0.1", "::1"]),
  L9 = new Set(["0.0.0.0", "::", "0000:0000:0000:0000:0000:0000:0000:0000"]),
  HH = r => D9.has(r.toLowerCase()),
  o$ = r => {
    try {
      return new Pi.URL(r).hostname.replace(/^\[|\]$/g, "");
    } catch {
      return r;
    }
  },
  s$ = r => L9.has(o$(r)),
  nu = no(async r => {
    let e = o$(r);
    if (HH(e)) return !0;
    try {
      let t = await i$.promises.lookup(e);
      return HH(t.address);
    } catch {
      return !1;
    }
  });
function Yo(r, e) {
  try {
    return new Pi.URL(e, r).href;
  } catch {}
}
function vA(r) {
  try {
    return new Pi.URL(r).pathname;
  } catch {
    return;
  }
}
function uH(r, e) {
  try {
    return new Pi.URL(e), e;
  } catch {}
  let t;
  try {
    t = new Pi.URL(r || "");
  } catch {
    return e;
  }
  let n = t.protocol + "//";
  return t.username && (n += t.username + ":" + t.password + "@"), n += t.host, n += Wr.dirname(t.pathname), n[n.length - 1] !== "/" && (n += "/"), n += e, n;
}
function IH(r) {
  try {
    return new Pi.URL(r), !0;
  } catch {
    return !1;
  }
}
function a$(r) {
  return r.replace(/\/$/, "").replace(/\\$/, "");
}
var T9 = /^https:\/\/([a-z0-9\-]+)\+\.vscode-resource\.vscode-(?:webview|cdn)\.net\/(.+)/i,
  n$ = "vscode-file://vscode-app/";
function nt(r) {
  let e = T9.exec(r);
  if (e) r = `${e[1]}:///${e[2]}`;else if (r.startsWith("vscode-webview-resource://")) r = new Pi.URL(r).pathname.replace(/%2F/gi, "/").replace(/^\/([a-z0-9\-]+)(\/{1,2})/i, (n, i, o) => o.length === 1 ? `${i}:///` : `${i}://`);else if (r.startsWith(n$)) r = r.slice(n$.length);else if (!_r(r)) return;
  return r = r.replace("file:///", ""), r = decodeURIComponent(r), r.startsWith("/") && process.platform === "win32" && r[1] !== "/" && (r = "/" + r), r[0] !== "/" && !r.match(/^[A-Za-z]:/) && (r = "/" + r), pt(r);
}
function c$(r) {
  return _r(r) && (r = r.replace("file:///", "\\\\"), r = r.replace(/\//g, "\\"), r = decodeURIComponent(r)), r;
}
function we(r) {
  return IA === "win32" ? "file:///" + es(r) : "file://" + es(r);
}
function iu(r) {
  return r.startsWith("/") ? "file://" + es(r) : "file:///" + es(r);
}
function sr(r) {
  return Wr.posix.isAbsolute(r) || Wr.win32.isAbsolute(r);
}
function qt(r) {
  return !!r && r.startsWith("data:");
}
var yA = (r, e, t) => {
    if (!t || r === ":") {
      e.add(r);
      return;
    }
    if (r === "/") {
      e.add(`\\${r}`);
      return;
    }
    t$(r) ? e.add(`\\${r}`) : e.add(r);
    let n = encodeURIComponent(r);
    r !== "\\" && n !== r && e.add(n);
  },
  $9 = r => {
    switch (r.size) {
      case 0:
        return "";
      case 1:
        return Qo(r.values());
      default:
        let e = [...r];
        return e.some(t => t.length > 1) ? `(?:${e.join("|")})` : `[${e.join("")}]`;
    }
  },
  Sd = new Set();
function Ed(r, e, t, n, i = gH) {
  let o = "";
  for (let s of r.slice(e, t)) i ? yA(s, Sd, n) : (yA(s.toLowerCase(), Sd, n), yA(s.toUpperCase(), Sd, n)), o += $9(Sd), Sd.clear();
  return o;
}
function un(r, [e, t] = [0, r.length]) {
  if (t <= e) return r;
  let n = [],
    i = Ed(r, 0, e, !1),
    o = Ed(r, t, r.length, !1),
    s = r.slice(e, t);
  for (let a of [decodeURIComponent(s), nt(s)]) {
    if (!a) continue;
    let c = Ed(a, 0, a.length, !0);
    n.push(k9(`${i}${c}${o}`).concat("($|\\?)"));
  }
  return n.join("|");
}
var k9 = r => r.replace(/^(file:\\\/\\\/\\\/)?([a-z]):/i, (e, t = "", n) => `${t}[${n.toUpperCase()}${n.toLowerCase()}]:`);
function _r(r) {
  return r.startsWith("file:///");
}
var IA = process.platform;
function es(r) {
  return r = Un(r), IA === "win32" ? (Vw(r) && (r = r.slice(1)), r.split(/[\\//]/g).map((e, t) => t > 0 ? encodeURIComponent(e) : e).join("/")) : r.split("/").map(encodeURIComponent).join("/");
}
function Un(r) {
  return r && IA === "win32" && r[1] === ":" ? r[0].toUpperCase() + r.substring(1) : r;
}
var ts = (r, e = []) => {
    let t = r.urlFilter || "file" in r && r.file || r.url,
      n = t ? M9(t, ...e) : void 0;
    return i => !i.url.startsWith("devtools://") && n?.(i.url) !== !1;
  },
  ou = r => e => e.type === "page" && !e.url.startsWith("edge://force-signin") && r(e);
function R9(r) {
  return !!r && !Wr.isAbsolute(r) && !!(0, Pi.parse)(r).protocol;
}
var M9 = (...r) => {
  let e = i => {
      i = i.toLowerCase();
      let o = nt(i);
      o ? i = o : R9(i) && i.includes("://") && (i = i.substr(i.indexOf("://") + 3)), i.endsWith("/") && (i = i.substr(0, i.length - 1));
      let s = i.indexOf("#");
      return s !== -1 && (i = i.slice(0, i[s - 1] === "/" ? s - 1 : s)), i;
    },
    t = r.map(i => fr(e(i), "/*").replace(/(\/\*$)|\*/g, ".*")),
    n = new RegExp("^(" + t.join("|") + ")$", "g");
  return i => (n.lastIndex = 0, n.test(e(i)));
};
var xi = Symbol("ISourceMapFactory"),
  wA = Symbol("IRootSourceMapFactory"),
  Ha = class {
    constructor(e, t) {
      this.root = e;
      this.resourceProvider = t;
    }
    load(e) {
      return this.root.load(this.resourceProvider, e);
    }
    guardSourceMapFn(e, t, n) {
      return this.root.guardSourceMapFn(e, t, n);
    }
  };
Ha = I([(0, Ci.injectable)(), m(0, (0, Ci.inject)(wA)), m(1, (0, Ci.inject)(pa))], Ha);
var Cd = class {
  constructor(e, t, n) {
    this.pathResolve = e;
    this.dap = t;
    this.logger = n;
    this.hasWarnedAboutMaps = new WeakSet();
  }
  async load(e, t) {
    let n = await this.parseSourceMap(e, t.sourceMapUrl),
      i;
    "sourceRoot" in n && (i = n.sourceRoot, n.sourceRoot = void 0);
    let o = !1,
      s = [];
    if ("sections" in n) {
      s = [];
      let a = 0;
      for (let c of n.sections) {
        let u = c.map;
        s.push(...u.sources), u.sources = u.sources.map(() => `source${a++}.js`), o ||= !!u.names?.length;
      }
    } else "sources" in n && Array.isArray(n.sources) && (s = n.sources, n.sources = n.sources.map((a, c) => `source${c}.js`), o = !!n.names?.length);
    return new Zc(new zm(n), t, i ?? "", s, o);
  }
  async parseSourceMap(e, t) {
    let n;
    try {
      n = await this.parseSourceMapDirect(e, t);
    } catch (i) {
      if (n = await this.parsePathMappedSourceMap(e, t), !n) throw i;
    }
    if ("sections" in n) {
      let i = await Promise.all(n.sections.map((o, s) => "url" in o ? this.parseSourceMap(e, o.url).then(a => ({
        offset: o.offset,
        map: a
      })).catch(a => {
        this.logger.warn("sourcemap.parsing", `Error parsing nested map ${s}: ${a}`);
      }) : o));
      n.sections = i.filter(ot);
    }
    return n;
  }
  async parsePathMappedSourceMap(e, t) {
    if (qt(t)) return;
    let n = await this.pathResolve.urlToAbsolutePath({
      url: t
    });
    if (n) try {
      return this.parseSourceMapDirect(e, n);
    } catch (i) {
      this.logger.info("sourcemap.parsing", "Parsing path mapped source map failed.", i);
    }
  }
  guardSourceMapFn(e, t, n) {
    try {
      return t();
    } catch (i) {
      if (!/error parsing/i.test(String(i.message))) throw i;
      if (!this.hasWarnedAboutMaps.has(e)) {
        let o = Zm(e.metadata.compiledPath, i.message).error;
        this.dap.output({
          output: o.format + `
`,
          category: "stderr"
        }), this.hasWarnedAboutMaps.add(e);
      }
      return n();
    }
  }
  dispose() {}
  async parseSourceMapDirect(e, t) {
    let n = nt(t);
    n && (n = this.pathResolve.rebaseRemoteToLocal(n));
    let i = await e.fetch(n || t);
    if (!i.ok) throw i.error;
    let o = i.body;
    return o.slice(0, 3) === ")]}" && (o = o.substring(o.indexOf(`
`))), JSON.parse(o);
  }
};
Cd = I([(0, Ci.injectable)(), m(0, (0, Ci.inject)(Oe)), m(1, (0, Ci.inject)(Jc)), m(2, (0, Ci.inject)(W))], Cd);
var rs = class extends Cd {
  constructor() {
    super(...arguments);
    this.knownMaps = new _i(t => t.toLowerCase());
  }
  load(t, n) {
    let i = this.knownMaps.get(n.sourceMapUrl);
    if (!i) return this.loadNewSourceMap(t, n);
    let o = n.cacheKey,
      s = i.metadata.cacheKey;
    return i.reloadIfNoMtime ? o && s && o === s ? (i.reloadIfNoMtime = !1, i.prom) : this.loadNewSourceMap(t, n) : s && o && o !== s ? this.loadNewSourceMap(t, n) : i.prom;
  }
  loadNewSourceMap(t, n) {
    let i = super.load(t, n);
    return this.knownMaps.set(n.sourceMapUrl, {
      metadata: n,
      reloadIfNoMtime: !1,
      prom: i
    }), i;
  }
  dispose() {
    this.knownMaps.clear();
  }
  invalidateCache() {
    for (let t of this.knownMaps.values()) t.reloadIfNoMtime = !0;
  }
};
rs = I([(0, Ci.injectable)()], rs);
var u$ = require("path");
var su = Symbol("ISearchStrategy"),
  uce = Symbol("ISearchStrategyFallback"),
  l$ = async (r, e, t) => {
    let n,
      o = `${(0, u$.basename)(r)}.map`;
    if (e.siblings.includes(o) && (n = o), n || (typeof t > "u" && (t = await Om(r)), n = eu(t)), !(!n || (qt(n) || (n = Yo(we(r), n)), !n)) && !(!n.startsWith("data:") && !n.startsWith("file://"))) return {
      compiledPath: r,
      sourceMapUrl: n,
      cacheKey: e.mtime
    };
  };
var wH = async (r, e, t, n = {}) => {
  let i = Date.now();
  try {
    return await t();
  } finally {
    r.verbose("perf.function", "", {
      method: e,
      duration: Date.now() - i,
      ...n
    });
  }
};
var AA = Symbol("InlineSourceMapUrl"),
  p$ = 10 * 1e3,
  ga = class {
    constructor(e) {
      e.__workspaceCachePath && (this.path = AH.join(e.__workspaceCachePath, "bp-predict.json"));
    }
    async load() {
      if (this.value || !this.path) return this.value;
      try {
        this.value = JSON.parse(await xd.promises.readFile(this.path, "utf-8"));
      } catch {}
      return this.value;
    }
    async store(e) {
      this.value = e, this.path && (await xd.promises.mkdir(AH.dirname(this.path), {
        recursive: !0
      }), await xd.promises.writeFile(this.path, JSON.stringify(e)));
    }
  };
ga = I([(0, $t.injectable)(), m(0, (0, $t.inject)(be))], ga);
var Di = class {
  constructor(e, t, n, i, o, s) {
    this.outFiles = e;
    this.repo = t;
    this.logger = n;
    this.sourceMapFactory = i;
    this.sourcePathResolver = o;
    this.state = s;
  }
  async createMapping(e) {
    if (this.outFiles.empty) return new Map();
    let t = ha(),
      n = await this.state.load();
    try {
      let {
        state: i
      } = await this.repo.streamChildrenWithSourcemaps({
        files: this.outFiles,
        processMap: async o => {
          let s = [],
            a = await this.sourceMapFactory.load(o);
          for (let c of a.sources) {
            if (c === null) continue;
            let u = this.sourcePathResolver ? await this.sourcePathResolver.urlToAbsolutePath({
              url: c,
              map: a
            }) : nt(c);
            u && s.push({
              ...o,
              sourceMapUrl: qt(o.sourceMapUrl) ? {
                [AA]: o.sourceMapUrl
              } : o.sourceMapUrl,
              resolvedPath: u,
              sourceUrl: c
            });
          }
          return {
            discovered: s,
            compiledPath: pt(o.compiledPath)
          };
        },
        onProcessedMap: ({
          discovered: o
        }) => {
          for (let s of o) {
            let a = t.get(s.resolvedPath);
            a || (a = new Set(), t.set(s.resolvedPath, a)), a.add(s);
          }
        },
        lastState: n,
        ...e
      });
      i && this.state.store(i).catch(o => this.logger.warn("runtime.exception", "Error saving sourcemap cache", {
        error: o
      }));
    } catch (i) {
      this.logger.warn("runtime.exception", "Error reading sourcemaps from disk", {
        error: i
      });
    }
    return t;
  }
};
Di = I([(0, $t.injectable)(), m(0, (0, $t.inject)(Ii)), m(1, (0, $t.inject)(su)), m(2, (0, $t.inject)(W)), m(3, (0, $t.inject)(xi)), m(4, (0, $t.inject)(Oe)), m(5, (0, $t.inject)(ga))], Di);
var au = class extends Di {
  async getMetadataForPaths(e) {
    this.sourcePathToCompiled || (this.sourcePathToCompiled = this.createInitialMapping());
    let t = await this.sourcePathToCompiled;
    return e.map(n => t.get(n));
  }
  async createInitialMapping() {
    return wH(this.logger, "BreakpointsPredictor.createInitialMapping", () => this.createMapping());
  }
};
au = I([(0, $t.injectable)()], au);
var cu = class extends Di {
  constructor() {
    super(...arguments);
    this.sourcePathToCompiled = new Map();
  }
  async getMetadataForPaths(t) {
    let n = t.map(s => this.sourcePathToCompiled.get(s)),
      i = t.map((s, a) => a).filter(s => !n[s]);
    if (i.length) {
      let s = new Set(i.map(c => pt(t[c]))),
        a = this.createMapping({
          filter: (c, u) => !u || u.discovered.some(l => s.has(l.resolvedPath))
        });
      for (let c of i) this.sourcePathToCompiled.set(t[c], a), n[c] = a;
    }
    return await Promise.all(n.map(async (s, a) => (await s).get(t[a])));
  }
};
cu = I([(0, $t.injectable)()], cu);
var ba = Symbol("IBreakpointsPredictor"),
  ya = class {
    constructor(e, t, n, i) {
      this.bpSearch = e;
      this.outFiles = t;
      this.logger = n;
      this.sourceMapFactory = i;
      this.predictedLocations = new Map();
      this.longParseEmitter = new D();
      this.targetedMode = !1;
      this.onLongParse = this.longParseEmitter.event;
    }
    async predictBreakpoints(e) {
      if (!e.source.path || !e.breakpoints?.length) return;
      let t = await this.getMetadataForPaths([e.source.path]).then(i => i[0]);
      if (!t) return;
      let n = async (i, o, s) => {
        let a = typeof s.sourceMapUrl == "string" ? s.sourceMapUrl : s.sourceMapUrl.hasOwnProperty(AA) ? s.sourceMapUrl[AA] : await xd.promises.readFile(s.compiledPath, "utf8").then(eu);
        if (!a) return [];
        let c = await this.sourceMapFactory.load({
            ...s,
            sourceMapUrl: a
          }),
          u = this.sourceMapFactory.guardSourceMapFn(c, () => pH(s.sourceUrl, {
            lineNumber: i,
            columnNumber: o || 1
          }, c), () => null);
        if (!u || u.line === null) return [];
        let l = await this.getMetadataForPaths([s.compiledPath]).then(p => p[0]);
        return l ? (await Promise.all([...l].map(d => n(u.line, u.column, d)))).flat() : [{
          absolutePath: s.compiledPath,
          lineNumber: u.line || 1,
          columnNumber: u.column ? u.column + 1 : 1
        }];
      };
      for (let i of e.breakpoints ?? []) {
        let o = `${e.source.path}:${i.line}:${i.column || 1}`;
        if (this.predictedLocations.has(o)) return;
        let s = [];
        this.predictedLocations.set(o, s);
        for (let a of t) s.push(...(await n(i.line, i.column || 0, a)));
      }
    }
    async getPredictionForSource(e) {
      return this.getMetadataForPaths([e]).then(t => t[0]);
    }
    async getMetadataForPaths(e) {
      let t = setTimeout(() => {
          this.longParseEmitter.fire(), this.logger.warn("runtime.sourcemap", "Long breakpoint predictor runtime", {
            longPredictionWarning: p$,
            patterns: [...this.outFiles.explode()].join(", ")
          });
        }, p$),
        n = await this.bpSearch.getMetadataForPaths(e);
      return clearTimeout(t), n;
    }
    predictedResolvedLocations(e) {
      let t = `${e.absolutePath}:${e.lineNumber}:${e.columnNumber || 1}`;
      return this.predictedLocations.get(t) ?? [];
    }
  };
ya = I([(0, $t.injectable)(), m(0, (0, $t.inject)(Di)), m(1, (0, $t.inject)(Ii)), m(2, (0, $t.inject)(W)), m(3, (0, $t.inject)(xi))], ya);
var Oi = g(T());