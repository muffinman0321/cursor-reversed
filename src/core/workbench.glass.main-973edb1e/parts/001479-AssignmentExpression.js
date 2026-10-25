eqe = class vvu {
        constructor(e) {
          X6(this, "tokens"), X6(this, "options"), X6(this, "state"), X6(this, "tokenizer"), X6(this, "inlineQueue"), this.tokens = [], this.tokens.links = Object.create(null), this.options = e || tCt, this.options.tokenizer = this.options.tokenizer || new aki(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
            inLink: !1,
            inRawBlock: !1,
            top: !0
          };
          const n = {
            other: Mae,
            block: oki.normal,
            inline: zTn.normal
          };
          this.options.pedantic ? (n.block = oki.pedantic, n.inline = zTn.pedantic) : this.options.gfm && (n.block = oki.gfm, this.options.breaks ? n.inline = zTn.breaks : n.inline = zTn.gfm), this.tokenizer.rules = n;
        }
        static get rules() {
          return {
            block: oki,
            inline: zTn
          };
        }
        static lex(e, n) {
          return new vvu(n).lex(e);
        }
        static lexInline(e, n) {
          return new vvu(n).inlineTokens(e);
        }
        lex(e) {
          e = e.replace(Mae.carriageReturn, `
`), this.blockTokens(e, this.tokens);
          for (let n = 0; n < this.inlineQueue.length; n++) {
            const i = this.inlineQueue[n];
            this.inlineTokens(i.src, i.tokens);
          }
          return this.inlineQueue = [], this.tokens;
        }
        blockTokens(e, n = [], i = !1) {
          for (this.options.pedantic && (e = e.replace(Mae.tabCharGlobal, "    ").replace(Mae.spaceLine, "")); e;) {
            let r;
            if (this.options.extensions?.block?.some(o => (r = o.call({
              lexer: this
            }, e, n)) ? (e = e.substring(r.raw.length), n.push(r), !0) : !1)) continue;
            if (r = this.tokenizer.space(e)) {
              e = e.substring(r.raw.length);
              const o = n.at(-1);
              r.raw.length === 1 && o !== void 0 ? o.raw += `
` : n.push(r);
              continue;
            }
            if (r = this.tokenizer.code(e)) {
              e = e.substring(r.raw.length);
              const o = n.at(-1);
              o?.type === "paragraph" || o?.type === "text" ? (o.raw += `
` + r.raw, o.text += `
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
              const o = n.at(-1);
              o?.type === "paragraph" || o?.type === "text" ? (o.raw += `
` + r.raw, o.text += `
` + r.raw, this.inlineQueue.at(-1).src = o.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
                href: r.href,
                title: r.title
              });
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
              let o = 1 / 0;
              const a = e.slice(1);
              let l;
              this.options.extensions.startBlock.forEach(c => {
                l = c.call({
                  lexer: this
                }, a), typeof l == "number" && l >= 0 && (o = Math.min(o, l));
              }), o < 1 / 0 && o >= 0 && (s = e.substring(0, o + 1));
            }
            if (this.state.top && (r = this.tokenizer.paragraph(s))) {
              const o = n.at(-1);
              i && o?.type === "paragraph" ? (o.raw += `
` + r.raw, o.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(r), i = s.length !== e.length, e = e.substring(r.raw.length);
              continue;
            }
            if (r = this.tokenizer.text(e)) {
              e = e.substring(r.raw.length);
              const o = n.at(-1);
              o?.type === "text" ? (o.raw += `
` + r.raw, o.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(r);
              continue;
            }
            if (e) {
              const o = "Infinite loop on byte: " + e.charCodeAt(0);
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
            const a = Object.keys(this.tokens.links);
            if (a.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(i)) != null;) a.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (i = i.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
          }
          for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(i)) != null;) i = i.slice(0, r.index) + "++" + i.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
          for (; (r = this.tokenizer.rules.inline.blockSkip.exec(i)) != null;) i = i.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
          let s = !1,
            o = "";
          for (; e;) {
            s || (o = ""), s = !1;
            let a;
            if (this.options.extensions?.inline?.some(c => (a = c.call({
              lexer: this
            }, e, n)) ? (e = e.substring(a.raw.length), n.push(a), !0) : !1)) continue;
            if (a = this.tokenizer.escape(e)) {
              e = e.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.tag(e)) {
              e = e.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.link(e)) {
              e = e.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.reflink(e, this.tokens.links)) {
              e = e.substring(a.raw.length);
              const c = n.at(-1);
              a.type === "text" && c?.type === "text" ? (c.raw += a.raw, c.text += a.text) : n.push(a);
              continue;
            }
            if (a = this.tokenizer.emStrong(e, i, o)) {
              e = e.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.codespan(e)) {
              e = e.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.br(e)) {
              e = e.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.del(e)) {
              e = e.substring(a.raw.length), n.push(a);
              continue;
            }
            if (a = this.tokenizer.autolink(e)) {
              e = e.substring(a.raw.length), n.push(a);
              continue;
            }
            if (!this.state.inLink && (a = this.tokenizer.url(e))) {
              e = e.substring(a.raw.length), n.push(a);
              continue;
            }
            let l = e;
            if (this.options.extensions?.startInline) {
              let c = 1 / 0;
              const u = e.slice(1);
              let d;
              this.options.extensions.startInline.forEach(h => {
                d = h.call({
                  lexer: this
                }, u), typeof d == "number" && d >= 0 && (c = Math.min(c, d));
              }), c < 1 / 0 && c >= 0 && (l = e.substring(0, c + 1));
            }
            if (a = this.tokenizer.inlineText(l)) {
              e = e.substring(a.raw.length), a.raw.slice(-1) !== "_" && (o = a.raw.slice(-1)), s = !0;
              const c = n.at(-1);
              c?.type === "text" ? (c.raw += a.raw, c.text += a.text) : n.push(a);
              continue;
            }
            if (e) {
              const c = "Infinite loop on byte: " + e.charCodeAt(0);
              if (this.options.silent) {
                console.error(c);
                break;
              } else throw new Error(c);
            }
          }
          return n;
        }
      }, lki = class {
        constructor(t) {
          X6(this, "options"), X6(this, "parser"), this.options = t || tCt;
        }
        space(t) {
          return "";
        }
        code({
          text: t,
          lang: e,
          escaped: n
        }) {
          const i = (e || "").match(Mae.notSpaceStart)?.[0],
            r = t.replace(Mae.endingNewline, "") + `
`;
          return i ? '<pre><code class="language-' + JGe(i) + '">' + (n ? r : JGe(r, !0)) + `</code></pre>
` : "<pre><code>" + (n ? r : JGe(r, !0)) + `</code></pre>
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
          const e = t.ordered,
            n = t.start;
          let i = "";
          for (let o = 0; o < t.items.length; o++) {
            const a = t.items[o];
            i += this.listitem(a);
          }
          const r = e ? "ol" : "ul",
            s = e && n !== 1 ? ' start="' + n + '"' : "";
          return "<" + r + s + `>
` + i + "</" + r + `>
`;
        }
        listitem(t) {
          let e = "";
          if (t.task) {
            const n = this.checkbox({
              checked: !!t.checked
            });
            t.loose ? t.tokens[0]?.type === "paragraph" ? (t.tokens[0].text = n + " " + t.tokens[0].text, t.tokens[0].tokens && t.tokens[0].tokens.length > 0 && t.tokens[0].tokens[0].type === "text" && (t.tokens[0].tokens[0].text = n + " " + JGe(t.tokens[0].tokens[0].text), t.tokens[0].tokens[0].escaped = !0)) : t.tokens.unshift({
              type: "text",
              raw: n + " ",
              text: n + " ",
              escaped: !0
            }) : e += n + " ";
          }
          return e += this.parser.parse(t.tokens, !!t.loose), `<li>${e}</li>
`;
        }
        checkbox({
          checked: t
        }) {
          return "<input " + (t ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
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
            const s = t.rows[r];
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
          const e = this.parser.parseInline(t.tokens),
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
          return `<code>${JGe(t, !0)}</code>`;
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
          const i = this.parser.parseInline(n),
            r = Gqp(t);
          if (r === null) return i;
          t = r;
          let s = '<a href="' + t + '"';
          return e && (s += ' title="' + JGe(e) + '"'), s += ">" + i + "</a>", s;
        }
        image({
          href: t,
          title: e,
          text: n,
          tokens: i
        }) {
          i && (n = this.parser.parseInline(i, this.parser.textRenderer));
          const r = Gqp(t);
          if (r === null) return JGe(n);
          t = r;
          let s = `<img src="${t}" alt="${n}"`;
          return e && (s += ` title="${JGe(e)}"`), s += ">", s;
        }
        text(t) {
          return "tokens" in t && t.tokens ? this.parser.parseInline(t.tokens) : "escaped" in t && t.escaped ? t.text : JGe(t.text);
        }
      }, uYr = class {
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
      }, tqe = class _vu {
        constructor(e) {
          X6(this, "options"), X6(this, "renderer"), X6(this, "textRenderer"), this.options = e || tCt, this.options.renderer = this.options.renderer || new lki(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new uYr();
        }
        static parse(e, n) {
          return new _vu(n).parse(e);
        }
        static parseInline(e, n) {
          return new _vu(n).parseInline(e);
        }
        parse(e, n = !0) {
          let i = "";
          for (let r = 0; r < e.length; r++) {
            const s = e[r];
            if (this.options.extensions?.renderers?.[s.type]) {
              const a = s,
                l = this.options.extensions.renderers[a.type].call({
                  parser: this
                }, a);
              if (l !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(a.type)) {
                i += l || "";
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
                    l = this.renderer.text(a);
                  for (; r + 1 < e.length && e[r + 1].type === "text";) a = e[++r], l += `
` + this.renderer.text(a);
                  n ? i += this.renderer.paragraph({
                    type: "paragraph",
                    raw: l,
                    text: l,
                    tokens: [{
                      type: "text",
                      raw: l,
                      text: l,
                      escaped: !0
                    }]
                  }) : i += l;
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
        parseInline(e, n = this.renderer) {
          let i = "";
          for (let r = 0; r < e.length; r++) {
            const s = e[r];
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
      }, cki = (hBa = class {
        constructor(t) {
          X6(this, "options"), X6(this, "block"), this.options = t || tCt;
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
        provideLexer() {
          return this.block ? eqe.lex : eqe.lexInline;
        }
        provideParser() {
          return this.block ? tqe.parse : tqe.parseInline;
        }
      }, X6(hBa, "passThroughHooks", new Set(["preprocess", "postprocess", "processAllTokens"])), hBa), TBa = class {
        constructor(...t) {
          X6(this, "defaults", dBa()), X6(this, "options", this.setOptions), X6(this, "parse", this.parseMarkdown(!0)), X6(this, "parseInline", this.parseMarkdown(!1)), X6(this, "Parser", tqe), X6(this, "Renderer", lki), X6(this, "TextRenderer", uYr), X6(this, "Lexer", eqe), X6(this, "Tokenizer", aki), X6(this, "Hooks", cki), this.use(...t);
        }
        walkTokens(t, e) {
          let n = [];
          for (const i of t) switch (n = n.concat(e.call(this, i)), i.type) {
            case "table":
              {
                const r = i;
                for (const s of r.header) n = n.concat(this.walkTokens(s.tokens, e));
                for (const s of r.rows) for (const o of s) n = n.concat(this.walkTokens(o.tokens, e));
                break;
              }
            case "list":
              {
                const r = i;
                n = n.concat(this.walkTokens(r.items, e));
                break;
              }
            default:
              {
                const r = i;
                this.defaults.extensions?.childTokens?.[r.type] ? this.defaults.extensions.childTokens[r.type].forEach(s => {
                  const o = r[s].flat(1 / 0);
                  n = n.concat(this.walkTokens(o, e));
                }) : r.tokens && (n = n.concat(this.walkTokens(r.tokens, e)));
              }
          }
          return n;
        }
        use(...t) {
          const e = this.defaults.extensions || {
            renderers: {},
            childTokens: {}
          };
          return t.forEach(n => {
            const i = {
              ...n
            };
            if (i.async = this.defaults.async || i.async || !1, n.extensions && (n.extensions.forEach(r => {
              if (!r.name) throw new Error("extension name required");
              if ("renderer" in r) {
                const s = e.renderers[r.name];
                s ? e.renderers[r.name] = function (...o) {
                  let a = r.renderer.apply(this, o);
                  return a === !1 && (a = s.apply(this, o)), a;
                } : e.renderers[r.name] = r.renderer;
              }
              if ("tokenizer" in r) {
                if (!r.level || r.level !== "block" && r.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
                const s = e[r.level];
                s ? s.unshift(r.tokenizer) : e[r.level] = [r.tokenizer], r.start && (r.level === "block" ? e.startBlock ? e.startBlock.push(r.start) : e.startBlock = [r.start] : r.level === "inline" && (e.startInline ? e.startInline.push(r.start) : e.startInline = [r.start]));
              }
              "childTokens" in r && r.childTokens && (e.childTokens[r.name] = r.childTokens);
            }), i.extensions = e), n.renderer) {
              const r = this.defaults.renderer || new lki(this.defaults);
              for (const s in n.renderer) {
                if (!(s in r)) throw new Error(`renderer '${s}' does not exist`);
                if (["options", "parser"].includes(s)) continue;
                const o = s,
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
              const r = this.defaults.tokenizer || new aki(this.defaults);
              for (const s in n.tokenizer) {
                if (!(s in r)) throw new Error(`tokenizer '${s}' does not exist`);
                if (["options", "rules", "lexer"].includes(s)) continue;
                const o = s,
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
              const r = this.defaults.hooks || new cki();
              for (const s in n.hooks) {
                if (!(s in r)) throw new Error(`hook '${s}' does not exist`);
                if (["options", "block"].includes(s)) continue;
                const o = s,
                  a = n.hooks[o],
                  l = r[o];
                cki.passThroughHooks.has(s) ? r[o] = c => {
                  if (this.defaults.async) return Promise.resolve(a.call(r, c)).then(d => l.call(r, d));
                  const u = a.call(r, c);
                  return l.call(r, u);
                } : r[o] = (...c) => {
                  let u = a.apply(r, c);
                  return u === !1 && (u = l.apply(r, c)), u;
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
        setOptions(t) {
          return this.defaults = {
            ...this.defaults,
            ...t
          }, this;
        }
        lexer(t, e) {
          return eqe.lex(t, e ?? this.defaults);
        }
        parser(t, e) {
          return tqe.parse(t, e ?? this.defaults);
        }
        parseMarkdown(t) {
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
            s.hooks && (s.hooks.options = s, s.hooks.block = t);
            const a = s.hooks ? s.hooks.provideLexer() : t ? eqe.lex : eqe.lexInline,
              l = s.hooks ? s.hooks.provideParser() : t ? tqe.parse : tqe.parseInline;
            if (s.async) return Promise.resolve(s.hooks ? s.hooks.preprocess(n) : n).then(c => a(c, s)).then(c => s.hooks ? s.hooks.processAllTokens(c) : c).then(c => s.walkTokens ? Promise.all(this.walkTokens(c, s.walkTokens)).then(() => c) : c).then(c => l(c, s)).then(c => s.hooks ? s.hooks.postprocess(c) : c).catch(o);
            try {
              s.hooks && (n = s.hooks.preprocess(n));
              let c = a(n, s);
              s.hooks && (c = s.hooks.processAllTokens(c)), s.walkTokens && this.walkTokens(c, s.walkTokens);
              let u = l(c, s);
              return s.hooks && (u = s.hooks.postprocess(u)), u;
            } catch (c) {
              return o(c);
            }
          };
        }
        onError(t, e) {
          return n => {
            if (n.message += `
Please report this to https://github.com/markedjs/marked.`, t) {
              const i = "<p>An error occurred:</p><pre>" + JGe(n.message + "", !0) + "</pre>";
              return e ? Promise.resolve(i) : i;
            }
            if (e) return Promise.reject(n);
            throw n;
          };
        }
      }, nCt = new TBa(), TO.options = TO.setOptions = function (t) {
        return nCt.setOptions(t), TO.defaults = nCt.defaults, Wqp(TO.defaults), TO;
      }, TO.getDefaults = dBa, TO.defaults = tCt, TO.use = function (...t) {
        return nCt.use(...t), TO.defaults = nCt.defaults, Wqp(TO.defaults), TO;
      }, TO.walkTokens = function (t, e) {
        return nCt.walkTokens(t, e);
      }, TO.parseInline = nCt.parseInline, TO.Parser = tqe, TO.parser = tqe.parse, TO.Renderer = lki, TO.TextRenderer = uYr, TO.Lexer = eqe, TO.lexer = eqe.lex, TO.Tokenizer = aki, TO.Hooks = cki, TO.parse = TO, Zuk = TO.options, Juk = TO.setOptions, edk = TO.use, tdk = TO.walkTokens, ndk = TO.parseInline, idk = tqe.parse, rdk = eqe.lex