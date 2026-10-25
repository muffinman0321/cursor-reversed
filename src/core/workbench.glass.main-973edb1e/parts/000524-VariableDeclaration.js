var G6r,
  UNh,
  gma,
  vma,
  jNh,
  $Nh,
  q6r,
  _ma,
  HNh,
  WNh,
  GNh,
  bma,
  qNh,
  zNh,
  VNh,
  KNh,
  YNh,
  yma,
  fF,
  Sma,
  XNh,
  QNh,
  ZNh,
  JNh,
  eLh,
  tLh,
  nLh,
  IWe,
  trt,
  Fjt,
  z6r,
  _Sn,
  iLh,
  dT,
  nrt,
  rLh,
  sLh,
  oLh,
  aLh,
  lLh,
  cLh,
  bSn,
  Bjt,
  uLh,
  kma,
  dLh,
  hLh,
  pLh,
  wma,
  y61 = L({
    "bundle-mjs.js"() {
      E(), G6r = "-", UNh = t => {
        const e = $Nh(t),
          {
            conflictingClassGroups: n,
            conflictingClassGroupModifiers: i
          } = t;
        return {
          getClassGroupId: o => {
            const a = o.split(G6r);
            return a[0] === "" && a.length !== 1 && a.shift(), gma(a, e) || jNh(o);
          },
          getConflictingClassGroupIds: (o, a) => {
            const l = n[o] || [];
            return a && i[o] ? [...l, ...i[o]] : l;
          }
        };
      }, gma = (t, e) => {
        if (t.length === 0) return e.classGroupId;
        const n = t[0],
          i = e.nextPart.get(n),
          r = i ? gma(t.slice(1), i) : void 0;
        if (r) return r;
        if (e.validators.length === 0) return;
        const s = t.join(G6r);
        return e.validators.find(({
          validator: o
        }) => o(s))?.classGroupId;
      }, vma = /^\[(.+)\]$/, jNh = t => {
        if (vma.test(t)) {
          const e = vma.exec(t)[1],
            n = e?.substring(0, e.indexOf(":"));
          if (n) return "arbitrary.." + n;
        }
      }, $Nh = t => {
        const {
            theme: e,
            prefix: n
          } = t,
          i = {
            nextPart: new Map(),
            validators: []
          };
        return WNh(Object.entries(t.classGroups), n).forEach(([s, o]) => {
          q6r(o, i, s, e);
        }), i;
      }, q6r = (t, e, n, i) => {
        t.forEach(r => {
          if (typeof r == "string") {
            const s = r === "" ? e : _ma(e, r);
            s.classGroupId = n;
            return;
          }
          if (typeof r == "function") {
            if (HNh(r)) {
              q6r(r(i), e, n, i);
              return;
            }
            e.validators.push({
              validator: r,
              classGroupId: n
            });
            return;
          }
          Object.entries(r).forEach(([s, o]) => {
            q6r(o, _ma(e, s), n, i);
          });
        });
      }, _ma = (t, e) => {
        let n = t;
        return e.split(G6r).forEach(i => {
          n.nextPart.has(i) || n.nextPart.set(i, {
            nextPart: new Map(),
            validators: []
          }), n = n.nextPart.get(i);
        }), n;
      }, HNh = t => t.isThemeGetter, WNh = (t, e) => e ? t.map(([n, i]) => {
        const r = i.map(s => typeof s == "string" ? e + s : typeof s == "object" ? Object.fromEntries(Object.entries(s).map(([o, a]) => [e + o, a])) : s);
        return [n, r];
      }) : t, GNh = t => {
        if (t < 1) return {
          get: () => {},
          set: () => {}
        };
        let e = 0,
          n = new Map(),
          i = new Map();
        const r = (s, o) => {
          n.set(s, o), e++, e > t && (e = 0, i = n, n = new Map());
        };
        return {
          get(s) {
            let o = n.get(s);
            if (o !== void 0) return o;
            if ((o = i.get(s)) !== void 0) return r(s, o), o;
          },
          set(s, o) {
            n.has(s) ? n.set(s, o) : r(s, o);
          }
        };
      }, bma = "!", qNh = t => {
        const {
            separator: e,
            experimentalParseClassName: n
          } = t,
          i = e.length === 1,
          r = e[0],
          s = e.length,
          o = a => {
            const l = [];
            let c = 0,
              u = 0,
              d;
            for (let _ = 0; _ < a.length; _++) {
              let b = a[_];
              if (c === 0) {
                if (b === r && (i || a.slice(_, _ + s) === e)) {
                  l.push(a.slice(u, _)), u = _ + s;
                  continue;
                }
                if (b === "/") {
                  d = _;
                  continue;
                }
              }
              b === "[" ? c++ : b === "]" && c--;
            }
            const h = l.length === 0 ? a : a.substring(u),
              p = h.startsWith(bma),
              f = p ? h.substring(1) : h,
              g = d && d > u ? d - u : void 0;
            return {
              modifiers: l,
              hasImportantModifier: p,
              baseClassName: f,
              maybePostfixModifierPosition: g
            };
          };
        return n ? a => n({
          className: a,
          parseClassName: o
        }) : o;
      }, zNh = t => {
        if (t.length <= 1) return t;
        const e = [];
        let n = [];
        return t.forEach(i => {
          i[0] === "[" ? (e.push(...n.sort(), i), n = []) : n.push(i);
        }), e.push(...n.sort()), e;
      }, VNh = t => ({
        cache: GNh(t.cacheSize),
        parseClassName: qNh(t),
        ...UNh(t)
      }), KNh = /\s+/, YNh = (t, e) => {
        const {
            parseClassName: n,
            getClassGroupId: i,
            getConflictingClassGroupIds: r
          } = e,
          s = [],
          o = t.trim().split(KNh);
        let a = "";
        for (let l = o.length - 1; l >= 0; l -= 1) {
          const c = o[l],
            {
              modifiers: u,
              hasImportantModifier: d,
              baseClassName: h,
              maybePostfixModifierPosition: p
            } = n(c);
          let f = !!p,
            g = i(f ? h.substring(0, p) : h);
          if (!g) {
            if (!f) {
              a = c + (a.length > 0 ? " " + a : a);
              continue;
            }
            if (g = i(h), !g) {
              a = c + (a.length > 0 ? " " + a : a);
              continue;
            }
            f = !1;
          }
          const _ = zNh(u).join(":"),
            b = d ? _ + bma : _,
            y = b + g;
          if (s.includes(y)) continue;
          s.push(y);
          const S = r(g, f);
          for (let k = 0; k < S.length; ++k) {
            const w = S[k];
            s.push(b + w);
          }
          a = c + (a.length > 0 ? " " + a : a);
        }
        return a;
      }, yma = t => {
        if (typeof t == "string") return t;
        let e,
          n = "";
        for (let i = 0; i < t.length; i++) t[i] && (e = yma(t[i])) && (n && (n += " "), n += e);
        return n;
      }, fF = t => {
        const e = n => n[t] || [];
        return e.isThemeGetter = !0, e;
      }, Sma = /^\[(?:([a-z-]+):)?(.+)\]$/i, XNh = /^\d+\/\d+$/, QNh = new Set(["px", "full", "screen"]), ZNh = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, JNh = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, eLh = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/, tLh = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, nLh = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, IWe = t => Fjt(t) || QNh.has(t) || XNh.test(t), trt = t => Bjt(t, "length", uLh), Fjt = t => !!t && !Number.isNaN(Number(t)), z6r = t => Bjt(t, "number", Fjt), _Sn = t => !!t && Number.isInteger(Number(t)), iLh = t => t.endsWith("%") && Fjt(t.slice(0, -1)), dT = t => Sma.test(t), nrt = t => ZNh.test(t), rLh = new Set(["length", "size", "percentage"]), sLh = t => Bjt(t, rLh, kma), oLh = t => Bjt(t, "position", kma), aLh = new Set(["image", "url"]), lLh = t => Bjt(t, aLh, hLh), cLh = t => Bjt(t, "", dLh), bSn = () => !0, Bjt = (t, e, n) => {
        const i = Sma.exec(t);
        return i ? i[1] ? typeof e == "string" ? i[1] === e : e.has(i[1]) : n(i[2]) : !1;
      }, uLh = t => JNh.test(t) && !eLh.test(t), kma = () => !1, dLh = t => tLh.test(t), hLh = t => nLh.test(t), pLh = () => {
        const t = fF("colors"),
          e = fF("spacing"),
          n = fF("blur"),
          i = fF("brightness"),
          r = fF("borderColor"),
          s = fF("borderRadius"),
          o = fF("borderSpacing"),
          a = fF("borderWidth"),
          l = fF("contrast"),
          c = fF("grayscale"),
          u = fF("hueRotate"),
          d = fF("invert"),
          h = fF("gap"),
          p = fF("gradientColorStops"),
          f = fF("gradientColorStopPositions"),
          g = fF("inset"),
          _ = fF("margin"),
          b = fF("opacity"),
          y = fF("padding"),
          S = fF("saturate"),
          k = fF("scale"),
          w = fF("sepia"),
          T = fF("skew"),
          I = fF("space"),
          A = fF("translate"),
          P = () => ["auto", "contain", "none"],
          M = () => ["auto", "hidden", "clip", "visible", "scroll"],
          N = () => ["auto", dT, e],
          O = () => [dT, e],
          U = () => ["", IWe, trt],
          j = () => ["auto", Fjt, dT],
          $ = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
          H = () => ["solid", "dashed", "dotted", "double", "none"],
          W = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
          z = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
          K = () => ["", "0", dT],
          G = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
          Y = () => [Fjt, dT];
        return {
          cacheSize: 500,
          separator: ":",
          theme: {
            colors: [bSn],
            spacing: [IWe, trt],
            blur: ["none", "", nrt, dT],
            brightness: Y(),
            borderColor: [t],
            borderRadius: ["none", "", "full", nrt, dT],
            borderSpacing: O(),
            borderWidth: U(),
            contrast: Y(),
            grayscale: K(),
            hueRotate: Y(),
            invert: K(),
            gap: O(),
            gradientColorStops: [t],
            gradientColorStopPositions: [iLh, trt],
            inset: N(),
            margin: N(),
            opacity: Y(),
            padding: O(),
            saturate: Y(),
            scale: Y(),
            sepia: K(),
            skew: Y(),
            space: O(),
            translate: O()
          },
          classGroups: {
            aspect: [{
              aspect: ["auto", "square", "video", dT]
            }],
            container: ["container"],
            columns: [{
              columns: [nrt]
            }],
            "break-after": [{
              "break-after": G()
            }],
            "break-before": [{
              "break-before": G()
            }],
            "break-inside": [{
              "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
              "box-decoration": ["slice", "clone"]
            }],
            box: [{
              box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            float: [{
              float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
              clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
              object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
              object: [...$(), dT]
            }],
            overflow: [{
              overflow: M()
            }],
            "overflow-x": [{
              "overflow-x": M()
            }],
            "overflow-y": [{
              "overflow-y": M()
            }],
            overscroll: [{
              overscroll: P()
            }],
            "overscroll-x": [{
              "overscroll-x": P()
            }],
            "overscroll-y": [{
              "overscroll-y": P()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
              inset: [g]
            }],
            "inset-x": [{
              "inset-x": [g]
            }],
            "inset-y": [{
              "inset-y": [g]
            }],
            start: [{
              start: [g]
            }],
            end: [{
              end: [g]
            }],
            top: [{
              top: [g]
            }],
            right: [{
              right: [g]
            }],
            bottom: [{
              bottom: [g]
            }],
            left: [{
              left: [g]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
              z: ["auto", _Sn, dT]
            }],
            basis: [{
              basis: N()
            }],
            "flex-direction": [{
              flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
              flex: ["wrap", "wrap-reverse", "nowrap"]
            }],
            flex: [{
              flex: ["1", "auto", "initial", "none", dT]
            }],
            grow: [{
              grow: K()
            }],
            shrink: [{
              shrink: K()
            }],
            order: [{
              order: ["first", "last", "none", _Sn, dT]
            }],
            "grid-cols": [{
              "grid-cols": [bSn]
            }],
            "col-start-end": [{
              col: ["auto", {
                span: ["full", _Sn, dT]
              }, dT]
            }],
            "col-start": [{
              "col-start": j()
            }],
            "col-end": [{
              "col-end": j()
            }],
            "grid-rows": [{
              "grid-rows": [bSn]
            }],
            "row-start-end": [{
              row: ["auto", {
                span: [_Sn, dT]
              }, dT]
            }],
            "row-start": [{
              "row-start": j()
            }],
            "row-end": [{
              "row-end": j()
            }],
            "grid-flow": [{
              "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
              "auto-cols": ["auto", "min", "max", "fr", dT]
            }],
            "auto-rows": [{
              "auto-rows": ["auto", "min", "max", "fr", dT]
            }],
            gap: [{
              gap: [h]
            }],
            "gap-x": [{
              "gap-x": [h]
            }],
            "gap-y": [{
              "gap-y": [h]
            }],
            "justify-content": [{
              justify: ["normal", ...z()]
            }],
            "justify-items": [{
              "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
              "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
              content: ["normal", ...z(), "baseline"]
            }],
            "align-items": [{
              items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
              self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
              "place-content": [...z(), "baseline"]
            }],
            "place-items": [{
              "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
              "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
              p: [y]
            }],
            px: [{
              px: [y]
            }],
            py: [{
              py: [y]
            }],
            ps: [{
              ps: [y]
            }],
            pe: [{
              pe: [y]
            }],
            pt: [{
              pt: [y]
            }],
            pr: [{
              pr: [y]
            }],
            pb: [{
              pb: [y]
            }],
            pl: [{
              pl: [y]
            }],
            m: [{
              m: [_]
            }],
            mx: [{
              mx: [_]
            }],
            my: [{
              my: [_]
            }],
            ms: [{
              ms: [_]
            }],
            me: [{
              me: [_]
            }],
            mt: [{
              mt: [_]
            }],
            mr: [{
              mr: [_]
            }],
            mb: [{
              mb: [_]
            }],
            ml: [{
              ml: [_]
            }],
            "space-x": [{
              "space-x": [I]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
              "space-y": [I]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
              w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", dT, e]
            }],
            "min-w": [{
              "min-w": [dT, e, "min", "max", "fit"]
            }],
            "max-w": [{
              "max-w": [dT, e, "none", "full", "min", "max", "fit", "prose", {
                screen: [nrt]
              }, nrt]
            }],
            h: [{
              h: [dT, e, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
              "min-h": [dT, e, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
              "max-h": [dT, e, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
              size: [dT, e, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
              text: ["base", nrt, trt]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
              font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", z6r]
            }],
            "font-family": [{
              font: [bSn]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
              tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", dT]
            }],
            "line-clamp": [{
              "line-clamp": ["none", Fjt, z6r]
            }],
            leading: [{
              leading: ["none", "tight", "snug", "normal", "relaxed", "loose", IWe, dT]
            }],
            "list-image": [{
              "list-image": ["none", dT]
            }],
            "list-style-type": [{
              list: ["none", "disc", "decimal", dT]
            }],
            "list-style-position": [{
              list: ["inside", "outside"]
            }],
            "placeholder-color": [{
              placeholder: [t]
            }],
            "placeholder-opacity": [{
              "placeholder-opacity": [b]
            }],
            "text-alignment": [{
              text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
              text: [t]
            }],
            "text-opacity": [{
              "text-opacity": [b]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
              decoration: [...H(), "wavy"]
            }],
            "text-decoration-thickness": [{
              decoration: ["auto", "from-font", IWe, trt]
            }],
            "underline-offset": [{
              "underline-offset": ["auto", IWe, dT]
            }],
            "text-decoration-color": [{
              decoration: [t]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
              text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
              indent: O()
            }],
            "vertical-align": [{
              align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", dT]
            }],
            whitespace: [{
              whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
              break: ["normal", "words", "all", "keep"]
            }],
            hyphens: [{
              hyphens: ["none", "manual", "auto"]
            }],
            content: [{
              content: ["none", dT]
            }],
            "bg-attachment": [{
              bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
              "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
              "bg-opacity": [b]
            }],
            "bg-origin": [{
              "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
              bg: [...$(), oLh]
            }],
            "bg-repeat": [{
              bg: ["no-repeat", {
                repeat: ["", "x", "y", "round", "space"]
              }]
            }],
            "bg-size": [{
              bg: ["auto", "cover", "contain", sLh]
            }],
            "bg-image": [{
              bg: ["none", {
                "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
              }, lLh]
            }],
            "bg-color": [{
              bg: [t]
            }],
            "gradient-from-pos": [{
              from: [f]
            }],
            "gradient-via-pos": [{
              via: [f]
            }],
            "gradient-to-pos": [{
              to: [f]
            }],
            "gradient-from": [{
              from: [p]
            }],
            "gradient-via": [{
              via: [p]
            }],
            "gradient-to": [{
              to: [p]
            }],
            rounded: [{
              rounded: [s]
            }],
            "rounded-s": [{
              "rounded-s": [s]
            }],
            "rounded-e": [{
              "rounded-e": [s]
            }],
            "rounded-t": [{
              "rounded-t": [s]
            }],
            "rounded-r": [{
              "rounded-r": [s]
            }],
            "rounded-b": [{
              "rounded-b": [s]
            }],
            "rounded-l": [{
              "rounded-l": [s]
            }],
            "rounded-ss": [{
              "rounded-ss": [s]
            }],
            "rounded-se": [{
              "rounded-se": [s]
            }],
            "rounded-ee": [{
              "rounded-ee": [s]
            }],
            "rounded-es": [{
              "rounded-es": [s]
            }],
            "rounded-tl": [{
              "rounded-tl": [s]
            }],
            "rounded-tr": [{
              "rounded-tr": [s]
            }],
            "rounded-br": [{
              "rounded-br": [s]
            }],
            "rounded-bl": [{
              "rounded-bl": [s]
            }],
            "border-w": [{
              border: [a]
            }],
            "border-w-x": [{
              "border-x": [a]
            }],
            "border-w-y": [{
              "border-y": [a]
            }],
            "border-w-s": [{
              "border-s": [a]
            }],
            "border-w-e": [{
              "border-e": [a]
            }],
            "border-w-t": [{
              "border-t": [a]
            }],
            "border-w-r": [{
              "border-r": [a]
            }],
            "border-w-b": [{
              "border-b": [a]
            }],
            "border-w-l": [{
              "border-l": [a]
            }],
            "border-opacity": [{
              "border-opacity": [b]
            }],
            "border-style": [{
              border: [...H(), "hidden"]
            }],
            "divide-x": [{
              "divide-x": [a]
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
              "divide-y": [a]
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "divide-opacity": [{
              "divide-opacity": [b]
            }],
            "divide-style": [{
              divide: H()
            }],
            "border-color": [{
              border: [r]
            }],
            "border-color-x": [{
              "border-x": [r]
            }],
            "border-color-y": [{
              "border-y": [r]
            }],
            "border-color-s": [{
              "border-s": [r]
            }],
            "border-color-e": [{
              "border-e": [r]
            }],
            "border-color-t": [{
              "border-t": [r]
            }],
            "border-color-r": [{
              "border-r": [r]
            }],
            "border-color-b": [{
              "border-b": [r]
            }],
            "border-color-l": [{
              "border-l": [r]
            }],
            "divide-color": [{
              divide: [r]
            }],
            "outline-style": [{
              outline: ["", ...H()]
            }],
            "outline-offset": [{
              "outline-offset": [IWe, dT]
            }],
            "outline-w": [{
              outline: [IWe, trt]
            }],
            "outline-color": [{
              outline: [t]
            }],
            "ring-w": [{
              ring: U()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
              ring: [t]
            }],
            "ring-opacity": [{
              "ring-opacity": [b]
            }],
            "ring-offset-w": [{
              "ring-offset": [IWe, trt]
            }],
            "ring-offset-color": [{
              "ring-offset": [t]
            }],
            shadow: [{
              shadow: ["", "inner", "none", nrt, cLh]
            }],
            "shadow-color": [{
              shadow: [bSn]
            }],
            opacity: [{
              opacity: [b]
            }],
            "mix-blend": [{
              "mix-blend": [...W(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
              "bg-blend": W()
            }],
            filter: [{
              filter: ["", "none"]
            }],
            blur: [{
              blur: [n]
            }],
            brightness: [{
              brightness: [i]
            }],
            contrast: [{
              contrast: [l]
            }],
            "drop-shadow": [{
              "drop-shadow": ["", "none", nrt, dT]
            }],
            grayscale: [{
              grayscale: [c]
            }],
            "hue-rotate": [{
              "hue-rotate": [u]
            }],
            invert: [{
              invert: [d]
            }],
            saturate: [{
              saturate: [S]
            }],
            sepia: [{
              sepia: [w]
            }],
            "backdrop-filter": [{
              "backdrop-filter": ["", "none"]
            }],
            "backdrop-blur": [{
              "backdrop-blur": [n]
            }],
            "backdrop-brightness": [{
              "backdrop-brightness": [i]
            }],
            "backdrop-contrast": [{
              "backdrop-contrast": [l]
            }],
            "backdrop-grayscale": [{
              "backdrop-grayscale": [c]
            }],
            "backdrop-hue-rotate": [{
              "backdrop-hue-rotate": [u]
            }],
            "backdrop-invert": [{
              "backdrop-invert": [d]
            }],
            "backdrop-opacity": [{
              "backdrop-opacity": [b]
            }],
            "backdrop-saturate": [{
              "backdrop-saturate": [S]
            }],
            "backdrop-sepia": [{
              "backdrop-sepia": [w]
            }],
            "border-collapse": [{
              border: ["collapse", "separate"]
            }],
            "border-spacing": [{
              "border-spacing": [o]
            }],
            "border-spacing-x": [{
              "border-spacing-x": [o]
            }],
            "border-spacing-y": [{
              "border-spacing-y": [o]
            }],
            "table-layout": [{
              table: ["auto", "fixed"]
            }],
            caption: [{
              caption: ["top", "bottom"]
            }],
            transition: [{
              transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", dT]
            }],
            duration: [{
              duration: Y()
            }],
            ease: [{
              ease: ["linear", "in", "out", "in-out", dT]
            }],
            delay: [{
              delay: Y()
            }],
            animate: [{
              animate: ["none", "spin", "ping", "pulse", "bounce", dT]
            }],
            transform: [{
              transform: ["", "gpu", "none"]
            }],
            scale: [{
              scale: [k]
            }],
            "scale-x": [{
              "scale-x": [k]
            }],
            "scale-y": [{
              "scale-y": [k]
            }],
            rotate: [{
              rotate: [_Sn, dT]
            }],
            "translate-x": [{
              "translate-x": [A]
            }],
            "translate-y": [{
              "translate-y": [A]
            }],
            "skew-x": [{
              "skew-x": [T]
            }],
            "skew-y": [{
              "skew-y": [T]
            }],
            "transform-origin": [{
              origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", dT]
            }],
            accent: [{
              accent: ["auto", t]
            }],
            appearance: [{
              appearance: ["none", "auto"]
            }],
            cursor: [{
              cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", dT]
            }],
            "caret-color": [{
              caret: [t]
            }],
            "pointer-events": [{
              "pointer-events": ["none", "auto"]
            }],
            resize: [{
              resize: ["none", "y", "x", ""]
            }],
            "scroll-behavior": [{
              scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
              "scroll-m": O()
            }],
            "scroll-mx": [{
              "scroll-mx": O()
            }],
            "scroll-my": [{
              "scroll-my": O()
            }],
            "scroll-ms": [{
              "scroll-ms": O()
            }],
            "scroll-me": [{
              "scroll-me": O()
            }],
            "scroll-mt": [{
              "scroll-mt": O()
            }],
            "scroll-mr": [{
              "scroll-mr": O()
            }],
            "scroll-mb": [{
              "scroll-mb": O()
            }],
            "scroll-ml": [{
              "scroll-ml": O()
            }],
            "scroll-p": [{
              "scroll-p": O()
            }],
            "scroll-px": [{
              "scroll-px": O()
            }],
            "scroll-py": [{
              "scroll-py": O()
            }],
            "scroll-ps": [{
              "scroll-ps": O()
            }],
            "scroll-pe": [{
              "scroll-pe": O()
            }],
            "scroll-pt": [{
              "scroll-pt": O()
            }],
            "scroll-pr": [{
              "scroll-pr": O()
            }],
            "scroll-pb": [{
              "scroll-pb": O()
            }],
            "scroll-pl": [{
              "scroll-pl": O()
            }],
            "snap-align": [{
              snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
              snap: ["normal", "always"]
            }],
            "snap-type": [{
              snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
              snap: ["mandatory", "proximity"]
            }],
            touch: [{
              touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
              "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
              "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
              select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
              "will-change": ["auto", "scroll", "contents", "transform", dT]
            }],
            fill: [{
              fill: [t, "none"]
            }],
            "stroke-w": [{
              stroke: [IWe, trt, z6r]
            }],
            stroke: [{
              stroke: [t, "none"]
            }],
            sr: ["sr-only", "not-sr-only"],
            "forced-color-adjust": [{
              "forced-color-adjust": ["auto", "none"]
            }]
          },
          conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
          },
          conflictingClassGroupModifiers: {
            "font-size": ["leading"]
          }
        };
      }, wma = b61(pLh);
    }
  });