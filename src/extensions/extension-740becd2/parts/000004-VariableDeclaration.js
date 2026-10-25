var TD = y(wr => {
  "use strict";

  var vG = wr && wr.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    IG = wr && wr.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    wG = wr && wr.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && vG(e, r, t);
      return IG(e, r), e;
    },
    AG = wr && wr.__awaiter || function (r, e, t, n) {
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
    _G = wr && wr.__generator || function (r, e) {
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
  Object.defineProperty(wr, "__esModule", {
    value: !0
  });
  wr.resolve = void 0;
  var SG = wG(tr()),
    Hm = on(),
    EG = bw(),
    CD = vD(),
    Pw = od(),
    DD = ww(),
    PG = pw(),
    CG = PD(),
    Cw = function (r) {
      return function (e) {
        e.parentContext.setCurrentRequest(e);
        var t = e.bindings,
          n = e.childRequests,
          i = e.target && e.target.isArray(),
          o = !e.parentRequest || !e.parentRequest.target || !e.target || !e.parentRequest.target.matchesArray(e.target.serviceIdentifier);
        if (i && o) return n.map(function (a) {
          var c = Cw(r);
          return c(a);
        });
        if (e.target.isOptional() && t.length === 0) return;
        var s = t[0];
        return TG(r, e, s);
      };
    },
    xG = function (r, e) {
      var t = (0, DD.getFactoryDetails)(r);
      return (0, PG.tryAndThrowErrorIfStackOverflow)(function () {
        return t.factory.bind(r)(e);
      }, function () {
        return new Error(SG.CIRCULAR_DEPENDENCY_IN_FACTORY(t.factoryType, e.currentRequest.serviceIdentifier.toString()));
      });
    },
    DG = function (r, e, t) {
      var n,
        i = e.childRequests;
      switch ((0, DD.ensureFullyBound)(t), t.type) {
        case Hm.BindingTypeEnum.ConstantValue:
        case Hm.BindingTypeEnum.Function:
          n = t.cache;
          break;
        case Hm.BindingTypeEnum.Constructor:
          n = t.implementationType;
          break;
        case Hm.BindingTypeEnum.Instance:
          n = (0, CG.resolveInstance)(t, t.implementationType, i, Cw(r));
          break;
        default:
          n = xG(t, e.parentContext);
      }
      return n;
    },
    LG = function (r, e, t) {
      var n = (0, CD.tryGetFromScope)(r, e);
      return n !== null || (n = t(), (0, CD.saveToScope)(r, e, n)), n;
    },
    TG = function (r, e, t) {
      return LG(r, t, function () {
        var n = DG(r, e, t);
        return (0, Pw.isPromise)(n) ? n = n.then(function (i) {
          return xD(e, t, i);
        }) : n = xD(e, t, n), n;
      });
    };
  function xD(r, e, t) {
    var n = $G(r.parentContext, e, t),
      i = MG(r.parentContext.container),
      o,
      s = i.next();
    do {
      o = s.value;
      var a = r.parentContext,
        c = r.serviceIdentifier,
        u = RG(o, c);
      (0, Pw.isPromise)(n) ? n = LD(u, a, n) : n = kG(u, a, n), s = i.next();
    } while (s.done !== !0 && !(0, EG.getBindingDictionary)(o).hasKey(r.serviceIdentifier));
    return n;
  }
  var $G = function (r, e, t) {
      var n;
      return typeof e.onActivation == "function" ? n = e.onActivation(r, t) : n = t, n;
    },
    kG = function (r, e, t) {
      for (var n = r.next(); !n.done;) {
        if (t = n.value(e, t), (0, Pw.isPromise)(t)) return LD(r, e, t);
        n = r.next();
      }
      return t;
    },
    LD = function (r, e, t) {
      return AG(void 0, void 0, void 0, function () {
        var n, i;
        return _G(this, function (o) {
          switch (o.label) {
            case 0:
              return [4, t];
            case 1:
              n = o.sent(), i = r.next(), o.label = 2;
            case 2:
              return i.done ? [3, 4] : [4, i.value(e, n)];
            case 3:
              return n = o.sent(), i = r.next(), [3, 2];
            case 4:
              return [2, n];
          }
        });
      });
    },
    RG = function (r, e) {
      var t = r._activations;
      return t.hasKey(e) ? t.get(e).values() : [].values();
    },
    MG = function (r) {
      for (var e = [r], t = r.parent; t !== null;) e.push(t), t = t.parent;
      var n = function () {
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
          next: n
        };
      return i;
    };
  function OG(r) {
    var e = Cw(r.plan.rootRequest.requestScope);
    return e(r.plan.rootRequest);
  }
  wr.resolve = OG;
});
var xw = y(nr => {
  "use strict";

  var NG = nr && nr.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    FG = nr && nr.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    BG = nr && nr.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && NG(e, r, t);
      return FG(e, r), e;
    };
  Object.defineProperty(nr, "__esModule", {
    value: !0
  });
  nr.typeConstraint = nr.namedConstraint = nr.taggedConstraint = nr.traverseAncerstors = void 0;
  var UG = BG(gt()),
    WG = Mn(),
    $D = function (r, e) {
      var t = r.parentRequest;
      return t !== null ? e(t) ? !0 : $D(t, e) : !1;
    };
  nr.traverseAncerstors = $D;
  var kD = function (r) {
    return function (e) {
      var t = function (n) {
        return n !== null && n.target !== null && n.target.matchesTag(r)(e);
      };
      return t.metaData = new WG.Metadata(r, e), t;
    };
  };
  nr.taggedConstraint = kD;
  var jG = kD(UG.NAMED_TAG);
  nr.namedConstraint = jG;
  var VG = function (r) {
    return function (e) {
      var t = null;
      if (e !== null) if (t = e.bindings[0], typeof r == "string") {
        var n = t.serviceIdentifier;
        return n === r;
      } else {
        var i = e.bindings[0].implementationType;
        return r === i;
      }
      return !1;
    };
  };
  nr.typeConstraint = VG;
});
var ym = y(gm => {
  "use strict";

  Object.defineProperty(gm, "__esModule", {
    value: !0
  });
  gm.BindingWhenSyntax = void 0;
  var lr = bm(),
    Et = xw(),
    qG = function () {
      function r(e) {
        this._binding = e;
      }
      return r.prototype.when = function (e) {
        return this._binding.constraint = e, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenTargetNamed = function (e) {
        return this._binding.constraint = (0, Et.namedConstraint)(e), new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenTargetIsDefault = function () {
        return this._binding.constraint = function (e) {
          if (e === null) return !1;
          var t = e.target !== null && !e.target.isNamed() && !e.target.isTagged();
          return t;
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenTargetTagged = function (e, t) {
        return this._binding.constraint = (0, Et.taggedConstraint)(e)(t), new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenInjectedInto = function (e) {
        return this._binding.constraint = function (t) {
          return t !== null && (0, Et.typeConstraint)(e)(t.parentRequest);
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenParentNamed = function (e) {
        return this._binding.constraint = function (t) {
          return t !== null && (0, Et.namedConstraint)(e)(t.parentRequest);
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenParentTagged = function (e, t) {
        return this._binding.constraint = function (n) {
          return n !== null && (0, Et.taggedConstraint)(e)(t)(n.parentRequest);
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenAnyAncestorIs = function (e) {
        return this._binding.constraint = function (t) {
          return t !== null && (0, Et.traverseAncerstors)(t, (0, Et.typeConstraint)(e));
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenNoAncestorIs = function (e) {
        return this._binding.constraint = function (t) {
          return t !== null && !(0, Et.traverseAncerstors)(t, (0, Et.typeConstraint)(e));
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenAnyAncestorNamed = function (e) {
        return this._binding.constraint = function (t) {
          return t !== null && (0, Et.traverseAncerstors)(t, (0, Et.namedConstraint)(e));
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenNoAncestorNamed = function (e) {
        return this._binding.constraint = function (t) {
          return t !== null && !(0, Et.traverseAncerstors)(t, (0, Et.namedConstraint)(e));
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenAnyAncestorTagged = function (e, t) {
        return this._binding.constraint = function (n) {
          return n !== null && (0, Et.traverseAncerstors)(n, (0, Et.taggedConstraint)(e)(t));
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenNoAncestorTagged = function (e, t) {
        return this._binding.constraint = function (n) {
          return n !== null && !(0, Et.traverseAncerstors)(n, (0, Et.taggedConstraint)(e)(t));
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenAnyAncestorMatches = function (e) {
        return this._binding.constraint = function (t) {
          return t !== null && (0, Et.traverseAncerstors)(t, e);
        }, new lr.BindingOnSyntax(this._binding);
      }, r.prototype.whenNoAncestorMatches = function (e) {
        return this._binding.constraint = function (t) {
          return t !== null && !(0, Et.traverseAncerstors)(t, e);
        }, new lr.BindingOnSyntax(this._binding);
      }, r;
    }();
  gm.BindingWhenSyntax = qG;
});
var bm = y(vm => {
  "use strict";

  Object.defineProperty(vm, "__esModule", {
    value: !0
  });
  vm.BindingOnSyntax = void 0;
  var RD = ym(),
    GG = function () {
      function r(e) {
        this._binding = e;
      }
      return r.prototype.onActivation = function (e) {
        return this._binding.onActivation = e, new RD.BindingWhenSyntax(this._binding);
      }, r.prototype.onDeactivation = function (e) {
        return this._binding.onDeactivation = e, new RD.BindingWhenSyntax(this._binding);
      }, r;
    }();
  vm.BindingOnSyntax = GG;
});
var Dw = y(Im => {
  "use strict";

  Object.defineProperty(Im, "__esModule", {
    value: !0
  });
  Im.BindingWhenOnSyntax = void 0;
  var KG = bm(),
    XG = ym(),
    zG = function () {
      function r(e) {
        this._binding = e, this._bindingWhenSyntax = new XG.BindingWhenSyntax(this._binding), this._bindingOnSyntax = new KG.BindingOnSyntax(this._binding);
      }
      return r.prototype.when = function (e) {
        return this._bindingWhenSyntax.when(e);
      }, r.prototype.whenTargetNamed = function (e) {
        return this._bindingWhenSyntax.whenTargetNamed(e);
      }, r.prototype.whenTargetIsDefault = function () {
        return this._bindingWhenSyntax.whenTargetIsDefault();
      }, r.prototype.whenTargetTagged = function (e, t) {
        return this._bindingWhenSyntax.whenTargetTagged(e, t);
      }, r.prototype.whenInjectedInto = function (e) {
        return this._bindingWhenSyntax.whenInjectedInto(e);
      }, r.prototype.whenParentNamed = function (e) {
        return this._bindingWhenSyntax.whenParentNamed(e);
      }, r.prototype.whenParentTagged = function (e, t) {
        return this._bindingWhenSyntax.whenParentTagged(e, t);
      }, r.prototype.whenAnyAncestorIs = function (e) {
        return this._bindingWhenSyntax.whenAnyAncestorIs(e);
      }, r.prototype.whenNoAncestorIs = function (e) {
        return this._bindingWhenSyntax.whenNoAncestorIs(e);
      }, r.prototype.whenAnyAncestorNamed = function (e) {
        return this._bindingWhenSyntax.whenAnyAncestorNamed(e);
      }, r.prototype.whenAnyAncestorTagged = function (e, t) {
        return this._bindingWhenSyntax.whenAnyAncestorTagged(e, t);
      }, r.prototype.whenNoAncestorNamed = function (e) {
        return this._bindingWhenSyntax.whenNoAncestorNamed(e);
      }, r.prototype.whenNoAncestorTagged = function (e, t) {
        return this._bindingWhenSyntax.whenNoAncestorTagged(e, t);
      }, r.prototype.whenAnyAncestorMatches = function (e) {
        return this._bindingWhenSyntax.whenAnyAncestorMatches(e);
      }, r.prototype.whenNoAncestorMatches = function (e) {
        return this._bindingWhenSyntax.whenNoAncestorMatches(e);
      }, r.prototype.onActivation = function (e) {
        return this._bindingOnSyntax.onActivation(e);
      }, r.prototype.onDeactivation = function (e) {
        return this._bindingOnSyntax.onDeactivation(e);
      }, r;
    }();
  Im.BindingWhenOnSyntax = zG;
});
var MD = y(wm => {
  "use strict";

  Object.defineProperty(wm, "__esModule", {
    value: !0
  });
  wm.BindingInSyntax = void 0;
  var Lw = on(),
    Tw = Dw(),
    JG = function () {
      function r(e) {
        this._binding = e;
      }
      return r.prototype.inRequestScope = function () {
        return this._binding.scope = Lw.BindingScopeEnum.Request, new Tw.BindingWhenOnSyntax(this._binding);
      }, r.prototype.inSingletonScope = function () {
        return this._binding.scope = Lw.BindingScopeEnum.Singleton, new Tw.BindingWhenOnSyntax(this._binding);
      }, r.prototype.inTransientScope = function () {
        return this._binding.scope = Lw.BindingScopeEnum.Transient, new Tw.BindingWhenOnSyntax(this._binding);
      }, r;
    }();
  wm.BindingInSyntax = JG;
});
var OD = y(Am => {
  "use strict";

  Object.defineProperty(Am, "__esModule", {
    value: !0
  });
  Am.BindingInWhenOnSyntax = void 0;
  var YG = MD(),
    QG = bm(),
    ZG = ym(),
    e5 = function () {
      function r(e) {
        this._binding = e, this._bindingWhenSyntax = new ZG.BindingWhenSyntax(this._binding), this._bindingOnSyntax = new QG.BindingOnSyntax(this._binding), this._bindingInSyntax = new YG.BindingInSyntax(e);
      }
      return r.prototype.inRequestScope = function () {
        return this._bindingInSyntax.inRequestScope();
      }, r.prototype.inSingletonScope = function () {
        return this._bindingInSyntax.inSingletonScope();
      }, r.prototype.inTransientScope = function () {
        return this._bindingInSyntax.inTransientScope();
      }, r.prototype.when = function (e) {
        return this._bindingWhenSyntax.when(e);
      }, r.prototype.whenTargetNamed = function (e) {
        return this._bindingWhenSyntax.whenTargetNamed(e);
      }, r.prototype.whenTargetIsDefault = function () {
        return this._bindingWhenSyntax.whenTargetIsDefault();
      }, r.prototype.whenTargetTagged = function (e, t) {
        return this._bindingWhenSyntax.whenTargetTagged(e, t);
      }, r.prototype.whenInjectedInto = function (e) {
        return this._bindingWhenSyntax.whenInjectedInto(e);
      }, r.prototype.whenParentNamed = function (e) {
        return this._bindingWhenSyntax.whenParentNamed(e);
      }, r.prototype.whenParentTagged = function (e, t) {
        return this._bindingWhenSyntax.whenParentTagged(e, t);
      }, r.prototype.whenAnyAncestorIs = function (e) {
        return this._bindingWhenSyntax.whenAnyAncestorIs(e);
      }, r.prototype.whenNoAncestorIs = function (e) {
        return this._bindingWhenSyntax.whenNoAncestorIs(e);
      }, r.prototype.whenAnyAncestorNamed = function (e) {
        return this._bindingWhenSyntax.whenAnyAncestorNamed(e);
      }, r.prototype.whenAnyAncestorTagged = function (e, t) {
        return this._bindingWhenSyntax.whenAnyAncestorTagged(e, t);
      }, r.prototype.whenNoAncestorNamed = function (e) {
        return this._bindingWhenSyntax.whenNoAncestorNamed(e);
      }, r.prototype.whenNoAncestorTagged = function (e, t) {
        return this._bindingWhenSyntax.whenNoAncestorTagged(e, t);
      }, r.prototype.whenAnyAncestorMatches = function (e) {
        return this._bindingWhenSyntax.whenAnyAncestorMatches(e);
      }, r.prototype.whenNoAncestorMatches = function (e) {
        return this._bindingWhenSyntax.whenNoAncestorMatches(e);
      }, r.prototype.onActivation = function (e) {
        return this._bindingOnSyntax.onActivation(e);
      }, r.prototype.onDeactivation = function (e) {
        return this._bindingOnSyntax.onDeactivation(e);
      }, r;
    }();
  Am.BindingInWhenOnSyntax = e5;
});
var BD = y(li => {
  "use strict";

  var t5 = li && li.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    r5 = li && li.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    n5 = li && li.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && t5(e, r, t);
      return r5(e, r), e;
    };
  Object.defineProperty(li, "__esModule", {
    value: !0
  });
  li.BindingToSyntax = void 0;
  var ND = n5(tr()),
    pr = on(),
    FD = OD(),
    Wc = Dw(),
    i5 = function () {
      function r(e) {
        this._binding = e;
      }
      return r.prototype.to = function (e) {
        return this._binding.type = pr.BindingTypeEnum.Instance, this._binding.implementationType = e, new FD.BindingInWhenOnSyntax(this._binding);
      }, r.prototype.toSelf = function () {
        if (typeof this._binding.serviceIdentifier != "function") throw new Error("" + ND.INVALID_TO_SELF_VALUE);
        var e = this._binding.serviceIdentifier;
        return this.to(e);
      }, r.prototype.toConstantValue = function (e) {
        return this._binding.type = pr.BindingTypeEnum.ConstantValue, this._binding.cache = e, this._binding.dynamicValue = null, this._binding.implementationType = null, this._binding.scope = pr.BindingScopeEnum.Singleton, new Wc.BindingWhenOnSyntax(this._binding);
      }, r.prototype.toDynamicValue = function (e) {
        return this._binding.type = pr.BindingTypeEnum.DynamicValue, this._binding.cache = null, this._binding.dynamicValue = e, this._binding.implementationType = null, new FD.BindingInWhenOnSyntax(this._binding);
      }, r.prototype.toConstructor = function (e) {
        return this._binding.type = pr.BindingTypeEnum.Constructor, this._binding.implementationType = e, this._binding.scope = pr.BindingScopeEnum.Singleton, new Wc.BindingWhenOnSyntax(this._binding);
      }, r.prototype.toFactory = function (e) {
        return this._binding.type = pr.BindingTypeEnum.Factory, this._binding.factory = e, this._binding.scope = pr.BindingScopeEnum.Singleton, new Wc.BindingWhenOnSyntax(this._binding);
      }, r.prototype.toFunction = function (e) {
        if (typeof e != "function") throw new Error(ND.INVALID_FUNCTION_BINDING);
        var t = this.toConstantValue(e);
        return this._binding.type = pr.BindingTypeEnum.Function, this._binding.scope = pr.BindingScopeEnum.Singleton, t;
      }, r.prototype.toAutoFactory = function (e) {
        return this._binding.type = pr.BindingTypeEnum.Factory, this._binding.factory = function (t) {
          var n = function () {
            return t.container.get(e);
          };
          return n;
        }, this._binding.scope = pr.BindingScopeEnum.Singleton, new Wc.BindingWhenOnSyntax(this._binding);
      }, r.prototype.toAutoNamedFactory = function (e) {
        return this._binding.type = pr.BindingTypeEnum.Factory, this._binding.factory = function (t) {
          return function (n) {
            return t.container.getNamed(e, n);
          };
        }, new Wc.BindingWhenOnSyntax(this._binding);
      }, r.prototype.toProvider = function (e) {
        return this._binding.type = pr.BindingTypeEnum.Provider, this._binding.provider = e, this._binding.scope = pr.BindingScopeEnum.Singleton, new Wc.BindingWhenOnSyntax(this._binding);
      }, r.prototype.toService = function (e) {
        this.toDynamicValue(function (t) {
          return t.container.get(e);
        });
      }, r;
    }();
  li.BindingToSyntax = i5;
});
var UD = y(_m => {
  "use strict";

  Object.defineProperty(_m, "__esModule", {
    value: !0
  });
  _m.ContainerSnapshot = void 0;
  var o5 = function () {
    function r() {}
    return r.of = function (e, t, n, i, o) {
      var s = new r();
      return s.bindings = e, s.middleware = t, s.deactivations = i, s.activations = n, s.moduleActivationStore = o, s;
    }, r;
  }();
  _m.ContainerSnapshot = o5;
});
var WD = y(Sm => {
  "use strict";

  Object.defineProperty(Sm, "__esModule", {
    value: !0
  });
  Sm.isClonable = void 0;
  function s5(r) {
    return typeof r == "object" && r !== null && "clone" in r && typeof r.clone == "function";
  }
  Sm.isClonable = s5;
});
var $w = y(pi => {
  "use strict";

  var a5 = pi && pi.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    c5 = pi && pi.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    u5 = pi && pi.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && a5(e, r, t);
      return c5(e, r), e;
    };
  Object.defineProperty(pi, "__esModule", {
    value: !0
  });
  pi.Lookup = void 0;
  var oa = u5(tr()),
    l5 = WD(),
    p5 = function () {
      function r() {
        this._map = new Map();
      }
      return r.prototype.getMap = function () {
        return this._map;
      }, r.prototype.add = function (e, t) {
        if (e == null) throw new Error(oa.NULL_ARGUMENT);
        if (t == null) throw new Error(oa.NULL_ARGUMENT);
        var n = this._map.get(e);
        n !== void 0 ? n.push(t) : this._map.set(e, [t]);
      }, r.prototype.get = function (e) {
        if (e == null) throw new Error(oa.NULL_ARGUMENT);
        var t = this._map.get(e);
        if (t !== void 0) return t;
        throw new Error(oa.KEY_NOT_FOUND);
      }, r.prototype.remove = function (e) {
        if (e == null) throw new Error(oa.NULL_ARGUMENT);
        if (!this._map.delete(e)) throw new Error(oa.KEY_NOT_FOUND);
      }, r.prototype.removeIntersection = function (e) {
        var t = this;
        this.traverse(function (n, i) {
          var o = e.hasKey(n) ? e.get(n) : void 0;
          if (o !== void 0) {
            var s = i.filter(function (a) {
              return !o.some(function (c) {
                return a === c;
              });
            });
            t._setValue(n, s);
          }
        });
      }, r.prototype.removeByCondition = function (e) {
        var t = this,
          n = [];
        return this._map.forEach(function (i, o) {
          for (var s = [], a = 0, c = i; a < c.length; a++) {
            var u = c[a],
              l = e(u);
            l ? n.push(u) : s.push(u);
          }
          t._setValue(o, s);
        }), n;
      }, r.prototype.hasKey = function (e) {
        if (e == null) throw new Error(oa.NULL_ARGUMENT);
        return this._map.has(e);
      }, r.prototype.clone = function () {
        var e = new r();
        return this._map.forEach(function (t, n) {
          t.forEach(function (i) {
            return e.add(n, (0, l5.isClonable)(i) ? i.clone() : i);
          });
        }), e;
      }, r.prototype.traverse = function (e) {
        this._map.forEach(function (t, n) {
          e(n, t);
        });
      }, r.prototype._setValue = function (e, t) {
        t.length > 0 ? this._map.set(e, t) : this._map.delete(e);
      }, r;
    }();
  pi.Lookup = p5;
});
var VD = y(Em => {
  "use strict";

  Object.defineProperty(Em, "__esModule", {
    value: !0
  });
  Em.ModuleActivationStore = void 0;
  var jD = $w(),
    d5 = function () {
      function r() {
        this._map = new Map();
      }
      return r.prototype.remove = function (e) {
        if (this._map.has(e)) {
          var t = this._map.get(e);
          return this._map.delete(e), t;
        }
        return this._getEmptyHandlersStore();
      }, r.prototype.addDeactivation = function (e, t, n) {
        this._getModuleActivationHandlers(e).onDeactivations.add(t, n);
      }, r.prototype.addActivation = function (e, t, n) {
        this._getModuleActivationHandlers(e).onActivations.add(t, n);
      }, r.prototype.clone = function () {
        var e = new r();
        return this._map.forEach(function (t, n) {
          e._map.set(n, {
            onActivations: t.onActivations.clone(),
            onDeactivations: t.onDeactivations.clone()
          });
        }), e;
      }, r.prototype._getModuleActivationHandlers = function (e) {
        var t = this._map.get(e);
        return t === void 0 && (t = this._getEmptyHandlersStore(), this._map.set(e, t)), t;
      }, r.prototype._getEmptyHandlersStore = function () {
        var e = {
          onActivations: new jD.Lookup(),
          onDeactivations: new jD.Lookup()
        };
        return e;
      }, r;
    }();
  Em.ModuleActivationStore = d5;
});