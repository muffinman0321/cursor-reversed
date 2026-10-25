var ur_ = L({
    "themeSetupContract.js"() {
      "use strict";

      E(), DF();
    }
  }),
  F5s,
  Ufc = L({
    "splash.js"() {
      "use strict";

      E(), kt(), F5s = Qn("ISplashStorageService");
    }
  }),
  Ry,
  jfc,
  dr_,
  hr_,
  pr_,
  mr_,
  O8i = L({
    "glass-theme-service.types.js"() {
      "use strict";

      E(), Rt(), Ng(), Ry = (t => (t.Dark = "cursor-dark", t.Light = "cursor-light", t.LightColorblind = "cursor-light-colorblind", t.DarkColorblind = "cursor-dark-colorblind", t.HighContrast = "cursor-high-contrast", t.LightHighContrast = "cursor-light-high-contrast", t))(Ry || {}), jfc = 1, dr_ = T7a.partial().catchall(Ko.unknown()), hr_ = Ko.object({
        name: Ko.string().min(1),
        source: Ko.enum(["imported", "vscode", "user"]).catch("imported"),
        definition: dr_,
        vscodeThemeSettingsId: Ko.string().optional(),
        createdAt: Ko.number().finite().optional(),
        updatedAt: Ko.number().finite().optional()
      }), pr_ = Ko.object({
        _v: Ko.literal(jfc),
        themes: Ko.object({}).catchall(Ko.unknown())
      }), mr_ = Ko.object({
        name: Ko.string().min(1)
      }).catchall(Ko.unknown());
    }
  }),
  nQ,
  _ee,
  KFn,
  B5s,
  YFn,
  U5s = L({
    "glass-theme-constants.js"() {
      "use strict";

      E(), Rt(), SE(), DF(), O8i(), nQ = {
        [Ry.Dark]: fI.COLOR_THEME_DARK,
        [Ry.Light]: fI.COLOR_THEME_LIGHT,
        [Ry.LightColorblind]: "Cursor Light Colorblind",
        [Ry.DarkColorblind]: "Cursor Dark Colorblind",
        [Ry.HighContrast]: "Cursor Dark High Contrast",
        [Ry.LightHighContrast]: "Cursor Light High Contrast"
      }, _ee = {
        [Ry.Dark]: {
          builtInId: Ry.Dark,
          label: "Cursor Dark",
          bucket: "dark",
          settingsId: nQ[Ry.Dark],
          type: "dark",
          resolvedColors: sCt(X_e.dark),
          bodyClass: "cursor-dark",
          vsCompat: UI.VS_DARK,
          coreTheme: X_e.dark,
          workbenchBaseSettingsId: nQ[Ry.Dark]
        },
        [Ry.Light]: {
          builtInId: Ry.Light,
          label: "Cursor Light",
          bucket: "light",
          settingsId: nQ[Ry.Light],
          type: "light",
          resolvedColors: sCt(X_e.light),
          bodyClass: "cursor-light",
          vsCompat: UI.VS,
          coreTheme: X_e.light,
          workbenchBaseSettingsId: nQ[Ry.Light]
        },
        [Ry.LightColorblind]: {
          builtInId: Ry.LightColorblind,
          label: "Cursor Light Colorblind",
          bucket: "light",
          settingsId: nQ[Ry.LightColorblind],
          type: "light",
          resolvedColors: sCt(BYr),
          bodyClass: "cursor-light",
          vsCompat: UI.VS,
          coreTheme: BYr,
          workbenchBaseSettingsId: nQ[Ry.LightColorblind]
        },
        [Ry.DarkColorblind]: {
          builtInId: Ry.DarkColorblind,
          label: "Cursor Dark Colorblind",
          bucket: "dark",
          settingsId: nQ[Ry.DarkColorblind],
          type: "dark",
          resolvedColors: sCt(FYr),
          bodyClass: "cursor-dark",
          vsCompat: UI.VS_DARK,
          coreTheme: FYr,
          workbenchBaseSettingsId: nQ[Ry.DarkColorblind]
        },
        [Ry.HighContrast]: {
          builtInId: Ry.HighContrast,
          label: "Cursor Dark High Contrast",
          bucket: "darkHighContrast",
          settingsId: nQ[Ry.HighContrast],
          type: "dark",
          resolvedColors: sCt(X_e.highContrast),
          bodyClass: "cursor-high-contrast",
          vsCompat: UI.HC_BLACK,
          coreTheme: X_e.highContrast,
          workbenchBaseSettingsId: nQ[Ry.HighContrast]
        },
        [Ry.LightHighContrast]: {
          builtInId: Ry.LightHighContrast,
          label: "Cursor Light High Contrast",
          bucket: "lightHighContrast",
          settingsId: nQ[Ry.LightHighContrast],
          type: "light",
          resolvedColors: sCt(Pki),
          bodyClass: "cursor-high-contrast",
          vsCompat: UI.HC_LIGHT,
          coreTheme: Pki,
          workbenchBaseSettingsId: nQ[Ry.LightHighContrast]
        }
      }, KFn = [_ee[Ry.Dark], _ee[Ry.Light], _ee[Ry.LightColorblind], _ee[Ry.DarkColorblind], _ee[Ry.HighContrast], _ee[Ry.LightHighContrast]], B5s = "data-cursor-glass-mode", YFn = "follow-system";
    }
  });
function $fc(t) {
  return t === "light" || t === "dark" ? t : t === "vs" ? "light" : t === "vs-dark" || t === "hc" || t === "hc-black" ? "dark" : t === "hc-light" ? "light" : "dark";
}
function Hfc(t, e) {
  return typeof t == "boolean" ? t : typeof e == "string" ? e.startsWith("hc") : !1;
}
function Wfc(t, e) {
  return t === "light" ? e ? Pki : X_e.light : e ? X_e.highContrast : X_e.dark;
}
function CPt(t) {
  switch (t) {
    case "light":
      return _ee[Ry.Light];
    case "lightHighContrast":
      return _ee[Ry.LightHighContrast];
    case "dark":
      return _ee[Ry.Dark];
    case "darkHighContrast":
      return _ee[Ry.HighContrast];
    default:
      return t;
  }
}
function XFn(t) {
  const e = GPi(t);
  return KFn.find(i => i.settingsId === e)?.builtInId ?? null;
}
function mTC(t) {
  return VPi.has(_ee[t].settingsId);
}
function fTC(t, e) {
  const n = GPn(_ee[t].settingsId, e);
  return _ee[XFn(n) ?? t];
}
function gTC(t) {
  return fr_[t];
}
function j5s(t) {
  switch (t) {
    case Lg.LIGHT:
      return "light";
    case Lg.DARK:
      return "dark";
    case Lg.HIGH_CONTRAST_LIGHT:
      return "lightHighContrast";
    case Lg.HIGH_CONTRAST_DARK:
      return "darkHighContrast";
    default:
      return t;
  }
}
function vTC(t, e = !1) {
  const n = `body[${B5s}="true"]`,
    i = `${n} [data-message-role]::selection`,
    r = e ? BFa(t) : t,
    s = [...bSi(rCt(r), "	"), ...Iki(HGt(r))];
  return e && s.push(...H8p(r.appearance, "	"), ...gr_), `${n} {
${s.join(`
`)}
}
${i} {
	background-color: var(--cursor-editor-selection-background);
}`;
}
function _TC(t, e = !1) {
  let n = Kfc.get(t);
  n === void 0 && (n = {}, Kfc.set(t, n));
  const i = e ? "newColors" : "legacy";
  return n[i] ??= bTC(t, e);
}
function bTC(t, e) {
  const n = e ? BFa(t) : t,
    i = {},
    r = s => {
      for (const [o, a] of Object.entries(s)) i[`--cursor-${o}`] = a;
    };
  r(rCt(n));
  for (const {
    name: s,
    expr: o
  } of I7a(HGt(n))) i[`--cursor-${s}`] = E7a(o);
  return e && r(UFa(n.appearance)), i;
}
function yTC(t) {
  return t.builtInId === Ry.Light || t.builtInId === Ry.Dark;
}
function F8i(t) {
  return `${W5s}${t}`;
}
function $5s(t) {
  return t.startsWith(W5s);
}
function Gfc(t) {
  return $5s(t) ? t.slice(W5s.length) : null;
}
function qfc(t) {
  return t === YFn || XFn(t) !== null ? t : "custom";
}
function STC(t) {
  const e = t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32);
  return `${e.length > 0 ? e : "theme"}-${xi()}`;
}
function H5s(t) {
  return HGt(t);
}
function zfc(t, e) {
  const n = t.trim();
  if (n.length === 0) return;
  if (n.toLowerCase().startsWith("oklch(")) try {
    return q2e(n);
  } catch {
    throw new m7e(`Invalid color "${t}" for ${e}.`);
  }
  const i = hs.Format.CSS.parse(n);
  if (!i) throw new m7e(`Invalid color "${t}" for ${e}.`);
  return hs.Format.CSS.formatHexA(i, !0);
}
function QFn(t) {
  const e = {};
  for (const n of sJ) e[n] = q2e(t[n]);
  return {
    ...t,
    ...e
  };
}
function kTC(t, e) {
  const {
      tokenName: n,
      value: i
    } = e,
    r = {};
  for (const s of sJ) {
    const o = PYr[s];
    o === n && t[s] === t[o] && (r[s] = i);
  }
  return r;
}
function wTC(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch (f) {
    const g = f instanceof Error ? f.message : String(f);
    throw new m7e(`Failed to parse JSON: ${g}`);
  }
  const n = vr_.safeParse(e);
  if (!n.success) throw new m7e("JSON must be a VSCode color theme object with `colors` and (optionally) `type`.");
  const i = n.data,
    r = typeof i.name == "string" ? i.name : void 0,
    s = r && r.length > 0 ? r : "Imported VSCode theme",
    o = typeof i.type == "string" ? i.type : void 0,
    a = $fc(o),
    l = Hfc(void 0, o),
    c = i.colors,
    u = typeof c == "object" && c !== null && !Array.isArray(c) ? c : {},
    d = {};
  for (const f of sJ) {
    const g = Aki[f],
      _ = u[g];
    if (typeof _ == "string") {
      const b = zfc(_, `VSCode color id "${g}"`);
      b !== void 0 && (d[f] = b);
    }
  }
  const p = {
    ...Wfc(a, l)
  };
  for (const f of sJ) {
    const g = d[f];
    typeof g == "string" && g.length > 0 && (p[f] = g);
  }
  return {
    ...p,
    name: s,
    appearance: a,
    highContrast: l
  };
}
function CTC(t) {
  switch (t) {
    case Lg.LIGHT:
      return {
        appearance: "light",
        highContrast: !1
      };
    case Lg.DARK:
      return {
        appearance: "dark",
        highContrast: !1
      };
    case Lg.HIGH_CONTRAST_LIGHT:
      return {
        appearance: "light",
        highContrast: !0
      };
    case Lg.HIGH_CONTRAST_DARK:
      return {
        appearance: "dark",
        highContrast: !0
      };
    default:
      return t;
  }
}
function TTC(t) {
  const {
      appearance: e,
      highContrast: n
    } = CTC(t.type),
    i = {};
  for (const o of sJ) {
    const a = Aki[o],
      l = t.getColor(a, !0);
    l && (i[o] = hs.Format.CSS.formatHexA(l, !0));
  }
  const s = {
    ...Wfc(e, n)
  };
  for (const o of sJ) {
    const a = i[o];
    typeof a == "string" && a.length > 0 && (s[o] = a);
  }
  return {
    ...s,
    name: t.label,
    appearance: e,
    highContrast: n
  };
}
function Vfc(t) {
  return {
    id: t.id,
    name: t.name,
    source: t.source,
    bucket: t.bucket,
    settingsId: F8i(t.id),
    ...(t.vscodeThemeSettingsId !== void 0 ? {
      vscodeThemeSettingsId: t.vscodeThemeSettingsId
    } : {})
  };
}
function ETC(t) {
  const e = STC(t.displayName),
    n = Date.now();
  return {
    id: e,
    name: t.displayName,
    source: t.source,
    bucket: H5s(t.definition),
    definition: t.definition,
    ...(t.vscodeThemeSettingsId !== void 0 ? {
      vscodeThemeSettingsId: t.vscodeThemeSettingsId
    } : {}),
    createdAt: n,
    updatedAt: n
  };
}
var fr_,
  gr_,
  Kfc,
  W5s,
  m7e,
  vr_,
  B8i = L({
    "glass-theme-utils.js"() {
      "use strict";

      E(), Rt(), Ng(), pb(), ta(), SE(), DF(), U5s(), O8i(), O8i(), fr_ = {
        light: Lg.LIGHT,
        dark: Lg.DARK,
        lightHighContrast: Lg.HIGH_CONTRAST_LIGHT,
        darkHighContrast: Lg.HIGH_CONTRAST_DARK
      }, gr_ = ["	--vscode-errorForeground: var(--cursor-text-red-primary);", "	--vscode-editorWarning-foreground: var(--cursor-text-yellow-primary);", "	--vscode-editorWarning-background: var(--cursor-bg-yellow-secondary);", "	--vscode-focusBorder: var(--cursor-focus);", "	--vscode-gitDecoration-addedResourceForeground: var(--cursor-text-git-added-primary);", "	--vscode-gitDecoration-deletedResourceForeground: var(--cursor-text-git-removed-primary);", "	--vscode-testing-iconPassed: var(--cursor-text-green-primary);", "	--vscode-testing-iconFailed: var(--cursor-text-red-primary);", "	--vscode-textLink-foreground: var(--cursor-text-link);", "	--vscode-textLink-activeForeground: var(--cursor-text-link-active);"], Kfc = new WeakMap(), W5s = "cursor-custom-theme:", m7e = class extends Error {
        constructor(t) {
          super(t), this.name = "GlassThemeImportError";
        }
      }, vr_ = Ko.object({
        name: Ko.unknown().optional(),
        type: Ko.unknown().optional(),
        colors: Ko.unknown().optional()
      }).catchall(Ko.unknown());
    }
  });
function zdt(t) {
  return t === "darkHighContrast" || t === "lightHighContrast";
}
function TPt(t) {
  return t === "light" || t === "lightHighContrast" ? "light" : "dark";
}
function _r_(t) {
  return JFn[t].preferredKey;
}
function Yfc(t) {
  return t.followHighContrast && t.osHighContrast ? t.osDark ? "darkHighContrast" : "lightHighContrast" : t.osDark ? "dark" : "light";
}
function br_(t) {
  return Yfc({
    osDark: t.osDark,
    osHighContrast: t.osHighContrast,
    followHighContrast: t.autoDetectHighContrast.effectiveValue
  });
}
function G5s(t, e) {
  return t.preferred[e] ?? JFn[e].defaultSettingsId;
}
function Xfc(t) {
  return t.target.mode === "high-contrast" ? t.target.expectedBucket : t.bucketOf(t.target.ideSettingsId) ?? t.target.expectedBucket;
}
function yr_(t, e) {
  const n = t.osDark ? "dark" : "light";
  return {
    mode: "follow-system",
    authority: e,
    ideSettingsId: G5s(t, n),
    expectedBucket: n
  };
}
function Sr_(t, e) {
  return {
    mode: "pinned",
    authority: e,
    ideSettingsId: t.colorTheme ?? fI.COLOR_THEME_DARK,
    expectedBucket: br_(t)
  };
}
function kr_(t, e) {
  return {
    mode: "pinned",
    authority: e,
    ideSettingsId: t === "dark" ? fI.COLOR_THEME_DARK : fI.COLOR_THEME_LIGHT,
    expectedBucket: t
  };
}
function wr_(t) {
  return t.osHighContrast ? {
    ...t,
    osHighContrast: !1
  } : t;
}
function ZFn(t) {
  const e = br_(t);
  return zdt(e) ? {
    mode: "high-contrast",
    authority: "user",
    ideSettingsId: G5s(t, e),
    expectedBucket: e
  } : t.autoDetectColorScheme.effectiveValue ? yr_(t, t.autoDetectColorScheme.policyValue !== void 0 ? "policy" : "user") : t.autoDetectColorScheme.policyValue === !1 ? t.pendingPinnedPolarity !== null ? kr_(t.pendingPinnedPolarity, "policy") : Sr_(t, "policy") : !t.autoDetectColorScheme.hasExplicitGlobalValue && !t.colorThemeIsPinned && (t.isNewApplicationStorage || t.seedPending) ? t.pendingPinnedPolarity !== null ? kr_(t.pendingPinnedPolarity, "seed-pending") : yr_(t, "seed-pending") : Sr_(t, "user");
}
function Cr_(t) {
  const e = t.snapshot.preferred[t.desiredBucket];
  return e !== void 0 && t.bucketOf(e) === t.desiredBucket ? e : t.sharedIdeSettingsId ?? JFn[t.desiredBucket].defaultSettingsId;
}
function Tr_(t) {
  const {
    intent: e,
    target: n,
    snapshot: i,
    bucketOf: r
  } = t;
  if (e.kind === "set-row-theme") return xTC({
    row: e.row,
    ideTheme: e.ideTheme,
    snapshot: i
  });
  if (e.kind === "set-follow-high-contrast") return i.autoDetectHighContrast.policyValue !== void 0 ? [] : i.autoDetectHighContrast.effectiveValue === e.enabled ? [] : [{
    key: yh.DETECT_HC,
    value: e.enabled
  }];
  if (e.kind === "set-follow-system") {
    if (i.autoDetectColorScheme.policyValue !== void 0) return [];
    if (e.enabled) return i.autoDetectColorScheme.effectiveValue ? [] : [{
      key: yh.DETECT_COLOR_SCHEME,
      value: !0
    }];
    const c = [];
    return i.colorTheme !== e.pinIdeSettingsId && c.push({
      key: yh.COLOR_THEME,
      value: e.pinIdeSettingsId
    }), (i.autoDetectColorScheme.effectiveValue || i.seedPending) && c.push({
      key: yh.DETECT_COLOR_SCHEME,
      value: !1
    }), c;
  }
  const {
    desiredBucket: s,
    sharedIdeSettingsId: o
  } = e;
  if (n.mode === "high-contrast") {
    if (!t.explicitPicksAreEveryday && zdt(s)) {
      const u = Cr_({
        snapshot: i,
        desiredBucket: s,
        sharedIdeSettingsId: o,
        bucketOf: r
      });
      return i.preferred[s] === u ? [] : [{
        key: JFn[s].preferredKey,
        value: u
      }];
    }
    const c = wr_(i);
    return Tr_({
      ...t,
      target: ZFn(c),
      snapshot: c
    });
  }
  const a = Cr_({
    snapshot: i,
    desiredBucket: s,
    sharedIdeSettingsId: o,
    bucketOf: r
  });
  if (n.mode === "pinned") return r(n.ideSettingsId) === s ? [] : i.colorTheme === a ? [] : [{
    key: yh.COLOR_THEME,
    value: a
  }];
  if (n.authority === "policy") {
    const c = n.expectedBucket;
    return i.preferred[c] === a ? [] : [{
      key: JFn[c].preferredKey,
      value: a
    }];
  }
  const l = [];
  return i.colorTheme !== a && l.push({
    key: yh.COLOR_THEME,
    value: a
  }), i.autoDetectColorScheme.effectiveValue && l.push({
    key: yh.DETECT_COLOR_SCHEME,
    value: !1
  }), l;
}
function q5s(t) {
  return t ? "darkHighContrast" : "lightHighContrast";
}
function Er_(t, e) {
  if (e === "explicit") return t.colorTheme ?? fI.COLOR_THEME_DARK;
  const n = e === "highContrast" ? q5s(t.osDark) : e;
  return G5s(t, n);
}
function Ir_(t, e) {
  return t.mode === "pinned" ? "explicit" : t.mode === "high-contrast" && e ? "highContrast" : t.expectedBucket;
}
function ITC(t) {
  const {
    row: e,
    rowTheme: n,
    ideTheme: i,
    osDark: r
  } = t;
  if (t.rowIdeTheme === GPi(i)) return n;
  const s = XFn(i);
  if (s !== null) return _ee[s];
  if (e === "highContrast" || e !== "explicit" && zdt(e)) return CPt(e === "highContrast" ? q5s(r) : e);
  const o = e === "explicit" ? r ? "dark" : "light" : e;
  return CPt(t.bucketOf(i) ?? o);
}
function xTC(t) {
  const {
      row: e,
      ideTheme: n,
      snapshot: i
    } = t,
    s = (e === "highContrast" ? [q5s(i.osDark), q5s(!i.osDark)] : [e]).filter(l => Er_(i, l) !== n).map(l => ({
      key: l === "explicit" ? yh.COLOR_THEME : _r_(l),
      value: n
    })),
    {
      policyValue: o,
      effectiveValue: a
    } = i.autoDetectColorScheme;
  return e === "explicit" && o === void 0 && (a || i.seedPending) && s.push({
    key: yh.DETECT_COLOR_SCHEME,
    value: !1
  }), s;
}
function ATC(t) {
  if (t.target.mode !== "pinned" || !zdt(t.glassPinBucket) || t.glassPinIdeSettingsId === void 0) return null;
  const e = t.bucketOf(t.target.ideSettingsId);
  return e === null || zdt(e) || TPt(e) !== TPt(t.glassPinBucket) ? null : {
    key: yh.COLOR_THEME,
    value: t.glassPinIdeSettingsId
  };
}
function RTC(t) {
  if (t.target.mode === "pinned") return !1;
  for (const e of ["dark", "light"]) {
    const n = t.bucketOf(G5s(t.snapshot, e));
    if (n !== null && TPt(n) !== e) return !1;
  }
  return !0;
}
var JFn,
  xtn,
  xr_ = L({
    "glass-ide-theme-sync.js"() {
      "use strict";

      E(), DF(), U5s(), B8i(), JFn = {
        light: {
          preferredKey: yh.PREFERRED_LIGHT_THEME,
          defaultSettingsId: fI.COLOR_THEME_LIGHT
        },
        dark: {
          preferredKey: yh.PREFERRED_DARK_THEME,
          defaultSettingsId: fI.COLOR_THEME_DARK
        },
        lightHighContrast: {
          preferredKey: yh.PREFERRED_HC_LIGHT_THEME,
          defaultSettingsId: fI.COLOR_THEME_HC_LIGHT
        },
        darkHighContrast: {
          preferredKey: yh.PREFERRED_HC_DARK_THEME,
          defaultSettingsId: fI.COLOR_THEME_HC_DARK
        }
      }, xtn = ["light", "dark", "lightHighContrast", "darkHighContrast"];
    }
  }),
  Ar_,
  PTC = L({
    "agentWindowTheme.js"() {
      "use strict";

      E(), kt(), Ar_ = gl("glassThemeService");
    }
  }),
  gre,
  Rr_ = L({
    "glass-theme-service.contract.js"() {
      "use strict";

      E(), kt(), PTC(), gre = Ar_;
    }
  });
function MTC({
  detectColorScheme: t,
  preferenceSettingsId: e
}) {
  if (t) return YFn;
  const n = XFn(e);
  return n !== null ? n : $5s(e) ? e : U8i;
}
function DTC(t) {
  const e = CPt(t.bucket);
  return {
    builtInId: null,
    label: t.name,
    settingsId: F8i(t.id),
    bucket: t.bucket,
    type: TPt(t.bucket),
    resolvedColors: sCt(t.definition),
    bodyClass: e.bodyClass,
    vsCompat: e.vsCompat,
    coreTheme: t.definition,
    workbenchBaseSettingsId: e.workbenchBaseSettingsId
  };
}
function Pr_(t, e) {
  const n = k7a[e];
  return t[e] ?? (n === void 0 ? void 0 : t[n]);
}
function Mr_(t) {
  return {
    type: t.type,
    isBuiltin: t.isBuiltin,
    identifier: t.identifier,
    manifest: t.manifest,
    location: t.location,
    targetPlatform: t.targetPlatform,
    publisherDisplayName: t.publisherDisplayName,
    isValid: t.isValid,
    validations: t.validations,
    preRelease: t.preRelease
  };
}
function NTC(...t) {
  const e = new Map();
  for (const n of t) for (const i of n) e.set(i.identifier.id.toLowerCase(), i);
  return [...e.values()];
}