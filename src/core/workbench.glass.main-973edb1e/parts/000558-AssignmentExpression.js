Wfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let {
            controls: r,
            tableMaxHeight: s
          } = WW(KY),
          o = Dmi(r, "table"),
          a = T5r(r, "copy"),
          l = T5r(r, "download"),
          c = T5r(r, "fullscreen");
        return Va(C5h, {
          className: e,
          maxHeight: s,
          showControls: o,
          showCopy: a,
          showDownload: l,
          showFullscreen: c,
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Wfa.displayName = "MarkdownTable", Gfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("thead", {
          className: r("bg-muted/80", e),
          "data-streamdown": "table-header",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Gfa.displayName = "MarkdownThead", qfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("tbody", {
          className: r("divide-y divide-border", e),
          "data-streamdown": "table-body",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), qfa.displayName = "MarkdownTbody", zfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("tr", {
          className: r("border-border", e),
          "data-streamdown": "table-row",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), zfa.displayName = "MarkdownTr", Vfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("th", {
          className: r("whitespace-nowrap px-4 py-2 text-left font-semibold text-sm", e),
          "data-streamdown": "table-header-cell",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Vfa.displayName = "MarkdownTh", Kfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("td", {
          className: r("px-4 py-2 text-sm", e),
          "data-streamdown": "table-cell",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Kfa.displayName = "MarkdownTd", Yfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("blockquote", {
          className: r("my-4 border-muted-foreground/30 border-l-4 pl-4 text-muted-foreground italic", e),
          "data-streamdown": "blockquote",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Yfa.displayName = "MarkdownBlockquote", Xfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("sup", {
          className: r("text-sm", e),
          "data-streamdown": "superscript",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Xfa.displayName = "MarkdownSup", Qfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("sub", {
          className: r("text-sm", e),
          "data-streamdown": "subscript",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Qfa.displayName = "MarkdownSub", Zfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        if ("data-footnotes" in i) {
          let r = o => {
              var a, l;
              if (!$jt(o)) return !1;
              let c = Array.isArray(o.props.children) ? o.props.children : [o.props.children],
                u = !1,
                d = !1;
              for (let h of c) if (h) {
                if (typeof h == "string") h.trim() !== "" && (u = !0);else if ($jt(h)) if (((a = h.props) == null ? void 0 : a["data-footnote-backref"]) !== void 0) d = !0;else {
                  let p = Array.isArray(h.props.children) ? h.props.children : [h.props.children];
                  for (let f of p) {
                    if (typeof f == "string" && f.trim() !== "") {
                      u = !0;
                      break;
                    }
                    if ($jt(f) && ((l = f.props) == null ? void 0 : l["data-footnote-backref"]) === void 0) {
                      u = !0;
                      break;
                    }
                  }
                }
              }
              return d && !u;
            },
            s = Array.isArray(t) ? t.map(o => {
              if (!$jt(o)) return o;
              if (o.type === E5r) {
                let a = (Array.isArray(o.props.children) ? o.props.children : [o.props.children]).filter(l => !r(l));
                return a.length === 0 ? null : {
                  ...o,
                  props: {
                    ...o.props,
                    children: a
                  }
                };
              }
              return o;
            }) : t;
          return (Array.isArray(s) ? s.some(o => o !== null) : s !== null) ? Va("section", {
            className: e,
            ...i,
            children: s
          }) : null;
        }
        return Va("section", {
          className: e,
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Zfa.displayName = "MarkdownSection", M5h = ({
        node: t,
        className: e,
        children: n,
        ...i
      }) => {
        var r, s;
        let o = sI(),
          a = !("data-block" in i),
          {
            mermaid: l,
            controls: c,
            lineNumbers: u
          } = WW(KY),
          d = w5r(),
          h = G6h(),
          p = e?.match(x5h),
          f = (r = p?.at(1)) != null ? r : "",
          g = _5h(f);
        if (a) return Va("code", {
          className: o("rounded bg-muted px-1.5 py-0.5 font-mono text-sm", e),
          "data-streamdown": "inline-code",
          ...i,
          children: n
        });
        let _ = (s = t?.properties) == null ? void 0 : s.metastring,
          b = _?.match(T5h),
          y = b ? Number.parseInt(b[1], 10) : void 0,
          S = y !== void 0 && y >= 1 ? y : void 0,
          k = !(_ && E5h.test(_)) && u !== !1,
          w = "";
        if ($jt(n) && n.props && typeof n.props == "object" && "children" in n.props && typeof n.props.children == "string" ? w = n.props.children : typeof n == "string" && (w = n), g) {
          let N = g.component;
          return Va(ifa, {
            fallback: Va(wfa, {}),
            children: Va(N, {
              code: w,
              isIncomplete: h,
              language: f,
              meta: _
            })
          });
        }
        if (f === "mermaid" && d) {
          let N = Dmi(c, "mermaid"),
            O = Nmi(c, "download"),
            U = Nmi(c, "copy"),
            j = Nmi(c, "fullscreen"),
            $ = Nmi(c, "panZoom"),
            H = N && (O || U || j);
          return Va(ifa, {
            fallback: Va(wfa, {}),
            children: zI("div", {
              className: o("group relative my-4 flex w-full flex-col gap-2 rounded-xl border border-border bg-sidebar p-2", e),
              "data-streamdown": "mermaid-block",
              children: [Va("div", {
                className: o("flex h-8 items-center text-muted-foreground text-xs"),
                children: Va("span", {
                  className: o("ml-1 font-mono lowercase"),
                  children: "mermaid"
                })
              }), H ? Va("div", {
                className: o("pointer-events-none sticky top-2 z-10 -mt-10 flex h-8 items-center justify-end"),
                children: zI("div", {
                  className: o("pointer-events-auto flex shrink-0 items-center gap-2 rounded-md border border-sidebar bg-sidebar/80 px-1.5 py-1 supports-[backdrop-filter]:bg-sidebar/70 supports-[backdrop-filter]:backdrop-blur"),
                  "data-streamdown": "mermaid-block-actions",
                  children: [O ? Va(Cfa, {
                    chart: w,
                    config: l?.config
                  }) : null, U ? Va(v5r, {
                    code: w
                  }) : null, j ? Va(S5h, {
                    chart: w,
                    config: l?.config
                  }) : null]
                })
              }) : null, Va("div", {
                className: o("rounded-md border border-border bg-background"),
                children: Va(I5h, {
                  chart: w,
                  config: l?.config,
                  showControls: $
                })
              })]
            })
          });
        }
        let T = Dmi(c, "code"),
          I = Pfa(c, "download"),
          A = Pfa(c, "copy"),
          {
            "data-block": P,
            ...M
          } = i;
        return Va(t5h, {
          className: e,
          code: w,
          isIncomplete: h,
          language: f,
          lineNumbers: k,
          startLine: S,
          ...M,
          children: T ? zI(xWe, {
            children: [I ? Va(p5h, {
              code: w,
              language: f
            }) : null, A ? Va(v5r, {}) : null]
          }) : null
        });
      }, Jfa = _O(M5h, (t, e) => E4(t, e) && T41(t.node, e.node)), Jfa.displayName = "MarkdownCode", D5h = ({
        node: t,
        className: e,
        ...n
      }) => {
        let {
            controls: i
          } = WW(KY),
          r = Dmi(i, "image"),
          s = r && R5h(i, "download");
        return Va(f5h, {
          className: e,
          node: t,
          showControls: r,
          showDownloadControl: s,
          ...n
        });
      }, ega = _O(D5h, (t, e) => E4(t, e)), ega.displayName = "MarkdownImg", tga = _O(({
        children: t,
        node: e,
        ...n
      }) => {
        let i = (Array.isArray(t) ? t : [t]).filter(r => r != null && r !== "");
        if (i.length === 1 && $jt(i[0])) {
          let r = i[0].props.node,
            s = r?.tagName;
          if (s === "img") return Va(xWe, {
            children: t
          });
          if (s === "code" && "data-block" in i[0].props) return Va(xWe, {
            children: t
          });
        }
        return Va("p", {
          ...n,
          children: t
        });
      }, (t, e) => E4(t, e)), tga.displayName = "MarkdownParagraph", N5h = {
        ol: E5r,
        li: Mfa,
        ul: Dfa,
        hr: Nfa,
        strong: Lfa,
        a: Ofa,
        h1: Ffa,
        h2: Bfa,
        h3: Ufa,
        h4: jfa,
        h5: $fa,
        h6: Hfa,
        table: Wfa,
        thead: Gfa,
        tbody: qfa,
        tr: zfa,
        th: Vfa,
        td: Kfa,
        blockquote: Yfa,
        code: Jfa,
        img: ega,
        pre: ({
          children: t
        }) => $jt(t) ? k41(t, {
          "data-block": "true"
        }) : t,
        sup: Xfa,
        sub: Qfa,
        p: tga,
        section: Zfa
      }, L5h = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/, O5h = /\p{L}/u, F5h = /^[ \t]{0,3}(`{3,}|~{3,})/, B5h = /^\|?[ \t]*:?-{1,}:?[ \t]*(\|[ \t]*:?-{1,}:?[ \t]*)*\|?$/, nga = t => {
        let e = t.split(`
`),
          n = null,
          i = 0;
        for (let r of e) {
          let s = F5h.exec(r);
          if (n === null) {
            if (s) {
              let o = s[1];
              n = o[0], i = o.length;
            }
          } else if (s) {
            let o = s[1],
              a = o[0],
              l = o.length;
            a === n && l >= i && (n = null, i = 0);
          }
        }
        return n !== null;
      }, U5h = t => {
        let e = t.split(`
`);
        for (let n of e) {
          let i = n.trim();
          if (i.length > 0 && i.includes("|") && B5h.test(i)) return !0;
        }
        return !1;
      }, j5h = () => t => {
        c5e(t, "html", (e, n, i) => {
          !i || typeof n != "number" || (i.children[n] = {
            type: "text",
            value: e.value
          });
        });
      }, iga = [], rga = {
        allowDangerousHtml: !0
      }, Lmi = new WeakMap(), $5h = class {
        constructor() {
          this.cache = new Map(), this.keyCache = new WeakMap(), this.maxSize = 100;
        }
        generateCacheKey(t) {
          let e = this.keyCache.get(t);
          if (e) return e;
          let n = t.rehypePlugins,
            i = t.remarkPlugins,
            r = t.remarkRehypeOptions;
          if (!(n || i || r)) {
            let u = "default";
            return this.keyCache.set(t, u), u;
          }
          let s = u => {
              if (!u || u.length === 0) return "";
              let d = "";
              for (let h = 0; h < u.length; h += 1) {
                let p = u[h];
                if (h > 0 && (d += ","), Array.isArray(p)) {
                  let [f, g] = p;
                  if (typeof f == "function") {
                    let _ = Lmi.get(f);
                    _ || (_ = f.name, Lmi.set(f, _)), d += _;
                  } else d += String(f);
                  d += ":", d += JSON.stringify(g);
                } else if (typeof p == "function") {
                  let f = Lmi.get(p);
                  f || (f = p.name, Lmi.set(p, f)), d += f;
                } else d += String(p);
              }
              return d;
            },
            o = s(n),
            a = s(i),
            l = r ? JSON.stringify(r) : "",
            c = `${a}::${o}::${l}`;
          return this.keyCache.set(t, c), c;
        }
        get(t) {
          let e = this.generateCacheKey(t),
            n = this.cache.get(e);
          return n && (this.cache.delete(e), this.cache.set(e, n)), n;
        }
        set(t, e) {
          let n = this.generateCacheKey(t);
          if (this.cache.size >= this.maxSize) {
            let i = this.cache.keys().next().value;
            i && this.cache.delete(i);
          }
          this.cache.set(n, e);
        }
        clear() {
          this.cache.clear();
        }
      }, sga = new $5h(), oga = t => {
        let e = H5h(t),
          n = t.children || "",
          i = e.runSync(e.parse(n), n);
        return Y5h(i, t);
      }, H5h = t => {
        let e = sga.get(t);
        if (e) return e;
        let n = G5h(t);
        return sga.set(t, n), n;
      }, W5h = t => t.some(e => Array.isArray(e) ? e[0] === Spa : e === Spa), G5h = t => {
        let e = t.rehypePlugins || iga,
          n = t.remarkPlugins || iga,
          i = W5h(e) ? n : [...n, j5h],
          r = t.remarkRehypeOptions ? {
            ...rga,
            ...t.remarkRehypeOptions
          } : rga;
        return xOh().use(w51).use(i).use(MF1, r).use(e);
      }, q5h = t => t, z5h = (t, e, n, i) => {
        n ? t.children.splice(e, 1) : t.children[e] = {
          type: "text",
          value: i
        };
      }, V5h = (t, e) => {
        var n;
        for (let i in X6r) if (Object.hasOwn(X6r, i) && Object.hasOwn(t.properties, i)) {
          let r = t.properties[i],
            s = X6r[i];
          (s === null || s.includes(t.tagName)) && (t.properties[i] = (n = e(String(r || ""), i, t)) != null ? n : void 0);
        }
      }, K5h = (t, e, n, i, r, s) => {
        let o = !1;
        return i ? o = !i.includes(t.tagName) : r && (o = r.includes(t.tagName)), !o && s && typeof e == "number" && (o = !s(t, e, n)), o;
      }, Y5h = (t, e) => {
        let {
          allowElement: n,
          allowedElements: i,
          disallowedElements: r,
          skipHtml: s,
          unwrapDisallowed: o,
          urlTransform: a
        } = e;
        if (n || i || r || s || a) {
          let l = a || q5h;
          c5e(t, (c, u, d) => {
            if (c.type === "raw" && d && typeof u == "number") return z5h(d, u, s, c.value), u;
            if (c.type === "element" && (V5h(c, l), K5h(c, u, d, i, r, n) && d && typeof u == "number")) return o && c.children ? d.children.splice(u, 1, ...c.children) : d.children.splice(u, 1), u;
          });
        }
        return O61(t, {
          Fragment: xWe,
          components: e.components,
          ignoreInvalidStyle: !0,
          jsx: Va,
          jsxs: zI,
          passKeys: !0,
          passNode: !0
        });
      }, X5h = /\[\^[\w-]{1,200}\](?!:)/, Q5h = /\[\^[\w-]{1,200}\]:/, Z5h = /<([A-Za-z][\w:-]*)[\s>/]/, J5h = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]), aga = new Map(), lga = new Map(), eFh = t => {
        let e = t.toLowerCase(),
          n = aga.get(e);
        if (n) return n;
        let i = new RegExp(`<${e}(?=[\\s>/])[^>]*>`, "gi");
        return aga.set(e, i), i;
      }, tFh = t => {
        let e = t.toLowerCase(),
          n = lga.get(e);
        if (n) return n;
        let i = new RegExp(`</${e}(?=[\\s>])[^>]*>`, "gi");
        return lga.set(e, i), i;
      }, cga = (t, e) => {
        if (J5h.has(e.toLowerCase())) return 0;
        let n = t.match(eFh(e));
        if (!n) return 0;
        let i = 0;
        for (let r of n) r.trimEnd().endsWith("/>") || (i += 1);
        return i;
      }, uga = (t, e) => {
        let n = t.match(tFh(e));
        return n ? n.length : 0;
      }, nFh = t => {
        let e = 0;
        for (let n = 0; n < t.length - 1; n += 1) t[n] === "$" && t[n + 1] === "$" && (e += 1, n += 1);
        return e;
      }, iFh = t => {
        let e = X5h.test(t),
          n = Q5h.test(t);
        if (e || n) return [t];
        let i = m_e.lex(t, {
            gfm: !0
          }),
          r = [],
          s = [],
          o = !1;
        for (let a of i) {
          let l = a.raw,
            c = r.length;
          if (s.length > 0) {
            r[c - 1] += l;
            let u = s.at(-1),
              d = cga(l, u),
              h = uga(l, u);
            for (let p = 0; p < d; p += 1) s.push(u);
            for (let p = 0; p < h; p += 1) s.length > 0 && s.at(-1) === u && s.pop();
            continue;
          }
          if (a.type === "html" && a.block) {
            let u = l.match(Z5h);
            if (u) {
              let d = u[1],
                h = cga(l, d),
                p = uga(l, d);
              h > p && s.push(d);
            }
          }
          if (c > 0 && !o) {
            let u = r[c - 1];
            if (nFh(u) % 2 === 1) {
              r[c - 1] = u + l;
              continue;
            }
          }
          r.push(l), a.type !== "space" && (o = a.type === "code");
        }
        return r;
      }, rFh = /^\n*/, sFh = /\n*$/, I5r = /\n\n/g, oFh = (t, e, n) => {
        if (!e.includes(`
`)) return t + e + n;
        let i = e.replace(I5r, `
<!---->
`).replace(rFh, `

`).replace(sFh, `

`);
        return `${t}${i}${n}

`;
      }, aFh = (t, e) => {
        let n = new RegExp(`<(${e})(?=[\\s>/])([^>]*)>`, "gi"),
          i = "",
          r = 0,
          s = n.exec(t);
        for (; s;) {
          let o = s[0],
            a = s[1],
            l = s.index + o.length,
            c = t.slice(l);
          if (new RegExp(`</${a}\\s*>`, "i").test(c)) {
            s = n.exec(t);
            continue;
          }
          if (i += t.slice(r, s.index), c.length === 0) {
            i += o, r = l, s = n.exec(t);
            continue;
          }
          if (c.startsWith(`

`)) {
            let h = c.slice(2).replace(I5r, `
<!---->
`);
            i += `${o}

${h}`, r = t.length;
            break;
          }
          if (!c.startsWith(`
`)) {
            i += o, r = l, s = n.exec(t);
            continue;
          }
          let u = c.slice(1);
          if (u.trim().length === 0) {
            i += o, r = l, s = n.exec(t);
            continue;
          }
          let d = u.replace(I5r, `
<!---->
`);
          i += `${o}

${d}`, r = t.length;
          break;
        }
        return r === 0 ? t : i + t.slice(r);
      }, lFh = (t, e) => {
        if (!e.length) return t;
        let n = t;
        for (let i of e) {
          let r = new RegExp(`(<${i}(?=[\\s>/])[^>]*>)([\\s\\S]*?)(</${i}\\s*>)`, "gi");
          n = n.replace(r, (s, o, a, l) => oFh(o, a, l)), n = aFh(n, i);
        }
        return n;
      }, cFh = /([\\`*_~[\]|])/g, uFh = t => t.replace(cFh, "\\$1"), dFh = (t, e) => {
        if (!e.length) return t;
        let n = t;
        for (let i of e) {
          let r = new RegExp(`(<${i}(?=[\\s>/])[^>]*>)([\\s\\S]*?)(</${i}\\s*>)`, "gi");
          n = n.replace(r, (s, o, a, l) => {
            let c = uFh(a).replace(/\n\n/g, "&#10;&#10;");
            return o + c + l;
          });
        }
        return n;
      }, hFh = new Set(["blockquote", "dd", "dt", "figcaption", "h1", "h2", "h3", "h4", "h5", "h6", "li", "p", "td", "th"]), dga = new Set(["code", "kbd", "pre", "samp", "var"]), hga = t => t.type === "text" ? t.value : "children" in t && Array.isArray(t.children) ? t.children.map(hga).join("") : "", pFh = t => e => {
        if (!t || t.length === 0) return;
        let n = new Set(t.map(i => i.toLowerCase()));
        c5e(e, "element", i => {
          if (n.has(i.tagName.toLowerCase())) {
            let r = hga(i);
            i.children = r ? [{
              type: "text",
              value: r
            }] : [];
          }
        });
      }, mFh = () => t => {
        c5e(t, "code", e => {
          var n, i;
          e.meta && (e.data = (n = e.data) != null ? n : {}, e.data.hProperties = {
            ...((i = e.data.hProperties) != null ? i : {}),
            metastring: e.meta
          });
        });
      }, fFh = /^[ \t]*<[\w!/?-]/, gFh = /(^|\n)[ \t]{4,}(?=<[\w!/?-])/g, vFh = t => typeof t != "string" || t.length === 0 || !fFh.test(t) ? t : t.replace(gFh, "$1"), Omi = {
        ...t2e,
        clobberPrefix: "",
        protocols: {
          ...t2e.protocols,
          href: [...((bFh = (_Fh = t2e.protocols) == null ? void 0 : _Fh.href) != null ? bFh : []), "tel", "streamdown"]
        },
        attributes: {
          ...t2e.attributes,
          code: [...((SFh = (yFh = t2e.attributes) == null ? void 0 : yFh.code) != null ? SFh : []), "metastring"]
        }
      }, xSn = {
        raw: Spa,
        sanitize: [T6r, Omi],
        harden: [W21, {
          allowedImagePrefixes: ["*"],
          allowedLinkPrefixes: ["*"],
          allowedProtocols: ["*"],
          defaultOrigin: void 0,
          allowDataImages: !0
        }]
      }, kFh = {
        gfm: [b3h, {}],
        codeMeta: mFh
      }, pga = Object.values(xSn), wFh = Object.values(kFh), CFh = {
        block: " \u258B",
        circle: " \u25CF"
      }, mga = ["github-light", "github-dark"], fga = {
        enabled: !0
      }, TFh = {
        codeBlockMaxHeight: 400,
        shikiTheme: mga,
        controls: !0,
        isAnimating: !1,
        lineNumbers: !0,
        mode: "streaming",
        mermaid: void 0,
        linkSafety: fga,
        tableMaxHeight: 300
      }, KY = jjt(TFh), Fmi = _O(({
        content: t,
        shouldParseIncompleteMarkdown: e,
        shouldNormalizeHtmlIndentation: n,
        index: i,
        isIncomplete: r,
        dir: s,
        animatePlugin: o,
        ...a
      }) => {
        S6h(() => {
          o?.commit();
        });
        let l = typeof t == "string" && n ? vFh(t) : t,
          c = Va(oga, {
            ...a,
            children: l
          });
        return Va(pfa.Provider, {
          value: r,
          children: s ? Va("div", {
            dir: s,
            style: {
              display: "contents"
            },
            children: c
          }) : c
        });
      }, (t, e) => {
        if (t.content !== e.content || t.shouldNormalizeHtmlIndentation !== e.shouldNormalizeHtmlIndentation || t.index !== e.index || t.isIncomplete !== e.isIncomplete || t.dir !== e.dir) return !1;
        if (t.components !== e.components) {
          let n = Object.keys(t.components || {}),
            i = Object.keys(e.components || {});
          if (n.length !== i.length || n.some(r => {
            var s, o;
            return ((s = t.components) == null ? void 0 : s[r]) !== ((o = e.components) == null ? void 0 : o[r]);
          })) return !1;
        }
        return !(t.rehypePlugins !== e.rehypePlugins || t.remarkPlugins !== e.remarkPlugins || !!t.animatePlugin != !!e.animatePlugin);
      }), Fmi.displayName = "Block", gga = _O(({
        children: t,
        mode: e = "streaming",
        dir: n,
        parseIncompleteMarkdown: i = !0,
        normalizeHtmlIndentation: r = !1,
        components: s,
        rehypePlugins: o = pga,
        remarkPlugins: a = wFh,
        className: l,
        shikiTheme: c,
        mermaid: u,
        codeBlockMaxHeight: d = 400,
        controls: h = !0,
        isAnimating: p = !1,
        tableMaxHeight: f = 300,
        animated: g,
        BlockComponent: _ = Fmi,
        parseMarkdownIntoBlocksFn: b = iFh,
        caret: y,
        plugins: S,
        remend: k,
        linkSafety: w = fga,
        lineNumbers: T = !0,
        allowedTags: I,
        literalTagContent: A,
        translations: P,
        icons: M,
        prefix: N,
        onAnimationStart: O,
        onAnimationEnd: U,
        ...j
      }) => {
        let $ = w41(),
          H = z8(() => z6h(N), [N]),
          W = _B(null),
          z = _B(O),
          K = _B(U);
        z.current = O, K.current = U, kne(() => {
          var _e, Ee, ye;
          if (e === "static") return;
          let Te = W.current;
          if (W.current = p, Te === null) {
            p && ((_e = z.current) == null || _e.call(z));
            return;
          }
          p && !Te ? (Ee = z.current) == null || Ee.call(z) : !p && Te && ((ye = K.current) == null || ye.call(K));
        }, [p, e]);
        let G = z8(() => I ? Object.keys(I) : [], [I]),
          Y = z8(() => {
            if (typeof t != "string") return "";
            let _e = e === "streaming" && i ? fma(t, k) : t;
            return A && A.length > 0 && (_e = dFh(_e, A)), G.length > 0 && (_e = lFh(_e, G)), _e;
          }, [t, e, i, k, G, A]),
          Q = z8(() => b(Y), [Y, b]),
          X = z8(() => n === "auto" ? Q.map(T6h) : void 0, [Q, n]),
          ee = z8(() => Q.map((_e, Ee) => `${$}-${Ee}`), [Q.length, $]),
          te = z8(() => g === !0 ? "true" : g ? JSON.stringify(g) : "", [g]),
          ie = _B(null),
          re = _B([]),
          se = _B([]),
          oe = _B(null),
          le = _B("");
        if (te) {
          if (le.current !== te) {
            le.current = te;
            let _e = te !== "true" ? g.maxBacklogMs : void 0;
            ie.current = w6h({
              maxBacklogMs: _e
            }), re.current = [], se.current = [];
          } else ie.current || (ie.current = w6h());
          p && ie.current && ie.current.beginPass(ie.current.now());
        } else ie.current = null, re.current = [], se.current = [], le.current = "";
        S6h(() => {
          var _e;
          p && ((_e = ie.current) == null || _e.commitPass());
        });
        let ce = z8(() => {
            var _e, Ee;
            return {
              codeBlockMaxHeight: d,
              shikiTheme: (Ee = c ?? ((_e = S?.code) == null ? void 0 : _e.getThemes())) != null ? Ee : mga,
              controls: h,
              isAnimating: p,
              lineNumbers: T,
              mode: e,
              mermaid: u,
              linkSafety: w,
              tableMaxHeight: f
            };
          }, [d, c, h, p, T, e, u, w, S?.code, f]),
          ae = z8(() => P ? JSON.stringify(P) : "", [P]),
          de = z8(() => ({
            ...Sfa,
            ...P
          }), [ae]),
          ue = z8(() => {
            let {
                inlineCode: _e,
                ...Ee
              } = s ?? {},
              ye = {
                ...N5h,
                ...Ee
              };
            if (_e) {
              let Te = ye.code;
              ye.code = Ce => "data-block" in Ce ? Te ? k6h(Te, Ce) : null : k6h(_e, Ce);
            }
            return ye;
          }, [s]),
          pe = z8(() => {
            let _e = [];
            return S != null && S.cjk && (_e = [..._e, ...S.cjk.remarkPluginsBefore]), _e = [..._e, ...a], S != null && S.cjk && (_e = [..._e, ...S.cjk.remarkPluginsAfter]), S != null && S.math && (_e = [..._e, S.math.remarkPlugin]), _e;
          }, [a, S?.math, S?.cjk]),
          me = z8(() => {
            var _e;
            let Ee = o;
            if (I && Object.keys(I).length > 0 && o === pga) {
              let ye = {
                ...Omi,
                tagNames: [...((_e = Omi.tagNames) != null ? _e : []), ...Object.keys(I)],
                attributes: {
                  ...Omi.attributes,
                  ...I
                }
              };
              Ee = [xSn.raw, [T6r, ye], xSn.harden];
            }
            return A && A.length > 0 && (Ee = [...Ee, [pFh, A]]), S != null && S.math && (Ee = [...Ee, S.math.rehypePlugin]), n === "auto" && e === "static" && (Ee = [...Ee, E41]), Ee;
          }, [o, S?.math, I, A, n, e]),
          fe = z8(() => {
            if (!p || Q.length === 0) return !1;
            let _e = Q.at(-1);
            return nga(_e) || U5h(_e);
          }, [p, Q]),
          be = z8(() => y && p && !fe ? {
            "--streamdown-caret": `"${CFh[y]}"`
          } : void 0, [y, p, fe]),
          ge = _e => {
            let Ee = null;
            if (ie.current && p) {
              if (!re.current[_e]) {
                let Te = te && te !== "true" ? g : {},
                  {
                    maxBacklogMs: Ce,
                    ...De
                  } = Te;
                re.current[_e] = C6h({
                  ...De,
                  timeline: ie.current
                });
              }
              Ee = re.current[_e];
            }
            oe.current !== me && (se.current = [], oe.current = me), Ee && !se.current[_e] && (se.current[_e] = [...me, Ee.rehypePlugin]);
            let ye = Ee && se.current[_e] ? se.current[_e] : me;
            return {
              blockAnimatePlugin: Ee,
              blockRehypePlugins: ye
            };
          };
        return e === "static" ? Va(g5r.Provider, {
          value: de,
          children: Va(S5r.Provider, {
            value: S ?? null,
            children: Va(KY.Provider, {
              value: ce,
              children: Va(yfa, {
                icons: M,
                children: Va(f5r.Provider, {
                  value: H,
                  children: Va("div", {
                    className: H("space-y-4 whitespace-normal [&>*:first-child]:mt-0 [&>*:last-child]:mb-0", l),
                    dir: n === "auto" ? void 0 : n,
                    children: Va(oga, {
                      components: ue,
                      rehypePlugins: me,
                      remarkPlugins: pe,
                      ...j,
                      children: Y
                    })
                  })
                })
              })
            })
          })
        }) : Va(g5r.Provider, {
          value: de,
          children: Va(S5r.Provider, {
            value: S ?? null,
            children: Va(KY.Provider, {
              value: ce,
              children: Va(yfa, {
                icons: M,
                children: Va(f5r.Provider, {
                  value: H,
                  children: zI("div", {
                    className: H("space-y-4 whitespace-normal [&>*:first-child]:mt-0 [&>*:last-child]:mb-0", y && !fe ? "[&>*:last-child]:after:inline [&>*:last-child]:after:align-baseline [&>*:last-child]:after:content-[var(--streamdown-caret)]" : null, l),
                    style: be,
                    children: [Q.length === 0 && y && p && Va("span", {}), Q.map((_e, Ee) => {
                      var ye;
                      let Te = Ee === Q.length - 1,
                        Ce = p && Te && nga(_e),
                        {
                          blockAnimatePlugin: De,
                          blockRehypePlugins: Re
                        } = ge(Ee);
                      return Va(_, {
                        animatePlugin: De,
                        components: ue,
                        content: _e,
                        dir: (ye = X?.[Ee]) != null ? ye : n !== "auto" ? n : void 0,
                        index: Ee,
                        isIncomplete: Ce,
                        rehypePlugins: Re,
                        remarkPlugins: pe,
                        shouldNormalizeHtmlIndentation: r,
                        shouldParseIncompleteMarkdown: i,
                        ...j
                      }, ee[Ee]);
                    })]
                  })
                })
              })
            })
          })
        });
      }, (t, e) => t.children === e.children && t.shikiTheme === e.shikiTheme && t.isAnimating === e.isAnimating && t.animated === e.animated && t.mode === e.mode && t.plugins === e.plugins && t.className === e.className && t.linkSafety === e.linkSafety && t.lineNumbers === e.lineNumbers && t.codeBlockMaxHeight === e.codeBlockMaxHeight && t.tableMaxHeight === e.tableMaxHeight && t.normalizeHtmlIndentation === e.normalizeHtmlIndentation && t.literalTagContent === e.literalTagContent && JSON.stringify(t.translations) === JSON.stringify(e.translations) && t.prefix === e.prefix && t.dir === e.dir), gga.displayName = "Streamdown"