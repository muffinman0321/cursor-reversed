var z7p,
  V7p,
  K7p,
  Y7p,
  X7p,
  Q7p,
  Rek = L({
    "UpdateLogs.js"() {
      "use strict";

      E(), Za(), _fi(), j6e(), Zu(), z7p = {
        base: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-euugli",
          kXwgrk: "ui-dt5ytf",
          kqGvvJ: "ui-dpki88",
          $$css: !0
        }
      }, V7p = {
        command: Aoe["--cursor-text-primary"],
        stdout: Aoe["--cursor-text-secondary"],
        stderr: Aoe["--cursor-text-red-primary"],
        truncated: Aoe["--cursor-text-tertiary"]
      }, K7p = {
        base: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-euugli",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-ehausa",
          $$css: !0
        }
      }, Y7p = {
        base: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1o7kk3e",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-ir0gdo",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-5kewl7",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-1207m0j",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1bs3a6d",
          kIxVMA: "ui-1njmyyh",
          ksF3WI: "ui-y7i79c",
          kYm2EN: "ui-1talola",
          kqGeR4: "ui-famn59",
          kWkggS: "ui-co3edn",
          kMwMTN: "ui-1izesbo",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          $$css: !0
        }
      }, X7p = 256, Q7p = "[truncated]";
    }
  });
import { c as EGt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Pek, useSyncExternalStore as Mek, useState as Dek, useEffect as Nek } from "./react-runtime/react/esm-index-production.js";
function bVr(t, e, n) {
  const i = EGt(5),
    r = n === void 0 ? Object.is : n,
    s = Pek(void 0);
  let o;
  i[0] !== r || i[1] !== e ? (o = () => {
    const u = e();
    return s.current?.read === e && r(s.current.value, u) ? s.current.value : (s.current = {
      read: e,
      value: u
    }, u);
  }, i[0] = r, i[1] = e, i[2] = o) : o = i[2];
  const a = o;
  let l;
  return i[3] !== t ? (l = u => {
    const d = t?.(u);
    return () => d?.dispose();
  }, i[3] = t, i[4] = l) : l = i[4], Mek(l, a, a);
}
function Z7p(t) {
  if (t !== void 0) return t.serverLineId === void 0 ? {
    bubbleId: t.lineId
  } : {
    bubbleId: t.lineId,
    serverBubbleId: t.serverLineId
  };
}
function J7p(t, e) {
  return t?.lineId === e?.lineId && t?.serverLineId === e?.serverLineId;
}
function Lek(t, e) {
  return t.length === e.length && t.every((n, i) => {
    const r = e[i];
    return r !== void 0 && n.callId === r.callId && J7p(n.anchor, r.anchor);
  });
}
function Oek(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.callId === e.callId && t.agentId === e.agentId && J7p(t.anchor, e.anchor) && t.startedAtMs === e.startedAtMs && t.connectedAtMs === e.connectedAtMs && t.endedAtMs === e.endedAtMs && t.lastHeardAtMs === e.lastHeardAtMs && t.turnCount === e.turnCount && t.chunkEstimatesPx.length === e.chunkEstimatesPx.length && t.chunkEstimatesPx.every((n, i) => n === e.chunkEstimatesPx[i]);
}
function Fek(t, e) {
  if (t === void 0 || e === void 0) return t === e;
  switch (t.phase) {
    case "connecting":
      return e.phase === "connecting";
    case "live":
      return e.phase === "live" && e.connectedAtMs === t.connectedAtMs;
    case "ended":
      return e.phase === "ended" && e.durationMs === t.durationMs;
    default:
      return t;
  }
}
function e8p(t, e) {
  const n = EGt(3);
  let i;
  e: {
    if (t === void 0 || e === void 0) {
      i = void 0;
      break e;
    }
    let r;
    n[0] !== e || n[1] !== t ? (r = s => t.onDidChangeCalls(o => {
      o === e && s();
    }), n[0] = e, n[1] = t, n[2] = r) : r = n[2], i = r;
  }
  return i;
}
function t8p(t, e) {
  const n = EGt(3);
  let i;
  n[0] !== e || n[1] !== t ? (i = () => {
    const s = t === void 0 || e === void 0 ? [] : t.getCalls(e);
    return s.length === 0 ? r8p : s.map(Bek);
  }, n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  return bVr(e8p(t, e), r, Lek);
}
function Bek(t) {
  const {
    callId: e,
    anchor: n
  } = t;
  return {
    callId: e,
    anchor: n
  };
}
function hFa(t, e) {
  const n = EGt(4),
    {
      agentId: i,
      callId: r
    } = e;
  let s;
  n[0] !== i || n[1] !== r || n[2] !== t ? (s = () => t?.getCall({
    agentId: i,
    callId: r
  }), n[0] = i, n[1] = r, n[2] = t, n[3] = s) : s = n[3];
  const o = s;
  return bVr(e8p(t, i), o, Oek);
}
function pFa(t, e) {
  const n = EGt(9);
  let i;
  n[0] !== e || n[1] !== t ? (i = e === void 0 ? void 0 : t?.staleAtMs(e), n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  let s;
  e: {
    if (t === void 0) {
      s = void 0;
      break e;
    }
    let c;
    n[3] !== t || n[4] !== r ? (c = u => {
      const d = t.onDidChangeState(u),
        h = r === void 0 ? void 0 : setTimeout(u, Math.max(0, r - Date.now()));
      return {
        dispose: () => {
          d.dispose(), clearTimeout(h);
        }
      };
    }, n[3] = t, n[4] = r, n[5] = c) : c = n[5], s = c;
  }
  const o = s;
  let a;
  return n[6] !== e || n[7] !== t ? (a = () => e === void 0 ? void 0 : t?.deriveCardState(e), n[6] = e, n[7] = t, n[8] = a) : a = n[8], bVr(o, a, Fek);
}
function Uek(t, e) {
  return t.length === e.length && t.every((n, i) => {
    const r = e[i];
    return r !== void 0 && n.itemId === r.itemId && n.speaker === r.speaker && n.text === r.text;
  });
}
function jek(t, e) {
  const n = EGt(5);
  let i;
  n[0] !== e || n[1] !== t ? (i = () => {
    const a = t?.getState();
    return a?.phase === "live" && a.callId === e ? a.turns : void 0;
  }, n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  let s;
  return n[3] !== t ? (s = t && (a => t.onDidChangeState(a)), n[3] = t, n[4] = s) : s = n[4], bVr(s, r);
}
function n8p(t) {
  return "pendingChunk" in t;
}
function $ek(t, e) {
  return t === void 0 ? e : e.map((n, i) => {
    const r = t[i];
    return r !== void 0 && Uek([r], [n]) ? r : n;
  });
}
function i8p(t, e) {
  const n = EGt(32),
    i = jek(t, e.callId),
    {
      agentId: r,
      callId: s,
      turnCount: o,
      chunkEstimatesPx: a
    } = e,
    l = t?.turnsPerChunk ?? 1,
    c = a.length - 1;
  let u;
  n[0] !== r || n[1] !== s || n[2] !== c || n[3] !== t ? (u = () => {
    const T = new Map();
    for (const I of [c - 1, c]) t !== void 0 && I >= 0 && T.set(I, t.getCallTurns({
      agentId: r,
      callId: s
    }, I));
    return T.size === 0 ? s8p : T;
  }, n[0] = r, n[1] = s, n[2] = c, n[3] = t, n[4] = u) : u = n[4];
  const [d, h] = Dek(u);
  let p;
  n[5] !== r || n[6] !== s || n[7] !== t ? (p = T => {
    if (t === void 0) return;
    const I = t.getCallTurns({
      agentId: r,
      callId: s
    }, T);
    h(A => {
      const P = A.get(T),
        M = $ek(P, I);
      if (P !== void 0 && P.length === M.length && M.every((O, U) => O === P[U])) return A;
      const N = new Map(A);
      return N.set(T, M), N;
    });
  }, n[5] = r, n[6] = s, n[7] = t, n[8] = p) : p = n[8];
  const f = p;
  let g, _;
  n[9] !== r || n[10] !== s || n[11] !== f || n[12] !== t ? (g = () => {
    if (t === void 0) return;
    const T = t.onDidChangeCallTurns(I => {
      I.agentId === r && I.callId === s && f(I.chunk);
    });
    return () => T.dispose();
  }, _ = [r, s, f, t], n[9] = r, n[10] = s, n[11] = f, n[12] = t, n[13] = g, n[14] = _) : (g = n[13], _ = n[14]), Nek(g, _);
  let b;
  if (n[15] !== a || n[16] !== l || n[17] !== o) {
    let T;
    n[19] !== l || n[20] !== o ? (T = (I, A) => ({
      pendingChunk: A,
      estimatePx: I / Math.max(1, Math.min(l, o - A * l))
    }), n[19] = l, n[20] = o, n[21] = T) : T = n[21], b = a.map(T), n[15] = a, n[16] = l, n[17] = o, n[18] = b;
  } else b = n[18];
  const y = b;
  let S;
  if (n[22] !== d || n[23] !== y || n[24] !== l || n[25] !== o) {
    S = [];
    for (let T = 0; T < o; T++) {
      const I = Math.floor(T / l),
        A = d.get(I)?.[T - I * l] ?? y[I];
      A !== void 0 && S.push(A);
    }
    n[22] = d, n[23] = y, n[24] = l, n[25] = o, n[26] = S;
  } else S = n[26];
  const k = S;
  if (i !== void 0) {
    let T;
    return n[27] !== i ? (T = {
      entries: i,
      loadChunk: o8p
    }, n[27] = i, n[28] = T) : T = n[28], T;
  }
  let w;
  return n[29] !== k || n[30] !== f ? (w = {
    entries: k,
    loadChunk: f
  }, n[29] = k, n[30] = f, n[31] = w) : w = n[31], w;
}
var r8p,
  s8p,
  o8p,
  a8p = L({
    "voice-calls-source.js"() {
      "use strict";

      E(), r8p = [], s8p = new Map(), o8p = t => {};
    }
  });
import { jsx as Hek } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Wek } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as Gek } from "./react-runtime/react/esm-index-production.js";
function l8p() {
  return Math.floor(Date.now() / fFa) * fFa;
}
function c8p() {
  fTn = setTimeout(() => {
    fTn = void 0, mTn.size !== 0 && (yVr = Date.now(), c8p(), mTn.forEach(t => t()));
  }, mFa - Date.now() % mFa);
}
function qek(t) {
  return mTn.add(t), fTn === void 0 && (yVr = l8p(), c8p()), () => {
    mTn.delete(t), mTn.size === 0 && (clearTimeout(fTn), fTn = void 0);
  };
}
function u8p() {
  return fTn === void 0 ? l8p() : yVr;
}
function fSi(t) {
  const e = Wek(4),
    {
      connectedAtMs: n
    } = t,
    r = (Gek(qek, u8p, u8p) - n) / 1e3;
  let s;
  e[0] !== r ? (s = m2e(r), e[0] = r, e[1] = s) : s = e[1];
  let o;
  return e[2] !== s ? (o = Hek("span", {
    className: "ui-ss6m8b",
    "data-component": "voice-call-clock",
    children: s
  }), e[2] = s, e[3] = o) : o = e[3], o;
}
var mFa,
  fFa,
  mTn,
  fTn,
  yVr,
  SVr = L({
    "VoiceCallClock.js"() {
      "use strict";

      E(), Lgi(), mFa = 1e3, fFa = 100, mTn = new Set(), yVr = 0;
    }
  });
import { jsxs as kVr, Fragment as zek, jsx as $st } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as d8p } from "./react-runtime/react/esm-compiler-runtime-production.js";
function h8p(t) {
  const e = d8p(4),
    {
      status: n
    } = t;
  switch (n.phase) {
    case "connecting":
      return "Connecting";
    case "live":
      {
        let i;
        return e[0] !== n.connectedAtMs ? (i = kVr(zek, {
          children: ["Ongoing \xB7 ", $st(fSi, {
            connectedAtMs: n.connectedAtMs
          })]
        }), e[0] = n.connectedAtMs, e[1] = i) : i = e[1], i;
      }
    case "ended":
      {
        let i;
        return e[2] !== n.durationMs ? (i = n.durationMs === void 0 ? "Ended" : `Ended \xB7 ${m2e(n.durationMs / 1e3)}`, e[2] = n.durationMs, e[3] = i) : i = e[3], i;
      }
    default:
      return n;
  }
}
function p8p(t) {
  const e = d8p(15),
    {
      status: n,
      onOpenTranscript: i
    } = t;
  let r;
  e[0] !== i ? (r = h => {
    h.stopPropagation(), i?.();
  }, e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = $st(Bd.HeaderTitle, {
    title: "Voice call",
    children: kVr("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-16dsc37",
      children: [$st($t, {
        "aria-hidden": !0,
        name: "waveform",
        size: "sm"
      }), "Voice call"]
    })
  }), e[2] = o) : o = e[2];
  let a;
  e[3] !== n ? (a = kVr(Bd.HeaderContent, {
    children: [o, $st(Bd.HeaderDescription, {
      children: $st(h8p, {
        status: n
      })
    })]
  }), e[3] = n, e[4] = a) : a = e[4];
  const l = i === void 0;
  let c;
  e[5] !== s || e[6] !== l ? (c = $st(Bd.HeaderTrailing, {
    children: $st(Fn, {
      disabled: l,
      frame: "content",
      onClick: s,
      size: "sm",
      tone: "secondary",
      variant: "text",
      children: "View transcript"
    })
  }), e[5] = s, e[6] = l, e[7] = c) : c = e[7];
  let u;
  e[8] !== i || e[9] !== a || e[10] !== c ? (u = $st(Bd.Root, {
    surface: "bubble",
    children: kVr(Bd.Header, {
      inset: 12,
      onClick: i,
      children: [a, c]
    })
  }), e[8] = i, e[9] = a, e[10] = c, e[11] = u) : u = e[11];
  let d;
  return e[12] !== n.phase || e[13] !== u ? (d = $st("div", {
    "data-call-phase": n.phase,
    "data-component": "voice-call-card",
    children: u
  }), e[12] = n.phase, e[13] = u, e[14] = d) : d = e[14], d;
}
var m8p = L({
  "VoiceCallCard.js"() {
    "use strict";

    E(), Lgi(), SVr(), fwe(), xd(), Sw();
  }
});
import { jsx as f8p } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Vek } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Kek() {
  const t = Vek(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = f8p("svg", {
    "aria-hidden": "true",
    fill: "currentColor",
    height: "1em",
    viewBox: "0 0 16 16",
    width: "1em",
    xmlns: "http://www.w3.org/2000/svg",
    children: f8p("path", {
      d: g8p
    })
  }), t[0] = e) : e = t[0], e;
}
var g8p,
  Yek = L({
    "VoiceCallMicSlashIcon.js"() {
      "use strict";

      E(), g8p = "M13.0131 5.3867C13.1907 5.3868 13.3332 5.4575 13.4399 5.5996C13.5464 5.7062 13.5999 5.8306 13.6 5.9727L13.6 7.5195C13.6 8.2662 13.4577 8.9778 13.1733 9.6533C12.8888 10.3288 12.48 10.9335 11.9467 11.4668C11.449 12 10.8442 12.4089 10.1332 12.6934C9.6712 12.9066 9.1731 13.0308 8.6401 13.0664L8.6401 14.9863C8.6401 15.1641 8.5684 15.3246 8.4262 15.4668C8.3196 15.5732 8.177 15.626 7.9994 15.626C7.822 15.6259 7.6619 15.5732 7.5199 15.4668C7.4133 15.3246 7.3598 15.1641 7.3598 14.9863L7.3598 13.0664C6.8267 13.0308 6.3286 12.9065 5.8666 12.6934C5.6672 12.6136 5.4749 12.5222 5.2895 12.4229L6.2074 11.5049C6.2534 11.5278 6.2994 11.5514 6.3461 11.5732C6.8793 11.7865 7.4307 11.8925 7.9994 11.8926C8.5682 11.8926 9.1195 11.7865 9.6527 11.5732C10.186 11.3244 10.6665 11.0043 11.0932 10.6133C11.5198 10.1866 11.8398 9.7061 12.0531 9.1729C12.2664 8.6396 12.3725 8.0883 12.3725 7.5195L12.3725 5.9727C12.3726 5.8307 12.4262 5.7061 12.5326 5.5996C12.6748 5.4575 12.8354 5.3868 13.0131 5.3867ZM13.6459 1.4463C13.8411 1.2511 14.1577 1.2511 14.3529 1.4463C14.5482 1.6416 14.5482 1.9581 14.3529 2.1533L2.3324 14.1738C2.1372 14.3691 1.8207 14.3691 1.6254 14.1738C1.4302 13.9786 1.4302 13.662 1.6254 13.4668L13.6459 1.4463ZM2.9858 5.3867C3.1634 5.3867 3.3059 5.4576 3.4125 5.5996C3.5546 5.7062 3.6263 5.8306 3.6264 5.9727L3.6264 7.5195C3.6264 8.0884 3.7334 8.6395 3.9467 9.1729C4.0626 9.4626 4.2112 9.7359 4.3901 9.9941L3.5121 10.8721C3.2395 10.4952 3.0102 10.0895 2.8266 9.6533C2.5422 8.9778 2.3998 8.2662 2.3998 7.5195L2.3998 5.9727C2.3999 5.8307 2.4535 5.7062 2.56 5.5996C2.6665 5.4578 2.8084 5.3869 2.9858 5.3867ZM10.6127 7.5195C10.6127 8.2306 10.3462 8.8534 9.8129 9.3867C9.3152 9.8843 8.7104 10.1328 7.9994 10.1328C7.8664 10.1328 7.7366 10.121 7.6098 10.1035L10.6127 7.1006L10.6127 7.5195ZM7.9994 0.373C8.7104 0.373 9.3152 0.6397 9.8129 1.1729C10.3462 1.6706 10.6127 2.2752 10.6127 2.9863L10.6127 3.7725L9.3861 4.999L9.3861 2.9863C9.3861 2.6308 9.2438 2.3108 8.9594 2.0264C8.7105 1.7421 8.3904 1.5996 7.9994 1.5996C7.6085 1.5997 7.2701 1.742 6.9858 2.0264C6.7371 2.3107 6.6127 2.6309 6.6127 2.9863L6.6127 7.5195C6.6127 7.5987 6.6199 7.6763 6.6322 7.752L5.6645 8.7197C5.4798 8.3525 5.3861 7.9527 5.3861 7.5195L5.3861 2.9863C5.3862 2.2753 5.6355 1.6706 6.1332 1.1729C6.6664 0.6398 7.2886 0.3731 7.9994 0.373Z";
    }
  }),
  wVr,
  Xek = L({
    "css-named-colors.js"() {
      "use strict";

      E(), wVr = {
        aliceblue: "#f0f8ff",
        antiquewhite: "#faebd7",
        aqua: "#00ffff",
        aquamarine: "#7fffd4",
        azure: "#f0ffff",
        beige: "#f5f5dc",
        bisque: "#ffe4c4",
        black: "#000000",
        blanchedalmond: "#ffebcd",
        blue: "#0000ff",
        blueviolet: "#8a2be2",
        brown: "#a52a2a",
        burlywood: "#deb887",
        cadetblue: "#5f9ea0",
        chartreuse: "#7fff00",
        chocolate: "#d2691e",
        coral: "#ff7f50",
        cornflowerblue: "#6495ed",
        cornsilk: "#fff8dc",
        crimson: "#dc143c",
        cyan: "#00ffff",
        darkblue: "#00008b",
        darkcyan: "#008b8b",
        darkgoldenrod: "#b8860b",
        darkgray: "#a9a9a9",
        darkgreen: "#006400",
        darkgrey: "#a9a9a9",
        darkkhaki: "#bdb76b",
        darkmagenta: "#8b008b",
        darkolivegreen: "#556b2f",
        darkorange: "#ff8c00",
        darkorchid: "#9932cc",
        darkred: "#8b0000",
        darksalmon: "#e9967a",
        darkseagreen: "#8fbc8f",
        darkslateblue: "#483d8b",
        darkslategray: "#2f4f4f",
        darkslategrey: "#2f4f4f",
        darkturquoise: "#00ced1",
        darkviolet: "#9400d3",
        deeppink: "#ff1493",
        deepskyblue: "#00bfff",
        dimgray: "#696969",
        dimgrey: "#696969",
        dodgerblue: "#1e90ff",
        firebrick: "#b22222",
        floralwhite: "#fffaf0",
        forestgreen: "#228b22",
        fuchsia: "#ff00ff",
        gainsboro: "#dcdcdc",
        ghostwhite: "#f8f8ff",
        gold: "#ffd700",
        goldenrod: "#daa520",
        gray: "#808080",
        green: "#008000",
        greenyellow: "#adff2f",
        grey: "#808080",
        honeydew: "#f0fff0",
        hotpink: "#ff69b4",
        indianred: "#cd5c5c",
        indigo: "#4b0082",
        ivory: "#fffff0",
        khaki: "#f0e68c",
        lavender: "#e6e6fa",
        lavenderblush: "#fff0f5",
        lawngreen: "#7cfc00",
        lemonchiffon: "#fffacd",
        lightblue: "#add8e6",
        lightcoral: "#f08080",
        lightcyan: "#e0ffff",
        lightgoldenrodyellow: "#fafad2",
        lightgray: "#d3d3d3",
        lightgreen: "#90ee90",
        lightgrey: "#d3d3d3",
        lightpink: "#ffb6c1",
        lightsalmon: "#ffa07a",
        lightseagreen: "#20b2aa",
        lightskyblue: "#87cefa",
        lightslategray: "#778899",
        lightslategrey: "#778899",
        lightsteelblue: "#b0c4de",
        lightyellow: "#ffffe0",
        lime: "#00ff00",
        limegreen: "#32cd32",
        linen: "#faf0e6",
        magenta: "#ff00ff",
        maroon: "#800000",
        mediumaquamarine: "#66cdaa",
        mediumblue: "#0000cd",
        mediumorchid: "#ba55d3",
        mediumpurple: "#9370db",
        mediumseagreen: "#3cb371",
        mediumslateblue: "#7b68ee",
        mediumspringgreen: "#00fa9a",
        mediumturquoise: "#48d1cc",
        mediumvioletred: "#c71585",
        midnightblue: "#191970",
        mintcream: "#f5fffa",
        mistyrose: "#ffe4e1",
        moccasin: "#ffe4b5",
        navajowhite: "#ffdead",
        navy: "#000080",
        oldlace: "#fdf5e6",
        olive: "#808000",
        olivedrab: "#6b8e23",
        orange: "#ffa500",
        orangered: "#ff4500",
        orchid: "#da70d6",
        palegoldenrod: "#eee8aa",
        palegreen: "#98fb98",
        paleturquoise: "#afeeee",
        palevioletred: "#db7093",
        papayawhip: "#ffefd5",
        peachpuff: "#ffdab9",
        peru: "#cd853f",
        pink: "#ffc0cb",
        plum: "#dda0dd",
        powderblue: "#b0e0e6",
        purple: "#800080",
        rebeccapurple: "#663399",
        red: "#ff0000",
        rosybrown: "#bc8f8f",
        royalblue: "#4169e1",
        saddlebrown: "#8b4513",
        salmon: "#fa8072",
        sandybrown: "#f4a460",
        seagreen: "#2e8b57",
        seashell: "#fff5ee",
        sienna: "#a0522d",
        silver: "#c0c0c0",
        skyblue: "#87ceeb",
        slateblue: "#6a5acd",
        slategray: "#708090",
        slategrey: "#708090",
        snow: "#fffafa",
        springgreen: "#00ff7f",
        steelblue: "#4682b4",
        tan: "#d2b48c",
        teal: "#008080",
        thistle: "#d8bfd8",
        tomato: "#ff6347",
        turquoise: "#40e0d0",
        violet: "#ee82ee",
        wheat: "#f5deb3",
        white: "#ffffff",
        whitesmoke: "#f5f5f5",
        yellow: "#ffff00",
        yellowgreen: "#9acd32"
      };
    }
  });
function gSi(t) {
  const e = t.replace("#", "").trim();
  if (!/^[\da-f]+$/i.test(e)) throw new Error(`Invalid hex: ${t}`);
  if (e.length === 8) return {
    r: parseInt(e.slice(0, 2), 16),
    g: parseInt(e.slice(2, 4), 16),
    b: parseInt(e.slice(4, 6), 16),
    a: parseInt(e.slice(6, 8), 16) / 255
  };
  if (e.length === 6) return {
    r: parseInt(e.slice(0, 2), 16),
    g: parseInt(e.slice(2, 4), 16),
    b: parseInt(e.slice(4, 6), 16),
    a: 1
  };
  if (e.length === 3) return {
    r: parseInt(e[0] + e[0], 16),
    g: parseInt(e[1] + e[1], 16),
    b: parseInt(e[2] + e[2], 16),
    a: 1
  };
  throw new Error(`Invalid hex: ${t}`);
}
function _Fe(t) {
  const e = t.r.toString(16).padStart(2, "0"),
    n = t.g.toString(16).padStart(2, "0"),
    i = t.b.toString(16).padStart(2, "0");
  return `#${e}${n}${i}`.toUpperCase();
}
function gTn(t) {
  const e = Math.round(Math.min(1, Math.max(0, t.a)) * 255).toString(16).padStart(2, "0");
  return `${_Fe(t)}${e}`.toUpperCase();
}
function Hst(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function gFa(t) {
  const e = Math.abs(t);
  return e <= .04045 ? t / 12.92 : (t < 0 ? -1 : 1) * ((e + .055) / 1.055) ** 2.4;
}
function vFa(t) {
  const e = Math.abs(t);
  return e <= .0031308 ? t * 12.92 : (t < 0 ? -1 : 1) * (1.055 * e ** (1 / 2.4) - .055);
}
function vTn(t) {
  return t < 1 - P8p;
}
function CVr(t) {
  const e = gFa(t.r / 255),
    n = gFa(t.g / 255),
    i = gFa(t.b / 255),
    r = .4122214708 * e + .5363325363 * n + .0514459929 * i,
    s = .2119034982 * e + .6806995451 * n + .1073969566 * i,
    o = .0883024619 * e + .2817188376 * n + .6299787005 * i,
    a = Math.cbrt(r),
    l = Math.cbrt(s),
    c = Math.cbrt(o);
  return {
    l: .2104542553 * a + .793617785 * l - .0040720468 * c,
    a: 1.9779984951 * a - 2.428592205 * l + .4505937099 * c,
    b: .0259040371 * a + .7827717662 * l - .808675766 * c
  };
}
function v8p(t) {
  const {
      l: e,
      a: n,
      b: i
    } = CVr(t),
    r = Math.sqrt(n * n + i * i);
  let s = Math.atan2(i, n) * 180 / Math.PI;
  return s < 0 && (s += 360), {
    l: e,
    c: r,
    h: r < 5e-4 ? 0 : s,
    a: t.a
  };
}
function Qek(t) {
  const e = t.h * Math.PI / 180;
  return _8p(t.l, t.c * Math.cos(e), t.c * Math.sin(e), t.a);
}
function _8p(t, e, n, i) {
  const r = t + .3963377774 * e + .2158037573 * n,
    s = t - .1055613458 * e - .0638541728 * n,
    o = t - .0894841775 * e - 1.291485548 * n,
    a = r * r * r,
    l = s * s * s,
    c = o * o * o,
    u = 4.0767416621 * a - 3.3077115913 * l + .2309699292 * c,
    d = -1.2684380046 * a + 2.6097574011 * l - .3413193965 * c,
    h = -.0041960863 * a - .7034186147 * l + 1.707614701 * c;
  return {
    r: Math.round(Hst(vFa(u), 0, 1) * 255),
    g: Math.round(Hst(vFa(d), 0, 1) * 255),
    b: Math.round(Hst(vFa(h), 0, 1) * 255),
    a: Hst(i, 0, 1)
  };
}
function G2e(t, e) {
  const n = 5e-4 * 10 ** (1 - e);
  if (!Number.isFinite(t) || Object.is(t, -0) || Math.abs(t) < n) return "0";
  const i = t.toFixed(e).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  return i === "-0" ? "0" : i;
}
function vSi(t, e = 3) {
  const n = G2e(t.l, e),
    i = G2e(t.c, e),
    r = i === "0" ? "0" : G2e(t.h, 3);
  return `oklch(${n} ${i} ${r}${bFa(t.a)})`;
}
function Wst(t, e) {
  const n = t.endsWith("%"),
    i = n ? t.slice(0, -1) : t;
  return kFa.test(i) ? n ? Number(i) / 100 * e : Number(i) : Number.NaN;
}
function b8p(t) {
  const e = /[a-z]*$/i.exec(t)?.[0] ?? "",
    n = t.slice(0, t.length - e.length),
    i = e.toLowerCase();
  return Object.hasOwn(wFa, i) && kFa.test(n) ? Number(n) * wFa[i] : Number.NaN;
}
function _Fa(t) {
  const e = R8p.exec(t.trim());
  if (e === null) return null;
  const n = e[1].toLowerCase();
  if (!Object.hasOwn(CFa, n)) return null;
  const i = e[2].trim();
  let r, s;
  if (i.includes(",")) r = i.split(",").map(c => c.trim()), s = r.length === 4 ? r.pop() : void 0;else {
    const [c = "", u, ...d] = i.split("/");
    if (d.length > 0) return null;
    r = c.trim().split(/\s+/), s = u?.trim();
  }
  const [o, a, l] = r;
  return r.length !== 3 || o === void 0 || a === void 0 || l === void 0 ? null : {
    name: CFa[n],
    channels: [o, a, l],
    alpha: s === void 0 ? 1 : Wst(s, 1)
  };
}
function y8p({
  channels: t,
  alpha: e
}) {
  const n = Wst(t[0], 1),
    i = Wst(t[1], .4),
    r = b8p(t[2]);
  return [n, i, r, e].every(Number.isFinite) ? {
    l: n,
    c: i,
    h: r,
    a: e
  } : null;
}
function S8p(t) {
  const e = _Fa(t),
    n = e?.name === "oklch" ? y8p(e) : null;
  if (n === null) throw new Error(`Invalid oklch: ${t}`);
  return n;
}
function Zek(t) {
  const {
    channels: e,
    alpha: n
  } = t;
  switch (t.name) {
    case "rgb":
      {
        const [i, r, s] = e.map(o => Math.round(Hst(Wst(o, 255), 0, 255)));
        return [i, r, s, n].every(Number.isFinite) ? {
          r: i,
          g: r,
          b: s,
          a: Hst(n, 0, 1)
        } : null;
      }
    case "hsl":
      {
        const i = b8p(e[0]),
          r = Hst(Wst(e[1], 100) / 100, 0, 1),
          s = Hst(Wst(e[2], 100) / 100, 0, 1);
        return [i, r, s, n].every(Number.isFinite) ? {
          ...gSi(EVr({
            h: (i % 360 + 360) % 360,
            s: r,
            l: s
          })),
          a: Hst(n, 0, 1)
        } : null;
      }
    case "oklab":
      {
        const i = Wst(e[0], 1),
          r = Wst(e[1], .4),
          s = Wst(e[2], .4);
        return [i, r, s, n].every(Number.isFinite) ? _8p(i, r, s, n) : null;
      }
    case "oklch":
      {
        const i = y8p(t);
        return i === null ? null : Qek(i);
      }
    default:
      {
        const i = t.name;
        throw new Error(`Unknown color function: ${String(i)}`);
      }
  }
}
function c$(t) {
  const e = t.trim(),
    n = e.toLowerCase();
  if (e.startsWith("#")) return gSi(e);
  if (n === "transparent") return {
    r: 0,
    g: 0,
    b: 0,
    a: 0
  };
  if (Object.hasOwn(wVr, n)) return gSi(wVr[n]);
  const i = _Fa(e),
    r = i === null ? null : Zek(i);
  if (r === null) throw new Error(`Unsupported CSS color: ${t}`);
  return r;
}
function k8p(t, e, n) {
  const i = Math.min(1, Math.max(0, n)),
    r = CVr(t),
    s = CVr(e),
    o = r.l * (1 - i) + s.l * i,
    a = r.a * (1 - i) + s.a * i,
    l = r.b * (1 - i) + s.b * i,
    c = Math.atan2(l, a) * 180 / Math.PI;
  return c$(vSi({
    l: o,
    c: Math.hypot(a, l),
    h: c < 0 ? c + 360 : c,
    a: 1
  }));
}
function w8p(t) {
  return vSi(v8p(t));
}
function bFa(t) {
  return vTn(t) ? ` / ${G2e(t, 3)}` : "";
}
function Jek(t) {
  return t.a === 0 && t.r === 0 && t.g === 0 && t.b === 0 ? "transparent" : vTn(t.a) ? null : M8p.get(_Fe(t).toLowerCase()) ?? null;
}
function C8p(t, e) {
  switch (e) {
    case "hex6":
      return _Fe(t);
    case "hex8":
      return gTn(t);
    case "named":
      return Jek(t) ?? (vTn(t.a) ? gTn(t) : _Fe(t));
    case "rgb":
      return vTn(t.a) ? `rgba(${t.r}, ${t.g}, ${t.b}, ${G2e(t.a, 3)})` : `rgb(${t.r}, ${t.g}, ${t.b})`;
    case "hsl":
      {
        const {
          h: n,
          s: i,
          l: r
        } = TVr(_Fe(t));
        return `hsl(${G2e(n, 1)} ${G2e(i * 100, 1)}% ${G2e(r * 100, 1)}%${bFa(t.a)})`;
      }
    case "oklab":
      {
        const {
          l: n,
          a: i,
          b: r
        } = CVr(t);
        return `oklab(${G2e(n, 5)} ${G2e(i, 5)} ${G2e(r, 5)}${bFa(t.a)})`;
      }
    case "oklch":
      return vSi(v8p(t), 5);
    default:
      {
        const n = e;
        throw new Error(`Unknown color format: ${String(n)}`);
      }
  }
}
function _Si(t) {
  let e;
  try {
    e = c$(t);
  } catch {
    return null;
  }
  const n = _Fa(t)?.name;
  switch (n) {
    case "rgb":
    case "hsl":
    case "oklab":
    case "oklch":
      return n;
    case void 0:
      return t.trim().startsWith("#") ? vTn(e.a) ? "hex8" : "hex6" : "named";
    default:
      {
        const i = n;
        throw new Error(`Unknown color function: ${String(i)}`);
      }
  }
}
function T8p(t) {
  const e = t.trim();
  return e.toLowerCase().startsWith("oklch(") ? vSi(S8p(e)) : w8p(c$(e));
}
function q2e(t) {
  const e = c$(t);
  return vTn(e.a) ? gTn(e) : _Fe(e);
}
function etk(t) {
  let e = "",
    n = 0;
  const i = t.toLowerCase();
  for (; n < t.length;) {
    const r = i.indexOf("oklch(", n);
    if (r === -1) {
      e += t.slice(n);
      break;
    }
    e += t.slice(n, r);
    let s = 0,
      o = r;
    for (; o < t.length; o++) if (t[o] === "(") s++;else if (t[o] === ")" && (s--, s === 0)) {
      o++;
      break;
    }
    e += q2e(t.slice(r, o)), n = o;
  }
  return e;
}
function yFa(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function SFa(t, e) {
  const n = t.trim();
  if (n.length === 0) return null;
  const i = n.startsWith("#") ? n : `#${n}`,
    r = e === "hex8" ? 8 : 6;
  return !(e === "hex8" ? /^#[\da-fA-F]{8}$/ : /^#[\da-fA-F]{6}$/).test(i) || i.length !== r + 1 ? null : i.toUpperCase();
}
function TVr(t) {
  const e = t.replace("#", ""),
    n = parseInt(e.substring(0, 2), 16) / 255,
    i = parseInt(e.substring(2, 4), 16) / 255,
    r = parseInt(e.substring(4, 6), 16) / 255,
    s = Math.max(n, i, r),
    o = Math.min(n, i, r),
    a = (s + o) / 2;
  if (s === o) return {
    h: 0,
    s: 0,
    l: a
  };
  const l = s - o,
    c = a > .5 ? l / (2 - s - o) : l / (s + o);
  let u;
  return s === n ? u = ((i - r) / l + (i < r ? 6 : 0)) / 6 : s === i ? u = ((r - n) / l + 2) / 6 : u = ((n - i) / l + 4) / 6, {
    h: u * 360,
    s: c,
    l: a
  };
}
function EVr(t) {
  const {
      h: e,
      s: n,
      l: i
    } = t,
    r = (d, h, p) => (p < 0 && (p += 1), p > 1 && (p -= 1), p < 1 / 6 ? d + (h - d) * 6 * p : p < 1 / 2 ? h : p < 2 / 3 ? d + (h - d) * (2 / 3 - p) * 6 : d);
  if (n === 0) return `#${Math.round(i * 255).toString(16).padStart(2, "0").repeat(3)}`;
  const s = i < .5 ? i * (1 + n) : i + n - i * n,
    o = 2 * i - s,
    a = e / 360,
    l = Math.round(r(o, s, a + 1 / 3) * 255),
    c = Math.round(r(o, s, a) * 255),
    u = Math.round(r(o, s, a - 1 / 3) * 255);
  return `#${l.toString(16).padStart(2, "0")}${c.toString(16).padStart(2, "0")}${u.toString(16).padStart(2, "0")}`;
}
function E8p(t) {
  const e = t.r / 255,
    n = t.g / 255,
    i = t.b / 255,
    r = Math.max(e, n, i),
    s = Math.min(e, n, i),
    o = r - s;
  let a = 0;
  o !== 0 && (r === e ? a = (n - i) / o % 6 : r === n ? a = (i - e) / o + 2 : a = (e - n) / o + 4, a *= 60, a < 0 && (a += 360));
  const l = r === 0 ? 0 : o / r;
  return {
    h: a,
    s: l,
    v: r
  };
}
function I8p(t, e) {
  const n = (t.h % 360 + 360) % 360,
    i = yFa(t.s, 0, 1),
    r = yFa(t.v, 0, 1),
    s = r * i,
    o = s * (1 - Math.abs(n / 60 % 2 - 1)),
    a = r - s;
  let l = 0,
    c = 0,
    u = 0;
  return n < 60 ? (l = s, c = o) : n < 120 ? (l = o, c = s) : n < 180 ? (c = s, u = o) : n < 240 ? (c = o, u = s) : n < 300 ? (l = o, u = s) : (l = s, u = o), {
    r: Math.round((l + a) * 255),
    g: Math.round((c + a) * 255),
    b: Math.round((u + a) * 255),
    a: yFa(e, 0, 1)
  };
}
function x8p(t) {
  const {
    l: e
  } = TVr(t.hex);
  return EVr({
    h: t.targetHue,
    s: t.intensity / 100,
    l: e
  });
}
function A8p(t, e) {
  const {
    s: n,
    l: i
  } = TVr(t);
  return EVr({
    h: e,
    s: n,
    l: i
  });
}
var R8p,
  kFa,
  wFa,
  P8p,
  CFa,
  M8p,
  _Tn = L({
    "color-rgba.js"() {
      "use strict";

      E(), Xek(), R8p = /^([a-z]+)\(([^()]*)\)$/i, kFa = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i, wFa = {
        "": 1,
        deg: 1,
        grad: .9,
        rad: 180 / Math.PI,
        turn: 360
      }, P8p = .5 / 255, CFa = {
        rgb: "rgb",
        rgba: "rgb",
        hsl: "hsl",
        hsla: "hsl",
        oklab: "oklab",
        oklch: "oklch"
      }, M8p = new Map(Object.entries(wVr).reverse().map(([t, e]) => [e, t]));
    }
  });
function bSi(t, e) {
  const n = Object.keys(t).sort((o, a) => o.localeCompare(a)),
    i = n.map(o => `${e}--cursor-${o}: ${q2e(t[o])};`),
    r = `${e}  `,
    s = n.map(o => `${r}--cursor-${o}: ${T8p(t[o])};`);
  return [...i, `${e}@supports (color: oklch(0 0 0)) {`, ...s, `${e}}`];
}
var IVr = L({
  "core-cursor-css.js"() {
    "use strict";

    E(), _Tn();
  }
});
function TFa(t, e, n) {
  const i = EFa[n];
  if (t === "bg") return i.bg[e];
  if (e === "quinary") throw new Error("mixOpacityPercent: quinary is a bg-only level");
  return i[t][e];
}
var EFa,
  IFa = L({
    "mix-opacity.js"() {
      "use strict";

      E(), EFa = {
        light: {
          text: {
            primary: 100,
            secondary: 84,
            tertiary: 72,
            quaternary: 52
          },
          icon: {
            primary: 92,
            secondary: 70,
            tertiary: 52,
            quaternary: 32
          },
          bg: {
            primary: 100,
            secondary: 20,
            tertiary: 18,
            quaternary: 10,
            quinary: 8
          },
          border: {
            primary: 92,
            secondary: 56,
            tertiary: 42,
            quaternary: 12
          }
        },
        dark: {
          text: {
            primary: 100,
            secondary: 78,
            tertiary: 60,
            quaternary: 40
          },
          icon: {
            primary: 92,
            secondary: 70,
            tertiary: 52,
            quaternary: 32
          },
          bg: {
            primary: 100,
            secondary: 20,
            tertiary: 16,
            quaternary: 8,
            quinary: 8
          },
          border: {
            primary: 92,
            secondary: 56,
            tertiary: 42,
            quaternary: 28
          }
        }
      };
    }
  });
function ttk(t) {
  return Object.keys(t);
}
function IGt(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function nU(t, e, n, i) {
  return {
    key: t,
    hue: e,
    role: n,
    level: i
  };
}
function ntk() {
  return RFa.flatMap(t => {
    const e = IGt(t);
    return [...AVr.flatMap(n => {
      const i = IGt(n);
      return [nU(`text${e}${i}`, t, "text", n), nU(`icon${e}${i}`, t, "icon", n), nU(`bg${e}${i}`, t, "bg", n), nU(`stroke${e}${i}`, t, "border", n)];
    }), nU(`bg${e}Quinary`, t, "bg", "quinary")];
  });
}
function itk() {
  return D8p.flatMap(t => {
    const e = IGt(t);
    return [...AVr.flatMap(n => {
      const i = IGt(n);
      return [nU(`textGit${e}${i}`, t, "text", n), nU(`iconGit${e}${i}`, t, "icon", n), nU(`bgGit${e}${i}`, t, "bg", n)];
    }), nU(`strokeGit${e}`, t, "border", "primary"), nU(`strokeGit${e}Secondary`, t, "border", "secondary")];
  });
}
function rtk() {
  return [...["secondary", "tertiary", "quaternary"].flatMap(e => {
    const n = IGt(e);
    return [nU(`textAccent${n}`, "accent", "text", e), nU(`iconAccent${n}`, "accent", "icon", e), nU(`bgAccent${n}`, "accent", "bg", e), nU(`strokeAccent${n}`, "accent", "border", e)];
  }), nU("bgAccentQuinary", "accent", "bg", "quinary"), nU("strokeAccent", "accent", "border", "primary")];
}
function stk() {
  return N8p.flatMap(t => {
    const e = IGt(t);
    return [...AVr.flatMap(n => {
      const i = IGt(n);
      return [nU(`text${e}${i}`, t, "text", n), nU(`icon${e}${i}`, t, "icon", n)];
    }), nU(`bg${e}Primary`, t, "bg", "primary"), nU(`bg${e}Secondary`, t, "bg", "secondary"), nU(`bg${e}Tertiary`, t, "bg", "tertiary"), nU(`bg${e}Quaternary`, t, "bg", "quaternary"), nU(`bg${e}Quinary`, t, "bg", "quinary")];
  });
}
function otk(t) {
  switch (t) {
    case "accent":
      return "accent";
    case "added":
    case "modified":
    case "removed":
    case "untracked":
      return "git";
    case "danger":
    case "success":
    case "warning":
      return "status";
    default:
      return "hue";
  }
}
function atk(t, e, n, i) {
  return O8p[t]?.[e]?.[n] ?? MFa[otk(t)][e]?.[n] ?? MFa.all[e]?.[n] ?? TFa(e, n, i);
}
function ltk(t, e) {
  switch (t) {
    case "text":
      return "Foreground";
    case "icon":
      return "ForegroundBright";
    case "border":
      return "Fill";
    case "bg":
      return e === "primary" ? "Fill" : "FillBright";
  }
}
function ctk(t) {
  return Object.hasOwn(xVr, t);
}
function utk(t, e, n) {
  const i = ltk(e, n);
  return t === "danger" || t === "success" || t === "warning" ? `${L8p[t]}${i}` : ctk(t) ? `${t}${i}` : i === "ForegroundBright" ? `${t}ForegroundBright` : t;
}
function dtk(t, e, n, i) {
  const r = atk(t, e, n, i),
    s = utk(t, e, n);
  return r >= 100 ? {
    op: "ref",
    ref: s
  } : {
    op: "mixTransparent",
    ref: s,
    percent: r
  };
}
function htk(t) {
  return t === "dark" || t === "darkHighContrast" ? "dark" : "light";
}
function ptk(t, e) {
  return JSON.stringify(t) === JSON.stringify(e);
}