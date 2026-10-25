var wKl,
  CKl,
  cPs,
  TKl = W({
    "FullscreenVideoViewer.js"() {
      "use strict";

      I(), Ac(), sKl(), a6f(), SKl(), pKl(), wKl = 120, CKl = {
        container: {
          k1xSpc: "ui-1lliihq",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kkrTdU: "ui-1ypdohk",
          kLWn49: "ui-14ju556",
          $$css: !0
        }
      }, cPs = d6f(function ({
        isOpen: t,
        onClose: n,
        videoUrl: i,
        thumbnailUrl: r,
        title: s,
        initialTime: o = 0,
        initialPlaybackSpeed: a = 1,
        chapters: c,
        trimStartSeconds: l,
        trimEndSeconds: u,
        portalElement: h,
        loop: p = !0,
        cardRect: g,
        videoAspectRatio: f,
        topBarActions: v,
        onContextMenu: b,
        forceChromeVisible: y = !1,
        suppressEscapeClose: w = !1
      }) {
        const E = h ?? document.body,
          x = E.ownerDocument,
          A = x.defaultView ?? window,
          M = SOi(null),
          [D, L] = MQe(0),
          O = l !== void 0 && Number.isFinite(l) && l > 0 ? l : 0,
          F = u !== void 0 && Number.isFinite(u) && u >= 0 && D > 0 && Number.isFinite(D),
          H = F ? D - u : D > 0 ? D : void 0,
          B = D > 0 && H !== void 0 && O < H,
          G = B ? O : 0,
          j = B && F ? H : void 0,
          [q, z] = MQe(!1),
          [Y, Z] = MQe(!1),
          [X, K] = MQe(l6f),
          [Q, te] = MQe(a),
          [ee, ne] = MQe(!1),
          [oe, ce] = MQe("idle"),
          [le, ue] = MQe(0),
          de = SOi(null),
          pe = SOi(0),
          fe = SOi(void 0),
          me = yG(Wt => {
            pe.current = Wt, ue(Wt);
          }, []),
          Ce = yG(Wt => {
            (!(de.current?.(Wt) ?? !1) || Math.abs(Wt - pe.current) >= 1) && me(Wt);
          }, [me]);
        C8t(() => {
          if (t) {
            ce("expanding");
            let Wt, Ht;
            Wt = A.requestAnimationFrame(() => {
              Ht = A.requestAnimationFrame(() => {
                ne(!0);
              });
            });
            const Pt = A.setTimeout(() => {
              ce("expanded");
            }, uPe);
            return () => {
              A.clearTimeout(Pt), Wt !== void 0 && A.cancelAnimationFrame(Wt), Ht !== void 0 && A.cancelAnimationFrame(Ht);
            };
          } else ne(!1), ce("idle");
        }, [t, A]);
        const ye = g ? uPe : wKl,
          ke = yG(() => {
            ce("collapsing"), ne(!1), fe.current !== void 0 && A.clearTimeout(fe.current), fe.current = A.setTimeout(() => {
              fe.current = void 0, ce("idle"), n();
            }, ye);
          }, [n, A, ye]);
        C8t(() => () => {
          fe.current !== void 0 && A.clearTimeout(fe.current);
        }, [A]);
        const Re = yG(() => {
            if (M.current) {
              const Wt = M.current.duration;
              L(Wt), M.current.playbackRate = Q;
              const Ht = l !== void 0 && Number.isFinite(l) && l > 0 ? l : 0,
                Pt = u !== void 0 && Number.isFinite(u) && u >= 0 && Number.isFinite(Wt) && Wt > 0 ? Wt - u : void 0,
                Kt = Pt ?? Wt,
                gt = Number.isFinite(Wt) && Wt > 0 && Ht < Kt,
                st = gt ? Ht : 0,
                tt = gt && Pt !== void 0 ? Pt : void 0,
                St = Math.min(Math.max(o, st), tt ?? Number.POSITIVE_INFINITY);
              St > 0 && (M.current.currentTime = St), me(St);
              const kt = M.current;
              kt.play().catch(bt => {
                if (typeof bt == "object" && bt !== null && "name" in bt && bt.name === "NotAllowedError" && !kt.muted) {
                  kt.muted = !0, K(!0), kt.play().catch(() => Z(!kt.paused));
                  return;
                }
                Z(!kt.paused);
              });
            }
          }, [o, l, u, Q, me]),
          Ne = yG(Wt => {
            if (!Wt.paused && Wt.currentTime < G) return Wt.currentTime = G, G;
            if (j !== void 0 && Wt.currentTime >= j) {
              if (!Wt.paused) {
                if (p) return Wt.currentTime = G, G;
                Wt.pause(), Wt.currentTime = j;
              }
              return j;
            }
            return Wt.currentTime;
          }, [G, j, p]),
          Ke = yG(() => {
            M.current && Ce(Ne(M.current));
          }, [Ne, Ce]);
        C8t(() => {
          if (!Y) return;
          let Wt;
          const Ht = () => {
            const Pt = M.current;
            Pt && Ce(Ne(Pt)), Wt = A.requestAnimationFrame(Ht);
          };
          return Wt = A.requestAnimationFrame(Ht), () => {
            Wt !== void 0 && A.cancelAnimationFrame(Wt);
          };
        }, [Y, A, Ne, Ce]);
        const qe = yG(() => {
            M.current && me(M.current.currentTime), Z(!0);
          }, [me]),
          je = yG(() => {
            M.current && me(M.current.currentTime), Z(!1);
          }, [me]),
          it = yG(() => {
            if (!M.current) return;
            const Wt = M.current;
            Wt.paused ? ((Wt.ended || Wt.currentTime < G || j !== void 0 && Wt.currentTime >= j) && (Wt.currentTime = G), Wt.play()) : Wt.pause();
          }, [G, j]),
          Ge = yG(Wt => {
            if (M.current) {
              const Ht = Math.min(Math.max(Wt, G), j ?? Number.POSITIVE_INFINITY);
              M.current.currentTime = Ht, me(Ht);
            }
          }, [G, j, me]),
          Xe = yG(() => {
            u6f(!X), K(!X);
          }, [X]),
          Be = yG(Wt => {
            te(Wt), M.current && (M.current.playbackRate = Wt);
          }, []);
        C8t(() => {
          M.current && (M.current.playbackRate = Q);
        }, [Q]), C8t(() => {
          if (!t && oe === "idle") return;
          const Wt = Ht => {
            if (Ht.key === "Escape") {
              if (w) return;
              Ht.preventDefault(), ke();
            }
          };
          return A.addEventListener("keydown", Wt), () => A.removeEventListener("keydown", Wt);
        }, [t, oe, ke, A, w]), C8t(() => (t || oe !== "idle" ? x.body.style.overflow = "hidden" : x.body.style.overflow = "", () => {
          x.body.style.overflow = "";
        }), [t, oe, x]);
        const dt = yG(Wt => {
            Wt.target === Wt.currentTarget && ke();
          }, [ke]),
          et = yG(Wt => {
            (Wt.key === "Enter" || Wt.key === " ") && (Wt.preventDefault(), Wt.target === Wt.currentTarget && ke());
          }, [ke]),
          Qe = yG(Wt => {
            (Wt.key === "Enter" || Wt.key === " ") && (Wt.preventDefault(), it());
          }, [it]),
          lt = aPs(() => {
            if (g && !ee) return {
              position: "fixed",
              top: g.top,
              left: g.left,
              width: g.width,
              height: g.height,
              borderRadius: "8px",
              transition: `all ${uPe}ms ${cyt}`,
              zIndex: 9999,
              overflow: "hidden"
            };
            const Wt = 40,
              Ht = A.innerWidth - Wt * 2,
              Pt = A.innerHeight - Wt * 2,
              Kt = f ?? 16 / 9;
            let gt = Ht,
              st = Ht / Kt;
            st > Pt && (st = Pt, gt = Pt * Kt);
            const tt = (A.innerWidth - gt) / 2;
            return {
              position: "fixed",
              top: (A.innerHeight - st) / 2,
              left: tt,
              width: gt,
              height: st,
              borderRadius: "12px",
              opacity: g || ee ? 1 : 0,
              transition: `all ${uPe}ms ${cyt}, opacity ${ye}ms ${cyt}`,
              zIndex: 9999,
              overflow: "hidden",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
            };
          }, [g, ee, f, A, ye]),
          xe = oe === "expanded" && (q || g == null || y),
          rt = yG(() => z(!0), []),
          Ue = yG(() => z(!1), []),
          mt = yG(Wt => {
            Wt.stopPropagation(), it();
          }, [it]),
          at = aPs(() => ({
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100%",
            margin: 0,
            padding: 0,
            border: 0,
            cursor: "pointer",
            zIndex: 9998,
            opacity: ee ? 1 : 0,
            transition: `opacity ${oe === "collapsing" ? ye : uPe}ms ${cyt}`
          }), [ee, oe, ye]),
          Je = aPs(() => ({
            opacity: ee ? 1 : 0,
            transform: ee ? "scale(1)" : "scale(0.8)",
            transition: `opacity ${uPe * .6}ms ${cyt} ${ee ? uPe * .4 : 0}ms, transform ${uPe * .6}ms ${cyt} ${ee ? uPe * .4 : 0}ms`
          }), [ee]),
          ht = Pn(CKl.container, rKl),
          Ot = Pn(XDs),
          Tt = {
            className: "ui-10l6tqk ui-10a8y8t"
          };
        return !t && oe === "idle" ? null : h6f(kKl("div", {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": s ?? "Fullscreen video",
          children: [yOi("button", {
            type: "button",
            className: Ot.className,
            style: at,
            onClick: dt,
            onKeyDown: et,
            "aria-label": "Close fullscreen video"
          }), kKl("button", {
            type: "button",
            className: ht.className,
            style: {
              ...ht.style,
              ...lt
            },
            onMouseEnter: rt,
            onMouseLeave: Ue,
            onClick: mt,
            onContextMenu: b,
            onKeyDown: Qe,
            "aria-label": s ?? "Video player",
            children: [yOi("video", {
              ref: M,
              src: i,
              className: "ui-1lliihq ui-h8yej3 ui-5yr21d",
              loop: p,
              muted: X,
              playsInline: !0,
              onLoadedMetadata: Re,
              onTimeUpdate: Ke,
              onPlay: qe,
              onPause: je,
              poster: r
            }), yOi("div", {
              className: Tt.className,
              style: {
                ...Tt.style,
                ...Je
              },
              children: yOi(_Kl, {
                isPlaying: Y,
                duration: D,
                currentTime: le,
                playbackSpeed: Q,
                onPlayPause: it,
                onSeek: Ge,
                onSpeedChange: Be,
                isMuted: X,
                onToggleMute: Xe,
                onClose: ke,
                isVisible: xe,
                title: s,
                topBarActions: v,
                chapters: c,
                trimStartSeconds: G > 0 ? G : void 0,
                trimEndSeconds: j,
                ownerWindow: A,
                frameWriterRef: de
              })
            })]
          })]
        }), E);
      });
    }
  });
import { jsx as p1e, jsxs as qIn, Fragment as p6f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as EKl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as IKl, useState as kOi, Children as m6f, isValidElement as g6f } from "./react-runtime/react/esm-index-production.js";
function f6f(e) {
  const t = EKl(39);
  let n, i, r, s, o;
  if (t[0] !== e) {
    const {
      node: L,
      src: O,
      alt: F,
      className: H,
      onError: B,
      style: G,
      ...j
    } = e;
    s = O, n = F, i = H, o = G, r = j, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o;
  } else n = t[1], i = t[2], r = t[3], s = t[4], o = t[5];
  const a = IKl(null),
    [c, l] = kOi(null);
  if (typeof s != "string" || s.length === 0) return null;
  let u;
  t[6] !== n ? (u = n?.trim() || "Image preview", t[6] = n, t[7] = u) : u = t[7];
  const h = u;
  if (c === s) {
    let L;
    t[8] === Symbol.for("react.memo_cache_sentinel") ? (L = p1e(ki, {
      name: "image-square",
      size: "base",
      color: "tertiary",
      "aria-hidden": !0
    }), t[8] = L) : L = t[8];
    let O;
    t[9] !== h ? (O = p1e("span", {
      children: h
    }), t[9] = h, t[10] = O) : O = t[10];
    let F;
    return t[11] !== h || t[12] !== O ? (F = qIn("span", {
      role: "img",
      "aria-label": h,
      "data-no-drag": !0,
      className: "ui-3nfvp2 ui-193iq5w ui-6s0dn4 ui-pkkfsy ui-tlvy1s ui-q2qa84 ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l ui-1043rbw ui-4b2ntj ui-59yu97",
      children: [L, O]
    }), t[11] = h, t[12] = O, t[13] = F) : F = t[13], F;
  }
  let p;
  t[14] !== i || t[15] !== o ? (p = HIn({
    className: i,
    style: o,
    stylexStyles: xKl.image
  }), t[14] = i, t[15] = o, t[16] = p) : p = t[16];
  const g = p,
    f = `Open ${h}`,
    v = n ?? "";
  let b;
  t[17] !== s ? (b = () => l(s), t[17] = s, t[18] = b) : b = t[18];
  let y;
  t[19] !== g.className || t[20] !== g.style || t[21] !== r || t[22] !== s || t[23] !== v || t[24] !== b ? (y = p1e("img", {
    ...r,
    ref: a,
    src: s,
    alt: v,
    draggable: !1,
    onError: b,
    className: g.className,
    style: g.style
  }), t[19] = g.className, t[20] = g.style, t[21] = r, t[22] = s, t[23] = v, t[24] = b, t[25] = y) : y = t[25];
  let w;
  t[26] !== f || t[27] !== y ? (w = p1e(AX.Trigger, {
    "aria-label": f,
    "data-no-drag": !0,
    sourceRef: a,
    children: y
  }), t[26] = f, t[27] = y, t[28] = w) : w = t[28];
  let E;
  t[29] === Symbol.for("react.memo_cache_sentinel") ? (E = p1e(AX.Backdrop, {}), t[29] = E) : E = t[29];
  const x = n ?? "";
  let A;
  t[30] !== s || t[31] !== x ? (A = p1e("img", {
    src: s,
    alt: x,
    draggable: !1,
    className: "ui-14atkfc ui-t7dq6l ui-193iq5w ui-mz0i5r ui-19kjcj4"
  }), t[30] = s, t[31] = x, t[32] = A) : A = t[32];
  let M;
  t[33] !== h || t[34] !== A ? (M = qIn(AX.Portal, {
    children: [E, p1e(AX.Popup, {
      "aria-label": h,
      children: A
    })]
  }), t[33] = h, t[34] = A, t[35] = M) : M = t[35];
  let D;
  return t[36] !== M || t[37] !== w ? (D = qIn(AX.Root, {
    motion: "smooth",
    dismissible: !0,
    children: [w, M]
  }), t[36] = M, t[37] = w, t[38] = D) : D = t[38], D;
}
function v6f({
  children: e,
  src: t
}) {
  if (typeof t == "string" && t.length > 0) return t;
  for (const n of m6f.toArray(e)) if (g6f(n) && typeof n.props.src == "string" && n.props.src.length > 0) return n.props.src;
  return null;
}
function _6f(e) {
  const t = EKl(23),
    {
      node: n,
      ...i
    } = e,
    r = U6(),
    s = IKl(null),
    [o, a] = kOi(!1),
    [c, l] = kOi(null),
    [u, h] = kOi(null),
    p = v6f(i);
  if (p === null) return null;
  let g;
  t[0] !== l || t[1] !== a || t[2] !== h ? (g = () => {
    const A = s.current,
      M = A?.getBoundingClientRect();
    h(A?.ownerDocument.body ?? null), l(M && M.width > 0 && M.height > 0 ? {
      top: M.top,
      left: M.left,
      width: M.width,
      height: M.height
    } : null), a(!0);
  }, t[0] = l, t[1] = a, t[2] = h, t[3] = g) : g = t[3];
  const f = g,
    v = i.preload ?? "metadata";
  let b;
  t[4] !== v || t[5] !== i.poster || t[6] !== p ? (b = p1e("video", {
    ref: s,
    "aria-hidden": !0,
    draggable: !1,
    muted: !0,
    playsInline: !0,
    poster: i.poster,
    preload: v,
    src: p,
    className: "ui-1lliihq ui-h8yej3 ui-t7dq6l ui-2z3yb8 ui-19kjcj4"
  }), t[4] = v, t[5] = i.poster, t[6] = p, t[7] = b) : b = t[7];
  let y;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (y = p1e("span", {
    "aria-hidden": !0,
    className: "ui-10l6tqk ui-wa60dl ui-1nrll8i ui-78zum5 ui-mjrt60 ui-t8t6p ui-6s0dn4 ui-l56j7k ui-1i4c3av ui-f1vpex ui-e8b6fs ui-11lhmoz ui-47corl",
    children: p1e(ki, {
      name: "play",
      size: "base",
      variant: "filled"
    })
  }), t[8] = y) : y = t[8];
  let w;
  t[9] !== f || t[10] !== b ? (w = qIn("button", {
    type: "button",
    "aria-label": "Open video preview",
    "data-no-drag": !0,
    onClick: f,
    className: "ui-1n2onr6 ui-1lliihq ui-h8yej3 ui-193iq5w ui-6ikm8r ui-10wlt62 ui-jyslct ui-tlvy1s ui-1yf7rl7 ui-q2qa84 ui-j3b58b ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1043rbw ui-42x0ya ui-1huxd7x",
    children: [b, y]
  }), t[9] = f, t[10] = b, t[11] = w) : w = t[11];
  let E;
  t[12] !== c || t[13] !== o || t[14] !== u || t[15] !== r || t[16] !== a || t[17] !== i.poster || t[18] !== p ? (E = o ? p1e(cPs, {
    cardRect: c,
    isOpen: !0,
    loop: !1,
    onClose: () => a(!1),
    portalElement: r ?? u,
    thumbnailUrl: i.poster,
    title: "Video preview",
    videoUrl: p
  }) : null, t[12] = c, t[13] = o, t[14] = u, t[15] = r, t[16] = a, t[17] = i.poster, t[18] = p, t[19] = E) : E = t[19];
  let x;
  return t[20] !== w || t[21] !== E ? (x = qIn(p6f, {
    children: [w, E]
  }), t[20] = w, t[21] = E, t[22] = x) : x = t[22], x;
}
function b6f() {
  return null;
}
var xKl,
  AKl,
  y6f = W({
    "KanbanCardMedia.js"() {
      "use strict";

      I(), ip(), xX(), iPs(), $6(), TKl(), xKl = {
        image: {
          k1xSpc: "ui-1lliihq",
          $$css: !0
        }
      }, AKl = {
        img: f6f,
        source: b6f,
        video: _6f
      };
    }
  });
import * as RKl from "./react-runtime/react/esm-index-production.js";
function zIn(e = !0) {
  const t = RKl.useContext(wOi);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>." : G_(25));
  return t;
}
var wOi,
  T8t = W({
    "ContextMenuRootContext.js"() {
      I(), Ey(), wOi = RKl.createContext(void 0), process.env.NODE_ENV !== "production" && (wOi.displayName = "ContextMenuRootContext");
    }
  });
import * as MKl from "./react-runtime/react/esm-index-production.js";
function E8t(e) {
  const t = MKl.useContext(COi);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: MenuPositionerContext is missing. MenuPositioner parts must be placed within <Menu.Positioner>." : G_(33));
  return t;
}
var COi,
  uyt = W({
    "MenuPositionerContext.js"() {
      I(), Ey(), COi = MKl.createContext(void 0), process.env.NODE_ENV !== "production" && (COi.displayName = "MenuPositionerContext");
    }
  });
import * as DKl from "./react-runtime/react/esm-index-production.js";
function _de(e) {
  const t = DKl.useContext(KIn);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: MenuRootContext is missing. Menu parts must be placed within <Menu.Root>." : G_(36));
  return t;
}
var KIn,
  Vse = W({
    "MenuRootContext.js"() {
      I(), Ey(), KIn = DKl.createContext(void 0), process.env.NODE_ENV !== "production" && (KIn.displayName = "MenuRootContext");
    }
  });
import * as S6f from "./react-runtime/react/esm-index-production.js";
var lPs,
  k6f = W({
    "MenuBackdrop.js"() {
      I(), Vse(), mp(), F6(), T8t(), i_(), lPs = S6f.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          {
            store: a
          } = _de(),
          c = a.useState("open"),
          l = a.useState("mounted"),
          u = a.useState("transitionStatus"),
          h = a.useState("lastOpenChangeReason"),
          p = zIn(),
          g = {
            open: c,
            transitionStatus: u
          };
        return pp("div", t, {
          ref: p?.backdropRef ? [n, p.backdropRef] : n,
          state: g,
          stateAttributesMapping: w_t,
          props: [{
            role: "presentation",
            hidden: !l,
            style: {
              pointerEvents: h === w2 ? "none" : void 0,
              userSelect: "none",
              WebkitUserSelect: "none"
            }
          }, o]
        });
      }), process.env.NODE_ENV !== "production" && (lPs.displayName = "MenuBackdrop");
    }
  });
import * as w6f from "./react-runtime/react/esm-index-production.js";
var uPs,
  C6f = W({
    "MenuCheckboxItemContext.js"() {
      I(), uPs = w6f.createContext(void 0), process.env.NODE_ENV !== "production" && (uPs.displayName = "MenuCheckboxItemContext");
    }
  });
import * as T6f from "./react-runtime/react/esm-index-production.js";
function PKl(e) {
  const {
      closeOnClick: t,
      highlighted: n,
      id: i,
      nodeId: r,
      store: s,
      typingRef: o,
      itemRef: a,
      itemMetadata: c
    } = e,
    {
      events: l
    } = s.useState("floatingTreeRoot"),
    u = s.useState("open"),
    h = zIn(!0),
    p = h !== void 0;
  return T6f.useMemo(() => ({
    id: i,
    role: "menuitem",
    tabIndex: u && n ? 0 : -1,
    onKeyDown(g) {
      g.key === " " && o?.current && g.preventDefault();
    },
    onMouseMove(g) {
      r && l.emit("itemhover", {
        nodeId: r,
        target: g.currentTarget
      });
    },
    onClick(g) {
      t && l.emit("close", {
        domEvent: g,
        reason: TDe
      });
    },
    onMouseUp(g) {
      if (h) {
        const f = h.initialCursorPointRef.current;
        if (h.initialCursorPointRef.current = null, p && f && Math.abs(g.clientX - f.x) <= 1 && Math.abs(g.clientY - f.y) <= 1 || p && !uAi && g.button === 2) return;
      }
      a.current && s.context.allowMouseUpTriggerRef.current && (!p || g.button === 2) && c.type === "regular-item" && l6t(a.current, g, {
        detail: 1
      });
    }
  }), [t, n, i, l, r, u, s, o, a, h, p, c]);
}
var LKl = W({
  "useMenuItemCommonProps.js"() {
    I(), T8t(), aIi(), X6e(), i_();
  }
});
import * as dPs from "./react-runtime/react/esm-index-production.js";
function TOi(e) {
  const {
      closeOnClick: t,
      disabled: n,
      highlighted: i,
      id: r,
      store: s,
      typingRef: o = s.context.typingRef,
      nativeButton: a,
      itemMetadata: c,
      nodeId: l
    } = e,
    u = dPs.useRef(null),
    {
      getButtonProps: h,
      buttonRef: p
    } = D$({
      disabled: n,
      focusableWhenDisabled: !0,
      native: a,
      composite: !0
    }),
    g = PKl({
      closeOnClick: t,
      highlighted: i,
      id: r,
      nodeId: l,
      store: s,
      typingRef: o,
      itemRef: u,
      itemMetadata: c
    }),
    f = dPs.useCallback(b => QU(g, {
      onMouseEnter() {
        c.type === "submenu-trigger" && c.setActive();
      }
    }, b, h), [g, h, c]),
    v = xse(u, p);
  return dPs.useMemo(() => ({
    getItemProps: f,
    itemRef: v
  }), [f, v]);
}
var YIn,
  XIn = W({
    "useMenuItem.js"() {
      I(), Hve(), LKl(), P$(), Ase(), YIn = {
        type: "regular-item"
      };
    }
  }),
  NKl,
  OKl,
  E6f = W({
    "MenuCheckboxItemDataAttributes.js"() {
      I(), NKl = "data-checked", OKl = "data-unchecked";
    }
  }),
  hPs,
  FKl = W({
    "stateAttributesMapping.js"() {
      I(), JY(), E6f(), hPs = {
        checked(e) {
          return e ? {
            [NKl]: ""
          } : {
            [OKl]: ""
          };
        },
        ...tq
      };
    }
  });
import * as BKl from "./react-runtime/react/esm-index-production.js";
import { jsx as I6f } from "./react-runtime/react/esm-jsx-runtime-production.js";
var pPs,
  x6f = W({
    "MenuCheckboxItem.js"() {
      I(), n_e(), e0(), C6f(), XIn(), l4e(), Vse(), mp(), TR(), FKl(), uyt(), Zy(), i_(), pPs = BKl.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            id: s,
            label: o,
            nativeButton: a = !1,
            disabled: c = !1,
            closeOnClick: l = !1,
            checked: u,
            defaultChecked: h,
            onCheckedChange: p,
            style: g,
            ...f
          } = t,
          v = c4e({
            guess: !0,
            label: o
          }),
          b = E8t(!0),
          y = CR(s),
          {
            store: w
          } = _de(),
          E = w.useState("disabled"),
          x = c || E,
          A = w.useState("isActive", v.index),
          M = w.useState("itemProps"),
          [D, L] = Nee({
            controlled: u,
            default: h ?? !1,
            name: "MenuCheckboxItem",
            state: "checked"
          }),
          {
            getItemProps: O,
            itemRef: F
          } = TOi({
            closeOnClick: l,
            disabled: x,
            highlighted: A,
            id: y,
            store: w,
            nativeButton: a,
            nodeId: b?.context.nodeId,
            itemMetadata: YIn
          }),
          H = BKl.useMemo(() => ({
            disabled: x,
            highlighted: A,
            checked: D
          }), [x, A, D]);
        function B(j) {
          const q = ih(TDe, j.nativeEvent, void 0, {
            preventUnmountOnClose: Bw
          });
          p?.(!D, q), !q.isCanceled && L(z => !z);
        }
        const G = pp("div", t, {
          state: H,
          stateAttributesMapping: hPs,
          props: [M, {
            role: "menuitemcheckbox",
            "aria-checked": D,
            onClick: B
          }, f, O],
          ref: [F, n, v.ref]
        });
        return I6f(uPs.Provider, {
          value: H,
          children: G
        });
      }), process.env.NODE_ENV !== "production" && (pPs.displayName = "MenuCheckboxItem");
    }
  });
import * as UKl from "./react-runtime/react/esm-index-production.js";
function A6f() {
  const e = UKl.useContext(ZIn);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: MenuGroupContext is missing. Menu group parts must be used within <Menu.Group> or <Menu.RadioGroup>." : G_(31));
  return e;
}
var ZIn,
  mPs = W({
    "MenuGroupContext.js"() {
      I(), Ey(), ZIn = UKl.createContext(void 0), process.env.NODE_ENV !== "production" && (ZIn.displayName = "MenuGroupContext");
    }
  });
import * as $Kl from "./react-runtime/react/esm-index-production.js";
import { jsx as R6f } from "./react-runtime/react/esm-jsx-runtime-production.js";
var gPs,
  M6f = W({
    "MenuGroup.js"() {
      I(), mp(), mPs(), gPs = $Kl.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          [a, c] = $Kl.useState(void 0),
          l = pp("div", t, {
            ref: n,
            props: {
              role: "group",
              "aria-labelledby": a,
              ...o
            }
          });
        return R6f(ZIn.Provider, {
          value: c,
          children: l
        });
      }), process.env.NODE_ENV !== "production" && (gPs.displayName = "MenuGroup");
    }
  });
import * as D6f from "./react-runtime/react/esm-index-production.js";
var fPs,
  P6f = W({
    "MenuGroupLabel.js"() {
      I(), of(), mp(), TR(), mPs(), fPs = D6f.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            ...a
          } = t,
          c = CR(o),
          l = A6f();
        return Bl(() => (l(c), () => {
          l(u => u === c ? void 0 : u);
        }), [l, c]), pp("div", t, {
          ref: n,
          props: {
            id: c,
            "aria-hidden": !0,
            ...a
          }
        });
      }), process.env.NODE_ENV !== "production" && (fPs.displayName = "MenuGroupLabel");
    }
  });
import * as L6f from "./react-runtime/react/esm-index-production.js";
var QIn,
  HKl = W({
    "MenuItem.js"() {
      I(), XIn(), Vse(), mp(), TR(), l4e(), uyt(), QIn = L6f.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            id: s,
            label: o,
            nativeButton: a = !1,
            disabled: c = !1,
            closeOnClick: l = !0,
            style: u,
            ...h
          } = t,
          p = c4e({
            guess: !0,
            label: o
          }),
          g = E8t(!0),
          f = CR(s),
          {
            store: v
          } = _de(),
          b = v.useState("disabled"),
          y = c || b,
          w = v.useState("isActive", p.index),
          E = v.useState("itemProps"),
          {
            getItemProps: x,
            itemRef: A
          } = TOi({
            closeOnClick: l,
            disabled: y,
            highlighted: w,
            id: f,
            store: v,
            nativeButton: a,
            nodeId: g?.context.nodeId,
            itemMetadata: YIn
          });
        return pp("div", t, {
          state: {
            disabled: y,
            highlighted: w
          },
          props: [E, h, x],
          ref: [A, n, p.ref]
        });
      }), process.env.NODE_ENV !== "production" && (QIn.displayName = "MenuItem");
    }
  });
import * as WKl from "./react-runtime/react/esm-index-production.js";
var vPs,
  N6f = W({
    "MenuLinkItem.js"() {
      I(), Vse(), mp(), TR(), l4e(), uyt(), LKl(), XIn(), P$(), Ase(), vPs = WKl.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            id: s,
            label: o,
            closeOnClick: a = !1,
            style: c,
            ...l
          } = t,
          u = WKl.useRef(null),
          h = c4e({
            guess: !0,
            label: o
          }),
          g = E8t(!0)?.context.nodeId,
          f = CR(s),
          {
            store: v
          } = _de(),
          b = v.useState("isActive", h.index),
          y = v.useState("itemProps"),
          w = v.context.typingRef,
          {
            getButtonProps: E,
            buttonRef: x
          } = D$({
            native: !1,
            composite: !0
          }),
          A = PKl({
            closeOnClick: a,
            highlighted: b,
            id: f,
            nodeId: g,
            store: v,
            typingRef: w,
            itemRef: u,
            itemMetadata: YIn
          });
        function M(L) {
          return QU(A, L, E);
        }
        return pp("a", t, {
          state: {
            highlighted: b
          },
          props: [y, l, M],
          ref: [u, x, n, h.ref]
        });
      }), process.env.NODE_ENV !== "production" && (vPs.displayName = "MenuLinkItem");
    }
  });
import * as GKl from "./react-runtime/react/esm-index-production.js";
import { jsx as O6f } from "./react-runtime/react/esm-jsx-runtime-production.js";
var _Ps,
  F6f = W({
    "MenuPopup.js"() {
      I(), Vse(), uyt(), mp(), F6(), pG(), Zy(), YSs(), g1n(), G_t(), _Ri(), i_(), P0n(), _Ps = GKl.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            finalFocus: o,
            ...a
          } = t,
          {
            store: c
          } = _de(),
          {
            side: l,
            align: u
          } = E8t(),
          h = zSs(!0) != null,
          p = c.useState("open"),
          g = c.useState("transitionStatus"),
          f = c.useState("popupProps"),
          v = c.useState("mounted"),
          b = c.useState("instantType"),
          y = c.useState("activeTriggerElement"),
          w = c.useState("parent"),
          E = c.useState("lastOpenChangeReason"),
          x = c.useState("rootId"),
          A = c.useState("floatingRootContext"),
          M = c.useState("floatingTreeRoot"),
          D = c.useState("closeDelay"),
          L = c.useState("hoverEnabled"),
          O = c.useState("disabled"),
          F = c.useState("openMethod"),
          H = w.type === "context-menu";
        hG({
          open: p,
          ref: c.context.popupRef,
          onComplete() {
            p && c.context.onOpenChangeComplete?.(!0);
          }
        }), GKl.useEffect(() => {
          function z(Y) {
            c.setOpen(!1, ih(Y.reason, Y.domEvent));
          }
          return M.events.on("close", z), () => {
            M.events.off("close", z);
          };
        }, [M.events, c]), vRi(A, {
          enabled: L && !O && !H && w.type !== "menubar",
          closeDelay: D
        });
        const B = c.useStateSetter("popupElement"),
          G = {
            transitionStatus: g,
            side: l,
            align: u,
            open: p,
            nested: w.type === "menu",
            instant: b
          },
          j = pp("div", t, {
            state: G,
            ref: [n, c.context.popupRef, B],
            stateAttributesMapping: w_t,
            props: [f, {
              onKeyDown(z) {
                h && C4t.has(z.key) && z.stopPropagation();
              }
            }, W_t(g), a, {
              "data-rootownerid": x
            }]
          });
        let q = w.type === void 0 || H;
        return (y || w.type === "menubar" && E !== s4t) && (q = !0), O6f(D0n, {
          context: A,
          openInteractionType: F,
          modal: H,
          disabled: !v,
          returnFocus: o === void 0 ? q : o,
          initialFocus: w.type !== "menu",
          restoreFocus: !0,
          externalTree: w.type !== "menubar" ? M : void 0,
          previousFocusableElement: y,
          nextFocusableElement: w.type === void 0 ? c.context.triggerFocusTargetRef : void 0,
          beforeContentFocusGuardRef: w.type === void 0 ? c.context.beforeContentFocusGuardRef : void 0,
          children: j
        });
      }), process.env.NODE_ENV !== "production" && (_Ps.displayName = "MenuPopup");
    }
  });
import * as jKl from "./react-runtime/react/esm-index-production.js";
function B6f() {
  const e = jKl.useContext(EOi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Menu.Portal> is missing." : G_(32));
  return e;
}
var EOi,
  VKl = W({
    "MenuPortalContext.js"() {
      I(), Ey(), EOi = jKl.createContext(void 0), process.env.NODE_ENV !== "production" && (EOi.displayName = "MenuPortalContext");
    }
  });
import * as U6f from "./react-runtime/react/esm-index-production.js";
import { jsx as qKl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var IOi,
  zKl = W({
    "MenuPortal.js"() {
      I(), Vse(), VKl(), D_t(), IOi = U6f.forwardRef(function (t, n) {
        const {
            keepMounted: i = !1,
            ...r
          } = t,
          {
            store: s,
            parent: o
          } = _de();
        if (!(s.useState("mounted") || i)) return null;
        const l = o.type === "menu" || o.type === "menubar" ? "group" : void 0;
        return qKl(EOi.Provider, {
          value: i,
          children: qKl(M_t, {
            ref: n,
            ...r,
            portalOwnerRole: l
          })
        });
      }), process.env.NODE_ENV !== "production" && (IOi.displayName = "MenuPortal");
    }
  });
import * as dyt from "./react-runtime/react/esm-index-production.js";
import { jsxs as $6f, jsx as bPs } from "./react-runtime/react/esm-jsx-runtime-production.js";