function RZf(e) {
  const t = Mde(43),
    {
      header: n,
      body: i,
      backgroundNudge: r
    } = e,
    {
      approvalReason: s,
      canExpandTerminalDetails: o,
      cardChrome: a,
      commandSummary: c,
      expanded: l,
      isDismissed: u,
      isGeneratingCommand: h,
      hasBodyContent: p,
      isPending: g,
      lineAction: f,
      lineDetails: v,
      loading: b,
      onExpandChange: y,
      onToggle: w,
      rootClassName: E,
      startedAtMs: x
    } = $xn("ShellToolCall.Root");
  if (u) {
    let B;
    return t[0] !== c ? (B = xm(r0, {
      action: "Skipped",
      details: c,
      tone: "dimmed"
    }), t[0] = c, t[1] = B) : B = t[1], B;
  }
  if (h) {
    let B;
    return t[2] === Symbol.for("react.memo_cache_sentinel") ? (B = xm(r0, {
      action: "Generating command",
      loading: !0
    }), t[2] = B) : B = t[2], B;
  }
  let A;
  t[3] !== r || t[4] !== x ? (A = B => r === null ? B : xm(_Gf, {
    show: !0,
    delayMs: r.delayMs ?? 5e3,
    startedAtMs: x,
    onBackground: r.onSendToBackground,
    children: B
  }), t[3] = r, t[4] = x, t[5] = A) : A = t[5];
  const M = A;
  if (a) {
    const B = g ? 0 : void 0,
      G = o ? "" : void 0;
    let j;
    t[6] === Symbol.for("react.memo_cache_sentinel") ? (j = AXf(), t[6] = j) : j = t[6];
    const q = g ? hg.cardPendingTint : null;
    let z;
    t[7] !== q ? (z = [j, q], t[7] = q, t[8] = z) : z = t[8];
    const Y = o ? w : void 0,
      Z = o ? y : void 0,
      X = p ? i : null;
    let K;
    t[9] !== l || t[10] !== n || t[11] !== b || t[12] !== z || t[13] !== Y || t[14] !== Z || t[15] !== X ? (K = xm(q8t, {
      header: n,
      loading: b,
      expanded: l,
      collapsedHeight: "var(--ui-shell-tool-call-output-preview-height)",
      expandable: !1,
      rootStyle: z,
      onHeaderClick: Y,
      onExpandChange: Z,
      children: X
    }), t[9] = l, t[10] = n, t[11] = b, t[12] = z, t[13] = Y, t[14] = Z, t[15] = X, t[16] = K) : K = t[16];
    let Q;
    t[17] !== E || t[18] !== K || t[19] !== B || t[20] !== G ? (Q = xm("div", {
      className: E,
      tabIndex: B,
      "data-shell-tool-call-marker": "root",
      "data-shell-tool-call-expandable": G,
      children: K
    }), t[17] = E, t[18] = K, t[19] = B, t[20] = G, t[21] = Q) : Q = t[21];
    const te = Q;
    let ee;
    t[22] !== s || t[23] !== g || t[24] !== te ? (ee = g && s ? xm(_Os, {
      reason: s,
      children: te
    }) : te, t[22] = s, t[23] = g, t[24] = te, t[25] = ee) : ee = t[25];
    let ne;
    return t[26] !== ee || t[27] !== M ? (ne = M(ee), t[26] = ee, t[27] = M, t[28] = ne) : ne = t[28], ne;
  }
  const D = o ? "" : void 0,
    L = p ? i : null;
  let O;
  t[29] !== l || t[30] !== f || t[31] !== v || t[32] !== b || t[33] !== y || t[34] !== L ? (O = xm(Qee, {
    action: f,
    details: v,
    loading: b,
    shimmerDetails: !1,
    open: l,
    onOpenChange: y,
    headerStyle: hg.collapsibleHeader,
    children: L
  }), t[29] = l, t[30] = f, t[31] = v, t[32] = b, t[33] = y, t[34] = L, t[35] = O) : O = t[35];
  let F;
  t[36] !== E || t[37] !== D || t[38] !== O ? (F = xm("div", {
    className: E,
    "data-shell-tool-call-marker": "root",
    "data-shell-tool-call-expandable": D,
    children: O
  }), t[36] = E, t[37] = D, t[38] = O, t[39] = F) : F = t[39];
  let H;
  return t[40] !== F || t[41] !== M ? (H = M(F), t[40] = F, t[41] = M, t[42] = H) : H = t[42], H;
}
function MZf(e) {
  const t = Mde(14);
  let n, i;
  t[0] !== e ? ({
    children: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  t[3] !== n ? (r = AZf(n), t[3] = n, t[4] = r) : r = t[4];
  const s = r,
    o = s.openInTerminal?.onOpen;
  let a;
  t[5] !== s.backgroundNudge || t[6] !== s.body || t[7] !== s.header ? (a = xm(RZf, {
    header: s.header,
    body: s.body,
    backgroundNudge: s.backgroundNudge
  }), t[5] = s.backgroundNudge, t[6] = s.body, t[7] = s.header, t[8] = a) : a = t[8];
  let c;
  return t[9] !== i || t[10] !== s.allowlistMenu || t[11] !== o || t[12] !== a ? (c = xm(rru, {
    ...i,
    allowlistMenu: s.allowlistMenu,
    onOpenExternalTerminal: o,
    children: a
  }), t[9] = i, t[10] = s.allowlistMenu, t[11] = o, t[12] = a, t[13] = c) : c = t[13], c;
}
var dru,
  hru,
  hg,
  pru,
  mru,
  gru,
  fru,
  vru,
  _ru,
  bru,
  AOs,
  r7t,
  DZf = W({
    "ShellToolCallView.js"() {
      "use strict";

      I(), Ac(), $nu(), pw(), P_e(), RM(), zQe(), Tf(), pOs(), yN(), bGf(), NYf(), ZNs(), A3i(), Uxn(), Lxn(), Yse(), tXf(), X8t(), COs(), M_e(), hXf(), qiu(), yh(), pF(), $$(), LFl(), ip(), Qiu(), lbt(), dru = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, hru = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, hg = {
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
      }, pru = /"(?:[^"\\]|\\.)*"|'[^']*'|\$\{[^}]+\}|\$\w+|&&|\|\||>>|[|;><]|--?\w[\w-]*|\s+|\S+/g, mru = 5, gru = 2e3, fru = 200, vru = 760, _ru = 560, bru = 400, AOs = kXf(null), r7t = {
        Root: MZf,
        Controller: rru,
        Header: oru,
        Output: IZf,
        ApprovalRow: aru,
        AllowlistMenu: cru,
        BackgroundNudge: lru,
        OpenInTerminalAction: uru
      };
    }
  });
import { jsx as PZf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as LZf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function R2(e) {
  const t = LZf(7),
    {
      children: n,
      className: i,
      customComponents: r,
      generatedChildStyles: s,
      singleLine: o,
      stylexStyles: a
    } = e;
  let c;
  return t[0] !== n || t[1] !== i || t[2] !== r || t[3] !== s || t[4] !== o || t[5] !== a ? (c = PZf(nB, {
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
  }), t[0] = n, t[1] = i, t[2] = r, t[3] = s, t[4] = o, t[5] = a, t[6] = c) : c = t[6], c;
}
var UX = W({
  "ModelPickerMarkdown.js"() {
    "use strict";

    I(), xX();
  }
});
import { jsx as Hxn, jsxs as NZf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as OZf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as FZf, useEffect as yru } from "./react-runtime/react/esm-index-production.js";
function BZf(e, t) {
  return [Zyt.base, t === "left" ? Zyt.alignLeft : Zyt.alignCenter, e === "fade" ? Zyt.clippingFade : null, e === "none" ? Zyt.clippingNone : null, e === "wrap" ? Zyt.clippingWrap : null];
}
function UZf(e) {
  return [Wxn.base, e === "fade" ? Wxn.clippingFade : null, e === "none" ? Wxn.clippingNone : null, e === "wrap" ? Wxn.clippingWrap : null];
}
function Sru({
  clipping: e,
  fade: t,
  slot: n,
  status: i,
  textWrapStyle: r = "balance"
}) {
  return [y1e.base, e === "fade" ? y1e.clippingFade : null, e === "none" ? y1e.clippingNone : null, e === "wrap" ? y1e.clippingWrap : null, e === "wrap" && r === "auto" ? y1e.wrapStyleAuto : null, n === "previous" ? y1e.previousReducedMotion : null, HZf({
    fade: t,
    slot: n,
    status: i
  })];
}
function $Zf() {
  return wru.root;
}
function HZf({
  fade: e,
  slot: t,
  status: n
}) {
  return t === "current" && n === "idle" ? null : t === "current" ? e ? y1e.enterFade : y1e.enter : e ? y1e.exitFade : y1e.exit;
}
function kru(e, t, n = Date.now()) {
  return {
    currentSinceMs: n,
    currentKey: t,
    currentText: e,
    sequence: 0,
    status: "idle"
  };
}
function WZf(e, t, n, i, r, s) {
  return i ? e.status === "idle" && e.currentKey === n && e.currentText === t ? e : kru(t, n, s) : e.currentKey === n && e.currentText === t || r > 0 && s - e.currentSinceMs < r ? e : {
    currentSinceMs: s,
    currentKey: n,
    currentText: t,
    previousKey: e.currentKey,
    previousText: e.currentText,
    sequence: e.sequence + 1,
    status: "rolling"
  };
}
function sJe(e) {
  const t = OZf(106);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v;
  t[0] !== e ? ({
    text: v,
    textKey: a,
    align: c,
    clipping: l,
    textWrapStyle: u,
    disabled: h,
    fade: p,
    minHoldMs: g,
    renderText: s,
    shimmer: f,
    className: n,
    ref: r,
    style: o,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14]);
  const b = a === void 0 ? v : a,
    y = c === void 0 ? "left" : c,
    w = l === void 0 ? "default" : l,
    E = u === void 0 ? "balance" : u,
    x = h === void 0 ? !1 : h,
    A = p === void 0 ? !1 : p,
    M = g === void 0 ? 0 : g,
    D = f === void 0 ? !1 : f;
  let L;
  t[15] !== v || t[16] !== b ? (L = () => kru(v, b), t[15] = v, t[16] = b, t[17] = L) : L = t[17];
  const [O, F] = FZf(L);
  let H;
  if (t[18] !== x || t[19] !== M || t[20] !== O || t[21] !== v || t[22] !== b) {
    const ye = Date.now();
    H = WZf(O, v, b, x, M, ye), t[18] = x, t[19] = M, t[20] = O, t[21] = v, t[22] = b, t[23] = H;
  } else H = t[23];
  const B = H;
  B !== O && F(B);
  let G, j;
  t[24] !== B.sequence || t[25] !== B.status ? (G = () => {
    if (B.status !== "rolling") return;
    const ye = B.sequence,
      ke = window.setTimeout(() => {
        F(Re => Re.sequence === ye ? {
          currentSinceMs: Re.currentSinceMs,
          currentKey: Re.currentKey,
          currentText: Re.currentText,
          sequence: Re.sequence,
          status: "idle"
        } : Re);
      }, ROs);
    return () => {
      window.clearTimeout(ke);
    };
  }, j = [B.sequence, B.status], t[24] = B.sequence, t[25] = B.status, t[26] = G, t[27] = j) : (G = t[26], j = t[27]), yru(G, j);
  let q, z;
  t[28] !== x || t[29] !== M || t[30] !== B.currentKey || t[31] !== B.currentSinceMs || t[32] !== B.currentText || t[33] !== v || t[34] !== b ? (q = () => {
    if (x || M <= 0 || !(B.currentKey !== b || B.currentText !== v)) return;
    const ke = Math.max(0, B.currentSinceMs + M - Date.now()),
      Re = window.setTimeout(() => {
        F(Ne => Ne.currentKey === b && Ne.currentText === v ? Ne : {
          currentSinceMs: Date.now(),
          currentKey: b,
          currentText: v,
          previousKey: Ne.currentKey,
          previousText: Ne.currentText,
          sequence: Ne.sequence + 1,
          status: "rolling"
        });
      }, ke);
    return () => {
      window.clearTimeout(Re);
    };
  }, z = [x, M, B.currentKey, B.currentSinceMs, B.currentText, v, b], t[28] = x, t[29] = M, t[30] = B.currentKey, t[31] = B.currentSinceMs, t[32] = B.currentText, t[33] = v, t[34] = b, t[35] = q, t[36] = z) : (q = t[35], z = t[36]), yru(q, z);
  const Y = D === !0 && s === void 0,
    Z = String(B.currentText);
  let X;
  if (t[37] !== w || t[38] !== A || t[39] !== s || t[40] !== Y || t[41] !== B.currentKey || t[42] !== B.currentText || t[43] !== B.previousKey || t[44] !== B.previousText || t[45] !== B.sequence || t[46] !== B.status || t[47] !== E) {
    X = [];
    let ye;
    t[49] !== w || t[50] !== s || t[51] !== Y ? (ye = Xe => {
      const Be = String(Xe),
        dt = s === void 0 ? Be : s(Be);
      return Y ? Hxn(Oyt, {
        color: "inherit",
        truncation: w === "default" ? "ellipsis" : "none",
        children: Be
      }) : dt;
    }, t[49] = w, t[50] = s, t[51] = Y, t[52] = ye) : ye = t[52];
    const ke = ye;
    if (B.status === "rolling" && B.previousText !== void 0) {
      let Xe;
      t[53] !== w || t[54] !== A || t[55] !== B.status || t[56] !== E ? (Xe = qr({
        rootClass: "ui-text-roll__item",
        stylexStyles: Sru({
          clipping: w,
          fade: A,
          slot: "previous",
          status: B.status,
          textWrapStyle: E
        })
      }), t[53] = w, t[54] = A, t[55] = B.status, t[56] = E, t[57] = Xe) : Xe = t[57];
      const Be = Xe,
        dt = Be.className,
        et = `previous-${B.sequence}-${String(B.previousKey)}`,
        Qe = Be.style;
      let lt;
      t[58] !== ke || t[59] !== B.previousText ? (lt = ke(B.previousText), t[58] = ke, t[59] = B.previousText, t[60] = lt) : lt = t[60];
      let xe;
      t[61] !== Be.className || t[62] !== Be.style || t[63] !== et || t[64] !== lt ? (xe = Hxn("span", {
        "aria-hidden": !0,
        className: dt,
        "data-slot": "previous",
        style: Qe,
        children: lt
      }, et), t[61] = Be.className, t[62] = Be.style, t[63] = et, t[64] = lt, t[65] = xe) : xe = t[65], X.push(xe);
    }
    let Re;
    t[66] !== w || t[67] !== A || t[68] !== B.status || t[69] !== E ? (Re = qr({
      rootClass: "ui-text-roll__item",
      stylexStyles: Sru({
        clipping: w,
        fade: A,
        slot: "current",
        status: B.status,
        textWrapStyle: E
      })
    }), t[66] = w, t[67] = A, t[68] = B.status, t[69] = E, t[70] = Re) : Re = t[70];
    const Ne = Re,
      Ke = Ne.className,
      qe = `current-${B.sequence}-${String(B.currentKey)}`,
      je = Ne.style;
    let it;
    t[71] !== ke || t[72] !== B.currentText ? (it = ke(B.currentText), t[71] = ke, t[72] = B.currentText, t[73] = it) : it = t[73];
    let Ge;
    t[74] !== Ne.className || t[75] !== Ne.style || t[76] !== qe || t[77] !== it ? (Ge = Hxn("span", {
      "aria-hidden": !0,
      className: Ke,
      "data-slot": "current",
      style: je,
      children: it
    }, qe), t[74] = Ne.className, t[75] = Ne.style, t[76] = qe, t[77] = it, t[78] = Ge) : Ge = t[78], X.push(Ge), t[37] = w, t[38] = A, t[39] = s, t[40] = Y, t[41] = B.currentKey, t[42] = B.currentText, t[43] = B.previousKey, t[44] = B.previousText, t[45] = B.sequence, t[46] = B.status, t[47] = E, t[48] = X;
  } else X = t[48];
  const K = X;
  let Q;
  t[79] !== y || t[80] !== n || t[81] !== w || t[82] !== o ? (Q = qr({
    rootClass: "ui-text-roll",
    stylexStyles: BZf(w, y),
    className: n,
    style: o
  }), t[79] = y, t[80] = n, t[81] = w, t[82] = o, t[83] = Q) : Q = t[83];
  const te = Q;
  let ee;
  t[84] !== w ? (ee = Pn(UZf(w)), t[84] = w, t[85] = ee) : ee = t[85];
  const ne = ee;
  let oe;
  t[86] === Symbol.for("react.memo_cache_sentinel") ? (oe = Pn($Zf()), t[86] = oe) : oe = t[86];
  const ce = oe,
    le = y === "left" ? void 0 : y,
    ue = w === "wrap" ? E : void 0,
    de = A ? "true" : void 0,
    pe = Y ? "true" : void 0;
  let fe;
  t[87] !== ne.className || t[88] !== ne.style || t[89] !== K ? (fe = Hxn("span", {
    "aria-hidden": !0,
    className: ne.className,
    style: ne.style,
    children: K
  }), t[87] = ne.className, t[88] = ne.style, t[89] = K, t[90] = fe) : fe = t[90];
  let me;
  t[91] !== Z ? (me = Hxn("span", {
    className: ce.className,
    "data-sr-only": !0,
    style: ce.style,
    children: Z
  }), t[91] = Z, t[92] = me) : me = t[92];
  let Ce;
  return t[93] !== w || t[94] !== i || t[95] !== r || t[96] !== te.className || t[97] !== te.style || t[98] !== B.status || t[99] !== le || t[100] !== ue || t[101] !== de || t[102] !== pe || t[103] !== fe || t[104] !== me ? (Ce = NZf($s, {
    ref: r,
    className: te.className,
    "data-align": le,
    "data-clipping": w,
    "data-text-wrap-style": ue,
    "data-fade": de,
    "data-shimmer": pe,
    "data-status": B.status,
    style: te.style,
    ...i,
    children: [fe, me]
  }), t[93] = w, t[94] = i, t[95] = r, t[96] = te.className, t[97] = te.style, t[98] = B.status, t[99] = le, t[100] = ue, t[101] = de, t[102] = pe, t[103] = fe, t[104] = me, t[105] = Ce) : Ce = t[105], Ce;
}
var Zyt,
  Wxn,
  y1e,
  wru,
  ROs,
  MOs,
  D3i = W({
    "TextRoll.js"() {
      "use strict";

      I(), Ac(), zQe(), yh(), mw(), Zyt = {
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
      }, Wxn = {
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
      }, y1e = {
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
      }, wru = {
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
      }, ROs = 300, MOs = 1200;
    }
  });
import { jsx as FD, jsxs as vPe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as s7t } from "./react-runtime/react/esm-compiler-runtime-production.js";
function GZf(e) {
  return [Rru, _Pe.header, e ? _Pe.clickable : null];
}
function jZf(e) {
  switch (e) {
    case "link":
      return _Pe.statusColorLink;
    case "yellow":
      return _Pe.statusColorYellow;
    default:
      return _Pe.statusColorSecondary;
  }
}