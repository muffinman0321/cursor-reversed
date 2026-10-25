qft = class {
        options;
        parser;
        constructor(e) {
          this.options = e || h6e;
        }
        space(e) {
          return "";
        }
        code({
          text: e,
          lang: t,
          escaped: n
        }) {
          const i = (t || "").match(/^\S*/)?.[0],
            r = e.replace(/\n$/, "") + `
`;
          return i ? '<pre><code class="language-' + xue(i) + '">' + (n ? r : xue(r, !0)) + `</code></pre>
` : "<pre><code>" + (n ? r : xue(r, !0)) + `</code></pre>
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
            e.loose ? e.tokens.length > 0 && e.tokens[0].type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + e.tokens[0].tokens[0].text)) : e.tokens.unshift({
              type: "text",
              raw: n + " ",
              text: n + " "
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
          return `<code>${e}</code>`;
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
            r = vJc(e);
          if (r === null) return i;
          e = r;
          let s = '<a href="' + e + '"';
          return t && (s += ' title="' + t + '"'), s += ">" + i + "</a>", s;
        }
        image({
          href: e,
          title: t,
          text: n
        }) {
          const i = vJc(e);
          if (i === null) return n;
          e = i;
          let r = `<img src="${e}" alt="${n}"`;
          return t && (r += ` title="${t}"`), r += ">", r;
        }
        text(e) {
          return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : e.text;
        }
      }, R0i = class {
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
      }, dXe = class cUa {
        options;
        renderer;
        textRenderer;
        constructor(t) {
          this.options = t || h6e, this.options.renderer = this.options.renderer || new qft(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new R0i();
        }
        static parse(t, n) {
          return new cUa(n).parse(t);
        }
        static parseInline(t, n) {
          return new cUa(n).parseInline(t);
        }
        parse(t, n = !0) {
          let i = "";
          for (let r = 0; r < t.length; r++) {
            const s = t[r];
            if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[s.type]) {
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
                      text: c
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
        parseInline(t, n) {
          n = n || this.renderer;
          let i = "";
          for (let r = 0; r < t.length; r++) {
            const s = t[r];
            if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[s.type]) {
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
      }, kSn = class {
        options;
        constructor(e) {
          this.options = e || h6e;
        }
        static passThroughHooks = new Set(["preprocess", "postprocess", "processAllTokens"]);
        preprocess(e) {
          return e;
        }
        postprocess(e) {
          return e;
        }
        processAllTokens(e) {
          return e;
        }
      }, Zus = class {
        defaults = Uus();
        options = this.setOptions;
        parse = this.parseMarkdown(uXe.lex, dXe.parse);
        parseInline = this.parseMarkdown(uXe.lexInline, dXe.parseInline);
        Parser = dXe;
        Renderer = qft;
        TextRenderer = R0i;
        Lexer = uXe;
        Tokenizer = _Sn;
        Hooks = kSn;
        constructor(...e) {
          this.use(...e);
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
              const r = this.defaults.renderer || new qft(this.defaults);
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
              const r = this.defaults.tokenizer || new _Sn(this.defaults);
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
              const r = this.defaults.hooks || new kSn();
              for (const s in n.hooks) {
                if (!(s in r)) throw new Error(`hook '${s}' does not exist`);
                if (s === "options") continue;
                const o = s,
                  a = n.hooks[o],
                  c = r[o];
                kSn.passThroughHooks.has(s) ? r[o] = l => {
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
          return uXe.lex(e, t ?? this.defaults);
        }
        parser(e, t) {
          return dXe.parse(e, t ?? this.defaults);
        }
        parseMarkdown(e, t) {
          return (i, r) => {
            const s = {
                ...r
              },
              o = {
                ...this.defaults,
                ...s
              },
              a = this.onError(!!o.silent, !!o.async);
            if (this.defaults.async === !0 && s.async === !1) return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
            if (typeof i > "u" || i === null) return a(new Error("marked(): input parameter is undefined or null"));
            if (typeof i != "string") return a(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(i) + ", string expected"));
            if (o.hooks && (o.hooks.options = o), o.async) return Promise.resolve(o.hooks ? o.hooks.preprocess(i) : i).then(c => e(c, o)).then(c => o.hooks ? o.hooks.processAllTokens(c) : c).then(c => o.walkTokens ? Promise.all(this.walkTokens(c, o.walkTokens)).then(() => c) : c).then(c => t(c, o)).then(c => o.hooks ? o.hooks.postprocess(c) : c).catch(a);
            try {
              o.hooks && (i = o.hooks.preprocess(i));
              let c = e(i, o);
              o.hooks && (c = o.hooks.processAllTokens(c)), o.walkTokens && this.walkTokens(c, o.walkTokens);
              let l = t(c, o);
              return o.hooks && (l = o.hooks.postprocess(l)), l;
            } catch (c) {
              return a(c);
            }
          };
        }
        onError(e, t) {
          return n => {
            if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
              const i = "<p>An error occurred:</p><pre>" + xue(n.message + "", !0) + "</pre>";
              return t ? Promise.resolve(i) : i;
            }
            if (t) return Promise.reject(n);
            throw n;
          };
        }
      }, hXe = new Zus(), AI.options = AI.setOptions = function (e) {
        return hXe.setOptions(e), AI.defaults = hXe.defaults, fJc(AI.defaults), AI;
      }, AI.getDefaults = Uus, AI.defaults = h6e, AI.use = function (...e) {
        return hXe.use(...e), AI.defaults = hXe.defaults, fJc(AI.defaults), AI;
      }, AI.walkTokens = function (e, t) {
        return hXe.walkTokens(e, t);
      }, AI.parseInline = hXe.parseInline, AI.Parser = dXe, AI.parser = dXe.parse, AI.Renderer = qft, AI.TextRenderer = R0i, AI.Lexer = uXe, AI.lexer = uXe.lex, AI.Tokenizer = _Sn, AI.Hooks = kSn, AI.parse = AI, yqg = AI.options, Sqg = AI.setOptions, kqg = AI.use, wqg = AI.walkTokens, Cqg = AI.parseInline, Qus = AI, XJc = dXe.parse, D5t = uXe.lex