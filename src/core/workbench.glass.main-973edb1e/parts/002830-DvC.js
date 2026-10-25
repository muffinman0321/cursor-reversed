async function DvC(t) {
  const {
    viewportDataUrl: e,
    canvas: n,
    points: i,
    mode: r,
    color: s
  } = t;
  if (i.length === 0) throw new Error("No annotation points");
  const o = n.clientWidth || 1,
    a = n.clientHeight || 1,
    l = await dzw(e),
    c = r === "box" ? "box" : "scribble",
    u = JK0({
      image: l,
      sourceImageSize: {
        width: l.naturalWidth,
        height: l.naturalHeight
      },
      viewportSize: {
        width: o,
        height: a
      },
      points: i,
      mode: c,
      color: s,
      policy: XQv,
      createSurface: d => {
        const h = n.ownerDocument.createElement("canvas");
        h.width = d.width, h.height = d.height;
        const p = h.getContext("2d");
        if (!p) throw new Error("Could not create annotation image context");
        return {
          canvas: h,
          context: p
        };
      }
    });
  return Kkl(u.dataUrl, "design-annotation.png");
}
async function NvC(t) {
  const {
      canvas: e,
      points: n,
      mode: i,
      color: r,
      frozenFrameDataUrl: s,
      pendingFrozenFrameCapture: o,
      mgr: a,
      commandService: l
    } = t,
    c = s || (await o);
  if (c) return DvC({
    viewportDataUrl: c,
    canvas: e,
    points: n,
    mode: i,
    color: r
  });
  if (n.length === 0) throw new Error("No annotation points");
  const u = e.clientWidth || 1,
    d = e.clientHeight || 1;
  return Spc({
    mgr: a,
    commandService: l,
    bounds: OUl(n, u, d),
    fileName: "design-annotation.png"
  });
}
function kpc() {
  return ++ZQv;
}
async function VQv(t, e, n, i) {
  t && (await EU(t, {
    type: "hide-picker-highlight",
    token: n
  }), await MvC(e));
  try {
    return await i();
  } finally {
    t && (await EU(t, {
      type: "restore-picker-highlight",
      token: n
    }));
  }
}
async function KQv(t) {
  const {
      elements: e,
      mgr: n,
      commandService: i,
      hostWindow: r
    } = t,
    s = t.highlightToken ?? kpc();
  if (e.length === 0) throw new Error("No picked elements");
  if (!n) throw new Error("Browser view not found");
  return VQv(n, r, s, () => {
    const o = e.flatMap(({
        rect: l
      }) => {
        const {
          left: c,
          top: u,
          width: d,
          height: h
        } = X4v(n, l);
        return [{
          x: c,
          y: u
        }, {
          x: c + d,
          y: u + h
        }];
      }),
      a = E8(r);
    return Spc({
      mgr: n,
      commandService: i,
      bounds: OUl(o, r.innerWidth * a, r.innerHeight * a),
      fileName: "design-element.png"
    });
  });
}
async function LvC(t) {
  const {
    rect: e,
    mgr: n,
    commandService: i,
    hostWindow: r
  } = t;
  return VQv(n, r, kpc(), () => {
    const {
      left: s,
      top: o,
      width: a,
      height: l
    } = X4v(n, e);
    return Spc({
      mgr: n,
      commandService: i,
      bounds: {
        x: Math.round(s),
        y: Math.round(o),
        width: Math.round(a),
        height: Math.round(l)
      },
      fileName: "design-region.png"
    });
  });
}
async function YQv(t, e) {
  const n = await t.executeJavaScriptInIsolatedWorld(`window.__cursorPicker.regionAnchorAt(${e.x}, ${e.y})`);
  if (!yKe(n)) throw new Error("Region anchor lookup returned an invalid element");
  return n;
}
async function OvC(t, e) {
  return k6i(await t.executeJavaScriptInIsolatedWorld(`window.__cursorPicker.trackRegionAnchorAt(${e.x}, ${e.y})`));
}
async function FvC(t) {
  return k6i(await t.executeJavaScriptInIsolatedWorld("window.__cursorPicker.trackedRegionAnchorRect()"));
}
var XQv,
  QQv,
  ZQv,
  I6s = L({
    "design-mode-screenshot.js"() {
      "use strict";

      E(), ice(), R_(), LJ(), Sut(), I2t(), Sdt(), XQv = {
        size: {
          kind: "full-resolution"
        },
        encoding: {
          kind: "png"
        }
      }, QQv = 100, ZQv = 0;
    }
  });
import { useCallback as IU, useLayoutEffect as BvC, useMemo as UvC, useRef as _tn, useState as JQv } from "./react-runtime/react/esm-index-production.js";
function x6s(t, e) {
  return t.markupScale === e ? t : {
    ...t,
    rect: A6s(t.rect, t.markupScale / e),
    markupScale: e
  };
}
function eZv(t, e) {
  const {
    markup: n,
    markupScale: i,
    rect: r
  } = t;
  return {
    ...t,
    rect: e,
    markup: DLs({
      markup: n,
      from: r,
      to: e,
      markupScale: i
    })
  };
}
function wpc(t, e) {
  const n = bWv({
    rect: t.rect,
    viewport: e
  });
  return n === t.rect ? t : eZv(t, n);
}
function Cpc(t, e, n) {
  const i = x6s(t, e);
  return !t.framed || !n || n.width <= 0 || n.height <= 0 ? i : wpc(i, n);
}
function A6s(t, e) {
  return {
    left: t.left * e,
    top: t.top * e,
    width: t.width * e,
    height: t.height * e
  };
}
function Tpc(t) {
  return {
    x: t.left + t.width / 2,
    y: t.top + t.height / 2
  };
}
function jvC(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
function $vC(t) {
  switch (t.key) {
    case "Shift":
    case "Alt":
    case "Escape":
      return t.key;
    case " ":
      return "Space";
    default:
      return null;
  }
}
function HvC({
  agentId: t,
  managerRef: e,
  commandService: n,
  designAnnotationService: i,
  saveImages: r,
  pageScale: s,
  previewBounds: o,
  getHostWindow: a,
  logService: l
}) {
  const [c, u] = JQv(null),
    [d, h] = JQv(null),
    p = d ?? o,
    f = UvC(() => c && Cpc(c, s, p), [p, s, c]),
    g = _tn(null),
    _ = _tn(null),
    b = _tn(null),
    y = _tn(null),
    S = _tn(new fPe()),
    k = _tn(null),
    w = _tn(new WeakMap()),
    T = jo(s),
    I = IU(() => T.current, [T]),
    A = jo(p),
    P = IU(ce => Cpc(ce, I(), A.current), [I, A]),
    M = IU(ce => {
      g.current = ce, u(ce), ce === null && h(null);
    }, []),
    N = IU(ce => {
      h(ae => ae ?? ce);
    }, []),
    O = IU(() => h(null), []),
    U = IU(async ce => {
      k.current = null;
      const ae = e.current;
      if (ae) try {
        const de = await OvC(ae, Tpc(A6s(ce.rect, ce.markupScale)));
        de && g.current === ce && (k.current = {
          draft: ce,
          pageRect: de
        });
      } catch (de) {
        l.error("[DesignMode] Tracking a region's anchor failed:", de);
      }
    }, [l, e]),
    j = IU(() => {
      b.current?.dispose(), b.current = null, y.current = null, _.current = null;
    }, []);
  BvC(() => j, [j]);
  const $ = IU(ce => {
      _.current = ce, ce.kind === "dragging" && M({
        rect: ce.rect,
        markup: [],
        markupScale: I(),
        framed: !1
      });
    }, [I, M]),
    H = IU((ce, ae, de) => {
      j(), M(null), _.current = hsC(ce, ae);
      const ue = (be, ge) => {
        const _e = _.current;
        if (!_e) return;
        const Ee = euc(_e, {
          type: "key",
          key: be,
          down: ge
        });
        if (Ee.kind === "cancelled") {
          j(), M(null), de();
          return;
        }
        $(Ee);
      };
      y.current = ue;
      const pe = a(),
        me = new Pt(),
        fe = (be, ge) => {
          const _e = $vC(be);
          _e && ((_e === "Space" || _e === "Escape") && (be.preventDefault(), be.stopPropagation()), ue(_e, ge));
        };
      me.add(si(pe, "keydown", be => fe(be, !0), !0)), me.add(si(pe, "keyup", be => fe(be, !1), !0)), me.add(si(pe, "blur", () => ue("Escape", !0))), b.current = me;
    }, [$, j, a, M]),
    W = IU(() => {
      y.current?.("Escape", !0);
    }, []),
    z = IU((ce, ae) => {
      const de = _.current;
      if (!de) return !1;
      const ue = euc(de, {
        type: "move",
        point: ce,
        ...ae
      });
      return $(ue), de.kind === "pressed" && ue.kind === "dragging";
    }, [$]),
    K = IU((ce, ae, de) => {
      const ue = _.current;
      if (j(), !ue) return M(null), {
        kind: "cancelled"
      };
      const pe = psC(ue, ce, ae, de),
        me = pe.kind === "region" ? {
          rect: pe.rect,
          markup: [],
          markupScale: I(),
          framed: !0
        } : null;
      return M(me), me && U(me), pe;
    }, [I, j, M, U]),
    G = IU(ce => {
      const ae = g.current;
      ae && M(eZv(P(ae), ce));
    }, [M, P]),
    Y = IU(ce => {
      const ae = g.current;
      if (!ae) return;
      const de = P(ae),
        ue = x6s(ae, de.markupScale),
        pe = {
          ...ue,
          markup: DLs({
            markup: ce,
            from: de.rect,
            to: ue.rect,
            markupScale: de.markupScale
          })
        };
      M(pe);
      const me = k.current;
      me?.draft === ae && (k.current = {
        ...me,
        draft: pe
      });
    }, [M, P]),
    Q = IU(ce => {
      G(ce);
      const ae = g.current;
      ae && U(ae);
    }, [G, U]),
    X = IU(async ({
      viewport: ce,
      isStillNoting: ae
    }) => {
      const de = g.current;
      if (!de) return null;
      const ue = x6s(de, I()),
        pe = k.current,
        me = e.current;
      let fe = ue.rect,
        be = null;
      if (pe?.draft === de && me) {
        try {
          be = await FvC(me);
        } catch (_e) {
          l.error("[DesignMode] Reading a region's anchor failed:", _e);
        }
        if (g.current !== de || !ae()) return null;
        if (be) {
          const _e = (be.left - pe.pageRect.left) / ue.markupScale,
            Ee = (be.top - pe.pageRect.top) / ue.markupScale;
          (_e !== 0 || Ee !== 0) && (fe = {
            ...ue.rect,
            left: ue.rect.left + _e,
            top: ue.rect.top + Ee
          });
        }
      }
      const ge = wpc(fe === ue.rect ? ue : {
        ...ue,
        rect: fe
      }, ce);
      return ge === ue ? (be || U(ue), null) : (M(ge), be ? k.current = {
        draft: ge,
        pageRect: be
      } : U(ge), ge.rect);
    }, [I, l, e, M, U]),
    ee = IU(async ce => {
      const ae = e.current;
      if (!ae) throw new Error("Browser is not attached");
      const de = A6s(ce.rect, ce.markupScale),
        ue = await Xd(YQv(ae, Tpc(de)), R6s);
      if (!ue) throw new Error("Region anchor lookup timed out");
      return {
        rect: de,
        anchor: ue,
        markup: ce.markup
      };
    }, [e]),
    te = IU(() => {
      j(), M(null);
    }, [j, M]),
    ie = IU(async ({
      rect: ce,
      markup: ae,
      markupScale: de
    }) => {
      const ue = e.current;
      if (!ue) throw new Error("Browser is not attached");
      const pe = A6s(ce, de),
        me = await YQv(ue, Tpc(pe)),
        fe = await LvC({
          rect: pe,
          mgr: ue,
          commandService: n,
          hostWindow: a()
        }),
        be = await CWv({
          crop: fe,
          markup: ae,
          cropWidth: pe.width
        });
      return w.current.set(be, {
        crop: fe,
        rect: pe,
        markup: ae
      }), {
        region: {
          rect: pe,
          anchor: me,
          markup: ae
        },
        crop: be
      };
    }, [n, a, e]),
    re = IU(async (ce, ae) => {
      const de = ae ? ae.width > 0 && ae.height > 0 ? wpc(x6s(ce, I()), ae) : null : Cpc(ce, I(), A.current);
      if (!de) throw new Error("The screenshot region is no longer on screen");
      const ue = await Xd(ie(de), R6s);
      if (!ue) throw new Error("Region capture timed out");
      return ue;
    }, [ie, I, A]),
    se = IU(async ({
      id: ce,
      rect: ae,
      markup: de,
      markupScale: ue
    }) => {
      const pe = () => {
          const Ee = i.getQueue(t).items.find(ye => ye.id === ce);
          return Ee?.kind === "region" ? Ee : void 0;
        },
        me = pe();
      if (!me) return !1;
      const fe = S.current.bump(ce),
        be = async () => {
          const Ee = me.images[0],
            ye = Ee && w.current.get(Ee.file),
            {
              markup: Te
            } = me.region;
          if (!(!ye || !RLs(ye.rect, me.region.rect) || jvC(ye.markup, Te))) try {
            const Ce = await CWv({
              crop: ye.crop,
              markup: Te,
              cropWidth: ye.rect.width
            });
            w.current.set(Ce, {
              ...ye,
              markup: Te
            });
            const [De] = await r([Ce]),
              Re = pe();
            if (!fe.isCurrent() || Re?.region !== me.region || Re.images[0]?.file !== Ee.file) return;
            i.dispatch(t, {
              type: "reframe-region",
              id: ce,
              region: Re.region,
              images: [{
                file: Ce,
                saved: De
              }, ...Re.images.slice(1)]
            });
          } catch (Ce) {
            l.error("[DesignMode] Baking a region's marks failed:", Ce);
          }
        };
      return (await Xd((async () => {
        const Ee = be();
        try {
          const {
            region: ye,
            crop: Te
          } = await ie({
            rect: ae,
            markup: de,
            markupScale: ue
          });
          if (!fe.isCurrent()) return !1;
          const [Ce] = await r([Te]),
            De = pe();
          return !fe.isCurrent() || !De ? !1 : (i.dispatch(t, {
            type: "reframe-region",
            id: ce,
            region: ye,
            images: [{
              file: Te,
              saved: Ce
            }, ...De.images.slice(1)]
          }), !0);
        } catch (ye) {
          return l.error("[DesignMode] Reframing region failed:", ye), !1;
        } finally {
          await Ee;
        }
      })(), R6s, () => {
        fe.isCurrent() && S.current.bump(ce), l.error("[DesignMode] Reframing region timed out");
      })) ?? !1;
    }, [t, ie, i, l, r]),
    oe = IU(() => g.current, []),
    le = IU(() => _.current !== null, []);
  return {
    regionDraft: f,
    getRegionDraft: oe,
    isRegionGestureActive: le,
    cancelRegionGesture: W,
    startRegionGesture: H,
    moveRegionGesture: z,
    finishRegionGesture: K,
    setRegionDraftRect: G,
    settleRegionDraftRect: Q,
    holdRegionDraftCut: N,
    releaseRegionDraftCut: O,
    followRegionDraftAfterResize: X,
    setRegionDraftMarkup: Y,
    clearRegionDraft: te,
    captureRegion: ie,
    captureRegionDraft: re,
    resolveRegionDraft: ee,
    reframeRegion: se
  };
}
var R6s,
  WvC = L({
    "use-design-region-draft.react.js"() {
      "use strict";

      E(), Rt(), qn(), Xn(), Kg(), Ve(), I6s(), q5n(), zen(), R6s = 12e3;
    }
  });
import { useCallback as jdt, useEffect as GvC, useRef as J7i, useState as qvC } from "./react-runtime/react/esm-index-production.js";
function zvC({
  beginAnnotation: t,
  browserId: e,
  managerRef: n,
  commandService: i,
  saveImages: r,
  getHostWindow: s,
  isPageSuspended: o,
  logService: a,
  onQueued: l,
  onLeftByPress: c
}) {
  const [u, d] = qvC(null),
    h = J7i(null),
    p = jdt(M => {
      h.current = M, d(M);
    }, []),
    f = J7i(P6s + 1),
    g = J7i(null),
    _ = J7i(null),
    b = J7i(Promise.resolve()),
    y = jdt((M, N) => {
      const O = n.current;
      if (!O) return;
      const U = ++P6s;
      _.current = {
        requestId: U,
        onMiss: N
      }, EU(O, {
        type: "begin-text-edit",
        x: M.x,
        y: M.y,
        requestId: U
      }).catch(j => {
        _.current?.requestId === U && (_.current = null), a.error("[DesignMode] Failed to begin text edit:", j);
      });
    }, [a, n]),
    S = jdt(M => {
      g.current = M, p(null);
    }, [p]),
    k = jdt(() => {
      const M = h.current;
      if (M === null) return;
      const N = n.current;
      if (!N) {
        S(M);
        return;
      }
      EU(N, {
        type: "revert-text-edit",
        requestId: M
      }).catch(O => {
        a.error("[DesignMode] Failed to revert text edit:", O), h.current === M && S(M);
      });
    }, [S, a, n]),
    w = jdt(M => {
      const N = {
        x: M.x,
        y: M.y
      };
      (vr ? M.metaKey : M.ctrlKey) ? y(N, () => c(N)) : c(N);
    }, [y, c]),
    T = jdt(async (M, N) => {
      try {
        const O = n.current,
          U = kpc();
        let j = !1;
        const H = await Xd((async () => {
          const W = await KQv({
            elements: [M],
            mgr: O,
            commandService: i,
            hostWindow: s(),
            highlightToken: U
          });
          if (j || !N()) return [];
          const [z] = await r([W]);
          return z ? [{
            file: W,
            saved: z
          }] : [];
        })(), tZv, () => {
          j = !0;
        });
        return H || (O && EU(O, {
          type: "restore-picker-highlight",
          token: U
        }).catch(() => {}), a.warn("[DesignMode] Text edit screenshot timed out; queueing the note without it"), []);
      } catch (O) {
        return a.error("[DesignMode] Text edit screenshot failed:", O), [];
      }
    }, [i, s, a, n, r]),
    I = jdt(async (M, N, O) => {
      const U = mzw(M);
      if (!U) return;
      const {
          pageUrl: j
        } = N,
        $ = () => f.current === N.firstLiveRequestId,
        H = $() ? await T(M.element, $) : [];
      O.add({
        kind: "text-edit",
        id: Eoc(),
        comment: U,
        browserId: e,
        pageUrl: j,
        images: H,
        element: M.element,
        text: M.excerpted ? null : {
          before: M.before,
          after: M.after
        }
      }), l();
    }, [e, T, l]),
    A = jdt(M => {
      if (!(M.requestId < f.current) && !((M.state === "reverted" || M.state === "committed") && M.requestId !== h.current) && !(M.state === "pressed" && (M.requestId !== g.current || h.current !== null || _.current !== null || o))) switch (M.state) {
        case "began":
          _.current?.requestId === M.requestId && (_.current = null), p(M.requestId), n.current?.focus();
          return;
        case "rejected":
          {
            const N = _.current;
            if (N?.requestId !== M.requestId) return;
            _.current = null, h.current === null && N.onMiss?.();
            return;
          }
        case "reverted":
          S(M.requestId), n.current?.blur();
          return;
        case "committed":
          {
            S(M.requestId), n.current?.blur();
            const {
              trigger: N
            } = M;
            if (N.kind === "return") {
              const O = {
                  pageUrl: n.current?.getURL() || void 0,
                  firstLiveRequestId: f.current
                },
                U = t();
              b.current = b.current.then(() => I(M, O, U)).catch(j => a.error("[DesignMode] Queueing text edit failed:", j)).finally(() => U.dispose());
            }
            N.kind === "leave" && N.press && w(N.press);
            return;
          }
        case "pressed":
          w(M.press);
          return;
      }
    }, [t, S, w, o, a, n, I, p]);
  GvC(() => {
    const M = n.current,
      N = u;
    if (N === null || !M) return;
    const O = s();
    let U;
    const j = M.onDidBlur(() => {
      O.clearTimeout(U), U = O.setTimeout(() => {
        h.current === N && O.document.hasFocus() && EU(M, {
          type: "end-text-edit",
          requestId: N
        }).catch($ => a.error("[DesignMode] Failed to end text edit:", $));
      }, 0);
    });
    return () => {
      j.dispose(), O.clearTimeout(U);
    };
  }, [s, a, n, u]);
  const P = jdt(() => {
    _.current = null, g.current = null, f.current = P6s + 1, p(null);
  }, [p]);
  return {
    isTextEditing: u !== null,
    beginTextEdit: y,
    revertTextEdit: k,
    handleTextEditReply: A,
    resetTextEdit: P
  };
}
var tZv,
  P6s,
  VvC = L({
    "use-design-text-edit.react.js"() {
      "use strict";

      E(), Xn(), Ri(), d5n(), U3s(), Sdt(), I6s(), tZv = 2e3, P6s = 0;
    }
  });
import { c as SFn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as e8i } from "./react-runtime/react/esm-index-production.js";
function nZv(t) {
  return `${t} ${t === 1 ? "annotation" : "annotations"}`;
}
function t8i(t) {
  const e = SFn(6),
    n = Qe(cK);
  let i;
  e[0] !== t || e[1] !== n ? (i = o => {
    const a = n.onDidChange(l => {
      l === t && o();
    });
    return () => a.dispose();
  }, e[0] = t, e[1] = n, e[2] = i) : i = e[2];
  const r = i;
  let s;
  return e[3] !== n || e[4] !== r ? (s = {
    service: n,
    subscribe: r
  }, e[3] = n, e[4] = r, e[5] = s) : s = e[5], s;
}
function iZv(t) {
  const e = SFn(3),
    {
      service: n,
      subscribe: i
    } = t8i(t);
  let r;
  return e[0] !== t || e[1] !== n ? (r = () => t !== void 0 && n.isAnnotating(t), e[0] = t, e[1] = n, e[2] = r) : r = e[2], e8i(i, r);
}
function rZv(t) {
  const e = SFn(3),
    {
      service: n,
      subscribe: i
    } = t8i(t);
  let r;
  return e[0] !== t || e[1] !== n ? (r = () => t === void 0 ? E2t.items : n.getCurrentPageAnnotations(t), e[0] = t, e[1] = n, e[2] = r) : r = e[2], e8i(i, r);
}
function sZv(t) {
  const e = SFn(6),
    {
      service: n,
      subscribe: i
    } = t8i(t);
  let r;
  e[0] !== t || e[1] !== n ? (r = () => t === void 0 ? E2t.items : n.getActiveAnnotations(t), e[0] = t, e[1] = n, e[2] = r) : r = e[2];
  const s = e8i(i, r),
    o = iZv(t);
  let a;
  return e[3] !== s || e[4] !== o ? (a = {
    items: s,
    isAnnotating: o
  }, e[3] = s, e[4] = o, e[5] = a) : a = e[5], a;
}
function oZv(t) {
  const e = SFn(6),
    {
      service: n,
      subscribe: i
    } = t8i(t);
  let r;
  e[0] !== t || e[1] !== n ? (r = () => n.canSubmit(t) ? n.canSendNow(t) ? void 0 : "composer-busy" : "no-composer", e[0] = t, e[1] = n, e[2] = r) : r = e[2];
  const s = e8i(i, r),
    o = KvC(t);
  let a;
  return e[3] !== o || e[4] !== s ? (a = {
    sendBlocked: s,
    revealableIds: o
  }, e[3] = o, e[4] = s, e[5] = a) : a = e[5], a;
}
function KvC(t) {
  const e = SFn(5),
    {
      service: n,
      subscribe: i
    } = t8i(t);
  let r;
  e[0] !== t || e[1] !== n ? (r = () => n.getQueue(t).items.filter(a => n.canReveal(t, a.id)).map(YvC).join(" "), e[0] = t, e[1] = n, e[2] = r) : r = e[2];
  const s = e8i(i, r);
  let o;
  return e[3] !== s ? (o = new Set(s === "" ? [] : s.split(" ")), e[3] = s, e[4] = o) : o = e[4], o;
}
function YvC(t) {
  return t.id;
}
var n8i = L({
  "use-design-annotation-state.react.js"() {
    "use strict";

    E(), Yn(), d5n(), hee();
  }
});
function aZv(t) {
  return t.source === "cloud" && (t.cloudSource === Ll.AS_SUBAGENT_FROM_LOCAL || t.cloudSource === Ll.AS_SUBAGENT_FROM_CLOUD);
}
function XvC(t) {
  return t.subagentTypeName === tI ? !1 : !!(t.subagentParentId?.trim() || t.subagentTypeName?.trim() || aZv(t));
}
function lZv({
  expectedParentAgentIds: t,
  header: e,
  isKnownSubagent: n = !1,
  parentAgentId: i,
  parentHeader: r
}) {
  if (e.subagentTypeName === tI) return {
    kind: "root"
  };
  const s = i?.trim() || e.subagentParentId?.trim(),
    o = e.subagentTypeName !== void 0 && e.subagentTypeName.trim().length > 0;
  if (!s) return aZv(e) || o || n ? {
    kind: "subagent",
    source: e.source,
    cloudSource: e.cloudSource,
    parent: {
      kind: "orphan"
    }
  } : {
    kind: "root"
  };
  const a = t?.map(l => l.trim()).filter(l => l.length > 0);
  return a !== void 0 && !a.includes(s) ? {
    kind: "subagent",
    source: e.source,
    cloudSource: e.cloudSource,
    parent: {
      kind: "foreign"
    }
  } : {
    kind: "subagent",
    source: e.source,
    cloudSource: e.cloudSource,
    parent: r === void 0 ? {
      kind: "missing"
    } : XvC(r) ? {
      kind: "subagent"
    } : {
      kind: "root",
      source: r.source,
      isProjectAgent: jf(r)
    }
  };
}
function cZv({
  context: t,
  glassProjectsEnabled: e
}) {
  return t.kind === "root" ? "enabled" : t.parent.kind !== "root" ? "disabled" : e && t.parent.isProjectAgent ? "enabled" : t.parent.source !== "local" || !(t.source === "local" || t.source === "cloud" && t.cloudSource === Ll.AS_SUBAGENT_FROM_LOCAL) ? "disabled" : "gate-controlled";
}
function uZv({
  mode: t,
  gateEnabled: e
}) {
  return t === "enabled" || t === "gate-controlled" && e;
}
function dZv(t) {
  return t.source !== "cloud" || t.cloudSource !== void 0 && t.cloudSource !== Ll.AS_SUBAGENT_FROM_CLOUD;
}
var Epc,
  M6s = L({
    "subagent-followup-policy.js"() {
      "use strict";

      E(), _a(), Hu(), Fb(), Epc = "glass_subagent_followups";
    }
  });
import { c as QvC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ZvC, useState as hZv } from "./react-runtime/react/esm-index-production.js";
function $dt(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function pZv({
  agentReference: t,
  composerId: e
}) {
  if (!(!t || !e) && (t.header.id === e || t.composerDataHandle.composerId === e)) return t;
}
function JvC({
  activeEmptyStateDraft: t,
  didFailLoadingSelectedConversationAgentReference: e,
  rootAgentReference: n,
  selectedConversationComposerId: i,
  selectedConversationAgentReference: r
}) {
  if (!n) return t;
  if (!i) return n;
  const s = pZv({
    agentReference: r,
    composerId: i
  });
  if (s) return s;
  if (e) return n;
}
function i8i(t) {
  const e = QvC(47),
    {
      activeEmptyStateDraft: n,
      agentReference: i,
      agentRepositoryService: r,
      exposeSubagentFollowupGate: s,
      paneRoot: o
    } = t,
    a = s === void 0 ? !1 : s,
    l = o?.agentId,
    c = o?.isProject === !0,
    u = l !== void 0;
  let d;
  e[0] !== u ? (d = me => {
    const fe = me?.data,
      be = $dt(fe?.composerId),
      ge = u ? void 0 : $dt(fe?.selectedSubComposerId),
      _e = ge && ge !== be ? ge : void 0;
    return {
      currentComposerParentId: $dt(fe?.subagentInfo?.parentComposerId),
      selectedConversationComposerId: _e,
      isViewingSelectedSubcomposer: _e !== void 0
    };
  }, e[0] = u, e[1] = d) : d = e[1];
  const h = zl(i?.composerDataHandle, d),
    p = h.selectedConversationComposerId,
    f = h.currentComposerParentId,
    g = h.isViewingSelectedSubcomposer,
    [_, b] = hZv(void 0),
    [y, S] = hZv(!1);
  let k, w;
  e[2] !== r || e[3] !== p ? (k = () => {
    let me = !1,
      fe;
    const be = () => {
      me = !0;
      const _e = fe;
      _e && (b(Ee => Ee === _e ? void 0 : Ee), fe = void 0, _e.dispose());
    };
    if (b(void 0), S(!1), !p) return () => {
      me = !0;
    };
    const ge = r.getAgent(p, {
      recoverCloudStream: !0
    });
    return ge ? (fe = ge, b(ge), be) : (r.loadAgent(p).then(_e => {
      if (me) {
        _e.dispose();
        return;
      }
      fe = _e, S(!1), b(_e);
    }).catch(_e => {
      me || (S(!0), Sr(_e));
    }), be);
  }, w = [r, p], e[2] = r, e[3] = p, e[4] = k, e[5] = w) : (k = e[4], w = e[5]), ZvC(k, w);
  let T;
  e: {
    if (!p) {
      T = void 0;
      break e;
    }
    let me;
    e[6] !== _ || e[7] !== p ? (me = pZv({
      agentReference: _,
      composerId: p
    }), e[6] = _, e[7] = p, e[8] = me) : me = e[8], T = me;
  }
  const I = T,
    A = zl(I?.composerDataHandle, t_C);
  let P;
  e: {
    if (!i) {
      P = n;
      break e;
    }
    if (!p) {
      P = i;
      break e;
    }
    P = I ?? i;
  }
  const M = P;
  let N;
  e[9] !== n || e[10] !== i || e[11] !== y || e[12] !== I || e[13] !== p ? (N = JvC({
    activeEmptyStateDraft: n,
    didFailLoadingSelectedConversationAgentReference: y,
    rootAgentReference: i,
    selectedConversationComposerId: p,
    selectedConversationAgentReference: I
  }), e[9] = n, e[10] = i, e[11] = y, e[12] = I, e[13] = p, e[14] = N) : N = e[14];
  const O = N;
  let U;
  e[15] !== i?.header || e[16] !== u ? (U = me => {
    const fe = me?.data;
    if (u) return !1;
    const be = $dt(fe?.composerId),
      ge = $dt(fe?.selectedSubComposerId);
    return ge !== void 0 && ge !== be ? !0 : (fe?.subagentInfo?.subagentTypeName ?? i?.header.subagentTypeName) === tI ? !1 : $dt(fe?.subagentInfo?.parentComposerId ?? i?.header.subagentParentId) !== void 0;
  }, e[15] = i?.header, e[16] = u, e[17] = U) : U = e[17];
  const j = zl(i?.composerDataHandle, U);
  let $;
  e[18] !== i ? ($ = i !== void 0 && jf(i.header), e[18] = i, e[19] = $) : $ = e[19];
  const H = $,
    W = zl(r.agents, e_C);
  let z;
  e: {
    if (!p) {
      z = void 0;
      break e;
    }
    let me;
    e[20] !== W || e[21] !== I?.header || e[22] !== p ? (me = I?.header ?? W.find(fe => fe.id === p), e[20] = W, e[21] = I?.header, e[22] = p, e[23] = me) : me = e[23], z = me;
  }
  const K = z,
    G = g ? K : i?.header,
    Y = j && K?.subagentTypeName !== tI,
    Q = ZDe();
  K?.subagentParentId;
  let X;
  e: {
    if (c) {
      let fe;
      e[24] === Symbol.for("react.memo_cache_sentinel") ? (fe = {
        kind: "root"
      }, e[24] = fe) : fe = e[24], X = fe;
      break e;
    }
    if (G === void 0) {
      let fe;
      e[25] === Symbol.for("react.memo_cache_sentinel") ? (fe = {
        kind: "root"
      }, e[25] = fe) : fe = e[25], X = fe;
      break e;
    }
    let me;
    if (e[26] !== i || e[27] !== W || e[28] !== f || e[29] !== g || e[30] !== l || e[31] !== K?.subagentParentId || e[32] !== A || e[33] !== G) {
      const fe = g ? A ?? $dt(K?.subagentParentId) : f ?? $dt(i?.header.subagentParentId),
        ge = i !== void 0 && (fe === i.header.id || fe === i.composerDataHandle.composerId) ? i.header : W.find(_e => _e.id === fe);
      me = lZv({
        expectedParentAgentIds: g ? [i?.header.id ?? "", i?.composerDataHandle.composerId ?? ""] : void 0,
        header: G,
        isKnownSubagent: g || l !== void 0 && i?.header.id !== l,
        parentAgentId: fe,
        parentHeader: ge
      }), e[26] = i, e[27] = W, e[28] = f, e[29] = g, e[30] = l, e[31] = K?.subagentParentId, e[32] = A, e[33] = G, e[34] = me;
    } else me = e[34];
    X = me;
  }
  const ee = X,
    te = cZv({
      context: ee,
      glassProjectsEnabled: Q
    }),
    ie = yb(Epc, a && te === "gate-controlled"),
    re = uZv({
      mode: te,
      gateEnabled: ie
    }),
    se = Y || ee.kind === "subagent";
  let oe;
  e[35] !== G ? (oe = G !== void 0 && !dZv(G), e[35] = G, e[36] = oe) : oe = e[36];
  const ce = oe || se && !re,
    ae = p !== void 0 && M.header.id !== p,
    de = ce || ae,
    ue = se && ce;
  let pe;
  return e[37] !== W || e[38] !== O || e[39] !== M || e[40] !== ce || e[41] !== de || e[42] !== ae || e[43] !== H || e[44] !== ue || e[45] !== se ? (pe = {
    allAgentHeaders: W,
    displayedConversationAgentReference: O,
    followupAgentId: M.composerDataHandle.composerId,
    followupTargetAgentReference: M,
    isFollowupCapabilityDisabled: ce,
    isFollowupInputDisabled: de,
    isFollowupTargetUnavailable: ae,
    isProjectAgent: H,
    isSubagentFollowupUnavailable: ue,
    isViewingSubagent: se
  }, e[37] = W, e[38] = O, e[39] = M, e[40] = ce, e[41] = de, e[42] = ae, e[43] = H, e[44] = ue, e[45] = se, e[46] = pe) : pe = e[46], pe;
}
function e_C(t) {
  return t.value;
}
function t_C(t) {
  return $dt(t?.data.subagentInfo?.parentComposerId);
}
var r8i = L({
  "use-followup-target-state.react.js"() {
    "use strict";

    E(), _a(), bi(), pu(), IL(), zf(), Fb(), M6s();
  }
});
import { c as mZv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as n_C } from "./react-runtime/react/esm-index-production.js";
function D6s(t) {
  const e = mZv(2);
  let n;
  e[0] !== t ? (n = () => t === void 0 ? void 0 : dRi(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  return n_C(roc, i, i);
}
function Ipc(t, e) {
  const n = mZv(4),
    i = D6s(t),
    r = VYv(e);
  let s;
  return n[0] !== r || n[1] !== i || n[2] !== t ? (s = Kgl({
    parentAgentId: t,
    panesActiveConversationId: i,
    inPlaceSelectedSubagentId: r
  }), n[0] = r, n[1] = i, n[2] = t, n[3] = s) : s = n[3], s;
}
var s8i = L({
  "use-viewed-project-subagent.react.js"() {
    "use strict";

    E(), BKt(), rBi(), IL();
  }
});
import { c as fZv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as i_C } from "./react-runtime/react/esm-index-production.js";
function r_C(t) {
  const e = D6s(t?.header.id),
    n = t !== void 0 && e !== void 0 && e !== t.header.id && e !== t.composerDataHandle.composerId ? e : void 0,
    i = tq(n);
  if (!(t === void 0 || e === void 0)) return n === void 0 ? t : i.kind === "ready" ? i.agentReference : void 0;
}
function gZv(t) {
  const e = fZv(2),
    n = t?.header.id,
    i = Ipc(n, t);
  let r;
  e[0] !== n ? (r = () => n === void 0 ? void 0 : rqw(n), e[0] = n, e[1] = r) : r = e[1];
  const s = r,
    o = i_C(roc, s, s),
    a = i ?? o;
  if (!(t === void 0 || a === void 0 || a === t.header.id || a === t.composerDataHandle.composerId)) return a;
}
function vZv(t) {
  const e = fZv(8),
    {
      followupTargetAgentReference: n,
      resolvedAgentReference: i
    } = t,
    r = Qe(oa),
    s = ZDe() && jf(i.header),
    o = gZv(i),
    a = o === n.header.id ? void 0 : o,
    l = tq(a),
    c = a !== void 0 && l.kind === "ready" ? l.agentReference : void 0;
  let u;
  e[0] !== s || e[1] !== i.header.id ? (u = {
    agentId: i.header.id,
    isProject: s
  }, e[0] = s, e[1] = i.header.id, e[2] = u) : u = e[2];
  let d;
  e[3] !== r || e[4] !== n || e[5] !== c || e[6] !== u ? (d = {
    activeEmptyStateDraft: n,
    agentReference: c,
    agentRepositoryService: r,
    exposeSubagentFollowupGate: !0,
    paneRoot: u
  }, e[3] = r, e[4] = n, e[5] = c, e[6] = u, e[7] = d) : d = e[7];
  const {
    isFollowupCapabilityDisabled: h
  } = i8i(d);
  return c !== void 0 && (s || !h) ? c : n;
}
var N6s = L({
  "use-project-pane-followup-target.react.js"() {
    "use strict";

    E(), ul(), rBi(), r8i(), mee(), Fb(), IL(), Yn(), s8i();
  }
});
import { c as xpc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as s_C } from "./react-runtime/react/esm-index-production.js";
function _Zv() {
  const t = xpc(6),
    {
      resolvedAgentReference: e
    } = _f(),
    n = Qe(oa);
  let i;
  t[0] !== n || t[1] !== e ? (i = {
    activeEmptyStateDraft: e,
    agentReference: e,
    agentRepositoryService: n
  }, t[0] = n, t[1] = e, t[2] = i) : i = t[2];
  const {
    followupTargetAgentReference: r
  } = i8i(i);
  let s;
  return t[3] !== r || t[4] !== e ? (s = {
    followupTargetAgentReference: r,
    resolvedAgentReference: e
  }, t[3] = r, t[4] = e, t[5] = s) : s = t[5], vZv(s);
}
function L6s(t) {
  const e = xpc(3),
    n = Qe(cK);
  let i;
  return e[0] !== t || e[1] !== n ? (i = () => t === void 0 ? void 0 : n.getDesignModeSessionAgentId(t), e[0] = t, e[1] = n, e[2] = i) : i = e[2], Lp(n.onDidChange, i);
}
function o_C(t) {
  const e = xpc(6),
    n = Qe(cK),
    i = _Zv(),
    r = i.header.id,
    s = L6s(t),
    o = tq(s),
    a = s === r ? void 0 : s;
  let l, c;
  return e[0] !== n || e[1] !== a || e[2] !== r || e[3] !== o.kind ? (l = () => {
    a !== void 0 && o.kind === "error" && n.handOffDesignMode({
      fromAgentId: a,
      toAgentId: r
    });
  }, c = [n, a, r, o.kind], e[0] = n, e[1] = a, e[2] = r, e[3] = o.kind, e[4] = l, e[5] = c) : (l = e[4], c = e[5]), s_C(l, c), a === void 0 ? i : o.kind === "ready" ? o.agentReference : i;
}
var O6s = L({
  "use-design-mode-target-agent.react.js"() {
    "use strict";

    E(), ul(), mee(), N6s(), Yn(), w_(), hee(), r8i(), Xg();
  }
});
function a_C(t) {
  return t.capturedGeneration === t.latestGeneration;
}