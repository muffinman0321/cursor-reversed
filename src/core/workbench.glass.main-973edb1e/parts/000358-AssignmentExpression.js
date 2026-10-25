f8t = class {
        options;
        parser;
        constructor(t) {
          this.options = t || Wnt;
        }
        space(t) {
          return "";
        }
        code({
          text: t,
          lang: e,
          escaped: n
        }) {
          const i = (e || "").match(/^\S*/)?.[0],
            r = t.replace(/\n$/, "") + `
`;
          return i ? '<pre><code class="language-' + b0e(i) + '">' + (n ? r : b0e(r, !0)) + `</code></pre>
` : "<pre><code>" + (n ? r : b0e(r, !0)) + `</code></pre>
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
            t.loose ? t.tokens.length > 0 && t.tokens[0].type === "paragraph" ? (t.tokens[0].text = n + " " + t.tokens[0].text, t.tokens[0].tokens && t.tokens[0].tokens.length > 0 && t.tokens[0].tokens[0].type === "text" && (t.tokens[0].tokens[0].text = n + " " + t.tokens[0].tokens[0].text)) : t.tokens.unshift({
              type: "text",
              raw: n + " ",
              text: n + " "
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
          return `<code>${t}</code>`;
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
            r = blh(t);
          if (r === null) return i;
          t = r;
          let s = '<a href="' + t + '"';
          return e && (s += ' title="' + e + '"'), s += ">" + i + "</a>", s;
        }
        image({
          href: t,
          title: e,
          text: n
        }) {
          const i = blh(t);
          if (i === null) return n;
          t = i;
          let r = `<img src="${t}" alt="${n}"`;
          return e && (r += ` title="${e}"`), r += ">", r;
        }
        text(t) {
          return "tokens" in t && t.tokens ? this.parser.parseInline(t.tokens) : t.text;
        }
      }, YRr = class {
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
      }, F1t = class Xgu {
        options;
        renderer;
        textRenderer;
        constructor(e) {
          this.options = e || Wnt, this.options.renderer = this.options.renderer || new f8t(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new YRr();
        }
        static parse(e, n) {
          return new Xgu(n).parse(e);
        }
        static parseInline(e, n) {
          return new Xgu(n).parseInline(e);
        }
        parse(e, n = !0) {
          let i = "";
          for (let r = 0; r < e.length; r++) {
            const s = e[r];
            if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[s.type]) {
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
                      text: l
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
        parseInline(e, n) {
          n = n || this.renderer;
          let i = "";
          for (let r = 0; r < e.length; r++) {
            const s = e[r];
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
      }, uci = class {
        options;
        constructor(t) {
          this.options = t || Wnt;
        }
        static passThroughHooks = new Set(["preprocess", "postprocess", "processAllTokens"]);
        preprocess(t) {
          return t;
        }
        postprocess(t) {
          return t;
        }
        processAllTokens(t) {
          return t;
        }
      }, Zlh = class {
        defaults = aJo();
        options = this.setOptions;
        parse = this.parseMarkdown(O1t.lex, F1t.parse);
        parseInline = this.parseMarkdown(O1t.lexInline, F1t.parseInline);
        Parser = F1t;
        Renderer = f8t;
        TextRenderer = YRr;
        Lexer = O1t;
        Tokenizer = oci;
        Hooks = uci;
        constructor(...t) {
          this.use(...t);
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
              const r = this.defaults.renderer || new f8t(this.defaults);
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
              const r = this.defaults.tokenizer || new oci(this.defaults);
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
              const r = this.defaults.hooks || new uci();
              for (const s in n.hooks) {
                if (!(s in r)) throw new Error(`hook '${s}' does not exist`);
                if (s === "options") continue;
                const o = s,
                  a = n.hooks[o],
                  l = r[o];
                uci.passThroughHooks.has(s) ? r[o] = c => {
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
          return O1t.lex(t, e ?? this.defaults);
        }
        parser(t, e) {
          return F1t.parse(t, e ?? this.defaults);
        }
        parseMarkdown(t, e) {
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
            if (o.hooks && (o.hooks.options = o), o.async) return Promise.resolve(o.hooks ? o.hooks.preprocess(i) : i).then(l => t(l, o)).then(l => o.hooks ? o.hooks.processAllTokens(l) : l).then(l => o.walkTokens ? Promise.all(this.walkTokens(l, o.walkTokens)).then(() => l) : l).then(l => e(l, o)).then(l => o.hooks ? o.hooks.postprocess(l) : l).catch(a);
            try {
              o.hooks && (i = o.hooks.preprocess(i));
              let l = t(i, o);
              o.hooks && (l = o.hooks.processAllTokens(l)), o.walkTokens && this.walkTokens(l, o.walkTokens);
              let c = e(l, o);
              return o.hooks && (c = o.hooks.postprocess(c)), c;
            } catch (l) {
              return a(l);
            }
          };
        }
        onError(t, e) {
          return n => {
            if (n.message += `
Please report this to https://github.com/markedjs/marked.`, t) {
              const i = "<p>An error occurred:</p><pre>" + b0e(n.message + "", !0) + "</pre>";
              return e ? Promise.resolve(i) : i;
            }
            if (e) return Promise.reject(n);
            throw n;
          };
        }
      }, B1t = new Zlh(), wD.options = wD.setOptions = function (t) {
        return B1t.setOptions(t), wD.defaults = B1t.defaults, _lh(wD.defaults), wD;
      }, wD.getDefaults = aJo, wD.defaults = Wnt, wD.use = function (...t) {
        return B1t.use(...t), wD.defaults = B1t.defaults, _lh(wD.defaults), wD;
      }, wD.walkTokens = function (t, e) {
        return B1t.walkTokens(t, e);
      }, wD.parseInline = B1t.parseInline, wD.Parser = F1t, wD.parser = F1t.parse, wD.Renderer = f8t, wD.TextRenderer = YRr, wD.Lexer = O1t, wD.lexer = O1t.lex, wD.Tokenizer = oci, wD.Hooks = uci, wD.parse = wD, xf1 = wD.options, Af1 = wD.setOptions, Rf1 = wD.use, Pf1 = wD.walkTokens, Mf1 = wD.parseInline, bJo = wD, Jlh = F1t.parse, _bn = O1t.lex