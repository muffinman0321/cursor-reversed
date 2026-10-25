var Iai,
  xai,
  AZd,
  t_n,
  n_n,
  LKo,
  OKo,
  iB = L({
    "colorUtils.js"() {
      "use strict";

      E(), gE(), Xn(), pb(), qt(), hW(), To(), Lt(), Ve(), Iai = {
        ColorContribution: "base.contributions.colors"
      }, xai = "default", AZd = class extends at {
        constructor() {
          super(), this._onDidChangeSchema = this._register(new Ze()), this.onDidChangeSchema = this._onDidChangeSchema.event, this.colorSchema = {
            type: "object",
            properties: {}
          }, this.colorReferenceSchema = {
            type: "string",
            enum: [],
            enumDescriptions: []
          }, this.colorsById = {};
        }
        notifyThemeUpdate(t) {
          for (const e of Object.keys(this.colorsById)) {
            const n = t.getColor(e);
            n && (this.colorSchema.properties[e].oneOf[0].defaultSnippets[0].body = `\${1:${hs.Format.CSS.formatHexA(n, !0)}}`);
          }
          this._onDidChangeSchema.fire();
        }
        registerColor(t, e, n, i = !1, r) {
          if (this.colorsById[t]) return t;
          const o = {
            id: t,
            description: n,
            defaults: e,
            needsTransparency: i,
            deprecationMessage: r
          };
          this.colorsById[t] = o;
          const a = {
            type: "string",
            format: "color-hex",
            defaultSnippets: [{
              body: "${1:#ff0000}"
            }]
          };
          return r && (a.deprecationMessage = r), i && (a.pattern = "^#(?:(?<rgba>[0-9a-fA-f]{3}[0-9a-eA-E])|(?:[0-9a-fA-F]{6}(?:(?![fF]{2})(?:[0-9a-fA-F]{2}))))?$", a.patternErrorMessage = D(2539, null)), this.colorSchema.properties[t] = {
            description: n,
            oneOf: [a, {
              type: "string",
              const: xai,
              description: D(2540, null)
            }]
          }, this.colorReferenceSchema.enum.push(t), this.colorReferenceSchema.enumDescriptions.push(n), this._onDidChangeSchema.fire(), t;
        }
        deregisterColor(t) {
          delete this.colorsById[t], delete this.colorSchema.properties[t];
          const e = this.colorReferenceSchema.enum.indexOf(t);
          e !== -1 && (this.colorReferenceSchema.enum.splice(e, 1), this.colorReferenceSchema.enumDescriptions.splice(e, 1)), this._onDidChangeSchema.fire();
        }
        getColors() {
          return Object.keys(this.colorsById).map(t => this.colorsById[t]);
        }
        resolveDefaultColor(t, e) {
          const n = this.colorsById[t];
          if (n?.defaults) {
            const i = Oc1(n.defaults) ? n.defaults[e.type] : n.defaults;
            return b6e(i, e);
          }
        }
        getColorSchema() {
          return this.colorSchema;
        }
        getColorReferenceSchema() {
          return this.colorReferenceSchema;
        }
        toString() {
          const t = (e, n) => {
            const i = e.indexOf(".") === -1 ? 0 : 1,
              r = n.indexOf(".") === -1 ? 0 : 1;
            return i !== r ? i - r : e.localeCompare(n);
          };
          return Object.keys(this.colorsById).sort(t).map(e => `- \`${e}\`: ${this.colorsById[e].description}`).join(`
`);
        }
      }, t_n = new AZd(), Ui.add(Iai.ColorContribution, t_n), n_n = "vscode://schemas/workbench-colors", LKo = Ui.as(w8.JSONContribution), LKo.registerSchema(n_n, t_n.getColorSchema()), OKo = new Wu(() => LKo.notifySchemaChanged(n_n), 200), t_n.onDidChangeSchema(() => {
        OKo.isScheduled() || OKo.schedule();
      });
    }
  }),
  V_,
  RZd,
  FKo,
  PZd,
  i_n,
  rhe,
  Id,
  xk,
  MZd,
  P7t,
  Uc1,
  jc1,
  $c1,
  Hc1,
  Wc1,
  Gc1,
  qc1,
  dnt = L({
    "baseColors.js"() {
      "use strict";

      E(), Lt(), pb(), iB(), V_ = bn("foreground", {
        dark: "#CCCCCC",
        light: "#616161",
        hcDark: "#FFFFFF",
        hcLight: "#292929"
      }, D(2294, null)), RZd = bn("disabledForeground", {
        dark: "#CCCCCC80",
        light: "#61616180",
        hcDark: "#A5A5A5",
        hcLight: "#7F7F7F"
      }, D(2295, null)), FKo = bn("errorForeground", {
        dark: "#F48771",
        light: "#A1260D",
        hcDark: "#F48771",
        hcLight: "#B5200D"
      }, D(2296, null)), PZd = bn("descriptionForeground", {
        light: "#717171",
        dark: lu(V_, .7),
        hcDark: lu(V_, .7),
        hcLight: lu(V_, .7)
      }, D(2297, null)), i_n = bn("icon.foreground", {
        dark: "#C5C5C5",
        light: "#424242",
        hcDark: "#FFFFFF",
        hcLight: "#292929"
      }, D(2298, null)), rhe = bn("focusBorder", {
        dark: "#007FD4",
        light: "#0090F1",
        hcDark: "#F38518",
        hcLight: "#006BBD"
      }, D(2299, null)), Id = bn("contrastBorder", {
        light: null,
        dark: null,
        hcDark: "#6FC3DF",
        hcLight: "#0F4A85"
      }, D(2300, null)), xk = bn("contrastActiveBorder", {
        light: null,
        dark: null,
        hcDark: rhe,
        hcLight: rhe
      }, D(2301, null)), MZd = bn("selection.background", null, D(2302, null)), P7t = bn("textLink.foreground", {
        light: "#006AB1",
        dark: "#3794FF",
        hcDark: "#21A6FF",
        hcLight: "#0F4A85"
      }, D(2303, null)), Uc1 = bn("textLink.activeForeground", {
        light: "#006AB1",
        dark: "#3794FF",
        hcDark: "#21A6FF",
        hcLight: "#0F4A85"
      }, D(2304, null)), jc1 = bn("textSeparator.foreground", {
        light: "#0000002e",
        dark: "#ffffff2e",
        hcDark: hs.black,
        hcLight: "#292929"
      }, D(2305, null)), $c1 = bn("textPreformat.foreground", {
        light: "#A31515",
        dark: "#D7BA7D",
        hcDark: "#000000",
        hcLight: "#FFFFFF"
      }, D(2306, null)), Hc1 = bn("textPreformat.background", {
        light: "#0000001A",
        dark: "#FFFFFF1A",
        hcDark: "#FFFFFF",
        hcLight: "#09345f"
      }, D(2307, null)), Wc1 = bn("textBlockQuote.background", {
        light: "#f2f2f2",
        dark: "#222222",
        hcDark: null,
        hcLight: "#F2F2F2"
      }, D(2308, null)), Gc1 = bn("textBlockQuote.border", {
        light: "#007acc80",
        dark: "#007acc80",
        hcDark: hs.white,
        hcLight: "#292929"
      }, D(2309, null)), qc1 = bn("textCodeBlock.background", {
        light: "#dcdcdc66",
        dark: "#0a0a0a66",
        hcDark: hs.black,
        hcLight: "#F2F2F2"
      }, D(2310, null));
    }
  }),
  zc1,
  hnt,
  Aai,
  Vc1,
  Kc1,
  Yc1,
  Xc1,
  oHe,
  M7t,
  D7t,
  N7t,
  DZd,
  Qc1,
  Zc1,
  Jc1,
  Rai = L({
    "miscColors.js"() {
      "use strict";

      E(), Lt(), pb(), iB(), dnt(), zc1 = bn("sash.hoverBorder", rhe, D(2512, null)), hnt = bn("badge.background", {
        dark: "#4D4D4D",
        light: "#C4C4C4",
        hcDark: hs.black,
        hcLight: "#0F4A85"
      }, D(2513, null)), Aai = bn("badge.foreground", {
        dark: hs.white,
        light: "#333",
        hcDark: hs.white,
        hcLight: hs.white
      }, D(2514, null)), Vc1 = bn("activityWarningBadge.foreground", {
        dark: hs.black.lighten(.2),
        light: hs.white,
        hcDark: null,
        hcLight: hs.black.lighten(.2)
      }, D(2515, null)), Kc1 = bn("activityWarningBadge.background", {
        dark: "#CCA700",
        light: "#BF8803",
        hcDark: null,
        hcLight: "#CCA700"
      }, D(2516, null)), Yc1 = bn("activityErrorBadge.foreground", {
        dark: hs.black.lighten(.2),
        light: hs.white,
        hcDark: null,
        hcLight: hs.black.lighten(.2)
      }, D(2517, null)), Xc1 = bn("activityErrorBadge.background", {
        dark: "#F14C4C",
        light: "#E51400",
        hcDark: null,
        hcLight: "#F14C4C"
      }, D(2518, null)), oHe = bn("scrollbar.shadow", {
        dark: "#000000",
        light: "#DDDDDD",
        hcDark: null,
        hcLight: null
      }, D(2519, null)), M7t = bn("scrollbarSlider.background", {
        dark: hs.fromHex("#797979").transparent(.4),
        light: hs.fromHex("#646464").transparent(.4),
        hcDark: lu(Id, .6),
        hcLight: lu(Id, .4)
      }, D(2520, null)), D7t = bn("scrollbarSlider.hoverBackground", {
        dark: hs.fromHex("#646464").transparent(.7),
        light: hs.fromHex("#646464").transparent(.7),
        hcDark: lu(Id, .8),
        hcLight: lu(Id, .8)
      }, D(2521, null)), N7t = bn("scrollbarSlider.activeBackground", {
        dark: hs.fromHex("#BFBFBF").transparent(.4),
        light: hs.fromHex("#000000").transparent(.6),
        hcDark: Id,
        hcLight: Id
      }, D(2522, null)), DZd = bn("progressBar.background", {
        dark: hs.fromHex("#0E70C0"),
        light: hs.fromHex("#0E70C0"),
        hcDark: Id,
        hcLight: Id
      }, D(2523, null)), Qc1 = bn("chart.line", {
        dark: "#236B8E",
        light: "#236B8E",
        hcDark: "#236B8E",
        hcLight: "#236B8E"
      }, D(2524, null)), Zc1 = bn("chart.axis", {
        dark: hs.fromHex("#BFBFBF").transparent(.4),
        light: hs.fromHex("#000000").transparent(.6),
        hcDark: Id,
        hcLight: Id
      }, D(2525, null)), Jc1 = bn("chart.guide", {
        dark: hs.fromHex("#BFBFBF").transparent(.2),
        light: hs.fromHex("#000000").transparent(.2),
        hcDark: Id,
        hcLight: Id
      }, D(2526, null));
    }
  }),
  Jk,
  bD,
  eu1,
  tu1,
  nu1,
  iu1,
  _Z,
  Vyt,
  Pai,
  ru1,
  su1,
  L7t,
  NZd,
  LZd,
  Kte,
  r_n,
  ou1,
  c0e,
  s_n,
  OZd,
  au1,
  FZd,
  y6e,
  BZd,
  UZd,
  BKo,
  lu1,
  cu1,
  Exr,
  jZd,
  u0e,
  $Zd,
  HZd,
  uu1,
  pnt,
  WZd,
  UKo,
  Mai,
  jKo,
  Ixr,
  du1,
  xxr,
  Axr,
  GZd,
  qZd,
  zZd,
  VZd,
  KZd,
  hu1,
  pu1,
  mu1,
  fu1,
  gu1,
  vu1,
  Rxr,
  Pxr,
  Kyt,
  mnt,
  Dai,
  _u1,
  bu1,
  yu1,
  YZd,
  XZd,
  Su1,
  ku1,
  wu1,
  Cu1,
  Tu1,
  Eu1,
  Iu1,
  ZAe,
  Yyt,
  Nai,
  xu1,
  Au1,
  QZd,
  ZZd,
  $Ko,
  JZd,
  HKo,
  WKo,
  GKo,
  qKo,
  zKo,
  Mxr,
  O7t,
  Lai,
  Ru1,
  Oai,
  Pu1,
  Dxr,
  Mu1,
  F7t,
  Du1,
  Nu1,
  Lu1,
  fnt,
  Fai,
  eJd,
  tJd,
  nJd,
  Xyt = L({
    "editorColors.js"() {
      "use strict";

      E(), Lt(), pb(), iB(), dnt(), Rai(), Jk = bn("editor.background", {
        light: "#ffffff",
        dark: "#1E1E1E",
        hcDark: hs.black,
        hcLight: hs.white
      }, D(2319, null)), bD = bn("editor.foreground", {
        light: "#333333",
        dark: "#BBBBBB",
        hcDark: hs.white,
        hcLight: V_
      }, D(2320, null)), eu1 = bn("editorStickyScroll.background", Jk, D(2321, null)), tu1 = bn("editorStickyScrollHover.background", {
        dark: "#2A2D2E",
        light: "#F0F0F0",
        hcDark: null,
        hcLight: hs.fromHex("#0F4A85").transparent(.1)
      }, D(2322, null)), nu1 = bn("editorStickyScroll.border", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(2323, null)), iu1 = bn("editorStickyScroll.shadow", oHe, D(2324, null)), _Z = bn("editorWidget.background", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: "#0C141F",
        hcLight: hs.white
      }, D(2325, null)), Vyt = bn("editorWidget.foreground", V_, D(2326, null)), Pai = bn("editorWidget.border", {
        dark: "#454545",
        light: "#C8C8C8",
        hcDark: Id,
        hcLight: Id
      }, D(2327, null)), ru1 = bn("editorWidget.resizeBorder", null, D(2328, null)), su1 = bn("editorError.background", null, D(2329, null), !0), L7t = bn("editorError.foreground", {
        dark: "#F14C4C",
        light: "#E51400",
        hcDark: "#F48771",
        hcLight: "#B5200D"
      }, D(2330, null)), NZd = bn("editorError.border", {
        dark: null,
        light: null,
        hcDark: hs.fromHex("#E47777").transparent(.8),
        hcLight: "#B5200D"
      }, D(2331, null)), LZd = bn("editorWarning.background", null, D(2332, null), !0), Kte = bn("editorWarning.foreground", {
        dark: "#CCA700",
        light: "#BF8803",
        hcDark: "#FFD370",
        hcLight: "#895503"
      }, D(2333, null)), r_n = bn("editorWarning.border", {
        dark: null,
        light: null,
        hcDark: hs.fromHex("#FFCC00").transparent(.8),
        hcLight: hs.fromHex("#FFCC00").transparent(.8)
      }, D(2334, null)), ou1 = bn("editorInfo.background", null, D(2335, null), !0), c0e = bn("editorInfo.foreground", {
        dark: "#3794FF",
        light: "#1a85ff",
        hcDark: "#3794FF",
        hcLight: "#1a85ff"
      }, D(2336, null)), s_n = bn("editorInfo.border", {
        dark: null,
        light: null,
        hcDark: hs.fromHex("#3794FF").transparent(.8),
        hcLight: "#292929"
      }, D(2337, null)), OZd = bn("editorHint.foreground", {
        dark: hs.fromHex("#eeeeee").transparent(.7),
        light: "#6c6c6c",
        hcDark: null,
        hcLight: null
      }, D(2338, null)), au1 = bn("editorHint.border", {
        dark: null,
        light: null,
        hcDark: hs.fromHex("#eeeeee").transparent(.8),
        hcLight: "#292929"
      }, D(2339, null)), FZd = bn("editorLink.activeForeground", {
        dark: "#4E94CE",
        light: hs.blue,
        hcDark: hs.cyan,
        hcLight: "#292929"
      }, D(2340, null)), y6e = bn("editor.selectionBackground", {
        light: "#ADD6FF",
        dark: "#264F78",
        hcDark: "#f3f518",
        hcLight: "#0F4A85"
      }, D(2341, null)), BZd = bn("editor.selectionForeground", {
        light: null,
        dark: null,
        hcDark: "#000000",
        hcLight: hs.white
      }, D(2342, null)), UZd = bn("editor.inactiveSelectionBackground", {
        light: lu(y6e, .5),
        dark: lu(y6e, .5),
        hcDark: lu(y6e, .7),
        hcLight: lu(y6e, .5)
      }, D(2343, null), !0), BKo = bn("editor.selectionHighlightBackground", {
        light: xZd(y6e, Jk, .3, .6),
        dark: xZd(y6e, Jk, .3, .6),
        hcDark: null,
        hcLight: null
      }, D(2344, null), !0), lu1 = bn("editor.selectionHighlightBorder", {
        light: null,
        dark: null,
        hcDark: xk,
        hcLight: xk
      }, D(2345, null)), cu1 = bn("editor.compositionBorder", {
        light: "#000000",
        dark: "#ffffff",
        hcLight: "#000000",
        hcDark: "#ffffff"
      }, D(2346, null)), Exr = bn("editor.findMatchBackground", {
        light: "#A8AC94",
        dark: "#515C6A",
        hcDark: null,
        hcLight: null
      }, D(2347, null)), jZd = bn("editor.findMatchForeground", null, D(2348, null)), u0e = bn("editor.findMatchHighlightBackground", {
        light: "#EA5C0055",
        dark: "#EA5C0055",
        hcDark: null,
        hcLight: null
      }, D(2349, null), !0), $Zd = bn("editor.findMatchHighlightForeground", null, D(2350, null), !0), HZd = bn("editor.findRangeHighlightBackground", {
        dark: "#3a3d4166",
        light: "#b4b4b44d",
        hcDark: null,
        hcLight: null
      }, D(2351, null), !0), uu1 = bn("editor.findMatchBorder", {
        light: null,
        dark: null,
        hcDark: xk,
        hcLight: xk
      }, D(2352, null)), pnt = bn("editor.findMatchHighlightBorder", {
        light: null,
        dark: null,
        hcDark: xk,
        hcLight: xk
      }, D(2353, null)), WZd = bn("editor.findRangeHighlightBorder", {
        dark: null,
        light: null,
        hcDark: lu(xk, .4),
        hcLight: lu(xk, .4)
      }, D(2354, null), !0), UKo = bn("editor.hoverHighlightBackground", {
        light: "#ADD6FF26",
        dark: "#264f7840",
        hcDark: "#ADD6FF26",
        hcLight: null
      }, D(2355, null), !0), Mai = bn("editorHoverWidget.background", _Z, D(2356, null)), jKo = bn("editorHoverWidget.foreground", Vyt, D(2357, null)), Ixr = bn("editorHoverWidget.border", Pai, D(2358, null)), du1 = bn("editorHoverWidget.statusBarBackground", {
        dark: QAe(Mai, .2),
        light: M8(Mai, .05),
        hcDark: _Z,
        hcLight: _Z
      }, D(2359, null)), xxr = bn("editorInlayHint.foreground", {
        dark: "#969696",
        light: "#969696",
        hcDark: hs.white,
        hcLight: hs.black
      }, D(2360, null)), Axr = bn("editorInlayHint.background", {
        dark: lu(hnt, .1),
        light: lu(hnt, .1),
        hcDark: lu(hs.white, .1),
        hcLight: lu(hnt, .1)
      }, D(2361, null)), GZd = bn("editorInlayHint.typeForeground", xxr, D(2362, null)), qZd = bn("editorInlayHint.typeBackground", Axr, D(2363, null)), zZd = bn("editorInlayHint.parameterForeground", xxr, D(2364, null)), VZd = bn("editorInlayHint.parameterBackground", Axr, D(2365, null)), KZd = bn("editorLightBulb.foreground", {
        dark: "#FFCC00",
        light: "#DDB100",
        hcDark: "#FFCC00",
        hcLight: "#007ACC"
      }, D(2366, null)), hu1 = bn("editorLightBulbAutoFix.foreground", {
        dark: "#75BEFF",
        light: "#007ACC",
        hcDark: "#75BEFF",
        hcLight: "#007ACC"
      }, D(2367, null)), pu1 = bn("editorLightBulbAi.foreground", KZd, D(2368, null)), mu1 = bn("editor.snippetTabstopHighlightBackground", {
        dark: new hs(new ca(124, 124, 124, .3)),
        light: new hs(new ca(10, 50, 100, .2)),
        hcDark: new hs(new ca(124, 124, 124, .3)),
        hcLight: new hs(new ca(10, 50, 100, .2))
      }, D(2369, null)), fu1 = bn("editor.snippetTabstopHighlightBorder", null, D(2370, null)), gu1 = bn("editor.snippetFinalTabstopHighlightBackground", null, D(2371, null)), vu1 = bn("editor.snippetFinalTabstopHighlightBorder", {
        dark: "#525252",
        light: new hs(new ca(10, 50, 100, .5)),
        hcDark: "#525252",
        hcLight: "#292929"
      }, D(2372, null)), Rxr = new hs(new ca(155, 185, 85, .2)), Pxr = new hs(new ca(255, 0, 0, .2)), Kyt = bn("diffEditor.insertedTextBackground", {
        dark: "#9ccc2c33",
        light: "#9ccc2c40",
        hcDark: null,
        hcLight: null
      }, D(2373, null), !0), mnt = bn("diffEditor.removedTextBackground", {
        dark: "#ff000033",
        light: "#ff000033",
        hcDark: null,
        hcLight: null
      }, D(2374, null), !0), Dai = bn("diffEditor.insertedLineBackground", {
        dark: Rxr,
        light: Rxr,
        hcDark: null,
        hcLight: null
      }, D(2375, null), !0), _u1 = bn("diffEditor.removedLineBackground", {
        dark: Pxr,
        light: Pxr,
        hcDark: null,
        hcLight: null
      }, D(2376, null), !0), bu1 = bn("diffEditorGutter.insertedLineBackground", null, D(2377, null)), yu1 = bn("diffEditorGutter.removedLineBackground", null, D(2378, null)), YZd = bn("diffEditorOverview.insertedForeground", null, D(2379, null)), XZd = bn("diffEditorOverview.removedForeground", null, D(2380, null)), Su1 = bn("diffEditor.insertedTextBorder", {
        dark: null,
        light: null,
        hcDark: "#33ff2eff",
        hcLight: "#374E06"
      }, D(2381, null)), ku1 = bn("diffEditor.removedTextBorder", {
        dark: null,
        light: null,
        hcDark: "#FF008F",
        hcLight: "#AD0707"
      }, D(2382, null)), wu1 = bn("diffEditor.border", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(2383, null)), Cu1 = bn("diffEditor.diagonalFill", {
        dark: "#cccccc33",
        light: "#22222233",
        hcDark: null,
        hcLight: null
      }, D(2384, null)), Tu1 = bn("diffEditor.unchangedRegionBackground", "sideBar.background", D(2385, null)), Eu1 = bn("diffEditor.unchangedRegionForeground", "foreground", D(2386, null)), Iu1 = bn("diffEditor.unchangedCodeBackground", {
        dark: "#74747429",
        light: "#b8b8b829",
        hcDark: null,
        hcLight: null
      }, D(2387, null)), ZAe = bn("widget.shadow", {
        dark: lu(hs.black, .36),
        light: lu(hs.black, .16),
        hcDark: null,
        hcLight: null
      }, D(2388, null)), Yyt = bn("widget.border", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(2389, null)), Nai = bn("toolbar.hoverBackground", {
        dark: "#5a5d5e50",
        light: "#b8b8b850",
        hcDark: null,
        hcLight: null
      }, D(2390, null)), xu1 = bn("toolbar.hoverOutline", {
        dark: null,
        light: null,
        hcDark: xk,
        hcLight: xk
      }, D(2391, null)), Au1 = bn("toolbar.activeBackground", {
        dark: QAe(Nai, .1),
        light: M8(Nai, .1),
        hcDark: null,
        hcLight: null
      }, D(2392, null)), QZd = bn("breadcrumb.foreground", lu(V_, .8), D(2393, null)), ZZd = bn("breadcrumb.background", Jk, D(2394, null)), $Ko = bn("breadcrumb.focusForeground", {
        light: M8(V_, .2),
        dark: QAe(V_, .1),
        hcDark: QAe(V_, .1),
        hcLight: QAe(V_, .1)
      }, D(2395, null)), JZd = bn("breadcrumb.activeSelectionForeground", {
        light: M8(V_, .2),
        dark: QAe(V_, .1),
        hcDark: QAe(V_, .1),
        hcLight: QAe(V_, .1)
      }, D(2396, null)), HKo = bn("breadcrumbPicker.background", _Z, D(2397, null)), WKo = .5, GKo = hs.fromHex("#40C8AE").transparent(WKo), qKo = hs.fromHex("#40A6FF").transparent(WKo), zKo = hs.fromHex("#606060").transparent(.4), Mxr = .4, O7t = 1, Lai = bn("merge.currentHeaderBackground", {
        dark: GKo,
        light: GKo,
        hcDark: null,
        hcLight: null
      }, D(2398, null), !0), Ru1 = bn("merge.currentContentBackground", lu(Lai, Mxr), D(2399, null), !0), Oai = bn("merge.incomingHeaderBackground", {
        dark: qKo,
        light: qKo,
        hcDark: null,
        hcLight: null
      }, D(2400, null), !0), Pu1 = bn("merge.incomingContentBackground", lu(Oai, Mxr), D(2401, null), !0), Dxr = bn("merge.commonHeaderBackground", {
        dark: zKo,
        light: zKo,
        hcDark: null,
        hcLight: null
      }, D(2402, null), !0), Mu1 = bn("merge.commonContentBackground", lu(Dxr, Mxr), D(2403, null), !0), F7t = bn("merge.border", {
        dark: null,
        light: null,
        hcDark: "#C3DF6F",
        hcLight: "#007ACC"
      }, D(2404, null)), Du1 = bn("editorOverviewRuler.currentContentForeground", {
        dark: lu(Lai, O7t),
        light: lu(Lai, O7t),
        hcDark: F7t,
        hcLight: F7t
      }, D(2405, null)), Nu1 = bn("editorOverviewRuler.incomingContentForeground", {
        dark: lu(Oai, O7t),
        light: lu(Oai, O7t),
        hcDark: F7t,
        hcLight: F7t
      }, D(2406, null)), Lu1 = bn("editorOverviewRuler.commonContentForeground", {
        dark: lu(Dxr, O7t),
        light: lu(Dxr, O7t),
        hcDark: F7t,
        hcLight: F7t
      }, D(2407, null)), fnt = bn("editorOverviewRuler.findMatchForeground", {
        dark: "#d186167e",
        light: "#d186167e",
        hcDark: "#AB5A00",
        hcLight: "#AB5A00"
      }, D(2408, null), !0), Fai = bn("editorOverviewRuler.selectionHighlightForeground", "#A0A0A0CC", D(2409, null), !0), eJd = bn("problemsErrorIcon.foreground", L7t, D(2410, null)), tJd = bn("problemsWarningIcon.foreground", Kte, D(2411, null)), nJd = bn("problemsInfoIcon.foreground", c0e, D(2412, null));
    }
  }),
  o_n,
  Bai,
  VKo,
  iJd,
  rJd,
  sJd,
  oJd,
  aJd,
  Ou1,
  Fu1,
  Bu1,
  lJd = L({
    "minimapColors.js"() {
      "use strict";

      E(), Lt(), pb(), iB(), Xyt(), Rai(), o_n = bn("minimap.findMatchHighlight", {
        light: "#d18616",
        dark: "#d18616",
        hcDark: "#AB5A00",
        hcLight: "#0F4A85"
      }, D(2501, null), !0), Bai = bn("minimap.selectionOccurrenceHighlight", {
        light: "#c9c9c9",
        dark: "#676767",
        hcDark: "#ffffff",
        hcLight: "#0F4A85"
      }, D(2502, null), !0), VKo = bn("minimap.selectionHighlight", {
        light: "#ADD6FF",
        dark: "#264F78",
        hcDark: "#ffffff",
        hcLight: "#0F4A85"
      }, D(2503, null), !0), iJd = bn("minimap.infoHighlight", {
        dark: c0e,
        light: c0e,
        hcDark: s_n,
        hcLight: s_n
      }, D(2504, null)), rJd = bn("minimap.warningHighlight", {
        dark: Kte,
        light: Kte,
        hcDark: r_n,
        hcLight: r_n
      }, D(2505, null)), sJd = bn("minimap.errorHighlight", {
        dark: new hs(new ca(255, 18, 18, .7)),
        light: new hs(new ca(255, 18, 18, .7)),
        hcDark: new hs(new ca(255, 50, 50, 1)),
        hcLight: "#B5200D"
      }, D(2506, null)), oJd = bn("minimap.background", null, D(2507, null)), aJd = bn("minimap.foregroundOpacity", hs.fromHex("#000f"), D(2508, null)), Ou1 = bn("minimapSlider.background", lu(M7t, .5), D(2509, null)), Fu1 = bn("minimapSlider.hoverBackground", lu(D7t, .5), D(2510, null)), Bu1 = bn("minimapSlider.activeBackground", lu(N7t, .5), D(2511, null));
    }
  }),
  Uu1,
  ju1,
  KKo,
  cJd,
  $u1,
  Hu1,
  B7t,
  uJd,
  Wu1 = L({
    "chartsColors.js"() {
      "use strict";

      E(), Lt(), iB(), dnt(), Xyt(), lJd(), Uu1 = bn("charts.foreground", V_, D(2311, null)), ju1 = bn("charts.lines", lu(V_, .5), D(2312, null)), KKo = bn("charts.red", L7t, D(2313, null)), cJd = bn("charts.blue", c0e, D(2314, null)), $u1 = bn("charts.yellow", Kte, D(2315, null)), Hu1 = bn("charts.orange", o_n, D(2316, null)), B7t = bn("charts.green", {
        dark: "#89D185",
        light: "#388A34",
        hcDark: "#89D185",
        hcLight: "#374e06"
      }, D(2317, null)), uJd = bn("charts.purple", {
        dark: "#B180D7",
        light: "#652D90",
        hcDark: "#B180D7",
        hcLight: "#652D90"
      }, D(2318, null));
    }
  }),
  a_n,
  Uai,
  Qyt,
  l_n,
  dJd,
  U7t,
  c_n,
  Gu1,
  hJd,
  pJd,
  mJd,
  fJd,
  gJd,
  vJd,
  _Jd,
  bJd,
  yJd,
  u_n,
  SJd,
  jai,
  $ai,
  Zyt,
  kJd,
  aHe,
  wJd,
  CJd,
  YKo,
  Hai,
  TJd,
  d_n,
  EJd,
  IJd,
  xJd,
  AJd,
  RJd,
  PJd,
  XKo,
  qu1,
  QKo,
  ZKo,
  zu1,
  MJd,
  DJd,
  NJd,
  LJd,
  OJd = L({
    "inputColors.js"() {
      "use strict";

      E(), Lt(), pb(), iB(), dnt(), Xyt(), a_n = bn("input.background", {
        dark: "#3C3C3C",
        light: hs.white,
        hcDark: hs.black,
        hcLight: hs.white
      }, D(2413, null)), Uai = bn("input.foreground", V_, D(2414, null)), Qyt = bn("input.border", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(2415, null)), l_n = bn("inputOption.activeBorder", {
        dark: "#007ACC",
        light: "#007ACC",
        hcDark: Id,
        hcLight: Id
      }, D(2416, null)), dJd = bn("inputOption.hoverBackground", {
        dark: "#5a5d5e80",
        light: "#b8b8b850",
        hcDark: null,
        hcLight: null
      }, D(2417, null)), U7t = bn("inputOption.activeBackground", {
        dark: lu(rhe, .4),
        light: lu(rhe, .2),
        hcDark: hs.transparent,
        hcLight: hs.transparent
      }, D(2418, null)), c_n = bn("inputOption.activeForeground", {
        dark: hs.white,
        light: hs.black,
        hcDark: V_,
        hcLight: V_
      }, D(2419, null)), Gu1 = bn("input.placeholderForeground", {
        light: lu(V_, .5),
        dark: lu(V_, .5),
        hcDark: lu(V_, .7),
        hcLight: lu(V_, .7)
      }, D(2420, null)), hJd = bn("inputValidation.infoBackground", {
        dark: "#063B49",
        light: "#D6ECF2",
        hcDark: hs.black,
        hcLight: hs.white
      }, D(2421, null)), pJd = bn("inputValidation.infoForeground", {
        dark: null,
        light: null,
        hcDark: null,
        hcLight: V_
      }, D(2422, null)), mJd = bn("inputValidation.infoBorder", {
        dark: "#007acc",
        light: "#007acc",
        hcDark: Id,
        hcLight: Id
      }, D(2423, null)), fJd = bn("inputValidation.warningBackground", {
        dark: "#352A05",
        light: "#F6F5D2",
        hcDark: hs.black,
        hcLight: hs.white
      }, D(2424, null)), gJd = bn("inputValidation.warningForeground", {
        dark: null,
        light: null,
        hcDark: null,
        hcLight: V_
      }, D(2425, null)), vJd = bn("inputValidation.warningBorder", {
        dark: "#B89500",
        light: "#B89500",
        hcDark: Id,
        hcLight: Id
      }, D(2426, null)), _Jd = bn("inputValidation.errorBackground", {
        dark: "#5A1D1D",
        light: "#F2DEDE",
        hcDark: hs.black,
        hcLight: hs.white
      }, D(2427, null)), bJd = bn("inputValidation.errorForeground", {
        dark: null,
        light: null,
        hcDark: null,
        hcLight: V_
      }, D(2428, null)), yJd = bn("inputValidation.errorBorder", {
        dark: "#BE1100",
        light: "#BE1100",
        hcDark: Id,
        hcLight: Id
      }, D(2429, null)), u_n = bn("dropdown.background", {
        dark: "#3C3C3C",
        light: hs.white,
        hcDark: hs.black,
        hcLight: hs.white
      }, D(2430, null)), SJd = bn("dropdown.listBackground", {
        dark: null,
        light: null,
        hcDark: hs.black,
        hcLight: hs.white
      }, D(2431, null)), jai = bn("dropdown.foreground", {
        dark: "#F0F0F0",
        light: V_,
        hcDark: hs.white,
        hcLight: V_
      }, D(2432, null)), $ai = bn("dropdown.border", {
        dark: u_n,
        light: "#CECECE",
        hcDark: Id,
        hcLight: Id
      }, D(2433, null)), Zyt = bn("button.foreground", hs.white, D(2434, null)), kJd = bn("button.separator", lu(Zyt, .4), D(2435, null)), aHe = bn("button.background", {
        dark: "#0E639C",
        light: "#007ACC",
        hcDark: null,
        hcLight: "#0F4A85"
      }, D(2436, null)), wJd = bn("button.hoverBackground", {
        dark: QAe(aHe, .2),
        light: M8(aHe, .2),
        hcDark: aHe,
        hcLight: aHe
      }, D(2437, null)), CJd = bn("button.border", Id, D(2438, null)), YKo = bn("button.secondaryForeground", {
        dark: hs.white,
        light: hs.white,
        hcDark: hs.white,
        hcLight: V_
      }, D(2439, null)), Hai = bn("button.secondaryBackground", {
        dark: "#3A3D41",
        light: "#5F6A79",
        hcDark: null,
        hcLight: hs.white
      }, D(2440, null)), TJd = bn("button.secondaryHoverBackground", {
        dark: QAe(Hai, .2),
        light: M8(Hai, .2),
        hcDark: null,
        hcLight: null
      }, D(2441, null)), d_n = bn("radio.activeForeground", c_n, D(2442, null)), EJd = bn("radio.activeBackground", U7t, D(2443, null)), IJd = bn("radio.activeBorder", l_n, D(2444, null)), xJd = bn("radio.inactiveForeground", null, D(2445, null)), AJd = bn("radio.inactiveBackground", null, D(2446, null)), RJd = bn("radio.inactiveBorder", {
        light: lu(d_n, .2),
        dark: lu(d_n, .2),
        hcDark: lu(d_n, .4),
        hcLight: lu(d_n, .2)
      }, D(2447, null)), PJd = bn("radio.inactiveHoverBackground", dJd, D(2448, null)), XKo = bn("checkbox.background", u_n, D(2449, null)), qu1 = bn("checkbox.selectBackground", _Z, D(2450, null)), QKo = bn("checkbox.foreground", jai, D(2451, null)), ZKo = bn("checkbox.border", $ai, D(2452, null)), zu1 = bn("checkbox.selectBorder", i_n, D(2453, null)), MJd = bn("keybindingLabel.background", {
        dark: new hs(new ca(128, 128, 128, .17)),
        light: new hs(new ca(221, 221, 221, .4)),
        hcDark: hs.transparent,
        hcLight: hs.transparent
      }, D(2454, null)), DJd = bn("keybindingLabel.foreground", {
        dark: hs.fromHex("#CCCCCC"),
        light: hs.fromHex("#555555"),
        hcDark: hs.white,
        hcLight: V_
      }, D(2455, null)), NJd = bn("keybindingLabel.border", {
        dark: new hs(new ca(51, 51, 51, .6)),
        light: new hs(new ca(204, 204, 204, .4)),
        hcDark: new hs(new ca(111, 195, 223)),
        hcLight: Id
      }, D(2456, null)), LJd = bn("keybindingLabel.bottomBorder", {
        dark: new hs(new ca(68, 68, 68, .6)),
        light: new hs(new ca(187, 187, 187, .4)),
        hcDark: new hs(new ca(111, 195, 223)),
        hcLight: V_
      }, D(2457, null));
    }
  }),
  Nxr,
  Lxr,
  Oxr,
  FJd,
  Dve,
  gnt,
  JKo,
  h_n,
  BJd,
  UJd,
  jJd,
  $Jd,
  vnt,
  Wai,
  HJd,
  WJd,
  j7t,
  GJd,
  Vu1,
  Jyt,
  Fxr,
  qJd,
  zJd,
  VJd,
  KJd,
  Ku1,
  Yu1,
  Xu1,
  Gai,
  YJd,
  XJd,
  QJd,
  Qu1,
  ZJd,
  Zu1,
  Ju1,
  eYo = L({
    "listColors.js"() {
      "use strict";

      E(), Lt(), pb(), iB(), dnt(), Xyt(), Nxr = bn("list.focusBackground", null, D(2458, null)), Lxr = bn("list.focusForeground", null, D(2459, null)), Oxr = bn("list.focusOutline", {
        dark: rhe,
        light: rhe,
        hcDark: xk,
        hcLight: xk
      }, D(2460, null)), FJd = bn("list.focusAndSelectionOutline", null, D(2461, null)), Dve = bn("list.activeSelectionBackground", {
        dark: "#04395E",
        light: "#0060C0",
        hcDark: null,
        hcLight: hs.fromHex("#0F4A85").transparent(.1)
      }, D(2462, null)), gnt = bn("list.activeSelectionForeground", {
        dark: hs.white,
        light: hs.white,
        hcDark: null,
        hcLight: null
      }, D(2463, null)), JKo = bn("list.activeSelectionIconForeground", null, D(2464, null)), h_n = bn("list.inactiveSelectionBackground", {
        dark: "#37373D",
        light: "#E4E6F1",
        hcDark: null,
        hcLight: hs.fromHex("#0F4A85").transparent(.1)
      }, D(2465, null)), BJd = bn("list.inactiveSelectionForeground", null, D(2466, null)), UJd = bn("list.inactiveSelectionIconForeground", null, D(2467, null)), jJd = bn("list.inactiveFocusBackground", null, D(2468, null)), $Jd = bn("list.inactiveFocusOutline", null, D(2469, null)), vnt = bn("list.hoverBackground", {
        dark: "#2A2D2E",
        light: "#F0F0F0",
        hcDark: hs.white.transparent(.1),
        hcLight: hs.fromHex("#0F4A85").transparent(.1)
      }, D(2470, null)), Wai = bn("list.hoverForeground", null, D(2471, null)), HJd = bn("list.dropBackground", {
        dark: "#062F4A",
        light: "#D6EBFF",
        hcDark: null,
        hcLight: null
      }, D(2472, null)), WJd = bn("list.dropBetweenBackground", {
        dark: i_n,
        light: i_n,
        hcDark: null,
        hcLight: null
      }, D(2473, null)), j7t = bn("list.highlightForeground", {
        dark: "#2AAAFF",
        light: "#0066BF",
        hcDark: rhe,
        hcLight: rhe
      }, D(2474, null)), GJd = bn("list.focusHighlightForeground", {
        dark: j7t,
        light: Bc1(Dve, j7t, "#BBE7FF"),
        hcDark: j7t,
        hcLight: j7t
      }, D(2475, null)), Vu1 = bn("list.invalidItemForeground", {
        dark: "#B89500",
        light: "#B89500",
        hcDark: "#B89500",
        hcLight: "#B5200D"
      }, D(2476, null)), Jyt = bn("list.errorForeground", {
        dark: "#F88070",
        light: "#B01011",
        hcDark: null,
        hcLight: null
      }, D(2477, null)), Fxr = bn("list.warningForeground", {
        dark: "#CCA700",
        light: "#855F00",
        hcDark: null,
        hcLight: null
      }, D(2478, null)), qJd = bn("listFilterWidget.background", {
        light: M8(_Z, 0),
        dark: QAe(_Z, 0),
        hcDark: _Z,
        hcLight: _Z
      }, D(2479, null)), zJd = bn("listFilterWidget.outline", {
        dark: hs.transparent,
        light: hs.transparent,
        hcDark: "#f38518",
        hcLight: "#007ACC"
      }, D(2480, null)), VJd = bn("listFilterWidget.noMatchesOutline", {
        dark: "#BE1100",
        light: "#BE1100",
        hcDark: Id,
        hcLight: Id
      }, D(2481, null)), KJd = bn("listFilterWidget.shadow", ZAe, D(2482, null)), Ku1 = bn("list.filterMatchBackground", {
        dark: u0e,
        light: u0e,
        hcDark: null,
        hcLight: null
      }, D(2483, null)), Yu1 = bn("list.filterMatchBorder", {
        dark: pnt,
        light: pnt,
        hcDark: Id,
        hcLight: xk
      }, D(2484, null)), Xu1 = bn("list.deemphasizedForeground", {
        dark: "#8C8C8C",
        light: "#8E8E90",
        hcDark: "#A7A8A9",
        hcLight: "#666666"
      }, D(2485, null)), Gai = bn("tree.indentGuidesStroke", {
        dark: "#585858",
        light: "#a9a9a9",
        hcDark: "#a9a9a9",
        hcLight: "#a5a5a5"
      }, D(2486, null)), YJd = bn("tree.inactiveIndentGuidesStroke", lu(Gai, .4), D(2487, null)), XJd = bn("tree.tableColumnsBorder", {
        dark: "#CCCCCC20",
        light: "#61616120",
        hcDark: null,
        hcLight: null
      }, D(2488, null)), QJd = bn("tree.tableOddRowsBackground", {
        dark: lu(V_, .04),
        light: lu(V_, .04),
        hcDark: null,
        hcLight: null
      }, D(2489, null)), Qu1 = bn("editorActionList.background", _Z, D(2490, null)), ZJd = bn("editorActionList.foreground", Vyt, D(2491, null)), Zu1 = bn("editorActionList.focusForeground", gnt, D(2492, null)), Ju1 = bn("editorActionList.focusBackground", Dve, D(2493, null));
    }
  }),
  tYo,
  nYo,
  iYo,
  rYo,
  sYo,
  oYo,
  aYo,
  JJd = L({
    "menuColors.js"() {
      "use strict";

      E(), Lt(), iB(), dnt(), OJd(), eYo(), tYo = bn("menu.border", {
        dark: null,
        light: null,
        hcDark: Id,
        hcLight: Id
      }, D(2494, null)), nYo = bn("menu.foreground", jai, D(2495, null)), iYo = bn("menu.background", u_n, D(2496, null)), rYo = bn("menu.selectionForeground", gnt, D(2497, null)), sYo = bn("menu.selectionBackground", Dve, D(2498, null)), oYo = bn("menu.selectionBorder", {
        dark: null,
        light: null,
        hcDark: xk,
        hcLight: xk
      }, D(2499, null)), aYo = bn("menu.separatorBackground", {
        dark: "#606060",
        light: "#D4D4D4",
        hcDark: Id,
        hcLight: Id
      }, D(2500, null));
    }
  }),
  lYo,
  eeh,
  teh,
  cYo,
  neh,
  uYo,
  p_n,
  Bxr,
  m_n,
  ed1 = L({
    "quickpickColors.js"() {
      "use strict";

      E(), Lt(), pb(), iB(), Xyt(), eYo(), lYo = bn("quickInput.background", _Z, D(2527, null)), eeh = bn("quickInput.foreground", Vyt, D(2528, null)), teh = bn("quickInputTitle.background", {
        dark: new hs(new ca(255, 255, 255, .105)),
        light: new hs(new ca(0, 0, 0, .06)),
        hcDark: "#000000",
        hcLight: hs.white
      }, D(2529, null)), cYo = bn("pickerGroup.foreground", {
        dark: "#3794FF",
        light: "#0066BF",
        hcDark: hs.white,
        hcLight: "#0F4A85"
      }, D(2530, null)), neh = bn("pickerGroup.border", {
        dark: "#3F3F46",
        light: "#CCCEDB",
        hcDark: hs.white,
        hcLight: "#0F4A85"
      }, D(2531, null)), uYo = bn("quickInput.list.focusBackground", null, "", void 0, D(2532, null)), p_n = bn("quickInputList.focusForeground", gnt, D(2533, null)), Bxr = bn("quickInputList.focusIconForeground", JKo, D(2534, null)), m_n = bn("quickInputList.focusBackground", {
        dark: Eai(uYo, Dve),
        light: Eai(uYo, Dve),
        hcDark: null,
        hcLight: null
      }, D(2535, null));
    }
  }),
  td1,
  nd1,
  id1,
  rd1 = L({
    "searchColors.js"() {
      "use strict";

      E(), Lt(), iB(), dnt(), Xyt(), td1 = bn("search.resultsInfoForeground", {
        light: V_,
        dark: lu(V_, .65),
        hcDark: V_,
        hcLight: V_
      }, D(2536, null)), nd1 = bn("searchEditor.findMatchBackground", {
        light: lu(u0e, .66),
        dark: lu(u0e, .66),
        hcDark: u0e,
        hcLight: u0e
      }, D(2537, null)), id1 = bn("searchEditor.findMatchBorder", {
        light: lu(pnt, .66),
        dark: lu(pnt, .66),
        hcDark: pnt,
        hcLight: pnt
      }, D(2538, null));
    }
  }),
  Ip = L({
    "colorRegistry.js"() {
      "use strict";

      E(), iB(), dnt(), Wu1(), Xyt(), OJd(), eYo(), JJd(), lJd(), Rai(), ed1(), rd1();
    }
  });