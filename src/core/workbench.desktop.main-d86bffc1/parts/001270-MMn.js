function MMn(e) {
  const t = pNv(78),
    {
      stream: n,
      mode: i,
      fallback: r,
      noiseFloor: s,
      barWidth: o,
      barHeight: a,
      barGap: c,
      barCount: l,
      barRadius: u,
      barColor: h,
      fadeEdges: p,
      fadeWidth: g,
      height: f,
      sensitivity: v,
      scrollSpeed: b,
      smoothingTimeConstant: y,
      fftSize: w,
      className: E
    } = e,
    x = i === void 0 ? PTu : i,
    A = r === void 0 ? LTu : r,
    M = s === void 0 ? "fixed" : s,
    D = o === void 0 ? ETu : o,
    L = a === void 0 ? ITu : a,
    O = c === void 0 ? xTu : c,
    F = u === void 0 ? ATu : u,
    H = p === void 0 ? !0 : p,
    B = g === void 0 ? MTu : g,
    G = f === void 0 ? RTu : f,
    j = v === void 0 ? DTu : v,
    q = b === void 0 ? NTu : b,
    z = y === void 0 ? OTu : y,
    Y = w === void 0 ? FTu : w,
    Z = Q_e(null),
    X = Q_e(null),
    K = Q_e(null),
    Q = Q_e(void 0),
    te = Q_e(0);
  let ee;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (ee = [], t[0] = ee) : ee = t[0];
  const ne = Q_e(ee),
    oe = Q_e(0),
    ce = Q_e(null),
    le = Q_e(null),
    ue = Q_e(null),
    de = Q_e(null),
    pe = Q_e(null);
  let fe;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (fe = () => {
    de.current = null;
  }, t[1] = fe) : fe = t[1];
  const me = fe;
  let Ce, ye;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (Ce = () => {
    const Ht = X.current;
    if (!Ht) return;
    const Pt = Ht.ownerDocument.createElement("span");
    Pt.ariaHidden = "true", Pt.style.visibility = "hidden", Pt.style.position = "absolute", Pt.style.pointerEvents = "none", Ht.appendChild(Pt), pe.current = Pt;
    const Kt = ["class", "style", "data-theme", "data-color-theme", "data-vscode-theme-id", "data-vscode-theme-kind", "data-vscode-theme-name"],
      gt = new MutationObserver(() => {
        me();
      });
    gt.observe(Ht.ownerDocument.documentElement, {
      attributes: !0,
      attributeFilter: Kt
    }), Ht.ownerDocument.body && gt.observe(Ht.ownerDocument.body, {
      attributes: !0,
      attributeFilter: Kt
    });
    const st = Ht.ownerDocument.defaultView?.matchMedia("(prefers-color-scheme: dark)"),
      tt = () => {
        me();
      };
    return st?.addEventListener("change", tt), () => {
      st?.removeEventListener("change", tt), gt.disconnect(), pe.current === Pt && (pe.current = null), Pt.remove();
    };
  }, ye = [me], t[2] = Ce, t[3] = ye) : (Ce = t[2], ye = t[3]), $4i(Ce, ye);
  let ke;
  t[4] !== h ? (ke = () => {
    const Ht = h?.trim() ?? "var(--cursor-icon-secondary)";
    if (!Ht.includes("var(")) return Ht;
    const Pt = de.current;
    if (Pt !== null && Pt.cssColor === Ht) return Pt.resolved;
    const Kt = X.current,
      gt = pe.current;
    if (!Kt || !gt) return "rgb(128, 128, 128)";
    const st = mNv(Kt, gt, Ht);
    return de.current = {
      cssColor: Ht,
      resolved: st
    }, st;
  }, t[4] = h, t[5] = ke) : ke = t[5];
  const Re = ke,
    Ne = fNv;
  let Ke;
  t[6] !== l || t[7] !== O || t[8] !== L || t[9] !== F || t[10] !== D || t[11] !== H || t[12] !== B || t[13] !== Re ? (Ke = (Ht, Pt, Kt, gt, st) => {
    te.current || (te.current = st);
    const St = (st - te.current) / 1e3,
      kt = D * gt,
      bt = O * gt,
      Bt = L * gt,
      Xt = F * gt,
      tn = B * gt,
      ln = kt + bt,
      an = l ?? Math.floor((Pt + bt) / ln),
      pn = an * ln - bt,
      In = (Pt - pn) / 2;
    Ht.clearRect(0, 0, Pt, Kt), Ht.fillStyle = Re();
    const Nn = [];
    for (let Ln = 0; Ln < an; Ln++) {
      const Ni = an <= 1 ? 0 : Ln / (an - 1),
        Hi = Math.sin(Ln * 100) * 1e4,
        Qn = Hi - Math.floor(Hi),
        Bn = Math.sin(St * Math.PI * .5) * .5 + .5,
        Ti = Math.sin(St * Math.PI * 3 + Qn * Math.PI * 2) * .15,
        cr = Math.sin(St * Math.PI * 1.5 + Qn * Math.PI * 4) * .1,
        _r = 1 - Ni * .2;
      let Qr = (Bn + Ti + cr) * _r;
      Qr = Math.max(0, Math.min(1, Qr)), Nn.push(.4 + Qr * .5);
    }
    for (let Ln = 0; Ln < an; Ln++) {
      const Ni = In + Ln * ln,
        Hi = Nn[Ln],
        Qn = Math.max(Bt, Hi * Kt),
        Bn = (Kt - Qn) / 2;
      Ne(Ht, Ni, Bn, kt, Qn, Xt);
    }
    H && tn > 0 && H4i(Ht, Pt, Kt, tn);
  }, t[6] = l, t[7] = O, t[8] = L, t[9] = F, t[10] = D, t[11] = H, t[12] = B, t[13] = Re, t[14] = Ke) : Ke = t[14];
  const qe = Ke;
  let je;
  t[15] !== l || t[16] !== O || t[17] !== L || t[18] !== F || t[19] !== D || t[20] !== H || t[21] !== B || t[22] !== Re || t[23] !== M || t[24] !== j ? (je = (Ht, Pt, Kt, gt, st) => {
    if (!K.current) return;
    const tt = K.current,
      St = tt.frequencyBinCount,
      kt = tt.context.sampleRate,
      bt = new Uint8Array(St);
    tt.getByteFrequencyData(bt);
    const Bt = D * gt,
      Xt = O * gt,
      tn = L * gt,
      ln = F * gt,
      an = B * gt,
      pn = Bt + Xt,
      In = l ?? Math.floor((Pt + Xt) / pn),
      Nn = In * pn - Xt,
      Ln = (Pt - Nn) / 2;
    if (In <= 0) return;
    const Ni = ce.current ?? st,
      Hi = Math.max(0, st - Ni);
    ce.current = st;
    const Qn = cNv(ue.current, {
      bins: bt,
      frequencyBinCount: St,
      sampleRate: kt,
      numBars: In,
      sensitivity: j,
      noiseFloor: M,
      timestamp: st,
      deltaMs: Hi
    });
    ue.current = Qn, Ht.clearRect(0, 0, Pt, Kt), Ht.fillStyle = Re();
    for (let Bn = 0; Bn < In; Bn++) {
      const Ti = Qn.levels[Bn] ?? 0,
        cr = Ln + Bn * pn,
        _r = Math.max(tn, Ti * Kt),
        Qr = (Kt - _r) / 2;
      Ne(Ht, cr, Qr, Bt, _r, ln);
    }
    H && an > 0 && H4i(Ht, Pt, Kt, an);
  }, t[15] = l, t[16] = O, t[17] = L, t[18] = F, t[19] = D, t[20] = H, t[21] = B, t[22] = Re, t[23] = M, t[24] = j, t[25] = je) : je = t[25];
  const it = je;
  let Ge;
  t[26] !== l || t[27] !== O || t[28] !== L || t[29] !== F || t[30] !== D || t[31] !== H || t[32] !== B || t[33] !== Re || t[34] !== M || t[35] !== q || t[36] !== j ? (Ge = (Ht, Pt, Kt, gt, st) => {
    if (!K.current) return;
    const tt = K.current,
      St = tt.frequencyBinCount,
      kt = tt.context.sampleRate,
      bt = new Uint8Array(St);
    tt.getByteFrequencyData(bt);
    const {
        binStart: Bt,
        binEnd: Xt
      } = x8s(St, kt),
      tn = D * gt,
      ln = O * gt,
      an = L * gt,
      pn = F * gt,
      In = B * gt,
      Nn = tn + ln,
      Ln = l ?? Math.floor((Pt + ln) / Nn),
      Ni = Ln * Nn - ln,
      Hi = (Pt - Ni) / 2;
    if (Ln <= 0) return;
    Ht.clearRect(0, 0, Pt, Kt), Ht.fillStyle = Re();
    let Qn = 0,
      Bn = 0,
      Ti = 0;
    for (let gs = Bt; gs <= Xt; gs++) {
      const Er = bt[gs] / 255;
      Qn = Qn + Er * Er, Er > Bn && (Bn = Er), Ti++;
    }
    const _r = (Ti > 0 ? Math.sqrt(Qn / Ti) : 0) * .7 + Bn * .3;
    ne.current.length !== Ln && (ne.current = Array.from({
      length: Ln
    }, gNv), oe.current = 0, ce.current = st);
    const Qr = ce.current ?? st,
      Dr = Math.max(0, st - Qr);
    ce.current = st;
    let si;
    if (M === "adaptive") {
      const gs = dTu(le.current, {
        rawLevel: _r,
        timestamp: st,
        deltaMs: Dr
      });
      le.current = gs, si = hTu({
        rawLevel: _r,
        floor: gs.floor
      }) * j;
    } else si = Math.max(0, _r - BTu) * j * UTu;
    const Pr = Math.min(1, Math.max(W4i, si)),
      Tr = oe.current + q * gt * Dr / 1e3 / Math.max(Nn, 1),
      wr = Math.floor(Tr);
    if (oe.current = Tr - wr, wr > 0) {
      for (let gs = 0; gs < wr; gs++) ne.current.push(Pr);
      ne.current.length > Ln && ne.current.splice(0, ne.current.length - Ln);
    } else ne.current.length > 0 && (ne.current[ne.current.length - 1] = Pr);
    for (let gs = 0; gs < Ln; gs++) {
      const Er = ne.current[gs] ?? W4i,
        so = Hi + gs * Nn,
        ss = Math.max(an, Er * Kt),
        ra = (Kt - ss) / 2;
      Ne(Ht, so, ra, tn, ss, pn);
    }
    H && In > 0 && H4i(Ht, Pt, Kt, In);
  }, t[26] = l, t[27] = O, t[28] = L, t[29] = F, t[30] = D, t[31] = H, t[32] = B, t[33] = Re, t[34] = M, t[35] = q, t[36] = j, t[37] = Ge) : Ge = t[37];
  const Xe = Ge;
  let Be;
  t[38] !== l || t[39] !== O || t[40] !== L || t[41] !== F || t[42] !== D || t[43] !== H || t[44] !== B || t[45] !== Re ? (Be = (Ht, Pt, Kt, gt) => {
    const st = D * gt,
      tt = O * gt,
      St = L * gt,
      kt = F * gt,
      bt = B * gt,
      Bt = st + tt,
      Xt = l ?? Math.floor((Pt + tt) / Bt),
      tn = Xt * Bt - tt,
      ln = (Pt - tn) / 2;
    Ht.clearRect(0, 0, Pt, Kt), Ht.fillStyle = Re();
    const an = (Kt - St) / 2;
    for (let pn = 0; pn < Xt; pn++) {
      const In = ln + pn * Bt;
      Ne(Ht, In, an, st, St, kt);
    }
    H && bt > 0 && H4i(Ht, Pt, Kt, bt);
  }, t[38] = l, t[39] = O, t[40] = L, t[41] = F, t[42] = D, t[43] = H, t[44] = B, t[45] = Re, t[46] = Be) : Be = t[46];
  const dt = Be;
  let et;
  t[47] === Symbol.for("react.memo_cache_sentinel") ? (et = () => {
    ne.current = [], oe.current = 0, ce.current = null, ue.current = null;
  }, t[47] = et) : et = t[47];
  let Qe;
  t[48] !== O || t[49] !== D || t[50] !== x || t[51] !== n ? (Qe = [x, n, D, O], t[48] = O, t[49] = D, t[50] = x, t[51] = n, t[52] = Qe) : Qe = t[52], $4i(et, Qe);
  let lt, xe;
  t[53] !== Y || t[54] !== z || t[55] !== n ? (lt = () => {
    if (!n) return;
    const Ht = dNv(),
      Pt = Ht.context;
    let Kt, gt;
    try {
      Kt = Pt.createAnalyser(), Kt.fftSize = Y, Kt.smoothingTimeConstant = z, gt = Pt.createMediaStreamSource(n), gt.connect(Kt);
    } catch (st) {
      const tt = st;
      throw Ht.release(), tt;
    }
    return K.current = Kt, () => {
      gt.disconnect(), Kt.disconnect(), Ht.release(), K.current = null, le.current = null, ue.current = null;
    };
  }, xe = [n, Y, z], t[53] = Y, t[54] = z, t[55] = n, t[56] = lt, t[57] = xe) : (lt = t[56], xe = t[57]), $4i(lt, xe);
  let rt, Ue;
  t[58] !== it || t[59] !== Xe || t[60] !== qe || t[61] !== dt || t[62] !== A || t[63] !== x || t[64] !== n ? (rt = () => {
    const Ht = Z.current,
      Pt = X.current;
    if (!Ht || !Pt) return;
    const Kt = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      gt = Ht.getContext("2d");
    if (!gt) return;
    const st = () => {
        const In = Pt.getBoundingClientRect(),
          Nn = window.devicePixelRatio || 1,
          Ln = Math.max(0, Math.round(In.width * Nn)),
          Ni = Math.max(0, Math.round(In.height * Nn)),
          Hi = Ht.width !== Ln || Ht.height !== Ni;
        return Hi && (Ht.width = Ln, Ht.height = Ni), Ht.style.width = `${In.width}px`, Ht.style.height = `${In.height}px`, {
          width: Ht.width,
          height: Ht.height,
          dpr: Nn,
          resized: Hi
        };
      },
      {
        width: tt,
        height: St,
        dpr: kt
      } = st();
    let bt = tt,
      Bt = St,
      Xt = kt;
    const tn = Kt || !n && A === "static",
      ln = In => {
        if (!(bt === 0 || Bt === 0)) {
          if (tn) {
            dt(gt, bt, Bt, Xt);
            return;
          }
          if (n && K.current) {
            if (x === "scroll") {
              Xe(gt, bt, Bt, Xt, In);
              return;
            }
            it(gt, bt, Bt, Xt, In);
            return;
          }
          qe(gt, bt, Bt, Xt, In);
        }
      },
      an = new ResizeObserver(() => {
        const In = st();
        bt = In.width, Bt = In.height, Xt = In.dpr, In.resized && ln(performance.now());
      });
    if (an.observe(Pt), tn) return ln(0), () => an.disconnect();
    const pn = In => {
      ln(In), Q.current = requestAnimationFrame(pn);
    };
    return Q.current = requestAnimationFrame(pn), () => {
      an.disconnect(), Q.current !== void 0 && cancelAnimationFrame(Q.current);
    };
  }, Ue = [n, A, x, it, Xe, qe, dt], t[58] = it, t[59] = Xe, t[60] = qe, t[61] = dt, t[62] = A, t[63] = x, t[64] = n, t[65] = rt, t[66] = Ue) : (rt = t[65], Ue = t[66]), $4i(rt, Ue);
  const mt = typeof G == "number" ? `${G}px` : G;
  let at;
  t[67] !== l || t[68] !== O || t[69] !== D || t[70] !== E || t[71] !== mt ? (at = qr({
    rootClass: "ui-voice-waveform",
    stylexStyles: [M8s.base, l === void 0 ? null : M8s.fixed(l * D + (l - 1) * O)],
    className: E,
    style: {
      height: mt
    }
  }), t[67] = l, t[68] = O, t[69] = D, t[70] = E, t[71] = mt, t[72] = at) : at = t[72];
  const Je = at;
  let ht;
  t[73] === Symbol.for("react.memo_cache_sentinel") ? (ht = {
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d"
  }, t[73] = ht) : ht = t[73];
  const Ot = ht;
  let Tt;
  t[74] === Symbol.for("react.memo_cache_sentinel") ? (Tt = CTu("canvas", {
    ref: Z,
    className: Ot.className,
    style: Ot.style
  }), t[74] = Tt) : Tt = t[74];
  let Wt;
  return t[75] !== Je.className || t[76] !== Je.style ? (Wt = CTu("div", {
    ref: X,
    "aria-hidden": "true",
    className: Je.className,
    style: Je.style,
    children: Tt
  }), t[75] = Je.className, t[76] = Je.style, t[77] = Wt) : Wt = t[77], Wt;
}
function gNv() {
  return W4i;
}
function fNv(e, t, n, i, r, s) {
  const o = Math.min(s, i / 2, r / 2);
  e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + i - o, n), e.quadraticCurveTo(t + i, n, t + i, n + o), e.lineTo(t + i, n + r - o), e.quadraticCurveTo(t + i, n + r, t + i - o, n + r), e.lineTo(t + o, n + r), e.quadraticCurveTo(t, n + r, t, n + r - o), e.lineTo(t, n + o), e.quadraticCurveTo(t, n, t + o, n), e.closePath(), e.fill();
}
var TTu,
  M8s,
  ETu,
  ITu,
  xTu,
  ATu,
  RTu,
  MTu,
  DTu,
  PTu,
  LTu,
  NTu,
  OTu,
  FTu,
  BTu,
  UTu,
  W4i,
  $Tu = W({
    "VoiceWaveform.js"() {
      "use strict";

      I(), vTu(), lNv(), hNv(), yh(), TTu = {
        kmuXW: "ui-2lah0s",
        $$css: !0
      }, M8s = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        fixed: e => [TTu, {
          kzqmXN: e != null ? "ui-5lhr3w" : e,
          $$css: !0
        }, {
          "--x-width": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e)
        }]
      }, ETu = 1, ITu = 1, xTu = 1, ATu = 2, RTu = 40, MTu = 16, DTu = 1, PTu = "spectrum", LTu = "simulated", NTu = 56, OTu = .8, FTu = 256, BTu = .08, UTu = 2.2, W4i = .04;
    }
  });
import { jsx as Gw, jsxs as OUe, Fragment as D8s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as VPe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as vNv, use as _Nv, useId as HTu, useState as bNv, useLayoutEffect as yNv, useRef as SNv } from "./react-runtime/react/esm-index-production.js";
function kNv() {
  const e = _Nv(O8s);
  if (e === null) throw new Error("VoiceCallTray.Settings must be used within VoiceCallTray");
  return e;
}
function z$t(e) {
  const t = VPe(7),
    n = e["aria-label"];
  let i;
  t[0] !== n ? (i = Gw(cy, {
    title: n
  }), t[0] = n, t[1] = i) : i = t[1];
  let r;
  t[2] !== e ? (r = Gw(rp, {
    ...e
  }), t[2] = e, t[3] = r) : r = t[3];
  let s;
  return t[4] !== i || t[5] !== r ? (s = Gw(Zh, {
    content: i,
    placement: "top",
    children: r
  }), t[4] = i, t[5] = r, t[6] = s) : s = t[6], s;
}
function WTu(e) {
  const t = VPe(3),
    {
      rootStyle: n,
      children: i
    } = e;
  let r;
  return t[0] !== i || t[1] !== n ? (r = Gw(Ah.Root, {
    "aria-label": "Voice chat",
    "data-component": "voice-call-tray",
    enableKeyboardNavigation: !1,
    rootStyle: n,
    size: "content",
    children: i
  }), t[0] = i, t[1] = n, t[2] = r) : r = t[2], r;
}
function wNv(e) {
  const t = VPe(8),
    {
      message: n,
      onDismiss: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Gw(Ah.HeaderTitle, {
    tone: "muted",
    children: "Voice chat"
  }), t[0] = r) : r = t[0];
  let s;
  t[1] !== n ? (s = OUe(Ah.HeaderContent, {
    children: [r, Gw(Ah.HeaderDescription, {
      children: n
    })]
  }), t[1] = n, t[2] = s) : s = t[2];
  let o;
  t[3] !== i ? (o = Gw(Ah.HeaderTrailing, {
    children: Gw(Ah.HeaderCloseButton, {
      "aria-label": "Dismiss",
      onClick: i
    })
  }), t[3] = i, t[4] = o) : o = t[4];
  let a;
  return t[5] !== s || t[6] !== o ? (a = Gw(WTu, {
    children: OUe(Ah.Header, {
      children: [s, o]
    })
  }), t[5] = s, t[6] = o, t[7] = a) : a = t[7], a;
}
function CNv(e) {
  const t = VPe(48),
    {
      appearance: n,
      call: i,
      audio: r,
      tray: s,
      onTrayChange: o,
      onMutedChange: a,
      onHangUp: c,
      onOpenTranscript: l,
      settings: u
    } = e,
    h = HTu(),
    p = s === "settings";
  let g;
  t[0] !== n ? (g = I8s(n), t[0] = n, t[1] = g) : g = t[1];
  let f;
  t[2] !== i.connectedAtMs || t[3] !== i.phase ? (f = i.phase === "live" ? Gw($s, {
    color: "tertiary",
    children: Gw(P4i, {
      connectedAtMs: i.connectedAtMs
    })
  }) : null, t[2] = i.connectedAtMs, t[3] = i.phase, t[4] = f) : f = t[4];
  let v;
  t[5] !== f ? (v = Gw(Ah.Header, {
    paddingBottom: !1,
    children: Gw(Ah.HeaderContent, {
      children: OUe(Ah.HeaderTitle, {
        tone: "muted",
        children: ["Voice chat", f]
      })
    })
  }), t[5] = f, t[6] = v) : v = t[6];
  let b;
  t[7] !== r || t[8] !== i ? (b = Gw(TNv, {
    audio: r,
    call: i
  }), t[7] = r, t[8] = i, t[9] = b) : b = t[9];
  const y = p ? L8s : G4i,
    w = p ? h : void 0,
    E = u === void 0;
  let x;
  t[10] !== o || t[11] !== p ? (x = () => o(p ? "closed" : "settings"), t[10] = o, t[11] = p, t[12] = x) : x = t[12];
  let A;
  t[13] !== p || t[14] !== y || t[15] !== w || t[16] !== E || t[17] !== x ? (A = Gw(z$t, {
    ...K$t,
    ...y,
    "aria-controls": w,
    "aria-expanded": p,
    "aria-label": "Settings",
    disabled: E,
    icon: "settings-gear",
    onClick: x
  }), t[13] = p, t[14] = y, t[15] = w, t[16] = E, t[17] = x, t[18] = A) : A = t[18];
  const M = l === void 0;
  let D;
  t[19] !== l || t[20] !== M ? (D = Gw(z$t, {
    ...K$t,
    ...G4i,
    "aria-label": "View transcript",
    disabled: M,
    icon: "chat-bubble-ellipsis",
    onClick: l
  }), t[19] = l, t[20] = M, t[21] = D) : D = t[21];
  let L;
  t[22] !== i.muted || t[23] !== a ? (L = Gw(GTu, {
    muted: i.muted,
    onMutedChange: a
  }), t[22] = i.muted, t[23] = a, t[24] = L) : L = t[24];
  let O;
  t[25] !== c ? (O = Gw(z$t, {
    ...K$t,
    "aria-label": "Hang up",
    icon: "x",
    onClick: c,
    rootStyle: j4i.hangUp,
    tone: "danger",
    variant: "primary"
  }), t[25] = c, t[26] = O) : O = t[26];
  let F;
  t[27] !== D || t[28] !== L || t[29] !== O || t[30] !== A ? (F = OUe("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa",
    children: [A, D, L, O]
  }), t[27] = D, t[28] = L, t[29] = O, t[30] = A, t[31] = F) : F = t[31];
  let H;
  t[32] !== F || t[33] !== b ? (H = Gw("div", {
    className: "ui-1m31zm8",
    children: Gw(Ah.Rows, {
      children: Gw(Ah.Row, {
        "data-component": "voice-call-row",
        label: b,
        meta: F
      })
    })
  }), t[32] = F, t[33] = b, t[34] = H) : H = t[34];
  let B;
  t[35] !== n || t[36] !== u || t[37] !== h || t[38] !== p ? (B = p && u !== void 0 ? Gw("div", {
    className: "ui-78zum5 ui-dt5ytf ui-h8yej3 ui-13ly8rp ui-1px5tkr ui-20eq2h ui-t8cgyo ui-13fuv20 ui-13y062f ui-y2baxf ui-1wd3ewq",
    "data-component": "voice-call-settings",
    id: h,
    children: Gw("div", {
      className: "ui-rvj5dj ui-1n32h3k ui-6s0dn4 ui-amitd3 ui-9f619 ui-h8yej3 ui-uw4p4q ui-1pzdu40 ui-79aity ui-y3jwiz ui-v853mj ui-1tlft3r",
      children: Gw(O8s.Provider, {
        value: n,
        children: u
      })
    })
  }) : null, t[35] = n, t[36] = u, t[37] = h, t[38] = p, t[39] = B) : B = t[39];
  let G;
  t[40] !== H || t[41] !== B || t[42] !== s ? (G = Gw(Ah.Fill, {
    children: OUe("div", {
      className: "ui-78zum5 ui-dt5ytf",
      "data-view": s,
      children: [H, B]
    })
  }), t[40] = H, t[41] = B, t[42] = s, t[43] = G) : G = t[43];
  let j;
  return t[44] !== g || t[45] !== G || t[46] !== v ? (j = OUe(WTu, {
    rootStyle: g,
    children: [v, G]
  }), t[44] = g, t[45] = G, t[46] = v, t[47] = j) : j = t[47], j;
}
function TNv(e) {
  const t = VPe(4),
    {
      call: n,
      audio: i
    } = e,
    r = n.muted ? void 0 : i?.microphone;
  let s;
  return t[0] !== i || t[1] !== n.phase || t[2] !== r ? (s = Gw("div", {
    className: "ui-78zum5 ui-6s0dn4",
    "data-component": "voice-call-line",
    children: Gw("span", {
      className: "ui-1n2onr6 ui-78zum5 ui-6s0dn4 ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-4m7ku4 ui-1qx5ct2",
      "data-component": "voice-call-waveform",
      children: n.phase === "live" ? OUe(D8s, {
        children: [Gw("span", {
          className: "ui-10l6tqk ui-10a8y8t ui-78zum5 ui-6s0dn4 ui-197sbye",
          children: Gw(MMn, {
            ...N8s,
            barHeight: qTu,
            ...(i === void 0 ? {} : {
              stream: i.speaker
            })
          })
        }), Gw("span", {
          className: "ui-10l6tqk ui-10a8y8t ui-78zum5 ui-6s0dn4 ui-pk2tj9",
          children: Gw(MMn, {
            ...N8s,
            barHeight: zTu,
            noiseFloor: "adaptive",
            ...(r === void 0 ? {} : {
              stream: r
            })
          })
        })]
      }) : Gw(xx, {
        "aria-label": "Connecting\u2026",
        indeterminate: !0,
        variant: "bar"
      })
    })
  }), t[0] = i, t[1] = n.phase, t[2] = r, t[3] = s) : s = t[3], s;
}
function GTu(e) {
  const t = VPe(12),
    {
      muted: n,
      onMutedChange: i,
      size: r
    } = e,
    s = r === void 0 ? K$t.size : r,
    o = n ? L8s : G4i,
    a = n ? "Unmute" : "Mute";
  let c;
  t[0] !== n ? (c = n ? Gw(bLv, {}) : "mic", t[0] = n, t[1] = c) : c = t[1];
  let l;
  t[2] !== n || t[3] !== i ? (l = () => i(!n), t[2] = n, t[3] = i, t[4] = l) : l = t[4];
  let u;
  return t[5] !== n || t[6] !== s || t[7] !== o || t[8] !== a || t[9] !== c || t[10] !== l ? (u = Gw(z$t, {
    ...K$t,
    ...o,
    "aria-label": a,
    "aria-pressed": n,
    icon: c,
    onClick: l,
    size: s
  }), t[5] = n, t[6] = s, t[7] = o, t[8] = a, t[9] = c, t[10] = l, t[11] = u) : u = t[11], u;
}
function P8s(e) {
  const t = VPe(19),
    {
      name: n,
      value: i,
      options: r,
      onValueChange: s,
      onOpenChange: o
    } = e,
    a = kNv(),
    c = HTu();
  let l;
  t[0] !== c || t[1] !== n ? (l = Gw($s, {
    id: c,
    size: "md",
    children: n
  }), t[0] = c, t[1] = n, t[2] = l) : l = t[2];
  let u;
  t[3] !== a ? (u = I8s(a), t[3] = a, t[4] = u) : u = t[4];
  let h;
  t[5] !== u ? (h = [u, j4i.menuInk], t[5] = u, t[6] = h) : h = t[6];
  let p;
  t[7] !== s ? (p = v => {
    v !== null && s(v);
  }, t[7] = s, t[8] = p) : p = t[8];
  let g;
  t[9] !== c || t[10] !== o || t[11] !== r || t[12] !== h || t[13] !== p || t[14] !== i ? (g = Gw(_1, {
    "aria-labelledby": c,
    collisionSide: "none",
    contentStyle: h,
    hug: !1,
    onOpenChange: o,
    onValueChange: p,
    options: r,
    placement: "bottom-end",
    rootStyle: j4i.select,
    size: "lg",
    value: i
  }), t[9] = c, t[10] = o, t[11] = r, t[12] = h, t[13] = p, t[14] = i, t[15] = g) : g = t[15];
  let f;
  return t[16] !== l || t[17] !== g ? (f = OUe(D8s, {
    children: [l, g]
  }), t[16] = l, t[17] = g, t[18] = f) : f = t[18], f;
}
function DMn(e) {
  e.stopPropagation();
}
function jTu(e) {
  (e.key === "Enter" || e.key === " ") && e.stopPropagation();
}
function ENv(e) {
  const t = VPe(4),
    [n, i] = bNv(!1);
  let r;
  t[0] !== e.current ? (r = () => {
    const o = e.current?.closest('[role="option"]');
    if (o == null) return;
    const a = () => i(o.tabIndex === 0);
    a();
    const c = new MutationObserver(a);
    return c.observe(o, {
      attributes: !0,
      attributeFilter: ["tabindex"]
    }), () => c.disconnect();
  }, t[0] = e.current, t[1] = r) : r = t[1];
  let s;
  return t[2] !== e ? (s = [e], t[2] = e, t[3] = s) : s = t[3], yNv(r, s), n;
}
function INv(e) {
  const t = VPe(7),
    {
      label: n,
      isSounding: i,
      onPress: r
    } = e,
    s = SNv(null),
    o = ENv(s),
    a = i ? `Stop the ${n} preview` : `Play the ${n} preview`,
    c = i ? "pause" : "play";
  let l;
  t[0] !== r ? (l = p => {
    p.preventDefault(), DMn(p), r();
  }, t[0] = r, t[1] = l) : l = t[1];
  const u = o ? 0 : -1;
  let h;
  return t[2] !== a || t[3] !== c || t[4] !== l || t[5] !== u ? (h = Gw(z$t, {
    "aria-label": a,
    icon: c,
    onClick: l,
    onKeyDown: jTu,
    onKeyUp: jTu,
    onMouseDown: DMn,
    onMouseUp: DMn,
    onPointerDown: DMn,
    onPointerUp: DMn,
    ref: s,
    size: "sm",
    tabIndex: u
  }), t[2] = a, t[3] = c, t[4] = l, t[5] = u, t[6] = h) : h = t[6], h;
}
function xNv(e) {
  const t = VPe(39),
    {
      settings: n,
      onChange: i,
      voices: r,
      speeds: s,
      languages: o,
      preview: a,
      defaultVoiceId: c
    } = e;
  let l;
  t[0] !== a ? (l = a && (x => {
    x || a.stop();
  }), t[0] = a, t[1] = l) : l = t[1];
  let u;
  t[2] !== i || t[3] !== n ? (u = x => i({
    ...n,
    voiceId: x
  }), t[2] = i, t[3] = n, t[4] = u) : u = t[4];
  let h;
  if (t[5] !== c || t[6] !== a || t[7] !== r) {
    let x;
    t[9] !== c || t[10] !== a ? (x = A => ({
      value: A.id,
      label: A.label,
      ...(A.id === c && {
        labelMeta: "Default"
      }),
      ...(a && {
        trailing: Gw(INv, {
          isSounding: a.soundingVoiceId === A.id,
          label: A.label,
          onPress: () => a.toggle(A.id)
        })
      })
    }), t[9] = c, t[10] = a, t[11] = x) : x = t[11], h = r.map(x), t[5] = c, t[6] = a, t[7] = r, t[8] = h;
  } else h = t[8];
  let p;
  t[12] !== n.voiceId || t[13] !== l || t[14] !== u || t[15] !== h ? (p = Gw(P8s, {
    name: "Voice",
    onOpenChange: l,
    onValueChange: u,
    options: h,
    value: n.voiceId
  }), t[12] = n.voiceId, t[13] = l, t[14] = u, t[15] = h, t[16] = p) : p = t[16];
  let g;
  t[17] !== i || t[18] !== n ? (g = x => i({
    ...n,
    speed: x
  }), t[17] = i, t[18] = n, t[19] = g) : g = t[19];
  let f;
  t[20] !== s ? (f = s.map(RNv), t[20] = s, t[21] = f) : f = t[21];
  let v;
  t[22] !== n.speed || t[23] !== g || t[24] !== f ? (v = Gw(P8s, {
    name: "Speed",
    onValueChange: g,
    options: f,
    value: n.speed
  }), t[22] = n.speed, t[23] = g, t[24] = f, t[25] = v) : v = t[25];
  let b;
  t[26] !== i || t[27] !== n ? (b = x => i({
    ...n,
    language: x
  }), t[26] = i, t[27] = n, t[28] = b) : b = t[28];
  let y;
  t[29] !== o ? (y = o.map(ANv), t[29] = o, t[30] = y) : y = t[30];
  let w;
  t[31] !== n.language || t[32] !== b || t[33] !== y ? (w = Gw(P8s, {
    name: "Language",
    onValueChange: b,
    options: y,
    value: n.language
  }), t[31] = n.language, t[32] = b, t[33] = y, t[34] = w) : w = t[34];
  let E;
  return t[35] !== w || t[36] !== p || t[37] !== v ? (E = OUe(D8s, {
    children: [p, v, w]
  }), t[35] = w, t[36] = p, t[37] = v, t[38] = E) : E = t[38], E;
}
function ANv(e) {
  return {
    value: e.id,
    label: e.label
  };
}
function RNv(e) {
  return {
    value: e.value,
    label: e.label
  };
}
var K$t,
  L8s,
  G4i,
  VTu,
  qTu,
  zTu,
  N8s,
  j4i,
  O8s,
  F8s,
  B8s = W({
    "VoiceCallTray.js"() {
      "use strict";

      I(), L7t(), N4i(), yLv(), uTu(), C2(), pF(), mw(), $Tu(), uAn(), W4t(), K$t = {
        rounded: !0,
        size: "xl"
      }, L8s = {
        variant: "secondary",
        tone: "accent"
      }, G4i = {
        variant: "secondary"
      }, VTu = 20, qTu = 3, zTu = 0, N8s = {
        barColor: "var(--voice-call-agent-ink)",
        barGap: 4,
        barRadius: 9999,
        barWidth: 3,
        fadeEdges: !1,
        fallback: "static",
        height: VTu,
        mode: "spectrum",
        sensitivity: .9
      }, j4i = {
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
      }, O8s = vNv(null), F8s = Object.assign(CNv, {
        Settings: xNv
      });
    }
  });
import { jsx as JJe, jsxs as U8s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as MNv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function DNv(e) {
  const t = MNv(25),
    {
      agentName: n,
      connectedAtMs: i,
      muted: r,
      onMutedChange: s,
      onReturn: o,
      returnLink: a,
      onHangUp: c
    } = e;
  let l;
  t[0] !== n ? (l = n.trim() || "New Agent", t[0] = n, t[1] = l) : l = t[1];
  const u = l;
  let h;
  t[2] !== o || t[3] !== a ? (h = a !== void 0 ? {
    nativeButton: !1,
    render: a
  } : o !== void 0 ? {
    onClick: o
  } : void 0, t[2] = o, t[3] = a, t[4] = h) : h = t[4];
  const p = h;
  let g;
  t[5] !== i ? (g = i === void 0 ? null : JJe($s, {
    color: "tertiary",
    children: JJe(P4i, {
      connectedAtMs: i
    })
  }), t[5] = i, t[6] = g) : g = t[6];
  let f;
  t[7] !== u || t[8] !== g ? (f = JJe(Ah.HeaderContent, {
    children: JJe(Ah.HeaderTitle, {
      truncate: !0,
      children: U8s("span", {
        className: "ui-3nfvp2 ui-1pha0wt ui-pkkfsy ui-euugli",
        children: ["Voice chat with ", u, g]
      })
    })
  }), t[7] = u, t[8] = g, t[9] = f) : f = t[9];
  let v;
  t[10] !== r || t[11] !== s ? (v = JJe(GTu, {
    muted: r,
    onMutedChange: s,
    size: "sm"
  }), t[10] = r, t[11] = s, t[12] = v) : v = t[12];
  let b;
  t[13] !== c ? (b = c === void 0 ? null : JJe(z$t, {
    "aria-label": "Hang up",
    icon: "x",
    onClick: c,
    rounded: !0,
    size: "sm",
    tone: "danger",
    variant: "secondary"
  }), t[13] = c, t[14] = b) : b = t[14];
  let y;
  t[15] !== u || t[16] !== p ? (y = p === void 0 ? null : JJe(Sr, {
    ...p,
    "aria-label": `Return to the voice chat with ${u}`,
    size: "sm",
    variant: "secondary",
    children: "Return"
  }), t[15] = u, t[16] = p, t[17] = y) : y = t[17];
  let w;
  t[18] !== v || t[19] !== b || t[20] !== y ? (w = U8s(Ah.HeaderTrailing, {
    children: [v, b, y]
  }), t[18] = v, t[19] = b, t[20] = y, t[21] = w) : w = t[21];
  let E;
  return t[22] !== f || t[23] !== w ? (E = JJe(Ah.Root, {
    "aria-label": "Voice chat",
    "data-component": "realtime-voice-return",
    enableKeyboardNavigation: !1,
    role: "region",
    size: "content",
    children: U8s(Ah.Header, {
      children: [f, w]
    })
  }), t[22] = f, t[23] = w, t[24] = E) : E = t[24], E;
}
var PNv = W({
  "VoiceCallReturnTray.js"() {
    "use strict";

    I(), L7t(), N4i(), B8s(), mw(), pw();
  }
});
import { jsx as $8s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as LNv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as NNv } from "./react-runtime/react/esm-index-production.js";
function ONv(e) {
  const t = LNv(13),
    {
      state: n,
      inHeaderTray: i,
      onDismissFailure: r,
      children: s
    } = e,
    o = i === void 0 ? !1 : i;
  if (n.phase === "idle") return null;
  let a;
  t[0] !== o ? (a = (h, p, g) => o ? $8s(y0u, {
    motion: p ? "default" : "suppressed",
    trigger: null,
    visible: !0,
    children: g
  }, h) : $8s(NNv, {
    children: g
  }, h), t[0] = o, t[1] = a) : a = t[1];
  const c = a;
  if (n.phase === "failed") {
    let h;
    t[2] !== r || t[3] !== n.message ? (h = $8s(wNv, {
      message: n.message,
      onDismiss: r
    }), t[2] = r, t[3] = n.message, t[4] = h) : h = t[4];
    let p;
    return t[5] !== c || t[6] !== h ? (p = c("failed", !1, h), t[5] = c, t[6] = h, t[7] = p) : p = t[7], p;
  }
  const l = n.phase === "connecting";
  let u;
  return t[8] !== s || t[9] !== c || t[10] !== n || t[11] !== l ? (u = c(n.callId, l, s(n)), t[8] = s, t[9] = c, t[10] = n, t[11] = l, t[12] = u) : u = t[12], u;
}
var FNv = W({
  "VoiceCallStateTray.js"() {
    "use strict";

    I(), w0u(), B8s();
  }
});
import { jsx as cte, jsxs as PMn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Y$t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as BNv } from "./react-runtime/react/esm-index-production.js";
function UNv(e) {
  const t = Y$t(18),
    {
      appearance: n,
      status: i,
      startedLabel: r,
      onCopyTranscriptId: s,
      children: o
    } = e;
  let a;
  t[0] !== n ? (a = Pn(V4i.panel, I8s(n)), t[0] = n, t[1] = a) : a = t[1];
  let c;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = cte($s, {
    as: "h2",
    size: "lg",
    weight: "semibold",
    children: "Voice call"
  }), t[2] = c) : c = t[2];
  let l;
  t[3] !== i ? (l = cte(O1u, {
    status: i
  }), t[3] = i, t[4] = l) : l = t[4];
  let u;
  t[5] !== r || t[6] !== l ? (u = PMn("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-11twubx ui-euugli",
    children: [c, PMn($s, {
      color: "tertiary",
      "data-component": "voice-call-transcript-timing",
      size: "md",
      children: [r, " \xB7 ", l]
    })]
  }), t[5] = r, t[6] = l, t[7] = u) : u = t[7];
  let h;
  t[8] !== s ? (h = s === void 0 ? null : PMn(Pi, {
    children: [cte(Pi.Trigger, {
      children: cte(rp, {
        "aria-label": "Transcript actions",
        icon: "ellipsis"
      })
    }), cte(Pi.Content, {
      "aria-label": "Transcript actions",
      placement: "bottom-end",
      children: cte(Pi.Item, {
        leading: cte(ki, {
          name: "hash"
        }),
        onSelect: s,
        children: "Copy Transcript ID"
      })
    })]
  }), t[8] = s, t[9] = h) : h = t[9];
  let p;
  t[10] !== u || t[11] !== h ? (p = PMn("div", {
    className: "ui-78zum5 ui-1cy8zhl ui-ehausa ui-t9g0qb ui-10cfkro ui-usxwy5 ui-193t4r6",
    children: [u, h]
  }), t[10] = u, t[11] = h, t[12] = p) : p = t[12];
  let g;
  return t[13] !== o || t[14] !== i.phase || t[15] !== a || t[16] !== p ? (g = PMn("div", {
    ...a,
    "data-call-phase": i.phase,
    "data-component": "voice-call-transcript-panel",
    children: [p, o]
  }), t[13] = o, t[14] = i.phase, t[15] = a, t[16] = p, t[17] = g) : g = t[17], g;
}
function $Nv() {
  const e = Y$t(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = cte("div", {
    className: "ui-1t8xvyj ui-10cfkro ui-193t4r6 ui-t8cgyo ui-13fuv20 ui-13y062f",
    "data-component": "voice-call-transcript-empty",
    children: cte($s, {
      color: "tertiary",
      size: "md",
      children: "Nothing was said on this call."
    })
  }), e[0] = t) : t = e[0], t;
}
function HNv(e) {
  const t = Y$t(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = cte("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-2lwn1j ui-y3j6vt ui-t8cgyo ui-13fuv20 ui-13y062f",
    "data-component": "voice-call-turns",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function WNv() {
  const e = Y$t(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = cte($s, {
    "aria-label": "Voice chat transcript",
    color: "secondary",
    role: "log",
    rootStyle: V4i.empty,
    size: "sm",
    children: "No speech transcribed yet"
  }), e[0] = t) : t = e[0], t;
}
function GNv({
  itemId: e,
  speaker: t,
  text: n
}) {
  const i = [e];
  return t === "user" ? {
    kind: "human",
    rowId: e,
    sourceIds: i,
    entry: {
      kind: "human",
      id: e,
      sourceIds: i,
      message: {
        text: n
      }
    }
  } : {
    kind: "assistantMarkdown",
    rowId: e,
    sourceIds: i,
    entry: {
      kind: "assistantMarkdown",
      id: e,
      sourceIds: i,
      markdown: n
    }
  };
}
function jNv(e) {
  const t = Y$t(4),
    {
      heightPx: n
    } = e;
  let i;
  t[0] !== n ? (i = Pn(V4i.pending(n)), t[0] = n, t[1] = i) : i = t[1];
  let r;
  return t[2] !== i ? (r = cte("div", {
    "aria-hidden": "true",
    ...i
  }), t[2] = i, t[3] = r) : r = t[3], r;
}