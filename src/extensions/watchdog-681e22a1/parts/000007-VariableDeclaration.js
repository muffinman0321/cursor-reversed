var Ls = g(se => {
    "use strict";

    var Lp = se && se.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      jp = se && se.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Fp = se && se.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && Lp(e, t, n);
        return jp(e, t), e;
      },
      Up = se && se.__awaiter || function (t, e, n, r) {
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
      qp = se && se.__generator || function (t, e) {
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
    Object.defineProperty(se, "__esModule", {
      value: !0
    });
    se.resolve = void 0;
    var Gp = Fp(Y()),
      Mn = ce(),
      Wp = oi(),
      Ms = xs(),
      pi = Gt(),
      ks = ui(),
      Vp = Xr(),
      $p = Rs(),
      hi = function (t) {
        return function (e) {
          e.parentContext.setCurrentRequest(e);
          var n = e.bindings,
            r = e.childRequests,
            i = e.target && e.target.isArray(),
            o = !e.parentRequest || !e.parentRequest.target || !e.target || !e.parentRequest.target.matchesArray(e.target.serviceIdentifier);
          if (i && o) return r.map(function (u) {
            var c = hi(t);
            return c(u);
          });
          if (e.target.isOptional() && n.length === 0) return;
          var s = n[0];
          return zp(t, e, s);
        };
      },
      Hp = function (t, e) {
        var n = (0, ks.getFactoryDetails)(t);
        return (0, Vp.tryAndThrowErrorIfStackOverflow)(function () {
          return n.factory.bind(t)(e);
        }, function () {
          return new Error(Gp.CIRCULAR_DEPENDENCY_IN_FACTORY(n.factoryType, e.currentRequest.serviceIdentifier.toString()));
        });
      },
      Kp = function (t, e, n) {
        var r,
          i = e.childRequests;
        switch ((0, ks.ensureFullyBound)(n), n.type) {
          case Mn.BindingTypeEnum.ConstantValue:
          case Mn.BindingTypeEnum.Function:
            r = n.cache;
            break;
          case Mn.BindingTypeEnum.Constructor:
            r = n.implementationType;
            break;
          case Mn.BindingTypeEnum.Instance:
            r = (0, $p.resolveInstance)(n, n.implementationType, i, hi(t));
            break;
          default:
            r = Hp(n, e.parentContext);
        }
        return r;
      },
      Yp = function (t, e, n) {
        var r = (0, Ms.tryGetFromScope)(t, e);
        return r !== null || (r = n(), (0, Ms.saveToScope)(t, e, r)), r;
      },
      zp = function (t, e, n) {
        return Yp(t, n, function () {
          var r = Kp(t, e, n);
          return (0, pi.isPromise)(r) ? r = r.then(function (i) {
            return Ds(e, n, i);
          }) : r = Ds(e, n, r), r;
        });
      };
    function Ds(t, e, n) {
      var r = Jp(t.parentContext, e, n),
        i = Zp(t.parentContext.container),
        o,
        s = i.next();
      do {
        o = s.value;
        var u = t.parentContext,
          c = t.serviceIdentifier,
          a = Qp(o, c);
        (0, pi.isPromise)(r) ? r = Bs(a, u, r) : r = Xp(a, u, r), s = i.next();
      } while (s.done !== !0 && !(0, Wp.getBindingDictionary)(o).hasKey(t.serviceIdentifier));
      return r;
    }
    var Jp = function (t, e, n) {
        var r;
        return typeof e.onActivation == "function" ? r = e.onActivation(t, n) : r = n, r;
      },
      Xp = function (t, e, n) {
        for (var r = t.next(); !r.done;) {
          if (n = r.value(e, n), (0, pi.isPromise)(n)) return Bs(t, e, n);
          r = t.next();
        }
        return n;
      },
      Bs = function (t, e, n) {
        return Up(void 0, void 0, void 0, function () {
          var r, i;
          return qp(this, function (o) {
            switch (o.label) {
              case 0:
                return [4, n];
              case 1:
                r = o.sent(), i = t.next(), o.label = 2;
              case 2:
                return i.done ? [3, 4] : [4, i.value(e, r)];
              case 3:
                return r = o.sent(), i = t.next(), [3, 2];
              case 4:
                return [2, r];
            }
          });
        });
      },
      Qp = function (t, e) {
        var n = t._activations;
        return n.hasKey(e) ? n.get(e).values() : [].values();
      },
      Zp = function (t) {
        for (var e = [t], n = t.parent; n !== null;) e.push(n), n = n.parent;
        var r = function () {
            var o = e.pop();
            return o !== void 0 ? {
              done: !1,
              value: o
            } : {
              done: !0,
              value: void 0
            };
          },
          i = {
            next: r
          };
        return i;
      };
    function eh(t) {
      var e = hi(t.plan.rootRequest.requestScope);
      return e(t.plan.rootRequest);
    }
    se.resolve = eh;
  });
  var gi = g(J => {
    "use strict";

    var th = J && J.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      nh = J && J.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      rh = J && J.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && th(e, t, n);
        return nh(e, t), e;
      };
    Object.defineProperty(J, "__esModule", {
      value: !0
    });
    J.typeConstraint = J.namedConstraint = J.taggedConstraint = J.traverseAncerstors = void 0;
    var ih = rh(U()),
      oh = ye(),
      js = function (t, e) {
        var n = t.parentRequest;
        return n !== null ? e(n) ? !0 : js(n, e) : !1;
      };
    J.traverseAncerstors = js;
    var Fs = function (t) {
      return function (e) {
        var n = function (r) {
          return r !== null && r.target !== null && r.target.matchesTag(t)(e);
        };
        return n.metaData = new oh.Metadata(t, e), n;
      };
    };
    J.taggedConstraint = Fs;
    var sh = Fs(ih.NAMED_TAG);
    J.namedConstraint = sh;
    var ah = function (t) {
      return function (e) {
        var n = null;
        if (e !== null) if (n = e.bindings[0], typeof t == "string") {
          var r = n.serviceIdentifier;
          return r === t;
        } else {
          var i = e.bindings[0].implementationType;
          return t === i;
        }
        return !1;
      };
    };
    J.typeConstraint = ah;
  });
  var kn = g(Dn => {
    "use strict";

    Object.defineProperty(Dn, "__esModule", {
      value: !0
    });
    Dn.BindingWhenSyntax = void 0;
    var ee = Bn(),
      W = gi(),
      uh = function () {
        function t(e) {
          this._binding = e;
        }
        return t.prototype.when = function (e) {
          return this._binding.constraint = e, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenTargetNamed = function (e) {
          return this._binding.constraint = (0, W.namedConstraint)(e), new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenTargetIsDefault = function () {
          return this._binding.constraint = function (e) {
            if (e === null) return !1;
            var n = e.target !== null && !e.target.isNamed() && !e.target.isTagged();
            return n;
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenTargetTagged = function (e, n) {
          return this._binding.constraint = (0, W.taggedConstraint)(e)(n), new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenInjectedInto = function (e) {
          return this._binding.constraint = function (n) {
            return n !== null && (0, W.typeConstraint)(e)(n.parentRequest);
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenParentNamed = function (e) {
          return this._binding.constraint = function (n) {
            return n !== null && (0, W.namedConstraint)(e)(n.parentRequest);
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenParentTagged = function (e, n) {
          return this._binding.constraint = function (r) {
            return r !== null && (0, W.taggedConstraint)(e)(n)(r.parentRequest);
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenAnyAncestorIs = function (e) {
          return this._binding.constraint = function (n) {
            return n !== null && (0, W.traverseAncerstors)(n, (0, W.typeConstraint)(e));
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenNoAncestorIs = function (e) {
          return this._binding.constraint = function (n) {
            return n !== null && !(0, W.traverseAncerstors)(n, (0, W.typeConstraint)(e));
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenAnyAncestorNamed = function (e) {
          return this._binding.constraint = function (n) {
            return n !== null && (0, W.traverseAncerstors)(n, (0, W.namedConstraint)(e));
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenNoAncestorNamed = function (e) {
          return this._binding.constraint = function (n) {
            return n !== null && !(0, W.traverseAncerstors)(n, (0, W.namedConstraint)(e));
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenAnyAncestorTagged = function (e, n) {
          return this._binding.constraint = function (r) {
            return r !== null && (0, W.traverseAncerstors)(r, (0, W.taggedConstraint)(e)(n));
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenNoAncestorTagged = function (e, n) {
          return this._binding.constraint = function (r) {
            return r !== null && !(0, W.traverseAncerstors)(r, (0, W.taggedConstraint)(e)(n));
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenAnyAncestorMatches = function (e) {
          return this._binding.constraint = function (n) {
            return n !== null && (0, W.traverseAncerstors)(n, e);
          }, new ee.BindingOnSyntax(this._binding);
        }, t.prototype.whenNoAncestorMatches = function (e) {
          return this._binding.constraint = function (n) {
            return n !== null && !(0, W.traverseAncerstors)(n, e);
          }, new ee.BindingOnSyntax(this._binding);
        }, t;
      }();
    Dn.BindingWhenSyntax = uh;
  });
  var Bn = g(Ln => {
    "use strict";

    Object.defineProperty(Ln, "__esModule", {
      value: !0
    });
    Ln.BindingOnSyntax = void 0;
    var Us = kn(),
      ch = function () {
        function t(e) {
          this._binding = e;
        }
        return t.prototype.onActivation = function (e) {
          return this._binding.onActivation = e, new Us.BindingWhenSyntax(this._binding);
        }, t.prototype.onDeactivation = function (e) {
          return this._binding.onDeactivation = e, new Us.BindingWhenSyntax(this._binding);
        }, t;
      }();
    Ln.BindingOnSyntax = ch;
  });
  var mi = g(jn => {
    "use strict";

    Object.defineProperty(jn, "__esModule", {
      value: !0
    });
    jn.BindingWhenOnSyntax = void 0;
    var lh = Bn(),
      fh = kn(),
      dh = function () {
        function t(e) {
          this._binding = e, this._bindingWhenSyntax = new fh.BindingWhenSyntax(this._binding), this._bindingOnSyntax = new lh.BindingOnSyntax(this._binding);
        }
        return t.prototype.when = function (e) {
          return this._bindingWhenSyntax.when(e);
        }, t.prototype.whenTargetNamed = function (e) {
          return this._bindingWhenSyntax.whenTargetNamed(e);
        }, t.prototype.whenTargetIsDefault = function () {
          return this._bindingWhenSyntax.whenTargetIsDefault();
        }, t.prototype.whenTargetTagged = function (e, n) {
          return this._bindingWhenSyntax.whenTargetTagged(e, n);
        }, t.prototype.whenInjectedInto = function (e) {
          return this._bindingWhenSyntax.whenInjectedInto(e);
        }, t.prototype.whenParentNamed = function (e) {
          return this._bindingWhenSyntax.whenParentNamed(e);
        }, t.prototype.whenParentTagged = function (e, n) {
          return this._bindingWhenSyntax.whenParentTagged(e, n);
        }, t.prototype.whenAnyAncestorIs = function (e) {
          return this._bindingWhenSyntax.whenAnyAncestorIs(e);
        }, t.prototype.whenNoAncestorIs = function (e) {
          return this._bindingWhenSyntax.whenNoAncestorIs(e);
        }, t.prototype.whenAnyAncestorNamed = function (e) {
          return this._bindingWhenSyntax.whenAnyAncestorNamed(e);
        }, t.prototype.whenAnyAncestorTagged = function (e, n) {
          return this._bindingWhenSyntax.whenAnyAncestorTagged(e, n);
        }, t.prototype.whenNoAncestorNamed = function (e) {
          return this._bindingWhenSyntax.whenNoAncestorNamed(e);
        }, t.prototype.whenNoAncestorTagged = function (e, n) {
          return this._bindingWhenSyntax.whenNoAncestorTagged(e, n);
        }, t.prototype.whenAnyAncestorMatches = function (e) {
          return this._bindingWhenSyntax.whenAnyAncestorMatches(e);
        }, t.prototype.whenNoAncestorMatches = function (e) {
          return this._bindingWhenSyntax.whenNoAncestorMatches(e);
        }, t.prototype.onActivation = function (e) {
          return this._bindingOnSyntax.onActivation(e);
        }, t.prototype.onDeactivation = function (e) {
          return this._bindingOnSyntax.onDeactivation(e);
        }, t;
      }();
    jn.BindingWhenOnSyntax = dh;
  });
  var qs = g(Fn => {
    "use strict";

    Object.defineProperty(Fn, "__esModule", {
      value: !0
    });
    Fn.BindingInSyntax = void 0;
    var yi = ce(),
      _i = mi(),
      ph = function () {
        function t(e) {
          this._binding = e;
        }
        return t.prototype.inRequestScope = function () {
          return this._binding.scope = yi.BindingScopeEnum.Request, new _i.BindingWhenOnSyntax(this._binding);
        }, t.prototype.inSingletonScope = function () {
          return this._binding.scope = yi.BindingScopeEnum.Singleton, new _i.BindingWhenOnSyntax(this._binding);
        }, t.prototype.inTransientScope = function () {
          return this._binding.scope = yi.BindingScopeEnum.Transient, new _i.BindingWhenOnSyntax(this._binding);
        }, t;
      }();
    Fn.BindingInSyntax = ph;
  });
  var Gs = g(Un => {
    "use strict";

    Object.defineProperty(Un, "__esModule", {
      value: !0
    });
    Un.BindingInWhenOnSyntax = void 0;
    var hh = qs(),
      gh = Bn(),
      mh = kn(),
      yh = function () {
        function t(e) {
          this._binding = e, this._bindingWhenSyntax = new mh.BindingWhenSyntax(this._binding), this._bindingOnSyntax = new gh.BindingOnSyntax(this._binding), this._bindingInSyntax = new hh.BindingInSyntax(e);
        }
        return t.prototype.inRequestScope = function () {
          return this._bindingInSyntax.inRequestScope();
        }, t.prototype.inSingletonScope = function () {
          return this._bindingInSyntax.inSingletonScope();
        }, t.prototype.inTransientScope = function () {
          return this._bindingInSyntax.inTransientScope();
        }, t.prototype.when = function (e) {
          return this._bindingWhenSyntax.when(e);
        }, t.prototype.whenTargetNamed = function (e) {
          return this._bindingWhenSyntax.whenTargetNamed(e);
        }, t.prototype.whenTargetIsDefault = function () {
          return this._bindingWhenSyntax.whenTargetIsDefault();
        }, t.prototype.whenTargetTagged = function (e, n) {
          return this._bindingWhenSyntax.whenTargetTagged(e, n);
        }, t.prototype.whenInjectedInto = function (e) {
          return this._bindingWhenSyntax.whenInjectedInto(e);
        }, t.prototype.whenParentNamed = function (e) {
          return this._bindingWhenSyntax.whenParentNamed(e);
        }, t.prototype.whenParentTagged = function (e, n) {
          return this._bindingWhenSyntax.whenParentTagged(e, n);
        }, t.prototype.whenAnyAncestorIs = function (e) {
          return this._bindingWhenSyntax.whenAnyAncestorIs(e);
        }, t.prototype.whenNoAncestorIs = function (e) {
          return this._bindingWhenSyntax.whenNoAncestorIs(e);
        }, t.prototype.whenAnyAncestorNamed = function (e) {
          return this._bindingWhenSyntax.whenAnyAncestorNamed(e);
        }, t.prototype.whenAnyAncestorTagged = function (e, n) {
          return this._bindingWhenSyntax.whenAnyAncestorTagged(e, n);
        }, t.prototype.whenNoAncestorNamed = function (e) {
          return this._bindingWhenSyntax.whenNoAncestorNamed(e);
        }, t.prototype.whenNoAncestorTagged = function (e, n) {
          return this._bindingWhenSyntax.whenNoAncestorTagged(e, n);
        }, t.prototype.whenAnyAncestorMatches = function (e) {
          return this._bindingWhenSyntax.whenAnyAncestorMatches(e);
        }, t.prototype.whenNoAncestorMatches = function (e) {
          return this._bindingWhenSyntax.whenNoAncestorMatches(e);
        }, t.prototype.onActivation = function (e) {
          return this._bindingOnSyntax.onActivation(e);
        }, t.prototype.onDeactivation = function (e) {
          return this._bindingOnSyntax.onDeactivation(e);
        }, t;
      }();
    Un.BindingInWhenOnSyntax = yh;
  });
  var $s = g(Ce => {
    "use strict";

    var _h = Ce && Ce.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      vh = Ce && Ce.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      bh = Ce && Ce.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && _h(e, t, n);
        return vh(e, t), e;
      };
    Object.defineProperty(Ce, "__esModule", {
      value: !0
    });
    Ce.BindingToSyntax = void 0;
    var Ws = bh(Y()),
      te = ce(),
      Vs = Gs(),
      vt = mi(),
      wh = function () {
        function t(e) {
          this._binding = e;
        }
        return t.prototype.to = function (e) {
          return this._binding.type = te.BindingTypeEnum.Instance, this._binding.implementationType = e, new Vs.BindingInWhenOnSyntax(this._binding);
        }, t.prototype.toSelf = function () {
          if (typeof this._binding.serviceIdentifier != "function") throw new Error("" + Ws.INVALID_TO_SELF_VALUE);
          var e = this._binding.serviceIdentifier;
          return this.to(e);
        }, t.prototype.toConstantValue = function (e) {
          return this._binding.type = te.BindingTypeEnum.ConstantValue, this._binding.cache = e, this._binding.dynamicValue = null, this._binding.implementationType = null, this._binding.scope = te.BindingScopeEnum.Singleton, new vt.BindingWhenOnSyntax(this._binding);
        }, t.prototype.toDynamicValue = function (e) {
          return this._binding.type = te.BindingTypeEnum.DynamicValue, this._binding.cache = null, this._binding.dynamicValue = e, this._binding.implementationType = null, new Vs.BindingInWhenOnSyntax(this._binding);
        }, t.prototype.toConstructor = function (e) {
          return this._binding.type = te.BindingTypeEnum.Constructor, this._binding.implementationType = e, this._binding.scope = te.BindingScopeEnum.Singleton, new vt.BindingWhenOnSyntax(this._binding);
        }, t.prototype.toFactory = function (e) {
          return this._binding.type = te.BindingTypeEnum.Factory, this._binding.factory = e, this._binding.scope = te.BindingScopeEnum.Singleton, new vt.BindingWhenOnSyntax(this._binding);
        }, t.prototype.toFunction = function (e) {
          if (typeof e != "function") throw new Error(Ws.INVALID_FUNCTION_BINDING);
          var n = this.toConstantValue(e);
          return this._binding.type = te.BindingTypeEnum.Function, this._binding.scope = te.BindingScopeEnum.Singleton, n;
        }, t.prototype.toAutoFactory = function (e) {
          return this._binding.type = te.BindingTypeEnum.Factory, this._binding.factory = function (n) {
            var r = function () {
              return n.container.get(e);
            };
            return r;
          }, this._binding.scope = te.BindingScopeEnum.Singleton, new vt.BindingWhenOnSyntax(this._binding);
        }, t.prototype.toAutoNamedFactory = function (e) {
          return this._binding.type = te.BindingTypeEnum.Factory, this._binding.factory = function (n) {
            return function (r) {
              return n.container.getNamed(e, r);
            };
          }, new vt.BindingWhenOnSyntax(this._binding);
        }, t.prototype.toProvider = function (e) {
          return this._binding.type = te.BindingTypeEnum.Provider, this._binding.provider = e, this._binding.scope = te.BindingScopeEnum.Singleton, new vt.BindingWhenOnSyntax(this._binding);
        }, t.prototype.toService = function (e) {
          this.toDynamicValue(function (n) {
            return n.container.get(e);
          });
        }, t;
      }();
    Ce.BindingToSyntax = wh;
  });
  var Hs = g(qn => {
    "use strict";

    Object.defineProperty(qn, "__esModule", {
      value: !0
    });
    qn.ContainerSnapshot = void 0;
    var Sh = function () {
      function t() {}
      return t.of = function (e, n, r, i, o) {
        var s = new t();
        return s.bindings = e, s.middleware = n, s.deactivations = i, s.activations = r, s.moduleActivationStore = o, s;
      }, t;
    }();
    qn.ContainerSnapshot = Sh;
  });
  var Ks = g(Gn => {
    "use strict";

    Object.defineProperty(Gn, "__esModule", {
      value: !0
    });
    Gn.isClonable = void 0;
    function Th(t) {
      return typeof t == "object" && t !== null && "clone" in t && typeof t.clone == "function";
    }
    Gn.isClonable = Th;
  });
  var vi = g(Ie => {
    "use strict";

    var Eh = Ie && Ie.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      xh = Ie && Ie.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Ah = Ie && Ie.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && Eh(e, t, n);
        return xh(e, t), e;
      };
    Object.defineProperty(Ie, "__esModule", {
      value: !0
    });
    Ie.Lookup = void 0;
    var tt = Ah(Y()),
      Ch = Ks(),
      Ih = function () {
        function t() {
          this._map = new Map();
        }
        return t.prototype.getMap = function () {
          return this._map;
        }, t.prototype.add = function (e, n) {
          if (e == null) throw new Error(tt.NULL_ARGUMENT);
          if (n == null) throw new Error(tt.NULL_ARGUMENT);
          var r = this._map.get(e);
          r !== void 0 ? r.push(n) : this._map.set(e, [n]);
        }, t.prototype.get = function (e) {
          if (e == null) throw new Error(tt.NULL_ARGUMENT);
          var n = this._map.get(e);
          if (n !== void 0) return n;
          throw new Error(tt.KEY_NOT_FOUND);
        }, t.prototype.remove = function (e) {
          if (e == null) throw new Error(tt.NULL_ARGUMENT);
          if (!this._map.delete(e)) throw new Error(tt.KEY_NOT_FOUND);
        }, t.prototype.removeIntersection = function (e) {
          var n = this;
          this.traverse(function (r, i) {
            var o = e.hasKey(r) ? e.get(r) : void 0;
            if (o !== void 0) {
              var s = i.filter(function (u) {
                return !o.some(function (c) {
                  return u === c;
                });
              });
              n._setValue(r, s);
            }
          });
        }, t.prototype.removeByCondition = function (e) {
          var n = this,
            r = [];
          return this._map.forEach(function (i, o) {
            for (var s = [], u = 0, c = i; u < c.length; u++) {
              var a = c[u],
                l = e(a);
              l ? r.push(a) : s.push(a);
            }
            n._setValue(o, s);
          }), r;
        }, t.prototype.hasKey = function (e) {
          if (e == null) throw new Error(tt.NULL_ARGUMENT);
          return this._map.has(e);
        }, t.prototype.clone = function () {
          var e = new t();
          return this._map.forEach(function (n, r) {
            n.forEach(function (i) {
              return e.add(r, (0, Ch.isClonable)(i) ? i.clone() : i);
            });
          }), e;
        }, t.prototype.traverse = function (e) {
          this._map.forEach(function (n, r) {
            e(r, n);
          });
        }, t.prototype._setValue = function (e, n) {
          n.length > 0 ? this._map.set(e, n) : this._map.delete(e);
        }, t;
      }();
    Ie.Lookup = Ih;
  });
  var zs = g(Wn => {
    "use strict";

    Object.defineProperty(Wn, "__esModule", {
      value: !0
    });
    Wn.ModuleActivationStore = void 0;
    var Ys = vi(),
      Oh = function () {
        function t() {
          this._map = new Map();
        }
        return t.prototype.remove = function (e) {
          if (this._map.has(e)) {
            var n = this._map.get(e);
            return this._map.delete(e), n;
          }
          return this._getEmptyHandlersStore();
        }, t.prototype.addDeactivation = function (e, n, r) {
          this._getModuleActivationHandlers(e).onDeactivations.add(n, r);
        }, t.prototype.addActivation = function (e, n, r) {
          this._getModuleActivationHandlers(e).onActivations.add(n, r);
        }, t.prototype.clone = function () {
          var e = new t();
          return this._map.forEach(function (n, r) {
            e._map.set(r, {
              onActivations: n.onActivations.clone(),
              onDeactivations: n.onDeactivations.clone()
            });
          }), e;
        }, t.prototype._getModuleActivationHandlers = function (e) {
          var n = this._map.get(e);
          return n === void 0 && (n = this._getEmptyHandlersStore(), this._map.set(e, n)), n;
        }, t.prototype._getEmptyHandlersStore = function () {
          var e = {
            onActivations: new Ys.Lookup(),
            onDeactivations: new Ys.Lookup()
          };
          return e;
        }, t;
      }();
    Wn.ModuleActivationStore = Oh;
  });