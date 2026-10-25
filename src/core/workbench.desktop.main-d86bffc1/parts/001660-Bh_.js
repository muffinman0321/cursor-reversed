function Bh_(e) {
  const t = z0t(26),
    {
      bucket: n,
      copyText: i,
      onToggle: r,
      open: s
    } = e,
    o = n.status === "warning",
    a = n.status === "error",
    c = n.warnings.length > 0 || n.error !== void 0,
    l = n.commands.length > 0 || c,
    u = n.isActive ? "solid-collapsible-shimmer" : "";
  let h;
  t[0] !== n.isActive || t[1] !== a || t[2] !== u ? (h = K0t(u, {
    0: {
      className: "cursor-ui-euugli cursor-ui-1mzt3pk cursor-ui-19aaqeu"
    },
    2: {
      className: "cursor-ui-euugli cursor-ui-1mzt3pk cursor-ui-jvea20"
    },
    1: {
      className: "cursor-ui-euugli cursor-ui-1mzt3pk cursor-ui-19aaqeu cursor-ui-1sy6ety cursor-ui-akli9p cursor-ui-1ta4xzc cursor-ui-1t23j8t cursor-ui-g7jpbn cursor-ui-1ef5yzf cursor-ui-1c74tu6 cursor-ui-1esw782 cursor-ui-a4qsjk"
    },
    3: {
      className: "cursor-ui-euugli cursor-ui-1mzt3pk cursor-ui-jvea20 cursor-ui-1sy6ety cursor-ui-akli9p cursor-ui-1ta4xzc cursor-ui-1t23j8t cursor-ui-g7jpbn cursor-ui-1ef5yzf cursor-ui-1c74tu6 cursor-ui-1esw782 cursor-ui-a4qsjk"
    }
  }[!!a << 1 | !!n.isActive << 0]), t[0] = n.isActive, t[1] = a, t[2] = u, t[3] = h) : h = t[3];
  let p;
  t[4] !== n.label || t[5] !== h ? (p = ZE("span", {
    ...h,
    children: n.label
  }), t[4] = n.label, t[5] = h, t[6] = p) : p = t[6];
  let g;
  t[7] !== o ? (g = o && ZE("span", {
    className: "cursor-ui-18a2aav",
    children: "with warnings"
  }), t[7] = o, t[8] = g) : g = t[8];
  let f;
  t[9] !== n.durationLabel || t[10] !== n.showDuration ? (f = n.showDuration && n.durationLabel !== void 0 && ZE("span", {
    className: "cursor-ui-4b2ntj",
    children: n.durationLabel
  }), t[9] = n.durationLabel, t[10] = n.showDuration, t[11] = f) : f = t[11];
  let v;
  t[12] !== p || t[13] !== g || t[14] !== f ? (v = jbe("span", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-6s0dn4 cursor-ui-17d4w8g",
    children: [p, g, f]
  }), t[12] = p, t[13] = g, t[14] = f, t[15] = v) : v = t[15];
  const b = v;
  let y;
  t[16] === Symbol.for("react.memo_cache_sentinel") ? (y = K0t("cloud-waterfall-row", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1y48gol cursor-ui-o1l8bm cursor-ui-1i21sxh"
  }), t[16] = y) : y = t[16];
  let w;
  return t[17] !== n.commands || t[18] !== n.error || t[19] !== n.warnings || t[20] !== i || t[21] !== l || t[22] !== r || t[23] !== s || t[24] !== b ? (w = ZE("div", {
    ...y,
    children: l ? ZE(s5n, {
      onToggle: r,
      open: s,
      title: b,
      children: jbe("div", {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1y48gol",
        children: [n.error !== void 0 && ZE(Ywo, {
          message: n.error.message,
          tone: "error"
        }), n.warnings.map(Uh_), n.commands.length > 0 && ZE(v1u, {
          commands: n.commands,
          copyText: i,
          stderrSameColorAsStdout: !0
        })]
      })
    }) : b
  }), t[17] = n.commands, t[18] = n.error, t[19] = n.warnings, t[20] = i, t[21] = l, t[22] = r, t[23] = s, t[24] = b, t[25] = w) : w = t[25], w;
}
function Uh_(e) {
  return ZE(Ywo, {
    message: e.message,
    tone: "warning"
  }, e.key);
}
function oJi(e) {
  const t = z0t(14),
    {
      ariaLabel: n,
      children: i,
      href: r,
      onOpen: s,
      showExternalIcon: o
    } = e;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "cursor-ui-euugli cursor-ui-b3r6kr cursor-ui-lyipyv cursor-ui-uxw1ft"
  }, t[0] = a) : a = t[0];
  const c = a;
  let l;
  t[1] !== r || t[2] !== s ? (l = () => s(r), t[1] = r, t[2] = s, t[3] = l) : l = t[3];
  let u;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    ...c.style,
    textDecoration: "underline",
    textDecorationColor: "var(--cursor-stroke-secondary, var(--cursor-stroke-tertiary, var(--vscode-textLink-foreground)))",
    textUnderlineOffset: "2px"
  }, t[4] = u) : u = t[4];
  let h;
  t[5] !== i ? (h = ZE("span", {
    className: c.className,
    style: u,
    children: i
  }), t[5] = i, t[6] = h) : h = t[6];
  let p;
  t[7] !== o ? (p = o === !0 && ZE(ki, {
    "aria-hidden": !0,
    name: "arrow-right-up",
    size: 10
  }), t[7] = o, t[8] = p) : p = t[8];
  let g;
  return t[9] !== n || t[10] !== l || t[11] !== h || t[12] !== p ? (g = jbe("button", {
    "aria-label": n,
    onClick: l,
    title: n,
    type: "button",
    className: "cursor-ui-3nfvp2 cursor-ui-193iq5w cursor-ui-6s0dn4 cursor-ui-195vfkc cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-jbqb8w cursor-ui-1wd3ewq cursor-ui-1ypdohk cursor-ui-jb2p0i cursor-ui-1qlqyl8 cursor-ui-15bjb6t",
    children: [h, p]
  }), t[9] = n, t[10] = l, t[11] = h, t[12] = p, t[13] = g) : g = t[13], g;
}
function $h_(e) {
  const t = z0t(16),
    {
      model: n,
      onOpen: i
    } = e;
  let r;
  t[0] !== n.environmentHref || t[1] !== n.namedTitle || t[2] !== i ? (r = n.namedTitle !== void 0 ? n.environmentHref !== void 0 ? ZE(oJi, {
    ariaLabel: `View environment details for ${n.namedTitle}`,
    href: n.environmentHref,
    onOpen: i,
    children: n.namedTitle
  }) : ZE("span", {
    className: "cursor-ui-1wd3ewq",
    children: n.namedTitle
  }) : n.environmentHref !== void 0 ? ZE(oJi, {
    ariaLabel: "View environment details",
    href: n.environmentHref,
    onOpen: i,
    children: "environment"
  }) : "environment", t[0] = n.environmentHref, t[1] = n.namedTitle, t[2] = i, t[3] = r) : r = t[3];
  const s = r,
    o = n.namedTitle !== void 0 ? "environment to " : "";
  let a;
  t[4] !== n.buildHref || t[5] !== i ? (a = n.buildHref !== void 0 && jbe(rJi, {
    children: [" using ", ZE(oJi, {
      ariaLabel: "View build details",
      href: n.buildHref,
      onOpen: i,
      showExternalIcon: !0,
      children: "build"
    })]
  }), t[4] = n.buildHref, t[5] = i, t[6] = a) : a = t[6];
  let c;
  t[7] !== n.environmentBuildsHref || t[8] !== n.noBuildSummary || t[9] !== i ? (c = n.noBuildSummary !== void 0 && jbe(rJi, {
    children: [", ", n.noBuildSummary.prefix, n.environmentBuildsHref !== void 0 ? ZE(oJi, {
      ariaLabel: "View environment builds",
      href: n.environmentBuildsHref,
      onOpen: i,
      showExternalIcon: !0,
      children: "builds"
    }) : "builds", n.noBuildSummary.suffix, n.noBuildSummary.usedDefaultImage ? ", using default image" : null]
  }), t[7] = n.environmentBuildsHref, t[8] = n.noBuildSummary, t[9] = i, t[10] = c) : c = t[10];
  let l;
  return t[11] !== s || t[12] !== o || t[13] !== a || t[14] !== c ? (l = ZE("div", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-1cy8zhl cursor-ui-1jnr06f cursor-ui-19aaqeu cursor-ui-hwpfco cursor-ui-1vwwtox cursor-ui-o1l8bm",
    children: jbe("span", {
      className: "cursor-ui-euugli cursor-ui-1iyjqo2 cursor-ui-j0a0fe",
      children: ["Set ", o, s, a, c]
    })
  }), t[11] = s, t[12] = o, t[13] = a, t[14] = c, t[15] = l) : l = t[15], l;
}
function Hh_(e) {
  return `${e} ${e === 1 ? "warning" : "warnings"}`;
}
function Wh_(e) {
  const t = z0t(61),
    {
      copyText: n,
      environmentLine: i,
      internalTimings: r,
      isPreparingRequest: s,
      isVmReady: o,
      onOpenExternal: a,
      startupWarnings: c,
      view: l
    } = e,
    u = o === void 0 ? !1 : o,
    h = c === void 0 ? [] : c,
    p = !u && l.overallStatus === "setting-up",
    g = h.length > 0,
    f = l.overallStatus === "failed",
    {
      onBeforeTranscriptDisclosureChange: v
    } = HE(),
    [b, y] = sJi(void 0),
    w = b ?? (f || g);
  let E;
  t[0] !== f || t[1] !== g || t[2] !== v ? (E = () => {
    v?.(), y(ke => !(ke ?? (f || g)));
  }, t[0] = f, t[1] = g, t[2] = v, t[3] = E) : E = t[3];
  const x = E;
  let A;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (A = {}, t[4] = A) : A = t[4];
  const [M, D] = sJi(A);
  let L;
  t[5] !== v ? (L = (ke, Re) => {
    v?.(), D(Ne => ({
      ...Ne,
      [ke]: !(Ne[ke] ?? Re)
    }));
  }, t[5] = v, t[6] = L) : L = t[6];
  const O = L,
    F = h.map(jh_).join(" "),
    [H, B] = sJi("");
  let G, j;
  t[7] !== F ? (G = () => {
    B(F);
  }, j = [F], t[7] = F, t[8] = G, t[9] = j) : (G = t[8], j = t[9]), Fh_(G, j);
  let q;
  t[10] !== H ? (q = ZE("div", {
    "aria-live": "polite",
    role: "status",
    className: "cursor-ui-10l6tqk cursor-ui-1i1rx1s cursor-ui-jm9jq1 cursor-ui-b3r6kr cursor-ui-1hyvwdk cursor-ui-uxw1ft",
    children: H
  }), t[10] = H, t[11] = q) : q = t[11];
  const z = q,
    Y = !s && l.overallStatus === "setting-up",
    Z = l.totalWarningCount + h.length;
  let X;
  t[12] === Symbol.for("react.memo_cache_sentinel") ? (X = {
    0: {
      className: "cursor-ui-19aaqeu"
    },
    1: {
      className: "cursor-ui-jvea20"
    }
  }, t[12] = X) : X = t[12];
  const K = X[!!f << 0],
    Q = s ? "Preparing request" : l.headerLabel;
  let te;
  t[13] !== K || t[14] !== Q ? (te = ZE("span", {
    ...K,
    children: Q
  }), t[13] = K, t[14] = Q, t[15] = te) : te = t[15];
  let ee;
  t[16] !== Y || t[17] !== Z ? (ee = !Y && Z > 0 && ZE("span", {
    className: "cursor-ui-18a2aav",
    children: Hh_(Z)
  }), t[16] = Y, t[17] = Z, t[18] = ee) : ee = t[18];
  let ne;
  t[19] !== Y || t[20] !== l.totalDurationLabel ? (ne = !Y && l.totalDurationLabel !== void 0 && ZE("span", {
    className: "cursor-ui-4b2ntj",
    children: l.totalDurationLabel
  }), t[19] = Y, t[20] = l.totalDurationLabel, t[21] = ne) : ne = t[21];
  let oe;
  t[22] !== te || t[23] !== ee || t[24] !== ne ? (oe = jbe("span", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-6s0dn4 cursor-ui-17d4w8g",
    children: [te, ee, ne]
  }), t[22] = te, t[23] = ee, t[24] = ne, t[25] = oe) : oe = t[25];
  const ce = oe;
  if (!(l.hasContent || r !== void 0 || i !== void 0 || g)) {
    let ke;
    t[26] === Symbol.for("react.memo_cache_sentinel") ? (ke = {
      0: {
        className: "cursor-ui-19aaqeu"
      },
      2: {
        className: "cursor-ui-jvea20"
      },
      1: {
        className: "cursor-ui-19aaqeu cursor-ui-1sy6ety cursor-ui-akli9p cursor-ui-1ta4xzc cursor-ui-1t23j8t cursor-ui-g7jpbn cursor-ui-1ef5yzf cursor-ui-1c74tu6 cursor-ui-1esw782 cursor-ui-a4qsjk"
      },
      3: {
        className: "cursor-ui-jvea20 cursor-ui-1sy6ety cursor-ui-akli9p cursor-ui-1ta4xzc cursor-ui-1t23j8t cursor-ui-g7jpbn cursor-ui-1ef5yzf cursor-ui-1c74tu6 cursor-ui-1esw782 cursor-ui-a4qsjk"
      }
    }, t[26] = ke) : ke = t[26];
    const Re = ke[!!f << 1 | !!(s || p) << 0];
    let Ne;
    t[27] !== ce || t[28] !== Re ? (Ne = ZE("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1jnr06f cursor-ui-hwpfco cursor-ui-1vwwtox",
      children: ZE("span", {
        ...Re,
        children: ce
      })
    }), t[27] = ce, t[28] = Re, t[29] = Ne) : Ne = t[29];
    let Ke;
    return t[30] !== z || t[31] !== Ne ? (Ke = jbe(rJi, {
      children: [z, Ne]
    }), t[30] = z, t[31] = Ne, t[32] = Ke) : Ke = t[32], Ke;
  }
  const ue = s || p;
  let de;
  t[33] !== h ? (de = h.map(Gh_), t[33] = h, t[34] = de) : de = t[34];
  let pe;
  t[35] !== i || t[36] !== a ? (pe = i !== void 0 && a !== void 0 && ZE($h_, {
    model: i,
    onOpen: a
  }), t[35] = i, t[36] = a, t[37] = pe) : pe = t[37];
  let fe;
  if (t[38] !== M || t[39] !== n || t[40] !== O || t[41] !== l.buckets) {
    let ke;
    t[43] !== M || t[44] !== n || t[45] !== O ? (ke = Re => {
      const Ne = M[Re.spanId] ?? Re.initiallyOpen;
      return ZE(Bh_, {
        bucket: Re,
        copyText: n,
        onToggle: () => O(Re.spanId, Re.initiallyOpen),
        open: Ne
      }, Re.spanId);
    }, t[43] = M, t[44] = n, t[45] = O, t[46] = ke) : ke = t[46], fe = l.buckets.map(ke), t[38] = M, t[39] = n, t[40] = O, t[41] = l.buckets, t[42] = fe;
  } else fe = t[42];
  let me;
  t[47] !== r || t[48] !== de || t[49] !== pe || t[50] !== fe ? (me = jbe("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1y48gol",
    children: [de, pe, r, fe]
  }), t[47] = r, t[48] = de, t[49] = pe, t[50] = fe, t[51] = me) : me = t[51];
  let Ce;
  t[52] !== w || t[53] !== ce || t[54] !== ue || t[55] !== me || t[56] !== x ? (Ce = ZE(s5n, {
    contentTypography: !0,
    loading: ue,
    onToggle: x,
    open: w,
    title: ce,
    children: me
  }), t[52] = w, t[53] = ce, t[54] = ue, t[55] = me, t[56] = x, t[57] = Ce) : Ce = t[57];
  let ye;
  return t[58] !== z || t[59] !== Ce ? (ye = jbe(rJi, {
    children: [z, Ce]
  }), t[58] = z, t[59] = Ce, t[60] = ye) : ye = t[60], ye;
}
function Gh_(e) {
  return ZE(Ywo, {
    message: e.message,
    tone: "warning"
  }, e.key);
}
function jh_(e) {
  return e.message;
}
function Vh_(e) {
  const t = z0t(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = ZE("div", {
    className: "cursor-ui-1pbdsak cursor-ui-1fgieo2",
    children: ZE("div", {
      className: "cursor-ui-4b2ntj",
      children: n
    })
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var qh_ = W({
  "AgentHostEnvironmentStatusRow.js"() {
    "use strict";

    I(), mi();
  }
});
import { jsx as gbh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zh_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Kh_(e) {
  const t = zh_(7),
    {
      copyToClipboard: n,
      message: i,
      stepGap: r,
      stopShellCommand: s,
      waitSeconds: o
    } = e;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = [], t[0] = a) : a = t[0];
  let c;
  return t[1] !== n || t[2] !== i || t[3] !== r || t[4] !== s || t[5] !== o ? (c = gbh("div", {
    "data-cloud-optimistic-planning-row": "",
    children: gbh(Adv, {
      copyToClipboard: n,
      loading: !0,
      showSimulatedThinking: !0,
      simulatedThinkingMessage: i,
      simulatedThinkingWaitSeconds: o,
      stepGap: r,
      steps: a,
      stopShellCommand: s
    })
  }), t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = c) : c = t[6], c;
}
var Yh_ = W({
  "AgentHostOptimisticPlanningRow.js"() {
    "use strict";

    I(), mi();
  }
});
function Xh_(e) {
  return Sbh.has(e);
}
var fbh,
  vbh,
  _bh,
  bbh,
  ybh,
  Sbh,
  Zh_ = W({
    "app-publish.js"() {
      "use strict";

      I(), fbh = "Publish App", vbh = "Republish App", _bh = "Publish App failed", bbh = "Republish App failed", ybh = ["Publish app", "Publish app failed"], Sbh = new Set([fbh, vbh, _bh, bbh, ...ybh]);
    }
  });
function Xwo(e) {
  return typeof e == "object" && e !== null && e._tag === Qwo;
}
function Zwo(e) {
  return !e || e.type !== "mention" || !Xwo(e.payload) ? null : e.payload.mentionItem;
}
var Qwo,
  Jwo = W({
    "composerMentionMenuPayload.js"() {
      "use strict";

      I(), Qwo = "promptInputMentionMenu";
    }
  });
import { jsx as Mqt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Dqt } from "./react-runtime/react/esm-compiler-runtime-production.js";
function kbh(e) {
  const t = Dqt(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf"
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = Mqt("div", {
    className: r.className,
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
function o5n(e) {
  const t = Dqt(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-ozqiw3 cursor-ui-14rubhf"
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = Mqt("div", {
    className: r.className,
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
function Qh_(e) {
  const t = Dqt(6),
    {
      children: n,
      widthPx: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "cursor-ui-2lah0s cursor-ui-e0pwq cursor-ui-19ypqd9 cursor-ui-1l09f48 cursor-ui-dpwr4b cursor-ui-kh2ocl cursor-ui-1vsofuc"
  }, t[0] = r) : r = t[0];
  const s = r;
  let o;
  t[1] !== i ? (o = i === void 0 ? s.style : {
    ...s.style,
    width: i
  }, t[1] = i, t[2] = o) : o = t[2];
  let a;
  return t[3] !== n || t[4] !== o ? (a = Mqt("span", {
    className: s.className,
    style: o,
    children: n
  }), t[3] = n, t[4] = o, t[5] = a) : a = t[5], a;
}
function Pqt(e) {
  const t = Dqt(5),
    {
      children: n,
      variant: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-2lah0s cursor-ui-1wm8ruf cursor-ui-snq1vn cursor-ui-4b2ntj cursor-ui-uxw1ft"
    },
    2: {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-2lah0s cursor-ui-1wm8ruf cursor-ui-snq1vn cursor-ui-uxw1ft cursor-ui-1wd3ewq"
    },
    1: {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-2lah0s cursor-ui-1wm8ruf cursor-ui-snq1vn cursor-ui-uxw1ft cursor-ui-19aaqeu"
    },
    3: {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-2lah0s cursor-ui-1wm8ruf cursor-ui-snq1vn cursor-ui-uxw1ft cursor-ui-19aaqeu"
    }
  }, t[0] = r) : r = t[0];
  const s = r[(i === "file") << 1 | (i === "leaf") << 0];
  let o;
  return t[1] !== s.className || t[2] !== s.style || t[3] !== n ? (o = Mqt("span", {
    className: s.className,
    style: s.style,
    children: n
  }), t[1] = s.className, t[2] = s.style, t[3] = n, t[4] = o) : o = t[4], o;
}
function Jh_(e) {
  const t = Dqt(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "cursor-ui-3nfvp2 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-1pwdyn5 cursor-ui-1vatr1o cursor-ui-l56j7k"
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = Mqt("span", {
    className: r.className,
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
function ep_(e) {
  const t = Dqt(4),
    {
      children: n,
      onClick: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "cursor-ui-9f619 cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-1buc1yo cursor-ui-16vt6tx cursor-ui-1l37tef cursor-ui-1kb82z cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-jbqb8w cursor-ui-4b2ntj cursor-ui-jb2p0i cursor-ui-1wm8ruf cursor-ui-1xfvgam cursor-ui-2b8uid cursor-ui-1ypdohk cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k"
  }, t[0] = r) : r = t[0];
  const s = r;
  let o;
  return t[1] !== n || t[2] !== i ? (o = Mqt("button", {
    type: "button",
    className: s.className,
    style: s.style,
    onClick: i,
    children: n
  }), t[1] = n, t[2] = i, t[3] = o) : o = t[3], o;
}
var tp_ = W({
  "ComposerMentionPreviewPrimitives.js"() {
    "use strict";

    I();
  }
});
import { jsx as eP, jsxs as zTe, Fragment as np_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as a5n } from "./react-runtime/react/esm-compiler-runtime-production.js";
function wbh(e) {
  return typeof e == "object" && e !== null && e.case === "folderSelection";
}
function ip_(e) {
  return typeof e == "object" && e !== null && e.case === "fileSelection";
}
function rp_(e) {
  return typeof e == "object" && e !== null && e.case === "codeSelection";
}
function eCo(e) {
  const t = a5n(2),
    {
      count: n
    } = e;
  if (n <= 0) return null;
  let i;
  if (t[0] !== n) {
    const r = [];
    for (let s = 0; s < n; s = s + 1, s) r.push(eP(Qh_, {
      widthPx: Ibh
    }, s));
    i = eP(np_, {
      children: r
    }), t[0] = n, t[1] = i;
  } else i = t[1];
  return i;
}
function Cbh(e) {
  if (e.length <= tCo) return {
    collapsed: null,
    expanded: e
  };
  const t = e.length - tCo;
  return {
    collapsed: e.slice(0, t).join("/"),
    expanded: e.slice(t)
  };
}
function Tbh(e) {
  const t = [];
  for (const n of e) {
    const i = t[t.length - 1];
    t.push(i ? `${i}/${n}` : n);
  }
  return t;
}
function sp_(e) {
  const t = [e.secondaryText, e.description];
  for (const n of t) {
    const i = n?.trim();
    if (i && i.length > 0) return i;
  }
  return null;
}
function op_(e) {
  const t = e.label.trim(),
    n = t.length > 0 ? t : "file",
    i = sp_(e);
  if (i) {
    const s = (i.endsWith("/") ? `${i}${n}` : `${i}/${n}`).split("/").filter(Boolean),
      o = s[s.length - 1] ?? n;
    return {
      dirSegments: s.slice(0, -1),
      fileName: o
    };
  }
  return {
    dirSegments: [],
    fileName: n
  };
}
function ap_(e) {
  const t = EPe(qFs(e));
  return t.icon.kind === "cursor" ? eP(ki, {
    color: "tertiary",
    name: t.icon.name
  }) : t.icon.kind === "image" ? eP(UFs, {
    src: t.icon.src,
    statusDot: t.statusDot
  }) : eP(GDe, {
    name: t.icon.fileName
  });
}
function cp_(e) {
  const t = a5n(19),
    {
      collapsed: n,
      expanded: i,
      fileRow: r
    } = e,
    s = i.length;
  let o;
  t[0] !== i ? (o = Tbh(i), t[0] = i, t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] !== n ? (c = n !== null && eP(o5n, {
    children: zTe(Pqt, {
      children: [eP(ki, {
        color: "tertiary",
        name: "folder"
      }), eP("span", {
        children: n
      })]
    })
  }), t[2] = n, t[3] = c) : c = t[3];
  let l;
  if (t[4] !== n || t[5] !== i || t[6] !== a) {
    let p;
    t[8] !== n || t[9] !== a ? (p = (g, f) => {
      const v = n !== null ? f + 1 : f;
      return zTe(o5n, {
        children: [eP(eCo, {
          count: v
        }), zTe(Pqt, {
          children: [eP(ki, {
            color: "tertiary",
            name: "folder"
          }), eP("span", {
            children: g
          })]
        })]
      }, `path-${a[f]}`);
    }, t[8] = n, t[9] = a, t[10] = p) : p = t[10], l = i.map(p), t[4] = n, t[5] = i, t[6] = a, t[7] = l;
  } else l = t[7];
  let u;
  t[11] !== n || t[12] !== s || t[13] !== r ? (u = r && zTe(o5n, {
    children: [eP(eCo, {
      count: n !== null ? s + 1 : s
    }), r]
  }), t[11] = n, t[12] = s, t[13] = r, t[14] = u) : u = t[14];
  let h;
  return t[15] !== c || t[16] !== l || t[17] !== u ? (h = zTe(kbh, {
    children: [c, l, u]
  }), t[15] = c, t[16] = l, t[17] = u, t[18] = h) : h = t[18], h;
}
function lp_(e) {
  const t = a5n(16);
  let n, i;
  if (t[0] !== e.item) {
    const {
      dirSegments: h,
      fileName: p
    } = op_(e.item);
    n = p, i = Cbh(h), t[0] = e.item, t[1] = n, t[2] = i;
  } else n = t[1], i = t[2];
  const {
    collapsed: r,
    expanded: s
  } = i;
  let o;
  t[3] !== e.item ? (o = ap_(e.item), t[3] = e.item, t[4] = o) : o = t[4];
  let a;
  t[5] !== o ? (a = eP(Jh_, {
    children: o
  }), t[5] = o, t[6] = a) : a = t[6];
  let c;
  t[7] !== n ? (c = eP("span", {
    children: n
  }), t[7] = n, t[8] = c) : c = t[8];
  let l;
  t[9] !== a || t[10] !== c ? (l = zTe(Pqt, {
    variant: "file",
    children: [a, c]
  }), t[9] = a, t[10] = c, t[11] = l) : l = t[11];
  let u;
  return t[12] !== r || t[13] !== s || t[14] !== l ? (u = eP(cp_, {
    collapsed: r,
    expanded: s,
    fileRow: l
  }), t[12] = r, t[13] = s, t[14] = l, t[15] = u) : u = t[15], u;
}
function Ebh(e) {
  const t = a5n(7);
  if (!e.mentionCursorIgnore) {
    let s;
    return t[0] !== e.item ? (s = eP(lp_, {
      item: e.item
    }), t[0] = e.item, t[1] = s) : s = t[1], s;
  }
  const n = e.mentionCursorIgnore === "globalignore" ? "Blocked by globalignore" : "Blocked by .cursorignore";
  let i;
  t[2] !== e ? (i = s => {
    s.preventDefault(), s.stopPropagation(), e.onMentionCursorIgnoreOverlayClick?.();
  }, t[2] = e, t[3] = i) : i = t[3];
  let r;
  return t[4] !== n || t[5] !== i ? (r = eP(ep_, {
    onClick: i,
    children: n
  }), t[4] = n, t[5] = i, t[6] = r) : r = t[6], r;
}
function up_(e) {
  const t = a5n(10);
  let n, i, r, s;
  if (t[0] !== e.relativePath) {
    s = Symbol.for("react.early_return_sentinel");
    e: {
      const a = e.relativePath.length > 0 ? e.relativePath.split("/").filter(Boolean) : [];
      if (a.length === 0) {
        let p;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (p = zTe(Pqt, {
          children: [eP(ki, {
            color: "tertiary",
            name: "folder"
          }), eP("span", {
            children: "All files and folders"
          })]
        }), t[5] = p) : p = t[5], s = p;
        break e;
      }
      const {
          collapsed: c,
          expanded: l
        } = Cbh(a),
        u = l.length - 1,
        h = Tbh(l);
      n = kbh, i = c !== null && eP(o5n, {
        children: zTe(Pqt, {
          children: [eP(ki, {
            color: "tertiary",
            name: "folder"
          }), eP("span", {
            children: c
          })]
        })
      }), r = l.map((p, g) => {
        const f = c !== null ? g + 1 : g;
        return zTe(o5n, {
          children: [eP(eCo, {
            count: f
          }), zTe(Pqt, {
            variant: g === u ? "leaf" : void 0,
            children: [eP(ki, {
              color: "tertiary",
              name: "folder"
            }), eP("span", {
              children: p
            })]
          })]
        }, `folder-${h[g]}`);
      });
    }
    t[0] = e.relativePath, t[1] = n, t[2] = i, t[3] = r, t[4] = s;
  } else n = t[1], i = t[2], r = t[3], s = t[4];
  if (s !== Symbol.for("react.early_return_sentinel")) return s;
  let o;
  return t[6] !== n || t[7] !== i || t[8] !== r ? (o = zTe(n, {
    children: [i, r]
  }), t[6] = n, t[7] = i, t[8] = r, t[9] = o) : o = t[9], o;
}
var Ibh,
  tCo,
  xbh,
  Abh,
  Rbh,
  nCo,
  Mbh = W({
    "defaultComposerMentionPreviews.js"() {
      "use strict";

      I(), mi(), tp_(), Ibh = 12, tCo = 4, xbh = {
        id: "file-path-staircase",
        priority: 20,
        match: e => e.type === "file" && ip_(e.payload),
        Preview: e => eP(Ebh, {
          ...e
        })
      }, Abh = {
        id: "code-path-staircase",
        priority: 18,
        match: e => e.type === "code" && rp_(e.payload),
        Preview: e => eP(Ebh, {
          ...e
        })
      }, Rbh = {
        id: "folder-staircase",
        priority: 10,
        match: e => e.type === "folder" && wbh(e.payload),
        Preview: ({
          item: e
        }) => {
          const t = wbh(e.payload) ? e.payload.relativePath : "";
          return eP(up_, {
            relativePath: t
          });
        }
      }, nCo = [xbh, Abh, Rbh];
    }
  });
function Dbh(...e) {
  const t = [];
  for (const n of e) n && t.push(...n);
  return t.sort((n, i) => (i.priority ?? 0) - (n.priority ?? 0));
}
function Pbh(e, t, n) {
  if (!t) return null;
  const i = e.find(r => r.match(t));
  return i ? i.Preview({
    ...n,
    item: t
  }) : null;
}
var Lbh = W({
  "composerMentionPreview.types.js"() {
    "use strict";

    I();
  }
});
import { jsx as Nbh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dp_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Obh, useContext as Fbh } from "./react-runtime/react/esm-index-production.js";
function hp_(e) {
  return e.id ?? e.title;
}
function pp_(e) {
  return e.visibleItemsCount ?? c5n;
}
function mp_(e, t) {
  if (!t || e.length <= 1) return e;
  const n = e.flatMap(i => i.items);
  return n.length === 0 ? [] : [{
    id: "search-results",
    title: "Results",
    items: n
  }];
}
function iCo(e, t, n) {
  const i = [];
  let r = 0;
  for (const s of mp_(e, n)) {
    const o = hp_(s),
      a = t.has(o),
      c = pp_(s),
      l = !n && s.items.length > c,
      u = a || n ? s.items : s.items.slice(0, c),
      h = l && !a ? s.items.length - c : 0;
    i.push({
      section: s,
      expansionKey: o,
      visibleItems: u,
      remainingCount: h,
      firstFlatIndex: r
    }), r += u.length + (h > 0 ? 1 : 0);
  }
  return {
    sections: i,
    flatCount: r
  };
}
function aJi(e, t, n) {
  const {
      isSearching: i,
      hasAddSkill: r = !1
    } = n,
    s = [],
    {
      sections: o
    } = iCo(e, t, i);
  for (const {
    section: a,
    expansionKey: c,
    visibleItems: l,
    remainingCount: u
  } of o) {
    const h = !i && a.title ? a.title : void 0;
    l.forEach((p, g) => {
      s.push(g === 0 && h ? {
        kind: "item",
        item: p,
        sectionHeaderTitle: h
      } : {
        kind: "item",
        item: p
      });
    }), u > 0 && s.push({
      kind: "showMore",
      sectionExpansionKey: c,
      remainingCount: u
    });
  }
  return r && o.length > 0 && s.push({
    kind: "addSkill"
  }), s;
}
function gp_(e, t, n, i = !1) {
  const {
    sections: r,
    flatCount: s
  } = iCo(e, t, n);
  return s + (i && r.length > 0 ? 1 : 0);
}
function Bbh(e, t, n) {
  const {
    isSearching: i,
    index: r,
    hasAddSkill: s = !1
  } = n;
  return r < 0 ? null : aJi(e, t, {
    isSearching: i,
    hasAddSkill: s
  })[r] ?? null;
}
function Ubh() {
  const e = Fbh(rCo);
  if (!e) throw new Error("useComposerSlashMenuContext must be used within ComposerSlashMenuProvider");
  return e;
}
function fp_() {
  return Fbh(sCo);
}
function vp_(e) {
  const t = dp_(21),
    {
      children: n,
      sections: i,
      onItemSelect: r,
      onAddSkill: s,
      expandedSections: o,
      onExpandedSectionsChange: a,
      isSearching: c,
      isLoading: l,
      itemPrefix: u,
      variant: h,
      mentionSidePreview: p,
      selectedIndex: g,
      emptyStateText: f
    } = e,
    v = c === void 0 ? !1 : c,
    b = l === void 0 ? !1 : l,
    y = u === void 0 ? "/" : u,
    w = h === void 0 ? "default" : h,
    E = p === void 0 ? null : p,
    x = g === void 0 ? null : g,
    A = f === void 0 ? "No commands found" : f;
  let M;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (M = new Set(), t[0] = M) : M = t[0];
  const [D, L] = iq(o, M, a, "ComposerSlashMenu.Provider");
  let O;
  t[1] !== L ? (O = q => {
    L(z => {
      const Y = new Set(z);
      return Y.has(q) ? Y.delete(q) : Y.add(q), Y;
    });
  }, t[1] = L, t[2] = O) : O = t[2];
  const F = O;
  let H;
  t[3] !== A || t[4] !== D || t[5] !== b || t[6] !== v || t[7] !== y || t[8] !== E || t[9] !== s || t[10] !== r || t[11] !== i || t[12] !== F || t[13] !== w ? (H = {
    sections: i,
    selectItem: r,
    expandedSections: D,
    toggleSectionExpanded: F,
    onAddSkill: s,
    isSearching: v,
    isLoading: b,
    itemPrefix: y,
    variant: w,
    mentionSidePreview: E,
    emptyStateText: A
  }, t[3] = A, t[4] = D, t[5] = b, t[6] = v, t[7] = y, t[8] = E, t[9] = s, t[10] = r, t[11] = i, t[12] = F, t[13] = w, t[14] = H) : H = t[14];
  const B = H;
  let G;
  t[15] !== n || t[16] !== x ? (G = Nbh(sCo.Provider, {
    value: x,
    children: n
  }), t[15] = n, t[16] = x, t[17] = G) : G = t[17];
  let j;
  return t[18] !== G || t[19] !== B ? (j = Nbh(rCo.Provider, {
    value: B,
    children: G
  }), t[18] = G, t[19] = B, t[20] = j) : j = t[20], j;
}
var c5n,
  rCo,
  sCo,
  cJi = W({
    "ComposerSlashMenuContext.js"() {
      "use strict";

      I(), mi(), c5n = 3, rCo = Obh(null), sCo = Obh(null);
    }
  });
function _p_(e) {
  if (e !== void 0) switch (e.scope) {
    case "builtin":
    case "managed":
      return "built-in";
    case "workspace":
      return "repo";
    case "team":
      return "team";
    case "user":
      return "user";
    case "plugin":
      return "plugin";
    case "legacy":
      return;
    default:
      return e.scope;
  }
}
function lJi(e) {
  return e.scope ?? _p_(e.slashSubject);
}
function oCo(e) {
  return e.pluginAttribution?.publishedByCursor === !0 || lJi(e) === "built-in";
}
function uJi(e) {
  return (e.type === "skill" || e.type === "command" || e.type === "subagent") && oCo(e);
}
function bp_(e) {
  const t = e.pluginAttribution?.publisherDisplayName?.trim();
  if (t) return {
    label: t,
    source: "plugin"
  };
  if (uJi(e)) return {
    label: "Cursor",
    source: "cursor"
  };
  const n = e.authorshipLabel?.trim();
  return n ? {
    label: n,
    source: "authorship"
  } : void 0;
}
var $bh = W({
  "composerSlashItemScope.js"() {
    "use strict";

    I();
  }
});
function Hbh(e, t) {
  return Number.isFinite(e) && e > 0 ? e : t;
}
function l5n(e, t) {
  return Number.isFinite(e) && e >= 0 ? e : t;
}
function Wbh(e, t) {
  return Number.isInteger(e) && e >= 0 ? e : t;
}
function yp_(e, t) {
  if (e === void 0) return t;
  const n = [...new Set(e.filter(i => Number.isInteger(i) && i >= 0))].sort((i, r) => i - r);
  return n.length > 0 ? n : t;
}
function Sp_(e) {
  if (e === void 0) return d4;
  const t = aCo.get(e);
  if (t !== void 0) return t;
  const n = {
    halfLifeMs: Hbh(e.halfLifeMs ?? d4.halfLifeMs, d4.halfLifeMs),
    teamPseudoCountCap: l5n(e.teamPseudoCountCap ?? d4.teamPseudoCountCap, d4.teamPseudoCountCap),
    teamMinSampleCount: l5n(e.teamMinSampleCount ?? d4.teamMinSampleCount, d4.teamMinSampleCount),
    teamMinScore: l5n(e.teamMinScore ?? d4.teamMinScore, d4.teamMinScore),
    discoveryPersonalRecencyWindowMs: l5n(e.discoveryPersonalRecencyWindowMs ?? d4.discoveryPersonalRecencyWindowMs, d4.discoveryPersonalRecencyWindowMs),
    policy: e.policy ?? d4.policy,
    visibleItemCount: Wbh(e.visibleItemCount ?? d4.visibleItemCount, d4.visibleItemCount),
    discoverySlotIndices: yp_(e.discoverySlotIndices, d4.discoverySlotIndices),
    protectedTopCount: Wbh(e.protectedTopCount ?? d4.protectedTopCount, d4.protectedTopCount),
    maxDiscoveryScoreDeficit: e.maxDiscoveryScoreDeficit === Number.POSITIVE_INFINITY ? Number.POSITIVE_INFINITY : l5n(e.maxDiscoveryScoreDeficit ?? d4.maxDiscoveryScoreDeficit, d4.maxDiscoveryScoreDeficit),
    discoverySeed: e.discoverySeed ?? d4.discoverySeed
  };
  return aCo.set(e, n), n;
}
function kp_(e) {
  return e !== void 0 && Number.isInteger(e) && e >= 0 ? e : void 0;
}
function wp_(e, t, n = dJi) {
  const i = e?.counters.selected ?? 0,
    r = e?.lastAt.selectedAtMs;
  if (!(i > 0) || r === void 0) return 0;
  const s = Hbh(n, dJi),
    o = Math.max(0, t - r);
  return i * .5 ** (o / s);
}
function Cp_(e, t, n) {
  const i = wp_(e.evidence.local, t, n.halfLifeMs),
    r = kp_(e.evidence.legacyMruRank),
    s = i === 0 && r !== void 0 ? 1 / (r + 1) : 0;
  return {
    personalScore: i + s,
    hasPersonalEvidence: e.isPinned || i > 0 || s > 0
  };
}
function Tp_(e) {
  const t = Sp_(e.config),
    n = e.candidates.map(i => ({
      candidate: i,
      ...Cp_(i, e.nowMs, t)
    }));
  return n.sort((i, r) => i.candidate.isExactMatch !== r.candidate.isExactMatch ? i.candidate.isExactMatch ? -1 : 1 : i.candidate.isExactMatch && i.candidate.isExactModeNameMatch !== r.candidate.isExactModeNameMatch ? i.candidate.isExactModeNameMatch ? -1 : 1 : i.candidate.lexicalTier !== r.candidate.lexicalTier ? i.candidate.lexicalTier - r.candidate.lexicalTier : i.candidate.isPinned !== r.candidate.isPinned ? i.candidate.isPinned ? -1 : 1 : i.hasPersonalEvidence !== r.hasPersonalEvidence ? i.hasPersonalEvidence ? -1 : 1 : i.hasPersonalEvidence && r.hasPersonalEvidence && i.personalScore !== r.personalScore ? r.personalScore - i.personalScore : i.candidate.lexicalScore !== r.candidate.lexicalScore ? r.candidate.lexicalScore - i.candidate.lexicalScore : e.compareFallback({
    first: i.candidate,
    second: r.candidate
  })), n.map((i, r) => ({
    item: i.candidate.item,
    rank: r,
    lexicalTier: i.candidate.lexicalTier,
    lexicalScore: i.candidate.lexicalScore,
    isExactMatch: i.candidate.isExactMatch,
    isPinned: i.candidate.isPinned,
    personalScore: i.personalScore,
    hasPersonalEvidence: i.hasPersonalEvidence
  }));
}
var dJi,
  Gbh,
  jbh,
  Vbh,
  qbh,
  d4,
  aCo,
  zbh,
  Kbh,
  Ybh,
  Xbh,
  Zbh,
  Qbh,
  Jbh,
  Ep_ = W({
    "slash-ranking.js"() {
      "use strict";

      I(), dJi = 10080 * 60 * 1e3, Gbh = .8, jbh = 5, Vbh = .05, qbh = 672 * 60 * 60 * 1e3, d4 = {
        halfLifeMs: dJi,
        teamPseudoCountCap: Gbh,
        teamMinSampleCount: jbh,
        teamMinScore: Vbh,
        discoveryPersonalRecencyWindowMs: qbh,
        policy: "strict_tiers",
        visibleItemCount: 5,
        discoverySlotIndices: [3, 4],
        protectedTopCount: 3,
        maxDiscoveryScoreDeficit: .25,
        discoverySeed: ""
      }, aCo = new WeakMap(), zbh = 0, Kbh = 1, Ybh = 2, Xbh = 3, Zbh = 4, Qbh = 5, Jbh = 6;
    }
  });
function Ip_(e) {
  return `${tyh}${JSON.stringify([e.kind, e.scope, e.scopeId ?? null, e.id])}`;
}
function eyh(e) {
  return Ip_(e);
}
var tyh,
  nyh = W({
    "slash-item-identity.js"() {
      "use strict";

      I(), tyh = "slash:v1:";
    }
  });
function xp_(e) {
  return e === "skill" || e === "command" || e === "subagent";
}
function lNe(e) {
  return e.trim().toLowerCase().replace(/^\//, "");
}