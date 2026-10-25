"use strict";

    var e,
      t,
      r,
      o,
      i,
      a,
      l,
      s,
      c = {},
      u = [],
      d = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,
      _ = Array.isArray;
    function p(e, t) {
      for (var n in t) e[n] = t[n];
      return e;
    }
    function f(e) {
      var t = e.parentNode;
      t && t.removeChild(e);
    }
    function h(t, n, r) {
      var o,
        i,
        a,
        l = {};
      for (a in n) "key" == a ? o = n[a] : "ref" == a ? i = n[a] : l[a] = n[a];
      if (arguments.length > 2 && (l.children = arguments.length > 3 ? e.call(arguments, 2) : r), "function" == typeof t && null != t.defaultProps) for (a in t.defaultProps) void 0 === l[a] && (l[a] = t.defaultProps[a]);
      return v(t, l, o, i, null);
    }
    function v(e, n, o, i, a) {
      var l = {
        type: e,
        props: n,
        key: o,
        ref: i,
        __k: null,
        __: null,
        __b: 0,
        __e: null,
        __d: void 0,
        __c: null,
        __h: null,
        constructor: void 0,
        __v: null == a ? ++r : a,
        __i: -1
      };
      return null == a && null != t.vnode && t.vnode(l), l;
    }
    function m(e) {
      return e.children;
    }
    function g(e, t) {
      this.props = e, this.context = t;
    }
    function y(e, t) {
      if (null == t) return e.__ ? y(e.__, e.__i + 1) : null;
      for (var n; t < e.__k.length; t++) if (null != (n = e.__k[t]) && null != n.__e) return n.__e;
      return "function" == typeof e.type ? y(e) : null;
    }
    function b(e) {
      var t, n;
      if (null != (e = e.__) && null != e.__c) {
        for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++) if (null != (n = e.__k[t]) && null != n.__e) {
          e.__e = e.__c.base = n.__e;
          break;
        }
        return b(e);
      }
    }
    function x(e) {
      (!e.__d && (e.__d = !0) && o.push(e) && !w.__r++ || i !== t.debounceRendering) && ((i = t.debounceRendering) || a)(w);
    }
    function w() {
      var e, t, n, r, i, a, s, c, u;
      for (o.sort(l); e = o.shift();) e.__d && (t = o.length, r = void 0, i = void 0, a = void 0, c = (s = (n = e).__v).__e, (u = n.__P) && (r = [], i = [], (a = p({}, s)).__v = s.__v + 1, M(u, a, s, n.__n, void 0 !== u.ownerSVGElement, null != s.__h ? [c] : null, r, null == c ? y(s) : c, s.__h, i), a.__.__k[a.__i] = a, P(r, a, i), a.__e != c && b(a)), o.length > t && o.sort(l));
      w.__r = 0;
    }
    function k(e, t, n, r, o, i, a, l, s, d, p) {
      var f,
        h,
        g,
        b,
        x,
        w,
        k,
        A,
        F,
        z = 0,
        T = r && r.__k || u,
        P = T.length,
        I = P,
        L = t.length;
      for (n.__k = [], f = 0; f < L; f++) null != (b = n.__k[f] = null == (b = t[f]) || "boolean" == typeof b || "function" == typeof b ? null : b.constructor == String || "number" == typeof b || "bigint" == typeof b ? v(null, b, null, null, b) : _(b) ? v(m, {
        children: b
      }, null, null, null) : b.__b > 0 ? v(b.type, b.props, b.key, b.ref ? b.ref : null, b.__v) : b) ? (b.__ = n, b.__b = n.__b + 1, b.__i = f, -1 === (A = C(b, T, k = f + z, I)) ? g = c : (g = T[A] || c, T[A] = void 0, I--), M(e, b, g, o, i, a, l, s, d, p), x = b.__e, (h = b.ref) && g.ref != h && (g.ref && E(g.ref, null, b), p.push(h, b.__c || x, b)), null == w && null != x && (w = x), (F = g === c || null === g.__v) ? -1 == A && z-- : A !== k && (A === k + 1 ? z++ : A > k ? I > L - k ? z += A - k : z-- : z = A < k && A == k - 1 ? A - k : 0), k = f + z, "function" == typeof b.type ? (A !== k || g.__k === b.__k ? s = S(b, s, e) : void 0 !== b.__d ? s = b.__d : x && (s = x.nextSibling), b.__d = void 0) : x && (s = A !== k || F ? N(e, x, s) : x.nextSibling), "function" == typeof n.type && (n.__d = s)) : (g = T[f]) && null == g.key && g.__e && (g.__e == s && (s = y(g), "function" == typeof n.type && (n.__d = s)), H(g, g, !1), T[f] = null);
      for (n.__e = w, f = P; f--;) null != T[f] && ("function" == typeof n.type && null != T[f].__e && T[f].__e == s && (n.__d = T[f].__e.nextSibling), H(T[f], T[f]));
    }
    function S(e, t, n) {
      for (var r, o = e.__k, i = 0; o && i < o.length; i++) (r = o[i]) && (r.__ = e, t = "function" == typeof r.type ? S(r, t, n) : N(n, r.__e, t));
      return t;
    }
    function N(e, t, n) {
      return t != n && e.insertBefore(t, n || null), t.nextSibling;
    }
    function C(e, t, n, r) {
      var o = e.key,
        i = e.type,
        a = n - 1,
        l = n + 1,
        s = t[n];
      if (null === s || s && o == s.key && i === s.type) return n;
      if (r > (null != s ? 1 : 0)) for (; a >= 0 || l < t.length;) {
        if (a >= 0) {
          if ((s = t[a]) && o == s.key && i === s.type) return a;
          a--;
        }
        if (l < t.length) {
          if ((s = t[l]) && o == s.key && i === s.type) return l;
          l++;
        }
      }
      return -1;
    }
    function A(e, t, n) {
      "-" === t[0] ? e.setProperty(t, null == n ? "" : n) : e[t] = null == n ? "" : "number" != typeof n || d.test(t) ? n : n + "px";
    }
    function F(e, t, n, r, o) {
      var i;
      e: if ("style" === t) {
        if ("string" == typeof n) e.style.cssText = n;else {
          if ("string" == typeof r && (e.style.cssText = r = ""), r) for (t in r) n && t in n || A(e.style, t, "");
          if (n) for (t in n) r && n[t] === r[t] || A(e.style, t, n[t]);
        }
      } else if ("o" === t[0] && "n" === t[1]) i = t !== (t = t.replace(/(PointerCapture)$|Capture$/, "$1")), t = t.toLowerCase() in e ? t.toLowerCase().slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + i] = n, n ? r ? n.u = r.u : (n.u = Date.now(), e.addEventListener(t, i ? T : z, i)) : e.removeEventListener(t, i ? T : z, i);else if ("dangerouslySetInnerHTML" !== t) {
        if (o) t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");else if ("width" !== t && "height" !== t && "href" !== t && "list" !== t && "form" !== t && "tabIndex" !== t && "download" !== t && "rowSpan" !== t && "colSpan" !== t && "role" !== t && t in e) try {
          e[t] = null == n ? "" : n;
          break e;
        } catch (e) {}
        "function" == typeof n || (null == n || !1 === n && "-" !== t[4] ? e.removeAttribute(t) : e.setAttribute(t, n));
      }
    }
    function z(e) {
      var n = this.l[e.type + !1];
      if (e.t) {
        if (e.t <= n.u) return;
      } else e.t = Date.now();
      return n(t.event ? t.event(e) : e);
    }
    function T(e) {
      return this.l[e.type + !0](t.event ? t.event(e) : e);
    }
    function M(e, n, r, o, i, a, l, s, c, u) {
      var d,
        f,
        h,
        v,
        y,
        b,
        x,
        w,
        S,
        N,
        C,
        A,
        F,
        z,
        T,
        M = n.type;
      if (void 0 !== n.constructor) return null;
      null != r.__h && (c = r.__h, s = n.__e = r.__e, n.__h = null, a = [s]), (d = t.__b) && d(n);
      e: if ("function" == typeof M) try {
        if (w = n.props, S = (d = M.contextType) && o[d.__c], N = d ? S ? S.props.value : d.__ : o, r.__c ? x = (f = n.__c = r.__c).__ = f.__E : ("prototype" in M && M.prototype.render ? n.__c = f = new M(w, N) : (n.__c = f = new g(w, N), f.constructor = M, f.render = L), S && S.sub(f), f.props = w, f.state || (f.state = {}), f.context = N, f.__n = o, h = f.__d = !0, f.__h = [], f._sb = []), null == f.__s && (f.__s = f.state), null != M.getDerivedStateFromProps && (f.__s == f.state && (f.__s = p({}, f.__s)), p(f.__s, M.getDerivedStateFromProps(w, f.__s))), v = f.props, y = f.state, f.__v = n, h) null == M.getDerivedStateFromProps && null != f.componentWillMount && f.componentWillMount(), null != f.componentDidMount && f.__h.push(f.componentDidMount);else {
          if (null == M.getDerivedStateFromProps && w !== v && null != f.componentWillReceiveProps && f.componentWillReceiveProps(w, N), !f.__e && (null != f.shouldComponentUpdate && !1 === f.shouldComponentUpdate(w, f.__s, N) || n.__v === r.__v)) {
            for (n.__v !== r.__v && (f.props = w, f.state = f.__s, f.__d = !1), n.__e = r.__e, n.__k = r.__k, n.__k.forEach(function (e) {
              e && (e.__ = n);
            }), C = 0; C < f._sb.length; C++) f.__h.push(f._sb[C]);
            f._sb = [], f.__h.length && l.push(f);
            break e;
          }
          null != f.componentWillUpdate && f.componentWillUpdate(w, f.__s, N), null != f.componentDidUpdate && f.__h.push(function () {
            f.componentDidUpdate(v, y, b);
          });
        }
        if (f.context = N, f.props = w, f.__P = e, f.__e = !1, A = t.__r, F = 0, "prototype" in M && M.prototype.render) {
          for (f.state = f.__s, f.__d = !1, A && A(n), d = f.render(f.props, f.state, f.context), z = 0; z < f._sb.length; z++) f.__h.push(f._sb[z]);
          f._sb = [];
        } else do {
          f.__d = !1, A && A(n), d = f.render(f.props, f.state, f.context), f.state = f.__s;
        } while (f.__d && ++F < 25);
        f.state = f.__s, null != f.getChildContext && (o = p(p({}, o), f.getChildContext())), h || null == f.getSnapshotBeforeUpdate || (b = f.getSnapshotBeforeUpdate(v, y)), k(e, _(T = null != d && d.type === m && null == d.key ? d.props.children : d) ? T : [T], n, r, o, i, a, l, s, c, u), f.base = n.__e, n.__h = null, f.__h.length && l.push(f), x && (f.__E = f.__ = null);
      } catch (e) {
        n.__v = null, c || null != a ? (n.__e = s, n.__h = !!c, a[a.indexOf(s)] = null) : (n.__e = r.__e, n.__k = r.__k), t.__e(e, n, r);
      } else null == a && n.__v === r.__v ? (n.__k = r.__k, n.__e = r.__e) : n.__e = I(r.__e, n, r, o, i, a, l, c, u);
      (d = t.diffed) && d(n);
    }
    function P(e, n, r) {
      n.__d = void 0;
      for (var o = 0; o < r.length; o++) E(r[o], r[++o], r[++o]);
      t.__c && t.__c(n, e), e.some(function (n) {
        try {
          e = n.__h, n.__h = [], e.some(function (e) {
            e.call(n);
          });
        } catch (e) {
          t.__e(e, n.__v);
        }
      });
    }
    function I(t, n, r, o, i, a, l, s, u) {
      var d,
        p,
        h,
        v = r.props,
        m = n.props,
        g = n.type,
        b = 0;
      if ("svg" === g && (i = !0), null != a) for (; b < a.length; b++) if ((d = a[b]) && "setAttribute" in d == !!g && (g ? d.localName === g : 3 === d.nodeType)) {
        t = d, a[b] = null;
        break;
      }
      if (null == t) {
        if (null === g) return document.createTextNode(m);
        t = i ? document.createElementNS("http://www.w3.org/2000/svg", g) : document.createElement(g, m.is && m), a = null, s = !1;
      }
      if (null === g) v === m || s && t.data === m || (t.data = m);else {
        if (a = a && e.call(t.childNodes), p = (v = r.props || c).dangerouslySetInnerHTML, h = m.dangerouslySetInnerHTML, !s) {
          if (null != a) for (v = {}, b = 0; b < t.attributes.length; b++) v[t.attributes[b].name] = t.attributes[b].value;
          (h || p) && (h && (p && h.__html == p.__html || h.__html === t.innerHTML) || (t.innerHTML = h && h.__html || ""));
        }
        if (function (e, t, n, r, o) {
          var i;
          for (i in n) "children" === i || "key" === i || i in t || F(e, i, null, n[i], r);
          for (i in t) o && "function" != typeof t[i] || "children" === i || "key" === i || "value" === i || "checked" === i || n[i] === t[i] || F(e, i, t[i], n[i], r);
        }(t, m, v, i, s), h) n.__k = [];else if (k(t, _(b = n.props.children) ? b : [b], n, r, o, i && "foreignObject" !== g, a, l, a ? a[0] : r.__k && y(r, 0), s, u), null != a) for (b = a.length; b--;) null != a[b] && f(a[b]);
        s || ("value" in m && void 0 !== (b = m.value) && (b !== t.value || "progress" === g && !b || "option" === g && b !== v.value) && F(t, "value", b, v.value, !1), "checked" in m && void 0 !== (b = m.checked) && b !== t.checked && F(t, "checked", b, v.checked, !1));
      }
      return t;
    }
    function E(e, n, r) {
      try {
        "function" == typeof e ? e(n) : e.current = n;
      } catch (e) {
        t.__e(e, r);
      }
    }
    function H(e, n, r) {
      var o, i;
      if (t.unmount && t.unmount(e), (o = e.ref) && (o.current && o.current !== e.__e || E(o, null, n)), null != (o = e.__c)) {
        if (o.componentWillUnmount) try {
          o.componentWillUnmount();
        } catch (e) {
          t.__e(e, n);
        }
        o.base = o.__P = null, e.__c = void 0;
      }
      if (o = e.__k) for (i = 0; i < o.length; i++) o[i] && H(o[i], n, r || "function" != typeof e.type);
      r || null == e.__e || f(e.__e), e.__ = e.__e = e.__d = void 0;
    }
    function L(e, t, n) {
      return this.constructor(e, n);
    }
    e = u.slice, t = {
      __e: function (e, t, n, r) {
        for (var o, i, a; t = t.__;) if ((o = t.__c) && !o.__) try {
          if ((i = o.constructor) && null != i.getDerivedStateFromError && (o.setState(i.getDerivedStateFromError(e)), a = o.__d), null != o.componentDidCatch && (o.componentDidCatch(e, r || {}), a = o.__d), a) return o.__E = o;
        } catch (t) {
          e = t;
        }
        throw e;
      }
    }, r = 0, g.prototype.setState = function (e, t) {
      var n;
      n = null != this.__s && this.__s !== this.state ? this.__s : this.__s = p({}, this.state), "function" == typeof e && (e = e(p({}, n), this.props)), e && p(n, e), null != e && this.__v && (t && this._sb.push(t), x(this));
    }, g.prototype.forceUpdate = function (e) {
      this.__v && (this.__e = !0, e && this.__h.push(e), x(this));
    }, g.prototype.render = m, o = [], a = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, l = function (e, t) {
      return e.__v.__b - t.__v.__b;
    }, w.__r = 0, s = 0;
    var W,
      O,
      R,
      U,
      j = 0,
      D = [],
      B = [],
      q = t.__b,
      X = t.__r,
      Z = t.diffed,
      V = t.__c,
      $ = t.unmount;
    function G(e, n) {
      t.__h && t.__h(O, e, j || n), j = 0;
      var r = O.__H || (O.__H = {
        __: [],
        __h: []
      });
      return e >= r.__.length && r.__.push({
        __V: B
      }), r.__[e];
    }
    function Y(e) {
      return j = 1, function (e, t) {
        var n = G(W++, 2);
        if (n.t = e, !n.__c && (n.__ = [ce(void 0, t), function (e) {
          var t = n.__N ? n.__N[0] : n.__[0],
            r = n.t(t, e);
          t !== r && (n.__N = [r, n.__[1]], n.__c.setState({}));
        }], n.__c = O, !O.u)) {
          var r = function (e, t, r) {
            if (!n.__c.__H) return !0;
            var i = n.__c.__H.__.filter(function (e) {
              return e.__c;
            });
            if (i.every(function (e) {
              return !e.__N;
            })) return !o || o.call(this, e, t, r);
            var a = !1;
            return i.forEach(function (e) {
              if (e.__N) {
                var t = e.__[0];
                e.__ = e.__N, e.__N = void 0, t !== e.__[0] && (a = !0);
              }
            }), !(!a && n.__c.props === e) && (!o || o.call(this, e, t, r));
          };
          O.u = !0;
          var o = O.shouldComponentUpdate,
            i = O.componentWillUpdate;
          O.componentWillUpdate = function (e, t, n) {
            if (this.__e) {
              var a = o;
              o = void 0, r(e, t, n), o = a;
            }
            i && i.call(this, e, t, n);
          }, O.shouldComponentUpdate = r;
        }
        return n.__N || n.__;
      }(ce, e);
    }
    function K(e, n) {
      var r = G(W++, 3);
      !t.__s && se(r.__H, n) && (r.__ = e, r.i = n, O.__H.__h.push(r));
    }
    function Q(e, n) {
      var r = G(W++, 4);
      !t.__s && se(r.__H, n) && (r.__ = e, r.i = n, O.__h.push(r));
    }
    function J(e) {
      return j = 5, ee(function () {
        return {
          current: e
        };
      }, []);
    }
    function ee(e, t) {
      var n = G(W++, 7);
      return se(n.__H, t) ? (n.__V = e(), n.i = t, n.__h = e, n.__V) : n.__;
    }
    function te(e, t) {
      return j = 8, ee(function () {
        return e;
      }, t);
    }
    function ne(e) {
      var t = O.context[e.__c],
        n = G(W++, 9);
      return n.c = e, t ? (null == n.__ && (n.__ = !0, t.sub(O)), t.props.value) : e.__;
    }
    function re() {
      for (var e; e = D.shift();) if (e.__P && e.__H) try {
        e.__H.__h.forEach(ae), e.__H.__h.forEach(le), e.__H.__h = [];
      } catch (n) {
        e.__H.__h = [], t.__e(n, e.__v);
      }
    }
    t.__b = function (e) {
      O = null, q && q(e);
    }, t.__r = function (e) {
      X && X(e), W = 0;
      var t = (O = e.__c).__H;
      t && (R === O ? (t.__h = [], O.__h = [], t.__.forEach(function (e) {
        e.__N && (e.__ = e.__N), e.__V = B, e.__N = e.i = void 0;
      })) : (t.__h.forEach(ae), t.__h.forEach(le), t.__h = [], W = 0)), R = O;
    }, t.diffed = function (e) {
      Z && Z(e);
      var n = e.__c;
      n && n.__H && (n.__H.__h.length && (1 !== D.push(n) && U === t.requestAnimationFrame || ((U = t.requestAnimationFrame) || ie)(re)), n.__H.__.forEach(function (e) {
        e.i && (e.__H = e.i), e.__V !== B && (e.__ = e.__V), e.i = void 0, e.__V = B;
      })), R = O = null;
    }, t.__c = function (e, n) {
      n.some(function (e) {
        try {
          e.__h.forEach(ae), e.__h = e.__h.filter(function (e) {
            return !e.__ || le(e);
          });
        } catch (r) {
          n.some(function (e) {
            e.__h && (e.__h = []);
          }), n = [], t.__e(r, e.__v);
        }
      }), V && V(e, n);
    }, t.unmount = function (e) {
      $ && $(e);
      var n,
        r = e.__c;
      r && r.__H && (r.__H.__.forEach(function (e) {
        try {
          ae(e);
        } catch (e) {
          n = e;
        }
      }), r.__H = void 0, n && t.__e(n, r.__v));
    };
    var oe = "function" == typeof requestAnimationFrame;
    function ie(e) {
      var t,
        n = function () {
          clearTimeout(r), oe && cancelAnimationFrame(t), setTimeout(e);
        },
        r = setTimeout(n, 100);
      oe && (t = requestAnimationFrame(n));
    }
    function ae(e) {
      var t = O,
        n = e.__c;
      "function" == typeof n && (e.__c = void 0, n()), O = t;
    }
    function le(e) {
      var t = O;
      e.__c = e.__(), O = t;
    }
    function se(e, t) {
      return !e || e.length !== t.length || t.some(function (t, n) {
        return t !== e[n];
      });
    }
    function ce(e, t) {
      return "function" == typeof t ? t(e) : t;
    }
    var ue,
      de = n(113),
      _e = n(143);
    !function (e) {
      e[e.String = 0] = "String", e[e.Number = 1] = "Number";
    }(ue || (ue = {}));
    const pe = {
      [ue.Number]: {
        ":": e => t => t === Number(e),
        "=": e => t => t === Number(e),
        ">": e => t => t > Number(e),
        "<": e => t => t < Number(e),
        "<=": e => t => t <= Number(e),
        ">=": e => t => t >= Number(e),
        "<>": e => t => t !== Number(e),
        "!=": e => t => t !== Number(e)
      },
      [ue.String]: {
        ":": e => t => t === e,
        "=": e => t => t === e,
        "!=": e => t => t !== e,
        "<>": e => t => t !== e,
        "~=": e => {
          const t = /^\/(.+)\/([a-z])*$/.exec(e),
            n = t ? new RegExp(t[1], t[2]) : new RegExp(e);
          return e => (n.lastIndex = 0, n.test(e));
        }
      }
    };
    class fe extends Error {
      constructor(e, t) {
        super(e), this.index = t;
      }
    }
    const he = new Set(Object.values(pe).map(e => Object.keys(e)).reduce((e, t) => [...e, ...t], []));
    class ve {
      get eof() {
        return this.data?.length === this.length || Array.isArray(this._read);
      }
      get loaded() {
        return this.data || [];
      }
      static fromArray(e, t) {
        return this.fromTopLevelArray(e, e => ve.fromArray(t(e), t));
      }
      static fromTopLevelArray(e, t) {
        const n = new ve(e.length, () => Promise.resolve(e), t);
        return n.data = e, n;
      }
      static fromProvider(e, t, n) {
        return ve.fromProvider(e, t, n);
      }
      constructor(e, t, n) {
        this.length = e, this._getChildren = n, this.asyncLoads = [], this.children = new Map(), Array.isArray(t) || t instanceof Array ? this.data = t : this._read = t;
      }
      setSort(e) {
        e !== this.sortFn && (this.sortFn = e, this.eof ? this.data && this.data.sort(e) : (this.data = void 0, this.asyncLoads = []));
      }
      getChildren(e) {
        let t = this.children.get(e);
        return t || (t = this._getChildren(e), this.children.set(e, t)), t.setSort(this.sortFn), t;
      }
      didReadUpTo(e) {
        if (this.eof || !this._read) return !0;
        const t = this.asyncLoads[this.asyncLoads.length - 1];
        return !!(t && t.upTo >= e);
      }
      async read(e) {
        if (!this._read) return Promise.resolve(this.loaded);
        const t = this.asyncLoads[this.asyncLoads.length - 1] || {
          upTo: 0,
          p: Promise.resolve()
        };
        if (t.upTo >= e) return t.p;
        const n = t.p.then(async () => {
          const n = await this._read(t.upTo, e, this.sortFn);
          return this.data?.length ? this.data = this.data.concat(n) : this.data = n, this.data;
        });
        return this.asyncLoads.push({
          upTo: e,
          p: n
        }), n;
      }
    }
    const me = (e, t, n, r) => {
      let o = !1;
      t(n) && (r.selected.add(n), r.selectedAndParents.add(n), o = !0);
      const i = e.getChildren(n);
      for (const e of i.loaded) me(i, t, e, r) && (r.selectedAndParents.add(n), o = !0);
      return o;
    };
    var ge = n(604),
      ye = n.n(ge),
      be = n(101),
      xe = n.n(be),
      we = n(863),
      ke = n.n(we),
      Se = n(124),
      Ne = n.n(Se),
      Ce = n(896),
      Ae = n.n(Ce),
      Fe = n(917),
      ze = n.n(Fe),
      Te = n(273),
      Me = {};
    Me.styleTagTransform = ze(), Me.setAttributes = Ne(), Me.insert = ke().bind(null, "head"), Me.domAPI = xe(), Me.insertStyleElement = Ae(), ye()(Te.A, Me);
    const Pe = Te.A && Te.A.locals ? Te.A.locals : void 0,
      Ie = (...e) => e.filter(Boolean).join(" "),
      Ee = ({
        value: e,
        hasError: t,
        min: n,
        type: r,
        onChange: o,
        placeholder: i = "Filter for function",
        foot: a
      }) => {
        const l = te(e => {
          o(e.target.value);
        }, [o]);
        return h("div", {
          className: Pe.wrapper
        }, h("input", {
          className: Ie(t && Pe.error),
          type: r,
          min: n,
          value: e,
          placeholder: i,
          onPaste: l,
          onKeyUp: l
        }), a);
      };
    var He = n(838),
      Le = {};
    Le.styleTagTransform = ze(), Le.setAttributes = Ne(), Le.insert = ke().bind(null, "head"), Le.domAPI = xe(), Le.insertStyleElement = Ae(), ye()(He.A, Le);
    const We = He.A && He.A.locals ? He.A.locals : void 0,
      Oe = ({
        children: e
      }) => h("div", {
        className: We.f
      }, e);
    var Re = n(646),
      Ue = {};
    Ue.styleTagTransform = ze(), Ue.setAttributes = Ne(), Ue.insert = ke().bind(null, "head"), Ue.domAPI = xe(), Ue.insertStyleElement = Ae(), ye()(Re.A, Ue);
    const je = Re.A && Re.A.locals ? Re.A.locals : void 0;
    var De = n(94),
      Be = {};
    Be.styleTagTransform = ze(), Be.setAttributes = Ne(), Be.insert = ke().bind(null, "head"), Be.domAPI = xe(), Be.insertStyleElement = Ae(), ye()(De.A, Be);
    const qe = De.A && De.A.locals ? De.A.locals : void 0,
      Xe = ({
        icon: e,
        label: t,
        checked: n,
        onChange: r,
        onClick: o
      }) => {
        const i = te(() => {
          o?.(), r?.(!n);
        }, [n, o, r]);
        return h("button", {
          className: qe.button,
          type: "button",
          role: "switch",
          alt: t,
          title: t,
          "aria-label": t,
          "aria-checked": n ? "true" : "false",
          dangerouslySetInnerHTML: {
            __html: e
          },
          onClick: i
        });
      },
      Ze = function (e, t) {
        var n = {
          __c: t = "__cC" + s++,
          __: e,
          Consumer: function (e, t) {
            return e.children(t);
          },
          Provider: function (e) {
            var n, r;
            return this.getChildContext || (n = [], (r = {})[t] = this, this.getChildContext = function () {
              return r;
            }, this.shouldComponentUpdate = function (e) {
              this.props.value !== e.value && n.some(function (e) {
                e.__e = !0, x(e);
              });
            }, this.sub = function (e) {
              n.push(e);
              var t = e.componentWillUnmount;
              e.componentWillUnmount = function () {
                n.splice(n.indexOf(e), 1), t && t.call(e);
              };
            }), e.children;
          }
        };
        return n.Provider.__ = n.Consumer.contextType = n;
      }(acquireVsCodeApi()),
      Ve = (e, t) => {
        const n = ne(Ze),
          [r, o] = Y(n.getState()?.[e] ?? t);
        return ((t, o) => {
          const i = J(!0);
          K(() => {
            i.current ? i.current = !1 : n.setState({
              ...n.getState(),
              [e]: r
            });
          }, o);
        })(0, [r]), [r, o];
      },
      $e = () => ({
        placeholder: e,
        data: t,
        onChange: n,
        foot: r
      }) => {
        const [o, i] = Y(!1),
          [a, l] = Y(!1),
          [s, c] = Ve("filterText", ""),
          [u, d] = Y(void 0);
        return K(() => {
          try {
            n((e => {
              const t = ((e, t, n = pe) => {
                  const r = [],
                    o = [];
                  for (let i = 0; i < e.length; i++) {
                    const a = e[i];
                    switch (a.token) {
                      case 1:
                        const l = t.datasource.properties[a.text];
                        if (!l) {
                          const e = Object.keys(t.datasource.properties).join(", ");
                          throw new fe(`Unknown column @${a.text}, have: ${e}`, a.start);
                        }
                        const s = e[++i];
                        if (2 !== s?.token) throw new fe(`Missing operator for column @${a.text}`, a.start);
                        if (!n[l.type][s.text]) throw new fe(`Unknown operator for @${a.text}, have: ${Object.keys(n[l.type]).join(", ")}`, s.start);
                        const c = e[++i];
                        if (3 !== c?.token) throw new fe(`Missing operand for column @${c.text}`, a.start);
                        const u = n[l.type][s.text](c.text);
                        r.push(e => u(l.accessor(e)));
                        break;
                      case 0:
                        o.push(a.text.trim());
                        break;
                      default:
                        throw new Error(`Illegal token ${a.token}`);
                    }
                  }
                  const i = o.join(" ").trim();
                  if (i) {
                    const e = `/${t.regex ? i : (a = i, a.replace(/[.*+\-?^${}()|[\]\\]/g, "\\$&"))}/` + (t.caseSensitive ? "" : "i"),
                      o = n[ue.String]["~="](e);
                    r.push(e => o(t.datasource.genericMatchStr(e)));
                  }
                  var a;
                  return e => {
                    for (const t of r) if (!t(e)) return !1;
                    return !0;
                  };
                })((e => {
                  const t = [];
                  let n = 0;
                  const r = (t, r) => {
                    let o = "";
                    const i = n;
                    for (; n < e.length;) {
                      const t = e[n];
                      if ("\\" !== t) {
                        if (!r(t, n)) break;
                        o += t, n++;
                      } else o += e[++n], n++;
                    }
                    return {
                      token: t,
                      text: o,
                      start: i,
                      length: n - i
                    };
                  };
                  let o = 0;
                  for ("@" === e[0] && (o = 1, n++); n < e.length;) {
                    const i = e[n];
                    switch (o) {
                      case 0:
                        const a = e.indexOf(" @", n);
                        -1 === a ? t.push(r(0, () => !0)) : (t.push(r(0, (e, t) => t <= a)), n++, o = 1);
                        break;
                      case 1:
                        t.push(r(1, e => e >= "A" && e <= "z")), o = 2;
                        break;
                      case 2:
                        t.push(r(2, e => he.has(e))), o = 3;
                        break;
                      case 3:
                        const l = '"' !== i && "'" !== i;
                        l || n++, t.push(r(3, e => l ? " " !== e : e !== i)), o = 0, l || n++;
                        break;
                      default:
                        throw new Error(`Illegal state ${o}`);
                    }
                  }
                  return t;
                })(e.input), e),
                n = {
                  selected: new Set(),
                  selectedAndParents: new Set(),
                  all: !e.input.trim()
                };
              for (const r of e.datasource.data.loaded) me(e.datasource.data, t, r, n);
              return n;
            })({
              input: s,
              regex: o,
              caseSensitive: a,
              datasource: t
            })), d(void 0);
          } catch (e) {
            d(e.message);
          }
        }, [o, a, s, t]), h(Oe, null, h(Ee, {
          value: s,
          placeholder: e,
          onChange: c,
          hasError: !!u,
          foot: h(m, null, h(Xe, {
            icon: de,
            label: "Match Case",
            checked: a,
            onChange: l
          }), h(Xe, {
            icon: _e,
            label: "Use Regular Expression",
            checked: o,
            onChange: i
          }))
        }), u && h("div", {
          className: je.error
        }, u), r);
      };
    var Ge = n(71),
      Ye = {};
    Ye.styleTagTransform = ze(), Ye.setAttributes = Ne(), Ye.insert = ke().bind(null, "head"), Ye.domAPI = xe(), Ye.insertStyleElement = Ae(), ye()(Ge.A, Ye);
    const Ke = Ge.A && Ge.A.locals ? Ge.A.locals : void 0;
    class Qe {
      static root() {
        return new Qe({
          id: -1,
          selfSize: 0,
          children: [],
          callFrame: {
            functionName: "(root)",
            lineNumber: -1,
            columnNumber: -1,
            scriptId: "0",
            url: ""
          }
        });
      }
      get id() {
        return this.node.id;
      }
      get callFrame() {
        return this.node.callFrame;
      }
      get src() {
        return this.node.src;
      }
      constructor(e, t) {
        var n;
        this.node = e, this.parent = t, this.children = {}, this.totalSize = 0, this.selfSize = 0, this.childrenSize = 0, this.category = ((n = e.callFrame).functionName = n.functionName || "(anonymous)", n.lineNumber < 0 ? 0 : (n.url.includes("node_modules"), 2));
      }
      toJSON() {
        return {
          category: this.category,
          children: this.children,
          childrenSize: this.childrenSize,
          selfSize: this.selfSize,
          totalSize: this.totalSize,
          id: this.id,
          callFrame: this.callFrame,
          src: this.src
        };
      }
    }
    const Je = (e, t) => {
      const n = new Qe(e, t);
      e.children.forEach(e => {
        const t = Je(e, n);
        n.children[t.id] = t, n.childrenSize++;
      }), n.selfSize = e.selfSize, n.totalSize = e.selfSize;
      for (const e in n.children) n.totalSize += n.children[e].totalSize;
      return n;
    };
    var et = n(13),
      tt = {};
    tt.styleTagTransform = ze(), tt.setAttributes = Ne(), tt.insert = ke().bind(null, "head"), tt.domAPI = xe(), tt.insertStyleElement = Ae(), ye()(et.A, tt);
    const nt = et.A && et.A.locals ? et.A.locals : void 0;
    var rt = n(423);
    var ot = n(84);
    const it = ({
        i: e,
        ...t
      }) => h("span", {
        dangerouslySetInnerHTML: {
          __html: e
        },
        style: {
          color: "var(--vscode-icon-foreground)"
        },
        ...t
      }),
      at = e => {
        if (e.callFrame.url) {
          if (!e.src?.source.path) {
            let t = `${e.callFrame.url}`;
            return e.callFrame.lineNumber >= 0 && (t += `:${e.callFrame.lineNumber}`), t;
          }
          return e.src.relativePath ? `${e.src.relativePath}:${e.src.lineNumber}` : `${e.src.source.path}:${e.src.lineNumber}`;
        }
      },
      lt = new Intl.NumberFormat(void 0, {
        maximumFractionDigits: 0,
        minimumFractionDigits: 0
      });
    Symbol("unset");
    var st = n(925),
      ct = {};
    ct.styleTagTransform = ze(), ct.setAttributes = Ne(), ct.insert = ke().bind(null, "head"), ct.domAPI = xe(), ct.insertStyleElement = Ae(), ye()(st.A, ct);
    const ut = st.A && st.A.locals ? st.A.locals : void 0,
      dt = ({
        row: e,
        renderRow: t,
        style: n
      }) => h("div", {
        style: n
      }, ee(() => t(e), [e])),
      _t = (e, t) => `position:absolute;left:0;right:0;height:${t}px;top:${e * t}px`,
      pt = (e, t, n) => {
        n(n => {
          if (n.get(e) === t) {
            const t = new Map(n);
            return t.delete(e), t;
          }
          return n;
        });
      },
      ft = ({
        depth: e,
        position: t,
        node: n,
        dataProvider: r,
        promise: o,
        onLoadMore: i
      }) => {
        const [a, l] = Y(!!o);
        return r.eof ? null : (K(() => {
          o ? o.finally(() => l(!1)) : l(!1);
        }, [o]), h("div", {
          className: ut.row,
          "data-row-id": `loading-${t}`,
          tabIndex: 0,
          role: "treeitem",
          "aria-posinset": t,
          "aria-level": e + 1
        }, h("div", {
          className: ut.footer,
          style: {
            paddingLeft: 15 * e
          }
        }, a ? "Loading..." : h(m, null, h("a", {
          role: "button",
          onClick: () => i(n, r)
        }, "Load more rows")))));
      };
    var ht = n(974);