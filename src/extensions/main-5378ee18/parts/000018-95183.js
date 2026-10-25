95183(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.or = t.and = t.not = t.CodeGen = t.operators = t.varKinds = t.ValueScopeName = t.ValueScope = t.Scope = t.Name = t.regexpCode = t.stringify = t.getProperty = t.nil = t.strConcat = t.str = t._ = void 0;
      const n = r(77442),
        o = r(77207);
      var s = r(77442);
      Object.defineProperty(t, "_", {
        enumerable: !0,
        get: function () {
          return s._;
        }
      }), Object.defineProperty(t, "str", {
        enumerable: !0,
        get: function () {
          return s.str;
        }
      }), Object.defineProperty(t, "strConcat", {
        enumerable: !0,
        get: function () {
          return s.strConcat;
        }
      }), Object.defineProperty(t, "nil", {
        enumerable: !0,
        get: function () {
          return s.nil;
        }
      }), Object.defineProperty(t, "getProperty", {
        enumerable: !0,
        get: function () {
          return s.getProperty;
        }
      }), Object.defineProperty(t, "stringify", {
        enumerable: !0,
        get: function () {
          return s.stringify;
        }
      }), Object.defineProperty(t, "regexpCode", {
        enumerable: !0,
        get: function () {
          return s.regexpCode;
        }
      }), Object.defineProperty(t, "Name", {
        enumerable: !0,
        get: function () {
          return s.Name;
        }
      });
      var i = r(77207);
      Object.defineProperty(t, "Scope", {
        enumerable: !0,
        get: function () {
          return i.Scope;
        }
      }), Object.defineProperty(t, "ValueScope", {
        enumerable: !0,
        get: function () {
          return i.ValueScope;
        }
      }), Object.defineProperty(t, "ValueScopeName", {
        enumerable: !0,
        get: function () {
          return i.ValueScopeName;
        }
      }), Object.defineProperty(t, "varKinds", {
        enumerable: !0,
        get: function () {
          return i.varKinds;
        }
      }), t.operators = {
        GT: new n._Code(">"),
        GTE: new n._Code(">="),
        LT: new n._Code("<"),
        LTE: new n._Code("<="),
        EQ: new n._Code("==="),
        NEQ: new n._Code("!=="),
        NOT: new n._Code("!"),
        OR: new n._Code("||"),
        AND: new n._Code("&&"),
        ADD: new n._Code("+")
      };
      class a {
        optimizeNodes() {
          return this;
        }
        optimizeNames(e, t) {
          return this;
        }
      }
      class l extends a {
        constructor(e, t, r) {
          super(), this.varKind = e, this.name = t, this.rhs = r;
        }
        render({
          es5: e,
          _n: t
        }) {
          const r = e ? o.varKinds.var : this.varKind,
            n = void 0 === this.rhs ? "" : ` = ${this.rhs}`;
          return `${r} ${this.name}${n};` + t;
        }
        optimizeNames(e, t) {
          if (e[this.name.str]) return this.rhs && (this.rhs = M(this.rhs, e, t)), this;
        }
        get names() {
          return this.rhs instanceof n._CodeOrName ? this.rhs.names : {};
        }
      }
      class c extends a {
        constructor(e, t, r) {
          super(), this.lhs = e, this.rhs = t, this.sideEffects = r;
        }
        render({
          _n: e
        }) {
          return `${this.lhs} = ${this.rhs};` + e;
        }
        optimizeNames(e, t) {
          if (!(this.lhs instanceof n.Name) || e[this.lhs.str] || this.sideEffects) return this.rhs = M(this.rhs, e, t), this;
        }
        get names() {
          return P(this.lhs instanceof n.Name ? {} : {
            ...this.lhs.names
          }, this.rhs);
        }
      }
      class u extends c {
        constructor(e, t, r, n) {
          super(e, r, n), this.op = t;
        }
        render({
          _n: e
        }) {
          return `${this.lhs} ${this.op}= ${this.rhs};` + e;
        }
      }
      class d extends a {
        constructor(e) {
          super(), this.label = e, this.names = {};
        }
        render({
          _n: e
        }) {
          return `${this.label}:` + e;
        }
      }
      class p extends a {
        constructor(e) {
          super(), this.label = e, this.names = {};
        }
        render({
          _n: e
        }) {
          return `break${this.label ? ` ${this.label}` : ""};` + e;
        }
      }
      class h extends a {
        constructor(e) {
          super(), this.error = e;
        }
        render({
          _n: e
        }) {
          return `throw ${this.error};` + e;
        }
        get names() {
          return this.error.names;
        }
      }
      class m extends a {
        constructor(e) {
          super(), this.code = e;
        }
        render({
          _n: e
        }) {
          return `${this.code};` + e;
        }
        optimizeNodes() {
          return `${this.code}` ? this : void 0;
        }
        optimizeNames(e, t) {
          return this.code = M(this.code, e, t), this;
        }
        get names() {
          return this.code instanceof n._CodeOrName ? this.code.names : {};
        }
      }
      class f extends a {
        constructor(e = []) {
          super(), this.nodes = e;
        }
        render(e) {
          return this.nodes.reduce((t, r) => t + r.render(e), "");
        }
        optimizeNodes() {
          const {
            nodes: e
          } = this;
          let t = e.length;
          for (; t--;) {
            const r = e[t].optimizeNodes();
            Array.isArray(r) ? e.splice(t, 1, ...r) : r ? e[t] = r : e.splice(t, 1);
          }
          return e.length > 0 ? this : void 0;
        }
        optimizeNames(e, t) {
          const {
            nodes: r
          } = this;
          let n = r.length;
          for (; n--;) {
            const o = r[n];
            o.optimizeNames(e, t) || (R(e, o.names), r.splice(n, 1));
          }
          return r.length > 0 ? this : void 0;
        }
        get names() {
          return this.nodes.reduce((e, t) => A(e, t.names), {});
        }
      }
      class g extends f {
        render(e) {
          return "{" + e._n + super.render(e) + "}" + e._n;
        }
      }
      class y extends f {}
      class v extends g {}
      v.kind = "else";
      class w extends g {
        constructor(e, t) {
          super(t), this.condition = e;
        }
        render(e) {
          let t = `if(${this.condition})` + super.render(e);
          return this.else && (t += "else " + this.else.render(e)), t;
        }
        optimizeNodes() {
          super.optimizeNodes();
          const e = this.condition;
          if (!0 === e) return this.nodes;
          let t = this.else;
          if (t) {
            const e = t.optimizeNodes();
            t = this.else = Array.isArray(e) ? new v(e) : e;
          }
          return t ? !1 === e ? t instanceof w ? t : t.nodes : this.nodes.length ? this : new w(O(e), t instanceof w ? [t] : t.nodes) : !1 !== e && this.nodes.length ? this : void 0;
        }
        optimizeNames(e, t) {
          var r;
          if (this.else = null === (r = this.else) || void 0 === r ? void 0 : r.optimizeNames(e, t), super.optimizeNames(e, t) || this.else) return this.condition = M(this.condition, e, t), this;
        }
        get names() {
          const e = super.names;
          return P(e, this.condition), this.else && A(e, this.else.names), e;
        }
      }
      w.kind = "if";
      class b extends g {}
      b.kind = "for";
      class _ extends b {
        constructor(e) {
          super(), this.iteration = e;
        }
        render(e) {
          return `for(${this.iteration})` + super.render(e);
        }
        optimizeNames(e, t) {
          if (super.optimizeNames(e, t)) return this.iteration = M(this.iteration, e, t), this;
        }
        get names() {
          return A(super.names, this.iteration.names);
        }
      }
      class S extends b {
        constructor(e, t, r, n) {
          super(), this.varKind = e, this.name = t, this.from = r, this.to = n;
        }
        render(e) {
          const t = e.es5 ? o.varKinds.var : this.varKind,
            {
              name: r,
              from: n,
              to: s
            } = this;
          return `for(${t} ${r}=${n}; ${r}<${s}; ${r}++)` + super.render(e);
        }
        get names() {
          const e = P(super.names, this.from);
          return P(e, this.to);
        }
      }
      class x extends b {
        constructor(e, t, r, n) {
          super(), this.loop = e, this.varKind = t, this.name = r, this.iterable = n;
        }
        render(e) {
          return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(e);
        }
        optimizeNames(e, t) {
          if (super.optimizeNames(e, t)) return this.iterable = M(this.iterable, e, t), this;
        }
        get names() {
          return A(super.names, this.iterable.names);
        }
      }
      class k extends g {
        constructor(e, t, r) {
          super(), this.name = e, this.args = t, this.async = r;
        }
        render(e) {
          return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(e);
        }
      }
      k.kind = "func";
      class T extends f {
        render(e) {
          return "return " + super.render(e);
        }
      }
      T.kind = "return";
      class E extends g {
        render(e) {
          let t = "try" + super.render(e);
          return this.catch && (t += this.catch.render(e)), this.finally && (t += this.finally.render(e)), t;
        }
        optimizeNodes() {
          var e, t;
          return super.optimizeNodes(), null === (e = this.catch) || void 0 === e || e.optimizeNodes(), null === (t = this.finally) || void 0 === t || t.optimizeNodes(), this;
        }
        optimizeNames(e, t) {
          var r, n;
          return super.optimizeNames(e, t), null === (r = this.catch) || void 0 === r || r.optimizeNames(e, t), null === (n = this.finally) || void 0 === n || n.optimizeNames(e, t), this;
        }
        get names() {
          const e = super.names;
          return this.catch && A(e, this.catch.names), this.finally && A(e, this.finally.names), e;
        }
      }
      class C extends g {
        constructor(e) {
          super(), this.error = e;
        }
        render(e) {
          return `catch(${this.error})` + super.render(e);
        }
      }
      C.kind = "catch";
      class I extends g {
        render(e) {
          return "finally" + super.render(e);
        }
      }
      I.kind = "finally";
      function A(e, t) {
        for (const r in t) e[r] = (e[r] || 0) + (t[r] || 0);
        return e;
      }
      function P(e, t) {
        return t instanceof n._CodeOrName ? A(e, t.names) : e;
      }
      function M(e, t, r) {
        return e instanceof n.Name ? s(e) : (o = e) instanceof n._Code && o._items.some(e => e instanceof n.Name && 1 === t[e.str] && void 0 !== r[e.str]) ? new n._Code(e._items.reduce((e, t) => (t instanceof n.Name && (t = s(t)), t instanceof n._Code ? e.push(...t._items) : e.push(t), e), [])) : e;
        var o;
        function s(e) {
          const n = r[e.str];
          return void 0 === n || 1 !== t[e.str] ? e : (delete t[e.str], n);
        }
      }
      function R(e, t) {
        for (const r in t) e[r] = (e[r] || 0) - (t[r] || 0);
      }
      function O(e) {
        return "boolean" == typeof e || "number" == typeof e || null === e ? !e : n._`!${L(e)}`;
      }
      t.CodeGen = class {
        constructor(e, t = {}) {
          this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = {
            ...t,
            _n: t.lines ? "\n" : ""
          }, this._extScope = e, this._scope = new o.Scope({
            parent: e
          }), this._nodes = [new y()];
        }
        toString() {
          return this._root.render(this.opts);
        }
        name(e) {
          return this._scope.name(e);
        }
        scopeName(e) {
          return this._extScope.name(e);
        }
        scopeValue(e, t) {
          const r = this._extScope.value(e, t);
          return (this._values[r.prefix] || (this._values[r.prefix] = new Set())).add(r), r;
        }
        getScopeValue(e, t) {
          return this._extScope.getValue(e, t);
        }
        scopeRefs(e) {
          return this._extScope.scopeRefs(e, this._values);
        }
        scopeCode() {
          return this._extScope.scopeCode(this._values);
        }
        _def(e, t, r, n) {
          const o = this._scope.toName(t);
          return void 0 !== r && n && (this._constants[o.str] = r), this._leafNode(new l(e, o, r)), o;
        }
        const(e, t, r) {
          return this._def(o.varKinds.const, e, t, r);
        }
        let(e, t, r) {
          return this._def(o.varKinds.let, e, t, r);
        }
        var(e, t, r) {
          return this._def(o.varKinds.var, e, t, r);
        }
        assign(e, t, r) {
          return this._leafNode(new c(e, t, r));
        }
        add(e, r) {
          return this._leafNode(new u(e, t.operators.ADD, r));
        }
        code(e) {
          return "function" == typeof e ? e() : e !== n.nil && this._leafNode(new m(e)), this;
        }
        object(...e) {
          const t = ["{"];
          for (const [r, o] of e) t.length > 1 && t.push(","), t.push(r), (r !== o || this.opts.es5) && (t.push(":"), (0, n.addCodeArg)(t, o));
          return t.push("}"), new n._Code(t);
        }
        if(e, t, r) {
          if (this._blockNode(new w(e)), t && r) this.code(t).else().code(r).endIf();else if (t) this.code(t).endIf();else if (r) throw new Error('CodeGen: "else" body without "then" body');
          return this;
        }
        elseIf(e) {
          return this._elseNode(new w(e));
        }
        else() {
          return this._elseNode(new v());
        }
        endIf() {
          return this._endBlockNode(w, v);
        }
        _for(e, t) {
          return this._blockNode(e), t && this.code(t).endFor(), this;
        }
        for(e, t) {
          return this._for(new _(e), t);
        }
        forRange(e, t, r, n, s = this.opts.es5 ? o.varKinds.var : o.varKinds.let) {
          const i = this._scope.toName(e);
          return this._for(new S(s, i, t, r), () => n(i));
        }
        forOf(e, t, r, s = o.varKinds.const) {
          const i = this._scope.toName(e);
          if (this.opts.es5) {
            const e = t instanceof n.Name ? t : this.var("_arr", t);
            return this.forRange("_i", 0, n._`${e}.length`, t => {
              this.var(i, n._`${e}[${t}]`), r(i);
            });
          }
          return this._for(new x("of", s, i, t), () => r(i));
        }
        forIn(e, t, r, s = this.opts.es5 ? o.varKinds.var : o.varKinds.const) {
          if (this.opts.ownProperties) return this.forOf(e, n._`Object.keys(${t})`, r);
          const i = this._scope.toName(e);
          return this._for(new x("in", s, i, t), () => r(i));
        }
        endFor() {
          return this._endBlockNode(b);
        }
        label(e) {
          return this._leafNode(new d(e));
        }
        break(e) {
          return this._leafNode(new p(e));
        }
        return(e) {
          const t = new T();
          if (this._blockNode(t), this.code(e), 1 !== t.nodes.length) throw new Error('CodeGen: "return" should have one node');
          return this._endBlockNode(T);
        }
        try(e, t, r) {
          if (!t && !r) throw new Error('CodeGen: "try" without "catch" and "finally"');
          const n = new E();
          if (this._blockNode(n), this.code(e), t) {
            const e = this.name("e");
            this._currNode = n.catch = new C(e), t(e);
          }
          return r && (this._currNode = n.finally = new I(), this.code(r)), this._endBlockNode(C, I);
        }
        throw(e) {
          return this._leafNode(new h(e));
        }
        block(e, t) {
          return this._blockStarts.push(this._nodes.length), e && this.code(e).endBlock(t), this;
        }
        endBlock(e) {
          const t = this._blockStarts.pop();
          if (void 0 === t) throw new Error("CodeGen: not in self-balancing block");
          const r = this._nodes.length - t;
          if (r < 0 || void 0 !== e && r !== e) throw new Error(`CodeGen: wrong number of nodes: ${r} vs ${e} expected`);
          return this._nodes.length = t, this;
        }
        func(e, t = n.nil, r, o) {
          return this._blockNode(new k(e, t, r)), o && this.code(o).endFunc(), this;
        }
        endFunc() {
          return this._endBlockNode(k);
        }
        optimize(e = 1) {
          for (; e-- > 0;) this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants);
        }
        _leafNode(e) {
          return this._currNode.nodes.push(e), this;
        }
        _blockNode(e) {
          this._currNode.nodes.push(e), this._nodes.push(e);
        }
        _endBlockNode(e, t) {
          const r = this._currNode;
          if (r instanceof e || t && r instanceof t) return this._nodes.pop(), this;
          throw new Error(`CodeGen: not in block "${t ? `${e.kind}/${t.kind}` : e.kind}"`);
        }
        _elseNode(e) {
          const t = this._currNode;
          if (!(t instanceof w)) throw new Error('CodeGen: "else" without "if"');
          return this._currNode = t.else = e, this;
        }
        get _root() {
          return this._nodes[0];
        }
        get _currNode() {
          const e = this._nodes;
          return e[e.length - 1];
        }
        set _currNode(e) {
          const t = this._nodes;
          t[t.length - 1] = e;
        }
      }, t.not = O;
      const D = F(t.operators.AND);
      t.and = function (...e) {
        return e.reduce(D);
      };
      const N = F(t.operators.OR);
      function F(e) {
        return (t, r) => t === n.nil ? r : r === n.nil ? t : n._`${L(t)} ${e} ${L(r)}`;
      }
      function L(e) {
        return e instanceof n.Name ? e : n._`(${e})`;
      }
      t.or = function (...e) {
        return e.reduce(N);
      };
    },
    77207(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ValueScope = t.ValueScopeName = t.Scope = t.varKinds = t.UsedValueState = void 0;
      const n = r(77442);
      class o extends Error {
        constructor(e) {
          super(`CodeGen: "code" for ${e} not defined`), this.value = e.value;
        }
      }
      var s;
      !function (e) {
        e[e.Started = 0] = "Started", e[e.Completed = 1] = "Completed";
      }(s || (t.UsedValueState = s = {})), t.varKinds = {
        const: new n.Name("const"),
        let: new n.Name("let"),
        var: new n.Name("var")
      };
      class i {
        constructor({
          prefixes: e,
          parent: t
        } = {}) {
          this._names = {}, this._prefixes = e, this._parent = t;
        }
        toName(e) {
          return e instanceof n.Name ? e : this.name(e);
        }
        name(e) {
          return new n.Name(this._newName(e));
        }
        _newName(e) {
          return `${e}${(this._names[e] || this._nameGroup(e)).index++}`;
        }
        _nameGroup(e) {
          var t, r;
          if ((null === (r = null === (t = this._parent) || void 0 === t ? void 0 : t._prefixes) || void 0 === r ? void 0 : r.has(e)) || this._prefixes && !this._prefixes.has(e)) throw new Error(`CodeGen: prefix "${e}" is not allowed in this scope`);
          return this._names[e] = {
            prefix: e,
            index: 0
          };
        }
      }
      t.Scope = i;
      class a extends n.Name {
        constructor(e, t) {
          super(t), this.prefix = e;
        }
        setValue(e, {
          property: t,
          itemIndex: r
        }) {
          this.value = e, this.scopePath = n._`.${new n.Name(t)}[${r}]`;
        }
      }
      t.ValueScopeName = a;
      const l = n._`\n`;
      t.ValueScope = class extends i {
        constructor(e) {
          super(e), this._values = {}, this._scope = e.scope, this.opts = {
            ...e,
            _n: e.lines ? l : n.nil
          };
        }
        get() {
          return this._scope;
        }
        name(e) {
          return new a(e, this._newName(e));
        }
        value(e, t) {
          var r;
          if (void 0 === t.ref) throw new Error("CodeGen: ref must be passed in value");
          const n = this.toName(e),
            {
              prefix: o
            } = n,
            s = null !== (r = t.key) && void 0 !== r ? r : t.ref;
          let i = this._values[o];
          if (i) {
            const e = i.get(s);
            if (e) return e;
          } else i = this._values[o] = new Map();
          i.set(s, n);
          const a = this._scope[o] || (this._scope[o] = []),
            l = a.length;
          return a[l] = t.ref, n.setValue(t, {
            property: o,
            itemIndex: l
          }), n;
        }
        getValue(e, t) {
          const r = this._values[e];
          if (r) return r.get(t);
        }
        scopeRefs(e, t = this._values) {
          return this._reduceValues(t, t => {
            if (void 0 === t.scopePath) throw new Error(`CodeGen: name "${t}" has no value`);
            return n._`${e}${t.scopePath}`;
          });
        }
        scopeCode(e = this._values, t, r) {
          return this._reduceValues(e, e => {
            if (void 0 === e.value) throw new Error(`CodeGen: name "${e}" has no value`);
            return e.value.code;
          }, t, r);
        }
        _reduceValues(e, r, i = {}, a) {
          let l = n.nil;
          for (const c in e) {
            const u = e[c];
            if (!u) continue;
            const d = i[c] = i[c] || new Map();
            u.forEach(e => {
              if (d.has(e)) return;
              d.set(e, s.Started);
              let i = r(e);
              if (i) {
                const r = this.opts.es5 ? t.varKinds.var : t.varKinds.const;
                l = n._`${l}${r} ${e} = ${i};${this.opts._n}`;
              } else {
                if (!(i = null == a ? void 0 : a(e))) throw new o(e);
                l = n._`${l}${i}${this.opts._n}`;
              }
              d.set(e, s.Completed);
            });
          }
          return l;
        }
      };
    },
    34006(e, t, r) {
      "use strict";

      t.extendErrors = t.resetErrorsCount = t.reportExtraError = t.reportError = t.keyword$DataError = t.y = void 0;
      const n = r(95183),
        o = r(79657),
        s = r(44489);
      function i(e, t) {
        const r = e.const("err", t);
        e.if(n._`${s.default.vErrors} === null`, () => e.assign(s.default.vErrors, n._`[${r}]`), n._`${s.default.vErrors}.push(${r})`), e.code(n._`${s.default.errors}++`);
      }
      function a(e, t) {
        const {
          gen: r,
          validateName: o,
          schemaEnv: s
        } = e;
        s.$async ? r.throw(n._`new ${e.ValidationError}(${t})`) : (r.assign(n._`${o}.errors`, t), r.return(!1));
      }
      t.y = {
        message: ({
          keyword: e
        }) => n.str`must pass "${e}" keyword validation`
      }, t.keyword$DataError = {
        message: ({
          keyword: e,
          schemaType: t
        }) => t ? n.str`"${e}" keyword must be ${t} ($data)` : n.str`"${e}" keyword is invalid ($data)`
      }, t.reportError = function (e, r = t.y, o, s) {
        const {
            it: l
          } = e,
          {
            gen: u,
            compositeRule: d,
            allErrors: p
          } = l,
          h = c(e, r, o);
        (null != s ? s : d || p) ? i(u, h) : a(l, n._`[${h}]`);
      }, t.reportExtraError = function (e, r = t.y, n) {
        const {
            it: o
          } = e,
          {
            gen: l,
            compositeRule: u,
            allErrors: d
          } = o;
        i(l, c(e, r, n)), u || d || a(o, s.default.vErrors);
      }, t.resetErrorsCount = function (e, t) {
        e.assign(s.default.errors, t), e.if(n._`${s.default.vErrors} !== null`, () => e.if(t, () => e.assign(n._`${s.default.vErrors}.length`, t), () => e.assign(s.default.vErrors, null)));
      }, t.extendErrors = function ({
        gen: e,
        keyword: t,
        schemaValue: r,
        data: o,
        errsCount: i,
        it: a
      }) {
        if (void 0 === i) throw new Error("ajv implementation error");
        const l = e.name("err");
        e.forRange("i", i, s.default.errors, i => {
          e.const(l, n._`${s.default.vErrors}[${i}]`), e.if(n._`${l}.instancePath === undefined`, () => e.assign(n._`${l}.instancePath`, (0, n.strConcat)(s.default.instancePath, a.errorPath))), e.assign(n._`${l}.schemaPath`, n.str`${a.errSchemaPath}/${t}`), a.opts.verbose && (e.assign(n._`${l}.schema`, r), e.assign(n._`${l}.data`, o));
        });
      };
      const l = {
        keyword: new n.Name("keyword"),
        schemaPath: new n.Name("schemaPath"),
        params: new n.Name("params"),
        propertyName: new n.Name("propertyName"),
        message: new n.Name("message"),
        schema: new n.Name("schema"),
        parentSchema: new n.Name("parentSchema")
      };
      function c(e, t, r) {
        const {
          createErrors: o
        } = e.it;
        return !1 === o ? n._`{}` : function (e, t, r = {}) {
          const {
              gen: o,
              it: i
            } = e,
            a = [u(i, r), d(e, r)];
          return function (e, {
            params: t,
            message: r
          }, o) {
            const {
                keyword: i,
                data: a,
                schemaValue: c,
                it: u
              } = e,
              {
                opts: d,
                propertyName: p,
                topSchemaRef: h,
                schemaPath: m
              } = u;
            o.push([l.keyword, i], [l.params, "function" == typeof t ? t(e) : t || n._`{}`]), d.messages && o.push([l.message, "function" == typeof r ? r(e) : r]);
            d.verbose && o.push([l.schema, c], [l.parentSchema, n._`${h}${m}`], [s.default.data, a]);
            p && o.push([l.propertyName, p]);
          }(e, t, a), o.object(...a);
        }(e, t, r);
      }
      function u({
        errorPath: e
      }, {
        instancePath: t
      }) {
        const r = t ? n.str`${e}${(0, o.getErrorPath)(t, o.Type.Str)}` : e;
        return [s.default.instancePath, (0, n.strConcat)(s.default.instancePath, r)];
      }
      function d({
        keyword: e,
        it: {
          errSchemaPath: t
        }
      }, {
        schemaPath: r,
        parentSchema: s
      }) {
        let i = s ? t : n.str`${t}/${e}`;
        return r && (i = n.str`${i}${(0, o.getErrorPath)(r, o.Type.Str)}`), [l.schemaPath, i];
      }
    },
    76257(e, t, r) {
      "use strict";

      t.resolveSchema = t.resolveRef = t.compileSchema = t.SchemaEnv = void 0;
      const n = r(95183),
        o = r(98532),
        s = r(44489),
        i = r(23237),
        a = r(79657),
        l = r(21188);
      class c {
        constructor(e) {
          var t;
          let r;
          this.refs = {}, this.dynamicAnchors = {}, "object" == typeof e.schema && (r = e.schema), this.schema = e.schema, this.schemaId = e.schemaId, this.root = e.root || this, this.baseId = null !== (t = e.baseId) && void 0 !== t ? t : (0, i.normalizeId)(null == r ? void 0 : r[e.schemaId || "$id"]), this.schemaPath = e.schemaPath, this.localRefs = e.localRefs, this.meta = e.meta, this.$async = null == r ? void 0 : r.$async, this.refs = {};
        }
      }
      function u(e) {
        const t = p.call(this, e);
        if (t) return t;
        const r = (0, i.getFullPath)(this.opts.uriResolver, e.root.baseId),
          {
            es5: a,
            lines: c
          } = this.opts.code,
          {
            ownProperties: u
          } = this.opts,
          d = new n.CodeGen(this.scope, {
            es5: a,
            lines: c,
            ownProperties: u
          });
        let h;
        e.$async && (h = d.scopeValue("Error", {
          ref: o.default,
          code: n._`require("ajv/dist/runtime/validation_error").default`
        }));
        const m = d.scopeName("validate");
        e.validateName = m;
        const f = {
          gen: d,
          allErrors: this.opts.allErrors,
          data: s.default.data,
          parentData: s.default.parentData,
          parentDataProperty: s.default.parentDataProperty,
          dataNames: [s.default.data],
          dataPathArr: [n.nil],
          dataLevel: 0,
          dataTypes: [],
          definedProperties: new Set(),
          topSchemaRef: d.scopeValue("schema", !0 === this.opts.code.source ? {
            ref: e.schema,
            code: (0, n.stringify)(e.schema)
          } : {
            ref: e.schema
          }),
          validateName: m,
          ValidationError: h,
          schema: e.schema,
          schemaEnv: e,
          rootId: r,
          baseId: e.baseId || r,
          schemaPath: n.nil,
          errSchemaPath: e.schemaPath || (this.opts.jtd ? "" : "#"),
          errorPath: n._`""`,
          opts: this.opts,
          self: this
        };
        let g;
        try {
          this._compilations.add(e), (0, l.validateFunctionCode)(f), d.optimize(this.opts.code.optimize);
          const t = d.toString();
          g = `${d.scopeRefs(s.default.scope)}return ${t}`, this.opts.code.process && (g = this.opts.code.process(g, e));
          const r = new Function(`${s.default.self}`, `${s.default.scope}`, g)(this, this.scope.get());
          if (this.scope.value(m, {
            ref: r
          }), r.errors = null, r.schema = e.schema, r.schemaEnv = e, e.$async && (r.$async = !0), !0 === this.opts.code.source && (r.source = {
            validateName: m,
            validateCode: t,
            scopeValues: d._values
          }), this.opts.unevaluated) {
            const {
              props: e,
              items: t
            } = f;
            r.evaluated = {
              props: e instanceof n.Name ? void 0 : e,
              items: t instanceof n.Name ? void 0 : t,
              dynamicProps: e instanceof n.Name,
              dynamicItems: t instanceof n.Name
            }, r.source && (r.source.evaluated = (0, n.stringify)(r.evaluated));
          }
          return e.validate = r, e;
        } catch (t) {
          throw delete e.validate, delete e.validateName, g && this.logger.error("Error compiling schema, function code:", g), t;
        } finally {
          this._compilations.delete(e);
        }
      }
      function d(e) {
        return (0, i.inlineRef)(e.schema, this.opts.inlineRefs) ? e.schema : e.validate ? e : u.call(this, e);
      }
      function p(e) {
        for (const n of this._compilations) if (r = e, (t = n).schema === r.schema && t.root === r.root && t.baseId === r.baseId) return n;
        var t, r;
      }
      function h(e, t) {
        let r;
        for (; "string" == typeof (r = this.refs[t]);) t = r;
        return r || this.schemas[t] || m.call(this, e, t);
      }
      function m(e, t) {
        const r = this.opts.uriResolver.parse(t),
          n = (0, i._getFullPath)(this.opts.uriResolver, r);
        let o = (0, i.getFullPath)(this.opts.uriResolver, e.baseId, void 0);
        if (Object.keys(e.schema).length > 0 && n === o) return g.call(this, r, e);
        const s = (0, i.normalizeId)(n),
          a = this.refs[s] || this.schemas[s];
        if ("string" == typeof a) {
          const t = m.call(this, e, a);
          if ("object" != typeof (null == t ? void 0 : t.schema)) return;
          return g.call(this, r, t);
        }
        if ("object" == typeof (null == a ? void 0 : a.schema)) {
          if (a.validate || u.call(this, a), s === (0, i.normalizeId)(t)) {
            const {
                schema: t
              } = a,
              {
                schemaId: r
              } = this.opts,
              n = t[r];
            return n && (o = (0, i.resolveUrl)(this.opts.uriResolver, o, n)), new c({
              schema: t,
              schemaId: r,
              root: e,
              baseId: o
            });
          }
          return g.call(this, r, a);
        }
      }
      t.SchemaEnv = c, t.compileSchema = u, t.resolveRef = function (e, t, r) {
        var n;
        r = (0, i.resolveUrl)(this.opts.uriResolver, t, r);
        const o = e.refs[r];
        if (o) return o;
        let s = h.call(this, e, r);
        if (void 0 === s) {
          const o = null === (n = e.localRefs) || void 0 === n ? void 0 : n[r],
            {
              schemaId: i
            } = this.opts;
          o && (s = new c({
            schema: o,
            schemaId: i,
            root: e,
            baseId: t
          }));
        }
        return void 0 !== s ? e.refs[r] = d.call(this, s) : void 0;
      }, t.resolveSchema = m;
      const f = new Set(["properties", "patternProperties", "enum", "dependencies", "definitions"]);
      function g(e, {
        baseId: t,
        schema: r,
        root: n
      }) {
        var o;
        if ("/" !== (null === (o = e.fragment) || void 0 === o ? void 0 : o[0])) return;
        for (const n of e.fragment.slice(1).split("/")) {
          if ("boolean" == typeof r) return;
          const e = r[(0, a.unescapeFragment)(n)];
          if (void 0 === e) return;
          const o = "object" == typeof (r = e) && r[this.opts.schemaId];
          !f.has(n) && o && (t = (0, i.resolveUrl)(this.opts.uriResolver, t, o));
        }
        let s;
        if ("boolean" != typeof r && r.$ref && !(0, a.schemaHasRulesButRef)(r, this.RULES)) {
          const e = (0, i.resolveUrl)(this.opts.uriResolver, t, r.$ref);
          s = m.call(this, n, e);
        }
        const {
          schemaId: l
        } = this.opts;
        return s = s || new c({
          schema: r,
          schemaId: l,
          root: n,
          baseId: t
        }), s.schema !== s.root.schema ? s : void 0;
      }
    },
    44489(e, t, r) {
      "use strict";

      const n = r(95183),
        o = {
          data: new n.Name("data"),
          valCxt: new n.Name("valCxt"),
          instancePath: new n.Name("instancePath"),
          parentData: new n.Name("parentData"),
          parentDataProperty: new n.Name("parentDataProperty"),
          rootData: new n.Name("rootData"),
          dynamicAnchors: new n.Name("dynamicAnchors"),
          vErrors: new n.Name("vErrors"),
          errors: new n.Name("errors"),
          this: new n.Name("this"),
          self: new n.Name("self"),
          scope: new n.Name("scope"),
          json: new n.Name("json"),
          jsonPos: new n.Name("jsonPos"),
          jsonLen: new n.Name("jsonLen"),
          jsonPart: new n.Name("jsonPart")
        };
      t.default = o;
    },
    4989(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      const n = r(23237);
      class o extends Error {
        constructor(e, t, r, o) {
          super(o || `can't resolve reference ${r} from id ${t}`), this.missingRef = (0, n.resolveUrl)(e, t, r), this.missingSchema = (0, n.normalizeId)((0, n.getFullPath)(e, this.missingRef));
        }
      }
      t.default = o;
    }