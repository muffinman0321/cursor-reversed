var Xs = g($ => {
    "use strict";

    var $n = $ && $.__assign || function () {
        return $n = Object.assign || function (t) {
          for (var e, n = 1, r = arguments.length; n < r; n++) {
            e = arguments[n];
            for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
          }
          return t;
        }, $n.apply(this, arguments);
      },
      Nh = $ && $.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      Ph = $ && $.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Js = $ && $.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && Nh(e, t, n);
        return Ph(e, t), e;
      },
      fe = $ && $.__awaiter || function (t, e, n, r) {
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
      de = $ && $.__generator || function (t, e) {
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
      Rh = $ && $.__spreadArray || function (t, e, n) {
        if (n || arguments.length === 2) for (var r = 0, i = e.length, o; r < i; r++) (o || !(r in e)) && (o || (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
        return t.concat(o || Array.prototype.slice.call(e));
      };
    Object.defineProperty($, "__esModule", {
      value: !0
    });
    $.Container = void 0;
    var Mh = Xo(),
      _e = Js(Y()),
      bt = ce(),
      nt = Js(U()),
      Dh = Jr(),
      Vn = oi(),
      kh = Ls(),
      Bh = $s(),
      rt = Gt(),
      Lh = ze(),
      jh = et(),
      Fh = Hs(),
      Vt = vi(),
      Uh = zs(),
      qh = function () {
        function t(e) {
          var n = e || {};
          if (typeof n != "object") throw new Error("" + _e.CONTAINER_OPTIONS_MUST_BE_AN_OBJECT);
          if (n.defaultScope === void 0) n.defaultScope = bt.BindingScopeEnum.Transient;else if (n.defaultScope !== bt.BindingScopeEnum.Singleton && n.defaultScope !== bt.BindingScopeEnum.Transient && n.defaultScope !== bt.BindingScopeEnum.Request) throw new Error("" + _e.CONTAINER_OPTIONS_INVALID_DEFAULT_SCOPE);
          if (n.autoBindInjectable === void 0) n.autoBindInjectable = !1;else if (typeof n.autoBindInjectable != "boolean") throw new Error("" + _e.CONTAINER_OPTIONS_INVALID_AUTO_BIND_INJECTABLE);
          if (n.skipBaseClassChecks === void 0) n.skipBaseClassChecks = !1;else if (typeof n.skipBaseClassChecks != "boolean") throw new Error("" + _e.CONTAINER_OPTIONS_INVALID_SKIP_BASE_CHECK);
          this.options = {
            autoBindInjectable: n.autoBindInjectable,
            defaultScope: n.defaultScope,
            skipBaseClassChecks: n.skipBaseClassChecks
          }, this.id = (0, Lh.id)(), this._bindingDictionary = new Vt.Lookup(), this._snapshots = [], this._middleware = null, this._activations = new Vt.Lookup(), this._deactivations = new Vt.Lookup(), this.parent = null, this._metadataReader = new Dh.MetadataReader(), this._moduleActivationStore = new Uh.ModuleActivationStore();
        }
        return t.merge = function (e, n) {
          for (var r = [], i = 2; i < arguments.length; i++) r[i - 2] = arguments[i];
          var o = new t(),
            s = Rh([e, n], r, !0).map(function (a) {
              return (0, Vn.getBindingDictionary)(a);
            }),
            u = (0, Vn.getBindingDictionary)(o);
          function c(a, l) {
            a.traverse(function (p, m) {
              m.forEach(function (b) {
                l.add(b.serviceIdentifier, b.clone());
              });
            });
          }
          return s.forEach(function (a) {
            c(a, u);
          }), o;
        }, t.prototype.load = function () {
          for (var e = [], n = 0; n < arguments.length; n++) e[n] = arguments[n];
          for (var r = this._getContainerModuleHelpersFactory(), i = 0, o = e; i < o.length; i++) {
            var s = o[i],
              u = r(s.id);
            s.registry(u.bindFunction, u.unbindFunction, u.isboundFunction, u.rebindFunction, u.unbindAsyncFunction, u.onActivationFunction, u.onDeactivationFunction);
          }
        }, t.prototype.loadAsync = function () {
          for (var e = [], n = 0; n < arguments.length; n++) e[n] = arguments[n];
          return fe(this, void 0, void 0, function () {
            var r, i, o, s, u;
            return de(this, function (c) {
              switch (c.label) {
                case 0:
                  r = this._getContainerModuleHelpersFactory(), i = 0, o = e, c.label = 1;
                case 1:
                  return i < o.length ? (s = o[i], u = r(s.id), [4, s.registry(u.bindFunction, u.unbindFunction, u.isboundFunction, u.rebindFunction, u.unbindAsyncFunction, u.onActivationFunction, u.onDeactivationFunction)]) : [3, 4];
                case 2:
                  c.sent(), c.label = 3;
                case 3:
                  return i++, [3, 1];
                case 4:
                  return [2];
              }
            });
          });
        }, t.prototype.unload = function () {
          for (var e = this, n = [], r = 0; r < arguments.length; r++) n[r] = arguments[r];
          n.forEach(function (i) {
            var o = e._removeModuleBindings(i.id);
            e._deactivateSingletons(o), e._removeModuleHandlers(i.id);
          });
        }, t.prototype.unloadAsync = function () {
          for (var e = [], n = 0; n < arguments.length; n++) e[n] = arguments[n];
          return fe(this, void 0, void 0, function () {
            var r, i, o, s;
            return de(this, function (u) {
              switch (u.label) {
                case 0:
                  r = 0, i = e, u.label = 1;
                case 1:
                  return r < i.length ? (o = i[r], s = this._removeModuleBindings(o.id), [4, this._deactivateSingletonsAsync(s)]) : [3, 4];
                case 2:
                  u.sent(), this._removeModuleHandlers(o.id), u.label = 3;
                case 3:
                  return r++, [3, 1];
                case 4:
                  return [2];
              }
            });
          });
        }, t.prototype.bind = function (e) {
          var n = this.options.defaultScope || bt.BindingScopeEnum.Transient,
            r = new Mh.Binding(e, n);
          return this._bindingDictionary.add(e, r), new Bh.BindingToSyntax(r);
        }, t.prototype.rebind = function (e) {
          return this.unbind(e), this.bind(e);
        }, t.prototype.rebindAsync = function (e) {
          return fe(this, void 0, void 0, function () {
            return de(this, function (n) {
              switch (n.label) {
                case 0:
                  return [4, this.unbindAsync(e)];
                case 1:
                  return n.sent(), [2, this.bind(e)];
              }
            });
          });
        }, t.prototype.unbind = function (e) {
          if (this._bindingDictionary.hasKey(e)) {
            var n = this._bindingDictionary.get(e);
            this._deactivateSingletons(n);
          }
          this._removeServiceFromDictionary(e);
        }, t.prototype.unbindAsync = function (e) {
          return fe(this, void 0, void 0, function () {
            var n;
            return de(this, function (r) {
              switch (r.label) {
                case 0:
                  return this._bindingDictionary.hasKey(e) ? (n = this._bindingDictionary.get(e), [4, this._deactivateSingletonsAsync(n)]) : [3, 2];
                case 1:
                  r.sent(), r.label = 2;
                case 2:
                  return this._removeServiceFromDictionary(e), [2];
              }
            });
          });
        }, t.prototype.unbindAll = function () {
          var e = this;
          this._bindingDictionary.traverse(function (n, r) {
            e._deactivateSingletons(r);
          }), this._bindingDictionary = new Vt.Lookup();
        }, t.prototype.unbindAllAsync = function () {
          return fe(this, void 0, void 0, function () {
            var e,
              n = this;
            return de(this, function (r) {
              switch (r.label) {
                case 0:
                  return e = [], this._bindingDictionary.traverse(function (i, o) {
                    e.push(n._deactivateSingletonsAsync(o));
                  }), [4, Promise.all(e)];
                case 1:
                  return r.sent(), this._bindingDictionary = new Vt.Lookup(), [2];
              }
            });
          });
        }, t.prototype.onActivation = function (e, n) {
          this._activations.add(e, n);
        }, t.prototype.onDeactivation = function (e, n) {
          this._deactivations.add(e, n);
        }, t.prototype.isBound = function (e) {
          var n = this._bindingDictionary.hasKey(e);
          return !n && this.parent && (n = this.parent.isBound(e)), n;
        }, t.prototype.isCurrentBound = function (e) {
          return this._bindingDictionary.hasKey(e);
        }, t.prototype.isBoundNamed = function (e, n) {
          return this.isBoundTagged(e, nt.NAMED_TAG, n);
        }, t.prototype.isBoundTagged = function (e, n, r) {
          var i = !1;
          if (this._bindingDictionary.hasKey(e)) {
            var o = this._bindingDictionary.get(e),
              s = (0, Vn.createMockRequest)(this, e, n, r);
            i = o.some(function (u) {
              return u.constraint(s);
            });
          }
          return !i && this.parent && (i = this.parent.isBoundTagged(e, n, r)), i;
        }, t.prototype.snapshot = function () {
          this._snapshots.push(Fh.ContainerSnapshot.of(this._bindingDictionary.clone(), this._middleware, this._activations.clone(), this._deactivations.clone(), this._moduleActivationStore.clone()));
        }, t.prototype.restore = function () {
          var e = this._snapshots.pop();
          if (e === void 0) throw new Error(_e.NO_MORE_SNAPSHOTS_AVAILABLE);
          this._bindingDictionary = e.bindings, this._activations = e.activations, this._deactivations = e.deactivations, this._middleware = e.middleware, this._moduleActivationStore = e.moduleActivationStore;
        }, t.prototype.createChild = function (e) {
          var n = new t(e || this.options);
          return n.parent = this, n;
        }, t.prototype.applyMiddleware = function () {
          for (var e = [], n = 0; n < arguments.length; n++) e[n] = arguments[n];
          var r = this._middleware ? this._middleware : this._planAndResolve();
          this._middleware = e.reduce(function (i, o) {
            return o(i);
          }, r);
        }, t.prototype.applyCustomMetadataReader = function (e) {
          this._metadataReader = e;
        }, t.prototype.get = function (e) {
          var n = this._getNotAllArgs(e, !1);
          return this._getButThrowIfAsync(n);
        }, t.prototype.getAsync = function (e) {
          return fe(this, void 0, void 0, function () {
            var n;
            return de(this, function (r) {
              return n = this._getNotAllArgs(e, !1), [2, this._get(n)];
            });
          });
        }, t.prototype.getTagged = function (e, n, r) {
          var i = this._getNotAllArgs(e, !1, n, r);
          return this._getButThrowIfAsync(i);
        }, t.prototype.getTaggedAsync = function (e, n, r) {
          return fe(this, void 0, void 0, function () {
            var i;
            return de(this, function (o) {
              return i = this._getNotAllArgs(e, !1, n, r), [2, this._get(i)];
            });
          });
        }, t.prototype.getNamed = function (e, n) {
          return this.getTagged(e, nt.NAMED_TAG, n);
        }, t.prototype.getNamedAsync = function (e, n) {
          return this.getTaggedAsync(e, nt.NAMED_TAG, n);
        }, t.prototype.getAll = function (e) {
          var n = this._getAllArgs(e);
          return this._getButThrowIfAsync(n);
        }, t.prototype.getAllAsync = function (e) {
          var n = this._getAllArgs(e);
          return this._getAll(n);
        }, t.prototype.getAllTagged = function (e, n, r) {
          var i = this._getNotAllArgs(e, !0, n, r);
          return this._getButThrowIfAsync(i);
        }, t.prototype.getAllTaggedAsync = function (e, n, r) {
          var i = this._getNotAllArgs(e, !0, n, r);
          return this._getAll(i);
        }, t.prototype.getAllNamed = function (e, n) {
          return this.getAllTagged(e, nt.NAMED_TAG, n);
        }, t.prototype.getAllNamedAsync = function (e, n) {
          return this.getAllTaggedAsync(e, nt.NAMED_TAG, n);
        }, t.prototype.resolve = function (e) {
          var n = this.isBound(e);
          n || this.bind(e).toSelf();
          var r = this.get(e);
          return n || this.unbind(e), r;
        }, t.prototype._preDestroy = function (e, n) {
          var r, i;
          if (Reflect.hasMetadata(nt.PRE_DESTROY, e)) {
            var o = Reflect.getMetadata(nt.PRE_DESTROY, e);
            return (i = (r = n)[o.value]) === null || i === void 0 ? void 0 : i.call(r);
          }
        }, t.prototype._removeModuleHandlers = function (e) {
          var n = this._moduleActivationStore.remove(e);
          this._activations.removeIntersection(n.onActivations), this._deactivations.removeIntersection(n.onDeactivations);
        }, t.prototype._removeModuleBindings = function (e) {
          return this._bindingDictionary.removeByCondition(function (n) {
            return n.moduleId === e;
          });
        }, t.prototype._deactivate = function (e, n) {
          var r = this,
            i = Object.getPrototypeOf(n).constructor;
          try {
            if (this._deactivations.hasKey(e.serviceIdentifier)) {
              var o = this._deactivateContainer(n, this._deactivations.get(e.serviceIdentifier).values());
              if ((0, rt.isPromise)(o)) return this._handleDeactivationError(o.then(function () {
                return r._propagateContainerDeactivationThenBindingAndPreDestroyAsync(e, n, i);
              }), i);
            }
            var s = this._propagateContainerDeactivationThenBindingAndPreDestroy(e, n, i);
            if ((0, rt.isPromise)(s)) return this._handleDeactivationError(s, i);
          } catch (u) {
            if (u instanceof Error) throw new Error(_e.ON_DEACTIVATION_ERROR(i.name, u.message));
          }
        }, t.prototype._handleDeactivationError = function (e, n) {
          return fe(this, void 0, void 0, function () {
            var r;
            return de(this, function (i) {
              switch (i.label) {
                case 0:
                  return i.trys.push([0, 2,, 3]), [4, e];
                case 1:
                  return i.sent(), [3, 3];
                case 2:
                  if (r = i.sent(), r instanceof Error) throw new Error(_e.ON_DEACTIVATION_ERROR(n.name, r.message));
                  return [3, 3];
                case 3:
                  return [2];
              }
            });
          });
        }, t.prototype._deactivateContainer = function (e, n) {
          for (var r = this, i = n.next(); i.value;) {
            var o = i.value(e);
            if ((0, rt.isPromise)(o)) return o.then(function () {
              return r._deactivateContainerAsync(e, n);
            });
            i = n.next();
          }
        }, t.prototype._deactivateContainerAsync = function (e, n) {
          return fe(this, void 0, void 0, function () {
            var r;
            return de(this, function (i) {
              switch (i.label) {
                case 0:
                  r = n.next(), i.label = 1;
                case 1:
                  return r.value ? [4, r.value(e)] : [3, 3];
                case 2:
                  return i.sent(), r = n.next(), [3, 1];
                case 3:
                  return [2];
              }
            });
          });
        }, t.prototype._getContainerModuleHelpersFactory = function () {
          var e = this,
            n = function (l, p) {
              l._binding.moduleId = p;
            },
            r = function (l) {
              return function (p) {
                var m = e.bind(p);
                return n(m, l), m;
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
            u = function (l) {
              return function (p) {
                var m = e.rebind(p);
                return n(m, l), m;
              };
            },
            c = function (l) {
              return function (p, m) {
                e._moduleActivationStore.addActivation(l, p, m), e.onActivation(p, m);
              };
            },
            a = function (l) {
              return function (p, m) {
                e._moduleActivationStore.addDeactivation(l, p, m), e.onDeactivation(p, m);
              };
            };
          return function (l) {
            return {
              bindFunction: r(l),
              isboundFunction: s(),
              onActivationFunction: c(l),
              onDeactivationFunction: a(l),
              rebindFunction: u(l),
              unbindFunction: i(),
              unbindAsyncFunction: o()
            };
          };
        }, t.prototype._getAll = function (e) {
          return Promise.all(this._get(e));
        }, t.prototype._get = function (e) {
          var n = $n($n({}, e), {
            contextInterceptor: function (i) {
              return i;
            },
            targetType: bt.TargetTypeEnum.Variable
          });
          if (this._middleware) {
            var r = this._middleware(n);
            if (r == null) throw new Error(_e.INVALID_MIDDLEWARE_RETURN);
            return r;
          }
          return this._planAndResolve()(n);
        }, t.prototype._getButThrowIfAsync = function (e) {
          var n = this._get(e);
          if ((0, rt.isPromiseOrContainsPromise)(n)) throw new Error(_e.LAZY_IN_SYNC(e.serviceIdentifier));
          return n;
        }, t.prototype._getAllArgs = function (e) {
          var n = {
            avoidConstraints: !0,
            isMultiInject: !0,
            serviceIdentifier: e
          };
          return n;
        }, t.prototype._getNotAllArgs = function (e, n, r, i) {
          var o = {
            avoidConstraints: !1,
            isMultiInject: n,
            serviceIdentifier: e,
            key: r,
            value: i
          };
          return o;
        }, t.prototype._planAndResolve = function () {
          var e = this;
          return function (n) {
            var r = (0, Vn.plan)(e._metadataReader, e, n.isMultiInject, n.targetType, n.serviceIdentifier, n.key, n.value, n.avoidConstraints);
            r = n.contextInterceptor(r);
            var i = (0, kh.resolve)(r);
            return i;
          };
        }, t.prototype._deactivateIfSingleton = function (e) {
          var n = this;
          if (e.activated) return (0, rt.isPromise)(e.cache) ? e.cache.then(function (r) {
            return n._deactivate(e, r);
          }) : this._deactivate(e, e.cache);
        }, t.prototype._deactivateSingletons = function (e) {
          for (var n = 0, r = e; n < r.length; n++) {
            var i = r[n],
              o = this._deactivateIfSingleton(i);
            if ((0, rt.isPromise)(o)) throw new Error(_e.ASYNC_UNBIND_REQUIRED);
          }
        }, t.prototype._deactivateSingletonsAsync = function (e) {
          return fe(this, void 0, void 0, function () {
            var n = this;
            return de(this, function (r) {
              switch (r.label) {
                case 0:
                  return [4, Promise.all(e.map(function (i) {
                    return n._deactivateIfSingleton(i);
                  }))];
                case 1:
                  return r.sent(), [2];
              }
            });
          });
        }, t.prototype._propagateContainerDeactivationThenBindingAndPreDestroy = function (e, n, r) {
          return this.parent ? this._deactivate.bind(this.parent)(e, n) : this._bindingDeactivationAndPreDestroy(e, n, r);
        }, t.prototype._propagateContainerDeactivationThenBindingAndPreDestroyAsync = function (e, n, r) {
          return fe(this, void 0, void 0, function () {
            return de(this, function (i) {
              switch (i.label) {
                case 0:
                  return this.parent ? [4, this._deactivate.bind(this.parent)(e, n)] : [3, 2];
                case 1:
                  return i.sent(), [3, 4];
                case 2:
                  return [4, this._bindingDeactivationAndPreDestroyAsync(e, n, r)];
                case 3:
                  i.sent(), i.label = 4;
                case 4:
                  return [2];
              }
            });
          });
        }, t.prototype._removeServiceFromDictionary = function (e) {
          try {
            this._bindingDictionary.remove(e);
          } catch {
            throw new Error(_e.CANNOT_UNBIND + " " + (0, jh.getServiceIdentifierAsString)(e));
          }
        }, t.prototype._bindingDeactivationAndPreDestroy = function (e, n, r) {
          var i = this;
          if (typeof e.onDeactivation == "function") {
            var o = e.onDeactivation(n);
            if ((0, rt.isPromise)(o)) return o.then(function () {
              return i._preDestroy(r, n);
            });
          }
          return this._preDestroy(r, n);
        }, t.prototype._bindingDeactivationAndPreDestroyAsync = function (e, n, r) {
          return fe(this, void 0, void 0, function () {
            return de(this, function (i) {
              switch (i.label) {
                case 0:
                  return typeof e.onDeactivation != "function" ? [3, 2] : [4, e.onDeactivation(n)];
                case 1:
                  i.sent(), i.label = 2;
                case 2:
                  return [4, this._preDestroy(r, n)];
                case 3:
                  return i.sent(), [2];
              }
            });
          });
        }, t;
      }();
    $.Container = qh;
  });
  var Zs = g(wt => {
    "use strict";

    Object.defineProperty(wt, "__esModule", {
      value: !0
    });
    wt.AsyncContainerModule = wt.ContainerModule = void 0;
    var Qs = ze(),
      Gh = function () {
        function t(e) {
          this.id = (0, Qs.id)(), this.registry = e;
        }
        return t;
      }();
    wt.ContainerModule = Gh;
    var Wh = function () {
      function t(e) {
        this.id = (0, Qs.id)(), this.registry = e;
      }
      return t;
    }();
    wt.AsyncContainerModule = Wh;
  });
  var ea = g(Hn => {
    "use strict";

    Object.defineProperty(Hn, "__esModule", {
      value: !0
    });
    Hn.getFirstArrayDuplicate = void 0;
    function Vh(t) {
      for (var e = new Set(), n = 0, r = t; n < r.length; n++) {
        var i = r[n];
        if (e.has(i)) return i;
        e.add(i);
      }
    }
    Hn.getFirstArrayDuplicate = Vh;
  });
  var We = g(X => {
    "use strict";

    var $h = X && X.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      Hh = X && X.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      na = X && X.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && $h(e, t, n);
        return Hh(e, t), e;
      };
    Object.defineProperty(X, "__esModule", {
      value: !0
    });
    X.createTaggedDecorator = X.tagProperty = X.tagParameter = X.decorate = void 0;
    var Kn = na(Y()),
      ra = na(U()),
      Kh = ea();
    function Yh(t) {
      return t.prototype !== void 0;
    }
    function zh(t) {
      if (t !== void 0) throw new Error(Kn.INVALID_DECORATOR_OPERATION);
    }
    function ia(t, e, n, r) {
      zh(e), sa(ra.TAGGED, t, n.toString(), r);
    }
    X.tagParameter = ia;
    function oa(t, e, n) {
      if (Yh(t)) throw new Error(Kn.INVALID_DECORATOR_OPERATION);
      sa(ra.TAGGED_PROP, t.constructor, e, n);
    }
    X.tagProperty = oa;
    function Jh(t) {
      var e = [];
      if (Array.isArray(t)) {
        e = t;
        var n = (0, Kh.getFirstArrayDuplicate)(e.map(function (r) {
          return r.key;
        }));
        if (n !== void 0) throw new Error(Kn.DUPLICATED_METADATA + " " + n.toString());
      } else e = [t];
      return e;
    }
    function sa(t, e, n, r) {
      var i = Jh(r),
        o = {};
      Reflect.hasOwnMetadata(t, e) && (o = Reflect.getMetadata(t, e));
      var s = o[n];
      if (s === void 0) s = [];else for (var u = function (p) {
          if (i.some(function (m) {
            return m.key === p.key;
          })) throw new Error(Kn.DUPLICATED_METADATA + " " + p.key.toString());
        }, c = 0, a = s; c < a.length; c++) {
        var l = a[c];
        u(l);
      }
      s.push.apply(s, i), o[n] = s, Reflect.defineMetadata(t, o, e);
    }
    function Xh(t) {
      return function (e, n, r) {
        typeof r == "number" ? ia(e, n, r, t) : oa(e, n, t);
      };
    }
    X.createTaggedDecorator = Xh;
    function ta(t, e) {
      Reflect.decorate(t, e);
    }
    function Qh(t, e) {
      return function (n, r) {
        e(n, r, t);
      };
    }
    function Zh(t, e, n) {
      typeof n == "number" ? ta([Qh(n, t)], e) : typeof n == "string" ? Reflect.decorate([t], e, n) : ta([t], e);
    }
    X.decorate = Zh;
  });
  var ua = g(Oe => {
    "use strict";

    var eg = Oe && Oe.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      tg = Oe && Oe.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      aa = Oe && Oe.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && eg(e, t, n);
        return tg(e, t), e;
      };
    Object.defineProperty(Oe, "__esModule", {
      value: !0
    });
    Oe.injectable = void 0;
    var ng = aa(Y()),
      bi = aa(U());
    function rg() {
      return function (t) {
        if (Reflect.hasOwnMetadata(bi.PARAM_TYPES, t)) throw new Error(ng.DUPLICATED_INJECTABLE_DECORATOR);
        var e = Reflect.getMetadata(bi.DESIGN_PARAM_TYPES, t) || [];
        return Reflect.defineMetadata(bi.PARAM_TYPES, e, t), t;
      };
    }
    Oe.injectable = rg;
  });
  var ca = g(Yn => {
    "use strict";

    Object.defineProperty(Yn, "__esModule", {
      value: !0
    });
    Yn.tagged = void 0;
    var ig = ye(),
      og = We();
    function sg(t, e) {
      return (0, og.createTaggedDecorator)(new ig.Metadata(t, e));
    }
    Yn.tagged = sg;
  });
  var la = g(Ne => {
    "use strict";

    var ag = Ne && Ne.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      ug = Ne && Ne.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      cg = Ne && Ne.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && ag(e, t, n);
        return ug(e, t), e;
      };
    Object.defineProperty(Ne, "__esModule", {
      value: !0
    });
    Ne.named = void 0;
    var lg = cg(U()),
      fg = ye(),
      dg = We();
    function pg(t) {
      return (0, dg.createTaggedDecorator)(new fg.Metadata(lg.NAMED_TAG, t));
    }
    Ne.named = pg;
  });
  var wi = g(zn => {
    "use strict";

    Object.defineProperty(zn, "__esModule", {
      value: !0
    });
    zn.injectBase = void 0;
    var hg = Y(),
      gg = ye(),
      mg = We();
    function yg(t) {
      return function (e) {
        return function (n, r, i) {
          if (e === void 0) {
            var o = typeof n == "function" ? n.name : n.constructor.name;
            throw new Error((0, hg.UNDEFINED_INJECT_ANNOTATION)(o));
          }
          return (0, mg.createTaggedDecorator)(new gg.Metadata(t, e))(n, r, i);
        };
      };
    }
    zn.injectBase = yg;
  });
  var fa = g(Pe => {
    "use strict";

    var _g = Pe && Pe.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      vg = Pe && Pe.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      bg = Pe && Pe.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && _g(e, t, n);
        return vg(e, t), e;
      };
    Object.defineProperty(Pe, "__esModule", {
      value: !0
    });
    Pe.inject = void 0;
    var wg = bg(U()),
      Sg = wi(),
      Tg = (0, Sg.injectBase)(wg.INJECT_TAG);
    Pe.inject = Tg;
  });
  var da = g(Re => {
    "use strict";

    var Eg = Re && Re.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      xg = Re && Re.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Ag = Re && Re.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && Eg(e, t, n);
        return xg(e, t), e;
      };
    Object.defineProperty(Re, "__esModule", {
      value: !0
    });
    Re.optional = void 0;
    var Cg = Ag(U()),
      Ig = ye(),
      Og = We();
    function Ng() {
      return (0, Og.createTaggedDecorator)(new Ig.Metadata(Cg.OPTIONAL_TAG, !0));
    }
    Re.optional = Ng;
  });
  var pa = g(Me => {
    "use strict";

    var Pg = Me && Me.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      Rg = Me && Me.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Mg = Me && Me.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && Pg(e, t, n);
        return Rg(e, t), e;
      };
    Object.defineProperty(Me, "__esModule", {
      value: !0
    });
    Me.unmanaged = void 0;
    var Dg = Mg(U()),
      kg = ye(),
      Bg = We();
    function Lg() {
      return function (t, e, n) {
        var r = new kg.Metadata(Dg.UNMANAGED_TAG, !0);
        (0, Bg.tagParameter)(t, e, n, r);
      };
    }
    Me.unmanaged = Lg;
  });