"use strict";

    var e,
      t,
      n,
      o,
      i,
      a,
      s,
      l,
      c = {},
      u = [],
      d = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,
      _ = Array.isArray;
    function p(e, t) {
      for (var r in t) e[r] = t[r];
      return e;
    }
    function f(e) {
      var t = e.parentNode;
      t && t.removeChild(e);
    }
    function h(t, r, n) {
      var o,
        i,
        a,
        s = {};
      for (a in r) "key" == a ? o = r[a] : "ref" == a ? i = r[a] : s[a] = r[a];
      if (arguments.length > 2 && (s.children = arguments.length > 3 ? e.call(arguments, 2) : n), "function" == typeof t && null != t.defaultProps) for (a in t.defaultProps) void 0 === s[a] && (s[a] = t.defaultProps[a]);
      return v(t, s, o, i, null);
    }
    function v(e, r, o, i, a) {
      var s = {
        type: e,
        props: r,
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
        __v: null == a ? ++n : a,
        __i: -1
      };
      return null == a && null != t.vnode && t.vnode(s), s;
    }
    function m(e) {
      return e.children;
    }
    function g(e, t) {
      this.props = e, this.context = t;
    }
    function y(e, t) {
      if (null == t) return e.__ ? y(e.__, e.__i + 1) : null;
      for (var r; t < e.__k.length; t++) if (null != (r = e.__k[t]) && null != r.__e) return r.__e;
      return "function" == typeof e.type ? y(e) : null;
    }
    function b(e) {
      var t, r;
      if (null != (e = e.__) && null != e.__c) {
        for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++) if (null != (r = e.__k[t]) && null != r.__e) {
          e.__e = e.__c.base = r.__e;
          break;
        }
        return b(e);
      }
    }
    function x(e) {
      (!e.__d && (e.__d = !0) && o.push(e) && !w.__r++ || i !== t.debounceRendering) && ((i = t.debounceRendering) || a)(w);
    }
    function w() {
      var e, t, r, n, i, a, l, c, u;
      for (o.sort(s); e = o.shift();) e.__d && (t = o.length, n = void 0, i = void 0, a = void 0, c = (l = (r = e).__v).__e, (u = r.__P) && (n = [], i = [], (a = p({}, l)).__v = l.__v + 1, P(u, a, l, r.__n, void 0 !== u.ownerSVGElement, null != l.__h ? [c] : null, n, null == c ? y(l) : c, l.__h, i), a.__.__k[a.__i] = a, I(n, a, i), a.__e != c && b(a)), o.length > t && o.sort(s));
      w.__r = 0;
    }
    function k(e, t, r, n, o, i, a, s, l, d, p) {
      var f,
        h,
        g,
        b,
        x,
        w,
        k,
        T,
        A,
        F = 0,
        M = n && n.__k || u,
        I = M.length,
        z = I,
        L = t.length;
      for (r.__k = [], f = 0; f < L; f++) null != (b = r.__k[f] = null == (b = t[f]) || "boolean" == typeof b || "function" == typeof b ? null : b.constructor == String || "number" == typeof b || "bigint" == typeof b ? v(null, b, null, null, b) : _(b) ? v(m, {
        children: b
      }, null, null, null) : b.__b > 0 ? v(b.type, b.props, b.key, b.ref ? b.ref : null, b.__v) : b) ? (b.__ = r, b.__b = r.__b + 1, b.__i = f, -1 === (T = S(b, M, k = f + F, z)) ? g = c : (g = M[T] || c, M[T] = void 0, z--), P(e, b, g, o, i, a, s, l, d, p), x = b.__e, (h = b.ref) && g.ref != h && (g.ref && E(g.ref, null, b), p.push(h, b.__c || x, b)), null == w && null != x && (w = x), (A = g === c || null === g.__v) ? -1 == T && F-- : T !== k && (T === k + 1 ? F++ : T > k ? z > L - k ? F += T - k : F-- : F = T < k && T == k - 1 ? T - k : 0), k = f + F, "function" == typeof b.type ? (T !== k || g.__k === b.__k ? l = N(b, l, e) : void 0 !== b.__d ? l = b.__d : x && (l = x.nextSibling), b.__d = void 0) : x && (l = T !== k || A ? C(e, x, l) : x.nextSibling), "function" == typeof r.type && (r.__d = l)) : (g = M[f]) && null == g.key && g.__e && (g.__e == l && (l = y(g), "function" == typeof r.type && (r.__d = l)), H(g, g, !1), M[f] = null);
      for (r.__e = w, f = I; f--;) null != M[f] && ("function" == typeof r.type && null != M[f].__e && M[f].__e == l && (r.__d = M[f].__e.nextSibling), H(M[f], M[f]));
    }
    function N(e, t, r) {
      for (var n, o = e.__k, i = 0; o && i < o.length; i++) (n = o[i]) && (n.__ = e, t = "function" == typeof n.type ? N(n, t, r) : C(r, n.__e, t));
      return t;
    }
    function C(e, t, r) {
      return t != r && e.insertBefore(t, r || null), t.nextSibling;
    }
    function S(e, t, r, n) {
      var o = e.key,
        i = e.type,
        a = r - 1,
        s = r + 1,
        l = t[r];
      if (null === l || l && o == l.key && i === l.type) return r;
      if (n > (null != l ? 1 : 0)) for (; a >= 0 || s < t.length;) {
        if (a >= 0) {
          if ((l = t[a]) && o == l.key && i === l.type) return a;
          a--;
        }
        if (s < t.length) {
          if ((l = t[s]) && o == l.key && i === l.type) return s;
          s++;
        }
      }
      return -1;
    }
    function T(e, t, r) {
      "-" === t[0] ? e.setProperty(t, null == r ? "" : r) : e[t] = null == r ? "" : "number" != typeof r || d.test(t) ? r : r + "px";
    }
    function A(e, t, r, n, o) {
      var i;
      e: if ("style" === t) {
        if ("string" == typeof r) e.style.cssText = r;else {
          if ("string" == typeof n && (e.style.cssText = n = ""), n) for (t in n) r && t in r || T(e.style, t, "");
          if (r) for (t in r) n && r[t] === n[t] || T(e.style, t, r[t]);
        }
      } else if ("o" === t[0] && "n" === t[1]) i = t !== (t = t.replace(/(PointerCapture)$|Capture$/, "$1")), t = t.toLowerCase() in e ? t.toLowerCase().slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + i] = r, r ? n ? r.u = n.u : (r.u = Date.now(), e.addEventListener(t, i ? M : F, i)) : e.removeEventListener(t, i ? M : F, i);else if ("dangerouslySetInnerHTML" !== t) {
        if (o) t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");else if ("width" !== t && "height" !== t && "href" !== t && "list" !== t && "form" !== t && "tabIndex" !== t && "download" !== t && "rowSpan" !== t && "colSpan" !== t && "role" !== t && t in e) try {
          e[t] = null == r ? "" : r;
          break e;
        } catch (e) {}
        "function" == typeof r || (null == r || !1 === r && "-" !== t[4] ? e.removeAttribute(t) : e.setAttribute(t, r));
      }
    }
    function F(e) {
      var r = this.l[e.type + !1];
      if (e.t) {
        if (e.t <= r.u) return;
      } else e.t = Date.now();
      return r(t.event ? t.event(e) : e);
    }
    function M(e) {
      return this.l[e.type + !0](t.event ? t.event(e) : e);
    }
    function P(e, r, n, o, i, a, s, l, c, u) {
      var d,
        f,
        h,
        v,
        y,
        b,
        x,
        w,
        N,
        C,
        S,
        T,
        A,
        F,
        M,
        P = r.type;
      if (void 0 !== r.constructor) return null;
      null != n.__h && (c = n.__h, l = r.__e = n.__e, r.__h = null, a = [l]), (d = t.__b) && d(r);
      e: if ("function" == typeof P) try {
        if (w = r.props, N = (d = P.contextType) && o[d.__c], C = d ? N ? N.props.value : d.__ : o, n.__c ? x = (f = r.__c = n.__c).__ = f.__E : ("prototype" in P && P.prototype.render ? r.__c = f = new P(w, C) : (r.__c = f = new g(w, C), f.constructor = P, f.render = L), N && N.sub(f), f.props = w, f.state || (f.state = {}), f.context = C, f.__n = o, h = f.__d = !0, f.__h = [], f._sb = []), null == f.__s && (f.__s = f.state), null != P.getDerivedStateFromProps && (f.__s == f.state && (f.__s = p({}, f.__s)), p(f.__s, P.getDerivedStateFromProps(w, f.__s))), v = f.props, y = f.state, f.__v = r, h) null == P.getDerivedStateFromProps && null != f.componentWillMount && f.componentWillMount(), null != f.componentDidMount && f.__h.push(f.componentDidMount);else {
          if (null == P.getDerivedStateFromProps && w !== v && null != f.componentWillReceiveProps && f.componentWillReceiveProps(w, C), !f.__e && (null != f.shouldComponentUpdate && !1 === f.shouldComponentUpdate(w, f.__s, C) || r.__v === n.__v)) {
            for (r.__v !== n.__v && (f.props = w, f.state = f.__s, f.__d = !1), r.__e = n.__e, r.__k = n.__k, r.__k.forEach(function (e) {
              e && (e.__ = r);
            }), S = 0; S < f._sb.length; S++) f.__h.push(f._sb[S]);
            f._sb = [], f.__h.length && s.push(f);
            break e;
          }
          null != f.componentWillUpdate && f.componentWillUpdate(w, f.__s, C), null != f.componentDidUpdate && f.__h.push(function () {
            f.componentDidUpdate(v, y, b);
          });
        }
        if (f.context = C, f.props = w, f.__P = e, f.__e = !1, T = t.__r, A = 0, "prototype" in P && P.prototype.render) {
          for (f.state = f.__s, f.__d = !1, T && T(r), d = f.render(f.props, f.state, f.context), F = 0; F < f._sb.length; F++) f.__h.push(f._sb[F]);
          f._sb = [];
        } else do {
          f.__d = !1, T && T(r), d = f.render(f.props, f.state, f.context), f.state = f.__s;
        } while (f.__d && ++A < 25);
        f.state = f.__s, null != f.getChildContext && (o = p(p({}, o), f.getChildContext())), h || null == f.getSnapshotBeforeUpdate || (b = f.getSnapshotBeforeUpdate(v, y)), k(e, _(M = null != d && d.type === m && null == d.key ? d.props.children : d) ? M : [M], r, n, o, i, a, s, l, c, u), f.base = r.__e, r.__h = null, f.__h.length && s.push(f), x && (f.__E = f.__ = null);
      } catch (e) {
        r.__v = null, c || null != a ? (r.__e = l, r.__h = !!c, a[a.indexOf(l)] = null) : (r.__e = n.__e, r.__k = n.__k), t.__e(e, r, n);
      } else null == a && r.__v === n.__v ? (r.__k = n.__k, r.__e = n.__e) : r.__e = z(n.__e, r, n, o, i, a, s, c, u);
      (d = t.diffed) && d(r);
    }
    function I(e, r, n) {
      r.__d = void 0;
      for (var o = 0; o < n.length; o++) E(n[o], n[++o], n[++o]);
      t.__c && t.__c(r, e), e.some(function (r) {
        try {
          e = r.__h, r.__h = [], e.some(function (e) {
            e.call(r);
          });
        } catch (e) {
          t.__e(e, r.__v);
        }
      });
    }
    function z(t, r, n, o, i, a, s, l, u) {
      var d,
        p,
        h,
        v = n.props,
        m = r.props,
        g = r.type,
        b = 0;
      if ("svg" === g && (i = !0), null != a) for (; b < a.length; b++) if ((d = a[b]) && "setAttribute" in d == !!g && (g ? d.localName === g : 3 === d.nodeType)) {
        t = d, a[b] = null;
        break;
      }
      if (null == t) {
        if (null === g) return document.createTextNode(m);
        t = i ? document.createElementNS("http://www.w3.org/2000/svg", g) : document.createElement(g, m.is && m), a = null, l = !1;
      }
      if (null === g) v === m || l && t.data === m || (t.data = m);else {
        if (a = a && e.call(t.childNodes), p = (v = n.props || c).dangerouslySetInnerHTML, h = m.dangerouslySetInnerHTML, !l) {
          if (null != a) for (v = {}, b = 0; b < t.attributes.length; b++) v[t.attributes[b].name] = t.attributes[b].value;
          (h || p) && (h && (p && h.__html == p.__html || h.__html === t.innerHTML) || (t.innerHTML = h && h.__html || ""));
        }
        if (function (e, t, r, n, o) {
          var i;
          for (i in r) "children" === i || "key" === i || i in t || A(e, i, null, r[i], n);
          for (i in t) o && "function" != typeof t[i] || "children" === i || "key" === i || "value" === i || "checked" === i || r[i] === t[i] || A(e, i, t[i], r[i], n);
        }(t, m, v, i, l), h) r.__k = [];else if (k(t, _(b = r.props.children) ? b : [b], r, n, o, i && "foreignObject" !== g, a, s, a ? a[0] : n.__k && y(n, 0), l, u), null != a) for (b = a.length; b--;) null != a[b] && f(a[b]);
        l || ("value" in m && void 0 !== (b = m.value) && (b !== t.value || "progress" === g && !b || "option" === g && b !== v.value) && A(t, "value", b, v.value, !1), "checked" in m && void 0 !== (b = m.checked) && b !== t.checked && A(t, "checked", b, v.checked, !1));
      }
      return t;
    }
    function E(e, r, n) {
      try {
        "function" == typeof e ? e(r) : e.current = r;
      } catch (e) {
        t.__e(e, n);
      }
    }
    function H(e, r, n) {
      var o, i;
      if (t.unmount && t.unmount(e), (o = e.ref) && (o.current && o.current !== e.__e || E(o, null, r)), null != (o = e.__c)) {
        if (o.componentWillUnmount) try {
          o.componentWillUnmount();
        } catch (e) {
          t.__e(e, r);
        }
        o.base = o.__P = null, e.__c = void 0;
      }
      if (o = e.__k) for (i = 0; i < o.length; i++) o[i] && H(o[i], r, n || "function" != typeof e.type);
      n || null == e.__e || f(e.__e), e.__ = e.__e = e.__d = void 0;
    }
    function L(e, t, r) {
      return this.constructor(e, r);
    }
    e = u.slice, t = {
      __e: function (e, t, r, n) {
        for (var o, i, a; t = t.__;) if ((o = t.__c) && !o.__) try {
          if ((i = o.constructor) && null != i.getDerivedStateFromError && (o.setState(i.getDerivedStateFromError(e)), a = o.__d), null != o.componentDidCatch && (o.componentDidCatch(e, n || {}), a = o.__d), a) return o.__E = o;
        } catch (t) {
          e = t;
        }
        throw e;
      }
    }, n = 0, g.prototype.setState = function (e, t) {
      var r;
      r = null != this.__s && this.__s !== this.state ? this.__s : this.__s = p({}, this.state), "function" == typeof e && (e = e(p({}, r), this.props)), e && p(r, e), null != e && this.__v && (t && this._sb.push(t), x(this));
    }, g.prototype.forceUpdate = function (e) {
      this.__v && (this.__e = !0, e && this.__h.push(e), x(this));
    }, g.prototype.render = m, o = [], a = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, s = function (e, t) {
      return e.__v.__b - t.__v.__b;
    }, w.__r = 0, l = 0;
    class W {
      static root() {
        return new W({
          id: -1,
          category: 0,
          selfTime: 0,
          aggregateTime: 0,
          ticks: 0,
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
        return this.location.id;
      }
      get callFrame() {
        return this.location.callFrame;
      }
      get src() {
        return this.location.src;
      }
      get category() {
        return this.location.category;
      }
      constructor(e, t) {
        this.location = e, this.parent = t, this.children = {}, this.aggregateTime = 0, this.selfTime = 0, this.ticks = 0, this.childrenSize = 0;
      }
      addNode(e) {
        this.selfTime += e.selfTime, this.aggregateTime += e.aggregateTime;
      }
      toJSON() {
        return {
          children: this.children,
          childrenSize: this.childrenSize,
          aggregateTime: this.aggregateTime,
          selfTime: this.selfTime,
          ticks: this.ticks,
          id: this.id,
          category: this.category,
          callFrame: this.callFrame
        };
      }
    }
    const O = (e, t, r, n = t) => {
      let o = e.children[t.locationId];
      o || (o = new W(r.locations[t.locationId], e), e.childrenSize++, e.children[t.locationId] = o), o.addNode(n), t.parent && O(o, r.nodes[t.parent], r, n);
    };
    var R,
      U,
      j,
      D,
      q = 0,
      B = [],
      X = [],
      Z = t.__b,
      V = t.__r,
      $ = t.diffed,
      G = t.__c,
      Y = t.unmount;
    function K(e, r) {
      t.__h && t.__h(U, e, q || r), q = 0;
      var n = U.__H || (U.__H = {
        __: [],
        __h: []
      });
      return e >= n.__.length && n.__.push({
        __V: X
      }), n.__[e];
    }
    function Q(e) {
      return q = 1, function (e, t) {
        var r = K(R++, 2);
        if (r.t = e, !r.__c && (r.__ = [de(void 0, t), function (e) {
          var t = r.__N ? r.__N[0] : r.__[0],
            n = r.t(t, e);
          t !== n && (r.__N = [n, r.__[1]], r.__c.setState({}));
        }], r.__c = U, !U.u)) {
          var n = function (e, t, n) {
            if (!r.__c.__H) return !0;
            var i = r.__c.__H.__.filter(function (e) {
              return e.__c;
            });
            if (i.every(function (e) {
              return !e.__N;
            })) return !o || o.call(this, e, t, n);
            var a = !1;
            return i.forEach(function (e) {
              if (e.__N) {
                var t = e.__[0];
                e.__ = e.__N, e.__N = void 0, t !== e.__[0] && (a = !0);
              }
            }), !(!a && r.__c.props === e) && (!o || o.call(this, e, t, n));
          };
          U.u = !0;
          var o = U.shouldComponentUpdate,
            i = U.componentWillUpdate;
          U.componentWillUpdate = function (e, t, r) {
            if (this.__e) {
              var a = o;
              o = void 0, n(e, t, r), o = a;
            }
            i && i.call(this, e, t, r);
          }, U.shouldComponentUpdate = n;
        }
        return r.__N || r.__;
      }(de, e);
    }
    function J(e, r) {
      var n = K(R++, 3);
      !t.__s && ue(n.__H, r) && (n.__ = e, n.i = r, U.__H.__h.push(n));
    }
    function ee(e, r) {
      var n = K(R++, 4);
      !t.__s && ue(n.__H, r) && (n.__ = e, n.i = r, U.__h.push(n));
    }
    function te(e) {
      return q = 5, re(function () {
        return {
          current: e
        };
      }, []);
    }
    function re(e, t) {
      var r = K(R++, 7);
      return ue(r.__H, t) ? (r.__V = e(), r.i = t, r.__h = e, r.__V) : r.__;
    }
    function ne(e, t) {
      return q = 8, re(function () {
        return e;
      }, t);
    }
    function oe(e) {
      var t = U.context[e.__c],
        r = K(R++, 9);
      return r.c = e, t ? (null == r.__ && (r.__ = !0, t.sub(U)), t.props.value) : e.__;
    }
    function ie() {
      for (var e; e = B.shift();) if (e.__P && e.__H) try {
        e.__H.__h.forEach(le), e.__H.__h.forEach(ce), e.__H.__h = [];
      } catch (r) {
        e.__H.__h = [], t.__e(r, e.__v);
      }
    }
    t.__b = function (e) {
      U = null, Z && Z(e);
    }, t.__r = function (e) {
      V && V(e), R = 0;
      var t = (U = e.__c).__H;
      t && (j === U ? (t.__h = [], U.__h = [], t.__.forEach(function (e) {
        e.__N && (e.__ = e.__N), e.__V = X, e.__N = e.i = void 0;
      })) : (t.__h.forEach(le), t.__h.forEach(ce), t.__h = [], R = 0)), j = U;
    }, t.diffed = function (e) {
      $ && $(e);
      var r = e.__c;
      r && r.__H && (r.__H.__h.length && (1 !== B.push(r) && D === t.requestAnimationFrame || ((D = t.requestAnimationFrame) || se)(ie)), r.__H.__.forEach(function (e) {
        e.i && (e.__H = e.i), e.__V !== X && (e.__ = e.__V), e.i = void 0, e.__V = X;
      })), j = U = null;
    }, t.__c = function (e, r) {
      r.some(function (e) {
        try {
          e.__h.forEach(le), e.__h = e.__h.filter(function (e) {
            return !e.__ || ce(e);
          });
        } catch (n) {
          r.some(function (e) {
            e.__h && (e.__h = []);
          }), r = [], t.__e(n, e.__v);
        }
      }), G && G(e, r);
    }, t.unmount = function (e) {
      Y && Y(e);
      var r,
        n = e.__c;
      n && n.__H && (n.__H.__.forEach(function (e) {
        try {
          le(e);
        } catch (e) {
          r = e;
        }
      }), n.__H = void 0, r && t.__e(r, n.__v));
    };
    var ae = "function" == typeof requestAnimationFrame;
    function se(e) {
      var t,
        r = function () {
          clearTimeout(n), ae && cancelAnimationFrame(t), setTimeout(e);
        },
        n = setTimeout(r, 100);
      ae && (t = requestAnimationFrame(r));
    }
    function le(e) {
      var t = U,
        r = e.__c;
      "function" == typeof r && (e.__c = void 0, r()), U = t;
    }
    function ce(e) {
      var t = U;
      e.__c = e.__(), U = t;
    }
    function ue(e, t) {
      return !e || e.length !== t.length || t.some(function (t, r) {
        return t !== e[r];
      });
    }
    function de(e, t) {
      return "function" == typeof t ? t(e) : t;
    }
    var _e,
      pe = r(113),
      fe = r(143);
    !function (e) {
      e[e.String = 0] = "String", e[e.Number = 1] = "Number";
    }(_e || (_e = {}));
    const he = {
      [_e.Number]: {
        ":": e => t => t === Number(e),
        "=": e => t => t === Number(e),
        ">": e => t => t > Number(e),
        "<": e => t => t < Number(e),
        "<=": e => t => t <= Number(e),
        ">=": e => t => t >= Number(e),
        "<>": e => t => t !== Number(e),
        "!=": e => t => t !== Number(e)
      },
      [_e.String]: {
        ":": e => t => t === e,
        "=": e => t => t === e,
        "!=": e => t => t !== e,
        "<>": e => t => t !== e,
        "~=": e => {
          const t = /^\/(.+)\/([a-z])*$/.exec(e),
            r = t ? new RegExp(t[1], t[2]) : new RegExp(e);
          return e => (r.lastIndex = 0, r.test(e));
        }
      }
    };
    class ve extends Error {
      constructor(e, t) {
        super(e), this.index = t;
      }
    }
    const me = new Set(Object.values(he).map(e => Object.keys(e)).reduce((e, t) => [...e, ...t], []));
    class ge {
      get eof() {
        return this.data?.length === this.length || Array.isArray(this._read);
      }
      get loaded() {
        return this.data || [];
      }
      static fromArray(e, t) {
        return this.fromTopLevelArray(e, e => ge.fromArray(t(e), t));
      }
      static fromTopLevelArray(e, t) {
        const r = new ge(e.length, () => Promise.resolve(e), t);
        return r.data = e, r;
      }
      static fromProvider(e, t, r) {
        return ge.fromProvider(e, t, r);
      }
      constructor(e, t, r) {
        this.length = e, this._getChildren = r, this.asyncLoads = [], this.children = new Map(), Array.isArray(t) || t instanceof Array ? this.data = t : this._read = t;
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
        const r = t.p.then(async () => {
          const r = await this._read(t.upTo, e, this.sortFn);
          return this.data?.length ? this.data = this.data.concat(r) : this.data = r, this.data;
        });
        return this.asyncLoads.push({
          upTo: e,
          p: r
        }), r;
      }
    }
    const ye = (e, t, r, n) => {
      let o = !1;
      t(r) && (n.selected.add(r), n.selectedAndParents.add(r), o = !0);
      const i = e.getChildren(r);
      for (const e of i.loaded) ye(i, t, e, n) && (n.selectedAndParents.add(r), o = !0);
      return o;
    };
    var be = r(604),
      xe = r.n(be),
      we = r(101),
      ke = r.n(we),
      Ne = r(863),
      Ce = r.n(Ne),
      Se = r(124),
      Te = r.n(Se),
      Ae = r(896),
      Fe = r.n(Ae),
      Me = r(917),
      Pe = r.n(Me),
      Ie = r(273),
      ze = {};
    ze.styleTagTransform = Pe(), ze.setAttributes = Te(), ze.insert = Ce().bind(null, "head"), ze.domAPI = ke(), ze.insertStyleElement = Fe(), xe()(Ie.A, ze);
    const Ee = Ie.A && Ie.A.locals ? Ie.A.locals : void 0,
      He = (...e) => e.filter(Boolean).join(" "),
      Le = ({
        value: e,
        hasError: t,
        min: r,
        type: n,
        onChange: o,
        placeholder: i = "Filter for function",
        foot: a
      }) => {
        const s = ne(e => {
          o(e.target.value);
        }, [o]);
        return h("div", {
          className: Ee.wrapper
        }, h("input", {
          className: He(t && Ee.error),
          type: n,
          min: r,
          value: e,
          placeholder: i,
          onPaste: s,
          onKeyUp: s
        }), a);
      };
    var We = r(838),
      Oe = {};
    Oe.styleTagTransform = Pe(), Oe.setAttributes = Te(), Oe.insert = Ce().bind(null, "head"), Oe.domAPI = ke(), Oe.insertStyleElement = Fe(), xe()(We.A, Oe);
    const Re = We.A && We.A.locals ? We.A.locals : void 0,
      Ue = ({
        children: e
      }) => h("div", {
        className: Re.f
      }, e);
    var je = r(646),
      De = {};
    De.styleTagTransform = Pe(), De.setAttributes = Te(), De.insert = Ce().bind(null, "head"), De.domAPI = ke(), De.insertStyleElement = Fe(), xe()(je.A, De);
    const qe = je.A && je.A.locals ? je.A.locals : void 0;
    var Be = r(94),
      Xe = {};
    Xe.styleTagTransform = Pe(), Xe.setAttributes = Te(), Xe.insert = Ce().bind(null, "head"), Xe.domAPI = ke(), Xe.insertStyleElement = Fe(), xe()(Be.A, Xe);
    const Ze = Be.A && Be.A.locals ? Be.A.locals : void 0,
      Ve = ({
        icon: e,
        label: t,
        checked: r,
        onChange: n,
        onClick: o
      }) => {
        const i = ne(() => {
          o?.(), n?.(!r);
        }, [r, o, n]);
        return h("button", {
          className: Ze.button,
          type: "button",
          role: "switch",
          alt: t,
          title: t,
          "aria-label": t,
          "aria-checked": r ? "true" : "false",
          dangerouslySetInnerHTML: {
            __html: e
          },
          onClick: i
        });
      },
      $e = function (e, t) {
        var r = {
          __c: t = "__cC" + l++,
          __: e,
          Consumer: function (e, t) {
            return e.children(t);
          },
          Provider: function (e) {
            var r, n;
            return this.getChildContext || (r = [], (n = {})[t] = this, this.getChildContext = function () {
              return n;
            }, this.shouldComponentUpdate = function (e) {
              this.props.value !== e.value && r.some(function (e) {
                e.__e = !0, x(e);
              });
            }, this.sub = function (e) {
              r.push(e);
              var t = e.componentWillUnmount;
              e.componentWillUnmount = function () {
                r.splice(r.indexOf(e), 1), t && t.call(e);
              };
            }), e.children;
          }
        };
        return r.Provider.__ = r.Consumer.contextType = r;
      }(acquireVsCodeApi()),
      Ge = (e, t) => {
        const r = oe($e),
          [n, o] = Q(r.getState()?.[e] ?? t);
        return ((t, o) => {
          const i = te(!0);
          J(() => {
            i.current ? i.current = !1 : r.setState({
              ...r.getState(),
              [e]: n
            });
          }, o);
        })(0, [n]), [n, o];
      },
      Ye = () => ({
        placeholder: e,
        data: t,
        onChange: r,
        foot: n
      }) => {
        const [o, i] = Q(!1),
          [a, s] = Q(!1),
          [l, c] = Ge("filterText", ""),
          [u, d] = Q(void 0);
        return J(() => {
          try {
            r((e => {
              const t = ((e, t, r = he) => {
                  const n = [],
                    o = [];
                  for (let i = 0; i < e.length; i++) {
                    const a = e[i];
                    switch (a.token) {
                      case 1:
                        const s = t.datasource.properties[a.text];
                        if (!s) {
                          const e = Object.keys(t.datasource.properties).join(", ");
                          throw new ve(`Unknown column @${a.text}, have: ${e}`, a.start);
                        }
                        const l = e[++i];
                        if (2 !== l?.token) throw new ve(`Missing operator for column @${a.text}`, a.start);
                        if (!r[s.type][l.text]) throw new ve(`Unknown operator for @${a.text}, have: ${Object.keys(r[s.type]).join(", ")}`, l.start);
                        const c = e[++i];
                        if (3 !== c?.token) throw new ve(`Missing operand for column @${c.text}`, a.start);
                        const u = r[s.type][l.text](c.text);
                        n.push(e => u(s.accessor(e)));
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
                      o = r[_e.String]["~="](e);
                    n.push(e => o(t.datasource.genericMatchStr(e)));
                  }
                  var a;
                  return e => {
                    for (const t of n) if (!t(e)) return !1;
                    return !0;
                  };
                })((e => {
                  const t = [];
                  let r = 0;
                  const n = (t, n) => {
                    let o = "";
                    const i = r;
                    for (; r < e.length;) {
                      const t = e[r];
                      if ("\\" !== t) {
                        if (!n(t, r)) break;
                        o += t, r++;
                      } else o += e[++r], r++;
                    }
                    return {
                      token: t,
                      text: o,
                      start: i,
                      length: r - i
                    };
                  };
                  let o = 0;
                  for ("@" === e[0] && (o = 1, r++); r < e.length;) {
                    const i = e[r];
                    switch (o) {
                      case 0:
                        const a = e.indexOf(" @", r);
                        -1 === a ? t.push(n(0, () => !0)) : (t.push(n(0, (e, t) => t <= a)), r++, o = 1);
                        break;
                      case 1:
                        t.push(n(1, e => e >= "A" && e <= "z")), o = 2;
                        break;
                      case 2:
                        t.push(n(2, e => me.has(e))), o = 3;
                        break;
                      case 3:
                        const s = '"' !== i && "'" !== i;
                        s || r++, t.push(n(3, e => s ? " " !== e : e !== i)), o = 0, s || r++;
                        break;
                      default:
                        throw new Error(`Illegal state ${o}`);
                    }
                  }
                  return t;
                })(e.input), e),
                r = {
                  selected: new Set(),
                  selectedAndParents: new Set(),
                  all: !e.input.trim()
                };
              for (const n of e.datasource.data.loaded) ye(e.datasource.data, t, n, r);
              return r;
            })({
              input: l,
              regex: o,
              caseSensitive: a,
              datasource: t
            })), d(void 0);
          } catch (e) {
            d(e.message);
          }
        }, [o, a, l, t]), h(Ue, null, h(Le, {
          value: l,
          placeholder: e,
          onChange: c,
          hasError: !!u,
          foot: h(m, null, h(Ve, {
            icon: pe,
            label: "Match Case",
            checked: a,
            onChange: s
          }), h(Ve, {
            icon: fe,
            label: "Use Regular Expression",
            checked: o,
            onChange: i
          }))
        }), u && h("div", {
          className: qe.error
        }, u), n);
      };
    var Ke = r(71),
      Qe = {};
    Qe.styleTagTransform = Pe(), Qe.setAttributes = Te(), Qe.insert = Ce().bind(null, "head"), Qe.domAPI = ke(), Qe.insertStyleElement = Fe(), xe()(Ke.A, Qe);
    const Je = Ke.A && Ke.A.locals ? Ke.A.locals : void 0;
    var et = r(13),
      tt = {};
    tt.styleTagTransform = Pe(), tt.setAttributes = Te(), tt.insert = Ce().bind(null, "head"), tt.domAPI = ke(), tt.insertStyleElement = Fe(), xe()(et.A, tt);
    const rt = et.A && et.A.locals ? et.A.locals : void 0;
    var nt = r(423);
    var ot = r(84);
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
      st = new Intl.NumberFormat(void 0, {
        maximumFractionDigits: 2,
        minimumFractionDigits: 2
      });
    Symbol("unset");
    var lt = r(925),
      ct = {};
    ct.styleTagTransform = Pe(), ct.setAttributes = Te(), ct.insert = Ce().bind(null, "head"), ct.domAPI = ke(), ct.insertStyleElement = Fe(), xe()(lt.A, ct);
    const ut = lt.A && lt.A.locals ? lt.A.locals : void 0,
      dt = ({
        row: e,
        renderRow: t,
        style: r
      }) => h("div", {
        style: r
      }, re(() => t(e), [e])),
      _t = (e, t) => `position:absolute;left:0;right:0;height:${t}px;top:${e * t}px`,
      pt = (e, t, r) => {
        r(r => {
          if (r.get(e) === t) {
            const t = new Map(r);
            return t.delete(e), t;
          }
          return r;
        });
      },
      ft = ({
        depth: e,
        position: t,
        node: r,
        dataProvider: n,
        promise: o,
        onLoadMore: i
      }) => {
        const [a, s] = Q(!!o);
        return n.eof ? null : (J(() => {
          o ? o.finally(() => s(!1)) : s(!1);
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
          onClick: () => i(r, n)
        }, "Load more rows")))));
      };
    var ht = r(974);