var CRe,
  fhr,
  IPt,
  NPt,
  hhr,
  ghr,
  SRe,
  RPt,
  bhr,
  yhr,
  whr,
  MPt,
  _hr,
  vhr,
  khr,
  xhr,
  Chr,
  PPt,
  Wp,
  jPt,
  Shr,
  Ehr,
  Ahr,
  Thr,
  $hr,
  Ihr,
  Nhr,
  HS,
  t$,
  GB,
  ERe,
  TJ,
  Rhr,
  Pc,
  n$,
  Mhr,
  Phr,
  jhr,
  Lhr,
  Dhr,
  Fhr,
  $J,
  WB,
  Ohr,
  LPt,
  zhr,
  Bhr,
  qhr,
  DPt,
  _5i = Te({
    "bundle-mjs.mjs"() {
      CRe = "-", fhr = i(r => {
        const e = ghr(r),
          {
            conflictingClassGroups: a,
            conflictingClassGroupModifiers: s
          } = r;
        return {
          getClassGroupId: i(p => {
            const m = p.split(CRe);
            return m[0] === "" && m.length !== 1 && m.shift(), IPt(m, e) || hhr(p);
          }, "getClassGroupId"),
          getConflictingClassGroupIds: i((p, m) => {
            const b = a[p] || [];
            return m && s[p] ? [...b, ...s[p]] : b;
          }, "getConflictingClassGroupIds")
        };
      }, "createClassGroupUtils"), IPt = i((r, e) => {
        if (r.length === 0) return e.classGroupId;
        const a = r[0],
          s = e.nextPart.get(a),
          l = s ? IPt(r.slice(1), s) : void 0;
        if (l) return l;
        if (e.validators.length === 0) return;
        const u = r.join(CRe);
        return e.validators.find(({
          validator: p
        }) => p(u))?.classGroupId;
      }, "getGroupRecursive"), NPt = /^\[(.+)\]$/, hhr = i(r => {
        if (NPt.test(r)) {
          const e = NPt.exec(r)[1],
            a = e?.substring(0, e.indexOf(":"));
          if (a) return "arbitrary.." + a;
        }
      }, "getGroupIdForArbitraryProperty"), ghr = i(r => {
        const {
            theme: e,
            prefix: a
          } = r,
          s = {
            nextPart: new Map(),
            validators: []
          };
        return yhr(Object.entries(r.classGroups), a).forEach(([u, p]) => {
          SRe(p, s, u, e);
        }), s;
      }, "createClassMap"), SRe = i((r, e, a, s) => {
        r.forEach(l => {
          if (typeof l == "string") {
            const u = l === "" ? e : RPt(e, l);
            u.classGroupId = a;
            return;
          }
          if (typeof l == "function") {
            if (bhr(l)) {
              SRe(l(s), e, a, s);
              return;
            }
            e.validators.push({
              validator: l,
              classGroupId: a
            });
            return;
          }
          Object.entries(l).forEach(([u, p]) => {
            SRe(p, RPt(e, u), a, s);
          });
        });
      }, "processClassesRecursively"), RPt = i((r, e) => {
        let a = r;
        return e.split(CRe).forEach(s => {
          a.nextPart.has(s) || a.nextPart.set(s, {
            nextPart: new Map(),
            validators: []
          }), a = a.nextPart.get(s);
        }), a;
      }, "getPart"), bhr = i(r => r.isThemeGetter, "isThemeGetter"), yhr = i((r, e) => e ? r.map(([a, s]) => {
        const l = s.map(u => typeof u == "string" ? e + u : typeof u == "object" ? Object.fromEntries(Object.entries(u).map(([p, m]) => [e + p, m])) : u);
        return [a, l];
      }) : r, "getPrefixedClassGroupEntries"), whr = i(r => {
        if (r < 1) return {
          get: i(() => {}, "get"),
          set: i(() => {}, "set")
        };
        let e = 0,
          a = new Map(),
          s = new Map();
        const l = i((u, p) => {
          a.set(u, p), e++, e > r && (e = 0, s = a, a = new Map());
        }, "update");
        return {
          get(u) {
            let p = a.get(u);
            if (p !== void 0) return p;
            if ((p = s.get(u)) !== void 0) return l(u, p), p;
          },
          set(u, p) {
            a.has(u) ? a.set(u, p) : l(u, p);
          }
        };
      }, "createLruCache"), MPt = "!", _hr = i(r => {
        const {
            separator: e,
            experimentalParseClassName: a
          } = r,
          s = e.length === 1,
          l = e[0],
          u = e.length,
          p = i(m => {
            const b = [];
            let g = 0,
              _ = 0,
              k;
            for (let $ = 0; $ < m.length; $++) {
              let I = m[$];
              if (g === 0) {
                if (I === l && (s || m.slice($, $ + u) === e)) {
                  b.push(m.slice(_, $)), _ = $ + u;
                  continue;
                }
                if (I === "/") {
                  k = $;
                  continue;
                }
              }
              I === "[" ? g++ : I === "]" && g--;
            }
            const x = b.length === 0 ? m : m.substring(_),
              C = x.startsWith(MPt),
              E = C ? x.substring(1) : x,
              A = k && k > _ ? k - _ : void 0;
            return {
              modifiers: b,
              hasImportantModifier: C,
              baseClassName: E,
              maybePostfixModifierPosition: A
            };
          }, "parseClassName");
        return a ? m => a({
          className: m,
          parseClassName: p
        }) : p;
      }, "createParseClassName"), vhr = i(r => {
        if (r.length <= 1) return r;
        const e = [];
        let a = [];
        return r.forEach(s => {
          s[0] === "[" ? (e.push(...a.sort(), s), a = []) : a.push(s);
        }), e.push(...a.sort()), e;
      }, "sortModifiers"), khr = i(r => ({
        cache: whr(r.cacheSize),
        parseClassName: _hr(r),
        ...fhr(r)
      }), "createConfigUtils"), xhr = /\s+/, Chr = i((r, e) => {
        const {
            parseClassName: a,
            getClassGroupId: s,
            getConflictingClassGroupIds: l
          } = e,
          u = [],
          p = r.trim().split(xhr);
        let m = "";
        for (let b = p.length - 1; b >= 0; b -= 1) {
          const g = p[b],
            {
              modifiers: _,
              hasImportantModifier: k,
              baseClassName: x,
              maybePostfixModifierPosition: C
            } = a(g);
          let E = !!C,
            A = s(E ? x.substring(0, C) : x);
          if (!A) {
            if (!E) {
              m = g + (m.length > 0 ? " " + m : m);
              continue;
            }
            if (A = s(x), !A) {
              m = g + (m.length > 0 ? " " + m : m);
              continue;
            }
            E = !1;
          }
          const $ = vhr(_).join(":"),
            I = k ? $ + MPt : $,
            R = I + A;
          if (u.includes(R)) continue;
          u.push(R);
          const M = l(A, E);
          for (let P = 0; P < M.length; ++P) {
            const j = M[P];
            u.push(I + j);
          }
          m = g + (m.length > 0 ? " " + m : m);
        }
        return m;
      }, "mergeClassList"), i(phr, "twJoin"), PPt = i(r => {
        if (typeof r == "string") return r;
        let e,
          a = "";
        for (let s = 0; s < r.length; s++) r[s] && (e = PPt(r[s])) && (a && (a += " "), a += e);
        return a;
      }, "toValue"), i(mhr, "createTailwindMerge"), Wp = i(r => {
        const e = i(a => a[r] || [], "themeGetter");
        return e.isThemeGetter = !0, e;
      }, "fromTheme"), jPt = /^\[(?:([a-z-]+):)?(.+)\]$/i, Shr = /^\d+\/\d+$/, Ehr = new Set(["px", "full", "screen"]), Ahr = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Thr = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, $hr = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/, Ihr = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Nhr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, HS = i(r => GB(r) || Ehr.has(r) || Shr.test(r), "isLength"), t$ = i(r => WB(r, "length", Ohr), "isArbitraryLength"), GB = i(r => !!r && !Number.isNaN(Number(r)), "isNumber"), ERe = i(r => WB(r, "number", GB), "isArbitraryNumber"), TJ = i(r => !!r && Number.isInteger(Number(r)), "isInteger"), Rhr = i(r => r.endsWith("%") && GB(r.slice(0, -1)), "isPercent"), Pc = i(r => jPt.test(r), "isArbitraryValue"), n$ = i(r => Ahr.test(r), "isTshirtSize"), Mhr = new Set(["length", "size", "percentage"]), Phr = i(r => WB(r, Mhr, LPt), "isArbitrarySize"), jhr = i(r => WB(r, "position", LPt), "isArbitraryPosition"), Lhr = new Set(["image", "url"]), Dhr = i(r => WB(r, Lhr, Bhr), "isArbitraryImage"), Fhr = i(r => WB(r, "", zhr), "isArbitraryShadow"), $J = i(() => !0, "isAny"), WB = i((r, e, a) => {
        const s = jPt.exec(r);
        return s ? s[1] ? typeof e == "string" ? s[1] === e : e.has(s[1]) : a(s[2]) : !1;
      }, "getIsArbitraryValue"), Ohr = i(r => Thr.test(r) && !$hr.test(r), "isLengthOnly"), LPt = i(() => !1, "isNever"), zhr = i(r => Ihr.test(r), "isShadow"), Bhr = i(r => Nhr.test(r), "isImage"), qhr = i(() => {
        const r = Wp("colors"),
          e = Wp("spacing"),
          a = Wp("blur"),
          s = Wp("brightness"),
          l = Wp("borderColor"),
          u = Wp("borderRadius"),
          p = Wp("borderSpacing"),
          m = Wp("borderWidth"),
          b = Wp("contrast"),
          g = Wp("grayscale"),
          _ = Wp("hueRotate"),
          k = Wp("invert"),
          x = Wp("gap"),
          C = Wp("gradientColorStops"),
          E = Wp("gradientColorStopPositions"),
          A = Wp("inset"),
          $ = Wp("margin"),
          I = Wp("opacity"),
          R = Wp("padding"),
          M = Wp("saturate"),
          P = Wp("scale"),
          j = Wp("sepia"),
          L = Wp("skew"),
          z = Wp("space"),
          B = Wp("translate"),
          F = i(() => ["auto", "contain", "none"], "getOverscroll"),
          q = i(() => ["auto", "hidden", "clip", "visible", "scroll"], "getOverflow"),
          H = i(() => ["auto", Pc, e], "getSpacingWithAutoAndArbitrary"),
          Z = i(() => [Pc, e], "getSpacingWithArbitrary"),
          V = i(() => ["", HS, t$], "getLengthWithEmptyAndArbitrary"),
          K = i(() => ["auto", GB, Pc], "getNumberWithAutoAndArbitrary"),
          X = i(() => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], "getPositions"),
          J = i(() => ["solid", "dashed", "dotted", "double", "none"], "getLineStyles"),
          te = i(() => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], "getBlendModes"),
          ne = i(() => ["start", "end", "center", "between", "around", "evenly", "stretch"], "getAlign"),
          ie = i(() => ["", "0", Pc], "getZeroAndEmpty"),
          W = i(() => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], "getBreaks"),
          oe = i(() => [GB, Pc], "getNumberAndArbitrary");
        return {
          cacheSize: 500,
          separator: ":",
          theme: {
            colors: [$J],
            spacing: [HS, t$],
            blur: ["none", "", n$, Pc],
            brightness: oe(),
            borderColor: [r],
            borderRadius: ["none", "", "full", n$, Pc],
            borderSpacing: Z(),
            borderWidth: V(),
            contrast: oe(),
            grayscale: ie(),
            hueRotate: oe(),
            invert: ie(),
            gap: Z(),
            gradientColorStops: [r],
            gradientColorStopPositions: [Rhr, t$],
            inset: H(),
            margin: H(),
            opacity: oe(),
            padding: Z(),
            saturate: oe(),
            scale: oe(),
            sepia: ie(),
            skew: oe(),
            space: Z(),
            translate: Z()
          },
          classGroups: {
            aspect: [{
              aspect: ["auto", "square", "video", Pc]
            }],
            container: ["container"],
            columns: [{
              columns: [n$]
            }],
            "break-after": [{
              "break-after": W()
            }],
            "break-before": [{
              "break-before": W()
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
              object: [...X(), Pc]
            }],
            overflow: [{
              overflow: q()
            }],
            "overflow-x": [{
              "overflow-x": q()
            }],
            "overflow-y": [{
              "overflow-y": q()
            }],
            overscroll: [{
              overscroll: F()
            }],
            "overscroll-x": [{
              "overscroll-x": F()
            }],
            "overscroll-y": [{
              "overscroll-y": F()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
              inset: [A]
            }],
            "inset-x": [{
              "inset-x": [A]
            }],
            "inset-y": [{
              "inset-y": [A]
            }],
            start: [{
              start: [A]
            }],
            end: [{
              end: [A]
            }],
            top: [{
              top: [A]
            }],
            right: [{
              right: [A]
            }],
            bottom: [{
              bottom: [A]
            }],
            left: [{
              left: [A]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
              z: ["auto", TJ, Pc]
            }],
            basis: [{
              basis: H()
            }],
            "flex-direction": [{
              flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
              flex: ["wrap", "wrap-reverse", "nowrap"]
            }],
            flex: [{
              flex: ["1", "auto", "initial", "none", Pc]
            }],
            grow: [{
              grow: ie()
            }],
            shrink: [{
              shrink: ie()
            }],
            order: [{
              order: ["first", "last", "none", TJ, Pc]
            }],
            "grid-cols": [{
              "grid-cols": [$J]
            }],
            "col-start-end": [{
              col: ["auto", {
                span: ["full", TJ, Pc]
              }, Pc]
            }],
            "col-start": [{
              "col-start": K()
            }],
            "col-end": [{
              "col-end": K()
            }],
            "grid-rows": [{
              "grid-rows": [$J]
            }],
            "row-start-end": [{
              row: ["auto", {
                span: [TJ, Pc]
              }, Pc]
            }],
            "row-start": [{
              "row-start": K()
            }],
            "row-end": [{
              "row-end": K()
            }],
            "grid-flow": [{
              "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
              "auto-cols": ["auto", "min", "max", "fr", Pc]
            }],
            "auto-rows": [{
              "auto-rows": ["auto", "min", "max", "fr", Pc]
            }],
            gap: [{
              gap: [x]
            }],
            "gap-x": [{
              "gap-x": [x]
            }],
            "gap-y": [{
              "gap-y": [x]
            }],
            "justify-content": [{
              justify: ["normal", ...ne()]
            }],
            "justify-items": [{
              "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
              "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
              content: ["normal", ...ne(), "baseline"]
            }],
            "align-items": [{
              items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
              self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
              "place-content": [...ne(), "baseline"]
            }],
            "place-items": [{
              "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
              "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
              p: [R]
            }],
            px: [{
              px: [R]
            }],
            py: [{
              py: [R]
            }],
            ps: [{
              ps: [R]
            }],
            pe: [{
              pe: [R]
            }],
            pt: [{
              pt: [R]
            }],
            pr: [{
              pr: [R]
            }],
            pb: [{
              pb: [R]
            }],
            pl: [{
              pl: [R]
            }],
            m: [{
              m: [$]
            }],
            mx: [{
              mx: [$]
            }],
            my: [{
              my: [$]
            }],
            ms: [{
              ms: [$]
            }],
            me: [{
              me: [$]
            }],
            mt: [{
              mt: [$]
            }],
            mr: [{
              mr: [$]
            }],
            mb: [{
              mb: [$]
            }],
            ml: [{
              ml: [$]
            }],
            "space-x": [{
              "space-x": [z]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
              "space-y": [z]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
              w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", Pc, e]
            }],
            "min-w": [{
              "min-w": [Pc, e, "min", "max", "fit"]
            }],
            "max-w": [{
              "max-w": [Pc, e, "none", "full", "min", "max", "fit", "prose", {
                screen: [n$]
              }, n$]
            }],
            h: [{
              h: [Pc, e, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
              "min-h": [Pc, e, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
              "max-h": [Pc, e, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
              size: [Pc, e, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
              text: ["base", n$, t$]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
              font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", ERe]
            }],
            "font-family": [{
              font: [$J]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
              tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", Pc]
            }],
            "line-clamp": [{
              "line-clamp": ["none", GB, ERe]
            }],
            leading: [{
              leading: ["none", "tight", "snug", "normal", "relaxed", "loose", HS, Pc]
            }],
            "list-image": [{
              "list-image": ["none", Pc]
            }],
            "list-style-type": [{
              list: ["none", "disc", "decimal", Pc]
            }],
            "list-style-position": [{
              list: ["inside", "outside"]
            }],
            "placeholder-color": [{
              placeholder: [r]
            }],
            "placeholder-opacity": [{
              "placeholder-opacity": [I]
            }],
            "text-alignment": [{
              text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
              text: [r]
            }],
            "text-opacity": [{
              "text-opacity": [I]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
              decoration: [...J(), "wavy"]
            }],
            "text-decoration-thickness": [{
              decoration: ["auto", "from-font", HS, t$]
            }],
            "underline-offset": [{
              "underline-offset": ["auto", HS, Pc]
            }],
            "text-decoration-color": [{
              decoration: [r]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
              text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
              indent: Z()
            }],
            "vertical-align": [{
              align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Pc]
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
              content: ["none", Pc]
            }],
            "bg-attachment": [{
              bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
              "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
              "bg-opacity": [I]
            }],
            "bg-origin": [{
              "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
              bg: [...X(), jhr]
            }],
            "bg-repeat": [{
              bg: ["no-repeat", {
                repeat: ["", "x", "y", "round", "space"]
              }]
            }],
            "bg-size": [{
              bg: ["auto", "cover", "contain", Phr]
            }],
            "bg-image": [{
              bg: ["none", {
                "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
              }, Dhr]
            }],
            "bg-color": [{
              bg: [r]
            }],
            "gradient-from-pos": [{
              from: [E]
            }],
            "gradient-via-pos": [{
              via: [E]
            }],
            "gradient-to-pos": [{
              to: [E]
            }],
            "gradient-from": [{
              from: [C]
            }],
            "gradient-via": [{
              via: [C]
            }],
            "gradient-to": [{
              to: [C]
            }],
            rounded: [{
              rounded: [u]
            }],
            "rounded-s": [{
              "rounded-s": [u]
            }],
            "rounded-e": [{
              "rounded-e": [u]
            }],
            "rounded-t": [{
              "rounded-t": [u]
            }],
            "rounded-r": [{
              "rounded-r": [u]
            }],
            "rounded-b": [{
              "rounded-b": [u]
            }],
            "rounded-l": [{
              "rounded-l": [u]
            }],
            "rounded-ss": [{
              "rounded-ss": [u]
            }],
            "rounded-se": [{
              "rounded-se": [u]
            }],
            "rounded-ee": [{
              "rounded-ee": [u]
            }],
            "rounded-es": [{
              "rounded-es": [u]
            }],
            "rounded-tl": [{
              "rounded-tl": [u]
            }],
            "rounded-tr": [{
              "rounded-tr": [u]
            }],
            "rounded-br": [{
              "rounded-br": [u]
            }],
            "rounded-bl": [{
              "rounded-bl": [u]
            }],
            "border-w": [{
              border: [m]
            }],
            "border-w-x": [{
              "border-x": [m]
            }],
            "border-w-y": [{
              "border-y": [m]
            }],
            "border-w-s": [{
              "border-s": [m]
            }],
            "border-w-e": [{
              "border-e": [m]
            }],
            "border-w-t": [{
              "border-t": [m]
            }],
            "border-w-r": [{
              "border-r": [m]
            }],
            "border-w-b": [{
              "border-b": [m]
            }],
            "border-w-l": [{
              "border-l": [m]
            }],
            "border-opacity": [{
              "border-opacity": [I]
            }],
            "border-style": [{
              border: [...J(), "hidden"]
            }],
            "divide-x": [{
              "divide-x": [m]
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
              "divide-y": [m]
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "divide-opacity": [{
              "divide-opacity": [I]
            }],
            "divide-style": [{
              divide: J()
            }],
            "border-color": [{
              border: [l]
            }],
            "border-color-x": [{
              "border-x": [l]
            }],
            "border-color-y": [{
              "border-y": [l]
            }],
            "border-color-s": [{
              "border-s": [l]
            }],
            "border-color-e": [{
              "border-e": [l]
            }],
            "border-color-t": [{
              "border-t": [l]
            }],
            "border-color-r": [{
              "border-r": [l]
            }],
            "border-color-b": [{
              "border-b": [l]
            }],
            "border-color-l": [{
              "border-l": [l]
            }],
            "divide-color": [{
              divide: [l]
            }],
            "outline-style": [{
              outline: ["", ...J()]
            }],
            "outline-offset": [{
              "outline-offset": [HS, Pc]
            }],
            "outline-w": [{
              outline: [HS, t$]
            }],
            "outline-color": [{
              outline: [r]
            }],
            "ring-w": [{
              ring: V()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
              ring: [r]
            }],
            "ring-opacity": [{
              "ring-opacity": [I]
            }],
            "ring-offset-w": [{
              "ring-offset": [HS, t$]
            }],
            "ring-offset-color": [{
              "ring-offset": [r]
            }],
            shadow: [{
              shadow: ["", "inner", "none", n$, Fhr]
            }],
            "shadow-color": [{
              shadow: [$J]
            }],
            opacity: [{
              opacity: [I]
            }],
            "mix-blend": [{
              "mix-blend": [...te(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
              "bg-blend": te()
            }],
            filter: [{
              filter: ["", "none"]
            }],
            blur: [{
              blur: [a]
            }],
            brightness: [{
              brightness: [s]
            }],
            contrast: [{
              contrast: [b]
            }],
            "drop-shadow": [{
              "drop-shadow": ["", "none", n$, Pc]
            }],
            grayscale: [{
              grayscale: [g]
            }],
            "hue-rotate": [{
              "hue-rotate": [_]
            }],
            invert: [{
              invert: [k]
            }],
            saturate: [{
              saturate: [M]
            }],
            sepia: [{
              sepia: [j]
            }],
            "backdrop-filter": [{
              "backdrop-filter": ["", "none"]
            }],
            "backdrop-blur": [{
              "backdrop-blur": [a]
            }],
            "backdrop-brightness": [{
              "backdrop-brightness": [s]
            }],
            "backdrop-contrast": [{
              "backdrop-contrast": [b]
            }],
            "backdrop-grayscale": [{
              "backdrop-grayscale": [g]
            }],
            "backdrop-hue-rotate": [{
              "backdrop-hue-rotate": [_]
            }],
            "backdrop-invert": [{
              "backdrop-invert": [k]
            }],
            "backdrop-opacity": [{
              "backdrop-opacity": [I]
            }],
            "backdrop-saturate": [{
              "backdrop-saturate": [M]
            }],
            "backdrop-sepia": [{
              "backdrop-sepia": [j]
            }],
            "border-collapse": [{
              border: ["collapse", "separate"]
            }],
            "border-spacing": [{
              "border-spacing": [p]
            }],
            "border-spacing-x": [{
              "border-spacing-x": [p]
            }],
            "border-spacing-y": [{
              "border-spacing-y": [p]
            }],
            "table-layout": [{
              table: ["auto", "fixed"]
            }],
            caption: [{
              caption: ["top", "bottom"]
            }],
            transition: [{
              transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", Pc]
            }],
            duration: [{
              duration: oe()
            }],
            ease: [{
              ease: ["linear", "in", "out", "in-out", Pc]
            }],
            delay: [{
              delay: oe()
            }],
            animate: [{
              animate: ["none", "spin", "ping", "pulse", "bounce", Pc]
            }],
            transform: [{
              transform: ["", "gpu", "none"]
            }],
            scale: [{
              scale: [P]
            }],
            "scale-x": [{
              "scale-x": [P]
            }],
            "scale-y": [{
              "scale-y": [P]
            }],
            rotate: [{
              rotate: [TJ, Pc]
            }],
            "translate-x": [{
              "translate-x": [B]
            }],
            "translate-y": [{
              "translate-y": [B]
            }],
            "skew-x": [{
              "skew-x": [L]
            }],
            "skew-y": [{
              "skew-y": [L]
            }],
            "transform-origin": [{
              origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", Pc]
            }],
            accent: [{
              accent: ["auto", r]
            }],
            appearance: [{
              appearance: ["none", "auto"]
            }],
            cursor: [{
              cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Pc]
            }],
            "caret-color": [{
              caret: [r]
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
              "scroll-m": Z()
            }],
            "scroll-mx": [{
              "scroll-mx": Z()
            }],
            "scroll-my": [{
              "scroll-my": Z()
            }],
            "scroll-ms": [{
              "scroll-ms": Z()
            }],
            "scroll-me": [{
              "scroll-me": Z()
            }],
            "scroll-mt": [{
              "scroll-mt": Z()
            }],
            "scroll-mr": [{
              "scroll-mr": Z()
            }],
            "scroll-mb": [{
              "scroll-mb": Z()
            }],
            "scroll-ml": [{
              "scroll-ml": Z()
            }],
            "scroll-p": [{
              "scroll-p": Z()
            }],
            "scroll-px": [{
              "scroll-px": Z()
            }],
            "scroll-py": [{
              "scroll-py": Z()
            }],
            "scroll-ps": [{
              "scroll-ps": Z()
            }],
            "scroll-pe": [{
              "scroll-pe": Z()
            }],
            "scroll-pt": [{
              "scroll-pt": Z()
            }],
            "scroll-pr": [{
              "scroll-pr": Z()
            }],
            "scroll-pb": [{
              "scroll-pb": Z()
            }],
            "scroll-pl": [{
              "scroll-pl": Z()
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
              "will-change": ["auto", "scroll", "contents", "transform", Pc]
            }],
            fill: [{
              fill: [r, "none"]
            }],
            "stroke-w": [{
              stroke: [HS, t$, ERe]
            }],
            stroke: [{
              stroke: [r, "none"]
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
      }, "getDefaultConfig"), DPt = mhr(qhr);
    }
  });