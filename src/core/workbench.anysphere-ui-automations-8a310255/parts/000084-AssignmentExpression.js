vLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("h6", {
          className: l("mt-6 mb-2 font-semibold text-sm", e),
          "data-streamdown": "heading-6",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), vLt.displayName = "MarkdownH6", kLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let {
            controls: l,
            tableMaxHeight: u
          } = Gh(Nb),
          p = ghe(l, "table"),
          m = mMe(l, "copy"),
          b = mMe(l, "download"),
          g = mMe(l, "fullscreen");
        return Tn(q0r, {
          className: e,
          maxHeight: u,
          showControls: p,
          showCopy: m,
          showDownload: b,
          showFullscreen: g,
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), kLt.displayName = "MarkdownTable", xLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("thead", {
          className: l("bg-muted/80", e),
          "data-streamdown": "table-header",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), xLt.displayName = "MarkdownThead", CLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("tbody", {
          className: l("divide-y divide-border", e),
          "data-streamdown": "table-body",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), CLt.displayName = "MarkdownTbody", SLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("tr", {
          className: l("border-border", e),
          "data-streamdown": "table-row",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), SLt.displayName = "MarkdownTr", ELt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("th", {
          className: l("whitespace-nowrap px-4 py-2 text-left font-semibold text-sm", e),
          "data-streamdown": "table-header-cell",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), ELt.displayName = "MarkdownTh", ALt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("td", {
          className: l("px-4 py-2 text-sm", e),
          "data-streamdown": "table-cell",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), ALt.displayName = "MarkdownTd", TLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("blockquote", {
          className: l("my-4 border-muted-foreground/30 border-l-4 pl-4 text-muted-foreground italic", e),
          "data-streamdown": "blockquote",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), TLt.displayName = "MarkdownBlockquote", $Lt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("sup", {
          className: l("text-sm", e),
          "data-streamdown": "superscript",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), $Lt.displayName = "MarkdownSup", ILt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        let l = ol();
        return Tn("sub", {
          className: l("text-sm", e),
          "data-streamdown": "subscript",
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), ILt.displayName = "MarkdownSub", NLt = Qd(({
        children: r,
        className: e,
        node: a,
        ...s
      }) => {
        if ("data-footnotes" in s) {
          let l = i(p => {
              var m, b;
              if (!Az(p)) return !1;
              let g = Array.isArray(p.props.children) ? p.props.children : [p.props.children],
                _ = !1,
                k = !1;
              for (let x of g) if (x) {
                if (typeof x == "string") x.trim() !== "" && (_ = !0);else if (Az(x)) if (((m = x.props) == null ? void 0 : m["data-footnote-backref"]) !== void 0) k = !0;else {
                  let C = Array.isArray(x.props.children) ? x.props.children : [x.props.children];
                  for (let E of C) {
                    if (typeof E == "string" && E.trim() !== "") {
                      _ = !0;
                      break;
                    }
                    if (Az(E) && ((b = E.props) == null ? void 0 : b["data-footnote-backref"]) === void 0) {
                      _ = !0;
                      break;
                    }
                  }
                }
              }
              return k && !_;
            }, "s"),
            u = Array.isArray(r) ? r.map(p => {
              if (!Az(p)) return p;
              if (p.type === fMe) {
                let m = (Array.isArray(p.props.children) ? p.props.children : [p.props.children]).filter(b => !l(b));
                return m.length === 0 ? null : {
                  ...p,
                  props: {
                    ...p.props,
                    children: m
                  }
                };
              }
              return p;
            }) : r;
          return (Array.isArray(u) ? u.some(p => p !== null) : u !== null) ? Tn("section", {
            className: e,
            ...s,
            children: u
          }) : null;
        }
        return Tn("section", {
          className: e,
          ...s,
          children: r
        });
      }, (r, e) => Hp(r, e)), NLt.displayName = "MarkdownSection", X0r = i(({
        node: r,
        className: e,
        children: a,
        ...s
      }) => {
        var l, u;
        let p = ol(),
          m = !("data-block" in s),
          {
            mermaid: b,
            controls: g,
            lineNumbers: _
          } = Gh(Nb),
          k = dMe(),
          x = c0r(),
          C = e?.match(H0r),
          E = (l = C?.at(1)) != null ? l : "",
          A = L0r(E);
        if (m) return Tn("code", {
          className: p("rounded bg-muted px-1.5 py-0.5 font-mono text-sm", e),
          "data-streamdown": "inline-code",
          ...s,
          children: a
        });
        let $ = (u = r?.properties) == null ? void 0 : u.metastring,
          I = $?.match(U0r),
          R = I ? Number.parseInt(I[1], 10) : void 0,
          M = R !== void 0 && R >= 1 ? R : void 0,
          P = !($ && G0r.test($)) && _ !== !1,
          j = "";
        if (Az(a) && a.props && typeof a.props == "object" && "children" in a.props && typeof a.props.children == "string" ? j = a.props.children : typeof a == "string" && (j = a), A) {
          let H = A.component;
          return Tn($8t, {
            fallback: Tn(nLt, {}),
            children: Tn(H, {
              code: j,
              isIncomplete: x,
              language: E,
              meta: $
            })
          });
        }
        if (E === "mermaid" && k) {
          let H = ghe(g, "mermaid"),
            Z = bhe(g, "download"),
            V = bhe(g, "copy"),
            K = bhe(g, "fullscreen"),
            X = bhe(g, "panZoom"),
            J = H && (Z || V || K);
          return Tn($8t, {
            fallback: Tn(nLt, {}),
            children: bl("div", {
              className: p("group relative my-4 flex w-full flex-col gap-2 rounded-xl border border-border bg-sidebar p-2", e),
              "data-streamdown": "mermaid-block",
              children: [Tn("div", {
                className: p("flex h-8 items-center text-muted-foreground text-xs"),
                children: Tn("span", {
                  className: p("ml-1 font-mono lowercase"),
                  children: "mermaid"
                })
              }), J ? Tn("div", {
                className: p("pointer-events-none sticky top-2 z-10 -mt-10 flex h-8 items-center justify-end"),
                children: bl("div", {
                  className: p("pointer-events-auto flex shrink-0 items-center gap-2 rounded-md border border-sidebar bg-sidebar/80 px-1.5 py-1 supports-[backdrop-filter]:bg-sidebar/70 supports-[backdrop-filter]:backdrop-blur"),
                  "data-streamdown": "mermaid-block-actions",
                  children: [Z ? Tn(rLt, {
                    chart: j,
                    config: b?.config
                  }) : null, V ? Tn(aMe, {
                    code: j
                  }) : null, K ? Tn(O0r, {
                    chart: j,
                    config: b?.config
                  }) : null]
                })
              }) : null, Tn("div", {
                className: p("rounded-md border border-border bg-background"),
                children: Tn(W0r, {
                  chart: j,
                  config: b?.config,
                  showControls: X
                })
              })]
            })
          });
        }
        let L = ghe(g, "code"),
          z = uLt(g, "download"),
          B = uLt(g, "copy"),
          {
            "data-block": F,
            ...q
          } = s;
        return Tn(w0r, {
          className: e,
          code: j,
          isIncomplete: x,
          language: E,
          lineNumbers: P,
          startLine: M,
          ...q,
          children: L ? bl(mS, {
            children: [z ? Tn(N0r, {
              code: j,
              language: E
            }) : null, B ? Tn(aMe, {}) : null]
          }) : null
        });
      }, "Xs"), RLt = Qd(X0r, (r, e) => Hp(r, e) && U1r(r.node, e.node)), RLt.displayName = "MarkdownCode", Y0r = i(({
        node: r,
        className: e,
        ...a
      }) => {
        let {
            controls: s
          } = Gh(Nb),
          l = ghe(s, "image"),
          u = l && Z0r(s, "download");
        return Tn(M0r, {
          className: e,
          node: r,
          showControls: l,
          showDownloadControl: u,
          ...a
        });
      }, "Ks"), MLt = Qd(Y0r, (r, e) => Hp(r, e)), MLt.displayName = "MarkdownImg", PLt = Qd(({
        children: r,
        node: e,
        ...a
      }) => {
        let s = (Array.isArray(r) ? r : [r]).filter(l => l != null && l !== "");
        if (s.length === 1 && Az(s[0])) {
          let l = s[0].props.node,
            u = l?.tagName;
          if (u === "img") return Tn(mS, {
            children: r
          });
          if (u === "code" && "data-block" in s[0].props) return Tn(mS, {
            children: r
          });
        }
        return Tn("p", {
          ...a,
          children: r
        });
      }, (r, e) => Hp(r, e)), PLt.displayName = "MarkdownParagraph", J0r = {
        ol: fMe,
        li: dLt,
        ul: pLt,
        hr: mLt,
        strong: fLt,
        a: hLt,
        h1: gLt,
        h2: bLt,
        h3: yLt,
        h4: wLt,
        h5: _Lt,
        h6: vLt,
        table: kLt,
        thead: xLt,
        tbody: CLt,
        tr: SLt,
        th: ELt,
        td: ALt,
        blockquote: TLt,
        code: RLt,
        img: MLt,
        pre: i(({
          children: r
        }) => Az(r) ? wfi(r, {
          "data-block": "true"
        }) : r, "pre"),
        sup: $Lt,
        sub: ILt,
        p: PLt,
        section: NLt
      }, Q0r = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/, eyr = /\p{L}/u, i(Djt, "He"), tyr = /^[ \t]{0,3}(`{3,}|~{3,})/, nyr = /^\|?[ \t]*:?-{1,}:?[ \t]*(\|[ \t]*:?-{1,}:?[ \t]*)*\|?$/, jLt = i(r => {
        let e = r.split(`
`),
          a = null,
          s = 0;
        for (let l of e) {
          let u = tyr.exec(l);
          if (a === null) {
            if (u) {
              let p = u[1];
              a = p[0], s = p.length;
            }
          } else if (u) {
            let p = u[1],
              m = p[0],
              b = p.length;
            m === a && b >= s && (a = null, s = 0);
          }
        }
        return a !== null;
      }, "Ot"), ryr = i(r => {
        let e = r.split(`
`);
        for (let a of e) {
          let s = a.trim();
          if (s.length > 0 && s.includes("|") && nyr.test(s)) return !0;
        }
        return !1;
      }, "kn"), iyr = i(() => r => {
        U4(r, "html", (e, a, s) => {
          !s || typeof a != "number" || (s.children[a] = {
            type: "text",
            value: e.value
          });
        });
      }, "vn"), LLt = [], DLt = {
        allowDangerousHtml: !0
      }, yhe = new WeakMap(), ayr = (FLt = class {
        constructor() {
          this.cache = new Map(), this.keyCache = new WeakMap(), this.maxSize = 100;
        }
        generateCacheKey(r) {
          let e = this.keyCache.get(r);
          if (e) return e;
          let a = r.rehypePlugins,
            s = r.remarkPlugins,
            l = r.remarkRehypeOptions;
          if (!(a || s || l)) {
            let _ = "default";
            return this.keyCache.set(r, _), _;
          }
          let u = i(_ => {
              if (!_ || _.length === 0) return "";
              let k = "";
              for (let x = 0; x < _.length; x += 1) {
                let C = _[x];
                if (x > 0 && (k += ","), Array.isArray(C)) {
                  let [E, A] = C;
                  if (typeof E == "function") {
                    let $ = yhe.get(E);
                    $ || ($ = E.name, yhe.set(E, $)), k += $;
                  } else k += String(E);
                  k += ":", k += JSON.stringify(A);
                } else if (typeof C == "function") {
                  let E = yhe.get(C);
                  E || (E = C.name, yhe.set(C, E)), k += E;
                } else k += String(C);
              }
              return k;
            }, "a"),
            p = u(a),
            m = u(s),
            b = l ? JSON.stringify(l) : "",
            g = `${m}::${p}::${b}`;
          return this.keyCache.set(r, g), g;
        }
        get(r) {
          let e = this.generateCacheKey(r),
            a = this.cache.get(e);
          return a && (this.cache.delete(e), this.cache.set(e, a)), a;
        }
        set(r, e) {
          let a = this.generateCacheKey(r);
          if (this.cache.size >= this.maxSize) {
            let s = this.cache.keys().next().value;
            s && this.cache.delete(s);
          }
          this.cache.set(a, e);
        }
        clear() {
          this.cache.clear();
        }
      }, i(FLt, "Ft"), FLt), OLt = new ayr(), zLt = i(r => {
        let e = oyr(r),
          a = r.children || "",
          s = e.runSync(e.parse(a), a);
        return myr(s, r);
      }, "jt"), oyr = i(r => {
        let e = OLt.get(r);
        if (e) return e;
        let a = cyr(r);
        return OLt.set(r, a), a;
      }, "la"), syr = i(r => r.some(e => Array.isArray(e) ? e[0] === rRe : e === rRe), "ca"), cyr = i(r => {
        let e = r.rehypePlugins || LLt,
          a = r.remarkPlugins || LLt,
          s = syr(e) ? a : [...a, iyr],
          l = r.remarkRehypeOptions ? {
            ...DLt,
            ...r.remarkRehypeOptions
          } : DLt;
        return e1r().use(Kgr).use(s).use(Rbr, l).use(e);
      }, "da"), lyr = i(r => r, "Nn"), uyr = i((r, e, a, s) => {
        a ? r.children.splice(e, 1) : r.children[e] = {
          type: "text",
          value: s
        };
      }, "ma"), dyr = i((r, e) => {
        var a;
        for (let s in RRe) if (Object.hasOwn(RRe, s) && Object.hasOwn(r.properties, s)) {
          let l = r.properties[s],
            u = RRe[s];
          (u === null || u.includes(r.tagName)) && (r.properties[s] = (a = e(String(l || ""), s, r)) != null ? a : void 0);
        }
      }, "ua"), pyr = i((r, e, a, s, l, u) => {
        let p = !1;
        return s ? p = !s.includes(r.tagName) : l && (p = l.includes(r.tagName)), !p && u && typeof e == "number" && (p = !u(r, e, a)), p;
      }, "pa"), myr = i((r, e) => {
        let {
          allowElement: a,
          allowedElements: s,
          disallowedElements: l,
          skipHtml: u,
          unwrapDisallowed: p,
          urlTransform: m
        } = e;
        if (a || s || l || u || m) {
          let b = m || lyr;
          U4(r, (g, _, k) => {
            if (g.type === "raw" && k && typeof _ == "number") return uyr(k, _, u, g.value), _;
            if (g.type === "element" && (dyr(g, b), pyr(g, _, k, s, l, a) && k && typeof _ == "number")) return p && g.children ? k.children.splice(_, 1, ...g.children) : k.children.splice(_, 1), _;
          });
        }
        return Yhr(r, {
          Fragment: mS,
          components: e.components,
          ignoreInvalidStyle: !0,
          jsx: Tn,
          jsxs: bl,
          passKeys: !0,
          passNode: !0
        });
      }, "fa"), fyr = /\[\^[\w-]{1,200}\](?!:)/, hyr = /\[\^[\w-]{1,200}\]:/, gyr = /<([A-Za-z][\w:-]*)[\s>/]/, byr = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]), BLt = new Map(), qLt = new Map(), yyr = i(r => {
        let e = r.toLowerCase(),
          a = BLt.get(e);
        if (a) return a;
        let s = new RegExp(`<${e}(?=[\\s>/])[^>]*>`, "gi");
        return BLt.set(e, s), s;
      }, "Ca"), wyr = i(r => {
        let e = r.toLowerCase(),
          a = qLt.get(e);
        if (a) return a;
        let s = new RegExp(`</${e}(?=[\\s>])[^>]*>`, "gi");
        return qLt.set(e, s), s;
      }, "xa"), ULt = i((r, e) => {
        if (byr.has(e.toLowerCase())) return 0;
        let a = r.match(yyr(e));
        if (!a) return 0;
        let s = 0;
        for (let l of a) l.trimEnd().endsWith("/>") || (s += 1);
        return s;
      }, "En"), GLt = i((r, e) => {
        let a = r.match(wyr(e));
        return a ? a.length : 0;
      }, "Ln"), _yr = i(r => {
        let e = 0;
        for (let a = 0; a < r.length - 1; a += 1) r[a] === "$" && r[a + 1] === "$" && (e += 1, a += 1);
        return e;
      }, "ka"), vyr = i(r => {
        let e = fyr.test(r),
          a = hyr.test(r);
        if (e || a) return [r];
        let s = iv.lex(r, {
            gfm: !0
          }),
          l = [],
          u = [],
          p = !1;
        for (let m of s) {
          let b = m.raw,
            g = l.length;
          if (u.length > 0) {
            l[g - 1] += b;
            let _ = u.at(-1),
              k = ULt(b, _),
              x = GLt(b, _);
            for (let C = 0; C < k; C += 1) u.push(_);
            for (let C = 0; C < x; C += 1) u.length > 0 && u.at(-1) === _ && u.pop();
            continue;
          }
          if (m.type === "html" && m.block) {
            let _ = b.match(gyr);
            if (_) {
              let k = _[1],
                x = ULt(b, k),
                C = GLt(b, k);
              x > C && u.push(k);
            }
          }
          if (g > 0 && !p) {
            let _ = l[g - 1];
            if (_yr(_) % 2 === 1) {
              l[g - 1] = _ + b;
              continue;
            }
          }
          l.push(b), m.type !== "space" && (p = m.type === "code");
        }
        return l;
      }, "_t"), kyr = /^\n*/, xyr = /\n*$/, hMe = /\n\n/g, Cyr = i((r, e, a) => {
        if (!e.includes(`
`)) return r + e + a;
        let s = e.replace(hMe, `
<!---->
`).replace(kyr, `

`).replace(xyr, `

`);
        return `${r}${s}${a}

`;
      }, "Pa"), Syr = i((r, e) => {
        let a = new RegExp(`<(${e})(?=[\\s>/])([^>]*)>`, "gi"),
          s = "",
          l = 0,
          u = a.exec(r);
        for (; u;) {
          let p = u[0],
            m = u[1],
            b = u.index + p.length,
            g = r.slice(b);
          if (new RegExp(`</${m}\\s*>`, "i").test(g)) {
            u = a.exec(r);
            continue;
          }
          if (s += r.slice(l, u.index), g.length === 0) {
            s += p, l = b, u = a.exec(r);
            continue;
          }
          if (g.startsWith(`

`)) {
            let x = g.slice(2).replace(hMe, `
<!---->
`);
            s += `${p}

${x}`, l = r.length;
            break;
          }
          if (!g.startsWith(`
`)) {
            s += p, l = b, u = a.exec(r);
            continue;
          }
          let _ = g.slice(1);
          if (_.trim().length === 0) {
            s += p, l = b, u = a.exec(r);
            continue;
          }
          let k = _.replace(hMe, `
<!---->
`);
          s += `${p}

${k}`, l = r.length;
          break;
        }
        return l === 0 ? r : s + r.slice(l);
      }, "Ma"), Eyr = i((r, e) => {
        if (!e.length) return r;
        let a = r;
        for (let s of e) {
          let l = new RegExp(`(<${s}(?=[\\s>/])[^>]*>)([\\s\\S]*?)(</${s}\\s*>)`, "gi");
          a = a.replace(l, (u, p, m, b) => Cyr(p, m, b)), a = Syr(a, s);
        }
        return a;
      }, "Dn"), Ayr = /([\\`*_~[\]|])/g, Tyr = i(r => r.replace(Ayr, "\\$1"), "Na"), $yr = i((r, e) => {
        if (!e.length) return r;
        let a = r;
        for (let s of e) {
          let l = new RegExp(`(<${s}(?=[\\s>/])[^>]*>)([\\s\\S]*?)(</${s}\\s*>)`, "gi");
          a = a.replace(l, (u, p, m, b) => {
            let g = Tyr(m).replace(/\n\n/g, "&#10;&#10;");
            return p + g + b;
          });
        }
        return a;
      }, "An"), Iyr = new Set(["blockquote", "dd", "dt", "figcaption", "h1", "h2", "h3", "h4", "h5", "h6", "li", "p", "td", "th"]), WLt = new Set(["code", "kbd", "pre", "samp", "var"]), i(Fjt, "Bn"), i(G1r, "On"), HLt = i(r => r.type === "text" ? r.value : "children" in r && Array.isArray(r.children) ? r.children.map(HLt).join("") : "", "Vn"), Nyr = i(r => e => {
        if (!r || r.length === 0) return;
        let a = new Set(r.map(s => s.toLowerCase()));
        U4(e, "element", s => {
          if (a.has(s.tagName.toLowerCase())) {
            let l = HLt(s);
            s.children = l ? [{
              type: "text",
              value: l
            }] : [];
          }
        });
      }, "Fn"), Ryr = i(() => r => {
        U4(r, "code", e => {
          var a, s;
          e.meta && (e.data = (a = e.data) != null ? a : {}, e.data.hProperties = {
            ...((s = e.data.hProperties) != null ? s : {}),
            metastring: e.meta
          });
        });
      }, "jn"), Myr = /^[ \t]*<[\w!/?-]/, Pyr = /(^|\n)[ \t]{4,}(?=<[\w!/?-])/g, jyr = i(r => typeof r != "string" || r.length === 0 || !Myr.test(r) ? r : r.replace(Pyr, "$1"), "za"), whe = {
        ...W4,
        clobberPrefix: "",
        protocols: {
          ...W4.protocols,
          href: [...((Dyr = (Lyr = W4.protocols) == null ? void 0 : Lyr.href) != null ? Dyr : []), "tel", "streamdown"]
        },
        attributes: {
          ...W4.attributes,
          code: [...((Oyr = (Fyr = W4.attributes) == null ? void 0 : Fyr.code) != null ? Oyr : []), "metastring"]
        }
      }, BJ = {
        raw: rRe,
        sanitize: [Hfe, whe],
        harden: [nor, {
          allowedImagePrefixes: ["*"],
          allowedLinkPrefixes: ["*"],
          allowedProtocols: ["*"],
          defaultOrigin: void 0,
          allowDataImages: !0
        }]
      }, zyr = {
        gfm: [pPt, {}],
        codeMeta: Ryr
      }, VLt = Object.values(BJ), Byr = Object.values(zyr), qyr = {
        block: " \u258B",
        circle: " \u25CF"
      }, ZLt = ["github-light", "github-dark"], KLt = {
        enabled: !0
      }, Uyr = {
        codeBlockMaxHeight: 400,
        shikiTheme: ZLt,
        controls: !0,
        isAnimating: !1,
        lineNumbers: !0,
        mode: "streaming",
        mermaid: void 0,
        linkSafety: KLt,
        tableMaxHeight: 300
      }, Nb = Ez(Uyr), _he = Qd(({
        content: r,
        shouldParseIncompleteMarkdown: e,
        shouldNormalizeHtmlIndentation: a,
        index: s,
        isIncomplete: l,
        dir: u,
        animatePlugin: p,
        ...m
      }) => {
        _Vn(() => {
          p?.commit();
        });
        let b = typeof r == "string" && a ? jyr(r) : r,
          g = Tn(zLt, {
            ...m,
            children: b
          });
        return Tn(Hjt.Provider, {
          value: l,
          children: u ? Tn("div", {
            dir: u,
            style: {
              display: "contents"
            },
            children: g
          }) : g
        });
      }, (r, e) => {
        if (r.content !== e.content || r.shouldNormalizeHtmlIndentation !== e.shouldNormalizeHtmlIndentation || r.index !== e.index || r.isIncomplete !== e.isIncomplete || r.dir !== e.dir) return !1;
        if (r.components !== e.components) {
          let a = Object.keys(r.components || {}),
            s = Object.keys(e.components || {});
          if (a.length !== s.length || a.some(l => {
            var u, p;
            return ((u = r.components) == null ? void 0 : u[l]) !== ((p = e.components) == null ? void 0 : p[l]);
          })) return !1;
        }
        return !(r.rehypePlugins !== e.rehypePlugins || r.remarkPlugins !== e.remarkPlugins || !!r.animatePlugin != !!e.animatePlugin);
      }), _he.displayName = "Block", XLt = Qd(({
        children: r,
        mode: e = "streaming",
        dir: a,
        parseIncompleteMarkdown: s = !0,
        normalizeHtmlIndentation: l = !1,
        components: u,
        rehypePlugins: p = VLt,
        remarkPlugins: m = Byr,
        className: b,
        shikiTheme: g,
        mermaid: _,
        codeBlockMaxHeight: k = 400,
        controls: x = !0,
        isAnimating: C = !1,
        tableMaxHeight: E = 300,
        animated: A,
        BlockComponent: $ = _he,
        parseMarkdownIntoBlocksFn: I = vyr,
        caret: R,
        plugins: M,
        remend: P,
        linkSafety: j = KLt,
        lineNumbers: L = !0,
        allowedTags: z,
        literalTagContent: B,
        translations: F,
        icons: q,
        prefix: H,
        onAnimationStart: Z,
        onAnimationEnd: V,
        ...K
      }) => {
        let X = yfi(),
          J = Ef(() => u0r(H), [H]),
          te = qm(null),
          ne = qm(Z),
          ie = qm(V);
        ne.current = Z, ie.current = V, f0(() => {
          var Ve, Ie, De;
          if (e === "static") return;
          let Ze = te.current;
          if (te.current = C, Ze === null) {
            C && ((Ve = ne.current) == null || Ve.call(ne));
            return;
          }
          C && !Ze ? (Ie = ne.current) == null || Ie.call(ne) : !C && Ze && ((De = ie.current) == null || De.call(ie));
        }, [C, e]);
        let W = Ef(() => z ? Object.keys(z) : [], [z]),
          oe = Ef(() => {
            if (typeof r != "string") return "";
            let Ve = e === "streaming" && s ? $Pt(r, P) : r;
            return B && B.length > 0 && (Ve = $yr(Ve, B)), W.length > 0 && (Ve = Eyr(Ve, W)), Ve;
          }, [r, e, s, P, W, B]),
          le = Ef(() => I(oe), [oe, I]),
          Q = Ef(() => a === "auto" ? le.map(Djt) : void 0, [le, a]),
          ce = Ef(() => le.map((Ve, Ie) => `${X}-${Ie}`), [le.length, X]),
          de = Ef(() => A === !0 ? "true" : A ? JSON.stringify(A) : "", [A]),
          pe = qm(null),
          ye = qm([]),
          ue = qm([]),
          ge = qm(null),
          we = qm("");
        if (de) {
          if (we.current !== de) {
            we.current = de;
            let Ve = de !== "true" ? A.maxBacklogMs : void 0;
            pe.current = jjt({
              maxBacklogMs: Ve
            }), ye.current = [], ue.current = [];
          } else pe.current || (pe.current = jjt());
          C && pe.current && pe.current.beginPass(pe.current.now());
        } else pe.current = null, ye.current = [], ue.current = [], we.current = "";
        _Vn(() => {
          var Ve;
          C && ((Ve = pe.current) == null || Ve.commitPass());
        });
        let Ce = Ef(() => {
            var Ve, Ie;
            return {
              codeBlockMaxHeight: k,
              shikiTheme: (Ie = g ?? ((Ve = M?.code) == null ? void 0 : Ve.getThemes())) != null ? Ie : ZLt,
              controls: x,
              isAnimating: C,
              lineNumbers: L,
              mode: e,
              mermaid: _,
              linkSafety: j,
              tableMaxHeight: E
            };
          }, [k, g, x, C, L, e, _, j, M?.code, E]),
          Ae = Ef(() => F ? JSON.stringify(F) : "", [F]),
          Se = Ef(() => ({
            ...eLt,
            ...F
          }), [Ae]),
          je = Ef(() => {
            let {
                inlineCode: Ve,
                ...Ie
              } = u ?? {},
              De = {
                ...J0r,
                ...Ie
              };
            if (Ve) {
              let Ze = De.code;
              De.code = Ge => "data-block" in Ge ? Ze ? vVn(Ze, Ge) : null : vVn(Ve, Ge);
            }
            return De;
          }, [u]),
          He = Ef(() => {
            let Ve = [];
            return M != null && M.cjk && (Ve = [...Ve, ...M.cjk.remarkPluginsBefore]), Ve = [...Ve, ...m], M != null && M.cjk && (Ve = [...Ve, ...M.cjk.remarkPluginsAfter]), M != null && M.math && (Ve = [...Ve, M.math.remarkPlugin]), Ve;
          }, [m, M?.math, M?.cjk]),
          Ue = Ef(() => {
            var Ve;
            let Ie = p;
            if (z && Object.keys(z).length > 0 && p === VLt) {
              let De = {
                ...whe,
                tagNames: [...((Ve = whe.tagNames) != null ? Ve : []), ...Object.keys(z)],
                attributes: {
                  ...whe.attributes,
                  ...z
                }
              };
              Ie = [BJ.raw, [Hfe, De], BJ.harden];
            }
            return B && B.length > 0 && (Ie = [...Ie, [Nyr, B]]), M != null && M.math && (Ie = [...Ie, M.math.rehypePlugin]), a === "auto" && e === "static" && (Ie = [...Ie, G1r]), Ie;
          }, [p, M?.math, z, B, a, e]),
          et = Ef(() => {
            if (!C || le.length === 0) return !1;
            let Ve = le.at(-1);
            return jLt(Ve) || ryr(Ve);
          }, [C, le]),
          ut = Ef(() => R && C && !et ? {
            "--streamdown-caret": `"${qyr[R]}"`
          } : void 0, [R, C, et]),
          nt = i(Ve => {
            let Ie = null;
            if (pe.current && C) {
              if (!ye.current[Ve]) {
                let Ze = de && de !== "true" ? A : {},
                  {
                    maxBacklogMs: Ge,
                    ...at
                  } = Ze;
                ye.current[Ve] = Ljt({
                  ...at,
                  timeline: pe.current
                });
              }
              Ie = ye.current[Ve];
            }
            ge.current !== Ue && (ue.current = [], ge.current = Ue), Ie && !ue.current[Ve] && (ue.current[Ve] = [...Ue, Ie.rehypePlugin]);
            let De = Ie && ue.current[Ve] ? ue.current[Ve] : Ue;
            return {
              blockAnimatePlugin: Ie,
              blockRehypePlugins: De
            };
          }, "ar");
        return e === "static" ? Tn(iMe.Provider, {
          value: Se,
          children: Tn(lMe.Provider, {
            value: M ?? null,
            children: Tn(Nb.Provider, {
              value: Ce,
              children: Tn(Qjt, {
                icons: q,
                children: Tn(rMe.Provider, {
                  value: J,
                  children: Tn("div", {
                    className: J("space-y-4 whitespace-normal [&>*:first-child]:mt-0 [&>*:last-child]:mb-0", b),
                    dir: a === "auto" ? void 0 : a,
                    children: Tn(zLt, {
                      components: je,
                      rehypePlugins: Ue,
                      remarkPlugins: He,
                      ...K,
                      children: oe
                    })
                  })
                })
              })
            })
          })
        }) : Tn(iMe.Provider, {
          value: Se,
          children: Tn(lMe.Provider, {
            value: M ?? null,
            children: Tn(Nb.Provider, {
              value: Ce,
              children: Tn(Qjt, {
                icons: q,
                children: Tn(rMe.Provider, {
                  value: J,
                  children: bl("div", {
                    className: J("space-y-4 whitespace-normal [&>*:first-child]:mt-0 [&>*:last-child]:mb-0", R && !et ? "[&>*:last-child]:after:inline [&>*:last-child]:after:align-baseline [&>*:last-child]:after:content-[var(--streamdown-caret)]" : null, b),
                    style: ut,
                    children: [le.length === 0 && R && C && Tn("span", {}), le.map((Ve, Ie) => {
                      var De;
                      let Ze = Ie === le.length - 1,
                        Ge = C && Ze && jLt(Ve),
                        {
                          blockAnimatePlugin: at,
                          blockRehypePlugins: Me
                        } = nt(Ie);
                      return Tn($, {
                        animatePlugin: at,
                        components: je,
                        content: Ve,
                        dir: (De = Q?.[Ie]) != null ? De : a !== "auto" ? a : void 0,
                        index: Ie,
                        isIncomplete: Ge,
                        rehypePlugins: Me,
                        remarkPlugins: He,
                        shouldNormalizeHtmlIndentation: l,
                        shouldParseIncompleteMarkdown: s,
                        ...K
                      }, ce[Ie]);
                    })]
                  })
                })
              })
            })
          })
        });
      }, (r, e) => r.children === e.children && r.shikiTheme === e.shikiTheme && r.isAnimating === e.isAnimating && r.animated === e.animated && r.mode === e.mode && r.plugins === e.plugins && r.className === e.className && r.linkSafety === e.linkSafety && r.lineNumbers === e.lineNumbers && r.codeBlockMaxHeight === e.codeBlockMaxHeight && r.tableMaxHeight === e.tableMaxHeight && r.normalizeHtmlIndentation === e.normalizeHtmlIndentation && r.literalTagContent === e.literalTagContent && JSON.stringify(r.translations) === JSON.stringify(e.translations) && r.prefix === e.prefix && r.dir === e.dir), XLt.displayName = "Streamdown"