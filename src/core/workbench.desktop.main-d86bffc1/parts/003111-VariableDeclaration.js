var t6m = 2e3,
  kOk = [{
    value: "http2",
    label: "HTTP/2"
  }, {
    value: "http1.1",
    label: "HTTP/1.1"
  }, {
    value: "http1.0",
    label: "HTTP/1.0"
  }],
  {
    http2: SLC,
    ...wOk
  } = PLa,
  COk = {
    diagnosticLogs: {
      kLZC3w: "glass-1aeic0j",
      kPef9Z: "glass-13fuv20",
      kEafiO: "glass-178xt8z",
      kBCPoo: "glass-5q6521",
      k8ry5P: "glass-18b5jzi",
      ke9TFa: "glass-1lun4ml",
      kL6WhQ: "glass-17fyfba",
      kfdmCh: "glass-1q0q8m5",
      kt9PQ7: "glass-so031l",
      kGJrpR: "glass-4n2izg",
      kVhnKS: "glass-1t7ytsu",
      k2ei4v: "glass-pilrb4",
      kaIpWk: "glass-1e1y6u3",
      keoZOQ: "glass-1om1abp",
      $$css: !0
    }
  };
function TOk(e) {
  const t = DLa(5),
    {
      value: n
    } = e;
  if (n === null) {
    let r;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = eD(ki, {
      color: "secondary",
      modifier: "spin",
      name: "loading"
    }), t[0] = r) : r = t[0], r;
  }
  if (n === !0) {
    let r;
    return t[1] === Symbol.for("react.memo_cache_sentinel") ? (r = eD(ki, {
      color: "green",
      name: "check"
    }), t[1] = r) : r = t[1], r;
  }
  if (n instanceof Ysn) {
    let r;
    return t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = eD(ki, {
      color: "yellow",
      name: "check"
    }), t[2] = r) : r = t[2], r;
  }
  if (n === !1 || n instanceof Error) {
    let r;
    return t[3] === Symbol.for("react.memo_cache_sentinel") ? (r = eD(ki, {
      color: "red",
      name: "x"
    }), t[3] = r) : r = t[3], r;
  }
  let i;
  return t[4] === Symbol.for("react.memo_cache_sentinel") ? (i = eD(ki, {
    color: "tertiary",
    name: "circle",
    size: "xs"
  }), t[4] = i) : i = t[4], i;
}
function EOk(e) {
  const t = DLa(20),
    {
      checkKey: n,
      logs: i,
      showLogs: r,
      value: s
    } = e;
  let o;
  t[0] !== s ? (o = eD("span", {
    className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-lup9mm glass-l56j7k glass-1kky2od",
    children: eD(TOk, {
      value: s
    })
  }), t[0] = s, t[1] = o) : o = t[1];
  let a;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "glass-1wm8ruf glass-1yl5bsf glass-spwq11"
    },
    1: {
      className: "glass-1wm8ruf glass-1yl5bsf glass-spwq11 glass-4b2ntj"
    }
  }, t[2] = a) : a = t[2];
  const c = a[(s === void 0) << 0];
  let l;
  t[3] !== n ? (l = JAr(n), t[3] = n, t[4] = l) : l = t[4];
  let u;
  t[5] !== c || t[6] !== l ? (u = eD("span", {
    ...c,
    children: l
  }), t[5] = c, t[6] = l, t[7] = u) : u = t[7];
  let h;
  t[8] !== s ? (h = s instanceof Ysn ? eD("div", {
    className: "glass-1izesbo glass-1wm8ruf glass-spwq11",
    children: s.message
  }) : s instanceof Error ? eD("div", {
    className: "glass-1jh5svw glass-1wm8ruf glass-spwq11",
    children: s.message
  }) : null, t[8] = s, t[9] = h) : h = t[9];
  let p;
  t[10] !== i || t[11] !== r ? (p = r && i.length > 0 ? eD(n0, {
    direction: "vertical",
    maxHeight: 200,
    rootStyle: COk.diagnosticLogs,
    children: eD("div", {
      className: "glass-19aaqeu glass-1ed109x glass-mpsg8l glass-1wm8ruf glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-1hx0egp glass-126k92a glass-13faqbe",
      children: i.join(`
`)
    })
  }) : null, t[10] = i, t[11] = r, t[12] = p) : p = t[12];
  let g;
  t[13] !== u || t[14] !== h || t[15] !== p ? (g = VFe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-11twubx glass-euugli",
    children: [u, h, p]
  }), t[13] = u, t[14] = h, t[15] = p, t[16] = g) : g = t[16];
  let f;
  return t[17] !== o || t[18] !== g ? (f = VFe("div", {
    className: "glass-1cy8zhl glass-78zum5 glass-ehausa glass-1t8xvyj glass-14ndyrl glass-usxwy5 glass-1e7ydrk",
    children: [o, g]
  }), t[17] = o, t[18] = g, t[19] = f) : f = t[19], f;
}
function IOk(e) {
  const t = DLa(57),
    {
      settingsWorkspace: n
    } = e,
    i = Ou(n, ju),
    r = qi(Fu),
    s = Ou(n, qt),
    o = qi(oH),
    a = qi(Ko),
    [c, l] = ELa(n, lVt, !1),
    [u, h] = ELa(n, tfo, !1),
    [p, g] = MJn(!1),
    [f, v] = MJn(!1),
    [b, y] = vAt(t6m),
    [w, E] = vAt(t6m),
    [x, A] = MJn(!1),
    [M, D] = MJn(PLa);
  let L;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (L = {}, t[0] = L) : L = t[0];
  const [O, F] = MJn(L);
  let H;
  t[1] !== M ? (H = lOk(M), t[1] = M, t[2] = H) : H = t[2];
  const B = H,
    G = c ? u ? "http1.0" : "http1.1" : "http2";
  let j;
  t[3] !== h || t[4] !== l ? (j = Ne => {
    e: switch (Ne) {
      case "http2":
        {
          l(!1), h(!1);
          break e;
        }
      case "http1.1":
        {
          l(!0), h(!1);
          break e;
        }
      case "http1.0":
        l(!0), h(!0);
    }
  }, t[3] = h, t[4] = l, t[5] = j) : j = t[5];
  const q = j;
  let z;
  t[6] !== r || t[7] !== y ? (z = () => {
    r.writeText(J9m.map(DOk).join(`
`)).then(y);
  }, t[6] = r, t[7] = y, t[8] = z) : z = t[8];
  const Y = z;
  let Z;
  t[9] !== r || t[10] !== O || t[11] !== M || t[12] !== E ? (Z = () => {
    r.writeText(dOk(M, O)).then(E);
  }, t[9] = r, t[10] = O, t[11] = M, t[12] = E, t[13] = Z) : Z = t[13];
  const X = Z;
  let K;
  t[14] !== i || t[15] !== s || t[16] !== c || t[17] !== o || t[18] !== a ? (K = () => {
    D({
      dns: void 0,
      ...(c ? wOk : PLa)
    }), F({}), A(!0), SOk({
      disableHttp2: c,
      services: {
        aiService: i,
        configurationService: s,
        everythingProviderService: o,
        productService: a
      },
      sink: {
        log: (Ne, Ke) => {
          console.log(`NetworkDiagnostics[${Ne}]: ${Ke}`);
          const qe = `[${new Date().toISOString()}] ${Ke}`;
          F(je => ({
            ...je,
            [Ne]: [...(je[Ne] ?? []), qe]
          }));
        },
        setResult: (Ne, Ke) => {
          D(qe => ({
            ...qe,
            [Ne]: Ke
          }));
        }
      }
    }).catch(MOk).finally(() => {
      A(!1);
    });
  }, t[14] = i, t[15] = s, t[16] = c, t[17] = o, t[18] = a, t[19] = K) : K = t[19];
  const Q = K;
  let te;
  t[20] !== q || t[21] !== G ? (te = eD(to.Root, {
    accessibleLabel: "Network protocol",
    children: eD(to.Entry, {
      description: "HTTP/2 is recommended for low-latency streaming. In some corporate proxy and VPN environments, the compatibility mode may need to be lowered.",
      label: "HTTP Compatibility Mode",
      children: eD(_1, {
        "aria-label": "HTTP Compatibility Mode",
        onValueChange: q,
        options: kOk,
        placement: "bottom-end",
        value: G
      })
    })
  }), t[20] = q, t[21] = G, t[22] = te) : te = t[22];
  const ee = b ? "Copied" : "Copy Domains";
  let ne;
  t[23] !== Y || t[24] !== ee ? (ne = eD(Sr, {
    onClick: Y,
    size: "sm",
    variant: "ghost",
    children: ee
  }), t[23] = Y, t[24] = ee, t[25] = ne) : ne = t[25];
  let oe;
  t[26] === Symbol.for("react.memo_cache_sentinel") ? (oe = () => g(ROk), t[26] = oe) : oe = t[26];
  const ce = p ? "Hide" : "Show";
  let le;
  t[27] !== ce ? (le = eD(Sr, {
    onClick: oe,
    size: "sm",
    variant: "ghost",
    children: ce
  }), t[27] = ce, t[28] = le) : le = t[28];
  let ue;
  t[29] !== le || t[30] !== ne ? (ue = VFe(to.Entry, {
    description: "These domains must be accessible for Cursor to function. Add them to your firewall or proxy allowlist.",
    label: "Required Domains",
    children: [ne, le]
  }), t[29] = le, t[30] = ne, t[31] = ue) : ue = t[31];
  let de;
  t[32] !== p ? (de = p ? eD(to.Preview, {
    children: eD("div", {
      className: "glass-78zum5 glass-dt5ytf glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e",
      children: J9m.map(AOk)
    })
  }) : null, t[32] = p, t[33] = de) : de = t[33];
  let pe;
  t[34] !== ue || t[35] !== de ? (pe = VFe(to.Root, {
    accessibleLabel: "Required domains",
    children: [ue, de]
  }), t[34] = ue, t[35] = de, t[36] = pe) : pe = t[36];
  const fe = x ? "Running Diagnostic" : "Run Diagnostic";
  let me;
  t[37] !== x ? (me = x ? eD(ki, {
    color: "secondary",
    modifier: "spin",
    name: "loading"
  }) : null, t[37] = x, t[38] = me) : me = t[38];
  let Ce;
  t[39] !== Q || t[40] !== fe || t[41] !== me ? (Ce = eD(to.Entry, {
    description: "Check network connectivity to all Cursor services",
    label: "Network Diagnostics",
    children: VFe(Sr, {
      onClick: Q,
      size: "sm",
      variant: "ghost",
      children: [fe, me]
    })
  }), t[39] = Q, t[40] = fe, t[41] = me, t[42] = Ce) : Ce = t[42];
  let ye;
  t[43] !== w || t[44] !== X || t[45] !== O || t[46] !== M || t[47] !== f || t[48] !== B ? (ye = B ? eD(to.Preview, {
    children: VFe("div", {
      className: "glass-1qjc9v5 glass-78zum5 glass-dt5ytf glass-1oot3zn glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e",
      children: [eD("div", {
        className: "glass-78zum5 glass-dt5ytf",
        children: Object.entries(M).map(Ne => {
          const [Ke, qe] = Ne;
          return eD(EOk, {
            checkKey: Ke,
            logs: O[Ke] ?? [],
            showLogs: f,
            value: qe
          }, Ke);
        })
      }), VFe("div", {
        className: "glass-kh2ocl glass-1aeic0j glass-13fuv20 glass-178xt8z glass-78zum5 glass-1a02dak glass-ehausa glass-13a6bvl glass-1t8xvyj glass-usxwy5",
        children: [eD(Zh, {
          content: w ? "Copied" : "Copy results",
          children: eD(SUt, {
            "aria-label": w ? "Copied" : "Copy results",
            icon: "copy",
            onPressedChange: Ne => {
              Ne && X();
            },
            pressed: w,
            pressedIcon: "check",
            size: "sm"
          })
        }), eD(Sr, {
          onClick: () => v(xOk),
          size: "sm",
          variant: "ghost",
          children: f ? "Hide Logs" : "Show Logs"
        })]
      })]
    })
  }) : null, t[43] = w, t[44] = X, t[45] = O, t[46] = M, t[47] = f, t[48] = B, t[49] = ye) : ye = t[49];
  let ke;
  t[50] !== Ce || t[51] !== ye ? (ke = VFe(to.Root, {
    accessibleLabel: "Network diagnostics",
    children: [Ce, ye]
  }), t[50] = Ce, t[51] = ye, t[52] = ke) : ke = t[52];
  let Re;
  return t[53] !== pe || t[54] !== ke || t[55] !== te ? (Re = VFe(Vv, {
    title: "Network",
    children: [te, pe, ke]
  }), t[53] = pe, t[54] = ke, t[55] = te, t[56] = Re) : Re = t[56], Re;
}
function xOk(e) {
  return !e;
}
function AOk(e) {
  return VFe("div", {
    className: "glass-6s0dn4 glass-17fyfba glass-1q0q8m5 glass-so031l glass-1t1lzn6 glass-78zum5 glass-1oot3zn glass-uve7l6 glass-14ndyrl glass-1rgtt3y glass-1e7ydrk",
    children: [eD("span", {
      className: "glass-1wd3ewq glass-2lah0s glass-mpsg8l glass-1wm8ruf glass-1yl5bsf glass-spwq11 glass-d98ffb",
      children: e.domain
    }), eD("span", {
      className: "glass-4b2ntj glass-1wm8ruf glass-spwq11",
      children: e.purpose
    })]
  }, e.domain);
}
function ROk(e) {
  return !e;
}
function MOk(e) {
  console.error("NetworkDiagnostics: run failed", e);
}
function DOk(e) {
  return e.domain;
}
import { jsx as n6m, jsxs as POk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LOk(e) {
  const t = J2k(2),
    {
      settingsWorkspace: n
    } = e;
  let i;
  return t[0] !== n ? (i = POk(Cce, {
    title: P1r.browser,
    children: [n6m(oOk, {
      settingsWorkspace: n
    }), n6m(IOk, {
      settingsWorkspace: n
    })]
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
I(), mi(), J$(), xo(), hm(), P2e(), Na();
import { c as OLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as NOk, useState as OOk, useSyncExternalStore as FOk } from "./react-runtime/react/esm-index-production.js";
I();
var BOk = "solid-devtools-enabled";
sz(), I(), Fo(), T7e(), Ya(), tf(), I(), YE();
var i6m = "enable-react-devtools";
function UOk(e) {
  return e.cliOptOut === !0 ? !1 : e.cliOptIn === !0 ? !0 : e.smokeTestDriver === !0 ? !1 : e.argvOptIn !== void 0 ? e.argvOptIn : e.internalBuild && !e.isDevBuild;
}
function $Ok(e) {
  if (e === void 0) return;
  const t = jk(e);
  if (typeof t != "object" || t === null || Array.isArray(t)) return;
  const n = t[i6m];
  return typeof n == "boolean" ? n : void 0;
}
Wi(), Mn(), nt(), Xn(), Xa(), Ul();
var r6m = Zu("reactDevToolsService"),
  FLa = class {
    constructor(e, t, n, i, r) {
      this._environmentService = e, this._fileService = t, this._hostService = n, this._logService = i, this._productService = r, this._enabledOnLaunch = Qo(this, void 0), this.enabledOnLaunch = this._enabledOnLaunch, this._readArgvJson().then(s => {
        this._enabledOnLaunch.set(UOk({
          isDevBuild: !this._environmentService.isBuilt,
          internalBuild: this._productService.internalBuild === !0,
          cliOptIn: void 0,
          argvOptIn: $Ok(s)
        }), void 0);
      }, s => {
        this._logService.error("[React DevTools] could not read argv.json", s);
      });
    }
    async setEnabledAndRestart(e) {
      const t = (await this._readArgvJson()) ?? "{}",
        n = Yq(t, [i6m], e, {
          insertSpaces: !1,
          tabSize: 4,
          eol: `
`
        });
      await this._fileService.writeFile(this._environmentService.argvResource, Ai.fromString(fBn(t, n))), this._enabledOnLaunch.set(e, void 0), await this._hostService.restart();
    }
    async _readArgvJson() {
      try {
        return (await this._fileService.readFile(this._environmentService.argvResource)).value.toString();
      } catch (e) {
        if (e instanceof qT && e.fileOperationResult === 1) return;
        throw e;
      }
    }
  };
FLa = re([C(0, rv), C(1, Mi), C(2, ec), C(3, Gn), C(4, Ko)], FLa), un(r6m, FLa, 1, 1), I(), we(), sd();
import { c as HOk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as WOk } from "./react-runtime/react/esm-index-production.js";
Ec(), Vn();
var GOk = [-1, 0, 1];
function Ece(e, t) {
  const n = qi(_n);
  return jOk(n, e, t);
}
function jOk(e, t, n) {
  const i = HOk(15);
  let r;
  i[0] !== t ? (r = cNn(t), i[0] = t, i[1] = r) : r = i[1];
  const s = r;
  let o;
  i[2] !== s || i[3] !== e ? (o = p => {
    const g = new We();
    for (const f of GOk) g.add(e.onDidChangeValue(f, s, g)(p));
    return () => g.dispose();
  }, i[2] = s, i[3] = e, i[4] = o) : o = i[4];
  let a;
  i[5] !== n || i[6] !== t || i[7] !== e ? (a = () => ph(e, t, n), i[5] = n, i[6] = t, i[7] = e, i[8] = a) : a = i[8];
  const c = Hen(o, a);
  let l;
  i[9] !== t || i[10] !== e ? (l = () => p => {
    Lv(e, t, p);
  }, i[9] = t, i[10] = e, i[11] = l) : l = i[11];
  const [u] = WOk(l);
  let h;
  return i[12] !== u || i[13] !== c ? (h = [c, u], i[12] = u, i[13] = c, i[14] = h) : h = i[14], h;
}
I(), J$(), Su(), hm();
var VOk = "cursor.rpcFileLogger.enabled",
  qOk = "cursor.rpcFileLogger.folder";
function zOk() {
  return Dc.developmentTooling || Dc.enableEmbeddingsModelToggle || Dc.enableCPPControlTokenToggle;
}
function KOk(e) {
  switch (e) {
    case yhe.QUIET:
      return "quiet";
    case yhe.LOUD:
      return "loud";
    case yhe.OP:
      return "op";
    case yhe.UNSPECIFIED:
      return "unspecified";
  }
}
function YOk(e) {
  switch (e) {
    case "quiet":
      return yhe.QUIET;
    case "loud":
      return yhe.LOUD;
    case "op":
      return yhe.OP;
    case "unspecified":
    default:
      return yhe.UNSPECIFIED;
  }
}
var XOk = [{
  value: "unspecified",
  label: "unspecified"
}, {
  value: "quiet",
  label: "quiet"
}, {
  value: "loud",
  label: "loud"
}, {
  value: "op",
  label: "op"
}];
function BLa(e) {
  switch (e) {
    case eL.VOYAGE_CODE_2:
      return "VoyageCode2";
    case eL.TEXT_EMBEDDINGS_LARGE_3:
      return "TextEmbeddingsLarge3";
    case eL.QWEN_1_5B_CUSTOM:
      return "Qwen1_5B_Custom";
    case eL.QWEN_1_5B_0618_CUSTOM:
      return "Qwen1_5B_0618_Custom";
    case eL.QWEN_1_5B_0618_FP8_MM_CUSTOM:
      return "Qwen1_5B_0618_FP8_MM_Custom";
    case eL.MOCK_CHUNKER_ERROR:
      return "MockChunkerError";
    case eL.UNSPECIFIED:
      return "unspecified";
    default:
      return e;
  }
}
function s6m(e) {
  switch (e) {
    case "VoyageCode2":
      return eL.VOYAGE_CODE_2;
    case "TextEmbeddingsLarge3":
      return eL.TEXT_EMBEDDINGS_LARGE_3;
    case "Qwen1_5B_Custom":
      return eL.QWEN_1_5B_CUSTOM;
    case "Qwen1_5B_0618_Custom":
      return eL.QWEN_1_5B_0618_CUSTOM;
    case "Qwen1_5B_0618_FP8_MM_Custom":
      return eL.QWEN_1_5B_0618_FP8_MM_CUSTOM;
    case "MockChunkerError":
      return eL.MOCK_CHUNKER_ERROR;
    case "unspecified":
    default:
      return eL.UNSPECIFIED;
  }
}
var ZOk = [eL.UNSPECIFIED, eL.VOYAGE_CODE_2, eL.TEXT_EMBEDDINGS_LARGE_3, eL.QWEN_1_5B_CUSTOM, eL.QWEN_1_5B_0618_CUSTOM, eL.QWEN_1_5B_0618_FP8_MM_CUSTOM].map(e => ({
  value: BLa(e),
  label: BLa(e)
}));
I(), mi(), Ks(), Ec(), mne();
import { c as QOk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as tRr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JOk(e) {
  return e.getFeatureFlagOverrides().size + e.getExperimentOverrides().size + e.getDynamicConfigOverrides().size;
}
function eFk(e) {
  return e === 0 ? "No local overrides are set. Feature flag, experiment, and dynamic config values all come from Statsig." : `${e} local ${e === 1 ? "override" : "overrides"} set. Resetting drops every feature flag, experiment, and dynamic config override so the values you are actually gated into apply again.`;
}
function tFk() {
  const e = QOk(13),
    t = qi(zr);
  let n;
  e[0] !== t ? (n = () => JOk(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n,
    r = zx(t.onDidChangeGates, i);
  let s;
  e[2] !== t ? (s = () => {
    t.clearAllOverrides();
  }, e[2] = t, e[3] = s) : s = e[3];
  const o = s;
  let a;
  e[4] !== r ? (a = eFk(r), e[4] = r, e[5] = a) : a = e[5];
  let c;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (c = ["feature flag", "flag", "gate", "override", "experiment", "dynamic config", "statsig", "reset", "clear"], e[6] = c) : c = e[6];
  const l = r === 0;
  let u;
  e[7] !== o || e[8] !== l ? (u = tRr(Sr, {
    disabled: l,
    onClick: o,
    size: "sm",
    variant: "secondary",
    children: "Reset"
  }), e[7] = o, e[8] = l, e[9] = u) : u = e[9];
  let h;
  return e[10] !== a || e[11] !== u ? (h = tRr(Vv, {
    title: "Feature Flags",
    children: tRr(to.Root, {
      accessibleLabel: "Feature Flags",
      children: tRr(to.Entry, {
        description: a,
        label: "Reset All Feature Flag Overrides",
        searchAliases: c,
        children: u
      })
    })
  }), e[10] = a, e[11] = u, e[12] = h) : h = e[12], h;
}
I(), mi();
import { c as nFk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as iFk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rFk() {
  const e = nFk(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = iFk(E7t, {
    "aria-hidden": "true",
    size: "sm",
    variant: "warn",
    children: "INTERNAL"
  }), e[0] = t) : t = e[0], t;
}
I(), mi();
import { c as sFk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as oFk, useState as o6m } from "./react-runtime/react/esm-index-production.js";
import { jsx as a6m } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Zme(e) {
  const t = sFk(21),
    {
      ariaLabel: n,
      placeholder: i,
      size: r,
      type: s,
      persistedValue: o,
      onCommit: a
    } = e,
    c = r === void 0 ? "md" : r,
    l = s === void 0 ? "text" : s,
    [u, h] = o6m(o),
    [p, g] = o6m(!1),
    f = oFk(!1);
  let v;
  t[0] !== p || t[1] !== o ? (v = {
    persistedValue: o,
    isFocused: p,
    onReseed: h
  }, t[0] = p, t[1] = o, t[2] = v) : v = t[2], S9m(v);
  let b;
  t[3] !== a || t[4] !== o ? (b = H => {
    H !== o && a(H);
  }, t[3] = a, t[4] = o, t[5] = b) : b = t[5];
  const y = b;
  let w;
  t[6] !== y || t[7] !== o ? (w = H => {
    if (g(!1), !f.current) {
      h(o);
      return;
    }
    f.current = !1;
    const B = H.currentTarget.value;
    h(B), y(B);
  }, t[6] = y, t[7] = o, t[8] = w) : w = t[8];
  const E = w,
    x = aFk,
    A = l === "password" ? "off" : void 0;
  let M;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (M = {
    className: "glass-13a6bvl"
  }, t[9] = M) : M = t[9];
  let D, L;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (D = H => {
    f.current = !0, h(H.currentTarget.value);
  }, L = () => {
    g(!0);
  }, t[10] = D, t[11] = L) : (D = t[10], L = t[11]);
  const O = l === "password" ? !1 : void 0;
  let F;
  return t[12] !== n || t[13] !== u || t[14] !== E || t[15] !== i || t[16] !== c || t[17] !== O || t[18] !== A || t[19] !== l ? (F = a6m("div", {
    className: "glass-78zum5 glass-j1jc7a",
    children: a6m(tte, {
      "aria-label": n,
      autoComplete: A,
      className: M.className,
      onBlur: E,
      onChange: D,
      onFocus: L,
      onKeyDown: x,
      placeholder: i,
      size: c,
      spellCheck: O,
      type: l,
      value: u
    })
  }), t[12] = n, t[13] = u, t[14] = E, t[15] = i, t[16] = c, t[17] = O, t[18] = A, t[19] = l, t[20] = F) : F = t[20], F;
}
function aFk(e) {
  e.key !== "Enter" && e.key !== "Escape" || (e.preventDefault(), e.currentTarget.blur());
}
Ec(), wi();
import { jsx as tM, jsxs as DJn, Fragment as cFk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lFk() {
  const e = OLa(4),
    t = qi(Co),
    n = NOk(0);
  let i;
  e[0] !== t ? (i = o => {
    const a = t.onChangeEffectManuallyDisposed({
      deps: [() => t.applicationUserPersistentStorage.shouldShowViewZoneWhenPreviewBoxIsClipped6, () => t.applicationUserPersistentStorage.cmdKEscapeFocusesEditorOnDiff, () => t.applicationUserPersistentStorage.forceViewZonesEnabled, () => t.applicationUserPersistentStorage.cppControlToken],
      onChange: () => {
        n.current = n.current + 1, o();
      }
    });
    return () => a.dispose();
  }, e[0] = t, e[1] = i) : i = e[1];
  let r, s;
  return e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = () => n.current, s = () => n.current, e[2] = r, e[3] = s) : (r = e[2], s = e[3]), FOk(i, r, s);
}
function ULa(e, t) {
  const n = OLa(11);
  let i;
  n[0] !== t || n[1] !== e ? (i = () => typeof localStorage > "u" ? !1 : t(localStorage.getItem(e)), n[0] = t, n[1] = e, n[2] = i) : i = n[2];
  const r = i;
  let s;
  n[3] !== r ? (s = () => r(), n[3] = r, n[4] = s) : s = n[4];
  const [o, a] = OOk(s);
  let c;
  n[5] !== t || n[6] !== e ? (c = h => {
    typeof localStorage > "u" || (localStorage.setItem(e, h ? "true" : "false"), a(t(localStorage.getItem(e))));
  }, n[5] = t, n[6] = e, n[7] = c) : c = n[7];
  const l = c;
  let u;
  return n[8] !== l || n[9] !== o ? (u = [o, l], n[8] = l, n[9] = o, n[10] = u) : u = n[10], u;
}
function uFk() {
  const e = OLa(45),
    t = qi(Wn),
    n = qi(Co),
    i = qi(hH),
    r = qi(r6m),
    [s, o] = zH(rct, !1),
    [a, c] = zH(VOk, !1),
    [l, u] = zH(qOk, ""),
    [h, p] = Ece("disposableTrackingEnabled");
  let g;
  e[0] !== r.enabledOnLaunch ? (g = () => r.enabledOnLaunch, e[0] = r.enabledOnLaunch, e[1] = g) : g = e[1];
  const f = Lpe(g),
    v = Lpe(() => i.indexingData) ?? {
      preferredEmbeddingModel: s6m("unspecified")
    };
  lFk();
  const b = n.applicationUserPersistentStorage;
  let y;
  e[2] !== t ? (y = () => {
    t.executeCommand("workbench.action.reloadWindow"), setTimeout(() => {
      t.executeCommand("workbench.action.reloadWindow");
    }, 500);
  }, e[2] = t, e[3] = y) : y = e[3];
  const w = y,
    [E, x] = ULa(BOk, pFk),
    [A, M] = ULa(Nis, hFk),
    [D, L] = ULa(K8c, dFk);
  let O;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (O = zOk(), e[4] = O) : O = e[4];
  const F = O,
    H = b.cppControlToken ?? yhe.UNSPECIFIED;
  let B, G;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (B = DJn("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-ehausa",
    children: ["Developer", tM(rFk, {})]
  }), G = tM(tFk, {}), e[5] = B, e[6] = G) : (B = e[5], G = e[6]);
  let j;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (j = ["rpc", "trace", "tracing", "devtools", "network", "performance", "local trace mode"], e[7] = j) : j = e[7];
  let q;
  e[8] !== s || e[9] !== o ? (q = tM(to.Entry, {
    description: "Mirror VS Code RPCs into the DevTools Network tab and record local performance marks. Adds overhead, so leave it off unless you're debugging.",
    label: "Local Trace Mode",
    searchAliases: j,
    children: tM(hb, {
      checked: s,
      onCheckedChange: o
    })
  }), e[8] = s, e[9] = o, e[10] = q) : q = e[10];
  let z;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (z = ["rpc", "tracer", "recording", "perfetto", "extension rpc tracer", "extension host rpc recording", "continuous rpc file recording"], e[11] = z) : z = e[11];
  let Y;
  e[12] !== a || e[13] !== c ? (Y = tM(to.Entry, {
    description: "Log extension host RPC messages to JSON files viewable in Perfetto for performance analysis. Requires a restart to take effect.",
    label: "Continuous RPC File Recording",
    searchAliases: z,
    children: tM(hb, {
      checked: a,
      onCheckedChange: c
    })
  }), e[12] = a, e[13] = c, e[14] = Y) : Y = e[14];
  let Z;
  e[15] !== a || e[16] !== l || e[17] !== u ? (Z = a ? tM(to.Entry, {
    description: "Optional folder for RPC logs (defaults to logs/exthost).",
    label: "RPC Log Folder",
    searchAliases: ["rpc", "logs", "folder", "perfetto"],
    children: tM(Zme, {
      ariaLabel: "RPC Log Folder",
      onCommit: u,
      persistedValue: l,
      placeholder: "Optional folder for RPC logs (defaults to logs/exthost)"
    })
  }) : null, e[15] = a, e[16] = l, e[17] = u, e[18] = Z) : Z = e[18];
  let X;
  e[19] !== q || e[20] !== Y || e[21] !== Z ? (X = tM(Vv, {
    title: "Tracing",
    children: DJn(to.Root, {
      accessibleLabel: "Tracing",
      children: [q, Y, Z]
    })
  }), e[19] = q, e[20] = Y, e[21] = Z, e[22] = X) : X = e[22];
  let K;
  e[23] !== H || e[24] !== h || e[25] !== v || e[26] !== A || e[27] !== f || e[28] !== r || e[29] !== D || e[30] !== n || e[31] !== w || e[32] !== i.indexingData || e[33] !== p || e[34] !== M || e[35] !== L || e[36] !== x || e[37] !== E || e[38] !== b.cmdKEscapeFocusesEditorOnDiff || e[39] !== b.forceViewZonesEnabled || e[40] !== b.shouldShowViewZoneWhenPreviewBoxIsClipped6 ? (K = F ? tM(Vv, {
    title: "Development",
    children: DJn(to.Root, {
      accessibleLabel: "Development",
      children: [Dc.developmentTooling ? DJn(cFk, {
        children: [tM(to.Entry, {
          description: "Show a view zone when the preview box is clipped",
          label: "Show View Zone When Preview Box Is Clipped",
          searchAliases: ["view zone", "preview", "clipped"],
          children: tM(hb, {
            checked: b.shouldShowViewZoneWhenPreviewBoxIsClipped6 ?? !1,
            onCheckedChange: te => {
              n.setApplicationUserPersistentStorage("shouldShowViewZoneWhenPreviewBoxIsClipped6", te);
            }
          })
        }), tM(to.Entry, {
          description: "Make escape focus editor instead of closing the prompt bar",
          label: "Cmd+K: Escape Focuses the Editor When You Have a Diff",
          searchAliases: ["cmd+k", "escape", "diff", "editor"],
          children: tM(hb, {
            checked: b.cmdKEscapeFocusesEditorOnDiff ?? !1,
            onCheckedChange: te => {
              n.setApplicationUserPersistentStorage("cmdKEscapeFocusesEditorOnDiff", te);
            }
          })
        }), tM(to.Entry, {
          description: "Report disposables that are garbage-collected without being disposed. On by default in development builds; it captures a creation stack per disposable, so turn it off when profiling.",
          label: "Disposable Tracking",
          searchAliases: ["disposable", "tracking"],
          children: tM(hb, {
            checked: h,
            onCheckedChange: te => {
              p(te);
            }
          })
        }), tM(to.Entry, {
          description: "Enable Solid Dev Tools",
          label: "Solid Dev Tools",
          searchAliases: ["solid", "dev tools"],
          children: tM(hb, {
            checked: E,
            onCheckedChange: te => {
              x(te), w();
            }
          })
        }), tM(to.Entry, {
          description: "Load React Developer Tools so Chrome DevTools shows the Components and Profiler tabs. It slows every React commit, so it's off by default. Restarts Cursor.",
          label: "React DevTools",
          searchAliases: ["react", "devtools", "dev tools", "components", "profiler"],
          children: tM(hb, {
            checked: f ?? !1,
            disabled: f === void 0,
            onCheckedChange: te => {
              r.setEnabledAndRestart(te);
            }
          })
        }), tM(to.Entry, {
          description: "Show React's component render tracks in the Chrome DevTools Performance panel. They cost time on every commit even when nothing is recording, so turn them on only to profile. Reloads the window.",
          label: "React Performance Tracks",
          searchAliases: ["react", "performance", "tracks", "profiling", "timeline"],
          children: tM(hb, {
            checked: D,
            onCheckedChange: te => {
              L(te), w();
            }
          })
        }), tM(to.Entry, {
          description: "Enable leak detection console output",
          label: "Leak Detection",
          searchAliases: ["leak", "detection"],
          children: tM(hb, {
            checked: A,
            onCheckedChange: te => {
              M(te), w();
            }
          })
        }), tM(to.Entry, {
          description: "Force the display of view zones in the editor",
          label: "Force View Zones",
          searchAliases: ["view zones", "force"],
          children: tM(hb, {
            checked: b.forceViewZonesEnabled ?? !1,
            onCheckedChange: te => {
              n.setApplicationUserPersistentStorage("forceViewZonesEnabled", te);
            }
          })
        })]
      }) : null, Dc.enableEmbeddingsModelToggle ? tM(to.Entry, {
        description: "Select your preferred embedding model. Delete your index and reload to use it.",
        label: "Embedding Model",
        searchAliases: ["embedding", "model", "index"],
        children: tM(_1, {
          "aria-label": "Embedding Model",
          onValueChange: te => {
            if (te === null) return;
            const ee = s6m(te);
            v.preferredEmbeddingModel !== ee && i.indexingData.set({
              preferredEmbeddingModel: ee
            }, void 0);
          },
          options: ZOk,
          placement: "bottom-end",
          value: BLa(v.preferredEmbeddingModel)
        })
      }) : null, Dc.enableCPPControlTokenToggle ? tM(to.Entry, {
        description: "Control tokens control how likely the model is to produce no-ops. Will be replaced with auto-selection",
        label: "Cpp Control Token",
        searchAliases: ["cpp", "control token"],
        children: tM(_1, {
          "aria-label": "Cpp Control Token",
          onValueChange: te => {
            te !== null && n.setApplicationUserPersistentStorage("cppControlToken", YOk(te));
          },
          options: XOk,
          placement: "bottom-end",
          value: KOk(H)
        })
      }) : null]
    })
  }) : null, e[23] = H, e[24] = h, e[25] = v, e[26] = A, e[27] = f, e[28] = r, e[29] = D, e[30] = n, e[31] = w, e[32] = i.indexingData, e[33] = p, e[34] = M, e[35] = L, e[36] = x, e[37] = E, e[38] = b.cmdKEscapeFocusesEditorOnDiff, e[39] = b.forceViewZonesEnabled, e[40] = b.shouldShowViewZoneWhenPreviewBoxIsClipped6, e[41] = K) : K = e[41];
  let Q;
  return e[42] !== X || e[43] !== K ? (Q = DJn(Cce, {
    title: B,
    children: [G, X, K]
  }), e[42] = X, e[43] = K, e[44] = Q) : Q = e[44], Q;
}
function dFk(e) {
  return e === "true";
}
function hFk(e) {
  return e !== "false";
}
function pFk(e) {
  return e === "true";
}
I(), mi(), zo(), xo(), qn(), ka();
import { c as Xsn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as mFk, useState as c6m, useSyncExternalStore as l6m } from "./react-runtime/react/esm-index-production.js";
I(), Fo();
var $La = "cursor/userWindowRestorationPreference",
  HLa = "cursor/userOpenAgentsWindowOnStartupPreference";
function gFk(e) {
  return e === "default" || e === "agentWindow" || e === "lastUsedWindows";
}
function fFk(e) {
  switch (e) {
    case "agentWindow":
    case "true":
      return "agentWindow";
    case "lastUsedWindows":
    case "false":
      return "lastUsedWindows";
    case "default":
    default:
      return "default";
  }
}
function vFk(e) {
  const t = e.get($La, -1);
  if (gFk(t)) return t;
  const n = e.get(HLa, -1),
    i = fFk(n);
  return u6m(e, i), i;
}
function u6m(e, t) {
  e.store($La, t, -1, 0), t === "default" ? e.remove(HLa, -1) : e.store(HLa, t === "agentWindow" ? "true" : "false", -1, 0);
}
sqt(), Na(), sd(), qp(), I(), nt();
var FLC = vn("trayMainService"),
  nRr = Zu("trayService");
V2(), j$e(), ea(), sE(), I1(), wo(), I();
var _Fk = "Dev login failed. Try dev start backend.",
  WLa = [{
    glassCommandId: "devAutoLoginFree",
    workbenchCommandId: "workbench.action.devAutoLoginFree",
    commandTitle: "Dev Auto Login (Free)",
    mode: "dev-free",
    settingsLabel: "Dev Login (Free)",
    settingsDescription: "Login with Free for local development",
    settingsButtonTitle: "Free Login",
    keywords: ["dev", "auto", "login", "free"]
  }, {
    glassCommandId: "devAutoLoginProTrial",
    workbenchCommandId: "workbench.action.devAutoLoginProTrial",
    commandTitle: "Dev Auto Login (Pro Trial)",
    mode: "dev-trial",
    settingsLabel: "Dev Login (Pro Trial)",
    settingsDescription: "Login with Pro Trial for local development",
    settingsButtonTitle: "Pro Trial Login",
    keywords: ["dev", "auto", "login", "pro", "trial"]
  }, {
    glassCommandId: "devAutoLoginPro",
    workbenchCommandId: "workbench.action.devAutoLoginPro",
    commandTitle: "Dev Auto Login (Pro)",
    mode: "dev-pro",
    settingsLabel: "Dev Login (Pro)",
    settingsDescription: "Login with Pro plan for local development",
    settingsButtonTitle: "Pro Login",
    keywords: ["dev", "auto", "login", "pro"]
  }, {
    glassCommandId: "devAutoLoginProPlusTrial",
    workbenchCommandId: "workbench.action.devAutoLoginProPlusTrial",
    commandTitle: "Dev Auto Login (Pro Plus Trial)",
    mode: "dev-pro-plus-trial",
    settingsLabel: "Dev Login (Pro Plus Trial)",
    settingsDescription: "Login with Pro Plus Trial for local development",
    settingsButtonTitle: "Pro Plus Trial Login",
    keywords: ["dev", "auto", "login", "pro plus", "trial"]
  }, {
    glassCommandId: "devAutoLoginProPlus",
    workbenchCommandId: "workbench.action.devAutoLoginProPlus",
    commandTitle: "Dev Auto Login (Pro Plus)",
    mode: "dev-pro-plus",
    settingsLabel: "Dev Login (Pro Plus)",
    settingsDescription: "Login with Pro Plus for local development",
    settingsButtonTitle: "Pro Plus Login",
    keywords: ["dev", "auto", "login", "pro plus"]
  }, {
    glassCommandId: "devAutoLoginUltra",
    workbenchCommandId: "workbench.action.devAutoLoginUltra",
    commandTitle: "Dev Auto Login (Ultra)",
    mode: "dev-ultra",
    settingsLabel: "Dev Login (Ultra)",
    settingsDescription: "Login with Ultra plan for local development",
    settingsButtonTitle: "Ultra Login",
    keywords: ["dev", "auto", "login", "ultra"]
  }, {
    glassCommandId: "devAutoLoginEnterprise",
    workbenchCommandId: "workbench.action.devAutoLoginEnterprise",
    commandTitle: "Dev Auto Login (Enterprise)",
    mode: "dev-enterprise",
    settingsLabel: "Dev Login (Enterprise)",
    settingsDescription: "Login with Enterprise (team) for local development",
    settingsButtonTitle: "Enterprise Login",
    keywords: ["dev", "auto", "login", "enterprise"]
  }],
  BLC = [...WLa, {
    glassCommandId: "devAutoLoginFakeForTesting",
    workbenchCommandId: "workbench.action.devAutoLoginFakeForTesting",
    commandTitle: "Dev Auto Login (Fake Tokens for Testing)",
    keywords: ["dev", "auto", "login", "fake", "testing"]
  }];
vR(), I(), mi(), xo(), hi(), Qt(), QT(), py();
import { useCallback as d6m, useState as bFk } from "./react-runtime/react/esm-index-production.js";
I(), Q$e(), Ec(), Sn();
import { c as yFk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as SFk } from "./react-runtime/react/esm-index-production.js";