var cPi,
  mDl,
  B1s,
  U1s,
  gDl,
  fDl,
  lPi,
  $1s,
  vDl,
  _Dl,
  bDl,
  H1s,
  yDl,
  SDl,
  kDl,
  wDl,
  CDl,
  W1s,
  _N,
  G1s,
  TDl,
  EDl,
  IDl,
  xDl,
  ADl,
  RDl,
  MDl,
  HDe,
  y4e,
  vbt,
  uPi,
  cUt,
  DDl,
  vw,
  S4e,
  PDl,
  LDl,
  NDl,
  ODl,
  FDl,
  BDl,
  lUt,
  _bt,
  UDl,
  j1s,
  $Dl,
  HDl,
  WDl,
  V1s,
  ykf = W({
    "bundle-mjs.js"() {
      I(), cPi = "-", mDl = e => {
        const t = fDl(e),
          {
            conflictingClassGroups: n,
            conflictingClassGroupModifiers: i
          } = e;
        return {
          getClassGroupId: o => {
            const a = o.split(cPi);
            return a[0] === "" && a.length !== 1 && a.shift(), B1s(a, t) || gDl(o);
          },
          getConflictingClassGroupIds: (o, a) => {
            const c = n[o] || [];
            return a && i[o] ? [...c, ...i[o]] : c;
          }
        };
      }, B1s = (e, t) => {
        if (e.length === 0) return t.classGroupId;
        const n = e[0],
          i = t.nextPart.get(n),
          r = i ? B1s(e.slice(1), i) : void 0;
        if (r) return r;
        if (t.validators.length === 0) return;
        const s = e.join(cPi);
        return t.validators.find(({
          validator: o
        }) => o(s))?.classGroupId;
      }, U1s = /^\[(.+)\]$/, gDl = e => {
        if (U1s.test(e)) {
          const t = U1s.exec(e)[1],
            n = t?.substring(0, t.indexOf(":"));
          if (n) return "arbitrary.." + n;
        }
      }, fDl = e => {
        const {
            theme: t,
            prefix: n
          } = e,
          i = {
            nextPart: new Map(),
            validators: []
          };
        return _Dl(Object.entries(e.classGroups), n).forEach(([s, o]) => {
          lPi(o, i, s, t);
        }), i;
      }, lPi = (e, t, n, i) => {
        e.forEach(r => {
          if (typeof r == "string") {
            const s = r === "" ? t : $1s(t, r);
            s.classGroupId = n;
            return;
          }
          if (typeof r == "function") {
            if (vDl(r)) {
              lPi(r(i), t, n, i);
              return;
            }
            t.validators.push({
              validator: r,
              classGroupId: n
            });
            return;
          }
          Object.entries(r).forEach(([s, o]) => {
            lPi(o, $1s(t, s), n, i);
          });
        });
      }, $1s = (e, t) => {
        let n = e;
        return t.split(cPi).forEach(i => {
          n.nextPart.has(i) || n.nextPart.set(i, {
            nextPart: new Map(),
            validators: []
          }), n = n.nextPart.get(i);
        }), n;
      }, vDl = e => e.isThemeGetter, _Dl = (e, t) => t ? e.map(([n, i]) => {
        const r = i.map(s => typeof s == "string" ? t + s : typeof s == "object" ? Object.fromEntries(Object.entries(s).map(([o, a]) => [t + o, a])) : s);
        return [n, r];
      }) : e, bDl = e => {
        if (e < 1) return {
          get: () => {},
          set: () => {}
        };
        let t = 0,
          n = new Map(),
          i = new Map();
        const r = (s, o) => {
          n.set(s, o), t++, t > e && (t = 0, i = n, n = new Map());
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
      }, H1s = "!", yDl = e => {
        const {
            separator: t,
            experimentalParseClassName: n
          } = e,
          i = t.length === 1,
          r = t[0],
          s = t.length,
          o = a => {
            const c = [];
            let l = 0,
              u = 0,
              h;
            for (let b = 0; b < a.length; b++) {
              let y = a[b];
              if (l === 0) {
                if (y === r && (i || a.slice(b, b + s) === t)) {
                  c.push(a.slice(u, b)), u = b + s;
                  continue;
                }
                if (y === "/") {
                  h = b;
                  continue;
                }
              }
              y === "[" ? l++ : y === "]" && l--;
            }
            const p = c.length === 0 ? a : a.substring(u),
              g = p.startsWith(H1s),
              f = g ? p.substring(1) : p,
              v = h && h > u ? h - u : void 0;
            return {
              modifiers: c,
              hasImportantModifier: g,
              baseClassName: f,
              maybePostfixModifierPosition: v
            };
          };
        return n ? a => n({
          className: a,
          parseClassName: o
        }) : o;
      }, SDl = e => {
        if (e.length <= 1) return e;
        const t = [];
        let n = [];
        return e.forEach(i => {
          i[0] === "[" ? (t.push(...n.sort(), i), n = []) : n.push(i);
        }), t.push(...n.sort()), t;
      }, kDl = e => ({
        cache: bDl(e.cacheSize),
        parseClassName: yDl(e),
        ...mDl(e)
      }), wDl = /\s+/, CDl = (e, t) => {
        const {
            parseClassName: n,
            getClassGroupId: i,
            getConflictingClassGroupIds: r
          } = t,
          s = [],
          o = e.trim().split(wDl);
        let a = "";
        for (let c = o.length - 1; c >= 0; c -= 1) {
          const l = o[c],
            {
              modifiers: u,
              hasImportantModifier: h,
              baseClassName: p,
              maybePostfixModifierPosition: g
            } = n(l);
          let f = !!g,
            v = i(f ? p.substring(0, g) : p);
          if (!v) {
            if (!f) {
              a = l + (a.length > 0 ? " " + a : a);
              continue;
            }
            if (v = i(p), !v) {
              a = l + (a.length > 0 ? " " + a : a);
              continue;
            }
            f = !1;
          }
          const b = SDl(u).join(":"),
            y = h ? b + H1s : b,
            w = y + v;
          if (s.includes(w)) continue;
          s.push(w);
          const E = r(v, f);
          for (let x = 0; x < E.length; ++x) {
            const A = E[x];
            s.push(y + A);
          }
          a = l + (a.length > 0 ? " " + a : a);
        }
        return a;
      }, W1s = e => {
        if (typeof e == "string") return e;
        let t,
          n = "";
        for (let i = 0; i < e.length; i++) e[i] && (t = W1s(e[i])) && (n && (n += " "), n += t);
        return n;
      }, _N = e => {
        const t = n => n[e] || [];
        return t.isThemeGetter = !0, t;
      }, G1s = /^\[(?:([a-z-]+):)?(.+)\]$/i, TDl = /^\d+\/\d+$/, EDl = new Set(["px", "full", "screen"]), IDl = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, xDl = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, ADl = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/, RDl = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, MDl = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, HDe = e => vbt(e) || EDl.has(e) || TDl.test(e), y4e = e => _bt(e, "length", UDl), vbt = e => !!e && !Number.isNaN(Number(e)), uPi = e => _bt(e, "number", vbt), cUt = e => !!e && Number.isInteger(Number(e)), DDl = e => e.endsWith("%") && vbt(e.slice(0, -1)), vw = e => G1s.test(e), S4e = e => IDl.test(e), PDl = new Set(["length", "size", "percentage"]), LDl = e => _bt(e, PDl, j1s), NDl = e => _bt(e, "position", j1s), ODl = new Set(["image", "url"]), FDl = e => _bt(e, ODl, HDl), BDl = e => _bt(e, "", $Dl), lUt = () => !0, _bt = (e, t, n) => {
        const i = G1s.exec(e);
        return i ? i[1] ? typeof t == "string" ? i[1] === t : t.has(i[1]) : n(i[2]) : !1;
      }, UDl = e => xDl.test(e) && !ADl.test(e), j1s = () => !1, $Dl = e => RDl.test(e), HDl = e => MDl.test(e), WDl = () => {
        const e = _N("colors"),
          t = _N("spacing"),
          n = _N("blur"),
          i = _N("brightness"),
          r = _N("borderColor"),
          s = _N("borderRadius"),
          o = _N("borderSpacing"),
          a = _N("borderWidth"),
          c = _N("contrast"),
          l = _N("grayscale"),
          u = _N("hueRotate"),
          h = _N("invert"),
          p = _N("gap"),
          g = _N("gradientColorStops"),
          f = _N("gradientColorStopPositions"),
          v = _N("inset"),
          b = _N("margin"),
          y = _N("opacity"),
          w = _N("padding"),
          E = _N("saturate"),
          x = _N("scale"),
          A = _N("sepia"),
          M = _N("skew"),
          D = _N("space"),
          L = _N("translate"),
          O = () => ["auto", "contain", "none"],
          F = () => ["auto", "hidden", "clip", "visible", "scroll"],
          H = () => ["auto", vw, t],
          B = () => [vw, t],
          G = () => ["", HDe, y4e],
          j = () => ["auto", vbt, vw],
          q = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
          z = () => ["solid", "dashed", "dotted", "double", "none"],
          Y = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
          Z = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
          X = () => ["", "0", vw],
          K = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
          Q = () => [vbt, vw];
        return {
          cacheSize: 500,
          separator: ":",
          theme: {
            colors: [lUt],
            spacing: [HDe, y4e],
            blur: ["none", "", S4e, vw],
            brightness: Q(),
            borderColor: [e],
            borderRadius: ["none", "", "full", S4e, vw],
            borderSpacing: B(),
            borderWidth: G(),
            contrast: Q(),
            grayscale: X(),
            hueRotate: Q(),
            invert: X(),
            gap: B(),
            gradientColorStops: [e],
            gradientColorStopPositions: [DDl, y4e],
            inset: H(),
            margin: H(),
            opacity: Q(),
            padding: B(),
            saturate: Q(),
            scale: Q(),
            sepia: X(),
            skew: Q(),
            space: B(),
            translate: B()
          },
          classGroups: {
            aspect: [{
              aspect: ["auto", "square", "video", vw]
            }],
            container: ["container"],
            columns: [{
              columns: [S4e]
            }],
            "break-after": [{
              "break-after": K()
            }],
            "break-before": [{
              "break-before": K()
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
              object: [...q(), vw]
            }],
            overflow: [{
              overflow: F()
            }],
            "overflow-x": [{
              "overflow-x": F()
            }],
            "overflow-y": [{
              "overflow-y": F()
            }],
            overscroll: [{
              overscroll: O()
            }],
            "overscroll-x": [{
              "overscroll-x": O()
            }],
            "overscroll-y": [{
              "overscroll-y": O()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
              inset: [v]
            }],
            "inset-x": [{
              "inset-x": [v]
            }],
            "inset-y": [{
              "inset-y": [v]
            }],
            start: [{
              start: [v]
            }],
            end: [{
              end: [v]
            }],
            top: [{
              top: [v]
            }],
            right: [{
              right: [v]
            }],
            bottom: [{
              bottom: [v]
            }],
            left: [{
              left: [v]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
              z: ["auto", cUt, vw]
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
              flex: ["1", "auto", "initial", "none", vw]
            }],
            grow: [{
              grow: X()
            }],
            shrink: [{
              shrink: X()
            }],
            order: [{
              order: ["first", "last", "none", cUt, vw]
            }],
            "grid-cols": [{
              "grid-cols": [lUt]
            }],
            "col-start-end": [{
              col: ["auto", {
                span: ["full", cUt, vw]
              }, vw]
            }],
            "col-start": [{
              "col-start": j()
            }],
            "col-end": [{
              "col-end": j()
            }],
            "grid-rows": [{
              "grid-rows": [lUt]
            }],
            "row-start-end": [{
              row: ["auto", {
                span: [cUt, vw]
              }, vw]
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
              "auto-cols": ["auto", "min", "max", "fr", vw]
            }],
            "auto-rows": [{
              "auto-rows": ["auto", "min", "max", "fr", vw]
            }],
            gap: [{
              gap: [p]
            }],
            "gap-x": [{
              "gap-x": [p]
            }],
            "gap-y": [{
              "gap-y": [p]
            }],
            "justify-content": [{
              justify: ["normal", ...Z()]
            }],
            "justify-items": [{
              "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
              "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
              content: ["normal", ...Z(), "baseline"]
            }],
            "align-items": [{
              items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
              self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
              "place-content": [...Z(), "baseline"]
            }],
            "place-items": [{
              "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
              "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
              p: [w]
            }],
            px: [{
              px: [w]
            }],
            py: [{
              py: [w]
            }],
            ps: [{
              ps: [w]
            }],
            pe: [{
              pe: [w]
            }],
            pt: [{
              pt: [w]
            }],
            pr: [{
              pr: [w]
            }],
            pb: [{
              pb: [w]
            }],
            pl: [{
              pl: [w]
            }],
            m: [{
              m: [b]
            }],
            mx: [{
              mx: [b]
            }],
            my: [{
              my: [b]
            }],
            ms: [{
              ms: [b]
            }],
            me: [{
              me: [b]
            }],
            mt: [{
              mt: [b]
            }],
            mr: [{
              mr: [b]
            }],
            mb: [{
              mb: [b]
            }],
            ml: [{
              ml: [b]
            }],
            "space-x": [{
              "space-x": [D]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
              "space-y": [D]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
              w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", vw, t]
            }],
            "min-w": [{
              "min-w": [vw, t, "min", "max", "fit"]
            }],
            "max-w": [{
              "max-w": [vw, t, "none", "full", "min", "max", "fit", "prose", {
                screen: [S4e]
              }, S4e]
            }],
            h: [{
              h: [vw, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
              "min-h": [vw, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
              "max-h": [vw, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
              size: [vw, t, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
              text: ["base", S4e, y4e]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
              font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", uPi]
            }],
            "font-family": [{
              font: [lUt]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
              tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", vw]
            }],
            "line-clamp": [{
              "line-clamp": ["none", vbt, uPi]
            }],
            leading: [{
              leading: ["none", "tight", "snug", "normal", "relaxed", "loose", HDe, vw]
            }],
            "list-image": [{
              "list-image": ["none", vw]
            }],
            "list-style-type": [{
              list: ["none", "disc", "decimal", vw]
            }],
            "list-style-position": [{
              list: ["inside", "outside"]
            }],
            "placeholder-color": [{
              placeholder: [e]
            }],
            "placeholder-opacity": [{
              "placeholder-opacity": [y]
            }],
            "text-alignment": [{
              text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
              text: [e]
            }],
            "text-opacity": [{
              "text-opacity": [y]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
              decoration: [...z(), "wavy"]
            }],
            "text-decoration-thickness": [{
              decoration: ["auto", "from-font", HDe, y4e]
            }],
            "underline-offset": [{
              "underline-offset": ["auto", HDe, vw]
            }],
            "text-decoration-color": [{
              decoration: [e]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
              text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
              indent: B()
            }],
            "vertical-align": [{
              align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", vw]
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
              content: ["none", vw]
            }],
            "bg-attachment": [{
              bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
              "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
              "bg-opacity": [y]
            }],
            "bg-origin": [{
              "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
              bg: [...q(), NDl]
            }],
            "bg-repeat": [{
              bg: ["no-repeat", {
                repeat: ["", "x", "y", "round", "space"]
              }]
            }],
            "bg-size": [{
              bg: ["auto", "cover", "contain", LDl]
            }],
            "bg-image": [{
              bg: ["none", {
                "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
              }, FDl]
            }],
            "bg-color": [{
              bg: [e]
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
              from: [g]
            }],
            "gradient-via": [{
              via: [g]
            }],
            "gradient-to": [{
              to: [g]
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
              "border-opacity": [y]
            }],
            "border-style": [{
              border: [...z(), "hidden"]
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
              "divide-opacity": [y]
            }],
            "divide-style": [{
              divide: z()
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
              outline: ["", ...z()]
            }],
            "outline-offset": [{
              "outline-offset": [HDe, vw]
            }],
            "outline-w": [{
              outline: [HDe, y4e]
            }],
            "outline-color": [{
              outline: [e]
            }],
            "ring-w": [{
              ring: G()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
              ring: [e]
            }],
            "ring-opacity": [{
              "ring-opacity": [y]
            }],
            "ring-offset-w": [{
              "ring-offset": [HDe, y4e]
            }],
            "ring-offset-color": [{
              "ring-offset": [e]
            }],
            shadow: [{
              shadow: ["", "inner", "none", S4e, BDl]
            }],
            "shadow-color": [{
              shadow: [lUt]
            }],
            opacity: [{
              opacity: [y]
            }],
            "mix-blend": [{
              "mix-blend": [...Y(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
              "bg-blend": Y()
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
              contrast: [c]
            }],
            "drop-shadow": [{
              "drop-shadow": ["", "none", S4e, vw]
            }],
            grayscale: [{
              grayscale: [l]
            }],
            "hue-rotate": [{
              "hue-rotate": [u]
            }],
            invert: [{
              invert: [h]
            }],
            saturate: [{
              saturate: [E]
            }],
            sepia: [{
              sepia: [A]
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
              "backdrop-contrast": [c]
            }],
            "backdrop-grayscale": [{
              "backdrop-grayscale": [l]
            }],
            "backdrop-hue-rotate": [{
              "backdrop-hue-rotate": [u]
            }],
            "backdrop-invert": [{
              "backdrop-invert": [h]
            }],
            "backdrop-opacity": [{
              "backdrop-opacity": [y]
            }],
            "backdrop-saturate": [{
              "backdrop-saturate": [E]
            }],
            "backdrop-sepia": [{
              "backdrop-sepia": [A]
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
              transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", vw]
            }],
            duration: [{
              duration: Q()
            }],
            ease: [{
              ease: ["linear", "in", "out", "in-out", vw]
            }],
            delay: [{
              delay: Q()
            }],
            animate: [{
              animate: ["none", "spin", "ping", "pulse", "bounce", vw]
            }],
            transform: [{
              transform: ["", "gpu", "none"]
            }],
            scale: [{
              scale: [x]
            }],
            "scale-x": [{
              "scale-x": [x]
            }],
            "scale-y": [{
              "scale-y": [x]
            }],
            rotate: [{
              rotate: [cUt, vw]
            }],
            "translate-x": [{
              "translate-x": [L]
            }],
            "translate-y": [{
              "translate-y": [L]
            }],
            "skew-x": [{
              "skew-x": [M]
            }],
            "skew-y": [{
              "skew-y": [M]
            }],
            "transform-origin": [{
              origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", vw]
            }],
            accent: [{
              accent: ["auto", e]
            }],
            appearance: [{
              appearance: ["none", "auto"]
            }],
            cursor: [{
              cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", vw]
            }],
            "caret-color": [{
              caret: [e]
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
              "scroll-m": B()
            }],
            "scroll-mx": [{
              "scroll-mx": B()
            }],
            "scroll-my": [{
              "scroll-my": B()
            }],
            "scroll-ms": [{
              "scroll-ms": B()
            }],
            "scroll-me": [{
              "scroll-me": B()
            }],
            "scroll-mt": [{
              "scroll-mt": B()
            }],
            "scroll-mr": [{
              "scroll-mr": B()
            }],
            "scroll-mb": [{
              "scroll-mb": B()
            }],
            "scroll-ml": [{
              "scroll-ml": B()
            }],
            "scroll-p": [{
              "scroll-p": B()
            }],
            "scroll-px": [{
              "scroll-px": B()
            }],
            "scroll-py": [{
              "scroll-py": B()
            }],
            "scroll-ps": [{
              "scroll-ps": B()
            }],
            "scroll-pe": [{
              "scroll-pe": B()
            }],
            "scroll-pt": [{
              "scroll-pt": B()
            }],
            "scroll-pr": [{
              "scroll-pr": B()
            }],
            "scroll-pb": [{
              "scroll-pb": B()
            }],
            "scroll-pl": [{
              "scroll-pl": B()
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
              "will-change": ["auto", "scroll", "contents", "transform", vw]
            }],
            fill: [{
              fill: [e, "none"]
            }],
            "stroke-w": [{
              stroke: [HDe, y4e, uPi]
            }],
            stroke: [{
              stroke: [e, "none"]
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
      }, V1s = bkf(WDl);
    }
  });