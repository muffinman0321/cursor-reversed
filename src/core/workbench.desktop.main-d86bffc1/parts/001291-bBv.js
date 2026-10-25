function bBv(e, t) {
  const i = t.split(`
`).flatMap(r => [r, ""]).map(r => `${e}${r}`).join(`
`);
  return i.slice(0, i.length - 1);
}
function yBv(e, t) {
  const n = [];
  return Array.from(e.keys()).forEach(i => {
    t.has(i) || n.push(i);
  }), n;
}
function SBv(e, t) {
  const n = [];
  return Array.from(t.entries()).forEach(([i, r]) => {
    e.has(i) || n.push({
      type: i,
      mark: r
    });
  }), n;
}
function kBv(e, t, n, i) {
  const r = !n,
    s = n && n.type === "text" && (!n.marks || n.marks.length === 0),
    o = n && n.type === "text" && n.marks && !i(t, new Map(n.marks.map(c => [c.type, c]))),
    a = [];
  if (r || s || o) if (n && n.type === "text" && n.marks) {
    const c = new Map(n.marks.map(l => [l.type, l]));
    Array.from(e.keys()).forEach(l => {
      c.has(l) || a.push(l);
    });
  } else (r || s) && a.push(...Array.from(e.keys()));
  return a;
}
function wBv(e, t) {
  let n = "";
  return Array.from(e.keys()).reverse().forEach(i => {
    const r = e.get(i),
      s = t(i, r);
    s && (n = s + n);
  }), e.clear(), n;
}
function CBv(e, t, n) {
  let i = "";
  return Array.from(e.entries()).forEach(([r, s]) => {
    const o = n(r, s);
    o && (i += o), t.set(r, s);
  }), i;
}
function v$s(e) {
  const n = (e.raw || e.text || "").match(/^(\s*)[-+*]\s+\[([ xX])\]\s+/);
  return n ? {
    isTask: !0,
    checked: n[2].toLowerCase() === "x",
    indentLevel: n[1].length
  } : {
    isTask: !1,
    indentLevel: 0
  };
}
function TUi(e, t) {
  return typeof e != "string" ? "json" : t;
}
var _$s,
  b$s,
  SAu,
  kAu = W({
    "index.js"() {
      I(), D_(), _Bv(), _$s = class {
        constructor(e) {
          this.baseExtensions = [], this.extensions = [], this.lastParseResult = null;
          var t, n, i, r, s;
          this.markedInstance = (t = e?.marked) != null ? t : new f$s(), this.lexer = new this.markedInstance.Lexer(this.markedInstance.defaults), this.indentStyle = (i = (n = e?.indentation) == null ? void 0 : n.style) != null ? i : "space", this.indentSize = (s = (r = e?.indentation) == null ? void 0 : r.size) != null ? s : 2, this.baseExtensions = e?.extensions || [], e?.markedOptions && typeof this.markedInstance.setOptions == "function" && this.markedInstance.setOptions(e.markedOptions), this.registry = new Map(), this.nodeTypeRegistry = new Map(), e?.extensions && (this.baseExtensions = e.extensions, Hxi(e.extensions).forEach(a => this.registerExtension(a, !1))), this.lexer = new this.markedInstance.Lexer(this.markedInstance.defaults);
        }
        get instance() {
          return this.markedInstance;
        }
        get indentCharacter() {
          return this.indentStyle === "space" ? " " : "	";
        }
        get indentString() {
          return this.indentCharacter.repeat(this.indentSize);
        }
        hasMarked() {
          return !!this.markedInstance;
        }
        registerExtension(e, t = !0) {
          var n, i;
          this.extensions.push(e);
          const r = e.name,
            s = Kf(e, "markdownTokenName") || r,
            o = Kf(e, "parseMarkdown"),
            a = Kf(e, "renderMarkdown"),
            c = Kf(e, "markdownTokenizer"),
            l = (n = Kf(e, "markdownOptions")) != null ? n : null,
            u = (i = l?.indentsContent) != null ? i : !1,
            h = {
              tokenName: s,
              nodeName: r,
              parseMarkdown: o,
              renderMarkdown: a,
              isIndenting: u,
              tokenizer: c
            };
          if (s && o) {
            const p = this.registry.get(s) || [];
            p.push(h), this.registry.set(s, p);
          }
          if (a) {
            const p = this.nodeTypeRegistry.get(r) || [];
            p.push(h), this.nodeTypeRegistry.set(r, p);
          }
          c && this.hasMarked() && (this.registerTokenizer(c), t && (this.lexer = new this.markedInstance.Lexer(this.markedInstance.defaults)));
        }
        registerTokenizer(e) {
          if (!this.hasMarked()) return;
          const {
              name: t,
              start: n,
              level: i = "inline",
              tokenize: r
            } = e,
            a = {
              inlineTokens: u => this.lexer.inlineTokens(u),
              blockTokens: u => this.lexer.blockTokens(u)
            };
          let c;
          n ? c = typeof n == "function" ? n : u => u.indexOf(n) : c = u => {
            const h = r(u, [], a);
            return h && h.raw ? u.indexOf(h.raw) : -1;
          };
          const l = {
            name: t,
            level: i,
            start: c,
            tokenizer: (u, h) => {
              const p = r(u, h, a);
              if (p && p.type) return {
                ...p,
                type: p.type || t,
                raw: p.raw || "",
                tokens: p.tokens || []
              };
            },
            childTokens: []
          };
          this.markedInstance.use({
            extensions: [l]
          });
        }
        getHandlersForToken(e) {
          try {
            return this.registry.get(e) || [];
          } catch {
            return [];
          }
        }
        getHandlerForToken(e) {
          const t = this.getHandlersForToken(e);
          if (t.length > 0) return t[0];
          const n = this.getHandlersForNodeType(e);
          return n.length > 0 ? n[0] : void 0;
        }
        getHandlersForNodeType(e) {
          try {
            return this.nodeTypeRegistry.get(e) || [];
          } catch {
            return [];
          }
        }
        serialize(e) {
          return e ? Array.isArray(e) ? this.renderNodes(e, e) : this.renderNodes(e, e) : "";
        }
        parse(e) {
          if (!this.hasMarked()) throw new Error("No marked instance available for parsing");
          const t = this.markedInstance.lexer(e);
          return {
            type: "doc",
            content: this.parseTokens(t)
          };
        }
        parseTokens(e) {
          return e.map(t => this.parseToken(t)).filter(t => t !== null).flatMap(t => Array.isArray(t) ? t : [t]);
        }
        parseToken(e) {
          if (!e.type) return null;
          if (e.type === "list") return this.parseListToken(e);
          const t = this.getHandlersForToken(e.type),
            n = this.createParseHelpers();
          if (t.find(r => {
            if (!r.parseMarkdown) return !1;
            const s = r.parseMarkdown(e, n),
              o = this.normalizeParseResult(s);
            return o && (!Array.isArray(o) || o.length > 0) ? (this.lastParseResult = o, !0) : !1;
          }) && this.lastParseResult) {
            const r = this.lastParseResult;
            return this.lastParseResult = null, r;
          }
          return this.parseFallbackToken(e);
        }
        parseListToken(e) {
          if (!e.items || e.items.length === 0) return this.parseTokenWithHandlers(e);
          const t = e.items.some(a => v$s(a).isTask),
            n = e.items.some(a => !v$s(a).isTask);
          if (!t || !n || this.getHandlersForToken("taskList").length === 0) return this.parseTokenWithHandlers(e);
          const i = [];
          let r = [],
            s = null;
          for (let a = 0; a < e.items.length; a += 1) {
            const c = e.items[a],
              {
                isTask: l,
                checked: u,
                indentLevel: h
              } = v$s(c);
            let p = c;
            if (l) {
              const v = (c.raw || c.text || "").split(`
`),
                b = v[0].match(/^\s*[-+*]\s+\[([ xX])\]\s+(.*)$/),
                y = b ? b[2] : "";
              let w = [];
              if (v.length > 1 && v.slice(1).join(`
`).trim()) {
                const x = v.slice(1),
                  A = x.filter(M => M.trim());
                if (A.length > 0) {
                  const M = Math.min(...A.map(O => O.length - O.trimStart().length)),
                    L = x.map(O => O.trim() ? O.slice(M) : "").join(`
`).trim();
                  L && (w = this.markedInstance.lexer(`${L}
`));
                }
              }
              p = {
                type: "taskItem",
                raw: "",
                mainContent: y,
                indentLevel: h,
                checked: u ?? !1,
                text: y,
                tokens: this.lexer.inlineTokens(y),
                nestedTokens: w
              };
            }
            const g = l ? "taskList" : "list";
            s !== g ? (r.length > 0 && i.push({
              type: s,
              items: r
            }), r = [p], s = g) : r.push(p);
          }
          r.length > 0 && i.push({
            type: s,
            items: r
          });
          const o = [];
          for (let a = 0; a < i.length; a += 1) {
            const c = i[a],
              l = {
                ...e,
                type: c.type,
                items: c.items
              },
              u = this.parseToken(l);
            u && (Array.isArray(u) ? o.push(...u) : o.push(u));
          }
          return o.length > 0 ? o : null;
        }
        parseTokenWithHandlers(e) {
          if (!e.type) return null;
          const t = this.getHandlersForToken(e.type),
            n = this.createParseHelpers();
          if (t.find(r => {
            if (!r.parseMarkdown) return !1;
            const s = r.parseMarkdown(e, n),
              o = this.normalizeParseResult(s);
            return o && (!Array.isArray(o) || o.length > 0) ? (this.lastParseResult = o, !0) : !1;
          }) && this.lastParseResult) {
            const r = this.lastParseResult;
            return this.lastParseResult = null, r;
          }
          return this.parseFallbackToken(e);
        }
        createParseHelpers() {
          return {
            parseInline: e => this.parseInlineTokens(e),
            parseChildren: e => this.parseTokens(e),
            createTextNode: (e, t) => ({
              type: "text",
              text: e,
              marks: t || void 0
            }),
            createNode: (e, t, n) => {
              const i = {
                type: e,
                attrs: t || void 0,
                content: n || void 0
              };
              return (!t || Object.keys(t).length === 0) && delete i.attrs, i;
            },
            applyMark: (e, t, n) => ({
              mark: e,
              content: t,
              attrs: n && Object.keys(n).length > 0 ? n : void 0
            })
          };
        }
        escapeRegex(e) {
          return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }
        parseInlineTokens(e) {
          var t, n, i, r;
          const s = [];
          for (let o = 0; o < e.length; o += 1) {
            const a = e[o];
            if (a.type === "text") s.push({
              type: "text",
              text: a.text || ""
            });else if (a.type === "html") {
              const c = ((n = (t = a.raw) != null ? t : a.text) != null ? n : "").toString(),
                l = /^<\/[\s]*[\w-]+/i.test(c),
                u = c.match(/^<[\s]*([\w-]+)(\s|>|\/|$)/i);
              if (!l && u && !/\/>$/.test(c)) {
                const p = u[1],
                  g = this.escapeRegex(p),
                  f = new RegExp(`^<\\/\\s*${g}\\b`, "i");
                let v = -1;
                const b = [c];
                for (let y = o + 1; y < e.length; y += 1) {
                  const w = e[y],
                    E = ((r = (i = w.raw) != null ? i : w.text) != null ? r : "").toString();
                  if (b.push(E), w.type === "html" && f.test(E)) {
                    v = y;
                    break;
                  }
                }
                if (v !== -1) {
                  const y = b.join(""),
                    w = {
                      type: "html",
                      raw: y,
                      text: y,
                      block: !1
                    },
                    E = this.parseHTMLToken(w);
                  if (E) {
                    const x = this.normalizeParseResult(E);
                    Array.isArray(x) ? s.push(...x) : x && s.push(x);
                  }
                  o = v;
                  continue;
                }
              }
              const h = this.parseHTMLToken(a);
              if (h) {
                const p = this.normalizeParseResult(h);
                Array.isArray(p) ? s.push(...p) : p && s.push(p);
              }
            } else if (a.type) {
              const c = this.getHandlerForToken(a.type);
              if (c && c.parseMarkdown) {
                const l = this.createParseHelpers(),
                  u = c.parseMarkdown(a, l);
                if (this.isMarkResult(u)) {
                  const h = this.applyMarkToContent(u.mark, u.content, u.attrs);
                  s.push(...h);
                } else {
                  const h = this.normalizeParseResult(u);
                  Array.isArray(h) ? s.push(...h) : h && s.push(h);
                }
              } else a.tokens && s.push(...this.parseInlineTokens(a.tokens));
            }
          }
          return s;
        }
        applyMarkToContent(e, t, n) {
          return t.map(i => {
            if (i.type === "text") {
              const r = i.marks || [],
                s = n ? {
                  type: e,
                  attrs: n
                } : {
                  type: e
                };
              return {
                ...i,
                marks: [...r, s]
              };
            }
            return {
              ...i,
              content: i.content ? this.applyMarkToContent(e, i.content, n) : void 0
            };
          });
        }
        isMarkResult(e) {
          return e && typeof e == "object" && "mark" in e;
        }
        normalizeParseResult(e) {
          return e ? this.isMarkResult(e) ? e.content : e : null;
        }
        parseFallbackToken(e) {
          switch (e.type) {
            case "paragraph":
              return {
                type: "paragraph",
                content: e.tokens ? this.parseInlineTokens(e.tokens) : []
              };
            case "heading":
              return {
                type: "heading",
                attrs: {
                  level: e.depth || 1
                },
                content: e.tokens ? this.parseInlineTokens(e.tokens) : []
              };
            case "text":
              return {
                type: "text",
                text: e.text || ""
              };
            case "html":
              return this.parseHTMLToken(e);
            case "space":
              return null;
            default:
              return e.tokens ? this.parseTokens(e.tokens) : null;
          }
        }
        parseHTMLToken(e) {
          const t = e.text || e.raw || "";
          if (!t.trim()) return null;
          try {
            const n = jrf(t, this.baseExtensions);
            return n.type === "doc" && n.content ? e.block ? n.content : n.content.length === 1 && n.content[0].type === "paragraph" && n.content[0].content ? n.content[0].content : n.content : n;
          } catch (n) {
            throw new Error(`Failed to parse HTML in markdown: ${n}`);
          }
        }
        renderNodeToMarkdown(e, t, n = 0, i = 0) {
          var r;
          if (e.type === "text") return e.text || "";
          if (!e.type) return "";
          const s = this.getHandlerForToken(e.type);
          if (!s) return "";
          const o = {
              renderChildren: (l, u) => {
                const h = s.isIndenting ? i + 1 : i;
                return !Array.isArray(l) && l.content ? this.renderNodes(l.content, e, u || "", n, h) : this.renderNodes(l, e, u || "", n, h);
              },
              indent: l => this.indentString + l,
              wrapInBlock: bBv
            },
            a = {
              index: n,
              level: i,
              parentType: t?.type,
              meta: {}
            };
          return ((r = s.renderMarkdown) == null ? void 0 : r.call(s, e, o, a)) || "";
        }
        renderNodes(e, t, n = "", i = 0, r = 0) {
          return Array.isArray(e) ? this.renderNodesWithMarkBoundaries(e, t, n, r) : e.type ? this.renderNodeToMarkdown(e, t, i, r) : "";
        }
        renderNodesWithMarkBoundaries(e, t, n = "", i = 0) {
          const r = [],
            s = new Map();
          return e.forEach((o, a) => {
            const c = a < e.length - 1 ? e[a + 1] : null;
            if (o.type) if (o.type === "text") {
              let l = o.text || "";
              const u = new Map((o.marks || []).map(b => [b.type, b])),
                h = yBv(s, u),
                p = SBv(s, u);
              h.forEach(b => {
                const y = s.get(b),
                  w = this.getMarkClosing(b, y);
                w && (l += w), s.delete(b);
              });
              let g = "";
              if (p.length > 0) {
                const b = l.match(/^(\s+)/);
                b && (g = b[1], l = l.slice(g.length));
              }
              p.forEach(({
                type: b,
                mark: y
              }) => {
                const w = this.getMarkOpening(b, y);
                w && (l = w + l), s.set(b, y);
              }), l = g + l;
              const f = kBv(s, u, c, this.markSetsEqual.bind(this));
              let v = "";
              if (f.length > 0) {
                const b = l.match(/(\s+)$/);
                b && (v = b[1], l = l.slice(0, -v.length));
              }
              f.forEach(b => {
                const y = s.get(b),
                  w = this.getMarkClosing(b, y);
                w && (l += w), s.delete(b);
              }), l += v, r.push(l);
            } else {
              const l = new Map(s),
                u = wBv(s, this.getMarkClosing.bind(this)),
                h = this.renderNodeToMarkdown(o, t, a, i),
                p = o.type === "hardBreak" ? "" : CBv(l, s, this.getMarkOpening.bind(this));
              r.push(u + h + p);
            }
          }), r.join(n);
        }
        getMarkOpening(e, t) {
          const n = this.getHandlersForNodeType(e),
            i = n.length > 0 ? n[0] : void 0;
          if (!i || !i.renderMarkdown) return "";
          const r = "\uE000__TIPTAP_MARKDOWN_PLACEHOLDER__\uE001",
            s = {
              type: e,
              attrs: t.attrs || {},
              content: [{
                type: "text",
                text: r
              }]
            };
          try {
            const o = i.renderMarkdown(s, {
                renderChildren: () => r,
                indent: c => c,
                wrapInBlock: (c, l) => c + l
              }, {
                index: 0,
                level: 0,
                parentType: "text",
                meta: {}
              }),
              a = o.indexOf(r);
            return a >= 0 ? o.substring(0, a) : "";
          } catch (o) {
            throw new Error(`Failed to get mark opening for ${e}: ${o}`);
          }
        }
        getMarkClosing(e, t) {
          const n = this.getHandlersForNodeType(e),
            i = n.length > 0 ? n[0] : void 0;
          if (!i || !i.renderMarkdown) return "";
          const r = "\uE000__TIPTAP_MARKDOWN_PLACEHOLDER__\uE001",
            s = {
              type: e,
              attrs: t.attrs || {},
              content: [{
                type: "text",
                text: r
              }]
            };
          try {
            const o = i.renderMarkdown(s, {
                renderChildren: () => r,
                indent: l => l,
                wrapInBlock: (l, u) => l + u
              }, {
                index: 0,
                level: 0,
                parentType: "text",
                meta: {}
              }),
              a = o.indexOf(r),
              c = a + r.length;
            return a >= 0 ? o.substring(c) : "";
          } catch (o) {
            throw new Error(`Failed to get mark closing for ${e}: ${o}`);
          }
        }
        markSetsEqual(e, t) {
          return e.size !== t.size ? !1 : Array.from(e.keys()).every(n => t.has(n));
        }
      }, b$s = _$s, SAu = SS.create({
        name: "markdown",
        addOptions() {
          return {
            indentation: {
              style: "space",
              size: 2
            },
            marked: void 0,
            markedOptions: {}
          };
        },
        addCommands() {
          return {
            setContent: (e, t) => {
              if (!t?.contentType || TUi(e, t?.contentType) !== "markdown" || !this.editor.markdown) return Qve.setContent(e, t);
              const i = this.editor.markdown.parse(e);
              return Qve.setContent(i, t);
            },
            insertContent: (e, t) => {
              if (!t?.contentType || TUi(e, t?.contentType) !== "markdown" || !this.editor.markdown) return Qve.insertContent(e, t);
              const i = this.editor.markdown.parse(e);
              return Qve.insertContent(i, t);
            },
            insertContentAt: (e, t, n) => {
              if (!n?.contentType || TUi(t, n?.contentType) !== "markdown" || !this.editor.markdown) return Qve.insertContentAt(e, t, n);
              const r = this.editor.markdown.parse(t);
              return Qve.insertContentAt(e, r, n);
            }
          };
        },
        addStorage() {
          return {
            manager: new b$s({
              indentation: this.options.indentation,
              marked: this.options.marked,
              markedOptions: this.options.markedOptions,
              extensions: []
            })
          };
        },
        onBeforeCreate() {
          if (this.editor.markdown) {
            console.error("[tiptap][markdown]: There is already a `markdown` property on the editor instance. This might lead to unexpected behavior.");
            return;
          }
          if (this.storage.manager = new b$s({
            indentation: this.options.indentation,
            marked: this.options.marked,
            markedOptions: this.options.markedOptions,
            extensions: this.editor.extensionManager.baseExtensions
          }), this.editor.markdown = this.storage.manager, this.editor.getMarkdown = () => this.storage.manager.serialize(this.editor.getJSON()), !this.editor.options.contentType || TUi(this.editor.options.content, this.editor.options.contentType) !== "markdown") return;
          if (!this.editor.markdown) throw new Error('[tiptap][markdown]: The `contentType` option is set to "markdown", but the Markdown extension is not added to the editor. Please add the Markdown extension to use this feature.');
          if (this.editor.options.content === void 0 || typeof this.editor.options.content != "string") throw new Error('[tiptap][markdown]: The `contentType` option is set to "markdown", but the initial content is not a string. Please provide the initial content as a markdown string.');
          const t = this.editor.markdown.parse(this.editor.options.content);
          this.editor.options.content = t;
        }
      });
    }
  });
function TBv() {
  const e = [],
    t = [],
    n = [],
    i = [],
    r = {
      ...y$s.defaults,
      extensions: {
        block: e,
        inline: t,
        startBlock: n,
        startInline: i,
        childTokens: {},
        renderers: {}
      }
    },
    s = y$s.Lexer;
  let o = 0;
  class a extends s {
    constructor() {
      super(r);
    }
    inlineTokens(h, p) {
      o += 1;
      try {
        const g = super.inlineTokens(h, p);
        if (o > 1) for (let f = 0; f < g.length; f += 1) {
          const v = g[f];
          EUi in v && v[EUi] === !0 && (g[f] = {
            type: "text",
            raw: v.raw,
            text: v.raw
          });
        }
        return g;
      } finally {
        o -= 1;
      }
    }
  }
  return {
    Lexer: a,
    lexer: u => new a().lex(u),
    use: (...u) => {
      for (const h of u) {
        const {
          extensions: p,
          ...g
        } = h;
        if (Object.keys(g).length > 0 || p === void 0 || p === null) throw new Error("Editor-scoped marked only supports tokenizer extensions.");
        for (const f of p) {
          if (!("tokenizer" in f) || "renderer" in f) throw new Error("Editor-scoped marked only supports tokenizer extensions.");
          const v = f.level === "block";
          (v ? e : t).unshift(f.tokenizer), f.start && (v ? n : i).push(f.start);
        }
      }
    },
    defaults: r
  };
}
var y$s,
  EUi,
  wAu = W({
    "editorScopedMarked.js"() {
      "use strict";

      I(), kAu(), y$s = new _$s().instance, EUi = "textInsideMarks";
    }
  });
function IUi(e) {
  const t = e?.latex;
  return `\\(${typeof t == "string" ? t : ""}\\)`;
}
function EBv(e) {
  if (e.type !== sHt) return;
  const t = IUi(e.attrs);
  return e.marks && e.marks.length > 0 ? {
    type: "text",
    text: t,
    marks: e.marks
  } : {
    type: "text",
    text: t
  };
}
var sHt,
  CAu = W({
    "mathInlineSource.js"() {
      "use strict";

      I(), sHt = "mathInline";
    }
  });
import { jsx as TAu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as IBv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as xBv, useRef as ABv, useLayoutEffect as RBv } from "./react-runtime/react/esm-index-production.js";
function xUi(e) {
  return e === "brackets" ? "brackets" : "dollars";
}
function MBv(e) {
  const t = e.indexOf(`

`),
    n = t === -1 ? e : e.slice(0, t + 1),
    i = IAu.exec(n);
  return i === null ? -1 : i.index + 1;
}
function DBv(e) {
  for (const {
    delimiter: t,
    pattern: n
  } of EAu) {
    const i = n.exec(e);
    if (i) return {
      type: "mathBlock",
      raw: i[0],
      text: i[1].trim(),
      delimiter: t
    };
  }
}
function PBv(e) {
  if (!e.startsWith("\\(")) return;
  const t = e.indexOf("\\)", 2),
    n = t === -1 ? "" : e.slice(2, t);
  if (n.trim() !== "") return {
    type: sHt,
    raw: e.slice(0, t + 2),
    text: n,
    [EUi]: !0
  };
}
function oHt(e) {
  const t = e?.latex;
  return typeof t == "string" ? t : "";
}
function S$s(e) {
  const t = oHt(e);
  return xUi(e?.delimiter) === "brackets" ? `\\[
${t}
\\]` : `$$
${t}
$$`;
}
function LBv() {
  return {
    name: "mathBlock",
    extensions: [AAu, RAu]
  };
}
var EAu,
  IAu,
  xAu,
  AAu,
  RAu,
  NBv = W({
    "MathBlockPlugin.js"() {
      "use strict";

      I(), D_(), D0e(), eMs(), wAu(), CAu(), EAu = [{
        delimiter: "dollars",
        pattern: /^\$\$((?:(?!\$\$)[\s\S])*?)\$\$[ \t]*(?:\n|$)/
      }, {
        delimiter: "brackets",
        pattern: /^\\\[((?:(?!\\\]|\n[ \t]*\n)[\s\S])*?)\\\][ \t]*(?:\n|$)/
      }], IAu = /\n(?:\$\$|\\\[)/, xAu = xBv(function (t) {
        const n = IBv(9),
          {
            node: i,
            selected: r
          } = t;
        let s;
        n[0] !== i.attrs ? (s = oHt(i.attrs), n[0] = i.attrs, n[1] = s) : s = n[1];
        const o = s,
          a = ABv(null);
        let c, l;
        n[2] !== o ? (c = () => {
          const f = a.current;
          f && o8t.render(o, f, {
            displayMode: !0,
            throwOnError: !1
          });
        }, l = [o], n[2] = o, n[3] = c, n[4] = l) : (c = n[3], l = n[4]), RBv(c, l);
        let u;
        n[5] === Symbol.for("react.memo_cache_sentinel") ? (u = {
          0: {
            className: "ui-1043rbw ui-w2csxc"
          },
          1: {
            className: "ui-1043rbw ui-w2csxc ui-g9z2os"
          }
        }, n[5] = u) : u = n[5];
        const h = u[!!r << 0];
        let p;
        n[6] === Symbol.for("react.memo_cache_sentinel") ? (p = TAu("div", {
          ref: a
        }), n[6] = p) : p = n[6];
        let g;
        return n[7] !== h ? (g = TAu(f_t, {
          ...h,
          "data-type": "math-block",
          children: p
        }), n[7] = h, n[8] = g) : g = n[8], g;
      }), AAu = k2.create({
        name: "mathBlock",
        group: "block",
        atom: !0,
        selectable: !0,
        draggable: !1,
        addAttributes() {
          return {
            latex: {
              default: "",
              parseHTML: e => e.getAttribute("data-latex") ?? e.textContent ?? "",
              renderHTML: e => ({
                "data-latex": oHt(e)
              })
            },
            delimiter: {
              default: "dollars",
              parseHTML: e => xUi(e.getAttribute("data-delimiter")),
              renderHTML: e => ({
                "data-delimiter": xUi(e.delimiter)
              })
            }
          };
        },
        parseHTML() {
          return [{
            tag: 'div[data-type="math-block"]'
          }];
        },
        renderHTML({
          node: e,
          HTMLAttributes: t
        }) {
          return ["div", t0(t, {
            "data-type": "math-block"
          }), S$s(e.attrs)];
        },
        renderText({
          node: e
        }) {
          return S$s(e.attrs);
        },
        markdownTokenizer: {
          name: "mathBlock",
          level: "block",
          start: MBv,
          tokenize: DBv
        },
        parseMarkdown(e, t) {
          return t.createNode("mathBlock", {
            latex: e.text ?? "",
            delimiter: xUi(e.delimiter)
          });
        },
        renderMarkdown(e) {
          return S$s(e.attrs);
        },
        addNodeView() {
          return Y6t(xAu);
        }
      }), RAu = k2.create({
        name: sHt,
        group: "inline",
        inline: !0,
        atom: !0,
        selectable: !0,
        draggable: !1,
        addAttributes() {
          return {
            latex: {
              default: "",
              parseHTML: e => e.getAttribute("data-latex") ?? e.textContent ?? "",
              renderHTML: e => ({
                "data-latex": oHt(e)
              })
            }
          };
        },
        parseHTML() {
          return [{
            tag: 'span[data-type="math-inline"]'
          }];
        },
        renderHTML({
          node: e,
          HTMLAttributes: t
        }) {
          return ["span", t0(t, {
            "data-type": "math-inline"
          }), IUi(e.attrs)];
        },
        renderText({
          node: e
        }) {
          return IUi(e.attrs);
        },
        markdownTokenizer: {
          name: sHt,
          level: "inline",
          start: e => e.indexOf("\\("),
          tokenize: PBv
        },
        parseMarkdown(e, t) {
          return t.createNode(sHt, {
            latex: e.text ?? ""
          });
        },
        renderMarkdown(e) {
          return IUi(e.attrs);
        },
        addNodeView() {
          return ({
            node: e,
            view: t
          }) => {
            const n = t.dom.ownerDocument.createElement("span");
            n.setAttribute("data-type", "math-inline");
            let i = oHt(e.attrs);
            const r = () => {
              o8t.render(i, n, {
                displayMode: !1,
                throwOnError: !1
              });
            };
            return r(), {
              dom: n,
              update: s => {
                if (s.type !== e.type) return !1;
                const o = oHt(s.attrs);
                return o !== i && (i = o, r()), !0;
              }
            };
          };
        }
      });
    }
  });
import { jsx as OBv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as FBv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as BBv, useContext as UBv } from "./react-runtime/react/esm-index-production.js";
function $Bv(e) {
  const t = UBv(ZMn);
  if (!t) throw new Error(`${e} must be used within RichTextEditor`);
  return t;
}
function HBv(e) {
  const t = FBv(7),
    {
      editor: n,
      isStreaming: i,
      editable: r,
      children: s
    } = e;
  let o;
  t[0] !== r || t[1] !== n || t[2] !== i ? (o = {
    editor: n,
    isStreaming: i,
    editable: r
  }, t[0] = r, t[1] = n, t[2] = i, t[3] = o) : o = t[3];
  const a = o;
  let c;
  return t[4] !== s || t[5] !== a ? (c = OBv(ZMn.Provider, {
    value: a,
    children: s
  }), t[4] = s, t[5] = a, t[6] = c) : c = t[6], c;
}
var ZMn,
  AUi = W({
    "RichTextEditorContext.js"() {
      "use strict";

      I(), ZMn = BBv(null);
    }
  });
import { jsx as k$s, jsxs as WBv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as GBv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as jBv, useContext as VBv, useSyncExternalStore as qBv } from "./react-runtime/react/esm-index-production.js";
function zBv(e, t, n) {
  const i = e();
  if (i === void 0) return !1;
  const r = i + t;
  return n - r >= MAu;
}