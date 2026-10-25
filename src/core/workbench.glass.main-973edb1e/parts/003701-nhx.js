function nhx({
  enablementService: t,
  restart: e
}) {
  const n = YO(t.restartPending),
    i = t.isRestartForModeSwitch(),
    r = nVb(() => {
      t.beginRestart(), e().catch(() => t.restartFailed());
    }, [t, e]),
    s = nVb(() => {
      t.cancelModeSwitch();
    }, [t]);
  return Iou(xr, {
    "aria-label": rVb,
    onOpenChange: () => {},
    open: !n,
    size: "lg",
    children: [zmt(xr.Header, {
      children: Iou("div", {
        "data-private-inference-restart-dialog": "true",
        children: [zmt(xr.Title, {
          children: rVb
        }), zmt(xr.Description, {
          children: thx(t.enablement, i)
        })]
      })
    }), Iou(xr.Footer, {
      children: [i ? zmt(Fn, {
        onClick: s,
        variant: "outline",
        children: ehx
      }) : null, zmt(Fn, {
        onClick: r,
        variant: "primary",
        children: Jdx
      })]
    })]
  });
}
function sVb({
  ...t
}) {
  return Rl.localMode ? null : zmt(ihx, {
    ...t
  });
}
function ihx({
  enablementService: t,
  restart: e,
  targetWindow: n
}) {
  const i = YO(t.restartRequired),
    r = YO(t.restartPending),
    s = i && !r,
    o = Qdx(() => {
      const a = n.document.createElement("div");
      return a.dataset.privateInferenceRestartPortalRoot = "true", a;
    }, [n]);
  return iVb(() => (n.document.body.appendChild(o), () => {
    o.remove();
  }), [o, n]), iVb(() => {
    if (!s) return;
    const a = Qzb(n.document.body, o),
      l = c => {
        c.composedPath().includes(o) || (c.preventDefault(), c.stopImmediatePropagation());
      };
    return n.addEventListener("keydown", l, !0), n.addEventListener("keyup", l, !0), () => {
      n.removeEventListener("keydown", l, !0), n.removeEventListener("keyup", l, !0), a.dispose();
    };
  }, [o, n, s]), i ? zmt(mF, {
    root: o,
    children: zmt(nhx, {
      enablementService: t,
      restart: e
    })
  }) : null;
}
function rhx(t) {
  if (Rl.localMode) return at.None;
  const e = t.targetWindow.document.createElement("div");
  e.dataset.privateInferenceRestartHost = "true", e.style.display = "contents", t.targetWindow.document.body.appendChild(e);
  const n = Zdx.createRoot(e);
  n.render(zmt(sVb, {
    ...t
  }));
  let i = !1;
  return On(() => {
    i || (i = !0, e.remove(), queueMicrotask(() => n.unmount()));
  });
}
Yn(), ux();
import { jsx as oVb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function aVb(t) {
  const e = tVb(4);
  let n;
  if (e[0] !== t ? ({
    ...n
  } = t, e[0] = t, e[1] = n) : n = e[1], Rl.localMode) return null;
  let i;
  return e[2] !== n ? (i = oVb(shx, {
    ...n
  }), e[2] = n, e[3] = i) : i = e[3], i;
}
function shx(t) {
  const e = tVb(6),
    {
      targetWindow: n
    } = t,
    i = Qe(zT),
    r = Qe($C);
  let s;
  e[0] !== r ? (s = () => r.restart(), e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  return e[2] !== i || e[3] !== o || e[4] !== n ? (a = oVb(sVb, {
    enablementService: i,
    restart: o,
    targetWindow: n
  }), e[2] = i, e[3] = o, e[4] = n, e[5] = a) : a = e[5], a;
}
E(), Rt();
import { c as ohx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as uJi, jsxs as lVb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ahx(t, e) {
  if (!t) return "Glass failed to render (no additional error details).";
  const n = `${t.name}: ${t.message}`,
    i = t.message.startsWith(`${t.name}: `) ? t.message.slice(t.name.length + 2) : t.message,
    r = t.stack?.startsWith(`${n}
`) ? t.stack.slice(n.length + 1) : t.stack,
    s = [`Error (${t.name}): ${i}`, r ? `Stack:
${r}` : "Stack: unavailable"];
  return e && s.push(`Component stack:
${e.trim()}`), s.join(`

`);
}
function lhx(t) {
  const e = ohx(13),
    {
      error: n,
      componentStack: i,
      onCopyErrorText: r,
      onReloadWindow: s
    } = t;
  jzb();
  let o;
  e[0] !== i || e[1] !== n || e[2] !== r ? (o = () => {
    r(ahx(n, i));
  }, e[0] = i, e[1] = n, e[2] = r, e[3] = o) : o = e[3];
  const a = o;
  let l, c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = uJi("h2", {
    className: "glass-at24cr glass-1j61zf2 glass-1evy7pa glass-k50ysn",
    children: "Something went wrong"
  }), c = uJi("p", {
    className: "glass-19aaqeu glass-fc7y3v glass-1yxxptd",
    children: "An unexpected error occurred. Reload the window to try again."
  }), e[4] = l, e[5] = c) : (l = e[4], c = e[5]);
  let u;
  e[6] !== s ? (u = uJi(Fn, {
    onClick: s,
    size: "md",
    variant: "ghost",
    children: "Reload Window"
  }), e[6] = s, e[7] = u) : u = e[7];
  let d;
  e[8] !== a ? (d = uJi(Fn, {
    onClick: a,
    size: "md",
    variant: "ghost",
    children: "Copy Error"
  }), e[8] = a, e[9] = d) : d = e[9];
  let h;
  return e[10] !== u || e[11] !== d ? (h = uJi("div", {
    className: "glass-78zum5 glass-h8yej3 glass-5yr21d glass-6s0dn4 glass-l56j7k glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687 glass-7jvje7",
    children: lVb("div", {
      className: "glass-78zum5 glass-1n8psvb glass-dt5ytf glass-6s0dn4 glass-ehausa glass-1wd3ewq glass-2b8uid",
      children: [l, c, lVb("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
        children: [u, d]
      })]
    })
  }), e[10] = u, e[11] = d, e[12] = h) : h = e[12], h;
}
fR_(), E(), ba(), Yi(), F_(), X$(), HF(), Yn(), fu();
import { c as cVb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as chx, useState as uVb } from "./react-runtime/react/esm-index-production.js";
import { jsx as xou, jsxs as dVb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var uhx = Gp.asBrowserUri("vs/glass/browser/media/cursor-splash-logo-normal.png").toString(!0),
  dhx = Gp.asBrowserUri("vs/glass/browser/media/cursor-splash-logo-glass.png").toString(!0),
  hhx = 1200,
  phx = 1400,
  mhx = 700;
function fhx() {
  const t = cVb(9),
    e = jh(Vu);
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    key: Uh.FIRST_LAUNCH_SPLASH_SHOWN,
    defaultValue: !1
  }, t[0] = n) : n = t[0];
  const [i, r] = bN(n),
    [s] = uVb(!i),
    [o, a] = uVb(s ? "opaque" : "done");
  let l, c;
  t[1] !== o || t[2] !== r || t[3] !== e ? (l = () => {
    if (o === "opaque") {
      const d = setTimeout(() => {
        a("glass");
      }, hhx);
      return () => clearTimeout(d);
    }
    if (o === "glass") {
      const d = setTimeout(() => {
        a("animating-out"), r(!0), e?.store(k$e, "false", qo.APPLICATION, qg.MACHINE);
      }, phx);
      return () => clearTimeout(d);
    }
    if (o === "animating-out") {
      const d = setTimeout(() => {
        a("done");
      }, mhx);
      return () => clearTimeout(d);
    }
  }, c = [o, r, e], t[1] = o, t[2] = r, t[3] = e, t[4] = l, t[5] = c) : (l = t[4], c = t[5]), chx(l, c);
  let u;
  return t[6] !== o || t[7] !== s ? (u = {
    phase: o,
    shouldShowSplash: s
  }, t[6] = o, t[7] = s, t[8] = u) : u = t[8], u;
}
function ghx(t) {
  const e = cVb(15),
    {
      phase: n,
      useOpaqueBackground: i
    } = t,
    r = jac();
  if (n === "done") return null;
  const s = n === "opaque" ? i ? "opaque" : "opaque-transparent" : n === "glass" ? i ? "glass" : "glass-static" : "out",
    o = s === "glass" || s === "glass-static";
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "glass--default-marker glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-18ivbjn glass-78zum5 glass-6s0dn4 glass-l56j7k glass-47corl glass-lp1x4z"
    },
    1: {
      className: "glass--default-marker glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-18ivbjn glass-78zum5 glass-6s0dn4 glass-l56j7k glass-47corl glass-lp1x4z glass-1aquc0h glass-1u6grsq glass-14q22ui glass-nppv6 glass-1uea3p4 glass-g0664w glass-1251dlg glass-gvt0mf"
    }
  }, e[0] = a) : a = e[0];
  const l = a[!!o << 0];
  let c;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = xou("div", {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-1ua6jya glass-1larqbn glass-lp1x4z glass-17dzmu4 glass-uvlorq glass-1ku6zfi glass-e8uolv glass-jprfqa glass-1n41vo4 glass-1uwb1ls glass-j4ql0j glass-1elr47d glass-kx5nw2 glass-1khm8kt glass-1akycy6 glass-17ud3cn glass-ggb5l4 glass-1czjo5g glass-1q8p95z glass-4x4mfn glass-htnj33 glass-dl6lax glass-1wt2612 glass-1vmonyo glass-1mlpknc"
  }), e[1] = c) : c = e[1];
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    0: {
      className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-h8yej3 glass-5yr21d glass-19kjcj4 glass-47corl glass-87ps6o glass-1elr47d glass-kx5nw2 glass-1gspaos glass-8c8yq5 glass-1khm8kt glass-1akycy6 glass-41onzg glass-1mem8gb glass-17ud3cn glass-ggb5l4 glass-kam9ig glass-1sep4d0 glass-1czjo5g glass-1q8p95z glass-18re7k5 glass-5mu4y2 glass-4x4mfn glass-htnj33 glass-11ewmci glass-jp24lr glass-dl6lax glass-1wt2612 glass-cdnr4s glass-15kqeh4 glass-1vmonyo glass-1mlpknc glass-1ozlaj9 glass-gin16f glass-e8uolv glass-1djuu9i glass-1n41vo4 glass-1uwb1ls glass-j4ql0j glass-i2p05m glass-18i3dho"
    },
    1: {
      className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-h8yej3 glass-5yr21d glass-19kjcj4 glass-47corl glass-87ps6o glass-1elr47d glass-kx5nw2 glass-1gspaos glass-8c8yq5 glass-1khm8kt glass-1akycy6 glass-41onzg glass-1mem8gb glass-17ud3cn glass-ggb5l4 glass-kam9ig glass-1sep4d0 glass-1czjo5g glass-1q8p95z glass-18re7k5 glass-5mu4y2 glass-4x4mfn glass-htnj33 glass-11ewmci glass-jp24lr glass-dl6lax glass-1wt2612 glass-cdnr4s glass-15kqeh4 glass-1vmonyo glass-1mlpknc glass-1ozlaj9 glass-gin16f glass-e8uolv glass-1djuu9i glass-1n41vo4 glass-1uwb1ls glass-j4ql0j glass-i2p05m glass-18i3dho glass-1dftt0s"
    }
  }, e[2] = u) : u = e[2];
  const d = u[(r === "light") << 0];
  let h;
  e[3] !== d ? (h = xou("img", {
    ...d,
    alt: "",
    draggable: !1,
    src: uhx
  }), e[3] = d, e[4] = h) : h = e[4];
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {
      className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-h8yej3 glass-5yr21d glass-19kjcj4 glass-47corl glass-87ps6o glass-1elr47d glass-kx5nw2 glass-1gspaos glass-8c8yq5 glass-1khm8kt glass-1akycy6 glass-41onzg glass-1mem8gb glass-17ud3cn glass-ggb5l4 glass-kam9ig glass-1sep4d0 glass-1czjo5g glass-1q8p95z glass-18re7k5 glass-5mu4y2 glass-4x4mfn glass-htnj33 glass-11ewmci glass-jp24lr glass-dl6lax glass-1wt2612 glass-cdnr4s glass-15kqeh4 glass-1vmonyo glass-1mlpknc glass-1ozlaj9 glass-gin16f glass-19x2ziv glass-1ku6zfi glass-mi3v2c glass-cil2ge glass-flhaq5 glass-j4ql0j glass-12cvq06 glass-18i3dho"
    },
    1: {
      className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-h8yej3 glass-5yr21d glass-19kjcj4 glass-47corl glass-87ps6o glass-1elr47d glass-kx5nw2 glass-1gspaos glass-8c8yq5 glass-1khm8kt glass-1akycy6 glass-41onzg glass-1mem8gb glass-17ud3cn glass-ggb5l4 glass-kam9ig glass-1sep4d0 glass-1czjo5g glass-1q8p95z glass-18re7k5 glass-5mu4y2 glass-4x4mfn glass-htnj33 glass-11ewmci glass-jp24lr glass-dl6lax glass-1wt2612 glass-cdnr4s glass-15kqeh4 glass-1vmonyo glass-1mlpknc glass-1ozlaj9 glass-gin16f glass-19x2ziv glass-1ku6zfi glass-mi3v2c glass-cil2ge glass-flhaq5 glass-j4ql0j glass-12cvq06 glass-18i3dho glass-1dftt0s"
    }
  }, e[5] = p) : p = e[5];
  const f = p[(r === "light") << 0];
  let g;
  e[6] !== f ? (g = xou("img", {
    ...f,
    alt: "",
    draggable: !1,
    src: dhx
  }), e[6] = f, e[7] = g) : g = e[7];
  let _;
  e[8] !== h || e[9] !== g ? (_ = dVb("div", {
    className: "glass-1n2onr6 glass-1vjfegm glass-1247r65 glass-wnsf4a glass-1q1rmc8 glass-lp1x4z glass-1nyamh1 glass-a7zev8 glass-5nmp8j glass-1340j3l glass-ed0xeg glass-mbj56p glass-cvsmt4 glass-fc7sm1 glass-evfsyy glass-11vspdu glass-1tw8vwl glass-1yd3fah glass-bphws1 glass-xg3bvn glass-gwaxiz glass-1uihrn5 glass-1xigzif",
    children: [h, g]
  }), e[8] = h, e[9] = g, e[10] = _) : _ = e[10];
  let b;
  return e[11] !== _ || e[12] !== l || e[13] !== s ? (b = dVb("div", {
    ...l,
    "data-component": "welcome-splash",
    "data-splash-phase": s,
    children: [c, _]
  }), e[11] = _, e[12] = l, e[13] = s, e[14] = b) : b = e[14], b;
}
Ugc(), E(), gv();
import { c as Aou } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as vhx, useState as hVb } from "./react-runtime/react/esm-index-production.js";
CL(), Tce(), Ddt(), F0(), Dhc(), Yn(), h7n(), wPc(), oX_(), E(), _I(), _a(), Rt(), zo(), mp(), bi(), Sd(), sTe(), iS(), fVt(), gv(), Ss(), ORi(), Bh(), Loc(), xBe();
import { c as dJi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as hto, useEffect as Vmt, useLayoutEffect as pto, useRef as mto, useState as Rou, useSyncExternalStore as rLt } from "./react-runtime/react/esm-index-production.js";
Av(), Bm(), E(), dEe(), Yn();
import { c as _hx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as bhx } from "./react-runtime/react/esm-index-production.js";
function yhx(t) {
  const e = _hx(5),
    n = Qe($me),
    i = t?.id;
  let r, s;
  e[0] !== n || e[1] !== i || e[2] !== t ? (r = () => {
    if (!t || !i) return;
    const o = n.claimActiveWorkspace(t);
    return () => o.dispose();
  }, s = [n, t, i], e[0] = n, e[1] = i, e[2] = t, e[3] = r, e[4] = s) : (r = e[3], s = e[4]), bhx(r, s);
}
CL(), o6(), Vjs(), E(), ux(), Ns(), Yn();
import { c as Shx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as hJi, useEffectEvent as Pou, useLayoutEffect as khx, useRef as sLt } from "./react-runtime/react/esm-index-production.js";
var whx = 2e3;
function Chx(t, e, n, i, r, s) {
  const o = Shx(55),
    a = Qe($C),
    l = s?.suppressed === !0,
    c = t.id,
    u = `${c}:${i ? "bg" : "fg"}`,
    d = sLt(e),
    h = sLt(a.hasFocus),
    p = sLt(0),
    f = sLt(!1),
    g = sLt(!1),
    _ = sLt(!1),
    b = sLt(!1),
    y = sLt(void 0);
  let S;
  o[0] === Symbol.for("react.memo_cache_sentinel") ? (S = () => {
    p.current = p.current + 1, g.current = !1, _.current = !1, b.current = !1, f.current = !1, y.current !== void 0 && (Ut.clearTimeout(y.current), y.current = void 0);
  }, o[0] = S) : S = o[0];
  const k = S;
  let w;
  o[1] !== r || o[2] !== l ? (w = () => {
    if (l) return;
    const X = r();
    X.type !== "suppressed" && (b.current = !0, X.completion.catch(Thx));
  }, o[1] = r, o[2] = l, o[3] = w) : w = o[3];
  const T = Pou(w);
  let I;
  o[4] !== i || o[5] !== T || o[6] !== l ? (I = () => {
    if (!(l || d.current !== "disconnected" || !h.current || !_.current || b.current)) {
      if (i) {
        if (!g.current || f.current) return;
        T();
        return;
      }
      y.current === void 0 && (y.current = Ut.setTimeout(() => {
        y.current = void 0, d.current === "disconnected" && h.current && _.current && !b.current && T();
      }, whx));
    }
  }, o[4] = i, o[5] = T, o[6] = l, o[7] = I) : I = o[7];
  const A = Pou(I);
  let P;
  o[8] !== A ? (P = X => {
    if (X.type === "suppressed") return;
    const ee = p.current = p.current + 1;
    f.current = !0;
    const te = () => {
      p.current === ee && (f.current = !1, A());
    };
    X.completion.then(te, te);
  }, o[8] = A, o[9] = P) : P = o[9];
  const M = Pou(P);
  let N;
  o[10] !== u.length ? (N = () => {
    if (u.length !== 0) return k(), k;
  }, o[10] = u.length, o[11] = N) : N = o[11];
  let O;
  o[12] !== u ? (O = [u, k], o[12] = u, o[13] = O) : O = o[13], khx(N, O);
  let U, j;
  o[14] !== l ? (U = () => {
    l && y.current !== void 0 && (Ut.clearTimeout(y.current), y.current = void 0);
  }, j = [l], o[14] = l, o[15] = U, o[16] = j) : (U = o[15], j = o[16]), hJi(U, j);
  let $;
  o[17] !== n || o[18] !== i || o[19] !== r || o[20] !== l || o[21] !== M ? ($ = () => {
    if (l || !i || !f.current || n === void 0) return;
    const X = r();
    X.type === "started" && M(X);
  }, o[17] = n, o[18] = i, o[19] = r, o[20] = l, o[21] = M, o[22] = $) : $ = o[22];
  let H;
  o[23] !== n || o[24] !== i || o[25] !== r || o[26] !== l ? (H = [n, i, r, l], o[23] = n, o[24] = i, o[25] = r, o[26] = l, o[27] = H) : H = o[27], hJi($, H);
  let W;
  o[28] !== e || o[29] !== a.hasFocus || o[30] !== A ? (W = () => {
    if (d.current = e, e === "connected") {
      k();
      return;
    }
    e === "disconnected" && (h.current = a.hasFocus, a.hasFocus && (_.current = !0), A());
  }, o[28] = e, o[29] = a.hasFocus, o[30] = A, o[31] = W) : W = o[31];
  let z;
  o[32] !== e || o[33] !== a ? (z = [e, a, k], o[32] = e, o[33] = a, o[34] = z) : z = o[34], hJi(W, z);
  let K;
  o[35] !== i || o[36] !== r || o[37] !== e || o[38] !== a.hasFocus || o[39] !== l || o[40] !== M || o[41] !== c ? (K = () => {
    if (l || !i || e !== "disconnected" || g.current || c === void 0) return;
    g.current = !0, h.current = a.hasFocus, _.current = a.hasFocus;
    const X = r();
    M(X);
  }, o[35] = i, o[36] = r, o[37] = e, o[38] = a.hasFocus, o[39] = l, o[40] = M, o[41] = c, o[42] = K) : K = o[42];
  let G;
  o[43] !== i || o[44] !== r || o[45] !== e || o[46] !== a || o[47] !== l || o[48] !== c ? (G = [r, i, e, a, l, c], o[43] = i, o[44] = r, o[45] = e, o[46] = a, o[47] = l, o[48] = c, o[49] = G) : G = o[49], hJi(K, G);
  let Y;
  o[50] !== a || o[51] !== A ? (Y = () => {
    h.current = a.hasFocus, a.hasFocus && (_.current = !0, A());
    const X = a.onDidChangeFocus(ee => {
      if (h.current = ee, !ee) {
        _.current = !1, y.current !== void 0 && (Ut.clearTimeout(y.current), y.current = void 0);
        return;
      }
      _.current = !0, A();
    });
    return () => {
      X.dispose(), y.current !== void 0 && (Ut.clearTimeout(y.current), y.current = void 0);
    };
  }, o[50] = a, o[51] = A, o[52] = Y) : Y = o[52];
  let Q;
  o[53] !== a ? (Q = [a], o[53] = a, o[54] = Q) : Q = o[54], hJi(Y, Q);
}
function Thx() {}
bYe(), d8i(), E(), qn(), Ve();
import { c as Ehx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Ihx } from "./react-runtime/react/esm-index-production.js";
function pVb(t, e) {
  const n = Ehx(4);
  let i, r;
  n[0] !== e || n[1] !== t ? (i = () => {
    const s = t.current;
    if (!s) return;
    const o = new Pt(),
      a = o.add(U3(s));
    return o.add(a.onDidFocus(() => e(!0))), o.add(a.onDidBlur(() => e(!1))), e(s.matches(":focus-within")), () => {
      o.dispose(), e(!1);
    };
  }, r = [e, t], n[0] = e, n[1] = t, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), Ihx(i, r);
}
pu(), Tce(), E(), qn(), h7n(), F0(), lK(), D$();
import { c as xhx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as mVb, useEffectEvent as Ahx, useLayoutEffect as Rhx, useRef as Phx } from "./react-runtime/react/esm-index-production.js";
var Mou = "data-panel-toggle";
function fVb(t) {
  return "transitionProperty" in t && t.transitionProperty === "transform";
}
function Mhx(t, e) {
  const n = xhx(18),
    {
      closed: i,
      isClosedIn: r,
      onClosedSettled: s
    } = e,
    o = Ahx(s),
    a = JS(),
    l = Phx(void 0),
    u = !aK();
  let d, h;
  n[0] !== u || n[1] !== t || n[2] !== r || n[3] !== a ? (d = () => {
    if (!u) return;
    let b = r(a.getSnapshot());
    const y = a.onDidChange(S => {
      const k = r(S),
        w = t.current;
      k && !b && w && (l.current = zgs(w)), b = k;
    });
    return () => y.dispose();
  }, h = [t, u, r, a], n[0] = u, n[1] = t, n[2] = r, n[3] = a, n[4] = d, n[5] = h) : (d = n[4], h = n[5]), mVb(d, h);
  let p, f;
  n[6] !== u || n[7] !== t || n[8] !== a ? (p = () => {
    const b = t.current;
    if (!u || !b) return;
    const y = b.ownerDocument,
      S = k => {
        if (k.button !== 0 || !(k.target instanceof Element)) return;
        const w = k.target.closest(`[${Mou}]`);
        w === null || w.getAttribute(Mou) === "sidebar" && !a.getSnapshot().editorPanelFullscreen || zgs(b);
      };
    return y.addEventListener("pointerdown", S, !0), () => y.removeEventListener("pointerdown", S, !0);
  }, f = [t, u, a], n[6] = u, n[7] = t, n[8] = a, n[9] = p, n[10] = f) : (p = n[9], f = n[10]), mVb(p, f);
  let g;
  n[11] !== t || n[12] !== i || n[13] !== o ? (g = () => {
    const b = t.current;
    if (!b) return;
    const y = b.closest('[data-component="root"]'),
      S = () => {
        b.setAttribute(Klt, i ? "hidden" : ""), y && delete y.dataset.panelSliding, i && o();
      };
    if (i) {
      const A = b.ownerDocument.activeElement;
      Vc(A) && b.contains(A) && A.blur();
    }
    const k = b.getAnimations().filter(fVb);
    if (k.length === 0) {
      l.current = void 0, S();
      return;
    }
    const w = () => {
      b.setAttribute(Klt, i ? "hidden" : "moving"), y && (y.dataset.panelSliding = "");
    };
    let T = !0;
    const I = (i ? l.current : void 0) ?? zgs(b);
    return l.current = void 0, fU_(k, I, () => T, w), Promise.allSettled(k.map(Dhx)).then(() => {
      T && S();
    }), () => {
      T = !1;
      for (const A of k) A.playState === "paused" && A.play();
      y && delete y.dataset.panelSliding;
    };
  }, n[11] = t, n[12] = i, n[13] = o, n[14] = g) : g = n[14];
  let _;
  n[15] !== t || n[16] !== i ? (_ = [t, i], n[15] = t, n[16] = i, n[17] = _) : _ = n[17], Rhx(g, _);
}
function Dhx(t) {
  return t.finished;
}
E(), Rt(), nf(), xBe(), Vjs();
import { c as fto } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Nhx, memo as Lhx, useContext as Ohx, useLayoutEffect as Fhx, useState as gVb } from "./react-runtime/react/esm-index-production.js";
Tce(), $n_(), F0(), lK(), E();
import { useState as Bhx } from "./react-runtime/react/esm-index-production.js";
function vVb(t) {
  const {
      width: e,
      shown: n,
      fallback: i
    } = t,
    r = i === void 0 ? e : i,
    [s, o] = Bhx(n ? e : r);
  return n && s !== e && o(e), n ? e : s;
}
oMt(), iBn(), E(), D$();
import { c as Uhx } from "./react-runtime/react/esm-compiler-runtime-production.js";
F0(), oMt(), h7n(), wPc();
import { jsx as jhx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var pJi = ":scope > [data-floating-panel-window]",
  Dou = `${pJi} > [data-floating-panel-clip]`,
  _Vb = `${Dou} > *`,
  $hx = `${Dou} .${s9s} .ui-tab-system-section__trailing`,
  Nou = "glass-fullscreen-morph-settled";
function Lou(t) {
  t.dispatchEvent(new Event(Nou, {
    bubbles: !0
  }));
}
function Oou(t, e, n) {
  if (n === void 0) {
    delete t.dataset.panelMorph, delete t.dataset.panelMorphHeld, t.querySelector(pJi)?.setAttribute(Klt, ""), e && delete e.dataset.panelMorphing;
    return;
  }
  t.dataset.panelMorph = n, e && (e.dataset.panelMorphing = "");
}
function bVb(t) {
  delete t.dataset.panelMorphHeld, t.querySelector(pJi)?.setAttribute(Klt, "moving");
}
function Hhx(t) {
  const e = t.querySelector(pJi);
  return e ? zgs(e) : void 0;
}
function Whx(t) {
  const e = t.getBoundingClientRect();
  if (t.dataset.panelMorph === void 0) return {
    left: e.left,
    width: e.width
  };
  const n = new DOMMatrixReadOnly(getComputedStyle(t, "::before").transform);
  return {
    left: e.left + n.m41,
    width: e.width * n.m11
  };
}
function Ghx({
  card: t,
  previous: [e, n],
  next: [i, r, s],
  editorPanelVisible: o
}) {
  let a, l;
  if (i !== e) a = i ? Sin : d7n, l = i;else if (i && r !== n) a = r ? Sin : d7n, l = !r;else return;
  if (s || !t || !o || t.dataset.panelState !== "open") return;
  const c = new Map();
  for (const u of t.querySelectorAll(_Vb)) c.set(u, u.getBoundingClientRect().left);
  return {
    from: Whx(t),
    contentLefts: c,
    durationMs: a,
    entering: l,
    captured: Hhx(t)
  };
}
function qhx(t, e) {
  const n = t.getAnimations().filter(fVb);
  if (n.length === 0) {
    Lou(t);
    return;
  }
  Promise.allSettled(n.map(i => i.finished)).then(() => {
    e.current && Lou(t);
  });
}
function zhx(t, e, n) {
  if (e === void 0) {
    qhx(t, n);
    return;
  }
  const i = t.closest('[data-component="root"]'),
    r = () => {
      Oou(t, i, void 0), Lou(t);
    };
  Oou(t, i, e.entering ? "enter" : "exit"), e.captured === void 0 ? bVb(t) : t.dataset.panelMorphHeld = "";
  const s = requestAnimationFrame(() => {
    const o = Khx(t, e);
    if (o === void 0) {
      r();
      return;
    }
    n.track(o.animations, r), fU_(o.animations, e.captured, () => n.current, () => {
      bVb(t), n.track(o.clipToSurface());
    });
  });
  n.onCancel(() => {
    cancelAnimationFrame(s), Oou(t, i, void 0);
  });
}
function Vhx(t) {
  const e = Uhx(16),
    {
      cardRef: n,
      fullscreen: i,
      disabled: r
    } = t,
    s = JS();
  let o;
  e[0] !== r ? (o = p => !r && p.editorPanelFullscreen && p.sidebarVisible, e[0] = r, e[1] = o) : o = e[1];
  const a = WM(s, o);
  let l;
  e[2] !== r || e[3] !== i || e[4] !== a ? (l = [i, a, r], e[2] = r, e[3] = i, e[4] = a, e[5] = l) : l = e[5];
  const c = l;
  let u;
  e[6] !== n || e[7] !== s || e[8] !== c ? (u = p => Ghx({
    card: n.current,
    previous: p,
    next: c,
    editorPanelVisible: s.getSnapshot().editorPanelVisible
  }), e[6] = n, e[7] = s, e[8] = c, e[9] = u) : u = e[9];
  let d;
  e[10] !== n ? (d = (p, f) => {
    const g = n.current;
    g && zhx(g, p, f);
  }, e[10] = n, e[11] = d) : d = e[11];
  let h;
  return e[12] !== u || e[13] !== d || e[14] !== c ? (h = jhx(Kjs, {
    watch: c,
    snapshot: u,
    play: d
  }), e[12] = u, e[13] = d, e[14] = c, e[15] = h) : h = e[15], h;
}
function Khx(t, {
  from: e,
  contentLefts: n,
  durationMs: i,
  entering: r
}) {
  const s = t.getBoundingClientRect(),
    o = e.left - s.left,
    a = e.width / s.width;
  if (s.width === 0 || Math.abs(o) < 1 && Math.abs(e.width - s.width) < 1) return;
  const l = t.querySelector(pJi),
    c = t.querySelector(Dou),
    u = [...t.querySelectorAll(_Vb)].map(_ => {
      const b = n.get(_);
      return gto(_, b === void 0 ? o : b - _.getBoundingClientRect().left);
    }),
    d = [...t.querySelectorAll($hx)].map(_ => gto(_, -o)),
    h = r && l && c ? [gto(l, o), gto(c, -o)] : [],
    p = {
      duration: i,
      easing: kin
    },
    f = [{
      transform: `translateX(${o}px) scaleX(${a})`
    }, {
      transform: "none"
    }];
  return {
    animations: [t.animate(f, {
      ...p,
      pseudoElement: "::before"
    }), t.animate(f, {
      ...p,
      pseudoElement: "::after"
    }), ...[...u, ...d].map(_ => _(p))],
    clipToSurface: () => h.map(_ => _(p))
  };
}
function gto(t, e) {
  const n = getComputedStyle(t).transform,
    i = n === "none" ? "" : n,
    r = [{
      transform: `translateX(${e}px) ${i}`
    }, {
      transform: i || "none"
    }];
  return s => t.animate(r, s);
}
fYe(), E();
var xq = {
  card: {
    kVAEAm: "glass-1n2onr6",
    kY2c9j: "glass-htitgo",
    kZKoxP: "glass-t7dq6l",
    kSGwAc: "glass-kh2ocl",
    kWkggS: "glass-9gr0x0",
    kEafiO: "glass-972fbf",
    kWqL5O: "glass-1awcnfr",
    kt9PQ7: "glass-1qhh985",
    kZ1KPB: "glass-yj58a3",
    kaIpWk: "glass-jchbah",
    kGVxlE: "glass-7n27qi",
    kXHlph: "glass-1plvlek",
    kORKVm: "glass-ryxfnj",
    k1ekBW: "glass-11xpdln",
    kIyJzY: "glass-1idwzty",
    kAMwcw: "glass-aq0qp3",
    "--glass-sidebar-surface-background": "glass-13krk8q",
    "--glass-chat-surface-background": "glass-ax1v5x",
    "--glass-editor-surface-background": "glass-3l8ar7",
    k5JduY: "glass-1s928wv",
    kwXMNM: "glass-1j6awrg",
    kv0HGH: "glass-arstr8",
    kDVEDD: "glass-1opjm7h",
    kUfP38: "glass-1k48kgn",
    kloYau: "glass-2q1x1w",
    kbMawA: "glass-x837sh",
    $$css: !0
  },
  sidebar: {
    k7Eaqz: "glass-euugli",
    "--glass-panel-surface": "glass-1ja2lhu",
    "--glass-panel-ring": "glass-e9l9ah",
    "--glass-panel-border-right": "glass-cnv2u8",
    "--glass-panel-shadow": "glass-gcoqmr",
    $$css: !0
  },
  apps: {
    kmVPX3: "glass-6awz3u",
    $$css: !0
  },
  window: {
    kaIpWk: "glass-12cf98m",
    $$css: !0
  },
  sidebarGutters: {
    k48fcG: "glass-99h58j",
    kgeoSG: "glass-1cpjm7i",
    kEoFBp: "glass-1hmns74",
    kFcpXp: "glass-xx281p",
    kPB484: "glass-xyica1",
    km8f2m: "glass-kk1bqk",
    ktNmms: "glass-2po928",
    ksxFz7: "glass-1v0qbn3",
    kbMawA: "glass-lodo66",
    $$css: !0
  },
  fill: {
    kVAEAm: "glass-1n2onr6",
    k1xSpc: "glass-78zum5",
    kzQI83: "glass-1iyjqo2",
    kmuXW: "glass-s83m0k",
    kCS8Yb: "glass-1t1x2f9",
    k7Eaqz: "glass-euugli",
    kzqmXN: "glass-h8yej3",
    kZKoxP: "glass-5yr21d",
    kXHlph: "glass-6ikm8r",
    kORKVm: "glass-10wlt62",
    kaIpWk: "glass-1pjcqnp",
    $$css: !0
  },
  closed: {
    kVAEAm: "glass-10l6tqk",
    k87sOh: "glass-1tlsf8g",
    krVfgx: "glass-opaog",
    keoZOQ: "glass-dj266r",
    km5ZXQ: "glass-1yf7rl7",
    k1K539: "glass-at24cr",
    koQZXg: "glass-j3b58b",
    kCygrm: "glass-dps06",
    kSiTet: "glass-g01cxk",
    kfzvcC: "glass-47corl",
    k1ekBW: "glass-v2xcqe",
    kIyJzY: "glass-q1o1wd",
    kAMwcw: "glass-14xqt0q",
    kIr0Dl: "glass-dnl18b",
    kzIqYQ: "glass-218bn7",
    $$css: !0
  },
  closedSidebar: {
    kbCHJM: "glass-162inmh",
    k3aq6I: "glass-v3v076",
    $$css: !0
  },
  closedApps: {
    kCIrl2: "glass-dy98l5",
    k3aq6I: "glass-wzcu1p",
    $$css: !0
  },
  enterFromSidebarEdge: {
    k3aq6I: "glass-1rfonlz",
    $$css: !0
  },
  enterFromAppsEdge: {
    k3aq6I: "glass-xdfshb",
    $$css: !0
  },
  overlay: {
    "--glass-panel-surface": "glass-1bi3pmf",
    kVAEAm: "glass-ixxii4",
    k87sOh: "glass-1tlsf8g",
    kbCHJM: "glass-162inmh",
    krVfgx: "glass-opaog",
    kZKoxP: "glass-t7dq6l",
    kY2c9j: "glass-a9119d",
    k33iCy: "glass-npuxes",
    kGVxlE: "glass-1x9qjln",
    k1ekBW: "glass-524wuj",
    kIyJzY: "glass-1ev6wz0",
    kAMwcw: "glass-1plwpv3",
    kIr0Dl: "glass-f1rc6",
    $$css: !0
  },
  overlayOpen: {
    kSiTet: "glass-1hc1fzr",
    k3aq6I: "glass-1c071of glass-1rfonlz",
    $$css: !0
  },
  overlayClosed: {
    k1xSpc: "glass-78zum5",
    kSiTet: "glass-1hc1fzr",
    k33iCy: "glass-lshs6z",
    k3aq6I: "glass-v3v076",
    k1ekBW: "glass-jyje8p",
    kIyJzY: "glass-q1o1wd",
    kAMwcw: "glass-14xqt0q",
    kIr0Dl: "glass-dnl18b",
    kzIqYQ: "glass-218bn7",
    $$css: !0
  },
  clip: {
    kXwgrk: "glass-dt5ytf",
    kHBbk8: "glass-c8icb0",
    $$css: !0
  },
  clipRow: {
    kXwgrk: "glass-1q0g3np",
    $$css: !0
  }
};
import { jsx as vto, jsxs as yVb, Fragment as Yhx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var SVb = Nhx({
    closing: !1,
    motionArmed: !1,
    onClosedSettled: () => {}
  }),
  Xhx = SVb.Provider;
function Qhx(t) {
  const e = fto(13),
    {
      enabled: n,
      visible: i,
      surface: r,
      historyLanding: s
    } = t;
  let o;
  e[0] !== r || e[1] !== i ? (o = {
    surface: r,
    visible: i,
    closing: !1,
    motionArmed: !1
  }, e[0] = r, e[1] = i, e[2] = o) : o = e[2];
  const [a, l] = gVb(o);
  let c;
  if (e[3] !== n || e[4] !== s || e[5] !== a || e[6] !== r || e[7] !== i) {
    if (c = a, a.surface !== r || a.visible !== i) {
      const f = s && (a.visible !== i || a.closing),
        g = n && (a.surface === r || f);
      c = {
        surface: r,
        visible: i,
        closing: g && !i && (a.visible || a.closing),
        motionArmed: g
      }, l(c);
    }
    e[3] = n, e[4] = s, e[5] = a, e[6] = r, e[7] = i, e[8] = c;
  } else c = e[8];
  let u;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (u = () => l(Zhx), e[9] = u) : u = e[9];
  const d = u,
    h = n && c.closing;
  let p;
  return e[10] !== h || e[11] !== c.motionArmed ? (p = {
    closing: h,
    motionArmed: c.motionArmed,
    onClosedSettled: d
  }, e[10] = h, e[11] = c.motionArmed, e[12] = p) : p = e[12], p;
}
function Zhx(t) {
  return {
    ...t,
    closing: !1
  };
}
function Jhx(t, e) {
  const n = fto(3),
    {
      visible: i,
      closing: r,
      landingHidesEditorPanel: s
    } = e,
    o = i ? s : r,
    a = jn_(t, o);
  let l;
  return n[0] !== o || n[1] !== a ? (l = {
    scope: a,
    held: o
  }, n[0] = o, n[1] = a, n[2] = l) : l = n[2], l;
}
function epx(t) {
  const e = fto(4),
    {
      held: n,
      selected: i,
      acquire: r
    } = t,
    s = n !== void 0 && n !== i ? n : void 0,
    [o, a] = gVb(void 0);
  let l, c;
  return e[0] !== r || e[1] !== s ? (l = () => {
    if (s === void 0) return;
    const u = r(s.header.id);
    if (u !== void 0) return a({
      for: s,
      reference: u
    }), () => {
      a(void 0), u.dispose();
    };
  }, c = [s, r], e[0] = r, e[1] = s, e[2] = l, e[3] = c) : (l = e[2], c = e[3]), Fhx(l, c), s !== void 0 && o?.for === s ? o.reference : n;
}
function tpx(t) {
  return !t.editorPanelVisible || t.editorPanelPendingResize;
}
var npx = Lhx(function (e) {
  const n = fto(46),
    {
      children: i,
      dynamicIslandActive: r,
      width: s,
      isResizing: o,
      panelRef: a,
      onFocusChange: l,
      onResizeHandleMouseDown: c,
      onResizeHandleDoubleClick: u,
      isFullscreen: d,
      suppressAnimations: h
    } = e;
  pVb(a, l);
  const {
      motionArmed: p,
      onClosedSettled: f
    } = Ohx(SVb),
    g = JS(),
    {
      visible: _,
      windowResizePending: b
    } = WM(g, ipx),
    y = !_ || b,
    S = Ldt(),
    k = !y;
  let w;
  n[0] !== k || n[1] !== s ? (w = {
    width: s,
    shown: k
  }, n[0] = k, n[1] = s, n[2] = w) : w = n[2];
  const T = vVb(w),
    I = ZHi(b),
    A = aK();
  let P;
  n[3] !== y || n[4] !== f ? (P = {
    closed: y,
    isClosedIn: tpx,
    onClosedSettled: f
  }, n[3] = y, n[4] = f, n[5] = P) : P = n[5], Mhx(a, P);
  let M;
  n[6] !== y || n[7] !== d || n[8] !== p ? (M = pi(n9n, Ma(uKb.container, d && uKb.containerFullscreen, xq.card, xq.apps, y && xq.closed, y && xq.closedApps, !y && p && xq.enterFromAppsEdge).className), n[6] = y, n[7] = d, n[8] = p, n[9] = M) : M = n[9];
  const N = d && r ? !0 : void 0,
    O = y ? "closed" : "open",
    U = h || I || void 0,
    j = d || void 0;
  let $;
  n[10] !== d ? ($ = d ? void 0 : nBn("editor"), n[10] = d, n[11] = $) : $ = n[11];
  let H;
  n[12] !== T || n[13] !== d ? (H = d ? void 0 : {
    width: T,
    minWidth: Rme.minPx
  }, n[12] = T, n[13] = d, n[14] = H) : H = n[14];
  let W;
  n[15] !== y || n[16] !== d || n[17] !== o || n[18] !== u || n[19] !== c || n[20] !== S || n[21] !== s ? (W = d || y ? null : vto(mYe, {
    gutter: S,
    isResizing: o,
    onDoubleClick: u,
    onMouseDown: c,
    position: "left",
    width: s
  }), n[15] = y, n[16] = d, n[17] = o, n[18] = u, n[19] = c, n[20] = S, n[21] = s, n[22] = W) : W = n[22];
  let z;
  n[23] === Symbol.for("react.memo_cache_sentinel") ? (z = Ma(xq.fill, xq.window), n[23] = z) : z = n[23];
  let K;
  n[24] === Symbol.for("react.memo_cache_sentinel") ? (K = Ma(xq.fill, xq.clip, xq.clipRow), n[24] = K) : K = n[24];
  const G = S ? "" : void 0;
  let Y;
  n[25] !== i || n[26] !== G ? (Y = vto("div", {
    ...z,
    "data-floating-panel-window": "",
    "data-webview-cover": "",
    children: vto("div", {
      ...K,
      "data-floating-panel-clip": "",
      "data-webview-clip": G,
      children: i
    })
  }), n[25] = i, n[26] = G, n[27] = Y) : Y = n[27];
  let Q;
  n[28] !== a || n[29] !== H || n[30] !== W || n[31] !== Y || n[32] !== M || n[33] !== N || n[34] !== O || n[35] !== U || n[36] !== j || n[37] !== $ ? (Q = yVb("div", {
    className: M,
    "data-dynamic-island-active": N,
    "data-floating-panel": "right",
    "data-panel-state": O,
    "data-webview-cover": "",
    "data-suppress-motion": U,
    "data-fullscreen-layout": j,
    ...$,
    ref: a,
    style: H,
    tabIndex: -1,
    children: [W, Y]
  }), n[28] = a, n[29] = H, n[30] = W, n[31] = Y, n[32] = M, n[33] = N, n[34] = O, n[35] = U, n[36] = j, n[37] = $, n[38] = Q) : Q = n[38];
  let X;
  n[39] !== d || n[40] !== A || n[41] !== a ? (X = vto(Vhx, {
    cardRef: a,
    disabled: A,
    fullscreen: d
  }), n[39] = d, n[40] = A, n[41] = a, n[42] = X) : X = n[42];
  let ee;
  return n[43] !== Q || n[44] !== X ? (ee = yVb(Yhx, {
    children: [Q, X]
  }), n[43] = Q, n[44] = X, n[45] = ee) : ee = n[45], ee;
});
function ipx(t) {
  return {
    visible: t.editorPanelVisible,
    windowResizePending: t.editorPanelPendingResize
  };
}
xKv(), $2t(), Uk(), F0(), kd(), E(), qt();
import { c as rpx } from "./react-runtime/react/esm-compiler-runtime-production.js";
Yn(), w_();
var kVb = {
    init: "Resolving authority\u2026",
    auth: "Authenticating\u2026",
    "get-url": "Starting remote server\u2026",
    connect: "Connecting\u2026",
    socket: "Establishing connection\u2026"
  },
  Fou = {
    message: void 0
  };