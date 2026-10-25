var ZX = "Request",
  e9 = r => r.endsWith("Request"),
  Ar = Symbol("IDapApi"),
  Jc = Symbol("IRootDapApi"),
  zc = class {
    constructor(e, t) {
      this.transport = e;
      this.logger = t;
      this._pendingRequests = new Map();
      this._requestHandlers = new Map();
      this._eventListeners = new Map();
      this.disposables = [];
      this._initialized = Ee();
      this.closed = !1;
      this._sequence = 1, this.disposables.push(this.transport.messageReceived(n => this._onMessage(n.message, n.receivedTime))), this._dap = this._createApi();
    }
    get initializedBlocker() {
      return this._initialized.promise;
    }
    attachTelemetry(e) {
      this.telemetryReporter = e, e.attachDap(this._dap);
    }
    dap() {
      return this._dap;
    }
    _createApi() {
      return new Proxy({}, {
        get: (e, t) => {
          if (t !== "then") return t === "on" ? (n, i) => (this._requestHandlers.set(n, i), () => this._requestHandlers.delete(n)) : t === "off" ? n => this._requestHandlers.delete(n) : n => {
            if (e9(t)) return this.enqueueRequest(t.slice(0, -ZX.length), n);
            this._send({
              seq: 0,
              type: "event",
              event: t,
              body: n
            });
          };
        }
      });
    }
    createTestApi() {
      let e = (i, o) => {
          let s = this._eventListeners.get(i);
          s || (s = new Set(), this._eventListeners.set(i, s)), s.add(o);
        },
        t = (i, o) => {
          let s = this._eventListeners.get(i);
          s && s.delete(o);
        },
        n = (i, o) => new Promise(s => {
          let a = c => {
            o && !o(c) || (t(i, a), s(c));
          };
          e(i, a);
        });
      return new Proxy({}, {
        get: (i, o) => o === "on" ? e : o === "off" ? t : o === "once" ? n : s => this.enqueueRequest(o, s)
      });
    }
    enqueueRequest(e, t) {
      return new Promise(n => {
        let i = {
          seq: 0,
          type: "request",
          command: e,
          arguments: t || {}
        };
        this._send(i), this._pendingRequests.set(i.seq, n);
      });
    }
    stop() {
      this.closed = !0, this.transport.close();
    }
    _send(e, t) {
      if (this.closed) this.logger.warn("dap.send", "Not sending message because the connection has ended", e), t?.();else {
        e.seq = this._sequence++;
        let n = e.type !== "event" || !vT.has(e.body);
        this.transport.send(e, n, t);
      }
    }
    async _onMessage(e, t) {
      if (e.type === "request") {
        let n = {
          seq: 0,
          type: "response",
          request_seq: e.seq,
          command: e.command,
          success: !0
        };
        try {
          let i = this._requestHandlers.get(e.command);
          if (!i) console.error(`Unknown request: ${e.command}`);else {
            let o = await i(e.arguments);
            if (gT(o)) this._send({
              ...n,
              success: !1,
              message: o.error.format,
              body: {
                error: o.error
              }
            });else {
              let s = {
                ...n,
                body: o
              };
              n.command === "initialize" ? (this._send(s), this._initialized.resolve(this)) : n.command === "disconnect" ? this._send({
                ...n,
                body: o
              }, () => {
                this.stop();
              }) : this._send(s);
            }
          }
          this.telemetryReporter?.reportOperation("dapOperation", e.command, t.elapsed().ms);
        } catch (i) {
          i instanceof $ ? this._send({
            ...n,
            success: !1,
            body: {
              error: i.cause
            }
          }) : (console.error(i), this._send({
            ...n,
            success: !1,
            body: {
              error: {
                id: 9221,
                format: `Error processing ${e.command}: ${i.stack || i.message}`,
                showUser: !1,
                sendTelemetry: !1
              }
            }
          })), this.telemetryReporter?.reportOperation("dapOperation", e.command, t.elapsed().ms, i);
        }
      }
      if (e.type === "event") {
        let n = this._eventListeners.get(e.event) || new Set();
        for (let i of n) i(e.body);
      }
      if (e.type === "response") {
        let n = this._pendingRequests.get(e.request_seq);
        if (!this.logger.assert(n, `Expected callback for request sequence ID ${e.request_seq}`)) return;
        if (this._pendingRequests.delete(e.request_seq), e.success) n(e.body);else {
          let i = e.body?.error?.format;
          n(i || e.message || "Unknown error");
        }
      }
    }
  };
var tH = class {
    constructor(e, t) {
      this.key = e;
      this.value = t;
    }
    toString() {
      return `${this.key}: ${this.value}`;
    }
  },
  _i = class {
    constructor(e, t) {
      this.projection = e;
      this.initialContents = t;
      let n = Array.from(t || []).map(i => [this.projection(i[0]), new tH(i[0], i[1])]);
      this.projectionToKeyAndValue = new Map(n);
    }
    clear() {
      this.projectionToKeyAndValue.clear();
    }
    delete(e) {
      let t = this.projection(e);
      return this.projectionToKeyAndValue.delete(t);
    }
    forEach(e, t) {
      this.projectionToKeyAndValue.forEach(n => {
        e.call(t, n.value, n.key, this);
      }, t);
    }
    get(e) {
      let t = this.projection(e),
        n = this.projectionToKeyAndValue.get(t);
      return n ? n.value : void 0;
    }
    has(e) {
      return this.projectionToKeyAndValue.has(this.projection(e));
    }
    set(e, t) {
      return this.projectionToKeyAndValue.set(this.projection(e), new tH(e, t)), this;
    }
    get size() {
      return this.projectionToKeyAndValue.size;
    }
    *entries() {
      for (let e of this.projectionToKeyAndValue.values()) yield [e.key, e.value];
    }
    *keys() {
      for (let e of this.projectionToKeyAndValue.values()) yield e.key;
    }
    *values() {
      for (let e of this.projectionToKeyAndValue.values()) yield e.value;
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    get [Symbol.toStringTag]() {
      return JSON.stringify(Array.from(this.entries()));
    }
    toString() {
      return `MapUsingProjection<${JSON.stringify([...this.entries()])}>`;
    }
  };
var Oe = Symbol("ISourcePathResolver");
var i$ = require("dns"),
  Wr = g(require("path")),
  Pi = require("url");
var YT = require("url");
var XT = require("./vendor/acorn.js"),
  zT = require("crypto");
var IT,
  Yc,
  t9,
  gd = class {
    constructor() {
      this._indexes = {
        __proto__: null
      }, this.array = [];
    }
  };
IT = (r, e) => r._indexes[e], Yc = (r, e) => {
  let t = IT(r, e);
  if (t !== void 0) return t;
  let {
    array: n,
    _indexes: i
  } = r;
  return i[e] = n.push(e) - 1;
}, t9 = r => {
  let {
    array: e,
    _indexes: t
  } = r;
  if (e.length === 0) return;
  let n = e.pop();
  t[n] = void 0;
};
var ST = 0,
  ET = 1,
  PT = 2,
  CT = 3,
  xT = 4,
  DT = -1,
  uA,
  r9,
  n9,
  i9,
  lA,
  rH,
  o9,
  s9,
  a9,
  yd,
  bd = class {
    constructor({
      file: e,
      sourceRoot: t
    } = {}) {
      this._names = new gd(), this._sources = new gd(), this._sourcesContent = [], this._mappings = [], this.file = e, this.sourceRoot = t;
    }
  };
uA = (r, e, t, n, i, o, s, a) => yd(!1, r, e, t, n, i, o, s, a), n9 = (r, e, t, n, i, o, s, a) => yd(!0, r, e, t, n, i, o, s, a), r9 = (r, e) => _T(!1, r, e), i9 = (r, e) => _T(!0, r, e), lA = (r, e, t) => {
  let {
    _sources: n,
    _sourcesContent: i
  } = r;
  i[Yc(n, e)] = t;
}, rH = r => {
  let {
    file: e,
    sourceRoot: t,
    _mappings: n,
    _sources: i,
    _sourcesContent: o,
    _names: s
  } = r;
  return l9(n), {
    version: 3,
    file: e || void 0,
    names: s.array,
    sourceRoot: t || void 0,
    sources: i.array,
    sourcesContent: o,
    mappings: n
  };
}, o9 = r => {
  let e = rH(r);
  return Object.assign(Object.assign({}, e), {
    mappings: qm(e.mappings)
  });
}, a9 = r => {
  let e = [],
    {
      _mappings: t,
      _sources: n,
      _names: i
    } = r;
  for (let o = 0; o < t.length; o++) {
    let s = t[o];
    for (let a = 0; a < s.length; a++) {
      let c = s[a],
        u = {
          line: o + 1,
          column: c[ST]
        },
        l,
        p,
        d;
      c.length !== 1 && (l = n.array[c[ET]], p = {
        line: c[PT] + 1,
        column: c[CT]
      }, c.length === 5 && (d = i.array[c[xT]])), e.push({
        generated: u,
        source: l,
        original: p,
        name: d
      });
    }
  }
  return e;
}, s9 = r => {
  let e = new la(r),
    t = new bd({
      file: e.file,
      sourceRoot: e.sourceRoot
    });
  return AT(t._names, e.names), AT(t._sources, e.sources), t._sourcesContent = e.sourcesContent || e.sources.map(() => null), t._mappings = Nn(e), t;
}, yd = (r, e, t, n, i, o, s, a, c) => {
  let {
      _mappings: u,
      _sources: l,
      _sourcesContent: p,
      _names: d
    } = e,
    f = c9(u, t),
    h = u9(f, n);
  if (!i) return r && p9(f, h) ? void 0 : wT(f, h, [n]);
  let H = Yc(l, i),
    b = a ? Yc(d, a) : DT;
  if (H === p.length && (p[H] = c ?? null), !(r && d9(f, h, H, o, s, b))) return wT(f, h, a ? [n, H, o, s, b] : [n, H, o, s]);
};
function c9(r, e) {
  for (let t = r.length; t <= e; t++) r[t] = [];
  return r[e];
}
function u9(r, e) {
  let t = r.length;
  for (let n = t - 1; n >= 0; t = n--) {
    let i = r[n];
    if (e >= i[ST]) break;
  }
  return t;
}
function wT(r, e, t) {
  for (let n = r.length; n > e; n--) r[n] = r[n - 1];
  r[e] = t;
}
function l9(r) {
  let {
      length: e
    } = r,
    t = e;
  for (let n = t - 1; n >= 0 && !(r[n].length > 0); t = n, n--);
  t < e && (r.length = t);
}
function AT(r, e) {
  for (let t = 0; t < e.length; t++) Yc(r, e[t]);
}
function p9(r, e) {
  return e === 0 ? !0 : r[e - 1].length === 1;
}
function d9(r, e, t, n, i, o) {
  if (e === 0) return !1;
  let s = r[e - 1];
  return s.length === 1 ? !1 : t === s[ET] && n === s[PT] && i === s[CT] && o === (s.length === 5 ? s[xT] : DT);
}
function _T(r, e, t) {
  let {
    generated: n,
    source: i,
    original: o,
    name: s,
    content: a
  } = t;
  if (!i) return yd(r, e, n.line - 1, n.column, null, null, null, null, null);
  let c = i;
  return yd(r, e, n.line - 1, n.column, c, o.line - 1, o.column, s, a);
}
var lH = require("./vendor/acorn.js");
var {
  stringify: h9
} = JSON;
if (!String.prototype.repeat) throw new Error("String.prototype.repeat is undefined, see https://github.com/davidbonnet/astring#installation");
if (!String.prototype.endsWith) throw new Error("String.prototype.endsWith is undefined, see https://github.com/davidbonnet/astring#installation");
var nH = {
    "||": 2,
    "??": 3,
    "&&": 4,
    "|": 5,
    "^": 6,
    "&": 7,
    "==": 8,
    "!=": 8,
    "===": 8,
    "!==": 8,
    "<": 9,
    ">": 9,
    "<=": 9,
    ">=": 9,
    in: 9,
    instanceof: 9,
    "<<": 10,
    ">>": 10,
    ">>>": 10,
    "+": 11,
    "-": 11,
    "*": 12,
    "%": 12,
    "/": 12,
    "**": 13
  },
  Bn = 17,
  m9 = {
    ArrayExpression: 20,
    TaggedTemplateExpression: 20,
    ThisExpression: 20,
    Identifier: 20,
    PrivateIdentifier: 20,
    Literal: 18,
    TemplateLiteral: 20,
    Super: 20,
    SequenceExpression: 20,
    MemberExpression: 19,
    ChainExpression: 19,
    CallExpression: 19,
    NewExpression: 19,
    ArrowFunctionExpression: Bn,
    ClassExpression: Bn,
    FunctionExpression: Bn,
    ObjectExpression: Bn,
    UpdateExpression: 16,
    UnaryExpression: 15,
    AwaitExpression: 15,
    BinaryExpression: 14,
    LogicalExpression: 13,
    ConditionalExpression: 4,
    AssignmentExpression: 3,
    YieldExpression: 2,
    RestElement: 1
  };
function Qc(r, e) {
  let {
    generator: t
  } = r;
  if (r.write("("), e != null && e.length > 0) {
    t[e[0].type](e[0], r);
    let {
      length: n
    } = e;
    for (let i = 1; i < n; i++) {
      let o = e[i];
      r.write(", "), t[o.type](o, r);
    }
  }
  r.write(")");
}
function OT(r, e, t, n) {
  let i = r.expressionsPrecedence[e.type];
  if (i === Bn) return !0;
  let o = r.expressionsPrecedence[t.type];
  return i !== o ? !n && i === 15 && o === 14 && t.operator === "**" || i < o : i !== 13 && i !== 14 ? !1 : e.operator === "**" && t.operator === "**" ? !n : i === 13 && o === 13 && (e.operator === "??" || t.operator === "??") ? !0 : n ? nH[e.operator] <= nH[t.operator] : nH[e.operator] < nH[t.operator];
}
function iH(r, e, t, n) {
  let {
    generator: i
  } = r;
  OT(r, e, t, n) ? (r.write("("), i[e.type](e, r), r.write(")")) : i[e.type](e, r);
}
function H9(r, e, t, n) {
  let i = e.split(`
`),
    o = i.length - 1;
  if (r.write(i[0].trim()), o > 0) {
    r.write(n);
    for (let s = 1; s < o; s++) r.write(t + i[s].trim() + n);
    r.write(t + i[o].trim());
  }
}
function dr(r, e, t, n) {
  let {
    length: i
  } = e;
  for (let o = 0; o < i; o++) {
    let s = e[o];
    r.write(t), s.type[0] === "L" ? r.write("// " + s.value.trim() + `
`, s) : (r.write("/*"), H9(r, s.value, t, n), r.write("*/" + n));
  }
}
function g9(r) {
  let e = r;
  for (; e != null;) {
    let {
      type: t
    } = e;
    if (t[0] === "C" && t[1] === "a") return !0;
    if (t[0] === "M" && t[1] === "e" && t[2] === "m") e = e.object;else return !1;
  }
}
function pA(r, e) {
  let {
      generator: t
    } = r,
    {
      declarations: n
    } = e;
  r.write(e.kind + " ");
  let {
    length: i
  } = n;
  if (i > 0) {
    t.VariableDeclarator(n[0], r);
    for (let o = 1; o < i; o++) r.write(", "), t.VariableDeclarator(n[o], r);
  }
}
var LT,
  TT,
  $T,
  kT,
  RT,
  MT,
  y9 = {
    Program(r, e) {
      let t = e.indent.repeat(e.indentLevel),
        {
          lineEnd: n,
          writeComments: i
        } = e;
      i && r.comments != null && dr(e, r.comments, t, n);
      let o = r.body,
        {
          length: s
        } = o;
      for (let a = 0; a < s; a++) {
        let c = o[a];
        i && c.comments != null && dr(e, c.comments, t, n), e.write(t), this[c.type](c, e), e.write(n);
      }
      i && r.trailingComments != null && dr(e, r.trailingComments, t, n);
    },
    BlockStatement: MT = function (r, e) {
      let t = e.indent.repeat(e.indentLevel++),
        {
          lineEnd: n,
          writeComments: i
        } = e,
        o = t + e.indent;
      e.write("{");
      let s = r.body;
      if (s != null && s.length > 0) {
        e.write(n), i && r.comments != null && dr(e, r.comments, o, n);
        let {
          length: a
        } = s;
        for (let c = 0; c < a; c++) {
          let u = s[c];
          i && u.comments != null && dr(e, u.comments, o, n), e.write(o), this[u.type](u, e), e.write(n);
        }
        e.write(t);
      } else i && r.comments != null && (e.write(n), dr(e, r.comments, o, n), e.write(t));
      i && r.trailingComments != null && dr(e, r.trailingComments, o, n), e.write("}"), e.indentLevel--;
    },
    ClassBody: MT,
    StaticBlock(r, e) {
      e.write("static "), this.BlockStatement(r, e);
    },
    EmptyStatement(r, e) {
      e.write(";");
    },
    ExpressionStatement(r, e) {
      let t = e.expressionsPrecedence[r.expression.type];
      t === Bn || t === 3 && r.expression.left.type[0] === "O" ? (e.write("("), this[r.expression.type](r.expression, e), e.write(")")) : this[r.expression.type](r.expression, e), e.write(";");
    },
    IfStatement(r, e) {
      e.write("if ("), this[r.test.type](r.test, e), e.write(") "), this[r.consequent.type](r.consequent, e), r.alternate != null && (e.write(" else "), this[r.alternate.type](r.alternate, e));
    },
    LabeledStatement(r, e) {
      this[r.label.type](r.label, e), e.write(": "), this[r.body.type](r.body, e);
    },
    BreakStatement(r, e) {
      e.write("break"), r.label != null && (e.write(" "), this[r.label.type](r.label, e)), e.write(";");
    },
    ContinueStatement(r, e) {
      e.write("continue"), r.label != null && (e.write(" "), this[r.label.type](r.label, e)), e.write(";");
    },
    WithStatement(r, e) {
      e.write("with ("), this[r.object.type](r.object, e), e.write(") "), this[r.body.type](r.body, e);
    },
    SwitchStatement(r, e) {
      let t = e.indent.repeat(e.indentLevel++),
        {
          lineEnd: n,
          writeComments: i
        } = e;
      e.indentLevel++;
      let o = t + e.indent,
        s = o + e.indent;
      e.write("switch ("), this[r.discriminant.type](r.discriminant, e), e.write(") {" + n);
      let {
          cases: a
        } = r,
        {
          length: c
        } = a;
      for (let u = 0; u < c; u++) {
        let l = a[u];
        i && l.comments != null && dr(e, l.comments, o, n), l.test ? (e.write(o + "case "), this[l.test.type](l.test, e), e.write(":" + n)) : e.write(o + "default:" + n);
        let {
            consequent: p
          } = l,
          {
            length: d
          } = p;
        for (let f = 0; f < d; f++) {
          let h = p[f];
          i && h.comments != null && dr(e, h.comments, s, n), e.write(s), this[h.type](h, e), e.write(n);
        }
      }
      e.indentLevel -= 2, e.write(t + "}");
    },
    ReturnStatement(r, e) {
      e.write("return"), r.argument && (e.write(" "), this[r.argument.type](r.argument, e)), e.write(";");
    },
    ThrowStatement(r, e) {
      e.write("throw "), this[r.argument.type](r.argument, e), e.write(";");
    },
    TryStatement(r, e) {
      if (e.write("try "), this[r.block.type](r.block, e), r.handler) {
        let {
          handler: t
        } = r;
        t.param == null ? e.write(" catch ") : (e.write(" catch ("), this[t.param.type](t.param, e), e.write(") ")), this[t.body.type](t.body, e);
      }
      r.finalizer && (e.write(" finally "), this[r.finalizer.type](r.finalizer, e));
    },
    WhileStatement(r, e) {
      e.write("while ("), this[r.test.type](r.test, e), e.write(") "), this[r.body.type](r.body, e);
    },
    DoWhileStatement(r, e) {
      e.write("do "), this[r.body.type](r.body, e), e.write(" while ("), this[r.test.type](r.test, e), e.write(");");
    },
    ForStatement(r, e) {
      if (e.write("for ("), r.init != null) {
        let {
          init: t
        } = r;
        t.type[0] === "V" ? pA(e, t) : this[t.type](t, e);
      }
      e.write("; "), r.test && this[r.test.type](r.test, e), e.write("; "), r.update && this[r.update.type](r.update, e), e.write(") "), this[r.body.type](r.body, e);
    },
    ForInStatement: LT = function (r, e) {
      e.write(`for ${r.await ? "await " : ""}(`);
      let {
        left: t
      } = r;
      t.type[0] === "V" ? pA(e, t) : this[t.type](t, e), e.write(r.type[3] === "I" ? " in " : " of "), this[r.right.type](r.right, e), e.write(") "), this[r.body.type](r.body, e);
    },
    ForOfStatement: LT,
    DebuggerStatement(r, e) {
      e.write("debugger;", r);
    },
    FunctionDeclaration: TT = function (r, e) {
      e.write((r.async ? "async " : "") + (r.generator ? "function* " : "function ") + (r.id ? r.id.name : ""), r), Qc(e, r.params), e.write(" "), this[r.body.type](r.body, e);
    },
    FunctionExpression: TT,
    VariableDeclaration(r, e) {
      pA(e, r), e.write(";");
    },
    VariableDeclarator(r, e) {
      this[r.id.type](r.id, e), r.init != null && (e.write(" = "), this[r.init.type](r.init, e));
    },
    ClassDeclaration(r, e) {
      if (e.write("class " + (r.id ? `${r.id.name} ` : ""), r), r.superClass) {
        e.write("extends ");
        let {
            superClass: t
          } = r,
          {
            type: n
          } = t,
          i = e.expressionsPrecedence[n];
        (n[0] !== "C" || n[1] !== "l" || n[5] !== "E") && (i === Bn || i < e.expressionsPrecedence.ClassExpression) ? (e.write("("), this[r.superClass.type](t, e), e.write(")")) : this[t.type](t, e), e.write(" ");
      }
      this.ClassBody(r.body, e);
    },
    ImportDeclaration(r, e) {
      e.write("import ");
      let {
          specifiers: t
        } = r,
        {
          length: n
        } = t,
        i = 0;
      if (n > 0) {
        for (; i < n;) {
          i > 0 && e.write(", ");
          let o = t[i],
            s = o.type[6];
          if (s === "D") e.write(o.local.name, o), i++;else if (s === "N") e.write("* as " + o.local.name, o), i++;else break;
        }
        if (i < n) {
          for (e.write("{");;) {
            let o = t[i],
              {
                name: s
              } = o.imported;
            if (e.write(s, o), s !== o.local.name && e.write(" as " + o.local.name), ++i < n) e.write(", ");else break;
          }
          e.write("}");
        }
        e.write(" from ");
      }
      this.Literal(r.source, e), e.write(";");
    },
    ImportExpression(r, e) {
      e.write("import("), this[r.source.type](r.source, e), e.write(")");
    },
    ExportDefaultDeclaration(r, e) {
      e.write("export default "), this[r.declaration.type](r.declaration, e), e.expressionsPrecedence[r.declaration.type] != null && r.declaration.type[0] !== "F" && e.write(";");
    },
    ExportNamedDeclaration(r, e) {
      if (e.write("export "), r.declaration) this[r.declaration.type](r.declaration, e);else {
        e.write("{");
        let {
            specifiers: t
          } = r,
          {
            length: n
          } = t;
        if (n > 0) for (let i = 0;;) {
          let o = t[i],
            {
              name: s
            } = o.local;
          if (e.write(s, o), s !== o.exported.name && e.write(" as " + o.exported.name), ++i < n) e.write(", ");else break;
        }
        e.write("}"), r.source && (e.write(" from "), this.Literal(r.source, e)), e.write(";");
      }
    },
    ExportAllDeclaration(r, e) {
      r.exported != null ? e.write("export * as " + r.exported.name + " from ") : e.write("export * from "), this.Literal(r.source, e), e.write(";");
    },
    MethodDefinition(r, e) {
      r.static && e.write("static ");
      let t = r.kind[0];
      (t === "g" || t === "s") && e.write(r.kind + " "), r.value.async && e.write("async "), r.value.generator && e.write("*"), r.computed ? (e.write("["), this[r.key.type](r.key, e), e.write("]")) : this[r.key.type](r.key, e), Qc(e, r.value.params), e.write(" "), this[r.value.body.type](r.value.body, e);
    },
    ClassExpression(r, e) {
      this.ClassDeclaration(r, e);
    },
    ArrowFunctionExpression(r, e) {
      e.write(r.async ? "async " : "", r);
      let {
        params: t
      } = r;
      t != null && (t.length === 1 && t[0].type[0] === "I" ? e.write(t[0].name, t[0]) : Qc(e, r.params)), e.write(" => "), r.body.type[0] === "O" ? (e.write("("), this.ObjectExpression(r.body, e), e.write(")")) : this[r.body.type](r.body, e);
    },
    ThisExpression(r, e) {
      e.write("this", r);
    },
    Super(r, e) {
      e.write("super", r);
    },
    RestElement: $T = function (r, e) {
      e.write("..."), this[r.argument.type](r.argument, e);
    },
    SpreadElement: $T,
    YieldExpression(r, e) {
      e.write(r.delegate ? "yield*" : "yield"), r.argument && (e.write(" "), this[r.argument.type](r.argument, e));
    },
    AwaitExpression(r, e) {
      e.write("await ", r), iH(e, r.argument, r);
    },
    TemplateLiteral(r, e) {
      let {
        quasis: t,
        expressions: n
      } = r;
      e.write("`");
      let {
        length: i
      } = n;
      for (let s = 0; s < i; s++) {
        let a = n[s],
          c = t[s];
        e.write(c.value.raw, c), e.write("${"), this[a.type](a, e), e.write("}");
      }
      let o = t[t.length - 1];
      e.write(o.value.raw, o), e.write("`");
    },
    TemplateElement(r, e) {
      e.write(r.value.raw, r);
    },
    TaggedTemplateExpression(r, e) {
      iH(e, r.tag, r), this[r.quasi.type](r.quasi, e);
    },
    ArrayExpression: RT = function (r, e) {
      if (e.write("["), r.elements.length > 0) {
        let {
            elements: t
          } = r,
          {
            length: n
          } = t;
        for (let i = 0;;) {
          let o = t[i];
          if (o != null && this[o.type](o, e), ++i < n) e.write(", ");else {
            o == null && e.write(", ");
            break;
          }
        }
      }
      e.write("]");
    },
    ArrayPattern: RT,
    ObjectExpression(r, e) {
      let t = e.indent.repeat(e.indentLevel++),
        {
          lineEnd: n,
          writeComments: i
        } = e,
        o = t + e.indent;
      if (e.write("{"), r.properties.length > 0) {
        e.write(n), i && r.comments != null && dr(e, r.comments, o, n);
        let s = "," + n,
          {
            properties: a
          } = r,
          {
            length: c
          } = a;
        for (let u = 0;;) {
          let l = a[u];
          if (i && l.comments != null && dr(e, l.comments, o, n), e.write(o), this[l.type](l, e), ++u < c) e.write(s);else break;
        }
        e.write(n), i && r.trailingComments != null && dr(e, r.trailingComments, o, n), e.write(t + "}");
      } else i ? r.comments != null ? (e.write(n), dr(e, r.comments, o, n), r.trailingComments != null && dr(e, r.trailingComments, o, n), e.write(t + "}")) : r.trailingComments != null ? (e.write(n), dr(e, r.trailingComments, o, n), e.write(t + "}")) : e.write("}") : e.write("}");
      e.indentLevel--;
    },
    Property(r, e) {
      r.method || r.kind[0] !== "i" ? this.MethodDefinition(r, e) : (r.shorthand || (r.computed ? (e.write("["), this[r.key.type](r.key, e), e.write("]")) : this[r.key.type](r.key, e), e.write(": ")), this[r.value.type](r.value, e));
    },
    PropertyDefinition(r, e) {
      if (r.static && e.write("static "), r.computed && e.write("["), this[r.key.type](r.key, e), r.computed && e.write("]"), r.value == null) {
        r.key.type[0] !== "F" && e.write(";");
        return;
      }
      e.write(" = "), this[r.value.type](r.value, e), e.write(";");
    },
    ObjectPattern(r, e) {
      if (e.write("{"), r.properties.length > 0) {
        let {
            properties: t
          } = r,
          {
            length: n
          } = t;
        for (let i = 0; this[t[i].type](t[i], e), ++i < n;) e.write(", ");
      }
      e.write("}");
    },
    SequenceExpression(r, e) {
      Qc(e, r.expressions);
    },
    UnaryExpression(r, e) {
      if (r.prefix) {
        let {
          operator: t,
          argument: n,
          argument: {
            type: i
          }
        } = r;
        e.write(t);
        let o = OT(e, n, r);
        !o && (t.length > 1 || i[0] === "U" && (i[1] === "n" || i[1] === "p") && n.prefix && n.operator[0] === t && (t === "+" || t === "-")) && e.write(" "), o ? (e.write(t.length > 1 ? " (" : "("), this[i](n, e), e.write(")")) : this[i](n, e);
      } else this[r.argument.type](r.argument, e), e.write(r.operator);
    },
    UpdateExpression(r, e) {
      r.prefix ? (e.write(r.operator), this[r.argument.type](r.argument, e)) : (this[r.argument.type](r.argument, e), e.write(r.operator));
    },
    AssignmentExpression(r, e) {
      this[r.left.type](r.left, e), e.write(" " + r.operator + " "), this[r.right.type](r.right, e);
    },
    AssignmentPattern(r, e) {
      this[r.left.type](r.left, e), e.write(" = "), this[r.right.type](r.right, e);
    },
    BinaryExpression: kT = function (r, e) {
      let t = r.operator === "in";
      t && e.write("("), iH(e, r.left, r, !1), e.write(" " + r.operator + " "), iH(e, r.right, r, !0), t && e.write(")");
    },
    LogicalExpression: kT,
    ConditionalExpression(r, e) {
      let {
          test: t
        } = r,
        n = e.expressionsPrecedence[t.type];
      n === Bn || n <= e.expressionsPrecedence.ConditionalExpression ? (e.write("("), this[t.type](t, e), e.write(")")) : this[t.type](t, e), e.write(" ? "), this[r.consequent.type](r.consequent, e), e.write(" : "), this[r.alternate.type](r.alternate, e);
    },
    NewExpression(r, e) {
      e.write("new ");
      let t = e.expressionsPrecedence[r.callee.type];
      t === Bn || t < e.expressionsPrecedence.CallExpression || g9(r.callee) ? (e.write("("), this[r.callee.type](r.callee, e), e.write(")")) : this[r.callee.type](r.callee, e), Qc(e, r.arguments);
    },
    CallExpression(r, e) {
      let t = e.expressionsPrecedence[r.callee.type];
      t === Bn || t < e.expressionsPrecedence.CallExpression ? (e.write("("), this[r.callee.type](r.callee, e), e.write(")")) : this[r.callee.type](r.callee, e), r.optional && e.write("?."), Qc(e, r.arguments);
    },
    ChainExpression(r, e) {
      this[r.expression.type](r.expression, e);
    },
    MemberExpression(r, e) {
      let t = e.expressionsPrecedence[r.object.type];
      t === Bn || t < e.expressionsPrecedence.MemberExpression ? (e.write("("), this[r.object.type](r.object, e), e.write(")")) : this[r.object.type](r.object, e), r.computed ? (r.optional && e.write("?."), e.write("["), this[r.property.type](r.property, e), e.write("]")) : (r.optional ? e.write("?.") : e.write("."), this[r.property.type](r.property, e));
    },
    MetaProperty(r, e) {
      e.write(r.meta.name + "." + r.property.name, r);
    },
    Identifier(r, e) {
      e.write(r.name, r);
    },
    PrivateIdentifier(r, e) {
      e.write(`#${r.name}`, r);
    },
    Literal(r, e) {
      r.raw != null ? e.write(r.raw, r) : r.regex != null ? this.RegExpLiteral(r, e) : r.bigint != null ? e.write(r.bigint + "n", r) : e.write(h9(r.value), r);
    },
    RegExpLiteral(r, e) {
      let {
        regex: t
      } = r;
      e.write(`/${t.pattern}/${t.flags}`, r);
    }
  },
  b9 = {};
var dA = class {
  constructor(e) {
    let t = e ?? b9;
    this.output = "", t.output != null ? (this.output = t.output, this.write = this.writeToStream) : this.output = "", this.generator = t.generator != null ? t.generator : y9, this.expressionsPrecedence = t.expressionsPrecedence != null ? t.expressionsPrecedence : m9, this.indent = t.indent != null ? t.indent : "  ", this.lineEnd = t.lineEnd != null ? t.lineEnd : `
`, this.indentLevel = t.startingIndentLevel != null ? t.startingIndentLevel : 0, this.writeComments = t.comments ? t.comments : !1, t.sourceMap != null && (this.write = t.output == null ? this.writeAndMap : this.writeToStreamAndMap, this.sourceMap = t.sourceMap, this.line = 1, this.column = 0, this.lineEndSize = this.lineEnd.split(`
`).length - 1, this.mapping = {
      original: null,
      generated: this,
      name: void 0,
      source: t.sourceMap.file || t.sourceMap._file
    });
  }
  write(e) {
    this.output += e;
  }
  writeToStream(e) {
    this.output.write(e);
  }
  writeAndMap(e, t) {
    this.output += e, this.map(e, t);
  }
  writeToStreamAndMap(e, t) {
    this.output.write(e), this.map(e, t);
  }
  map(e, t) {
    if (t != null) {
      let {
        type: o
      } = t;
      if (o[0] === "L" && o[2] === "n") {
        this.column = 0, this.line++;
        return;
      }
      if (t.loc != null) {
        let {
          mapping: s
        } = this;
        s.original = t.loc.start, s.name = t.name, this.sourceMap.addMapping(s);
      }
      if (o[0] === "T" && o[8] === "E" || o[0] === "L" && o[1] === "i" && typeof t.value == "string") {
        let {
            length: s
          } = e,
          {
            column: a,
            line: c
          } = this;
        for (let u = 0; u < s; u++) e[u] === `
` ? (a = 0, c++) : a++;
        this.column = a, this.line = c;
        return;
      }
    }
    let {
        length: n
      } = e,
      {
        lineEnd: i
      } = this;
    n > 0 && (this.lineEndSize > 0 && (i.length === 1 ? e[n - 1] === i : e.endsWith(i)) ? (this.line += this.lineEndSize, this.column = 0) : this.column += n);
  }
  toString() {
    return this.output;
  }
};
function po(r, e) {
  let t = new dA(e);
  return t.generator[r.type](r, t), t.output;
}
var NT = require("./vendor/acorn.js"),
  aH = require("./vendor/acorn-loose.js");
var oH = {
    ArrayExpression: ["elements"],
    ArrayPattern: ["elements"],
    ArrowFunctionExpression: ["params", "body"],
    AssignmentExpression: ["left", "right"],
    AssignmentPattern: ["left", "right"],
    AwaitExpression: ["argument"],
    BinaryExpression: ["left", "right"],
    BlockStatement: ["body"],
    BreakStatement: ["label"],
    CallExpression: ["callee", "arguments"],
    CatchClause: ["param", "body"],
    ChainExpression: ["expression"],
    ClassBody: ["body"],
    ClassDeclaration: ["id", "superClass", "body"],
    ClassExpression: ["id", "superClass", "body"],
    ConditionalExpression: ["test", "consequent", "alternate"],
    ContinueStatement: ["label"],
    DebuggerStatement: [],
    DoWhileStatement: ["body", "test"],
    EmptyStatement: [],
    ExperimentalRestProperty: ["argument"],
    ExperimentalSpreadProperty: ["argument"],
    ExportAllDeclaration: ["exported", "source"],
    ExportDefaultDeclaration: ["declaration"],
    ExportNamedDeclaration: ["declaration", "specifiers", "source"],
    ExportSpecifier: ["exported", "local"],
    ExpressionStatement: ["expression"],
    ForInStatement: ["left", "right", "body"],
    ForOfStatement: ["left", "right", "body"],
    ForStatement: ["init", "test", "update", "body"],
    FunctionDeclaration: ["id", "params", "body"],
    FunctionExpression: ["id", "params", "body"],
    Identifier: [],
    IfStatement: ["test", "consequent", "alternate"],
    ImportDeclaration: ["specifiers", "source"],
    ImportDefaultSpecifier: ["local"],
    ImportExpression: ["source"],
    ImportNamespaceSpecifier: ["local"],
    ImportSpecifier: ["imported", "local"],
    JSXAttribute: ["name", "value"],
    JSXClosingElement: ["name"],
    JSXClosingFragment: [],
    JSXElement: ["openingElement", "children", "closingElement"],
    JSXEmptyExpression: [],
    JSXExpressionContainer: ["expression"],
    JSXFragment: ["openingFragment", "children", "closingFragment"],
    JSXIdentifier: [],
    JSXMemberExpression: ["object", "property"],
    JSXNamespacedName: ["namespace", "name"],
    JSXOpeningElement: ["name", "attributes"],
    JSXOpeningFragment: [],
    JSXSpreadAttribute: ["argument"],
    JSXSpreadChild: ["expression"],
    JSXText: [],
    LabeledStatement: ["label", "body"],
    Literal: [],
    LogicalExpression: ["left", "right"],
    MemberExpression: ["object", "property"],
    MetaProperty: ["meta", "property"],
    MethodDefinition: ["key", "value"],
    NewExpression: ["callee", "arguments"],
    ObjectExpression: ["properties"],
    ObjectPattern: ["properties"],
    PrivateIdentifier: [],
    Program: ["body"],
    Property: ["key", "value"],
    PropertyDefinition: ["key", "value"],
    RestElement: ["argument"],
    ReturnStatement: ["argument"],
    SequenceExpression: ["expressions"],
    SpreadElement: ["argument"],
    StaticBlock: ["body"],
    Super: [],
    SwitchCase: ["test", "consequent"],
    SwitchStatement: ["discriminant", "cases"],
    TaggedTemplateExpression: ["tag", "quasi"],
    TemplateElement: [],
    TemplateLiteral: ["quasis", "expressions"],
    ThisExpression: [],
    ThrowStatement: ["argument"],
    TryStatement: ["block", "handler", "finalizer"],
    UnaryExpression: ["argument"],
    UpdateExpression: ["argument"],
    VariableDeclaration: ["declarations"],
    VariableDeclarator: ["id", "init"],
    WhileStatement: ["test", "body"],
    WithStatement: ["object", "body"],
    YieldExpression: ["argument"]
  },
  v9 = Object.keys(oH);
for (let r of v9) Object.freeze(oH[r]);
Object.freeze(oH);
var fA = oH;
var hA = {
    ecmaVersion: "latest",
    locations: !0,
    allowAwaitOutsideFunction: !0,
    allowImportExportEverywhere: !0,
    allowReserved: !0,
    allowReturnOutsideFunction: !0
  },
  Xo = r => r.start,
  mA = r => r.end,
  FT = (r, e) => r.slice(Xo(e), mA(e)),
  Si = (r, e = !1) => (e ? NT.parse : aH.parse)(r, hA),
  vd = r => {
    let e = Si(r);
    for (let t of e.body) t.type === "FunctionDeclaration" && t.id && (0, aH.isDummy)(t.id) && (t.id = null);
    return e.body;
  };
function BT(r, e, t) {
  return e.length > 1 || e[0].type !== "FunctionDeclaration" ? jT(r, e, !0, t) : UT(r, [{
    type: "ReturnStatement",
    argument: {
      type: "CallExpression",
      optional: !1,
      arguments: [{
        type: "ThisExpression"
      }, ...r.map(n => ({
        type: "Identifier",
        name: n
      }))],
      callee: {
        type: "MemberExpression",
        property: {
          type: "Identifier",
          name: "call"
        },
        computed: !1,
        optional: !1,
        object: {
          type: "FunctionExpression",
          params: e[0].params,
          body: e[0].body
        }
      }
    }
  }], !0, t);
}