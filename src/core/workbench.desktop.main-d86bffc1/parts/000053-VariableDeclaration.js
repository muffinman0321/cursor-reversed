var Ibn,
  xbn,
  NWc,
  K3t,
  Y3t,
  Pss,
  Lss,
  HP = W({
    "colorUtils.js"() {
      "use strict";

      I(), qC(), gn(), Tm(), Ct(), F3(), pr(), ut(), we(), Ibn = {
        ColorContribution: "base.contributions.colors"
      }, xbn = "default", NWc = class extends Ee {
        constructor() {
          super(), this._onDidChangeSchema = this._register(new be()), this.onDidChangeSchema = this._onDidChangeSchema.event, this.colorSchema = {
            type: "object",
            properties: {}
          }, this.colorReferenceSchema = {
            type: "string",
            enum: [],
            enumDescriptions: []
          }, this.colorsById = {};
        }
        notifyThemeUpdate(e) {
          for (const t of Object.keys(this.colorsById)) {
            const n = e.getColor(t);
            n && (this.colorSchema.properties[t].oneOf[0].defaultSnippets[0].body = `\${1:${Ri.Format.CSS.formatHexA(n, !0)}}`);
          }
          this._onDidChangeSchema.fire();
        }
        registerColor(e, t, n, i = !1, r) {
          if (this.colorsById[e]) return e;
          const o = {
            id: e,
            description: n,
            defaults: t,
            needsTransparency: i,
            deprecationMessage: r
          };
          this.colorsById[e] = o;
          const a = {
            type: "string",
            format: "color-hex",
            defaultSnippets: [{
              body: "${1:#ff0000}"
            }]
          };
          return r && (a.deprecationMessage = r), i && (a.pattern = "^#(?:(?<rgba>[0-9a-fA-f]{3}[0-9a-eA-E])|(?:[0-9a-fA-F]{6}(?:(?![fF]{2})(?:[0-9a-fA-F]{2}))))?$", a.patternErrorMessage = k(2539, null)), this.colorSchema.properties[e] = {
            description: n,
            oneOf: [a, {
              type: "string",
              const: xbn,
              description: k(2540, null)
            }]
          }, this.colorReferenceSchema.enum.push(e), this.colorReferenceSchema.enumDescriptions.push(n), this._onDidChangeSchema.fire(), e;
        }
        deregisterColor(e) {
          delete this.colorsById[e], delete this.colorSchema.properties[e];
          const t = this.colorReferenceSchema.enum.indexOf(e);
          t !== -1 && (this.colorReferenceSchema.enum.splice(t, 1), this.colorReferenceSchema.enumDescriptions.splice(t, 1)), this._onDidChangeSchema.fire();
        }
        getColors() {
          return Object.keys(this.colorsById).map(e => this.colorsById[e]);
        }
        resolveDefaultColor(e, t) {
          const n = this.colorsById[e];
          if (n?.defaults) {
            const i = k$g(n.defaults) ? n.defaults[t.type] : n.defaults;
            return tve(i, t);
          }
        }
        getColorSchema() {
          return this.colorSchema;
        }
        getColorReferenceSchema() {
          return this.colorReferenceSchema;
        }
        toString() {
          const e = (t, n) => {
            const i = t.indexOf(".") === -1 ? 0 : 1,
              r = n.indexOf(".") === -1 ? 0 : 1;
            return i !== r ? i - r : t.localeCompare(n);
          };
          return Object.keys(this.colorsById).sort(e).map(t => `- \`${t}\`: ${this.colorsById[t].description}`).join(`
`);
        }
      }, K3t = new NWc(), yn.add(Ibn.ColorContribution, K3t), Y3t = "vscode://schemas/workbench-colors", Pss = yn.as(p2.JSONContribution), Pss.registerSchema(Y3t, K3t.getColorSchema()), Lss = new sc(() => Pss.notifySchemaChanged(Y3t), 200), K3t.onDidChangeSchema(() => {
        Lss.isScheduled() || Lss.schedule();
      });
    }
  }),
  pd,
  Nss,
  Abn,
  OWc,
  X3t,
  cN,
  hc,
  qb,
  Oss,
  ise,
  Fss,
  C$g,
  T$g,
  E$g,
  FWc,
  BWc,
  I$g,
  SYe = W({
    "baseColors.js"() {
      "use strict";

      I(), ut(), Tm(), HP(), pd = Nt("foreground", {
        dark: "#CCCCCC",
        light: "#616161",
        hcDark: "#FFFFFF",
        hcLight: "#292929"
      }, k(2294, null)), Nss = Nt("disabledForeground", {
        dark: "#CCCCCC80",
        light: "#61616180",
        hcDark: "#A5A5A5",
        hcLight: "#7F7F7F"
      }, k(2295, null)), Abn = Nt("errorForeground", {
        dark: "#F48771",
        light: "#A1260D",
        hcDark: "#F48771",
        hcLight: "#B5200D"
      }, k(2296, null)), OWc = Nt("descriptionForeground", {
        light: "#717171",
        dark: pa(pd, .7),
        hcDark: pa(pd, .7),
        hcLight: pa(pd, .7)
      }, k(2297, null)), X3t = Nt("icon.foreground", {
        dark: "#C5C5C5",
        light: "#424242",
        hcDark: "#FFFFFF",
        hcLight: "#292929"
      }, k(2298, null)), cN = Nt("focusBorder", {
        dark: "#007FD4",
        light: "#0090F1",
        hcDark: "#F38518",
        hcLight: "#006BBD"
      }, k(2299, null)), hc = Nt("contrastBorder", {
        light: null,
        dark: null,
        hcDark: "#6FC3DF",
        hcLight: "#0F4A85"
      }, k(2300, null)), qb = Nt("contrastActiveBorder", {
        light: null,
        dark: null,
        hcDark: cN,
        hcLight: cN
      }, k(2301, null)), Oss = Nt("selection.background", null, k(2302, null)), ise = Nt("textLink.foreground", {
        light: "#006AB1",
        dark: "#3794FF",
        hcDark: "#21A6FF",
        hcLight: "#0F4A85"
      }, k(2303, null)), Fss = Nt("textLink.activeForeground", {
        light: "#006AB1",
        dark: "#3794FF",
        hcDark: "#21A6FF",
        hcLight: "#0F4A85"
      }, k(2304, null)), C$g = Nt("textSeparator.foreground", {
        light: "#0000002e",
        dark: "#ffffff2e",
        hcDark: Ri.black,
        hcLight: "#292929"
      }, k(2305, null)), T$g = Nt("textPreformat.foreground", {
        light: "#A31515",
        dark: "#D7BA7D",
        hcDark: "#000000",
        hcLight: "#FFFFFF"
      }, k(2306, null)), E$g = Nt("textPreformat.background", {
        light: "#0000001A",
        dark: "#FFFFFF1A",
        hcDark: "#FFFFFF",
        hcLight: "#09345f"
      }, k(2307, null)), FWc = Nt("textBlockQuote.background", {
        light: "#f2f2f2",
        dark: "#222222",
        hcDark: null,
        hcLight: "#F2F2F2"
      }, k(2308, null)), BWc = Nt("textBlockQuote.border", {
        light: "#007acc80",
        dark: "#007acc80",
        hcDark: Ri.white,
        hcLight: "#292929"
      }, k(2309, null)), I$g = Nt("textCodeBlock.background", {
        light: "#dcdcdc66",
        dark: "#0a0a0a66",
        hcDark: Ri.black,
        hcLight: "#F2F2F2"
      }, k(2310, null));
    }
  }),
  x$g,
  rse,
  kMe,
  UWc,
  $Wc,
  HWc,
  WWc,
  R9e,
  Ygt,
  Xgt,
  Zgt,
  GWc,
  jWc,
  Bss,
  VWc,
  qki = W({
    "miscColors.js"() {
      "use strict";

      I(), ut(), Tm(), HP(), SYe(), x$g = Nt("sash.hoverBorder", cN, k(2512, null)), rse = Nt("badge.background", {
        dark: "#4D4D4D",
        light: "#C4C4C4",
        hcDark: Ri.black,
        hcLight: "#0F4A85"
      }, k(2513, null)), kMe = Nt("badge.foreground", {
        dark: Ri.white,
        light: "#333",
        hcDark: Ri.white,
        hcLight: Ri.white
      }, k(2514, null)), UWc = Nt("activityWarningBadge.foreground", {
        dark: Ri.black.lighten(.2),
        light: Ri.white,
        hcDark: null,
        hcLight: Ri.black.lighten(.2)
      }, k(2515, null)), $Wc = Nt("activityWarningBadge.background", {
        dark: "#CCA700",
        light: "#BF8803",
        hcDark: null,
        hcLight: "#CCA700"
      }, k(2516, null)), HWc = Nt("activityErrorBadge.foreground", {
        dark: Ri.black.lighten(.2),
        light: Ri.white,
        hcDark: null,
        hcLight: Ri.black.lighten(.2)
      }, k(2517, null)), WWc = Nt("activityErrorBadge.background", {
        dark: "#F14C4C",
        light: "#E51400",
        hcDark: null,
        hcLight: "#F14C4C"
      }, k(2518, null)), R9e = Nt("scrollbar.shadow", {
        dark: "#000000",
        light: "#DDDDDD",
        hcDark: null,
        hcLight: null
      }, k(2519, null)), Ygt = Nt("scrollbarSlider.background", {
        dark: Ri.fromHex("#797979").transparent(.4),
        light: Ri.fromHex("#646464").transparent(.4),
        hcDark: pa(hc, .6),
        hcLight: pa(hc, .4)
      }, k(2520, null)), Xgt = Nt("scrollbarSlider.hoverBackground", {
        dark: Ri.fromHex("#646464").transparent(.7),
        light: Ri.fromHex("#646464").transparent(.7),
        hcDark: pa(hc, .8),
        hcLight: pa(hc, .8)
      }, k(2521, null)), Zgt = Nt("scrollbarSlider.activeBackground", {
        dark: Ri.fromHex("#BFBFBF").transparent(.4),
        light: Ri.fromHex("#000000").transparent(.6),
        hcDark: hc,
        hcLight: hc
      }, k(2522, null)), GWc = Nt("progressBar.background", {
        dark: Ri.fromHex("#0E70C0"),
        light: Ri.fromHex("#0E70C0"),
        hcDark: hc,
        hcLight: hc
      }, k(2523, null)), jWc = Nt("chart.line", {
        dark: "#236B8E",
        light: "#236B8E",
        hcDark: "#236B8E",
        hcLight: "#236B8E"
      }, k(2524, null)), Bss = Nt("chart.axis", {
        dark: Ri.fromHex("#BFBFBF").transparent(.4),
        light: Ri.fromHex("#000000").transparent(.6),
        hcDark: hc,
        hcLight: hc
      }, k(2525, null)), VWc = Nt("chart.guide", {
        dark: Ri.fromHex("#BFBFBF").transparent(.2),
        light: Ri.fromHex("#000000").transparent(.2),
        hcDark: hc,
        hcLight: hc
      }, k(2526, null));
    }
  }),
  Fh,
  l1,
  A$g,
  R$g,
  M$g,
  D$g,
  B3,
  kYe,
  Rbn,
  P$g,
  L$g,
  sse,
  qWc,
  zWc,
  x5,
  Z3t,
  N$g,
  AU,
  Q3t,
  KWc,
  O$g,
  YWc,
  nve,
  XWc,
  ZWc,
  Uss,
  F$g,
  B$g,
  Mbn,
  QWc,
  ose,
  JWc,
  eGc,
  U$g,
  M9e,
  tGc,
  $ss,
  wYe,
  zki,
  Dbn,
  $$g,
  Kki,
  Yki,
  nGc,
  iGc,
  rGc,
  sGc,
  oGc,
  H$g,
  W$g,
  G$g,
  j$g,
  V$g,
  q$g,
  Pbn,
  Lbn,
  fue,
  kY,
  Nbn,
  z$g,
  K$g,
  Y$g,
  Hss,
  Wss,
  X$g,
  Z$g,
  Q$g,
  aGc,
  J$g,
  eHg,
  tHg,
  ive,
  D9e,
  J3t,
  nHg,
  iHg,
  cGc,
  lGc,
  Gss,
  uGc,
  jss,
  Vss,
  qss,
  zss,
  Kss,
  Xki,
  Qgt,
  Obn,
  rHg,
  Fbn,
  sHg,
  Zki,
  oHg,
  Jgt,
  aHg,
  cHg,
  lHg,
  P9e,
  Bbn,
  dGc,
  hGc,
  pGc,
  eft = W({
    "editorColors.js"() {
      "use strict";

      I(), ut(), Tm(), HP(), SYe(), qki(), Fh = Nt("editor.background", {
        light: "#ffffff",
        dark: "#1E1E1E",
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(2319, null)), l1 = Nt("editor.foreground", {
        light: "#333333",
        dark: "#BBBBBB",
        hcDark: Ri.white,
        hcLight: pd
      }, k(2320, null)), A$g = Nt("editorStickyScroll.background", Fh, k(2321, null)), R$g = Nt("editorStickyScrollHover.background", {
        dark: "#2A2D2E",
        light: "#F0F0F0",
        hcDark: null,
        hcLight: Ri.fromHex("#0F4A85").transparent(.1)
      }, k(2322, null)), M$g = Nt("editorStickyScroll.border", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(2323, null)), D$g = Nt("editorStickyScroll.shadow", R9e, k(2324, null)), B3 = Nt("editorWidget.background", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: "#0C141F",
        hcLight: Ri.white
      }, k(2325, null)), kYe = Nt("editorWidget.foreground", pd, k(2326, null)), Rbn = Nt("editorWidget.border", {
        dark: "#454545",
        light: "#C8C8C8",
        hcDark: hc,
        hcLight: hc
      }, k(2327, null)), P$g = Nt("editorWidget.resizeBorder", null, k(2328, null)), L$g = Nt("editorError.background", null, k(2329, null), !0), sse = Nt("editorError.foreground", {
        dark: "#F14C4C",
        light: "#E51400",
        hcDark: "#F48771",
        hcLight: "#B5200D"
      }, k(2330, null)), qWc = Nt("editorError.border", {
        dark: null,
        light: null,
        hcDark: Ri.fromHex("#E47777").transparent(.8),
        hcLight: "#B5200D"
      }, k(2331, null)), zWc = Nt("editorWarning.background", null, k(2332, null), !0), x5 = Nt("editorWarning.foreground", {
        dark: "#CCA700",
        light: "#BF8803",
        hcDark: "#FFD370",
        hcLight: "#895503"
      }, k(2333, null)), Z3t = Nt("editorWarning.border", {
        dark: null,
        light: null,
        hcDark: Ri.fromHex("#FFCC00").transparent(.8),
        hcLight: Ri.fromHex("#FFCC00").transparent(.8)
      }, k(2334, null)), N$g = Nt("editorInfo.background", null, k(2335, null), !0), AU = Nt("editorInfo.foreground", {
        dark: "#3794FF",
        light: "#1a85ff",
        hcDark: "#3794FF",
        hcLight: "#1a85ff"
      }, k(2336, null)), Q3t = Nt("editorInfo.border", {
        dark: null,
        light: null,
        hcDark: Ri.fromHex("#3794FF").transparent(.8),
        hcLight: "#292929"
      }, k(2337, null)), KWc = Nt("editorHint.foreground", {
        dark: Ri.fromHex("#eeeeee").transparent(.7),
        light: "#6c6c6c",
        hcDark: null,
        hcLight: null
      }, k(2338, null)), O$g = Nt("editorHint.border", {
        dark: null,
        light: null,
        hcDark: Ri.fromHex("#eeeeee").transparent(.8),
        hcLight: "#292929"
      }, k(2339, null)), YWc = Nt("editorLink.activeForeground", {
        dark: "#4E94CE",
        light: Ri.blue,
        hcDark: Ri.cyan,
        hcLight: "#292929"
      }, k(2340, null)), nve = Nt("editor.selectionBackground", {
        light: "#ADD6FF",
        dark: "#264F78",
        hcDark: "#f3f518",
        hcLight: "#0F4A85"
      }, k(2341, null)), XWc = Nt("editor.selectionForeground", {
        light: null,
        dark: null,
        hcDark: "#000000",
        hcLight: Ri.white
      }, k(2342, null)), ZWc = Nt("editor.inactiveSelectionBackground", {
        light: pa(nve, .5),
        dark: pa(nve, .5),
        hcDark: pa(nve, .7),
        hcLight: pa(nve, .5)
      }, k(2343, null), !0), Uss = Nt("editor.selectionHighlightBackground", {
        light: LWc(nve, Fh, .3, .6),
        dark: LWc(nve, Fh, .3, .6),
        hcDark: null,
        hcLight: null
      }, k(2344, null), !0), F$g = Nt("editor.selectionHighlightBorder", {
        light: null,
        dark: null,
        hcDark: qb,
        hcLight: qb
      }, k(2345, null)), B$g = Nt("editor.compositionBorder", {
        light: "#000000",
        dark: "#ffffff",
        hcLight: "#000000",
        hcDark: "#ffffff"
      }, k(2346, null)), Mbn = Nt("editor.findMatchBackground", {
        light: "#A8AC94",
        dark: "#515C6A",
        hcDark: null,
        hcLight: null
      }, k(2347, null)), QWc = Nt("editor.findMatchForeground", null, k(2348, null)), ose = Nt("editor.findMatchHighlightBackground", {
        light: "#EA5C0055",
        dark: "#EA5C0055",
        hcDark: null,
        hcLight: null
      }, k(2349, null), !0), JWc = Nt("editor.findMatchHighlightForeground", null, k(2350, null), !0), eGc = Nt("editor.findRangeHighlightBackground", {
        dark: "#3a3d4166",
        light: "#b4b4b44d",
        hcDark: null,
        hcLight: null
      }, k(2351, null), !0), U$g = Nt("editor.findMatchBorder", {
        light: null,
        dark: null,
        hcDark: qb,
        hcLight: qb
      }, k(2352, null)), M9e = Nt("editor.findMatchHighlightBorder", {
        light: null,
        dark: null,
        hcDark: qb,
        hcLight: qb
      }, k(2353, null)), tGc = Nt("editor.findRangeHighlightBorder", {
        dark: null,
        light: null,
        hcDark: pa(qb, .4),
        hcLight: pa(qb, .4)
      }, k(2354, null), !0), $ss = Nt("editor.hoverHighlightBackground", {
        light: "#ADD6FF26",
        dark: "#264f7840",
        hcDark: "#ADD6FF26",
        hcLight: null
      }, k(2355, null), !0), wYe = Nt("editorHoverWidget.background", B3, k(2356, null)), zki = Nt("editorHoverWidget.foreground", kYe, k(2357, null)), Dbn = Nt("editorHoverWidget.border", Rbn, k(2358, null)), $$g = Nt("editorHoverWidget.statusBarBackground", {
        dark: gue(wYe, .2),
        light: g2(wYe, .05),
        hcDark: B3,
        hcLight: B3
      }, k(2359, null)), Kki = Nt("editorInlayHint.foreground", {
        dark: "#969696",
        light: "#969696",
        hcDark: Ri.white,
        hcLight: Ri.black
      }, k(2360, null)), Yki = Nt("editorInlayHint.background", {
        dark: pa(rse, .1),
        light: pa(rse, .1),
        hcDark: pa(Ri.white, .1),
        hcLight: pa(rse, .1)
      }, k(2361, null)), nGc = Nt("editorInlayHint.typeForeground", Kki, k(2362, null)), iGc = Nt("editorInlayHint.typeBackground", Yki, k(2363, null)), rGc = Nt("editorInlayHint.parameterForeground", Kki, k(2364, null)), sGc = Nt("editorInlayHint.parameterBackground", Yki, k(2365, null)), oGc = Nt("editorLightBulb.foreground", {
        dark: "#FFCC00",
        light: "#DDB100",
        hcDark: "#FFCC00",
        hcLight: "#007ACC"
      }, k(2366, null)), H$g = Nt("editorLightBulbAutoFix.foreground", {
        dark: "#75BEFF",
        light: "#007ACC",
        hcDark: "#75BEFF",
        hcLight: "#007ACC"
      }, k(2367, null)), W$g = Nt("editorLightBulbAi.foreground", oGc, k(2368, null)), G$g = Nt("editor.snippetTabstopHighlightBackground", {
        dark: new Ri(new Gs(124, 124, 124, .3)),
        light: new Ri(new Gs(10, 50, 100, .2)),
        hcDark: new Ri(new Gs(124, 124, 124, .3)),
        hcLight: new Ri(new Gs(10, 50, 100, .2))
      }, k(2369, null)), j$g = Nt("editor.snippetTabstopHighlightBorder", null, k(2370, null)), V$g = Nt("editor.snippetFinalTabstopHighlightBackground", null, k(2371, null)), q$g = Nt("editor.snippetFinalTabstopHighlightBorder", {
        dark: "#525252",
        light: new Ri(new Gs(10, 50, 100, .5)),
        hcDark: "#525252",
        hcLight: "#292929"
      }, k(2372, null)), Pbn = new Ri(new Gs(155, 185, 85, .2)), Lbn = new Ri(new Gs(255, 0, 0, .2)), fue = Nt("diffEditor.insertedTextBackground", {
        dark: "#9ccc2c33",
        light: "#9ccc2c40",
        hcDark: null,
        hcLight: null
      }, k(2373, null), !0), kY = Nt("diffEditor.removedTextBackground", {
        dark: "#ff000033",
        light: "#ff000033",
        hcDark: null,
        hcLight: null
      }, k(2374, null), !0), Nbn = Nt("diffEditor.insertedLineBackground", {
        dark: Pbn,
        light: Pbn,
        hcDark: null,
        hcLight: null
      }, k(2375, null), !0), z$g = Nt("diffEditor.removedLineBackground", {
        dark: Lbn,
        light: Lbn,
        hcDark: null,
        hcLight: null
      }, k(2376, null), !0), K$g = Nt("diffEditorGutter.insertedLineBackground", null, k(2377, null)), Y$g = Nt("diffEditorGutter.removedLineBackground", null, k(2378, null)), Hss = Nt("diffEditorOverview.insertedForeground", null, k(2379, null)), Wss = Nt("diffEditorOverview.removedForeground", null, k(2380, null)), X$g = Nt("diffEditor.insertedTextBorder", {
        dark: null,
        light: null,
        hcDark: "#33ff2eff",
        hcLight: "#374E06"
      }, k(2381, null)), Z$g = Nt("diffEditor.removedTextBorder", {
        dark: null,
        light: null,
        hcDark: "#FF008F",
        hcLight: "#AD0707"
      }, k(2382, null)), Q$g = Nt("diffEditor.border", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(2383, null)), aGc = Nt("diffEditor.diagonalFill", {
        dark: "#cccccc33",
        light: "#22222233",
        hcDark: null,
        hcLight: null
      }, k(2384, null)), J$g = Nt("diffEditor.unchangedRegionBackground", "sideBar.background", k(2385, null)), eHg = Nt("diffEditor.unchangedRegionForeground", "foreground", k(2386, null)), tHg = Nt("diffEditor.unchangedCodeBackground", {
        dark: "#74747429",
        light: "#b8b8b829",
        hcDark: null,
        hcLight: null
      }, k(2387, null)), ive = Nt("widget.shadow", {
        dark: pa(Ri.black, .36),
        light: pa(Ri.black, .16),
        hcDark: null,
        hcLight: null
      }, k(2388, null)), D9e = Nt("widget.border", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(2389, null)), J3t = Nt("toolbar.hoverBackground", {
        dark: "#5a5d5e50",
        light: "#b8b8b850",
        hcDark: null,
        hcLight: null
      }, k(2390, null)), nHg = Nt("toolbar.hoverOutline", {
        dark: null,
        light: null,
        hcDark: qb,
        hcLight: qb
      }, k(2391, null)), iHg = Nt("toolbar.activeBackground", {
        dark: gue(J3t, .1),
        light: g2(J3t, .1),
        hcDark: null,
        hcLight: null
      }, k(2392, null)), cGc = Nt("breadcrumb.foreground", pa(pd, .8), k(2393, null)), lGc = Nt("breadcrumb.background", Fh, k(2394, null)), Gss = Nt("breadcrumb.focusForeground", {
        light: g2(pd, .2),
        dark: gue(pd, .1),
        hcDark: gue(pd, .1),
        hcLight: gue(pd, .1)
      }, k(2395, null)), uGc = Nt("breadcrumb.activeSelectionForeground", {
        light: g2(pd, .2),
        dark: gue(pd, .1),
        hcDark: gue(pd, .1),
        hcLight: gue(pd, .1)
      }, k(2396, null)), jss = Nt("breadcrumbPicker.background", B3, k(2397, null)), Vss = .5, qss = Ri.fromHex("#40C8AE").transparent(Vss), zss = Ri.fromHex("#40A6FF").transparent(Vss), Kss = Ri.fromHex("#606060").transparent(.4), Xki = .4, Qgt = 1, Obn = Nt("merge.currentHeaderBackground", {
        dark: qss,
        light: qss,
        hcDark: null,
        hcLight: null
      }, k(2398, null), !0), rHg = Nt("merge.currentContentBackground", pa(Obn, Xki), k(2399, null), !0), Fbn = Nt("merge.incomingHeaderBackground", {
        dark: zss,
        light: zss,
        hcDark: null,
        hcLight: null
      }, k(2400, null), !0), sHg = Nt("merge.incomingContentBackground", pa(Fbn, Xki), k(2401, null), !0), Zki = Nt("merge.commonHeaderBackground", {
        dark: Kss,
        light: Kss,
        hcDark: null,
        hcLight: null
      }, k(2402, null), !0), oHg = Nt("merge.commonContentBackground", pa(Zki, Xki), k(2403, null), !0), Jgt = Nt("merge.border", {
        dark: null,
        light: null,
        hcDark: "#C3DF6F",
        hcLight: "#007ACC"
      }, k(2404, null)), aHg = Nt("editorOverviewRuler.currentContentForeground", {
        dark: pa(Obn, Qgt),
        light: pa(Obn, Qgt),
        hcDark: Jgt,
        hcLight: Jgt
      }, k(2405, null)), cHg = Nt("editorOverviewRuler.incomingContentForeground", {
        dark: pa(Fbn, Qgt),
        light: pa(Fbn, Qgt),
        hcDark: Jgt,
        hcLight: Jgt
      }, k(2406, null)), lHg = Nt("editorOverviewRuler.commonContentForeground", {
        dark: pa(Zki, Qgt),
        light: pa(Zki, Qgt),
        hcDark: Jgt,
        hcLight: Jgt
      }, k(2407, null)), P9e = Nt("editorOverviewRuler.findMatchForeground", {
        dark: "#d186167e",
        light: "#d186167e",
        hcDark: "#AB5A00",
        hcLight: "#AB5A00"
      }, k(2408, null), !0), Bbn = Nt("editorOverviewRuler.selectionHighlightForeground", "#A0A0A0CC", k(2409, null), !0), dGc = Nt("problemsErrorIcon.foreground", sse, k(2410, null)), hGc = Nt("problemsWarningIcon.foreground", x5, k(2411, null)), pGc = Nt("problemsInfoIcon.foreground", AU, k(2412, null));
    }
  }),
  eBt,
  Ubn,
  Yss,
  mGc,
  gGc,
  fGc,
  vGc,
  _Gc,
  uHg,
  dHg,
  hHg,
  bGc = W({
    "minimapColors.js"() {
      "use strict";

      I(), ut(), Tm(), HP(), eft(), qki(), eBt = Nt("minimap.findMatchHighlight", {
        light: "#d18616",
        dark: "#d18616",
        hcDark: "#AB5A00",
        hcLight: "#0F4A85"
      }, k(2501, null), !0), Ubn = Nt("minimap.selectionOccurrenceHighlight", {
        light: "#c9c9c9",
        dark: "#676767",
        hcDark: "#ffffff",
        hcLight: "#0F4A85"
      }, k(2502, null), !0), Yss = Nt("minimap.selectionHighlight", {
        light: "#ADD6FF",
        dark: "#264F78",
        hcDark: "#ffffff",
        hcLight: "#0F4A85"
      }, k(2503, null), !0), mGc = Nt("minimap.infoHighlight", {
        dark: AU,
        light: AU,
        hcDark: Q3t,
        hcLight: Q3t
      }, k(2504, null)), gGc = Nt("minimap.warningHighlight", {
        dark: x5,
        light: x5,
        hcDark: Z3t,
        hcLight: Z3t
      }, k(2505, null)), fGc = Nt("minimap.errorHighlight", {
        dark: new Ri(new Gs(255, 18, 18, .7)),
        light: new Ri(new Gs(255, 18, 18, .7)),
        hcDark: new Ri(new Gs(255, 50, 50, 1)),
        hcLight: "#B5200D"
      }, k(2506, null)), vGc = Nt("minimap.background", null, k(2507, null)), _Gc = Nt("minimap.foregroundOpacity", Ri.fromHex("#000f"), k(2508, null)), uHg = Nt("minimapSlider.background", pa(Ygt, .5), k(2509, null)), dHg = Nt("minimapSlider.hoverBackground", pa(Xgt, .5), k(2510, null)), hHg = Nt("minimapSlider.activeBackground", pa(Zgt, .5), k(2511, null));
    }
  }),
  pHg,
  mHg,
  tBt,
  yGc,
  SGc,
  gHg,
  wMe,
  kGc,
  fHg = W({
    "chartsColors.js"() {
      "use strict";

      I(), ut(), HP(), SYe(), eft(), bGc(), pHg = Nt("charts.foreground", pd, k(2311, null)), mHg = Nt("charts.lines", pa(pd, .5), k(2312, null)), tBt = Nt("charts.red", sse, k(2313, null)), yGc = Nt("charts.blue", AU, k(2314, null)), SGc = Nt("charts.yellow", x5, k(2315, null)), gHg = Nt("charts.orange", eBt, k(2316, null)), wMe = Nt("charts.green", {
        dark: "#89D185",
        light: "#388A34",
        hcDark: "#89D185",
        hcLight: "#374e06"
      }, k(2317, null)), kGc = Nt("charts.purple", {
        dark: "#B180D7",
        light: "#652D90",
        hcDark: "#B180D7",
        hcLight: "#652D90"
      }, k(2318, null));
    }
  }),
  L9e,
  CYe,
  WCe,
  tft,
  wGc,
  TYe,
  nft,
  CGc,
  TGc,
  EGc,
  IGc,
  xGc,
  AGc,
  RGc,
  Xss,
  Zss,
  Qss,
  ift,
  MGc,
  $bn,
  EYe,
  vue,
  Jss,
  pee,
  rft,
  DGc,
  eos,
  nBt,
  PGc,
  iBt,
  LGc,
  NGc,
  OGc,
  FGc,
  BGc,
  UGc,
  tos,
  vHg,
  nos,
  ios,
  _Hg,
  $Gc,
  HGc,
  WGc,
  GGc,
  jGc = W({
    "inputColors.js"() {
      "use strict";

      I(), ut(), Tm(), HP(), SYe(), eft(), L9e = Nt("input.background", {
        dark: "#3C3C3C",
        light: Ri.white,
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(2413, null)), CYe = Nt("input.foreground", pd, k(2414, null)), WCe = Nt("input.border", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(2415, null)), tft = Nt("inputOption.activeBorder", {
        dark: "#007ACC",
        light: "#007ACC",
        hcDark: hc,
        hcLight: hc
      }, k(2416, null)), wGc = Nt("inputOption.hoverBackground", {
        dark: "#5a5d5e80",
        light: "#b8b8b850",
        hcDark: null,
        hcLight: null
      }, k(2417, null)), TYe = Nt("inputOption.activeBackground", {
        dark: pa(cN, .4),
        light: pa(cN, .2),
        hcDark: Ri.transparent,
        hcLight: Ri.transparent
      }, k(2418, null)), nft = Nt("inputOption.activeForeground", {
        dark: Ri.white,
        light: Ri.black,
        hcDark: pd,
        hcLight: pd
      }, k(2419, null)), CGc = Nt("input.placeholderForeground", {
        light: pa(pd, .5),
        dark: pa(pd, .5),
        hcDark: pa(pd, .7),
        hcLight: pa(pd, .7)
      }, k(2420, null)), TGc = Nt("inputValidation.infoBackground", {
        dark: "#063B49",
        light: "#D6ECF2",
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(2421, null)), EGc = Nt("inputValidation.infoForeground", {
        dark: null,
        light: null,
        hcDark: null,
        hcLight: pd
      }, k(2422, null)), IGc = Nt("inputValidation.infoBorder", {
        dark: "#007acc",
        light: "#007acc",
        hcDark: hc,
        hcLight: hc
      }, k(2423, null)), xGc = Nt("inputValidation.warningBackground", {
        dark: "#352A05",
        light: "#F6F5D2",
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(2424, null)), AGc = Nt("inputValidation.warningForeground", {
        dark: null,
        light: null,
        hcDark: null,
        hcLight: pd
      }, k(2425, null)), RGc = Nt("inputValidation.warningBorder", {
        dark: "#B89500",
        light: "#B89500",
        hcDark: hc,
        hcLight: hc
      }, k(2426, null)), Xss = Nt("inputValidation.errorBackground", {
        dark: "#5A1D1D",
        light: "#F2DEDE",
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(2427, null)), Zss = Nt("inputValidation.errorForeground", {
        dark: null,
        light: null,
        hcDark: null,
        hcLight: pd
      }, k(2428, null)), Qss = Nt("inputValidation.errorBorder", {
        dark: "#BE1100",
        light: "#BE1100",
        hcDark: hc,
        hcLight: hc
      }, k(2429, null)), ift = Nt("dropdown.background", {
        dark: "#3C3C3C",
        light: Ri.white,
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(2430, null)), MGc = Nt("dropdown.listBackground", {
        dark: null,
        light: null,
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(2431, null)), $bn = Nt("dropdown.foreground", {
        dark: "#F0F0F0",
        light: pd,
        hcDark: Ri.white,
        hcLight: pd
      }, k(2432, null)), EYe = Nt("dropdown.border", {
        dark: ift,
        light: "#CECECE",
        hcDark: hc,
        hcLight: hc
      }, k(2433, null)), vue = Nt("button.foreground", Ri.white, k(2434, null)), Jss = Nt("button.separator", pa(vue, .4), k(2435, null)), pee = Nt("button.background", {
        dark: "#0E639C",
        light: "#007ACC",
        hcDark: null,
        hcLight: "#0F4A85"
      }, k(2436, null)), rft = Nt("button.hoverBackground", {
        dark: gue(pee, .2),
        light: g2(pee, .2),
        hcDark: pee,
        hcLight: pee
      }, k(2437, null)), DGc = Nt("button.border", hc, k(2438, null)), eos = Nt("button.secondaryForeground", {
        dark: Ri.white,
        light: Ri.white,
        hcDark: Ri.white,
        hcLight: pd
      }, k(2439, null)), nBt = Nt("button.secondaryBackground", {
        dark: "#3A3D41",
        light: "#5F6A79",
        hcDark: null,
        hcLight: Ri.white
      }, k(2440, null)), PGc = Nt("button.secondaryHoverBackground", {
        dark: gue(nBt, .2),
        light: g2(nBt, .2),
        hcDark: null,
        hcLight: null
      }, k(2441, null)), iBt = Nt("radio.activeForeground", nft, k(2442, null)), LGc = Nt("radio.activeBackground", TYe, k(2443, null)), NGc = Nt("radio.activeBorder", tft, k(2444, null)), OGc = Nt("radio.inactiveForeground", null, k(2445, null)), FGc = Nt("radio.inactiveBackground", null, k(2446, null)), BGc = Nt("radio.inactiveBorder", {
        light: pa(iBt, .2),
        dark: pa(iBt, .2),
        hcDark: pa(iBt, .4),
        hcLight: pa(iBt, .2)
      }, k(2447, null)), UGc = Nt("radio.inactiveHoverBackground", wGc, k(2448, null)), tos = Nt("checkbox.background", ift, k(2449, null)), vHg = Nt("checkbox.selectBackground", B3, k(2450, null)), nos = Nt("checkbox.foreground", $bn, k(2451, null)), ios = Nt("checkbox.border", EYe, k(2452, null)), _Hg = Nt("checkbox.selectBorder", X3t, k(2453, null)), $Gc = Nt("keybindingLabel.background", {
        dark: new Ri(new Gs(128, 128, 128, .17)),
        light: new Ri(new Gs(221, 221, 221, .4)),
        hcDark: Ri.transparent,
        hcLight: Ri.transparent
      }, k(2454, null)), HGc = Nt("keybindingLabel.foreground", {
        dark: Ri.fromHex("#CCCCCC"),
        light: Ri.fromHex("#555555"),
        hcDark: Ri.white,
        hcLight: pd
      }, k(2455, null)), WGc = Nt("keybindingLabel.border", {
        dark: new Ri(new Gs(51, 51, 51, .6)),
        light: new Ri(new Gs(204, 204, 204, .4)),
        hcDark: new Ri(new Gs(111, 195, 223)),
        hcLight: hc
      }, k(2456, null)), GGc = Nt("keybindingLabel.bottomBorder", {
        dark: new Ri(new Gs(68, 68, 68, .6)),
        light: new Ri(new Gs(187, 187, 187, .4)),
        hcDark: new Ri(new Gs(111, 195, 223)),
        hcLight: pd
      }, k(2457, null));
    }
  }),
  sft,
  rBt,
  sBt,
  VGc,
  wY,
  CMe,
  ros,
  WW,
  sos,
  qGc,
  oos,
  zGc,
  TMe,
  oBt,
  aos,
  KGc,
  oft,
  YGc,
  XGc,
  N9e,
  Hbn,
  ZGc,
  QGc,
  JGc,
  ejc,
  tjc,
  njc,
  cos,
  Wbn,
  ijc,
  rjc,
  Qki,
  bHg,
  sjc,
  yHg,
  SHg,
  los = W({
    "listColors.js"() {
      "use strict";

      I(), ut(), Tm(), HP(), SYe(), eft(), sft = Nt("list.focusBackground", null, k(2458, null)), rBt = Nt("list.focusForeground", null, k(2459, null)), sBt = Nt("list.focusOutline", {
        dark: cN,
        light: cN,
        hcDark: qb,
        hcLight: qb
      }, k(2460, null)), VGc = Nt("list.focusAndSelectionOutline", null, k(2461, null)), wY = Nt("list.activeSelectionBackground", {
        dark: "#04395E",
        light: "#0060C0",
        hcDark: null,
        hcLight: Ri.fromHex("#0F4A85").transparent(.1)
      }, k(2462, null)), CMe = Nt("list.activeSelectionForeground", {
        dark: Ri.white,
        light: Ri.white,
        hcDark: null,
        hcLight: null
      }, k(2463, null)), ros = Nt("list.activeSelectionIconForeground", null, k(2464, null)), WW = Nt("list.inactiveSelectionBackground", {
        dark: "#37373D",
        light: "#E4E6F1",
        hcDark: null,
        hcLight: Ri.fromHex("#0F4A85").transparent(.1)
      }, k(2465, null)), sos = Nt("list.inactiveSelectionForeground", null, k(2466, null)), qGc = Nt("list.inactiveSelectionIconForeground", null, k(2467, null)), oos = Nt("list.inactiveFocusBackground", null, k(2468, null)), zGc = Nt("list.inactiveFocusOutline", null, k(2469, null)), TMe = Nt("list.hoverBackground", {
        dark: "#2A2D2E",
        light: "#F0F0F0",
        hcDark: Ri.white.transparent(.1),
        hcLight: Ri.fromHex("#0F4A85").transparent(.1)
      }, k(2470, null)), oBt = Nt("list.hoverForeground", null, k(2471, null)), aos = Nt("list.dropBackground", {
        dark: "#062F4A",
        light: "#D6EBFF",
        hcDark: null,
        hcLight: null
      }, k(2472, null)), KGc = Nt("list.dropBetweenBackground", {
        dark: X3t,
        light: X3t,
        hcDark: null,
        hcLight: null
      }, k(2473, null)), oft = Nt("list.highlightForeground", {
        dark: "#2AAAFF",
        light: "#0066BF",
        hcDark: cN,
        hcLight: cN
      }, k(2474, null)), YGc = Nt("list.focusHighlightForeground", {
        dark: oft,
        light: Ebn(wY, oft, "#BBE7FF"),
        hcDark: oft,
        hcLight: oft
      }, k(2475, null)), XGc = Nt("list.invalidItemForeground", {
        dark: "#B89500",
        light: "#B89500",
        hcDark: "#B89500",
        hcLight: "#B5200D"
      }, k(2476, null)), N9e = Nt("list.errorForeground", {
        dark: "#F88070",
        light: "#B01011",
        hcDark: null,
        hcLight: null
      }, k(2477, null)), Hbn = Nt("list.warningForeground", {
        dark: "#CCA700",
        light: "#855F00",
        hcDark: null,
        hcLight: null
      }, k(2478, null)), ZGc = Nt("listFilterWidget.background", {
        light: g2(B3, 0),
        dark: gue(B3, 0),
        hcDark: B3,
        hcLight: B3
      }, k(2479, null)), QGc = Nt("listFilterWidget.outline", {
        dark: Ri.transparent,
        light: Ri.transparent,
        hcDark: "#f38518",
        hcLight: "#007ACC"
      }, k(2480, null)), JGc = Nt("listFilterWidget.noMatchesOutline", {
        dark: "#BE1100",
        light: "#BE1100",
        hcDark: hc,
        hcLight: hc
      }, k(2481, null)), ejc = Nt("listFilterWidget.shadow", ive, k(2482, null)), tjc = Nt("list.filterMatchBackground", {
        dark: ose,
        light: ose,
        hcDark: null,
        hcLight: null
      }, k(2483, null)), njc = Nt("list.filterMatchBorder", {
        dark: M9e,
        light: M9e,
        hcDark: hc,
        hcLight: qb
      }, k(2484, null)), cos = Nt("list.deemphasizedForeground", {
        dark: "#8C8C8C",
        light: "#8E8E90",
        hcDark: "#A7A8A9",
        hcLight: "#666666"
      }, k(2485, null)), Wbn = Nt("tree.indentGuidesStroke", {
        dark: "#585858",
        light: "#a9a9a9",
        hcDark: "#a9a9a9",
        hcLight: "#a5a5a5"
      }, k(2486, null)), ijc = Nt("tree.inactiveIndentGuidesStroke", pa(Wbn, .4), k(2487, null)), rjc = Nt("tree.tableColumnsBorder", {
        dark: "#CCCCCC20",
        light: "#61616120",
        hcDark: null,
        hcLight: null
      }, k(2488, null)), Qki = Nt("tree.tableOddRowsBackground", {
        dark: pa(pd, .04),
        light: pa(pd, .04),
        hcDark: null,
        hcLight: null
      }, k(2489, null)), bHg = Nt("editorActionList.background", B3, k(2490, null)), sjc = Nt("editorActionList.foreground", kYe, k(2491, null)), yHg = Nt("editorActionList.focusForeground", CMe, k(2492, null)), SHg = Nt("editorActionList.focusBackground", wY, k(2493, null));
    }
  }),
  ojc,
  ajc,
  cjc,
  ljc,
  ujc,
  djc,
  hjc,
  kHg = W({
    "menuColors.js"() {
      "use strict";

      I(), ut(), HP(), SYe(), jGc(), los(), ojc = Nt("menu.border", {
        dark: null,
        light: null,
        hcDark: hc,
        hcLight: hc
      }, k(2494, null)), ajc = Nt("menu.foreground", $bn, k(2495, null)), cjc = Nt("menu.background", ift, k(2496, null)), ljc = Nt("menu.selectionForeground", CMe, k(2497, null)), ujc = Nt("menu.selectionBackground", wY, k(2498, null)), djc = Nt("menu.selectionBorder", {
        dark: null,
        light: null,
        hcDark: qb,
        hcLight: qb
      }, k(2499, null)), hjc = Nt("menu.separatorBackground", {
        dark: "#606060",
        light: "#D4D4D4",
        hcDark: hc,
        hcLight: hc
      }, k(2500, null));
    }
  }),
  uos,
  pjc,
  mjc,
  dos,
  gjc,
  hos,
  aBt,
  Jki,
  cBt,
  wHg = W({
    "quickpickColors.js"() {
      "use strict";

      I(), ut(), Tm(), HP(), eft(), los(), uos = Nt("quickInput.background", B3, k(2527, null)), pjc = Nt("quickInput.foreground", kYe, k(2528, null)), mjc = Nt("quickInputTitle.background", {
        dark: new Ri(new Gs(255, 255, 255, .105)),
        light: new Ri(new Gs(0, 0, 0, .06)),
        hcDark: "#000000",
        hcLight: Ri.white
      }, k(2529, null)), dos = Nt("pickerGroup.foreground", {
        dark: "#3794FF",
        light: "#0066BF",
        hcDark: Ri.white,
        hcLight: "#0F4A85"
      }, k(2530, null)), gjc = Nt("pickerGroup.border", {
        dark: "#3F3F46",
        light: "#CCCEDB",
        hcDark: Ri.white,
        hcLight: "#0F4A85"
      }, k(2531, null)), hos = Nt("quickInput.list.focusBackground", null, "", void 0, k(2532, null)), aBt = Nt("quickInputList.focusForeground", CMe, k(2533, null)), Jki = Nt("quickInputList.focusIconForeground", ros, k(2534, null)), cBt = Nt("quickInputList.focusBackground", {
        dark: Tbn(hos, wY),
        light: Tbn(hos, wY),
        hcDark: null,
        hcLight: null
      }, k(2535, null));
    }
  }),
  CHg,
  THg,
  EHg,
  IHg = W({
    "searchColors.js"() {
      "use strict";

      I(), ut(), HP(), SYe(), eft(), CHg = Nt("search.resultsInfoForeground", {
        light: pd,
        dark: pa(pd, .65),
        hcDark: pd,
        hcLight: pd
      }, k(2536, null)), THg = Nt("searchEditor.findMatchBackground", {
        light: pa(ose, .66),
        dark: pa(ose, .66),
        hcDark: ose,
        hcLight: ose
      }, k(2537, null)), EHg = Nt("searchEditor.findMatchBorder", {
        light: pa(M9e, .66),
        dark: pa(M9e, .66),
        hcDark: M9e,
        hcLight: M9e
      }, k(2538, null));
    }
  }),
  oc = W({
    "colorRegistry.js"() {
      "use strict";

      I(), HP(), SYe(), fHg(), eft(), jGc(), los(), kHg(), bGc(), qki(), wHg(), IHg();
    }
  });