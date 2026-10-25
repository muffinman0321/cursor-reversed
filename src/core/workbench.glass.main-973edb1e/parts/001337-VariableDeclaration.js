var tJh,
  nJh,
  mBr,
  iJh = L({
    "FullscreenVideoViewer.js"() {
      "use strict";

      E(), Za(), JSa(), dka(), fka(), lka(), tJh = 120, nJh = {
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
      }, mBr = gJ1(function ({
        isOpen: e,
        onClose: n,
        videoUrl: i,
        thumbnailUrl: r,
        title: s,
        initialTime: o = 0,
        initialPlaybackSpeed: a = 1,
        chapters: l,
        trimStartSeconds: c,
        trimEndSeconds: u,
        portalElement: d,
        loop: h = !0,
        cardRect: p,
        videoAspectRatio: f,
        topBarActions: g,
        onContextMenu: _,
        forceChromeVisible: b = !1,
        suppressEscapeClose: y = !1
      }) {
        const S = d ?? document.body,
          k = S.ownerDocument,
          w = k.defaultView ?? window,
          T = pBr(null),
          [I, A] = Zkt(0),
          P = c !== void 0 && Number.isFinite(c) && c > 0 ? c : 0,
          M = u !== void 0 && Number.isFinite(u) && u >= 0 && I > 0 && Number.isFinite(I),
          N = M ? I - u : I > 0 ? I : void 0,
          O = I > 0 && N !== void 0 && P < N,
          U = O ? P : 0,
          j = O && M ? N : void 0,
          [$, H] = Zkt(!1),
          [W, z] = Zkt(!1),
          [K, G] = Zkt(hka),
          [Y, Q] = Zkt(a),
          [X, ee] = Zkt(!1),
          [te, ie] = Zkt("idle"),
          [re, se] = Zkt(0),
          oe = pBr(null),
          le = pBr(0),
          ce = pBr(void 0),
          ae = qZ(rt => {
            le.current = rt, se(rt);
          }, []),
          de = qZ(rt => {
            (!(oe.current?.(rt) ?? !1) || Math.abs(rt - le.current) >= 1) && ae(rt);
          }, [ae]);
        Nkn(() => {
          if (e) {
            ie("expanding");
            let rt, Ke;
            rt = w.requestAnimationFrame(() => {
              Ke = w.requestAnimationFrame(() => {
                ee(!0);
              });
            });
            const nt = w.setTimeout(() => {
              ie("expanded");
            }, L5e);
            return () => {
              w.clearTimeout(nt), rt !== void 0 && w.cancelAnimationFrame(rt), Ke !== void 0 && w.cancelAnimationFrame(Ke);
            };
          } else ee(!1), ie("idle");
        }, [e, w]);
        const ue = p ? L5e : tJh,
          pe = qZ(() => {
            ie("collapsing"), ee(!1), ce.current !== void 0 && w.clearTimeout(ce.current), ce.current = w.setTimeout(() => {
              ce.current = void 0, ie("idle"), n();
            }, ue);
          }, [n, w, ue]);
        Nkn(() => () => {
          ce.current !== void 0 && w.clearTimeout(ce.current);
        }, [w]);
        const me = qZ(() => {
            if (T.current) {
              const rt = T.current.duration;
              A(rt), T.current.playbackRate = Y;
              const Ke = c !== void 0 && Number.isFinite(c) && c > 0 ? c : 0,
                nt = u !== void 0 && Number.isFinite(u) && u >= 0 && Number.isFinite(rt) && rt > 0 ? rt - u : void 0,
                ze = nt ?? rt,
                ct = Number.isFinite(rt) && rt > 0 && Ke < ze,
                ht = ct ? Ke : 0,
                xe = ct && nt !== void 0 ? nt : void 0,
                lt = Math.min(Math.max(o, ht), xe ?? Number.POSITIVE_INFINITY);
              lt > 0 && (T.current.currentTime = lt), ae(lt);
              const He = T.current;
              He.play().catch(Ne => {
                if (typeof Ne == "object" && Ne !== null && "name" in Ne && Ne.name === "NotAllowedError" && !He.muted) {
                  He.muted = !0, G(!0), He.play().catch(() => z(!He.paused));
                  return;
                }
                z(!He.paused);
              });
            }
          }, [o, c, u, Y, ae]),
          fe = qZ(rt => {
            if (!rt.paused && rt.currentTime < U) return rt.currentTime = U, U;
            if (j !== void 0 && rt.currentTime >= j) {
              if (!rt.paused) {
                if (h) return rt.currentTime = U, U;
                rt.pause(), rt.currentTime = j;
              }
              return j;
            }
            return rt.currentTime;
          }, [U, j, h]),
          be = qZ(() => {
            T.current && de(fe(T.current));
          }, [fe, de]);
        Nkn(() => {
          if (!W) return;
          let rt;
          const Ke = () => {
            const nt = T.current;
            nt && de(fe(nt)), rt = w.requestAnimationFrame(Ke);
          };
          return rt = w.requestAnimationFrame(Ke), () => {
            rt !== void 0 && w.cancelAnimationFrame(rt);
          };
        }, [W, w, fe, de]);
        const ge = qZ(() => {
            T.current && ae(T.current.currentTime), z(!0);
          }, [ae]),
          _e = qZ(() => {
            T.current && ae(T.current.currentTime), z(!1);
          }, [ae]),
          Ee = qZ(() => {
            if (!T.current) return;
            const rt = T.current;
            rt.paused ? ((rt.ended || rt.currentTime < U || j !== void 0 && rt.currentTime >= j) && (rt.currentTime = U), rt.play()) : rt.pause();
          }, [U, j]),
          ye = qZ(rt => {
            if (T.current) {
              const Ke = Math.min(Math.max(rt, U), j ?? Number.POSITIVE_INFINITY);
              T.current.currentTime = Ke, ae(Ke);
            }
          }, [U, j, ae]),
          Te = qZ(() => {
            pka(!K), G(!K);
          }, [K]),
          Ce = qZ(rt => {
            Q(rt), T.current && (T.current.playbackRate = rt);
          }, []);
        Nkn(() => {
          T.current && (T.current.playbackRate = Y);
        }, [Y]), Nkn(() => {
          if (!e && te === "idle") return;
          const rt = Ke => {
            if (Ke.key === "Escape") {
              if (y) return;
              Ke.preventDefault(), pe();
            }
          };
          return w.addEventListener("keydown", rt), () => w.removeEventListener("keydown", rt);
        }, [e, te, pe, w, y]), Nkn(() => (e || te !== "idle" ? k.body.style.overflow = "hidden" : k.body.style.overflow = "", () => {
          k.body.style.overflow = "";
        }), [e, te, k]);
        const De = qZ(rt => {
            rt.target === rt.currentTarget && pe();
          }, [pe]),
          Re = qZ(rt => {
            (rt.key === "Enter" || rt.key === " ") && (rt.preventDefault(), rt.target === rt.currentTarget && pe());
          }, [pe]),
          Me = qZ(rt => {
            (rt.key === "Enter" || rt.key === " ") && (rt.preventDefault(), Ee());
          }, [Ee]),
          Fe = gka(() => {
            if (p && !X) return {
              position: "fixed",
              top: p.top,
              left: p.left,
              width: p.width,
              height: p.height,
              borderRadius: "8px",
              transition: `all ${L5e}ms ${Qkt}`,
              zIndex: 9999,
              overflow: "hidden"
            };
            const rt = 40,
              Ke = w.innerWidth - rt * 2,
              nt = w.innerHeight - rt * 2,
              ze = f ?? 16 / 9;
            let ct = Ke,
              ht = Ke / ze;
            ht > nt && (ht = nt, ct = nt * ze);
            const xe = (w.innerWidth - ct) / 2;
            return {
              position: "fixed",
              top: (w.innerHeight - ht) / 2,
              left: xe,
              width: ct,
              height: ht,
              borderRadius: "12px",
              opacity: p || X ? 1 : 0,
              transition: `all ${L5e}ms ${Qkt}, opacity ${ue}ms ${Qkt}`,
              zIndex: 9999,
              overflow: "hidden",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
            };
          }, [p, X, f, w, ue]),
          we = te === "expanded" && ($ || p == null || b),
          $e = qZ(() => H(!0), []),
          Le = qZ(() => H(!1), []),
          qe = qZ(rt => {
            rt.stopPropagation(), Ee();
          }, [Ee]),
          Ue = gka(() => ({
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100%",
            margin: 0,
            padding: 0,
            border: 0,
            cursor: "pointer",
            zIndex: 9998,
            opacity: X ? 1 : 0,
            transition: `opacity ${te === "collapsing" ? ue : L5e}ms ${Qkt}`
          }), [X, te, ue]),
          Pe = gka(() => ({
            opacity: X ? 1 : 0,
            transform: X ? "scale(1)" : "scale(0.8)",
            transition: `opacity ${L5e * .6}ms ${Qkt} ${X ? L5e * .4 : 0}ms, transform ${L5e * .6}ms ${Qkt} ${X ? L5e * .4 : 0}ms`
          }), [X]),
          Oe = yn(nJh.container, ZSa),
          Je = yn(Dgi),
          it = {
            className: "ui-10l6tqk ui-10a8y8t"
          };
        return !e && te === "idle" ? null : vJ1(eJh("div", {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": s ?? "Fullscreen video",
          children: [hBr("button", {
            type: "button",
            className: Je.className,
            style: Ue,
            onClick: De,
            onKeyDown: Re,
            "aria-label": "Close fullscreen video"
          }), eJh("button", {
            type: "button",
            className: Oe.className,
            style: {
              ...Oe.style,
              ...Fe
            },
            onMouseEnter: $e,
            onMouseLeave: Le,
            onClick: qe,
            onContextMenu: _,
            onKeyDown: Me,
            "aria-label": s ?? "Video player",
            children: [hBr("video", {
              ref: T,
              src: i,
              className: "ui-1lliihq ui-h8yej3 ui-5yr21d",
              loop: h,
              muted: K,
              playsInline: !0,
              onLoadedMetadata: me,
              onTimeUpdate: be,
              onPlay: ge,
              onPause: _e,
              poster: r
            }), hBr("div", {
              className: it.className,
              style: {
                ...it.style,
                ...Pe
              },
              children: hBr(dBr, {
                isPlaying: W,
                duration: I,
                currentTime: re,
                playbackSpeed: Y,
                onPlayPause: Ee,
                onSeek: ye,
                onSpeedChange: Ce,
                isMuted: K,
                onToggleMute: Te,
                onClose: pe,
                isVisible: we,
                title: s,
                topBarActions: g,
                chapters: l,
                trimStartSeconds: U > 0 ? U : void 0,
                trimEndSeconds: j,
                ownerWindow: w,
                frameWriterRef: oe
              })
            })]
          })]
        }), S);
      });
    }
  });
import { jsx as O5e, jsxs as Bgi, Fragment as _J1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rJh } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as sJh, useState as fBr, Children as bJ1, isValidElement as yJ1 } from "./react-runtime/react/esm-index-production.js";
function SJ1(t) {
  const e = rJh(39);
  let n, i, r, s, o;
  if (e[0] !== t) {
    const {
      node: A,
      src: P,
      alt: M,
      className: N,
      onError: O,
      style: U,
      ...j
    } = t;
    s = P, n = M, i = N, o = U, r = j, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o;
  } else n = e[1], i = e[2], r = e[3], s = e[4], o = e[5];
  const a = sJh(null),
    [l, c] = fBr(null);
  if (typeof s != "string" || s.length === 0) return null;
  let u;
  e[6] !== n ? (u = n?.trim() || "Image preview", e[6] = n, e[7] = u) : u = e[7];
  const d = u;
  if (l === s) {
    let A;
    e[8] === Symbol.for("react.memo_cache_sentinel") ? (A = O5e($t, {
      name: "image-square",
      size: "base",
      color: "tertiary",
      "aria-hidden": !0
    }), e[8] = A) : A = e[8];
    let P;
    e[9] !== d ? (P = O5e("span", {
      children: d
    }), e[9] = d, e[10] = P) : P = e[10];
    let M;
    return e[11] !== d || e[12] !== P ? (M = Bgi("span", {
      role: "img",
      "aria-label": d,
      "data-no-drag": !0,
      className: "ui-3nfvp2 ui-193iq5w ui-6s0dn4 ui-pkkfsy ui-tlvy1s ui-q2qa84 ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l ui-1043rbw ui-4b2ntj ui-59yu97",
      children: [A, P]
    }), e[11] = d, e[12] = P, e[13] = M) : M = e[13], M;
  }
  let h;
  e[14] !== i || e[15] !== o ? (h = Mkn({
    className: i,
    style: o,
    stylexStyles: oJh.image
  }), e[14] = i, e[15] = o, e[16] = h) : h = e[16];
  const p = h,
    f = `Open ${d}`,
    g = n ?? "";
  let _;
  e[17] !== s ? (_ = () => c(s), e[17] = s, e[18] = _) : _ = e[18];
  let b;
  e[19] !== p.className || e[20] !== p.style || e[21] !== r || e[22] !== s || e[23] !== g || e[24] !== _ ? (b = O5e("img", {
    ...r,
    ref: a,
    src: s,
    alt: g,
    draggable: !1,
    onError: _,
    className: p.className,
    style: p.style
  }), e[19] = p.className, e[20] = p.style, e[21] = r, e[22] = s, e[23] = g, e[24] = _, e[25] = b) : b = e[25];
  let y;
  e[26] !== f || e[27] !== b ? (y = O5e(yM.Trigger, {
    "aria-label": f,
    "data-no-drag": !0,
    sourceRef: a,
    children: b
  }), e[26] = f, e[27] = b, e[28] = y) : y = e[28];
  let S;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (S = O5e(yM.Backdrop, {}), e[29] = S) : S = e[29];
  const k = n ?? "";
  let w;
  e[30] !== s || e[31] !== k ? (w = O5e("img", {
    src: s,
    alt: k,
    draggable: !1,
    className: "ui-14atkfc ui-t7dq6l ui-193iq5w ui-mz0i5r ui-19kjcj4"
  }), e[30] = s, e[31] = k, e[32] = w) : w = e[32];
  let T;
  e[33] !== d || e[34] !== w ? (T = Bgi(yM.Portal, {
    children: [S, O5e(yM.Popup, {
      "aria-label": d,
      children: w
    })]
  }), e[33] = d, e[34] = w, e[35] = T) : T = e[35];
  let I;
  return e[36] !== T || e[37] !== y ? (I = Bgi(yM.Root, {
    motion: "smooth",
    dismissible: !0,
    children: [y, T]
  }), e[36] = T, e[37] = y, e[38] = I) : I = e[38], I;
}
function kJ1({
  children: t,
  src: e
}) {
  if (typeof e == "string" && e.length > 0) return e;
  for (const n of bJ1.toArray(t)) if (yJ1(n) && typeof n.props.src == "string" && n.props.src.length > 0) return n.props.src;
  return null;
}
function wJ1(t) {
  const e = rJh(23),
    {
      node: n,
      ...i
    } = t,
    r = eL(),
    s = sJh(null),
    [o, a] = fBr(!1),
    [l, c] = fBr(null),
    [u, d] = fBr(null),
    h = kJ1(i);
  if (h === null) return null;
  let p;
  e[0] !== c || e[1] !== a || e[2] !== d ? (p = () => {
    const w = s.current,
      T = w?.getBoundingClientRect();
    d(w?.ownerDocument.body ?? null), c(T && T.width > 0 && T.height > 0 ? {
      top: T.top,
      left: T.left,
      width: T.width,
      height: T.height
    } : null), a(!0);
  }, e[0] = c, e[1] = a, e[2] = d, e[3] = p) : p = e[3];
  const f = p,
    g = i.preload ?? "metadata";
  let _;
  e[4] !== g || e[5] !== i.poster || e[6] !== h ? (_ = O5e("video", {
    ref: s,
    "aria-hidden": !0,
    draggable: !1,
    muted: !0,
    playsInline: !0,
    poster: i.poster,
    preload: g,
    src: h,
    className: "ui-1lliihq ui-h8yej3 ui-t7dq6l ui-2z3yb8 ui-19kjcj4"
  }), e[4] = g, e[5] = i.poster, e[6] = h, e[7] = _) : _ = e[7];
  let b;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (b = O5e("span", {
    "aria-hidden": !0,
    className: "ui-10l6tqk ui-wa60dl ui-1nrll8i ui-78zum5 ui-mjrt60 ui-t8t6p ui-6s0dn4 ui-l56j7k ui-1i4c3av ui-f1vpex ui-e8b6fs ui-11lhmoz ui-47corl",
    children: O5e($t, {
      name: "play",
      size: "base",
      variant: "filled"
    })
  }), e[8] = b) : b = e[8];
  let y;
  e[9] !== f || e[10] !== _ ? (y = Bgi("button", {
    type: "button",
    "aria-label": "Open video preview",
    "data-no-drag": !0,
    onClick: f,
    className: "ui-1n2onr6 ui-1lliihq ui-h8yej3 ui-193iq5w ui-6ikm8r ui-10wlt62 ui-jyslct ui-tlvy1s ui-1yf7rl7 ui-q2qa84 ui-j3b58b ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1043rbw ui-42x0ya ui-1huxd7x",
    children: [_, b]
  }), e[9] = f, e[10] = _, e[11] = y) : y = e[11];
  let S;
  e[12] !== l || e[13] !== o || e[14] !== u || e[15] !== r || e[16] !== a || e[17] !== i.poster || e[18] !== h ? (S = o ? O5e(mBr, {
    cardRect: l,
    isOpen: !0,
    loop: !1,
    onClose: () => a(!1),
    portalElement: r ?? u,
    thumbnailUrl: i.poster,
    title: "Video preview",
    videoUrl: h
  }) : null, e[12] = l, e[13] = o, e[14] = u, e[15] = r, e[16] = a, e[17] = i.poster, e[18] = h, e[19] = S) : S = e[19];
  let k;
  return e[20] !== y || e[21] !== S ? (k = Bgi(_J1, {
    children: [y, S]
  }), e[20] = y, e[21] = S, e[22] = k) : k = e[22], k;
}
function CJ1() {
  return null;
}
var oJh,
  aJh,
  TJ1 = L({
    "KanbanCardMedia.js"() {
      "use strict";

      E(), xd(), zz(), oka(), gB(), iJh(), oJh = {
        image: {
          k1xSpc: "ui-1lliihq",
          $$css: !0
        }
      }, aJh = {
        img: SJ1,
        source: CJ1,
        video: wJ1
      };
    }
  });
import * as lJh from "./react-runtime/react/esm-index-production.js";
function Ugi(t = !0) {
  const e = lJh.useContext(gBr);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>." : N1(25));
  return e;
}
var gBr,
  Lkn = L({
    "ContextMenuRootContext.js"() {
      E(), Mk(), gBr = lJh.createContext(void 0), process.env.NODE_ENV !== "production" && (gBr.displayName = "ContextMenuRootContext");
    }
  });
import * as cJh from "./react-runtime/react/esm-index-production.js";
function Okn(t) {
  const e = cJh.useContext(vBr);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: MenuPositionerContext is missing. MenuPositioner parts must be placed within <Menu.Positioner>." : N1(33));
  return e;
}
var vBr,
  O$t = L({
    "MenuPositionerContext.js"() {
      E(), Mk(), vBr = cJh.createContext(void 0), process.env.NODE_ENV !== "production" && (vBr.displayName = "MenuPositionerContext");
    }
  });
import * as uJh from "./react-runtime/react/esm-index-production.js";
function nwe(t) {
  const e = uJh.useContext(jgi);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: MenuRootContext is missing. Menu parts must be placed within <Menu.Root>." : N1(36));
  return e;
}
var jgi,
  k_e = L({
    "MenuRootContext.js"() {
      E(), Mk(), jgi = uJh.createContext(void 0), process.env.NODE_ENV !== "production" && (jgi.displayName = "MenuRootContext");
    }
  });
import * as EJ1 from "./react-runtime/react/esm-index-production.js";
var vka,
  IJ1 = L({
    "MenuBackdrop.js"() {
      E(), k_e(), Nm(), OW(), Lkn(), Kb(), vka = EJ1.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          {
            store: a
          } = nwe(),
          l = a.useState("open"),
          c = a.useState("mounted"),
          u = a.useState("transitionStatus"),
          d = a.useState("lastOpenChangeReason"),
          h = Ugi(),
          p = {
            open: l,
            transitionStatus: u
          };
        return Dm("div", e, {
          ref: h?.backdropRef ? [n, h.backdropRef] : n,
          state: p,
          stateAttributesMapping: jUt,
          props: [{
            role: "presentation",
            hidden: !c,
            style: {
              pointerEvents: d === C4 ? "none" : void 0,
              userSelect: "none",
              WebkitUserSelect: "none"
            }
          }, o]
        });
      }), process.env.NODE_ENV !== "production" && (vka.displayName = "MenuBackdrop");
    }
  });
import * as xJ1 from "./react-runtime/react/esm-index-production.js";
var _ka,
  AJ1 = L({
    "MenuCheckboxItemContext.js"() {
      E(), _ka = xJ1.createContext(void 0), process.env.NODE_ENV !== "production" && (_ka.displayName = "MenuCheckboxItemContext");
    }
  });
import * as RJ1 from "./react-runtime/react/esm-index-production.js";
function dJh(t) {
  const {
      closeOnClick: e,
      highlighted: n,
      id: i,
      nodeId: r,
      store: s,
      typingRef: o,
      itemRef: a,
      itemMetadata: l
    } = t,
    {
      events: c
    } = s.useState("floatingTreeRoot"),
    u = s.useState("open"),
    d = Ugi(!0),
    h = d !== void 0;
  return RJ1.useMemo(() => ({
    id: i,
    role: "menuitem",
    tabIndex: u && n ? 0 : -1,
    onKeyDown(p) {
      p.key === " " && o?.current && p.preventDefault();
    },
    onMouseMove(p) {
      r && c.emit("itemhover", {
        nodeId: r,
        target: p.currentTarget
      });
    },
    onClick(p) {
      e && c.emit("close", {
        domEvent: p,
        reason: nWe
      });
    },
    onMouseUp(p) {
      if (d) {
        const f = d.initialCursorPointRef.current;
        if (d.initialCursorPointRef.current = null, h && f && Math.abs(p.clientX - f.x) <= 1 && Math.abs(p.clientY - f.y) <= 1 || h && !K3r && p.button === 2) return;
      }
      a.current && s.context.allowMouseUpTriggerRef.current && (!h || p.button === 2) && l.type === "regular-item" && tUt(a.current, p, {
        detail: 1
      });
    }
  }), [e, n, i, c, r, u, s, o, a, d, h, l]);
}
var hJh = L({
  "useMenuItemCommonProps.js"() {
    E(), Lkn(), jui(), Iit(), Kb();
  }
});
import * as bka from "./react-runtime/react/esm-index-production.js";
function _Br(t) {
  const {
      closeOnClick: e,
      disabled: n,
      highlighted: i,
      id: r,
      store: s,
      typingRef: o = s.context.typingRef,
      nativeButton: a,
      itemMetadata: l,
      nodeId: c
    } = t,
    u = bka.useRef(null),
    {
      getButtonProps: d,
      buttonRef: h
    } = Nz({
      disabled: n,
      focusableWhenDisabled: !0,
      native: a,
      composite: !0
    }),
    p = dJh({
      closeOnClick: e,
      highlighted: i,
      id: r,
      nodeId: c,
      store: s,
      typingRef: o,
      itemRef: u,
      itemMetadata: l
    }),
    f = bka.useCallback(_ => zj(p, {
      onMouseEnter() {
        l.type === "submenu-trigger" && l.setActive();
      }
    }, _, d), [p, d, l]),
    g = Ioe(u, h);
  return bka.useMemo(() => ({
    getItemProps: f,
    itemRef: g
  }), [f, g]);
}
var $gi,
  Hgi = L({
    "useMenuItem.js"() {
      E(), e_e(), hJh(), Lz(), xoe(), $gi = {
        type: "regular-item"
      };
    }
  }),
  pJh,
  mJh,
  PJ1 = L({
    "MenuCheckboxItemDataAttributes.js"() {
      E(), pJh = "data-checked", mJh = "data-unchecked";
    }
  }),
  yka,
  fJh = L({
    "stateAttributesMapping.js"() {
      E(), Noe(), PJ1(), yka = {
        checked(t) {
          return t ? {
            [pJh]: ""
          } : {
            [mJh]: ""
          };
        },
        ...mne
      };
    }
  });
import * as gJh from "./react-runtime/react/esm-index-production.js";
import { jsx as MJ1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Ska,
  DJ1 = L({
    "MenuCheckboxItem.js"() {
      E(), r_e(), kE(), AJ1(), Hgi(), hWe(), k_e(), Nm(), b2(), fJh(), O$t(), WS(), Kb(), Ska = gJh.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            id: s,
            label: o,
            nativeButton: a = !1,
            disabled: l = !1,
            closeOnClick: c = !1,
            checked: u,
            defaultChecked: d,
            onCheckedChange: h,
            style: p,
            ...f
          } = e,
          g = dWe({
            guess: !0,
            label: o
          }),
          _ = Okn(!0),
          b = pR(s),
          {
            store: y
          } = nwe(),
          S = y.useState("disabled"),
          k = l || S,
          w = y.useState("isActive", g.index),
          T = y.useState("itemProps"),
          [I, A] = fne({
            controlled: u,
            default: d ?? !1,
            name: "MenuCheckboxItem",
            state: "checked"
          }),
          {
            getItemProps: P,
            itemRef: M
          } = _Br({
            closeOnClick: c,
            disabled: k,
            highlighted: w,
            id: b,
            store: y,
            nativeButton: a,
            nodeId: _?.context.nodeId,
            itemMetadata: $gi
          }),
          N = gJh.useMemo(() => ({
            disabled: k,
            highlighted: w,
            checked: I
          }), [k, w, I]);
        function O(j) {
          const $ = fp(nWe, j.nativeEvent, void 0, {
            preventUnmountOnClose: eC
          });
          h?.(!I, $), !$.isCanceled && A(H => !H);
        }
        const U = Dm("div", e, {
          state: N,
          stateAttributesMapping: yka,
          props: [T, {
            role: "menuitemcheckbox",
            "aria-checked": I,
            onClick: O
          }, f, P],
          ref: [M, n, g.ref]
        });
        return MJ1(_ka.Provider, {
          value: N,
          children: U
        });
      }), process.env.NODE_ENV !== "production" && (Ska.displayName = "MenuCheckboxItem");
    }
  });
import * as vJh from "./react-runtime/react/esm-index-production.js";
function NJ1() {
  const t = vJh.useContext(Wgi);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: MenuGroupContext is missing. Menu group parts must be used within <Menu.Group> or <Menu.RadioGroup>." : N1(31));
  return t;
}
var Wgi,
  kka = L({
    "MenuGroupContext.js"() {
      E(), Mk(), Wgi = vJh.createContext(void 0), process.env.NODE_ENV !== "production" && (Wgi.displayName = "MenuGroupContext");
    }
  });
import * as _Jh from "./react-runtime/react/esm-index-production.js";
import { jsx as LJ1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var wka,
  OJ1 = L({
    "MenuGroup.js"() {
      E(), Nm(), kka(), wka = _Jh.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          [a, l] = _Jh.useState(void 0),
          c = Dm("div", e, {
            ref: n,
            props: {
              role: "group",
              "aria-labelledby": a,
              ...o
            }
          });
        return LJ1(Wgi.Provider, {
          value: l,
          children: c
        });
      }), process.env.NODE_ENV !== "production" && (wka.displayName = "MenuGroup");
    }
  });
import * as FJ1 from "./react-runtime/react/esm-index-production.js";
var Cka,
  BJ1 = L({
    "MenuGroupLabel.js"() {
      E(), Kv(), Nm(), b2(), kka(), Cka = FJ1.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            ...a
          } = e,
          l = pR(o),
          c = NJ1();
        return Ru(() => (c(l), () => {
          c(u => u === l ? void 0 : u);
        }), [c, l]), Dm("div", e, {
          ref: n,
          props: {
            id: l,
            "aria-hidden": !0,
            ...a
          }
        });
      }), process.env.NODE_ENV !== "production" && (Cka.displayName = "MenuGroupLabel");
    }
  });
import * as UJ1 from "./react-runtime/react/esm-index-production.js";
var Ggi,
  bJh = L({
    "MenuItem.js"() {
      E(), Hgi(), k_e(), Nm(), b2(), hWe(), O$t(), Ggi = UJ1.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            id: s,
            label: o,
            nativeButton: a = !1,
            disabled: l = !1,
            closeOnClick: c = !0,
            style: u,
            ...d
          } = e,
          h = dWe({
            guess: !0,
            label: o
          }),
          p = Okn(!0),
          f = pR(s),
          {
            store: g
          } = nwe(),
          _ = g.useState("disabled"),
          b = l || _,
          y = g.useState("isActive", h.index),
          S = g.useState("itemProps"),
          {
            getItemProps: k,
            itemRef: w
          } = _Br({
            closeOnClick: c,
            disabled: b,
            highlighted: y,
            id: f,
            store: g,
            nativeButton: a,
            nodeId: p?.context.nodeId,
            itemMetadata: $gi
          });
        return Dm("div", e, {
          state: {
            disabled: b,
            highlighted: y
          },
          props: [S, d, k],
          ref: [w, n, h.ref]
        });
      }), process.env.NODE_ENV !== "production" && (Ggi.displayName = "MenuItem");
    }
  });
import * as yJh from "./react-runtime/react/esm-index-production.js";
var Tka,
  jJ1 = L({
    "MenuLinkItem.js"() {
      E(), k_e(), Nm(), b2(), hWe(), O$t(), hJh(), Hgi(), Lz(), xoe(), Tka = yJh.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            id: s,
            label: o,
            closeOnClick: a = !1,
            style: l,
            ...c
          } = e,
          u = yJh.useRef(null),
          d = dWe({
            guess: !0,
            label: o
          }),
          p = Okn(!0)?.context.nodeId,
          f = pR(s),
          {
            store: g
          } = nwe(),
          _ = g.useState("isActive", d.index),
          b = g.useState("itemProps"),
          y = g.context.typingRef,
          {
            getButtonProps: S,
            buttonRef: k
          } = Nz({
            native: !1,
            composite: !0
          }),
          w = dJh({
            closeOnClick: a,
            highlighted: _,
            id: f,
            nodeId: p,
            store: g,
            typingRef: y,
            itemRef: u,
            itemMetadata: $gi
          });
        function T(A) {
          return zj(w, A, S);
        }
        return Dm("a", e, {
          state: {
            highlighted: _
          },
          props: [b, c, T],
          ref: [u, k, n, d.ref]
        });
      }), process.env.NODE_ENV !== "production" && (Tka.displayName = "MenuLinkItem");
    }
  });
import * as SJh from "./react-runtime/react/esm-index-production.js";
import { jsx as $J1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Eka,
  HJ1 = L({
    "MenuPopup.js"() {
      E(), k_e(), O$t(), Nm(), OW(), FZ(), WS(), cca(), ajt(), rjt(), JNr(), Kb(), lhi(), Eka = SJh.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            finalFocus: o,
            ...a
          } = e,
          {
            store: l
          } = nwe(),
          {
            side: c,
            align: u
          } = Okn(),
          d = aca(!0) != null,
          h = l.useState("open"),
          p = l.useState("transitionStatus"),
          f = l.useState("popupProps"),
          g = l.useState("mounted"),
          _ = l.useState("instantType"),
          b = l.useState("activeTriggerElement"),
          y = l.useState("parent"),
          S = l.useState("lastOpenChangeReason"),
          k = l.useState("rootId"),
          w = l.useState("floatingRootContext"),
          T = l.useState("floatingTreeRoot"),
          I = l.useState("closeDelay"),
          A = l.useState("hoverEnabled"),
          P = l.useState("disabled"),
          M = l.useState("openMethod"),
          N = y.type === "context-menu";
        OZ({
          open: h,
          ref: l.context.popupRef,
          onComplete() {
            h && l.context.onOpenChangeComplete?.(!0);
          }
        }), SJh.useEffect(() => {
          function H(W) {
            l.setOpen(!1, fp(W.reason, W.domEvent));
          }
          return T.events.on("close", H), () => {
            T.events.off("close", H);
          };
        }, [T.events, l]), ZNr(w, {
          enabled: A && !P && !N && y.type !== "menubar",
          closeDelay: I
        });
        const O = l.useStateSetter("popupElement"),
          U = {
            transitionStatus: p,
            side: c,
            align: u,
            open: h,
            nested: y.type === "menu",
            instant: _
          },
          j = Dm("div", e, {
            state: U,
            ref: [n, l.context.popupRef, O],
            stateAttributesMapping: jUt,
            props: [f, {
              onKeyDown(H) {
                d && QSt.has(H.key) && H.stopPropagation();
              }
            }, ijt(p), a, {
              "data-rootownerid": k
            }]
          });
        let $ = y.type === void 0 || N;
        return (b || y.type === "menubar" && S !== g1n) && ($ = !0), $J1(ahi, {
          context: w,
          openInteractionType: M,
          modal: N,
          disabled: !g,
          returnFocus: o === void 0 ? $ : o,
          initialFocus: y.type !== "menu",
          restoreFocus: !0,
          externalTree: y.type !== "menubar" ? T : void 0,
          previousFocusableElement: b,
          nextFocusableElement: y.type === void 0 ? l.context.triggerFocusTargetRef : void 0,
          beforeContentFocusGuardRef: y.type === void 0 ? l.context.beforeContentFocusGuardRef : void 0,
          children: j
        });
      }), process.env.NODE_ENV !== "production" && (Eka.displayName = "MenuPopup");
    }
  });
import * as kJh from "./react-runtime/react/esm-index-production.js";
function WJ1() {
  const t = kJh.useContext(bBr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Menu.Portal> is missing." : N1(32));
  return t;
}
var bBr,
  wJh = L({
    "MenuPortalContext.js"() {
      E(), Mk(), bBr = kJh.createContext(void 0), process.env.NODE_ENV !== "production" && (bBr.displayName = "MenuPortalContext");
    }
  });
import * as GJ1 from "./react-runtime/react/esm-index-production.js";
import { jsx as CJh } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yBr,
  TJh = L({
    "MenuPortal.js"() {
      E(), k_e(), wJh(), KUt(), yBr = GJ1.forwardRef(function (e, n) {
        const {
            keepMounted: i = !1,
            ...r
          } = e,
          {
            store: s,
            parent: o
          } = nwe();
        if (!(s.useState("mounted") || i)) return null;
        const c = o.type === "menu" || o.type === "menubar" ? "group" : void 0;
        return CJh(bBr.Provider, {
          value: i,
          children: CJh(VUt, {
            ref: n,
            ...r,
            portalOwnerRole: c
          })
        });
      }), process.env.NODE_ENV !== "production" && (yBr.displayName = "MenuPortal");
    }
  });
import * as F$t from "./react-runtime/react/esm-index-production.js";
import { jsxs as qJ1, jsx as Ika } from "./react-runtime/react/esm-jsx-runtime-production.js";