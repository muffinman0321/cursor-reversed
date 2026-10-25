var Bat = {
  "1.0": "Background Agent preview for everyone, diagrams and tables in Chat, Jupyter Notebook support and more",
  "0.50": "Background Agent and refreshed Quick Edit",
  "0.49": "Rules generation, improved agent terminal, MCP images",
  "0.48": "Multi-chat support, custom modes, faster indexing",
  "0.47": "Quality improvements, bug fixes, keyboard bindings",
  "0.46": "Agent is here. New clean look. Sonnet 3.7. MCP and more."
};
I(), Hf(), ti(), b_();
var lfm = To(!1);
function ufm(e, t, n) {
  const i = Ug(),
    r = () => {
      i.set(lfm, n.isVisible(e, t));
    };
  r();
  const s = $a(i, lfm);
  return sn(() => {
    const o = n.onDidChangePartVisibility(() => {
      r();
    });
    Rn(() => {
      o.dispose();
    });
  }), s;
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Jt(), tg(), XC(), bp(), rf(), I(), Ve(), ti(), zy(), Jt(), xo(), pT();
var M2S = "workbench.view.explorer",
  D2S = "workbench.view.scm",
  P2S = "workbench.view.extensions",
  Bqn = class {
    constructor(e) {
      this.elements = e;
    }
  },
  dfm = "sidebar2.sidebarData.memoized.v1";
function L2S(e, t, n, i) {
  const r = e.get(dfm, -1),
    s = {};
  if (r) try {
    const l = JSON.parse(r);
    l && ("pinnedViewContainerIDs" in l && (s.pinnedViewContainerIDs = l.pinnedViewContainerIDs), "viewContainerOrders" in l && (s.viewContainerOrders = l.viewContainerOrders));
  } catch (l) {
    console.error(l);
  }
  const o = {
      viewContainers: new Bqn(t),
      dimensionOfEntireSidebar: new Pc(0, 0),
      activeViewContainerID: n,
      pinnedViewContainerIDs: [M2S, etr, D2S, P2S],
      viewContainerOrders: {},
      heightOfTitle: 35,
      activeComposite: void 0,
      showComposite: !0,
      theme: i,
      ...s
    },
    [a, c] = DV(o);
  return [a, c];
}
function Uqn(e, t) {
  const n = {
    pinnedViewContainerIDs: t.pinnedViewContainerIDs,
    viewContainerOrders: t.viewContainerOrders
  };
  try {
    e.store(dfm, JSON.stringify(n), -1, 1);
  } catch (i) {
    console.error(i);
  }
}
var hfm = pR(),
  N2S = e => _e(hfm.Provider, {
    value: e,
    get children() {
      return e.children;
    }
  });
function o0r() {
  const e = gk(hfm);
  if (!e) throw new Error("No SidebarContext found");
  return e;
}
function USe(e, t) {
  return e === i3t ? !0 : t.pinnedViewContainerIDs.includes(e);
}
var O2S = Et("<div>"),
  F2S = Et("<div class=sidebar2-compositeComponent>");
function B2S(e) {
  const t = o0r();
  let n;
  const [i, r] = $t(void 0);
  let s;
  sn(() => {
    n !== void 0 && (s = new vIe(n, p0e), s.hide(), Rn(() => {
      s?.dispose();
    }));
  });
  const o = new Map(),
    a = new Map();
  return Rn(() => {
    for (const c of o.values()) c.composite.dispose(), c.progress?.dispose();
  }), sn(() => {
    const c = [];
    if (!t.sidebarData.showComposite) {
      s?.stop().hide();
      return;
    }
    if (!t.sidebarData.activeViewContainerID) return;
    let l = o.get(t.sidebarData.activeViewContainerID);
    if (!l) {
      const f = t.compositeRegistry.getComposite(t.sidebarData.activeViewContainerID);
      if (!f) {
        console.error(`no composite descriptor found for ${t.sidebarData.activeViewContainerID}`);
        return;
      }
      const v = new class extends sYo {
          constructor() {
            super(t.sidebarData.activeViewContainerID, !0);
          }
        }(),
        b = s ? new rYo(s, v) : void 0,
        y = t.instantiationService.createChild(b ? new wy([_2, b]) : new wy()),
        w = f.instantiate(y);
      l = {
        composite: w,
        progress: b,
        progressScope: v
      }, o.set(w.getId(), l);
    }
    const u = l.composite;
    t.setSidebarData("activeComposite", {
      composite: u,
      progress: l.progress
    }), o.forEach((f, v) => {
      v === t.sidebarData.activeViewContainerID ? f.progressScope.PUBLIC_BE_CAREFUL_onScopeOpened(v) : f.progressScope.PUBLIC_BE_CAREFUL_onScopeClosed(v);
    });
    let h = a.get(u.getId());
    h || (h = ze(".composite"), h.classList.add(...e.compositeCSSClass.split(" ")), h.style.height = "100%", h.style.width = "100%", h.id = u.getId(), u.create(h), u.updateStyles(), a.set(u.getId(), h));
    function p(f) {
      const v = f?.getMenuIds(),
        b = f?.getActions().slice(0) || [],
        y = f?.getSecondaryActions().slice(0) || [];
      e.toolbar.context = t?.sidebarData.activeComposite?.composite.getActionsContext() ?? null, e.toolbar.setActions(OV(b), OV(y), v);
    }
    const g = u.onTitleAreaUpdate(() => {
      p(u);
    });
    c.push(g), e.toolbar.actionRunner = u.getActionRunner(), p(u), r(h), Rn(() => {
      c.forEach(f => f.dispose());
    });
  }), sn(() => {
    const c = t.sidebarData.activeComposite?.composite;
    c && (c.setVisible(!0), Rn(() => {
      c.setVisible(!1);
    }));
  }), sn(() => {
    const c = t.sidebarData.activeComposite?.composite;
    if (!c) return;
    const l = t.sidebarData.dimensionOfEntireSidebar.height - t.sidebarData.heightOfTitle - e.sideBarMenuHeight;
    c.layout(new Pc(t.sidebarData.dimensionOfEntireSidebar.width, l));
  }), (() => {
    var c = F2S(),
      l = n;
    return typeof l == "function" ? ou(l, c) : n = c, c.style.setProperty("position", "absolute"), c.style.setProperty("left", "0px"), c.style.setProperty("right", "0px"), c.style.setProperty("bottom", "0px"), Fe(c, _e(Dt, {
      get when() {
        return e.show;
      },
      get children() {
        var u = O2S();
        return u.style.setProperty("height", "100%"), Fe(u, i), Dn(h => (h = `${t.sidebarData.dimensionOfEntireSidebar.width}px`) != null ? u.style.setProperty("width", h) : u.style.removeProperty("width")), u;
      }
    })), Dn(u => (u = `${t.sidebarData.heightOfTitle}px`) != null ? c.style.setProperty("top", u) : c.style.removeProperty("top")), c;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), I(), I();
var a0r = class {
    constructor(e) {
      this.x = Math.floor(e.x), this.y = Math.floor(e.y), this.width = Math.floor(e.width), this.height = Math.floor(e.height);
    }
    get rect() {
      return {
        x: this.x,
        y: this.y,
        width: this.width,
        height: this.height
      };
    }
    get left() {
      return this.x;
    }
    get top() {
      return this.y;
    }
    get right() {
      return this.x + this.width;
    }
    get bottom() {
      return this.y + this.height;
    }
    get center() {
      return {
        x: this.x + this.width * .5,
        y: this.y + this.height * .5
      };
    }
    get corners() {
      return {
        topLeft: {
          x: this.left,
          y: this.top
        },
        topRight: {
          x: this.right,
          y: this.top
        },
        bottomRight: {
          x: this.left,
          y: this.bottom
        },
        bottomLeft: {
          x: this.right,
          y: this.bottom
        }
      };
    }
  },
  Btn = e => {
    let t = new a0r(e.getBoundingClientRect());
    const {
      transform: n
    } = getComputedStyle(e);
    return n && (t = U2S(t, n)), t;
  },
  U2S = (e, t) => {
    let n, i;
    if (t.startsWith("matrix3d(")) {
      const r = t.slice(9, -1).split(/, /);
      n = +r[12], i = +r[13];
    } else if (t.startsWith("matrix(")) {
      const r = t.slice(7, -1).split(/, /);
      n = +r[4], i = +r[5];
    } else n = 0, i = 0;
    return new a0r({
      ...e,
      x: e.x - n,
      y: e.y - i
    });
  },
  ixe = () => ({
    x: 0,
    y: 0
  }),
  Bpa = (e, t) => e.x === t.x && e.y === t.y,
  Upa = (e, t) => new a0r({
    ...e,
    x: e.x + t.x,
    y: e.y + t.y
  }),
  $2S = (e, t) => Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2)),
  H2S = (e, t) => {
    const n = Math.max(e.top, t.top),
      i = Math.max(e.left, t.left),
      r = Math.min(e.right, t.right),
      s = Math.min(e.bottom, t.bottom),
      o = r - i,
      a = s - n;
    if (i < r && n < s) {
      const c = e.width * e.height,
        l = t.width * t.height,
        u = o * a;
      return u / (c + l - u);
    }
    return 0;
  },
  $pa = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height,
  W2S = (e, t, n) => {
    const i = e.transformed.center,
      r = {
        distance: 1 / 0,
        droppable: null
      };
    for (const s of t) {
      const o = $2S(i, s.layout.center);
      o < r.distance ? (r.distance = o, r.droppable = s) : o === r.distance && s.id === n.activeDroppableId && (r.droppable = s);
    }
    return r.droppable;
  },
  G2S = (e, t, n) => {
    const i = e.transformed,
      r = {
        ratio: 0,
        droppable: null
      };
    for (const s of t) {
      const o = H2S(i, s.layout);
      o > r.ratio ? (r.ratio = o, r.droppable = s) : o > 0 && o === r.ratio && s.id === n.activeDroppableId && (r.droppable = s);
    }
    return r.droppable;
  };
I(), ti(), I(), ti(), I(), Ve(), ti(), zy();
var pfm = pR(),
  j2S = e => {
    const t = Fk({
        collisionDetector: G2S
      }, e),
      [n, i] = DV({
        draggables: {},
        droppables: {},
        sensors: {},
        active: {
          draggableId: null,
          get draggable() {
            return n.active.draggableId !== null ? n.draggables[n.active.draggableId] : null;
          },
          droppableId: null,
          get droppable() {
            return n.active.droppableId !== null ? n.droppables[n.active.droppableId] : null;
          },
          sensorId: null,
          get sensor() {
            return n.active.sensorId !== null ? n.sensors[n.active.sensorId] : null;
          },
          overlay: null
        }
      }),
      r = (j, q, z) => {
        const Y = j.substring(0, j.length - 1);
        if (!yr(() => n[j][q])) {
          console.warn(`Cannot add transformer to nonexistent ${Y} with id: ${q}`);
          return;
        }
        i(j, q, "transformers", z.id, z);
      },
      s = (j, q, z) => {
        const Y = j.substring(0, j.length - 1);
        if (!yr(() => n[j][q])) {
          console.warn(`Cannot remove transformer from nonexistent ${Y} with id: ${q}`);
          return;
        }
        if (!yr(() => n[j][q].transformers[z])) {
          console.warn(`Cannot remove from ${Y} with id ${q}, nonexistent transformer with id: ${z}`);
          return;
        }
        i(j, q, "transformers", z, void 0);
      },
      o = ({
        id: j,
        node: q,
        layout: z,
        data: Y
      }) => {
        const Z = n.draggables[j],
          X = {
            id: j,
            node: q,
            layout: z,
            data: Y,
            _pendingCleanup: !1
          };
        let K;
        if (!Z) Object.defineProperties(X, {
          transformers: {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: {}
          },
          transform: {
            enumerable: !0,
            configurable: !0,
            get: () => {
              if (n.active.overlay) return ixe();
              const Q = Object.values(n.draggables[j].transformers);
              return Q.sort((te, ee) => te.order - ee.order), Q.reduce((te, ee) => ee.callback(te), ixe());
            }
          },
          transformed: {
            enumerable: !0,
            configurable: !0,
            get: () => Upa(n.draggables[j].layout, n.draggables[j].transform)
          }
        });else if (n.active.draggableId === j && !n.active.overlay) {
          const Q = {
              x: Z.layout.x - z.x,
              y: Z.layout.y - z.y
            },
            te = "addDraggable-existing-offset",
            ee = Z.transformers[te],
            ne = ee ? ee.callback(Q) : Q;
          K = {
            id: te,
            order: 100,
            callback: oe => ({
              x: oe.x + ne.x,
              y: oe.y + ne.y
            })
          }, H(() => s("draggables", j, te));
        }
        bh(() => {
          i("draggables", j, X), K && r("draggables", j, K);
        }), n.active.draggable && x();
      },
      a = j => {
        if (!yr(() => n.draggables[j])) {
          console.warn(`Cannot remove nonexistent draggable with id: ${j}`);
          return;
        }
        i("draggables", j, "_pendingCleanup", !0), queueMicrotask(() => c(j));
      },
      c = j => {
        if (n.draggables[j]?._pendingCleanup) {
          const q = n.active.draggableId === j;
          bh(() => {
            q && i("active", "draggableId", null), i("draggables", j, void 0);
          });
        }
      },
      l = ({
        id: j,
        node: q,
        layout: z,
        data: Y
      }) => {
        const Z = n.droppables[j],
          X = {
            id: j,
            node: q,
            layout: z,
            data: Y,
            _pendingCleanup: !1
          };
        Z || Object.defineProperties(X, {
          transformers: {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: {}
          },
          transform: {
            enumerable: !0,
            configurable: !0,
            get: () => {
              const K = Object.values(n.droppables[j].transformers);
              return K.sort((Q, te) => Q.order - te.order), K.reduce((Q, te) => te.callback(Q), ixe());
            }
          },
          transformed: {
            enumerable: !0,
            configurable: !0,
            get: () => Upa(n.droppables[j].layout, n.droppables[j].transform)
          }
        }), i("droppables", j, X), n.active.draggable && x();
      },
      u = j => {
        if (!yr(() => n.droppables[j])) {
          console.warn(`Cannot remove nonexistent droppable with id: ${j}`);
          return;
        }
        i("droppables", j, "_pendingCleanup", !0), queueMicrotask(() => h(j));
      },
      h = j => {
        if (n.droppables[j]?._pendingCleanup) {
          const q = n.active.droppableId === j;
          bh(() => {
            q && i("active", "droppableId", null), i("droppables", j, void 0);
          });
        }
      },
      p = ({
        id: j,
        activators: q
      }) => {
        i("sensors", j, {
          id: j,
          activators: q,
          coordinates: {
            origin: {
              x: 0,
              y: 0
            },
            current: {
              x: 0,
              y: 0
            },
            get delta() {
              return {
                x: n.sensors[j].coordinates.current.x - n.sensors[j].coordinates.origin.x,
                y: n.sensors[j].coordinates.current.y - n.sensors[j].coordinates.origin.y
              };
            }
          }
        });
      },
      g = j => {
        if (!yr(() => n.sensors[j])) {
          console.warn(`Cannot remove nonexistent sensor with id: ${j}`);
          return;
        }
        const q = n.active.sensorId === j;
        bh(() => {
          q && i("active", "sensorId", null), i("sensors", j, void 0);
        });
      },
      f = ({
        node: j,
        layout: q
      }) => {
        const z = n.active.overlay,
          Y = {
            node: j,
            layout: q
          };
        z || Object.defineProperties(Y, {
          id: {
            enumerable: !0,
            configurable: !0,
            get: () => n.active.draggable?.id
          },
          data: {
            enumerable: !0,
            configurable: !0,
            get: () => n.active.draggable?.data
          },
          transformers: {
            enumerable: !0,
            configurable: !0,
            get: () => Object.fromEntries(Object.entries(n.active.draggable ? n.active.draggable.transformers : {}).filter(([Z]) => Z !== "addDraggable-existing-offset"))
          },
          transform: {
            enumerable: !0,
            configurable: !0,
            get: () => {
              const Z = Object.values(n.active.overlay ? n.active.overlay.transformers : []);
              return Z.sort((X, K) => X.order - K.order), Z.reduce((X, K) => K.callback(X), ixe());
            }
          },
          transformed: {
            enumerable: !0,
            configurable: !0,
            get: () => n.active.overlay ? Upa(n.active.overlay.layout, n.active.overlay.transform) : new a0r({
              x: 0,
              y: 0,
              width: 0,
              height: 0
            })
          }
        }), i("active", "overlay", Y);
      },
      v = () => i("active", "overlay", null),
      b = (j, q) => {
        bh(() => {
          i("sensors", j, "coordinates", {
            origin: {
              ...q
            },
            current: {
              ...q
            }
          }), i("active", "sensorId", j);
        });
      },
      y = j => {
        const q = n.active.sensorId;
        if (!q) {
          console.warn("Cannot move sensor when no sensor active.");
          return;
        }
        i("sensors", q, "coordinates", "current", {
          ...j
        });
      },
      w = () => i("active", "sensorId", null),
      E = (j, q) => {
        const z = {};
        for (const Z of Object.values(n.sensors)) if (Z) for (const [X, K] of Object.entries(Z.activators)) z[X] ??= [], z[X].push({
          sensor: Z,
          activator: K
        });
        const Y = {};
        for (const Z in z) {
          let X = Z;
          q && (X = `on${Z}`), Y[X] = K => {
            for (const {
              activator: Q
            } of z[Z]) {
              if (n.active.sensor) break;
              Q(K, j);
            }
          };
        }
        return Y;
      },
      x = () => {
        let j = !1;
        const q = Object.values(n.draggables),
          z = Object.values(n.droppables),
          Y = n.active.overlay;
        return bh(() => {
          const Z = new WeakMap();
          for (const X of q) if (X) {
            const K = X.layout;
            Z.has(X.node) || Z.set(X.node, Btn(X.node));
            const Q = Z.get(X.node);
            $pa(K, Q) || (i("draggables", X.id, "layout", Q), j = !0);
          }
          for (const X of z) if (X) {
            const K = X.layout;
            Z.has(X.node) || Z.set(X.node, Btn(X.node));
            const Q = Z.get(X.node);
            $pa(K, Q) || (i("droppables", X.id, "layout", Q), j = !0);
          }
          if (Y) {
            const X = Y.layout,
              K = Btn(Y.node);
            $pa(X, K) || (i("active", "overlay", "layout", K), j = !0);
          }
        }), j;
      },
      A = () => {
        const j = n.active.overlay ?? n.active.draggable;
        if (j) {
          const q = t.collisionDetector(j, Object.values(n.droppables), {
              activeDroppableId: n.active.droppableId
            }),
            z = q ? q.id : null;
          n.active.droppableId !== z && i("active", "droppableId", z);
        }
      },
      M = j => {
        const q = {
          id: "sensorMove",
          order: 0,
          callback: z => n.active.sensor ? {
            x: z.x + n.active.sensor.coordinates.delta.x,
            y: z.y + n.active.sensor.coordinates.delta.y
          } : z
        };
        x(), bh(() => {
          i("active", "draggableId", j), r("draggables", j, q);
        }), A();
      },
      D = () => {
        const j = yr(() => n.active.draggableId);
        bh(() => {
          j !== null && s("draggables", j, "sensorMove"), i("active", ["draggableId", "droppableId"], null);
        }), x();
      },
      L = j => {
        sn(() => {
          const q = n.active.draggable;
          q && yr(() => j({
            draggable: q
          }));
        });
      },
      O = j => {
        sn(() => {
          const q = n.active.draggable;
          if (q) {
            const z = yr(() => n.active.overlay);
            Object.values(z ? z.transform : q.transform), yr(() => j({
              draggable: q,
              overlay: z
            }));
          }
        });
      },
      F = j => {
        sn(() => {
          const q = n.active.draggable,
            z = n.active.droppable;
          q && yr(() => j({
            draggable: q,
            droppable: z,
            overlay: n.active.overlay
          }));
        });
      },
      H = j => {
        sn(({
          previousDraggable: q,
          previousDroppable: z,
          previousOverlay: Y
        }) => {
          const Z = n.active.draggable,
            X = Z ? n.active.droppable : null,
            K = Z ? n.active.overlay : null;
          return !Z && q && yr(() => j({
            draggable: q,
            droppable: z,
            overlay: Y
          })), {
            previousDraggable: Z,
            previousDroppable: X,
            previousOverlay: K
          };
        }, {
          previousDraggable: null,
          previousDroppable: null,
          previousOverlay: null
        });
      };
    O(() => A()), t.onDragStart && L(t.onDragStart), t.onDragMove && O(t.onDragMove), t.onDragOver && F(t.onDragOver), t.onDragEnd && H(t.onDragEnd);
    const G = [n, {
      addTransformer: r,
      removeTransformer: s,
      addDraggable: o,
      removeDraggable: a,
      addDroppable: l,
      removeDroppable: u,
      addSensor: p,
      removeSensor: g,
      setOverlay: f,
      clearOverlay: v,
      recomputeLayouts: x,
      detectCollisions: A,
      draggableActivators: E,
      sensorStart: b,
      sensorMove: y,
      sensorEnd: w,
      dragStart: M,
      dragEnd: D,
      onDragStart: L,
      onDragMove: O,
      onDragOver: F,
      onDragEnd: H
    }];
    return _e(pfm.Provider, {
      value: G,
      get children() {
        return t.children;
      }
    });
  },
  Utn = () => gk(pfm) || null;
I();
var c0r = e => ({
    transform: `translate3d(${e.x}px, ${e.y}px, 0)`
  }),
  V2S = (e, t = {}) => {
    const [n, {
        addDraggable: i,
        removeDraggable: r,
        draggableActivators: s
      }] = Utn(),
      [o, a] = $t(null);
    il(() => {
      const h = o();
      h && i({
        id: e,
        node: h,
        layout: Btn(h),
        data: t
      });
    }), Rn(() => r(e));
    const c = () => n.active.draggableId === e,
      l = () => n.draggables[e]?.transform || ixe();
    return Object.defineProperties((h, p) => {
      const g = p ? p() : {};
      sn(() => {
        const f = o(),
          v = s(e);
        if (f) for (const b in v) f.addEventListener(b, v[b]);
        Rn(() => {
          if (f) for (const b in v) f.removeEventListener(b, v[b]);
        });
      }), a(h), g.skipTransform || sn(() => {
        const f = l();
        if (Bpa(f, ixe())) h.style.removeProperty("transform");else {
          const v = c0r(l());
          h.style.setProperty("transform", v.transform ?? null);
        }
      });
    }, {
      ref: {
        enumerable: !0,
        value: a
      },
      isActiveDraggable: {
        enumerable: !0,
        get: c
      },
      dragActivators: {
        enumerable: !0,
        get: () => s(e, !0)
      },
      transform: {
        enumerable: !0,
        get: l
      }
    });
  };
I(), ti();
var q2S = (e, t = {}) => {
  const [n, {
      addDroppable: i,
      removeDroppable: r
    }] = Utn(),
    [s, o] = $t(null);
  il(() => {
    const u = s();
    u && i({
      id: e,
      node: u,
      layout: Btn(u),
      data: t
    });
  }), Rn(() => r(e));
  const a = () => n.active.droppableId === e,
    c = () => n.droppables[e]?.transform || ixe();
  return Object.defineProperties((u, h) => {
    const p = h ? h() : {};
    o(u), p.skipTransform || sn(() => {
      const g = c();
      if (Bpa(g, ixe())) u.style.removeProperty("transform");else {
        const f = c0r(c());
        u.style.setProperty("transform", f.transform ?? null);
      }
    });
  }, {
    ref: {
      enumerable: !0,
      value: o
    },
    isActiveDroppable: {
      enumerable: !0,
      get: a
    },
    transform: {
      enumerable: !0,
      get: c
    }
  });
};
I();
var z2S = (e, t) => n => {
  e(n), t(n);
};
I(), Ve(), ti(), zy(), I();
var K2S = (e, t, n) => {
    const i = e.slice();
    return i.splice(n, 0, ...i.splice(t, 1)), i;
  },
  mfm = pR(),
  Y2S = e => {
    const [t] = Utn(),
      [n, i] = DV({
        initialIds: [],
        sortedIds: []
      }),
      r = a => a >= 0 && a < n.initialIds.length;
    sn(() => {
      i("initialIds", [...e.ids]), i("sortedIds", [...e.ids]);
    }), sn(() => {
      t.active.draggableId && t.active.droppableId ? yr(() => {
        const a = n.sortedIds.indexOf(t.active.draggableId),
          c = n.initialIds.indexOf(t.active.droppableId);
        if (!r(a) || !r(c)) i("sortedIds", [...e.ids]);else if (a !== c) {
          const l = K2S(n.sortedIds, a, c);
          i("sortedIds", l);
        }
      }) : i("sortedIds", [...e.ids]);
    });
    const o = [n, {}];
    return _e(mfm.Provider, {
      value: o,
      get children() {
        return e.children;
      }
    });
  },
  X2S = () => gk(mfm) || null,
  Z2S = (e, t = {}) => {
    const [n, {
        addTransformer: i,
        removeTransformer: r
      }] = Utn(),
      [s] = X2S(),
      o = V2S(e, t),
      a = q2S(e, t),
      c = z2S(o.ref, a.ref),
      l = () => s.initialIds.indexOf(e),
      u = () => s.sortedIds.indexOf(e),
      h = b => n.droppables[b]?.layout || null,
      p = () => {
        const b = ixe(),
          y = l(),
          w = u();
        if (w !== y) {
          const E = h(e),
            x = h(s.initialIds[w]);
          E && x && (b.x = x.x - E.x, b.y = x.y - E.y);
        }
        return b;
      },
      g = {
        id: "sortableOffset",
        order: 100,
        callback: b => {
          const y = p();
          return {
            x: b.x + y.x,
            y: b.y + y.y
          };
        }
      };
    il(() => i("droppables", e, g)), Rn(() => r("droppables", e, g.id));
    const f = () => (e === n.active.draggableId && !n.active.overlay ? n.draggables[e]?.transform : n.droppables[e]?.transform) || ixe();
    return Object.defineProperties(b => {
      o(b, () => ({
        skipTransform: !0
      })), a(b, () => ({
        skipTransform: !0
      })), sn(() => {
        const y = f();
        if (Bpa(y, ixe())) b.style.removeProperty("transform");else {
          const w = c0r(f());
          b.style.setProperty("transform", w.transform ?? null);
        }
      });
    }, {
      ref: {
        enumerable: !0,
        value: c
      },
      transform: {
        enumerable: !0,
        get: f
      },
      isActiveDraggable: {
        enumerable: !0,
        get: () => o.isActiveDraggable
      },
      dragActivators: {
        enumerable: !0,
        get: () => o.dragActivators
      },
      isActiveDroppable: {
        enumerable: !0,
        get: () => a.isActiveDroppable
      }
    });
  };
I(), Ve(), I(), ti();
var Q2S = (e, t = "pointer-sensor") => {
    const [n, {
        addSensor: i,
        removeSensor: r,
        sensorStart: s,
        sensorMove: o,
        sensorEnd: a,
        dragStart: c,
        dragEnd: l
      }] = Utn(),
      u = 250,
      h = 10;
    il(() => {
      i({
        id: t,
        activators: {
          pointerdown: b
        }
      });
    }), Rn(() => {
      r(t);
    });
    const p = () => n.active.sensorId === t,
      g = {
        x: 0,
        y: 0
      };
    let f = null,
      v = null;
    const b = (M, D) => {
        M.button === 0 && (e.document.addEventListener("pointermove", E), e.document.addEventListener("pointerup", x), v = D, g.x = M.clientX, g.y = M.clientY, f = e.setTimeout(w, u));
      },
      y = () => {
        f && (e.clearTimeout(f), f = null), e.document.removeEventListener("pointermove", E), e.document.removeEventListener("pointerup", x), e.document.removeEventListener("selectionchange", A);
      },
      w = () => {
        n.active.sensor ? p() || y() : (s(t, g), c(v), A(), e.document.addEventListener("selectionchange", A));
      },
      E = M => {
        const D = {
          x: M.clientX,
          y: M.clientY
        };
        if (!n.active.sensor) {
          const L = {
            x: D.x - g.x,
            y: D.y - g.y
          };
          Math.sqrt(L.x ** 2 + L.y ** 2) > h && w();
        }
        p() && (M.preventDefault(), o(D));
      },
      x = M => {
        y(), p() && (M.preventDefault(), l(), a());
      },
      A = () => {
        e.getSelection()?.removeAllRanges();
      };
  },
  J2S = e => (Q2S(e.window), Wr(() => e.children));
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti();
var eOS = Et("<div>"),
  tOS = e => {
    const [t, {
      onDragStart: n,
      onDragEnd: i,
      setOverlay: r,
      clearOverlay: s
    }] = Utn();
    let o;
    n(({
      draggable: c
    }) => {
      r({
        node: c.node,
        layout: c.layout
      }), queueMicrotask(() => {
        if (o) {
          const l = Btn(o),
            u = {
              x: (c.layout.width - l.width) / 2,
              y: (c.layout.height - l.height) / 2
            };
          l.x += u.x, l.y += u.y, r({
            node: o,
            layout: l
          });
        }
      });
    }), i(() => queueMicrotask(s));
    const a = () => {
      const c = t.active.overlay,
        l = t.active.draggable;
      return !c || !l ? {} : {
        position: "fixed",
        transition: "transform 0s",
        top: `${c.layout.top}px`,
        left: `${c.layout.left}px`,
        "min-width": `${l.layout.width}px`,
        "min-height": `${l.layout.height}px`,
        ...c0r(c.transform),
        ...e.style
      };
    };
    return _e(y0t, {
      get mount() {
        return e.mount ?? document.body;
      },
      get children() {
        return _e(Dt, {
          get when() {
            return t.active.draggable;
          },
          get children() {
            var c = eOS(),
              l = o;
            return typeof l == "function" ? ou(l, c) : o = c, Fe(c, (() => {
              var u = Wr(() => typeof e.children == "function");
              return () => u() ? e.children(t.active.draggable) : e.children;
            })()), Dn(u => {
              var h = e.class,
                p = a();
              return h !== u.e && Ki(c, u.e = h), u.t = Oa(c, p, u.t), u;
            }, {
              e: void 0,
              t: void 0
            }), c;
          }
        });
      }
    });
  };
eF(), cw(), zo(), ni(), mm(), ut(), bd(), Si(), t_(), Ar(), Ir(), Qt(), oc(), My(), ho(), I(), Ct(), we(), Ir(), Qt(), ut(), Uu(), ni(), dn(), ka(), Mn(), nt(), pr(), Vn(), us(), di(), I(), mc(), ka(), bd(), us(), nt(), Vn(), di(), Sn(), ep(), Xn();
var l0r = class extends s7 {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(e, {
      mergeViewWithContainerWhenSingleView: !1
    }, s, n, i, a, c, o, r, l, u, h), this.constantViewDescriptors = new Map(), this.allViews = new Map(), this._register(t(p => {
      this.filterValue = p, this.onFilterChanged(p);
    })), this._register(this.viewContainerModel.onDidChangeActiveViewDescriptors(() => {
      this.updateAllViews(this.viewContainerModel.activeViewDescriptors);
    }));
  }
  updateAllViews(e) {
    e.forEach(t => {
      const n = this.getFilterOn(t);
      n && (this.allViews.has(n) || this.allViews.set(n, new Map()), this.allViews.get(n).set(t.id, t), this.filterValue && !this.filterValue.includes(n) && this.panes.find(i => i.id === t.id) && this.viewContainerModel.setVisible(t.id, !1));
    });
  }
  addConstantViewDescriptors(e) {
    e.forEach(t => this.constantViewDescriptors.set(t.id, t));
  }
  onFilterChanged(e) {
    this.allViews.size === 0 && this.updateAllViews(this.viewContainerModel.activeViewDescriptors), this.getViewsNotForTarget(e).forEach(t => this.viewContainerModel.setVisible(t.id, !1)), this.getViewsForTarget(e).forEach(t => this.viewContainerModel.setVisible(t.id, !0));
  }
  getViewsForTarget(e) {
    const t = [];
    for (let n = 0; n < e.length; n++) this.allViews.has(e[n]) && t.push(...Array.from(this.allViews.get(e[n]).values()));
    return t;
  }
  getViewsNotForTarget(e) {
    const t = this.allViews.keys();
    let n = t.next(),
      i = [];
    for (; !n.done;) {
      let r = !1;
      e.forEach(s => {
        n.value === s && (r = !0);
      }), r || (i = i.concat(this.getViewsForTarget([n.value]))), n = t.next();
    }
    return i;
  }
  onDidAddViewDescriptors(e) {
    const t = super.onDidAddViewDescriptors(e);
    for (let n = 0; n < e.length; n++) this.constantViewDescriptors.has(e[n].viewDescriptor.id) && t[n].setExpanded(!1);
    return this.allViews.size === 0 && this.updateAllViews(this.viewContainerModel.activeViewDescriptors), t;
  }
  openView(e, t) {
    const n = super.openView(e, t);
    if (n) {
      const i = Array.from(this.allViews.entries()).find(r => r[1].has(e));
      i && !this.filterValue?.includes(i[0]) && this.setFilter(i[1].get(e));
    }
    return n;
  }
};
l0r = re([C(2, qt), C(3, Vc), C(4, _n), C(5, wt), C(6, Gr), C(7, Jo), C(8, Ua), C(9, ei), C(10, ah), C(11, Gn)], l0r), Id(), bd(), M8(), Gc(), $i(), mc(), ep(), Gx(), Op();