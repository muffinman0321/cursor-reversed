dEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let {
            controls: r,
            tableMaxHeight: s
          } = j6(O$),
          o = zTn(r, "table"),
          a = GPi(r, "copy"),
          c = GPi(r, "download"),
          l = GPi(r, "fullscreen");
        return Lo(JNl, {
          className: t,
          maxHeight: s,
          showControls: o,
          showCopy: a,
          showDownload: c,
          showFullscreen: l,
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), dEs.displayName = "MarkdownTable", hEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("thead", {
          className: r("bg-muted/80", t),
          "data-streamdown": "table-header",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), hEs.displayName = "MarkdownThead", pEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("tbody", {
          className: r("divide-y divide-border", t),
          "data-streamdown": "table-body",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), pEs.displayName = "MarkdownTbody", mEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("tr", {
          className: r("border-border", t),
          "data-streamdown": "table-row",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), mEs.displayName = "MarkdownTr", gEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("th", {
          className: r("whitespace-nowrap px-4 py-2 text-left font-semibold text-sm", t),
          "data-streamdown": "table-header-cell",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), gEs.displayName = "MarkdownTh", fEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("td", {
          className: r("px-4 py-2 text-sm", t),
          "data-streamdown": "table-cell",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), fEs.displayName = "MarkdownTd", vEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("blockquote", {
          className: r("my-4 border-muted-foreground/30 border-l-4 pl-4 text-muted-foreground italic", t),
          "data-streamdown": "blockquote",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), vEs.displayName = "MarkdownBlockquote", _Es = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("sup", {
          className: r("text-sm", t),
          "data-streamdown": "superscript",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), _Es.displayName = "MarkdownSup", bEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        let r = i0();
        return Lo("sub", {
          className: r("text-sm", t),
          "data-streamdown": "subscript",
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), bEs.displayName = "MarkdownSub", yEs = LD(({
        children: e,
        className: t,
        node: n,
        ...i
      }) => {
        if ("data-footnotes" in i) {
          let r = o => {
              var a, c;
              if (!Sbt(o)) return !1;
              let l = Array.isArray(o.props.children) ? o.props.children : [o.props.children],
                u = !1,
                h = !1;
              for (let p of l) if (p) {
                if (typeof p == "string") p.trim() !== "" && (u = !0);else if (Sbt(p)) if (((a = p.props) == null ? void 0 : a["data-footnote-backref"]) !== void 0) h = !0;else {
                  let g = Array.isArray(p.props.children) ? p.props.children : [p.props.children];
                  for (let f of g) {
                    if (typeof f == "string" && f.trim() !== "") {
                      u = !0;
                      break;
                    }
                    if (Sbt(f) && ((c = f.props) == null ? void 0 : c["data-footnote-backref"]) === void 0) {
                      u = !0;
                      break;
                    }
                  }
                }
              }
              return h && !u;
            },
            s = Array.isArray(e) ? e.map(o => {
              if (!Sbt(o)) return o;
              if (o.type === jPi) {
                let a = (Array.isArray(o.props.children) ? o.props.children : [o.props.children]).filter(c => !r(c));
                return a.length === 0 ? null : {
                  ...o,
                  props: {
                    ...o.props,
                    children: a
                  }
                };
              }
              return o;
            }) : e;
          return (Array.isArray(s) ? s.some(o => o !== null) : s !== null) ? Lo("section", {
            className: t,
            ...i,
            children: s
          }) : null;
        }
        return Lo("section", {
          className: t,
          ...i,
          children: e
        });
      }, (e, t) => E2(e, t)), yEs.displayName = "MarkdownSection", a2l = ({
        node: e,
        className: t,
        children: n,
        ...i
      }) => {
        var r, s;
        let o = i0(),
          a = !("data-block" in i),
          {
            mermaid: c,
            controls: l,
            lineNumbers: u
          } = j6(O$),
          h = HPi(),
          p = bNl(),
          g = t?.match(i2l),
          f = (r = g?.at(1)) != null ? r : "",
          v = zNl(f);
        if (a) return Lo("code", {
          className: o("rounded bg-muted px-1.5 py-0.5 font-mono text-sm", t),
          "data-streamdown": "inline-code",
          ...i,
          children: n
        });
        let b = (s = e?.properties) == null ? void 0 : s.metastring,
          y = b?.match(e2l),
          w = y ? Number.parseInt(y[1], 10) : void 0,
          E = w !== void 0 && w >= 1 ? w : void 0,
          x = !(b && t2l.test(b)) && u !== !1,
          A = "";
        if (Sbt(n) && n.props && typeof n.props == "object" && "children" in n.props && typeof n.props.children == "string" ? A = n.props.children : typeof n == "string" && (A = n), v) {
          let H = v.component;
          return Lo(TTs, {
            fallback: Lo(VTs, {}),
            children: Lo(H, {
              code: A,
              isIncomplete: p,
              language: f,
              meta: b
            })
          });
        }
        if (f === "mermaid" && h) {
          let H = zTn(l, "mermaid"),
            B = KTn(l, "download"),
            G = KTn(l, "copy"),
            j = KTn(l, "fullscreen"),
            q = KTn(l, "panZoom"),
            z = H && (B || G || j);
          return Lo(TTs, {
            fallback: Lo(VTs, {}),
            children: N0("div", {
              className: o("group relative my-4 flex w-full flex-col gap-2 rounded-xl border border-border bg-sidebar p-2", t),
              "data-streamdown": "mermaid-block",
              children: [Lo("div", {
                className: o("flex h-8 items-center text-muted-foreground text-xs"),
                children: Lo("span", {
                  className: o("ml-1 font-mono lowercase"),
                  children: "mermaid"
                })
              }), z ? Lo("div", {
                className: o("pointer-events-none sticky top-2 z-10 -mt-10 flex h-8 items-center justify-end"),
                children: N0("div", {
                  className: o("pointer-events-auto flex shrink-0 items-center gap-2 rounded-md border border-sidebar bg-sidebar/80 px-1.5 py-1 supports-[backdrop-filter]:bg-sidebar/70 supports-[backdrop-filter]:backdrop-blur"),
                  "data-streamdown": "mermaid-block-actions",
                  children: [B ? Lo(qTs, {
                    chart: A,
                    config: c?.config
                  }) : null, G ? Lo(NPi, {
                    code: A
                  }) : null, j ? Lo(XNl, {
                    chart: A,
                    config: c?.config
                  }) : null]
                })
              }) : null, Lo("div", {
                className: o("rounded-md border border-border bg-background"),
                children: Lo(n2l, {
                  chart: A,
                  config: c?.config,
                  showControls: q
                })
              })]
            })
          });
        }
        let M = zTn(l, "code"),
          D = JTs(l, "download"),
          L = JTs(l, "copy"),
          {
            "data-block": O,
            ...F
          } = i;
        return Lo(RNl, {
          className: t,
          code: A,
          isIncomplete: p,
          language: f,
          lineNumbers: x,
          startLine: E,
          ...F,
          children: M ? N0(WDe, {
            children: [D ? Lo(WNl, {
              code: A,
              language: f
            }) : null, L ? Lo(NPi, {}) : null]
          }) : null
        });
      }, SEs = LD(a2l, (e, t) => E2(e, t) && T0f(e.node, t.node)), SEs.displayName = "MarkdownCode", c2l = ({
        node: e,
        className: t,
        ...n
      }) => {
        let {
            controls: i
          } = j6(O$),
          r = zTn(i, "image"),
          s = r && s2l(i, "download");
        return Lo(jNl, {
          className: t,
          node: e,
          showControls: r,
          showDownloadControl: s,
          ...n
        });
      }, kEs = LD(c2l, (e, t) => E2(e, t)), kEs.displayName = "MarkdownImg", wEs = LD(({
        children: e,
        node: t,
        ...n
      }) => {
        let i = (Array.isArray(e) ? e : [e]).filter(r => r != null && r !== "");
        if (i.length === 1 && Sbt(i[0])) {
          let r = i[0].props.node,
            s = r?.tagName;
          if (s === "img") return Lo(WDe, {
            children: e
          });
          if (s === "code" && "data-block" in i[0].props) return Lo(WDe, {
            children: e
          });
        }
        return Lo("p", {
          ...n,
          children: e
        });
      }, (e, t) => E2(e, t)), wEs.displayName = "MarkdownParagraph", l2l = {
        ol: jPi,
        li: eEs,
        ul: tEs,
        hr: nEs,
        strong: iEs,
        a: rEs,
        h1: sEs,
        h2: oEs,
        h3: aEs,
        h4: cEs,
        h5: lEs,
        h6: uEs,
        table: dEs,
        thead: hEs,
        tbody: pEs,
        tr: mEs,
        th: gEs,
        td: fEs,
        blockquote: vEs,
        code: SEs,
        img: kEs,
        pre: ({
          children: e
        }) => Sbt(e) ? k0f(e, {
          "data-block": "true"
        }) : e,
        sup: _Es,
        sub: bEs,
        p: wEs,
        section: yEs
      }, u2l = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/, d2l = /\p{L}/u, h2l = /^[ \t]{0,3}(`{3,}|~{3,})/, p2l = /^\|?[ \t]*:?-{1,}:?[ \t]*(\|[ \t]*:?-{1,}:?[ \t]*)*\|?$/, CEs = e => {
        let t = e.split(`
`),
          n = null,
          i = 0;
        for (let r of t) {
          let s = h2l.exec(r);
          if (n === null) {
            if (s) {
              let o = s[1];
              n = o[0], i = o.length;
            }
          } else if (s) {
            let o = s[1],
              a = o[0],
              c = o.length;
            a === n && c >= i && (n = null, i = 0);
          }
        }
        return n !== null;
      }, m2l = e => {
        let t = e.split(`
`);
        for (let n of t) {
          let i = n.trim();
          if (i.length > 0 && i.includes("|") && p2l.test(i)) return !0;
        }
        return !1;
      }, g2l = () => e => {
        W0e(e, "html", (t, n, i) => {
          !i || typeof n != "number" || (i.children[n] = {
            type: "text",
            value: t.value
          });
        });
      }, TEs = [], EEs = {
        allowDangerousHtml: !0
      }, YTn = new WeakMap(), f2l = class {
        constructor() {
          this.cache = new Map(), this.keyCache = new WeakMap(), this.maxSize = 100;
        }
        generateCacheKey(e) {
          let t = this.keyCache.get(e);
          if (t) return t;
          let n = e.rehypePlugins,
            i = e.remarkPlugins,
            r = e.remarkRehypeOptions;
          if (!(n || i || r)) {
            let u = "default";
            return this.keyCache.set(e, u), u;
          }
          let s = u => {
              if (!u || u.length === 0) return "";
              let h = "";
              for (let p = 0; p < u.length; p += 1) {
                let g = u[p];
                if (p > 0 && (h += ","), Array.isArray(g)) {
                  let [f, v] = g;
                  if (typeof f == "function") {
                    let b = YTn.get(f);
                    b || (b = f.name, YTn.set(f, b)), h += b;
                  } else h += String(f);
                  h += ":", h += JSON.stringify(v);
                } else if (typeof g == "function") {
                  let f = YTn.get(g);
                  f || (f = g.name, YTn.set(g, f)), h += f;
                } else h += String(g);
              }
              return h;
            },
            o = s(n),
            a = s(i),
            c = r ? JSON.stringify(r) : "",
            l = `${a}::${o}::${c}`;
          return this.keyCache.set(e, l), l;
        }
        get(e) {
          let t = this.generateCacheKey(e),
            n = this.cache.get(t);
          return n && (this.cache.delete(t), this.cache.set(t, n)), n;
        }
        set(e, t) {
          let n = this.generateCacheKey(e);
          if (this.cache.size >= this.maxSize) {
            let i = this.cache.keys().next().value;
            i && this.cache.delete(i);
          }
          this.cache.set(n, t);
        }
        clear() {
          this.cache.clear();
        }
      }, IEs = new f2l(), xEs = e => {
        let t = v2l(e),
          n = e.children || "",
          i = t.runSync(t.parse(n), n);
        return C2l(i, e);
      }, v2l = e => {
        let t = IEs.get(e);
        if (t) return t;
        let n = b2l(e);
        return IEs.set(e, n), n;
      }, _2l = e => e.some(t => Array.isArray(t) ? t[0] === G0s : t === G0s), b2l = e => {
        let t = e.rehypePlugins || TEs,
          n = e.remarkPlugins || TEs,
          i = _2l(t) ? n : [...n, g2l],
          r = e.remarkRehypeOptions ? {
            ...EEs,
            ...e.remarkRehypeOptions
          } : EEs;
        return iLl().use(wwf).use(i).use(DCf, r).use(t);
      }, y2l = e => e, S2l = (e, t, n, i) => {
        n ? e.children.splice(t, 1) : e.children[t] = {
          type: "text",
          value: i
        };
      }, k2l = (e, t) => {
        var n;
        for (let i in mPi) if (Object.hasOwn(mPi, i) && Object.hasOwn(e.properties, i)) {
          let r = e.properties[i],
            s = mPi[i];
          (s === null || s.includes(e.tagName)) && (e.properties[i] = (n = t(String(r || ""), i, e)) != null ? n : void 0);
        }
      }, w2l = (e, t, n, i, r, s) => {
        let o = !1;
        return i ? o = !i.includes(e.tagName) : r && (o = r.includes(e.tagName)), !o && s && typeof t == "number" && (o = !s(e, t, n)), o;
      }, C2l = (e, t) => {
        let {
          allowElement: n,
          allowedElements: i,
          disallowedElements: r,
          skipHtml: s,
          unwrapDisallowed: o,
          urlTransform: a
        } = t;
        if (n || i || r || s || a) {
          let c = a || y2l;
          W0e(e, (l, u, h) => {
            if (l.type === "raw" && h && typeof u == "number") return S2l(h, u, s, l.value), u;
            if (l.type === "element" && (k2l(l, c), w2l(l, u, h, i, r, n) && h && typeof u == "number")) return o && l.children ? h.children.splice(u, 1, ...l.children) : h.children.splice(u, 1), u;
          });
        }
        return Okf(e, {
          Fragment: WDe,
          components: t.components,
          ignoreInvalidStyle: !0,
          jsx: Lo,
          jsxs: N0,
          passKeys: !0,
          passNode: !0
        });
      }, T2l = /\[\^[\w-]{1,200}\](?!:)/, E2l = /\[\^[\w-]{1,200}\]:/, I2l = /<([A-Za-z][\w:-]*)[\s>/]/, x2l = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]), AEs = new Map(), REs = new Map(), A2l = e => {
        let t = e.toLowerCase(),
          n = AEs.get(t);
        if (n) return n;
        let i = new RegExp(`<${t}(?=[\\s>/])[^>]*>`, "gi");
        return AEs.set(t, i), i;
      }, R2l = e => {
        let t = e.toLowerCase(),
          n = REs.get(t);
        if (n) return n;
        let i = new RegExp(`</${t}(?=[\\s>])[^>]*>`, "gi");
        return REs.set(t, i), i;
      }, MEs = (e, t) => {
        if (x2l.has(t.toLowerCase())) return 0;
        let n = e.match(A2l(t));
        if (!n) return 0;
        let i = 0;
        for (let r of n) r.trimEnd().endsWith("/>") || (i += 1);
        return i;
      }, DEs = (e, t) => {
        let n = e.match(R2l(t));
        return n ? n.length : 0;
      }, M2l = e => {
        let t = 0;
        for (let n = 0; n < e.length - 1; n += 1) e[n] === "$" && e[n + 1] === "$" && (t += 1, n += 1);
        return t;
      }, D2l = e => {
        let t = T2l.test(e),
          n = E2l.test(e);
        if (t || n) return [e];
        let i = Fse.lex(e, {
            gfm: !0
          }),
          r = [],
          s = [],
          o = !1;
        for (let a of i) {
          let c = a.raw,
            l = r.length;
          if (s.length > 0) {
            r[l - 1] += c;
            let u = s.at(-1),
              h = MEs(c, u),
              p = DEs(c, u);
            for (let g = 0; g < h; g += 1) s.push(u);
            for (let g = 0; g < p; g += 1) s.length > 0 && s.at(-1) === u && s.pop();
            continue;
          }
          if (a.type === "html" && a.block) {
            let u = c.match(I2l);
            if (u) {
              let h = u[1],
                p = MEs(c, h),
                g = DEs(c, h);
              p > g && s.push(h);
            }
          }
          if (l > 0 && !o) {
            let u = r[l - 1];
            if (M2l(u) % 2 === 1) {
              r[l - 1] = u + c;
              continue;
            }
          }
          r.push(c), a.type !== "space" && (o = a.type === "code");
        }
        return r;
      }, P2l = /^\n*/, L2l = /\n*$/, VPi = /\n\n/g, N2l = (e, t, n) => {
        if (!t.includes(`
`)) return e + t + n;
        let i = t.replace(VPi, `
<!---->
`).replace(P2l, `

`).replace(L2l, `

`);
        return `${e}${i}${n}

`;
      }, O2l = (e, t) => {
        let n = new RegExp(`<(${t})(?=[\\s>/])([^>]*)>`, "gi"),
          i = "",
          r = 0,
          s = n.exec(e);
        for (; s;) {
          let o = s[0],
            a = s[1],
            c = s.index + o.length,
            l = e.slice(c);
          if (new RegExp(`</${a}\\s*>`, "i").test(l)) {
            s = n.exec(e);
            continue;
          }
          if (i += e.slice(r, s.index), l.length === 0) {
            i += o, r = c, s = n.exec(e);
            continue;
          }
          if (l.startsWith(`

`)) {
            let p = l.slice(2).replace(VPi, `
<!---->
`);
            i += `${o}

${p}`, r = e.length;
            break;
          }
          if (!l.startsWith(`
`)) {
            i += o, r = c, s = n.exec(e);
            continue;
          }
          let u = l.slice(1);
          if (u.trim().length === 0) {
            i += o, r = c, s = n.exec(e);
            continue;
          }
          let h = u.replace(VPi, `
<!---->
`);
          i += `${o}

${h}`, r = e.length;
          break;
        }
        return r === 0 ? e : i + e.slice(r);
      }, F2l = (e, t) => {
        if (!t.length) return e;
        let n = e;
        for (let i of t) {
          let r = new RegExp(`(<${i}(?=[\\s>/])[^>]*>)([\\s\\S]*?)(</${i}\\s*>)`, "gi");
          n = n.replace(r, (s, o, a, c) => N2l(o, a, c)), n = O2l(n, i);
        }
        return n;
      }, B2l = /([\\`*_~[\]|])/g, U2l = e => e.replace(B2l, "\\$1"), $2l = (e, t) => {
        if (!t.length) return e;
        let n = e;
        for (let i of t) {
          let r = new RegExp(`(<${i}(?=[\\s>/])[^>]*>)([\\s\\S]*?)(</${i}\\s*>)`, "gi");
          n = n.replace(r, (s, o, a, c) => {
            let l = U2l(a).replace(/\n\n/g, "&#10;&#10;");
            return o + l + c;
          });
        }
        return n;
      }, H2l = new Set(["blockquote", "dd", "dt", "figcaption", "h1", "h2", "h3", "h4", "h5", "h6", "li", "p", "td", "th"]), PEs = new Set(["code", "kbd", "pre", "samp", "var"]), LEs = e => e.type === "text" ? e.value : "children" in e && Array.isArray(e.children) ? e.children.map(LEs).join("") : "", W2l = e => t => {
        if (!e || e.length === 0) return;
        let n = new Set(e.map(i => i.toLowerCase()));
        W0e(t, "element", i => {
          if (n.has(i.tagName.toLowerCase())) {
            let r = LEs(i);
            i.children = r ? [{
              type: "text",
              value: r
            }] : [];
          }
        });
      }, G2l = () => e => {
        W0e(e, "code", t => {
          var n, i;
          t.meta && (t.data = (n = t.data) != null ? n : {}, t.data.hProperties = {
            ...((i = t.data.hProperties) != null ? i : {}),
            metastring: t.meta
          });
        });
      }, j2l = /^[ \t]*<[\w!/?-]/, V2l = /(^|\n)[ \t]{4,}(?=<[\w!/?-])/g, q2l = e => typeof e != "string" || e.length === 0 || !j2l.test(e) ? e : e.replace(V2l, "$1"), XTn = {
        ...f_e,
        clobberPrefix: "",
        protocols: {
          ...f_e.protocols,
          href: [...((K2l = (z2l = f_e.protocols) == null ? void 0 : z2l.href) != null ? K2l : []), "tel", "streamdown"]
        },
        attributes: {
          ...f_e.attributes,
          code: [...((X2l = (Y2l = f_e.attributes) == null ? void 0 : Y2l.code) != null ? X2l : []), "metastring"]
        }
      }, _Ut = {
        raw: G0s,
        sanitize: [GDi, XTn],
        harden: [Gmf, {
          allowedImagePrefixes: ["*"],
          allowedLinkPrefixes: ["*"],
          allowedProtocols: ["*"],
          defaultOrigin: void 0,
          allowDataImages: !0
        }]
      }, Z2l = {
        gfm: [KRl, {}],
        codeMeta: G2l
      }, NEs = Object.values(_Ut), Q2l = Object.values(Z2l), J2l = {
        block: " \u258B",
        circle: " \u25CF"
      }, OEs = ["github-light", "github-dark"], FEs = {
        enabled: !0
      }, eOl = {
        codeBlockMaxHeight: 400,
        shikiTheme: OEs,
        controls: !0,
        isAnimating: !1,
        lineNumbers: !0,
        mode: "streaming",
        mermaid: void 0,
        linkSafety: FEs,
        tableMaxHeight: 300
      }, O$ = ybt(eOl), ZTn = LD(({
        content: e,
        shouldParseIncompleteMarkdown: t,
        shouldNormalizeHtmlIndentation: n,
        index: i,
        isIncomplete: r,
        dir: s,
        animatePlugin: o,
        ...a
      }) => {
        XLl(() => {
          o?.commit();
        });
        let c = typeof e == "string" && n ? q2l(e) : e,
          l = Lo(xEs, {
            ...a,
            children: c
          });
        return Lo(NTs.Provider, {
          value: r,
          children: s ? Lo("div", {
            dir: s,
            style: {
              display: "contents"
            },
            children: l
          }) : l
        });
      }, (e, t) => {
        if (e.content !== t.content || e.shouldNormalizeHtmlIndentation !== t.shouldNormalizeHtmlIndentation || e.index !== t.index || e.isIncomplete !== t.isIncomplete || e.dir !== t.dir) return !1;
        if (e.components !== t.components) {
          let n = Object.keys(e.components || {}),
            i = Object.keys(t.components || {});
          if (n.length !== i.length || n.some(r => {
            var s, o;
            return ((s = e.components) == null ? void 0 : s[r]) !== ((o = t.components) == null ? void 0 : o[r]);
          })) return !1;
        }
        return !(e.rehypePlugins !== t.rehypePlugins || e.remarkPlugins !== t.remarkPlugins || !!e.animatePlugin != !!t.animatePlugin);
      }), ZTn.displayName = "Block", BEs = LD(({
        children: e,
        mode: t = "streaming",
        dir: n,
        parseIncompleteMarkdown: i = !0,
        normalizeHtmlIndentation: r = !1,
        components: s,
        rehypePlugins: o = NEs,
        remarkPlugins: a = Q2l,
        className: c,
        shikiTheme: l,
        mermaid: u,
        codeBlockMaxHeight: h = 400,
        controls: p = !0,
        isAnimating: g = !1,
        tableMaxHeight: f = 300,
        animated: v,
        BlockComponent: b = ZTn,
        parseMarkdownIntoBlocksFn: y = D2l,
        caret: w,
        plugins: E,
        remend: x,
        linkSafety: A = FEs,
        lineNumbers: M = !0,
        allowedTags: D,
        literalTagContent: L,
        translations: O,
        icons: F,
        prefix: H,
        onAnimationStart: B,
        onAnimationEnd: G,
        ...j
      }) => {
        let q = w0f(),
          z = Z3(() => SNl(H), [H]),
          Y = uF(null),
          Z = uF(B),
          X = uF(G);
        Z.current = B, X.current = G, cq(() => {
          var je, it, Ge;
          if (t === "static") return;
          let Xe = Y.current;
          if (Y.current = g, Xe === null) {
            g && ((je = Z.current) == null || je.call(Z));
            return;
          }
          g && !Xe ? (it = Z.current) == null || it.call(Z) : !g && Xe && ((Ge = X.current) == null || Ge.call(X));
        }, [g, t]);
        let K = Z3(() => D ? Object.keys(D) : [], [D]),
          Q = Z3(() => {
            if (typeof e != "string") return "";
            let je = t === "streaming" && i ? F1s(e, x) : e;
            return L && L.length > 0 && (je = $2l(je, L)), K.length > 0 && (je = F2l(je, K)), je;
          }, [e, t, i, x, K, L]),
          te = Z3(() => y(Q), [Q, y]),
          ee = Z3(() => n === "auto" ? te.map(eNl) : void 0, [te, n]),
          ne = Z3(() => te.map((je, it) => `${q}-${it}`), [te.length, q]),
          oe = Z3(() => v === !0 ? "true" : v ? JSON.stringify(v) : "", [v]),
          ce = uF(null),
          le = uF([]),
          ue = uF([]),
          de = uF(null),
          pe = uF("");
        if (oe) {
          if (pe.current !== oe) {
            pe.current = oe;
            let je = oe !== "true" ? v.maxBacklogMs : void 0;
            ce.current = QLl({
              maxBacklogMs: je
            }), le.current = [], ue.current = [];
          } else ce.current || (ce.current = QLl());
          g && ce.current && ce.current.beginPass(ce.current.now());
        } else ce.current = null, le.current = [], ue.current = [], pe.current = "";
        XLl(() => {
          var je;
          g && ((je = ce.current) == null || je.commitPass());
        });
        let fe = Z3(() => {
            var je, it;
            return {
              codeBlockMaxHeight: h,
              shikiTheme: (it = l ?? ((je = E?.code) == null ? void 0 : je.getThemes())) != null ? it : OEs,
              controls: p,
              isAnimating: g,
              lineNumbers: M,
              mode: t,
              mermaid: u,
              linkSafety: A,
              tableMaxHeight: f
            };
          }, [h, l, p, g, M, t, u, A, E?.code, f]),
          me = Z3(() => O ? JSON.stringify(O) : "", [O]),
          Ce = Z3(() => ({
            ...GTs,
            ...O
          }), [me]),
          ye = Z3(() => {
            let {
                inlineCode: je,
                ...it
              } = s ?? {},
              Ge = {
                ...l2l,
                ...it
              };
            if (je) {
              let Xe = Ge.code;
              Ge.code = Be => "data-block" in Be ? Xe ? ZLl(Xe, Be) : null : ZLl(je, Be);
            }
            return Ge;
          }, [s]),
          ke = Z3(() => {
            let je = [];
            return E != null && E.cjk && (je = [...je, ...E.cjk.remarkPluginsBefore]), je = [...je, ...a], E != null && E.cjk && (je = [...je, ...E.cjk.remarkPluginsAfter]), E != null && E.math && (je = [...je, E.math.remarkPlugin]), je;
          }, [a, E?.math, E?.cjk]),
          Re = Z3(() => {
            var je;
            let it = o;
            if (D && Object.keys(D).length > 0 && o === NEs) {
              let Ge = {
                ...XTn,
                tagNames: [...((je = XTn.tagNames) != null ? je : []), ...Object.keys(D)],
                attributes: {
                  ...XTn.attributes,
                  ...D
                }
              };
              it = [_Ut.raw, [GDi, Ge], _Ut.harden];
            }
            return L && L.length > 0 && (it = [...it, [W2l, L]]), E != null && E.math && (it = [...it, E.math.rehypePlugin]), n === "auto" && t === "static" && (it = [...it, E0f]), it;
          }, [o, E?.math, D, L, n, t]),
          Ne = Z3(() => {
            if (!g || te.length === 0) return !1;
            let je = te.at(-1);
            return CEs(je) || m2l(je);
          }, [g, te]),
          Ke = Z3(() => w && g && !Ne ? {
            "--streamdown-caret": `"${J2l[w]}"`
          } : void 0, [w, g, Ne]),
          qe = je => {
            let it = null;
            if (ce.current && g) {
              if (!le.current[je]) {
                let Xe = oe && oe !== "true" ? v : {},
                  {
                    maxBacklogMs: Be,
                    ...dt
                  } = Xe;
                le.current[je] = JLl({
                  ...dt,
                  timeline: ce.current
                });
              }
              it = le.current[je];
            }
            de.current !== Re && (ue.current = [], de.current = Re), it && !ue.current[je] && (ue.current[je] = [...Re, it.rehypePlugin]);
            let Ge = it && ue.current[je] ? ue.current[je] : Re;
            return {
              blockAnimatePlugin: it,
              blockRehypePlugins: Ge
            };
          };
        return t === "static" ? Lo(LPi.Provider, {
          value: Ce,
          children: Lo(UPi.Provider, {
            value: E ?? null,
            children: Lo(O$.Provider, {
              value: fe,
              children: Lo(WTs, {
                icons: F,
                children: Lo(PPi.Provider, {
                  value: z,
                  children: Lo("div", {
                    className: z("space-y-4 whitespace-normal [&>*:first-child]:mt-0 [&>*:last-child]:mb-0", c),
                    dir: n === "auto" ? void 0 : n,
                    children: Lo(xEs, {
                      components: ye,
                      rehypePlugins: Re,
                      remarkPlugins: ke,
                      ...j,
                      children: Q
                    })
                  })
                })
              })
            })
          })
        }) : Lo(LPi.Provider, {
          value: Ce,
          children: Lo(UPi.Provider, {
            value: E ?? null,
            children: Lo(O$.Provider, {
              value: fe,
              children: Lo(WTs, {
                icons: F,
                children: Lo(PPi.Provider, {
                  value: z,
                  children: N0("div", {
                    className: z("space-y-4 whitespace-normal [&>*:first-child]:mt-0 [&>*:last-child]:mb-0", w && !Ne ? "[&>*:last-child]:after:inline [&>*:last-child]:after:align-baseline [&>*:last-child]:after:content-[var(--streamdown-caret)]" : null, c),
                    style: Ke,
                    children: [te.length === 0 && w && g && Lo("span", {}), te.map((je, it) => {
                      var Ge;
                      let Xe = it === te.length - 1,
                        Be = g && Xe && CEs(je),
                        {
                          blockAnimatePlugin: dt,
                          blockRehypePlugins: et
                        } = qe(it);
                      return Lo(b, {
                        animatePlugin: dt,
                        components: ye,
                        content: je,
                        dir: (Ge = ee?.[it]) != null ? Ge : n !== "auto" ? n : void 0,
                        index: it,
                        isIncomplete: Be,
                        rehypePlugins: et,
                        remarkPlugins: ke,
                        shouldNormalizeHtmlIndentation: r,
                        shouldParseIncompleteMarkdown: i,
                        ...j
                      }, ne[it]);
                    })]
                  })
                })
              })
            })
          })
        });
      }, (e, t) => e.children === t.children && e.shikiTheme === t.shikiTheme && e.isAnimating === t.isAnimating && e.animated === t.animated && e.mode === t.mode && e.plugins === t.plugins && e.className === t.className && e.linkSafety === t.linkSafety && e.lineNumbers === t.lineNumbers && e.codeBlockMaxHeight === t.codeBlockMaxHeight && e.tableMaxHeight === t.tableMaxHeight && e.normalizeHtmlIndentation === t.normalizeHtmlIndentation && e.literalTagContent === t.literalTagContent && JSON.stringify(e.translations) === JSON.stringify(t.translations) && e.prefix === t.prefix && e.dir === t.dir), BEs.displayName = "Streamdown"