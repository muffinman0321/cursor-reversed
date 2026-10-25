var C_ = class {
    constructor() {
      this.replays = new Map();
    }
    addReplay(e, t, n) {
      let i = this.replays.get(e);
      return i || (i = new Fd(), this.replays.set(e, i)), i.push({
        event: `${e}.${t}`,
        params: n
      });
    }
    capture(e, t, n, i) {
      let o = e[t];
      if (i === 0) o.on(n, s => this.addReplay(t, n, s));else if (i === 2) {
        let s;
        o.on(n, a => {
          s?.(), s = this.addReplay(t, n, a);
        });
      } else {
        let s = new Fd();
        o.on(n, a => {
          s.size === i.cap && s.shift()?.(), s.push(this.addReplay(t, n, a));
        });
      }
    }
    filter(e, t) {
      let n = this.replays.get(e);
      n && n.applyFilter(t);
    }
    clearEvent(e, t) {
      let n = `${e}.${t}`;
      this.filter(e, i => i.event !== n);
    }
    clearDomain(e) {
      this.replays.delete(e);
    }
    read(e) {
      return this.replays.get(e) ?? [];
    }
  },
  yg = Symbol("ICdpProxyProvider"),
  Ru = class {
    constructor(e, t, n) {
      this.cdp = e;
      this.portTracker = t;
      this.logger = n;
      this.disposables = new ce();
      this.replay = new C_();
      this.jsDebugApi = {
        subscribe: (e, {
          events: t
        }) => {
          for (let n of t) n.endsWith(EM) ? e.pushDisposable(this.cdp.session.onPrefix(n.slice(0, -EM.length), i => e.send({
            method: i.method,
            params: i.params
          }))) : e.pushDisposable(this.cdp.session.on(n, i => e.send({
            method: n,
            params: i
          })));
          return {};
        }
      };
      this.replay.capture(e, "CSS", "styleSheetAdded", 0), this.replay.capture(e, "Debugger", "paused", 2), this.replay.capture(e, "Runtime", "executionContextCreated", {
        cap: 50,
        type: 1
      }), this.replay.capture(e, "Runtime", "consoleAPICalled", {
        cap: 50,
        type: 1
      }), e.Debugger.on("resumed", () => {
        this.replay.clearEvent("Debugger", "paused");
      }), e.CSS.on("fontsUpdated", i => {
        i.font && this.replay.addReplay("CSS", "fontsUpdated", i);
      }), e.CSS.on("styleSheetRemoved", i => this.replay.filter("CSS", o => o.params.styleSheetId !== i.styleSheetId));
    }
    async proxy() {
      this.server || (this.server = this.createServer());
      let {
          server: e,
          path: t
        } = await this.server,
        n = e.address();
      return {
        host: n.address,
        port: n.port,
        path: t
      };
    }
    async createServer() {
      let e = `/${(0, PM.randomBytes)(20).toString("hex")}`,
        t = await gg(this.portTracker, {
          perMessageDeflate: !0,
          path: e
        });
      return this.logger.info("proxyActivity", "activated cdp proxy"), t.on("connection", n => {
        let i = new x_(n, this.logger);
        this.logger.info("proxyActivity", "accepted proxy connection", {
          id: i.id
        }), n.on("close", () => {
          this.logger.verbose("proxyActivity", "closed proxy connection", {
            id: i.id
          }), this.disposables.disposeObject(i);
        }), n.on("message", async o => {
          let s;
          try {
            s = JSON.parse(o.toString());
          } catch (d) {
            return i.send({
              id: 0,
              error: {
                code: -32700,
                message: d.message
              }
            });
          }
          this.logger.verbose("proxyActivity", "received proxy message", s);
          let {
              method: a,
              params: c,
              id: u = 0
            } = s,
            [l, p] = a.split(".");
          try {
            let d = l === SM ? await this.invokeJsDebugDomainMethod(i, p, c) : await this.invokeCdpMethod(i, l, p, c);
            i.send({
              id: u,
              result: d
            });
          } catch (d) {
            let f = d instanceof va && d.cause ? d.cause : {
              code: 0,
              message: d.message
            };
            i.send({
              id: u,
              error: f
            });
          }
        });
      }), {
        server: t,
        path: e
      };
    }
    dispose() {
      this.disposables.dispose(), this.server?.then(e => e.server.close()), this.server = void 0;
    }
    invokeCdpMethod(e, t, n, i) {
      let o = this.cdp.session.sendOrDie(`${t}.${n}`, i);
      switch (n) {
        case "enable":
          for (let s of this.replay.read(t)) e.send({
            method: s.event,
            params: s.params
          });
          break;
        case "disable":
          this.replay.clearDomain(t);
          break;
        default:
      }
      return o;
    }
    invokeJsDebugDomainMethod(e, t, n) {
      if (!this.jsDebugApi.hasOwnProperty(t)) throw new va(t).setCause(-32601, `${SM}.${t} not found`);
      return this.jsDebugApi[t](e, n);
    }
  };
Ru = I([(0, Mu.injectable)(), m(0, (0, Mu.inject)(Qe)), m(1, (0, Mu.inject)(Ke)), m(2, (0, Mu.inject)(W))], Ru);
var ZJ = 0,
  x_ = class {
    constructor(e, t) {
      this.webSocket = e;
      this.logger = t;
      this.disposables = new ce();
      this.id = ZJ++;
    }
    pushDisposable(e) {
      this.disposables.push(e);
    }
    dispose() {
      this.disposables.dispose(), this.webSocket.close();
    }
    send(e) {
      this.logger.verbose("proxyActivity", "send proxy message", e), this.webSocket.send(JSON.stringify(e));
    }
  };
var xM = require("./vendor/acorn-loose.js"),
  Jd = g(T());
var D_ = Tt(function (r, e, t) {
    let n = t ? "variable" : "property",
      i = (l, p, d) => {
        if (p !== "function") return n;
        if (l === "constructor") return "class";
        let f = String(d);
        return f.startsWith("class ") || f.includes("[native code]") && /^[A-Z]/.test(l) ? "class" : t ? "function" : "method";
      },
      o = l => {
        switch (typeof l) {
          case "number":
          case "boolean":
            return `${l}`;
          case "object":
            return l === null ? "null" : l.constructor.name || "object";
          case "function":
            return `fn(${new Array(l.length).fill("?").join(", ")})`;
          default:
            return typeof l;
        }
      },
      s = [],
      a = new Set(),
      c = "~",
      u = r === void 0 ? this : r;
    for (; u != null; u = u.__proto__) {
      c += "~";
      let l = Object.getOwnPropertyNames(u).filter(p => p.startsWith(e) && !p.match(/^\d+$/));
      for (let p of l) {
        if (a.has(p)) continue;
        a.add(p);
        let d = Object.getOwnPropertyDescriptor(u, p),
          f = n,
          h;
        try {
          let H = u[p];
          f = i(p, typeof d?.value, H), h = o(H);
        } catch {}
        s.push({
          label: p,
          sortText: c + p.replace(/^_+/, H => "{".repeat(H.length)),
          type: f,
          detail: h
        });
      }
      t = !1;
    }
    return {
      result: s,
      isArray: this instanceof Array
    };
  }),
  CM = fa(D_.source);
var eY = r => {
  switch (r.type) {
    case "ClassDeclaration":
    case "ClassExpression":
      return {
        type: "class",
        id: r.id
      };
    case "MethodDefinition":
      return {
        type: r.key?.type === "Identifier" && r.key.name === "constructor" ? "constructor" : "method",
        id: r.key
      };
    case "VariableDeclarator":
      return {
        type: r.init?.type === "FunctionExpression" || r.init?.type === "ArrowFunctionExpression" ? "function" : "variable",
        id: r.id
      };
  }
};
function tY(r) {
  let e = !1;
  return zo(r, {
    enter(t) {
      if (t.type === "CallExpression" || t.type === "NewExpression" || t.type === "UnaryExpression" && t.operator === "delete" || t.type === "ClassBody") return e = !0, 0;
    }
  }), e;
}
var bg = Symbol("ICompletions"),
  Ou = class {
    constructor(e, t) {
      this.evaluator = e;
      this.cdp = t;
    }
    async completions(e) {
      let t = Si(e.expression),
        n = new Zo(e.expression).convert(e.position),
        i = () => Promise.resolve([]);
      return zo(t, {
        enter: (o, s) => {
          let a = o;
          if (a.start < n && n <= a.end) {
            if (o.type === "MemberExpression" || o.type === "Identifier" && s?.type === "MemberExpression" && !s.computed && s.object !== o) {
              let c = o.type === "MemberExpression" ? o : s;
              i = c.computed ? () => this.elementAccessCompleter(e, c, n) : () => this.propertyAccessCompleter(e, c, n);
            } else o.type === "Identifier" && (i = () => this.identifierCompleter(e, t, o, n));
            s = o;
          }
        }
      }), i().then(o => o.sort((s, a) => s.sortText > a.sortText ? 1 : -1));
    }
    async elementAccessCompleter(e, t, n) {
      if (t.property.type !== "Literal" || typeof t.property.value != "string") return [];
      let i = e.expression.slice(Xo(t.property) + 1, n);
      return (await this.defaultCompletions(e, i)).filter(s => s.sortText !== "~~[").map(s => ({
        ...s,
        text: JSON.stringify(s.text ?? s.label) + "]",
        start: Xo(t.property),
        length: mA(t.property) - Xo(t.property)
      }));
    }
    async identifierCompleter(e, t, n, i) {
      let o = [];
      zo(t, {
        enter(c) {
          let u = eY(c);
          u?.id?.type === "Identifier" && o.push({
            label: u.id.name,
            type: u.type,
            sortText: u.id.name
          });
        }
      });
      let s = e.expression.slice(Xo(n), i),
        a = [...o, ...(await this.defaultCompletions(e, s))];
      return this.evaluator.hasReturnValue && e.executionContextId !== void 0 && ho.startsWith(s) && a.push({
        sortText: `~${ho}`,
        label: ho,
        type: "variable"
      }), a;
    }
    async propertyAccessCompleter(e, t, n) {
      let {
          result: i,
          isArray: o
        } = await this.completePropertyAccess({
          executionContextId: e.executionContextId,
          stackFrame: e.stackFrame,
          expression: FT(e.expression, t.object),
          prefix: (0, xM.isDummy)(t.property) ? "" : e.expression.slice(Xo(t.property), n),
          throwOnSideEffect: tY(t)
        }),
        s = Xo(t.property) - 1,
        a = /^[$a-z_][0-9a-z_$]*$/i;
      for (let c of i) a.test(c.label) || (c.text = `[${JSON.stringify(c.label)}]`, c.start = s, c.length = 1);
      if (o) {
        let c = "index";
        i.unshift({
          label: `[${c}]`,
          text: `[${c}]`,
          type: "property",
          sortText: "~~[",
          start: s,
          selectionStart: 1,
          selectionLength: c.length,
          length: 1
        });
      }
      return i;
    }
    async completePropertyAccess({
      executionContextId: e,
      stackFrame: t,
      expression: n,
      prefix: i,
      isInGlobalScope: o = !1,
      throwOnSideEffect: s = !1
    }) {
      let a = {
          expression: `(${n})`,
          objectGroup: "console",
          silent: !0,
          throwOnSideEffect: s
        },
        c = t && t.callFrameId(),
        u = await this.evaluator.evaluate(c ? {
          ...a,
          callFrameId: c
        } : {
          ...a,
          contextId: e
        }, {
          stackFrame: t
        });
      if (!u || u.exceptionDetails) return {
        result: [],
        isArray: !1
      };
      if (!u.result.objectId) {
        let l = {
            ...a,
            returnByValue: !0,
            throwOnSideEffect: !1,
            expression: CM.expr(`(${n})`, JSON.stringify(i), JSON.stringify(o))
          },
          p = await this.evaluator.evaluate(c ? {
            ...l,
            callFrameId: c
          } : {
            ...l,
            contextId: e
          });
        return !p || p.exceptionDetails ? {
          result: [],
          isArray: !1
        } : p.result.value;
      }
      try {
        return (await D_({
          cdp: this.cdp,
          args: [void 0, i, o],
          objectId: u.result.objectId,
          returnByValue: !0
        })).value;
      } catch {
        return {
          result: [],
          isArray: !1
        };
      } finally {
        this.cdp.Runtime.releaseObject({
          objectId: u.result.objectId
        });
      }
    }
    async defaultCompletions(e, t = "") {
      for (let n of ["self", "global", "this"]) {
        let {
          result: i
        } = await this.completePropertyAccess({
          executionContextId: e.executionContextId,
          stackFrame: e.stackFrame,
          expression: n,
          prefix: t,
          isInGlobalScope: !0
        });
        if (e.stackFrame) {
          let o = t.toLowerCase(),
            s = new Set(i.map(a => a.label));
          for (let a of await e.stackFrame.completions()) s.has(a.label) || !a.label.toLowerCase().includes(o) || (s.add(a.label), i.push(a));
        }
        return i.push(...this.syntheticCompletions(e, t)), i;
      }
      return this.syntheticCompletions(e, t);
    }
    syntheticCompletions(e, t) {
      return this.evaluator.hasReturnValue && ho.startsWith(t) ? [{
        sortText: `~${ho}`,
        label: ho,
        type: "variable"
      }] : [];
    }
  };
Ou = I([(0, Jd.injectable)(), m(0, (0, Jd.inject)(pn)), m(1, (0, Jd.inject)(Qe))], Ou);
var Pg = g(ie());
var Bi = class {
  constructor(e, t) {
    this._tokens = [];
    this._separator = t || "", this._budget = e - 1 - this._separator.length;
  }
  append(e) {
    if (e.length > this.budget()) {
      this.appendEllipsis();
      return;
    }
    this._append(e);
  }
  _append(e) {
    this._tokens.length && (this._budget -= this._separator.length), this._tokens.push(e), this._budget -= e.length;
  }
  appendEllipsis() {
    this._tokens[this._tokens.length - 1] !== "\u2026" && this._append("\u2026");
  }
  checkBudget() {
    return this._budget <= 0 && this.appendEllipsis(), this._budget > 0;
  }
  budget() {
    return this._budget - (this._tokens.length ? this._separator.length : 0);
  }
  build() {
    return this._tokens.join(this._separator);
  }
  isEmpty() {
    return !this._tokens.length;
  }
};
var ZM = g(YM());
var gY = 1e4;
function yY(r, e) {
  if (!r.includes("%")) return [{
    type: "string",
    value: r
  }];
  let t = [];
  function n(c) {
    if (!c) return;
    let u = t[t.length - 1];
    u?.type === "string" ? u.value += c : t.push({
      type: "string",
      value: c
    });
  }
  function i(c, u, l) {
    t.push({
      type: "specifier",
      specifier: c,
      precision: u,
      substitutionIndex: l
    });
  }
  let o = 0,
    s = 0,
    a = new RegExp(`%%|%(?:(\\d+)\\$)?(?:\\.(\\d*))?([${e.join("")}])`, "g");
  for (let c = a.exec(r); c; c = a.exec(r)) {
    let u = c.index;
    if (u > o && n(r.substring(o, u)), c[0] === "%%") n("%");else {
      let [, l, p, d] = c;
      l && Number(l) > 0 && (s = Number(l) - 1);
      let f = p ? Number(p) : void 0;
      i(d, f, s), ++s;
    }
    o = u + c[0].length;
  }
  return n(r.substring(o)), t;
}
function R_(r, e, t) {
  let n = yY(r, Array.from(t.keys())),
    i = new Set(),
    o = t.get("");
  if (!o) throw new Error("Expected to hav a default formatter");
  let s = new Bi(gY),
    a = !1;
  for (let c = 0; s.checkBudget() && c < n.length; ++c) {
    let u = n[c];
    if (u.type === "string") {
      s.append(u.value);
      continue;
    }
    let l = u.substitutionIndex;
    if (l >= e.length) {
      s.append("%" + (u.precision || "") + u.specifier);
      continue;
    }
    i.add(l), u.specifier === "c" && (a = !0);
    let p = t.get(u.specifier) || o;
    s.append(p(e[l], {
      budget: s.budget(),
      quoted: !1
    }));
  }
  a && s.append("\x1B[0m");
  for (let c = 0; s.checkBudget() && c < e.length; ++c) i.has(c) || (i.add(c), (r || c) && s.append(" "), s.append(o(e[c], {
    budget: s.budget(),
    quoted: !1
  })));
  return {
    result: s.build(),
    usedAllSubs: i.size === e.length
  };
}
function QM(r) {
  try {
    return new ZM.default(r).ansi256().object().ansi256;
  } catch {}
}
function e1(r) {
  let e = /\s*(.*?)\s*:\s*(.*?)\s*(?:;|$)/g,
    t = "\x1B[0m",
    n = e.exec(r);
  for (; n !== null;) {
    if (n.length === 3) switch (n[1]) {
      case "color":
        let i = QM(n[2]);
        i && (t += `\x1B[38;5;${i}m`);
        break;
      case "background":
      case "background-color":
        let o = QM(n[2]);
        o && (t += `\x1B[48;5;${o}m`);
        break;
      case "font-weight":
        n[2] === "bold" && (t += "\x1B[1m");
        break;
      case "font-style":
        n[2] === "italic" && (t += "\x1B[3m");
        break;
      case "text-decoration":
        n[2] === "underline" && (t += "\x1B[4m");
        break;
      default:
    }
    n = e.exec(r);
  }
  return t;
}
var r1 = r => r.replace(/\n/gm, "\\n").replace(/\r/gm, "\\r").replace(/\t/gm, "\\t"),
  vY = {
    budget: 1e5,
    quoted: !0
  },
  t1 = {
    budget: 1e3,
    quoted: !0,
    postProcess: r1
  },
  IY = {
    budget: 1 / 0,
    quoted: !1
  },
  wY = {
    budget: 1e3,
    quoted: !0,
    postProcess: r1
  },
  AY = {
    budget: 1e5,
    quoted: !0
  },
  _g = r => {
    switch (r) {
      case "repl":
        return vY;
      case "hover":
        return t1;
      case "propertyValue":
        return t1;
      case "watch":
        return wY;
      case "copy":
      case "clipboard":
        return IY;
      default:
        return AY;
    }
  };
var _Y = 30,
  SY = 100,
  M_ = 20,
  EY = 1e4,
  PY = 3,
  n1 = 120,
  O_ = new Set(["null", "regexp", "date"]);
function Ra(r) {
  return r.type === "function" || r.type === "object" && !O_.has(r.subtype);
}
function N_(r) {
  return r.subtype === "array" || r.subtype === "typedarray";
}
function Ma(r, e, t) {
  let n = _g(e),
    i = Sg(r, n, t);
  return r.preview?.subtype === "regexp" ? i : n.postProcess?.(i) ?? i;
}
function Sg(r, e, t) {
  return r.type === "function" ? r.description ? c1(r.description, e.budget) : "<function>" : r.type === "object" && r.subtype === "node" ? r.description : "preview" in r && r.preview ? Eg(r.preview, e.budget, t) : a1(r, e.budget, e.quoted, t);
}
function Eg(r, e, t) {
  return N_(r) ? CY(r, e) : r.subtype === "internal#entry" ? Ei(r.description || "", e) : r.type === "function" ? c1(r.description, e) : Ra(r) ? xY(r, e, t) : LY(r, e, t);
}
function CY(r, e) {
  let t = new Bi(e),
    n = r.description,
    i = n.match(/[^(]*\(([\d]+)\)/);
  if (!i) return n;
  let o = parseInt(i[1], 10);
  n.startsWith("Array(") && (n = n.substring(5)), t.append(Ei(n, t.budget())), t.append(" ");
  let s = new Bi(t.budget() - 2, ", "),
    a = -1;
  for (let c of r.properties) {
    if (!s.checkBudget()) break;
    if (isNaN(c.name)) continue;
    let u = parseInt(c.name, 10);
    u > a + 1 && s.appendEllipsis(), a = u, s.append(ef(c, s.budget()));
  }
  o > a + 1 && s.appendEllipsis();
  for (let c of r.properties) {
    if (!s.checkBudget()) break;
    isNaN(c.name) && s.append(ef(c, s.budget(), c.name));
  }
  return r.overflow && s.appendEllipsis(), t.append("[" + s.build() + "]"), t.build();
}
function xY(r, e, t) {
  let n = new Bi(e, " ");
  r.description !== "Object" && n.append(Ei(r.description, n.budget()));
  let i = new Map(),
    o = r.properties || [];
  for (let d of o) i.set(d.name, d);
  let s = i.get("[[PrimitiveValue]]");
  if (s) return n.append(`(${ef(s, n.budget() - 2)})`), n.build();
  let a = i.get("[[PromiseStatus]]"),
    c = i.get("[[PromiseValue]]");
  if (a && c) return a.value === "pending" ? n.append(`{<${a.value}>}`) : n.append(`{${ef(c, n.budget() - 2, `<${a.value}>`)}}`), n.build();
  let u = i.get("[[GeneratorStatus]]");
  if (u) return n.append(`{<${u.value}>}`), n.build();
  let l = new Bi(n.budget() - 2, ", ");
  for (let d of o) {
    if (!l.checkBudget()) break;
    l.append(ef(d, l.budget(), d.name));
  }
  for (let d of r.entries || []) {
    if (!l.checkBudget()) break;
    if (d.key) {
      let f = Eg(d.key, Math.min(M_, l.budget()), t),
        h = Eg(d.value, Math.min(M_, l.budget() - f.length - 4), t);
      l.append(Bu(f, " => ", h, l.budget()));
    } else l.append(Eg(d.value, Math.min(M_, l.budget()), t));
  }
  r.overflow && l.appendEllipsis();
  let p = l.build();
  return p ? n.append("{" + p + "}") : n.isEmpty() && n.append("{}"), n.build();
}
function i1(r, e) {
  return r.length <= e ? r : "\u2026";
}
function DY(r, e) {
  return r.length >= e ? r.slice(0, e - 1) + "\u2026" : r;
}
function LY(r, e, t) {
  if (r.type === "object" && r.subtype === "null") return i1("null", e);
  if (r.type === "undefined") return i1("undefined", e);
  if (r.type === "string") {
    let n = r.description ?? r.value;
    return t?.hex && (n = Buffer.from(n, "utf8").toString("hex")), tu(n, e);
  }
  return r.type === "number" || r.type === "bigint" ? tf(r, !1, e, t) : DY(r.description || "", e);
}
function Bu(r, e, t, n) {
  return r === void 0 ? tu(t, n) : r.length + e.length > n ? Ei(r, n) : `${r}${e}${tu(t, n - r.length - e.length)}`;
}
function ef(r, e, t) {
  return e = Math.min(e, SY), r.type === "function" ? Bu(t, ": ", "\u0192", e) : r.type === "object" && r.value === "Object" ? Bu(t, ": ", "{\u2026}", e) : typeof r.value > "u" ? Bu(t, ": ", `<${r.type}>`, e) : r.type === "string" ? Bu(t, ": ", s1(r.value), e) : Bu(t, ": ", r.value ?? "unknown", e);
}
function s1(r) {
  let e = r.includes("'") ? r.includes('"') ? r.includes("`") ? "'" : "`" : '"' : "'",
    t = new RegExp(`[${e}\\\\]`, "g");
  return `${e}${r.replace(t, "\\$&")}${e}`;
}
function a1(r, e, t, n) {
  if (r.type === "string") {
    let i = r.value || (r.description ? r.description : "");
    n?.hex && (i = Buffer.from(i, "utf8").toString("hex"), t = !1);
    let o = tu(i, t ? e - 2 : e);
    return t ? s1(o) : o;
  }
  return r.type === "undefined" ? "undefined" : r.subtype === "null" ? "null" : r.type === "bigint" || r.type === "number" ? tf(r, !1, e, n) : r.description ? Ei(r.description, Math.max(e, 1e5)) : Ei(String("value" in r ? r.value : r.description), e);
}
function c1(r, e) {
  let t = new Bi(e),
    n = r.replace(/^function [gs]et /, "function ").replace(/^function [gs]et\(/, "function(").replace(/^[gs]et /, ""),
    i = n.match(/^(async\s+function)/),
    o = n.startsWith("function*"),
    s = n.startsWith("*"),
    a = !o && n.startsWith("function"),
    c = n.startsWith("class ") || n.startsWith("class{"),
    u = n.indexOf("=>"),
    l = !i && !o && !a && !c && u > 0,
    p;
  if (c) {
    p = n.substring(5);
    let h = /^[^{\s]+/.exec(p.trim()),
      H = "";
    h && (H = h[0].trim() || ""), f("class", p, H);
  } else if (i) p = n.substring(i[1].length), f("async \u0192", p, d(p));else if (o) p = n.substring(9), f("\u0192*", p, d(p));else if (s) p = n.substring(1), f("\u0192*", p, d(p));else if (a) p = n.substring(8), f("\u0192", p, d(p));else if (l) {
    let h = n;
    n.length > _Y && (h = n.substring(0, u + 2) + " {\u2026}"), f("", n, h);
  } else f("\u0192", n, d(n));
  return t.build();
  function d(h) {
    let H = h.indexOf("("),
      b = h.match(/\)\s*{/),
      A = b && b.index || 0;
    if (H !== -1 && b && A > H) {
      let L = h.substring(0, H).trim() || "",
        F = h.substring(H, A + 1);
      return L + F;
    }
    return "()";
  }
  function f(h, H, b) {
    t.checkBudget() && (h.length && t.append(h + " "), H = H.trim(), H.endsWith(" { [native code] }") && (H = H.substring(0, H.length - 18)), t.budget() >= H.length ? t.append(H) : t.append(b.replace(/\n/g, " ")));
  }
}
function Oa(r) {
  let e = r;
  if (e.type !== "object" || e.subtype === "null") return {
    title: a1(e, EY, !1, void 0)
  };
  let t = e.description ?? e.className ?? "Error",
    n = /^\s+at\s/m.exec(t);
  if (!n) {
    let i = t.lastIndexOf(`
`);
    return i === -1 ? {
      title: t
    } : {
      title: t.substring(0, i)
    };
  }
  return {
    title: t.substring(0, n.index - 1),
    stackTrace: t.substring(n.index + 2)
  };
}
function tf(r, e, t, n) {
  if (r.type === "number") {
    if ("unserializableValue" in r) return r.unserializableValue;
    let s = r.value !== void 0 ? r.value : +r.description;
    return n?.hex ? s.toString(16) : String(s);
  }
  if (r.type === "bigint") {
    let s = r.unserializableValue || r.description;
    return n?.hex ? BigInt(s.slice(0, -1)).toString(16) : s;
  }
  let i = r,
    o = typeof i.value == "number" ? i.value : +String(i.description);
  return Ei(String(e ? Math.floor(o) : o), t);
}
function TY(r, e) {
  return tu(String(typeof r.value < "u" ? r.value : r.description), e);
}
function u1(r) {
  let e = [],
    t = new Set([void 0]),
    n = new Map();
  for (let l of r.properties.filter(p => p.valuePreview)) {
    let p = new Map();
    p.set(void 0, l.name), n.set(void 0, Math.max(n.get(void 0) || 0, l.name.length)), e.push(p), l.valuePreview?.properties.map(d => {
      d.value && (t.add(d.name), p.set(d.name, d.value), n.set(d.name, Math.max(n.get(d.name) || 0, d.value.length)));
    });
  }
  for (let l of t.values()) l && n.set(l, Math.max(n.get(l) || 0, l.length));
  let i = Array.from(n.values()).reduce((l, p) => l + p, 0),
    o = n1 - 4 - (t.size - 1) * 3;
  if (i > o) {
    let l = o / i;
    for (let p of n.keys()) {
      let d = Math.max(PY, n.get(p) * l | 0);
      n.set(p, d);
    }
  }
  let s = [];
  for (let l of t.values()) s.push("-".repeat(n.get(l)));
  let a = "[-" + s.join("-|-") + "-]",
    c = [];
  c.push(a.replace("[", "\u256D").replace(/\|/g, "\u252C").replace("]", "\u256E").replace(/-/g, "\u2504"));
  let u = [];
  for (let l of t.values()) u.push(o1(l || "", n.get(l)));
  c.push("\u250A " + u.join(" \u250A ") + " \u250A"), c.push(a.replace("[", "\u251C").replace(/\|/g, "\u253C").replace("]", "\u2524").replace(/-/g, "\u2504"));
  for (let l of e) {
    let p = [];
    for (let d of t.values()) p.push(o1(l.get(d) || "", n.get(d)));
    c.push("\u250A " + p.join(" \u250A ") + " \u250A");
  }
  return c.push(a.replace("[", "\u2570").replace(/\|/g, "\u2534").replace("]", "\u256F").replace(/-/g, "\u2504")), c.map(l => Ei(l, n1)).join(`
`);
}
var F_ = new Map([["", (r, e) => Sg(r, e)], ["s", (r, e) => TY(r, e.budget)], ["i", (r, e) => tf(r, !0, e.budget, void 0)], ["d", (r, e) => tf(r, !0, e.budget, void 0)], ["f", (r, e) => tf(r, !1, e.budget, void 0)], ["c", r => e1(r.value)], ["o", (r, e) => Sg(r, e)], ["O", (r, e) => Sg(r, e)]]);
function o1(r, e) {
  return r.length === e ? r : r.length < e ? r + " ".repeat(e - r.length) : Ei(r, e);
}
var p1 = Tt(function () {
  return this;
});
var Cg = class {
  constructor(e, t) {
    this.protoObj = e;
    this.cdp = t;
  }
  async toDap(e) {
    if (!this.protoObj.objectId) return {
      category: "stderr",
      output: Pg.t("Only objects can be queried")
    };
    let t = await this.cdp.Runtime.queryObjects({
      prototypeObjectId: this.protoObj.objectId,
      objectGroup: "console"
    });
    if (await this.cdp.Runtime.releaseObject({
      objectId: this.protoObj.objectId
    }), !t) return {
      category: "stderr",
      output: Pg.t("Could not query the provided object")
    };
    let n;
    try {
      n = await p1({
        cdp: this.cdp,
        args: [],
        objectId: t.objects.objectId,
        objectGroup: "console",
        generatePreview: !0
      });
    } catch (s) {
      return {
        category: "stderr",
        output: Pg.t(s.message)
      };
    }
    let i = "\x1B[32mobjects: " + Ma(n, "repl") + "\x1B[0m";
    return {
      category: "stdout",
      output: "",
      variablesReference: e.replVariables.createVariableForOutput(i, [n]).id
    };
  }
};
var d1 = /^(\W*at .*\()(.*):(\d+):(\d+)(\))$/,
  f1 = /^(\W*at )(.*):(\d+):(\d+)$/,
  ds = class {
    constructor(e) {
      this.stack = e;
    }
    static isStackLike(e) {
      return d1.test(e) || f1.test(e);
    }
    *[Symbol.iterator]() {
      for (let e of this.stack.split(`
`)) {
        let t = d1.exec(e) || f1.exec(e);
        if (!t) {
          yield e + `
`;
          continue;
        }
        let [, n, i, o, s, a] = t;
        n && (yield n), yield new B_(i, new Ze(Number(o), Number(s))), a && (yield a), yield `
`;
      }
    }
  },
  B_ = class {
    constructor(e, t) {
      this.path = e;
      this.position = t;
    }
    toString() {
      return `${this.path}:${this.position.lineNumber}:${this.position.columnNumber}`;
    }
  };
var xr = g(ie());
var rf = g(T());
async function U_(r) {
  let e = await r.uiLocation();
  return e ? e.source.blackboxed() ? 2 : hr(e.source) && !e.isMapped && e.unmappedReason === 3 ? 1 : 0 : 0;
}
var $Y = new Set(["breakpoint", "exception", "entry"]),
  kY = 256,
  fs = class {
    constructor(e, t) {
      this.launchConfig = e;
      this.logger = t;
      this._smartStepCount = 0;
    }
    resetSmartStepCount() {
      this._smartStepCount > 0 && (this.logger.verbose("internal", `smartStep: skipped ${this._smartStepCount} steps`), this._smartStepCount = 0);
    }
    async getSmartStepDirection(e, t) {
      if (!this.launchConfig.smartStep || $Y.has(e.reason)) return;
      let n = (await e.stackTrace.loadFrames(1)).find(Wo(cr));
      if ((n && (await U_(n))) === 0) {
        this.resetSmartStepCount();
        return;
      }
      return this._smartStepCount++ > kY ? 2 : t?.reason === "step" ? t.direction : 0;
    }
  };
fs = I([(0, rf.injectable)(), m(0, (0, rf.inject)(be)), m(1, (0, rf.inject)(W))], fs);
var h1 = Tt(function () {
    return [Symbol.for("debug.description"), Symbol.for("nodejs.util.inspect.custom")];
  }),
  m1 = fa(function (r, e) {
    let t = {},
      n = "<<default preview>>";
    if (typeof this != "object" || !this) return t;
    for (let [i, o] of Object.entries(this)) {
      if (e) try {
        let s = e.call(o, n);
        if (s !== n) {
          t[i] = String(s);
          continue;
        }
      } catch (s) {
        t[i] = `<<indescribable>>${JSON.stringify([String(s), i])}`;
        continue;
      }
      if (typeof o == "object" && o) {
        let s;
        for (let a of runtimeArgs[0]) if (typeof o[a] == "function") try {
          s = o[a](2);
          break;
        } catch {}
        !s && !String(o.toString).includes("[native code]") && (s = String(o)), s && !s.startsWith("[object ") && (t[i] = s.length >= r ? s.slice(0, r) + "\u2026" : s);
      }
    }
    return t;
  }),
  xg = fa(function (r, e) {
    if (e) try {
      let t = "<<default preview>>",
        n = e.call(this, t);
      if (n !== t) return String(n);
    } catch (t) {
      return `<<indescribable>>${JSON.stringify([String(t), "object"])}`;
    }
    if (typeof this == "object" && this) {
      let t;
      for (let n of [Symbol.for("debug.description"), Symbol.for("nodejs.util.inspect.custom")]) if (typeof this[n] == "function") try {
        t = this[n](2);
        break;
      } catch {}
      if (!t && !String(this.toString).includes("[native code]") && (t = String(this)), t && !t.startsWith("[object ")) return t.length >= r ? t.slice(0, r) + "\u2026" : t;
    }
  });
var Ae = g(ie()),
  x1 = require("crypto");
var gn = class r {
  constructor(e = process.hrtime()) {
    this.value = e;
  }
  get ms() {
    return this.s * 1e3;
  }
  get s() {
    return this.value[0] + this.value[1] / 1e9;
  }
  elapsed() {
    return new r().subtract(this);
  }
  subtract(e) {
    let t = this.value[1] - e.value[1],
      n = this.value[0] - e.value[0];
    return t < 0 && (t += 1e9, n--), new r([n, t]);
  }
};
var Uu = class {
  constructor(e, t, n, i, o, s) {
    this.launchConfig = e;
    this.targetInfo = t;
    this.parentTarget = n;
    this.targetOriginValue = i;
    this.cdp = o;
    this.logger = s;
    this.onNameChanged = new D().event;
    this.attached = !1;
    this.isWaitingForDebugger = !0;
    o.pause();
  }
  id() {
    return this.targetInfo.targetId;
  }
  name() {
    return this.targetInfo.title;
  }
  fileName() {
    return this.targetInfo.url;
  }
  type() {
    return "node";
  }
  parent() {
    return this.parentTarget;
  }
  children() {
    return [];
  }
  canStop() {
    return !1;
  }
  stop() {}
  canRestart() {
    return !1;
  }
  restart() {}
  canAttach() {
    return !this.attached;
  }
  async attach() {
    return await this.cdp.Runtime.enable({}), this.launchConfig.noDebug || (await this.cdp.Debugger.enable({})), this.attached = !0, this.cdp;
  }
  canDetach() {
    return this.attached;
  }
  async detach() {
    await this.cdp.Debugger.resume({}), await this.cdp.NodeWorker.detach({
      sessionId: this.targetInfo.targetId
    }), this.attached = !1;
  }
  targetOrigin() {
    return this.targetOriginValue;
  }
  afterBind() {
    return this.cdp.resume(), Promise.resolve();
  }
  async runIfWaitingForDebugger() {
    this.isWaitingForDebugger = !1, await this.cdp.Runtime.runIfWaitingForDebugger({});
  }
  initialize() {
    return Promise.resolve();
  }
  waitingForDebugger() {
    return this.isWaitingForDebugger;
  }
  supportsCustomBreakpoints() {
    return !1;
  }
  supportsXHRBreakpoints() {
    return !1;
  }
  scriptUrlToUrl(e) {
    return e[0] === "/" || process.platform === "win32" && e[1] === ":" && e[2] === "\\" ? we(e) : e;
  }
  executionContextName() {
    return this.targetInfo.title;
  }
};
var Xe = g(ie()),
  Dg = new Map();