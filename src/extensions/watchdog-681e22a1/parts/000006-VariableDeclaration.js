var et = g(q => {
    "use strict";

    var bd = q && q.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      wd = q && q.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Sd = q && q.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && bd(e, t, n);
        return wd(e, t), e;
      };
    Object.defineProperty(q, "__esModule", {
      value: !0
    });
    q.getSymbolDescription = q.circularDependencyToException = q.listMetadataForTarget = q.listRegisteredBindingsForServiceIdentifier = q.getServiceIdentifierAsString = q.getFunctionName = void 0;
    var Td = Sd(Y());
    function es(t) {
      if (typeof t == "function") {
        var e = t;
        return e.name;
      } else {
        if (typeof t == "symbol") return t.toString();
        var e = t;
        return e;
      }
    }
    q.getServiceIdentifierAsString = es;
    function Ed(t, e, n) {
      var r = "",
        i = n(t, e);
      return i.length !== 0 && (r = `
Registered bindings:`, i.forEach(function (o) {
        var s = "Object";
        o.implementationType !== null && (s = rs(o.implementationType)), r = r + `
 ` + s, o.constraint.metaData && (r = r + " - " + o.constraint.metaData);
      })), r;
    }
    q.listRegisteredBindingsForServiceIdentifier = Ed;
    function ts(t, e) {
      return t.parentRequest === null ? !1 : t.parentRequest.serviceIdentifier === e ? !0 : ts(t.parentRequest, e);
    }
    function xd(t) {
      function e(r, i) {
        i === void 0 && (i = []);
        var o = es(r.serviceIdentifier);
        return i.push(o), r.parentRequest !== null ? e(r.parentRequest, i) : i;
      }
      var n = e(t);
      return n.reverse().join(" --> ");
    }
    function ns(t) {
      t.childRequests.forEach(function (e) {
        if (ts(e, e.serviceIdentifier)) {
          var n = xd(e);
          throw new Error(Td.CIRCULAR_DEPENDENCY + " " + n);
        } else ns(e);
      });
    }
    q.circularDependencyToException = ns;
    function Ad(t, e) {
      if (e.isTagged() || e.isNamed()) {
        var n = "",
          r = e.getNamedTag(),
          i = e.getCustomTags();
        return r !== null && (n += r.toString() + `
`), i !== null && i.forEach(function (o) {
          n += o.toString() + `
`;
        }), " " + t + `
 ` + t + " - " + n;
      } else return " " + t;
    }
    q.listMetadataForTarget = Ad;
    function rs(t) {
      if (t.name) return t.name;
      var e = t.toString(),
        n = e.match(/^function\s*([^\s(]+)/);
      return n ? n[1] : "Anonymous function: " + e;
    }
    q.getFunctionName = rs;
    function Cd(t) {
      return t.toString().slice(7, -1);
    }
    q.getSymbolDescription = Cd;
  });
  var is = g(En => {
    "use strict";

    Object.defineProperty(En, "__esModule", {
      value: !0
    });
    En.Context = void 0;
    var Id = ze(),
      Od = function () {
        function t(e) {
          this.id = (0, Id.id)(), this.container = e;
        }
        return t.prototype.addPlan = function (e) {
          this.plan = e;
        }, t.prototype.setCurrentRequest = function (e) {
          this.currentRequest = e;
        }, t;
      }();
    En.Context = Od;
  });
  var ye = g(Te => {
    "use strict";

    var Nd = Te && Te.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      Pd = Te && Te.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Rd = Te && Te.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && Nd(e, t, n);
        return Pd(e, t), e;
      };
    Object.defineProperty(Te, "__esModule", {
      value: !0
    });
    Te.Metadata = void 0;
    var Md = Rd(U()),
      Dd = function () {
        function t(e, n) {
          this.key = e, this.value = n;
        }
        return t.prototype.toString = function () {
          return this.key === Md.NAMED_TAG ? "named: " + String(this.value).toString() + " " : "tagged: { key:" + this.key.toString() + ", value: " + String(this.value) + " }";
        }, t;
      }();
    Te.Metadata = Dd;
  });
  var os = g(xn => {
    "use strict";

    Object.defineProperty(xn, "__esModule", {
      value: !0
    });
    xn.Plan = void 0;
    var kd = function () {
      function t(e, n) {
        this.parentContext = e, this.rootRequest = n;
      }
      return t;
    }();
    xn.Plan = kd;
  });
  var Cn = g(An => {
    "use strict";

    Object.defineProperty(An, "__esModule", {
      value: !0
    });
    An.LazyServiceIdentifier = void 0;
    var Bd = function () {
      function t(e) {
        this._cb = e;
      }
      return t.prototype.unwrap = function () {
        return this._cb();
      }, t;
    }();
    An.LazyServiceIdentifier = Bd;
  });
  var ss = g(In => {
    "use strict";

    Object.defineProperty(In, "__esModule", {
      value: !0
    });
    In.QueryableString = void 0;
    var Ld = function () {
      function t(e) {
        this.str = e;
      }
      return t.prototype.startsWith = function (e) {
        return this.str.indexOf(e) === 0;
      }, t.prototype.endsWith = function (e) {
        var n = "",
          r = e.split("").reverse().join("");
        return n = this.str.split("").reverse().join(""), this.startsWith.call({
          str: n
        }, r);
      }, t.prototype.contains = function (e) {
        return this.str.indexOf(e) !== -1;
      }, t.prototype.equals = function (e) {
        return this.str === e;
      }, t.prototype.value = function () {
        return this.str;
      }, t;
    }();
    In.QueryableString = Ld;
  });
  var Qr = g(Ee => {
    "use strict";

    var jd = Ee && Ee.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      Fd = Ee && Ee.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Ud = Ee && Ee.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && jd(e, t, n);
        return Fd(e, t), e;
      };
    Object.defineProperty(Ee, "__esModule", {
      value: !0
    });
    Ee.Target = void 0;
    var Ge = Ud(U()),
      qd = ze(),
      Gd = et(),
      as = ye(),
      Wd = ss(),
      Vd = function () {
        function t(e, n, r, i) {
          this.id = (0, qd.id)(), this.type = e, this.serviceIdentifier = r;
          var o = typeof n == "symbol" ? (0, Gd.getSymbolDescription)(n) : n;
          this.name = new Wd.QueryableString(o || ""), this.identifier = n, this.metadata = new Array();
          var s = null;
          typeof i == "string" ? s = new as.Metadata(Ge.NAMED_TAG, i) : i instanceof as.Metadata && (s = i), s !== null && this.metadata.push(s);
        }
        return t.prototype.hasTag = function (e) {
          for (var n = 0, r = this.metadata; n < r.length; n++) {
            var i = r[n];
            if (i.key === e) return !0;
          }
          return !1;
        }, t.prototype.isArray = function () {
          return this.hasTag(Ge.MULTI_INJECT_TAG);
        }, t.prototype.matchesArray = function (e) {
          return this.matchesTag(Ge.MULTI_INJECT_TAG)(e);
        }, t.prototype.isNamed = function () {
          return this.hasTag(Ge.NAMED_TAG);
        }, t.prototype.isTagged = function () {
          return this.metadata.some(function (e) {
            return Ge.NON_CUSTOM_TAG_KEYS.every(function (n) {
              return e.key !== n;
            });
          });
        }, t.prototype.isOptional = function () {
          return this.matchesTag(Ge.OPTIONAL_TAG)(!0);
        }, t.prototype.getNamedTag = function () {
          return this.isNamed() ? this.metadata.filter(function (e) {
            return e.key === Ge.NAMED_TAG;
          })[0] : null;
        }, t.prototype.getCustomTags = function () {
          return this.isTagged() ? this.metadata.filter(function (e) {
            return Ge.NON_CUSTOM_TAG_KEYS.every(function (n) {
              return e.key !== n;
            });
          }) : null;
        }, t.prototype.matchesNamedTag = function (e) {
          return this.matchesTag(Ge.NAMED_TAG)(e);
        }, t.prototype.matchesTag = function (e) {
          var n = this;
          return function (r) {
            for (var i = 0, o = n.metadata; i < o.length; i++) {
              var s = o[i];
              if (s.key === e && s.value === r) return !0;
            }
            return !1;
          };
        }, t;
      }();
    Ee.Target = Vd;
  });
  var gs = g(z => {
    "use strict";

    var $d = z && z.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      Hd = z && z.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      us = z && z.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && $d(e, t, n);
        return Hd(e, t), e;
      },
      On = z && z.__spreadArray || function (t, e, n) {
        if (n || arguments.length === 2) for (var r = 0, i = e.length, o; r < i; r++) (o || !(r in e)) && (o || (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
        return t.concat(o || Array.prototype.slice.call(e));
      };
    Object.defineProperty(z, "__esModule", {
      value: !0
    });
    z.getFunctionName = z.getBaseClassDependencyCount = z.getDependencies = void 0;
    var Kd = Cn(),
      Zr = us(Y()),
      cs = ce(),
      Ut = us(U()),
      ei = et();
    Object.defineProperty(z, "getFunctionName", {
      enumerable: !0,
      get: function () {
        return ei.getFunctionName;
      }
    });
    var ls = Qr();
    function Yd(t, e) {
      var n = (0, ei.getFunctionName)(e);
      return fs(t, n, e, !1);
    }
    z.getDependencies = Yd;
    function fs(t, e, n, r) {
      var i = t.getConstructorMetadata(n),
        o = i.compilerGeneratedMetadata;
      if (o === void 0) {
        var s = Zr.MISSING_INJECTABLE_ANNOTATION + " " + e + ".";
        throw new Error(s);
      }
      var u = i.userGeneratedMetadata,
        c = Object.keys(u),
        a = n.length === 0 && c.length > 0,
        l = c.length > n.length,
        p = a || l ? c.length : n.length,
        m = Jd(r, e, o, u, p),
        b = ds(t, n, e),
        T = On(On([], m, !0), b, !0);
      return T;
    }
    function zd(t, e, n, r, i) {
      var o = i[t.toString()] || [],
        s = hs(o),
        u = s.unmanaged !== !0,
        c = r[t],
        a = s.inject || s.multiInject;
      if (c = a || c, c instanceof Kd.LazyServiceIdentifier && (c = c.unwrap()), u) {
        var l = c === Object,
          p = c === Function,
          m = c === void 0,
          b = l || p || m;
        if (!e && b) {
          var T = Zr.MISSING_INJECT_ANNOTATION + " argument " + t + " in class " + n + ".";
          throw new Error(T);
        }
        var w = new ls.Target(cs.TargetTypeEnum.ConstructorArgument, s.targetName, c);
        return w.metadata = o, w;
      }
      return null;
    }
    function Jd(t, e, n, r, i) {
      for (var o = [], s = 0; s < i; s++) {
        var u = s,
          c = zd(u, t, e, n, r);
        c !== null && o.push(c);
      }
      return o;
    }
    function Xd(t, e, n, r) {
      var i = t || e;
      if (i === void 0) {
        var o = Zr.MISSING_INJECTABLE_ANNOTATION + " for property " + String(n) + " in class " + r + ".";
        throw new Error(o);
      }
      return i;
    }
    function ds(t, e, n) {
      for (var r = t.getPropertiesMetadata(e), i = [], o = Object.getOwnPropertySymbols(r), s = Object.keys(r), u = s.concat(o), c = 0, a = u; c < a.length; c++) {
        var l = a[c],
          p = r[l],
          m = hs(p),
          b = m.targetName || l,
          T = Xd(m.inject, m.multiInject, l, n),
          w = new ls.Target(cs.TargetTypeEnum.ClassProperty, b, T);
        w.metadata = p, i.push(w);
      }
      var R = Object.getPrototypeOf(e.prototype).constructor;
      if (R !== Object) {
        var K = ds(t, R, n);
        i = On(On([], i, !0), K, !0);
      }
      return i;
    }
    function ps(t, e) {
      var n = Object.getPrototypeOf(e.prototype).constructor;
      if (n !== Object) {
        var r = (0, ei.getFunctionName)(n),
          i = fs(t, r, n, !0),
          o = i.map(function (c) {
            return c.metadata.filter(function (a) {
              return a.key === Ut.UNMANAGED_TAG;
            });
          }),
          s = [].concat.apply([], o).length,
          u = i.length - s;
        return u > 0 ? u : ps(t, n);
      } else return 0;
    }
    z.getBaseClassDependencyCount = ps;
    function hs(t) {
      var e = {};
      return t.forEach(function (n) {
        e[n.key.toString()] = n.value;
      }), {
        inject: e[Ut.INJECT_TAG],
        multiInject: e[Ut.MULTI_INJECT_TAG],
        targetName: e[Ut.NAME_TAG],
        unmanaged: e[Ut.UNMANAGED_TAG]
      };
    }
  });
  var ms = g(Nn => {
    "use strict";

    Object.defineProperty(Nn, "__esModule", {
      value: !0
    });
    Nn.Request = void 0;
    var Qd = ze(),
      Zd = function () {
        function t(e, n, r, i, o) {
          this.id = (0, Qd.id)(), this.serviceIdentifier = e, this.parentContext = n, this.parentRequest = r, this.target = o, this.childRequests = [], this.bindings = Array.isArray(i) ? i : [i], this.requestScope = r === null ? new Map() : null;
        }
        return t.prototype.addChildRequest = function (e, n, r) {
          var i = new t(e, this.parentContext, this, n, r);
          return this.childRequests.push(i), i;
        }, t;
      }();
    Nn.Request = Zd;
  });
  var oi = g(ie => {
    "use strict";

    var ep = ie && ie.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      tp = ie && ie.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      vs = ie && ie.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && ep(e, t, n);
        return tp(e, t), e;
      };
    Object.defineProperty(ie, "__esModule", {
      value: !0
    });
    ie.getBindingDictionary = ie.createMockRequest = ie.plan = void 0;
    var Pn = Qo(),
      ni = vs(Y()),
      bs = ce(),
      ys = vs(U()),
      np = Xr(),
      mt = et(),
      ws = is(),
      ri = ye(),
      rp = os(),
      ti = gs(),
      ii = ms(),
      Ss = Qr();
    function Ts(t) {
      return t._bindingDictionary;
    }
    ie.getBindingDictionary = Ts;
    function ip(t, e, n, r, i, o) {
      var s = t ? ys.MULTI_INJECT_TAG : ys.INJECT_TAG,
        u = new ri.Metadata(s, n),
        c = new Ss.Target(e, r, n, u);
      if (i !== void 0) {
        var a = new ri.Metadata(i, o);
        c.metadata.push(a);
      }
      return c;
    }
    function _s(t, e, n, r, i) {
      var o = qt(n.container, i.serviceIdentifier),
        s = [];
      return o.length === Pn.BindingCount.NoBindingsAvailable && n.container.options.autoBindInjectable && typeof i.serviceIdentifier == "function" && t.getConstructorMetadata(i.serviceIdentifier).compilerGeneratedMetadata && (n.container.bind(i.serviceIdentifier).toSelf(), o = qt(n.container, i.serviceIdentifier)), e ? s = o : s = o.filter(function (u) {
        var c = new ii.Request(u.serviceIdentifier, n, r, u, i);
        return u.constraint(c);
      }), op(i.serviceIdentifier, s, i, n.container), s;
    }
    function op(t, e, n, r) {
      switch (e.length) {
        case Pn.BindingCount.NoBindingsAvailable:
          if (n.isOptional()) return e;
          var i = (0, mt.getServiceIdentifierAsString)(t),
            o = ni.NOT_REGISTERED;
          throw o += (0, mt.listMetadataForTarget)(i, n), o += (0, mt.listRegisteredBindingsForServiceIdentifier)(r, i, qt), new Error(o);
        case Pn.BindingCount.OnlyOneBindingAvailable:
          return e;
        case Pn.BindingCount.MultipleBindingsAvailable:
        default:
          if (n.isArray()) return e;
          var i = (0, mt.getServiceIdentifierAsString)(t),
            o = ni.AMBIGUOUS_MATCH + " " + i;
          throw o += (0, mt.listRegisteredBindingsForServiceIdentifier)(r, i, qt), new Error(o);
      }
    }
    function Es(t, e, n, r, i, o) {
      var s, u;
      if (i === null) {
        s = _s(t, e, r, null, o), u = new ii.Request(n, r, null, s, o);
        var c = new rp.Plan(r, u);
        r.addPlan(c);
      } else s = _s(t, e, r, i, o), u = i.addChildRequest(o.serviceIdentifier, s, o);
      s.forEach(function (a) {
        var l = null;
        if (o.isArray()) l = u.addChildRequest(a.serviceIdentifier, a, o);else {
          if (a.cache) return;
          l = u;
        }
        if (a.type === bs.BindingTypeEnum.Instance && a.implementationType !== null) {
          var p = (0, ti.getDependencies)(t, a.implementationType);
          if (!r.container.options.skipBaseClassChecks) {
            var m = (0, ti.getBaseClassDependencyCount)(t, a.implementationType);
            if (p.length < m) {
              var b = ni.ARGUMENTS_LENGTH_MISMATCH((0, ti.getFunctionName)(a.implementationType));
              throw new Error(b);
            }
          }
          p.forEach(function (T) {
            Es(t, !1, T.serviceIdentifier, r, l, T);
          });
        }
      });
    }
    function qt(t, e) {
      var n = [],
        r = Ts(t);
      return r.hasKey(e) ? n = r.get(e) : t.parent !== null && (n = qt(t.parent, e)), n;
    }
    function sp(t, e, n, r, i, o, s, u) {
      u === void 0 && (u = !1);
      var c = new ws.Context(e),
        a = ip(n, r, i, "", o, s);
      try {
        return Es(t, u, i, c, null, a), c;
      } catch (l) {
        throw (0, np.isStackOverflowExeption)(l) && (0, mt.circularDependencyToException)(c.plan.rootRequest), l;
      }
    }
    ie.plan = sp;
    function ap(t, e, n, r) {
      var i = new Ss.Target(bs.TargetTypeEnum.Variable, "", e, new ri.Metadata(n, r)),
        o = new ws.Context(t),
        s = new ii.Request(e, o, null, [], i);
      return s;
    }
    ie.createMockRequest = ap;
  });
  var Gt = g(yt => {
    "use strict";

    Object.defineProperty(yt, "__esModule", {
      value: !0
    });
    yt.isPromiseOrContainsPromise = yt.isPromise = void 0;
    function si(t) {
      var e = typeof t == "object" && t !== null || typeof t == "function";
      return e && typeof t.then == "function";
    }
    yt.isPromise = si;
    function up(t) {
      return si(t) ? !0 : Array.isArray(t) && t.some(si);
    }
    yt.isPromiseOrContainsPromise = up;
  });
  var xs = g(xe => {
    "use strict";

    var cp = xe && xe.__awaiter || function (t, e, n, r) {
        function i(o) {
          return o instanceof n ? o : new n(function (s) {
            s(o);
          });
        }
        return new (n || (n = Promise))(function (o, s) {
          function u(l) {
            try {
              a(r.next(l));
            } catch (p) {
              s(p);
            }
          }
          function c(l) {
            try {
              a(r.throw(l));
            } catch (p) {
              s(p);
            }
          }
          function a(l) {
            l.done ? o(l.value) : i(l.value).then(u, c);
          }
          a((r = r.apply(t, e || [])).next());
        });
      },
      lp = xe && xe.__generator || function (t, e) {
        var n = {
            label: 0,
            sent: function () {
              if (o[0] & 1) throw o[1];
              return o[1];
            },
            trys: [],
            ops: []
          },
          r,
          i,
          o,
          s;
        return s = {
          next: u(0),
          throw: u(1),
          return: u(2)
        }, typeof Symbol == "function" && (s[Symbol.iterator] = function () {
          return this;
        }), s;
        function u(a) {
          return function (l) {
            return c([a, l]);
          };
        }
        function c(a) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; n;) try {
            if (r = 1, i && (o = a[0] & 2 ? i.return : a[0] ? i.throw || ((o = i.return) && o.call(i), 0) : i.next) && !(o = o.call(i, a[1])).done) return o;
            switch (i = 0, o && (a = [a[0] & 2, o.value]), a[0]) {
              case 0:
              case 1:
                o = a;
                break;
              case 4:
                return n.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                n.label++, i = a[1], a = [0];
                continue;
              case 7:
                a = n.ops.pop(), n.trys.pop();
                continue;
              default:
                if (o = n.trys, !(o = o.length > 0 && o[o.length - 1]) && (a[0] === 6 || a[0] === 2)) {
                  n = 0;
                  continue;
                }
                if (a[0] === 3 && (!o || a[1] > o[0] && a[1] < o[3])) {
                  n.label = a[1];
                  break;
                }
                if (a[0] === 6 && n.label < o[1]) {
                  n.label = o[1], o = a;
                  break;
                }
                if (o && n.label < o[2]) {
                  n.label = o[2], n.ops.push(a);
                  break;
                }
                o[2] && n.ops.pop(), n.trys.pop();
                continue;
            }
            a = e.call(t, n);
          } catch (l) {
            a = [6, l], i = 0;
          } finally {
            r = o = 0;
          }
          if (a[0] & 5) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          };
        }
      };
    Object.defineProperty(xe, "__esModule", {
      value: !0
    });
    xe.saveToScope = xe.tryGetFromScope = void 0;
    var Rn = ce(),
      fp = Gt(),
      dp = function (t, e) {
        return e.scope === Rn.BindingScopeEnum.Singleton && e.activated ? e.cache : e.scope === Rn.BindingScopeEnum.Request && t.has(e.id) ? t.get(e.id) : null;
      };
    xe.tryGetFromScope = dp;
    var pp = function (t, e, n) {
      e.scope === Rn.BindingScopeEnum.Singleton && gp(e, n), e.scope === Rn.BindingScopeEnum.Request && hp(t, e, n);
    };
    xe.saveToScope = pp;
    var hp = function (t, e, n) {
        t.has(e.id) || t.set(e.id, n);
      },
      gp = function (t, e) {
        t.cache = e, t.activated = !0, (0, fp.isPromise)(e) && mp(t, e);
      },
      mp = function (t, e) {
        return cp(void 0, void 0, void 0, function () {
          var n, r;
          return lp(this, function (i) {
            switch (i.label) {
              case 0:
                return i.trys.push([0, 2,, 3]), [4, e];
              case 1:
                return n = i.sent(), t.cache = n, [3, 3];
              case 2:
                throw r = i.sent(), t.cache = null, t.activated = !1, r;
              case 3:
                return [2];
            }
          });
        });
      };
  });
  var As = g(Wt => {
    "use strict";

    Object.defineProperty(Wt, "__esModule", {
      value: !0
    });
    Wt.FactoryType = void 0;
    var yp;
    (function (t) {
      t.DynamicValue = "toDynamicValue", t.Factory = "toFactory", t.Provider = "toProvider";
    })(yp = Wt.FactoryType || (Wt.FactoryType = {}));
  });
  var ui = g(oe => {
    "use strict";

    var _p = oe && oe.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      vp = oe && oe.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      bp = oe && oe.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && _p(e, t, n);
        return vp(e, t), e;
      };
    Object.defineProperty(oe, "__esModule", {
      value: !0
    });
    oe.getFactoryDetails = oe.ensureFullyBound = oe.multiBindToService = void 0;
    var wp = et(),
      Sp = bp(Y()),
      Ae = ce(),
      ai = As(),
      Tp = function (t) {
        return function (e) {
          return function () {
            for (var n = [], r = 0; r < arguments.length; r++) n[r] = arguments[r];
            return n.forEach(function (i) {
              return t.bind(i).toService(e);
            });
          };
        };
      };
    oe.multiBindToService = Tp;
    var Ep = function (t) {
      var e = null;
      switch (t.type) {
        case Ae.BindingTypeEnum.ConstantValue:
        case Ae.BindingTypeEnum.Function:
          e = t.cache;
          break;
        case Ae.BindingTypeEnum.Constructor:
        case Ae.BindingTypeEnum.Instance:
          e = t.implementationType;
          break;
        case Ae.BindingTypeEnum.DynamicValue:
          e = t.dynamicValue;
          break;
        case Ae.BindingTypeEnum.Provider:
          e = t.provider;
          break;
        case Ae.BindingTypeEnum.Factory:
          e = t.factory;
          break;
      }
      if (e === null) {
        var n = (0, wp.getServiceIdentifierAsString)(t.serviceIdentifier);
        throw new Error(Sp.INVALID_BINDING_TYPE + " " + n);
      }
    };
    oe.ensureFullyBound = Ep;
    var xp = function (t) {
      switch (t.type) {
        case Ae.BindingTypeEnum.Factory:
          return {
            factory: t.factory,
            factoryType: ai.FactoryType.Factory
          };
        case Ae.BindingTypeEnum.Provider:
          return {
            factory: t.provider,
            factoryType: ai.FactoryType.Provider
          };
        case Ae.BindingTypeEnum.DynamicValue:
          return {
            factory: t.dynamicValue,
            factoryType: ai.FactoryType.DynamicValue
          };
        default:
          throw new Error("Unexpected factory type " + t.type);
      }
    };
    oe.getFactoryDetails = xp;
  });
  var Rs = g(V => {
    "use strict";

    var _t = V && V.__assign || function () {
        return _t = Object.assign || function (t) {
          for (var e, n = 1, r = arguments.length; n < r; n++) {
            e = arguments[n];
            for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
          }
          return t;
        }, _t.apply(this, arguments);
      },
      Ap = V && V.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      Cp = V && V.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Ip = V && V.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && Ap(e, t, n);
        return Cp(e, t), e;
      },
      Os = V && V.__awaiter || function (t, e, n, r) {
        function i(o) {
          return o instanceof n ? o : new n(function (s) {
            s(o);
          });
        }
        return new (n || (n = Promise))(function (o, s) {
          function u(l) {
            try {
              a(r.next(l));
            } catch (p) {
              s(p);
            }
          }
          function c(l) {
            try {
              a(r.throw(l));
            } catch (p) {
              s(p);
            }
          }
          function a(l) {
            l.done ? o(l.value) : i(l.value).then(u, c);
          }
          a((r = r.apply(t, e || [])).next());
        });
      },
      Ns = V && V.__generator || function (t, e) {
        var n = {
            label: 0,
            sent: function () {
              if (o[0] & 1) throw o[1];
              return o[1];
            },
            trys: [],
            ops: []
          },
          r,
          i,
          o,
          s;
        return s = {
          next: u(0),
          throw: u(1),
          return: u(2)
        }, typeof Symbol == "function" && (s[Symbol.iterator] = function () {
          return this;
        }), s;
        function u(a) {
          return function (l) {
            return c([a, l]);
          };
        }
        function c(a) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; n;) try {
            if (r = 1, i && (o = a[0] & 2 ? i.return : a[0] ? i.throw || ((o = i.return) && o.call(i), 0) : i.next) && !(o = o.call(i, a[1])).done) return o;
            switch (i = 0, o && (a = [a[0] & 2, o.value]), a[0]) {
              case 0:
              case 1:
                o = a;
                break;
              case 4:
                return n.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                n.label++, i = a[1], a = [0];
                continue;
              case 7:
                a = n.ops.pop(), n.trys.pop();
                continue;
              default:
                if (o = n.trys, !(o = o.length > 0 && o[o.length - 1]) && (a[0] === 6 || a[0] === 2)) {
                  n = 0;
                  continue;
                }
                if (a[0] === 3 && (!o || a[1] > o[0] && a[1] < o[3])) {
                  n.label = a[1];
                  break;
                }
                if (a[0] === 6 && n.label < o[1]) {
                  n.label = o[1], o = a;
                  break;
                }
                if (o && n.label < o[2]) {
                  n.label = o[2], n.ops.push(a);
                  break;
                }
                o[2] && n.ops.pop(), n.trys.pop();
                continue;
            }
            a = e.call(t, n);
          } catch (l) {
            a = [6, l], i = 0;
          } finally {
            r = o = 0;
          }
          if (a[0] & 5) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          };
        }
      },
      Op = V && V.__spreadArray || function (t, e, n) {
        if (n || arguments.length === 2) for (var r = 0, i = e.length, o; r < i; r++) (o || !(r in e)) && (o || (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
        return t.concat(o || Array.prototype.slice.call(e));
      };
    Object.defineProperty(V, "__esModule", {
      value: !0
    });
    V.resolveInstance = void 0;
    var ci = Y(),
      fi = ce(),
      li = Ip(U()),
      di = Gt();
    function Np(t, e) {
      return t.reduce(function (n, r) {
        var i = e(r),
          o = r.target.type;
        return o === fi.TargetTypeEnum.ConstructorArgument ? n.constructorInjections.push(i) : (n.propertyRequests.push(r), n.propertyInjections.push(i)), n.isAsync || (n.isAsync = (0, di.isPromiseOrContainsPromise)(i)), n;
      }, {
        constructorInjections: [],
        propertyInjections: [],
        propertyRequests: [],
        isAsync: !1
      });
    }
    function Pp(t, e, n) {
      var r;
      if (e.length > 0) {
        var i = Np(e, n),
          o = _t(_t({}, i), {
            constr: t
          });
        i.isAsync ? r = Rp(o) : r = Ps(o);
      } else r = new t();
      return r;
    }
    function Ps(t) {
      var e,
        n = new ((e = t.constr).bind.apply(e, Op([void 0], t.constructorInjections, !1)))();
      return t.propertyRequests.forEach(function (r, i) {
        var o = r.target.identifier,
          s = t.propertyInjections[i];
        (!r.target.isOptional() || s !== void 0) && (n[o] = s);
      }), n;
    }
    function Rp(t) {
      return Os(this, void 0, void 0, function () {
        var e, n;
        return Ns(this, function (r) {
          switch (r.label) {
            case 0:
              return [4, Cs(t.constructorInjections)];
            case 1:
              return e = r.sent(), [4, Cs(t.propertyInjections)];
            case 2:
              return n = r.sent(), [2, Ps(_t(_t({}, t), {
                constructorInjections: e,
                propertyInjections: n
              }))];
          }
        });
      });
    }
    function Cs(t) {
      return Os(this, void 0, void 0, function () {
        var e, n, r, i;
        return Ns(this, function (o) {
          for (e = [], n = 0, r = t; n < r.length; n++) i = r[n], Array.isArray(i) ? e.push(Promise.all(i)) : e.push(i);
          return [2, Promise.all(e)];
        });
      });
    }
    function Is(t, e) {
      var n = Mp(t, e);
      return (0, di.isPromise)(n) ? n.then(function () {
        return e;
      }) : e;
    }
    function Mp(t, e) {
      var n, r;
      if (Reflect.hasMetadata(li.POST_CONSTRUCT, t)) {
        var i = Reflect.getMetadata(li.POST_CONSTRUCT, t);
        try {
          return (r = (n = e)[i.value]) === null || r === void 0 ? void 0 : r.call(n);
        } catch (o) {
          if (o instanceof Error) throw new Error((0, ci.POST_CONSTRUCT_ERROR)(t.name, o.message));
        }
      }
    }
    function Dp(t, e) {
      t.scope !== fi.BindingScopeEnum.Singleton && kp(t, e);
    }
    function kp(t, e) {
      var n = "Class cannot be instantiated in " + (t.scope === fi.BindingScopeEnum.Request ? "request" : "transient") + " scope.";
      if (typeof t.onDeactivation == "function") throw new Error((0, ci.ON_DEACTIVATION_ERROR)(e.name, n));
      if (Reflect.hasMetadata(li.PRE_DESTROY, e)) throw new Error((0, ci.PRE_DESTROY_ERROR)(e.name, n));
    }
    function Bp(t, e, n, r) {
      Dp(t, e);
      var i = Pp(e, n, r);
      return (0, di.isPromise)(i) ? i.then(function (o) {
        return Is(e, o);
      }) : Is(e, i);
    }
    V.resolveInstance = Bp;
  });