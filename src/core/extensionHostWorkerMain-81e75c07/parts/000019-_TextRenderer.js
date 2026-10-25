_TextRenderer = class {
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
  },
  _Parser3 = class mt {
    options;
    renderer;
    textRenderer;
    constructor(a) {
      this.options = a || _defaults, this.options.renderer = this.options.renderer || new _Renderer(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new _TextRenderer();
    }
    static parse(a, n) {
      return new mt(n).parse(a);
    }
    static parseInline(a, n) {
      return new mt(n).parseInline(a);
    }
    parse(a, n = !0) {
      let t = "";
      for (let s = 0; s < a.length; s++) {
        const r = a[s];
        if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[r.type]) {
          const i = r,
            l = this.options.extensions.renderers[i.type].call({
              parser: this
            }, i);
          if (l !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(i.type)) {
            t += l || "";
            continue;
          }
        }
        const o = r;
        switch (o.type) {
          case "space":
            {
              t += this.renderer.space(o);
              continue;
            }
          case "hr":
            {
              t += this.renderer.hr(o);
              continue;
            }
          case "heading":
            {
              t += this.renderer.heading(o);
              continue;
            }
          case "code":
            {
              t += this.renderer.code(o);
              continue;
            }
          case "table":
            {
              t += this.renderer.table(o);
              continue;
            }
          case "blockquote":
            {
              t += this.renderer.blockquote(o);
              continue;
            }
          case "list":
            {
              t += this.renderer.list(o);
              continue;
            }
          case "html":
            {
              t += this.renderer.html(o);
              continue;
            }
          case "paragraph":
            {
              t += this.renderer.paragraph(o);
              continue;
            }
          case "text":
            {
              let i = o,
                l = this.renderer.text(i);
              for (; s + 1 < a.length && a[s + 1].type === "text";) i = a[++s], l += `
` + this.renderer.text(i);
              n ? t += this.renderer.paragraph({
                type: "paragraph",
                raw: l,
                text: l,
                tokens: [{
                  type: "text",
                  raw: l,
                  text: l
                }]
              }) : t += l;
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
      return t;
    }
    parseInline(a, n) {
      n = n || this.renderer;
      let t = "";
      for (let s = 0; s < a.length; s++) {
        const r = a[s];
        if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[r.type]) {
          const i = this.options.extensions.renderers[r.type].call({
            parser: this
          }, r);
          if (i !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(r.type)) {
            t += i || "";
            continue;
          }
        }
        const o = r;
        switch (o.type) {
          case "escape":
            {
              t += n.text(o);
              break;
            }
          case "html":
            {
              t += n.html(o);
              break;
            }
          case "link":
            {
              t += n.link(o);
              break;
            }
          case "image":
            {
              t += n.image(o);
              break;
            }
          case "strong":
            {
              t += n.strong(o);
              break;
            }
          case "em":
            {
              t += n.em(o);
              break;
            }
          case "codespan":
            {
              t += n.codespan(o);
              break;
            }
          case "br":
            {
              t += n.br(o);
              break;
            }
          case "del":
            {
              t += n.del(o);
              break;
            }
          case "text":
            {
              t += n.text(o);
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
      return t;
    }
  },
  _Hooks = class {
    options;
    constructor(e) {
      this.options = e || _defaults;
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
  },
  Marked = class {
    defaults = _getDefaults();
    options = this.setOptions;
    parse = this.parseMarkdown(_Lexer.lex, _Parser3.parse);
    parseInline = this.parseMarkdown(_Lexer.lexInline, _Parser3.parseInline);
    Parser = _Parser3;
    Renderer = _Renderer;
    TextRenderer = _TextRenderer;
    Lexer = _Lexer;
    Tokenizer = _Tokenizer;
    Hooks = _Hooks;
    constructor(...e) {
      this.use(...e);
    }
    walkTokens(e, a) {
      let n = [];
      for (const t of e) switch (n = n.concat(a.call(this, t)), t.type) {
        case "table":
          {
            const s = t;
            for (const r of s.header) n = n.concat(this.walkTokens(r.tokens, a));
            for (const r of s.rows) for (const o of r) n = n.concat(this.walkTokens(o.tokens, a));
            break;
          }
        case "list":
          {
            const s = t;
            n = n.concat(this.walkTokens(s.items, a));
            break;
          }
        default:
          {
            const s = t;
            this.defaults.extensions?.childTokens?.[s.type] ? this.defaults.extensions.childTokens[s.type].forEach(r => {
              const o = s[r].flat(1 / 0);
              n = n.concat(this.walkTokens(o, a));
            }) : s.tokens && (n = n.concat(this.walkTokens(s.tokens, a)));
          }
      }
      return n;
    }
    use(...e) {
      const a = this.defaults.extensions || {
        renderers: {},
        childTokens: {}
      };
      return e.forEach(n => {
        const t = {
          ...n
        };
        if (t.async = this.defaults.async || t.async || !1, n.extensions && (n.extensions.forEach(s => {
          if (!s.name) throw new Error("extension name required");
          if ("renderer" in s) {
            const r = a.renderers[s.name];
            r ? a.renderers[s.name] = function (...o) {
              let i = s.renderer.apply(this, o);
              return i === !1 && (i = r.apply(this, o)), i;
            } : a.renderers[s.name] = s.renderer;
          }
          if ("tokenizer" in s) {
            if (!s.level || s.level !== "block" && s.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
            const r = a[s.level];
            r ? r.unshift(s.tokenizer) : a[s.level] = [s.tokenizer], s.start && (s.level === "block" ? a.startBlock ? a.startBlock.push(s.start) : a.startBlock = [s.start] : s.level === "inline" && (a.startInline ? a.startInline.push(s.start) : a.startInline = [s.start]));
          }
          "childTokens" in s && s.childTokens && (a.childTokens[s.name] = s.childTokens);
        }), t.extensions = a), n.renderer) {
          const s = this.defaults.renderer || new _Renderer(this.defaults);
          for (const r in n.renderer) {
            if (!(r in s)) throw new Error(`renderer '${r}' does not exist`);
            if (["options", "parser"].includes(r)) continue;
            const o = r,
              i = n.renderer[o],
              l = s[o];
            s[o] = (...m) => {
              let d = i.apply(s, m);
              return d === !1 && (d = l.apply(s, m)), d || "";
            };
          }
          t.renderer = s;
        }
        if (n.tokenizer) {
          const s = this.defaults.tokenizer || new _Tokenizer(this.defaults);
          for (const r in n.tokenizer) {
            if (!(r in s)) throw new Error(`tokenizer '${r}' does not exist`);
            if (["options", "rules", "lexer"].includes(r)) continue;
            const o = r,
              i = n.tokenizer[o],
              l = s[o];
            s[o] = (...m) => {
              let d = i.apply(s, m);
              return d === !1 && (d = l.apply(s, m)), d;
            };
          }
          t.tokenizer = s;
        }
        if (n.hooks) {
          const s = this.defaults.hooks || new _Hooks();
          for (const r in n.hooks) {
            if (!(r in s)) throw new Error(`hook '${r}' does not exist`);
            if (r === "options") continue;
            const o = r,
              i = n.hooks[o],
              l = s[o];
            _Hooks.passThroughHooks.has(r) ? s[o] = m => {
              if (this.defaults.async) return Promise.resolve(i.call(s, m)).then(c => l.call(s, c));
              const d = i.call(s, m);
              return l.call(s, d);
            } : s[o] = (...m) => {
              let d = i.apply(s, m);
              return d === !1 && (d = l.apply(s, m)), d;
            };
          }
          t.hooks = s;
        }
        if (n.walkTokens) {
          const s = this.defaults.walkTokens,
            r = n.walkTokens;
          t.walkTokens = function (o) {
            let i = [];
            return i.push(r.call(this, o)), s && (i = i.concat(s.call(this, o))), i;
          };
        }
        this.defaults = {
          ...this.defaults,
          ...t
        };
      }), this;
    }
    setOptions(e) {
      return this.defaults = {
        ...this.defaults,
        ...e
      }, this;
    }
    lexer(e, a) {
      return _Lexer.lex(e, a ?? this.defaults);
    }
    parser(e, a) {
      return _Parser3.parse(e, a ?? this.defaults);
    }
    parseMarkdown(e, a) {
      return (t, s) => {
        const r = {
            ...s
          },
          o = {
            ...this.defaults,
            ...r
          },
          i = this.onError(!!o.silent, !!o.async);
        if (this.defaults.async === !0 && r.async === !1) return i(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof t > "u" || t === null) return i(new Error("marked(): input parameter is undefined or null"));
        if (typeof t != "string") return i(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
        if (o.hooks && (o.hooks.options = o), o.async) return Promise.resolve(o.hooks ? o.hooks.preprocess(t) : t).then(l => e(l, o)).then(l => o.hooks ? o.hooks.processAllTokens(l) : l).then(l => o.walkTokens ? Promise.all(this.walkTokens(l, o.walkTokens)).then(() => l) : l).then(l => a(l, o)).then(l => o.hooks ? o.hooks.postprocess(l) : l).catch(i);
        try {
          o.hooks && (t = o.hooks.preprocess(t));
          let l = e(t, o);
          o.hooks && (l = o.hooks.processAllTokens(l)), o.walkTokens && this.walkTokens(l, o.walkTokens);
          let m = a(l, o);
          return o.hooks && (m = o.hooks.postprocess(m)), m;
        } catch (l) {
          return i(l);
        }
      };
    }
    onError(e, a) {
      return n => {
        if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
          const t = "<p>An error occurred:</p><pre>" + escape$1(n.message + "", !0) + "</pre>";
          return a ? Promise.resolve(t) : t;
        }
        if (a) return Promise.reject(n);
        throw n;
      };
    }
  },
  markedInstance = new Marked()