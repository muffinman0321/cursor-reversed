var F6p,
  Lwt,
  iG,
  vGt,
  B6p,
  U6p,
  uk,
  JVS = L({
    "PromptInput.js"() {
      "use strict";

      E(), Za(), c0t(), f$r(), OCn(), yWS(), Nst(), KOp(), PzS(), x6a(), v6p(), _6p(), S6p(), T6p(), E6p(), JCp(), EVS(), P6p(), NVS(), UVS(), Fqr(), N3p(), $VS(), jpi(), Dst(), Vyi(), Zu(), F6p = {}, Lwt = {
        base: {
          "--markdown-foreground": "ui-ue2tf0",
          "--prompt-input-section-gap": "ui-w32inn",
          "--prompt-input-container-bg": "ui-p63tlz",
          "--prompt-input-container-bg-hover": "ui-1d4pdke",
          "--prompt-input-container-border": "ui-1ep5w7e",
          "--prompt-input-container-border-hover": "ui-n5xyfv",
          "--prompt-input-border-radius": "ui-1caaxqp",
          "--prompt-input-container-shadow": "ui-1izfvxi",
          "--prompt-input-editor-min-height": "ui-ruz6ki",
          "--prompt-input-editor-max-height": "ui-j7tqr1",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-1lj7dz9",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-gqtt45",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        embedded: {
          kOIVth: "ui-xhr3t",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-10fesj9",
          kskxy: "ui-1tfawu9",
          $$css: !0
        },
        dynamicIsland: {
          "--prompt-input-border-radius-dynamic-island": "ui-1a0fl31",
          "--prompt-input-dynamic-island-rest-width": "ui-it8133",
          "--prompt-input-dynamic-island-pill-width": "ui-1j7tfyt",
          "--prompt-input-dynamic-island-rest-height": "ui-1gly5vx",
          "--prompt-input-dynamic-island-hit-height": "ui-sgbfbu",
          "--prompt-input-dynamic-island-active-height": "ui-1afkngp",
          "--prompt-input-dynamic-island-label-fade-width": "ui-e2d1d8",
          kSGwAc: "ui-amitd3",
          kjj79g: "ui-13a6bvl",
          kzqmXN: "ui-1shhhdt ui-r6sg82",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-14z87hp ui-w594n5",
          ks0D6T: "ui-193iq5w",
          kDIVij: "ui-ftp66k",
          kUOVxO: "ui-vueqy4",
          k1ekBW: "ui-bn762d",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1ys8gui",
          $$css: !0
        },
        dynamicIslandLabelVisible: {
          kzqmXN: "ui-y2lxck",
          k7Eaqz: "ui-k8lq53",
          kAzted: "ui-14fjzyi",
          $$css: !0
        },
        dynamicIslandActive: {
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        dynamicIslandExpandedActive: {
          k1ekBW: "ui-xrbq2n",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1ys8gui",
          $$css: !0
        },
        dynamicIslandTransitionSuppressed: {
          k1ekBW: "ui-13b0p5u",
          $$css: !0
        }
      }, iG = {
        base: {
          kVAEAm: "ui-1n2onr6",
          kWkggS: "ui-wm8u29",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-fyh3xl ui-op7wos",
          k26BEO: "ui-w6fb82 ui-1l393ju",
          kL6WhQ: "ui-3exo43 ui-10mzgjn",
          kaZRDh: "ui-vt98yj ui-ea5ze0",
          kIxVMA: "ui-1sxjy6h",
          ksF3WI: "ui-d3kunh",
          kYm2EN: "ui-1r4tg6a",
          kqGeR4: "ui-t82o1u",
          kkrTdU: "ui-1ed109x",
          kVQacm: "ui-b3r6kr",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          ks0D6T: "ui-193iq5w",
          k7Eaqz: "ui-euugli",
          kGVxlE: "ui-1how0r7",
          $$css: !0
        },
        transparentChrome: {
          kWkggS: "ui-jbqb8w",
          kLZC3w: "ui-1v8p93f ui-1mys3cw",
          k26BEO: "ui-he5wa1 ui-3juqzo",
          kL6WhQ: "ui-16stqrj ui-1hhos8t",
          kaZRDh: "ui-1g4hjc ui-p0bt7o",
          kGVxlE: "ui-1gnnqk1",
          $$css: !0
        },
        focusHighlight: {
          kLZC3w: "ui-fyh3xl ui-op7wos ui-jemdmh",
          k26BEO: "ui-w6fb82 ui-1l393ju ui-1td2xlr",
          kL6WhQ: "ui-3exo43 ui-10mzgjn ui-fily6l",
          kaZRDh: "ui-vt98yj ui-ea5ze0 ui-6mlxkw",
          $$css: !0
        },
        orangeBorder: {
          kLZC3w: "ui-1uaialz ui-1js6f8r ui-1qcc5xp",
          k26BEO: "ui-128tvsh ui-1x65ese ui-1peez9d",
          kL6WhQ: "ui-1lhkms3 ui-6k5260 ui-fj1j8w",
          kaZRDh: "ui-1hx69yn ui-17i3vra ui-l3u981",
          $$css: !0
        },
        embedded: {
          k1xSpc: "ui-1lliihq",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-10fesj9",
          kskxy: "ui-1tfawu9",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kVQacm: "ui-1rea2x4",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kLZC3w: "ui-1b4hy2t ui-1gm1e0h",
          k26BEO: "ui-1ws9gjp ui-1ss7x9p",
          kL6WhQ: "ui-1tnzt7h ui-135nk2q",
          kaZRDh: "ui-1pjslub ui-nhspq7",
          kIxVMA: "ui-1njmyyh",
          ksF3WI: "ui-y7i79c",
          kYm2EN: "ui-1talola",
          kqGeR4: "ui-famn59",
          $$css: !0
        },
        compact: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          kVQacm: "ui-1rea2x4",
          kY2c9j: "ui-oegz02",
          $$css: !0
        },
        compactExpanded: {
          k1xSpc: "ui-1lliihq",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          $$css: !0
        },
        dynamicIsland: {
          kDIVij: "ui-ftp66k",
          kZKoxP: "ui-38135u",
          kAzted: "ui-1i04xt",
          k7Eaqz: "ui-euugli",
          kjj79g: "ui-1nhvcw1",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kLZC3w: "ui-fyh3xl ui-op7wos",
          k26BEO: "ui-w6fb82 ui-1l393ju",
          kL6WhQ: "ui-3exo43 ui-10mzgjn",
          kaZRDh: "ui-vt98yj ui-ea5ze0",
          kWkggS: "ui-wm8u29 ui-wst5qu",
          kGVxlE: "ui-1how0r7",
          kSiTet: "ui-1j4f4md",
          kVQacm: "ui-b3r6kr",
          k1ekBW: "ui-vhg9qy",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1ys8gui",
          $$css: !0
        },
        dynamicIslandInactive: {
          kIxVMA: "ui-2wfhdb",
          ksF3WI: "ui-yle3pa",
          kYm2EN: "ui-w078i4",
          kqGeR4: "ui-sezp6u",
          kkrTdU: "ui-1ypdohk",
          k1ekBW: "ui-113kfmm",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1ys8gui",
          $$css: !0
        },
        dynamicIslandInactiveRest: {
          kZKoxP: "ui-38135u ui-zayigi",
          kAzted: "ui-1i04xt ui-y3via4",
          kWkggS: "ui-3dhcaw ui-r09n7f",
          k6WDB: "ui-11ep3vo ui-1jzljt9",
          kSiTet: "ui-1j4f4md ui-j3ot50",
          $$css: !0
        },
        dynamicIslandInactiveLabelVisible: {
          kZKoxP: "ui-13gowb0",
          kAzted: "ui-14fjzyi",
          kWkggS: "ui-wm8u29 ui-wst5qu",
          k6WDB: "ui-1t853zo",
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        dynamicIslandActive: {
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        dynamicIslandActiveCollapsed: {
          kZKoxP: "ui-t7dq6l",
          kAzted: "ui-2lwn1j",
          kjj79g: "ui-12j93s6",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          kVQacm: "ui-1rea2x4",
          $$css: !0
        },
        dynamicIslandActiveExpanded: {
          k1xSpc: "ui-1lliihq",
          kZKoxP: "ui-t7dq6l",
          kAzted: "ui-2lwn1j",
          kjj79g: "ui-12j93s6",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        dynamicIslandTransitionSuppressed: {
          k1ekBW: "ui-13b0p5u",
          $$css: !0
        },
        dynamicIslandTransitioning: {
          kI26Ta: "ui-5ah9g8",
          $$css: !0
        },
        dynamicIslandExpandedInactive: {
          k1xSpc: "ui-78zum5",
          kIxVMA: "ui-2wfhdb",
          ksF3WI: "ui-yle3pa",
          kYm2EN: "ui-w078i4",
          kqGeR4: "ui-sezp6u",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        dynamicIslandCollapsing: {
          k1ekBW: "ui-vhg9qy",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1ys8gui",
          $$css: !0
        },
        dragging: {
          kGVxlE: "ui-bbpvxg",
          kkrTdU: "ui-t0e3qv",
          kbxDJI: "ui-ov3vfv",
          kI26Ta: "ui-5ah9g8",
          $$css: !0
        },
        dynamicIslandReducedMotion: {
          kXHXEI: "ui-4wkmsb",
          $$css: !0
        }
      }, vGt = {
        root: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-ehausa",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          ks0D6T: "ui-193iq5w",
          kZKoxP: "ui-1aji5qw",
          kg3NbH: "ui-1m31zm8",
          kMwMTN: "ui-19aaqeu",
          kGuDYH: "ui-fc7y3v",
          kLWn49: "ui-1yxxptd",
          khDVqt: "ui-uxw1ft",
          kHjlTd: "ui-1h4wwuj",
          kTgw9: "ui-1lldw8n",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-brixnn",
          kX1K2I: "ui-1teblag",
          kfzvcC: "ui-47corl",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1ys8gui",
          kXHXEI: "ui-4wkmsb",
          $$css: !0
        },
        hoverReveal: {
          kSiTet: "ui-g01cxk ui-j3ot50",
          $$css: !0
        },
        alwaysVisible: {
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        active: {
          k1xSpc: "ui-1s85apg",
          $$css: !0
        },
        hasKeybinding: {
          kX1K2I: "ui-w4ya9i",
          $$css: !0
        },
        fullWidth: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        }
      }, B6p = 'button, input, select, textarea, a, [role="button"], [role="menuitem"]', U6p = {
        obscuredHeader: {
          k33iCy: "ui-lshs6z",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      }, uk = Object.assign(qVS(XVS), {
        Editor: WOp,
        CompactVisible: bWS,
        Toolbar: Object.assign(k6p, {
          Left: w6p,
          Right: C6p
        }),
        ImageGrid: p6p,
        SubmitButton: y6p,
        ModelPicker: B6a,
        Header: YOp,
        HeaderTray: I6a,
        useContext: () => OGe("PromptInput.useContext")
      });
    }
  });
import { jsx as j6p } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as eKS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tKS(t) {
  const e = eKS(4),
    {
      size: n,
      className: i
    } = t,
    r = n === void 0 ? 14 : n;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = j6p("path", {
    d: "M12 19V5M5 12l7-7 7 7"
  }), e[0] = s) : s = e[0];
  let o;
  return e[1] !== i || e[2] !== r ? (o = j6p("svg", {
    "aria-hidden": !0,
    className: i,
    fill: "none",
    height: r,
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2.5,
    viewBox: "0 0 24 24",
    width: r,
    children: s
  }), e[1] = i, e[2] = r, e[3] = o) : o = e[3], o;
}
var nKS = L({
  "SubmitArrowIcon.js"() {
    "use strict";

    E();
  }
});
function eTn({
  url: t,
  label: e,
  icon: n
}) {
  const i = crypto.randomUUID();
  return {
    id: i,
    uuid: i,
    label: e,
    rawText: t,
    plainText: t,
    mentionType: null,
    mentionTypeRaw: "reference",
    chipIcon: n
  };
}
var iKS = L({
  "reference-mention.js"() {
    "use strict";

    E();
  }
});
function nWA(t) {
  return t;
}
function Mzr(t) {
  return {
    segmentIndex: t.segmentIndex,
    graphemeIndex: t.graphemeIndex
  };
}
function $6p(t) {
  return t.segmentIndex === 0 && t.graphemeIndex === 0;
}
function H6p(t) {
  return t === 32 || t === 9 || t === 10 || t === 12 || t === 13;
}
function G6a(t, e) {
  const {
    cache: n
  } = Wlp(t, !1);
  return Yrt(" ", n).width + e;
}
function rKS(t) {
  return Jlp(t, {
    segmentIndex: 0,
    graphemeIndex: 0
  }, Number.POSITIVE_INFINITY);
}
function sKS(t, e) {
  return t === 0 && e > 0;
}
function oKS(t) {
  const e = Array.from({
    length: t.length
  });
  let n = null,
    i = !1;
  for (let r = 0; r < t.length; r++) {
    const s = t[r],
      o = s.letterSpacing ?? 0;
    let a = 0;
    for (; a < s.text.length && H6p(s.text.charCodeAt(a));) a++;
    if (a === s.text.length) {
      a > 0 && n === null && (n = G6a(s.font, o));
      continue;
    }
    let l = s.text.length;
    for (; l > a && H6p(s.text.charCodeAt(l - 1));) l--;
    const c = a > 0,
      u = l < s.text.length,
      d = s.text.slice(a, l),
      h = n ?? (c ? G6a(s.font, o) : 0),
      p = g0n(d, s.font, o === 0 ? void 0 : {
        letterSpacing: o
      }),
      f = rKS(p),
      g = f !== null || p.kinds.includes("zero-width-break"),
      _ = {
        break: s.break ?? "normal",
        breakBefore: n !== null || c || i,
        establishesLine: g,
        extraWidth: s.extraWidth ?? 0,
        gapBefore: h,
        naturalWidth: f ?? 0,
        prepared: p
      };
    e[r] = _, g && (i = p.kinds.at(-1) === "zero-width-break"), n = u ? G6a(s.font, o) : null;
  }
  return {
    items: e
  };
}
function aKS(t, e, n, i) {
  if (t.items.length === 0 || n.itemIndex >= t.items.length) return null;
  const r = Math.max(1, e);
  let s = !1,
    o = 0,
    a = r,
    l = n.itemIndex;
  e: for (; l < t.items.length;) {
    const c = t.items[l];
    if (c === void 0) {
      l++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    if (!$6p(n) && n.segmentIndex === c.prepared.segments.length && n.graphemeIndex === 0) {
      l++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    if (!c.establishesLine) {
      i?.(l, 0, 0, Mzr(Dzr), {
        segmentIndex: c.prepared.segments.length,
        graphemeIndex: 0
      }), l++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    const u = s ? c.gapBefore : 0,
      d = $6p(n);
    if (c.break === "never") {
      if (!d) {
        l++, n.segmentIndex = 0, n.graphemeIndex = 0;
        continue;
      }
      const y = c.naturalWidth + c.extraWidth,
        S = u + y;
      if (s && S > a) break e;
      i?.(l, u, y, Mzr(Dzr), {
        segmentIndex: c.prepared.segments.length,
        graphemeIndex: 0
      }), s = !0, o += S, a = r - o, l++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    const h = u + c.extraWidth;
    if (s && h > a) break e;
    if (d) {
      const y = h + c.naturalWidth;
      if (y <= a) {
        i?.(l, u, c.naturalWidth + c.extraWidth, Mzr(Dzr), {
          segmentIndex: c.prepared.segments.length,
          graphemeIndex: 0
        }), s = !0, o += y, a = r - o, l++, n.segmentIndex = 0, n.graphemeIndex = 0;
        continue;
      }
    }
    const p = Math.max(1, a - h),
      f = {
        segmentIndex: n.segmentIndex,
        graphemeIndex: n.graphemeIndex
      },
      g = Jlp(c.prepared, f, p);
    if (g === null) {
      l++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    if (n.segmentIndex === f.segmentIndex && n.graphemeIndex === f.graphemeIndex) {
      l++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    const _ = g + c.extraWidth,
      b = u + _;
    if (s && d && b > a || s && d && c.breakBefore && sKS(f.segmentIndex, f.graphemeIndex)) break e;
    if (i?.(l, u, _, Mzr(n), {
      segmentIndex: f.segmentIndex,
      graphemeIndex: f.graphemeIndex
    }), s = !0, o += b, a = r - o, f.segmentIndex === c.prepared.segments.length && f.graphemeIndex === 0) {
      l++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    n.segmentIndex = f.segmentIndex, n.graphemeIndex = f.graphemeIndex;
    break;
  }
  return s ? (n.itemIndex = l, o) : null;
}
function lKS(t, e) {
  const n = t;
  let i = 0,
    r = 0;
  const s = {
    itemIndex: 0,
    segmentIndex: 0,
    graphemeIndex: 0
  };
  for (;;) {
    const o = aKS(n, e, s);
    if (o === null) return {
      lineCount: i,
      maxLineWidth: r
    };
    i++, o > r && (r = o);
  }
}
var Dzr,
  cKS = L({
    "rich-inline.js"() {
      E(), Y8r(), ecp(), zTa(), Dzr = {
        segmentIndex: 0,
        graphemeIndex: 0
      };
    }
  });
function uKS(t, e) {
  const n = K8r(g0n(q6a, e));
  return {
    text: q6a,
    font: e,
    break: "never",
    extraWidth: t.getBoundingClientRect().width - n
  };
}
function W6p(t) {
  const e = t.ownerDocument.defaultView;
  if (e === null) return;
  const n = new Map(),
    i = c => {
      let u = n.get(c);
      return u === void 0 && (u = e.getComputedStyle(c), n.set(c, u)), u;
    },
    r = [];
  let s = [],
    o = 0;
  const a = () => {
      r.push(s), s = [];
    },
    l = (c, u) => {
      if (c.nodeType === Node.TEXT_NODE) {
        const f = c.nodeValue ?? "";
        f.length > 0 && s.push({
          text: f,
          font: v0n(i(u))
        });
        return;
      }
      if (c.nodeType !== Node.ELEMENT_NODE) return;
      const d = c;
      if (d.localName === "br") {
        a();
        return;
      }
      const h = i(d).display;
      if (h === "none") return;
      if (q6p.has(h)) {
        o += 1, s.push(uKS(d, v0n(i(u))));
        return;
      }
      const p = h !== "inline" && h !== "contents";
      p && s.length > 0 && a(), d.childNodes.forEach(f => {
        l(f, d);
      }), p && s.length > 0 && a();
    };
  if (t.childNodes.forEach(c => {
    l(c, t);
  }), s.length > 0 && a(), o !== 0) return {
    lines: r.map(c => c.length > 0 ? oKS(c) : null)
  };
}
function H1i(t, e) {
  let n = 0,
    i = 0;
  for (const r of t.lines) {
    if (r === null) {
      n += 1;
      continue;
    }
    const s = lKS(r, e);
    n += Math.max(1, s.lineCount), i = Math.max(i, s.maxLineWidth);
  }
  return {
    lineCount: n,
    maxLineWidth: i
  };
}
function G6p(t, e) {
  const n = H1i(t, e).lineCount;
  let i = 1,
    r = Math.max(1, Math.ceil(e));
  for (; i < r;) {
    const s = Math.floor((i + r) / 2);
    H1i(t, s).lineCount <= n ? r = s : i = s + 1;
  }
  return H1i(t, i).maxLineWidth;
}
var q6p,
  q6a,
  dKS = L({
    "prompt-input-pretext.js"() {
      "use strict";

      E(), Y8r(), cKS(), iEa(), q6p = new Set(["inline-block", "inline-flex", "inline-grid", "inline-table"]), q6a = "\u25A0";
    }
  });
function hKS(t) {
  return /^https?:\/\//iu.test(t.trim());
}
function pKS() {
  const t = lzr.extend({
    addKeyboardShortcuts() {
      return {};
    }
  });
  return [mzr.configure({
    heading: !1,
    link: !1,
    bulletList: !1,
    orderedList: !1,
    listItem: !1,
    blockquote: !1,
    codeBlock: !1,
    horizontalRule: !1,
    trailingNode: !1
  }), ...ULp({
    convertMarkers: !1
  }), t.configure({
    openOnClick: !1,
    enableClickSelection: !1,
    linkOnPaste: !1,
    autolink: !1,
    defaultProtocol: "https",
    isAllowedUri: (e, n) => hKS(e) && n.defaultValidate(e),
    HTMLAttributes: {
      class: "ui-prompt-input-link"
    }
  }), zyi.configure({
    HTMLAttributes: {
      class: "ui-prompt-input-command-chip"
    }
  }), qyi.configure({
    HTMLAttributes: {
      class: "ui-pill ui-prompt-input-mention-chip"
    },
    suggestion: {
      pluginKey: z6p,
      char: "@",
      allowSpaces: !0,
      allowedPrefixes: null,
      allow: () => !1,
      items: () => [],
      render: () => ({
        onStart: () => {},
        onUpdate: () => {},
        onExit: () => {}
      })
    }
  })];
}
var z6p,
  mKS = L({
    "prompt-input-read-only-extensions.js"() {
      "use strict";

      E(), czr(), wE(), VOa(), Vyi(), Dst(), WLp(), R0(), z6p = new lk("promptInputReadOnlyMentionInactive");
    }
  });
function V6p(t) {
  const {
      doc: e
    } = t.state,
    n = e.firstChild;
  return e.childCount === 1 && n?.type.name === "paragraph" && n.content.size === 0;
}
var fKS = L({
  "isEditorEmpty.js"() {
    "use strict";

    E();
  }
});
function K6p(t, e) {
  const n = () => {
    e(t.isActive("listItem"));
  };
  return n(), t.on("selectionUpdate", n), t.on("focus", n), () => {
    t.off("selectionUpdate", n), t.off("focus", n);
  };
}
var gKS = L({
  "promptInputCursorInList.js"() {
    "use strict";

    E();
  }
});
function tTn(t, e) {
  return `${t}-${e}`;
}
var vKS = L({
  "prompt-input-suggestion-slot.js"() {
    "use strict";

    E();
  }
});
function _KS(t) {
  t.chain().focus().insertContent("	").run();
}
function Y6p({
  event: t,
  editor: e,
  shouldConsumeTabForIndent: n,
  visibleItemCount: i
}) {
  return t.key !== "Tab" || t.shiftKey || !n || i > 0 ? !1 : (t.preventDefault(), e && _KS(e), !0);
}
var bKS = L({
  "promptInputTabIndent.js"() {
    "use strict";

    E();
  }
});
import { c as yKS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as X6p, useLayoutEffect as SKS } from "./react-runtime/react/esm-index-production.js";
function Q6p(t) {
  const e = yKS(11),
    {
      inputRef: n,
      isEditorReady: i,
      layoutKey: r,
      chipAnchorNudgeRef: s,
      computePositionRef: o
    } = t,
    a = X6p(null),
    l = X6p(null);
  let c;
  e[0] !== s || e[1] !== o || e[2] !== n || e[3] !== i ? (c = () => {
    if (!i) return;
    const d = n.current;
    if (!d) return;
    const h = () => {
        const _ = d.querySelector(".ui-prompt-input-mention-chip");
        if (!_) return null;
        const b = d.getBoundingClientRect(),
          y = _.getBoundingClientRect();
        return {
          x: y.left - b.left,
          y: y.top - b.top
        };
      },
      p = () => {
        const _ = d.querySelector(".ui-prompt-input__container"),
          b = h();
        if (!_ || !b) return;
        if (!_.hasAttribute("data-expanded")) {
          a.current = b;
          return;
        }
        const y = a.current;
        if (!y) return;
        const S = {
          x: y.x - b.x,
          y: y.y - b.y
        };
        S.x === s.current.x && S.y === s.current.y || (s.current = S, o.current?.());
      };
    p();
    const f = d.querySelector(".ui-prompt-input__container");
    if (!f) {
      l.current = null;
      return;
    }
    l.current = p;
    const g = new MutationObserver(p);
    return g.observe(f, {
      attributes: !0,
      attributeFilter: ["data-expanded"]
    }), () => {
      g.disconnect(), l.current = null;
    };
  }, e[0] = s, e[1] = o, e[2] = n, e[3] = i, e[4] = c) : c = e[4];
  let u;
  return e[5] !== s || e[6] !== o || e[7] !== n || e[8] !== i || e[9] !== r ? (u = [s, o, n, i, r], e[5] = s, e[6] = o, e[7] = n, e[8] = i, e[9] = r, e[10] = u) : u = e[10], SKS(c, u), l;
}
var kKS = L({
  "use-prompt-input-chip-anchor-nudge.js"() {
    "use strict";

    E();
  }
});
function wKS(t) {
  return Y6a - t / 2;
}
function CKS(t) {
  return t.groupInsetPx + t.rowPadLeftPx + t.leadingWidthPx + t.gapPx;
}
function TKS(t) {
  return t.groupInsetPx + t.padLeftPx + t.chevronPx + t.gapPx;
}
var z6a,
  V6a,
  Z6p,
  J6p,
  e5p,
  K6a,
  Y6a,
  t5p,
  n5p,
  i5p,
  r5p,
  s5p,
  o5p,
  a5p,
  l5p,
  c5p,
  u5p = L({
    "sidebar-keylines.js"() {
      "use strict";

      E(), z6a = 8, V6a = 28, Z6p = 1, J6p = 8, e5p = 17, K6a = 14, Y6a = 23, t5p = 37, n5p = 8, i5p = 20, r5p = 5, s5p = 4, o5p = 12, a5p = 9, l5p = 8, c5p = z6a;
    }
  });
import { jsx as FD, jsxs as nTn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nJ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as X6a, useRef as W1i, useCallback as EKS, useEffect as IKS } from "./react-runtime/react/esm-index-production.js";
function d5p(t) {
  let e = t?.parentElement ?? null;
  for (; e;) {
    const {
      overflowY: n
    } = getComputedStyle(e);
    if (n === "auto" || n === "scroll") return e;
    e = e.parentElement;
  }
  return null;
}
function h5p(t) {
  const e = nJ(5),
    {
      contentRef: n
    } = t,
    [i, r] = X6a(!1),
    s = W1i(!1);
  let o;
  e[0] !== n ? (o = c => {
    const u = c?.parentElement;
    if (!c || !u) return;
    const d = c.ownerDocument.createElement("div");
    d.setAttribute("data-surface-sidebar-sticky-sentinel", ""), d.setAttribute("aria-hidden", "true"), d.style.height = "1px", d.style.marginBottom = "-1px", d.style.pointerEvents = "none", d.style.visibility = "hidden", u.insertBefore(d, c);
    let h = null,
      p,
      f = [];
    const g = c.ownerDocument,
      _ = xKS,
      b = () => {
        for (const N of f) _(N);
        f = [];
      },
      y = () => {
        const N = [],
          O = n.current;
        O && N.push(O);
        let U = u.previousElementSibling;
        for (; U;) U instanceof HTMLElement && N.push(U), U = U.previousElementSibling;
        return N;
      },
      S = N => {
        const O = N.getBoundingClientRect();
        if (O.width === 0 && O.height === 0) return null;
        const U = c.getBoundingClientRect().bottom - O.top;
        if (U <= 0) return null;
        const j = getComputedStyle(c).getPropertyValue("--ui-surface-sidebar-sticky-header-background").trim() !== "transparent",
          $ = Math.min(12, U);
        return j ? `linear-gradient(to bottom, transparent ${U - 12}px, black ${U}px)` : `linear-gradient(to bottom, transparent ${U}px, black ${U + $}px)`;
      },
      k = N => {
        const O = [];
        if (s.current) for (const j of y()) {
          const $ = S(j);
          $ && (j.style.maskImage !== $ && (j.style.maskImage = $, j.style.webkitMaskImage = $), O.push(j));
        }
        let U = !1;
        for (const j of f) O.includes(j) || (_(j), U = !0);
        f = O, U && !s.current && !N?.skipRefresh && g.dispatchEvent(new Event(G1i));
      },
      w = N => {
        s.current !== N && (s.current = N, r(O => O === N ? O : N));
      },
      T = () => {
        const N = p ?? d5p(c);
        if (!(N instanceof Element)) return !1;
        const O = N.getBoundingClientRect().top,
          U = c.getBoundingClientRect();
        return U.height > 0 && U.top <= O + 1 && U.bottom > O;
      },
      I = () => {
        const N = T();
        !N && !s.current && f.length === 0 || (w(N), k());
      },
      A = () => {
        const N = d5p(c);
        h && N === p || (h?.disconnect(), p = N, h = new IntersectionObserver(O => {
          const [U] = O;
          if (!U) return;
          const j = p ? T() : !U.isIntersecting;
          w(j), k();
        }, {
          root: N,
          threshold: 0
        }), h.observe(d), w(T()), k());
      };
    g.addEventListener("scroll", I, {
      capture: !0,
      passive: !0
    });
    const P = () => {
      s.current && k({
        skipRefresh: !0
      });
    };
    g.addEventListener(G1i, P), A();
    const M = new ResizeObserver(() => {
      A(), I();
    });
    return M.observe(c), u.isConnected && M.observe(u), () => {
      M.disconnect(), h?.disconnect(), g.removeEventListener("scroll", I, {
        capture: !0
      }), g.removeEventListener(G1i, P), b(), g.dispatchEvent(new Event(G1i)), d.remove(), s.current = !1, r(!1);
    };
  }, e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  return e[2] !== a || e[3] !== i ? (l = {
    stuck: i,
    headerRef: a
  }, e[2] = a, e[3] = i, e[4] = l) : l = e[4], l;
}
function xKS(t) {
  t.style.maskImage = "", t.style.webkitMaskImage = "";
}
function AKS(t) {
  const e = nJ(8),
    {
      children: n,
      id: i,
      ref: r,
      background: s,
      "aria-label": o,
      "aria-labelledby": a
    } = t,
    l = s === void 0 ? "sidebar" : s;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-h8yej3 ui-5yr21d ui-euugli ui-2lwn1j ui-1wd3ewq ui-qju7qh ui-nup3fr"
    },
    1: {
      className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-h8yej3 ui-5yr21d ui-euugli ui-2lwn1j ui-1wd3ewq ui-jbqb8w ui-1cntu8v"
    }
  }, e[0] = c) : c = e[0];
  const u = c[(l === "transparent") << 0];
  let d;
  return e[1] !== o || e[2] !== a || e[3] !== n || e[4] !== i || e[5] !== r || e[6] !== u ? (d = FD("aside", {
    ref: r,
    id: i,
    "aria-label": o,
    "aria-labelledby": a,
    ...u,
    children: n
  }), e[1] = o, e[2] = a, e[3] = n, e[4] = i, e[5] = r, e[6] = u, e[7] = d) : d = e[7], d;
}
function RKS(t) {
  const e = nJ(6),
    {
      children: n,
      rootStyle: i,
      ref: r
    } = t;
  let s;
  e[0] !== i ? (s = yn(p5p, v5p.root, i), e[0] = i, e[1] = s) : s = e[1];
  let o;
  return e[2] !== n || e[3] !== r || e[4] !== s ? (o = FD("div", {
    ref: r,
    "data-surface-sidebar-header": "",
    ...s,
    children: n
  }), e[2] = n, e[3] = r, e[4] = s, e[5] = o) : o = e[5], o;
}
function PKS(t) {
  const e = nJ(3),
    {
      children: n,
      ref: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = FD("span", {
    ref: i,
    className: "ui-1lliihq ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-4b2ntj ui-1wm8ruf ui-spwq11 ui-o1l8bm",
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function MKS(t) {
  const e = nJ(3),
    {
      children: n,
      ref: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = FD("div", {
    ref: i,
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-2lah0s ui-g01cxk ui-dizlgs ui-1a612ol ui-47corl ui-n9iv4m ui-1fu99yf ui-19991ni ui-7pq1vu ui-wji4o3",
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function DKS(t) {
  const e = nJ(3),
    {
      children: n,
      ref: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = FD("div", {
    ref: i,
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-h8yej3 ui-euugli",
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function NKS(t) {
  const e = nJ(4),
    {
      children: n,
      ref: i,
      "aria-label": r
    } = t;
  let s;
  return e[0] !== r || e[1] !== n || e[2] !== i ? (s = FD("section", {
    ref: i,
    "aria-label": r,
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-exx8yu ui-1yxiud8 ui-cnij5n ui-yab65l ui-5cdhqx",
    children: n
  }), e[0] = r, e[1] = n, e[2] = i, e[3] = s) : s = e[3], s;
}
function LKS(t) {
  const e = nJ(7),
    {
      children: n,
      ref: i,
      topFadeSize: r,
      bottomFadeSize: s,
      topFadeStartOpacity: o,
      bottomFadeStartOpacity: a
    } = t;
  let l;
  return e[0] !== s || e[1] !== a || e[2] !== n || e[3] !== i || e[4] !== r || e[5] !== o ? (l = FD(Uf, {
    ref: i,
    bottomFadeSize: s,
    bottomFadeStartOpacity: a,
    topFadeSize: r,
    topFadeStartOpacity: o,
    className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-2lwn1j ui-euugli",
    children: n
  }), e[0] = s, e[1] = a, e[2] = n, e[3] = i, e[4] = r, e[5] = o, e[6] = l) : l = e[6], l;
}
function OKS(t) {
  const e = nJ(21),
    {
      label: n,
      actions: i,
      visuallyHiddenLabel: r,
      children: s,
      ref: o
    } = t,
    a = r === void 0 ? !1 : r,
    l = W1i(null);
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    contentRef: l
  }, e[0] = c) : c = e[0];
  const {
      stuck: u,
      headerRef: d
    } = h5p(c),
    h = a || void 0,
    p = u || void 0;
  let f;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui--default-marker ui-7wzq59 ui-13vifvy ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-10v4ep9 ui-11twubx ui-jbqb8w"
    },
    1: {
      className: "ui--default-marker ui-7wzq59 ui-13vifvy ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-10v4ep9 ui-11twubx ui-1o9u8df"
    }
  }, e[1] = f) : f = e[1];
  const g = f[!!u << 0];
  let _;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    0: {
      className: "ui-1lliihq ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-4b2ntj ui-11wthnw ui-1ja60sm ui-o1l8bm ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft"
    },
    1: {
      className: "ui-1lliihq ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-4b2ntj ui-11wthnw ui-1ja60sm ui-o1l8bm ui-lyipyv ui-10l6tqk ui-akrjlu ui-jyxbwm ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-u4j5zy ui-oxmne4 ui-11y930c ui-1vidcv1 ui-6ikm8r ui-10wlt62 ui-1hyvwdk ui-uxw1ft"
    }
  }, e[2] = _) : _ = e[2];
  const b = _[!!a << 0];
  let y;
  e[3] !== n || e[4] !== b ? (y = FD("div", {
    ...b,
    children: n
  }), e[3] = n, e[4] = b, e[5] = y) : y = e[5];
  let S;
  e[6] !== i ? (S = i ? FD("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-2lah0s ui-g01cxk ui-10fghso ui-jllriq ui-47corl ui-1ee1tve ui-ayr7bw ui-19991ni ui-7pq1vu ui-wji4o3",
    children: i
  }) : null, e[6] = i, e[7] = S) : S = e[7];
  let k;
  e[8] !== d || e[9] !== S || e[10] !== p || e[11] !== g || e[12] !== y ? (k = nTn("div", {
    ref: d,
    "data-stuck": p,
    "data-surface-sidebar-group-header": "",
    ...g,
    children: [y, S]
  }), e[8] = d, e[9] = S, e[10] = p, e[11] = g, e[12] = y, e[13] = k) : k = e[13];
  let w;
  e[14] !== s ? (w = FD("div", {
    ref: l,
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-5cdhqx",
    children: s
  }), e[14] = s, e[15] = w) : w = e[15];
  let T;
  return e[16] !== o || e[17] !== k || e[18] !== w || e[19] !== h ? (T = nTn("section", {
    ref: o,
    "data-visually-hidden-label": h,
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-f6zju3 ui-1yxiud8 ui-cnij5n ui-yab65l ui-137clkk",
    children: [k, w]
  }), e[16] = o, e[17] = k, e[18] = w, e[19] = h, e[20] = T) : T = e[20], T;
}
function FKS(t) {
  const e = nJ(3),
    {
      children: n,
      ref: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = FD("div", {
    ref: i,
    className: "ui-9f619 ui-78zum5 ui-6s0dn4 ui-l56j7k ui-h8yej3 ui-euugli ui-1t8xvyj ui-1jkygx ui-usxwy5 ui-1o7kk3e ui-4b2ntj ui-11wthnw ui-1ja60sm ui-o1l8bm ui-2b8uid",
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}