function wnv(t) {
  const e = $Ln(46),
    {
      disabled: n,
      isActivating: i,
      isPrimary: r,
      pointerHandlers: s
    } = t,
    o = uk.useContext(),
    a = Op(iWl),
    l = n ? void 0 : s;
  let c;
  e[0] !== n || e[1] !== a ? (c = n ? gC(to, {
    title: "Voice input unavailable"
  }) : a ? gC(to, {
    children: HLn(Jt, {
      color: "primary",
      size: "md",
      weight: "regular",
      children: ["Click or hold ", gC(yWe, {
        shortcut: a,
        size: "sm"
      }), " to dictate"]
    })
  }) : gC(to, {
    title: "Dictate"
  }), e[0] = n, e[1] = a, e[2] = c) : c = e[2];
  const u = c,
    d = n ? "disabled" : i ? "activating" : "idle";
  if (r || d === "activating") {
    const k = d === "activating",
      w = d === "activating" ? "Starting voice input\u2026" : d === "disabled" ? "Voice input unavailable" : "Start voice input",
      T = d === "disabled" || k ? "disabled" : "active";
    let I, A, P, M, N, O, U;
    e[3] !== w || e[4] !== o.isExpanded || e[5] !== o.variant || e[6] !== T || e[7] !== u || e[8] !== d ? (A = Ma(Dwt({
      variant: o.variant,
      isExpanded: o.isExpanded,
      size: "md",
      state: T,
      color: void 0
    })), I = Cs, O = u, U = "top", P = d !== "idle" || void 0, M = w, N = pi("ui-prompt-input-submit-button", A.className), e[3] = w, e[4] = o.isExpanded, e[5] = o.variant, e[6] = T, e[7] = u, e[8] = d, e[9] = I, e[10] = A, e[11] = P, e[12] = M, e[13] = N, e[14] = O, e[15] = U) : (I = e[9], A = e[10], P = e[11], M = e[12], N = e[13], O = e[14], U = e[15]);
    const j = n ? knv : void 0;
    let $;
    e[16] !== A.style ? ($ = {
      ...A.style
    }, e[16] = A.style, e[17] = $) : $ = e[17];
    let H;
    e[18] !== k ? (H = k ? HLn("span", {
      className: "glass-rvj5dj glass-6s0dn4 glass-1o2pa38",
      children: [gC($t, {
        "aria-hidden": !0,
        className: "glass-1agbcgv glass-1gxh9p glass-crlgei glass-1d1dmfs glass-j126i5 glass-1jcdnqa glass-1esw782 glass-1x1c4bx glass-1u6ievf",
        name: "mic",
        size: "base",
        variant: "filled"
      }), gC(Ig, {
        className: "glass-1wd3ewq glass-1agbcgv glass-1gxh9p glass-crlgei glass-1d1dmfs glass-lshs6z glass-qw2su glass-1jcdnqa glass-1esw782 glass-1x1c4bx glass-1u6ievf",
        indeterminate: !0,
        size: "sm"
      })]
    }) : gC($t, {
      "aria-hidden": !0,
      name: "mic",
      size: "base",
      variant: "filled"
    }), e[18] = k, e[19] = H) : H = e[19];
    let W;
    e[20] !== T || e[21] !== l || e[22] !== P || e[23] !== M || e[24] !== N || e[25] !== j || e[26] !== $ || e[27] !== H ? (W = gC("button", {
      "aria-disabled": P,
      "aria-label": M,
      className: N,
      "data-size": "md",
      "data-state": T,
      ...l,
      onKeyDown: j,
      style: $,
      type: "button",
      children: H
    }), e[20] = T, e[21] = l, e[22] = P, e[23] = M, e[24] = N, e[25] = j, e[26] = $, e[27] = H, e[28] = W) : W = e[28];
    let z;
    return e[29] !== I || e[30] !== W || e[31] !== O || e[32] !== U ? (z = gC(I, {
      content: O,
      placement: U,
      children: W
    }), e[29] = I, e[30] = W, e[31] = O, e[32] = U, e[33] = z) : z = e[33], z;
  }
  const p = n ? !0 : void 0,
    f = n ? "Voice input unavailable" : "Start voice input",
    g = n ? "" : void 0;
  let _;
  e[34] !== n || e[35] !== l ? (_ = n ? {} : l, e[34] = n, e[35] = l, e[36] = _) : _ = e[36];
  const b = n ? knv : void 0;
  let y;
  e[37] !== p || e[38] !== f || e[39] !== g || e[40] !== _ || e[41] !== b ? (y = gC(co, {
    "aria-disabled": p,
    "aria-label": f,
    "data-disabled": g,
    disabled: !1,
    icon: "mic",
    iconVariant: "filled",
    ..._,
    onKeyDown: b,
    rootStyle: _Is.circleRadius,
    rounded: !0,
    size: "md",
    iconSize: "base"
  }), e[37] = p, e[38] = f, e[39] = g, e[40] = _, e[41] = b, e[42] = y) : y = e[42];
  let S;
  return e[43] !== y || e[44] !== u ? (S = gC(Cs, {
    content: u,
    placement: "top",
    children: y
  }), e[43] = y, e[44] = u, e[45] = S) : S = e[45], S;
}
function dWl(t) {
  const e = $Ln(119),
    {
      isRecording: n,
      isProcessing: i,
      isActivating: r,
      hasContent: s,
      hasAttachmentMedia: o,
      allowEmptyAttachmentSubmit: a,
      stream: l,
      recordingDuration: c,
      onMicClick: u,
      onMicHoldStart: d,
      onMicHoldEnd: h,
      onStopClick: p,
      onStartVoiceCall: f,
      onCancelClick: g,
      activeMode: _,
      submitTooltipShortcut: b,
      submitOverride: y,
      micDisabled: S,
      forceDisabled: k,
      showMicWhileRunning: w,
      forceMicWhileRunning: T,
      primarySubmitAction: I,
      isEditing: A
    } = t,
    P = o === void 0 ? !1 : o,
    M = a === void 0 ? !0 : a,
    N = k === void 0 ? !1 : k,
    O = w === void 0 ? !1 : w,
    U = T === void 0 ? !1 : T,
    j = A === void 0 ? !1 : A,
    $ = uk.useContext(),
    H = $.isRunning,
    W = M && P,
    z = FFl(),
    K = S === !0 || N,
    G = !K && !r;
  let Y;
  e[0] !== u || e[1] !== h || e[2] !== d || e[3] !== G ? (Y = {
    enabled: G,
    onClick: u,
    onHoldEnd: h,
    onHoldStart: d
  }, e[0] = u, e[1] = h, e[2] = d, e[3] = G, e[4] = Y) : Y = e[4];
  const Q = Snw(Y);
  let X;
  e[5] !== r || e[6] !== K || e[7] !== Q ? (X = () => gC(wnv, {
    disabled: K,
    isActivating: r,
    isPrimary: !0,
    pointerHandlers: Q
  }), e[5] = r, e[6] = K, e[7] = Q, e[8] = X) : X = e[8];
  const ee = X;
  let te;
  e[9] !== _ || e[10] !== N || e[11] !== s || e[12] !== j || e[13] !== I || e[14] !== b ? (te = () => gC(uWl, {
    activeMode: _,
    forceDisabled: N,
    hasContent: s,
    isEditing: j,
    primarySubmitAction: I,
    submitTooltipShortcut: b
  }), e[9] = _, e[10] = N, e[11] = s, e[12] = j, e[13] = I, e[14] = b, e[15] = te) : te = e[15];
  const ie = te;
  let re;
  e[16] !== z || e[17] !== r || e[18] !== K || e[19] !== Q ? (re = z ? null : gC(wnv, {
    disabled: K,
    isActivating: r,
    pointerHandlers: Q
  }), e[16] = z, e[17] = r, e[18] = K, e[19] = Q, e[20] = re) : re = e[20];
  const se = re;
  let oe;
  e[21] !== se ? (oe = pe => HLn(ynv, {
    children: [se, pe]
  }), e[21] = se, e[22] = oe) : oe = e[22];
  const le = oe,
    ce = !N && !j && !vIs(I) ? f : void 0;
  let ae;
  e[23] !== _ || e[24] !== W || e[25] !== N || e[26] !== s || e[27] !== j || e[28] !== I || e[29] !== le || e[30] !== b ? (ae = pe => {
    const me = gC(uWl, {
      activeMode: _,
      canSubmitWhenEmpty: W,
      forceDisabled: N,
      hasContent: s,
      isEditing: j,
      primarySubmitAction: I,
      submitTooltipShortcut: b
    });
    return pe.includeMic ? le(me) : me;
  }, e[23] = _, e[24] = W, e[25] = N, e[26] = s, e[27] = j, e[28] = I, e[29] = le, e[30] = b, e[31] = ae) : ae = e[31];
  const de = ae;
  if (n) {
    let pe;
    e[32] === Symbol.for("react.memo_cache_sentinel") ? (pe = {
      className: "glass-euugli glass-1iyjqo2 glass-s83m0k glass-1t1x2f9"
    }, e[32] = pe) : pe = e[32];
    let me;
    e[33] !== l ? (me = gC(TTn, {
      barColor: "var(--cursor-icon-tertiary)",
      barGap: 1.5,
      barHeight: 2,
      barRadius: 1,
      barWidth: 2,
      className: pe.className,
      fadeWidth: 28,
      height: 16,
      mode: "scroll",
      scrollSpeed: 72,
      sensitivity: .5,
      stream: l
    }), e[33] = l, e[34] = me) : me = e[34];
    let fe;
    e[35] !== c ? (fe = gC("span", {
      className: "glass-2lah0s glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-ss6m8b",
      children: c
    }), e[35] = c, e[36] = fe) : fe = e[36];
    let be;
    e[37] !== me || e[38] !== fe ? (be = HLn("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-13a6bvl glass-euugli glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-pkkfsy glass-b3r6kr",
      children: [me, fe]
    }), e[37] = me, e[38] = fe, e[39] = be) : be = e[39];
    const ge = be;
    let _e;
    e[40] !== g || e[41] !== p ? (_e = gC(wnw, {
      onCancelClick: g,
      onStopClick: p
    }), e[40] = g, e[41] = p, e[42] = _e) : _e = e[42];
    let Ee;
    return e[43] !== ge || e[44] !== _e ? (Ee = HLn("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-euugli glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-ehausa",
      children: [ge, _e]
    }), e[43] = ge, e[44] = _e, e[45] = Ee) : Ee = e[45], Ee;
  }
  if (i) {
    let pe;
    return e[46] !== _ || e[47] !== s || e[48] !== j || e[49] !== I || e[50] !== b ? (pe = gC(uWl, {
      activeMode: _,
      forceDisabled: !0,
      hasContent: s,
      isEditing: j,
      primarySubmitAction: I,
      showProcessingSpinner: !0,
      submitTooltipShortcut: b
    }), e[46] = _, e[47] = s, e[48] = j, e[49] = I, e[50] = b, e[51] = pe) : pe = e[51], pe;
  }
  if (!s && H) {
    if (U && !P) {
      let fe;
      return e[52] !== z || e[53] !== ee ? (fe = z ? null : ee(), e[52] = z, e[53] = ee, e[54] = fe) : fe = e[54], fe;
    }
    const pe = W || O;
    let me;
    return e[55] !== de || e[56] !== pe ? (me = de({
      includeMic: pe
    }), e[55] = de, e[56] = pe, e[57] = me) : me = e[57], me;
  }
  if (y) {
    let pe, me, fe, be, ge, _e, Ee, ye, Te, Ce;
    if (e[58] !== $.isExpanded || e[59] !== $.variant || e[60] !== y.tooltip || e[61] !== y.type) {
      Ce = Symbol.for("react.early_return_sentinel");
      e: {
        if (me = Ma(Dwt({
          variant: $.variant,
          isExpanded: $.isExpanded,
          size: "md",
          state: "disabled",
          color: void 0
        })), y.type === "loading") {
          let $e;
          e[72] !== y.tooltip ? ($e = gC(to, {
            title: y.tooltip
          }), e[72] = y.tooltip, e[73] = $e) : $e = e[73];
          let Le;
          e[74] === Symbol.for("react.memo_cache_sentinel") ? (Le = gC(Ig, {
            className: "glass-1wd3ewq",
            indeterminate: !0,
            size: "sm"
          }), e[74] = Le) : Le = e[74];
          const qe = gC("span", {
            className: "glass-78zum5 glass-t0e3qv",
            children: gC("button", {
              "aria-label": y.tooltip,
              className: pi("ui-prompt-input-submit-button", me.className, "glass-47corl"),
              "data-size": "md",
              "data-state": "disabled",
              disabled: !0,
              style: {
                ...me.style
              },
              type: "button",
              children: Le
            })
          });
          let Ue;
          e[75] !== $e || e[76] !== qe ? (Ue = gC(Cs, {
            content: $e,
            offset: 6,
            placement: "top",
            sameAxisOnly: !0,
            children: qe
          }), e[75] = $e, e[76] = qe, e[77] = Ue) : Ue = e[77], Ce = Ue;
          break e;
        }
        pe = Cs, e[78] !== y.tooltip ? (_e = gC(to, {
          title: y.tooltip
        }), e[78] = y.tooltip, e[79] = _e) : _e = e[79], Ee = 6, ye = "top", Te = !0, ge = "glass-78zum5 glass-t0e3qv", fe = y.tooltip, be = pi("ui-prompt-input-submit-button", me.className, "glass-47corl");
      }
      e[58] = $.isExpanded, e[59] = $.variant, e[60] = y.tooltip, e[61] = y.type, e[62] = pe, e[63] = me, e[64] = fe, e[65] = be, e[66] = ge, e[67] = _e, e[68] = Ee, e[69] = ye, e[70] = Te, e[71] = Ce;
    } else pe = e[62], me = e[63], fe = e[64], be = e[65], ge = e[66], _e = e[67], Ee = e[68], ye = e[69], Te = e[70], Ce = e[71];
    if (Ce !== Symbol.for("react.early_return_sentinel")) return Ce;
    let De;
    e[80] !== me.style ? (De = {
      ...me.style
    }, e[80] = me.style, e[81] = De) : De = e[81];
    let Re;
    e[82] !== j || e[83] !== I ? (Re = gC(Snv, {
      isEditing: j,
      primarySubmitAction: I
    }), e[82] = j, e[83] = I, e[84] = Re) : Re = e[84];
    let Me;
    e[85] !== fe || e[86] !== be || e[87] !== De || e[88] !== Re ? (Me = gC("button", {
      "aria-label": fe,
      className: be,
      "data-size": "md",
      "data-state": "disabled",
      disabled: !0,
      style: De,
      type: "button",
      children: Re
    }), e[85] = fe, e[86] = be, e[87] = De, e[88] = Re, e[89] = Me) : Me = e[89];
    let Fe;
    e[90] !== ge || e[91] !== Me ? (Fe = gC("span", {
      className: ge,
      children: Me
    }), e[90] = ge, e[91] = Me, e[92] = Fe) : Fe = e[92];
    let we;
    return e[93] !== pe || e[94] !== _e || e[95] !== Ee || e[96] !== ye || e[97] !== Te || e[98] !== Fe ? (we = gC(pe, {
      content: _e,
      offset: Ee,
      placement: ye,
      sameAxisOnly: Te,
      children: Fe
    }), e[93] = pe, e[94] = _e, e[95] = Ee, e[96] = ye, e[97] = Te, e[98] = Fe, e[99] = we) : we = e[99], we;
  }
  if (!s && W) {
    let pe;
    return e[100] !== W || e[101] !== de ? (pe = de({
      includeMic: W
    }), e[100] = W, e[101] = de, e[102] = pe) : pe = e[102], pe;
  }
  if (!s && ce !== void 0) {
    let pe;
    e[103] !== $.isExpanded || e[104] !== $.variant || e[105] !== ce ? (pe = gC(HFg, {
      isExpanded: $.isExpanded,
      onClick: ce,
      variant: $.variant
    }), e[103] = $.isExpanded, e[104] = $.variant, e[105] = ce, e[106] = pe) : pe = e[106];
    let me;
    return e[107] !== le || e[108] !== pe ? (me = le(pe), e[107] = le, e[108] = pe, e[109] = me) : me = e[109], me;
  }
  if (!s) {
    let pe;
    return e[110] !== z || e[111] !== ee || e[112] !== ie ? (pe = z ? ie() : ee(), e[110] = z, e[111] = ee, e[112] = ie, e[113] = pe) : pe = e[113], pe;
  }
  if (vIs(I)) {
    let pe;
    return e[114] !== ie ? (pe = ie(), e[114] = ie, e[115] = pe) : pe = e[115], pe;
  }
  let ue;
  return e[116] !== le || e[117] !== ie ? (ue = le(ie()), e[116] = le, e[117] = ie, e[118] = ue) : ue = e[118], ue;
}
var Cnv,
  _Is,
  Tnv,
  hWl = L({
    "voice-toolbar-right.react.js"() {
      "use strict";

      E(), Rt(), nf(), Ns(), Bm(), Uk(), WFg(), oBe(), cWl(), bnv(), Cnv = 250, _Is = {
        circleRadius: {
          kaIpWk: "glass-1jo21u1",
          $$css: !0
        }
      }, Tnv = {
        queue: "Queue",
        steer: "Steer",
        send: "Send"
      };
    }
  });
function Cnw(t, e) {
  return r5i.set(t, e), () => {
    r5i.get(t) === e && r5i.delete(t);
  };
}
function i5i(t) {
  return r5i.get(t);
}
var r5i,
  Env = L({
    "edit-drop-target.js"() {
      "use strict";

      E(), r5i = new Map();
    }
  });
import { c as Tnw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Inv(t) {
  return t.map(e => {
    const n = e.pullRequestState;
    return {
      entry: e,
      source: n,
      value: n.value
    };
  });
}
function Enw(t, e) {
  return t.length !== e.length ? !1 : t.every((n, i) => {
    const r = e[i];
    return r !== void 0 && n.entry === r.entry && n.source === r.source && n.value === r.value;
  });
}
function Inw(t, e) {
  const i = [...new Set(t.map(r => r.pullRequestState))].map(r => r.onChange(e));
  return e(), () => x1(...i);
}
function s5i(t) {
  const e = Tnw(4);
  let n;
  e[0] !== t ? (n = o => Inw(t, o), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t ? (r = () => Inv(t), e[2] = t, e[3] = r) : r = e[3], VO(i, r, Enw);
}
var WLn = L({
  "use-pull-request-states-tick.react.js"() {
    "use strict";

    E(), Ve(), YG();
  }
});
import { c as xnv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as Anv } from "./react-runtime/react/esm-index-production.js";
function o5i() {
  const t = xnv(5),
    e = Qe(ts);
  let n;
  t[0] !== e ? (n = s => (e.addLoginChangedListener(s), () => e.removeLoginChangedListener(s)), t[0] = e, t[1] = n) : n = t[1];
  let i, r;
  return t[2] !== e ? (i = () => e.getCurrentAuthId() ?? "", r = () => e.getCurrentAuthId() ?? "", t[2] = e, t[3] = i, t[4] = r) : (i = t[3], r = t[4]), Anv(n, i, r);
}
function Rnv() {
  const t = xnv(5),
    e = Qe(ts);
  let n;
  t[0] !== e ? (n = s => {
    e.addLoginChangedListener(s);
    const o = e.onDidChangeTeamIds(s),
      a = e.onDidChangeActiveTeamId(s);
    return () => {
      e.removeLoginChangedListener(s), o.dispose(), a.dispose();
    };
  }, t[0] = e, t[1] = n) : n = t[1];
  let i, r;
  return t[2] !== e ? (i = () => e.getTeamId(), r = () => e.getTeamId(), t[2] = e, t[3] = i, t[4] = r) : (i = t[3], r = t[4]), Anv(n, i, r);
}
var bIs = L({
  "use-auth-id.react.js"() {
    "use strict";

    E(), Rs(), Nc();
  }
});
import { useEffect as xnw, useRef as Pnv, useState as Anw } from "./react-runtime/react/esm-index-production.js";
function Mye(t) {
  const e = Pnv(null),
    n = Pnv(!0),
    [i] = Anw(() => {
      let r = t;
      const s = () => e.current ??= new OI(r);
      return {
        trigger: (o, a) => n.current ? s().trigger(o, a) : Promise.reject(new Mc()),
        isTriggered: () => e.current?.isTriggered() ?? !1,
        cancel: () => e.current?.cancel(),
        dispose: () => {
          e.current?.dispose(), e.current = null;
        },
        get defaultDelay() {
          return r;
        },
        set defaultDelay(o) {
          r = o, e.current && (e.current.defaultDelay = o);
        }
      };
    });
  return xnw(() => (n.current = !0, () => {
    n.current = !1, e.current?.dispose(), e.current = null;
  }), []), i;
}
var YTe = L({
    "use-delayer.react.js"() {
      "use strict";

      E(), Xn(), bi();
    }
  }),
  Ame = L({
    "pr-query-client.js"() {
      "use strict";

      E(), c$g();
    }
  });
function Rnw(t) {
  const e = t.filter(i => i.length > 0),
    n = [];
  for (const [i, r] of e.entries()) for (const [s, o] of r.entries()) n.push({
    item: o,
    dividerAfter: i < e.length - 1 && s === r.length - 1
  });
  return n;
}
function Mnv(t) {
  return {
    rows: t,
    itemCount: t.length,
    dividerCount: t.reduce((e, n) => e + (n.dividerAfter ? 1 : 0), 0)
  };
}
function GLn(t) {
  return Mnv(Rnw(t));
}
function Dnv({
  entries: t,
  order: e,
  idOf: n
}) {
  const i = new Map(e.map((s, o) => [s, o])),
    r = t.flatMap(s => {
      const o = i.get(n(s));
      return o === void 0 ? [] : [{
        entry: s,
        slot: o
      }];
    });
  return r.sort((s, o) => s.slot - o.slot), [...r.map(({
    entry: s
  }) => s), ...t.filter(s => !i.has(n(s)))];
}
function Pnw(t, e) {
  const n = t.flatMap((r, s) => r.map(o => ({
      item: o,
      section: s
    }))),
    i = Dnv({
      entries: n,
      order: e,
      idOf: r => r.item.id
    });
  return Mnv(i.map((r, s) => {
    const o = i[s + 1];
    return {
      item: r.item,
      dividerAfter: o !== void 0 && o.section !== r.section
    };
  }));
}
var qLn = L({
  "composerAnchorTraySections.js"() {
    "use strict";

    E();
  }
});
import { useCallback as Mnw, useMemo as pWl } from "./react-runtime/react/esm-index-production.js";
function Dnw({
  enabled: t,
  hashPosition: e,
  itemCount: n,
  matchCount: i,
  statusText: r
}) {
  if (!(!t || e === null || i > 0)) return r !== void 0 ? r : n > 0 ? mWl : void 0;
}
function Nnw(t, e) {
  const n = e.trim().toLowerCase();
  if (n.length === 0) return {};
  const i = n.replace(/^#/, "");
  if (/^\d+$/.test(i)) {
    if (t.label.replace(/^#/, "").startsWith(i)) {
      const a = t.label.startsWith("#") ? 1 : 0;
      return {
        labelMatch: [{
          start: a,
          end: a + i.length
        }]
      };
    }
    return t.searchText?.some(a => a.toLowerCase().includes(n)) ? {} : null;
  }
  const r = t.label.toLowerCase().indexOf(n);
  if (r !== -1) return {
    labelMatch: [{
      start: r,
      end: r + n.length
    }]
  };
  const s = t.description?.toLowerCase().indexOf(n);
  return s !== void 0 && s !== -1 ? {
    descriptionMatch: [{
      start: s,
      end: s + n.length
    }]
  } : t.searchText?.some(o => o.toLowerCase().includes(n)) ? {} : null;
}
function Lnw({
  anchoredTraysEnabled: t,
  closeHashMenu: e,
  editor: n,
  hashMenu: i,
  hashPosition: r,
  hashQuery: s
}) {
  const o = i !== void 0 && t,
    a = jo(i?.onSelect),
    l = jo(r),
    c = jo(s),
    u = Mnw(f => {
      const g = l.current;
      if (!n || n.isDestroyed || g === null) return;
      const _ = g + 1 + c.current.length,
        b = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      LGe(n, {
        uuid: b,
        type: "reference",
        label: f.label,
        rawText: f.referenceText,
        plainText: f.referenceText,
        chipIcon: f.chipIcon
      }, g, _), e(), a.current?.(f);
    }, [e, n, l, c, a]),
    d = pWl(() => {
      if (!o || r === null) return [];
      const f = i?.items ?? [],
        g = [];
      for (const _ of f) {
        const b = Nnw(_, s);
        b !== null && g.push({
          id: `hash-item-${_.id}`,
          name: _.label,
          description: _.description,
          type: "command",
          icon: _.icon ?? null,
          labelMatch: b.labelMatch,
          descriptionMatch: b.descriptionMatch,
          payload: _,
          onSelect: () => u(_)
        });
      }
      return g;
    }, [o, u, i?.items, r, s]),
    h = pWl(() => o ? GLn([d]) : null, [o, d]),
    p = Dnw({
      enabled: o,
      hashPosition: r,
      itemCount: i?.items.length ?? 0,
      matchCount: d.length,
      statusText: i?.statusText
    });
  return pWl(() => ({
    enabled: o,
    anchoredModel: h,
    anchoredStatusText: p
  }), [h, p, o]);
}
var mWl,
  Nnv = L({
    "useComposerHashTrayController.js"() {
      "use strict";

      E(), Rt(), qLn(), mWl = "No matching pull requests";
    }
  });
function Onw(t, e) {
  return t?.kind === "unavailable" ? 0 : e === "origin" ? Bnv : Unv;
}
function Fnw({
  hasSource: t,
  result: e,
  isFetching: n,
  isError: i
}) {
  return t && !i && (e === void 0 || n) ? vWl : i ? "Couldn\u2019t load pull requests" : e?.kind === "unavailable" ? "Connect GitHub to view pull requests" : void 0;
}
function fWl(t) {
  if (t === void 0) return;
  const e = gts(t);
  if (e !== void 0) return {
    kind: "github",
    owner: e.owner,
    repo: e.repo
  };
  const n = bpe(t);
  if (n !== void 0 && Wnw(t)) return {
    kind: "origin",
    owner: n.owner,
    repo: n.name
  };
}
function Lnv(t) {
  return `${t.kind}:${t.owner.toLowerCase()}/${t.repo.toLowerCase()}`;
}
function Onv(t, e) {
  return t.kind === "origin" ? `https://cursor.com/codebase/${t.owner.toLowerCase()}/${t.repo.toLowerCase()}/pull/${e}` : `https://github.com/${t.owner}/${t.repo}/pull/${e}`;
}
function Bnw(t) {
  const e = /^#?(\d+)$/.exec(t.trim())?.[1];
  if (e === void 0) return;
  const n = Number(e);
  return Number.isSafeInteger(n) && n > 0 ? n : void 0;
}
function Fnv(t, e) {
  const n = String(e);
  return t.some(i => String(i.number).startsWith(n));
}
function Unw({
  number: t,
  result: e,
  isError: n
}) {
  return n ? `Couldn\u2019t look up pull request #${t}` : e === void 0 ? vWl : e === null ? mWl : void 0;
}
function jnw({
  repository: t,
  cursorUserId: e
}) {
  if (t !== void 0) return t.kind === "github" ? {
    kind: "github",
    repository: t
  } : e === void 0 ? void 0 : {
    kind: "origin",
    repository: t,
    cursorUserId: e
  };
}
function $nw({
  repository: t,
  cursorUserId: e
}) {
  if (!Number.isSafeInteger(e) || e <= 0) throw new Error(`Origin pull request catalog requires a positive numeric account id, got ${e}`);
  return new K3l({
    repos: [new Ic({
      org: t.owner,
      name: t.repo
    })],
    filter: new mQt({
      kind: {
        case: "authorIs",
        value: new X3l({
          cursorUserId: BigInt(e)
        })
      }
    }),
    limit: gWl,
    sortField: $3l.UPDATED_AT,
    sortIsAsc: !1,
    skipTotalCount: !0
  });
}
function Hnw({
  repository: t,
  changes: e
}) {
  return e.map(n => {
    const i = Onv(t, n.number);
    return {
      id: ap(i),
      number: n.number,
      title: n.title,
      url: i,
      status: Gnw(n.status)
    };
  });
}
function Wnw(t) {
  const e = EO(t);
  if (e === "") return !1;
  try {
    return new URL(e).hostname.toLowerCase() === zes;
  } catch {
    return !1;
  }
}
function Gnw(t) {
  switch (t) {
    case tAt.UNSPECIFIED:
      return;
    case tAt.DRAFT:
      return "draft";
    case tAt.OPEN:
      return "open";
    case tAt.MERGED:
      return "merged";
    case tAt.CLOSED:
      return "closed";
    default:
      {
        const e = t;
        return;
      }
  }
}
var gWl,
  Bnv,
  Unv,
  vWl,
  jnv = L({
    "user-pull-request-catalog.js"() {
      "use strict";

      E(), zo(), yye(), j$(), Nnv(), nS(), gWl = 100, Bnv = 5 * 1e3, Unv = 60 * 1e3, vWl = "Loading pull requests";
    }
  });
import { c as $nv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as qnw, useRef as Hnv, useState as Wnv } from "./react-runtime/react/esm-index-production.js";
async function znw({
  aiService: t,
  authenticationService: e,
  source: n
}, i) {
  if (n.kind === "origin") {
    const l = await (await t.originClient()).getSectionOfChanges($nw(n), {
      signal: i
    });
    return {
      kind: "ready",
      items: Hnw({
        repository: n.repository,
        changes: l.changes
      })
    };
  }
  const {
      repository: r
    } = n,
    o = await (await e.dashboardClient()).getUserPullRequests({
      repositoryFilter: `${r.owner}/${r.repo}`,
      page: 1,
      pageSize: gWl,
      stateFilter: Vnv
    }, {
      signal: i
    });
  return !o.hasGitConnection || !o.currentUserLogin?.trim() ? {
    kind: "unavailable"
  } : {
    kind: "ready",
    items: o.pullRequests.map(a => ({
      id: ap(a.url),
      number: a.number,
      title: a.title,
      url: a.url,
      status: lVe(a)
    }))
  };
}
function _Wl(t) {
  const e = $nv(45),
    {
      repoUrl: n,
      cursorUserId: i
    } = t,
    r = o5i(),
    s = Qe(ts),
    o = Qe(Ql);
  let a;
  e[0] !== n ? (a = fWl(n), e[0] = n, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== l ? (c = l === void 0 ? void 0 : Lnv(l), e[2] = l, e[3] = c) : c = e[3];
  const u = c,
    d = u === void 0 || r === "" ? void 0 : `${r}:${u}`;
  let h;
  e[4] !== i || e[5] !== l ? (h = jnw({
    repository: l,
    cursorUserId: i
  }), e[4] = i, e[5] = l, e[6] = h) : h = e[6];
  const p = h,
    f = u ?? "";
  let g;
  e[7] !== r || e[8] !== f ? (g = ["composer-hash-prs", r, f], e[7] = r, e[8] = f, e[9] = g) : g = e[9];
  let _;
  e[10] !== o || e[11] !== r || e[12] !== s || e[13] !== p ? (_ = z => {
    const {
      signal: K
    } = z;
    if (p === void 0 || r === "") throw new Error("Cannot fetch pull requests without an account and repository");
    return aV(G => znw({
      aiService: o,
      authenticationService: s,
      source: p
    }, G), {
      timeoutMs: bWl,
      signal: K,
      onTimeoutMessage: "Pull request fetch timed out"
    });
  }, e[10] = o, e[11] = r, e[12] = s, e[13] = p, e[14] = _) : _ = e[14];
  let b;
  e[15] !== p?.kind ? (b = z => Onw(z.state.data, p?.kind), e[15] = p?.kind, e[16] = b) : b = e[16];
  let y;
  e[17] !== g || e[18] !== _ || e[19] !== b ? (y = {
    queryKey: g,
    queryFn: _,
    staleTime: b
  }, e[17] = g, e[18] = _, e[19] = b, e[20] = y) : y = e[20];
  const S = y;
  let k;
  e[21] !== S ? (k = {
    ...S,
    enabled: !1
  }, e[21] = S, e[22] = k) : k = e[22];
  const w = em(k, G1);
  let T;
  e[23] !== S ? (T = () => {
    G1.fetchQuery(S).catch(Vnw);
  }, e[23] = S, e[24] = T) : T = e[24];
  const I = T,
    A = Hnv(!1);
  let P;
  e[25] !== I || e[26] !== p || e[27] !== d ? (P = () => {
    if (d !== void 0) {
      if (p === void 0) {
        A.current = !0;
        return;
      }
      A.current = !1, I();
    }
  }, e[25] = I, e[26] = p, e[27] = d, e[28] = P) : P = e[28];
  const M = P;
  let N, O;
  e[29] !== I || e[30] !== p || e[31] !== d ? (N = () => {
    A.current && d !== void 0 && p !== void 0 && (A.current = !1, I());
  }, O = [I, p, d], e[29] = I, e[30] = p, e[31] = d, e[32] = N, e[33] = O) : (N = e[32], O = e[33]), qnw(N, O);
  const U = w.data?.kind === "ready" ? w.data.items : zLn,
    j = w.data?.kind === "unavailable",
    $ = d !== void 0;
  let H;
  e[34] !== w.data || e[35] !== w.isError || e[36] !== w.isFetching || e[37] !== $ ? (H = Fnw({
    hasSource: $,
    result: w.data,
    isFetching: w.isFetching,
    isError: w.isError
  }), e[34] = w.data, e[35] = w.isError, e[36] = w.isFetching, e[37] = $, e[38] = H) : H = e[38];
  let W;
  return e[39] !== M || e[40] !== d || e[41] !== U || e[42] !== j || e[43] !== H ? (W = {
    items: U,
    sourceKey: d,
    unavailable: j,
    statusText: H,
    requestItems: M
  }, e[39] = M, e[40] = d, e[41] = U, e[42] = j, e[43] = H, e[44] = W) : W = e[44], W;
}
function Vnw() {}
function Gnv(t) {
  return ["composer-hash-pr-lookup", t.scopeKey, t.number];
}
function qnv(t, e, n, i) {
  if (t.session !== e) return t;
  const r = t.scopeKey === n ? t.items.filter(s => s.id !== i.id) : [];
  return {
    session: e,
    scopeKey: n,
    items: [...r, i]
  };
}
function Knw(t, e) {
  return e === void 0 ? null : {
    id: ap(t.url),
    number: t.number,
    title: e.title,
    url: t.url,
    status: lVe(e)
  };
}
function znv(t, e) {
  return {
    queryKey: Gnv(e),
    queryFn: ({
      signal: n
    }) => aV(async i => {
      const r = await t.getPullRequestStatusBatch([e.url], {
        callsite: "composer_hash_pr_lookup",
        signal: i
      });
      return Knw(e, r.get(e.url));
    }, {
      timeoutMs: bWl,
      signal: n,
      onTimeoutMessage: "Pull request lookup timed out"
    }),
    staleTime: n => n.state.data ? Ynv : 0
  };
}
function Ynw(t) {
  const e = $nv(31),
    {
      repoUrl: n
    } = t,
    i = o5i(),
    r = jh(_Me);
  let s;
  e[0] !== n ? (s = fWl(n), e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== i || e[3] !== o ? (a = o === void 0 || i === "" ? void 0 : `${i}:${Lnv(o)}`, e[2] = i, e[3] = o, e[4] = a) : a = e[4];
  const l = a,
    c = Mye(Knv),
    [u, d] = Wnv(void 0),
    h = Hnv(0);
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    session: 0,
    scopeKey: void 0,
    items: zLn
  }, e[5] = p) : p = e[5];
  const [f, g] = Wnv(p),
    _ = u?.scopeKey === l ? u : void 0;
  let b;
  e[6] !== _ || e[7] !== r ? (b = _ === void 0 || r === void 0 ? Xnv : znv(r, _), e[6] = _, e[7] = r, e[8] = b) : b = e[8];
  let y;
  e[9] !== b ? (y = {
    ...b,
    enabled: !1
  }, e[9] = b, e[10] = y) : y = e[10];
  const S = em(y, G1);
  let k;
  e[11] !== f.items || e[12] !== f.scopeKey || e[13] !== f.session || e[14] !== c || e[15] !== o || e[16] !== r || e[17] !== l ? (k = (O, U) => {
    const j = Bnw(O),
      $ = f.session === h.current && f.scopeKey === l ? f.items : zLn;
    if (j === void 0 || o === void 0 || r === void 0 || l === void 0 || Fnv(U, j) || Fnv($, j)) {
      c.cancel(), d(void 0);
      return;
    }
    const H = {
        scopeKey: l,
        number: j,
        url: Onv(o, j)
      },
      W = znv(r, H),
      z = h.current,
      K = G1.getQueryData(Gnv(H));
    K && g(G => qnv(G, z, H.scopeKey, K)), d(H), c.trigger(() => G1.fetchQuery(W).then(G => {
      G !== null && g(Y => qnv(Y, z, H.scopeKey, G));
    }, Qnw)).catch(Xnw);
  }, e[11] = f.items, e[12] = f.scopeKey, e[13] = f.session, e[14] = c, e[15] = o, e[16] = r, e[17] = l, e[18] = k) : k = e[18];
  const w = k;
  let T;
  e[19] !== c ? (T = () => {
    c.cancel(), d(void 0), h.current = h.current + 1, g({
      session: h.current,
      scopeKey: void 0,
      items: zLn
    });
  }, e[19] = c, e[20] = T) : T = e[20];
  const I = T,
    A = _ === void 0 ? void 0 : S.data,
    P = f.scopeKey === l ? f.items : zLn;
  let M;
  e[21] !== _ || e[22] !== S.isError || e[23] !== S.isFetching || e[24] !== A ? (M = _ === void 0 ? void 0 : Unw({
    number: _.number,
    result: A,
    isError: S.isError && !S.isFetching
  }), e[21] = _, e[22] = S.isError, e[23] = S.isFetching, e[24] = A, e[25] = M) : M = e[25];
  let N;
  return e[26] !== P || e[27] !== w || e[28] !== I || e[29] !== M ? (N = {
    items: P,
    statusText: M,
    lookUp: w,
    reset: I
  }, e[26] = P, e[27] = w, e[28] = I, e[29] = M, e[30] = N) : N = e[30], N;
}
function Xnw() {}
function Qnw() {}
var Vnv,
  bWl,
  Knv,
  Ynv,
  zLn,
  Xnv,
  yWl = L({
    "use-user-pull-request-catalog.react.js"() {
      "use strict";

      E(), xh(), Kg(), nS(), Q4e(), i7(), jc(), Rs(), bIs(), YTe(), Yn(), Ame(), jnv(), Vnv = "open,closed,merged", bWl = 15e3, Knv = 300, Ynv = 60 * 1e3, zLn = [], Xnv = {
        queryKey: ["composer-hash-pr-lookup"],
        queryFn: () => Promise.reject(new Error("No pull request number to look up"))
      };
    }
  });
function Znw(t, e) {
  for (const n of t) {
    const i = n.value?.value,
      r = i?.repoUrl ?? n.entry.repoUrl ?? rTt(i?.prUrl);
    if (r !== void 0) {
      if (fWl(r) !== void 0) return r;
      const s = i?.prUrl === void 0 ? void 0 : lI(i.prUrl);
      return (s === void 0 ? void 0 : e.find(a => JXa(s).some(l => sTt(l, a)))) ?? r;
    }
  }
  return e.length === 1 ? e[0] : void 0;
}
function Jnw({
  currentRepoUrl: t,
  itemRepoUrl: e,
  itemPrUrl: n
}) {
  if (t === void 0 || e === void 0 || sTt(t, e)) return !0;
  const i = n === void 0 ? void 0 : lI(n);
  return i !== void 0 && JXa(i).some(r => sTt(t, r));
}
function eiw(t) {
  const e = `#${t.number}`;
  return {
    id: t.id,
    label: e,
    description: t.title,
    searchText: [String(t.number), t.title],
    referenceText: t.url
  };
}
var Qnv = L({
    "composer-hash-pr-menu.js"() {
      "use strict";

      E(), nS(), zo(), jnv();
    }
  }),
  wKe = L({
    "pr-lifecycle-presentation.js"() {
      "use strict";

      E(), vCs();
    }
  });
import { jsx as tiw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function niw(t) {
  const e = IAt(t.status) ?? Znv;
  return {
    ...eiw(t),
    icon: tiw($t, {
      name: e.name,
      size: "sm",
      color: e.color,
      "aria-label": e.label
    }),
    chipIcon: {
      name: e.name,
      color: e.color
    }
  };
}
var Znv,
  iiw = L({
    "pull-request-hash-item.react.js"() {
      "use strict";

      E(), Rt(), wKe(), Qnv(), Znv = {
        name: "git-pull-request",
        color: "secondary",
        label: "pull request"
      };
    }
  });
function SWl({
  preferredItems: t,
  fallbackItems: e
}) {
  const n = new Set(),
    i = [];
  for (const r of [...t, ...e]) n.has(r.id) || (n.add(r.id), i.push(r));
  return i;
}
function riw(t, e) {
  const {
    item: n,
    authoritativeTitle: i,
    authoritativeStatus: r
  } = t;
  if (e === void 0) return n;
  const s = e.title.trim();
  return {
    ...n,
    title: i ?? (s.length > 0 ? s : n.title),
    status: r ?? e.status ?? n.status
  };
}
function siw({
  preferredItems: t,
  fallbackItems: e
}) {
  const n = new Map(e.map(r => [r.id, r])),
    i = t.map(r => riw(r, n.get(r.item.id)));
  return SWl({
    preferredItems: i,
    fallbackItems: e
  });
}
var Jnv = L({
  "repo-pull-request-index.js"() {
    "use strict";

    E();
  }
});
function kWl({
  membershipType: t,
  subscriptionStatus: e,
  isEnterpriseTeam: n,
  teamName: i
}) {
  const r = i?.trim();
  switch (t) {
    case Ur.ENTERPRISE:
      return r && r.length > 0 ? r : n ? "Enterprise Plan" : "Team Plan";
    case Ur.ULTRA:
      return "Ultra Plan";
    case Ur.PRO_PLUS:
      return e === "trialing" ? "Pro+ Trial" : "Pro+ Plan";
    case Ur.PRO:
      return e === "trialing" ? "Pro Trial" : "Pro Plan";
    case Ur.FREE_TRIAL:
      return "Pro Trial";
    case Ur.FREE:
      return "Free Plan";
    case Ur.PRO_STUDENT:
      return "Pro Plan";
    case Ur.EXPRESS:
      return "Start Plan";
    case Ur.PREMIUM:
      return "Premium Plan";
    case Ur.PLUS:
      return "Plus Plan";
    case Ur.SUPER:
      return "Super Plan";
    case Ur.UNIFIED_ULTRA:
      return "Ultra Plan";
    default:
      return "Free Plan";
  }
}
var wWl = L({
  "membershipPlanDisplayName.js"() {
    "use strict";

    E(), Hm();
  }
});
function CWl(t, e) {
  const n = [t?.trim(), e?.trim()].filter(i => !!i && i.length > 0);
  return n.length === 0 ? "" : n.join(" ");
}
function oiw(t) {
  return {
    displayName: CWl(t.firstName, t.lastName),
    pictureUrl: t.profilePictureUrl || void 0,
    teamName: t.teamName?.trim() ?? "",
    authId: t.authId?.trim() ?? "",
    email: t.email?.trim() ?? "",
    numericId: t.userId > 0 ? t.userId : void 0,
    hasActiveMobileSession: t.hasActiveMobileSession,
    createdAt: t.createdAt
  };
}
async function TWl(t, e) {
  if (t.getScopedDashboardProfile !== void 0) {
    const r = await t.getScopedDashboardProfile(e);
    return {
      displayName: CWl(r.firstName, r.lastName),
      pictureUrl: r.pictureUrl || void 0,
      teamName: r.teamName,
      authId: r.authId,
      email: r.email,
      numericId: r.numericId,
      hasActiveMobileSession: r.hasActiveMobileSession,
      createdAt: r.createdAt
    };
  }
  const i = await (await t.dashboardClient()).getMe(new jqt({
    includeMobileAppStatus: e?.includeMobileAppStatus === !0
  }));
  return oiw(i);
}