function WOw({
  canvasPath: t,
  state: e,
  onShareCanvas: n,
  onDeleteShare: i,
  onCopyShareLink: r,
  onRefreshState: s,
  onApplyPublishedShare: o,
  onApplyDelete: a,
  disabledReason: l
}) {
  const [c, u] = cPv(!1),
    d = AMs(void 0),
    h = AMs(null),
    p = l !== void 0,
    f = l ?? (e.kind === "unknown" ? "Could not load sharing status" : void 0),
    g = UBe(A => {
      if (!A) {
        d.current?.abort(), d.current = void 0, u(!1);
        return;
      }
      if (l !== void 0) return;
      if (e.kind !== "loading" && e.kind !== "unknown") {
        u(!0);
        return;
      }
      if (s === void 0) {
        u(!0);
        return;
      }
      d.current?.abort();
      const P = new AbortController();
      d.current = P, u(!0), (async () => {
        const M = await s();
        P.signal.aborted || (M === void 0 || M.kind === "loading" || M.kind === "unknown") && u(!1);
      })();
    }, [l, s, e.kind]),
    _ = UBe(async ({
      copyToClipboard: A
    }) => {
      if (!(!n || h.current !== null)) {
        h.current = "publish";
        try {
          const P = await n(t, {
            copyToClipboard: A
          });
          if (P === void 0) return;
          (o?.(P) ?? !1) || (await s?.());
        } catch {} finally {
          h.current === "publish" && (h.current = null);
        }
      }
    }, [t, o, s, n]),
    b = UBe(() => void _({
      copyToClipboard: !0
    }), [_]),
    y = UBe(() => void _({
      copyToClipboard: !1
    }), [_]),
    S = e.kind === "published" ? e.shareId : void 0,
    k = e.kind === "published" ? e.shareUrl : void 0,
    w = UBe(async () => {
      if (!(!i || S === void 0 || h.current !== null)) {
        h.current = "delete";
        try {
          await i(S), a?.();
        } catch {} finally {
          h.current === "delete" && (h.current = null);
        }
      }
    }, [a, i, S]),
    T = UBe(async () => {
      if (!(!r || k === void 0)) try {
        await r(k);
      } catch {}
    }, [r, k]),
    I = e.kind === "published" ? "Published" : "Publish";
  return fnc(mn, {
    onOpenChange: g,
    open: c,
    children: [Bme(mn.Trigger, {
      disabled: p,
      children: Bme(Fn, {
        "aria-label": "Share canvas",
        className: "canvas-share-menu__trigger",
        disabled: p,
        size: "md",
        title: f,
        tone: "secondary",
        variant: "outline",
        leadingIcon: "link",
        trailingIcon: "chevron-down",
        children: Bme("span", {
          children: I
        })
      })
    }), Bme(mn.Content, {
      "aria-label": "Canvas sharing",
      minWidth: 260,
      children: e.kind === "published" ? fnc(UOw, {
        children: [Bme(mn.Section, {
          children: Bme(mn.Item, {
            disabled: !0,
            children: HOw(e.updatedAt)
          })
        }), fnc(mn.Section, {
          children: [Bme(mn.Item, {
            leading: Bme($t, {
              name: "refresh"
            }),
            onSelect: y,
            children: "Sync"
          }), Bme(mn.Item, {
            leading: Bme($t, {
              name: "lock"
            }),
            onSelect: w,
            children: "Unpublish"
          }), Bme(mn.Item, {
            leading: Bme($t, {
              name: "copy"
            }),
            onSelect: T,
            children: "Copy link"
          })]
        })]
      }) : Bme(mn.Section, {
        children: Bme(mn.Item, {
          description: "All team members can view",
          leading: Bme($t, {
            name: "share"
          }),
          onSelect: b,
          children: "Publish"
        })
      })
    })]
  });
}
var s9i,
  dPv,
  hPv,
  GOw = L({
    "canvas-share-menu.react.js"() {
      "use strict";

      E(), Rt(), xY(), BOw(), s9i = {
        kind: "private"
      }, dPv = {
        kind: "loading"
      }, hPv = {
        kind: "unknown"
      };
    }
  });
import { useId as qOw, useState as zOw } from "./react-runtime/react/esm-index-production.js";
import { jsx as cEe, jsxs as RMs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function VOw({
  active: t,
  canDeleteEntry: e,
  dragData: n,
  entry: i,
  onDeleteCanvas: r,
  onOpenCanvas: s
}) {
  const o = i.origin === "cloud",
    a = RMs(Tw.Row, {
      active: t,
      children: [RMs(Tw.RowButton, {
        "aria-label": i.name,
        onClick: l => s(i.file.path, l),
        children: [cEe(Tw.RowLeading, {
          icon: "brush"
        }), cEe(Tw.RowTitle, {
          grow: o,
          children: i.name
        }), o ? cEe($t, {
          "aria-hidden": "true",
          color: "tertiary",
          name: "cloud",
          size: 14
        }) : void 0]
      }), r && (e?.(i) ?? !0) && cEe(Tw.RowActions, {
        "data-no-drag": "",
        children: cEe(co, {
          "aria-label": `Delete ${i.name}`,
          icon: "trash",
          onClick: () => {
            r(i).catch(() => {});
          },
          size: "sm"
        })
      })]
    });
  return n ? cEe(KOw, {
    data: n,
    children: a
  }) : a;
}
function KOw({
  children: t,
  data: e
}) {
  const n = qOw(),
    {
      ref: i
    } = JWe({
      id: `canvas-list-${n}`,
      data: e
    });
  return cEe("div", {
    ref: i,
    children: t
  });
}
function YOw({
  activeCanvasPath: t,
  entries: e,
  onOpenCanvas: n,
  onCreateCanvas: i,
  onDeleteCanvas: r,
  canDeleteEntry: s,
  isCanvasVisuallyActive: o,
  getCanvasDragData: a
}) {
  const [l, c] = zOw(!1);
  return cEe(Tw, {
    "aria-label": "Canvas list",
    background: "transparent",
    children: cEe(Tw.Scroll, {
      children: RMs(Tw.CollapsibleGroup, {
        collapsed: l,
        label: "Recent",
        onCollapsedChange: c,
        children: [e.map(u => cEe(VOw, {
          active: t !== void 0 && xRe(u.file.path, t) || o?.(u.file.path) === !0,
          canDeleteEntry: s,
          dragData: a?.(u),
          entry: u,
          onDeleteCanvas: r,
          onOpenCanvas: n
        }, u.file.resource.toString())), i && cEe(Tw.Row, {
          children: RMs(Tw.RowButton, {
            onSelect: i,
            children: [cEe(Tw.RowLeading, {
              icon: "add"
            }), cEe(Tw.RowTitle, {
              children: "Create new canvas"
            })]
          })
        })]
      })
    })
  });
}
var XOw = L({
  "canvas-list.react.js"() {
    "use strict";

    E(), Rt(), ID();
  }
});
import { useCallback as PMs, useSyncExternalStore as pPv } from "./react-runtime/react/esm-index-production.js";
function mPv({
  canvasService: t,
  enabled: e = !0
}) {
  const n = PMs(r => {
      if (!e || t === void 0) return () => {};
      const s = t.onDidChangeCanvasIndex(r);
      return () => s.dispose();
    }, [t, e]),
    i = PMs(() => t === void 0 ? a9e : t.getCanvasIndexSnapshot(), [t]);
  return pPv(n, i, i);
}
function gnc({
  canvasService: t,
  enabled: e = !0
}) {
  const n = PMs(r => {
      if (!e || t === void 0) return () => {};
      const s = t.onDidChangeUserCanvasIndex(r);
      return () => s.dispose();
    }, [t, e]),
    i = PMs(() => t === void 0 ? a9e : t.getUserCanvasIndexSnapshot(), [t]);
  return pPv(n, i, i);
}
var MMs = L({
  "use-canvas-index.react.js"() {
    "use strict";

    E(), JYt();
  }
});
import { useEffect as QOw, useRef as ZOw } from "./react-runtime/react/esm-index-production.js";
function fPv({
  managerRef: t,
  containerRef: e,
  hostKey: n
}) {
  const i = ZOw(n);
  QOw(() => {
    if (i.current === n) return;
    i.current = n;
    const r = t.current,
      s = e.current;
    !r || !s || s.offsetWidth === 0 && s.offsetHeight === 0 || r.attachToContainer(s).catch(() => {});
  }, [n, t, e]);
}
var gPv = L({
  "use-webview-reanchor-on-host-change.react.js"() {
    "use strict";

    E();
  }
});
import { useCallback as vnc, useMemo as JOw } from "./react-runtime/react/esm-index-production.js";
function den(t, e) {
  switch (e) {
    case "zoomIn":
      {
        const n = Bvs(t.getZoomLevel());
        t.setZoomLevel(Uvs(FKf(n)));
        break;
      }
    case "zoomOut":
      {
        const n = Bvs(t.getZoomLevel());
        t.setZoomLevel(Uvs(BKf(n)));
        break;
      }
    case "resetZoom":
      t.resetZoom();
      break;
    default:
      return e;
  }
}
function e6w(t) {
  const e = JOw(() => t?.tabState.map(a => a?.zoomLevel ?? 0), [t]),
    n = $M(() => e) ?? 0,
    i = Bvs(n),
    r = vnc(() => {
      t && den(t, "zoomIn");
    }, [t]),
    s = vnc(() => {
      t && den(t, "zoomOut");
    }, [t]),
    o = vnc(() => {
      t && den(t, "resetZoom");
    }, [t]);
  return {
    percent: i,
    canZoomIn: i < QTl,
    canZoomOut: i > XTl,
    isDefault: i === 100,
    zoomIn: r,
    zoomOut: s,
    resetZoom: o
  };
}
var _nc = L({
  "use-canvas-zoom.react.js"() {
    "use strict";

    E(), h7(), jKf();
  }
});
import { useCallback as w6n, useEffect as ldt, useMemo as t6w, useRef as ZRt, useState as C6n } from "./react-runtime/react/esm-index-production.js";
function vPv(t, e) {
  const n = t.current,
    i = Promise.all([...(n ? [n] : []), ...e]).then(() => {});
  return t.current = i, i.then(() => {
    t.current === i && (t.current = null);
  }), i;
}
function bnc(t, e, n, i, r) {
  i.current?.dispose(), i.current = null;
  const s = [],
    o = e.current;
  o && (e.current = null, s.push(t.destroyView(o.viewId).catch(() => {})));
  const a = n.current;
  return a && (n.current = null, s.push(a.dispose().catch(() => {}))), vPv(r, s);
}
function _Pv(t, e, n, i, r, s) {
  n.current?.dispose(), n.current = null, t.current = null, e.current?.dispose(), e.current = null, i(null), r(!1), s();
}
function n6w({
  canvasPath: t,
  canvasPreviewKind: e,
  canvasService: n,
  browserViewStore: i,
  isActive: r,
  onWebviewFocus: s,
  ownerAgentId: o,
  viewMode: a,
  contentHostKey: l
}) {
  const c = ZRt(null),
    u = ZRt(null),
    d = ZRt(null),
    h = ZRt(void 0),
    p = ZRt(null),
    f = ZRt(null),
    g = jo(s),
    _ = ZRt(!1),
    b = jo(a),
    [y, S] = C6n(!1),
    [k, w] = C6n(!1),
    [T, I] = C6n(!1),
    [A, P] = C6n(0),
    [M, N] = C6n(null),
    [O, U] = C6n(null),
    j = w6n(() => {
      P(H => H + 1);
    }, []);
  ldt(() => () => {
    bnc(i, u, d, p, f);
  }, [i]), ldt(() => {
    const H = d.current;
    if (!H) return;
    const W = Y => {
        Y.canvasId === H.canvasId && N({
          message: Y.error,
          kind: Y.errorKind
        });
      },
      z = n.onCanvasError(W),
      K = n.onCanvasErrorCleared(Y => {
        Y === H.canvasId && N(null);
      }),
      G = n.getCanvasError(H.canvasId);
    return G && W(G), () => {
      z.dispose(), K.dispose();
    };
  }, [n, k]), ldt(() => {
    const H = u.current;
    if (!H) return;
    const W = H.onIpcMessage(({
      channel: z,
      args: K
    }) => {
      if (z !== "keyboard-shortcut") return;
      const {
        shortcut: G
      } = K[0];
      switch (G) {
        case "zoom-in":
          den(H, "zoomIn");
          break;
        case "zoom-out":
          den(H, "zoomOut");
          break;
        case "zoom-reset":
          den(H, "resetZoom");
          break;
      }
    });
    return () => W.dispose();
  }, [k]), ldt(() => {
    if (!t || !r) return;
    const H = c.current;
    if (!H) return;
    const W = u.current;
    if (W) {
      const ie = d.current,
        re = ie && Zmh(ie.canvasId, o),
        se = h.current === t;
      if (W.viewId === re && se) {
        W.isAttachedToContainer() || W.attachToContainer(H).catch(() => {
          h.current = void 0, _Pv(u, d, p, U, w, () => P(oe => oe + 1));
        });
        return;
      }
      U(null), w(!1), N(null), h.current = void 0, bnc(i, u, d, p, f);
    }
    if (_.current) return;
    const z = f.current;
    let K = !1,
      G = !1,
      Y = null,
      Q = null,
      X = null;
    _.current = !0, S(!0), I(!1);
    const ee = () => {
        if (K) throw new Mc();
      },
      te = async () => {
        if (X) {
          const {
            created: ie,
            manager: re,
            releaseClaim: se
          } = X;
          X = null, ie ? await i.destroyView(re.viewId).catch(() => {}) : await re.detachFromContainer(H).catch(() => {}), se();
        }
        Q && (Q.dispose().catch(() => {}), Q = null);
      };
    return (async () => {
      await z, ee();
      const ie = await n.acquireSession(t, {
        kind: e
      });
      if (Q = ie ?? null, ee(), !ie) {
        I(!0), S(!1);
        return;
      }
      const re = Zmh(ie.canvasId, o),
        se = i.acquireOwnedView(re, o);
      if (!se) {
        await te(), I(!0), S(!1);
        return;
      }
      X = se;
      const oe = se.manager;
      await oe.attachToContainer(H), ee(), oe.getTabState() || (await oe.createBrowserView()), ee(), (!oe.getURL() || oe.getURL() !== ie.url) && oe.navigate(ie.url), d.current = ie, h.current = t, Q = null, X = null, u.current = oe, U(re), p.current?.dispose(), p.current = oe.onDidFocus(() => {
        g.current?.();
      }), oe.setPaneVisible(b.current === "rendered"), S(!1), w(!0);
    })().catch(async () => {
      await te(), K || (I(!0), S(!1));
    }).finally(() => {
      G = !0, Y?.(), K || (_.current = !1);
    }), () => {
      K = !0, _.current = !1, !G && vPv(f, [new Promise(ie => {
        Y = ie;
      })]);
    };
  }, [t, e, r, n, i, o, A]), fPv({
    managerRef: u,
    containerRef: c,
    hostKey: l
  }), ldt(() => {
    t || (U(null), h.current = void 0, bnc(i, u, d, p, f), w(!1), I(!1), S(!1), N(null));
  }, [i, t]), ldt(() => {
    const H = i.onDidDestroyView(W => {
      d.current && W === u.current?.viewId && (h.current = void 0, _Pv(u, d, p, U, w, () => P(K => K + 1)));
    });
    return () => H.dispose();
  }, [i]);
  const $ = r && a === "rendered";
  return ldt(() => {
    const H = u.current;
    H && H.setPaneVisible($);
  }, [$, k]), ldt(() => {
    const H = u.current;
    !H || !$ || H.focus();
  }, [$]), {
    containerRef: c,
    managerRef: u,
    browserId: O,
    isLoading: y,
    hasSession: k,
    setupFailed: T,
    retry: j,
    errorState: M
  };
}
function i6w(t) {
  const e = t6w(() => t?.findState.map(c => c.visible), [t]),
    n = $M(() => e) ?? !1,
    i = ZRt(null),
    r = w6n(c => {
      i.current = c, c?.focusAndSelect();
    }, []);
  ldt(() => {
    if (!t) return;
    const c = t.onIpcMessage(({
      channel: u,
      args: d
    }) => {
      if (u !== "keyboard-shortcut") return;
      const {
        shortcut: h
      } = d[0];
      h === "find-in-page" && (t.showFind(), i.current?.focusAndSelect());
    });
    return () => c.dispose();
  }, [t]);
  const s = w6n(() => {
      t?.hideFind();
    }, [t]),
    o = w6n(() => {
      t?.findNext(), i.current?.focusAndSelect();
    }, [t]),
    a = w6n(() => {
      t?.findPrevious(), i.current?.focusAndSelect();
    }, [t]),
    l = w6n(c => {
      t?.updateFindQuery(c);
    }, [t]);
  return {
    visible: n,
    attachFindBar: r,
    hide: s,
    findNext: o,
    findPrevious: a,
    updateQuery: l
  };
}
var r6w = L({
  "use-canvas-webview.react.js"() {
    "use strict";

    E(), Rt(), ID(), gPv(), bi(), h7(), _nc();
  }
});
import { useCallback as DMs, useRef as s6w, useSyncExternalStore as o6w } from "./react-runtime/react/esm-index-production.js";
import { jsx as jBe, jsxs as bPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function a6w(t) {
  const e = s6w(null),
    n = DMs(s => {
      const o = new SPv(t);
      e.current = o;
      const a = o.onDidChange(s);
      return () => {
        a.dispose(), o.dispose(), e.current = null;
      };
    }, [t]),
    i = DMs(() => e.current?.isVisible() ?? t.isPointerOver(), [t]);
  return {
    visible: o6w(n, i),
    handleChipPointerEnter: DMs(() => e.current?.setOver("chip", !0), []),
    handleChipPointerLeave: DMs(() => e.current?.setOver("chip", !1), [])
  };
}
function l6w({
  manager: t,
  zoom: e,
  shortcuts: n
}) {
  const {
      visible: i,
      handleChipPointerEnter: r,
      handleChipPointerLeave: s
    } = a6w(t),
    {
      zoomIn: o,
      zoomOut: a,
      resetZoom: l
    } = e;
  return bPv("div", {
    "aria-label": "Canvas zoom",
    className: "canvas-zoom-overlay",
    "data-visible": i || void 0,
    onPointerEnter: r,
    onPointerLeave: s,
    role: "group",
    children: [jBe(Cs, {
      content: jBe(to, {
        shortcut: n?.zoomOut,
        title: "Zoom out"
      }),
      placement: "top",
      children: jBe(co, {
        "aria-label": "Zoom out",
        disabled: !e.canZoomOut,
        icon: "magnifying-glass-minus",
        iconSize: "base",
        onClick: a,
        size: "md"
      })
    }), jBe(Cs, {
      content: jBe(to, {
        shortcut: n?.resetZoom,
        title: "Reset zoom"
      }),
      placement: "top",
      children: jBe(Fn, {
        "aria-label": "Reset zoom",
        className: "canvas-zoom-overlay__level",
        disabled: e.isDefault,
        onClick: l,
        size: "md",
        tone: "secondary",
        variant: "ghost",
        children: bPv("span", {
          className: "canvas-zoom-overlay__level-label",
          children: [jBe("span", {
            className: "canvas-zoom-overlay__level-value",
            children: `${e.percent}%`
          }), jBe("span", {
            "aria-hidden": !0,
            className: "canvas-zoom-overlay__level-reset",
            children: "Reset"
          })]
        })
      })
    }), jBe(Cs, {
      content: jBe(to, {
        shortcut: n?.zoomIn,
        title: "Zoom in"
      }),
      placement: "top",
      children: jBe(co, {
        "aria-label": "Zoom in",
        disabled: !e.canZoomIn,
        icon: "magnifying-glass-plus",
        iconSize: "base",
        onClick: o,
        size: "md"
      })
    })]
  });
}
var yPv,
  SPv,
  c6w = L({
    "canvas-zoom-overlay.react.js"() {
      "use strict";

      E(), Rt(), Xn(), qt(), Ve(), yPv = 200, SPv = class extends at {
        constructor(t) {
          super(), this.hideTimer = this._register(new ei()), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.over = {
            guest: t.isPointerOver(),
            chip: !1
          }, this.visible = this.over.guest, this._register(t.onDidChangePointerOver(e => this.setOver("guest", e)));
        }
        isVisible() {
          return this.visible;
        }
        setOver(t, e) {
          this.over[t] = e, this.over.guest || this.over.chip ? (this.hideTimer.clear(), this.setVisible(!0)) : this.hideTimer.value = $l(() => this.setVisible(!1), yPv);
        }
        setVisible(t) {
          this.visible !== t && (this.visible = t, this._onDidChange.fire());
        }
      };
    }
  });
import { c as u6w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { forwardRef as d6w, useImperativeHandle as h6w, useRef as p6w } from "./react-runtime/react/esm-index-production.js";
import { jsx as kPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var wPv,
  ync,
  CPv = L({
    "browser-find-bar.react.js"() {
      "use strict";

      E(), Rt(), h7(), wPv = {
        count: {
          k7Eaqz: "glass-zhpm5q",
          k1xSpc: "glass-3nfvp2",
          kjj79g: "glass-13a6bvl",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        }
      }, ync = d6w(function (e, n) {
        const i = u6w(18),
          {
            findState: r,
            onClose: s,
            onFindNext: o,
            onFindPrevious: a,
            onFocusChange: l,
            onQueryChange: c
          } = e;
        let u;
        i[0] !== r ? (u = () => r, i[0] = r, i[1] = u) : u = i[1];
        const d = $M(u),
          h = d?.query ?? "",
          p = d?.matches ?? 0,
          f = d?.activeMatchOrdinal ?? 0,
          g = d?.isSearching ?? !1,
          _ = p6w(null);
        let b, y;
        i[2] === Symbol.for("react.memo_cache_sentinel") ? (b = () => ({
          focusAndSelect() {
            _.current?.focus(), _.current?.select();
          }
        }), y = [], i[2] = b, i[3] = y) : (b = i[2], y = i[3]), h6w(n, b, y);
        let S;
        i[4] !== s || i[5] !== o || i[6] !== a ? (S = A => {
          if (A.key === "Enter") {
            A.preventDefault(), A.stopPropagation(), A.shiftKey ? a() : o();
            return;
          }
          A.key === "Escape" && (A.preventDefault(), A.stopPropagation(), s());
        }, i[4] = s, i[5] = o, i[6] = a, i[7] = S) : S = i[7];
        const k = S,
          w = h ? g ? p > 0 ? `${f} of ${p}` : " " : p === 0 ? "No results" : `${f} of ${p}` : " ",
          T = !h || g || p === 0;
        let I;
        return i[8] !== w || i[9] !== k || i[10] !== s || i[11] !== o || i[12] !== a || i[13] !== l || i[14] !== c || i[15] !== h || i[16] !== T ? (I = kPv("div", {
          "data-component": "glass-browser-find-bar",
          className: "glass-10l6tqk glass-e6tamo glass-a6qrhg glass-zkaem6 glass-jtu1wh glass-18b33ah",
          children: kPv(TWt, {
            countStyle: wPv.count,
            inputAriaLabel: "Find in page",
            inputRef: _,
            matchCountLabel: w,
            navigationDisabled: T,
            onClose: s,
            onFocusChange: l,
            onKeyDown: k,
            onNext: o,
            onPrevious: a,
            onQueryChange: c,
            placeholder: "Find in page",
            query: h
          })
        }), i[8] = w, i[9] = k, i[10] = s, i[11] = o, i[12] = a, i[13] = l, i[14] = c, i[15] = h, i[16] = T, i[17] = I) : I = i[17], I;
      });
    }
  });
import { c as m6w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as o9i, jsxs as TPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function EPv(t) {
  const e = m6w(8),
    {
      onCreateCanvas: n
    } = t;
  let i;
  e[0] !== n ? (i = () => {
    n();
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = o9i("div", {
    className: "glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1niwmkg glass-f2gx5w glass-1m7fhj7 glass-f1vpex glass-10tli2e glass-1hmns74 glass-1y3wzot glass-b0dqd5 glass-hq5o37 glass-1wlytlt glass-2owrmu glass-1k2iv0j glass-14ffft4 glass-1y6o2ah glass-xyica1 glass-kk1bqk glass-38uh5 glass-1ew0sw6 glass-y3mx94 glass-1hod0co",
    children: o9i($t, {
      "aria-hidden": !0,
      color: "tertiary",
      name: "brush",
      size: 20
    })
  }), e[2] = s) : s = e[2];
  let o;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = o9i(Jt, {
    color: "primary",
    size: "lg",
    weight: "medium",
    className: "glass-193iq5w",
    children: D("glass.canvasActivationEmptyState.title", "Create a New Canvas")
  }), e[3] = o) : o = e[3];
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = TPv("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-137clkk glass-h8yej3 glass-b6dno7",
    children: [o, o9i(Jt, {
      color: "tertiary",
      size: "md",
      className: "glass-193iq5w glass-1yxxptd",
      children: D("glass.canvasActivationEmptyState.description", "Build a dashboard, document, or other artifact")
    })]
  }), e[4] = a) : a = e[4];
  let l;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = D("glass.canvasActivationEmptyState.cta", "New Canvas"), e[5] = l) : l = e[5];
  let c;
  return e[6] !== r ? (c = TPv("div", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-5yr21d glass-2lwn1j glass-9f619 glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-1oot3zn glass-h8yej3 glass-2b8uid glass-1jowytg glass-1o9oefx glass-10ha4xm glass-1cc8a3a",
    children: [s, a, o9i(Fn, {
      onClick: r,
      size: "md",
      variant: "secondary",
      children: l
    })]
  }), e[6] = r, e[7] = c) : c = e[7], c;
}
var f6w = L({
  "canvas-activation-empty-state.react.js"() {
    "use strict";

    E(), Rt(), Lt();
  }
});
import { c as g6w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as IPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function e6(t) {
  const e = g6w(3),
    {
      ariaLabel: n,
      label: i
    } = t,
    r = n ?? i ?? "Loading changes";
  let s;
  return e[0] !== i || e[1] !== r ? (s = i === void 0 ? IPv(iJ, {
    ariaLabel: r
  }) : IPv(iJ, {
    ariaLabel: r,
    label: i
  }), e[0] = i, e[1] = r, e[2] = s) : s = e[2], s;
}
var gce = L({
  "tab-loading-placeholder.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { useCallback as v6w, useMemo as _6w, useState as b6w } from "./react-runtime/react/esm-index-production.js";
import { jsx as JRt, jsxs as xPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function y6w({
  isCanvasListVisible: t,
  recentEntries: e,
  onCreateCanvas: n,
  onOpenCanvas: i,
  onToggleSidebar: r
}) {
  const [s, o] = b6w(""),
    a = s.trim().toLowerCase(),
    l = a.length > 0,
    c = _6w(() => l ? e.filter(h => h.name.toLowerCase().includes(a)) : e.slice(0, Snc), [l, e, a]),
    u = e.length > Snc && !l ? {
      label: D(t ? 4913 : 4914, null),
      onSelect: r
    } : void 0,
    d = v6w(h => {
      if (!h.trim()) return;
      const p = c[0];
      p !== void 0 && i(p.path);
    }, [i, c]);
  return xPv(z_e.Inline, {
    children: [JRt(z_e.Search, {
      "aria-label": D(4915, null),
      onSubmit: d,
      onValueChange: o,
      placeholder: D(4916, null),
      value: s
    }), xPv(z_e.Sections, {
      children: [l ? null : JRt(jne, {
        children: JRt(jne.Row, {
          leading: JRt($t, {
            color: "secondary",
            name: "brush",
            size: "base"
          }),
          onSelect: n,
          title: D(4917, null)
        })
      }), JRt(jne, {
        headerAction: u,
        title: D(l ? 4918 : 4919, null),
        children: c.map(h => JRt(jne.Row, {
          leading: JRt($t, {
            color: "secondary",
            name: "brush",
            size: "base"
          }),
          onSelect: () => i(h.path),
          title: h.name,
          trailing: h.origin === "cloud" ? JRt($t, {
            "aria-hidden": "true",
            color: "secondary",
            name: "cloud",
            size: "base"
          }) : void 0
        }, h.path))
      })]
    })]
  });
}
var Snc,
  S6w = L({
    "canvas-start-page.react.js"() {
      "use strict";

      E(), Rt(), Lt(), Snc = 4;
    }
  }),
  k6w = L({
    "canvas-tab-content.css"() {}
  });
import { useCallback as APv, useEffect as NMs, useMemo as RPv, useRef as knc, useState as PPv } from "./react-runtime/react/esm-index-production.js";
import { jsx as HA, jsxs as hen, Fragment as w6w } from "./react-runtime/react/esm-jsx-runtime-production.js";
function C6w(t) {
  return null;
}
function T6w(t) {
  const e = knc(null);
  return {
    width: t,
    isResizing: !1,
    panelRef: e,
    handleProps: {
      onMouseDown: n => {}
    }
  };
}
function E6w({
  isOpen: t,
  onToggle: e
}) {
  return HA(Cs, {
    content: HA(to, {
      title: t ? "Hide Canvas List" : "Show Canvas List"
    }),
    placement: "bottom",
    children: HA(co, {
      "aria-expanded": t,
      "aria-label": t ? "Hide canvas list" : "Show canvas list",
      icon: "list-bullets",
      iconSize: "base",
      onClick: e,
      size: "md"
    })
  });
}
function I6w({
  actions: t,
  displayName: e,
  listToggle: n
}) {
  return hen("div", {
    className: "canvas-tab-header",
    children: [HA("div", {
      className: "canvas-tab-header__leading",
      children: HA(Jt, {
        className: "canvas-tab-header__title",
        color: "primary",
        size: "md",
        title: e,
        truncate: !0,
        children: e
      })
    }), t !== null || n !== null ? hen("div", {
      className: "canvas-tab-header__trailing",
      children: [t, n]
    }) : null]
  });
}
function x6w({
  activeCanvasPath: t,
  canDeleteEntry: e,
  indexSnapshot: n,
  isHidden: i,
  isResizing: r,
  onCreateCanvas: s,
  onDeleteCanvas: o,
  onOpenCanvas: a,
  onResizeMouseDown: l,
  panelRef: c,
  ResizeHandleComponent: u,
  width: d
}) {
  const h = n.status === "ready" ? HA(YOw, {
    activeCanvasPath: t,
    canDeleteEntry: e,
    entries: n.entries,
    onCreateCanvas: s,
    onDeleteCanvas: o,
    onOpenCanvas: a
  }) : null;
  return hen("div", {
    className: "canvas-list-panel",
    "data-hidden": i || void 0,
    "data-side": "right",
    ref: c,
    style: {
      width: d
    },
    children: [HA(MPv, {
      snapshot: n,
      children: h
    }), HA(u, {
      isResizing: r,
      label: "Resize canvas list",
      onMouseDown: l,
      position: "left",
      width: d
    })]
  });
}
function A6w(t) {
  return RPv(() => {
    if (!t) return lMr;
    try {
      const n = t.getDynamicConfig("canvas_prompt_text_config", {
        disableExposureLog: !0
      })?.errorFixPromptTemplate;
      return typeof n == "string" && n.length > 0 ? (i, r) => n.replace(/\{canvasPath\}/g, i).replace(/\{errorMessage\}/g, r) : lMr;
    } catch {
      return lMr;
    }
  }, [t]);
}
function R6w({
  onCreateCanvasFromEmptyState: t,
  onSendPrompt: e,
  onInsertSkillMention: n,
  onOpenCanvas: i,
  onToggleSidebar: r,
  isCanvasListVisible: s,
  recentCanvasEntries: o
}) {
  const a = APv(() => {
      if (t) {
        t();
        return;
      }
      if (n) {
        n("canvas");
        return;
      }
      e("/canvas ");
    }, [t, n, e]),
    l = RPv(() => o.map(c => ({
      name: c.name,
      path: c.file.path,
      origin: c.origin
    })), [o]);
  return o.length === 0 ? HA(EPv, {
    onCreateCanvas: t ?? a
  }) : HA(y6w, {
    isCanvasListVisible: s,
    onCreateCanvas: a,
    onOpenCanvas: i,
    onToggleSidebar: r,
    recentEntries: l
  });
}
function MPv({
  children: t,
  snapshot: e,
  unavailableFallback: n
}) {
  switch (e.status) {
    case "loading":
      return HA(e6, {
        ariaLabel: "Loading Canvases",
        label: "Loading Canvases"
      });
    case "ready":
      return t;
    case "unavailable":
      return n ?? HA(P6w, {});
    default:
      return e;
  }
}
function P6w() {
  return HA(yp, {
    body: "Local Canvases couldn't load"
  });
}
function DPv({
  errorState: t,
  canvasPath: e,
  onBrowseCanvases: n,
  onFixWithAgent: i
}) {
  switch (t.kind) {
    case "canvas-missing":
      return HA("div", {
        className: "canvas-error-view",
        children: HA(yp, {
          body: "This Canvas isn't available on this machine",
          cta: n ? {
            label: "Browse Canvases",
            onClick: n
          } : void 0
        })
      });
    case "compile-error":
    case "runtime-error":
      return HA("div", {
        className: "canvas-error-view",
        children: HA(yp, {
          body: t.message,
          cta: i ? {
            label: "Fix with Agent",
            onClick: () => i(e, t.message)
          } : void 0,
          title: t.kind === "compile-error" ? "Canvas couldn't compile" : "Canvas ran into an error"
        })
      });
    default:
      return t.kind;
  }
}