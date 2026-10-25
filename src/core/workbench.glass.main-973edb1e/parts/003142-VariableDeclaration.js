var mU_,
  Kjs,
  wPc = L({
    "layout-flip.react.js"() {
      "use strict";

      E(), mU_ = class {
        constructor() {
          this.animations = [], this.cleanups = [], this.live = !0;
        }
        get current() {
          return this.live;
        }
        get animating() {
          return this.animations.some(t => t.playState === "running");
        }
        isAnimating(t) {
          return this.animations.some(e => {
            const n = e.effect;
            return e.playState === "running" && n instanceof KeyframeEffect && n.target === t && n.pseudoElement === null;
          });
        }
        track(t, e) {
          this.animations.push(...t), e !== void 0 && Promise.allSettled(t.map(n => n.finished)).then(() => {
            this.live && e();
          });
        }
        onCancel(t) {
          this.cleanups.push(t);
        }
        cancel() {
          this.live = !1;
          for (const t of this.animations) t.cancel();
          for (const t of this.cleanups) t();
        }
      }, Kjs = class extends bMT {
        shouldComponentUpdate(t) {
          const {
            watch: e
          } = this.props;
          return t.watch.length !== e.length || t.watch.some((n, i) => n !== e[i]);
        }
        getSnapshotBeforeUpdate(t) {
          return {
            value: this.unplayed ?? this.props.snapshot(t.watch, this.run)
          };
        }
        componentDidMount() {
          this.commit(void 0);
        }
        componentDidUpdate(t, e, n) {
          this.commit(n.value);
        }
        componentWillUnmount() {
          this.run?.cancel(), this.run = void 0;
        }
        render() {
          return null;
        }
        commit(t) {
          this.run?.cancel();
          const e = new mU_();
          this.run = e, this.unplayed = t, queueMicrotask(() => {
            e.current && (this.unplayed = void 0, this.props.play(t, e));
          });
        }
      };
    }
  });
function yMT(t) {
  return {
    "--glass-panel-enter-ms": `${t ? 0 : Sin}ms`,
    "--glass-panel-exit-ms": `${t ? 0 : d7n}ms`,
    "--glass-panel-ease": kin
  };
}
function fU_(t, e, n, i) {
  if (e === void 0) {
    i();
    return;
  }
  for (const r of t) r.pause();
  e.catch(() => {}).then(() => {
    if (n()) {
      i();
      for (const r of t) r.play();
    }
  });
}
var Sin,
  d7n,
  kin,
  h7n = L({
    "floating-panel-motion.js"() {
      "use strict";

      E(), Rt(), Sin = PWt.slow, d7n = 160, kin = Vwn.outQuint;
    }
  });
function win(t, e) {
  const n = [];
  for (const i of t.children) !(i instanceof HTMLElement) || e?.(i) || (i.matches(TPc) || getComputedStyle(i).display === "contents" ? n.push(...win(i, e)) : n.push(i));
  return n;
}
function SMT(t) {
  return [...t.querySelectorAll(CU_)].filter(e => e.offsetWidth > 0);
}
function kMT(t) {
  const e = t.querySelector(TU_);
  if (!e) return [];
  const n = e.offsetLeft + e.offsetWidth,
    i = e.offsetTop + e.offsetHeight;
  return win(t).flatMap(r => r.offsetWidth === 0 ? [] : r.offsetLeft >= n ? [r] : r.offsetTop >= i ? [r, ...win(r)].filter(s => s.offsetWidth > 0 && s.matches(EU_)) : []);
}
function wMT(t) {
  const e = t.hasAttribute(Xjs) ? getComputedStyle(t, "::before").transform : "none",
    n = e === "none" ? 1 : new DOMMatrixReadOnly(e).m11;
  return {
    el: t,
    width: t.offsetWidth * n
  };
}
function CMT(t) {
  const e = getComputedStyle(t),
    n = e.transform === "none" ? 0 : new DOMMatrixReadOnly(e.transform).m41,
    i = e.translate === "none" ? 0 : parseFloat(e.translate) || 0;
  return n + i;
}
function TMT(t, e, n) {
  const {
      el: i
    } = t,
    r = i.offsetWidth;
  if (r === 0 || Math.abs(t.width - r) < 1) return;
  const s = getComputedStyle(i);
  i.style.setProperty("--glass-island-background", s.backgroundColor), i.style.setProperty("--glass-island-border-color", s.borderTopColor), i.style.setProperty("--glass-island-border-width", s.borderTopWidth), i.setAttribute(Xjs, "");
  const o = i.animate([{
      transform: `scaleX(${t.width / r})`
    }, {
      transform: "none"
    }], {
      ...e,
      pseudoElement: "::before"
    }),
    a = () => {
      i.removeAttribute(Xjs), i.style.removeProperty("--glass-island-background"), i.style.removeProperty("--glass-island-border-color"), i.style.removeProperty("--glass-island-border-width");
    };
  return n.onCancel(a), n.track([o], a), o;
}
function EMT(t) {
  return t === "start" || t === "center" || t === "end";
}
function IMT(t, e) {
  const n = new Map();
  for (const s of t.querySelectorAll("[data-glide]")) EMT(s.dataset.glide) && n.set(s, s.dataset.glide);
  for (const [s, o] of kU_) for (const a of t.querySelectorAll(s)) a.closest('[data-glide="center"]') === null && n.set(a, o);
  for (const s of e.flatMap(kMT)) n.set(s, "end");
  const i = new Set();
  for (const [s, o] of [...n]) if (!(o === "center" || s.matches(CPc))) for (const a of win(s)) n.has(a) || (n.set(a, o), i.add(a));
  const r = [];
  for (const [s, o] of n) {
    let a = s.parentElement;
    for (; a !== null && a !== t && !n.has(a);) a = a.parentElement;
    r.push({
      el: s,
      anchor: o,
      parent: a !== null && a !== t ? a : void 0,
      inCluster: i.has(s)
    });
  }
  return r;
}
function xMT({
  el: t,
  anchor: e
}) {
  const n = t.getBoundingClientRect();
  if (e === "center" && n.width > 0) for (const i of t.querySelectorAll(wU_)) {
    const r = i.getBoundingClientRect();
    if (r.width > 0) return r;
  }
  return n;
}
function gU_(t) {
  const e = xMT(t);
  if (e.width !== 0) return t.anchor === "end" ? e.right : e.left;
}
function AMT(t, e, n) {
  const i = new EPc(t),
    {
      pieces: r
    } = i,
    s = new Map(),
    o = d => {
      if (d === void 0) return 0;
      const h = s.get(d);
      if (h !== void 0) return h;
      const p = i.piece(d),
        g = (n?.isAnimating(d) ? CMT(d) : 0) + o(p?.parent);
      return s.set(d, g), g;
    },
    a = new Map(),
    l = new Map(),
    c = new Map(),
    u = new Map();
  for (const d of r) {
    const h = gU_(d);
    if (h !== void 0) {
      const p = d.el.getBoundingClientRect();
      a.set(d.el, h), l.set(d.el, h - o(d.el)), c.set(d.el, p.top), u.set(d.el, {
        width: p.width,
        height: p.height
      });
    }
  }
  return {
    painted: a,
    laidOut: l,
    top: c,
    size: u,
    islands: i.islands.map(wMT),
    page: DMT(i),
    sidebarEdge: RMT(t),
    opening: e,
    interrupted: n?.animating ?? !1
  };
}
function RMT(t) {
  if (t.closest("[data-agent-panel-slot]") === null) return;
  const e = t.ownerDocument.querySelector(IU_);
  if (e === null) return;
  const n = parseFloat(getComputedStyle(e).getPropertyValue("--glass-panel-gutter")) || 0;
  return e.getBoundingClientRect().right + n;
}
function PMT(t, e, n) {
  const i = t.querySelector(`:scope > ${TPc}`);
  if (i === null) return;
  const r = Yjs(t, {
      "clip-path": "inset(-100vh -100vw -100vh 0)"
    }),
    s = e - t.getBoundingClientRect().left;
  return Math.abs(s) < 1 ? {
    animations: [],
    restore: r
  } : {
    animations: [t.animate([{
      translate: `${s}px 0`
    }, {
      translate: "0 0"
    }], n), i.animate([{
      transform: `translateX(${-s}px)`
    }, {
      transform: "none"
    }], n)],
    restore: r
  };
}
function MMT(t, e, n, i) {
  const r = new Set(t.querySelectorAll("[data-glide-exit]")),
    s = () => {
      for (const M of r) M.dataset.glideSettle = "", i.add(M);
      if (i.size === 0) return;
      const P = Qr(t);
      P.requestAnimationFrame(() => {
        P.requestAnimationFrame(() => {
          if (n.current) {
            for (const M of i) delete M.dataset.glideSettle;
            i.clear();
          }
        });
      });
    };
  if (e === void 0) {
    s();
    return;
  }
  const o = [...r].flatMap(P => {
      const M = e.size.get(P);
      return M === void 0 ? [] : [{
        el: P,
        unpin: Yjs(P, {
          "box-sizing": "border-box",
          width: `${M.width}px`,
          height: `${M.height}px`
        })
      }];
    }),
    a = P => {
      for (const M of [...o]) (P || !M.el.hasAttribute("data-glide-exit")) && (o.splice(o.indexOf(M), 1), M.unpin());
    },
    l = new EPc(t),
    {
      pieces: c
    } = l,
    u = new Map(),
    d = new Set();
  let h = 1,
    p = 0;
  for (const P of c) {
    const M = e.painted.get(P.el),
      N = e.laidOut.get(P.el),
      O = gU_(P);
    if (M === void 0 && O !== void 0 && !P.inCluster && d.add(P.el), M === void 0 || N === void 0 || O === void 0) continue;
    u.set(P.el, M - O);
    const U = Math.abs(N - O);
    e.interrupted && U >= 1 && U > p && (p = U, h = Math.min(1, Math.abs(M - O) / U));
  }
  const f = new Map(),
    g = P => {
      if (P === void 0) return 0;
      const M = f.get(P);
      if (M !== void 0) return M;
      const N = l.piece(P),
        O = u.get(P),
        U = g(N?.parent);
      let j = 0;
      O !== void 0 ? j = O - U : d.has(P) && (j = -U);
      const $ = Math.abs(j) < 1 ? U : U + j;
      return f.set(P, $), $;
    },
    _ = (e.opening ? Sin : d7n) * h,
    b = [...r],
    y = new Map();
  for (const P of c) {
    const M = e.top.get(P.el);
    if (M !== void 0 && b.some(N => N.contains(P.el))) {
      const N = M - P.el.getBoundingClientRect().top;
      y.set(P.el, Math.abs(N) < 1 ? 0 : N);
    }
  }
  const S = P => P === void 0 ? 0 : y.get(P) ?? 0,
    k = [];
  t.dataset.chatGlide = "";
  const w = (P, M, N) => {
      const O = P.getBoundingClientRect().left + M;
      return [O, O + N];
    },
    T = jMT(l, e.page, {
      carriedBy: P => g(l.carrierOf(P)),
      startSpansIn: P => [...c.filter(M => M.el !== P && P.contains(M.el)).map(M => w(M.el, g(M.el), M.el.offsetWidth)), ...e.islands.filter(M => P.contains(M.el)).map(M => w(M.el, g(l.carrierOf(M.el)), M.width))],
      timing: {
        duration: _,
        easing: kin
      }
    });
  k.push(...T.animations);
  const I = e.sidebarEdge === void 0 ? void 0 : PMT(t, e.sidebarEdge, {
    duration: _,
    easing: kin
  });
  I !== void 0 && k.push(...I.animations);
  const A = () => {
    delete t.dataset.chatGlide, T.settle(), I?.restore(), a(!1);
  };
  n.onCancel(() => a(!0));
  for (const P of c) {
    const M = g(P.el) - g(P.parent),
      N = S(P.el) - S(P.parent),
      O = r.has(P.el) ? g(P.el) : 0;
    if (Math.abs(M) < 1 && Math.abs(O) < 1 && Math.abs(N) < 1) continue;
    r.delete(P.el);
    const U = Math.abs(O) >= 1 || Math.abs(N) >= 1;
    k.push(P.el.animate([{
      transform: `translate3d(${M}px, ${N}px, 0)`
    }, {
      transform: `translate3d(${O}px, ${N}px, 0)`
    }], {
      duration: _,
      easing: kin,
      fill: U ? "forwards" : "none"
    }));
  }
  for (const P of e.islands) {
    const M = t.contains(P.el) ? TMT(P, {
      duration: _,
      easing: kin
    }, n) : void 0;
    M !== void 0 && k.push(M);
  }
  if (s(), k.length === 0) {
    A();
    return;
  }
  n.onCancel(A), n.track(k, A);
}
function vU_(t, e, n = 0) {
  const i = e.innerHeight * n;
  return t.width > 0 && t.height > 0 && t.bottom > -i && t.top < e.innerHeight + i;
}
function DMT(t) {
  const e = t.root,
    n = e.ownerDocument.defaultView ?? window,
    i = new Map(),
    r = t.boxChildren(e);
  for (; r.length > 0 && i.size < xU_;) {
    const s = r.shift();
    if (s === void 0) break;
    const o = s.getBoundingClientRect();
    vU_(o, n, 1) && (i.set(s, o), r.push(...t.boxChildren(s)));
  }
  return {
    area: _U_(e),
    boxes: i
  };
}
function _U_(t) {
  const e = t.getBoundingClientRect(),
    n = parseFloat(getComputedStyle(t).translate) || 0;
  return new DOMRect(e.x - n, e.y, e.width, e.height);
}
function NMT(t, e, n, i, r, s) {
  if (i.length === 0 && win(t).length === 0 || bU_(t)) return !0;
  const o = [],
    a = [];
  for (const l of i) {
    if (getComputedStyle(l).display.startsWith("inline")) return !0;
    const c = r.get(l),
      u = l.getBoundingClientRect();
    if (c === void 0) {
      if (vU_(u, s)) return !0;
      continue;
    }
    if (Math.abs(c.top - e.top - (u.top - n.top)) >= 1) return !0;
    SU_(l) || (a.push(u), Math.abs(c.width - u.width) >= 1 && yU_(l, r) && o.push(u));
  }
  return o.some(l => a.some(c => LMT(c, l)));
}
function bU_(t) {
  for (const e of t.childNodes) if (e.nodeType === Node.TEXT_NODE && e.textContent?.trim()) return !0;
  return !1;
}
function yU_(t, e) {
  return bU_(t) ? !0 : win(t).some(n => {
    if (getComputedStyle(n).display.startsWith("inline")) return !0;
    const i = e.get(n);
    return i !== void 0 && Math.abs(i.width - n.getBoundingClientRect().width) >= 1 && yU_(n, e);
  });
}
function LMT(t, e) {
  const n = Math.min(t.bottom, e.bottom) - Math.max(t.top, e.top),
    i = Math.min(t.right, e.right) - Math.max(t.left, e.left);
  return n >= 1 && i < 1;
}
function OMT(t, e) {
  const n = i => i === "auto" || i === "scroll";
  return n(e.overflowX) || n(e.overflowY) || t.scrollLeft !== 0 || t.scrollTop !== 0;
}
function FMT(t) {
  const e = getComputedStyle(t).getPropertyValue("anchor-name");
  return e !== "" && e !== "none";
}
function SU_(t) {
  const e = getComputedStyle(t).position;
  return e === "absolute" || e === "fixed";
}
function Yjs(t, e) {
  const n = Object.entries(e).map(([i, r]) => {
    const s = t.style.getPropertyValue(i);
    return t.style.setProperty(i, r), [i, s, t.style.getPropertyValue(i)];
  });
  return () => {
    for (const [i, r, s] of n) t.style.getPropertyValue(i) === s && (r ? t.style.setProperty(i, r) : t.style.removeProperty(i));
  };
}
function BMT(t, e, n = 0) {
  const i = getComputedStyle(t);
  if (i.boxSizing === "border-box") return `${e}px`;
  const r = parseFloat(i.paddingLeft) + parseFloat(i.paddingRight) + parseFloat(i.borderLeftWidth) + parseFloat(i.borderRightWidth) + n;
  return `${e - r}px`;
}
function UMT(t, e) {
  const n = new Set(),
    i = r => {
      for (let s = r; s !== null && s !== t.root && !n.has(s); s = s.parentElement) n.add(s);
    };
  for (const {
    el: r
  } of t.pieces) i(r);
  for (const r of t.islands) i(r);
  for (const r of e.keys()) FMT(r) && i(r);
  return n;
}
function jMT(t, e, {
  carriedBy: n,
  startSpansIn: i,
  timing: r
}) {
  const s = t.root,
    o = s.ownerDocument.defaultView ?? window,
    {
      boxes: a
    } = e,
    l = _U_(s),
    c = l.width < e.area.width - 1,
    u = Math.abs(l.right - e.area.right) >= Math.abs(l.left - e.area.left),
    d = [],
    h = [],
    p = [],
    f = [],
    g = UMT(t, a),
    _ = P => {
      const M = a.get(P);
      if (M === void 0) return;
      const N = P.getBoundingClientRect();
      if (N.width === 0) return;
      const O = Math.abs(M.width - N.width) >= 1,
        U = !g.has(P);
      if (U && !O) {
        d.push([P, M.left - N.left]);
        return;
      }
      const j = t.boxChildren(P);
      if (U && NMT(P, M, N, j, a, o)) {
        const $ = u || t.carrierOf(P) !== void 0 ? "left" : "right";
        c ? h.push({
          el: P,
          painted: M,
          laidOut: N,
          edge: $
        }) : d.push([P, M[$] - N[$]]);
        return;
      }
      if (O && c) {
        const $ = getComputedStyle(P);
        $.overflowX !== "visible" && (OMT(P, $) ? j.every(H => !SU_(H)) && p.push([P, M, N]) : f.push(P));
      }
      for (const $ of j) _($);
    };
  for (const P of t.boxChildren(s)) _(P);
  const b = (P, M, N, O, U) => {
      const j = getComputedStyle(P),
        $ = N + O,
        H = BMT(P, M.width + $, U ? $ : 0),
        W = {
          "min-width": H,
          "max-width": H
        };
      for (const [z, K] of [["left", N], ["right", O]]) {
        if (K === 0) continue;
        const G = parseFloat(z === "left" ? j.marginLeft : j.marginRight);
        if (W[`margin-${z}`] = `${G - K}px`, U) {
          const Y = parseFloat(z === "left" ? j.paddingLeft : j.paddingRight);
          W[`padding-${z}`] = `${Y + K}px`;
        }
      }
      return [P, W];
    },
    y = [...p.map(([P, M, N]) => {
      const O = n(P),
        U = M.width - N.width;
      let j = u ? 0 : U,
        $ = u ? U : 0;
      for (const [H, W] of i(P)) j = Math.max(j, N.left - (H - O)), $ = Math.max($, W - O - N.right);
      return b(P, N, j, $, !0);
    }), ...h.map(({
      el: P,
      painted: M,
      laidOut: N,
      edge: O
    }) => {
      const U = M.width - N.width;
      return b(P, N, O === "left" ? 0 : U, O === "left" ? U : 0, !1);
    })],
    S = [...f.map(P => Yjs(P, {
      "overflow-x": "visible",
      "overflow-y": "clip"
    })), ...y.map(([P, M]) => Yjs(P, M))],
    k = h.map(P => ({
      ...P,
      pinnedLeft: P.el.getBoundingClientRect().left
    })),
    w = [],
    T = (P, M, N, O) => {
      O === void 0 && Math.abs(M) < 1 || w.push(P.animate([{
        translate: `${M}px 0`
      }, {
        translate: `${N}px 0`
      }], {
        ...r,
        fill: O
      }));
    };
  for (const [P, M] of d) T(P, M - n(P), 0);
  for (const {
    el: P,
    painted: M,
    laidOut: N,
    edge: O,
    pinnedLeft: U
  } of k) {
    const j = M.left - U;
    T(P, j - n(P), j - (M[O] - N[O]), "forwards");
  }
  let I = !1;
  return {
    animations: w,
    settle: () => {
      if (!I) {
        I = !0;
        for (const P of S) P();
        for (const P of w) P.cancel();
      }
    }
  };
}
var CPc,
  kU_,
  wU_,
  CU_,
  TU_,
  EU_,
  Xjs,
  TPc,
  IU_,
  EPc,
  xU_,
  $MT = L({
    "chat-glide.js"() {
      "use strict";

      E(), qn(), h7n(), CPc = ".ui-tab-system-tabs__scrollable", kU_ = [[CPc, "start"], [".ui-tab-system-section__trailing", "end"]], wU_ = ".agent-prompt-input-root", CU_ = '[data-glide="center"] .ui-prompt-input__container', TU_ = ":scope > .ui-prompt-input-editor", EU_ = ".ui-prompt-input-toolbar__right", Xjs = "data-island-morph", TPc = "[data-chat-glide-content]", IU_ = '[data-component="root"][data-panel-cards] [data-floating-panel="left"]', EPc = class {
        constructor(t) {
          this.root = t, this.islands = SMT(t), this.pieces = IMT(t, this.islands), this.pieceByEl = new Map(this.pieces.map(n => [n.el, n]));
          const e = new Set(this.pieces.filter(n => n.anchor !== "center").map(n => n.el));
          for (const n of this.islands) e.add(n);
          this.carried = e, this.centers = this.pieces.filter(n => n.anchor === "center");
        }
        piece(t) {
          return t === void 0 ? void 0 : this.pieceByEl.get(t);
        }
        boxChildren(t) {
          return win(t, e => this.carried.has(e) || e.hasAttribute("data-glide-exit"));
        }
        carrierOf(t) {
          return this.centers.find(e => e.el.contains(t))?.el;
        }
      }, xU_ = 600;
    }
  });
import { c as HMT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as WMT, useEffect as GMT, useRef as qMT, useState as zMT } from "./react-runtime/react/esm-index-production.js";
import { jsx as VMT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KMT(t) {
  const e = HMT(18),
    {
      rootRef: n,
      sidebarDocked: i
    } = t,
    r = JS(),
    {
      editorPanelVisible: s,
      editorPanelPendingResize: o,
      editorPanelFullscreen: a,
      historyLanding: l
    } = WM(r, XMT),
    c = aK(),
    u = ZHi(o),
    d = ZHi(a),
    h = !c && !u && !d && !l,
    [p] = zMT(YMT),
    f = qMT(Number.NEGATIVE_INFINITY);
  let g, _;
  e[0] !== n ? (g = () => {
    const T = n.current;
    if (T === null) return;
    const I = Qr(T),
      A = si(I, "resize", () => {
        f.current = I.performance.now();
      });
    return () => A.dispose();
  }, _ = [n], e[0] = n, e[1] = g, e[2] = _) : (g = e[1], _ = e[2]), GMT(g, _);
  let b;
  e[3] !== s || e[4] !== i ? (b = [i, s], e[3] = s, e[4] = i, e[5] = b) : b = e[5];
  const y = b;
  let S;
  e[6] !== h || e[7] !== s || e[8] !== n || e[9] !== i ? (S = (T, I) => {
    const [A, P] = T,
      M = n.current;
    return !h || M === null || A === i && P === s || Qr(M).performance.now() - f.current < AU_ ? void 0 : AMT(M, i && !A || s && !P, I);
  }, e[6] = h, e[7] = s, e[8] = n, e[9] = i, e[10] = S) : S = e[10];
  let k;
  e[11] !== n || e[12] !== p ? (k = (T, I) => {
    const A = n.current;
    A !== null && MMT(A, T, I, p);
  }, e[11] = n, e[12] = p, e[13] = k) : k = e[13];
  let w;
  return e[14] !== S || e[15] !== k || e[16] !== y ? (w = VMT(Kjs, {
    watch: y,
    snapshot: S,
    play: k
  }), e[14] = S, e[15] = k, e[16] = y, e[17] = w) : w = e[17], w;
}
function YMT() {
  return new Set();
}
function XMT(t) {
  return {
    editorPanelVisible: t.editorPanelVisible,
    editorPanelPendingResize: t.editorPanelPendingResize,
    editorPanelFullscreen: t.editorPanelFullscreen,
    historyLanding: t.historyLanding
  };
}
var IPc,
  AU_,
  RU_ = L({
    "chat-glide.react.js"() {
      "use strict";

      E(), qn(), Vjs(), F0(), lK(), wPc(), $MT(), IPc = WMT(void 0), AU_ = 150;
    }
  });
function QMT(t) {
  return [...t].sort((e, n) => n.lastUpdatedAt - e.lastUpdatedAt || n.createdAt - e.createdAt).map(e => ({
    planId: e.id,
    title: e.name.trim() || PU_
  }));
}
function Qjs(t, e, n) {
  const i = t.trim();
  if (!i || n <= 0) return [];
  const r = qB(i),
    s = Object.create(null),
    o = [];
  for (const a of e) {
    const {
      score: l
    } = mV({
      label: a.title
    }, r, !0, F8, s);
    l && o.push({
      plan: a,
      score: l
    });
  }
  return o.sort((a, l) => l.score - a.score), o.slice(0, n).map(a => a.plan);
}
var PU_,
  Zjs = L({
    "new-tab-plan-search.js"() {
      "use strict";

      E(), jYe(), vJ(), PU_ = "Untitled Plan";
    }
  });
function MU_(t, e, n) {
  return Qjs(t, e.map(i => ({
    planId: i.agentId,
    title: i.label
  })), n).map(i => ({
    agentId: i.planId,
    label: i.title
  }));
}
function ZMT(t) {
  switch (t.kind) {
    case "static":
      return t.app.label;
    case "openPlans":
      return "Plans";
    case "openSideChats":
      return "Side Chats";
    case "pullRequest":
      return t.match.label;
    case "navigateUrl":
      return t.match.label;
    case "plan":
      return t.plan.title;
    case "sideChat":
      return t.sideChat.label;
    case "browser":
      return t.suggestion.type === "search" ? `Search Google for ${t.suggestion.title}` : t.suggestion.title || t.suggestion.url;
    case "file":
      return t.file.label;
    case "searchingFiles":
      return "Searching files";
    default:
      return t;
  }
}
function JMT(t) {
  switch (t.kind) {
    case "static":
      return `static:${t.app.id}`;
    case "openPlans":
      return "open-plans";
    case "openSideChats":
      return "open-side-chats";
    case "pullRequest":
      return `pull-request:${t.match.url}`;
    case "navigateUrl":
      return `navigate-url:${t.match.url}`;
    case "plan":
      return `plan:${t.plan.planId}`;
    case "sideChat":
      return `side-chat:${t.sideChat.agentId}`;
    case "browser":
      return `browser:${t.suggestion.type}:${t.suggestion.url}`;
    case "file":
      return `file:${t.file.uriString}`;
    case "searchingFiles":
      return "searching-files";
    default:
      return t;
  }
}
function Cin(t, e, n) {
  n.length !== 0 && t.push({
    id: e,
    items: n,
    title: PPc[e]
  });
}
function DU_(t) {
  const e = t.staticApps.find(r => r.id === "sideChat"),
    i = [...t.staticApps.filter(r => !t.defaultListHiddenAppIds?.includes(r.id) && (t.sideChats.length === 0 || r.id !== "sideChat")).map(r => ({
      kind: "static",
      app: r
    })), ...(t.plans.length > 0 ? [{
      kind: "openPlans",
      plans: t.plans
    }] : []), ...(t.sideChats.length > 0 ? [{
      kind: "openSideChats",
      sideChats: t.sideChats,
      newSideChatAction: e
    }] : [])];
  return i.length > 0 ? [{
    id: "defaults",
    items: i,
    title: PPc.defaults
  }] : [];
}
function eDT(t) {
  const e = (t.navigateUrl ? 1 : 0) + (t.pullRequestMatch ? 1 : 0) + t.staticMatches.length + t.planMatches.length + t.sideChatMatches.length,
    n = Math.min(e$s, Math.max(0, RPc - e)),
    i = t.browserSuggestions.slice(0, n),
    r = Math.min(t$s, Math.max(0, RPc - e - i.length)),
    s = t.fileItems.slice(0, r),
    o = [];
  t.pullRequestMatch && Cin(o, "pull-request", [{
    kind: "pullRequest",
    match: t.pullRequestMatch
  }]), t.navigateUrl && Cin(o, "url", [{
    kind: "navigateUrl",
    match: t.navigateUrl
  }]), Cin(o, "apps", t.staticMatches.map(l => ({
    kind: "static",
    app: l
  }))), Cin(o, "plans", t.planMatches.map(l => ({
    kind: "plan",
    plan: l
  }))), Cin(o, "sideChats", t.sideChatMatches.map(l => ({
    kind: "sideChat",
    sideChat: l
  }))), Cin(o, "browser", i.map(l => ({
    kind: "browser",
    suggestion: l
  })));
  const a = [...(t.isSearching && s.length === 0 ? [OU_] : []), ...s.map(l => ({
    kind: "file",
    file: l
  }))];
  return Cin(o, "files", a), o;
}
var NU_,
  Jjs,
  xPc,
  LU_,
  APc,
  RPc,
  e$s,
  t$s,
  OU_,
  PPc,
  JHi = L({
    "new-tab-menu-model.js"() {
      "use strict";

      E(), Zjs(), NU_ = 280, Jjs = 420, xPc = 320, LU_ = 10, APc = 10, RPc = 12, e$s = 5, t$s = 8, OU_ = {
        kind: "searchingFiles"
      }, PPc = {
        defaults: void 0,
        "pull-request": void 0,
        url: void 0,
        apps: "Apps",
        plans: "Plans",
        sideChats: "Side Chats",
        browser: "Browser",
        files: "Files"
      };
    }
  });
function tDT(t) {
  return BU_.has(t);
}
function nDT(t) {
  return t.map(e => `${e.id}${p7n}${e.kind}${p7n}${e.label}`).join(eWi);
}
function iDT(t) {
  if (t.length === 0) return [];
  const e = [];
  for (const n of t.split(eWi)) {
    const [i, r, s = ""] = n.split(p7n);
    i === void 0 || r === void 0 || !tDT(r) || e.push({
      id: i,
      kind: r,
      label: s
    });
  }
  return e;
}
function rDT(t) {
  return t.map(e => `${e.id}${p7n}${e.title}`).join(eWi);
}
function sDT(t) {
  if (t.length === 0) return [];
  const e = [];
  for (const n of t.split(eWi)) {
    const [i, r = ""] = n.split(p7n);
    if (i === void 0) continue;
    const s = Number(i);
    Number.isInteger(s) && e.push({
      id: s,
      title: r
    });
  }
  return e;
}
function oDT(t) {
  return t ? XU_ : LPc;
}
function aDT(t) {
  return t < QU_;
}
function lDT(t) {
  if (t.kind === Ot.SideChat) return !0;
  if (t.kind === Ot.Diff || t.kind === Ot.AgentChanges || t.kind === Ot.Pr || t.kind === Ot.AgentChat || t.kind === Ot.EnvironmentSetup || t.kind === Ot.Gallery || t.kind === Ot.ColorReference || t.kind === Ot.Output || t.kind === Ot.Vnc) return !1;
  if (t.kind === Ot.File) {
    const e = t.props.filePath;
    return typeof e == "string" && e.length > 0;
  }
  return t.kind === Ot.Browser ? !p1s(t) : !0;
}
function MPc(t) {
  switch (t) {
    case Ot.Terminal:
      return U2t;
    case Ot.Browser:
      return "globe";
    case Ot.File:
    case Ot.AgentFiles:
      return "file";
    case Ot.Gallery:
      return "compass";
    case Ot.ColorReference:
      return "color-mode";
    case Ot.Plan:
      return "list-todo";
    case Ot.EnvironmentSetup:
      return "settings-gear";
    case Ot.SideChat:
      return "chat-bubble";
    case Ot.Vnc:
    case Ot.AgentVnc:
      return "device-desktop";
    case Ot.Diff:
    case Ot.AgentChanges:
      return "plus-minus";
    case Ot.Output:
      return "file-list";
    case Ot.Pr:
      return "git-pull-request";
    case Ot.Canvas:
      return "brush";
    case Ot.Context:
      return pee.icon;
    case Ot.AgentContext:
      return "book";
    case Ot.Machine:
      return "chart-line";
    case Ot.VoiceCallTranscript:
      return "waveform";
    default:
      return "file";
  }
}
function cDT(t) {
  switch (t) {
    case Ot.Terminal:
      return "Terminal";
    case Ot.Browser:
      return "Browser";
    case Ot.File:
      return "File";
    case Ot.AgentFiles:
      return "Files";
    case Ot.Gallery:
      return "Gallery";
    case Ot.ColorReference:
      return "Colors";
    case Ot.Plan:
      return "Plan";
    case Ot.EnvironmentSetup:
      return "Environment";
    case Ot.SideChat:
      return "Side Chat";
    case Ot.Vnc:
    case Ot.AgentVnc:
      return "Desktop";
    case Ot.Diff:
    case Ot.AgentChanges:
      return "Changes";
    case Ot.Output:
      return "Output";
    case Ot.Pr:
      return "Pull Request";
    case Ot.Canvas:
      return "Canvas";
    case Ot.Context:
      return pee.label;
    case Ot.AgentContext:
      return "Context";
    case Ot.Machine:
      return "Machine Metrics";
    case Ot.VoiceCallTranscript:
      return "Voice call";
    default:
      return "Tab";
  }
}
function uDT(t) {
  return t <= 0 ? "Terminal" : t === 1 ? "1 Terminal" : `${t} Terminals`;
}
function FU_(t) {
  const e = t.label.trim() || "Pull Request",
    n = t.prTitle?.trim();
  return n ? `${e}: ${n}` : e;
}
function dDT(t) {
  const e = t.machine?.pressure === !0,
    n = d => ({
      id: d.id,
      kind: "tab",
      icon: MPc(d.kind),
      label: d.label.trim() || cDT(d.kind),
      ...(e && d.kind === Ot.Machine ? {
        pressureDot: !0
      } : {}),
      action: {
        type: "activateTab",
        tabId: d.id,
        tabKind: d.kind
      }
    }),
    i = (t.sideChats ?? []).map(d => {
      const h = d.label.trim() || "Side Chat";
      return {
        id: d.tabId,
        icon: MPc(Ot.SideChat),
        label: h,
        action: {
          type: "openSideChat",
          agentId: d.agentId,
          label: h
        }
      };
    }),
    r = i.slice(0, NPc).map(d => ({
      ...d,
      kind: "tab"
    })),
    s = d => d.length > APc ? {
      submenuSearch: {
        label: "Search side chats",
        placeholder: `Search ${d.length} side chats\u2026`,
        emptyLabel: "No matching side chats"
      }
    } : {},
    o = i.slice(NPc);
  o.length > 0 && r.push({
    id: HU_,
    kind: "side-chat-overflow",
    icon: "dots-3-horizontal",
    label: `${o.length} more`,
    submenu: o,
    ...s(o)
  });
  const a = i.length > 0 ? {
      id: WU_,
      kind: "side-chats",
      icon: MPc(Ot.SideChat),
      label: "Side chats",
      submenu: i,
      ...s(i)
    } : void 0,
    l = t.openTabs.filter(d => d.kind !== Ot.SideChat).map(n),
    c = [];
  if (t.environmentSetup && c.push({
    id: qU_,
    kind: "environment",
    icon: "settings-gear",
    label: "Environment",
    action: {
      type: "openEnvironmentSetup"
    }
  }), t.changes && c.push({
    id: UU_,
    kind: "changes",
    icon: "plus-minus",
    label: "Changes",
    badge: t.changes.countsKnown === !1 ? void 0 : {
      additions: t.changes.additions,
      deletions: t.changes.deletions
    },
    action: {
      type: "openChanges"
    }
  }), t.prs.length > $U_) c.push({
    id: jU_,
    kind: "pr-group",
    icon: "git-pull-request",
    label: "Pull Requests",
    submenu: t.prs.map(d => ({
      id: `${DPc}${d.prUrl}`,
      label: FU_(d),
      icon: d.statusIcon,
      iconTint: B4i(d.statusIcon),
      action: {
        type: "showPr",
        prUrl: d.prUrl
      }
    }))
  });else for (const d of t.prs) c.push({
    id: `${DPc}${d.prUrl}`,
    kind: "pr",
    icon: d.statusIcon,
    iconTint: B4i(d.statusIcon),
    label: FU_(d),
    action: {
      type: "showPr",
      prUrl: d.prUrl
    }
  });
  t.desktop && c.push({
    id: GU_,
    kind: "desktop",
    icon: "device-desktop",
    label: "Desktop",
    action: {
      type: "openDesktop"
    }
  }), e && c.push({
    id: zU_,
    kind: "machine",
    icon: "chart-line",
    label: "Machine Metrics",
    pressureDot: !0,
    ...(t.openTabs.some(d => d.kind === Ot.Machine) ? {
      iconStripOnly: !0
    } : {}),
    action: {
      type: "openMachine"
    }
  }), c.push({
    id: VU_,
    kind: "web",
    icon: "globe",
    label: "Browser",
    action: {
      type: "openWeb"
    }
  });
  const u = t.terminals.length;
  return c.push({
    id: KU_,
    kind: "terminals",
    icon: U2t,
    label: uDT(u),
    submenu: u > 0 ? t.terminals.map(d => ({
      id: String(d.id),
      label: d.title.trim() || "Terminal",
      icon: U2t,
      action: {
        type: "openTerminal",
        terminalId: d.id
      }
    })) : void 0,
    action: {
      type: "openTerminalApp"
    }
  }), c.push({
    id: YU_,
    kind: "files",
    icon: "file",
    label: "Files",
    action: {
      type: "openFiles"
    }
  }), {
    sectionHeaderLabel: `On ${t.workspaceName.trim() || "workspace"}`,
    sideChatRows: r,
    sideChatStripRow: a,
    openTabRows: l,
    appRows: c
  };
}
var p7n,
  eWi,
  BU_,
  UU_,
  DPc,
  jU_,
  $U_,
  HU_,
  WU_,
  NPc,
  GU_,
  qU_,
  zU_,
  VU_,
  KU_,
  YU_,
  XU_,
  LPc,
  QU_,
  ZU_ = L({
    "collapsed-apps-rail-rows.js"() {
      "use strict";

      E(), xBe(), xen(), rx(), l_(), tK(), JHi(), LBi(), p7n = "\0", eWi = "", BU_ = new Set(Object.values(Ot)), UU_ = "collapsed-apps-rail-changes", DPc = "collapsed-apps-rail-pr:", jU_ = "collapsed-apps-rail-pr-group", $U_ = 5, HU_ = "collapsed-apps-rail-side-chat-overflow", WU_ = "collapsed-apps-rail-side-chats-strip", NPc = 5, GU_ = "collapsed-apps-rail-desktop", qU_ = "collapsed-apps-rail-environment", zU_ = "collapsed-apps-rail-machine", VU_ = "collapsed-apps-rail-web", KU_ = "collapsed-apps-rail-terminals", YU_ = "collapsed-apps-rail-files", XU_ = {
        mode: "compact",
        hostWidthPx: AWl
      }, LPc = {
        mode: "labeled",
        hostWidthPx: riv
      }, QU_ = 880;
    }
  });
import { c as JU_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as hDT, useContext as pDT, useLayoutEffect as ej_, useRef as mDT, useState as OPc } from "./react-runtime/react/esm-index-production.js";
import { jsx as FPc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fDT(t, e) {
  const n = JU_(11),
    i = pDT(IPc);
  let r;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    rowWidth: null,
    widthUnderThreshold: !1
  }, n[0] = r) : r = n[0];
  const [s, o] = OPc(r);
  let a;
  n[1] === Symbol.for("react.memo_cache_sentinel") ? (a = p => {
    const f = Math.round(p),
      g = aDT(f);
    o(_ => _.rowWidth === f && _.widthUnderThreshold === g ? _ : {
      rowWidth: f,
      widthUnderThreshold: g
    });
  }, n[1] = a) : a = n[1];
  const l = a;
  let c, u;
  n[2] !== t || n[3] !== e ? (c = () => {
    if (!e) return;
    const p = t.current;
    if (!p) return;
    yDe(p) && l(p.getBoundingClientRect().width);
    const f = new ResizeObserver(g => {
      const _ = g[0];
      !_ || !yDe(p) || l(_.borderBoxSize?.[0]?.inlineSize ?? _.contentRect.width);
    });
    return f.observe(p), () => f.disconnect();
  }, u = [t, l, e], n[2] = t, n[3] = e, n[4] = c, n[5] = u) : (c = n[4], u = n[5]), ej_(c, u);
  let d, h;
  return n[6] !== i || n[7] !== t || n[8] !== e ? (d = () => {
    const p = t.current;
    i === void 0 || !e || !p || !yDe(p) || l(p.getBoundingClientRect().width);
  }, h = [t, l, e, i], n[6] = i, n[7] = t, n[8] = e, n[9] = d, n[10] = h) : (d = n[9], h = n[10]), ej_(d, h), s.widthUnderThreshold;
}
function BPc(t) {
  const e = JU_(21),
    {
      agentId: n,
      children: i,
      measureSidecarLayout: r,
      minimized: s,
      onMinimizedChange: o
    } = t,
    a = mDT(null),
    [l, c] = OPc(!1),
    [u, d] = OPc(n);
  u !== n && (d(n), c(!1));
  const h = fDT(a, r);
  !h && l && c(!1);
  const p = h || s,
    f = s && !h;
  let g;
  e[0] !== p ? (g = oDT(p), e[0] = p, e[1] = g) : g = e[1];
  const _ = g;
  let b;
  e[2] !== f || e[3] !== l || e[4] !== p || e[5] !== s || e[6] !== o || e[7] !== _ ? (b = {
    canExpand: f,
    compactHidden: l,
    iconOnly: p,
    minimized: s,
    onMinimizedChange: o,
    setCompactHidden: c,
    sidecarLayout: _
  }, e[2] = f, e[3] = l, e[4] = p, e[5] = s, e[6] = o, e[7] = _, e[8] = b) : b = e[8];
  const y = b,
    S = `${_.hostWidthPx}px`;
  let k;
  e[9] !== S ? (k = {
    "--collapsed-apps-rail-host-width": S
  }, e[9] = S, e[10] = k) : k = e[10];
  const w = k;
  let T;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (T = pi("collapsed-apps-rail-layout", "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j"), e[11] = T) : T = e[11];
  let I;
  e[12] !== i ? (I = FPc("div", {
    className: "glass-1n2onr6 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-dt5ytf glass-euugli glass-2lwn1j",
    children: i
  }), e[12] = i, e[13] = I) : I = e[13];
  let A;
  e[14] !== w || e[15] !== _.mode || e[16] !== I ? (A = FPc("div", {
    className: T,
    "data-sidecar-mode": _.mode,
    ref: a,
    style: w,
    children: I
  }), e[14] = w, e[15] = _.mode, e[16] = I, e[17] = A) : A = e[17];
  let P;
  return e[18] !== y || e[19] !== A ? (P = FPc(n$s.Provider, {
    value: y,
    children: A
  }), e[18] = y, e[19] = A, e[20] = P) : P = e[20], P;
}