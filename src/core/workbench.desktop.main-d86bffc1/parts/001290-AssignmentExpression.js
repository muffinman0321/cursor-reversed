YPe = class xUa {
        constructor(t) {
          aL(this, "tokens"), aL(this, "options"), aL(this, "state"), aL(this, "tokenizer"), aL(this, "inlineQueue"), this.tokens = [], this.tokens.links = Object.create(null), this.options = t || aet, this.options.tokenizer = this.options.tokenizer || new KMn(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
            inLink: !1,
            inRawBlock: !1,
            top: !0
          };
          const n = {
            other: ZX,
            block: zMn.normal,
            inline: rHt.normal
          };
          this.options.pedantic ? (n.block = zMn.pedantic, n.inline = rHt.pedantic) : this.options.gfm && (n.block = zMn.gfm, this.options.breaks ? n.inline = rHt.breaks : n.inline = rHt.gfm), this.tokenizer.rules = n;
        }
        static get rules() {
          return {
            block: zMn,
            inline: rHt
          };
        }
        static lex(t, n) {
          return new xUa(n).lex(t);
        }
        static lexInline(t, n) {
          return new xUa(n).inlineTokens(t);
        }
        lex(t) {
          t = t.replace(ZX.carriageReturn, `
`), this.blockTokens(t, this.tokens);
          for (let n = 0; n < this.inlineQueue.length; n++) {
            const i = this.inlineQueue[n];
            this.inlineTokens(i.src, i.tokens);
          }
          return this.inlineQueue = [], this.tokens;
        }
        blockTokens(t, n = [], i = !1) {
          for (this.options.pedantic && (t = t.replace(ZX.tabCharGlobal, "    ").replace(ZX.spaceLine, "")); t;) {
            let r;
            if (this.options.extensions?.block?.some(o => (r = o.call({
              lexer: this
            }, t, n)) ? (t = t.substring(r.raw.length), n.push(r), !0) : !1)) continue;
            if (r = this.tokenizer.space(t)) {
              t = t.substring(r.raw.length);
              const o = n.at(-1);
              r.raw.length === 1 && o !== void 0 ? o.raw += `
` : n.push(r);
              continue;
            }
            if (r = this.tokenizer.code(t)) {
              t = t.substring(r.raw.length);
              const o = n.at(-1);
              o?.type === "paragraph" || o?.type === "text" ? (o.raw += `
` + r.raw, o.text += `
` + r.text, this.inlineQueue.at(-1).src = o.text) : n.push(r);
              continue;
            }
            if (r = this.tokenizer.fences(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.heading(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.hr(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.blockquote(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.list(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.html(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.def(t)) {
              t = t.substring(r.raw.length);
              const o = n.at(-1);
              o?.type === "paragraph" || o?.type === "text" ? (o.raw += `
` + r.raw, o.text += `
` + r.raw, this.inlineQueue.at(-1).src = o.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
                href: r.href,
                title: r.title
              });
              continue;
            }
            if (r = this.tokenizer.table(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.lheading(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            let s = t;
            if (this.options.extensions?.startBlock) {
              let o = 1 / 0;
              const a = t.slice(1);
              let c;
              this.options.extensions.startBlock.forEach(l => {
                c = l.call({
                  lexer: this
                }, a), typeof c == "number" && c >= 0 && (o = Math.min(o, c));
              }), o < 1 / 0 && o >= 0 && (s = t.substring(0, o + 1));
            }
            if (this.state.top && (r = this.tokenizer.paragraph(s))) {
              const o = n.at(-1);
              i && o?.type === "paragraph" ? (o.raw += `
` + r.raw, o.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(r), i = s.length !== t.length, t = t.substring(r.raw.length);
              continue;
            }
            if (r = this.tokenizer.text(t)) {
              t = t.substring(r.raw.length);
              const o = n.at(-1);
              o?.type === "text" ? (o.raw += `
` + r.raw, o.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(r);
              continue;
            }
            if (t) {
              const o = "Infinite loop on byte: " + t.charCodeAt(0);
              if (this.options.silent) {
                console.error(o);
                break;
              } else throw new Error(o);
            }
          }
          return this.state.top = !0, n;
        }
        inline(t, n = []) {
          return this.inlineQueue.push({
            src: t,
            tokens: n
          }), n;
        }
        inlineTokens(t, n = []) {
          let i = t,
            r = null;
          if (this.tokens.links) {
            const a = Object.keys(this.tokens.links);
            if (a.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(i)) != null;) a.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (i = i.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
          }
          for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(i)) != null;) i = i.slice(0, r.index) + "++" + i.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
          for (; (r = this.tokenizer.rules.inline.blockSkip.exec(i)) != null;) i = i.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
          let s = !1,
            o = "";
          for (; t;) {
            s || (o = ""), s = !1;
            let a;
            if (this.options.extensions?.inline?.some(l => (a = l.call({
              lexer: this
            }, t, n)) ? (t = t.substring(a.raw.length), n.push(a), !0) : !1)) continue;
            if (a = this.tokenizer.escape(t)) {
              t = t.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.tag(t)) {
              t = t.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.link(t)) {
              t = t.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.reflink(t, this.tokens.links)) {
              t = t.substring(a.raw.length);
              const l = n.at(-1);
              a.type === "text" && l?.type === "text" ? (l.raw += a.raw, l.text += a.text) : n.push(a);
              continue;
            }
            if (a = this.tokenizer.emStrong(t, i, o)) {
              t = t.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.codespan(t)) {
              t = t.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.br(t)) {
              t = t.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.del(t)) {
              t = t.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.autolink(t)) {
              t = t.substring(a.raw.length), n.push(a);
              continue;
            }
            if (!this.state.inLink && (a = this.tokenizer.url(t))) {
              t = t.substring(a.raw.length), n.push(a);
              continue;
            }
            let c = t;
            if (this.options.extensions?.startInline) {
              let l = 1 / 0;
              const u = t.slice(1);
              let h;
              this.options.extensions.startInline.forEach(p => {
                h = p.call({
                  lexer: this
                }, u), typeof h == "number" && h >= 0 && (l = Math.min(l, h));
              }), l < 1 / 0 && l >= 0 && (c = t.substring(0, l + 1));
            }
            if (a = this.tokenizer.inlineText(c)) {
              t = t.substring(a.raw.length), a.raw.slice(-1) !== "_" && (o = a.raw.slice(-1)), s = !0;
              const l = n.at(-1);
              l?.type === "text" ? (l.raw += a.raw, l.text += a.text) : n.push(a);
              continue;
            }
            if (t) {
              const l = "Infinite loop on byte: " + t.charCodeAt(0);
              if (this.options.silent) {
                console.error(l);
                break;
              } else throw new Error(l);
            }
          }
          return n;
        }
      }, YMn = class {
        constructor(e) {
          aL(this, "options"), aL(this, "parser"), this.options = e || aet;
        }
        space(e) {
          return "";
        }
        code({
          text: e,
          lang: t,
          escaped: n
        }) {
          const i = (t || "").match(ZX.notSpaceStart)?.[0],
            r = e.replace(ZX.endingNewline, "") + `
`;
          return i ? '<pre><code class="language-' + KPe(i) + '">' + (n ? r : KPe(r, !0)) + `</code></pre>
` : "<pre><code>" + (n ? r : KPe(r, !0)) + `</code></pre>
`;
        }
        blockquote({
          tokens: e
        }) {
          return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
        }
        html({
          text: e
        }) {
          return e;
        }
        heading({
          tokens: e,
          depth: t
        }) {
          return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
        }
        hr(e) {
          return `<hr>
`;
        }
        list(e) {
          const t = e.ordered,
            n = e.start;
          let i = "";
          for (let o = 0; o < e.items.length; o++) {
            const a = e.items[o];
            i += this.listitem(a);
          }
          const r = t ? "ol" : "ul",
            s = t && n !== 1 ? ' start="' + n + '"' : "";
          return "<" + r + s + `>
` + i + "</" + r + `>
`;
        }
        listitem(e) {
          let t = "";
          if (e.task) {
            const n = this.checkbox({
              checked: !!e.checked
            });
            e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + KPe(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
              type: "text",
              raw: n + " ",
              text: n + " ",
              escaped: !0
            }) : t += n + " ";
          }
          return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
`;
        }
        checkbox({
          checked: e
        }) {
          return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
        }
        paragraph({
          tokens: e
        }) {
          return `<p>${this.parser.parseInline(e)}</p>
`;
        }
        table(e) {
          let t = "",
            n = "";
          for (let r = 0; r < e.header.length; r++) n += this.tablecell(e.header[r]);
          t += this.tablerow({
            text: n
          });
          let i = "";
          for (let r = 0; r < e.rows.length; r++) {
            const s = e.rows[r];
            n = "";
            for (let o = 0; o < s.length; o++) n += this.tablecell(s[o]);
            i += this.tablerow({
              text: n
            });
          }
          return i && (i = `<tbody>${i}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + i + `</table>
`;
        }
        tablerow({
          text: e
        }) {
          return `<tr>
${e}</tr>
`;
        }
        tablecell(e) {
          const t = this.parser.parseInline(e.tokens),
            n = e.header ? "th" : "td";
          return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
        }
        strong({
          tokens: e
        }) {
          return `<strong>${this.parser.parseInline(e)}</strong>`;
        }
        em({
          tokens: e
        }) {
          return `<em>${this.parser.parseInline(e)}</em>`;
        }
        codespan({
          text: e
        }) {
          return `<code>${KPe(e, !0)}</code>`;
        }
        br(e) {
          return "<br>";
        }
        del({
          tokens: e
        }) {
          return `<del>${this.parser.parseInline(e)}</del>`;
        }
        link({
          href: e,
          title: t,
          tokens: n
        }) {
          const i = this.parser.parseInline(n),
            r = Fxu(e);
          if (r === null) return i;
          e = r;
          let s = '<a href="' + e + '"';
          return t && (s += ' title="' + KPe(t) + '"'), s += ">" + i + "</a>", s;
        }
        image({
          href: e,
          title: t,
          text: n,
          tokens: i
        }) {
          i && (n = this.parser.parseInline(i, this.parser.textRenderer));
          const r = Fxu(e);
          if (r === null) return KPe(n);
          e = r;
          let s = `<img src="${e}" alt="${n}"`;
          return t && (s += ` title="${KPe(t)}"`), s += ">", s;
        }
        text(e) {
          return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : KPe(e.text);
        }
      }, CUi = class {
        strong({
          text: e
        }) {
          return e;
        }
        em({
          text: e
        }) {
          return e;
        }
        codespan({
          text: e
        }) {
          return e;
        }
        del({
          text: e
        }) {
          return e;
        }
        html({
          text: e
        }) {
          return e;
        }
        text({
          text: e
        }) {
          return e;
        }
        link({
          text: e
        }) {
          return "" + e;
        }
        image({
          text: e
        }) {
          return "" + e;
        }
        br() {
          return "";
        }
      }, XPe = class AUa {
        constructor(t) {
          aL(this, "options"), aL(this, "renderer"), aL(this, "textRenderer"), this.options = t || aet, this.options.renderer = this.options.renderer || new YMn(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new CUi();
        }
        static parse(t, n) {
          return new AUa(n).parse(t);
        }
        static parseInline(t, n) {
          return new AUa(n).parseInline(t);
        }
        parse(t, n = !0) {
          let i = "";
          for (let r = 0; r < t.length; r++) {
            const s = t[r];
            if (this.options.extensions?.renderers?.[s.type]) {
              const a = s,
                c = this.options.extensions.renderers[a.type].call({
                  parser: this
                }, a);
              if (c !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(a.type)) {
                i += c || "";
                continue;
              }
            }
            const o = s;
            switch (o.type) {
              case "space":
                {
                  i += this.renderer.space(o);
                  continue;
                }
              case "hr":
                {
                  i += this.renderer.hr(o);
                  continue;
                }
              case "heading":
                {
                  i += this.renderer.heading(o);
                  continue;
                }
              case "code":
                {
                  i += this.renderer.code(o);
                  continue;
                }
              case "table":
                {
                  i += this.renderer.table(o);
                  continue;
                }
              case "blockquote":
                {
                  i += this.renderer.blockquote(o);
                  continue;
                }
              case "list":
                {
                  i += this.renderer.list(o);
                  continue;
                }
              case "html":
                {
                  i += this.renderer.html(o);
                  continue;
                }
              case "paragraph":
                {
                  i += this.renderer.paragraph(o);
                  continue;
                }
              case "text":
                {
                  let a = o,
                    c = this.renderer.text(a);
                  for (; r + 1 < t.length && t[r + 1].type === "text";) a = t[++r], c += `
` + this.renderer.text(a);
                  n ? i += this.renderer.paragraph({
                    type: "paragraph",
                    raw: c,
                    text: c,
                    tokens: [{
                      type: "text",
                      raw: c,
                      text: c,
                      escaped: !0
                    }]
                  }) : i += c;
                  continue;
                }
              default:
                {
                  const a = 'Token with "' + o.type + '" type was not found.';
                  if (this.options.silent) return console.error(a), "";
                  throw new Error(a);
                }
            }
          }
          return i;
        }
        parseInline(t, n = this.renderer) {
          let i = "";
          for (let r = 0; r < t.length; r++) {
            const s = t[r];
            if (this.options.extensions?.renderers?.[s.type]) {
              const a = this.options.extensions.renderers[s.type].call({
                parser: this
              }, s);
              if (a !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(s.type)) {
                i += a || "";
                continue;
              }
            }
            const o = s;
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
                  const a = 'Token with "' + o.type + '" type was not found.';
                  if (this.options.silent) return console.error(a), "";
                  throw new Error(a);
                }
            }
          }
          return i;
        }
      }, XMn = (i$s = class {
        constructor(e) {
          aL(this, "options"), aL(this, "block"), this.options = e || aet;
        }
        preprocess(e) {
          return e;
        }
        postprocess(e) {
          return e;
        }
        processAllTokens(e) {
          return e;
        }
        provideLexer() {
          return this.block ? YPe.lex : YPe.lexInline;
        }
        provideParser() {
          return this.block ? XPe.parse : XPe.parseInline;
        }
      }, aL(i$s, "passThroughHooks", new Set(["preprocess", "postprocess", "processAllTokens"])), i$s), f$s = class {
        constructor(...e) {
          aL(this, "defaults", n$s()), aL(this, "options", this.setOptions), aL(this, "parse", this.parseMarkdown(!0)), aL(this, "parseInline", this.parseMarkdown(!1)), aL(this, "Parser", XPe), aL(this, "Renderer", YMn), aL(this, "TextRenderer", CUi), aL(this, "Lexer", YPe), aL(this, "Tokenizer", KMn), aL(this, "Hooks", XMn), this.use(...e);
        }
        walkTokens(e, t) {
          let n = [];
          for (const i of e) switch (n = n.concat(t.call(this, i)), i.type) {
            case "table":
              {
                const r = i;
                for (const s of r.header) n = n.concat(this.walkTokens(s.tokens, t));
                for (const s of r.rows) for (const o of s) n = n.concat(this.walkTokens(o.tokens, t));
                break;
              }
            case "list":
              {
                const r = i;
                n = n.concat(this.walkTokens(r.items, t));
                break;
              }
            default:
              {
                const r = i;
                this.defaults.extensions?.childTokens?.[r.type] ? this.defaults.extensions.childTokens[r.type].forEach(s => {
                  const o = r[s].flat(1 / 0);
                  n = n.concat(this.walkTokens(o, t));
                }) : r.tokens && (n = n.concat(this.walkTokens(r.tokens, t)));
              }
          }
          return n;
        }
        use(...e) {
          const t = this.defaults.extensions || {
            renderers: {},
            childTokens: {}
          };
          return e.forEach(n => {
            const i = {
              ...n
            };
            if (i.async = this.defaults.async || i.async || !1, n.extensions && (n.extensions.forEach(r => {
              if (!r.name) throw new Error("extension name required");
              if ("renderer" in r) {
                const s = t.renderers[r.name];
                s ? t.renderers[r.name] = function (...o) {
                  let a = r.renderer.apply(this, o);
                  return a === !1 && (a = s.apply(this, o)), a;
                } : t.renderers[r.name] = r.renderer;
              }
              if ("tokenizer" in r) {
                if (!r.level || r.level !== "block" && r.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
                const s = t[r.level];
                s ? s.unshift(r.tokenizer) : t[r.level] = [r.tokenizer], r.start && (r.level === "block" ? t.startBlock ? t.startBlock.push(r.start) : t.startBlock = [r.start] : r.level === "inline" && (t.startInline ? t.startInline.push(r.start) : t.startInline = [r.start]));
              }
              "childTokens" in r && r.childTokens && (t.childTokens[r.name] = r.childTokens);
            }), i.extensions = t), n.renderer) {
              const r = this.defaults.renderer || new YMn(this.defaults);
              for (const s in n.renderer) {
                if (!(s in r)) throw new Error(`renderer '${s}' does not exist`);
                if (["options", "parser"].includes(s)) continue;
                const o = s,
                  a = n.renderer[o],
                  c = r[o];
                r[o] = (...l) => {
                  let u = a.apply(r, l);
                  return u === !1 && (u = c.apply(r, l)), u || "";
                };
              }
              i.renderer = r;
            }
            if (n.tokenizer) {
              const r = this.defaults.tokenizer || new KMn(this.defaults);
              for (const s in n.tokenizer) {
                if (!(s in r)) throw new Error(`tokenizer '${s}' does not exist`);
                if (["options", "rules", "lexer"].includes(s)) continue;
                const o = s,
                  a = n.tokenizer[o],
                  c = r[o];
                r[o] = (...l) => {
                  let u = a.apply(r, l);
                  return u === !1 && (u = c.apply(r, l)), u;
                };
              }
              i.tokenizer = r;
            }
            if (n.hooks) {
              const r = this.defaults.hooks || new XMn();
              for (const s in n.hooks) {
                if (!(s in r)) throw new Error(`hook '${s}' does not exist`);
                if (["options", "block"].includes(s)) continue;
                const o = s,
                  a = n.hooks[o],
                  c = r[o];
                XMn.passThroughHooks.has(s) ? r[o] = l => {
                  if (this.defaults.async) return Promise.resolve(a.call(r, l)).then(h => c.call(r, h));
                  const u = a.call(r, l);
                  return c.call(r, u);
                } : r[o] = (...l) => {
                  let u = a.apply(r, l);
                  return u === !1 && (u = c.apply(r, l)), u;
                };
              }
              i.hooks = r;
            }
            if (n.walkTokens) {
              const r = this.defaults.walkTokens,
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
        setOptions(e) {
          return this.defaults = {
            ...this.defaults,
            ...e
          }, this;
        }
        lexer(e, t) {
          return YPe.lex(e, t ?? this.defaults);
        }
        parser(e, t) {
          return XPe.parse(e, t ?? this.defaults);
        }
        parseMarkdown(e) {
          return (n, i) => {
            const r = {
                ...i
              },
              s = {
                ...this.defaults,
                ...r
              },
              o = this.onError(!!s.silent, !!s.async);
            if (this.defaults.async === !0 && r.async === !1) return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
            if (typeof n > "u" || n === null) return o(new Error("marked(): input parameter is undefined or null"));
            if (typeof n != "string") return o(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
            s.hooks && (s.hooks.options = s, s.hooks.block = e);
            const a = s.hooks ? s.hooks.provideLexer() : e ? YPe.lex : YPe.lexInline,
              c = s.hooks ? s.hooks.provideParser() : e ? XPe.parse : XPe.parseInline;
            if (s.async) return Promise.resolve(s.hooks ? s.hooks.preprocess(n) : n).then(l => a(l, s)).then(l => s.hooks ? s.hooks.processAllTokens(l) : l).then(l => s.walkTokens ? Promise.all(this.walkTokens(l, s.walkTokens)).then(() => l) : l).then(l => c(l, s)).then(l => s.hooks ? s.hooks.postprocess(l) : l).catch(o);
            try {
              s.hooks && (n = s.hooks.preprocess(n));
              let l = a(n, s);
              s.hooks && (l = s.hooks.processAllTokens(l)), s.walkTokens && this.walkTokens(l, s.walkTokens);
              let u = c(l, s);
              return s.hooks && (u = s.hooks.postprocess(u)), u;
            } catch (l) {
              return o(l);
            }
          };
        }
        onError(e, t) {
          return n => {
            if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
              const i = "<p>An error occurred:</p><pre>" + KPe(n.message + "", !0) + "</pre>";
              return t ? Promise.resolve(i) : i;
            }
            if (t) return Promise.reject(n);
            throw n;
          };
        }
      }, cet = new f$s(), HD.options = HD.setOptions = function (e) {
        return cet.setOptions(e), HD.defaults = cet.defaults, Oxu(HD.defaults), HD;
      }, HD.getDefaults = n$s, HD.defaults = aet, HD.use = function (...e) {
        return cet.use(...e), HD.defaults = cet.defaults, Oxu(HD.defaults), HD;
      }, HD.walkTokens = function (e, t) {
        return cet.walkTokens(e, t);
      }, HD.parseInline = cet.parseInline, HD.Parser = XPe, HD.parser = XPe.parse, HD.Renderer = YMn, HD.TextRenderer = CUi, HD.Lexer = YPe, HD.lexer = YPe.lex, HD.Tokenizer = KMn, HD.Hooks = XMn, HD.parse = HD, dBv = HD.options, hBv = HD.setOptions, pBv = HD.use, mBv = HD.walkTokens, gBv = HD.parseInline, fBv = XPe.parse, vBv = YPe.lex