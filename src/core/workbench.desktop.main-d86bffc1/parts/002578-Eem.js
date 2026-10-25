function Eem(e, t, n) {
  t === void 0 && (t = Dqy);
  const [i, r] = ume(null);
  function s() {
    r(c => {
      if (!e) return null;
      if (e.isConnected === !1) {
        var l;
        return (l = c ?? n) != null ? l : null;
      }
      const u = t(e);
      return JSON.stringify(c) === JSON.stringify(u) ? c : u;
    });
  }
  const o = Mqy({
      callback(c) {
        if (e) for (const l of c) {
          const {
            type: u,
            target: h
          } = l;
          if (u === "childList" && h instanceof HTMLElement && h.contains(e)) {
            s();
            break;
          }
        }
      }
    }),
    a = Mkr({
      callback: s
    });
  return YIe(() => {
    s(), e ? (a?.observe(e), o?.observe(document.body, {
      childList: !0,
      subtree: !0
    })) : (a?.disconnect(), o?.disconnect());
  }, [e]), i;
}
function Pqy(e) {
  const t = oaa(e);
  return uem(e, t);
}
var Iem = [];
function Lqy(e) {
  const t = qz(e),
    n = uVn(i => e ? i && i !== Iem && e && t.current && e.parentNode === t.current.parentNode ? i : Xoa(e) : Iem, [e]);
  return d7(() => {
    t.current = e;
  }, [e]), n;
}
function Nqy(e) {
  const [t, n] = ume(null),
    i = qz(e),
    r = KIe(s => {
      const o = Zoa(s.target);
      o && n(a => a ? (a.set(o, Qoa(o)), new Map(a)) : null);
    }, []);
  return d7(() => {
    const s = i.current;
    if (e !== s) {
      o(s);
      const a = e.map(c => {
        const l = Zoa(c);
        return l ? (l.addEventListener("scroll", r, {
          passive: !0
        }), [l, Qoa(l)]) : null;
      }).filter(c => c != null);
      n(a.length ? new Map(a) : null), i.current = e;
    }
    return () => {
      o(e), o(s);
    };
    function o(a) {
      a.forEach(c => {
        const l = Zoa(c);
        l?.removeEventListener("scroll", r);
      });
    }
  }, [r, e]), h7(() => e.length ? t ? Array.from(t.values()).reduce((s, o) => Ven(s, o), XIe) : _em(e) : XIe, [e, t]);
}
function xem(e, t) {
  t === void 0 && (t = []);
  const n = qz(null);
  return d7(() => {
    n.current = null;
  }, t), d7(() => {
    const i = e !== XIe;
    i && !n.current && (n.current = e), !i && n.current && (n.current = null);
  }, [e]), n.current ? Ekr(e, n.current) : XIe;
}
function Oqy(e) {
  d7(() => {
    if (!kkr) return;
    const t = e.map(n => {
      let {
        sensor: i
      } = n;
      return i.setup == null ? void 0 : i.setup();
    });
    return () => {
      for (const n of t) n?.();
    };
  }, e.map(t => {
    let {
      sensor: n
    } = t;
    return n;
  }));
}
function Fqy(e, t) {
  return h7(() => e.reduce((n, i) => {
    let {
      eventName: r,
      handler: s
    } = i;
    return n[r] = o => {
      s(o, t);
    }, n;
  }, {}), [e, t]);
}
function Aem(e) {
  return h7(() => e ? cqy(e) : null, [e]);
}
var Rem = [];
function Bqy(e, t) {
  t === void 0 && (t = qen);
  const [n] = e,
    i = Aem(n ? Gne(n) : null),
    [r, s] = ume(Rem);
  function o() {
    s(() => e.length ? e.map(c => fem(c) ? i : new Joa(t(c), c)) : Rem);
  }
  const a = Mkr({
    callback: o
  });
  return YIe(() => {
    a?.disconnect(), o(), e.forEach(c => a?.observe(c));
  }, [e]), r;
}
function Mem(e) {
  if (!e) return null;
  if (e.children.length > 1) return e;
  const t = e.children[0];
  return cVn(t) ? t : e;
}
function Uqy(e) {
  let {
    measure: t
  } = e;
  const [n, i] = ume(null),
    r = KIe(l => {
      for (const {
        target: u
      } of l) if (cVn(u)) {
        i(h => {
          const p = t(u);
          return h ? {
            ...h,
            width: p.width,
            height: p.height
          } : p;
        });
        break;
      }
    }, [t]),
    s = Mkr({
      callback: r
    }),
    o = KIe(l => {
      const u = Mem(l);
      s?.disconnect(), u && s?.observe(u), i(u ? t(u) : null);
    }, [t, s]),
    [a, c] = Ckr(o);
  return h7(() => ({
    nodeRef: a,
    rect: n,
    setRef: c
  }), [n, a, c]);
}
var $qy = [{
    sensor: naa,
    options: {}
  }, {
    sensor: kem,
    options: {}
  }],
  Hqy = {
    current: {}
  },
  Dkr = {
    draggable: {
      measure: hem
    },
    droppable: {
      measure: hem,
      strategy: mVn.WhileDragging,
      frequency: saa.Optimized
    },
    dragOverlay: {
      measure: qen
    }
  },
  gVn = class extends Map {
    get(e) {
      var t;
      return e != null && (t = super.get(e)) != null ? t : void 0;
    }
    toArray() {
      return Array.from(this.values());
    }
    getEnabled() {
      return this.toArray().filter(e => {
        let {
          disabled: t
        } = e;
        return !t;
      });
    }
    getNodeFor(e) {
      var t, n;
      return (t = (n = this.get(e)) == null ? void 0 : n.node.current) != null ? t : void 0;
    }
  },
  Wqy = {
    activatorEvent: null,
    active: null,
    activeNode: null,
    activeNodeRect: null,
    collisions: null,
    containerNodeRect: null,
    draggableNodes: new Map(),
    droppableRects: new Map(),
    droppableContainers: new gVn(),
    over: null,
    dragOverlay: {
      nodeRef: {
        current: null
      },
      rect: null,
      setRef: Akr
    },
    scrollableAncestors: [],
    scrollableAncestorRects: [],
    measuringConfiguration: Dkr,
    measureDroppableContainers: Akr,
    windowRect: null,
    measuringScheduled: !1
  },
  Dem = {
    activatorEvent: null,
    activators: [],
    active: null,
    activeNodeRect: null,
    ariaDescribedById: {
      draggable: ""
    },
    dispatch: Akr,
    draggableNodes: new Map(),
    over: null,
    measureDroppableContainers: Akr
  },
  fVn = aVn(Dem),
  Pem = aVn(Wqy);
function Gqy() {
  return {
    draggable: {
      active: null,
      initialCoordinates: {
        x: 0,
        y: 0
      },
      nodes: new Map(),
      translate: {
        x: 0,
        y: 0
      }
    },
    droppable: {
      containers: new gVn()
    }
  };
}
function jqy(e, t) {
  switch (t.type) {
    case $H.DragStart:
      return {
        ...e,
        draggable: {
          ...e.draggable,
          initialCoordinates: t.initialCoordinates,
          active: t.active
        }
      };
    case $H.DragMove:
      return e.draggable.active == null ? e : {
        ...e,
        draggable: {
          ...e.draggable,
          translate: {
            x: t.coordinates.x - e.draggable.initialCoordinates.x,
            y: t.coordinates.y - e.draggable.initialCoordinates.y
          }
        }
      };
    case $H.DragEnd:
    case $H.DragCancel:
      return {
        ...e,
        draggable: {
          ...e.draggable,
          active: null,
          initialCoordinates: {
            x: 0,
            y: 0
          },
          translate: {
            x: 0,
            y: 0
          }
        }
      };
    case $H.RegisterDroppable:
      {
        const {
            element: n
          } = t,
          {
            id: i
          } = n,
          r = new gVn(e.droppable.containers);
        return r.set(i, n), {
          ...e,
          droppable: {
            ...e.droppable,
            containers: r
          }
        };
      }
    case $H.SetDroppableDisabled:
      {
        const {
            id: n,
            key: i,
            disabled: r
          } = t,
          s = e.droppable.containers.get(n);
        if (!s || i !== s.key) return e;
        const o = new gVn(e.droppable.containers);
        return o.set(n, {
          ...s,
          disabled: r
        }), {
          ...e,
          droppable: {
            ...e.droppable,
            containers: o
          }
        };
      }
    case $H.UnregisterDroppable:
      {
        const {
            id: n,
            key: i
          } = t,
          r = e.droppable.containers.get(n);
        if (!r || i !== r.key) return e;
        const s = new gVn(e.droppable.containers);
        return s.delete(n), {
          ...e,
          droppable: {
            ...e.droppable,
            containers: s
          }
        };
      }
    default:
      return e;
  }
}
function Vqy(e) {
  let {
    disabled: t
  } = e;
  const {
      active: n,
      activatorEvent: i,
      draggableNodes: r
    } = bAt(fVn),
    s = Tkr(i),
    o = Tkr(n?.id);
  return d7(() => {
    if (!t && !i && s && o != null) {
      if (!Ikr(s) || document.activeElement === s.target) return;
      const a = r.get(o);
      if (!a) return;
      const {
        activatorNode: c,
        node: l
      } = a;
      if (!c.current && !l.current) return;
      requestAnimationFrame(() => {
        for (const u of [c.current, l.current]) {
          if (!u) continue;
          const h = NVy(u);
          if (h) {
            h.focus();
            break;
          }
        }
      });
    }
  }, [i, t, r, o, s]), null;
}
function Lem(e, t) {
  let {
    transform: n,
    ...i
  } = t;
  return e != null && e.length ? e.reduce((r, s) => s({
    transform: r,
    ...i
  }), n) : n;
}
function qqy(e) {
  return h7(() => ({
    draggable: {
      ...Dkr.draggable,
      ...e?.draggable
    },
    droppable: {
      ...Dkr.droppable,
      ...e?.droppable
    },
    dragOverlay: {
      ...Dkr.dragOverlay,
      ...e?.dragOverlay
    }
  }), [e?.draggable, e?.droppable, e?.dragOverlay]);
}
function zqy(e) {
  let {
    activeNode: t,
    measure: n,
    initialRect: i,
    config: r = !0
  } = e;
  const s = qz(!1),
    {
      x: o,
      y: a
    } = typeof r == "boolean" ? {
      x: r,
      y: r
    } : r;
  YIe(() => {
    if (!o && !a || !t) {
      s.current = !1;
      return;
    }
    if (s.current || !i) return;
    const l = t?.node.current;
    if (!l || l.isConnected === !1) return;
    const u = n(l),
      h = uem(u, i);
    if (o || (h.x = 0), a || (h.y = 0), s.current = !0, Math.abs(h.x) > 0 || Math.abs(h.y) > 0) {
      const p = pem(l);
      p && p.scrollBy({
        top: h.y,
        left: h.x
      });
    }
  }, [t, o, a, i, n]);
}
var Pkr = aVn({
    ...XIe,
    scaleX: 1,
    scaleY: 1
  }),
  hat;
(function (e) {
  e[e.Uninitialized = 0] = "Uninitialized", e[e.Initializing = 1] = "Initializing", e[e.Initialized = 2] = "Initialized";
})(hat || (hat = {}));
var Kqy = TVy(function (t) {
    var n, i, r, s;
    let {
      id: o,
      accessibility: a,
      autoScroll: c = !0,
      children: l,
      sensors: u = $qy,
      collisionDetection: h = nqy,
      measuring: p,
      modifiers: g,
      ...f
    } = t;
    const v = EVy(jqy, void 0, Gqy),
      [b, y] = v,
      [w, E] = GVy(),
      [x, A] = ume(hat.Uninitialized),
      M = x === hat.Initialized,
      {
        draggable: {
          active: D,
          nodes: L,
          translate: O
        },
        droppable: {
          containers: F
        }
      } = b,
      H = D != null ? L.get(D) : null,
      B = qz({
        initial: null,
        translated: null
      }),
      G = h7(() => {
        var gt;
        return D != null ? {
          id: D,
          data: (gt = H?.data) != null ? gt : Hqy,
          rect: B
        } : null;
      }, [D, H]),
      j = qz(null),
      [q, z] = ume(null),
      [Y, Z] = ume(null),
      X = lVn(f, Object.values(f)),
      K = dVn("DndDescribedBy", o),
      Q = h7(() => F.getEnabled(), [F]),
      te = qqy(p),
      {
        droppableRects: ee,
        measureDroppableContainers: ne,
        measuringScheduled: oe
      } = Aqy(Q, {
        dragging: M,
        dependencies: [O.x, O.y],
        config: te.droppable
      }),
      ce = Iqy(L, D),
      le = h7(() => Y ? xkr(Y) : null, [Y]),
      ue = Kt(),
      de = Rqy(ce, te.draggable.measure);
    zqy({
      activeNode: D != null ? L.get(D) : null,
      config: ue.layoutShiftCompensation,
      initialRect: de,
      measure: te.draggable.measure
    });
    const pe = Eem(ce, te.draggable.measure, de),
      fe = Eem(ce ? ce.parentElement : null),
      me = qz({
        activatorEvent: null,
        active: null,
        activeNode: ce,
        collisionRect: null,
        collisions: null,
        droppableRects: ee,
        draggableNodes: L,
        draggingNode: null,
        draggingNodeRect: null,
        droppableContainers: F,
        over: null,
        scrollableAncestors: [],
        scrollAdjustedTranslate: null
      }),
      Ce = F.getNodeFor((n = me.current.over) == null ? void 0 : n.id),
      ye = Uqy({
        measure: te.dragOverlay.measure
      }),
      ke = (i = ye.nodeRef.current) != null ? i : ce,
      Re = M ? (r = ye.rect) != null ? r : pe : null,
      Ne = !!(ye.nodeRef.current && ye.rect),
      Ke = Pqy(Ne ? null : pe),
      qe = Aem(ke ? Gne(ke) : null),
      je = Lqy(M ? Ce ?? ce : null),
      it = Bqy(je),
      Ge = Lem(g, {
        transform: {
          x: O.x - Ke.x,
          y: O.y - Ke.y,
          scaleX: 1,
          scaleY: 1
        },
        activatorEvent: Y,
        active: G,
        activeNodeRect: pe,
        containerNodeRect: fe,
        draggingNodeRect: Re,
        over: me.current.over,
        overlayNodeRect: ye.rect,
        scrollableAncestors: je,
        scrollableAncestorRects: it,
        windowRect: qe
      }),
      Xe = le ? Ven(le, O) : null,
      Be = Nqy(je),
      dt = xem(Be),
      et = xem(Be, [pe]),
      Qe = Ven(Ge, dt),
      lt = Re ? sqy(Re, Ge) : null,
      xe = G && lt ? h({
        active: G,
        collisionRect: lt,
        droppableRects: ee,
        droppableContainers: Q,
        pointerCoordinates: Xe
      }) : null,
      rt = JVy(xe, "id"),
      [Ue, mt] = ume(null),
      at = Ne ? Ge : Ven(Ge, et),
      Je = iqy(at, (s = Ue?.rect) != null ? s : null, pe),
      ht = qz(null),
      Ot = KIe((gt, st) => {
        let {
          sensor: tt,
          options: St
        } = st;
        if (j.current == null) return;
        const kt = L.get(j.current);
        if (!kt) return;
        const bt = gt.nativeEvent,
          Bt = new tt({
            active: j.current,
            activeNode: kt,
            event: bt,
            options: St,
            context: me,
            onAbort(tn) {
              if (!L.get(tn)) return;
              const {
                  onDragAbort: an
                } = X.current,
                pn = {
                  id: tn
                };
              an?.(pn), w({
                type: "onDragAbort",
                event: pn
              });
            },
            onPending(tn, ln, an, pn) {
              if (!L.get(tn)) return;
              const {
                  onDragPending: Nn
                } = X.current,
                Ln = {
                  id: tn,
                  constraint: ln,
                  initialCoordinates: an,
                  offset: pn
                };
              Nn?.(Ln), w({
                type: "onDragPending",
                event: Ln
              });
            },
            onStart(tn) {
              const ln = j.current;
              if (ln == null) return;
              const an = L.get(ln);
              if (!an) return;
              const {
                  onDragStart: pn
                } = X.current,
                In = {
                  activatorEvent: bt,
                  active: {
                    id: ln,
                    data: an.data,
                    rect: B
                  }
                };
              ykr(() => {
                pn?.(In), A(hat.Initializing), y({
                  type: $H.DragStart,
                  initialCoordinates: tn,
                  active: ln
                }), w({
                  type: "onDragStart",
                  event: In
                }), z(ht.current), Z(bt);
              });
            },
            onMove(tn) {
              y({
                type: $H.DragMove,
                coordinates: tn
              });
            },
            onEnd: Xt($H.DragEnd),
            onCancel: Xt($H.DragCancel)
          });
        ht.current = Bt;
        function Xt(tn) {
          return async function () {
            const {
              active: an,
              collisions: pn,
              over: In,
              scrollAdjustedTranslate: Nn
            } = me.current;
            let Ln = null;
            if (an && Nn) {
              const {
                cancelDrop: Ni
              } = X.current;
              Ln = {
                activatorEvent: bt,
                active: an,
                collisions: pn,
                delta: Nn,
                over: In
              }, tn === $H.DragEnd && typeof Ni == "function" && (await Promise.resolve(Ni(Ln))) && (tn = $H.DragCancel);
            }
            j.current = null, ykr(() => {
              y({
                type: tn
              }), A(hat.Uninitialized), mt(null), z(null), Z(null), ht.current = null;
              const Ni = tn === $H.DragEnd ? "onDragEnd" : "onDragCancel";
              if (Ln) {
                const Hi = X.current[Ni];
                Hi?.(Ln), w({
                  type: Ni,
                  event: Ln
                });
              }
            });
          };
        }
      }, [L]),
      Tt = KIe((gt, st) => (tt, St) => {
        const kt = tt.nativeEvent,
          bt = L.get(St);
        if (j.current !== null || !bt || kt.dndKit || kt.defaultPrevented) return;
        const Bt = {
          active: bt
        };
        gt(tt, st.options, Bt) === !0 && (kt.dndKit = {
          capturedBy: st.sensor
        }, j.current = St, Ot(tt, st));
      }, [L, Ot]),
      Wt = xqy(u, Tt);
    Oqy(u), YIe(() => {
      pe && x === hat.Initializing && A(hat.Initialized);
    }, [pe, x]), d7(() => {
      const {
          onDragMove: gt
        } = X.current,
        {
          active: st,
          activatorEvent: tt,
          collisions: St,
          over: kt
        } = me.current;
      if (!st || !tt) return;
      const bt = {
        active: st,
        activatorEvent: tt,
        collisions: St,
        delta: {
          x: Qe.x,
          y: Qe.y
        },
        over: kt
      };
      ykr(() => {
        gt?.(bt), w({
          type: "onDragMove",
          event: bt
        });
      });
    }, [Qe.x, Qe.y]), d7(() => {
      const {
        active: gt,
        activatorEvent: st,
        collisions: tt,
        droppableContainers: St,
        scrollAdjustedTranslate: kt
      } = me.current;
      if (!gt || j.current == null || !st || !kt) return;
      const {
          onDragOver: bt
        } = X.current,
        Bt = St.get(rt),
        Xt = Bt && Bt.rect.current ? {
          id: Bt.id,
          rect: Bt.rect.current,
          data: Bt.data,
          disabled: Bt.disabled
        } : null,
        tn = {
          active: gt,
          activatorEvent: st,
          collisions: tt,
          delta: {
            x: kt.x,
            y: kt.y
          },
          over: Xt
        };
      ykr(() => {
        mt(Xt), bt?.(tn), w({
          type: "onDragOver",
          event: tn
        });
      });
    }, [rt]), YIe(() => {
      me.current = {
        activatorEvent: Y,
        active: G,
        activeNode: ce,
        collisionRect: lt,
        collisions: xe,
        droppableRects: ee,
        draggableNodes: L,
        draggingNode: ke,
        draggingNodeRect: Re,
        droppableContainers: F,
        over: Ue,
        scrollableAncestors: je,
        scrollAdjustedTranslate: Qe
      }, B.current = {
        initial: Re,
        translated: lt
      };
    }, [G, ce, xe, lt, L, ke, Re, ee, F, Ue, je, Qe]), Cqy({
      ...ue,
      delta: O,
      draggingRect: lt,
      pointerCoordinates: Xe,
      scrollableAncestors: je,
      scrollableAncestorRects: it
    });
    const Ht = h7(() => ({
        active: G,
        activeNode: ce,
        activeNodeRect: pe,
        activatorEvent: Y,
        collisions: xe,
        containerNodeRect: fe,
        dragOverlay: ye,
        draggableNodes: L,
        droppableContainers: F,
        droppableRects: ee,
        over: Ue,
        measureDroppableContainers: ne,
        scrollableAncestors: je,
        scrollableAncestorRects: it,
        measuringConfiguration: te,
        measuringScheduled: oe,
        windowRect: qe
      }), [G, ce, pe, Y, xe, fe, ye, L, F, ee, Ue, ne, je, it, te, oe, qe]),
      Pt = h7(() => ({
        activatorEvent: Y,
        activators: Wt,
        active: G,
        activeNodeRect: pe,
        ariaDescribedById: {
          draggable: K
        },
        dispatch: y,
        draggableNodes: L,
        over: Ue,
        measureDroppableContainers: ne
      }), [Y, Wt, G, pe, y, K, L, Ue, ne]);
    return UH.createElement(cem.Provider, {
      value: E
    }, UH.createElement(fVn.Provider, {
      value: Pt
    }, UH.createElement(Pem.Provider, {
      value: Ht
    }, UH.createElement(Pkr.Provider, {
      value: Je
    }, l)), UH.createElement(Vqy, {
      disabled: a?.restoreFocus === !1
    })), UH.createElement(qVy, {
      ...a,
      hiddenTextDescribedById: K
    }));
    function Kt() {
      const gt = q?.autoScrollEnabled === !1,
        st = typeof c == "object" ? c.enabled === !1 : c === !1,
        tt = M && !gt && !st;
      return typeof c == "object" ? {
        ...c,
        enabled: tt
      } : {
        enabled: tt
      };
    }
  }),
  Yqy = aVn(null),
  Nem = "button",
  Xqy = "Draggable";
function Oem(e) {
  let {
    id: t,
    data: n,
    disabled: i = !1,
    attributes: r
  } = e;
  const s = dVn(Xqy),
    {
      activators: o,
      activatorEvent: a,
      active: c,
      activeNodeRect: l,
      ariaDescribedById: u,
      draggableNodes: h,
      over: p
    } = bAt(fVn),
    {
      role: g = Nem,
      roleDescription: f = "draggable",
      tabIndex: v = 0
    } = r ?? {},
    b = c?.id === t,
    y = bAt(b ? Pkr : Yqy),
    [w, E] = Ckr(),
    [x, A] = Ckr(),
    M = Fqy(o, t),
    D = lVn(n);
  YIe(() => (h.set(t, {
    id: t,
    key: s,
    node: w,
    activatorNode: x,
    data: D
  }), () => {
    const O = h.get(t);
    O && O.key === s && h.delete(t);
  }), [h, t]);
  const L = h7(() => ({
    role: g,
    tabIndex: v,
    "aria-disabled": i,
    "aria-pressed": b && g === Nem ? !0 : void 0,
    "aria-roledescription": f,
    "aria-describedby": u.draggable
  }), [i, g, v, b, f, u.draggable]);
  return {
    active: c,
    activatorEvent: a,
    activeNodeRect: l,
    attributes: L,
    isDragging: b,
    listeners: i ? void 0 : M,
    node: w,
    over: p,
    setNodeRef: E,
    setActivatorNodeRef: A,
    transform: y
  };
}
function Fem() {
  return bAt(Pem);
}
var Zqy = "Droppable",
  Qqy = {
    timeout: 25
  };
function Jqy(e) {
  let {
    data: t,
    disabled: n = !1,
    id: i,
    resizeObserverConfig: r
  } = e;
  const s = dVn(Zqy),
    {
      active: o,
      dispatch: a,
      over: c,
      measureDroppableContainers: l
    } = bAt(fVn),
    u = qz({
      disabled: n
    }),
    h = qz(!1),
    p = qz(null),
    g = qz(null),
    {
      disabled: f,
      updateMeasurementsFor: v,
      timeout: b
    } = {
      ...Qqy,
      ...r
    },
    y = lVn(v ?? i),
    w = KIe(() => {
      if (!h.current) {
        h.current = !0;
        return;
      }
      g.current != null && clearTimeout(g.current), g.current = setTimeout(() => {
        l(Array.isArray(y.current) ? y.current : [y.current]), g.current = null;
      }, b);
    }, [b]),
    E = Mkr({
      callback: w,
      disabled: f || !o
    }),
    x = KIe((L, O) => {
      E && (O && (E.unobserve(O), h.current = !1), L && E.observe(L));
    }, [E]),
    [A, M] = Ckr(x),
    D = lVn(t);
  return d7(() => {
    !E || !A.current || (E.disconnect(), h.current = !1, E.observe(A.current));
  }, [A, E]), d7(() => (a({
    type: $H.RegisterDroppable,
    element: {
      id: i,
      key: s,
      disabled: n,
      node: A,
      rect: p,
      data: D
    }
  }), () => a({
    type: $H.UnregisterDroppable,
    key: s,
    id: i
  })), [i]), d7(() => {
    n !== u.current.disabled && (a({
      type: $H.SetDroppableDisabled,
      id: i,
      key: s,
      disabled: n
    }), u.current.disabled = n);
  }, [i, s, n, a]), {
    active: o,
    rect: p,
    isOver: c?.id === i,
    node: A,
    over: c,
    setNodeRef: M
  };
}
function ezy(e) {
  let {
    animation: t,
    children: n
  } = e;
  const [i, r] = ume(null),
    [s, o] = ume(null),
    a = Tkr(n);
  return !n && !i && a && r(a), YIe(() => {
    if (!s) return;
    const c = i?.key,
      l = i?.props.id;
    if (c == null || l == null) {
      r(null);
      return;
    }
    Promise.resolve(t(l, s)).then(() => {
      r(null);
    });
  }, [t, i, s]), UH.createElement(UH.Fragment, null, n, i ? IVy(i, {
    ref: o
  }) : null);
}
var tzy = {
  x: 0,
  y: 0,
  scaleX: 1,
  scaleY: 1
};
function nzy(e) {
  let {
    children: t
  } = e;
  return UH.createElement(fVn.Provider, {
    value: Dem
  }, UH.createElement(Pkr.Provider, {
    value: tzy
  }, t));
}
var izy = {
    position: "fixed",
    touchAction: "none"
  },
  rzy = e => Ikr(e) ? "transform 250ms ease" : void 0,
  szy = xVy((e, t) => {
    let {
      as: n,
      activatorEvent: i,
      adjustScale: r,
      children: s,
      className: o,
      rect: a,
      style: c,
      transform: l,
      transition: u = rzy
    } = e;
    if (!a) return null;
    const h = r ? l : {
        ...l,
        scaleX: 1,
        scaleY: 1
      },
      p = {
        ...izy,
        width: a.width,
        height: a.height,
        top: a.top,
        left: a.left,
        transform: yAt.Transform.toString(h),
        transformOrigin: r && i ? XVy(i, a) : void 0,
        transition: typeof u == "function" ? u(i) : u,
        ...c
      };
    return UH.createElement(n, {
      className: o,
      style: p,
      ref: t
    }, s);
  }),
  ozy = e => t => {
    let {
      active: n,
      dragOverlay: i
    } = t;
    const r = {},
      {
        styles: s,
        className: o
      } = e;
    if (s != null && s.active) for (const [a, c] of Object.entries(s.active)) c !== void 0 && (r[a] = n.node.style.getPropertyValue(a), n.node.style.setProperty(a, c));
    if (s != null && s.dragOverlay) for (const [a, c] of Object.entries(s.dragOverlay)) c !== void 0 && i.node.style.setProperty(a, c);
    return o != null && o.active && n.node.classList.add(o.active), o != null && o.dragOverlay && i.node.classList.add(o.dragOverlay), function () {
      for (const [c, l] of Object.entries(r)) n.node.style.setProperty(c, l);
      o != null && o.active && n.node.classList.remove(o.active);
    };
  },
  azy = e => {
    let {
      transform: {
        initial: t,
        final: n
      }
    } = e;
    return [{
      transform: yAt.Transform.toString(t)
    }, {
      transform: yAt.Transform.toString(n)
    }];
  },
  czy = {
    duration: 250,
    easing: "ease",
    keyframes: azy,
    sideEffects: ozy({
      styles: {
        active: {
          opacity: "0"
        }
      }
    })
  };
function lzy(e) {
  let {
    config: t,
    draggableNodes: n,
    droppableContainers: i,
    measuringConfiguration: r
  } = e;
  return wkr((s, o) => {
    if (t === null) return;
    const a = n.get(s);
    if (!a) return;
    const c = a.node.current;
    if (!c) return;
    const l = Mem(o);
    if (!l) return;
    const {
        transform: u
      } = Gne(o).getComputedStyle(o),
      h = dem(u);
    if (!h) return;
    const p = typeof t == "function" ? t : uzy(t);
    return bem(c, r.draggable.measure), p({
      active: {
        id: s,
        data: a.data,
        node: c,
        rect: r.draggable.measure(c)
      },
      draggableNodes: n,
      dragOverlay: {
        node: o,
        rect: r.dragOverlay.measure(l)
      },
      droppableContainers: i,
      measuringConfiguration: r,
      transform: h
    });
  });
}
function uzy(e) {
  const {
    duration: t,
    easing: n,
    sideEffects: i,
    keyframes: r
  } = {
    ...czy,
    ...e
  };
  return s => {
    let {
      active: o,
      dragOverlay: a,
      transform: c,
      ...l
    } = s;
    if (!t) return;
    const u = {
        x: a.rect.left - o.rect.left,
        y: a.rect.top - o.rect.top
      },
      h = {
        scaleX: c.scaleX !== 1 ? o.rect.width * c.scaleX / a.rect.width : 1,
        scaleY: c.scaleY !== 1 ? o.rect.height * c.scaleY / a.rect.height : 1
      },
      p = {
        x: c.x - u.x,
        y: c.y - u.y,
        ...h
      },
      g = r({
        ...l,
        active: o,
        dragOverlay: a,
        transform: {
          initial: c,
          final: p
        }
      }),
      [f] = g,
      v = g[g.length - 1];
    if (JSON.stringify(f) === JSON.stringify(v)) return;
    const b = i?.({
        active: o,
        dragOverlay: a,
        ...l
      }),
      y = a.node.animate(g, {
        duration: t,
        easing: n,
        fill: "forwards"
      });
    return new Promise(w => {
      y.onfinish = () => {
        b?.(), w();
      };
    });
  };
}
var Bem = 0;
function dzy(e) {
  return h7(() => {
    if (e != null) return Bem++, Bem;
  }, [e]);
}
var hzy = UH.memo(e => {
  let {
    adjustScale: t = !1,
    children: n,
    dropAnimation: i,
    style: r,
    transition: s,
    modifiers: o,
    wrapperElement: a = "div",
    className: c,
    zIndex: l = 999
  } = e;
  const {
      activatorEvent: u,
      active: h,
      activeNodeRect: p,
      containerNodeRect: g,
      draggableNodes: f,
      droppableContainers: v,
      dragOverlay: b,
      over: y,
      measuringConfiguration: w,
      scrollableAncestors: E,
      scrollableAncestorRects: x,
      windowRect: A
    } = Fem(),
    M = bAt(Pkr),
    D = dzy(h?.id),
    L = Lem(o, {
      activatorEvent: u,
      active: h,
      activeNodeRect: p,
      containerNodeRect: g,
      draggingNodeRect: b.rect,
      over: y,
      overlayNodeRect: b.rect,
      scrollableAncestors: E,
      scrollableAncestorRects: x,
      transform: M,
      windowRect: A
    }),
    O = oaa(p),
    F = lzy({
      config: i,
      draggableNodes: f,
      droppableContainers: v,
      measuringConfiguration: w
    }),
    H = O ? b.setRef : void 0;
  return UH.createElement(nzy, null, UH.createElement(ezy, {
    animation: F
  }, h && D ? UH.createElement(szy, {
    key: D,
    id: h.id,
    ref: H,
    as: a,
    activatorEvent: u,
    adjustScale: t,
    className: c,
    transition: s,
    rect: O,
    style: {
      zIndex: l,
      ...r
    },
    transform: L
  }, n) : null));
});
import { useContext as pzy, useId as mzy, useMemo as gzy } from "./react-runtime/react/esm-index-production.js";
I(), hi(), Qt(), gH();
function Uem(e) {
  switch (e.kind) {
    case "local":
      return {
        kind: "local",
        id: e.id
      };
    case "cloud":
      return e.view === void 0 ? {
        kind: "cloud",
        id: e.id
      } : void 0;
    case "project":
      return;
  }
}
function $em(e) {
  const t = gTe(e);
  if (t !== void 0) return Uem(t);
  if (!e.startsWith(`${ft.cursorAgent}:`)) return;
  const n = V1t(Ae.parse(e));
  return n.kind === "agent-link" ? Uem(n.target) : void 0;
}
function fzy(e) {
  return $em(e);
}
function vzy(e) {
  if (e.href !== void 0) {
    const t = $em(e.href);
    if (t !== void 0) return t;
  }
  if (e.agentId !== void 0) return fzy(e.agentId);
}
var _zy = class {
  constructor(e) {
    this.placeable = e, this.kind = "chat-link";
  }
  get agentId() {
    return this.placeable.id;
  }
};
function bzy(e) {
  return `glass-chat-link:${e}`;
}
I();
import { createContext as yzy } from "./react-runtime/react/esm-index-production.js";
var Szy = yzy(!1);
I(), we();
import { createContext as kzy, useCallback as Hem, useContext as wzy, useSyncExternalStore as Czy } from "./react-runtime/react/esm-index-production.js";
var Tzy = kzy(void 0),
  Ezy = () => {};
function Izy(e) {
  const t = wzy(Tzy),
    n = Hem(r => t === void 0 || e === void 0 ? Ezy : t.subscribe(e, r), [e, t]),
    i = Hem(() => t !== void 0 && e !== void 0 && t.has(e), [e, t]);
  return Czy(n, i, i);
}
import { jsx as Lkr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Wem(e) {
  e.preventDefault();
}
function xzy(e) {
  const t = mzy(),
    n = gzy(() => new _zy(e), [e]),
    {
      isDragging: i,
      listeners: r,
      setNodeRef: s
    } = Oem({
      id: bzy(t),
      data: n
    });
  return {
    isDragging: i,
    listeners: r,
    setNodeRef: s,
    sourceProps: {
      "data-chat-link-drag-source": "",
      "data-chat-link-dragging": i ? "true" : void 0,
      draggable: !1,
      onDragStart: Wem
    }
  };
}
function Azy({
  placeable: e,
  children: t
}) {
  const n = xzy(e);
  return t(n);
}
function Rzy({
  placeable: e,
  children: t
}) {
  return !pzy(Szy) || e === void 0 ? t(void 0) : Lkr(Azy, {
    placeable: e,
    children: t
  });
}
function Mzy(e) {
  return e ? {
    opacity: .5
  } : void 0;
}
function aaa({
  href: e,
  agentId: t,
  children: n
}) {
  const i = vzy({
      href: e,
      agentId: t
    }),
    r = Izy(i?.id);
  return Lkr(Rzy, {
    placeable: r ? void 0 : i,
    children: s => s === void 0 ? r ? Lkr("span", {
      "data-chat-link-on-tile": "",
      draggable: !1,
      onDragStart: Wem,
      children: n
    }) : n : Lkr("span", {
      ...s.listeners,
      ...s.sourceProps,
      ref: s.setNodeRef,
      style: Mzy(s.isDragging),
      children: n
    })
  });
}
gH(), N_(), a9(), cit(), Vw(), cur();
import { jsx as jne } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Gem = hJp(void 0),
  jem = hJp(void 0);
function Dzy() {
  return pJp(jem);
}
function Vem(e, t) {
  const n = gPe(e).trim(),
    i = t.kind === "cloud" && t.view !== void 0 && (n === `${t.id}/${t.view}` || n === `${t.id}#${t.view}`);
  if (!(!n || n === t.id || i)) return n;
}
function qem({
  fallbackName: e,
  headerName: t,
  preferHeaderName: n = !1,
  target: i
}) {
  return n ? (t?.trim() || gPe(e).trim() || i.id).replace(/^@/, "") : Vem(e, i) !== void 0 ? e : t || gPe(e).trim() || i.id;
}
function caa(e, t) {
  const n = e?.subagentRunsByParentToolCallId;
  return n ? (n instanceof Map ? Array.from(n.values()) : Object.values(n)).find(r => {
    const s = r.subagentId?.trim();
    return s === t || s !== void 0 && x5n(e, s) === t;
  }) : void 0;
}
function Pzy({
  childHeader: e,
  hostAgentId: t,
  hostState: n,
  targetId: i
}) {
  const r = t && t !== i && (caa(n, i) !== void 0 || qb_(n).includes(i)) ? t : void 0,
    s = e?.subagentParentId?.trim();
  return r ?? (s || void 0);
}
function Lzy({
  hostState: e,
  subagentParentId: t,
  target: n
}) {
  return n.kind === "cloud" && !!(t?.trim() || caa(e, n.id));
}
function zem({
  fallbackName: e,
  headerName: t,
  hostState: n,
  target: i
}) {
  const r = t?.trim();
  return (r && r !== n$e ? r : Vem(e, i) || caa(n, i.id)?.title?.trim()) || void 0;
}
var Nzy = /(\+\d+|[\u2212-]\d+)/g;
function Ozy(e) {
  const t = gPe(e);
  if (!/\+\d+|[\u2212-]\d+/.test(t)) return e;
  const n = new Map();
  return t.split(Nzy).map(i => {
    const r = (n.get(i) ?? 0) + 1;
    n.set(i, r);
    const s = `${i}#${r}`;
    return /^\+\d+$/.test(i) ? jne("span", {
      style: {
        color: D5s.gitAddedPrimary
      },
      children: i
    }, s) : /^[\u2212-]\d+$/.test(i) ? jne("span", {
      style: {
        color: D5s.gitRemovedPrimary
      },
      children: i
    }, s) : i;
  });
}
function Fzy({
  colorizeDiffCounts: e = !1,
  fallbackName: t,
  preferHeaderName: n = !1,
  target: i
}) {
  const r = pJp(Gem),
    s = qem({
      fallbackName: t,
      headerName: r,
      preferHeaderName: n,
      target: i
    });
  return e ? Ozy(s) : s;
}
var Bzy = {
  name: "git-pull-request",
  color: "tertiary",
  label: "pull request"
};
function Uzy({
  canOpenChanges: e,
  prLifecycle: t,
  prUrl: n,
  target: i
}) {
  const r = n?.trim();
  if (r) {
    const s = xzi(r),
      o = s ? `PR #${s}` : "Pull Request",
      a = k$o(t),
      c = a?.label;
    return {
      kind: "pullRequest",
      iconConfig: a ?? Bzy,
      prUrl: r,
      text: o,
      title: c ? `${o} \xB7 ${c.charAt(0).toUpperCase()}${c.slice(1)}` : o
    };
  }
  if (!(!e || i.kind !== "cloud")) return i.view === "desktop" ? {
    kind: "agentView",
    iconName: "device-desktop",
    target: i,
    text: "Desktop",
    title: "Open Desktop"
  } : {
    kind: "agentView",
    iconName: "plus-minus",
    target: {
      kind: "cloud",
      id: i.id,
      view: "changes"
    },
    text: "Review changes",
    title: "Review changes"
  };
}
var $zy = new Set(["bugbot", "security-review"]);
function Nkr(e) {
  return $zy.has(e.trim().toLowerCase().replaceAll("_", "-"));
}
function Hzy(e, t) {
  const n = G0o(e, t),
    i = n?.subagentType?.type;
  if (i?.case === "custom" && Nkr(i.value.name)) return;
  const r = n?.modelId?.trim();
  if (r) return {
    modelId: r,
    isComputerUse: i?.case === "computerUse"
  };
}