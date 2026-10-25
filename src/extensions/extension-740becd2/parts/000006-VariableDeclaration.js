var Mw = y($m => {
  "use strict";

  Object.defineProperty($m, "__esModule", {
    value: !0
  });
  $m.propertyEventDecorator = void 0;
  var kK = Mn();
  function RK(r, e) {
    return function () {
      return function (t, n) {
        var i = new kK.Metadata(r, n);
        if (Reflect.hasOwnMetadata(r, t.constructor)) throw new Error(e);
        Reflect.defineMetadata(r, i, t.constructor);
      };
    };
  }
  $m.propertyEventDecorator = RK;
});
var dL = y(bi => {
  "use strict";

  var MK = bi && bi.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    OK = bi && bi.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    pL = bi && bi.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && MK(e, r, t);
      return OK(e, r), e;
    };
  Object.defineProperty(bi, "__esModule", {
    value: !0
  });
  bi.postConstruct = void 0;
  var NK = pL(tr()),
    FK = pL(gt()),
    BK = Mw(),
    UK = (0, BK.propertyEventDecorator)(FK.POST_CONSTRUCT, NK.MULTIPLE_POST_CONSTRUCT_METHODS);
  bi.postConstruct = UK;
});
var hL = y(vi => {
  "use strict";

  var WK = vi && vi.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    jK = vi && vi.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    fL = vi && vi.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && WK(e, r, t);
      return jK(e, r), e;
    };
  Object.defineProperty(vi, "__esModule", {
    value: !0
  });
  vi.preDestroy = void 0;
  var VK = fL(tr()),
    qK = fL(gt()),
    GK = Mw(),
    KK = (0, GK.propertyEventDecorator)(qK.PRE_DESTROY, VK.MULTIPLE_PRE_DESTROY_METHODS);
  vi.preDestroy = KK;
});
var mL = y(km => {
  "use strict";

  Object.defineProperty(km, "__esModule", {
    value: !0
  });
  km.interfaces = void 0;
  var Ow;
  Ow || (Ow = {});
  km.interfaces = Ow;
});
var T = y(q => {
  "use strict";

  var XK = q && q.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    zK = q && q.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    JK = q && q.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && XK(e, r, t);
      return zK(e, r), e;
    };
  Object.defineProperty(q, "__esModule", {
    value: !0
  });
  q.multiBindToService = q.getServiceIdentifierAsString = q.typeConstraint = q.namedConstraint = q.taggedConstraint = q.traverseAncerstors = q.decorate = q.interfaces = q.id = q.MetadataReader = q.preDestroy = q.postConstruct = q.targetName = q.multiInject = q.unmanaged = q.optional = q.LazyServiceIdentifer = q.LazyServiceIdentifier = q.inject = q.named = q.tagged = q.injectable = q.createTaggedDecorator = q.ContainerModule = q.AsyncContainerModule = q.TargetTypeEnum = q.BindingTypeEnum = q.BindingScopeEnum = q.Container = q.METADATA_KEY = void 0;
  var YK = JK(gt());
  q.METADATA_KEY = YK;
  var QK = GD();
  Object.defineProperty(q, "Container", {
    enumerable: !0,
    get: function () {
      return QK.Container;
    }
  });
  var Nw = on();
  Object.defineProperty(q, "BindingScopeEnum", {
    enumerable: !0,
    get: function () {
      return Nw.BindingScopeEnum;
    }
  });
  Object.defineProperty(q, "BindingTypeEnum", {
    enumerable: !0,
    get: function () {
      return Nw.BindingTypeEnum;
    }
  });
  Object.defineProperty(q, "TargetTypeEnum", {
    enumerable: !0,
    get: function () {
      return Nw.TargetTypeEnum;
    }
  });
  var HL = XD();
  Object.defineProperty(q, "AsyncContainerModule", {
    enumerable: !0,
    get: function () {
      return HL.AsyncContainerModule;
    }
  });
  Object.defineProperty(q, "ContainerModule", {
    enumerable: !0,
    get: function () {
      return HL.ContainerModule;
    }
  });
  var ZK = ao();
  Object.defineProperty(q, "createTaggedDecorator", {
    enumerable: !0,
    get: function () {
      return ZK.createTaggedDecorator;
    }
  });
  var eX = nL();
  Object.defineProperty(q, "injectable", {
    enumerable: !0,
    get: function () {
      return eX.injectable;
    }
  });
  var tX = iL();
  Object.defineProperty(q, "tagged", {
    enumerable: !0,
    get: function () {
      return tX.tagged;
    }
  });
  var rX = oL();
  Object.defineProperty(q, "named", {
    enumerable: !0,
    get: function () {
      return rX.named;
    }
  });
  var nX = sL();
  Object.defineProperty(q, "inject", {
    enumerable: !0,
    get: function () {
      return nX.inject;
    }
  });
  var iX = lm();
  Object.defineProperty(q, "LazyServiceIdentifier", {
    enumerable: !0,
    get: function () {
      return iX.LazyServiceIdentifier;
    }
  });
  var oX = lm();
  Object.defineProperty(q, "LazyServiceIdentifer", {
    enumerable: !0,
    get: function () {
      return oX.LazyServiceIdentifier;
    }
  });
  var sX = aL();
  Object.defineProperty(q, "optional", {
    enumerable: !0,
    get: function () {
      return sX.optional;
    }
  });
  var aX = cL();
  Object.defineProperty(q, "unmanaged", {
    enumerable: !0,
    get: function () {
      return aX.unmanaged;
    }
  });
  var cX = uL();
  Object.defineProperty(q, "multiInject", {
    enumerable: !0,
    get: function () {
      return cX.multiInject;
    }
  });
  var uX = lL();
  Object.defineProperty(q, "targetName", {
    enumerable: !0,
    get: function () {
      return uX.targetName;
    }
  });
  var lX = dL();
  Object.defineProperty(q, "postConstruct", {
    enumerable: !0,
    get: function () {
      return lX.postConstruct;
    }
  });
  var pX = hL();
  Object.defineProperty(q, "preDestroy", {
    enumerable: !0,
    get: function () {
      return pX.preDestroy;
    }
  });
  var dX = lw();
  Object.defineProperty(q, "MetadataReader", {
    enumerable: !0,
    get: function () {
      return dX.MetadataReader;
    }
  });
  var fX = qo();
  Object.defineProperty(q, "id", {
    enumerable: !0,
    get: function () {
      return fX.id;
    }
  });
  var hX = mL();
  Object.defineProperty(q, "interfaces", {
    enumerable: !0,
    get: function () {
      return hX.interfaces;
    }
  });
  var mX = ao();
  Object.defineProperty(q, "decorate", {
    enumerable: !0,
    get: function () {
      return mX.decorate;
    }
  });
  var Rm = xw();
  Object.defineProperty(q, "traverseAncerstors", {
    enumerable: !0,
    get: function () {
      return Rm.traverseAncerstors;
    }
  });
  Object.defineProperty(q, "taggedConstraint", {
    enumerable: !0,
    get: function () {
      return Rm.taggedConstraint;
    }
  });
  Object.defineProperty(q, "namedConstraint", {
    enumerable: !0,
    get: function () {
      return Rm.namedConstraint;
    }
  });
  Object.defineProperty(q, "typeConstraint", {
    enumerable: !0,
    get: function () {
      return Rm.typeConstraint;
    }
  });
  var HX = ia();
  Object.defineProperty(q, "getServiceIdentifierAsString", {
    enumerable: !0,
    get: function () {
      return HX.getServiceIdentifierAsString;
    }
  });
  var gX = ww();
  Object.defineProperty(q, "multiBindToService", {
    enumerable: !0,
    get: function () {
      return gX.multiBindToService;
    }
  });
});
var yL = y(() => {
  var gL;
  (function (r) {
    (function (e) {
      var t = typeof globalThis == "object" ? globalThis : typeof global == "object" ? global : typeof self == "object" ? self : typeof this == "object" ? this : a(),
        n = i(r);
      typeof t.Reflect < "u" && (n = i(t.Reflect, n)), e(n, t), typeof t.Reflect > "u" && (t.Reflect = r);
      function i(c, u) {
        return function (l, p) {
          Object.defineProperty(c, l, {
            configurable: !0,
            writable: !0,
            value: p
          }), u && u(l, p);
        };
      }
      function o() {
        try {
          return Function("return this;")();
        } catch {}
      }
      function s() {
        try {
          return (0, eval)("(function() { return this; })()");
        } catch {}
      }
      function a() {
        return o() || s();
      }
    })(function (e, t) {
      var n = Object.prototype.hasOwnProperty,
        i = typeof Symbol == "function",
        o = i && typeof Symbol.toPrimitive < "u" ? Symbol.toPrimitive : "@@toPrimitive",
        s = i && typeof Symbol.iterator < "u" ? Symbol.iterator : "@@iterator",
        a = typeof Object.create == "function",
        c = {
          __proto__: []
        } instanceof Array,
        u = !a && !c,
        l = {
          create: a ? function () {
            return HI(Object.create(null));
          } : c ? function () {
            return HI({
              __proto__: null
            });
          } : function () {
            return HI({});
          },
          has: u ? function (w, _) {
            return n.call(w, _);
          } : function (w, _) {
            return _ in w;
          },
          get: u ? function (w, _) {
            return n.call(w, _) ? w[_] : void 0;
          } : function (w, _) {
            return w[_];
          }
        },
        p = Object.getPrototypeOf(Function),
        d = typeof Map == "function" && typeof Map.prototype.entries == "function" ? Map : wj(),
        f = typeof Set == "function" && typeof Set.prototype.entries == "function" ? Set : Aj(),
        h = typeof WeakMap == "function" ? WeakMap : _j(),
        H = i ? Symbol.for("@reflect-metadata:registry") : void 0,
        b = bj(),
        A = vj(b);
      function L(w, _, C, k) {
        if (te(C)) {
          if (!M(w)) throw new TypeError();
          if (!Be(_)) throw new TypeError();
          return De(w, _);
        } else {
          if (!M(w)) throw new TypeError();
          if (!Le(_)) throw new TypeError();
          if (!Le(k) && !te(k) && !Fo(k)) throw new TypeError();
          return Fo(k) && (k = void 0), C = He(C), Se(w, _, C, k);
        }
      }
      e("decorate", L);
      function F(w, _) {
        function C(k, ee) {
          if (!Le(k)) throw new TypeError();
          if (!te(ee) && !jt(ee)) throw new TypeError();
          ue(w, _, k, ee);
        }
        return C;
      }
      e("metadata", F);
      function X(w, _, C, k) {
        if (!Le(C)) throw new TypeError();
        return te(k) || (k = He(k)), ue(w, _, C, k);
      }
      e("defineMetadata", X);
      function B(w, _, C) {
        if (!Le(_)) throw new TypeError();
        return te(C) || (C = He(C)), br(w, _, C);
      }
      e("hasMetadata", B);
      function V(w, _, C) {
        if (!Le(_)) throw new TypeError();
        return te(C) || (C = He(C)), E(w, _, C);
      }
      e("hasOwnMetadata", V);
      function N(w, _, C) {
        if (!Le(_)) throw new TypeError();
        return te(C) || (C = He(C)), P(w, _, C);
      }
      e("getMetadata", N);
      function G(w, _, C) {
        if (!Le(_)) throw new TypeError();
        return te(C) || (C = He(C)), qe(w, _, C);
      }
      e("getOwnMetadata", G);
      function ne(w, _) {
        if (!Le(w)) throw new TypeError();
        return te(_) || (_ = He(_)), Rr(w, _);
      }
      e("getMetadataKeys", ne);
      function ke(w, _) {
        if (!Le(w)) throw new TypeError();
        return te(_) || (_ = He(_)), Mr(w, _);
      }
      e("getOwnMetadataKeys", ke);
      function x(w, _, C) {
        if (!Le(_)) throw new TypeError();
        if (te(C) || (C = He(C)), !Le(_)) throw new TypeError();
        te(C) || (C = He(C));
        var k = jp(_, C, !1);
        return te(k) ? !1 : k.OrdinaryDeleteMetadata(w, _, C);
      }
      e("deleteMetadata", x);
      function De(w, _) {
        for (var C = w.length - 1; C >= 0; --C) {
          var k = w[C],
            ee = k(_);
          if (!te(ee) && !Fo(ee)) {
            if (!Be(ee)) throw new TypeError();
            _ = ee;
          }
        }
        return _;
      }
      function Se(w, _, C, k) {
        for (var ee = w.length - 1; ee >= 0; --ee) {
          var ut = w[ee],
            St = ut(_, C, k);
          if (!te(St) && !Fo(St)) {
            if (!Le(St)) throw new TypeError();
            k = St;
          }
        }
        return k;
      }
      function br(w, _, C) {
        var k = E(w, _, C);
        if (k) return !0;
        var ee = mI(_);
        return Fo(ee) ? !1 : br(w, ee, C);
      }
      function E(w, _, C) {
        var k = jp(_, C, !1);
        return te(k) ? !1 : Ih(k.OrdinaryHasOwnMetadata(w, _, C));
      }
      function P(w, _, C) {
        var k = E(w, _, C);
        if (k) return qe(w, _, C);
        var ee = mI(_);
        if (!Fo(ee)) return P(w, ee, C);
      }
      function qe(w, _, C) {
        var k = jp(_, C, !1);
        if (!te(k)) return k.OrdinaryGetOwnMetadata(w, _, C);
      }
      function ue(w, _, C, k) {
        var ee = jp(C, k, !0);
        ee.OrdinaryDefineOwnMetadata(w, _, C, k);
      }
      function Rr(w, _) {
        var C = Mr(w, _),
          k = mI(w);
        if (k === null) return C;
        var ee = Rr(k, _);
        if (ee.length <= 0) return C;
        if (C.length <= 0) return ee;
        for (var ut = new f(), St = [], fe = 0, U = C; fe < U.length; fe++) {
          var J = U[fe],
            z = ut.has(J);
          z || (ut.add(J), St.push(J));
        }
        for (var Q = 0, ge = ee; Q < ge.length; Q++) {
          var J = ge[Q],
            z = ut.has(J);
          z || (ut.add(J), St.push(J));
        }
        return St;
      }
      function Mr(w, _) {
        var C = jp(w, _, !1);
        return C ? C.OrdinaryOwnMetadataKeys(w, _) : [];
      }
      function Qt(w) {
        if (w === null) return 1;
        switch (typeof w) {
          case "undefined":
            return 0;
          case "boolean":
            return 2;
          case "string":
            return 3;
          case "symbol":
            return 4;
          case "number":
            return 5;
          case "object":
            return w === null ? 1 : 6;
          default:
            return 6;
        }
      }
      function te(w) {
        return w === void 0;
      }
      function Fo(w) {
        return w === null;
      }
      function Sc(w) {
        return typeof w == "symbol";
      }
      function Le(w) {
        return typeof w == "object" ? w !== null : typeof w == "function";
      }
      function de(w, _) {
        switch (Qt(w)) {
          case 0:
            return w;
          case 1:
            return w;
          case 2:
            return w;
          case 3:
            return w;
          case 4:
            return w;
          case 5:
            return w;
        }
        var C = _ === 3 ? "string" : _ === 5 ? "number" : "default",
          k = Pc(w, o);
        if (k !== void 0) {
          var ee = k.call(w, C);
          if (Le(ee)) throw new TypeError();
          return ee;
        }
        return Ec(w, C === "default" ? "number" : C);
      }
      function Ec(w, _) {
        if (_ === "string") {
          var C = w.toString;
          if (oe(C)) {
            var k = C.call(w);
            if (!Le(k)) return k;
          }
          var ee = w.valueOf;
          if (oe(ee)) {
            var k = ee.call(w);
            if (!Le(k)) return k;
          }
        } else {
          var ee = w.valueOf;
          if (oe(ee)) {
            var k = ee.call(w);
            if (!Le(k)) return k;
          }
          var ut = w.toString;
          if (oe(ut)) {
            var k = ut.call(w);
            if (!Le(k)) return k;
          }
        }
        throw new TypeError();
      }
      function Ih(w) {
        return !!w;
      }
      function j(w) {
        return "" + w;
      }
      function He(w) {
        var _ = de(w, 3);
        return Sc(_) ? _ : j(_);
      }
      function M(w) {
        return Array.isArray ? Array.isArray(w) : w instanceof Object ? w instanceof Array : Object.prototype.toString.call(w) === "[object Array]";
      }
      function oe(w) {
        return typeof w == "function";
      }
      function Be(w) {
        return typeof w == "function";
      }
      function jt(w) {
        switch (Qt(w)) {
          case 3:
            return !0;
          case 4:
            return !0;
          default:
            return !1;
        }
      }
      function rt(w, _) {
        return w === _ || w !== w && _ !== _;
      }
      function Pc(w, _) {
        var C = w[_];
        if (C != null) {
          if (!oe(C)) throw new TypeError();
          return C;
        }
      }
      function ra(w) {
        var _ = Pc(w, s);
        if (!oe(_)) throw new TypeError();
        var C = _.call(w);
        if (!Le(C)) throw new TypeError();
        return C;
      }
      function CP(w) {
        return w.value;
      }
      function xP(w) {
        var _ = w.next();
        return _.done ? !1 : _;
      }
      function DP(w) {
        var _ = w.return;
        _ && _.call(w);
      }
      function mI(w) {
        var _ = Object.getPrototypeOf(w);
        if (typeof w != "function" || w === p || _ !== p) return _;
        var C = w.prototype,
          k = C && Object.getPrototypeOf(C);
        if (k == null || k === Object.prototype) return _;
        var ee = k.constructor;
        return typeof ee != "function" || ee === w ? _ : ee;
      }
      function yj() {
        var w;
        !te(H) && typeof t.Reflect < "u" && !(H in t.Reflect) && typeof t.Reflect.defineMetadata == "function" && (w = Ij(t.Reflect));
        var _,
          C,
          k,
          ee = new h(),
          ut = {
            registerProvider: St,
            getProvider: U,
            setProvider: z
          };
        return ut;
        function St(Q) {
          if (!Object.isExtensible(ut)) throw new Error("Cannot add provider to a frozen registry.");
          switch (!0) {
            case w === Q:
              break;
            case te(_):
              _ = Q;
              break;
            case _ === Q:
              break;
            case te(C):
              C = Q;
              break;
            case C === Q:
              break;
            default:
              k === void 0 && (k = new f()), k.add(Q);
              break;
          }
        }
        function fe(Q, ge) {
          if (!te(_)) {
            if (_.isProviderFor(Q, ge)) return _;
            if (!te(C)) {
              if (C.isProviderFor(Q, ge)) return _;
              if (!te(k)) for (var Ge = ra(k);;) {
                var lt = xP(Ge);
                if (!lt) return;
                var Rn = CP(lt);
                if (Rn.isProviderFor(Q, ge)) return DP(Ge), Rn;
              }
            }
          }
          if (!te(w) && w.isProviderFor(Q, ge)) return w;
        }
        function U(Q, ge) {
          var Ge = ee.get(Q),
            lt;
          return te(Ge) || (lt = Ge.get(ge)), te(lt) && (lt = fe(Q, ge), te(lt) || (te(Ge) && (Ge = new d(), ee.set(Q, Ge)), Ge.set(ge, lt))), lt;
        }
        function J(Q) {
          if (te(Q)) throw new TypeError();
          return _ === Q || C === Q || !te(k) && k.has(Q);
        }
        function z(Q, ge, Ge) {
          if (!J(Ge)) throw new Error("Metadata provider not registered.");
          var lt = U(Q, ge);
          if (lt !== Ge) {
            if (!te(lt)) return !1;
            var Rn = ee.get(Q);
            te(Rn) && (Rn = new d(), ee.set(Q, Rn)), Rn.set(ge, Ge);
          }
          return !0;
        }
      }
      function bj() {
        var w;
        return !te(H) && Le(t.Reflect) && Object.isExtensible(t.Reflect) && (w = t.Reflect[H]), te(w) && (w = yj()), !te(H) && Le(t.Reflect) && Object.isExtensible(t.Reflect) && Object.defineProperty(t.Reflect, H, {
          enumerable: !1,
          configurable: !1,
          writable: !1,
          value: w
        }), w;
      }
      function vj(w) {
        var _ = new h(),
          C = {
            isProviderFor: function (J, z) {
              var Q = _.get(J);
              return te(Q) ? !1 : Q.has(z);
            },
            OrdinaryDefineOwnMetadata: St,
            OrdinaryHasOwnMetadata: ee,
            OrdinaryGetOwnMetadata: ut,
            OrdinaryOwnMetadataKeys: fe,
            OrdinaryDeleteMetadata: U
          };
        return b.registerProvider(C), C;
        function k(J, z, Q) {
          var ge = _.get(J),
            Ge = !1;
          if (te(ge)) {
            if (!Q) return;
            ge = new d(), _.set(J, ge), Ge = !0;
          }
          var lt = ge.get(z);
          if (te(lt)) {
            if (!Q) return;
            if (lt = new d(), ge.set(z, lt), !w.setProvider(J, z, C)) throw ge.delete(z), Ge && _.delete(J), new Error("Wrong provider for target.");
          }
          return lt;
        }
        function ee(J, z, Q) {
          var ge = k(z, Q, !1);
          return te(ge) ? !1 : Ih(ge.has(J));
        }
        function ut(J, z, Q) {
          var ge = k(z, Q, !1);
          if (!te(ge)) return ge.get(J);
        }
        function St(J, z, Q, ge) {
          var Ge = k(Q, ge, !0);
          Ge.set(J, z);
        }
        function fe(J, z) {
          var Q = [],
            ge = k(J, z, !1);
          if (te(ge)) return Q;
          for (var Ge = ge.keys(), lt = ra(Ge), Rn = 0;;) {
            var LP = xP(lt);
            if (!LP) return Q.length = Rn, Q;
            var Sj = CP(LP);
            try {
              Q[Rn] = Sj;
            } catch (Ej) {
              try {
                DP(lt);
              } finally {
                throw Ej;
              }
            }
            Rn++;
          }
        }
        function U(J, z, Q) {
          var ge = k(z, Q, !1);
          if (te(ge) || !ge.delete(J)) return !1;
          if (ge.size === 0) {
            var Ge = _.get(z);
            te(Ge) || (Ge.delete(Q), Ge.size === 0 && _.delete(Ge));
          }
          return !0;
        }
      }
      function Ij(w) {
        var _ = w.defineMetadata,
          C = w.hasOwnMetadata,
          k = w.getOwnMetadata,
          ee = w.getOwnMetadataKeys,
          ut = w.deleteMetadata,
          St = new h(),
          fe = {
            isProviderFor: function (U, J) {
              var z = St.get(U);
              return te(z) ? ee(U, J).length ? (te(z) && (z = new f(), St.set(U, z)), z.add(J), !0) : !1 : z.has(J);
            },
            OrdinaryDefineOwnMetadata: _,
            OrdinaryHasOwnMetadata: C,
            OrdinaryGetOwnMetadata: k,
            OrdinaryOwnMetadataKeys: ee,
            OrdinaryDeleteMetadata: ut
          };
        return fe;
      }
      function jp(w, _, C) {
        var k = b.getProvider(w, _);
        if (!te(k)) return k;
        if (C) {
          if (b.setProvider(w, _, A)) return A;
          throw new Error("Illegal state.");
        }
      }
      function wj() {
        var w = {},
          _ = [],
          C = function () {
            function fe(U, J, z) {
              this._index = 0, this._keys = U, this._values = J, this._selector = z;
            }
            return fe.prototype["@@iterator"] = function () {
              return this;
            }, fe.prototype[s] = function () {
              return this;
            }, fe.prototype.next = function () {
              var U = this._index;
              if (U >= 0 && U < this._keys.length) {
                var J = this._selector(this._keys[U], this._values[U]);
                return U + 1 >= this._keys.length ? (this._index = -1, this._keys = _, this._values = _) : this._index++, {
                  value: J,
                  done: !1
                };
              }
              return {
                value: void 0,
                done: !0
              };
            }, fe.prototype.throw = function (U) {
              throw this._index >= 0 && (this._index = -1, this._keys = _, this._values = _), U;
            }, fe.prototype.return = function (U) {
              return this._index >= 0 && (this._index = -1, this._keys = _, this._values = _), {
                value: U,
                done: !0
              };
            }, fe;
          }(),
          k = function () {
            function fe() {
              this._keys = [], this._values = [], this._cacheKey = w, this._cacheIndex = -2;
            }
            return Object.defineProperty(fe.prototype, "size", {
              get: function () {
                return this._keys.length;
              },
              enumerable: !0,
              configurable: !0
            }), fe.prototype.has = function (U) {
              return this._find(U, !1) >= 0;
            }, fe.prototype.get = function (U) {
              var J = this._find(U, !1);
              return J >= 0 ? this._values[J] : void 0;
            }, fe.prototype.set = function (U, J) {
              var z = this._find(U, !0);
              return this._values[z] = J, this;
            }, fe.prototype.delete = function (U) {
              var J = this._find(U, !1);
              if (J >= 0) {
                for (var z = this._keys.length, Q = J + 1; Q < z; Q++) this._keys[Q - 1] = this._keys[Q], this._values[Q - 1] = this._values[Q];
                return this._keys.length--, this._values.length--, rt(U, this._cacheKey) && (this._cacheKey = w, this._cacheIndex = -2), !0;
              }
              return !1;
            }, fe.prototype.clear = function () {
              this._keys.length = 0, this._values.length = 0, this._cacheKey = w, this._cacheIndex = -2;
            }, fe.prototype.keys = function () {
              return new C(this._keys, this._values, ee);
            }, fe.prototype.values = function () {
              return new C(this._keys, this._values, ut);
            }, fe.prototype.entries = function () {
              return new C(this._keys, this._values, St);
            }, fe.prototype["@@iterator"] = function () {
              return this.entries();
            }, fe.prototype[s] = function () {
              return this.entries();
            }, fe.prototype._find = function (U, J) {
              if (!rt(this._cacheKey, U)) {
                this._cacheIndex = -1;
                for (var z = 0; z < this._keys.length; z++) if (rt(this._keys[z], U)) {
                  this._cacheIndex = z;
                  break;
                }
              }
              return this._cacheIndex < 0 && J && (this._cacheIndex = this._keys.length, this._keys.push(U), this._values.push(void 0)), this._cacheIndex;
            }, fe;
          }();
        return k;
        function ee(fe, U) {
          return fe;
        }
        function ut(fe, U) {
          return U;
        }
        function St(fe, U) {
          return [fe, U];
        }
      }
      function Aj() {
        var w = function () {
          function _() {
            this._map = new d();
          }
          return Object.defineProperty(_.prototype, "size", {
            get: function () {
              return this._map.size;
            },
            enumerable: !0,
            configurable: !0
          }), _.prototype.has = function (C) {
            return this._map.has(C);
          }, _.prototype.add = function (C) {
            return this._map.set(C, C), this;
          }, _.prototype.delete = function (C) {
            return this._map.delete(C);
          }, _.prototype.clear = function () {
            this._map.clear();
          }, _.prototype.keys = function () {
            return this._map.keys();
          }, _.prototype.values = function () {
            return this._map.keys();
          }, _.prototype.entries = function () {
            return this._map.entries();
          }, _.prototype["@@iterator"] = function () {
            return this.keys();
          }, _.prototype[s] = function () {
            return this.keys();
          }, _;
        }();
        return w;
      }
      function _j() {
        var w = 16,
          _ = l.create(),
          C = k();
        return function () {
          function U() {
            this._key = k();
          }
          return U.prototype.has = function (J) {
            var z = ee(J, !1);
            return z !== void 0 ? l.has(z, this._key) : !1;
          }, U.prototype.get = function (J) {
            var z = ee(J, !1);
            return z !== void 0 ? l.get(z, this._key) : void 0;
          }, U.prototype.set = function (J, z) {
            var Q = ee(J, !0);
            return Q[this._key] = z, this;
          }, U.prototype.delete = function (J) {
            var z = ee(J, !1);
            return z !== void 0 ? delete z[this._key] : !1;
          }, U.prototype.clear = function () {
            this._key = k();
          }, U;
        }();
        function k() {
          var U;
          do U = "@@WeakMap@@" + fe(); while (l.has(_, U));
          return _[U] = !0, U;
        }
        function ee(U, J) {
          if (!n.call(U, C)) {
            if (!J) return;
            Object.defineProperty(U, C, {
              value: l.create()
            });
          }
          return U[C];
        }
        function ut(U, J) {
          for (var z = 0; z < J; ++z) U[z] = Math.random() * 255 | 0;
          return U;
        }
        function St(U) {
          return typeof Uint8Array == "function" ? typeof crypto < "u" ? crypto.getRandomValues(new Uint8Array(U)) : typeof msCrypto < "u" ? msCrypto.getRandomValues(new Uint8Array(U)) : ut(new Uint8Array(U), U) : ut(new Array(U), U);
        }
        function fe() {
          var U = St(w);
          U[6] = U[6] & 79 | 64, U[8] = U[8] & 191 | 128;
          for (var J = "", z = 0; z < w; ++z) {
            var Q = U[z];
            (z === 4 || z === 6 || z === 8) && (J += "-"), Q < 16 && (J += "0"), J += Q.toString(16).toLowerCase();
          }
          return J;
        }
      }
      function HI(w) {
        return w.__ = void 0, delete w.__, w;
      }
    });
  })(gL || (gL = {}));
});
var m$ = y((kce, Dd) => {
  var f$ = {};
  f$.__wbindgen_placeholder__ = Dd.exports;
  var jn,
    {
      TextDecoder: B9
    } = require("util"),
    h$ = new B9("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
  h$.decode();
  var PH = null;
  function EA() {
    return (PH === null || PH.buffer !== jn.memory.buffer) && (PH = new Uint8Array(jn.memory.buffer)), PH;
  }
  function U9(r, e) {
    return h$.decode(EA().subarray(r, r + e));
  }
  var _A = 0;
  function d$(r, e) {
    let t = e(r.length * 1);
    return EA().set(r, t / 1), _A = r.length, t;
  }
  var SA = class r {
    static __wrap(e) {
      let t = Object.create(r.prototype);
      return t.ptr = e, t;
    }
    __destroy_into_raw() {
      let e = this.ptr;
      return this.ptr = 0, e;
    }
    free() {
      let e = this.__destroy_into_raw();
      jn.__wbg_hasher_free(e);
    }
    constructor() {
      var e = jn.hasher_new();
      return r.__wrap(e);
    }
    update(e) {
      var t = d$(e, jn.__wbindgen_malloc),
        n = _A;
      jn.hasher_update(this.ptr, t, n);
    }
    digest(e) {
      try {
        var t = d$(e, jn.__wbindgen_malloc),
          n = _A;
        jn.hasher_digest(this.ptr, t, n);
      } finally {
        e.set(EA().subarray(t / 1, t / 1 + n)), jn.__wbindgen_free(t, n * 1);
      }
    }
  };
  Dd.exports.Hasher = SA;
  Dd.exports.__wbindgen_throw = function (r, e) {
    throw new Error(U9(r, e));
  };
  var W9 = require("path").join(__dirname, "chromehash_bg.wasm"),
    j9 = require("fs").readFileSync(W9),
    V9 = new WebAssembly.Module(j9),
    q9 = new WebAssembly.Instance(V9, f$);
  jn = q9.exports;
  Dd.exports.__wasm = jn;
});
var I$ = y(Li => {
  "use strict";

  Object.defineProperty(Li, "__esModule", {
    value: !0
  });
  Li.shaHashFile = Li.hashFile = Li.shaHash = Li.hash = void 0;
  var y$ = m$(),
    b$ = require("fs"),
    H$ = require("string_decoder"),
    v$ = require("crypto"),
    xH = Buffer.alloc(4 * 5),
    G9 = r => {
      let e = new y$.Hasher();
      return e.update(J9(r)), e.digest(xH), e.free(), xH.toString("hex");
    };
  Li.hash = G9;
  var K9 = r => {
    let e = (0, v$.createHash)("sha256");
    return e.update(Y9(r)), e.digest("hex");
  };
  Li.shaHash = K9;
  var X9 = async (r, e = 4096) => {
    e % 2 === 1 && e++;
    let t = Buffer.alloc(e),
      n = new y$.Hasher(),
      i;
    try {
      i = await b$.promises.open(r, "r");
      let o = await i.read(t, 0, t.length, null),
        s = t.slice(0, o.bytesRead);
      if (LH(s)) for (n.update(s.slice(2)); o.bytesRead === t.length;) o = await i.read(t, 0, t.length, null), n.update(t.slice(0, o.bytesRead));else if (TH(s)) for (n.update(s.slice(2).swap16()); o.bytesRead === t.length;) o = await i.read(t, 0, t.length, null), n.update(t.slice(0, o.bytesRead).swap16());else if (DH(s)) {
        let a = new H$.StringDecoder("utf8");
        for (n.update(Buffer.from(a.write(s.slice(3)), "utf16le")); o.bytesRead === t.length;) o = await i.read(t, 0, t.length, null), n.update(Buffer.from(a.write(t.slice(0, o.bytesRead)), "utf16le"));
      } else {
        let a = new H$.StringDecoder("utf8");
        for (n.update(Buffer.from(a.write(s), "utf16le")); o.bytesRead === t.length;) o = await i.read(t, 0, t.length, null), n.update(Buffer.from(a.write(t.slice(0, o.bytesRead)), "utf16le"));
      }
      return n.digest(xH), xH.toString("hex");
    } finally {
      n.free(), i !== void 0 && (await i.close());
    }
  };
  Li.hashFile = X9;
  var CH = {
      stream: !0
    },
    z9 = async (r, e = 4096) => {
      e % 2 === 1 && e++;
      let t = Buffer.alloc(e),
        n = (0, v$.createHash)("sha256"),
        i;
      try {
        i = await b$.promises.open(r, "r");
        let o = await i.read(t, 0, t.length, null),
          s = t.slice(0, o.bytesRead);
        if (LH(s)) {
          let a = new TextDecoder("utf-16le");
          for (n.update(a.decode(s.slice(2), CH)); o.bytesRead > 0;) o = await i.read(t, 0, t.length, null), n.update(a.decode(t.slice(0, o.bytesRead), CH));
        } else if (TH(s)) {
          let a = new TextDecoder("utf-16be");
          for (n.update(a.decode(s.slice(2), CH)); o.bytesRead > 0;) o = await i.read(t, 0, t.length, null), n.update(a.decode(t.slice(0, o.bytesRead), CH));
        } else if (DH(s)) for (n.update(s.slice(3)); o.bytesRead > 0;) o = await i.read(t, 0, t.length, null), n.update(t.slice(0, o.bytesRead));else for (n.update(s); o.bytesRead > 0;) o = await i.read(t, 0, t.length, null), n.update(t.slice(0, o.bytesRead));
        return n.digest("hex");
      } finally {
        await i?.close();
      }
    };
  Li.shaHashFile = z9;
  var DH = r => r.length >= 3 && r[0] === 239 && r[1] === 187 && r[2] === 191,
    LH = r => r.length >= 2 && r[0] === 255 && r[1] === 254,
    TH = r => r.length >= 2 && r[0] === 254 && r[1] === 255,
    J9 = r => DH(r) ? g$(r.slice(3)) : LH(r) ? r.slice(2) : TH(r) ? r.slice(2).swap16() : g$(r),
    Y9 = r => DH(r) ? r.slice(3) : LH(r) ? new TextEncoder().encode(new TextDecoder("utf-16le").decode(r.slice(2))) : TH(r) ? new TextEncoder().encode(new TextDecoder("utf-16be").decode(r.slice(2))) : r,
    g$ = r => Buffer.from(r.toString("utf8"), "utf16le");
});