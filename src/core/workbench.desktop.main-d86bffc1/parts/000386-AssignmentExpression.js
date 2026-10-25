Fse = class TUa {
        constructor(t) {
          PD(this, "tokens"), PD(this, "options"), PD(this, "state"), PD(this, "inlineQueue"), PD(this, "tokenizer"), this.tokens = [], this.tokens.links = Object.create(null), this.options = t || tQe, this.options.tokenizer = this.options.tokenizer || new jTn(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
            inLink: !1,
            inRawBlock: !1,
            top: !0
          };
          let n = {
            other: gX,
            block: GTn.normal,
            inline: pUt.normal
          };
          this.options.pedantic ? (n.block = GTn.pedantic, n.inline = pUt.pedantic) : this.options.gfm && (n.block = GTn.gfm, this.options.breaks ? n.inline = pUt.breaks : n.inline = pUt.gfm), this.tokenizer.rules = n;
        }
        static get rules() {
          return {
            block: GTn,
            inline: pUt
          };
        }
        static lex(t, n) {
          return new TUa(n).lex(t);
        }
        static lexInline(t, n) {
          return new TUa(n).inlineTokens(t);
        }
        lex(t) {
          t = t.replace(gX.carriageReturn, `
`), this.blockTokens(t, this.tokens);
          for (let n = 0; n < this.inlineQueue.length; n++) {
            let i = this.inlineQueue[n];
            this.inlineTokens(i.src, i.tokens);
          }
          return this.inlineQueue = [], this.tokens;
        }
        blockTokens(t, n = [], i = !1) {
          for (this.options.pedantic && (t = t.replace(gX.tabCharGlobal, "    ").replace(gX.spaceLine, "")); t;) {
            let r;
            if (this.options.extensions?.block?.some(o => (r = o.call({
              lexer: this
            }, t, n)) ? (t = t.substring(r.raw.length), n.push(r), !0) : !1)) continue;
            if (r = this.tokenizer.space(t)) {
              t = t.substring(r.raw.length);
              let o = n.at(-1);
              r.raw.length === 1 && o !== void 0 ? o.raw += `
` : n.push(r);
              continue;
            }
            if (r = this.tokenizer.code(t)) {
              t = t.substring(r.raw.length);
              let o = n.at(-1);
              o?.type === "paragraph" || o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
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
              let o = 1 / 0,
                a = t.slice(1),
                c;
              this.options.extensions.startBlock.forEach(l => {
                c = l.call({
                  lexer: this
                }, a), typeof c == "number" && c >= 0 && (o = Math.min(o, c));
              }), o < 1 / 0 && o >= 0 && (s = t.substring(0, o + 1));
            }
            if (this.state.top && (r = this.tokenizer.paragraph(s))) {
              let o = n.at(-1);
              i && o?.type === "paragraph" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(r), i = s.length !== t.length, t = t.substring(r.raw.length);
              continue;
            }
            if (r = this.tokenizer.text(t)) {
              t = t.substring(r.raw.length);
              let o = n.at(-1);
              o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(r);
              continue;
            }
            if (t) {
              let o = "Infinite loop on byte: " + t.charCodeAt(0);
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
            let c = Object.keys(this.tokens.links);
            if (c.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(i)) != null;) c.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (i = i.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
          }
          for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(i)) != null;) i = i.slice(0, r.index) + "++" + i.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
          let s;
          for (; (r = this.tokenizer.rules.inline.blockSkip.exec(i)) != null;) s = r[2] ? r[2].length : 0, i = i.slice(0, r.index + s) + "[" + "a".repeat(r[0].length - s - 2) + "]" + i.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
          i = this.options.hooks?.emStrongMask?.call({
            lexer: this
          }, i) ?? i;
          let o = !1,
            a = "";
          for (; t;) {
            o || (a = ""), o = !1;
            let c;
            if (this.options.extensions?.inline?.some(u => (c = u.call({
              lexer: this
            }, t, n)) ? (t = t.substring(c.raw.length), n.push(c), !0) : !1)) continue;
            if (c = this.tokenizer.escape(t)) {
              t = t.substring(c.raw.length), n.push(c);
              continue;
            }
            if (c = this.tokenizer.tag(t)) {
              t = t.substring(c.raw.length), n.push(c);
              continue;
            }
            if (c = this.tokenizer.link(t)) {
              t = t.substring(c.raw.length), n.push(c);
              continue;
            }
            if (c = this.tokenizer.reflink(t, this.tokens.links)) {
              t = t.substring(c.raw.length);
              let u = n.at(-1);
              c.type === "text" && u?.type === "text" ? (u.raw += c.raw, u.text += c.text) : n.push(c);
              continue;
            }
            if (c = this.tokenizer.emStrong(t, i, a)) {
              t = t.substring(c.raw.length), n.push(c);
              continue;
            }
            if (c = this.tokenizer.codespan(t)) {
              t = t.substring(c.raw.length), n.push(c);
              continue;
            }
            if (c = this.tokenizer.br(t)) {
              t = t.substring(c.raw.length), n.push(c);
              continue;
            }
            if (c = this.tokenizer.del(t)) {
              t = t.substring(c.raw.length), n.push(c);
              continue;
            }
            if (c = this.tokenizer.autolink(t)) {
              t = t.substring(c.raw.length), n.push(c);
              continue;
            }
            if (!this.state.inLink && (c = this.tokenizer.url(t))) {
              t = t.substring(c.raw.length), n.push(c);
              continue;
            }
            let l = t;
            if (this.options.extensions?.startInline) {
              let u = 1 / 0,
                h = t.slice(1),
                p;
              this.options.extensions.startInline.forEach(g => {
                p = g.call({
                  lexer: this
                }, h), typeof p == "number" && p >= 0 && (u = Math.min(u, p));
              }), u < 1 / 0 && u >= 0 && (l = t.substring(0, u + 1));
            }
            if (c = this.tokenizer.inlineText(l)) {
              t = t.substring(c.raw.length), c.raw.slice(-1) !== "_" && (a = c.raw.slice(-1)), o = !0;
              let u = n.at(-1);
              u?.type === "text" ? (u.raw += c.raw, u.text += c.text) : n.push(c);
              continue;
            }
            if (t) {
              let u = "Infinite loop on byte: " + t.charCodeAt(0);
              if (this.options.silent) {
                console.error(u);
                break;
              } else throw new Error(u);
            }
          }
          return n;
        }
      }, VTn = class {
        constructor(e) {
          PD(this, "options"), PD(this, "parser"), this.options = e || tQe;
        }
        space(e) {
          return "";
        }
        code({
          text: e,
          lang: t,
          escaped: n
        }) {
          let i = (t || "").match(gX.notSpaceStart)?.[0],
            r = e.replace(gX.endingNewline, "") + `
`;
          return i ? '<pre><code class="language-' + k4e(i) + '">' + (n ? r : k4e(r, !0)) + `</code></pre>
` : "<pre><code>" + (n ? r : k4e(r, !0)) + `</code></pre>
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
        def(e) {
          return "";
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
          let t = e.ordered,
            n = e.start,
            i = "";
          for (let o = 0; o < e.items.length; o++) {
            let a = e.items[o];
            i += this.listitem(a);
          }
          let r = t ? "ol" : "ul",
            s = t && n !== 1 ? ' start="' + n + '"' : "";
          return "<" + r + s + `>
` + i + "</" + r + `>
`;
        }
        listitem(e) {
          return `<li>${this.parser.parse(e.tokens)}</li>
`;
        }
        checkbox({
          checked: e
        }) {
          return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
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
            let s = e.rows[r];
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
          let t = this.parser.parseInline(e.tokens),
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
          return `<code>${k4e(e, !0)}</code>`;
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
          let i = this.parser.parseInline(n),
            r = sLl(e);
          if (r === null) return i;
          e = r;
          let s = '<a href="' + e + '"';
          return t && (s += ' title="' + k4e(t) + '"'), s += ">" + i + "</a>", s;
        }
        image({
          href: e,
          title: t,
          text: n,
          tokens: i
        }) {
          i && (n = this.parser.parseInline(i, this.parser.textRenderer));
          let r = sLl(e);
          if (r === null) return k4e(n);
          e = r;
          let s = `<img src="${e}" alt="${n}"`;
          return t && (s += ` title="${k4e(t)}"`), s += ">", s;
        }
        text(e) {
          return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : k4e(e.text);
        }
      }, APi = class {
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
        checkbox({
          raw: e
        }) {
          return e;
        }
      }, __e = class EUa {
        constructor(t) {
          PD(this, "options"), PD(this, "renderer"), PD(this, "textRenderer"), this.options = t || tQe, this.options.renderer = this.options.renderer || new VTn(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new APi();
        }
        static parse(t, n) {
          return new EUa(n).parse(t);
        }
        static parseInline(t, n) {
          return new EUa(n).parseInline(t);
        }
        parse(t) {
          let n = "";
          for (let i = 0; i < t.length; i++) {
            let r = t[i];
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
        parseInline(t, n = this.renderer) {
          let i = "";
          for (let r = 0; r < t.length; r++) {
            let s = t[r];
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
      }, mUt = (yPi = class {
        constructor(e) {
          PD(this, "options"), PD(this, "block"), this.options = e || tQe;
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
        emStrongMask(e) {
          return e;
        }
        provideLexer() {
          return this.block ? Fse.lex : Fse.lexInline;
        }
        provideParser() {
          return this.block ? __e.parse : __e.parseInline;
        }
      }, PD(yPi, "passThroughHooks", new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"])), PD(yPi, "passThroughHooksRespectAsync", new Set(["preprocess", "postprocess", "processAllTokens"])), yPi), jLl = class {
        constructor(...e) {
          PD(this, "defaults", dTs()), PD(this, "options", this.setOptions), PD(this, "parse", this.parseMarkdown(!0)), PD(this, "parseInline", this.parseMarkdown(!1)), PD(this, "Parser", __e), PD(this, "Renderer", VTn), PD(this, "TextRenderer", APi), PD(this, "Lexer", Fse), PD(this, "Tokenizer", jTn), PD(this, "Hooks", mUt), this.use(...e);
        }
        walkTokens(e, t) {
          let n = [];
          for (let i of e) switch (n = n.concat(t.call(this, i)), i.type) {
            case "table":
              {
                let r = i;
                for (let s of r.header) n = n.concat(this.walkTokens(s.tokens, t));
                for (let s of r.rows) for (let o of s) n = n.concat(this.walkTokens(o.tokens, t));
                break;
              }
            case "list":
              {
                let r = i;
                n = n.concat(this.walkTokens(r.items, t));
                break;
              }
            default:
              {
                let r = i;
                this.defaults.extensions?.childTokens?.[r.type] ? this.defaults.extensions.childTokens[r.type].forEach(s => {
                  let o = r[s].flat(1 / 0);
                  n = n.concat(this.walkTokens(o, t));
                }) : r.tokens && (n = n.concat(this.walkTokens(r.tokens, t)));
              }
          }
          return n;
        }
        use(...e) {
          let t = this.defaults.extensions || {
            renderers: {},
            childTokens: {}
          };
          return e.forEach(n => {
            let i = {
              ...n
            };
            if (i.async = this.defaults.async || i.async || !1, n.extensions && (n.extensions.forEach(r => {
              if (!r.name) throw new Error("extension name required");
              if ("renderer" in r) {
                let s = t.renderers[r.name];
                s ? t.renderers[r.name] = function (...o) {
                  let a = r.renderer.apply(this, o);
                  return a === !1 && (a = s.apply(this, o)), a;
                } : t.renderers[r.name] = r.renderer;
              }
              if ("tokenizer" in r) {
                if (!r.level || r.level !== "block" && r.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
                let s = t[r.level];
                s ? s.unshift(r.tokenizer) : t[r.level] = [r.tokenizer], r.start && (r.level === "block" ? t.startBlock ? t.startBlock.push(r.start) : t.startBlock = [r.start] : r.level === "inline" && (t.startInline ? t.startInline.push(r.start) : t.startInline = [r.start]));
              }
              "childTokens" in r && r.childTokens && (t.childTokens[r.name] = r.childTokens);
            }), i.extensions = t), n.renderer) {
              let r = this.defaults.renderer || new VTn(this.defaults);
              for (let s in n.renderer) {
                if (!(s in r)) throw new Error(`renderer '${s}' does not exist`);
                if (["options", "parser"].includes(s)) continue;
                let o = s,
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
              let r = this.defaults.tokenizer || new jTn(this.defaults);
              for (let s in n.tokenizer) {
                if (!(s in r)) throw new Error(`tokenizer '${s}' does not exist`);
                if (["options", "rules", "lexer"].includes(s)) continue;
                let o = s,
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
              let r = this.defaults.hooks || new mUt();
              for (let s in n.hooks) {
                if (!(s in r)) throw new Error(`hook '${s}' does not exist`);
                if (["options", "block"].includes(s)) continue;
                let o = s,
                  a = n.hooks[o],
                  c = r[o];
                mUt.passThroughHooks.has(s) ? r[o] = l => {
                  if (this.defaults.async && mUt.passThroughHooksRespectAsync.has(s)) return (async () => {
                    let h = await a.call(r, l);
                    return c.call(r, h);
                  })();
                  let u = a.call(r, l);
                  return c.call(r, u);
                } : r[o] = (...l) => {
                  if (this.defaults.async) return (async () => {
                    let h = await a.apply(r, l);
                    return h === !1 && (h = await c.apply(r, l)), h;
                  })();
                  let u = a.apply(r, l);
                  return u === !1 && (u = c.apply(r, l)), u;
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
        setOptions(e) {
          return this.defaults = {
            ...this.defaults,
            ...e
          }, this;
        }
        lexer(e, t) {
          return Fse.lex(e, t ?? this.defaults);
        }
        parser(e, t) {
          return __e.parse(e, t ?? this.defaults);
        }
        parseMarkdown(e) {
          return (t, n) => {
            let i = {
                ...n
              },
              r = {
                ...this.defaults,
                ...i
              },
              s = this.onError(!!r.silent, !!r.async);
            if (this.defaults.async === !0 && i.async === !1) return s(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
            if (typeof t > "u" || t === null) return s(new Error("marked(): input parameter is undefined or null"));
            if (typeof t != "string") return s(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
            if (r.hooks && (r.hooks.options = r, r.hooks.block = e), r.async) return (async () => {
              let o = r.hooks ? await r.hooks.preprocess(t) : t,
                a = await (r.hooks ? await r.hooks.provideLexer() : e ? Fse.lex : Fse.lexInline)(o, r),
                c = r.hooks ? await r.hooks.processAllTokens(a) : a;
              r.walkTokens && (await Promise.all(this.walkTokens(c, r.walkTokens)));
              let l = await (r.hooks ? await r.hooks.provideParser() : e ? __e.parse : __e.parseInline)(c, r);
              return r.hooks ? await r.hooks.postprocess(l) : l;
            })().catch(s);
            try {
              r.hooks && (t = r.hooks.preprocess(t));
              let o = (r.hooks ? r.hooks.provideLexer() : e ? Fse.lex : Fse.lexInline)(t, r);
              r.hooks && (o = r.hooks.processAllTokens(o)), r.walkTokens && this.walkTokens(o, r.walkTokens);
              let a = (r.hooks ? r.hooks.provideParser() : e ? __e.parse : __e.parseInline)(o, r);
              return r.hooks && (a = r.hooks.postprocess(a)), a;
            } catch (o) {
              return s(o);
            }
          };
        }
        onError(e, t) {
          return n => {
            if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
              let i = "<p>An error occurred:</p><pre>" + k4e(n.message + "", !0) + "</pre>";
              return t ? Promise.resolve(i) : i;
            }
            if (t) return Promise.reject(n);
            throw n;
          };
        }
      }, nQe = new jLl(), DD.options = DD.setOptions = function (e) {
        return nQe.setOptions(e), DD.defaults = nQe.defaults, rLl(DD.defaults), DD;
      }, DD.getDefaults = dTs, DD.defaults = tQe, DD.use = function (...e) {
        return nQe.use(...e), DD.defaults = nQe.defaults, rLl(DD.defaults), DD;
      }, DD.walkTokens = function (e, t) {
        return nQe.walkTokens(e, t);
      }, DD.parseInline = nQe.parseInline, DD.Parser = __e, DD.parser = __e.parse, DD.Renderer = VTn, DD.TextRenderer = APi, DD.Lexer = Fse, DD.lexer = Fse.lex, DD.Tokenizer = jTn, DD.Hooks = mUt, DD.parse = DD, l0f = DD.options, u0f = DD.setOptions, d0f = DD.use, h0f = DD.walkTokens, p0f = DD.parseInline, m0f = __e.parse, g0f = Fse.lex