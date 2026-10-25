var Q0u,
  QJe,
  e4,
  akt,
  J0u,
  e1u,
  Z_e,
  BDv = W({
    "PromptInput.js"() {
      "use strict";

      I(), Ac(), N8t(), Mdv(), NIv(), UIv(), qJe(), ZRv(), nMv(), w0u(), YMv(), eDv(), H0u(), sDv(), aDv(), Mpu(), dDv(), q0u(), bDv(), CDv(), F6i(), cku(), EDv(), ECs(), jJe(), N6i(), yh(), Q0u = {}, QJe = {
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
      }, e4 = {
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
      }, akt = {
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
      }, J0u = 'button, input, select, textarea, a, [role="button"], [role="menuitem"]', e1u = {
        obscuredHeader: {
          k33iCy: "ui-lshs6z",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      }, Z_e = Object.assign(RDv(NDv), {
        Editor: YRv,
        CompactVisible: BIv,
        Toolbar: Object.assign(nDv, {
          Left: iDv,
          Right: rDv
        }),
        ImageGrid: HMv,
        SubmitButton: tDv,
        ModelPicker: U0u,
        Header: v0u,
        HeaderTray: y0u,
        useContext: () => IUe("PromptInput.useContext")
      });
    }
  });
function IMn({
  url: e,
  label: t,
  icon: n
}) {
  const i = crypto.randomUUID();
  return {
    id: i,
    uuid: i,
    label: t,
    rawText: e,
    plainText: e,
    mentionType: null,
    mentionTypeRaw: "reference",
    chipIcon: n
  };
}
var UDv = W({
  "reference-mention.js"() {
    "use strict";

    I();
  }
});
function qsC(e) {
  return e;
}
function x4i(e) {
  return {
    segmentIndex: e.segmentIndex,
    graphemeIndex: e.graphemeIndex
  };
}
function t1u(e) {
  return e.segmentIndex === 0 && e.graphemeIndex === 0;
}
function n1u(e) {
  return e === 32 || e === 9 || e === 10 || e === 12 || e === 13;
}
function s8s(e, t) {
  const {
    cache: n
  } = giu(e, !1);
  return sUe(" ", n).width + t;
}
function $Dv(e) {
  return Tiu(e, {
    segmentIndex: 0,
    graphemeIndex: 0
  }, Number.POSITIVE_INFINITY);
}
function HDv(e, t) {
  return e === 0 && t > 0;
}
function WDv(e) {
  const t = Array.from({
    length: e.length
  });
  let n = null,
    i = !1;
  for (let r = 0; r < e.length; r++) {
    const s = e[r],
      o = s.letterSpacing ?? 0;
    let a = 0;
    for (; a < s.text.length && n1u(s.text.charCodeAt(a));) a++;
    if (a === s.text.length) {
      a > 0 && n === null && (n = s8s(s.font, o));
      continue;
    }
    let c = s.text.length;
    for (; c > a && n1u(s.text.charCodeAt(c - 1));) c--;
    const l = a > 0,
      u = c < s.text.length,
      h = s.text.slice(a, c),
      p = n ?? (l ? s8s(s.font, o) : 0),
      g = t7t(h, s.font, o === 0 ? void 0 : {
        letterSpacing: o
      }),
      f = $Dv(g),
      v = f !== null || g.kinds.includes("zero-width-break"),
      b = {
        break: s.break ?? "normal",
        breakBefore: n !== null || l || i,
        establishesLine: v,
        extraWidth: s.extraWidth ?? 0,
        gapBefore: p,
        naturalWidth: f ?? 0,
        prepared: g
      };
    t[r] = b, v && (i = g.kinds.at(-1) === "zero-width-break"), n = u ? s8s(s.font, o) : null;
  }
  return {
    items: t
  };
}
function GDv(e, t, n, i) {
  if (e.items.length === 0 || n.itemIndex >= e.items.length) return null;
  const r = Math.max(1, t);
  let s = !1,
    o = 0,
    a = r,
    c = n.itemIndex;
  e: for (; c < e.items.length;) {
    const l = e.items[c];
    if (l === void 0) {
      c++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    if (!t1u(n) && n.segmentIndex === l.prepared.segments.length && n.graphemeIndex === 0) {
      c++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    if (!l.establishesLine) {
      i?.(c, 0, 0, x4i(A4i), {
        segmentIndex: l.prepared.segments.length,
        graphemeIndex: 0
      }), c++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    const u = s ? l.gapBefore : 0,
      h = t1u(n);
    if (l.break === "never") {
      if (!h) {
        c++, n.segmentIndex = 0, n.graphemeIndex = 0;
        continue;
      }
      const w = l.naturalWidth + l.extraWidth,
        E = u + w;
      if (s && E > a) break e;
      i?.(c, u, w, x4i(A4i), {
        segmentIndex: l.prepared.segments.length,
        graphemeIndex: 0
      }), s = !0, o += E, a = r - o, c++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    const p = u + l.extraWidth;
    if (s && p > a) break e;
    if (h) {
      const w = p + l.naturalWidth;
      if (w <= a) {
        i?.(c, u, l.naturalWidth + l.extraWidth, x4i(A4i), {
          segmentIndex: l.prepared.segments.length,
          graphemeIndex: 0
        }), s = !0, o += w, a = r - o, c++, n.segmentIndex = 0, n.graphemeIndex = 0;
        continue;
      }
    }
    const g = Math.max(1, a - p),
      f = {
        segmentIndex: n.segmentIndex,
        graphemeIndex: n.graphemeIndex
      },
      v = Tiu(l.prepared, f, g);
    if (v === null) {
      c++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    if (n.segmentIndex === f.segmentIndex && n.graphemeIndex === f.graphemeIndex) {
      c++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    const b = v + l.extraWidth,
      y = u + b;
    if (s && h && y > a || s && h && l.breakBefore && HDv(f.segmentIndex, f.graphemeIndex)) break e;
    if (i?.(c, u, b, x4i(n), {
      segmentIndex: f.segmentIndex,
      graphemeIndex: f.graphemeIndex
    }), s = !0, o += y, a = r - o, f.segmentIndex === l.prepared.segments.length && f.graphemeIndex === 0) {
      c++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    n.segmentIndex = f.segmentIndex, n.graphemeIndex = f.graphemeIndex;
    break;
  }
  return s ? (n.itemIndex = c, o) : null;
}
function jDv(e, t) {
  const n = e;
  let i = 0,
    r = 0;
  const s = {
    itemIndex: 0,
    segmentIndex: 0,
    graphemeIndex: 0
  };
  for (;;) {
    const o = GDv(n, t, s);
    if (o === null) return {
      lineCount: i,
      maxLineWidth: r
    };
    i++, o > r && (r = o);
  }
}
var A4i,
  VDv = W({
    "rich-inline.js"() {
      I(), E3i(), Eiu(), rOs(), A4i = {
        segmentIndex: 0,
        graphemeIndex: 0
      };
    }
  });
function qDv(e, t) {
  const n = T3i(t7t(o8s, t));
  return {
    text: o8s,
    font: t,
    break: "never",
    extraWidth: e.getBoundingClientRect().width - n
  };
}
function zDv(e) {
  const t = e.ownerDocument.defaultView;
  if (t === null) return;
  const n = new Map(),
    i = l => {
      let u = n.get(l);
      return u === void 0 && (u = t.getComputedStyle(l), n.set(l, u)), u;
    },
    r = [];
  let s = [],
    o = 0;
  const a = () => {
      r.push(s), s = [];
    },
    c = (l, u) => {
      if (l.nodeType === Node.TEXT_NODE) {
        const f = l.nodeValue ?? "";
        f.length > 0 && s.push({
          text: f,
          font: I3i(i(u))
        });
        return;
      }
      if (l.nodeType !== Node.ELEMENT_NODE) return;
      const h = l;
      if (h.localName === "br") {
        a();
        return;
      }
      const p = i(h).display;
      if (p === "none") return;
      if (i1u.has(p)) {
        o += 1, s.push(qDv(h, I3i(i(u))));
        return;
      }
      const g = p !== "inline" && p !== "contents";
      g && s.length > 0 && a(), h.childNodes.forEach(f => {
        c(f, h);
      }), g && s.length > 0 && a();
    };
  if (e.childNodes.forEach(l => {
    c(l, e);
  }), s.length > 0 && a(), o !== 0) return {
    lines: r.map(l => l.length > 0 ? WDv(l) : null)
  };
}
function R4i(e, t) {
  let n = 0,
    i = 0;
  for (const r of e.lines) {
    if (r === null) {
      n += 1;
      continue;
    }
    const s = jDv(r, t);
    n += Math.max(1, s.lineCount), i = Math.max(i, s.maxLineWidth);
  }
  return {
    lineCount: n,
    maxLineWidth: i
  };
}
function KDv(e, t) {
  const n = R4i(e, t).lineCount;
  let i = 1,
    r = Math.max(1, Math.ceil(t));
  for (; i < r;) {
    const s = Math.floor((i + r) / 2);
    R4i(e, s).lineCount <= n ? r = s : i = s + 1;
  }
  return R4i(e, i).maxLineWidth;
}
var i1u,
  o8s,
  YDv = W({
    "prompt-input-pretext.js"() {
      "use strict";

      I(), E3i(), VDv(), pOs(), i1u = new Set(["inline-block", "inline-flex", "inline-grid", "inline-table"]), o8s = "\u25A0";
    }
  });
function XDv(e, t) {
  const n = () => {
    t(e.isActive("listItem"));
  };
  return n(), e.on("selectionUpdate", n), e.on("focus", n), () => {
    e.off("selectionUpdate", n), e.off("focus", n);
  };
}
var ZDv = W({
  "promptInputCursorInList.js"() {
    "use strict";

    I();
  }
});
function a8s(e, t) {
  return `${e}-${t}`;
}
var QDv = W({
  "prompt-input-suggestion-slot.js"() {
    "use strict";

    I();
  }
});
function JDv(e) {
  e.chain().focus().insertContent("	").run();
}
function ePv({
  event: e,
  editor: t,
  shouldConsumeTabForIndent: n,
  visibleItemCount: i
}) {
  return e.key !== "Tab" || e.shiftKey || !n || i > 0 ? !1 : (e.preventDefault(), t && JDv(t), !0);
}
var tPv = W({
    "promptInputTabIndent.js"() {
      "use strict";

      I();
    }
  }),
  r1u,
  nPv = W({
    "sidebar-keylines.js"() {
      "use strict";

      I(), r1u = 14;
    }
  });
import { jsx as AA, jsxs as j$t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as RG } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as c8s, useRef as xMn, useCallback as iPv, useEffect as rPv } from "./react-runtime/react/esm-index-production.js";
function s1u(e) {
  let t = e?.parentElement ?? null;
  for (; t;) {
    const {
      overflowY: n
    } = getComputedStyle(t);
    if (n === "auto" || n === "scroll") return t;
    t = t.parentElement;
  }
  return null;
}
function o1u(e) {
  const t = RG(5),
    {
      contentRef: n
    } = e,
    [i, r] = c8s(!1),
    s = xMn(!1);
  let o;
  t[0] !== n ? (o = l => {
    const u = l?.parentElement;
    if (!l || !u) return;
    const h = l.ownerDocument.createElement("div");
    h.setAttribute("data-surface-sidebar-sticky-sentinel", ""), h.setAttribute("aria-hidden", "true"), h.style.height = "1px", h.style.marginBottom = "-1px", h.style.pointerEvents = "none", h.style.visibility = "hidden", u.insertBefore(h, l);
    let p = null,
      g,
      f = [];
    const v = l.ownerDocument,
      b = sPv,
      y = () => {
        for (const H of f) b(H);
        f = [];
      },
      w = () => {
        const H = [],
          B = n.current;
        B && H.push(B);
        let G = u.previousElementSibling;
        for (; G;) G instanceof HTMLElement && H.push(G), G = G.previousElementSibling;
        return H;
      },
      E = H => {
        const B = H.getBoundingClientRect();
        if (B.width === 0 && B.height === 0) return null;
        const G = l.getBoundingClientRect().bottom - B.top;
        if (G <= 0) return null;
        const j = getComputedStyle(l).getPropertyValue("--ui-surface-sidebar-sticky-header-background").trim() !== "transparent",
          q = Math.min(12, G);
        return j ? `linear-gradient(to bottom, transparent ${G - 12}px, black ${G}px)` : `linear-gradient(to bottom, transparent ${G}px, black ${G + q}px)`;
      },
      x = H => {
        const B = [];
        if (s.current) for (const j of w()) {
          const q = E(j);
          q && (j.style.maskImage !== q && (j.style.maskImage = q, j.style.webkitMaskImage = q), B.push(j));
        }
        let G = !1;
        for (const j of f) B.includes(j) || (b(j), G = !0);
        f = B, G && !s.current && !H?.skipRefresh && v.dispatchEvent(new Event(AMn));
      },
      A = H => {
        s.current !== H && (s.current = H, r(B => B === H ? B : H));
      },
      M = () => {
        const H = g ?? s1u(l);
        if (!(H instanceof Element)) return !1;
        const B = H.getBoundingClientRect().top,
          G = l.getBoundingClientRect();
        return G.height > 0 && G.top <= B + 1 && G.bottom > B;
      },
      D = () => {
        const H = M();
        !H && !s.current && f.length === 0 || (A(H), x());
      },
      L = () => {
        const H = s1u(l);
        p && H === g || (p?.disconnect(), g = H, p = new IntersectionObserver(B => {
          const [G] = B;
          if (!G) return;
          const j = g ? M() : !G.isIntersecting;
          A(j), x();
        }, {
          root: H,
          threshold: 0
        }), p.observe(h), A(M()), x());
      };
    v.addEventListener("scroll", D, {
      capture: !0,
      passive: !0
    });
    const O = () => {
      s.current && x({
        skipRefresh: !0
      });
    };
    v.addEventListener(AMn, O), L();
    const F = new ResizeObserver(() => {
      L(), D();
    });
    return F.observe(l), u.isConnected && F.observe(u), () => {
      F.disconnect(), p?.disconnect(), v.removeEventListener("scroll", D, {
        capture: !0
      }), v.removeEventListener(AMn, O), y(), v.dispatchEvent(new Event(AMn)), h.remove(), s.current = !1, r(!1);
    };
  }, t[0] = n, t[1] = o) : o = t[1];
  const a = o;
  let c;
  return t[2] !== a || t[3] !== i ? (c = {
    stuck: i,
    headerRef: a
  }, t[2] = a, t[3] = i, t[4] = c) : c = t[4], c;
}
function sPv(e) {
  e.style.maskImage = "", e.style.webkitMaskImage = "";
}
function oPv(e) {
  const t = RG(8),
    {
      children: n,
      id: i,
      ref: r,
      background: s,
      "aria-label": o,
      "aria-labelledby": a
    } = e,
    c = s === void 0 ? "sidebar" : s;
  let l;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-h8yej3 ui-5yr21d ui-euugli ui-2lwn1j ui-1wd3ewq ui-qju7qh ui-nup3fr"
    },
    1: {
      className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-h8yej3 ui-5yr21d ui-euugli ui-2lwn1j ui-1wd3ewq ui-jbqb8w ui-1cntu8v"
    }
  }, t[0] = l) : l = t[0];
  const u = l[(c === "transparent") << 0];
  let h;
  return t[1] !== o || t[2] !== a || t[3] !== n || t[4] !== i || t[5] !== r || t[6] !== u ? (h = AA("aside", {
    ref: r,
    id: i,
    "aria-label": o,
    "aria-labelledby": a,
    ...u,
    children: n
  }), t[1] = o, t[2] = a, t[3] = n, t[4] = i, t[5] = r, t[6] = u, t[7] = h) : h = t[7], h;
}
function aPv(e) {
  const t = RG(6),
    {
      children: n,
      rootStyle: i,
      ref: r
    } = e;
  let s;
  t[0] !== i ? (s = Pn(a1u, d1u.root, i), t[0] = i, t[1] = s) : s = t[1];
  let o;
  return t[2] !== n || t[3] !== r || t[4] !== s ? (o = AA("div", {
    ref: r,
    "data-surface-sidebar-header": "",
    ...s,
    children: n
  }), t[2] = n, t[3] = r, t[4] = s, t[5] = o) : o = t[5], o;
}
function cPv(e) {
  const t = RG(3),
    {
      children: n,
      ref: i
    } = e;
  let r;
  return t[0] !== n || t[1] !== i ? (r = AA("span", {
    ref: i,
    className: "ui-1lliihq ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-4b2ntj ui-1wm8ruf ui-spwq11 ui-o1l8bm",
    children: n
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function lPv(e) {
  const t = RG(3),
    {
      children: n,
      ref: i
    } = e;
  let r;
  return t[0] !== n || t[1] !== i ? (r = AA("div", {
    ref: i,
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-2lah0s ui-g01cxk ui-dizlgs ui-1a612ol ui-47corl ui-n9iv4m ui-1fu99yf ui-19991ni ui-7pq1vu ui-wji4o3",
    children: n
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function uPv(e) {
  const t = RG(3),
    {
      children: n,
      ref: i
    } = e;
  let r;
  return t[0] !== n || t[1] !== i ? (r = AA("div", {
    ref: i,
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-h8yej3 ui-euugli",
    children: n
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function dPv(e) {
  const t = RG(4),
    {
      children: n,
      ref: i,
      "aria-label": r
    } = e;
  let s;
  return t[0] !== r || t[1] !== n || t[2] !== i ? (s = AA("section", {
    ref: i,
    "aria-label": r,
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-exx8yu ui-1yxiud8 ui-cnij5n ui-yab65l ui-5cdhqx",
    children: n
  }), t[0] = r, t[1] = n, t[2] = i, t[3] = s) : s = t[3], s;
}
function hPv(e) {
  const t = RG(7),
    {
      children: n,
      ref: i,
      topFadeSize: r,
      bottomFadeSize: s,
      topFadeStartOpacity: o,
      bottomFadeStartOpacity: a
    } = e;
  let c;
  return t[0] !== s || t[1] !== a || t[2] !== n || t[3] !== i || t[4] !== r || t[5] !== o ? (c = AA(n0, {
    ref: i,
    bottomFadeSize: s,
    bottomFadeStartOpacity: a,
    topFadeSize: r,
    topFadeStartOpacity: o,
    className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-2lwn1j ui-euugli",
    children: n
  }), t[0] = s, t[1] = a, t[2] = n, t[3] = i, t[4] = r, t[5] = o, t[6] = c) : c = t[6], c;
}
function pPv(e) {
  const t = RG(21),
    {
      label: n,
      actions: i,
      visuallyHiddenLabel: r,
      children: s,
      ref: o
    } = e,
    a = r === void 0 ? !1 : r,
    c = xMn(null);
  let l;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    contentRef: c
  }, t[0] = l) : l = t[0];
  const {
      stuck: u,
      headerRef: h
    } = o1u(l),
    p = a || void 0,
    g = u || void 0;
  let f;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui--default-marker ui-7wzq59 ui-13vifvy ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-10v4ep9 ui-11twubx ui-jbqb8w"
    },
    1: {
      className: "ui--default-marker ui-7wzq59 ui-13vifvy ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-10v4ep9 ui-11twubx ui-1o9u8df"
    }
  }, t[1] = f) : f = t[1];
  const v = f[!!u << 0];
  let b;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    0: {
      className: "ui-1lliihq ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-4b2ntj ui-11wthnw ui-1ja60sm ui-o1l8bm ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft"
    },
    1: {
      className: "ui-1lliihq ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-4b2ntj ui-11wthnw ui-1ja60sm ui-o1l8bm ui-lyipyv ui-10l6tqk ui-akrjlu ui-jyxbwm ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-u4j5zy ui-oxmne4 ui-11y930c ui-1vidcv1 ui-6ikm8r ui-10wlt62 ui-1hyvwdk ui-uxw1ft"
    }
  }, t[2] = b) : b = t[2];
  const y = b[!!a << 0];
  let w;
  t[3] !== n || t[4] !== y ? (w = AA("div", {
    ...y,
    children: n
  }), t[3] = n, t[4] = y, t[5] = w) : w = t[5];
  let E;
  t[6] !== i ? (E = i ? AA("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-2lah0s ui-g01cxk ui-10fghso ui-jllriq ui-47corl ui-1ee1tve ui-ayr7bw ui-19991ni ui-7pq1vu ui-wji4o3",
    children: i
  }) : null, t[6] = i, t[7] = E) : E = t[7];
  let x;
  t[8] !== h || t[9] !== E || t[10] !== g || t[11] !== v || t[12] !== w ? (x = j$t("div", {
    ref: h,
    "data-stuck": g,
    "data-surface-sidebar-group-header": "",
    ...v,
    children: [w, E]
  }), t[8] = h, t[9] = E, t[10] = g, t[11] = v, t[12] = w, t[13] = x) : x = t[13];
  let A;
  t[14] !== s ? (A = AA("div", {
    ref: c,
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-5cdhqx",
    children: s
  }), t[14] = s, t[15] = A) : A = t[15];
  let M;
  return t[16] !== o || t[17] !== x || t[18] !== A || t[19] !== p ? (M = j$t("section", {
    ref: o,
    "data-visually-hidden-label": p,
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-f6zju3 ui-1yxiud8 ui-cnij5n ui-yab65l ui-137clkk",
    children: [x, A]
  }), t[16] = o, t[17] = x, t[18] = A, t[19] = p, t[20] = M) : M = t[20], M;
}
function mPv(e) {
  const t = RG(3),
    {
      children: n,
      ref: i
    } = e;
  let r;
  return t[0] !== n || t[1] !== i ? (r = AA("div", {
    ref: i,
    className: "ui-9f619 ui-78zum5 ui-6s0dn4 ui-l56j7k ui-h8yej3 ui-euugli ui-1t8xvyj ui-1jkygx ui-usxwy5 ui-1o7kk3e ui-4b2ntj ui-11wthnw ui-1ja60sm ui-o1l8bm ui-2b8uid",
    children: n
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function gPv({
  label: e,
  actions: t,
  visuallyHiddenLabel: n = !1,
  children: i,
  collapsed: r,
  onCollapsedChange: s,
  ref: o
}) {
  const a = xMn(null),
    c = xMn(null),
    {
      stuck: l,
      headerRef: u
    } = o1u({
      contentRef: a
    }),
    h = iPv(() => {
      s(!r);
    }, [r, s]),
    [p, g] = c8s(!1),
    f = xMn(r);
  return f.current !== r && (f.current = r, g(r)), rPv(() => {
    if (!r) return;
    const v = c.current,
      b = v?.ownerDocument.defaultView;
    if (!v || !b) return;
    const y = b.setTimeout(() => g(!1), Number.parseFloat(b.getComputedStyle(v).transitionDuration) * 1e3);
    return () => b.clearTimeout(y);
  }, [r]), j$t("section", {
    ref: o,
    "data-collapsed": r,
    "data-visually-hidden-label": n || void 0,
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-f6zju3 ui-1yxiud8 ui-cnij5n ui-yab65l ui-137clkk ui-xs79tx",
    children: [j$t("div", {
      ref: u,
      "data-stuck": l || void 0,
      "data-surface-sidebar-group-header": "",
      ...{
        0: {
          className: "ui--default-marker ui-7wzq59 ui-13vifvy ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-10v4ep9 ui-11twubx ui-jbqb8w"
        },
        1: {
          className: "ui--default-marker ui-7wzq59 ui-13vifvy ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-10v4ep9 ui-11twubx ui-1o9u8df"
        }
      }[!!l << 0],
      children: [j$t("button", {
        "aria-expanded": !r,
        onClick: h,
        type: "button",
        ...{
          0: {
            className: "ui-jyslct ui-78zum5 ui-6s0dn4 ui-11twubx ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-jbqb8w ui-4b2ntj ui-11wthnw ui-1ja60sm ui-o1l8bm ui-dpxx8g ui-1ypdohk ui-1k57tk5 ui-4xl6zf ui-1t137rt ui-9v5kkp ui-718nlf ui-1jn6s22"
          },
          1: {
            className: "ui-jyslct ui-78zum5 ui-6s0dn4 ui-11twubx ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-jbqb8w ui-4b2ntj ui-11wthnw ui-1ja60sm ui-o1l8bm ui-dpxx8g ui-1ypdohk ui-1k57tk5 ui-4xl6zf ui-1t137rt ui-9v5kkp ui-718nlf ui-1jn6s22 ui-10l6tqk ui-akrjlu ui-jyxbwm ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-u4j5zy ui-oxmne4 ui-11y930c ui-1vidcv1 ui-6ikm8r ui-10wlt62 ui-1hyvwdk ui-uxw1ft"
          }
        }[!!n << 0],
        children: [AA(ki, {
          name: r ? "chevron-right" : "chevron-down",
          size: "sm",
          "aria-hidden": !0,
          color: "tertiary"
        }), AA("span", {
          className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
          children: e
        })]
      }), t ? AA("div", {
        className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-2lah0s ui-g01cxk ui-10fghso ui-jllriq ui-47corl ui-1ee1tve ui-ayr7bw ui-19991ni ui-7pq1vu ui-wji4o3",
        children: t
      }) : null]
    }), AA("div", {
      ref: c,
      ...{
        0: {
          className: "ui-rvj5dj ui-euugli ui-1qn9uv2 ui-4wkmsb ui-1bqoo3p ui-qh6bsh ui-1tu4anv"
        },
        1: {
          className: "ui-rvj5dj ui-ihq33y ui-euugli ui-1qn9uv2 ui-4wkmsb ui-1bqoo3p ui-qh6bsh"
        }
      }[!!r << 0],
      children: AA("div", {
        className: "ui-2lwn1j ui-b3r6kr",
        children: AA("div", {
          ref: a,
          "aria-hidden": r || void 0,
          ...(r ? {
            inert: !0
          } : {}),
          ...{
            0: {
              className: "ui-78zum5 ui-dt5ytf ui-euugli ui-5cdhqx ui-1hc1fzr ui-nn1q72 ui-6o7n8i ui-4wkmsb ui-1bqoo3p ui-qh6bsh ui-493x5y ui-1o7kk3e"
            },
            1: {
              className: "ui-78zum5 ui-dt5ytf ui-euugli ui-5cdhqx ui-6o7n8i ui-4wkmsb ui-1bqoo3p ui-qh6bsh ui-493x5y ui-1o7kk3e ui-g01cxk ui-47corl ui-1uqg51p"
            }
          }[!!r << 0],
          children: r && !p ? null : i
        })
      })
    })]
  });
}
function fPv(e) {
  const t = RG(10),
    {
      children: n,
      active: i,
      disabled: r,
      tone: s,
      rootStyle: o,
      ref: a
    } = e,
    c = i === void 0 ? !1 : i,
    l = r === void 0 ? !1 : r,
    u = s === void 0 ? "default" : s,
    h = c || void 0,
    p = l || void 0;
  let g;
  t[0] !== o || t[1] !== u ? (g = Pn(c1u, RMn.root, u === "agent" ? RMn.toneAgent : null, o), t[0] = o, t[1] = u, t[2] = g) : g = t[2];
  let f;
  return t[3] !== n || t[4] !== a || t[5] !== h || t[6] !== p || t[7] !== g || t[8] !== u ? (f = AA("div", {
    ref: a,
    "data-active": h,
    "data-disabled": p,
    "data-surface-sidebar-row": "",
    "data-tone": u,
    ...g,
    children: n
  }), t[3] = n, t[4] = a, t[5] = h, t[6] = p, t[7] = g, t[8] = u, t[9] = f) : f = t[9], f;
}
function vPv(e) {
  const t = RG(12),
    {
      children: n,
      disabled: i,
      onClick: r,
      onMouseDown: s,
      onMouseUp: o,
      onSelect: a,
      ref: c,
      "aria-expanded": l,
      "aria-label": u
    } = e,
    h = i === void 0 ? !1 : i;
  let p;
  t[0] !== r || t[1] !== a ? (p = v => {
    r?.(v), v.defaultPrevented || a?.();
  }, t[0] = r, t[1] = a, t[2] = p) : p = t[2];
  const g = p;
  let f;
  return t[3] !== l || t[4] !== u || t[5] !== n || t[6] !== h || t[7] !== g || t[8] !== s || t[9] !== o || t[10] !== c ? (f = AA("button", {
    ref: c,
    "aria-expanded": l,
    "aria-label": u,
    disabled: h,
    onClick: g,
    onMouseDown: s,
    onMouseUp: o,
    type: "button",
    className: "ui-jyslct ui-78zum5 ui-6s0dn4 ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-pwgvza ui-pkkfsy ui-f6zju3 ui-g31tg3 ui-cnij5n ui-43mhey ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1vb4fzf ui-14gibnr ui-1u51yxl ui-10a2chs ui-jbqb8w ui-1heor9g ui-jb2p0i ui-dpxx8g ui-1ypdohk ui-tgyt42 ui-1k57tk5 ui-4xl6zf ui-1t137rt ui-9v5kkp ui-718nlf ui-1jn6s22",
    children: n
  }), t[3] = l, t[4] = u, t[5] = n, t[6] = h, t[7] = g, t[8] = s, t[9] = o, t[10] = c, t[11] = f) : f = t[11], f;
}
function _Pv(e) {
  const t = RG(5),
    {
      children: n,
      ref: i
    } = e;
  let r;
  t[0] !== n ? (r = AA(LI, {
    buttonRootStyle: RMn.actionsControl,
    iconButtonRootStyle: RMn.actionsControl,
    children: n
  }), t[0] = n, t[1] = r) : r = t[1];
  let s;
  return t[2] !== i || t[3] !== r ? (s = AA("span", {
    ref: i,
    className: "ui-78zum5 ui-10l6tqk ui-1cuq3vb ui-afngl9 ui-tijo5x ui-13vifvy ui-1ey2m1c ui-g01cxk ui-859aal ui-1ptiosd ui-lshs6z ui-gysfsc ui-mi5b9 ui-8u565s ui-1m3q9qj ui-1fs5hgz ui-6s0dn4 ui-137clkk ui-2lah0s ui-8x9d4c ui-g31tg3",
    children: r
  }), t[2] = i, t[3] = r, t[4] = s) : s = t[4], s;
}
function bPv(e) {
  const t = RG(5),
    {
      faviconUrl: n,
      icon: i
    } = e,
    [r, s] = c8s(!1);
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    s(!0);
  }, t[0] = o) : o = t[0];
  const a = o;
  if (n && !r) {
    let u;
    return t[1] !== n ? (u = AA("img", {
      alt: "",
      onError: a,
      src: n,
      className: "ui-1lliihq ui-ek66a6 ui-1q5geii ui-19kjcj4 ui-1rlb8dw ui-tg4lcy ui-10zfh2d ui-ipogy4"
    }), t[1] = n, t[2] = u) : u = t[2], u;
  }
  const c = i ?? l1u;
  let l;
  return t[3] !== c ? (l = AA(ki, {
    "aria-hidden": "true",
    color: "tertiary",
    name: c,
    size: u1u
  }), t[3] = c, t[4] = l) : l = t[4], l;
}