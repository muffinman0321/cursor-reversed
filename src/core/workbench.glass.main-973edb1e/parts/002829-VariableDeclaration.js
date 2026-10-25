var fpc,
  gpc,
  AQv,
  vpc,
  a7e,
  RQv,
  E6s,
  PQv,
  MQv,
  DQv,
  NQv,
  LQv,
  OQv,
  FQv,
  Q7i = L({
    "agent-prompt-input.react.js"() {
      "use strict";

      E(), EL(), q$(), _I(), lp(), Szt(), Su(), Rt(), CR(), Ns(), ba(), Yi(), Ri(), Sn(), ta(), Cai(), dO(), kt(), Ja(), IRn(), CVl(), pAt(), zct(), F6l(), Kle(), K6l(), SLi(), kLi(), xV(), Tie(), ME(), E3g(), TRn(), BEt(), Ruv(), _iv(), Pzl(), kcv(), SVl(), xie(), Wct(), ydv(), OQt(), pG(), ul(), vT(), Pms(), ERn(), AEt(), i1(), Ss(), DV(), rp(), Rs(), kie(), yR(), xw(), bs(), qf(), BDi(), Yy(), Vzl(), zd(), Bm(), nce(), hhc(), AYe(), o6(), _Yv(), ChC(), hiv(), kDe(), pu(), yRt(), $xs(), xuv(), Uk(), AhC(), EYv(), Jzl(), Y5i(), e7e(), N7i(), NYv(), dpC(), IL(), Dhc(), UpC(), kd(), Yn(), LV(), zf(), S1(), Dp(), vv(), Cu(), U7i(), xc(), Bb(), fu(), Sd(), ZAi(), DBe(), RR(), _Vl(), C7l(), WpC(), Hzl(), Fb(), qpC(), lmC(), _dv(), $7i(), wmC(), CXv(), $hc(), H7i(), FmC(), jmC(), zmC(), XmC(), RXv(), tfC(), fFn(), XfC(), JfC(), igC(), lgC(), _gC(), PgC(), NgC(), fpc = "skill-", gpc = [Mt.file, Mt.vscodeRemote], AQv = 12, vpc = new Map(), a7e = {
        hidden: {
          k1xSpc: "glass-1s85apg",
          $$css: !0
        },
        modeChipLabel: {
          kINgKm: "glass-1ao1apl",
          $$css: !0
        },
        trailingControls: {
          k1xSpc: "glass-78zum5",
          kayTVb: "glass-o1ph6p",
          kmuXW: "glass-s83m0k",
          k7Eaqz: "glass-euugli",
          ks0D6T: "glass-e66oru",
          kOIVth: "glass-ehausa",
          $$css: !0
        },
        modelPickerTrigger: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          ks0D6T: "glass-193iq5w",
          k7Eaqz: "glass-euugli",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          kIyJzY: "glass-2krxs4 glass-sagj69",
          $$css: !0
        },
        lockedModelPickerTrigger: {
          kLKAdn: "glass-oyc9vk",
          kpe85a: "glass-17v7654",
          kGO01o: "glass-2lprc",
          kE3dHu: "glass-1lfpczk",
          kIxVMA: "glass-c8ce4q",
          ksF3WI: "glass-j5toj7",
          kYm2EN: "glass-16ti9za",
          kqGeR4: "glass-11hym3f",
          $$css: !0
        },
        modelPickerTriggerText: {
          k1xSpc: "glass-1lliihq",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-dl72j9",
          ks0D6T: "glass-193iq5w",
          k7Eaqz: "glass-euugli",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          $$css: !0
        },
        voiceRecordingCollapsedEditor: {
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-2lah0s",
          kCS8Yb: "glass-1r8uery",
          k7Eaqz: "glass-euugli",
          kskxy: "glass-njgh8c",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          kSiTet: "glass-g01cxk",
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        voiceRecordingToolbarLeft: {
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-2lah0s",
          kCS8Yb: "glass-dl72j9",
          k9g6sI: "glass-1hssuek",
          $$css: !0
        },
        voiceRecordingToolbarRight: {
          kzQI83: "glass-1iyjqo2",
          kCS8Yb: "glass-1t1x2f9",
          ks0D6T: "glass-1x1rfll",
          $$css: !0
        }
      }, RQv = {
        toolbarLeft: a7e.voiceRecordingToolbarLeft
      }, E6s = OgC("bottom-end"), PQv = {
        glassSurface: {
          kWkggS: "glass-1va4qhv",
          $$css: !0
        }
      }, MQv = {
        surfaceStyle: PQv.glassSurface
      }, DQv = {
        id: "branch-metadata",
        priority: 10,
        match: t => t.type === "branch",
        Preview: ({
          item: t
        }) => yN(Dat, {
          title: t.label || "Branch",
          body: "Adds changed files and patches relative to the default branch."
        })
      }, NQv = {
        id: "browser-tools-metadata",
        priority: 10,
        match: t => t.type === "browser" && t.payload?.case === "browserConnection",
        Preview: ({
          item: t
        }) => yN(Dat, {
          title: t.label || "Browser",
          body: "Connects browser tools so the agent can inspect and interact with web pages."
        })
      }, LQv = {
        id: "terminal-metadata",
        priority: 10,
        match: t => t.type === "terminal",
        Preview: ({
          item: t
        }) => yN(Dat, {
          title: t.label || "Terminal",
          path: t.description,
          description: "Adds recent output from this terminal as context."
        })
      }, OQv = {
        id: "mcp-server-metadata",
        priority: 10,
        match: t => t.type === "mcp",
        Preview: ({
          item: t
        }) => {
          const e = t;
          return yN(Dat, {
            title: t.label || "MCP server",
            path: Ncs(e.mcpSource),
            description: Fpl(t.description, t.mcpVisibleName ?? t.label),
            preserveTitle: !0
          });
        }
      }, FQv = [nol, iol, rol, DQv, NQv, LQv, OQv];
    }
  });
import { c as ivC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as rvC } from "./react-runtime/react/esm-index-production.js";
import { jsx as BQv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function svC(t) {
  const e = ivC(33),
    {
      pick: n,
      managerRef: i,
      handoffRef: r,
      submitAction: s,
      onSubmit: o,
      onSendImmediatelyChange: a,
      onRectChange: l,
      onBack: c
    } = t,
    u = fqv(i),
    [d, h] = rvC(null);
  let p;
  e[0] !== n?.uniqueId || e[1] !== u ? (p = u.snapshotFor(n?.uniqueId), e[0] = n?.uniqueId, e[1] = u, e[2] = p) : p = e[2];
  const f = p,
    g = d !== null && d.uid === n?.uniqueId ? d.changes : null,
    _ = g !== null && g.size > 0;
  let b;
  e[3] !== g || e[4] !== _ ? (b = _ && BQv(AGv, {
    changes: g
  }), e[3] = g, e[4] = _, e[5] = b) : b = e[5];
  let y;
  e[6] !== n?.uniqueId || e[7] !== u ? (y = u.isInspecting(n?.uniqueId), e[6] = n?.uniqueId, e[7] = u, e[8] = y) : y = e[8];
  let S;
  e[9] !== n?.uniqueId || e[10] !== u ? (S = u.noteFrame(n?.uniqueId), e[9] = n?.uniqueId, e[10] = u, e[11] = S) : S = e[11];
  let k;
  e[12] !== n || e[13] !== u ? (k = n && (() => u.open(n.uniqueId)), e[12] = n, e[13] = u, e[14] = k) : k = e[14];
  let w;
  e[15] !== r || e[16] !== i || e[17] !== c || e[18] !== l || e[19] !== a || e[20] !== o || e[21] !== n || e[22] !== u || e[23] !== f || e[24] !== s ? (w = f && n && BQv(tqv, {
    element: n,
    handoffRef: r,
    isShown: u.isShown,
    managerRef: i,
    onBack: () => {
      u.close(), c();
    },
    onRectChange: l,
    onSendImmediatelyChange: a,
    onStagedChange: I => h(I && {
      uid: n.uniqueId,
      changes: I
    }),
    onSubmit: o,
    snapshot: f,
    submitAction: s
  }, n.uniqueId), e[15] = r, e[16] = i, e[17] = c, e[18] = l, e[19] = a, e[20] = o, e[21] = n, e[22] = u, e[23] = f, e[24] = s, e[25] = w) : w = e[25];
  let T;
  return e[26] !== _ || e[27] !== b || e[28] !== y || e[29] !== S || e[30] !== k || e[31] !== w ? (T = {
    list: b,
    hasCss: _,
    inspecting: y,
    noteFrame: S,
    onEditCss: k,
    inspector: w
  }, e[26] = _, e[27] = b, e[28] = y, e[29] = S, e[30] = k, e[31] = w, e[32] = T) : T = e[32], T;
}
var ovC = L({
  "use-design-note-css.react.js"() {
    "use strict";

    E(), RGv(), cqv(), gqv();
  }
});
import { c as avC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useImperativeHandle as lvC } from "./react-runtime/react/esm-index-production.js";
function cvC(t) {
  const e = avC(13),
    {
      agentReference: n,
      covered: i,
      revealed: r,
      escapeRef: s,
      onCancel: o
    } = t,
    a = n.header.source === "draft";
  let l;
  e[0] !== n.header.id || e[1] !== a ? (l = {
    agentId: n.header.id,
    isDraft: a,
    surface: "design-input"
  }, e[0] = n.header.id, e[1] = a, e[2] = l) : l = e[2];
  const {
    tray: c,
    dismiss: u
  } = rQv(l);
  let d;
  e[3] !== i || e[4] !== u || e[5] !== o || e[6] !== r ? (d = () => {
    (i || !r || u?.() !== !0) && o();
  }, e[3] = i, e[4] = u, e[5] = o, e[6] = r, e[7] = d) : d = e[7];
  const h = d;
  let p;
  e[8] !== h ? (p = () => h, e[8] = h, e[9] = p) : p = e[9], lvC(s, p);
  const f = i ? null : c;
  let g;
  return e[10] !== h || e[11] !== f ? (g = {
    tray: f,
    onEscape: h
  }, e[10] = h, e[11] = f, e[12] = g) : g = e[12], g;
}
var uvC = L({
  "use-design-note-model-warning.react.js"() {
    "use strict";

    E(), fFn();
  }
});
import { c as dvC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as UQv, useLayoutEffect as _pc, useRef as LYe, useState as lPt } from "./react-runtime/react/esm-index-production.js";
import { jsx as OYe, jsxs as hvC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pvC() {}
function jQv({
  inputTop: t,
  inputHeight: e,
  noticeHeight: n,
  viewportHeight: i
}) {
  return t + e + Z7i + n <= i - Z7i || t - Z7i - n < 0;
}
function mvC(t) {
  return !Vc(t) && !Oyt(t) ? !1 : t.closest(WQv) === null;
}
function $Qv(t) {
  return {
    width: t?.width ?? window.innerWidth,
    height: t?.height ?? window.innerHeight
  };
}
function fvC(t) {
  const e = dvC(219),
    {
      agentReference: n,
      anchor: i,
      bounds: r,
      isSubmitting: s,
      isSubmitBlocked: o,
      managerRef: a,
      pickedElements: l,
      queuesAnnotations: c,
      onSubmit: u,
      onAddToChat: d,
      cssHandoffRef: h,
      onCancel: p,
      escapeRef: f,
      onChipRemoved: g,
      onNavigate: _,
      onPickerHoverSuppressedChange: b,
      onTypedDraftChange: y,
      onUserImageFilesChange: S,
      promptContext: k,
      regionToken: w
    } = t,
    {
      groupId: T
    } = o$(),
    {
      workspace: I
    } = ox(),
    A = LYe(null),
    [P, M] = lPt(null),
    [N, O] = lPt(!1),
    [U, j] = lPt(!1),
    [$, H] = lPt(null),
    [W, z] = lPt(!0),
    [K, G] = lPt(0);
  let Y;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (Y = {
    x: 0,
    y: 0
  }, e[0] = Y) : Y = e[0];
  const Q = LYe(Y),
    X = LYe(null);
  let ee;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (ee = noC(), e[1] = ee) : ee = e[1];
  const te = LYe(ee),
    ie = LYe(null);
  let re;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (re = [], e[2] = re) : re = e[2];
  const se = LYe(re),
    oe = LYe(null),
    le = LYe(null),
    ce = LYe(!1),
    [ae, de] = lPt(!1),
    [ue, pe] = lPt(null),
    me = ue?.base === i ? ue.anchor : i;
  let fe;
  e[3] !== n || e[4] !== I ? (fe = {
    agentReference: n,
    workspace: I,
    gitActionWorkspace: void 0,
    followupSource: "prompt_bar",
    onDidSendFollowupUserMessage: pvC,
    onPendingComputeTargetMigrationSubmit: void 0,
    disableGitActionSlashCommands: !0,
    shouldPersistEditorChange: !1,
    disableVoice: !0
  }, e[3] = n, e[4] = I, e[5] = fe) : fe = e[5];
  const be = GOs(fe);
  let ge;
  e[6] !== n ? (ge = {
    agentReference: n,
    forceSubmit: !1,
    hasPendingMigration: !1
  }, e[6] = n, e[7] = ge) : ge = e[7];
  const _e = TKv(ge),
    Ee = jo(be.discardPendingDraft),
    ye = jo(be.clearImages),
    Te = jo(be.images.length > 0);
  let Ce;
  e[8] !== S ? (Ce = pa => {
    se.current = pa, S(pa);
  }, e[8] = S, e[9] = Ce) : Ce = e[9];
  const De = Ce;
  let Re, Me;
  e[10] !== be.images || e[11] !== De ? (Re = () => {
    De(be.images.map(_vC));
  }, Me = [be.images, De], e[10] = be.images, e[11] = De, e[12] = Re, e[13] = Me) : (Re = e[12], Me = e[13]), _pc(Re, Me);
  let Fe;
  e[14] !== ye || e[15] !== Ee ? (Fe = () => () => {
    Ee.current(), ye.current();
  }, e[14] = ye, e[15] = Ee, e[16] = Fe) : Fe = e[16];
  let we;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (we = [], e[17] = we) : we = e[17], UQv(Fe, we);
  let $e;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? ($e = () => {
    j(!0);
  }, e[18] = $e) : $e = e[18];
  const Le = $e;
  let qe;
  e[19] !== Te || e[20] !== y ? (qe = pa => {
    j(pa.hasContent || Te.current), y(pa);
  }, e[19] = Te, e[20] = y, e[21] = qe) : qe = e[21];
  const Ue = qe;
  let Pe;
  e[22] !== be || e[23] !== De ? (Pe = function (yl, fr) {
    const Qa = fr === void 0 ? "drop" : fr;
    Le(), De([...se.current, ...yl]), be.handleImageDrop(yl, Qa);
  }, e[22] = be, e[23] = De, e[24] = Pe) : Pe = e[24];
  const Oe = Pe;
  let Je;
  e[25] !== be || e[26] !== De ? (Je = function (yl) {
    Le(), De([...se.current, ...Array.from(yl)]), be.handleImageSelect(yl);
  }, e[25] = be, e[26] = De, e[27] = Je) : Je = e[27];
  const it = Je;
  let rt;
  e[28] !== be || e[29] !== De ? (rt = function (yl) {
    De(be.images.filter(fr => fr.id !== yl).map(vvC)), be.handleImageRemove(yl);
  }, e[28] = be, e[29] = De, e[30] = rt) : rt = e[30];
  const Ke = rt;
  let nt;
  e[31] !== l ? (nt = l.map(bDe).join("|"), e[31] = l, e[32] = nt) : nt = e[32];
  const ze = nt,
    ct = jo(l),
    ht = jo(ze),
    xe = jo(d),
    lt = jo(p),
    He = jo(g),
    Ne = jo(_);
  let tt;
  e[33] !== N || e[34] !== ze ? (tt = {
    inputRef: A,
    isEditorReady: N,
    layoutKey: ze,
    chipAnchorNudgeRef: Q,
    computePositionRef: X
  }, e[33] = N, e[34] = ze, e[35] = tt) : tt = e[35];
  const ot = Q6p(tt);
  let gt;
  e[36] !== h || e[37] !== Te || e[38] !== xe || e[39] !== lt || e[40] !== He || e[41] !== Ne || e[42] !== ht || e[43] !== ct || e[44] !== k || e[45] !== c || e[46] !== Ue ? (gt = function (yl) {
    ie.current = yl;
    const fr = te.current,
      Qa = ct.current;
    !c && Qa.length > 0 && (eGv(yl, Qa, fr, k), fr.seededElementsKey = ht.current), coC(yl, A.current, {
      session: fr,
      getState: () => ({
        pickedElements: ct.current,
        hasAttachments: Te.current,
        hasCssEdits: (h.current.changes?.size ?? 0) > 0
      }),
      setUserInteracted: Ue,
      onAddToChat: mc => xe.current({
        ...mc,
        text: Qen(mc.text ?? "", h.current)
      }),
      onCancel: () => lt.current(),
      onChipRemoved: mc => He.current(mc),
      onNavigate: mc => Ne.current(mc)
    }), O(!0);
  }, e[36] = h, e[37] = Te, e[38] = xe, e[39] = lt, e[40] = He, e[41] = Ne, e[42] = ht, e[43] = ct, e[44] = k, e[45] = c, e[46] = Ue, e[47] = gt) : gt = e[47];
  const pt = gt;
  let mt, bt;
  e[48] !== l || e[49] !== ze || e[50] !== k || e[51] !== c ? (mt = () => {
    const pa = ie.current;
    if (!pa || c) return;
    soC(pa, l, ze, te.current, k) && Le();
  }, bt = [Le, l, ze, k, c], e[48] = l, e[49] = ze, e[50] = k, e[51] = c, e[52] = mt, e[53] = bt) : (mt = e[52], bt = e[53]), _pc(mt, bt);
  const [It, Et] = CYe("annotateSendImmediately");
  let Tt;
  e[54] !== h || e[55] !== be.images || e[56] !== o || e[57] !== s || e[58] !== u ? (Tt = pa => {
    if (s || o) return;
    const yl = ie.current,
      fr = Qen(yl ? $Ge(yl) : pa.text, h.current);
    if (fr.trim().length === 0) return;
    const Qa = be.images.map(gvC);
    u({
      text: pa.text,
      richText: pa.richText,
      comment: fr,
      userImageFiles: Qa
    });
  }, e[54] = h, e[55] = be.images, e[56] = o, e[57] = s, e[58] = u, e[59] = Tt) : Tt = e[59];
  const Gt = Tt;
  let jt;
  e[60] !== i || e[61] !== a ? (jt = function (yl) {
    const fr = a.current;
    fr && pe({
      base: i,
      anchor: Roc(CLn([{
        rect: yl
      }]), h5n(fr))
    });
  }, e[60] = i, e[61] = a, e[62] = jt) : jt = e[62];
  const Ft = jt;
  let Wt;
  e[63] !== be.promptInputRef || e[64] !== Gt ? (Wt = function () {
    const yl = be.promptInputRef.current?.getSubmitData();
    yl && Gt(yl);
  }, e[63] = be.promptInputRef, e[64] = Gt, e[65] = Wt) : Wt = e[65];
  const nn = Wt;
  let tn;
  e[66] !== nn ? (tn = {
    onSubmitRequested: nn
  }, e[66] = nn, e[67] = tn) : tn = e[67];
  const {
    isRecording: gn,
    isProcessing: Tn,
    isActivating: In,
    hasContent: en,
    stream: wn,
    recordingDuration: fn,
    handleMicClick: xn,
    handleMicHoldStart: di,
    handleMicHoldEnd: Vn,
    handleStopClick: Ti,
    handleCancelClick: hi,
    handleEditorChange: Ai,
    voiceOwnerId: Ci
  } = Xxs(be.promptInputRef, tn);
  let un;
  e[68] !== Ai ? (un = () => {
    const pa = ie.current;
    pa && Ai($Ge(pa));
  }, e[68] = Ai, e[69] = un) : un = e[69];
  const Ln = un;
  let Jn;
  e[70] !== It ? (Jn = fnv({
    sendImmediately: It,
    isOnStack: !1
  }), e[70] = It, e[71] = Jn) : Jn = e[71];
  const Pi = Jn,
    Mi = c && !w && l.length === 1 ? l[0] : void 0;
  let $n;
  e[72] === Symbol.for("react.memo_cache_sentinel") ? ($n = () => ie.current?.commands.focus("end"), e[72] = $n) : $n = e[72];
  let Nn;
  e[73] !== h || e[74] !== Ft || e[75] !== a || e[76] !== Pi || e[77] !== Et || e[78] !== nn || e[79] !== Mi ? (Nn = {
    pick: Mi,
    managerRef: a,
    handoffRef: h,
    submitAction: Pi,
    onSubmit: nn,
    onSendImmediatelyChange: Et,
    onRectChange: Ft,
    onBack: $n
  }, e[73] = h, e[74] = Ft, e[75] = a, e[76] = Pi, e[77] = Et, e[78] = nn, e[79] = Mi, e[80] = Nn) : Nn = e[80];
  const Gn = svC(Nn),
    Ei = en || Gn.hasCss;
  let Pn;
  e[81] !== hi || e[82] !== xn || e[83] !== Vn || e[84] !== di || e[85] !== Ti || e[86] !== Ln || e[87] !== In || e[88] !== Tn || e[89] !== gn || e[90] !== Ei || e[91] !== fn || e[92] !== wn || e[93] !== Ci ? (Pn = {
    isRecording: gn,
    isProcessing: Tn,
    isActivating: In,
    hasContent: Ei,
    stream: wn,
    recordingDuration: fn,
    handleMicClick: xn,
    handleMicHoldStart: di,
    handleMicHoldEnd: Vn,
    handleStopClick: Ti,
    handleCancelClick: hi,
    handleEditorChange: Ln,
    voiceOwnerId: Ci,
    micDisabled: !1
  }, e[81] = hi, e[82] = xn, e[83] = Vn, e[84] = di, e[85] = Ti, e[86] = Ln, e[87] = In, e[88] = Tn, e[89] = gn, e[90] = Ei, e[91] = fn, e[92] = wn, e[93] = Ci, e[94] = Pn) : Pn = e[94];
  const An = Pn;
  let zn, kn;
  e[95] !== r || e[96] !== N || e[97] !== o || e[98] !== $ || e[99] !== ot || e[100] !== me ? (zn = () => {
    if (!N || o) return;
    const pa = A.current;
    if (!pa) return;
    const yl = mc => {
        const {
          x: Fc,
          y: ac
        } = mc;
        pa.style.left = `${Fc}px`, pa.style.top = `${ac}px`, M({
          left: Fc,
          top: ac
        });
      },
      fr = () => {
        const mc = $Qv(r),
          Fc = {
            width: pa.offsetWidth,
            height: pa.offsetHeight
          },
          ac = dd => {
            G($?.offsetHeight ?? 0), z(jQv({
              inputTop: dd,
              inputHeight: Fc.height,
              noticeHeight: $?.offsetHeight ?? 0,
              viewportHeight: mc.height
            }));
          },
          Bu = oe.current;
        if (Bu) {
          const dd = DUl({
            position: {
              x: Bu.left,
              y: Bu.top
            },
            viewport: mc,
            inputSize: Fc
          });
          oe.current = {
            left: dd.x,
            top: dd.y
          }, yl(dd), ac(dd.y);
          return;
        }
        const Qd = BK0({
          anchor: me,
          viewport: mc,
          inputSize: Fc,
          nudge: Q.current
        });
        yl(Qd), ac(Qd.y), ot.current?.();
      };
    X.current = fr, fr();
    const Qa = new ResizeObserver(fr);
    return Qa.observe(pa), $ && Qa.observe($), () => {
      Qa.disconnect(), X.current = null;
    };
  }, kn = [me, r, N, o, $, ot], e[95] = r, e[96] = N, e[97] = o, e[98] = $, e[99] = ot, e[100] = me, e[101] = zn, e[102] = kn) : (zn = e[101], kn = e[102]), _pc(zn, kn);
  const Di = P !== null;
  let on, Xt;
  e[103] !== N || e[104] !== Di ? (on = () => {
    !Di || !N || ie.current?.commands.focus("end");
  }, Xt = [Di, N], e[103] = N, e[104] = Di, e[105] = on, e[106] = Xt) : (on = e[105], Xt = e[106]), UQv(on, Xt);
  let vn;
  e[107] !== P ? (vn = function (yl) {
    yl.stopPropagation(), ce.current = !1, !(le.current !== null || yl.button !== 0 || P === null || !mvC(yl.target)) && (yl.preventDefault(), yl.currentTarget.setPointerCapture(yl.pointerId), le.current = {
      pointerId: yl.pointerId,
      startClientX: yl.clientX,
      startClientY: yl.clientY,
      originLeft: P.left,
      originTop: P.top,
      isDragging: !1
    });
  }, e[107] = P, e[108] = vn) : vn = e[108];
  const Hn = vn;
  let Rn;
  e[109] !== r || e[110] !== $?.offsetHeight || e[111] !== P?.left || e[112] !== P?.top ? (Rn = function (yl) {
    yl.stopPropagation();
    let fr = le.current;
    if (!fr || yl.pointerId !== fr.pointerId) return;
    if (!fr.isDragging) {
      const Bu = yl.clientX - fr.startClientX,
        Qd = yl.clientY - fr.startClientY;
      if (Math.hypot(Bu, Qd) < FZt) return;
      fr = {
        ...fr,
        startClientX: yl.clientX,
        startClientY: yl.clientY,
        originLeft: P?.left ?? fr.originLeft,
        originTop: P?.top ?? fr.originTop,
        isDragging: !0
      }, le.current = fr, ce.current = !0, de(!0);
    }
    const Qa = A.current,
      mc = $Qv(r),
      Fc = Qa?.offsetHeight ?? 0,
      ac = DUl({
        position: {
          x: fr.originLeft + (yl.clientX - fr.startClientX),
          y: fr.originTop + (yl.clientY - fr.startClientY)
        },
        viewport: mc,
        inputSize: {
          width: Qa?.offsetWidth ?? 0,
          height: Fc
        }
      });
    oe.current = {
      left: ac.x,
      top: ac.y
    }, z(jQv({
      inputTop: ac.y,
      inputHeight: Fc,
      noticeHeight: $?.offsetHeight ?? 0,
      viewportHeight: mc.height
    })), Qa && (Qa.style.left = `${ac.x}px`, Qa.style.top = `${ac.y}px`);
  }, e[109] = r, e[110] = $?.offsetHeight, e[111] = P?.left, e[112] = P?.top, e[113] = Rn) : Rn = e[113];
  const Bn = Rn;
  let Hi;
  e[114] === Symbol.for("react.memo_cache_sentinel") ? (Hi = function (yl) {
    if (!yl.isDragging) return;
    de(!1);
    const fr = oe.current;
    fr && M({
      left: fr.left,
      top: fr.top
    });
  }, e[114] = Hi) : Hi = e[114];
  const vi = Hi;
  let nr;
  e[115] === Symbol.for("react.memo_cache_sentinel") ? (nr = function (yl) {
    const fr = le.current;
    return !fr || yl.pointerId !== fr.pointerId ? null : (le.current = null, yl.currentTarget.hasPointerCapture(fr.pointerId) && yl.currentTarget.releasePointerCapture(fr.pointerId), vi(fr), fr);
  }, e[115] = nr) : nr = e[115];
  const $i = nr;
  let mi;
  e[116] === Symbol.for("react.memo_cache_sentinel") ? (mi = function () {
    const yl = le.current;
    yl && (le.current = null, ce.current = !1, vi(yl));
  }, e[116] = mi) : mi = e[116];
  const _r = mi;
  let rs;
  e[117] === Symbol.for("react.memo_cache_sentinel") ? (rs = function (yl) {
    yl.stopPropagation();
    const fr = $i(yl);
    fr && !fr.isDragging && ie.current?.commands.focus();
  }, e[117] = rs) : rs = e[117];
  const As = rs;
  let Wr;
  e[118] === Symbol.for("react.memo_cache_sentinel") ? (Wr = function (yl) {
    $i(yl), ce.current = !1;
  }, e[118] = Wr) : Wr = e[118];
  const Ji = Wr;
  let gs;
  e[119] === Symbol.for("react.memo_cache_sentinel") ? (gs = function (yl) {
    ce.current && (ce.current = !1, yl.preventDefault(), yl.stopPropagation());
  }, e[119] = gs) : gs = e[119];
  const zs = gs,
    Jr = LYe(!0),
    mo = l.length > 0 || c ? "Describe the change" : `Describe the change or ${vr ? "\u2318+L" : "Ctrl+L"} to add to chat`;
  let ml;
  e[120] !== n || e[121] !== Gn.inspecting || e[122] !== f || e[123] !== Di || e[124] !== p ? (ml = {
    agentReference: n,
    covered: Gn.inspecting,
    revealed: Di,
    escapeRef: f,
    onCancel: p
  }, e[120] = n, e[121] = Gn.inspecting, e[122] = f, e[123] = Di, e[124] = p, e[125] = ml) : ml = e[125];
  const {
      tray: Pa,
      onEscape: Or
    } = cvC(ml),
    go = c || U ? "toolbar" : "pill";
  let $s;
  e[126] !== Gn.onEditCss || e[127] !== l || e[128] !== c || e[129] !== w ? ($s = c ? OYe(EGv, {
    onEditCss: Gn.onEditCss,
    token: w ? OYe(qGv, {
      crop: w.crop,
      label: w.label
    }) : l.length > 0 && OYe(Ruc, {
      elements: l
    })
  }) : void 0, e[126] = Gn.onEditCss, e[127] = l, e[128] = c, e[129] = w, e[130] = $s) : $s = e[130];
  const ha = $s,
    Jo = Ei || be.images.length > 0;
  let Ol;
  e[131] !== In || e[132] !== Tn || e[133] !== gn || e[134] !== Jo ? (Ol = CGv({
    hasContent: Jo,
    isActivating: In,
    isRecording: gn,
    isProcessing: Tn
  }), e[131] = In, e[132] = Tn, e[133] = gn, e[134] = Jo, e[135] = Ol) : Ol = e[135];
  const Zs = Ol;
  let io;
  e[136] !== Zs || e[137] !== c || e[138] !== It || e[139] !== Et ? (io = c && Zs.showsSwitch ? OYe(Suc, {
    onSendImmediatelyChange: Et,
    sendImmediately: It
  }) : void 0, e[136] = Zs, e[137] = c, e[138] = It, e[139] = Et, e[140] = io) : io = e[140];
  const Yo = io;
  let nc;
  e[141] !== P ? (nc = P ?? {
    visibility: "hidden"
  }, e[141] = P, e[142] = nc) : nc = e[142];
  const wo = nc,
    bl = Pa !== null;
  let hl, Fi;
  e[143] !== Gn.noteFrame || e[144] !== ae || e[145] !== c ? (hl = Ma(c ? Jye.frame : Xen.frame, yFn.input, ae && yFn.inputDragging, Gn.noteFrame), Fi = pi("glass-browser-design-input", hl.className), e[143] = Gn.noteFrame, e[144] = ae, e[145] = c, e[146] = hl, e[147] = Fi) : (hl = e[146], Fi = e[147]);
  let Kn, dr;
  e[148] !== b ? (Kn = () => b(!0), dr = () => b(!1), e[148] = b, e[149] = Kn, e[150] = dr) : (Kn = e[149], dr = e[150]);
  let Gr;
  e[151] !== hl.style || e[152] !== wo ? (Gr = {
    ...hl.style,
    ...wo
  }, e[151] = hl.style, e[152] = wo, e[153] = Gr) : Gr = e[153];
  let es;
  e[154] !== W || e[155] !== K || e[156] !== c || e[157] !== bl ? (es = bl && OYe("div", {
    "aria-hidden": !0,
    "data-design-input-surface": !0,
    ...Ma(yFn.traySurface, c ? Jye.traySurface : Xen.traySurface, W ? yFn.traySurfaceBelow : yFn.traySurfaceAbove),
    style: {
      height: `calc(100% + ${Z7i + K}px)`
    }
  }), e[154] = W, e[155] = K, e[156] = c, e[157] = bl, e[158] = es) : es = e[158];
  let Si;
  e[159] === Symbol.for("react.memo_cache_sentinel") ? (Si = {
    0: {},
    2: {
      className: "glass-1n2onr6"
    },
    1: {
      className: "glass-1s85apg"
    },
    3: {
      className: "glass-1n2onr6 glass-1s85apg"
    }
  }, e[159] = Si) : Si = e[159];
  const Bs = Si[!!bl << 1 | !!Gn.inspecting << 0],
    Cr = !c,
    Hr = !c && U;
  let Us;
  e[160] !== Cr || e[161] !== Hr ? (Us = {
    ...sPt,
    modelSelection: Cr,
    modes: Hr
  }, e[160] = Cr, e[161] = Hr, e[162] = Us) : Us = e[162];
  const _o = c && !Zs.shown,
    Li = c ? Pi : _e,
    cr = c ? bl ? rGv : $Ls : bl ? sGv : muc;
  let ar;
  e[163] !== n || e[164] !== go || e[165] !== Gn.list || e[166] !== be.applySelectionSideEffects || e[167] !== be.handleMentionQueryChange || e[168] !== be.handleSaveImageDrawing || e[169] !== be.handleSkillSelected || e[170] !== be.images || e[171] !== be.isMentionItemsLoading || e[172] !== be.mcpServers || e[173] !== be.mentionItems || e[174] !== be.promptInputRef || e[175] !== be.resolvePastChatFirstPrompt || e[176] !== be.skillsItems || e[177] !== be.slashCommands || e[178] !== be.toggleMCPServer || e[179] !== pt || e[180] !== Oe || e[181] !== Ke || e[182] !== it || e[183] !== Gt || e[184] !== s || e[185] !== ha || e[186] !== Or || e[187] !== mo || e[188] !== Yo || e[189] !== Us || e[190] !== _o || e[191] !== Li || e[192] !== cr || e[193] !== An ? (ar = OYe(X7i, {
    agentReference: n,
    applySelectionSideEffects: be.applySelectionSideEffects,
    capabilities: Us,
    clearOnReadOnly: !1,
    compactOverride: go,
    editorPanelFocusedRef: Jr,
    forceMicWhileRunning: !0,
    hidePlusButton: !0,
    hideToolbar: _o,
    images: be.images,
    isMentionItemsLoading: be.isMentionItemsLoading,
    isReadOnly: s,
    leadingRowContent: ha,
    mcpServers: be.mcpServers,
    mentionChipPresentation: oGv,
    mentionItems: be.mentionItems,
    modelPickerWrapperPresentation: "design-overlay",
    onEditorReady: pt,
    onEscape: Or,
    onImageDrop: Oe,
    onImageRemove: Ke,
    onSaveImageDrawing: be.handleSaveImageDrawing,
    onImageSelect: it,
    onMentionQueryChange: be.handleMentionQueryChange,
    onSkillSelected: be.handleSkillSelected,
    onSubmit: Gt,
    onToggleMCPServer: be.toggleMCPServer,
    placeholder: mo,
    preferProvidedPlaceholder: !0,
    primarySubmitAction: Li,
    promptInputRef: be.promptInputRef,
    promptInputStylexStyles: cr,
    ariaLabelKind: "designMode",
    resolvePastChatFirstPrompt: be.resolvePastChatFirstPrompt,
    showPlaceholderWhenOnlyMentions: !0,
    skillsItems: be.skillsItems,
    slashCommands: be.slashCommands,
    slashMenuPlacement: "top-start",
    statusReactive: HQv,
    toolbarLeftLeadingContent: Yo,
    trailingRowContent: Gn.list,
    variant: "compact",
    voiceState: An
  }), e[163] = n, e[164] = go, e[165] = Gn.list, e[166] = be.applySelectionSideEffects, e[167] = be.handleMentionQueryChange, e[168] = be.handleSaveImageDrawing, e[169] = be.handleSkillSelected, e[170] = be.images, e[171] = be.isMentionItemsLoading, e[172] = be.mcpServers, e[173] = be.mentionItems, e[174] = be.promptInputRef, e[175] = be.resolvePastChatFirstPrompt, e[176] = be.skillsItems, e[177] = be.slashCommands, e[178] = be.toggleMCPServer, e[179] = pt, e[180] = Oe, e[181] = Ke, e[182] = it, e[183] = Gt, e[184] = s, e[185] = ha, e[186] = Or, e[187] = mo, e[188] = Yo, e[189] = Us, e[190] = _o, e[191] = Li, e[192] = cr, e[193] = An, e[194] = ar) : ar = e[194];
  let Ki;
  e[195] !== Bs || e[196] !== ar ? (Ki = OYe("div", {
    ...Bs,
    children: ar
  }), e[195] = Bs, e[196] = ar, e[197] = Ki) : Ki = e[197];
  let _s;
  e[198] !== W || e[199] !== Pa || e[200] !== bl ? (_s = bl ? OYe("div", {
    ...{
      0: {
        className: "glass-10l6tqk glass-u96u03 glass-3m8u43 glass-wmwtye"
      },
      1: {
        className: "glass-10l6tqk glass-u96u03 glass-3m8u43 glass-1d1n87m"
      }
    }[!!W << 0],
    "data-design-input-notice": !0,
    ref: H,
    children: Pa
  }) : null, e[198] = W, e[199] = Pa, e[200] = bl, e[201] = _s) : _s = e[201];
  let Hs;
  e[202] !== ae ? (Hs = ae && OYe("div", {
    "aria-hidden": "true",
    className: "glass-10l6tqk glass-10a8y8t glass-1n327nk glass-i9pz9s"
  }), e[202] = ae, e[203] = Hs) : Hs = e[203];
  let Is;
  e[204] !== Gn.inspector || e[205] !== Hn || e[206] !== Bn || e[207] !== Fi || e[208] !== Kn || e[209] !== dr || e[210] !== Gr || e[211] !== es || e[212] !== Ki || e[213] !== _s || e[214] !== Hs ? (Is = hvC("div", {
    className: Fi,
    onClickCapture: zs,
    onLostPointerCapture: _r,
    onPointerCancel: Ji,
    onPointerDown: Hn,
    onPointerEnter: Kn,
    onPointerLeave: dr,
    onPointerMove: Bn,
    onPointerUp: As,
    ref: A,
    style: Gr,
    children: [es, Ki, _s, Gn.inspector, Hs]
  }), e[204] = Gn.inspector, e[205] = Hn, e[206] = Bn, e[207] = Fi, e[208] = Kn, e[209] = dr, e[210] = Gr, e[211] = es, e[212] = Ki, e[213] = _s, e[214] = Hs, e[215] = Is) : Is = e[215];
  const Ls = Is;
  let xa;
  return e[216] !== T || e[217] !== Ls ? (xa = OYe(cYv, {
    paneId: T,
    children: Ls
  }), e[216] = T, e[217] = Ls, e[218] = xa) : xa = e[218], xa;
}
function gvC(t) {
  return t.file;
}
function vvC(t) {
  return t.file;
}
function _vC(t) {
  return t.file;
}
var Z7i,
  yFn,
  HQv,
  WQv,
  bvC = L({
    "browser-design-mode-comment-input.react.js"() {
      "use strict";

      E(), ice(), Rt(), nf(), qn(), Ri(), Ug(), qOs(), EKv(), Qxs(), r6(), Sut(), Rdt(), I2t(), Fdt(), Q7i(), H7i(), IGv(), r7i(), cWl(), Adt(), K5n(), jLs(), xdt(), ovC(), uvC(), Z7i = 8, yFn = {
        input: {
          kVAEAm: "glass-10l6tqk",
          kskxy: "glass-xkaroo",
          kfzvcC: "glass-67bb7w",
          $$css: !0
        },
        inputDragging: {
          kkrTdU: "glass-i9pz9s",
          kfSwDN: "glass-87ps6o",
          $$css: !0
        },
        traySurface: {
          kVAEAm: "glass-10l6tqk",
          kbCHJM: "glass-u96u03",
          kCIrl2: "glass-3m8u43",
          kaIpWk: "glass-1828qc5",
          $$css: !0
        },
        traySurfaceBelow: {
          k87sOh: "glass-13vifvy",
          $$css: !0
        },
        traySurfaceAbove: {
          krVfgx: "glass-1ey2m1c",
          $$css: !0
        }
      }, HQv = new aa("done"), WQv = ["[data-design-input-notice]", ".ProseMirror", ".ui-prompt-input-editor__content", "[contenteditable]", "[data-composer-tray-list]", "a", "button", "input", "label", "select", "textarea", '[role="button"]', '[role="combobox"]', '[role="listbox"]', '[role="menuitem"]', '[role="option"]', '[role="switch"]', '[role="textbox"]'].join(", ");
    }
  });
import { c as yvC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as SvC, useContext as kvC } from "./react-runtime/react/esm-index-production.js";
import { jsx as wvC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function CvC(t) {
  const e = yvC(3),
    n = kvC(GQv);
  let i;
  return e[0] !== t || e[1] !== n ? (i = n(t), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
var GQv,
  TvC = L({
    "browser-design-mode-comment-input-slot.react.js"() {
      "use strict";

      E(), bvC(), GQv = SvC(t => wvC(fvC, {
        ...t
      }));
    }
  });
function EvC(t, e) {
  const n = {
    "--annotation-hue-color": `var(--cursor-${t})`
  };
  return e ? {
    ...n,
    inset: "auto",
    left: e.left,
    top: e.top,
    width: e.width,
    height: e.height
  } : n;
}
var vtn,
  IvC = L({
    "browser-design-mode-overlay-root-style.js"() {
      "use strict";

      E(), vtn = {
        root: {
          kVAEAm: "glass-10l6tqk",
          kpwlN0: "glass-10a8y8t",
          kY2c9j: "glass-1u8a7rm",
          kVQacm: "glass-7giv3",
          kkrTdU: "glass-sid9ct",
          kFalU9: "glass-5ve5x3",
          kZeWKH: "glass-8du1vd",
          kSiTet: "glass-1hc1fzr",
          ku685b: "glass-kcp37y",
          k1ekBW: "glass-qfjuw0",
          kIyJzY: "glass-1s89933",
          kAMwcw: "glass-18p7sur",
          kIr0Dl: "glass-f1rc6",
          kzIqYQ: "glass-jjy9ie",
          $$css: !0
        },
        exiting: {
          kSiTet: "glass-g01cxk",
          ku685b: "glass-1eyulb6",
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        suspended: {
          kkrTdU: "glass-t0e3qv",
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        annotating: {
          kkrTdU: "glass-16b2mw6",
          $$css: !0
        },
        annotatingNote: {
          kkrTdU: "glass-t0e3qv",
          $$css: !0
        },
        textEditing: {
          kfzvcC: "glass-47corl",
          $$css: !0
        }
      };
    }
  });
import { c as qQv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as xvC, useRef as bpc } from "./react-runtime/react/esm-index-production.js";
function AvC(t) {
  return t !== "idle";
}
function RvC(t, e) {
  const n = qQv(4);
  let i, r;
  n[0] !== e || n[1] !== t ? (i = () => {
    if (t) return t.current = e, () => {
      t.current = "idle";
    };
  }, r = [t, e], n[0] = e, n[1] = t, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), xvC(i, r);
}
function PvC(t) {
  const e = qQv(5),
    n = bpc(null),
    i = bpc(!1),
    r = bpc("idle");
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = u => {
    n.current = u, u && i.current && (i.current = !1, u.focusAndSelect());
  }, e[0] = s) : s = e[0];
  const o = s;
  let a;
  e[1] !== t ? (a = () => {
    if (n.current) {
      i.current = !1, n.current.focusAndSelect();
      return;
    }
    AvC(r.current) || (i.current = !0, t());
  }, e[1] = t, e[2] = a) : a = e[2];
  const l = a;
  let c;
  return e[3] !== l ? (c = {
    handleOmnibarRef: o,
    requestOmnibarFocus: l,
    designModePhaseRef: r
  }, e[3] = l, e[4] = c) : c = e[4], c;
}
var zQv = L({
  "browser-omnibar-focus.react.js"() {
    "use strict";

    E();
  }
});
function MvC(t) {
  return new Promise(e => {
    const n = t.setTimeout(e, QQv);
    t.requestAnimationFrame(() => t.requestAnimationFrame(() => {
      t.clearTimeout(n), e();
    }));
  });
}
async function ypc(t, e, n) {
  if (!t) throw new Error("Browser view not found");
  const i = await t.getWebContentsId();
  if (i === void 0) throw new Error("Could not get webContentsId for browser view.");
  const r = await e.executeCommand("cursor.browserAutomation.captureWebviewScreenshot", i, {
    ...n,
    wantsDataUrl: !1
  });
  if (!r?.success || !r.buffer) throw new Error(r?.error ?? "Screenshot capture failed");
  return new Blob([r.buffer.buffer], {
    type: r.mimeType ?? "image/png"
  });
}
async function Spc(t) {
  const e = await ypc(t.mgr, t.commandService, {
    screenshotType: "element",
    bounds: t.bounds
  });
  return new File([e], t.fileName, {
    type: e.type
  });
}