iv = (dhe = class {
        constructor(r) {
          Ye(this, "tokens"), Ye(this, "options"), Ye(this, "state"), Ye(this, "inlineQueue"), Ye(this, "tokenizer"), this.tokens = [], this.tokens.links = Object.create(null), this.options = r || vP, this.options.tokenizer = this.options.tokenizer || new uhe(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
            inLink: !1,
            inRawBlock: !1,
            top: !0
          };
          let e = {
            other: Uy,
            block: lhe.normal,
            inline: LJ.normal
          };
          this.options.pedantic ? (e.block = lhe.pedantic, e.inline = LJ.pedantic) : this.options.gfm && (e.block = lhe.gfm, this.options.breaks ? e.inline = LJ.breaks : e.inline = LJ.gfm), this.tokenizer.rules = e;
        }
        static get rules() {
          return {
            block: lhe,
            inline: LJ
          };
        }
        static lex(r, e) {
          return new dhe(e).lex(r);
        }
        static lexInline(r, e) {
          return new dhe(e).inlineTokens(r);
        }
        lex(r) {
          r = r.replace(Uy.carriageReturn, `
`), this.blockTokens(r, this.tokens);
          for (let e = 0; e < this.inlineQueue.length; e++) {
            let a = this.inlineQueue[e];
            this.inlineTokens(a.src, a.tokens);
          }
          return this.inlineQueue = [], this.tokens;
        }
        blockTokens(r, e = [], a = !1) {
          for (this.options.pedantic && (r = r.replace(Uy.tabCharGlobal, "    ").replace(Uy.spaceLine, "")); r;) {
            let s;
            if (this.options.extensions?.block?.some(u => (s = u.call({
              lexer: this
            }, r, e)) ? (r = r.substring(s.raw.length), e.push(s), !0) : !1)) continue;
            if (s = this.tokenizer.space(r)) {
              r = r.substring(s.raw.length);
              let u = e.at(-1);
              s.raw.length === 1 && u !== void 0 ? u.raw += `
` : e.push(s);
              continue;
            }
            if (s = this.tokenizer.code(r)) {
              r = r.substring(s.raw.length);
              let u = e.at(-1);
              u?.type === "paragraph" || u?.type === "text" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + s.raw, u.text += `
` + s.text, this.inlineQueue.at(-1).src = u.text) : e.push(s);
              continue;
            }
            if (s = this.tokenizer.fences(r)) {
              r = r.substring(s.raw.length), e.push(s);
              continue;
            }
            if (s = this.tokenizer.heading(r)) {
              r = r.substring(s.raw.length), e.push(s);
              continue;
            }
            if (s = this.tokenizer.hr(r)) {
              r = r.substring(s.raw.length), e.push(s);
              continue;
            }
            if (s = this.tokenizer.blockquote(r)) {
              r = r.substring(s.raw.length), e.push(s);
              continue;
            }
            if (s = this.tokenizer.list(r)) {
              r = r.substring(s.raw.length), e.push(s);
              continue;
            }
            if (s = this.tokenizer.html(r)) {
              r = r.substring(s.raw.length), e.push(s);
              continue;
            }
            if (s = this.tokenizer.def(r)) {
              r = r.substring(s.raw.length);
              let u = e.at(-1);
              u?.type === "paragraph" || u?.type === "text" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + s.raw, u.text += `
` + s.raw, this.inlineQueue.at(-1).src = u.text) : this.tokens.links[s.tag] || (this.tokens.links[s.tag] = {
                href: s.href,
                title: s.title
              }, e.push(s));
              continue;
            }
            if (s = this.tokenizer.table(r)) {
              r = r.substring(s.raw.length), e.push(s);
              continue;
            }
            if (s = this.tokenizer.lheading(r)) {
              r = r.substring(s.raw.length), e.push(s);
              continue;
            }
            let l = r;
            if (this.options.extensions?.startBlock) {
              let u = 1 / 0,
                p = r.slice(1),
                m;
              this.options.extensions.startBlock.forEach(b => {
                m = b.call({
                  lexer: this
                }, p), typeof m == "number" && m >= 0 && (u = Math.min(u, m));
              }), u < 1 / 0 && u >= 0 && (l = r.substring(0, u + 1));
            }
            if (this.state.top && (s = this.tokenizer.paragraph(l))) {
              let u = e.at(-1);
              a && u?.type === "paragraph" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + s.raw, u.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = u.text) : e.push(s), a = l.length !== r.length, r = r.substring(s.raw.length);
              continue;
            }
            if (s = this.tokenizer.text(r)) {
              r = r.substring(s.raw.length);
              let u = e.at(-1);
              u?.type === "text" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + s.raw, u.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = u.text) : e.push(s);
              continue;
            }
            if (r) {
              let u = "Infinite loop on byte: " + r.charCodeAt(0);
              if (this.options.silent) {
                console.error(u);
                break;
              } else throw new Error(u);
            }
          }
          return this.state.top = !0, e;
        }
        inline(r, e = []) {
          return this.inlineQueue.push({
            src: r,
            tokens: e
          }), e;
        }
        inlineTokens(r, e = []) {
          let a = r,
            s = null;
          if (this.tokens.links) {
            let m = Object.keys(this.tokens.links);
            if (m.length > 0) for (; (s = this.tokenizer.rules.inline.reflinkSearch.exec(a)) != null;) m.includes(s[0].slice(s[0].lastIndexOf("[") + 1, -1)) && (a = a.slice(0, s.index) + "[" + "a".repeat(s[0].length - 2) + "]" + a.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
          }
          for (; (s = this.tokenizer.rules.inline.anyPunctuation.exec(a)) != null;) a = a.slice(0, s.index) + "++" + a.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
          let l;
          for (; (s = this.tokenizer.rules.inline.blockSkip.exec(a)) != null;) l = s[2] ? s[2].length : 0, a = a.slice(0, s.index + l) + "[" + "a".repeat(s[0].length - l - 2) + "]" + a.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
          a = this.options.hooks?.emStrongMask?.call({
            lexer: this
          }, a) ?? a;
          let u = !1,
            p = "";
          for (; r;) {
            u || (p = ""), u = !1;
            let m;
            if (this.options.extensions?.inline?.some(g => (m = g.call({
              lexer: this
            }, r, e)) ? (r = r.substring(m.raw.length), e.push(m), !0) : !1)) continue;
            if (m = this.tokenizer.escape(r)) {
              r = r.substring(m.raw.length), e.push(m);
              continue;
            }
            if (m = this.tokenizer.tag(r)) {
              r = r.substring(m.raw.length), e.push(m);
              continue;
            }
            if (m = this.tokenizer.link(r)) {
              r = r.substring(m.raw.length), e.push(m);
              continue;
            }
            if (m = this.tokenizer.reflink(r, this.tokens.links)) {
              r = r.substring(m.raw.length);
              let g = e.at(-1);
              m.type === "text" && g?.type === "text" ? (g.raw += m.raw, g.text += m.text) : e.push(m);
              continue;
            }
            if (m = this.tokenizer.emStrong(r, a, p)) {
              r = r.substring(m.raw.length), e.push(m);
              continue;
            }
            if (m = this.tokenizer.codespan(r)) {
              r = r.substring(m.raw.length), e.push(m);
              continue;
            }
            if (m = this.tokenizer.br(r)) {
              r = r.substring(m.raw.length), e.push(m);
              continue;
            }
            if (m = this.tokenizer.del(r)) {
              r = r.substring(m.raw.length), e.push(m);
              continue;
            }
            if (m = this.tokenizer.autolink(r)) {
              r = r.substring(m.raw.length), e.push(m);
              continue;
            }
            if (!this.state.inLink && (m = this.tokenizer.url(r))) {
              r = r.substring(m.raw.length), e.push(m);
              continue;
            }
            let b = r;
            if (this.options.extensions?.startInline) {
              let g = 1 / 0,
                _ = r.slice(1),
                k;
              this.options.extensions.startInline.forEach(x => {
                k = x.call({
                  lexer: this
                }, _), typeof k == "number" && k >= 0 && (g = Math.min(g, k));
              }), g < 1 / 0 && g >= 0 && (b = r.substring(0, g + 1));
            }
            if (m = this.tokenizer.inlineText(b)) {
              r = r.substring(m.raw.length), m.raw.slice(-1) !== "_" && (p = m.raw.slice(-1)), u = !0;
              let g = e.at(-1);
              g?.type === "text" ? (g.raw += m.raw, g.text += m.text) : e.push(m);
              continue;
            }
            if (r) {
              let g = "Infinite loop on byte: " + r.charCodeAt(0);
              if (this.options.silent) {
                console.error(g);
                break;
              } else throw new Error(g);
            }
          }
          return e;
        }
      }, i(dhe, "u"), dhe), phe = (Rjt = class {
        constructor(r) {
          Ye(this, "options"), Ye(this, "parser"), this.options = r || vP;
        }
        space(r) {
          return "";
        }
        code({
          text: r,
          lang: e,
          escaped: a
        }) {
          let s = (e || "").match(Uy.notSpaceStart)?.[0],
            l = r.replace(Uy.endingNewline, "") + `
`;
          return s ? '<pre><code class="language-' + VS(s) + '">' + (a ? l : VS(l, !0)) + `</code></pre>
` : "<pre><code>" + (a ? l : VS(l, !0)) + `</code></pre>
`;
        }
        blockquote({
          tokens: r
        }) {
          return `<blockquote>
${this.parser.parse(r)}</blockquote>
`;
        }
        html({
          text: r
        }) {
          return r;
        }
        def(r) {
          return "";
        }
        heading({
          tokens: r,
          depth: e
        }) {
          return `<h${e}>${this.parser.parseInline(r)}</h${e}>
`;
        }
        hr(r) {
          return `<hr>
`;
        }
        list(r) {
          let e = r.ordered,
            a = r.start,
            s = "";
          for (let p = 0; p < r.items.length; p++) {
            let m = r.items[p];
            s += this.listitem(m);
          }
          let l = e ? "ol" : "ul",
            u = e && a !== 1 ? ' start="' + a + '"' : "";
          return "<" + l + u + `>
` + s + "</" + l + `>
`;
        }
        listitem(r) {
          return `<li>${this.parser.parse(r.tokens)}</li>
`;
        }
        checkbox({
          checked: r
        }) {
          return "<input " + (r ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
        }
        paragraph({
          tokens: r
        }) {
          return `<p>${this.parser.parseInline(r)}</p>
`;
        }
        table(r) {
          let e = "",
            a = "";
          for (let l = 0; l < r.header.length; l++) a += this.tablecell(r.header[l]);
          e += this.tablerow({
            text: a
          });
          let s = "";
          for (let l = 0; l < r.rows.length; l++) {
            let u = r.rows[l];
            a = "";
            for (let p = 0; p < u.length; p++) a += this.tablecell(u[p]);
            s += this.tablerow({
              text: a
            });
          }
          return s && (s = `<tbody>${s}</tbody>`), `<table>
<thead>
` + e + `</thead>
` + s + `</table>
`;
        }
        tablerow({
          text: r
        }) {
          return `<tr>
${r}</tr>
`;
        }
        tablecell(r) {
          let e = this.parser.parseInline(r.tokens),
            a = r.header ? "th" : "td";
          return (r.align ? `<${a} align="${r.align}">` : `<${a}>`) + e + `</${a}>
`;
        }
        strong({
          tokens: r
        }) {
          return `<strong>${this.parser.parseInline(r)}</strong>`;
        }
        em({
          tokens: r
        }) {
          return `<em>${this.parser.parseInline(r)}</em>`;
        }
        codespan({
          text: r
        }) {
          return `<code>${VS(r, !0)}</code>`;
        }
        br(r) {
          return "<br>";
        }
        del({
          tokens: r
        }) {
          return `<del>${this.parser.parseInline(r)}</del>`;
        }
        link({
          href: r,
          title: e,
          tokens: a
        }) {
          let s = this.parser.parseInline(a),
            l = hjt(r);
          if (l === null) return s;
          r = l;
          let u = '<a href="' + r + '"';
          return e && (u += ' title="' + VS(e) + '"'), u += ">" + s + "</a>", u;
        }
        image({
          href: r,
          title: e,
          text: a,
          tokens: s
        }) {
          s && (a = this.parser.parseInline(s, this.parser.textRenderer));
          let l = hjt(r);
          if (l === null) return VS(a);
          r = l;
          let u = `<img src="${r}" alt="${a}"`;
          return e && (u += ` title="${VS(e)}"`), u += ">", u;
        }
        text(r) {
          return "tokens" in r && r.tokens ? this.parser.parseInline(r.tokens) : "escaped" in r && r.escaped ? r.text : VS(r.text);
        }
      }, i(Rjt, "P"), Rjt), JRe = (Mjt = class {
        strong({
          text: r
        }) {
          return r;
        }
        em({
          text: r
        }) {
          return r;
        }
        codespan({
          text: r
        }) {
          return r;
        }
        del({
          text: r
        }) {
          return r;
        }
        html({
          text: r
        }) {
          return r;
        }
        text({
          text: r
        }) {
          return r;
        }
        link({
          text: r
        }) {
          return "" + r;
        }
        image({
          text: r
        }) {
          return "" + r;
        }
        br() {
          return "";
        }
        checkbox({
          raw: r
        }) {
          return r;
        }
      }, i(Mjt, "$"), Mjt), V4 = (mhe = class {
        constructor(r) {
          Ye(this, "options"), Ye(this, "renderer"), Ye(this, "textRenderer"), this.options = r || vP, this.options.renderer = this.options.renderer || new phe(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new JRe();
        }
        static parse(r, e) {
          return new mhe(e).parse(r);
        }
        static parseInline(r, e) {
          return new mhe(e).parseInline(r);
        }
        parse(r) {
          let e = "";
          for (let a = 0; a < r.length; a++) {
            let s = r[a];
            if (this.options.extensions?.renderers?.[s.type]) {
              let u = s,
                p = this.options.extensions.renderers[u.type].call({
                  parser: this
                }, u);
              if (p !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "def", "paragraph", "text"].includes(u.type)) {
                e += p || "";
                continue;
              }
            }
            let l = s;
            switch (l.type) {
              case "space":
                {
                  e += this.renderer.space(l);
                  break;
                }
              case "hr":
                {
                  e += this.renderer.hr(l);
                  break;
                }
              case "heading":
                {
                  e += this.renderer.heading(l);
                  break;
                }
              case "code":
                {
                  e += this.renderer.code(l);
                  break;
                }
              case "table":
                {
                  e += this.renderer.table(l);
                  break;
                }
              case "blockquote":
                {
                  e += this.renderer.blockquote(l);
                  break;
                }
              case "list":
                {
                  e += this.renderer.list(l);
                  break;
                }
              case "checkbox":
                {
                  e += this.renderer.checkbox(l);
                  break;
                }
              case "html":
                {
                  e += this.renderer.html(l);
                  break;
                }
              case "def":
                {
                  e += this.renderer.def(l);
                  break;
                }
              case "paragraph":
                {
                  e += this.renderer.paragraph(l);
                  break;
                }
              case "text":
                {
                  e += this.renderer.text(l);
                  break;
                }
              default:
                {
                  let u = 'Token with "' + l.type + '" type was not found.';
                  if (this.options.silent) return console.error(u), "";
                  throw new Error(u);
                }
            }
          }
          return e;
        }
        parseInline(r, e = this.renderer) {
          let a = "";
          for (let s = 0; s < r.length; s++) {
            let l = r[s];
            if (this.options.extensions?.renderers?.[l.type]) {
              let p = this.options.extensions.renderers[l.type].call({
                parser: this
              }, l);
              if (p !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(l.type)) {
                a += p || "";
                continue;
              }
            }
            let u = l;
            switch (u.type) {
              case "escape":
                {
                  a += e.text(u);
                  break;
                }
              case "html":
                {
                  a += e.html(u);
                  break;
                }
              case "link":
                {
                  a += e.link(u);
                  break;
                }
              case "image":
                {
                  a += e.image(u);
                  break;
                }
              case "checkbox":
                {
                  a += e.checkbox(u);
                  break;
                }
              case "strong":
                {
                  a += e.strong(u);
                  break;
                }
              case "em":
                {
                  a += e.em(u);
                  break;
                }
              case "codespan":
                {
                  a += e.codespan(u);
                  break;
                }
              case "br":
                {
                  a += e.br(u);
                  break;
                }
              case "del":
                {
                  a += e.del(u);
                  break;
                }
              case "text":
                {
                  a += e.text(u);
                  break;
                }
              default:
                {
                  let p = 'Token with "' + u.type + '" type was not found.';
                  if (this.options.silent) return console.error(p), "";
                  throw new Error(p);
                }
            }
          }
          return a;
        }
      }, i(mhe, "u"), mhe), DJ = (fhe = class {
        constructor(r) {
          Ye(this, "options"), Ye(this, "block"), this.options = r || vP;
        }
        preprocess(r) {
          return r;
        }
        postprocess(r) {
          return r;
        }
        processAllTokens(r) {
          return r;
        }
        emStrongMask(r) {
          return r;
        }
        provideLexer() {
          return this.block ? iv.lex : iv.lexInline;
        }
        provideParser() {
          return this.block ? V4.parse : V4.parseInline;
        }
      }, i(fhe, "S"), Ye(fhe, "passThroughHooks", new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"])), Ye(fhe, "passThroughHooksRespectAsync", new Set(["preprocess", "postprocess", "processAllTokens"])), fhe), D1r = (Pjt = class {
        constructor(...r) {
          Ye(this, "defaults", URe()), Ye(this, "options", this.setOptions), Ye(this, "parse", this.parseMarkdown(!0)), Ye(this, "parseInline", this.parseMarkdown(!1)), Ye(this, "Parser", V4), Ye(this, "Renderer", phe), Ye(this, "TextRenderer", JRe), Ye(this, "Lexer", iv), Ye(this, "Tokenizer", uhe), Ye(this, "Hooks", DJ), this.use(...r);
        }
        walkTokens(r, e) {
          let a = [];
          for (let s of r) switch (a = a.concat(e.call(this, s)), s.type) {
            case "table":
              {
                let l = s;
                for (let u of l.header) a = a.concat(this.walkTokens(u.tokens, e));
                for (let u of l.rows) for (let p of u) a = a.concat(this.walkTokens(p.tokens, e));
                break;
              }
            case "list":
              {
                let l = s;
                a = a.concat(this.walkTokens(l.items, e));
                break;
              }
            default:
              {
                let l = s;
                this.defaults.extensions?.childTokens?.[l.type] ? this.defaults.extensions.childTokens[l.type].forEach(u => {
                  let p = l[u].flat(1 / 0);
                  a = a.concat(this.walkTokens(p, e));
                }) : l.tokens && (a = a.concat(this.walkTokens(l.tokens, e)));
              }
          }
          return a;
        }
        use(...r) {
          let e = this.defaults.extensions || {
            renderers: {},
            childTokens: {}
          };
          return r.forEach(a => {
            let s = {
              ...a
            };
            if (s.async = this.defaults.async || s.async || !1, a.extensions && (a.extensions.forEach(l => {
              if (!l.name) throw new Error("extension name required");
              if ("renderer" in l) {
                let u = e.renderers[l.name];
                u ? e.renderers[l.name] = function (...p) {
                  let m = l.renderer.apply(this, p);
                  return m === !1 && (m = u.apply(this, p)), m;
                } : e.renderers[l.name] = l.renderer;
              }
              if ("tokenizer" in l) {
                if (!l.level || l.level !== "block" && l.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
                let u = e[l.level];
                u ? u.unshift(l.tokenizer) : e[l.level] = [l.tokenizer], l.start && (l.level === "block" ? e.startBlock ? e.startBlock.push(l.start) : e.startBlock = [l.start] : l.level === "inline" && (e.startInline ? e.startInline.push(l.start) : e.startInline = [l.start]));
              }
              "childTokens" in l && l.childTokens && (e.childTokens[l.name] = l.childTokens);
            }), s.extensions = e), a.renderer) {
              let l = this.defaults.renderer || new phe(this.defaults);
              for (let u in a.renderer) {
                if (!(u in l)) throw new Error(`renderer '${u}' does not exist`);
                if (["options", "parser"].includes(u)) continue;
                let p = u,
                  m = a.renderer[p],
                  b = l[p];
                l[p] = (...g) => {
                  let _ = m.apply(l, g);
                  return _ === !1 && (_ = b.apply(l, g)), _ || "";
                };
              }
              s.renderer = l;
            }
            if (a.tokenizer) {
              let l = this.defaults.tokenizer || new uhe(this.defaults);
              for (let u in a.tokenizer) {
                if (!(u in l)) throw new Error(`tokenizer '${u}' does not exist`);
                if (["options", "rules", "lexer"].includes(u)) continue;
                let p = u,
                  m = a.tokenizer[p],
                  b = l[p];
                l[p] = (...g) => {
                  let _ = m.apply(l, g);
                  return _ === !1 && (_ = b.apply(l, g)), _;
                };
              }
              s.tokenizer = l;
            }
            if (a.hooks) {
              let l = this.defaults.hooks || new DJ();
              for (let u in a.hooks) {
                if (!(u in l)) throw new Error(`hook '${u}' does not exist`);
                if (["options", "block"].includes(u)) continue;
                let p = u,
                  m = a.hooks[p],
                  b = l[p];
                DJ.passThroughHooks.has(u) ? l[p] = g => {
                  if (this.defaults.async && DJ.passThroughHooksRespectAsync.has(u)) return (async () => {
                    let k = await m.call(l, g);
                    return b.call(l, k);
                  })();
                  let _ = m.call(l, g);
                  return b.call(l, _);
                } : l[p] = (...g) => {
                  if (this.defaults.async) return (async () => {
                    let k = await m.apply(l, g);
                    return k === !1 && (k = await b.apply(l, g)), k;
                  })();
                  let _ = m.apply(l, g);
                  return _ === !1 && (_ = b.apply(l, g)), _;
                };
              }
              s.hooks = l;
            }
            if (a.walkTokens) {
              let l = this.defaults.walkTokens,
                u = a.walkTokens;
              s.walkTokens = function (p) {
                let m = [];
                return m.push(u.call(this, p)), l && (m = m.concat(l.call(this, p))), m;
              };
            }
            this.defaults = {
              ...this.defaults,
              ...s
            };
          }), this;
        }
        setOptions(r) {
          return this.defaults = {
            ...this.defaults,
            ...r
          }, this;
        }
        lexer(r, e) {
          return iv.lex(r, e ?? this.defaults);
        }
        parser(r, e) {
          return V4.parse(r, e ?? this.defaults);
        }
        parseMarkdown(r) {
          return (e, a) => {
            let s = {
                ...a
              },
              l = {
                ...this.defaults,
                ...s
              },
              u = this.onError(!!l.silent, !!l.async);
            if (this.defaults.async === !0 && s.async === !1) return u(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
            if (typeof e > "u" || e === null) return u(new Error("marked(): input parameter is undefined or null"));
            if (typeof e != "string") return u(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(e) + ", string expected"));
            if (l.hooks && (l.hooks.options = l, l.hooks.block = r), l.async) return (async () => {
              let p = l.hooks ? await l.hooks.preprocess(e) : e,
                m = await (l.hooks ? await l.hooks.provideLexer() : r ? iv.lex : iv.lexInline)(p, l),
                b = l.hooks ? await l.hooks.processAllTokens(m) : m;
              l.walkTokens && (await Promise.all(this.walkTokens(b, l.walkTokens)));
              let g = await (l.hooks ? await l.hooks.provideParser() : r ? V4.parse : V4.parseInline)(b, l);
              return l.hooks ? await l.hooks.postprocess(g) : g;
            })().catch(u);
            try {
              l.hooks && (e = l.hooks.preprocess(e));
              let p = (l.hooks ? l.hooks.provideLexer() : r ? iv.lex : iv.lexInline)(e, l);
              l.hooks && (p = l.hooks.processAllTokens(p)), l.walkTokens && this.walkTokens(p, l.walkTokens);
              let m = (l.hooks ? l.hooks.provideParser() : r ? V4.parse : V4.parseInline)(p, l);
              return l.hooks && (m = l.hooks.postprocess(m)), m;
            } catch (p) {
              return u(p);
            }
          };
        }
        onError(r, e) {
          return a => {
            if (a.message += `
Please report this to https://github.com/markedjs/marked.`, r) {
              let s = "<p>An error occurred:</p><pre>" + VS(a.message + "", !0) + "</pre>";
              return e ? Promise.resolve(s) : s;
            }
            if (e) return Promise.reject(a);
            throw a;
          };
        }
      }, i(Pjt, "B"), Pjt), kP = new D1r(), i(qd, "d"), qd.options = qd.setOptions = function (r) {
        return kP.setOptions(r), qd.defaults = kP.defaults, fjt(qd.defaults), qd;
      }, qd.getDefaults = URe, qd.defaults = vP, qd.use = function (...r) {
        return kP.use(...r), qd.defaults = kP.defaults, fjt(qd.defaults), qd;
      }, qd.walkTokens = function (r, e) {
        return kP.walkTokens(r, e);
      }, qd.parseInline = kP.parseInline, qd.Parser = V4, qd.parser = V4.parse, qd.Renderer = phe, qd.TextRenderer = JRe, qd.Lexer = iv, qd.lexer = iv.lex, qd.Tokenizer = uhe, qd.Hooks = DJ, qd.parse = qd, FCi = qd.options, OCi = qd.setOptions, zCi = qd.use, BCi = qd.walkTokens, qCi = qd.parseInline, UCi = V4.parse, GCi = iv.lex