_TextRenderer = class {
    strong({
      text: n
    }) {
      return n;
    }
    em({
      text: n
    }) {
      return n;
    }
    codespan({
      text: n
    }) {
      return n;
    }
    del({
      text: n
    }) {
      return n;
    }
    html({
      text: n
    }) {
      return n;
    }
    text({
      text: n
    }) {
      return n;
    }
    link({
      text: n
    }) {
      return "" + n;
    }
    image({
      text: n
    }) {
      return "" + n;
    }
    br() {
      return "";
    }
  },
  _Parser = class un {
    options;
    renderer;
    textRenderer;
    constructor(e) {
      this.options = e || _defaults, this.options.renderer = this.options.renderer || new _Renderer(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new _TextRenderer();
    }
    static parse(e, t) {
      return new un(t).parse(e);
    }
    static parseInline(e, t) {
      return new un(t).parseInline(e);
    }
    parse(e, t = !0) {
      let a = "";
      for (let s = 0; s < e.length; s++) {
        const r = e[s];
        if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[r.type]) {
          const i = r,
            l = this.options.extensions.renderers[i.type].call({
              parser: this
            }, i);
          if (l !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(i.type)) {
            a += l || "";
            continue;
          }
        }
        const o = r;
        switch (o.type) {
          case "space":
            {
              a += this.renderer.space(o);
              continue;
            }
          case "hr":
            {
              a += this.renderer.hr(o);
              continue;
            }
          case "heading":
            {
              a += this.renderer.heading(o);
              continue;
            }
          case "code":
            {
              a += this.renderer.code(o);
              continue;
            }
          case "table":
            {
              a += this.renderer.table(o);
              continue;
            }
          case "blockquote":
            {
              a += this.renderer.blockquote(o);
              continue;
            }
          case "list":
            {
              a += this.renderer.list(o);
              continue;
            }
          case "html":
            {
              a += this.renderer.html(o);
              continue;
            }
          case "paragraph":
            {
              a += this.renderer.paragraph(o);
              continue;
            }
          case "text":
            {
              let i = o,
                l = this.renderer.text(i);
              for (; s + 1 < e.length && e[s + 1].type === "text";) i = e[++s], l += `
` + this.renderer.text(i);
              t ? a += this.renderer.paragraph({
                type: "paragraph",
                raw: l,
                text: l,
                tokens: [{
                  type: "text",
                  raw: l,
                  text: l
                }]
              }) : a += l;
              continue;
            }
          default:
            {
              const i = 'Token with "' + o.type + '" type was not found.';
              if (this.options.silent) return console.error(i), "";
              throw new Error(i);
            }
        }
      }
      return a;
    }
    parseInline(e, t) {
      t = t || this.renderer;
      let a = "";
      for (let s = 0; s < e.length; s++) {
        const r = e[s];
        if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[r.type]) {
          const i = this.options.extensions.renderers[r.type].call({
            parser: this
          }, r);
          if (i !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(r.type)) {
            a += i || "";
            continue;
          }
        }
        const o = r;
        switch (o.type) {
          case "escape":
            {
              a += t.text(o);
              break;
            }
          case "html":
            {
              a += t.html(o);
              break;
            }
          case "link":
            {
              a += t.link(o);
              break;
            }
          case "image":
            {
              a += t.image(o);
              break;
            }
          case "strong":
            {
              a += t.strong(o);
              break;
            }
          case "em":
            {
              a += t.em(o);
              break;
            }
          case "codespan":
            {
              a += t.codespan(o);
              break;
            }
          case "br":
            {
              a += t.br(o);
              break;
            }
          case "del":
            {
              a += t.del(o);
              break;
            }
          case "text":
            {
              a += t.text(o);
              break;
            }
          default:
            {
              const i = 'Token with "' + o.type + '" type was not found.';
              if (this.options.silent) return console.error(i), "";
              throw new Error(i);
            }
        }
      }
      return a;
    }
  },
  _Hooks = class {
    options;
    constructor(n) {
      this.options = n || _defaults;
    }
    static passThroughHooks = new Set(["preprocess", "postprocess", "processAllTokens"]);
    preprocess(n) {
      return n;
    }
    postprocess(n) {
      return n;
    }
    processAllTokens(n) {
      return n;
    }
  },
  Marked = class {
    defaults = _getDefaults();
    options = this.setOptions;
    parse = this.parseMarkdown(_Lexer.lex, _Parser.parse);
    parseInline = this.parseMarkdown(_Lexer.lexInline, _Parser.parseInline);
    Parser = _Parser;
    Renderer = _Renderer;
    TextRenderer = _TextRenderer;
    Lexer = _Lexer;
    Tokenizer = _Tokenizer;
    Hooks = _Hooks;
    constructor(...n) {
      this.use(...n);
    }
    walkTokens(n, e) {
      let t = [];
      for (const a of n) switch (t = t.concat(e.call(this, a)), a.type) {
        case "table":
          {
            const s = a;
            for (const r of s.header) t = t.concat(this.walkTokens(r.tokens, e));
            for (const r of s.rows) for (const o of r) t = t.concat(this.walkTokens(o.tokens, e));
            break;
          }
        case "list":
          {
            const s = a;
            t = t.concat(this.walkTokens(s.items, e));
            break;
          }
        default:
          {
            const s = a;
            this.defaults.extensions?.childTokens?.[s.type] ? this.defaults.extensions.childTokens[s.type].forEach(r => {
              const o = s[r].flat(1 / 0);
              t = t.concat(this.walkTokens(o, e));
            }) : s.tokens && (t = t.concat(this.walkTokens(s.tokens, e)));
          }
      }
      return t;
    }
    use(...n) {
      const e = this.defaults.extensions || {
        renderers: {},
        childTokens: {}
      };
      return n.forEach(t => {
        const a = {
          ...t
        };
        if (a.async = this.defaults.async || a.async || !1, t.extensions && (t.extensions.forEach(s => {
          if (!s.name) throw new Error("extension name required");
          if ("renderer" in s) {
            const r = e.renderers[s.name];
            r ? e.renderers[s.name] = function (...o) {
              let i = s.renderer.apply(this, o);
              return i === !1 && (i = r.apply(this, o)), i;
            } : e.renderers[s.name] = s.renderer;
          }
          if ("tokenizer" in s) {
            if (!s.level || s.level !== "block" && s.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
            const r = e[s.level];
            r ? r.unshift(s.tokenizer) : e[s.level] = [s.tokenizer], s.start && (s.level === "block" ? e.startBlock ? e.startBlock.push(s.start) : e.startBlock = [s.start] : s.level === "inline" && (e.startInline ? e.startInline.push(s.start) : e.startInline = [s.start]));
          }
          "childTokens" in s && s.childTokens && (e.childTokens[s.name] = s.childTokens);
        }), a.extensions = e), t.renderer) {
          const s = this.defaults.renderer || new _Renderer(this.defaults);
          for (const r in t.renderer) {
            if (!(r in s)) throw new Error(`renderer '${r}' does not exist`);
            if (["options", "parser"].includes(r)) continue;
            const o = r,
              i = t.renderer[o],
              l = s[o];
            s[o] = (...c) => {
              let u = i.apply(s, c);
              return u === !1 && (u = l.apply(s, c)), u || "";
            };
          }
          a.renderer = s;
        }
        if (t.tokenizer) {
          const s = this.defaults.tokenizer || new _Tokenizer(this.defaults);
          for (const r in t.tokenizer) {
            if (!(r in s)) throw new Error(`tokenizer '${r}' does not exist`);
            if (["options", "rules", "lexer"].includes(r)) continue;
            const o = r,
              i = t.tokenizer[o],
              l = s[o];
            s[o] = (...c) => {
              let u = i.apply(s, c);
              return u === !1 && (u = l.apply(s, c)), u;
            };
          }
          a.tokenizer = s;
        }
        if (t.hooks) {
          const s = this.defaults.hooks || new _Hooks();
          for (const r in t.hooks) {
            if (!(r in s)) throw new Error(`hook '${r}' does not exist`);
            if (r === "options") continue;
            const o = r,
              i = t.hooks[o],
              l = s[o];
            _Hooks.passThroughHooks.has(r) ? s[o] = c => {
              if (this.defaults.async) return Promise.resolve(i.call(s, c)).then(m => l.call(s, m));
              const u = i.call(s, c);
              return l.call(s, u);
            } : s[o] = (...c) => {
              let u = i.apply(s, c);
              return u === !1 && (u = l.apply(s, c)), u;
            };
          }
          a.hooks = s;
        }
        if (t.walkTokens) {
          const s = this.defaults.walkTokens,
            r = t.walkTokens;
          a.walkTokens = function (o) {
            let i = [];
            return i.push(r.call(this, o)), s && (i = i.concat(s.call(this, o))), i;
          };
        }
        this.defaults = {
          ...this.defaults,
          ...a
        };
      }), this;
    }
    setOptions(n) {
      return this.defaults = {
        ...this.defaults,
        ...n
      }, this;
    }
    lexer(n, e) {
      return _Lexer.lex(n, e ?? this.defaults);
    }
    parser(n, e) {
      return _Parser.parse(n, e ?? this.defaults);
    }
    parseMarkdown(n, e) {
      return (a, s) => {
        const r = {
            ...s
          },
          o = {
            ...this.defaults,
            ...r
          },
          i = this.onError(!!o.silent, !!o.async);
        if (this.defaults.async === !0 && r.async === !1) return i(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof a > "u" || a === null) return i(new Error("marked(): input parameter is undefined or null"));
        if (typeof a != "string") return i(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(a) + ", string expected"));
        if (o.hooks && (o.hooks.options = o), o.async) return Promise.resolve(o.hooks ? o.hooks.preprocess(a) : a).then(l => n(l, o)).then(l => o.hooks ? o.hooks.processAllTokens(l) : l).then(l => o.walkTokens ? Promise.all(this.walkTokens(l, o.walkTokens)).then(() => l) : l).then(l => e(l, o)).then(l => o.hooks ? o.hooks.postprocess(l) : l).catch(i);
        try {
          o.hooks && (a = o.hooks.preprocess(a));
          let l = n(a, o);
          o.hooks && (l = o.hooks.processAllTokens(l)), o.walkTokens && this.walkTokens(l, o.walkTokens);
          let c = e(l, o);
          return o.hooks && (c = o.hooks.postprocess(c)), c;
        } catch (l) {
          return i(l);
        }
      };
    }
    onError(n, e) {
      return t => {
        if (t.message += `
Please report this to https://github.com/markedjs/marked.`, n) {
          const a = "<p>An error occurred:</p><pre>" + escape$1(t.message + "", !0) + "</pre>";
          return e ? Promise.resolve(a) : a;
        }
        if (e) return Promise.reject(t);
        throw t;
      };
    }
  },
  markedInstance = new Marked()