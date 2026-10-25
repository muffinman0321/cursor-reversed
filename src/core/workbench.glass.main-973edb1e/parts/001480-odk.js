function odk(t, e) {
  const i = e.split(`
`).flatMap(r => [r, ""]).map(r => `${t}${r}`).join(`
`);
  return i.slice(0, i.length - 1);
}
function adk(t, e) {
  const n = [];
  return Array.from(t.keys()).forEach(i => {
    e.has(i) || n.push(i);
  }), n;
}
function ldk(t, e) {
  const n = [];
  return Array.from(e.entries()).forEach(([i, r]) => {
    t.has(i) || n.push({
      type: i,
      mark: r
    });
  }), n;
}
function cdk(t, e, n, i) {
  const r = !n,
    s = n && n.type === "text" && (!n.marks || n.marks.length === 0),
    o = n && n.type === "text" && n.marks && !i(e, new Map(n.marks.map(l => [l.type, l]))),
    a = [];
  if (r || s || o) if (n && n.type === "text" && n.marks) {
    const l = new Map(n.marks.map(c => [c.type, c]));
    Array.from(t.keys()).forEach(c => {
      l.has(c) || a.push(c);
    });
  } else (r || s) && a.push(...Array.from(t.keys()));
  return a;
}
function udk(t, e) {
  let n = "";
  return Array.from(t.keys()).reverse().forEach(i => {
    const r = t.get(i),
      s = e(i, r);
    s && (n = s + n);
  }), t.clear(), n;
}
function ddk(t, e, n) {
  let i = "";
  return Array.from(t.entries()).forEach(([r, s]) => {
    const o = n(r, s);
    o && (i += o), e.set(r, s);
  }), i;
}
function EBa(t) {
  const n = (t.raw || t.text || "").match(/^(\s*)[-+*]\s+\[([ xX])\]\s+/);
  return n ? {
    isTask: !0,
    checked: n[2].toLowerCase() === "x",
    indentLevel: n[1].length
  } : {
    isTask: !1,
    indentLevel: 0
  };
}
function dYr(t, e) {
  return typeof t != "string" ? "json" : e;
}
var IBa,
  xBa,
  xzp,
  Azp = L({
    "index.js"() {
      E(), Dy(), sdk(), IBa = class {
        constructor(t) {
          this.baseExtensions = [], this.extensions = [], this.lastParseResult = null;
          var e, n, i, r, s;
          this.markedInstance = (e = t?.marked) != null ? e : new TBa(), this.lexer = new this.markedInstance.Lexer(this.markedInstance.defaults), this.indentStyle = (i = (n = t?.indentation) == null ? void 0 : n.style) != null ? i : "space", this.indentSize = (s = (r = t?.indentation) == null ? void 0 : r.size) != null ? s : 2, this.baseExtensions = t?.extensions || [], t?.markedOptions && typeof this.markedInstance.setOptions == "function" && this.markedInstance.setOptions(t.markedOptions), this.registry = new Map(), this.nodeTypeRegistry = new Map(), t?.extensions && (this.baseExtensions = t.extensions, C3r(t.extensions).forEach(a => this.registerExtension(a, !1))), this.lexer = new this.markedInstance.Lexer(this.markedInstance.defaults);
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
        registerExtension(t, e = !0) {
          var n, i;
          this.extensions.push(t);
          const r = t.name,
            s = Lb(t, "markdownTokenName") || r,
            o = Lb(t, "parseMarkdown"),
            a = Lb(t, "renderMarkdown"),
            l = Lb(t, "markdownTokenizer"),
            c = (n = Lb(t, "markdownOptions")) != null ? n : null,
            u = (i = c?.indentsContent) != null ? i : !1,
            d = {
              tokenName: s,
              nodeName: r,
              parseMarkdown: o,
              renderMarkdown: a,
              isIndenting: u,
              tokenizer: l
            };
          if (s && o) {
            const h = this.registry.get(s) || [];
            h.push(d), this.registry.set(s, h);
          }
          if (a) {
            const h = this.nodeTypeRegistry.get(r) || [];
            h.push(d), this.nodeTypeRegistry.set(r, h);
          }
          l && this.hasMarked() && (this.registerTokenizer(l), e && (this.lexer = new this.markedInstance.Lexer(this.markedInstance.defaults)));
        }
        registerTokenizer(t) {
          if (!this.hasMarked()) return;
          const {
              name: e,
              start: n,
              level: i = "inline",
              tokenize: r
            } = t,
            a = {
              inlineTokens: u => this.lexer.inlineTokens(u),
              blockTokens: u => this.lexer.blockTokens(u)
            };
          let l;
          n ? l = typeof n == "function" ? n : u => u.indexOf(n) : l = u => {
            const d = r(u, [], a);
            return d && d.raw ? u.indexOf(d.raw) : -1;
          };
          const c = {
            name: e,
            level: i,
            start: l,
            tokenizer: (u, d) => {
              const h = r(u, d, a);
              if (h && h.type) return {
                ...h,
                type: h.type || e,
                raw: h.raw || "",
                tokens: h.tokens || []
              };
            },
            childTokens: []
          };
          this.markedInstance.use({
            extensions: [c]
          });
        }
        getHandlersForToken(t) {
          try {
            return this.registry.get(t) || [];
          } catch {
            return [];
          }
        }
        getHandlerForToken(t) {
          const e = this.getHandlersForToken(t);
          if (e.length > 0) return e[0];
          const n = this.getHandlersForNodeType(t);
          return n.length > 0 ? n[0] : void 0;
        }
        getHandlersForNodeType(t) {
          try {
            return this.nodeTypeRegistry.get(t) || [];
          } catch {
            return [];
          }
        }
        serialize(t) {
          return t ? Array.isArray(t) ? this.renderNodes(t, t) : this.renderNodes(t, t) : "";
        }
        parse(t) {
          if (!this.hasMarked()) throw new Error("No marked instance available for parsing");
          const e = this.markedInstance.lexer(t);
          return {
            type: "doc",
            content: this.parseTokens(e)
          };
        }
        parseTokens(t) {
          return t.map(e => this.parseToken(e)).filter(e => e !== null).flatMap(e => Array.isArray(e) ? e : [e]);
        }
        parseToken(t) {
          if (!t.type) return null;
          if (t.type === "list") return this.parseListToken(t);
          const e = this.getHandlersForToken(t.type),
            n = this.createParseHelpers();
          if (e.find(r => {
            if (!r.parseMarkdown) return !1;
            const s = r.parseMarkdown(t, n),
              o = this.normalizeParseResult(s);
            return o && (!Array.isArray(o) || o.length > 0) ? (this.lastParseResult = o, !0) : !1;
          }) && this.lastParseResult) {
            const r = this.lastParseResult;
            return this.lastParseResult = null, r;
          }
          return this.parseFallbackToken(t);
        }
        parseListToken(t) {
          if (!t.items || t.items.length === 0) return this.parseTokenWithHandlers(t);
          const e = t.items.some(a => EBa(a).isTask),
            n = t.items.some(a => !EBa(a).isTask);
          if (!e || !n || this.getHandlersForToken("taskList").length === 0) return this.parseTokenWithHandlers(t);
          const i = [];
          let r = [],
            s = null;
          for (let a = 0; a < t.items.length; a += 1) {
            const l = t.items[a],
              {
                isTask: c,
                checked: u,
                indentLevel: d
              } = EBa(l);
            let h = l;
            if (c) {
              const g = (l.raw || l.text || "").split(`
`),
                _ = g[0].match(/^\s*[-+*]\s+\[([ xX])\]\s+(.*)$/),
                b = _ ? _[2] : "";
              let y = [];
              if (g.length > 1 && g.slice(1).join(`
`).trim()) {
                const k = g.slice(1),
                  w = k.filter(T => T.trim());
                if (w.length > 0) {
                  const T = Math.min(...w.map(P => P.length - P.trimStart().length)),
                    A = k.map(P => P.trim() ? P.slice(T) : "").join(`
`).trim();
                  A && (y = this.markedInstance.lexer(`${A}
`));
                }
              }
              h = {
                type: "taskItem",
                raw: "",
                mainContent: b,
                indentLevel: d,
                checked: u ?? !1,
                text: b,
                tokens: this.lexer.inlineTokens(b),
                nestedTokens: y
              };
            }
            const p = c ? "taskList" : "list";
            s !== p ? (r.length > 0 && i.push({
              type: s,
              items: r
            }), r = [h], s = p) : r.push(h);
          }
          r.length > 0 && i.push({
            type: s,
            items: r
          });
          const o = [];
          for (let a = 0; a < i.length; a += 1) {
            const l = i[a],
              c = {
                ...t,
                type: l.type,
                items: l.items
              },
              u = this.parseToken(c);
            u && (Array.isArray(u) ? o.push(...u) : o.push(u));
          }
          return o.length > 0 ? o : null;
        }
        parseTokenWithHandlers(t) {
          if (!t.type) return null;
          const e = this.getHandlersForToken(t.type),
            n = this.createParseHelpers();
          if (e.find(r => {
            if (!r.parseMarkdown) return !1;
            const s = r.parseMarkdown(t, n),
              o = this.normalizeParseResult(s);
            return o && (!Array.isArray(o) || o.length > 0) ? (this.lastParseResult = o, !0) : !1;
          }) && this.lastParseResult) {
            const r = this.lastParseResult;
            return this.lastParseResult = null, r;
          }
          return this.parseFallbackToken(t);
        }
        createParseHelpers() {
          return {
            parseInline: t => this.parseInlineTokens(t),
            parseChildren: t => this.parseTokens(t),
            createTextNode: (t, e) => ({
              type: "text",
              text: t,
              marks: e || void 0
            }),
            createNode: (t, e, n) => {
              const i = {
                type: t,
                attrs: e || void 0,
                content: n || void 0
              };
              return (!e || Object.keys(e).length === 0) && delete i.attrs, i;
            },
            applyMark: (t, e, n) => ({
              mark: t,
              content: e,
              attrs: n && Object.keys(n).length > 0 ? n : void 0
            })
          };
        }
        escapeRegex(t) {
          return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }
        parseInlineTokens(t) {
          var e, n, i, r;
          const s = [];
          for (let o = 0; o < t.length; o += 1) {
            const a = t[o];
            if (a.type === "text") s.push({
              type: "text",
              text: a.text || ""
            });else if (a.type === "html") {
              const l = ((n = (e = a.raw) != null ? e : a.text) != null ? n : "").toString(),
                c = /^<\/[\s]*[\w-]+/i.test(l),
                u = l.match(/^<[\s]*([\w-]+)(\s|>|\/|$)/i);
              if (!c && u && !/\/>$/.test(l)) {
                const h = u[1],
                  p = this.escapeRegex(h),
                  f = new RegExp(`^<\\/\\s*${p}\\b`, "i");
                let g = -1;
                const _ = [l];
                for (let b = o + 1; b < t.length; b += 1) {
                  const y = t[b],
                    S = ((r = (i = y.raw) != null ? i : y.text) != null ? r : "").toString();
                  if (_.push(S), y.type === "html" && f.test(S)) {
                    g = b;
                    break;
                  }
                }
                if (g !== -1) {
                  const b = _.join(""),
                    y = {
                      type: "html",
                      raw: b,
                      text: b,
                      block: !1
                    },
                    S = this.parseHTMLToken(y);
                  if (S) {
                    const k = this.normalizeParseResult(S);
                    Array.isArray(k) ? s.push(...k) : k && s.push(k);
                  }
                  o = g;
                  continue;
                }
              }
              const d = this.parseHTMLToken(a);
              if (d) {
                const h = this.normalizeParseResult(d);
                Array.isArray(h) ? s.push(...h) : h && s.push(h);
              }
            } else if (a.type) {
              const l = this.getHandlerForToken(a.type);
              if (l && l.parseMarkdown) {
                const c = this.createParseHelpers(),
                  u = l.parseMarkdown(a, c);
                if (this.isMarkResult(u)) {
                  const d = this.applyMarkToContent(u.mark, u.content, u.attrs);
                  s.push(...d);
                } else {
                  const d = this.normalizeParseResult(u);
                  Array.isArray(d) ? s.push(...d) : d && s.push(d);
                }
              } else a.tokens && s.push(...this.parseInlineTokens(a.tokens));
            }
          }
          return s;
        }
        applyMarkToContent(t, e, n) {
          return e.map(i => {
            if (i.type === "text") {
              const r = i.marks || [],
                s = n ? {
                  type: t,
                  attrs: n
                } : {
                  type: t
                };
              return {
                ...i,
                marks: [...r, s]
              };
            }
            return {
              ...i,
              content: i.content ? this.applyMarkToContent(t, i.content, n) : void 0
            };
          });
        }
        isMarkResult(t) {
          return t && typeof t == "object" && "mark" in t;
        }
        normalizeParseResult(t) {
          return t ? this.isMarkResult(t) ? t.content : t : null;
        }
        parseFallbackToken(t) {
          switch (t.type) {
            case "paragraph":
              return {
                type: "paragraph",
                content: t.tokens ? this.parseInlineTokens(t.tokens) : []
              };
            case "heading":
              return {
                type: "heading",
                attrs: {
                  level: t.depth || 1
                },
                content: t.tokens ? this.parseInlineTokens(t.tokens) : []
              };
            case "text":
              return {
                type: "text",
                text: t.text || ""
              };
            case "html":
              return this.parseHTMLToken(t);
            case "space":
              return null;
            default:
              return t.tokens ? this.parseTokens(t.tokens) : null;
          }
        }
        parseHTMLToken(t) {
          const e = t.text || t.raw || "";
          if (!e.trim()) return null;
          try {
            const n = R01(e, this.baseExtensions);
            return n.type === "doc" && n.content ? t.block ? n.content : n.content.length === 1 && n.content[0].type === "paragraph" && n.content[0].content ? n.content[0].content : n.content : n;
          } catch (n) {
            throw new Error(`Failed to parse HTML in markdown: ${n}`);
          }
        }
        renderNodeToMarkdown(t, e, n = 0, i = 0) {
          var r;
          if (t.type === "text") return t.text || "";
          if (!t.type) return "";
          const s = this.getHandlerForToken(t.type);
          if (!s) return "";
          const o = {
              renderChildren: (c, u) => {
                const d = s.isIndenting ? i + 1 : i;
                return !Array.isArray(c) && c.content ? this.renderNodes(c.content, t, u || "", n, d) : this.renderNodes(c, t, u || "", n, d);
              },
              indent: c => this.indentString + c,
              wrapInBlock: odk
            },
            a = {
              index: n,
              level: i,
              parentType: e?.type,
              meta: {}
            };
          return ((r = s.renderMarkdown) == null ? void 0 : r.call(s, t, o, a)) || "";
        }
        renderNodes(t, e, n = "", i = 0, r = 0) {
          return Array.isArray(t) ? this.renderNodesWithMarkBoundaries(t, e, n, r) : t.type ? this.renderNodeToMarkdown(t, e, i, r) : "";
        }
        renderNodesWithMarkBoundaries(t, e, n = "", i = 0) {
          const r = [],
            s = new Map();
          return t.forEach((o, a) => {
            const l = a < t.length - 1 ? t[a + 1] : null;
            if (o.type) if (o.type === "text") {
              let c = o.text || "";
              const u = new Map((o.marks || []).map(_ => [_.type, _])),
                d = adk(s, u),
                h = ldk(s, u);
              d.forEach(_ => {
                const b = s.get(_),
                  y = this.getMarkClosing(_, b);
                y && (c += y), s.delete(_);
              });
              let p = "";
              if (h.length > 0) {
                const _ = c.match(/^(\s+)/);
                _ && (p = _[1], c = c.slice(p.length));
              }
              h.forEach(({
                type: _,
                mark: b
              }) => {
                const y = this.getMarkOpening(_, b);
                y && (c = y + c), s.set(_, b);
              }), c = p + c;
              const f = cdk(s, u, l, this.markSetsEqual.bind(this));
              let g = "";
              if (f.length > 0) {
                const _ = c.match(/(\s+)$/);
                _ && (g = _[1], c = c.slice(0, -g.length));
              }
              f.forEach(_ => {
                const b = s.get(_),
                  y = this.getMarkClosing(_, b);
                y && (c += y), s.delete(_);
              }), c += g, r.push(c);
            } else {
              const c = new Map(s),
                u = udk(s, this.getMarkClosing.bind(this)),
                d = this.renderNodeToMarkdown(o, e, a, i),
                h = o.type === "hardBreak" ? "" : ddk(c, s, this.getMarkOpening.bind(this));
              r.push(u + d + h);
            }
          }), r.join(n);
        }
        getMarkOpening(t, e) {
          const n = this.getHandlersForNodeType(t),
            i = n.length > 0 ? n[0] : void 0;
          if (!i || !i.renderMarkdown) return "";
          const r = "\uE000__TIPTAP_MARKDOWN_PLACEHOLDER__\uE001",
            s = {
              type: t,
              attrs: e.attrs || {},
              content: [{
                type: "text",
                text: r
              }]
            };
          try {
            const o = i.renderMarkdown(s, {
                renderChildren: () => r,
                indent: l => l,
                wrapInBlock: (l, c) => l + c
              }, {
                index: 0,
                level: 0,
                parentType: "text",
                meta: {}
              }),
              a = o.indexOf(r);
            return a >= 0 ? o.substring(0, a) : "";
          } catch (o) {
            throw new Error(`Failed to get mark opening for ${t}: ${o}`);
          }
        }
        getMarkClosing(t, e) {
          const n = this.getHandlersForNodeType(t),
            i = n.length > 0 ? n[0] : void 0;
          if (!i || !i.renderMarkdown) return "";
          const r = "\uE000__TIPTAP_MARKDOWN_PLACEHOLDER__\uE001",
            s = {
              type: t,
              attrs: e.attrs || {},
              content: [{
                type: "text",
                text: r
              }]
            };
          try {
            const o = i.renderMarkdown(s, {
                renderChildren: () => r,
                indent: c => c,
                wrapInBlock: (c, u) => c + u
              }, {
                index: 0,
                level: 0,
                parentType: "text",
                meta: {}
              }),
              a = o.indexOf(r),
              l = a + r.length;
            return a >= 0 ? o.substring(l) : "";
          } catch (o) {
            throw new Error(`Failed to get mark closing for ${t}: ${o}`);
          }
        }
        markSetsEqual(t, e) {
          return t.size !== e.size ? !1 : Array.from(t.keys()).every(n => e.has(n));
        }
      }, xBa = IBa, xzp = P0.create({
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
            setContent: (t, e) => {
              if (!e?.contentType || dYr(t, e?.contentType) !== "markdown" || !this.editor.markdown) return jRe.setContent(t, e);
              const i = this.editor.markdown.parse(t);
              return jRe.setContent(i, e);
            },
            insertContent: (t, e) => {
              if (!e?.contentType || dYr(t, e?.contentType) !== "markdown" || !this.editor.markdown) return jRe.insertContent(t, e);
              const i = this.editor.markdown.parse(t);
              return jRe.insertContent(i, e);
            },
            insertContentAt: (t, e, n) => {
              if (!n?.contentType || dYr(e, n?.contentType) !== "markdown" || !this.editor.markdown) return jRe.insertContentAt(t, e, n);
              const r = this.editor.markdown.parse(e);
              return jRe.insertContentAt(t, r, n);
            }
          };
        },
        addStorage() {
          return {
            manager: new xBa({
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
          if (this.storage.manager = new xBa({
            indentation: this.options.indentation,
            marked: this.options.marked,
            markedOptions: this.options.markedOptions,
            extensions: this.editor.extensionManager.baseExtensions
          }), this.editor.markdown = this.storage.manager, this.editor.getMarkdown = () => this.storage.manager.serialize(this.editor.getJSON()), !this.editor.options.contentType || dYr(this.editor.options.content, this.editor.options.contentType) !== "markdown") return;
          if (!this.editor.markdown) throw new Error('[tiptap][markdown]: The `contentType` option is set to "markdown", but the Markdown extension is not added to the editor. Please add the Markdown extension to use this feature.');
          if (this.editor.options.content === void 0 || typeof this.editor.options.content != "string") throw new Error('[tiptap][markdown]: The `contentType` option is set to "markdown", but the initial content is not a string. Please provide the initial content as a markdown string.');
          const e = this.editor.markdown.parse(this.editor.options.content);
          this.editor.options.content = e;
        }
      });
    }
  });
function hdk() {
  const t = [],
    e = [],
    n = [],
    i = [],
    r = {
      ...ABa.defaults,
      extensions: {
        block: t,
        inline: e,
        startBlock: n,
        startInline: i,
        childTokens: {},
        renderers: {}
      }
    },
    s = ABa.Lexer;
  let o = 0;
  class a extends s {
    constructor() {
      super(r);
    }
    inlineTokens(d, h) {
      o += 1;
      try {
        const p = super.inlineTokens(d, h);
        if (o > 1) for (let f = 0; f < p.length; f += 1) {
          const g = p[f];
          hYr in g && g[hYr] === !0 && (p[f] = {
            type: "text",
            raw: g.raw,
            text: g.raw
          });
        }
        return p;
      } finally {
        o -= 1;
      }
    }
  }
  return {
    Lexer: a,
    lexer: u => new a().lex(u),
    use: (...u) => {
      for (const d of u) {
        const {
          extensions: h,
          ...p
        } = d;
        if (Object.keys(p).length > 0 || h === void 0 || h === null) throw new Error("Editor-scoped marked only supports tokenizer extensions.");
        for (const f of h) {
          if (!("tokenizer" in f) || "renderer" in f) throw new Error("Editor-scoped marked only supports tokenizer extensions.");
          const g = f.level === "block";
          (g ? t : e).unshift(f.tokenizer), f.start && (g ? n : i).push(f.start);
        }
      }
    },
    defaults: r
  };
}
var ABa,
  hYr,
  Rzp = L({
    "editorScopedMarked.js"() {
      "use strict";

      E(), Azp(), ABa = new IBa().instance, hYr = "textInsideMarks";
    }
  });
function pYr(t) {
  const e = t?.latex;
  return `\\(${typeof e == "string" ? e : ""}\\)`;
}
function pdk(t) {
  if (t.type !== VTn) return;
  const e = pYr(t.attrs);
  return t.marks && t.marks.length > 0 ? {
    type: "text",
    text: e,
    marks: t.marks
  } : {
    type: "text",
    text: e
  };
}
var VTn,
  Pzp = L({
    "mathInlineSource.js"() {
      "use strict";

      E(), VTn = "mathInline";
    }
  });
import { jsx as Mzp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as mdk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as fdk, useRef as gdk, useLayoutEffect as vdk } from "./react-runtime/react/esm-index-production.js";
function mYr(t) {
  return t === "brackets" ? "brackets" : "dollars";
}
function _dk(t) {
  const e = t.indexOf(`

`),
    n = e === -1 ? t : t.slice(0, e + 1),
    i = Lzp.exec(n);
  return i === null ? -1 : i.index + 1;
}
function bdk(t) {
  for (const {
    delimiter: e,
    pattern: n
  } of Nzp) {
    const i = n.exec(t);
    if (i) return {
      type: "mathBlock",
      raw: i[0],
      text: i[1].trim(),
      delimiter: e
    };
  }
}
function ydk(t) {
  if (!t.startsWith("\\(")) return;
  const e = t.indexOf("\\)", 2),
    n = e === -1 ? "" : t.slice(2, e);
  if (n.trim() !== "") return {
    type: VTn,
    raw: t.slice(0, e + 2),
    text: n,
    [hYr]: !0
  };
}
function KTn(t) {
  const e = t?.latex;
  return typeof e == "string" ? e : "";
}
function RBa(t) {
  const e = KTn(t);
  return mYr(t?.delimiter) === "brackets" ? `\\[
${e}
\\]` : `$$
${e}
$$`;
}
function Dzp() {
  return {
    name: "mathBlock",
    extensions: [Fzp, Bzp]
  };
}
var Nzp,
  Lzp,
  Ozp,
  Fzp,
  Bzp,
  Sdk = L({
    "MathBlockPlugin.js"() {
      "use strict";

      E(), Dy(), U0e(), t1a(), Rzp(), Pzp(), Nzp = [{
        delimiter: "dollars",
        pattern: /^\$\$((?:(?!\$\$)[\s\S])*?)\$\$[ \t]*(?:\n|$)/
      }, {
        delimiter: "brackets",
        pattern: /^\\\[((?:(?!\\\]|\n[ \t]*\n)[\s\S])*?)\\\][ \t]*(?:\n|$)/
      }], Lzp = /\n(?:\$\$|\\\[)/, Ozp = fdk(function (e) {
        const n = mdk(9),
          {
            node: i,
            selected: r
          } = e;
        let s;
        n[0] !== i.attrs ? (s = KTn(i.attrs), n[0] = i.attrs, n[1] = s) : s = n[1];
        const o = s,
          a = gdk(null);
        let l, c;
        n[2] !== o ? (l = () => {
          const f = a.current;
          f && pkn.render(o, f, {
            displayMode: !0,
            throwOnError: !1
          });
        }, c = [o], n[2] = o, n[3] = l, n[4] = c) : (l = n[3], c = n[4]), vdk(l, c);
        let u;
        n[5] === Symbol.for("react.memo_cache_sentinel") ? (u = {
          0: {
            className: "ui-1043rbw ui-w2csxc"
          },
          1: {
            className: "ui-1043rbw ui-w2csxc ui-g9z2os"
          }
        }, n[5] = u) : u = n[5];
        const d = u[!!r << 0];
        let h;
        n[6] === Symbol.for("react.memo_cache_sentinel") ? (h = Mzp("div", {
          ref: a
        }), n[6] = h) : h = n[6];
        let p;
        return n[7] !== d ? (p = Mzp(Tit, {
          ...d,
          "data-type": "math-block",
          children: h
        }), n[7] = d, n[8] = p) : p = n[8], p;
      }), Fzp = B6.create({
        name: "mathBlock",
        group: "block",
        atom: !0,
        selectable: !0,
        draggable: !1,
        addAttributes() {
          return {
            latex: {
              default: "",
              parseHTML: t => t.getAttribute("data-latex") ?? t.textContent ?? "",
              renderHTML: t => ({
                "data-latex": KTn(t)
              })
            },
            delimiter: {
              default: "dollars",
              parseHTML: t => mYr(t.getAttribute("data-delimiter")),
              renderHTML: t => ({
                "data-delimiter": mYr(t.delimiter)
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
          node: t,
          HTMLAttributes: e
        }) {
          return ["div", UT(e, {
            "data-type": "math-block"
          }), RBa(t.attrs)];
        },
        renderText({
          node: t
        }) {
          return RBa(t.attrs);
        },
        markdownTokenizer: {
          name: "mathBlock",
          level: "block",
          start: _dk,
          tokenize: bdk
        },
        parseMarkdown(t, e) {
          return e.createNode("mathBlock", {
            latex: t.text ?? "",
            delimiter: mYr(t.delimiter)
          });
        },
        renderMarkdown(t) {
          return RBa(t.attrs);
        },
        addNodeView() {
          return LSt(Ozp);
        }
      }), Bzp = B6.create({
        name: VTn,
        group: "inline",
        inline: !0,
        atom: !0,
        selectable: !0,
        draggable: !1,
        addAttributes() {
          return {
            latex: {
              default: "",
              parseHTML: t => t.getAttribute("data-latex") ?? t.textContent ?? "",
              renderHTML: t => ({
                "data-latex": KTn(t)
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
          node: t,
          HTMLAttributes: e
        }) {
          return ["span", UT(e, {
            "data-type": "math-inline"
          }), pYr(t.attrs)];
        },
        renderText({
          node: t
        }) {
          return pYr(t.attrs);
        },
        markdownTokenizer: {
          name: VTn,
          level: "inline",
          start: t => t.indexOf("\\("),
          tokenize: ydk
        },
        parseMarkdown(t, e) {
          return e.createNode(VTn, {
            latex: t.text ?? ""
          });
        },
        renderMarkdown(t) {
          return pYr(t.attrs);
        },
        addNodeView() {
          return ({
            node: t,
            view: e
          }) => {
            const n = e.dom.ownerDocument.createElement("span");
            n.setAttribute("data-type", "math-inline");
            let i = KTn(t.attrs);
            const r = () => {
              pkn.render(i, n, {
                displayMode: !1,
                throwOnError: !1
              });
            };
            return r(), {
              dom: n,
              update: s => {
                if (s.type !== t.type) return !1;
                const o = KTn(s.attrs);
                return o !== i && (i = o, r()), !0;
              }
            };
          };
        }
      });
    }
  });
import { jsx as kdk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wdk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Cdk, useContext as Tdk } from "./react-runtime/react/esm-index-production.js";
function Uzp(t) {
  const e = Tdk(YTn);
  if (!e) throw new Error(`${t} must be used within RichTextEditor`);
  return e;
}
function Edk() {
  return Uzp("useRichTextEditorContext");
}
function Idk(t) {
  const e = wdk(7),
    {
      editor: n,
      isStreaming: i,
      editable: r,
      children: s
    } = t;
  let o;
  e[0] !== r || e[1] !== n || e[2] !== i ? (o = {
    editor: n,
    isStreaming: i,
    editable: r
  }, e[0] = r, e[1] = n, e[2] = i, e[3] = o) : o = e[3];
  const a = o;
  let l;
  return e[4] !== s || e[5] !== a ? (l = kdk(YTn.Provider, {
    value: a,
    children: s
  }), e[4] = s, e[5] = a, e[6] = l) : l = e[6], l;
}
var YTn,
  uki = L({
    "RichTextEditorContext.js"() {
      "use strict";

      E(), YTn = Cdk(null);
    }
  });
import { jsx as PBa, jsxs as xdk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Adk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Rdk, useContext as Pdk, useSyncExternalStore as Mdk } from "./react-runtime/react/esm-index-production.js";
function Ddk(t, e, n) {
  const i = t();
  if (i === void 0) return !1;
  const r = i + e;
  return n - r >= jzp;
}