var pw = y(sn => {
  "use strict";

  var Q8 = sn && sn.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    Z8 = sn && sn.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    e4 = sn && sn.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && Q8(e, r, t);
      return Z8(e, r), e;
    };
  Object.defineProperty(sn, "__esModule", {
    value: !0
  });
  sn.tryAndThrowErrorIfStackOverflow = sn.isStackOverflowExeption = void 0;
  var t4 = e4(tr());
  function Xx(r) {
    return r instanceof RangeError || r.message === t4.STACK_OVERFLOW;
  }
  sn.isStackOverflowExeption = Xx;
  var r4 = function (r, e) {
    try {
      return r();
    } catch (t) {
      throw Xx(t) && (t = e()), t;
    }
  };
  sn.tryAndThrowErrorIfStackOverflow = r4;
});
var ia = y(yt => {
  "use strict";

  var n4 = yt && yt.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    i4 = yt && yt.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    o4 = yt && yt.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && n4(e, r, t);
      return i4(e, r), e;
    };
  Object.defineProperty(yt, "__esModule", {
    value: !0
  });
  yt.getSymbolDescription = yt.circularDependencyToException = yt.listMetadataForTarget = yt.listRegisteredBindingsForServiceIdentifier = yt.getServiceIdentifierAsString = yt.getFunctionName = void 0;
  var s4 = o4(tr());
  function zx(r) {
    if (typeof r == "function") {
      var e = r;
      return e.name;
    } else {
      if (typeof r == "symbol") return r.toString();
      var e = r;
      return e;
    }
  }
  yt.getServiceIdentifierAsString = zx;
  function a4(r, e, t) {
    var n = "",
      i = t(r, e);
    return i.length !== 0 && (n = `
Registered bindings:`, i.forEach(function (o) {
      var s = "Object";
      o.implementationType !== null && (s = Qx(o.implementationType)), n = n + `
 ` + s, o.constraint.metaData && (n = n + " - " + o.constraint.metaData);
    })), n;
  }
  yt.listRegisteredBindingsForServiceIdentifier = a4;
  function Jx(r, e) {
    return r.parentRequest === null ? !1 : r.parentRequest.serviceIdentifier === e ? !0 : Jx(r.parentRequest, e);
  }
  function c4(r) {
    function e(n, i) {
      i === void 0 && (i = []);
      var o = zx(n.serviceIdentifier);
      return i.push(o), n.parentRequest !== null ? e(n.parentRequest, i) : i;
    }
    var t = e(r);
    return t.reverse().join(" --> ");
  }
  function Yx(r) {
    r.childRequests.forEach(function (e) {
      if (Jx(e, e.serviceIdentifier)) {
        var t = c4(e);
        throw new Error(s4.CIRCULAR_DEPENDENCY + " " + t);
      } else Yx(e);
    });
  }
  yt.circularDependencyToException = Yx;
  function u4(r, e) {
    if (e.isTagged() || e.isNamed()) {
      var t = "",
        n = e.getNamedTag(),
        i = e.getCustomTags();
      return n !== null && (t += n.toString() + `
`), i !== null && i.forEach(function (o) {
        t += o.toString() + `
`;
      }), " " + r + `
 ` + r + " - " + t;
    } else return " " + r;
  }
  yt.listMetadataForTarget = u4;
  function Qx(r) {
    if (r.name) return r.name;
    var e = r.toString(),
      t = e.match(/^function\s*([^\s(]+)/);
    return t ? t[1] : "Anonymous function: " + e;
  }
  yt.getFunctionName = Qx;
  function l4(r) {
    return r.toString().slice(7, -1);
  }
  yt.getSymbolDescription = l4;
});
var Zx = y(am => {
  "use strict";

  Object.defineProperty(am, "__esModule", {
    value: !0
  });
  am.Context = void 0;
  var p4 = qo(),
    d4 = function () {
      function r(e) {
        this.id = (0, p4.id)(), this.container = e;
      }
      return r.prototype.addPlan = function (e) {
        this.plan = e;
      }, r.prototype.setCurrentRequest = function (e) {
        this.currentRequest = e;
      }, r;
    }();
  am.Context = d4;
});
var Mn = y(si => {
  "use strict";

  var f4 = si && si.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    h4 = si && si.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    m4 = si && si.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && f4(e, r, t);
      return h4(e, r), e;
    };
  Object.defineProperty(si, "__esModule", {
    value: !0
  });
  si.Metadata = void 0;
  var H4 = m4(gt()),
    g4 = function () {
      function r(e, t) {
        this.key = e, this.value = t;
      }
      return r.prototype.toString = function () {
        return this.key === H4.NAMED_TAG ? "named: " + String(this.value).toString() + " " : "tagged: { key:" + this.key.toString() + ", value: " + String(this.value) + " }";
      }, r;
    }();
  si.Metadata = g4;
});
var eD = y(cm => {
  "use strict";

  Object.defineProperty(cm, "__esModule", {
    value: !0
  });
  cm.Plan = void 0;
  var y4 = function () {
    function r(e, t) {
      this.parentContext = e, this.rootRequest = t;
    }
    return r;
  }();
  cm.Plan = y4;
});
var lm = y(um => {
  "use strict";

  Object.defineProperty(um, "__esModule", {
    value: !0
  });
  um.LazyServiceIdentifier = void 0;
  var b4 = function () {
    function r(e) {
      this._cb = e;
    }
    return r.prototype.unwrap = function () {
      return this._cb();
    }, r;
  }();
  um.LazyServiceIdentifier = b4;
});
var tD = y(pm => {
  "use strict";

  Object.defineProperty(pm, "__esModule", {
    value: !0
  });
  pm.QueryableString = void 0;
  var v4 = function () {
    function r(e) {
      this.str = e;
    }
    return r.prototype.startsWith = function (e) {
      return this.str.indexOf(e) === 0;
    }, r.prototype.endsWith = function (e) {
      var t = "",
        n = e.split("").reverse().join("");
      return t = this.str.split("").reverse().join(""), this.startsWith.call({
        str: t
      }, n);
    }, r.prototype.contains = function (e) {
      return this.str.indexOf(e) !== -1;
    }, r.prototype.equals = function (e) {
      return this.str === e;
    }, r.prototype.value = function () {
      return this.str;
    }, r;
  }();
  pm.QueryableString = v4;
});
var dw = y(ai => {
  "use strict";

  var I4 = ai && ai.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    w4 = ai && ai.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    A4 = ai && ai.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && I4(e, r, t);
      return w4(e, r), e;
    };
  Object.defineProperty(ai, "__esModule", {
    value: !0
  });
  ai.Target = void 0;
  var so = A4(gt()),
    _4 = qo(),
    S4 = ia(),
    rD = Mn(),
    E4 = tD(),
    P4 = function () {
      function r(e, t, n, i) {
        this.id = (0, _4.id)(), this.type = e, this.serviceIdentifier = n;
        var o = typeof t == "symbol" ? (0, S4.getSymbolDescription)(t) : t;
        this.name = new E4.QueryableString(o || ""), this.identifier = t, this.metadata = new Array();
        var s = null;
        typeof i == "string" ? s = new rD.Metadata(so.NAMED_TAG, i) : i instanceof rD.Metadata && (s = i), s !== null && this.metadata.push(s);
      }
      return r.prototype.hasTag = function (e) {
        for (var t = 0, n = this.metadata; t < n.length; t++) {
          var i = n[t];
          if (i.key === e) return !0;
        }
        return !1;
      }, r.prototype.isArray = function () {
        return this.hasTag(so.MULTI_INJECT_TAG);
      }, r.prototype.matchesArray = function (e) {
        return this.matchesTag(so.MULTI_INJECT_TAG)(e);
      }, r.prototype.isNamed = function () {
        return this.hasTag(so.NAMED_TAG);
      }, r.prototype.isTagged = function () {
        return this.metadata.some(function (e) {
          return so.NON_CUSTOM_TAG_KEYS.every(function (t) {
            return e.key !== t;
          });
        });
      }, r.prototype.isOptional = function () {
        return this.matchesTag(so.OPTIONAL_TAG)(!0);
      }, r.prototype.getNamedTag = function () {
        return this.isNamed() ? this.metadata.filter(function (e) {
          return e.key === so.NAMED_TAG;
        })[0] : null;
      }, r.prototype.getCustomTags = function () {
        return this.isTagged() ? this.metadata.filter(function (e) {
          return so.NON_CUSTOM_TAG_KEYS.every(function (t) {
            return e.key !== t;
          });
        }) : null;
      }, r.prototype.matchesNamedTag = function (e) {
        return this.matchesTag(so.NAMED_TAG)(e);
      }, r.prototype.matchesTag = function (e) {
        var t = this;
        return function (n) {
          for (var i = 0, o = t.metadata; i < o.length; i++) {
            var s = o[i];
            if (s.key === e && s.value === n) return !0;
          }
          return !1;
        };
      }, r;
    }();
  ai.Target = P4;
});
var lD = y(rr => {
  "use strict";

  var C4 = rr && rr.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    x4 = rr && rr.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    nD = rr && rr.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && C4(e, r, t);
      return x4(e, r), e;
    },
    dm = rr && rr.__spreadArray || function (r, e, t) {
      if (t || arguments.length === 2) for (var n = 0, i = e.length, o; n < i; n++) (o || !(n in e)) && (o || (o = Array.prototype.slice.call(e, 0, n)), o[n] = e[n]);
      return r.concat(o || Array.prototype.slice.call(e));
    };
  Object.defineProperty(rr, "__esModule", {
    value: !0
  });
  rr.getFunctionName = rr.getBaseClassDependencyCount = rr.getDependencies = void 0;
  var D4 = lm(),
    fw = nD(tr()),
    iD = on(),
    nd = nD(gt()),
    hw = ia();
  Object.defineProperty(rr, "getFunctionName", {
    enumerable: !0,
    get: function () {
      return hw.getFunctionName;
    }
  });
  var oD = dw();
  function L4(r, e) {
    var t = (0, hw.getFunctionName)(e);
    return sD(r, t, e, !1);
  }
  rr.getDependencies = L4;
  function sD(r, e, t, n) {
    var i = r.getConstructorMetadata(t),
      o = i.compilerGeneratedMetadata;
    if (o === void 0) {
      var s = fw.MISSING_INJECTABLE_ANNOTATION + " " + e + ".";
      throw new Error(s);
    }
    var a = i.userGeneratedMetadata,
      c = Object.keys(a),
      u = t.length === 0 && c.length > 0,
      l = c.length > t.length,
      p = u || l ? c.length : t.length,
      d = $4(n, e, o, a, p),
      f = aD(r, t, e),
      h = dm(dm([], d, !0), f, !0);
    return h;
  }
  function T4(r, e, t, n, i) {
    var o = i[r.toString()] || [],
      s = uD(o),
      a = s.unmanaged !== !0,
      c = n[r],
      u = s.inject || s.multiInject;
    if (c = u || c, c instanceof D4.LazyServiceIdentifier && (c = c.unwrap()), a) {
      var l = c === Object,
        p = c === Function,
        d = c === void 0,
        f = l || p || d;
      if (!e && f) {
        var h = fw.MISSING_INJECT_ANNOTATION + " argument " + r + " in class " + t + ".";
        throw new Error(h);
      }
      var H = new oD.Target(iD.TargetTypeEnum.ConstructorArgument, s.targetName, c);
      return H.metadata = o, H;
    }
    return null;
  }
  function $4(r, e, t, n, i) {
    for (var o = [], s = 0; s < i; s++) {
      var a = s,
        c = T4(a, r, e, t, n);
      c !== null && o.push(c);
    }
    return o;
  }
  function k4(r, e, t, n) {
    var i = r || e;
    if (i === void 0) {
      var o = fw.MISSING_INJECTABLE_ANNOTATION + " for property " + String(t) + " in class " + n + ".";
      throw new Error(o);
    }
    return i;
  }
  function aD(r, e, t) {
    for (var n = r.getPropertiesMetadata(e), i = [], o = Object.getOwnPropertySymbols(n), s = Object.keys(n), a = s.concat(o), c = 0, u = a; c < u.length; c++) {
      var l = u[c],
        p = n[l],
        d = uD(p),
        f = d.targetName || l,
        h = k4(d.inject, d.multiInject, l, t),
        H = new oD.Target(iD.TargetTypeEnum.ClassProperty, f, h);
      H.metadata = p, i.push(H);
    }
    var b = Object.getPrototypeOf(e.prototype).constructor;
    if (b !== Object) {
      var A = aD(r, b, t);
      i = dm(dm([], i, !0), A, !0);
    }
    return i;
  }
  function cD(r, e) {
    var t = Object.getPrototypeOf(e.prototype).constructor;
    if (t !== Object) {
      var n = (0, hw.getFunctionName)(t),
        i = sD(r, n, t, !0),
        o = i.map(function (c) {
          return c.metadata.filter(function (u) {
            return u.key === nd.UNMANAGED_TAG;
          });
        }),
        s = [].concat.apply([], o).length,
        a = i.length - s;
      return a > 0 ? a : cD(r, t);
    } else return 0;
  }
  rr.getBaseClassDependencyCount = cD;
  function uD(r) {
    var e = {};
    return r.forEach(function (t) {
      e[t.key.toString()] = t.value;
    }), {
      inject: e[nd.INJECT_TAG],
      multiInject: e[nd.MULTI_INJECT_TAG],
      targetName: e[nd.NAME_TAG],
      unmanaged: e[nd.UNMANAGED_TAG]
    };
  }
});
var pD = y(fm => {
  "use strict";

  Object.defineProperty(fm, "__esModule", {
    value: !0
  });
  fm.Request = void 0;
  var R4 = qo(),
    M4 = function () {
      function r(e, t, n, i, o) {
        this.id = (0, R4.id)(), this.serviceIdentifier = e, this.parentContext = t, this.parentRequest = n, this.target = o, this.childRequests = [], this.bindings = Array.isArray(i) ? i : [i], this.requestScope = n === null ? new Map() : null;
      }
      return r.prototype.addChildRequest = function (e, t, n) {
        var i = new r(e, this.parentContext, this, t, n);
        return this.childRequests.push(i), i;
      }, r;
    }();
  fm.Request = M4;
});
var bw = y(vr => {
  "use strict";

  var O4 = vr && vr.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    N4 = vr && vr.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    hD = vr && vr.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && O4(e, r, t);
      return N4(e, r), e;
    };
  Object.defineProperty(vr, "__esModule", {
    value: !0
  });
  vr.getBindingDictionary = vr.createMockRequest = vr.plan = void 0;
  var hm = Kx(),
    Hw = hD(tr()),
    mD = on(),
    dD = hD(gt()),
    F4 = pw(),
    Fc = ia(),
    HD = Zx(),
    gw = Mn(),
    B4 = eD(),
    mw = lD(),
    yw = pD(),
    gD = dw();
  function yD(r) {
    return r._bindingDictionary;
  }
  vr.getBindingDictionary = yD;
  function U4(r, e, t, n, i, o) {
    var s = r ? dD.MULTI_INJECT_TAG : dD.INJECT_TAG,
      a = new gw.Metadata(s, t),
      c = new gD.Target(e, n, t, a);
    if (i !== void 0) {
      var u = new gw.Metadata(i, o);
      c.metadata.push(u);
    }
    return c;
  }
  function fD(r, e, t, n, i) {
    var o = id(t.container, i.serviceIdentifier),
      s = [];
    return o.length === hm.BindingCount.NoBindingsAvailable && t.container.options.autoBindInjectable && typeof i.serviceIdentifier == "function" && r.getConstructorMetadata(i.serviceIdentifier).compilerGeneratedMetadata && (t.container.bind(i.serviceIdentifier).toSelf(), o = id(t.container, i.serviceIdentifier)), e ? s = o : s = o.filter(function (a) {
      var c = new yw.Request(a.serviceIdentifier, t, n, a, i);
      return a.constraint(c);
    }), W4(i.serviceIdentifier, s, i, t.container), s;
  }
  function W4(r, e, t, n) {
    switch (e.length) {
      case hm.BindingCount.NoBindingsAvailable:
        if (t.isOptional()) return e;
        var i = (0, Fc.getServiceIdentifierAsString)(r),
          o = Hw.NOT_REGISTERED;
        throw o += (0, Fc.listMetadataForTarget)(i, t), o += (0, Fc.listRegisteredBindingsForServiceIdentifier)(n, i, id), new Error(o);
      case hm.BindingCount.OnlyOneBindingAvailable:
        return e;
      case hm.BindingCount.MultipleBindingsAvailable:
      default:
        if (t.isArray()) return e;
        var i = (0, Fc.getServiceIdentifierAsString)(r),
          o = Hw.AMBIGUOUS_MATCH + " " + i;
        throw o += (0, Fc.listRegisteredBindingsForServiceIdentifier)(n, i, id), new Error(o);
    }
  }
  function bD(r, e, t, n, i, o) {
    var s, a;
    if (i === null) {
      s = fD(r, e, n, null, o), a = new yw.Request(t, n, null, s, o);
      var c = new B4.Plan(n, a);
      n.addPlan(c);
    } else s = fD(r, e, n, i, o), a = i.addChildRequest(o.serviceIdentifier, s, o);
    s.forEach(function (u) {
      var l = null;
      if (o.isArray()) l = a.addChildRequest(u.serviceIdentifier, u, o);else {
        if (u.cache) return;
        l = a;
      }
      if (u.type === mD.BindingTypeEnum.Instance && u.implementationType !== null) {
        var p = (0, mw.getDependencies)(r, u.implementationType);
        if (!n.container.options.skipBaseClassChecks) {
          var d = (0, mw.getBaseClassDependencyCount)(r, u.implementationType);
          if (p.length < d) {
            var f = Hw.ARGUMENTS_LENGTH_MISMATCH((0, mw.getFunctionName)(u.implementationType));
            throw new Error(f);
          }
        }
        p.forEach(function (h) {
          bD(r, !1, h.serviceIdentifier, n, l, h);
        });
      }
    });
  }
  function id(r, e) {
    var t = [],
      n = yD(r);
    return n.hasKey(e) ? t = n.get(e) : r.parent !== null && (t = id(r.parent, e)), t;
  }
  function j4(r, e, t, n, i, o, s, a) {
    a === void 0 && (a = !1);
    var c = new HD.Context(e),
      u = U4(t, n, i, "", o, s);
    try {
      return bD(r, a, i, c, null, u), c;
    } catch (l) {
      throw (0, F4.isStackOverflowExeption)(l) && (0, Fc.circularDependencyToException)(c.plan.rootRequest), l;
    }
  }
  vr.plan = j4;
  function V4(r, e, t, n) {
    var i = new gD.Target(mD.TargetTypeEnum.Variable, "", e, new gw.Metadata(t, n)),
      o = new HD.Context(r),
      s = new yw.Request(e, o, null, [], i);
    return s;
  }
  vr.createMockRequest = V4;
});
var od = y(Bc => {
  "use strict";

  Object.defineProperty(Bc, "__esModule", {
    value: !0
  });
  Bc.isPromiseOrContainsPromise = Bc.isPromise = void 0;
  function vw(r) {
    var e = typeof r == "object" && r !== null || typeof r == "function";
    return e && typeof r.then == "function";
  }
  Bc.isPromise = vw;
  function q4(r) {
    return vw(r) ? !0 : Array.isArray(r) && r.some(vw);
  }
  Bc.isPromiseOrContainsPromise = q4;
});
var vD = y(ci => {
  "use strict";

  var G4 = ci && ci.__awaiter || function (r, e, t, n) {
      function i(o) {
        return o instanceof t ? o : new t(function (s) {
          s(o);
        });
      }
      return new (t || (t = Promise))(function (o, s) {
        function a(l) {
          try {
            u(n.next(l));
          } catch (p) {
            s(p);
          }
        }
        function c(l) {
          try {
            u(n.throw(l));
          } catch (p) {
            s(p);
          }
        }
        function u(l) {
          l.done ? o(l.value) : i(l.value).then(a, c);
        }
        u((n = n.apply(r, e || [])).next());
      });
    },
    K4 = ci && ci.__generator || function (r, e) {
      var t = {
          label: 0,
          sent: function () {
            if (o[0] & 1) throw o[1];
            return o[1];
          },
          trys: [],
          ops: []
        },
        n,
        i,
        o,
        s;
      return s = {
        next: a(0),
        throw: a(1),
        return: a(2)
      }, typeof Symbol == "function" && (s[Symbol.iterator] = function () {
        return this;
      }), s;
      function a(u) {
        return function (l) {
          return c([u, l]);
        };
      }
      function c(u) {
        if (n) throw new TypeError("Generator is already executing.");
        for (; t;) try {
          if (n = 1, i && (o = u[0] & 2 ? i.return : u[0] ? i.throw || ((o = i.return) && o.call(i), 0) : i.next) && !(o = o.call(i, u[1])).done) return o;
          switch (i = 0, o && (u = [u[0] & 2, o.value]), u[0]) {
            case 0:
            case 1:
              o = u;
              break;
            case 4:
              return t.label++, {
                value: u[1],
                done: !1
              };
            case 5:
              t.label++, i = u[1], u = [0];
              continue;
            case 7:
              u = t.ops.pop(), t.trys.pop();
              continue;
            default:
              if (o = t.trys, !(o = o.length > 0 && o[o.length - 1]) && (u[0] === 6 || u[0] === 2)) {
                t = 0;
                continue;
              }
              if (u[0] === 3 && (!o || u[1] > o[0] && u[1] < o[3])) {
                t.label = u[1];
                break;
              }
              if (u[0] === 6 && t.label < o[1]) {
                t.label = o[1], o = u;
                break;
              }
              if (o && t.label < o[2]) {
                t.label = o[2], t.ops.push(u);
                break;
              }
              o[2] && t.ops.pop(), t.trys.pop();
              continue;
          }
          u = e.call(r, t);
        } catch (l) {
          u = [6, l], i = 0;
        } finally {
          n = o = 0;
        }
        if (u[0] & 5) throw u[1];
        return {
          value: u[0] ? u[1] : void 0,
          done: !0
        };
      }
    };
  Object.defineProperty(ci, "__esModule", {
    value: !0
  });
  ci.saveToScope = ci.tryGetFromScope = void 0;
  var mm = on(),
    X4 = od(),
    z4 = function (r, e) {
      return e.scope === mm.BindingScopeEnum.Singleton && e.activated ? e.cache : e.scope === mm.BindingScopeEnum.Request && r.has(e.id) ? r.get(e.id) : null;
    };
  ci.tryGetFromScope = z4;
  var J4 = function (r, e, t) {
    e.scope === mm.BindingScopeEnum.Singleton && Q4(e, t), e.scope === mm.BindingScopeEnum.Request && Y4(r, e, t);
  };
  ci.saveToScope = J4;
  var Y4 = function (r, e, t) {
      r.has(e.id) || r.set(e.id, t);
    },
    Q4 = function (r, e) {
      r.cache = e, r.activated = !0, (0, X4.isPromise)(e) && Z4(r, e);
    },
    Z4 = function (r, e) {
      return G4(void 0, void 0, void 0, function () {
        var t, n;
        return K4(this, function (i) {
          switch (i.label) {
            case 0:
              return i.trys.push([0, 2,, 3]), [4, e];
            case 1:
              return t = i.sent(), r.cache = t, [3, 3];
            case 2:
              throw n = i.sent(), r.cache = null, r.activated = !1, n;
            case 3:
              return [2];
          }
        });
      });
    };
});
var ID = y(sd => {
  "use strict";

  Object.defineProperty(sd, "__esModule", {
    value: !0
  });
  sd.FactoryType = void 0;
  var eG;
  (function (r) {
    r.DynamicValue = "toDynamicValue", r.Factory = "toFactory", r.Provider = "toProvider";
  })(eG = sd.FactoryType || (sd.FactoryType = {}));
});
var ww = y(Ir => {
  "use strict";

  var tG = Ir && Ir.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    rG = Ir && Ir.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    nG = Ir && Ir.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && tG(e, r, t);
      return rG(e, r), e;
    };
  Object.defineProperty(Ir, "__esModule", {
    value: !0
  });
  Ir.getFactoryDetails = Ir.ensureFullyBound = Ir.multiBindToService = void 0;
  var iG = ia(),
    oG = nG(tr()),
    ui = on(),
    Iw = ID(),
    sG = function (r) {
      return function (e) {
        return function () {
          for (var t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
          return t.forEach(function (i) {
            return r.bind(i).toService(e);
          });
        };
      };
    };
  Ir.multiBindToService = sG;
  var aG = function (r) {
    var e = null;
    switch (r.type) {
      case ui.BindingTypeEnum.ConstantValue:
      case ui.BindingTypeEnum.Function:
        e = r.cache;
        break;
      case ui.BindingTypeEnum.Constructor:
      case ui.BindingTypeEnum.Instance:
        e = r.implementationType;
        break;
      case ui.BindingTypeEnum.DynamicValue:
        e = r.dynamicValue;
        break;
      case ui.BindingTypeEnum.Provider:
        e = r.provider;
        break;
      case ui.BindingTypeEnum.Factory:
        e = r.factory;
        break;
    }
    if (e === null) {
      var t = (0, iG.getServiceIdentifierAsString)(r.serviceIdentifier);
      throw new Error(oG.INVALID_BINDING_TYPE + " " + t);
    }
  };
  Ir.ensureFullyBound = aG;
  var cG = function (r) {
    switch (r.type) {
      case ui.BindingTypeEnum.Factory:
        return {
          factory: r.factory,
          factoryType: Iw.FactoryType.Factory
        };
      case ui.BindingTypeEnum.Provider:
        return {
          factory: r.provider,
          factoryType: Iw.FactoryType.Provider
        };
      case ui.BindingTypeEnum.DynamicValue:
        return {
          factory: r.dynamicValue,
          factoryType: Iw.FactoryType.DynamicValue
        };
      default:
        throw new Error("Unexpected factory type " + r.type);
    }
  };
  Ir.getFactoryDetails = cG;
});
var PD = y(Dt => {
  "use strict";

  var Uc = Dt && Dt.__assign || function () {
      return Uc = Object.assign || function (r) {
        for (var e, t = 1, n = arguments.length; t < n; t++) {
          e = arguments[t];
          for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (r[i] = e[i]);
        }
        return r;
      }, Uc.apply(this, arguments);
    },
    uG = Dt && Dt.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    lG = Dt && Dt.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    pG = Dt && Dt.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && uG(e, r, t);
      return lG(e, r), e;
    },
    _D = Dt && Dt.__awaiter || function (r, e, t, n) {
      function i(o) {
        return o instanceof t ? o : new t(function (s) {
          s(o);
        });
      }
      return new (t || (t = Promise))(function (o, s) {
        function a(l) {
          try {
            u(n.next(l));
          } catch (p) {
            s(p);
          }
        }
        function c(l) {
          try {
            u(n.throw(l));
          } catch (p) {
            s(p);
          }
        }
        function u(l) {
          l.done ? o(l.value) : i(l.value).then(a, c);
        }
        u((n = n.apply(r, e || [])).next());
      });
    },
    SD = Dt && Dt.__generator || function (r, e) {
      var t = {
          label: 0,
          sent: function () {
            if (o[0] & 1) throw o[1];
            return o[1];
          },
          trys: [],
          ops: []
        },
        n,
        i,
        o,
        s;
      return s = {
        next: a(0),
        throw: a(1),
        return: a(2)
      }, typeof Symbol == "function" && (s[Symbol.iterator] = function () {
        return this;
      }), s;
      function a(u) {
        return function (l) {
          return c([u, l]);
        };
      }
      function c(u) {
        if (n) throw new TypeError("Generator is already executing.");
        for (; t;) try {
          if (n = 1, i && (o = u[0] & 2 ? i.return : u[0] ? i.throw || ((o = i.return) && o.call(i), 0) : i.next) && !(o = o.call(i, u[1])).done) return o;
          switch (i = 0, o && (u = [u[0] & 2, o.value]), u[0]) {
            case 0:
            case 1:
              o = u;
              break;
            case 4:
              return t.label++, {
                value: u[1],
                done: !1
              };
            case 5:
              t.label++, i = u[1], u = [0];
              continue;
            case 7:
              u = t.ops.pop(), t.trys.pop();
              continue;
            default:
              if (o = t.trys, !(o = o.length > 0 && o[o.length - 1]) && (u[0] === 6 || u[0] === 2)) {
                t = 0;
                continue;
              }
              if (u[0] === 3 && (!o || u[1] > o[0] && u[1] < o[3])) {
                t.label = u[1];
                break;
              }
              if (u[0] === 6 && t.label < o[1]) {
                t.label = o[1], o = u;
                break;
              }
              if (o && t.label < o[2]) {
                t.label = o[2], t.ops.push(u);
                break;
              }
              o[2] && t.ops.pop(), t.trys.pop();
              continue;
          }
          u = e.call(r, t);
        } catch (l) {
          u = [6, l], i = 0;
        } finally {
          n = o = 0;
        }
        if (u[0] & 5) throw u[1];
        return {
          value: u[0] ? u[1] : void 0,
          done: !0
        };
      }
    },
    dG = Dt && Dt.__spreadArray || function (r, e, t) {
      if (t || arguments.length === 2) for (var n = 0, i = e.length, o; n < i; n++) (o || !(n in e)) && (o || (o = Array.prototype.slice.call(e, 0, n)), o[n] = e[n]);
      return r.concat(o || Array.prototype.slice.call(e));
    };
  Object.defineProperty(Dt, "__esModule", {
    value: !0
  });
  Dt.resolveInstance = void 0;
  var Aw = tr(),
    Sw = on(),
    _w = pG(gt()),
    Ew = od();
  function fG(r, e) {
    return r.reduce(function (t, n) {
      var i = e(n),
        o = n.target.type;
      return o === Sw.TargetTypeEnum.ConstructorArgument ? t.constructorInjections.push(i) : (t.propertyRequests.push(n), t.propertyInjections.push(i)), t.isAsync || (t.isAsync = (0, Ew.isPromiseOrContainsPromise)(i)), t;
    }, {
      constructorInjections: [],
      propertyInjections: [],
      propertyRequests: [],
      isAsync: !1
    });
  }
  function hG(r, e, t) {
    var n;
    if (e.length > 0) {
      var i = fG(e, t),
        o = Uc(Uc({}, i), {
          constr: r
        });
      i.isAsync ? n = mG(o) : n = ED(o);
    } else n = new r();
    return n;
  }
  function ED(r) {
    var e,
      t = new ((e = r.constr).bind.apply(e, dG([void 0], r.constructorInjections, !1)))();
    return r.propertyRequests.forEach(function (n, i) {
      var o = n.target.identifier,
        s = r.propertyInjections[i];
      (!n.target.isOptional() || s !== void 0) && (t[o] = s);
    }), t;
  }
  function mG(r) {
    return _D(this, void 0, void 0, function () {
      var e, t;
      return SD(this, function (n) {
        switch (n.label) {
          case 0:
            return [4, wD(r.constructorInjections)];
          case 1:
            return e = n.sent(), [4, wD(r.propertyInjections)];
          case 2:
            return t = n.sent(), [2, ED(Uc(Uc({}, r), {
              constructorInjections: e,
              propertyInjections: t
            }))];
        }
      });
    });
  }
  function wD(r) {
    return _D(this, void 0, void 0, function () {
      var e, t, n, i;
      return SD(this, function (o) {
        for (e = [], t = 0, n = r; t < n.length; t++) i = n[t], Array.isArray(i) ? e.push(Promise.all(i)) : e.push(i);
        return [2, Promise.all(e)];
      });
    });
  }
  function AD(r, e) {
    var t = HG(r, e);
    return (0, Ew.isPromise)(t) ? t.then(function () {
      return e;
    }) : e;
  }
  function HG(r, e) {
    var t, n;
    if (Reflect.hasMetadata(_w.POST_CONSTRUCT, r)) {
      var i = Reflect.getMetadata(_w.POST_CONSTRUCT, r);
      try {
        return (n = (t = e)[i.value]) === null || n === void 0 ? void 0 : n.call(t);
      } catch (o) {
        if (o instanceof Error) throw new Error((0, Aw.POST_CONSTRUCT_ERROR)(r.name, o.message));
      }
    }
  }
  function gG(r, e) {
    r.scope !== Sw.BindingScopeEnum.Singleton && yG(r, e);
  }
  function yG(r, e) {
    var t = "Class cannot be instantiated in " + (r.scope === Sw.BindingScopeEnum.Request ? "request" : "transient") + " scope.";
    if (typeof r.onDeactivation == "function") throw new Error((0, Aw.ON_DEACTIVATION_ERROR)(e.name, t));
    if (Reflect.hasMetadata(_w.PRE_DESTROY, e)) throw new Error((0, Aw.PRE_DESTROY_ERROR)(e.name, t));
  }
  function bG(r, e, t, n) {
    gG(r, e);
    var i = hG(e, t, n);
    return (0, Ew.isPromise)(i) ? i.then(function (o) {
      return AD(e, o);
    }) : AD(e, i);
  }
  Dt.resolveInstance = bG;
});