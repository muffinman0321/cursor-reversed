var GD = y(Lt => {
  "use strict";

  var Cm = Lt && Lt.__assign || function () {
      return Cm = Object.assign || function (r) {
        for (var e, t = 1, n = arguments.length; t < n; t++) {
          e = arguments[t];
          for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (r[i] = e[i]);
        }
        return r;
      }, Cm.apply(this, arguments);
    },
    f5 = Lt && Lt.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    h5 = Lt && Lt.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    qD = Lt && Lt.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && f5(e, r, t);
      return h5(e, r), e;
    },
    an = Lt && Lt.__awaiter || function (r, e, t, n) {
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
    cn = Lt && Lt.__generator || function (r, e) {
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
    m5 = Lt && Lt.__spreadArray || function (r, e, t) {
      if (t || arguments.length === 2) for (var n = 0, i = e.length, o; n < i; n++) (o || !(n in e)) && (o || (o = Array.prototype.slice.call(e, 0, n)), o[n] = e[n]);
      return r.concat(o || Array.prototype.slice.call(e));
    };
  Object.defineProperty(Lt, "__esModule", {
    value: !0
  });
  Lt.Container = void 0;
  var H5 = Gx(),
    On = qD(tr()),
    jc = on(),
    sa = qD(gt()),
    g5 = lw(),
    Pm = bw(),
    y5 = TD(),
    b5 = BD(),
    aa = od(),
    v5 = qo(),
    I5 = ia(),
    w5 = UD(),
    ad = $w(),
    A5 = VD(),
    _5 = function () {
      function r(e) {
        var t = e || {};
        if (typeof t != "object") throw new Error("" + On.CONTAINER_OPTIONS_MUST_BE_AN_OBJECT);
        if (t.defaultScope === void 0) t.defaultScope = jc.BindingScopeEnum.Transient;else if (t.defaultScope !== jc.BindingScopeEnum.Singleton && t.defaultScope !== jc.BindingScopeEnum.Transient && t.defaultScope !== jc.BindingScopeEnum.Request) throw new Error("" + On.CONTAINER_OPTIONS_INVALID_DEFAULT_SCOPE);
        if (t.autoBindInjectable === void 0) t.autoBindInjectable = !1;else if (typeof t.autoBindInjectable != "boolean") throw new Error("" + On.CONTAINER_OPTIONS_INVALID_AUTO_BIND_INJECTABLE);
        if (t.skipBaseClassChecks === void 0) t.skipBaseClassChecks = !1;else if (typeof t.skipBaseClassChecks != "boolean") throw new Error("" + On.CONTAINER_OPTIONS_INVALID_SKIP_BASE_CHECK);
        this.options = {
          autoBindInjectable: t.autoBindInjectable,
          defaultScope: t.defaultScope,
          skipBaseClassChecks: t.skipBaseClassChecks
        }, this.id = (0, v5.id)(), this._bindingDictionary = new ad.Lookup(), this._snapshots = [], this._middleware = null, this._activations = new ad.Lookup(), this._deactivations = new ad.Lookup(), this.parent = null, this._metadataReader = new g5.MetadataReader(), this._moduleActivationStore = new A5.ModuleActivationStore();
      }
      return r.merge = function (e, t) {
        for (var n = [], i = 2; i < arguments.length; i++) n[i - 2] = arguments[i];
        var o = new r(),
          s = m5([e, t], n, !0).map(function (u) {
            return (0, Pm.getBindingDictionary)(u);
          }),
          a = (0, Pm.getBindingDictionary)(o);
        function c(u, l) {
          u.traverse(function (p, d) {
            d.forEach(function (f) {
              l.add(f.serviceIdentifier, f.clone());
            });
          });
        }
        return s.forEach(function (u) {
          c(u, a);
        }), o;
      }, r.prototype.load = function () {
        for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
        for (var n = this._getContainerModuleHelpersFactory(), i = 0, o = e; i < o.length; i++) {
          var s = o[i],
            a = n(s.id);
          s.registry(a.bindFunction, a.unbindFunction, a.isboundFunction, a.rebindFunction, a.unbindAsyncFunction, a.onActivationFunction, a.onDeactivationFunction);
        }
      }, r.prototype.loadAsync = function () {
        for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
        return an(this, void 0, void 0, function () {
          var n, i, o, s, a;
          return cn(this, function (c) {
            switch (c.label) {
              case 0:
                n = this._getContainerModuleHelpersFactory(), i = 0, o = e, c.label = 1;
              case 1:
                return i < o.length ? (s = o[i], a = n(s.id), [4, s.registry(a.bindFunction, a.unbindFunction, a.isboundFunction, a.rebindFunction, a.unbindAsyncFunction, a.onActivationFunction, a.onDeactivationFunction)]) : [3, 4];
              case 2:
                c.sent(), c.label = 3;
              case 3:
                return i++, [3, 1];
              case 4:
                return [2];
            }
          });
        });
      }, r.prototype.unload = function () {
        for (var e = this, t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
        t.forEach(function (i) {
          var o = e._removeModuleBindings(i.id);
          e._deactivateSingletons(o), e._removeModuleHandlers(i.id);
        });
      }, r.prototype.unloadAsync = function () {
        for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
        return an(this, void 0, void 0, function () {
          var n, i, o, s;
          return cn(this, function (a) {
            switch (a.label) {
              case 0:
                n = 0, i = e, a.label = 1;
              case 1:
                return n < i.length ? (o = i[n], s = this._removeModuleBindings(o.id), [4, this._deactivateSingletonsAsync(s)]) : [3, 4];
              case 2:
                a.sent(), this._removeModuleHandlers(o.id), a.label = 3;
              case 3:
                return n++, [3, 1];
              case 4:
                return [2];
            }
          });
        });
      }, r.prototype.bind = function (e) {
        var t = this.options.defaultScope || jc.BindingScopeEnum.Transient,
          n = new H5.Binding(e, t);
        return this._bindingDictionary.add(e, n), new b5.BindingToSyntax(n);
      }, r.prototype.rebind = function (e) {
        return this.unbind(e), this.bind(e);
      }, r.prototype.rebindAsync = function (e) {
        return an(this, void 0, void 0, function () {
          return cn(this, function (t) {
            switch (t.label) {
              case 0:
                return [4, this.unbindAsync(e)];
              case 1:
                return t.sent(), [2, this.bind(e)];
            }
          });
        });
      }, r.prototype.unbind = function (e) {
        if (this._bindingDictionary.hasKey(e)) {
          var t = this._bindingDictionary.get(e);
          this._deactivateSingletons(t);
        }
        this._removeServiceFromDictionary(e);
      }, r.prototype.unbindAsync = function (e) {
        return an(this, void 0, void 0, function () {
          var t;
          return cn(this, function (n) {
            switch (n.label) {
              case 0:
                return this._bindingDictionary.hasKey(e) ? (t = this._bindingDictionary.get(e), [4, this._deactivateSingletonsAsync(t)]) : [3, 2];
              case 1:
                n.sent(), n.label = 2;
              case 2:
                return this._removeServiceFromDictionary(e), [2];
            }
          });
        });
      }, r.prototype.unbindAll = function () {
        var e = this;
        this._bindingDictionary.traverse(function (t, n) {
          e._deactivateSingletons(n);
        }), this._bindingDictionary = new ad.Lookup();
      }, r.prototype.unbindAllAsync = function () {
        return an(this, void 0, void 0, function () {
          var e,
            t = this;
          return cn(this, function (n) {
            switch (n.label) {
              case 0:
                return e = [], this._bindingDictionary.traverse(function (i, o) {
                  e.push(t._deactivateSingletonsAsync(o));
                }), [4, Promise.all(e)];
              case 1:
                return n.sent(), this._bindingDictionary = new ad.Lookup(), [2];
            }
          });
        });
      }, r.prototype.onActivation = function (e, t) {
        this._activations.add(e, t);
      }, r.prototype.onDeactivation = function (e, t) {
        this._deactivations.add(e, t);
      }, r.prototype.isBound = function (e) {
        var t = this._bindingDictionary.hasKey(e);
        return !t && this.parent && (t = this.parent.isBound(e)), t;
      }, r.prototype.isCurrentBound = function (e) {
        return this._bindingDictionary.hasKey(e);
      }, r.prototype.isBoundNamed = function (e, t) {
        return this.isBoundTagged(e, sa.NAMED_TAG, t);
      }, r.prototype.isBoundTagged = function (e, t, n) {
        var i = !1;
        if (this._bindingDictionary.hasKey(e)) {
          var o = this._bindingDictionary.get(e),
            s = (0, Pm.createMockRequest)(this, e, t, n);
          i = o.some(function (a) {
            return a.constraint(s);
          });
        }
        return !i && this.parent && (i = this.parent.isBoundTagged(e, t, n)), i;
      }, r.prototype.snapshot = function () {
        this._snapshots.push(w5.ContainerSnapshot.of(this._bindingDictionary.clone(), this._middleware, this._activations.clone(), this._deactivations.clone(), this._moduleActivationStore.clone()));
      }, r.prototype.restore = function () {
        var e = this._snapshots.pop();
        if (e === void 0) throw new Error(On.NO_MORE_SNAPSHOTS_AVAILABLE);
        this._bindingDictionary = e.bindings, this._activations = e.activations, this._deactivations = e.deactivations, this._middleware = e.middleware, this._moduleActivationStore = e.moduleActivationStore;
      }, r.prototype.createChild = function (e) {
        var t = new r(e || this.options);
        return t.parent = this, t;
      }, r.prototype.applyMiddleware = function () {
        for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
        var n = this._middleware ? this._middleware : this._planAndResolve();
        this._middleware = e.reduce(function (i, o) {
          return o(i);
        }, n);
      }, r.prototype.applyCustomMetadataReader = function (e) {
        this._metadataReader = e;
      }, r.prototype.get = function (e) {
        var t = this._getNotAllArgs(e, !1);
        return this._getButThrowIfAsync(t);
      }, r.prototype.getAsync = function (e) {
        return an(this, void 0, void 0, function () {
          var t;
          return cn(this, function (n) {
            return t = this._getNotAllArgs(e, !1), [2, this._get(t)];
          });
        });
      }, r.prototype.getTagged = function (e, t, n) {
        var i = this._getNotAllArgs(e, !1, t, n);
        return this._getButThrowIfAsync(i);
      }, r.prototype.getTaggedAsync = function (e, t, n) {
        return an(this, void 0, void 0, function () {
          var i;
          return cn(this, function (o) {
            return i = this._getNotAllArgs(e, !1, t, n), [2, this._get(i)];
          });
        });
      }, r.prototype.getNamed = function (e, t) {
        return this.getTagged(e, sa.NAMED_TAG, t);
      }, r.prototype.getNamedAsync = function (e, t) {
        return this.getTaggedAsync(e, sa.NAMED_TAG, t);
      }, r.prototype.getAll = function (e) {
        var t = this._getAllArgs(e);
        return this._getButThrowIfAsync(t);
      }, r.prototype.getAllAsync = function (e) {
        var t = this._getAllArgs(e);
        return this._getAll(t);
      }, r.prototype.getAllTagged = function (e, t, n) {
        var i = this._getNotAllArgs(e, !0, t, n);
        return this._getButThrowIfAsync(i);
      }, r.prototype.getAllTaggedAsync = function (e, t, n) {
        var i = this._getNotAllArgs(e, !0, t, n);
        return this._getAll(i);
      }, r.prototype.getAllNamed = function (e, t) {
        return this.getAllTagged(e, sa.NAMED_TAG, t);
      }, r.prototype.getAllNamedAsync = function (e, t) {
        return this.getAllTaggedAsync(e, sa.NAMED_TAG, t);
      }, r.prototype.resolve = function (e) {
        var t = this.isBound(e);
        t || this.bind(e).toSelf();
        var n = this.get(e);
        return t || this.unbind(e), n;
      }, r.prototype._preDestroy = function (e, t) {
        var n, i;
        if (Reflect.hasMetadata(sa.PRE_DESTROY, e)) {
          var o = Reflect.getMetadata(sa.PRE_DESTROY, e);
          return (i = (n = t)[o.value]) === null || i === void 0 ? void 0 : i.call(n);
        }
      }, r.prototype._removeModuleHandlers = function (e) {
        var t = this._moduleActivationStore.remove(e);
        this._activations.removeIntersection(t.onActivations), this._deactivations.removeIntersection(t.onDeactivations);
      }, r.prototype._removeModuleBindings = function (e) {
        return this._bindingDictionary.removeByCondition(function (t) {
          return t.moduleId === e;
        });
      }, r.prototype._deactivate = function (e, t) {
        var n = this,
          i = Object.getPrototypeOf(t).constructor;
        try {
          if (this._deactivations.hasKey(e.serviceIdentifier)) {
            var o = this._deactivateContainer(t, this._deactivations.get(e.serviceIdentifier).values());
            if ((0, aa.isPromise)(o)) return this._handleDeactivationError(o.then(function () {
              return n._propagateContainerDeactivationThenBindingAndPreDestroyAsync(e, t, i);
            }), i);
          }
          var s = this._propagateContainerDeactivationThenBindingAndPreDestroy(e, t, i);
          if ((0, aa.isPromise)(s)) return this._handleDeactivationError(s, i);
        } catch (a) {
          if (a instanceof Error) throw new Error(On.ON_DEACTIVATION_ERROR(i.name, a.message));
        }
      }, r.prototype._handleDeactivationError = function (e, t) {
        return an(this, void 0, void 0, function () {
          var n;
          return cn(this, function (i) {
            switch (i.label) {
              case 0:
                return i.trys.push([0, 2,, 3]), [4, e];
              case 1:
                return i.sent(), [3, 3];
              case 2:
                if (n = i.sent(), n instanceof Error) throw new Error(On.ON_DEACTIVATION_ERROR(t.name, n.message));
                return [3, 3];
              case 3:
                return [2];
            }
          });
        });
      }, r.prototype._deactivateContainer = function (e, t) {
        for (var n = this, i = t.next(); i.value;) {
          var o = i.value(e);
          if ((0, aa.isPromise)(o)) return o.then(function () {
            return n._deactivateContainerAsync(e, t);
          });
          i = t.next();
        }
      }, r.prototype._deactivateContainerAsync = function (e, t) {
        return an(this, void 0, void 0, function () {
          var n;
          return cn(this, function (i) {
            switch (i.label) {
              case 0:
                n = t.next(), i.label = 1;
              case 1:
                return n.value ? [4, n.value(e)] : [3, 3];
              case 2:
                return i.sent(), n = t.next(), [3, 1];
              case 3:
                return [2];
            }
          });
        });
      }, r.prototype._getContainerModuleHelpersFactory = function () {
        var e = this,
          t = function (l, p) {
            l._binding.moduleId = p;
          },
          n = function (l) {
            return function (p) {
              var d = e.bind(p);
              return t(d, l), d;
            };
          },
          i = function () {
            return function (l) {
              return e.unbind(l);
            };
          },
          o = function () {
            return function (l) {
              return e.unbindAsync(l);
            };
          },
          s = function () {
            return function (l) {
              return e.isBound(l);
            };
          },
          a = function (l) {
            return function (p) {
              var d = e.rebind(p);
              return t(d, l), d;
            };
          },
          c = function (l) {
            return function (p, d) {
              e._moduleActivationStore.addActivation(l, p, d), e.onActivation(p, d);
            };
          },
          u = function (l) {
            return function (p, d) {
              e._moduleActivationStore.addDeactivation(l, p, d), e.onDeactivation(p, d);
            };
          };
        return function (l) {
          return {
            bindFunction: n(l),
            isboundFunction: s(),
            onActivationFunction: c(l),
            onDeactivationFunction: u(l),
            rebindFunction: a(l),
            unbindFunction: i(),
            unbindAsyncFunction: o()
          };
        };
      }, r.prototype._getAll = function (e) {
        return Promise.all(this._get(e));
      }, r.prototype._get = function (e) {
        var t = Cm(Cm({}, e), {
          contextInterceptor: function (i) {
            return i;
          },
          targetType: jc.TargetTypeEnum.Variable
        });
        if (this._middleware) {
          var n = this._middleware(t);
          if (n == null) throw new Error(On.INVALID_MIDDLEWARE_RETURN);
          return n;
        }
        return this._planAndResolve()(t);
      }, r.prototype._getButThrowIfAsync = function (e) {
        var t = this._get(e);
        if ((0, aa.isPromiseOrContainsPromise)(t)) throw new Error(On.LAZY_IN_SYNC(e.serviceIdentifier));
        return t;
      }, r.prototype._getAllArgs = function (e) {
        var t = {
          avoidConstraints: !0,
          isMultiInject: !0,
          serviceIdentifier: e
        };
        return t;
      }, r.prototype._getNotAllArgs = function (e, t, n, i) {
        var o = {
          avoidConstraints: !1,
          isMultiInject: t,
          serviceIdentifier: e,
          key: n,
          value: i
        };
        return o;
      }, r.prototype._planAndResolve = function () {
        var e = this;
        return function (t) {
          var n = (0, Pm.plan)(e._metadataReader, e, t.isMultiInject, t.targetType, t.serviceIdentifier, t.key, t.value, t.avoidConstraints);
          n = t.contextInterceptor(n);
          var i = (0, y5.resolve)(n);
          return i;
        };
      }, r.prototype._deactivateIfSingleton = function (e) {
        var t = this;
        if (e.activated) return (0, aa.isPromise)(e.cache) ? e.cache.then(function (n) {
          return t._deactivate(e, n);
        }) : this._deactivate(e, e.cache);
      }, r.prototype._deactivateSingletons = function (e) {
        for (var t = 0, n = e; t < n.length; t++) {
          var i = n[t],
            o = this._deactivateIfSingleton(i);
          if ((0, aa.isPromise)(o)) throw new Error(On.ASYNC_UNBIND_REQUIRED);
        }
      }, r.prototype._deactivateSingletonsAsync = function (e) {
        return an(this, void 0, void 0, function () {
          var t = this;
          return cn(this, function (n) {
            switch (n.label) {
              case 0:
                return [4, Promise.all(e.map(function (i) {
                  return t._deactivateIfSingleton(i);
                }))];
              case 1:
                return n.sent(), [2];
            }
          });
        });
      }, r.prototype._propagateContainerDeactivationThenBindingAndPreDestroy = function (e, t, n) {
        return this.parent ? this._deactivate.bind(this.parent)(e, t) : this._bindingDeactivationAndPreDestroy(e, t, n);
      }, r.prototype._propagateContainerDeactivationThenBindingAndPreDestroyAsync = function (e, t, n) {
        return an(this, void 0, void 0, function () {
          return cn(this, function (i) {
            switch (i.label) {
              case 0:
                return this.parent ? [4, this._deactivate.bind(this.parent)(e, t)] : [3, 2];
              case 1:
                return i.sent(), [3, 4];
              case 2:
                return [4, this._bindingDeactivationAndPreDestroyAsync(e, t, n)];
              case 3:
                i.sent(), i.label = 4;
              case 4:
                return [2];
            }
          });
        });
      }, r.prototype._removeServiceFromDictionary = function (e) {
        try {
          this._bindingDictionary.remove(e);
        } catch {
          throw new Error(On.CANNOT_UNBIND + " " + (0, I5.getServiceIdentifierAsString)(e));
        }
      }, r.prototype._bindingDeactivationAndPreDestroy = function (e, t, n) {
        var i = this;
        if (typeof e.onDeactivation == "function") {
          var o = e.onDeactivation(t);
          if ((0, aa.isPromise)(o)) return o.then(function () {
            return i._preDestroy(n, t);
          });
        }
        return this._preDestroy(n, t);
      }, r.prototype._bindingDeactivationAndPreDestroyAsync = function (e, t, n) {
        return an(this, void 0, void 0, function () {
          return cn(this, function (i) {
            switch (i.label) {
              case 0:
                return typeof e.onDeactivation != "function" ? [3, 2] : [4, e.onDeactivation(t)];
              case 1:
                i.sent(), i.label = 2;
              case 2:
                return [4, this._preDestroy(n, t)];
              case 3:
                return i.sent(), [2];
            }
          });
        });
      }, r;
    }();
  Lt.Container = _5;
});
var XD = y(Vc => {
  "use strict";

  Object.defineProperty(Vc, "__esModule", {
    value: !0
  });
  Vc.AsyncContainerModule = Vc.ContainerModule = void 0;
  var KD = qo(),
    S5 = function () {
      function r(e) {
        this.id = (0, KD.id)(), this.registry = e;
      }
      return r;
    }();
  Vc.ContainerModule = S5;
  var E5 = function () {
    function r(e) {
      this.id = (0, KD.id)(), this.registry = e;
    }
    return r;
  }();
  Vc.AsyncContainerModule = E5;
});
var zD = y(xm => {
  "use strict";

  Object.defineProperty(xm, "__esModule", {
    value: !0
  });
  xm.getFirstArrayDuplicate = void 0;
  function P5(r) {
    for (var e = new Set(), t = 0, n = r; t < n.length; t++) {
      var i = n[t];
      if (e.has(i)) return i;
      e.add(i);
    }
  }
  xm.getFirstArrayDuplicate = P5;
});
var ao = y(ir => {
  "use strict";

  var C5 = ir && ir.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    x5 = ir && ir.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    YD = ir && ir.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && C5(e, r, t);
      return x5(e, r), e;
    };
  Object.defineProperty(ir, "__esModule", {
    value: !0
  });
  ir.createTaggedDecorator = ir.tagProperty = ir.tagParameter = ir.decorate = void 0;
  var Dm = YD(tr()),
    QD = YD(gt()),
    D5 = zD();
  function L5(r) {
    return r.prototype !== void 0;
  }
  function T5(r) {
    if (r !== void 0) throw new Error(Dm.INVALID_DECORATOR_OPERATION);
  }
  function ZD(r, e, t, n) {
    T5(e), tL(QD.TAGGED, r, t.toString(), n);
  }
  ir.tagParameter = ZD;
  function eL(r, e, t) {
    if (L5(r)) throw new Error(Dm.INVALID_DECORATOR_OPERATION);
    tL(QD.TAGGED_PROP, r.constructor, e, t);
  }
  ir.tagProperty = eL;
  function $5(r) {
    var e = [];
    if (Array.isArray(r)) {
      e = r;
      var t = (0, D5.getFirstArrayDuplicate)(e.map(function (n) {
        return n.key;
      }));
      if (t !== void 0) throw new Error(Dm.DUPLICATED_METADATA + " " + t.toString());
    } else e = [r];
    return e;
  }
  function tL(r, e, t, n) {
    var i = $5(n),
      o = {};
    Reflect.hasOwnMetadata(r, e) && (o = Reflect.getMetadata(r, e));
    var s = o[t];
    if (s === void 0) s = [];else for (var a = function (p) {
        if (i.some(function (d) {
          return d.key === p.key;
        })) throw new Error(Dm.DUPLICATED_METADATA + " " + p.key.toString());
      }, c = 0, u = s; c < u.length; c++) {
      var l = u[c];
      a(l);
    }
    s.push.apply(s, i), o[t] = s, Reflect.defineMetadata(r, o, e);
  }
  function k5(r) {
    return function (e, t, n) {
      typeof n == "number" ? ZD(e, t, n, r) : eL(e, t, r);
    };
  }
  ir.createTaggedDecorator = k5;
  function JD(r, e) {
    Reflect.decorate(r, e);
  }
  function R5(r, e) {
    return function (t, n) {
      e(t, n, r);
    };
  }
  function M5(r, e, t) {
    typeof t == "number" ? JD([R5(t, r)], e) : typeof t == "string" ? Reflect.decorate([r], e, t) : JD([r], e);
  }
  ir.decorate = M5;
});
var nL = y(di => {
  "use strict";

  var O5 = di && di.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    N5 = di && di.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    rL = di && di.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && O5(e, r, t);
      return N5(e, r), e;
    };
  Object.defineProperty(di, "__esModule", {
    value: !0
  });
  di.injectable = void 0;
  var F5 = rL(tr()),
    kw = rL(gt());
  function B5() {
    return function (r) {
      if (Reflect.hasOwnMetadata(kw.PARAM_TYPES, r)) throw new Error(F5.DUPLICATED_INJECTABLE_DECORATOR);
      var e = Reflect.getMetadata(kw.DESIGN_PARAM_TYPES, r) || [];
      return Reflect.defineMetadata(kw.PARAM_TYPES, e, r), r;
    };
  }
  di.injectable = B5;
});
var iL = y(Lm => {
  "use strict";

  Object.defineProperty(Lm, "__esModule", {
    value: !0
  });
  Lm.tagged = void 0;
  var U5 = Mn(),
    W5 = ao();
  function j5(r, e) {
    return (0, W5.createTaggedDecorator)(new U5.Metadata(r, e));
  }
  Lm.tagged = j5;
});
var oL = y(fi => {
  "use strict";

  var V5 = fi && fi.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    q5 = fi && fi.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    G5 = fi && fi.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && V5(e, r, t);
      return q5(e, r), e;
    };
  Object.defineProperty(fi, "__esModule", {
    value: !0
  });
  fi.named = void 0;
  var K5 = G5(gt()),
    X5 = Mn(),
    z5 = ao();
  function J5(r) {
    return (0, z5.createTaggedDecorator)(new X5.Metadata(K5.NAMED_TAG, r));
  }
  fi.named = J5;
});
var Rw = y(Tm => {
  "use strict";

  Object.defineProperty(Tm, "__esModule", {
    value: !0
  });
  Tm.injectBase = void 0;
  var Y5 = tr(),
    Q5 = Mn(),
    Z5 = ao();
  function eK(r) {
    return function (e) {
      return function (t, n, i) {
        if (e === void 0) {
          var o = typeof t == "function" ? t.name : t.constructor.name;
          throw new Error((0, Y5.UNDEFINED_INJECT_ANNOTATION)(o));
        }
        return (0, Z5.createTaggedDecorator)(new Q5.Metadata(r, e))(t, n, i);
      };
    };
  }
  Tm.injectBase = eK;
});
var sL = y(hi => {
  "use strict";

  var tK = hi && hi.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    rK = hi && hi.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    nK = hi && hi.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && tK(e, r, t);
      return rK(e, r), e;
    };
  Object.defineProperty(hi, "__esModule", {
    value: !0
  });
  hi.inject = void 0;
  var iK = nK(gt()),
    oK = Rw(),
    sK = (0, oK.injectBase)(iK.INJECT_TAG);
  hi.inject = sK;
});
var aL = y(mi => {
  "use strict";

  var aK = mi && mi.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    cK = mi && mi.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    uK = mi && mi.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && aK(e, r, t);
      return cK(e, r), e;
    };
  Object.defineProperty(mi, "__esModule", {
    value: !0
  });
  mi.optional = void 0;
  var lK = uK(gt()),
    pK = Mn(),
    dK = ao();
  function fK() {
    return (0, dK.createTaggedDecorator)(new pK.Metadata(lK.OPTIONAL_TAG, !0));
  }
  mi.optional = fK;
});
var cL = y(Hi => {
  "use strict";

  var hK = Hi && Hi.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    mK = Hi && Hi.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    HK = Hi && Hi.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && hK(e, r, t);
      return mK(e, r), e;
    };
  Object.defineProperty(Hi, "__esModule", {
    value: !0
  });
  Hi.unmanaged = void 0;
  var gK = HK(gt()),
    yK = Mn(),
    bK = ao();
  function vK() {
    return function (r, e, t) {
      var n = new yK.Metadata(gK.UNMANAGED_TAG, !0);
      (0, bK.tagParameter)(r, e, t, n);
    };
  }
  Hi.unmanaged = vK;
});
var uL = y(gi => {
  "use strict";

  var IK = gi && gi.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    wK = gi && gi.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    AK = gi && gi.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && IK(e, r, t);
      return wK(e, r), e;
    };
  Object.defineProperty(gi, "__esModule", {
    value: !0
  });
  gi.multiInject = void 0;
  var _K = AK(gt()),
    SK = Rw(),
    EK = (0, SK.injectBase)(_K.MULTI_INJECT_TAG);
  gi.multiInject = EK;
});
var lL = y(yi => {
  "use strict";

  var PK = yi && yi.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    CK = yi && yi.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    xK = yi && yi.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && PK(e, r, t);
      return CK(e, r), e;
    };
  Object.defineProperty(yi, "__esModule", {
    value: !0
  });
  yi.targetName = void 0;
  var DK = xK(gt()),
    LK = Mn(),
    TK = ao();
  function $K(r) {
    return function (e, t, n) {
      var i = new LK.Metadata(DK.NAME_TAG, r);
      (0, TK.tagParameter)(e, t, n, i);
    };
  }
  yi.targetName = $K;
});