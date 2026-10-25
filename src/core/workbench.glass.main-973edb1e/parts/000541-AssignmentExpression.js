m_e = class mvu {
        constructor(e) {
          vO(this, "tokens"), vO(this, "options"), vO(this, "state"), vO(this, "inlineQueue"), vO(this, "tokenizer"), this.tokens = [], this.tokens.links = Object.create(null), this.options = e || _kt, this.options.tokenizer = this.options.tokenizer || new Rmi(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
            inLink: !1,
            inRawBlock: !1,
            top: !0
          };
          let n = {
            other: Yoe,
            block: Ami.normal,
            inline: wSn.normal
          };
          this.options.pedantic ? (n.block = Ami.pedantic, n.inline = wSn.pedantic) : this.options.gfm && (n.block = Ami.gfm, this.options.breaks ? n.inline = wSn.breaks : n.inline = wSn.gfm), this.tokenizer.rules = n;
        }
        static get rules() {
          return {
            block: Ami,
            inline: wSn
          };
        }
        static lex(e, n) {
          return new mvu(n).lex(e);
        }
        static lexInline(e, n) {
          return new mvu(n).inlineTokens(e);
        }
        lex(e) {
          e = e.replace(Yoe.carriageReturn, `
`), this.blockTokens(e, this.tokens);
          for (let n = 0; n < this.inlineQueue.length; n++) {
            let i = this.inlineQueue[n];
            this.inlineTokens(i.src, i.tokens);
          }
          return this.inlineQueue = [], this.tokens;
        }
        blockTokens(e, n = [], i = !1) {
          for (this.options.pedantic && (e = e.replace(Yoe.tabCharGlobal, "    ").replace(Yoe.spaceLine, "")); e;) {
            let r;
            if (this.options.extensions?.block?.some(o => (r = o.call({
              lexer: this
            }, e, n)) ? (e = e.substring(r.raw.length), n.push(r), !0) : !1)) continue;
            if (r = this.tokenizer.space(e)) {
              e = e.substring(r.raw.length);
              let o = n.at(-1);
              r.raw.length === 1 && o !== void 0 ? o.raw += `
` : n.push(r);
              continue;
            }
            if (r = this.tokenizer.code(e)) {
              e = e.substring(r.raw.length);
              let o = n.at(-1);
              o?.type === "paragraph" || o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
` + r.text, this.inlineQueue.at(-1).src = o.text) : n.push(r);
              continue;
            }
            if (r = this.tokenizer.fences(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.heading(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.hr(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.blockquote(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.list(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.html(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.def(e)) {
              e = e.substring(r.raw.length);
              let o = n.at(-1);
              o?.type === "paragraph" || o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
` + r.raw, this.inlineQueue.at(-1).src = o.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
                href: r.href,
                title: r.title
              }, n.push(r));
              continue;
            }
            if (r = this.tokenizer.table(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.lheading(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            let s = e;
            if (this.options.extensions?.startBlock) {
              let o = 1 / 0,
                a = e.slice(1),
                l;
              this.options.extensions.startBlock.forEach(c => {
                l = c.call({
                  lexer: this
                }, a), typeof l == "number" && l >= 0 && (o = Math.min(o, l));
              }), o < 1 / 0 && o >= 0 && (s = e.substring(0, o + 1));
            }
            if (this.state.top && (r = this.tokenizer.paragraph(s))) {
              let o = n.at(-1);
              i && o?.type === "paragraph" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(r), i = s.length !== e.length, e = e.substring(r.raw.length);
              continue;
            }
            if (r = this.tokenizer.text(e)) {
              e = e.substring(r.raw.length);
              let o = n.at(-1);
              o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(r);
              continue;
            }
            if (e) {
              let o = "Infinite loop on byte: " + e.charCodeAt(0);
              if (this.options.silent) {
                console.error(o);
                break;
              } else throw new Error(o);
            }
          }
          return this.state.top = !0, n;
        }
        inline(e, n = []) {
          return this.inlineQueue.push({
            src: e,
            tokens: n
          }), n;
        }
        inlineTokens(e, n = []) {
          let i = e,
            r = null;
          if (this.tokens.links) {
            let l = Object.keys(this.tokens.links);
            if (l.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(i)) != null;) l.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (i = i.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
          }
          for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(i)) != null;) i = i.slice(0, r.index) + "++" + i.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
          let s;
          for (; (r = this.tokenizer.rules.inline.blockSkip.exec(i)) != null;) s = r[2] ? r[2].length : 0, i = i.slice(0, r.index + s) + "[" + "a".repeat(r[0].length - s - 2) + "]" + i.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
          i = this.options.hooks?.emStrongMask?.call({
            lexer: this
          }, i) ?? i;
          let o = !1,
            a = "";
          for (; e;) {
            o || (a = ""), o = !1;
            let l;
            if (this.options.extensions?.inline?.some(u => (l = u.call({
              lexer: this
            }, e, n)) ? (e = e.substring(l.raw.length), n.push(l), !0) : !1)) continue;
            if (l = this.tokenizer.escape(e)) {
              e = e.substring(l.raw.length), n.push(l);
              continue;
            }
            if (l = this.tokenizer.tag(e)) {
              e = e.substring(l.raw.length), n.push(l);
              continue;
            }
            if (l = this.tokenizer.link(e)) {
              e = e.substring(l.raw.length), n.push(l);
              continue;
            }
            if (l = this.tokenizer.reflink(e, this.tokens.links)) {
              e = e.substring(l.raw.length);
              let u = n.at(-1);
              l.type === "text" && u?.type === "text" ? (u.raw += l.raw, u.text += l.text) : n.push(l);
              continue;
            }
            if (l = this.tokenizer.emStrong(e, i, a)) {
              e = e.substring(l.raw.length), n.push(l);
              continue;
            }
            if (l = this.tokenizer.codespan(e)) {
              e = e.substring(l.raw.length), n.push(l);
              continue;
            }
            if (l = this.tokenizer.br(e)) {
              e = e.substring(l.raw.length), n.push(l);
              continue;
            }
            if (l = this.tokenizer.del(e)) {
              e = e.substring(l.raw.length), n.push(l);
              continue;
            }
            if (l = this.tokenizer.autolink(e)) {
              e = e.substring(l.raw.length), n.push(l);
              continue;
            }
            if (!this.state.inLink && (l = this.tokenizer.url(e))) {
              e = e.substring(l.raw.length), n.push(l);
              continue;
            }
            let c = e;
            if (this.options.extensions?.startInline) {
              let u = 1 / 0,
                d = e.slice(1),
                h;
              this.options.extensions.startInline.forEach(p => {
                h = p.call({
                  lexer: this
                }, d), typeof h == "number" && h >= 0 && (u = Math.min(u, h));
              }), u < 1 / 0 && u >= 0 && (c = e.substring(0, u + 1));
            }
            if (l = this.tokenizer.inlineText(c)) {
              e = e.substring(l.raw.length), l.raw.slice(-1) !== "_" && (a = l.raw.slice(-1)), o = !0;
              let u = n.at(-1);
              u?.type === "text" ? (u.raw += l.raw, u.text += l.text) : n.push(l);
              continue;
            }
            if (e) {
              let u = "Infinite loop on byte: " + e.charCodeAt(0);
              if (this.options.silent) {
                console.error(u);
                break;
              } else throw new Error(u);
            }
          }
          return n;
        }
      }, Pmi = class {
        constructor(t) {
          vO(this, "options"), vO(this, "parser"), this.options = t || _kt;
        }
        space(t) {
          return "";
        }
        code({
          text: t,
          lang: e,
          escaped: n
        }) {
          let i = (e || "").match(Yoe.notSpaceStart)?.[0],
            r = t.replace(Yoe.endingNewline, "") + `
`;
          return i ? '<pre><code class="language-' + irt(i) + '">' + (n ? r : irt(r, !0)) + `</code></pre>
` : "<pre><code>" + (n ? r : irt(r, !0)) + `</code></pre>
`;
        }
        blockquote({
          tokens: t
        }) {
          return `<blockquote>
${this.parser.parse(t)}</blockquote>
`;
        }
        html({
          text: t
        }) {
          return t;
        }
        def(t) {
          return "";
        }
        heading({
          tokens: t,
          depth: e
        }) {
          return `<h${e}>${this.parser.parseInline(t)}</h${e}>
`;
        }
        hr(t) {
          return `<hr>
`;
        }
        list(t) {
          let e = t.ordered,
            n = t.start,
            i = "";
          for (let o = 0; o < t.items.length; o++) {
            let a = t.items[o];
            i += this.listitem(a);
          }
          let r = e ? "ol" : "ul",
            s = e && n !== 1 ? ' start="' + n + '"' : "";
          return "<" + r + s + `>
` + i + "</" + r + `>
`;
        }
        listitem(t) {
          return `<li>${this.parser.parse(t.tokens)}</li>
`;
        }
        checkbox({
          checked: t
        }) {
          return "<input " + (t ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
        }
        paragraph({
          tokens: t
        }) {
          return `<p>${this.parser.parseInline(t)}</p>
`;
        }
        table(t) {
          let e = "",
            n = "";
          for (let r = 0; r < t.header.length; r++) n += this.tablecell(t.header[r]);
          e += this.tablerow({
            text: n
          });
          let i = "";
          for (let r = 0; r < t.rows.length; r++) {
            let s = t.rows[r];
            n = "";
            for (let o = 0; o < s.length; o++) n += this.tablecell(s[o]);
            i += this.tablerow({
              text: n
            });
          }
          return i && (i = `<tbody>${i}</tbody>`), `<table>
<thead>
` + e + `</thead>
` + i + `</table>
`;
        }
        tablerow({
          text: t
        }) {
          return `<tr>
${t}</tr>
`;
        }
        tablecell(t) {
          let e = this.parser.parseInline(t.tokens),
            n = t.header ? "th" : "td";
          return (t.align ? `<${n} align="${t.align}">` : `<${n}>`) + e + `</${n}>
`;
        }
        strong({
          tokens: t
        }) {
          return `<strong>${this.parser.parseInline(t)}</strong>`;
        }
        em({
          tokens: t
        }) {
          return `<em>${this.parser.parseInline(t)}</em>`;
        }
        codespan({
          text: t
        }) {
          return `<code>${irt(t, !0)}</code>`;
        }
        br(t) {
          return "<br>";
        }
        del({
          tokens: t
        }) {
          return `<del>${this.parser.parseInline(t)}</del>`;
        }
        link({
          href: t,
          title: e,
          tokens: n
        }) {
          let i = this.parser.parseInline(n),
            r = ROh(t);
          if (r === null) return i;
          t = r;
          let s = '<a href="' + t + '"';
          return e && (s += ' title="' + irt(e) + '"'), s += ">" + i + "</a>", s;
        }
        image({
          href: t,
          title: e,
          text: n,
          tokens: i
        }) {
          i && (n = this.parser.parseInline(i, this.parser.textRenderer));
          let r = ROh(t);
          if (r === null) return irt(n);
          t = r;
          let s = `<img src="${t}" alt="${n}"`;
          return e && (s += ` title="${irt(e)}"`), s += ">", s;
        }
        text(t) {
          return "tokens" in t && t.tokens ? this.parser.parseInline(t.tokens) : "escaped" in t && t.escaped ? t.text : irt(t.text);
        }
      }, d5r = class {
        strong({
          text: t
        }) {
          return t;
        }
        em({
          text: t
        }) {
          return t;
        }
        codespan({
          text: t
        }) {
          return t;
        }
        del({
          text: t
        }) {
          return t;
        }
        html({
          text: t
        }) {
          return t;
        }
        text({
          text: t
        }) {
          return t;
        }
        link({
          text: t
        }) {
          return "" + t;
        }
        image({
          text: t
        }) {
          return "" + t;
        }
        br() {
          return "";
        }
        checkbox({
          raw: t
        }) {
          return t;
        }
      }, i2e = class fvu {
        constructor(e) {
          vO(this, "options"), vO(this, "renderer"), vO(this, "textRenderer"), this.options = e || _kt, this.options.renderer = this.options.renderer || new Pmi(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new d5r();
        }
        static parse(e, n) {
          return new fvu(n).parse(e);
        }
        static parseInline(e, n) {
          return new fvu(n).parseInline(e);
        }
        parse(e) {
          let n = "";
          for (let i = 0; i < e.length; i++) {
            let r = e[i];
            if (this.options.extensions?.renderers?.[r.type]) {
              let o = r,
                a = this.options.extensions.renderers[o.type].call({
                  parser: this
                }, o);
              if (a !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "def", "paragraph", "text"].includes(o.type)) {
                n += a || "";
                continue;
              }
            }
            let s = r;
            switch (s.type) {
              case "space":
                {
                  n += this.renderer.space(s);
                  break;
                }
              case "hr":
                {
                  n += this.renderer.hr(s);
                  break;
                }
              case "heading":
                {
                  n += this.renderer.heading(s);
                  break;
                }
              case "code":
                {
                  n += this.renderer.code(s);
                  break;
                }
              case "table":
                {
                  n += this.renderer.table(s);
                  break;
                }
              case "blockquote":
                {
                  n += this.renderer.blockquote(s);
                  break;
                }
              case "list":
                {
                  n += this.renderer.list(s);
                  break;
                }
              case "checkbox":
                {
                  n += this.renderer.checkbox(s);
                  break;
                }
              case "html":
                {
                  n += this.renderer.html(s);
                  break;
                }
              case "def":
                {
                  n += this.renderer.def(s);
                  break;
                }
              case "paragraph":
                {
                  n += this.renderer.paragraph(s);
                  break;
                }
              case "text":
                {
                  n += this.renderer.text(s);
                  break;
                }
              default:
                {
                  let o = 'Token with "' + s.type + '" type was not found.';
                  if (this.options.silent) return console.error(o), "";
                  throw new Error(o);
                }
            }
          }
          return n;
        }
        parseInline(e, n = this.renderer) {
          let i = "";
          for (let r = 0; r < e.length; r++) {
            let s = e[r];
            if (this.options.extensions?.renderers?.[s.type]) {
              let a = this.options.extensions.renderers[s.type].call({
                parser: this
              }, s);
              if (a !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(s.type)) {
                i += a || "";
                continue;
              }
            }
            let o = s;
            switch (o.type) {
              case "escape":
                {
                  i += n.text(o);
                  break;
                }
              case "html":
                {
                  i += n.html(o);
                  break;
                }
              case "link":
                {
                  i += n.link(o);
                  break;
                }
              case "image":
                {
                  i += n.image(o);
                  break;
                }
              case "checkbox":
                {
                  i += n.checkbox(o);
                  break;
                }
              case "strong":
                {
                  i += n.strong(o);
                  break;
                }
              case "em":
                {
                  i += n.em(o);
                  break;
                }
              case "codespan":
                {
                  i += n.codespan(o);
                  break;
                }
              case "br":
                {
                  i += n.br(o);
                  break;
                }
              case "del":
                {
                  i += n.del(o);
                  break;
                }
              case "text":
                {
                  i += n.text(o);
                  break;
                }
              default:
                {
                  let a = 'Token with "' + o.type + '" type was not found.';
                  if (this.options.silent) return console.error(a), "";
                  throw new Error(a);
                }
            }
          }
          return i;
        }
      }, CSn = (n5r = class {
        constructor(t) {
          vO(this, "options"), vO(this, "block"), this.options = t || _kt;
        }
        preprocess(t) {
          return t;
        }
        postprocess(t) {
          return t;
        }
        processAllTokens(t) {
          return t;
        }
        emStrongMask(t) {
          return t;
        }
        provideLexer() {
          return this.block ? m_e.lex : m_e.lexInline;
        }
        provideParser() {
          return this.block ? i2e.parse : i2e.parseInline;
        }
      }, vO(n5r, "passThroughHooks", new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"])), vO(n5r, "passThroughHooksRespectAsync", new Set(["preprocess", "postprocess", "processAllTokens"])), n5r), f6h = class {
        constructor(...t) {
          vO(this, "defaults", Wma()), vO(this, "options", this.setOptions), vO(this, "parse", this.parseMarkdown(!0)), vO(this, "parseInline", this.parseMarkdown(!1)), vO(this, "Parser", i2e), vO(this, "Renderer", Pmi), vO(this, "TextRenderer", d5r), vO(this, "Lexer", m_e), vO(this, "Tokenizer", Rmi), vO(this, "Hooks", CSn), this.use(...t);
        }
        walkTokens(t, e) {
          let n = [];
          for (let i of t) switch (n = n.concat(e.call(this, i)), i.type) {
            case "table":
              {
                let r = i;
                for (let s of r.header) n = n.concat(this.walkTokens(s.tokens, e));
                for (let s of r.rows) for (let o of s) n = n.concat(this.walkTokens(o.tokens, e));
                break;
              }
            case "list":
              {
                let r = i;
                n = n.concat(this.walkTokens(r.items, e));
                break;
              }
            default:
              {
                let r = i;
                this.defaults.extensions?.childTokens?.[r.type] ? this.defaults.extensions.childTokens[r.type].forEach(s => {
                  let o = r[s].flat(1 / 0);
                  n = n.concat(this.walkTokens(o, e));
                }) : r.tokens && (n = n.concat(this.walkTokens(r.tokens, e)));
              }
          }
          return n;
        }
        use(...t) {
          let e = this.defaults.extensions || {
            renderers: {},
            childTokens: {}
          };
          return t.forEach(n => {
            let i = {
              ...n
            };
            if (i.async = this.defaults.async || i.async || !1, n.extensions && (n.extensions.forEach(r => {
              if (!r.name) throw new Error("extension name required");
              if ("renderer" in r) {
                let s = e.renderers[r.name];
                s ? e.renderers[r.name] = function (...o) {
                  let a = r.renderer.apply(this, o);
                  return a === !1 && (a = s.apply(this, o)), a;
                } : e.renderers[r.name] = r.renderer;
              }
              if ("tokenizer" in r) {
                if (!r.level || r.level !== "block" && r.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
                let s = e[r.level];
                s ? s.unshift(r.tokenizer) : e[r.level] = [r.tokenizer], r.start && (r.level === "block" ? e.startBlock ? e.startBlock.push(r.start) : e.startBlock = [r.start] : r.level === "inline" && (e.startInline ? e.startInline.push(r.start) : e.startInline = [r.start]));
              }
              "childTokens" in r && r.childTokens && (e.childTokens[r.name] = r.childTokens);
            }), i.extensions = e), n.renderer) {
              let r = this.defaults.renderer || new Pmi(this.defaults);
              for (let s in n.renderer) {
                if (!(s in r)) throw new Error(`renderer '${s}' does not exist`);
                if (["options", "parser"].includes(s)) continue;
                let o = s,
                  a = n.renderer[o],
                  l = r[o];
                r[o] = (...c) => {
                  let u = a.apply(r, c);
                  return u === !1 && (u = l.apply(r, c)), u || "";
                };
              }
              i.renderer = r;
            }
            if (n.tokenizer) {
              let r = this.defaults.tokenizer || new Rmi(this.defaults);
              for (let s in n.tokenizer) {
                if (!(s in r)) throw new Error(`tokenizer '${s}' does not exist`);
                if (["options", "rules", "lexer"].includes(s)) continue;
                let o = s,
                  a = n.tokenizer[o],
                  l = r[o];
                r[o] = (...c) => {
                  let u = a.apply(r, c);
                  return u === !1 && (u = l.apply(r, c)), u;
                };
              }
              i.tokenizer = r;
            }
            if (n.hooks) {
              let r = this.defaults.hooks || new CSn();
              for (let s in n.hooks) {
                if (!(s in r)) throw new Error(`hook '${s}' does not exist`);
                if (["options", "block"].includes(s)) continue;
                let o = s,
                  a = n.hooks[o],
                  l = r[o];
                CSn.passThroughHooks.has(s) ? r[o] = c => {
                  if (this.defaults.async && CSn.passThroughHooksRespectAsync.has(s)) return (async () => {
                    let d = await a.call(r, c);
                    return l.call(r, d);
                  })();
                  let u = a.call(r, c);
                  return l.call(r, u);
                } : r[o] = (...c) => {
                  if (this.defaults.async) return (async () => {
                    let d = await a.apply(r, c);
                    return d === !1 && (d = await l.apply(r, c)), d;
                  })();
                  let u = a.apply(r, c);
                  return u === !1 && (u = l.apply(r, c)), u;
                };
              }
              i.hooks = r;
            }
            if (n.walkTokens) {
              let r = this.defaults.walkTokens,
                s = n.walkTokens;
              i.walkTokens = function (o) {
                let a = [];
                return a.push(s.call(this, o)), r && (a = a.concat(r.call(this, o))), a;
              };
            }
            this.defaults = {
              ...this.defaults,
              ...i
            };
          }), this;
        }
        setOptions(t) {
          return this.defaults = {
            ...this.defaults,
            ...t
          }, this;
        }
        lexer(t, e) {
          return m_e.lex(t, e ?? this.defaults);
        }
        parser(t, e) {
          return i2e.parse(t, e ?? this.defaults);
        }
        parseMarkdown(t) {
          return (e, n) => {
            let i = {
                ...n
              },
              r = {
                ...this.defaults,
                ...i
              },
              s = this.onError(!!r.silent, !!r.async);
            if (this.defaults.async === !0 && i.async === !1) return s(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
            if (typeof e > "u" || e === null) return s(new Error("marked(): input parameter is undefined or null"));
            if (typeof e != "string") return s(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(e) + ", string expected"));
            if (r.hooks && (r.hooks.options = r, r.hooks.block = t), r.async) return (async () => {
              let o = r.hooks ? await r.hooks.preprocess(e) : e,
                a = await (r.hooks ? await r.hooks.provideLexer() : t ? m_e.lex : m_e.lexInline)(o, r),
                l = r.hooks ? await r.hooks.processAllTokens(a) : a;
              r.walkTokens && (await Promise.all(this.walkTokens(l, r.walkTokens)));
              let c = await (r.hooks ? await r.hooks.provideParser() : t ? i2e.parse : i2e.parseInline)(l, r);
              return r.hooks ? await r.hooks.postprocess(c) : c;
            })().catch(s);
            try {
              r.hooks && (e = r.hooks.preprocess(e));
              let o = (r.hooks ? r.hooks.provideLexer() : t ? m_e.lex : m_e.lexInline)(e, r);
              r.hooks && (o = r.hooks.processAllTokens(o)), r.walkTokens && this.walkTokens(o, r.walkTokens);
              let a = (r.hooks ? r.hooks.provideParser() : t ? i2e.parse : i2e.parseInline)(o, r);
              return r.hooks && (a = r.hooks.postprocess(a)), a;
            } catch (o) {
              return s(o);
            }
          };
        }
        onError(t, e) {
          return n => {
            if (n.message += `
Please report this to https://github.com/markedjs/marked.`, t) {
              let i = "<p>An error occurred:</p><pre>" + irt(n.message + "", !0) + "</pre>";
              return e ? Promise.resolve(i) : i;
            }
            if (e) return Promise.reject(n);
            throw n;
          };
        }
      }, bkt = new f6h(), gO.options = gO.setOptions = function (t) {
        return bkt.setOptions(t), gO.defaults = bkt.defaults, AOh(gO.defaults), gO;
      }, gO.getDefaults = Wma, gO.defaults = _kt, gO.use = function (...t) {
        return bkt.use(...t), gO.defaults = bkt.defaults, AOh(gO.defaults), gO;
      }, gO.walkTokens = function (t, e) {
        return bkt.walkTokens(t, e);
      }, gO.parseInline = bkt.parseInline, gO.Parser = i2e, gO.parser = i2e.parse, gO.Renderer = Pmi, gO.TextRenderer = d5r, gO.Lexer = m_e, gO.lexer = m_e.lex, gO.Tokenizer = Rmi, gO.Hooks = CSn, gO.parse = gO, c41 = gO.options, u41 = gO.setOptions, d41 = gO.use, h41 = gO.walkTokens, p41 = gO.parseInline, m41 = i2e.parse, f41 = m_e.lex