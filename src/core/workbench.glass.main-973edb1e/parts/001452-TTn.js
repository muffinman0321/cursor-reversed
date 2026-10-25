function TTn(t) {
  const e = Ntk(78),
    {
      stream: n,
      mode: i,
      fallback: r,
      noiseFloor: s,
      barWidth: o,
      barHeight: a,
      barGap: l,
      barCount: c,
      barRadius: u,
      barColor: d,
      fadeEdges: h,
      fadeWidth: p,
      height: f,
      sensitivity: g,
      scrollSpeed: _,
      smoothingTimeConstant: b,
      fftSize: y,
      className: S
    } = t,
    k = i === void 0 ? CUp : i,
    w = r === void 0 ? TUp : r,
    T = s === void 0 ? "fixed" : s,
    I = o === void 0 ? vUp : o,
    A = a === void 0 ? _Up : a,
    P = l === void 0 ? bUp : l,
    M = u === void 0 ? yUp : u,
    N = h === void 0 ? !0 : h,
    O = p === void 0 ? kUp : p,
    U = f === void 0 ? SUp : f,
    j = g === void 0 ? wUp : g,
    $ = _ === void 0 ? EUp : _,
    H = b === void 0 ? IUp : b,
    W = y === void 0 ? xUp : y,
    z = z2e(null),
    K = z2e(null),
    G = z2e(null),
    Y = z2e(void 0),
    Q = z2e(0);
  let X;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (X = [], e[0] = X) : X = e[0];
  const ee = z2e(X),
    te = z2e(0),
    ie = z2e(null),
    re = z2e(null),
    se = z2e(null),
    oe = z2e(null),
    le = z2e(null);
  let ce;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (ce = () => {
    oe.current = null;
  }, e[1] = ce) : ce = e[1];
  const ae = ce;
  let de, ue;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (de = () => {
    const Ke = K.current;
    if (!Ke) return;
    const nt = Ke.ownerDocument.createElement("span");
    nt.ariaHidden = "true", nt.style.visibility = "hidden", nt.style.position = "absolute", nt.style.pointerEvents = "none", Ke.appendChild(nt), le.current = nt;
    const ze = ["class", "style", "data-theme", "data-color-theme", "data-vscode-theme-id", "data-vscode-theme-kind", "data-vscode-theme-name"],
      ct = new MutationObserver(() => {
        ae();
      });
    ct.observe(Ke.ownerDocument.documentElement, {
      attributes: !0,
      attributeFilter: ze
    }), Ke.ownerDocument.body && ct.observe(Ke.ownerDocument.body, {
      attributes: !0,
      attributeFilter: ze
    });
    const ht = Ke.ownerDocument.defaultView?.matchMedia("(prefers-color-scheme: dark)"),
      xe = () => {
        ae();
      };
    return ht?.addEventListener("change", xe), () => {
      ht?.removeEventListener("change", xe), ct.disconnect(), le.current === nt && (le.current = null), nt.remove();
    };
  }, ue = [ae], e[2] = de, e[3] = ue) : (de = e[2], ue = e[3]), FVr(de, ue);
  let pe;
  e[4] !== d ? (pe = () => {
    const Ke = d?.trim() ?? "var(--cursor-icon-secondary)";
    if (!Ke.includes("var(")) return Ke;
    const nt = oe.current;
    if (nt !== null && nt.cssColor === Ke) return nt.resolved;
    const ze = K.current,
      ct = le.current;
    if (!ze || !ct) return "rgb(128, 128, 128)";
    const ht = Ltk(ze, ct, Ke);
    return oe.current = {
      cssColor: Ke,
      resolved: ht
    }, ht;
  }, e[4] = d, e[5] = pe) : pe = e[5];
  const me = pe,
    fe = Ftk;
  let be;
  e[6] !== c || e[7] !== P || e[8] !== A || e[9] !== M || e[10] !== I || e[11] !== N || e[12] !== O || e[13] !== me ? (be = (Ke, nt, ze, ct, ht) => {
    Q.current || (Q.current = ht);
    const lt = (ht - Q.current) / 1e3,
      He = I * ct,
      Ne = P * ct,
      tt = A * ct,
      ot = M * ct,
      gt = O * ct,
      pt = He + Ne,
      mt = c ?? Math.floor((nt + Ne) / pt),
      bt = mt * pt - Ne,
      It = (nt - bt) / 2;
    Ke.clearRect(0, 0, nt, ze), Ke.fillStyle = me();
    const Et = [];
    for (let Tt = 0; Tt < mt; Tt++) {
      const Gt = mt <= 1 ? 0 : Tt / (mt - 1),
        jt = Math.sin(Tt * 100) * 1e4,
        Ft = jt - Math.floor(jt),
        Wt = Math.sin(lt * Math.PI * .5) * .5 + .5,
        nn = Math.sin(lt * Math.PI * 3 + Ft * Math.PI * 2) * .15,
        tn = Math.sin(lt * Math.PI * 1.5 + Ft * Math.PI * 4) * .1,
        gn = 1 - Gt * .2;
      let Tn = (Wt + nn + tn) * gn;
      Tn = Math.max(0, Math.min(1, Tn)), Et.push(.4 + Tn * .5);
    }
    for (let Tt = 0; Tt < mt; Tt++) {
      const Gt = It + Tt * pt,
        jt = Et[Tt],
        Ft = Math.max(tt, jt * ze),
        Wt = (ze - Ft) / 2;
      fe(Ke, Gt, Wt, He, Ft, ot);
    }
    N && gt > 0 && BVr(Ke, nt, ze, gt);
  }, e[6] = c, e[7] = P, e[8] = A, e[9] = M, e[10] = I, e[11] = N, e[12] = O, e[13] = me, e[14] = be) : be = e[14];
  const ge = be;
  let _e;
  e[15] !== c || e[16] !== P || e[17] !== A || e[18] !== M || e[19] !== I || e[20] !== N || e[21] !== O || e[22] !== me || e[23] !== T || e[24] !== j ? (_e = (Ke, nt, ze, ct, ht) => {
    if (!G.current) return;
    const xe = G.current,
      lt = xe.frequencyBinCount,
      He = xe.context.sampleRate,
      Ne = new Uint8Array(lt);
    xe.getByteFrequencyData(Ne);
    const tt = I * ct,
      ot = P * ct,
      gt = A * ct,
      pt = M * ct,
      mt = O * ct,
      bt = tt + ot,
      It = c ?? Math.floor((nt + ot) / bt),
      Et = It * bt - ot,
      Tt = (nt - Et) / 2;
    if (It <= 0) return;
    const Gt = ie.current ?? ht,
      jt = Math.max(0, ht - Gt);
    ie.current = ht;
    const Ft = Atk(se.current, {
      bins: Ne,
      frequencyBinCount: lt,
      sampleRate: He,
      numBars: It,
      sensitivity: j,
      noiseFloor: T,
      timestamp: ht,
      deltaMs: jt
    });
    se.current = Ft, Ke.clearRect(0, 0, nt, ze), Ke.fillStyle = me();
    for (let Wt = 0; Wt < It; Wt++) {
      const nn = Ft.levels[Wt] ?? 0,
        tn = Tt + Wt * bt,
        gn = Math.max(gt, nn * ze),
        Tn = (ze - gn) / 2;
      fe(Ke, tn, Tn, tt, gn, pt);
    }
    N && mt > 0 && BVr(Ke, nt, ze, mt);
  }, e[15] = c, e[16] = P, e[17] = A, e[18] = M, e[19] = I, e[20] = N, e[21] = O, e[22] = me, e[23] = T, e[24] = j, e[25] = _e) : _e = e[25];
  const Ee = _e;
  let ye;
  e[26] !== c || e[27] !== P || e[28] !== A || e[29] !== M || e[30] !== I || e[31] !== N || e[32] !== O || e[33] !== me || e[34] !== T || e[35] !== $ || e[36] !== j ? (ye = (Ke, nt, ze, ct, ht) => {
    if (!G.current) return;
    const xe = G.current,
      lt = xe.frequencyBinCount,
      He = xe.context.sampleRate,
      Ne = new Uint8Array(lt);
    xe.getByteFrequencyData(Ne);
    const {
        binStart: tt,
        binEnd: ot
      } = zFa(lt, He),
      gt = I * ct,
      pt = P * ct,
      mt = A * ct,
      bt = M * ct,
      It = O * ct,
      Et = gt + pt,
      Tt = c ?? Math.floor((nt + pt) / Et),
      Gt = Tt * Et - pt,
      jt = (nt - Gt) / 2;
    if (Tt <= 0) return;
    Ke.clearRect(0, 0, nt, ze), Ke.fillStyle = me();
    let Ft = 0,
      Wt = 0,
      nn = 0;
    for (let di = tt; di <= ot; di++) {
      const Vn = Ne[di] / 255;
      Ft = Ft + Vn * Vn, Vn > Wt && (Wt = Vn), nn++;
    }
    const gn = (nn > 0 ? Math.sqrt(Ft / nn) : 0) * .7 + Wt * .3;
    ee.current.length !== Tt && (ee.current = Array.from({
      length: Tt
    }, Otk), te.current = 0, ie.current = ht);
    const Tn = ie.current ?? ht,
      In = Math.max(0, ht - Tn);
    ie.current = ht;
    let en;
    if (T === "adaptive") {
      const di = nUp(re.current, {
        rawLevel: gn,
        timestamp: ht,
        deltaMs: In
      });
      re.current = di, en = iUp({
        rawLevel: gn,
        floor: di.floor
      }) * j;
    } else en = Math.max(0, gn - AUp) * j * RUp;
    const wn = Math.min(1, Math.max(UVr, en)),
      fn = te.current + $ * ct * In / 1e3 / Math.max(Et, 1),
      xn = Math.floor(fn);
    if (te.current = fn - xn, xn > 0) {
      for (let di = 0; di < xn; di++) ee.current.push(wn);
      ee.current.length > Tt && ee.current.splice(0, ee.current.length - Tt);
    } else ee.current.length > 0 && (ee.current[ee.current.length - 1] = wn);
    for (let di = 0; di < Tt; di++) {
      const Vn = ee.current[di] ?? UVr,
        Ti = jt + di * Et,
        hi = Math.max(mt, Vn * ze),
        Ai = (ze - hi) / 2;
      fe(Ke, Ti, Ai, gt, hi, bt);
    }
    N && It > 0 && BVr(Ke, nt, ze, It);
  }, e[26] = c, e[27] = P, e[28] = A, e[29] = M, e[30] = I, e[31] = N, e[32] = O, e[33] = me, e[34] = T, e[35] = $, e[36] = j, e[37] = ye) : ye = e[37];
  const Te = ye;
  let Ce;
  e[38] !== c || e[39] !== P || e[40] !== A || e[41] !== M || e[42] !== I || e[43] !== N || e[44] !== O || e[45] !== me ? (Ce = (Ke, nt, ze, ct) => {
    const ht = I * ct,
      xe = P * ct,
      lt = A * ct,
      He = M * ct,
      Ne = O * ct,
      tt = ht + xe,
      ot = c ?? Math.floor((nt + xe) / tt),
      gt = ot * tt - xe,
      pt = (nt - gt) / 2;
    Ke.clearRect(0, 0, nt, ze), Ke.fillStyle = me();
    const mt = (ze - lt) / 2;
    for (let bt = 0; bt < ot; bt++) {
      const It = pt + bt * tt;
      fe(Ke, It, mt, ht, lt, He);
    }
    N && Ne > 0 && BVr(Ke, nt, ze, Ne);
  }, e[38] = c, e[39] = P, e[40] = A, e[41] = M, e[42] = I, e[43] = N, e[44] = O, e[45] = me, e[46] = Ce) : Ce = e[46];
  const De = Ce;
  let Re;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (Re = () => {
    ee.current = [], te.current = 0, ie.current = null, se.current = null;
  }, e[47] = Re) : Re = e[47];
  let Me;
  e[48] !== P || e[49] !== I || e[50] !== k || e[51] !== n ? (Me = [k, n, I, P], e[48] = P, e[49] = I, e[50] = k, e[51] = n, e[52] = Me) : Me = e[52], FVr(Re, Me);
  let Fe, we;
  e[53] !== W || e[54] !== H || e[55] !== n ? (Fe = () => {
    if (!n) return;
    const Ke = Mtk(),
      nt = Ke.context;
    let ze, ct;
    try {
      ze = nt.createAnalyser(), ze.fftSize = W, ze.smoothingTimeConstant = H, ct = nt.createMediaStreamSource(n), ct.connect(ze);
    } catch (ht) {
      const xe = ht;
      throw Ke.release(), xe;
    }
    return G.current = ze, () => {
      ct.disconnect(), ze.disconnect(), Ke.release(), G.current = null, re.current = null, se.current = null;
    };
  }, we = [n, W, H], e[53] = W, e[54] = H, e[55] = n, e[56] = Fe, e[57] = we) : (Fe = e[56], we = e[57]), FVr(Fe, we);
  let $e, Le;
  e[58] !== Ee || e[59] !== Te || e[60] !== ge || e[61] !== De || e[62] !== w || e[63] !== k || e[64] !== n ? ($e = () => {
    const Ke = z.current,
      nt = K.current;
    if (!Ke || !nt) return;
    const ze = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      ct = Ke.getContext("2d");
    if (!ct) return;
    const ht = () => {
        const It = nt.getBoundingClientRect(),
          Et = window.devicePixelRatio || 1,
          Tt = Math.max(0, Math.round(It.width * Et)),
          Gt = Math.max(0, Math.round(It.height * Et)),
          jt = Ke.width !== Tt || Ke.height !== Gt;
        return jt && (Ke.width = Tt, Ke.height = Gt), Ke.style.width = `${It.width}px`, Ke.style.height = `${It.height}px`, {
          width: Ke.width,
          height: Ke.height,
          dpr: Et,
          resized: jt
        };
      },
      {
        width: xe,
        height: lt,
        dpr: He
      } = ht();
    let Ne = xe,
      tt = lt,
      ot = He;
    const gt = ze || !n && w === "static",
      pt = It => {
        if (!(Ne === 0 || tt === 0)) {
          if (gt) {
            De(ct, Ne, tt, ot);
            return;
          }
          if (n && G.current) {
            if (k === "scroll") {
              Te(ct, Ne, tt, ot, It);
              return;
            }
            Ee(ct, Ne, tt, ot, It);
            return;
          }
          ge(ct, Ne, tt, ot, It);
        }
      },
      mt = new ResizeObserver(() => {
        const It = ht();
        Ne = It.width, tt = It.height, ot = It.dpr, It.resized && pt(performance.now());
      });
    if (mt.observe(nt), gt) return pt(0), () => mt.disconnect();
    const bt = It => {
      pt(It), Y.current = requestAnimationFrame(bt);
    };
    return Y.current = requestAnimationFrame(bt), () => {
      mt.disconnect(), Y.current !== void 0 && cancelAnimationFrame(Y.current);
    };
  }, Le = [n, w, k, Ee, Te, ge, De], e[58] = Ee, e[59] = Te, e[60] = ge, e[61] = De, e[62] = w, e[63] = k, e[64] = n, e[65] = $e, e[66] = Le) : ($e = e[65], Le = e[66]), FVr($e, Le);
  const qe = typeof U == "number" ? `${U}px` : U;
  let Ue;
  e[67] !== c || e[68] !== P || e[69] !== I || e[70] !== S || e[71] !== qe ? (Ue = yr({
    rootClass: "ui-voice-waveform",
    stylexStyles: [YFa.base, c === void 0 ? null : YFa.fixed(c * I + (c - 1) * P)],
    className: S,
    style: {
      height: qe
    }
  }), e[67] = c, e[68] = P, e[69] = I, e[70] = S, e[71] = qe, e[72] = Ue) : Ue = e[72];
  const Pe = Ue;
  let Oe;
  e[73] === Symbol.for("react.memo_cache_sentinel") ? (Oe = {
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d"
  }, e[73] = Oe) : Oe = e[73];
  const Je = Oe;
  let it;
  e[74] === Symbol.for("react.memo_cache_sentinel") ? (it = fUp("canvas", {
    ref: z,
    className: Je.className,
    style: Je.style
  }), e[74] = it) : it = e[74];
  let rt;
  return e[75] !== Pe.className || e[76] !== Pe.style ? (rt = fUp("div", {
    ref: K,
    "aria-hidden": "true",
    className: Pe.className,
    style: Pe.style,
    children: it
  }), e[75] = Pe.className, e[76] = Pe.style, e[77] = rt) : rt = e[77], rt;
}
function Otk() {
  return UVr;
}
function Ftk(t, e, n, i, r, s) {
  const o = Math.min(s, i / 2, r / 2);
  t.beginPath(), t.moveTo(e + o, n), t.lineTo(e + i - o, n), t.quadraticCurveTo(e + i, n, e + i, n + o), t.lineTo(e + i, n + r - o), t.quadraticCurveTo(e + i, n + r, e + i - o, n + r), t.lineTo(e + o, n + r), t.quadraticCurveTo(e, n + r, e, n + r - o), t.lineTo(e, n + o), t.quadraticCurveTo(e, n, e + o, n), t.closePath(), t.fill();
}
var gUp,
  YFa,
  vUp,
  _Up,
  bUp,
  yUp,
  SUp,
  kUp,
  wUp,
  CUp,
  TUp,
  EUp,
  IUp,
  xUp,
  AUp,
  RUp,
  UVr,
  PUp = L({
    "VoiceWaveform.js"() {
      "use strict";

      E(), lUp(), Rtk(), Dtk(), Zu(), gUp = {
        kmuXW: "ui-2lah0s",
        $$css: !0
      }, YFa = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        fixed: t => [gUp, {
          kzqmXN: t != null ? "ui-5lhr3w" : t,
          $$css: !0
        }, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }]
      }, vUp = 1, _Up = 1, bUp = 1, yUp = 2, SUp = 40, kUp = 16, wUp = 1, CUp = "spectrum", TUp = "simulated", EUp = 56, IUp = .8, xUp = 256, AUp = .08, RUp = 2.2, UVr = .04;
    }
  });
import { jsx as WT, jsxs as Gst, Fragment as XFa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as KGe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Btk, use as Utk, useId as MUp, useState as jtk, useLayoutEffect as $tk, useRef as Htk } from "./react-runtime/react/esm-index-production.js";
function Wtk() {
  const t = Utk(t4a);
  if (t === null) throw new Error("VoiceCallTray.Settings must be used within VoiceCallTray");
  return t;
}
function AGt(t) {
  const e = KGe(7),
    n = t["aria-label"];
  let i;
  e[0] !== n ? (i = WT(to, {
    title: n
  }), e[0] = n, e[1] = i) : i = e[1];
  let r;
  e[2] !== t ? (r = WT(co, {
    ...t
  }), e[2] = t, e[3] = r) : r = e[3];
  let s;
  return e[4] !== i || e[5] !== r ? (s = WT(Cs, {
    content: i,
    placement: "top",
    children: r
  }), e[4] = i, e[5] = r, e[6] = s) : s = e[6], s;
}
function DUp(t) {
  const e = KGe(3),
    {
      rootStyle: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = WT(gi.Root, {
    "aria-label": "Voice chat",
    "data-component": "voice-call-tray",
    enableKeyboardNavigation: !1,
    rootStyle: n,
    size: "content",
    children: i
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function Gtk(t) {
  const e = KGe(8),
    {
      message: n,
      onDismiss: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = WT(gi.HeaderTitle, {
    tone: "muted",
    children: "Voice chat"
  }), e[0] = r) : r = e[0];
  let s;
  e[1] !== n ? (s = Gst(gi.HeaderContent, {
    children: [r, WT(gi.HeaderDescription, {
      children: n
    })]
  }), e[1] = n, e[2] = s) : s = e[2];
  let o;
  e[3] !== i ? (o = WT(gi.HeaderTrailing, {
    children: WT(gi.HeaderCloseButton, {
      "aria-label": "Dismiss",
      onClick: i
    })
  }), e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o ? (a = WT(DUp, {
    children: Gst(gi.Header, {
      children: [s, o]
    })
  }), e[5] = s, e[6] = o, e[7] = a) : a = e[7], a;
}
function qtk(t) {
  const e = KGe(48),
    {
      appearance: n,
      call: i,
      audio: r,
      tray: s,
      onTrayChange: o,
      onMutedChange: a,
      onHangUp: l,
      onOpenTranscript: c,
      settings: u
    } = t,
    d = MUp(),
    h = s === "settings";
  let p;
  e[0] !== n ? (p = LVr(n), e[0] = n, e[1] = p) : p = e[1];
  let f;
  e[2] !== i.connectedAtMs || e[3] !== i.phase ? (f = i.phase === "live" ? WT(Jt, {
    color: "tertiary",
    children: WT(fSi, {
      connectedAtMs: i.connectedAtMs
    })
  }) : null, e[2] = i.connectedAtMs, e[3] = i.phase, e[4] = f) : f = e[4];
  let g;
  e[5] !== f ? (g = WT(gi.Header, {
    paddingBottom: !1,
    children: WT(gi.HeaderContent, {
      children: Gst(gi.HeaderTitle, {
        tone: "muted",
        children: ["Voice chat", f]
      })
    })
  }), e[5] = f, e[6] = g) : g = e[6];
  let _;
  e[7] !== r || e[8] !== i ? (_ = WT(ztk, {
    audio: r,
    call: i
  }), e[7] = r, e[8] = i, e[9] = _) : _ = e[9];
  const b = h ? JFa : jVr,
    y = h ? d : void 0,
    S = u === void 0;
  let k;
  e[10] !== o || e[11] !== h ? (k = () => o(h ? "closed" : "settings"), e[10] = o, e[11] = h, e[12] = k) : k = e[12];
  let w;
  e[13] !== h || e[14] !== b || e[15] !== y || e[16] !== S || e[17] !== k ? (w = WT(AGt, {
    ...ETn,
    ...b,
    "aria-controls": y,
    "aria-expanded": h,
    "aria-label": "Settings",
    disabled: S,
    icon: "settings-gear",
    onClick: k
  }), e[13] = h, e[14] = b, e[15] = y, e[16] = S, e[17] = k, e[18] = w) : w = e[18];
  const T = c === void 0;
  let I;
  e[19] !== c || e[20] !== T ? (I = WT(AGt, {
    ...ETn,
    ...jVr,
    "aria-label": "View transcript",
    disabled: T,
    icon: "chat-bubble-ellipsis",
    onClick: c
  }), e[19] = c, e[20] = T, e[21] = I) : I = e[21];
  let A;
  e[22] !== i.muted || e[23] !== a ? (A = WT(QFa, {
    muted: i.muted,
    onMutedChange: a
  }), e[22] = i.muted, e[23] = a, e[24] = A) : A = e[24];
  let P;
  e[25] !== l ? (P = WT(AGt, {
    ...ETn,
    "aria-label": "Hang up",
    icon: "x",
    onClick: l,
    rootStyle: $Vr.hangUp,
    tone: "danger",
    variant: "primary"
  }), e[25] = l, e[26] = P) : P = e[26];
  let M;
  e[27] !== I || e[28] !== A || e[29] !== P || e[30] !== w ? (M = Gst("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa",
    children: [w, I, A, P]
  }), e[27] = I, e[28] = A, e[29] = P, e[30] = w, e[31] = M) : M = e[31];
  let N;
  e[32] !== M || e[33] !== _ ? (N = WT("div", {
    className: "ui-1m31zm8",
    children: WT(gi.Rows, {
      children: WT(gi.Row, {
        "data-component": "voice-call-row",
        label: _,
        meta: M
      })
    })
  }), e[32] = M, e[33] = _, e[34] = N) : N = e[34];
  let O;
  e[35] !== n || e[36] !== u || e[37] !== d || e[38] !== h ? (O = h && u !== void 0 ? WT("div", {
    className: "ui-78zum5 ui-dt5ytf ui-h8yej3 ui-13ly8rp ui-1px5tkr ui-20eq2h ui-t8cgyo ui-13fuv20 ui-13y062f ui-y2baxf ui-1wd3ewq",
    "data-component": "voice-call-settings",
    id: d,
    children: WT("div", {
      className: "ui-rvj5dj ui-1n32h3k ui-6s0dn4 ui-amitd3 ui-9f619 ui-h8yej3 ui-uw4p4q ui-1pzdu40 ui-79aity ui-y3jwiz ui-v853mj ui-1tlft3r",
      children: WT(t4a.Provider, {
        value: n,
        children: u
      })
    })
  }) : null, e[35] = n, e[36] = u, e[37] = d, e[38] = h, e[39] = O) : O = e[39];
  let U;
  e[40] !== N || e[41] !== O || e[42] !== s ? (U = WT(gi.Fill, {
    children: Gst("div", {
      className: "ui-78zum5 ui-dt5ytf",
      "data-view": s,
      children: [N, O]
    })
  }), e[40] = N, e[41] = O, e[42] = s, e[43] = U) : U = e[43];
  let j;
  return e[44] !== p || e[45] !== U || e[46] !== g ? (j = Gst(DUp, {
    rootStyle: p,
    children: [g, U]
  }), e[44] = p, e[45] = U, e[46] = g, e[47] = j) : j = e[47], j;
}
function ztk(t) {
  const e = KGe(4),
    {
      call: n,
      audio: i
    } = t,
    r = n.muted ? void 0 : i?.microphone;
  let s;
  return e[0] !== i || e[1] !== n.phase || e[2] !== r ? (s = WT("div", {
    className: "ui-78zum5 ui-6s0dn4",
    "data-component": "voice-call-line",
    children: WT("span", {
      className: "ui-1n2onr6 ui-78zum5 ui-6s0dn4 ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-4m7ku4 ui-1qx5ct2",
      "data-component": "voice-call-waveform",
      children: n.phase === "live" ? Gst(XFa, {
        children: [WT("span", {
          className: "ui-10l6tqk ui-10a8y8t ui-78zum5 ui-6s0dn4 ui-197sbye",
          children: WT(TTn, {
            ...e4a,
            barHeight: OUp,
            ...(i === void 0 ? {} : {
              stream: i.speaker
            })
          })
        }), WT("span", {
          className: "ui-10l6tqk ui-10a8y8t ui-78zum5 ui-6s0dn4 ui-pk2tj9",
          children: WT(TTn, {
            ...e4a,
            barHeight: FUp,
            noiseFloor: "adaptive",
            ...(r === void 0 ? {} : {
              stream: r
            })
          })
        })]
      }) : WT(Ig, {
        "aria-label": "Connecting\u2026",
        indeterminate: !0,
        variant: "bar"
      })
    })
  }), e[0] = i, e[1] = n.phase, e[2] = r, e[3] = s) : s = e[3], s;
}
function QFa(t) {
  const e = KGe(12),
    {
      muted: n,
      onMutedChange: i,
      size: r
    } = t,
    s = r === void 0 ? ETn.size : r,
    o = n ? JFa : jVr,
    a = n ? "Unmute" : "Mute";
  let l;
  e[0] !== n ? (l = n ? WT(Kek, {}) : "mic", e[0] = n, e[1] = l) : l = e[1];
  let c;
  e[2] !== n || e[3] !== i ? (c = () => i(!n), e[2] = n, e[3] = i, e[4] = c) : c = e[4];
  let u;
  return e[5] !== n || e[6] !== s || e[7] !== o || e[8] !== a || e[9] !== l || e[10] !== c ? (u = WT(AGt, {
    ...ETn,
    ...o,
    "aria-label": a,
    "aria-pressed": n,
    icon: l,
    onClick: c,
    size: s
  }), e[5] = n, e[6] = s, e[7] = o, e[8] = a, e[9] = l, e[10] = c, e[11] = u) : u = e[11], u;
}
function ZFa(t) {
  const e = KGe(19),
    {
      name: n,
      value: i,
      options: r,
      onValueChange: s,
      onOpenChange: o
    } = t,
    a = Wtk(),
    l = MUp();
  let c;
  e[0] !== l || e[1] !== n ? (c = WT(Jt, {
    id: l,
    size: "md",
    children: n
  }), e[0] = l, e[1] = n, e[2] = c) : c = e[2];
  let u;
  e[3] !== a ? (u = LVr(a), e[3] = a, e[4] = u) : u = e[4];
  let d;
  e[5] !== u ? (d = [u, $Vr.menuInk], e[5] = u, e[6] = d) : d = e[6];
  let h;
  e[7] !== s ? (h = g => {
    g !== null && s(g);
  }, e[7] = s, e[8] = h) : h = e[8];
  let p;
  e[9] !== l || e[10] !== o || e[11] !== r || e[12] !== d || e[13] !== h || e[14] !== i ? (p = WT(F1, {
    "aria-labelledby": l,
    collisionSide: "none",
    contentStyle: d,
    hug: !1,
    onOpenChange: o,
    onValueChange: h,
    options: r,
    placement: "bottom-end",
    rootStyle: $Vr.select,
    size: "lg",
    value: i
  }), e[9] = l, e[10] = o, e[11] = r, e[12] = d, e[13] = h, e[14] = i, e[15] = p) : p = e[15];
  let f;
  return e[16] !== c || e[17] !== p ? (f = Gst(XFa, {
    children: [c, p]
  }), e[16] = c, e[17] = p, e[18] = f) : f = e[18], f;
}
function wSi(t) {
  t.stopPropagation();
}
function NUp(t) {
  (t.key === "Enter" || t.key === " ") && t.stopPropagation();
}
function Vtk(t) {
  const e = KGe(4),
    [n, i] = jtk(!1);
  let r;
  e[0] !== t.current ? (r = () => {
    const o = t.current?.closest('[role="option"]');
    if (o == null) return;
    const a = () => i(o.tabIndex === 0);
    a();
    const l = new MutationObserver(a);
    return l.observe(o, {
      attributes: !0,
      attributeFilter: ["tabindex"]
    }), () => l.disconnect();
  }, e[0] = t.current, e[1] = r) : r = e[1];
  let s;
  return e[2] !== t ? (s = [t], e[2] = t, e[3] = s) : s = e[3], $tk(r, s), n;
}
function Ktk(t) {
  const e = KGe(7),
    {
      label: n,
      isSounding: i,
      onPress: r
    } = t,
    s = Htk(null),
    o = Vtk(s),
    a = i ? `Stop the ${n} preview` : `Play the ${n} preview`,
    l = i ? "pause" : "play";
  let c;
  e[0] !== r ? (c = h => {
    h.preventDefault(), wSi(h), r();
  }, e[0] = r, e[1] = c) : c = e[1];
  const u = o ? 0 : -1;
  let d;
  return e[2] !== a || e[3] !== l || e[4] !== c || e[5] !== u ? (d = WT(AGt, {
    "aria-label": a,
    icon: l,
    onClick: c,
    onKeyDown: NUp,
    onKeyUp: NUp,
    onMouseDown: wSi,
    onMouseUp: wSi,
    onPointerDown: wSi,
    onPointerUp: wSi,
    ref: s,
    size: "sm",
    tabIndex: u
  }), e[2] = a, e[3] = l, e[4] = c, e[5] = u, e[6] = d) : d = e[6], d;
}
function Ytk(t) {
  const e = KGe(39),
    {
      settings: n,
      onChange: i,
      voices: r,
      speeds: s,
      languages: o,
      preview: a,
      defaultVoiceId: l
    } = t;
  let c;
  e[0] !== a ? (c = a && (k => {
    k || a.stop();
  }), e[0] = a, e[1] = c) : c = e[1];
  let u;
  e[2] !== i || e[3] !== n ? (u = k => i({
    ...n,
    voiceId: k
  }), e[2] = i, e[3] = n, e[4] = u) : u = e[4];
  let d;
  if (e[5] !== l || e[6] !== a || e[7] !== r) {
    let k;
    e[9] !== l || e[10] !== a ? (k = w => ({
      value: w.id,
      label: w.label,
      ...(w.id === l && {
        labelMeta: "Default"
      }),
      ...(a && {
        trailing: WT(Ktk, {
          isSounding: a.soundingVoiceId === w.id,
          label: w.label,
          onPress: () => a.toggle(w.id)
        })
      })
    }), e[9] = l, e[10] = a, e[11] = k) : k = e[11], d = r.map(k), e[5] = l, e[6] = a, e[7] = r, e[8] = d;
  } else d = e[8];
  let h;
  e[12] !== n.voiceId || e[13] !== c || e[14] !== u || e[15] !== d ? (h = WT(ZFa, {
    name: "Voice",
    onOpenChange: c,
    onValueChange: u,
    options: d,
    value: n.voiceId
  }), e[12] = n.voiceId, e[13] = c, e[14] = u, e[15] = d, e[16] = h) : h = e[16];
  let p;
  e[17] !== i || e[18] !== n ? (p = k => i({
    ...n,
    speed: k
  }), e[17] = i, e[18] = n, e[19] = p) : p = e[19];
  let f;
  e[20] !== s ? (f = s.map(Qtk), e[20] = s, e[21] = f) : f = e[21];
  let g;
  e[22] !== n.speed || e[23] !== p || e[24] !== f ? (g = WT(ZFa, {
    name: "Speed",
    onValueChange: p,
    options: f,
    value: n.speed
  }), e[22] = n.speed, e[23] = p, e[24] = f, e[25] = g) : g = e[25];
  let _;
  e[26] !== i || e[27] !== n ? (_ = k => i({
    ...n,
    language: k
  }), e[26] = i, e[27] = n, e[28] = _) : _ = e[28];
  let b;
  e[29] !== o ? (b = o.map(Xtk), e[29] = o, e[30] = b) : b = e[30];
  let y;
  e[31] !== n.language || e[32] !== _ || e[33] !== b ? (y = WT(ZFa, {
    name: "Language",
    onValueChange: _,
    options: b,
    value: n.language
  }), e[31] = n.language, e[32] = _, e[33] = b, e[34] = y) : y = e[34];
  let S;
  return e[35] !== y || e[36] !== h || e[37] !== g ? (S = Gst(XFa, {
    children: [h, g, y]
  }), e[35] = y, e[36] = h, e[37] = g, e[38] = S) : S = e[38], S;
}
function Xtk(t) {
  return {
    value: t.id,
    label: t.label
  };
}
function Qtk(t) {
  return {
    value: t.value,
    label: t.label
  };
}
var ETn,
  JFa,
  jVr,
  LUp,
  OUp,
  FUp,
  e4a,
  $Vr,
  t4a,
  HVr,
  n4a = L({
    "VoiceCallTray.js"() {
      "use strict";

      E(), yWt(), SVr(), Yek(), qFa(), tL(), nL(), Ob(), PUp(), N0t(), xjt(), ETn = {
        rounded: !0,
        size: "xl"
      }, JFa = {
        variant: "secondary",
        tone: "accent"
      }, jVr = {
        variant: "secondary"
      }, LUp = 20, OUp = 3, FUp = 0, e4a = {
        barColor: "var(--voice-call-agent-ink)",
        barGap: 4,
        barRadius: 9999,
        barWidth: 3,
        fadeEdges: !1,
        fallback: "static",
        height: LUp,
        mode: "spectrum",
        sensitivity: .9
      }, $Vr = {
        hangUp: {
          kWkggS: "ui-1n83j5j ui-r6g2hh",
          kMwMTN: "ui-78ffna ui-6o40cr",
          $$css: !0
        },
        select: {
          kaIpWk: "ui-1m7fhj7",
          kVAM5u: "ui-1ij97r5",
          $$css: !0
        },
        menuInk: {
          "--cursor-text-primary": "ui-y2baxf",
          $$css: !0
        }
      }, t4a = Btk(null), HVr = Object.assign(qtk, {
        Settings: Ytk
      });
    }
  });
import { jsx as Hwt, jsxs as i4a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ztk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function BUp(t) {
  const e = Ztk(25),
    {
      agentName: n,
      connectedAtMs: i,
      muted: r,
      onMutedChange: s,
      onReturn: o,
      returnLink: a,
      onHangUp: l
    } = t;
  let c;
  e[0] !== n ? (c = n.trim() || "New Agent", e[0] = n, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] !== o || e[3] !== a ? (d = a !== void 0 ? {
    nativeButton: !1,
    render: a
  } : o !== void 0 ? {
    onClick: o
  } : void 0, e[2] = o, e[3] = a, e[4] = d) : d = e[4];
  const h = d;
  let p;
  e[5] !== i ? (p = i === void 0 ? null : Hwt(Jt, {
    color: "tertiary",
    children: Hwt(fSi, {
      connectedAtMs: i
    })
  }), e[5] = i, e[6] = p) : p = e[6];
  let f;
  e[7] !== u || e[8] !== p ? (f = Hwt(gi.HeaderContent, {
    children: Hwt(gi.HeaderTitle, {
      truncate: !0,
      children: i4a("span", {
        className: "ui-3nfvp2 ui-1pha0wt ui-pkkfsy ui-euugli",
        children: ["Voice chat with ", u, p]
      })
    })
  }), e[7] = u, e[8] = p, e[9] = f) : f = e[9];
  let g;
  e[10] !== r || e[11] !== s ? (g = Hwt(QFa, {
    muted: r,
    onMutedChange: s,
    size: "sm"
  }), e[10] = r, e[11] = s, e[12] = g) : g = e[12];
  let _;
  e[13] !== l ? (_ = l === void 0 ? null : Hwt(AGt, {
    "aria-label": "Hang up",
    icon: "x",
    onClick: l,
    rounded: !0,
    size: "sm",
    tone: "danger",
    variant: "secondary"
  }), e[13] = l, e[14] = _) : _ = e[14];
  let b;
  e[15] !== u || e[16] !== h ? (b = h === void 0 ? null : Hwt(Fn, {
    ...h,
    "aria-label": `Return to the voice chat with ${u}`,
    size: "sm",
    variant: "secondary",
    children: "Return"
  }), e[15] = u, e[16] = h, e[17] = b) : b = e[17];
  let y;
  e[18] !== g || e[19] !== _ || e[20] !== b ? (y = i4a(gi.HeaderTrailing, {
    children: [g, _, b]
  }), e[18] = g, e[19] = _, e[20] = b, e[21] = y) : y = e[21];
  let S;
  return e[22] !== f || e[23] !== y ? (S = Hwt(gi.Root, {
    "aria-label": "Voice chat",
    "data-component": "realtime-voice-return",
    enableKeyboardNavigation: !1,
    role: "region",
    size: "content",
    children: i4a(gi.Header, {
      children: [f, y]
    })
  }), e[22] = f, e[23] = y, e[24] = S) : S = e[24], S;
}
var Jtk = L({
  "VoiceCallReturnTray.js"() {
    "use strict";

    E(), yWt(), SVr(), n4a(), Ob(), Sw();
  }
});
import { jsx as r4a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as enk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as tnk } from "./react-runtime/react/esm-index-production.js";
function UUp(t) {
  const e = enk(13),
    {
      state: n,
      inHeaderTray: i,
      onDismissFailure: r,
      children: s
    } = t,
    o = i === void 0 ? !1 : i;
  if (n.phase === "idle") return null;
  let a;
  e[0] !== o ? (a = (d, h, p) => o ? r4a(I6a, {
    motion: h ? "default" : "suppressed",
    trigger: null,
    visible: !0,
    children: p
  }, d) : r4a(tnk, {
    children: p
  }, d), e[0] = o, e[1] = a) : a = e[1];
  const l = a;
  if (n.phase === "failed") {
    let d;
    e[2] !== r || e[3] !== n.message ? (d = r4a(Gtk, {
      message: n.message,
      onDismiss: r
    }), e[2] = r, e[3] = n.message, e[4] = d) : d = e[4];
    let h;
    return e[5] !== l || e[6] !== d ? (h = l("failed", !1, d), e[5] = l, e[6] = d, e[7] = h) : h = e[7], h;
  }
  const c = n.phase === "connecting";
  let u;
  return e[8] !== s || e[9] !== l || e[10] !== n || e[11] !== c ? (u = l(n.callId, c, s(n)), e[8] = s, e[9] = l, e[10] = n, e[11] = c, e[12] = u) : u = e[12], u;
}
var nnk = L({
  "VoiceCallStateTray.js"() {
    "use strict";

    E(), x6a(), n4a();
  }
});
import { jsx as npe, jsxs as CSi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ITn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as ink } from "./react-runtime/react/esm-index-production.js";
function rnk(t) {
  const e = ITn(18),
    {
      appearance: n,
      status: i,
      startedLabel: r,
      onCopyTranscriptId: s,
      children: o
    } = t;
  let a;
  e[0] !== n ? (a = yn(WVr.panel, LVr(n)), e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = npe(Jt, {
    as: "h2",
    size: "lg",
    weight: "semibold",
    children: "Voice call"
  }), e[2] = l) : l = e[2];
  let c;
  e[3] !== i ? (c = npe(h8p, {
    status: i
  }), e[3] = i, e[4] = c) : c = e[4];
  let u;
  e[5] !== r || e[6] !== c ? (u = CSi("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-11twubx ui-euugli",
    children: [l, CSi(Jt, {
      color: "tertiary",
      "data-component": "voice-call-transcript-timing",
      size: "md",
      children: [r, " \xB7 ", c]
    })]
  }), e[5] = r, e[6] = c, e[7] = u) : u = e[7];
  let d;
  e[8] !== s ? (d = s === void 0 ? null : CSi(mn, {
    children: [npe(mn.Trigger, {
      children: npe(co, {
        "aria-label": "Transcript actions",
        icon: "ellipsis"
      })
    }), npe(mn.Content, {
      "aria-label": "Transcript actions",
      placement: "bottom-end",
      children: npe(mn.Item, {
        leading: npe($t, {
          name: "hash"
        }),
        onSelect: s,
        children: "Copy Transcript ID"
      })
    })]
  }), e[8] = s, e[9] = d) : d = e[9];
  let h;
  e[10] !== u || e[11] !== d ? (h = CSi("div", {
    className: "ui-78zum5 ui-1cy8zhl ui-ehausa ui-t9g0qb ui-10cfkro ui-usxwy5 ui-193t4r6",
    children: [u, d]
  }), e[10] = u, e[11] = d, e[12] = h) : h = e[12];
  let p;
  return e[13] !== o || e[14] !== i.phase || e[15] !== a || e[16] !== h ? (p = CSi("div", {
    ...a,
    "data-call-phase": i.phase,
    "data-component": "voice-call-transcript-panel",
    children: [h, o]
  }), e[13] = o, e[14] = i.phase, e[15] = a, e[16] = h, e[17] = p) : p = e[17], p;
}
function snk() {
  const t = ITn(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = npe("div", {
    className: "ui-1t8xvyj ui-10cfkro ui-193t4r6 ui-t8cgyo ui-13fuv20 ui-13y062f",
    "data-component": "voice-call-transcript-empty",
    children: npe(Jt, {
      color: "tertiary",
      size: "md",
      children: "Nothing was said on this call."
    })
  }), t[0] = e) : e = t[0], e;
}
function onk(t) {
  const e = ITn(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = npe("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-2lwn1j ui-y3j6vt ui-t8cgyo ui-13fuv20 ui-13y062f",
    "data-component": "voice-call-turns",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function ank() {
  const t = ITn(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = npe(Jt, {
    "aria-label": "Voice chat transcript",
    color: "secondary",
    role: "log",
    rootStyle: WVr.empty,
    size: "sm",
    children: "No speech transcribed yet"
  }), t[0] = e) : e = t[0], e;
}
function lnk({
  itemId: t,
  speaker: e,
  text: n
}) {
  const i = [t];
  return e === "user" ? {
    kind: "human",
    rowId: t,
    sourceIds: i,
    entry: {
      kind: "human",
      id: t,
      sourceIds: i,
      message: {
        text: n
      }
    }
  } : {
    kind: "assistantMarkdown",
    rowId: t,
    sourceIds: i,
    entry: {
      kind: "assistantMarkdown",
      id: t,
      sourceIds: i,
      markdown: n
    }
  };
}
function cnk(t) {
  const e = ITn(4),
    {
      heightPx: n
    } = t;
  let i;
  e[0] !== n ? (i = yn(WVr.pending(n)), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i ? (r = npe("div", {
    "aria-hidden": "true",
    ...i
  }), e[2] = i, e[3] = r) : r = e[3], r;
}