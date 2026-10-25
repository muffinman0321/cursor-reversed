function nFs(t) {
  const e = oo_(64);
  let n;
  e[0] !== t ? (n = le => {
    const ce = t.onDidChangeGlassThemePreference(() => le());
    return () => ce.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t.preferenceSettingsId ? (r = () => t.preferenceSettingsId, e[2] = t.preferenceSettingsId, e[3] = r) : r = e[3];
  const s = hK(i, r);
  let o;
  e[4] !== t ? (o = le => {
    const ce = t.onDidChangeActiveTheme(() => le());
    return () => ce.dispose();
  }, e[4] = t, e[5] = o) : o = e[5];
  const a = o;
  let l;
  e[6] !== t.activeThemeSettingsId ? (l = () => t.activeThemeSettingsId, e[6] = t.activeThemeSettingsId, e[7] = l) : l = e[7];
  const c = hK(a, l);
  let u;
  e[8] !== t.bucketThemeSettingsIds ? (u = () => t.bucketThemeSettingsIds, e[8] = t.bucketThemeSettingsIds, e[9] = u) : u = e[9];
  const d = hK(i, u);
  let h;
  e[10] !== t.detectColorScheme ? (h = () => t.detectColorScheme, e[10] = t.detectColorScheme, e[11] = h) : h = e[11];
  const p = hK(i, h);
  let f;
  e[12] !== t.detectColorSchemeManaged ? (f = () => t.detectColorSchemeManaged, e[12] = t.detectColorSchemeManaged, e[13] = f) : f = e[13];
  const g = hK(i, f);
  let _;
  e[14] !== t.detectHighContrast ? (_ = () => t.detectHighContrast, e[14] = t.detectHighContrast, e[15] = _) : _ = e[15];
  const b = hK(i, _);
  let y;
  e[16] !== t.detectHighContrastManaged ? (y = () => t.detectHighContrastManaged, e[16] = t.detectHighContrastManaged, e[17] = y) : y = e[17];
  const S = hK(i, y);
  let k;
  e[18] !== a || e[19] !== i ? (k = le => {
    const ce = i(le),
      ae = a(le);
    return () => {
      ce(), ae();
    };
  }, e[18] = a, e[19] = i, e[20] = k) : k = e[20];
  const w = k;
  let T;
  e[21] !== t.activeHighContrastSlot ? (T = () => t.activeHighContrastSlot, e[21] = t.activeHighContrastSlot, e[22] = T) : T = e[22];
  const I = hK(w, T);
  let A;
  e[23] !== t.highContrastThemeSettingsId ? (A = () => t.highContrastThemeSettingsId, e[23] = t.highContrastThemeSettingsId, e[24] = A) : A = e[24];
  const P = hK(w, A);
  let M;
  e[25] !== t.explicitSlotThemeSettingsId ? (M = () => t.explicitSlotThemeSettingsId, e[25] = t.explicitSlotThemeSettingsId, e[26] = M) : M = e[26];
  const N = hK(w, M);
  let O;
  e[27] !== t.syncWithIde ? (O = () => t.syncWithIde, e[27] = t.syncWithIde, e[28] = O) : O = e[28];
  const U = hK(i, O);
  let j;
  e[29] !== t.reduceTransparency ? (j = () => t.reduceTransparency, e[29] = t.reduceTransparency, e[30] = j) : j = e[30];
  const $ = hK(i, j);
  let H;
  e[31] !== t.reduceTransparencyManagedByOs ? (H = () => t.reduceTransparencyManagedByOs, e[31] = t.reduceTransparencyManagedByOs, e[32] = H) : H = e[32];
  const W = hK(i, H);
  let z;
  e[33] !== t.customTint.hue ? (z = () => t.customTint.hue, e[33] = t.customTint.hue, e[34] = z) : z = e[34];
  const K = hK(i, z);
  let G;
  e[35] !== t.customTint.intensity ? (G = () => t.customTint.intensity, e[35] = t.customTint.intensity, e[36] = G) : G = e[36];
  const Y = hK(i, G);
  let Q;
  e[37] !== t ? (Q = le => {
    const ce = t.onDidChangeCustomThemes(() => le());
    return () => ce.dispose();
  }, e[37] = t, e[38] = Q) : Q = e[38];
  const X = Q;
  let ee;
  e[39] !== t ? (ee = () => t.listAllThemes(), e[39] = t, e[40] = ee) : ee = e[40];
  const te = hK(X, ee);
  let ie;
  e[41] !== p || e[42] !== s ? (ie = MTC({
    detectColorScheme: p,
    preferenceSettingsId: s
  }), e[41] = p, e[42] = s, e[43] = ie) : ie = e[43];
  const re = ie;
  let se;
  e[44] !== K || e[45] !== Y ? (se = {
    hue: K,
    intensity: Y
  }, e[44] = K, e[45] = Y, e[46] = se) : se = e[46];
  let oe;
  return e[47] !== I || e[48] !== c || e[49] !== te || e[50] !== d || e[51] !== p || e[52] !== g || e[53] !== b || e[54] !== S || e[55] !== N || e[56] !== s || e[57] !== P || e[58] !== $ || e[59] !== W || e[60] !== U || e[61] !== se || e[62] !== re ? (oe = {
    themeSelectionId: re,
    explicitThemeSettingsId: s,
    activeThemeSettingsId: c,
    explicitSlotThemeSettingsId: N,
    bucketThemeSettingsIds: d,
    highContrastThemeSettingsId: P,
    detectColorScheme: p,
    detectColorSchemeManaged: g,
    detectHighContrast: b,
    detectHighContrastManaged: S,
    activeHighContrastSlot: I,
    syncWithIde: U,
    reduceTransparency: $,
    reduceTransparencyManagedByOs: W,
    customTint: se,
    allThemes: te
  }, e[47] = I, e[48] = c, e[49] = te, e[50] = d, e[51] = p, e[52] = g, e[53] = b, e[54] = S, e[55] = N, e[56] = s, e[57] = P, e[58] = $, e[59] = W, e[60] = U, e[61] = se, e[62] = re, e[63] = oe) : oe = e[63], oe;
}
function sxC(t) {
  const e = oo_(15);
  let n;
  e[0] !== t ? (n = p => {
    const f = t.onDidChange(() => p());
    return () => f.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => t.getFontSize({
    type: "normal"
  }), e[2] = t, e[3] = r) : r = e[3];
  const s = hK(i, r);
  let o;
  e[4] !== t ? (o = () => t.getFontSize({
    type: "code"
  }), e[4] = t, e[5] = o) : o = e[5];
  const a = hK(i, o);
  let l;
  e[6] !== t ? (l = () => t.getFontFamily({
    type: "normal"
  }), e[6] = t, e[7] = l) : l = e[7];
  const c = hK(i, l);
  let u;
  e[8] !== t ? (u = () => t.getFontFamily({
    type: "code"
  }), e[8] = t, e[9] = u) : u = e[9];
  const d = hK(i, u);
  let h;
  return e[10] !== d || e[11] !== a || e[12] !== c || e[13] !== s ? (h = {
    uiFontSizePx: s,
    codeFontSizePx: a,
    uiFontFamily: c,
    codeFontFamily: d
  }, e[10] = d, e[11] = a, e[12] = c, e[13] = s, e[14] = h) : h = e[14], h;
}
var Ygc = L({
  "use-appearance-config.react.js"() {
    "use strict";

    E(), kEe();
  }
});
function APt(t, e, n) {
  const i = Qe(bL);
  return mDs(i, t, e, n);
}
function Xgc(t, e, n, i) {
  const r = ji(t, bL);
  return mDs(r, e, n, i);
}
var G8i = L({
  "use-config-value-read-write.react.js"() {
    "use strict";

    E(), $De(), KO(), Yn(), $De();
  }
});
function oxC() {
  return APt(ao_, "auto");
}
var ao_,
  axC = L({
    "use-reduce-motion-setting.react.js"() {
      "use strict";

      E(), G8i(), ao_ = "workbench.reduceMotion";
    }
  }),
  q8i,
  RPt,
  PPt,
  lo_,
  co_,
  uo_,
  do_,
  ho_,
  po_,
  Qgc,
  Zgc,
  Jgc,
  iFs,
  evc,
  rFs,
  c4n = L({
    "glass-display-constants.js"() {
      "use strict";

      E(), q8i = "glass.display.settings", RPt = 13, PPt = 12, lo_ = 12, co_ = 11, uo_ = 20, do_ = 8, ho_ = 100, po_ = 1.2, Qgc = .5, Zgc = 3, Jgc = .1, iFs = 7, evc = 38, rFs = 500;
    }
  }),
  mo_,
  tvc,
  Ydt,
  Dtn,
  nvc,
  ivc = L({
    "glass-display-service.types.js"() {
      "use strict";

      E(), Ng(), c4n(), mo_ = Ge.number().int().min(iFs).max(evc), tvc = Ge.union([Ge.literal(10), Ge.literal(11), Ge.literal(12), Ge.literal(13), Ge.literal(14), Ge.literal(15), Ge.literal(16), Ge.literal(17), Ge.literal(18), Ge.literal(19), Ge.literal(20), Ge.literal(21), Ge.literal(22)]), Ydt = Object.freeze(Array.from({
        length: evc - iFs + 1
      }, (t, e) => iFs + e)), Dtn = Object.freeze(tvc.options.map(t => t.value)), nvc = Ge.object({
        uiFontSizePx: mo_.optional(),
        codeFontSizePx: tvc.optional(),
        codeZoomOffsetPx: Ge.number().int().optional(),
        uiFontFamily: Ge.string().max(rFs).optional(),
        codeFontFamily: Ge.string().max(rFs).optional()
      });
    }
  });
function u4n(t, e) {
  if (e.length === 0) throw new Error("normalizeDisplayFontSizePx: empty options");
  if (!Number.isFinite(t)) throw new Error("normalizeDisplayFontSizePx: value must be finite");
  const n = Math.round(t);
  let i = e[0],
    r = Math.abs(n - i);
  for (let s = 1; s < e.length; s++) {
    const o = e[s],
      a = Math.abs(n - o);
    if (a < r) {
      i = o, r = a;
      continue;
    }
    a === r && o < i && (i = o);
  }
  return i;
}
function rvc(t) {
  const e = u4n(t, Ydt);
  return ho_ + (e - RPt) * do_;
}
function lxC(t) {
  const e = R1(t, Qgc, Zgc);
  return Math.round(e * 100) / 100;
}
function cxC(t, e) {
  if (e === -1 && t <= Qgc || e === 1 && t >= Zgc) return t;
  const n = e === 1 ? Jgc : -Jgc;
  return lxC(t + n);
}
function fo_(t) {
  let e = Ydt[0],
    n = Number.POSITIVE_INFINITY;
  for (const i of Ydt) {
    const r = Math.abs(rvc(i) / 100 - t);
    if (r < n) {
      e = i, n = r;
      continue;
    }
    r === n && i < e && (e = i);
  }
  return e;
}
function svc(t, e, n) {
  const i = u4n(t, n),
    r = n.indexOf(i),
    s = R1(r + e, 0, n.length - 1);
  return n[s];
}
function go_(t, e) {
  return e - PPt - (t - RPt);
}
function uxC(t) {
  return u4n(PPt + (t.uiFontSizePx - RPt) + t.codeZoomOffsetPx, Dtn);
}
function sFs({
  uiFontSizePx: t,
  codeFontSizePx: e
}) {
  const n = rvc(t) / 100,
    r = u4n(e, Dtn) / n,
    s = r / lo_;
  return {
    fontSizePx: r,
    gutterFontSizePx: co_ * s,
    lineHeightPx: uo_ * s
  };
}
function dxC(t) {
  let e = RPt,
    n = PPt,
    i;
  if (t !== void 0) try {
    const r = nvc.safeParse(JSON.parse(t));
    r.success && (e = r.data.uiFontSizePx ?? e, n = r.data.codeFontSizePx ?? n, i = oFs(r.data.codeFontFamily));
  } catch {}
  return {
    fontSizePx: sFs({
      uiFontSizePx: e,
      codeFontSizePx: n
    }).fontSizePx,
    fontFamily: i
  };
}
function oFs(t) {
  if (t === void 0) return;
  const e = t.trim();
  if (e.length && !(e.length > rFs) && !/[;}]|url\s*\(/i.test(e)) return e;
}
var aFs = L({
    "glass-display-utils.js"() {
      "use strict";

      E(), aF(), c4n(), ivc();
    }
  }),
  WYe,
  lFs,
  Ntn = L({
    "glass-display-service.js"() {
      "use strict";

      E(), R_(), Ns(), qt(), Ve(), Un(), kt(), Cu(), fu(), c4n(), ivc(), aFs(), r5v(), WYe = gl("glassDisplayService"), lFs = class extends at {
        constructor(t, e, n) {
          super(), this._storageService = t, this._logService = e, this._zoomApplier = n, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._registeredWindows = new Map();
          const i = this._readStoredDisplaySettings(),
            r = i?.uiFontSizePx,
            s = i?.codeFontSizePx;
          this._uiFontSizePx = r ?? this._getClosestUIFontSizePx(), this._codeFontSizePx = s ?? PPt, this._uiFontFamily = i?.uiFontFamily, this._codeFontFamily = i?.codeFontFamily, this._codeZoomOffsetPx = i?.codeZoomOffsetPx ?? go_(this._uiFontSizePx, this._codeFontSizePx), i !== void 0 && (r !== this._uiFontSizePx || s !== this._codeFontSizePx) && this._persistDisplaySettings(), this._register(this.registerWindow(Ut));
        }
        dispose() {
          super.dispose();
        }
        getFontSize(t) {
          switch (t.type) {
            case "normal":
              return this._uiFontSizePx;
            case "code":
              return this._codeFontSizePx;
            default:
              return t.type;
          }
        }
        getZoomFactor() {
          const t = rvc(this._uiFontSizePx) / 100;
          return t > 0 ? t : 1;
        }
        setFontSize(t) {
          if (Number.isFinite(t.fontSizePx)) switch (t.type) {
            case "normal":
              {
                const e = u4n(t.fontSizePx, Ydt);
                if (e === this._uiFontSizePx) return;
                this._updateFontSizes({
                  nextUIFontSizePx: e,
                  nextCodeFontSizePx: this._codeFontSizePx,
                  shouldPersist: !0
                });
                return;
              }
            case "code":
              {
                const e = u4n(t.fontSizePx, Dtn);
                if (e === this._codeFontSizePx) return;
                this._updateFontSizes({
                  nextUIFontSizePx: this._uiFontSizePx,
                  nextCodeFontSizePx: e,
                  shouldPersist: !0
                });
                return;
              }
            default:
              {
                const e = t;
              }
          }
        }
        getFontFamily(t) {
          switch (t.type) {
            case "normal":
              return this._uiFontFamily;
            case "code":
              return this._codeFontFamily;
            default:
              return t.type;
          }
        }
        setFontFamily(t) {
          const e = oFs(t.fontFamily);
          switch (t.type) {
            case "normal":
              {
                if (this._uiFontFamily === e) return;
                this._uiFontFamily = e;
                break;
              }
            case "code":
              {
                if (this._codeFontFamily === e) return;
                this._codeFontFamily = e;
                break;
              }
            default:
              {
                const n = t;
              }
          }
          this._persistDisplaySettings(), this._onDidChange.fire();
        }
        stepFontSize(t) {
          const e = this.getFontSize({
              type: t.type
            }),
            n = t.type === "normal" ? svc(e, t.direction, Ydt) : svc(e, t.direction, Dtn);
          this.setFontSize({
            type: t.type,
            fontSizePx: n
          });
        }
        resetFontSize(t) {
          this.setFontSize({
            type: t.type,
            fontSizePx: t.type === "normal" ? RPt : PPt
          });
        }
        stepZoomFontSizes(t) {
          const e = cxC(this.getZoomFactor(), t);
          if (e === this.getZoomFactor()) return;
          let n = fo_(e);
          n === this._uiFontSizePx && (n = svc(this._uiFontSizePx, t, Ydt));
          const i = uxC({
            uiFontSizePx: n,
            codeZoomOffsetPx: this._codeZoomOffsetPx
          });
          this._updateFontSizes({
            nextUIFontSizePx: n,
            nextCodeFontSizePx: i,
            shouldPersist: !0,
            retainCodeZoomOffset: !0
          });
        }
        resetZoomFontSizes() {
          this._updateFontSizes({
            nextUIFontSizePx: RPt,
            nextCodeFontSizePx: PPt,
            shouldPersist: !0
          });
        }
        registerWindow(t) {
          const e = this._registeredWindows.get(t) ?? 0;
          return this._registeredWindows.set(t, e + 1), this._applyUIFontSizePx(t), On(() => {
            const n = (this._registeredWindows.get(t) ?? 1) - 1;
            if (n <= 0) {
              this._registeredWindows.delete(t);
              return;
            }
            this._registeredWindows.set(t, n);
          });
        }
        _readStoredDisplaySettings() {
          const t = this._storageService.get(q8i, qo.APPLICATION);
          if (t !== void 0) try {
            const e = JSON.parse(t),
              n = nvc.safeParse(e);
            if (n.success) {
              const i = n.data;
              return {
                ...i,
                uiFontFamily: oFs(i.uiFontFamily),
                codeFontFamily: oFs(i.codeFontFamily)
              };
            }
            this._logService.warn("[GlassDisplayService] Stored display settings failed validation; using defaults.", n.error.message);
          } catch (e) {
            this._logService.warn("[GlassDisplayService] Stored display settings are invalid JSON; using defaults.", e);
          }
        }
        _persistDisplaySettings() {
          const t = {
            uiFontSizePx: this._uiFontSizePx,
            codeFontSizePx: this._codeFontSizePx,
            codeZoomOffsetPx: this._codeZoomOffsetPx
          };
          this._uiFontFamily !== void 0 && (t.uiFontFamily = this._uiFontFamily), this._codeFontFamily !== void 0 && (t.codeFontFamily = this._codeFontFamily), this._storageService.store(q8i, JSON.stringify(t), qo.APPLICATION, qg.MACHINE);
        }
        _updateFontSizes({
          nextUIFontSizePx: t,
          nextCodeFontSizePx: e,
          shouldPersist: n,
          retainCodeZoomOffset: i = !1
        }) {
          const r = t !== this._uiFontSizePx,
            s = e !== this._codeFontSizePx;
          if (!(!r && !s)) {
            if (this._uiFontSizePx = t, this._codeFontSizePx = e, i || (this._codeZoomOffsetPx = go_(this._uiFontSizePx, this._codeFontSizePx)), r) for (const o of this._registeredWindows.keys()) this._applyUIFontSizePx(o);
            n && this._persistDisplaySettings(), this._onDidChange.fire();
          }
        }
        _applyUIFontSizePx(t) {
          const e = this.getZoomFactor();
          this._zoomApplier.applyZoomLevel(Math.log(e) / Math.log(po_), t);
        }
        _getClosestUIFontSizePx() {
          return fo_(E8(Ut));
        }
      }, lFs = Ae([F(0, Vu), F(1, Lc), F(2, Psc)], lFs), Cn(WYe, lFs, 0, 1);
    }
  }),
  ovc,
  avc,
  lvc,
  cvc = L({
    "glass-appearance.shared.js"() {
      "use strict";

      E(), kEe(), ovc = {
        icon: "color-mode",
        label: "System"
      }, avc = {
        [Ry.Light]: {
          icon: "sun",
          label: "Cursor Light"
        },
        [Ry.LightColorblind]: {
          icon: "eye",
          label: "Cursor Light Colorblind"
        },
        [Ry.LightHighContrast]: {
          icon: "binoculars",
          label: "Cursor Light High Contrast"
        },
        [Ry.Dark]: {
          icon: "moon",
          label: "Cursor Dark"
        },
        [Ry.DarkColorblind]: {
          icon: "eye",
          label: "Cursor Dark Colorblind"
        },
        [Ry.HighContrast]: {
          icon: "binoculars",
          label: "Cursor Dark High Contrast"
        }
      }, lvc = {
        light: {
          icon: "sun",
          label: "Light"
        },
        dark: {
          icon: "moon",
          label: "Dark"
        },
        lightHighContrast: {
          icon: "binoculars",
          label: "Light \xB7 High contrast"
        },
        darkHighContrast: {
          icon: "binoculars",
          label: "Dark \xB7 High contrast"
        }
      };
    }
  });
import { c as GYe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as w5, jsxs as MPt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vo_(t) {
  const e = GYe(5),
    {
      option: n
    } = t;
  let i;
  e[0] !== n ? (i = w5(hxC, {
    option: n
  }), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== n.value || e[3] !== i ? (r = w5("div", {
    className: "glass-9f619 glass-h8yej3",
    "data-density-mode": n.value,
    children: i
  }), e[2] = n.value, e[3] = i, e[4] = r) : r = e[4], r;
}
function hxC(t) {
  const e = GYe(19),
    {
      option: n
    } = t;
  let i;
  e[0] !== n.value ? (i = vxC(n.value), e[0] = n.value, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== n.value ? (s = _xC(n.value), e[2] = n.value, e[3] = s) : s = e[3];
  const o = s;
  let a;
  e[4] !== n.value ? (a = bxC(n.value), e[4] = n.value, e[5] = a) : a = e[5];
  const c = a ?? r ?? "group";
  let u;
  e[6] !== c ? (u = w5("div", {
    className: "glass-euugli",
    "data-active": "true",
    "data-preview-section": "primary",
    children: w5(pxC, {
      presentation: c
    })
  }), e[6] = c, e[7] = u) : u = e[7];
  let d;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    0: {
      className: "glass-euugli glass-1mdx765"
    },
    1: {
      className: "glass-euugli glass-1s85apg"
    }
  }, e[8] = d) : d = e[8];
  const h = d[(o == null) << 0],
    p = o == null,
    f = o != null,
    g = o ?? "group";
  let _;
  e[9] !== g ? (_ = w5(gxC, {
    presentation: g
  }), e[9] = g, e[10] = _) : _ = e[10];
  let b;
  e[11] !== _ || e[12] !== h || e[13] !== p || e[14] !== f ? (b = w5("div", {
    ...h,
    "aria-hidden": p,
    "data-active": f,
    "data-preview-section": "shell",
    children: _
  }), e[11] = _, e[12] = h, e[13] = p, e[14] = f, e[15] = b) : b = e[15];
  let y;
  return e[16] !== b || e[17] !== u ? (y = MPt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-euugli",
    children: [u, b]
  }), e[16] = b, e[17] = u, e[18] = y) : y = e[18], y;
}
function pxC(t) {
  const e = GYe(3),
    {
      presentation: n
    } = t;
  if (n === "combined") {
    let r;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = w5(mxC, {}), e[0] = r) : r = e[0], r;
  }
  let i;
  return e[1] !== n ? (i = w5(fxC, {
    presentation: n
  }), e[1] = n, e[2] = i) : i = e[2], i;
}
function mxC() {
  const t = GYe(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = w5("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli",
    "data-presentation": "combined",
    children: w5("div", {
      className: "glass-euugli glass-b3r6kr glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1v8p93f glass-he5wa1 glass-16stqrj glass-1g4hjc glass-1043rbw",
      "data-slot": "primary",
      children: MPt("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli glass-11wthnw glass-1ja60sm",
        children: [w5("span", {
          className: "glass-euugli glass-b3r6kr glass-19aaqeu glass-lyipyv glass-uxw1ft",
          children: "Edited"
        }), w5("span", {
          className: "glass-euugli glass-4b2ntj glass-uxw1ft",
          children: "2 files, ran 2 commands"
        })]
      })
    })
  }), t[0] = e) : e = t[0], e;
}
function fxC(t) {
  const e = GYe(7),
    {
      presentation: n
    } = t;
  let i, r;
  e[0] !== n ? (i = w5(bo_, {
    compactLabel: "Edited math.ts",
    groupedLabel: "Edited",
    groupedMeta: "2 files",
    presentation: n,
    slot: "primary",
    stats: "+4 -1"
  }), r = w5(bo_, {
    compactLabel: "Edited README.md",
    presentation: n,
    slot: "secondary",
    stats: "+5 -1"
  }), e[0] = n, e[1] = i, e[2] = r) : (i = e[1], r = e[2]);
  let s;
  return e[3] !== n || e[4] !== i || e[5] !== r ? (s = MPt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli",
    "data-presentation": n,
    children: [i, r]
  }), e[3] = n, e[4] = i, e[5] = r, e[6] = s) : s = e[6], s;
}
function gxC(t) {
  const e = GYe(7),
    {
      presentation: n
    } = t;
  let i, r;
  e[0] !== n ? (i = w5(yo_, {
    compactLabel: "Ran focused tests",
    compactMeta: "npm test",
    groupedLabel: "Ran",
    groupedMeta: "2 commands",
    lineCount: 2,
    presentation: n,
    slot: "primary"
  }), r = w5(yo_, {
    compactLabel: "Ran type-check",
    compactMeta: "npm run",
    lineCount: 2,
    presentation: n,
    slot: "secondary"
  }), e[0] = n, e[1] = i, e[2] = r) : (i = e[1], r = e[2]);
  let s;
  return e[3] !== n || e[4] !== i || e[5] !== r ? (s = MPt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli",
    "data-presentation": n,
    children: [i, r]
  }), e[3] = n, e[4] = i, e[5] = r, e[6] = s) : s = e[6], s;
}
function vxC(t) {
  switch (t) {
    case "compact-all-grouped":
      return null;
    case "compact-grouped":
      return "group";
    case "compact-ungrouped":
      return "rows";
    case "compact-shells":
    case "detailed":
      return "cards";
    default:
      return t;
  }
}
function _xC(t) {
  switch (t) {
    case "compact-all-grouped":
      return null;
    case "compact-grouped":
      return "group";
    case "compact-ungrouped":
    case "compact-shells":
      return "rows";
    case "detailed":
      return "cards";
    default:
      return t;
  }
}
function bxC(t) {
  switch (t) {
    case "compact-all-grouped":
      return "combined";
    case "compact-grouped":
    case "compact-shells":
    case "compact-ungrouped":
    case "detailed":
      return null;
    default:
      return t;
  }
}
function _o_(t) {
  const e = GYe(9),
    {
      compactLabel: n,
      compactMeta: i,
      groupedLabel: r,
      groupedMeta: s,
      presentation: o
    } = t,
    a = o === "group",
    l = a ? r ?? n : n,
    c = a ? s ?? i : i;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli glass-11wthnw glass-1ja60sm"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli glass-11wthnw glass-1ja60sm glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-so031l glass-1q0q8m5 glass-17fyfba"
    }
  }, e[0] = u) : u = e[0];
  const d = u[(o === "cards") << 0];
  let h;
  e[1] !== l ? (h = w5("span", {
    className: "glass-euugli glass-b3r6kr glass-19aaqeu glass-lyipyv glass-uxw1ft",
    children: l
  }), e[1] = l, e[2] = h) : h = e[2];
  let p;
  e[3] !== c ? (p = w5("span", {
    className: "glass-euugli glass-4b2ntj glass-uxw1ft",
    children: c
  }), e[3] = c, e[4] = p) : p = e[4];
  let f;
  return e[5] !== d || e[6] !== h || e[7] !== p ? (f = MPt("div", {
    ...d,
    children: [h, p]
  }), e[5] = d, e[6] = h, e[7] = p, e[8] = f) : f = e[8], f;
}
function bo_(t) {
  const e = GYe(20),
    {
      compactLabel: n,
      groupedLabel: i,
      groupedMeta: r,
      presentation: s,
      slot: o,
      stats: a
    } = t;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "glass-euugli glass-b3r6kr glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1v8p93f glass-he5wa1 glass-16stqrj glass-1g4hjc glass-1043rbw"
    },
    2: {
      className: "glass-euugli glass-b3r6kr glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1v8p93f glass-he5wa1 glass-16stqrj glass-1g4hjc glass-1043rbw glass-1s85apg"
    },
    1: {
      className: "glass-euugli glass-b3r6kr glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1043rbw glass-2kampu glass-hnkhp4 glass-1jfuf7k glass-1l09f48"
    },
    3: {
      className: "glass-euugli glass-b3r6kr glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1043rbw glass-1s85apg glass-2kampu glass-hnkhp4 glass-1jfuf7k glass-1l09f48"
    }
  }, e[0] = l) : l = e[0];
  const c = l[(s === "group" && o === "secondary") << 1 | (s === "cards") << 0];
  let u;
  e[1] !== n || e[2] !== i || e[3] !== r || e[4] !== s || e[5] !== o || e[6] !== a ? (u = w5(_o_, {
    compactLabel: n,
    compactMeta: a,
    groupedLabel: i,
    groupedMeta: r,
    presentation: s,
    slot: o
  }), e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = u) : u = e[7];
  let d;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    0: {
      className: "glass-1s85apg"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-1ns6icm glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l"
    }
  }, e[8] = d) : d = e[8];
  const h = d[(s === "cards") << 0];
  let p, f, g, _;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (p = w5(z8i, {
    tone: "removed",
    width: "full"
  }), f = w5(z8i, {
    tone: "removed",
    width: "short"
  }), g = w5(z8i, {
    tone: "added",
    width: "full"
  }), _ = w5(z8i, {
    tone: "added",
    width: "short"
  }), e[9] = p, e[10] = f, e[11] = g, e[12] = _) : (p = e[9], f = e[10], g = e[11], _ = e[12]);
  let b;
  e[13] !== h ? (b = MPt("div", {
    ...h,
    children: [p, f, g, _]
  }), e[13] = h, e[14] = b) : b = e[14];
  let y;
  return e[15] !== o || e[16] !== b || e[17] !== c || e[18] !== u ? (y = MPt("div", {
    ...c,
    "data-slot": o,
    children: [u, b]
  }), e[15] = o, e[16] = b, e[17] = c, e[18] = u, e[19] = y) : y = e[19], y;
}
function yo_(t) {
  const e = GYe(19),
    {
      compactLabel: n,
      compactMeta: i,
      groupedLabel: r,
      groupedMeta: s,
      lineCount: o,
      presentation: a,
      slot: l
    } = t;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "glass-euugli glass-b3r6kr glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1v8p93f glass-he5wa1 glass-16stqrj glass-1g4hjc glass-1043rbw"
    },
    2: {
      className: "glass-euugli glass-b3r6kr glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1v8p93f glass-he5wa1 glass-16stqrj glass-1g4hjc glass-1043rbw glass-1s85apg"
    },
    1: {
      className: "glass-euugli glass-b3r6kr glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1043rbw glass-2kampu glass-hnkhp4 glass-1jfuf7k glass-1l09f48"
    },
    3: {
      className: "glass-euugli glass-b3r6kr glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1043rbw glass-1s85apg glass-2kampu glass-hnkhp4 glass-1jfuf7k glass-1l09f48"
    }
  }, e[0] = c) : c = e[0];
  const u = c[(a === "group" && l === "secondary") << 1 | (a === "cards") << 0];
  let d;
  e[1] !== n || e[2] !== i || e[3] !== r || e[4] !== s || e[5] !== a || e[6] !== l ? (d = w5(_o_, {
    compactLabel: n,
    compactMeta: i,
    groupedLabel: r,
    groupedMeta: s,
    presentation: a,
    slot: l
  }), e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = a, e[6] = l, e[7] = d) : d = e[7];
  let h;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    0: {
      className: "glass-1s85apg"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-1ns6icm glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l"
    }
  }, e[8] = h) : h = e[8];
  const p = h[(a === "cards") << 0];
  let f;
  e[9] !== o ? (f = Array.from({
    length: o
  }, yxC), e[9] = o, e[10] = f) : f = e[10];
  let g;
  e[11] !== p || e[12] !== f ? (g = w5("div", {
    ...p,
    children: f
  }), e[11] = p, e[12] = f, e[13] = g) : g = e[13];
  let _;
  return e[14] !== l || e[15] !== u || e[16] !== d || e[17] !== g ? (_ = MPt("div", {
    ...u,
    "data-slot": l,
    children: [d, g]
  }), e[14] = l, e[15] = u, e[16] = d, e[17] = g, e[18] = _) : _ = e[18], _;
}
function yxC(t, e) {
  return w5(z8i, {
    tone: "output",
    width: e % 2 === 0 ? "full" : "short"
  }, e);
}
function z8i(t) {
  const e = GYe(4),
    {
      tone: n,
      width: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "glass-1lliihq glass-1q8rfgd glass-xa9ouo glass-1bl94mz glass-vpkmg4 glass-g0jo4d"
    },
    4: {
      className: "glass-1lliihq glass-1q8rfgd glass-1bl94mz glass-vpkmg4 glass-1h27yg5 glass-g0jo4d"
    },
    2: {
      className: "glass-1lliihq glass-1q8rfgd glass-1bl94mz glass-vpkmg4 glass-eqke4s glass-g0jo4d"
    },
    6: {
      className: "glass-1lliihq glass-1q8rfgd glass-1bl94mz glass-vpkmg4 glass-eqke4s glass-g0jo4d"
    },
    1: {
      className: "glass-1lliihq glass-1q8rfgd glass-xa9ouo glass-1bl94mz glass-vpkmg4 glass-h8yej3"
    },
    5: {
      className: "glass-1lliihq glass-1q8rfgd glass-1bl94mz glass-vpkmg4 glass-1h27yg5 glass-h8yej3"
    },
    3: {
      className: "glass-1lliihq glass-1q8rfgd glass-1bl94mz glass-vpkmg4 glass-eqke4s glass-h8yej3"
    },
    7: {
      className: "glass-1lliihq glass-1q8rfgd glass-1bl94mz glass-vpkmg4 glass-eqke4s glass-h8yej3"
    }
  }, e[0] = r) : r = e[0];
  const s = r[(n === "added") << 2 | (n === "removed") << 1 | (i === "full") << 0];
  let o;
  return e[1] !== s || e[2] !== n ? (o = w5("span", {
    ...s,
    "data-tone": n
  }), e[1] = s, e[2] = n, e[3] = o) : o = e[3], o;
}
var cFs,
  uvc,
  So_ = L({
    "conversation-density-preview.react.js"() {
      "use strict";

      E(), cFs = {
        ariaLabel: "Detailed, edits with diffs and shells with output",
        label: "Detailed",
        value: "detailed"
      }, uvc = [cFs, {
        ariaLabel: "Edits with diffs and compact shells",
        label: "Diff Focus",
        value: "compact-shells"
      }, {
        ariaLabel: "Compact edits and compact shells, not grouped",
        label: "Balanced",
        value: "compact-ungrouped"
      }, {
        ariaLabel: "Compact grouped edits and shells",
        label: "Grouped",
        value: "compact-grouped"
      }, {
        ariaLabel: "Compact grouped tool calls",
        label: "Compact",
        value: "compact-all-grouped"
      }];
    }
  });
import { c as SxC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as kxC, useSyncExternalStore as wxC } from "./react-runtime/react/esm-index-production.js";
function d4n(t) {
  return ko_(t === void 0 ? !1 : t)[0];
}
function ko_(t) {
  const e = SxC(10),
    n = t === void 0 ? !1 : t,
    i = Qe(bL),
    r = kxC(null);
  let s;
  e[0] !== i ? (s = p => {
    r.current = null;
    const f = i.onDidChangeConfiguration(g => {
      g.affectsConfiguration(e6e) && (r.current = null, p());
    });
    return () => f.dispose();
  }, e[0] = i, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== i || e[3] !== n ? (a = () => {
    let p = r.current;
    return (!p || p.configurationService !== i || p.reserveScrollbarGutter !== n) && (p = {
      configurationService: i,
      reserveScrollbarGutter: n,
      widthPx: u6v(i, n)
    }, r.current = p), p.widthPx;
  }, e[2] = i, e[3] = n, e[4] = a) : a = e[4];
  const l = a,
    c = wxC(o, l, l);
  let u;
  e[5] !== i ? (u = p => {
    if (p === VDs) {
      i.updateValue(e6e, void 0);
      return;
    }
    i.updateValue(e6e, p, tBt.USER);
  }, e[5] = i, e[6] = u) : u = e[6];
  const d = u;
  let h;
  return e[7] !== d || e[8] !== c ? (h = [c, d], e[7] = d, e[8] = c, e[9] = h) : h = e[9], h;
}
var Ltn = L({
  "use-glass-chat-max-width.react.js"() {
    "use strict";

    E(), ba(), v2t(), d6v(), KO(), Yn();
  }
});
import { c as CxC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as TxC } from "./react-runtime/react/esm-index-production.js";
import { jsx as uFs, jsxs as dvc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ExC(t) {
  const e = CxC(18),
    {
      onCommit: n
    } = t,
    [i, r] = ko_(),
    [s, o] = TxC(null),
    a = s !== null && s.committedWidthPx === i ? s.widthPx : i;
  let l;
  e[0] !== n || e[1] !== r ? (l = y => {
    n(y), r(y);
  }, e[0] = n, e[1] = r, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== i ? (u = y => {
    o({
      committedWidthPx: i,
      widthPx: y
    });
  }, e[3] = i, e[4] = u) : u = e[4];
  const d = Math.min(pvc, Math.max(hvc, a));
  let h;
  e[5] !== c || e[6] !== u || e[7] !== d ? (h = uFs("div", {
    className: "glass-h8yej3 glass-13ly8rp glass-1xlntvz",
    children: uFs(PSi, {
      "aria-label": "Chat width",
      getAriaValueText: IxC,
      max: pvc,
      min: hvc,
      onValueChange: u,
      onValueCommitted: c,
      step: wo_,
      value: d
    })
  }), e[5] = c, e[6] = u, e[7] = d, e[8] = h) : h = e[8];
  let p;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (p = uFs("span", {
    children: "Narrow"
  }), e[9] = p) : p = e[9];
  let f;
  e[10] !== a ? (f = dvc("span", {
    className: "glass-19aaqeu glass-ss6m8b",
    children: [a, "px"]
  }), e[10] = a, e[11] = f) : f = e[11];
  let g;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (g = uFs("span", {
    children: "Wide"
  }), e[12] = g) : g = e[12];
  let _;
  e[13] !== f ? (_ = dvc("div", {
    className: "glass-78zum5 glass-1qughib glass-1om1abp glass-4b2ntj glass-1wm8ruf glass-spwq11",
    children: [p, f, g]
  }), e[13] = f, e[14] = _) : _ = e[14];
  let b;
  return e[15] !== h || e[16] !== _ ? (b = dvc("div", {
    className: "glass-rostsh glass-1ifrov1 glass-euugli glass-193iq5w glass-9f619",
    children: [h, _]
  }), e[15] = h, e[16] = _, e[17] = b) : b = e[17], b;
}
function IxC(t, e) {
  return `${e}px`;
}
var hvc,
  pvc,
  wo_,
  xxC = L({
    "chat-max-width-slider.react.js"() {
      "use strict";

      E(), Rt(), Ltn(), hvc = 600, pvc = 1600, wo_ = 20;
    }
  });
function V8i(t, e) {
  return t === "explicit" || t === "highContrast" || TPt(t) === TPt(e);
}
function AxC(t) {
  return t.detectColorScheme ? t.detectHighContrast ? ["light", "dark", "lightHighContrast", "darkHighContrast"] : ["light", "dark"] : t.detectHighContrast ? ["explicit", "highContrast"] : ["explicit"];
}
function Co_(t, e) {
  switch (t) {
    case "explicit":
      return e.explicitSlotThemeSettingsId;
    case "highContrast":
      return e.highContrastThemeSettingsId;
    default:
      return e.bucketThemeSettingsIds[t];
  }
}
function mvc(t) {
  switch (t) {
    case "explicit":
      return "Theme";
    case "highContrast":
      return "High Contrast Theme";
    case "light":
      return "Light Theme";
    case "dark":
      return "Dark Theme";
    case "lightHighContrast":
      return "High Contrast Light Theme";
    case "darkHighContrast":
      return "High Contrast Dark Theme";
    default:
      {
        const e = t;
        throw new Error(`Unexpected theme slot: ${e}`);
      }
  }
}