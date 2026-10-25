function NpS(t) {
  const e = vwe(43),
    {
      header: n,
      body: i,
      backgroundNudge: r
    } = t,
    {
      approvalReason: s,
      canExpandTerminalDetails: o,
      cardChrome: a,
      commandSummary: l,
      expanded: c,
      isDismissed: u,
      isGeneratingCommand: d,
      hasBodyContent: h,
      isPending: p,
      lineAction: f,
      lineDetails: g,
      loading: _,
      onExpandChange: b,
      onToggle: y,
      rootClassName: S,
      startedAtMs: k
    } = Yvi("ShellToolCall.Root");
  if (u) {
    let O;
    return e[0] !== l ? (O = Fg(DC, {
      action: "Skipped",
      details: l,
      tone: "dimmed"
    }), e[0] = l, e[1] = O) : O = e[1], O;
  }
  if (d) {
    let O;
    return e[2] === Symbol.for("react.memo_cache_sentinel") ? (O = Fg(DC, {
      action: "Generating command",
      loading: !0
    }), e[2] = O) : O = e[2], O;
  }
  let w;
  e[3] !== r || e[4] !== k ? (w = O => r === null ? O : Fg(hsp, {
    show: !0,
    delayMs: r.delayMs ?? 5e3,
    startedAtMs: k,
    onBackground: r.onSendToBackground,
    children: O
  }), e[3] = r, e[4] = k, e[5] = w) : w = e[5];
  const T = w;
  if (a) {
    const O = p ? 0 : void 0,
      U = o ? "" : void 0;
    let j;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? (j = Ccp(), e[6] = j) : j = e[6];
    const $ = p ? Ev.cardPendingTint : null;
    let H;
    e[7] !== $ ? (H = [j, $], e[7] = $, e[8] = H) : H = e[8];
    const W = o ? y : void 0,
      z = o ? b : void 0,
      K = h ? i : null;
    let G;
    e[9] !== c || e[10] !== n || e[11] !== _ || e[12] !== H || e[13] !== W || e[14] !== z || e[15] !== K ? (G = Fg(o0n, {
      header: n,
      loading: _,
      expanded: c,
      collapsedHeight: "var(--ui-shell-tool-call-output-preview-height)",
      expandable: !1,
      rootStyle: H,
      onHeaderClick: W,
      onExpandChange: z,
      children: K
    }), e[9] = c, e[10] = n, e[11] = _, e[12] = H, e[13] = W, e[14] = z, e[15] = K, e[16] = G) : G = e[16];
    let Y;
    e[17] !== S || e[18] !== G || e[19] !== O || e[20] !== U ? (Y = Fg("div", {
      className: S,
      tabIndex: O,
      "data-shell-tool-call-marker": "root",
      "data-shell-tool-call-expandable": U,
      children: G
    }), e[17] = S, e[18] = G, e[19] = O, e[20] = U, e[21] = Y) : Y = e[21];
    const Q = Y;
    let X;
    e[22] !== s || e[23] !== p || e[24] !== Q ? (X = p && s ? Fg(tUr, {
      reason: s,
      children: Q
    }) : Q, e[22] = s, e[23] = p, e[24] = Q, e[25] = X) : X = e[25];
    let ee;
    return e[26] !== X || e[27] !== T ? (ee = T(X), e[26] = X, e[27] = T, e[28] = ee) : ee = e[28], ee;
  }
  const I = o ? "" : void 0,
    A = h ? i : null;
  let P;
  e[29] !== c || e[30] !== f || e[31] !== g || e[32] !== _ || e[33] !== b || e[34] !== A ? (P = Fg(ZY, {
    action: f,
    details: g,
    loading: _,
    shimmerDetails: !1,
    open: c,
    onOpenChange: b,
    headerStyle: Ev.collapsibleHeader,
    children: A
  }), e[29] = c, e[30] = f, e[31] = g, e[32] = _, e[33] = b, e[34] = A, e[35] = P) : P = e[35];
  let M;
  e[36] !== S || e[37] !== I || e[38] !== P ? (M = Fg("div", {
    className: S,
    "data-shell-tool-call-marker": "root",
    "data-shell-tool-call-expandable": I,
    children: P
  }), e[36] = S, e[37] = I, e[38] = P, e[39] = M) : M = e[39];
  let N;
  return e[40] !== M || e[41] !== T ? (N = T(M), e[40] = M, e[41] = T, e[42] = N) : N = e[42], N;
}
function uup(t) {
  const e = vwe(14);
  let n, i;
  e[0] !== t ? ({
    children: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  e[3] !== n ? (r = DpS(n), e[3] = n, e[4] = r) : r = e[4];
  const s = r,
    o = s.openInTerminal?.onOpen;
  let a;
  e[5] !== s.backgroundNudge || e[6] !== s.body || e[7] !== s.header ? (a = Fg(NpS, {
    header: s.header,
    body: s.body,
    backgroundNudge: s.backgroundNudge
  }), e[5] = s.backgroundNudge, e[6] = s.body, e[7] = s.header, e[8] = a) : a = e[8];
  let l;
  return e[9] !== i || e[10] !== s.allowlistMenu || e[11] !== o || e[12] !== a ? (l = Fg(AEa, {
    ...i,
    allowlistMenu: s.allowlistMenu,
    onOpenExternalTerminal: o,
    children: a
  }), e[9] = i, e[10] = s.allowlistMenu, e[11] = o, e[12] = a, e[13] = l) : l = e[13], l;
}
var dup,
  hup,
  Ev,
  pup,
  mup,
  fup,
  gup,
  vup,
  _up,
  bup,
  LEa,
  IHt,
  yup = L({
    "ShellToolCallView.js"() {
      "use strict";

      E(), Za(), U8r(), Sw(), pwe(), y2(), Hrt(), rv(), iEa(), yO(), psp(), IhS(), o8r(), eUr(), Kvi(), $vi(), gae(), qhS(), u0n(), mEa(), w2e(), npS(), vEa(), Zu(), nL(), n$(), i9h(), xd(), kEa(), skt(), dup = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, hup = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Ev = {
        root: {
          kGuDYH: "ui-10y1rkc",
          kLWn49: "ui-1bcdmom",
          kg3NbH: "ui-njsko4",
          "--ui-collapsible-content-outdent": "ui-5q1fac",
          "--ui-collapsible-action-hover-color": "ui-1erm4r8",
          "--ui-collapsible-details-hover-color": "ui-1laz636",
          $$css: !0
        },
        collapsibleHeader: {
          kZCmMZ: "ui-1c1uobl",
          kwRFfy: "ui-yri2b",
          kXHlph: "ui-1plvlek",
          kORKVm: "ui-ryxfnj",
          kg5iWk: "ui-brixnn",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        pending: {
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          $$css: !0
        },
        cardPendingTint: {
          kLZC3w: "ui-ccbpao",
          k26BEO: "ui-oex33d",
          kL6WhQ: "ui-1ih835e",
          kaZRDh: "ui-1rzsz3d",
          $$css: !0
        },
        expandable: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        card: {
          kMwMTN: "ui-1heor9g",
          "--ui-shell-tool-call-output-preview-height": "ui-hva7bn",
          $$css: !0
        },
        accordionBody: {
          kVAEAm: "ui-1n2onr6",
          kWkggS: "ui-m93sqd",
          kaIpWk: "ui-1m7fhj7",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        accordionBodyPending: {
          kLZC3w: "ui-ccbpao",
          k26BEO: "ui-oex33d",
          kL6WhQ: "ui-1ih835e",
          kaZRDh: "ui-1rzsz3d",
          $$css: !0
        },
        prompt: {
          kMwMTN: "ui-4b2ntj",
          kfSwDN: "ui-87ps6o",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kMv6JI: "ui-ul7cyv",
          $$css: !0
        },
        iconSwap: {
          k1xSpc: "ui-3nfvp2",
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        iconDefault: {
          k1xSpc: "ui-3nfvp2 ui-1hc9yaz",
          $$css: !0
        },
        iconHover: {
          k1xSpc: "ui-1s85apg ui-1qie3za",
          $$css: !0
        },
        descriptionRow: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          kMv6JI: "ui-1acoasx",
          kMwMTN: "ui-19aaqeu",
          kVQacm: "ui-b3r6kr",
          khDVqt: "ui-uxw1ft",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        },
        description: {
          kMwMTN: "ui-19aaqeu",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        },
        summary: {
          kMwMTN: "ui-4b2ntj",
          kmuXW: "ui-2lah0s",
          khDVqt: "ui-uxw1ft",
          koQZXg: "ui-3zwt15",
          $$css: !0
        },
        lineDetails: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        lineDescription: {
          kMwMTN: "ui-4b2ntj ui-13lsqh6",
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        lineSummaryHiddenInMutedScope: {
          k1xSpc: "ui-1s85apg",
          $$css: !0
        },
        lineSummary: {
          kMwMTN: "ui-1e4uaio ui-3exzlv",
          kmuXW: "ui-2lah0s",
          khDVqt: "ui-uxw1ft",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        command: {
          "--shiki-foreground": "ui-vklimw",
          "--shiki-background": "ui-17ewauw",
          "--shiki-token-constant": "ui-9tmpk5",
          "--shiki-token-string": "ui-18vm651",
          "--shiki-token-comment": "ui-1ik42a",
          "--shiki-token-keyword": "ui-kku3mu",
          "--shiki-token-parameter": "ui-1su96kt",
          "--shiki-token-function": "ui-2mblr3",
          "--shiki-token-string-expression": "ui-gogf4t",
          "--shiki-token-punctuation": "ui-hy21gc",
          "--shiki-token-link": "ui-1yttsje",
          "--shiki-token-tag": "ui-8glpkh",
          "--shiki-token-attribute": "ui-sai7u5",
          "--shiki-token-property": "ui-15fkwfp",
          "--shiki-token-type": "ui-ma43zw",
          "--shiki-token-variable": "ui-1sshnkg",
          "--shiki-token-class": "ui-myzfoo",
          "--shiki-token-language-variable": "ui-bf1v11",
          "--shiki-token-constant-variable": "ui-1kvemty",
          k1xSpc: "ui-1lliihq",
          kMwMTN: "ui-4b2ntj",
          kHjlTd: "ui-1mzt3pk",
          khDVqt: "ui-126k92a",
          k8WAf4: "ui-1lqmthn",
          kg3NbH: "ui-w3enoh",
          kfSwDN: "ui-1hx0egp",
          kaIpWk: "ui-2u8bby",
          kTgw9: "ui-13faqbe",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kMv6JI: "ui-ul7cyv",
          $$css: !0
        },
        commandWithMenu: {
          kpe85a: "ui-1hohg09",
          $$css: !0
        },
        commandWithStop: {
          kpe85a: "ui-1n20xcs",
          $$css: !0
        },
        terminalCommandRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          $$css: !0
        },
        terminalCommandText: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        bodyMenu: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-1jgjl8u",
          kCIrl2: "ui-1s3hisn",
          kY2c9j: "ui-1vjfegm",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        tokenWhitespace: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        tokenCommand: {
          kMwMTN: "ui-mu0y7t",
          $$css: !0
        },
        tokenFlag: {
          kMwMTN: "ui-dhzqjk",
          $$css: !0
        },
        tokenString: {
          kMwMTN: "ui-175g8x0",
          $$css: !0
        },
        tokenOperator: {
          kMwMTN: "ui-1iile",
          $$css: !0
        },
        tokenVariable: {
          kMwMTN: "ui-1h5341x",
          $$css: !0
        },
        tokenText: {
          kMwMTN: "ui-1372006",
          $$css: !0
        },
        output: {
          kMwMTN: "ui-4b2ntj",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1meegvc",
          kGO01o: "ui-1rgtt3y",
          kE3dHu: "ui-4pf3lq",
          khDVqt: "ui-126k92a",
          kHjlTd: "ui-1mzt3pk",
          kfSwDN: "ui-1hx0egp",
          kaIpWk: "ui-2u8bby",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kMv6JI: "ui-ul7cyv",
          $$css: !0
        },
        outputPreview: {
          kysU6D: "ui-jyslct",
          kWkggS: "ui-jbqb8w",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-3ieub6",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          kskxy: "ui-kc3upt",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-uve7l6",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          k9WMMc: "ui-dpxx8g",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kVAEAm: "ui-1n2onr6",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        outputPreviewClickable: {
          kkrTdU: "ui-1ypdohk",
          kMeerF: "ui-1k57tk5 ui-1l9t207",
          k3XXqK: "ui-1t137rt ui-hlp2gg",
          kInvED: "ui-1wfwxd8 ui-1n5q8uh",
          kjBf7l: "ui-1uczgqu ui-1xwnvu1",
          kGVxlE: "ui-1gnnqk1 ui-yjiro7",
          $$css: !0
        },
        outputPreviewTopFade: {
          kMwMTN: "ui-1heor9g",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          k96MEf: "ui-1y3wzot",
          k75S9Q: "ui-1wlytlt",
          kLBHJ3: "ui-b0dqd5",
          kgzTxl: "ui-147sygt",
          kxmVGU: "ui-12maryy",
          k3DiCg: "ui-syc6r8",
          km8f2m: "ui-kk1bqk",
          $$css: !0
        },
        outputPreviewText: {
          k1xSpc: "ui-1lliihq",
          kB7OPa: "ui-9f619",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        expandedScrollArea: {
          kskxy: "ui-e91c59",
          $$css: !0
        },
        headerActionsAnchor: {
          kVAEAm: "ui-1n2onr6",
          kSGwAc: "ui-kh2ocl",
          kmuXW: "ui-2lah0s",
          koQZXg: "ui-8x9d4c",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        headerActionsSpacer: {
          k1xSpc: "ui-1s85apg ui-1mt41kw ui-19a1nx4 ui-cl7ok3",
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-jm9jq1",
          $$css: !0
        },
        headerActionsSpacerWithStop: {
          kzqmXN: "ui-k0i2ko",
          $$css: !0
        },
        headerActions: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kVAEAm: "ui-10l6tqk",
          kCIrl2: "ui-3m8u43",
          k87sOh: "ui-wa60dl",
          k3aq6I: "ui-1cb1t30",
          kMwMTN: "ui-19aaqeu ui-7gh5u8",
          kSiTet: "ui-g01cxk ui-1ljwrgm ui-e57cdq ui-1euntei",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6ekqhr",
          kfzvcC: "ui-47corl ui-mydocw ui-1annlqo",
          $$css: !0
        },
        approvalRow: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kjj79g: "ui-1qughib",
          kLKAdn: "ui-f6zju3",
          kGO01o: "ui-1xlntvz",
          $$css: !0
        },
        approvalRowCollapsed: {
          kOIVth: "ui-11twubx",
          $$css: !0
        },
        approvalRowLeft: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          k7Eaqz: "ui-euugli",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kE3dHu: "ui-4pf3lq",
          koQZXg: "ui-rwqdqc",
          $$css: !0
        },
        modeDropdownTrigger: {
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        modeDropdownLabel: {
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        skipButton: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          $$css: !0
        },
        approvalRowRight: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          kjj79g: "ui-13a6bvl",
          kpe85a: "ui-1yxiud8",
          $$css: !0
        },
        approvalRowRightSqueezable: {
          kmuXW: "ui-s83m0k",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        approvalRowRightCollapsed: {
          kOIVth: "ui-11twubx",
          $$css: !0
        },
        allowlistButtonGroup: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        allowlistButtonWrapper: {
          k1xSpc: "ui-78zum5",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kjj79g: "ui-13a6bvl",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        allowlistButton: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kzqmXN: "ui-14atkfc",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        allowlistButtonLabel: {
          k1xSpc: "ui-1lliihq",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-b3r6kr",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        runButton: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          $$css: !0
        },
        runButtonPrimary: {
          kMwMTN: "ui-1ahwzi8",
          $$css: !0
        },
        ctaActionLabel: {
          kMwMTN: "ui-1ahwzi8",
          $$css: !0
        },
        allowlistMenuRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        allowlistMenuIndent: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          $$css: !0
        },
        allowlistMenuLabel: {
          k1xSpc: "ui-104kibb",
          kdZRtv: "ui-1l13ptj",
          kgKLqz: "ui-1ua5tub",
          kJFfOR: "ui-1h7i4cw",
          kVQacm: "ui-b3r6kr",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          kTgw9: "ui-13faqbe",
          $$css: !0
        },
        allowlistFooterButton: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        glassStop: {
          kVAEAm: "ui-1n2onr6",
          kmuXW: "ui-2lah0s",
          k1xSpc: "ui-wz0xwf",
          kgQiWS: "ui-1ku5rj1",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kLWn49: "ui-14ju556",
          kaIpWk: "ui-1i4c3av",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kWkggS: "ui-1j3stzh ui-144aj7e",
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        glassStopMark: {
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-3fc6fb",
          kZKoxP: "ui-11yvok1",
          kOBAk4: "ui-1plog1",
          kaIpWk: "ui-qnd6j8",
          kWkggS: "ui-1tr3qzr",
          $$css: !0
        },
        allowlistTooltip: {
          khDVqt: "ui-126k92a",
          kHjlTd: "ui-j0a0fe",
          kTgw9: "ui-13faqbe",
          $$css: !0
        },
        allowlistPreviewSurface: {
          k7Eaqz: "ui-1jzhcrs",
          ks0D6T: "ui-vto1wr",
          $$css: !0
        }
      }, pup = /"(?:[^"\\]|\\.)*"|'[^']*'|\$\{[^}]+\}|\$\w+|&&|\|\||>>|[|;><]|--?\w[\w-]*|\s+|\S+/g, mup = 5, fup = 2e3, gup = 200, vup = 760, _up = 560, bup = 400, LEa = dpS(null), IHt = {
        Root: uup,
        Controller: AEa,
        Header: REa,
        Output: cup,
        ApprovalRow: PEa,
        AllowlistMenu: MEa,
        BackgroundNudge: DEa,
        OpenInTerminalAction: NEa
      };
    }
  });
import { jsx as LpS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as OpS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function V6(t) {
  const e = OpS(7),
    {
      children: n,
      className: i,
      customComponents: r,
      generatedChildStyles: s,
      singleLine: o,
      stylexStyles: a
    } = t;
  let l;
  return e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== a ? (l = LpS(hT, {
    size: "sm",
    gfm: !1,
    allowHtml: !0,
    allowIcons: !0,
    dangerouslySkipSanitization: !0,
    singleLine: o,
    className: i,
    customComponents: r,
    generatedChildStyles: s,
    stylexStyles: a,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l) : l = e[6], l;
}
var vae = L({
  "ModelPickerMarkdown.js"() {
    "use strict";

    E(), zz();
  }
});
import { jsx as Xvi, jsxs as FpS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as BpS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as UpS, useEffect as Sup } from "./react-runtime/react/esm-index-production.js";
function jpS(t, e) {
  return [xHt.base, e === "left" ? xHt.alignLeft : xHt.alignCenter, t === "fade" ? xHt.clippingFade : null, t === "none" ? xHt.clippingNone : null, t === "wrap" ? xHt.clippingWrap : null];
}
function $pS(t) {
  return [Qvi.base, t === "fade" ? Qvi.clippingFade : null, t === "none" ? Qvi.clippingNone : null, t === "wrap" ? Qvi.clippingWrap : null];
}
function kup({
  clipping: t,
  fade: e,
  slot: n,
  status: i,
  textWrapStyle: r = "balance"
}) {
  return [G5e.base, t === "fade" ? G5e.clippingFade : null, t === "none" ? G5e.clippingNone : null, t === "wrap" ? G5e.clippingWrap : null, t === "wrap" && r === "auto" ? G5e.wrapStyleAuto : null, n === "previous" ? G5e.previousReducedMotion : null, WpS({
    fade: e,
    slot: n,
    status: i
  })];
}
function HpS() {
  return Cup.root;
}
function WpS({
  fade: t,
  slot: e,
  status: n
}) {
  return e === "current" && n === "idle" ? null : e === "current" ? t ? G5e.enterFade : G5e.enter : t ? G5e.exitFade : G5e.exit;
}
function wup(t, e, n = Date.now()) {
  return {
    currentSinceMs: n,
    currentKey: e,
    currentText: t,
    sequence: 0,
    status: "idle"
  };
}
function GpS(t, e, n, i, r, s) {
  return i ? t.status === "idle" && t.currentKey === n && t.currentText === e ? t : wup(e, n, s) : t.currentKey === n && t.currentText === e || r > 0 && s - t.currentSinceMs < r ? t : {
    currentSinceMs: s,
    currentKey: n,
    currentText: e,
    previousKey: t.currentKey,
    previousText: t.currentText,
    sequence: t.sequence + 1,
    status: "rolling"
  };
}
function W5e(t) {
  const e = BpS(106);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g;
  e[0] !== t ? ({
    text: g,
    textKey: a,
    align: l,
    clipping: c,
    textWrapStyle: u,
    disabled: d,
    fade: h,
    minHoldMs: p,
    renderText: s,
    shimmer: f,
    className: n,
    ref: r,
    style: o,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14]);
  const _ = a === void 0 ? g : a,
    b = l === void 0 ? "left" : l,
    y = c === void 0 ? "default" : c,
    S = u === void 0 ? "balance" : u,
    k = d === void 0 ? !1 : d,
    w = h === void 0 ? !1 : h,
    T = p === void 0 ? 0 : p,
    I = f === void 0 ? !1 : f;
  let A;
  e[15] !== g || e[16] !== _ ? (A = () => wup(g, _), e[15] = g, e[16] = _, e[17] = A) : A = e[17];
  const [P, M] = UpS(A);
  let N;
  if (e[18] !== k || e[19] !== T || e[20] !== P || e[21] !== g || e[22] !== _) {
    const ue = Date.now();
    N = GpS(P, g, _, k, T, ue), e[18] = k, e[19] = T, e[20] = P, e[21] = g, e[22] = _, e[23] = N;
  } else N = e[23];
  const O = N;
  O !== P && M(O);
  let U, j;
  e[24] !== O.sequence || e[25] !== O.status ? (U = () => {
    if (O.status !== "rolling") return;
    const ue = O.sequence,
      pe = window.setTimeout(() => {
        M(me => me.sequence === ue ? {
          currentSinceMs: me.currentSinceMs,
          currentKey: me.currentKey,
          currentText: me.currentText,
          sequence: me.sequence,
          status: "idle"
        } : me);
      }, Zvi);
    return () => {
      window.clearTimeout(pe);
    };
  }, j = [O.sequence, O.status], e[24] = O.sequence, e[25] = O.status, e[26] = U, e[27] = j) : (U = e[26], j = e[27]), Sup(U, j);
  let $, H;
  e[28] !== k || e[29] !== T || e[30] !== O.currentKey || e[31] !== O.currentSinceMs || e[32] !== O.currentText || e[33] !== g || e[34] !== _ ? ($ = () => {
    if (k || T <= 0 || !(O.currentKey !== _ || O.currentText !== g)) return;
    const pe = Math.max(0, O.currentSinceMs + T - Date.now()),
      me = window.setTimeout(() => {
        M(fe => fe.currentKey === _ && fe.currentText === g ? fe : {
          currentSinceMs: Date.now(),
          currentKey: _,
          currentText: g,
          previousKey: fe.currentKey,
          previousText: fe.currentText,
          sequence: fe.sequence + 1,
          status: "rolling"
        });
      }, pe);
    return () => {
      window.clearTimeout(me);
    };
  }, H = [k, T, O.currentKey, O.currentSinceMs, O.currentText, g, _], e[28] = k, e[29] = T, e[30] = O.currentKey, e[31] = O.currentSinceMs, e[32] = O.currentText, e[33] = g, e[34] = _, e[35] = $, e[36] = H) : ($ = e[35], H = e[36]), Sup($, H);
  const W = I === !0 && s === void 0,
    z = String(O.currentText);
  let K;
  if (e[37] !== y || e[38] !== w || e[39] !== s || e[40] !== W || e[41] !== O.currentKey || e[42] !== O.currentText || e[43] !== O.previousKey || e[44] !== O.previousText || e[45] !== O.sequence || e[46] !== O.status || e[47] !== S) {
    K = [];
    let ue;
    e[49] !== y || e[50] !== s || e[51] !== W ? (ue = Te => {
      const Ce = String(Te),
        De = s === void 0 ? Ce : s(Ce);
      return W ? Xvi(tGe, {
        color: "inherit",
        truncation: y === "default" ? "ellipsis" : "none",
        children: Ce
      }) : De;
    }, e[49] = y, e[50] = s, e[51] = W, e[52] = ue) : ue = e[52];
    const pe = ue;
    if (O.status === "rolling" && O.previousText !== void 0) {
      let Te;
      e[53] !== y || e[54] !== w || e[55] !== O.status || e[56] !== S ? (Te = yr({
        rootClass: "ui-text-roll__item",
        stylexStyles: kup({
          clipping: y,
          fade: w,
          slot: "previous",
          status: O.status,
          textWrapStyle: S
        })
      }), e[53] = y, e[54] = w, e[55] = O.status, e[56] = S, e[57] = Te) : Te = e[57];
      const Ce = Te,
        De = Ce.className,
        Re = `previous-${O.sequence}-${String(O.previousKey)}`,
        Me = Ce.style;
      let Fe;
      e[58] !== pe || e[59] !== O.previousText ? (Fe = pe(O.previousText), e[58] = pe, e[59] = O.previousText, e[60] = Fe) : Fe = e[60];
      let we;
      e[61] !== Ce.className || e[62] !== Ce.style || e[63] !== Re || e[64] !== Fe ? (we = Xvi("span", {
        "aria-hidden": !0,
        className: De,
        "data-slot": "previous",
        style: Me,
        children: Fe
      }, Re), e[61] = Ce.className, e[62] = Ce.style, e[63] = Re, e[64] = Fe, e[65] = we) : we = e[65], K.push(we);
    }
    let me;
    e[66] !== y || e[67] !== w || e[68] !== O.status || e[69] !== S ? (me = yr({
      rootClass: "ui-text-roll__item",
      stylexStyles: kup({
        clipping: y,
        fade: w,
        slot: "current",
        status: O.status,
        textWrapStyle: S
      })
    }), e[66] = y, e[67] = w, e[68] = O.status, e[69] = S, e[70] = me) : me = e[70];
    const fe = me,
      be = fe.className,
      ge = `current-${O.sequence}-${String(O.currentKey)}`,
      _e = fe.style;
    let Ee;
    e[71] !== pe || e[72] !== O.currentText ? (Ee = pe(O.currentText), e[71] = pe, e[72] = O.currentText, e[73] = Ee) : Ee = e[73];
    let ye;
    e[74] !== fe.className || e[75] !== fe.style || e[76] !== ge || e[77] !== Ee ? (ye = Xvi("span", {
      "aria-hidden": !0,
      className: be,
      "data-slot": "current",
      style: _e,
      children: Ee
    }, ge), e[74] = fe.className, e[75] = fe.style, e[76] = ge, e[77] = Ee, e[78] = ye) : ye = e[78], K.push(ye), e[37] = y, e[38] = w, e[39] = s, e[40] = W, e[41] = O.currentKey, e[42] = O.currentText, e[43] = O.previousKey, e[44] = O.previousText, e[45] = O.sequence, e[46] = O.status, e[47] = S, e[48] = K;
  } else K = e[48];
  const G = K;
  let Y;
  e[79] !== b || e[80] !== n || e[81] !== y || e[82] !== o ? (Y = yr({
    rootClass: "ui-text-roll",
    stylexStyles: jpS(y, b),
    className: n,
    style: o
  }), e[79] = b, e[80] = n, e[81] = y, e[82] = o, e[83] = Y) : Y = e[83];
  const Q = Y;
  let X;
  e[84] !== y ? (X = yn($pS(y)), e[84] = y, e[85] = X) : X = e[85];
  const ee = X;
  let te;
  e[86] === Symbol.for("react.memo_cache_sentinel") ? (te = yn(HpS()), e[86] = te) : te = e[86];
  const ie = te,
    re = b === "left" ? void 0 : b,
    se = y === "wrap" ? S : void 0,
    oe = w ? "true" : void 0,
    le = W ? "true" : void 0;
  let ce;
  e[87] !== ee.className || e[88] !== ee.style || e[89] !== G ? (ce = Xvi("span", {
    "aria-hidden": !0,
    className: ee.className,
    style: ee.style,
    children: G
  }), e[87] = ee.className, e[88] = ee.style, e[89] = G, e[90] = ce) : ce = e[90];
  let ae;
  e[91] !== z ? (ae = Xvi("span", {
    className: ie.className,
    "data-sr-only": !0,
    style: ie.style,
    children: z
  }), e[91] = z, e[92] = ae) : ae = e[92];
  let de;
  return e[93] !== y || e[94] !== i || e[95] !== r || e[96] !== Q.className || e[97] !== Q.style || e[98] !== O.status || e[99] !== re || e[100] !== se || e[101] !== oe || e[102] !== le || e[103] !== ce || e[104] !== ae ? (de = FpS(Jt, {
    ref: r,
    className: Q.className,
    "data-align": re,
    "data-clipping": y,
    "data-text-wrap-style": se,
    "data-fade": oe,
    "data-shimmer": le,
    "data-status": O.status,
    style: Q.style,
    ...i,
    children: [ce, ae]
  }), e[93] = y, e[94] = i, e[95] = r, e[96] = Q.className, e[97] = Q.style, e[98] = O.status, e[99] = re, e[100] = se, e[101] = oe, e[102] = le, e[103] = ce, e[104] = ae, e[105] = de) : de = e[105], de;
}
var xHt,
  Qvi,
  G5e,
  Cup,
  Zvi,
  sUr,
  Jvi = L({
    "TextRoll.js"() {
      "use strict";

      E(), Za(), Hrt(), Zu(), Ob(), xHt = {
        base: {
          k1xSpc: "ui-wz0xwf",
          kC13JO: "ui-1eb9911",
          ks0D6T: "ui-193iq5w",
          k7Eaqz: "ui-euugli",
          kMwMTN: "ui-1heor9g",
          kUisrP: "ui-1urst0s",
          kXLuUW: "ui-3ajldb",
          $$css: !0
        },
        alignLeft: {
          k9WMMc: "ui-1yc453h",
          $$css: !0
        },
        alignCenter: {
          k9WMMc: "ui-2b8uid",
          $$css: !0
        },
        clippingFade: {
          kUk6DE: "ui-12lumcd",
          kzqmXN: "ui-h8yej3",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        clippingNone: {
          ks0D6T: "ui-1x1rfll",
          $$css: !0
        },
        clippingWrap: {
          kzqmXN: "ui-eq5yr9",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        }
      }, Qvi = {
        base: {
          kJuA4N: "ui-1azrgbz",
          k1xSpc: "ui-wz0xwf",
          kC13JO: "ui-cvyvvv",
          ks0D6T: "ui-193iq5w",
          k7Eaqz: "ui-euugli",
          kqGvvJ: "ui-qyz6jc",
          k8WAf4: "ui-1lqmthn",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMwMTN: "ui-1heor9g",
          kLWn49: "ui-15bjb6t",
          kX1K2I: "ui-gywrlq ui-1t5kwm9",
          kAExgp: "ui-4n4sbr ui-et542o",
          kn1fP1: "ui-3b2oae",
          kJcbqH: "ui-16fucec",
          $$css: !0
        },
        clippingFade: {
          kzqmXN: "ui-h8yej3",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        clippingNone: {
          ks0D6T: "ui-1x1rfll",
          $$css: !0
        },
        clippingWrap: {
          kzqmXN: "ui-eq5yr9",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        }
      }, G5e = {
        base: {
          kJuA4N: "ui-12gd1sl",
          k1xSpc: "ui-1lliihq",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMwMTN: "ui-1heor9g",
          kLWn49: "ui-15bjb6t",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          kSiTet: "ui-16dpw5u",
          k3aq6I: "ui-uupxpy",
          $$css: !0
        },
        clippingFade: {
          kzqmXN: "ui-h8yej3",
          ks0D6T: "ui-193iq5w",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-brixnn",
          kX1K2I: "ui-1n6l4lq",
          kAExgp: "ui-fzjlzq",
          kJcbqH: "ui-16fucec",
          kucrf1: "ui-1qsw9wy",
          kn1fP1: "ui-3b2oae",
          kRUf43: "ui-1vluf5",
          $$css: !0
        },
        clippingNone: {
          ks0D6T: "ui-1x1rfll",
          kXHlph: "ui-1plvlek",
          kORKVm: "ui-ryxfnj",
          kg5iWk: "ui-brixnn",
          $$css: !0
        },
        clippingWrap: {
          kXHlph: "ui-1plvlek",
          kORKVm: "ui-ryxfnj",
          kHjlTd: "ui-j0a0fe",
          kg5iWk: "ui-brixnn",
          k8aIck: "ui-sdcz8n",
          kCnWlW: "ui-uwxh4j",
          $$css: !0
        },
        wrapStyleAuto: {
          kCnWlW: "ui-1agnjet",
          $$css: !0
        },
        previousReducedMotion: {
          k1xSpc: "ui-kio4u3",
          $$css: !0
        },
        enter: {
          kKVMdj: "ui-1eybfbw ui-1aquc0h",
          k44tkh: "ui-4ar09x",
          kyAemX: "ui-1yky480",
          kWV6AL: "ui-1u6ievf",
          $$css: !0
        },
        exit: {
          kKVMdj: "ui-1hsxgx0 ui-1aquc0h",
          k44tkh: "ui-4ar09x",
          kyAemX: "ui-1yky480",
          kWV6AL: "ui-1u6ievf",
          $$css: !0
        },
        enterFade: {
          kKVMdj: "ui-xez1h5 ui-1aquc0h",
          k44tkh: "ui-4ar09x",
          kyAemX: "ui-1o5vv70",
          kWV6AL: "ui-1u6ievf",
          $$css: !0
        },
        exitFade: {
          kKVMdj: "ui-jxt8jx ui-1aquc0h",
          k44tkh: "ui-4ar09x",
          kyAemX: "ui-1o5vv70",
          kWV6AL: "ui-1u6ievf",
          $$css: !0
        }
      }, Cup = {
        root: {
          kJuA4N: "ui-1azrgbz",
          kVAEAm: "ui-10l6tqk",
          kzqmXN: "ui-1i1rx1s",
          kZKoxP: "ui-jm9jq1",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          keoZOQ: "ui-1y332i5",
          k71WvV: "ui-jn30re",
          k1K539: "ui-1jyxor1",
          keTefX: "ui-1hb08if",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMcinP: "ui-zpqnlu",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          kEafiO: "ui-972fbf",
          ke9TFa: "ui-10w94by",
          kt9PQ7: "ui-1qhh985",
          k2ei4v: "ui-14e42zd",
          $$css: !0
        }
      }, Zvi = 300, sUr = 1200;
    }
  });
import { jsx as SO, jsxs as rGe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as y0n } from "./react-runtime/react/esm-compiler-runtime-production.js";
function qpS(t) {
  return [Rup, sGe.header, t ? sGe.clickable : null];
}
function zpS(t) {
  switch (t) {
    case "link":
      return sGe.statusColorLink;
    case "yellow":
      return sGe.statusColorYellow;
    default:
      return sGe.statusColorSecondary;
  }
}