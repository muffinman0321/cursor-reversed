var qYi = "data-highlight-language",
  xQe = class $fy extends sPe {
    static getType() {
      return "code";
    }
    static clone(e) {
      const n = new $fy(e.__language, e.__key);
      return n.__filePath = e.__filePath, n.__autoApplyType = e.__autoApplyType, n.__isClickable = e.__isClickable, n.__backtickCount = e.__backtickCount, n.__indentation = e.__indentation, n.__startLine = e.__startLine, n.__endLine = e.__endLine, n;
    }
    constructor(e, n) {
      super(n), this.__language = e, this.__filePath = void 0, this.__autoApplyType = void 0, this.__isClickable = !1, this.__backtickCount = void 0, this.__indentation = void 0, this.__startLine = void 0, this.__endLine = void 0;
    }
    getLanguage() {
      return this.getLatest().__language;
    }
    setLanguage(e) {
      const n = this.getWritable();
      n.__language = e;
    }
    getFilePath() {
      return this.getLatest().__filePath;
    }
    setFilePath(e) {
      const n = this.getWritable();
      n.__filePath = e;
    }
    getAutoApplyType() {
      return this.getLatest().__autoApplyType;
    }
    setAutoApplyType(e) {
      const n = this.getWritable();
      n.__autoApplyType = e;
    }
    getIsClickable() {
      return this.getLatest().__isClickable;
    }
    setIsClickable(e) {
      const n = this.getWritable();
      n.__isClickable = e;
    }
    getBacktickCount() {
      return this.getLatest().__backtickCount;
    }
    setBacktickCount(e) {
      const n = this.getWritable();
      n.__backtickCount = e;
    }
    getIndentation() {
      return this.getLatest().__indentation;
    }
    setIndentation(e) {
      const n = this.getWritable();
      n.__indentation = e;
    }
    getStartLine() {
      return this.getLatest().__startLine;
    }
    setStartLine(e) {
      const n = this.getWritable();
      n.__startLine = e;
    }
    getEndLine() {
      return this.getLatest().__endLine;
    }
    setEndLine(e) {
      const n = this.getWritable();
      n.__endLine = e;
    }
    getCodeText() {
      return this.getChildren().map(n => Au(n) ? n.getTextContent() : iU(n) ? `
` : wot(n) ? "	" : Kc(n) ? n.getTextContent() : "").join("");
    }
    setCodeText(e) {
      const n = this.getWritable();
      n.clear();
      const i = e.split(/(\r\n|\n|\t)/),
        r = [];
      for (const s of i) s === `
` || s === `\r
` ? r.push(iCe()) : s === "	" ? r.push(ppe()) : s.length > 0 && r.push(tS(s));
      n.append(...r);
    }
    createDOM(e) {
      const n = document.createElement("code");
      n.setAttribute("spellcheck", "false"), n.className = "markdown-lexical-editor-code-block";
      const i = this.getLanguage();
      return i && n.setAttribute(qYi, i), n;
    }
    updateDOM(e, n, i) {
      const r = this.__language,
        s = e.__language;
      return r ? r !== s && n.setAttribute(qYi, r) : s && n.removeAttribute(qYi), !1;
    }
    exportDOM() {
      const e = document.createElement("pre");
      e.setAttribute("spellcheck", "false");
      const n = this.getLanguage();
      return n && e.setAttribute(qYi, n), {
        element: e
      };
    }
    static importJSON(e) {
      const {
          language: n,
          filePath: i,
          autoApplyType: r,
          isClickable: s,
          backtickCount: o,
          indentation: a,
          startLine: l,
          endLine: c
        } = e,
        u = non(n);
      return i !== void 0 && u.setFilePath(i), r !== void 0 && u.setAutoApplyType(r), s !== void 0 && u.setIsClickable(s), o !== void 0 && u.setBacktickCount(o), a !== void 0 && u.setIndentation(a), l !== void 0 && u.setStartLine(l), c !== void 0 && u.setEndLine(c), u;
    }
    exportJSON() {
      return {
        ...super.exportJSON(),
        type: "code",
        version: 1,
        language: this.__language,
        filePath: this.__filePath,
        autoApplyType: this.__autoApplyType,
        isClickable: this.__isClickable,
        backtickCount: this.__backtickCount,
        indentation: this.__indentation,
        startLine: this.__startLine,
        endLine: this.__endLine
      };
    }
    static importDOM() {
      return {
        code: e => e.textContent != null && (/\r?\n/.test(e.textContent) || g3b(e, "BR")) ? {
          conversion: v3b,
          priority: 1
        } : null,
        div: e => ({
          conversion: ZvI,
          priority: 1
        }),
        pre: e => ({
          conversion: v3b,
          priority: 0
        }),
        table: e => fYc(e) ? {
          conversion: JvI,
          priority: 3
        } : null,
        td: e => {
          const n = e,
            i = n.closest("table");
          return n_I(n) ? {
            conversion: e_I,
            priority: 3
          } : i && fYc(i) ? {
            conversion: _3b,
            priority: 3
          } : null;
        },
        tr: e => {
          const i = e.closest("table");
          return i && fYc(i) ? {
            conversion: _3b,
            priority: 3
          } : null;
        }
      };
    }
    insertNewAfter(e, n = !0) {
      const i = this.getChildren(),
        r = i.length;
      if (r >= 2 && i[r - 1].getTextContent() === `
` && i[r - 2].getTextContent() === `
` && e.isCollapsed() && e.anchor.key === this.__key && e.anchor.offset === r) {
        i[r - 1].remove(), i[r - 2].remove();
        const c = TM();
        return this.insertAfter(c, n), c;
      }
      const {
          anchor: s,
          focus: o
        } = e,
        l = (s.isBefore(o) ? s : o).getNode();
      if (Au(l)) {
        let c = uQs(l);
        const u = [];
        for (;;) if (wot(c)) u.push(ppe()), c = c.getNextSibling();else if (IQe(c)) {
          let k = 0;
          const w = c.getTextContent(),
            T = c.getTextContentSize();
          for (; k < T && w[k] === " "; k++);
          if (k !== 0 && u.push(cQs(" ".repeat(k))), k !== T) break;
          c = c.getNextSibling();
        } else break;
        const d = l.splitText(s.offset),
          h = d[0],
          p = d[1],
          f = s.offset === 0 ? 0 : 1,
          g = h.getIndexWithinParent() + f,
          _ = l.getParentOrThrow(),
          b = iCe(),
          y = [b, ...u];
        _.splice(g, 0, y);
        const S = u[u.length - 1];
        S ? S.select() : p && p.getTextContent().length > 0 ? p.select(0, 0) : s.offset === 0 ? h.selectPrevious() : b.selectNext();
      }
      if (pQ(l)) {
        const {
          offset: c
        } = e.anchor;
        l.splice(c, 0, [iCe()]), l.select(c + 1, c + 1);
      }
      return null;
    }
    canIndent() {
      return !1;
    }
    collapseAtStart() {
      const e = TM();
      return this.getChildren().forEach(i => e.append(i)), this.replace(e), !0;
    }
  };
function non(t) {
  return nPe(new xQe(t));
}
function pQ(t) {
  return t instanceof xQe;
}
function g3b(t, e) {
  for (const n of t.childNodes) if (gXt(n) && n.tagName === e || g3b(n, e)) return !0;
  return !1;
}
function v3b(t) {
  let e;
  return gXt(t) && (e = t.getAttribute(qYi)), {
    node: non(e)
  };
}
function ZvI(t) {
  const e = t,
    n = b3b(e);
  return !n && !t_I(e) ? {
    node: null
  } : {
    after: i => {
      const r = t.parentNode;
      return r != null && t !== r.lastChild && i.push(iCe()), i;
    },
    node: n ? non() : null
  };
}
function JvI() {
  return {
    node: non()
  };
}
function _3b() {
  return {
    node: null
  };
}
function e_I(t) {
  const e = t;
  return {
    after: n => (e.parentNode && e.parentNode.nextSibling && n.push(iCe()), n),
    node: null
  };
}
function b3b(t) {
  return t.style.fontFamily.match("monospace") !== null;
}
function t_I(t) {
  let e = t.parentElement;
  for (; e !== null;) {
    if (b3b(e)) return !0;
    e = e.parentElement;
  }
  return !1;
}
function n_I(t) {
  return t.classList.contains("js-file-line");
}
function fYc(t) {
  return t.classList.contains("js-file-line-container");
}
function i_I(t) {
  const [e] = RS(),
    n = DT(u9e),
    i = () => {
      let s = null;
      return e.getEditorState().read(() => {
        const o = ku();
        if (!o || !Pc(o)) return;
        let a = o.anchor.getNode(),
          l = null;
        for (; a;) {
          if (pQ(a)) {
            l = a;
            break;
          }
          const I = a.getParent?.();
          if (!I) break;
          a = I;
        }
        if (!l) return;
        const c = l.getCodeText(),
          u = l.getLanguage() || "",
          d = l.getFilePath?.() ?? null,
          h = o.isCollapsed() ? c : o.getTextContent(),
          p = h && c.indexOf(h) >= 0 ? c.indexOf(h) : 0,
          f = c.slice(0, p),
          g = (f.match(/\n/g)?.length ?? 0) + 1,
          _ = f.lastIndexOf(`
`),
          b = p - (_ >= 0 ? _ + 1 : 0) + 1,
          y = h ? h.split(`
`) : c.split(`
`),
          S = g + y.length - 1,
          k = y.length === 1 ? b + (h?.length || 0) : (y.at(-1)?.length ?? 0) + 1;
        let w, T;
        if (d) try {
          w = n?.workspaceContextService?.resolveRelativePath?.(d) ?? st.file(d);
        } catch {
          w = st.file(d);
        }
        T = w ?? t.resource ?? st.parse(`untitled:rich-${Date.now()}`), s = {
          node: l,
          code: c,
          language: u,
          filePath: d,
          selectedText: h || c,
          range: {
            selectionStartLineNumber: g,
            selectionStartColumn: b,
            positionLineNumber: S,
            positionColumn: k
          },
          uri: T,
          filePathUri: w
        };
      }), s;
    },
    r = s => {
      if (!(s.metaKey || s.ctrlKey) || s.key?.toLowerCase() !== "l") return !1;
      const l = i();
      if (l) {
        s.preventDefault(), s.stopPropagation();
        const f = `\`\`\`${l.language}
${l.selectedText}
\`\`\``;
        return n.commandService.executeCommand(hot, {
          codeSelections: [{
            uri: l.uri,
            range: l.range,
            text: f,
            rawText: l.selectedText
          }]
        }).catch(() => {
          n.commandService.executeCommand(QGt);
        }), !0;
      }
      let c = "";
      if (e.getEditorState().read(() => {
        const f = ku();
        f && Pc(f) && !f.isCollapsed() && (c = f.getTextContent());
      }), !c) return s.preventDefault(), s.stopPropagation(), n.commandService.executeCommand(QGt), !0;
      const u = c.split(`
`),
        d = {
          selectionStartLineNumber: 1,
          selectionStartColumn: 1,
          positionLineNumber: u.length,
          positionColumn: (u.at(-1)?.length ?? 0) + 1
        },
        h = t.resource ?? st.parse(`untitled:rich-${Date.now()}`),
        p = `\`\`\`markdown
${c}
\`\`\``;
      return s.preventDefault(), s.stopPropagation(), n.commandService.executeCommand(hot, {
        codeSelections: [{
          uri: h,
          range: d,
          text: p,
          rawText: c
        }]
      }).catch(() => {
        n.commandService.executeCommand(QGt);
      }), !0;
    };
  return jn(() => {
    const s = e.registerCommand(ACt, r, mb);
    return () => s();
  }), jn(() => {
    const s = e.getRootElement();
    if (!s) return;
    const o = a => {
      r(a) && a.stopImmediatePropagation?.();
    };
    return s.addEventListener("keydown", o, {
      capture: !0
    }), () => s.removeEventListener("keydown", o, {
      capture: !0
    });
  }), null;
}
E(), _i(), ix(), D0(), Vo();
function r_I() {
  const [t] = RS(),
    e = DT(u9e),
    n = new WeakMap();
  return jn(() => {
    const i = t.registerMutationListener(xQe, r => {
      for (const [s, o] of r) o === "created" || o === "updated" ? t.update(() => {
        const a = wP(s);
        if (a && a.getIsClickable()) {
          const l = t.getElementByKey(a.getKey());
          if (l) {
            const c = a.getFilePath(),
              u = a.getStartLine(),
              d = a.getEndLine();
            if (c && u !== void 0 && d !== void 0) {
              l.style.cursor = "pointer", l.setAttribute("data-clickable", "true"), l.title = `Click to open ${c} at line ${u}`;
              const h = n.get(l);
              h && (l.removeEventListener("click", h.clickHandler), l.removeEventListener("keydown", h.keydownHandler), l.removeEventListener("beforeinput", h.beforeInputHandler), n.delete(l));
              const p = _ => {
                  const b = _,
                    y = b && b.inputType ? b.inputType : "";
                  return new Set(["insertText", "insertParagraph", "insertLineBreak", "insertFromPaste", "insertFromDrop", "deleteContentBackward", "deleteContentForward", "deleteByCut"]).has(y) ? (_.preventDefault(), _.stopPropagation(), !0) : !1;
                },
                f = async _ => {
                  if (_.target.closest(".code-block-copy-btn")) return;
                  const y = window.getSelection();
                  if (!(y && !y.isCollapsed)) {
                    _.preventDefault(), _.stopPropagation();
                    try {
                      const S = e.workspaceContextService.resolveRelativePath(c);
                      S && (await e.editorService.openEditor({
                        resource: S,
                        options: {
                          selection: {
                            startLineNumber: u,
                            endLineNumber: d,
                            startColumn: 1,
                            endColumn: 1
                          },
                          preserveFocus: !1,
                          revealIfOpened: !0
                        }
                      }));
                    } catch (S) {
                      console.error("[richTextEditor] Error opening clickable code block:", S);
                    }
                  }
                },
                g = {
                  clickHandler: f,
                  keydownHandler: () => !1,
                  beforeInputHandler: p
                };
              n.set(l, g), l.addEventListener("click", f), l.addEventListener("beforeinput", p);
            }
          }
        }
      }) : o === "destroyed" && t.update(() => {
        const a = wP(s);
        if (a) {
          const l = t.getElementByKey(a.getKey());
          if (l) {
            const c = n.get(l);
            c && (l.removeEventListener("click", c.clickHandler), l.removeEventListener("beforeinput", c.beforeInputHandler), n.delete(l));
          }
        }
      });
    });
    Zn(() => i());
  }), null;
}
E(), _i(), ix(), D0(), vs(), na(), Vo();
function s_I() {
  const [t] = RS(),
    e = DT(u9e);
  return jn(() => {
    const n = t.registerMutationListener(xQe, i => {
      for (const [r, s] of i) s === "created" && t.update(() => {
        const o = wP(r);
        if (o) {
          const a = t.getElementByKey(o.getKey());
          if (a) {
            const l = document.createElement("button");
            l.className = "code-block-copy-btn", l.setAttribute("contentEditable", "false"), l.title = "Copy code", l.innerHTML = `<span class="${ni.asClassName(yt.copy)}"></span>`, l.onclick = () => {
              const c = t.getEditorState().read(() => o.getCodeText());
              e.clipboardService.writeText(c);
            }, a.appendChild(l);
          }
        }
      });
    });
    Zn(() => n());
  }), null;
}
E(), _i();
var y3b = L3(void 0);
E(), ut(), _i(), D0();
var dQs = class Hfy extends qQr {
  static getType() {
    return "footer";
  }
  static clone(e) {
    return new Hfy(e.__key);
  }
  constructor(e) {
    super(e);
  }
  createDOM(e) {
    const n = document.createElement("div");
    return n.className = "markdown-lexical-editor-footer", n;
  }
  updateDOM(e, n) {
    return !1;
  }
  decorate(e, n) {
    return () => Ie(o_I, {});
  }
  isInline() {
    return !1;
  }
  isKeyboardSelectable() {
    return !1;
  }
  exportJSON() {
    return {
      ...super.exportJSON(),
      type: "footer",
      version: 1
    };
  }
  static importJSON(e) {
    return gYc();
  }
};
function gYc() {
  return nPe(new dQs());
}
function $jn(t) {
  return t instanceof dQs;
}
function o_I() {
  const t = DT(y3b);
  return typeof t == "function" ? t() ?? null : t ?? null;
}
E(), Rt(), _i(), ix(), Vo();
var a_I = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
function l_I(t) {
  return a_I.test(t);
}
var c_I = new Set(["http:", "https:"]);
function u_I(t) {
  const e = t.toLowerCase().trim();
  for (const n of c_I) if (e.startsWith(n)) return !0;
  return !1;
}
function d_I(t) {
  const n = t.trim().match(/:(\d+)(?:-(\d+))?$/);
  if (!n) return;
  const i = Number(n[1]),
    r = n[2] ? Number(n[2]) : i;
  if (!(Number.isNaN(i) || Number.isNaN(r))) return {
    startLineNumber: i,
    endLineNumber: r
  };
}
function h_I() {
  const [t] = RS(),
    e = DT(u9e);
  return jn(() => {
    if (!e) return;
    let n, i;
    const r = s => {
      if (i?.(), !s) {
        i = void 0;
        return;
      }
      const o = async a => {
        const c = a.target?.closest("a.markdown-lexical-editor-link");
        if (!c) return;
        const u = c.getAttribute("href"),
          d = Qoe(u ?? void 0);
        if (!d) {
          a.preventDefault(), a.stopPropagation();
          return;
        }
        if (u_I(d)) return;
        if (l_I(d)) {
          a.preventDefault(), a.stopPropagation();
          return;
        }
        const h = window.getSelection();
        if (!(h && !h.isCollapsed)) {
          a.preventDefault(), a.stopPropagation();
          try {
            const p = e.workspaceContextService.resolveRelativePath(d);
            if (!p) return;
            const f = d_I(c.textContent ?? "");
            await e.editorService.openEditor({
              resource: p,
              options: {
                selection: f ? {
                  startLineNumber: f.startLineNumber,
                  endLineNumber: f.endLineNumber,
                  startColumn: 1,
                  endColumn: 1
                } : void 0,
                preserveFocus: !1,
                revealIfOpened: !0
              }
            });
          } catch (p) {
            console.error("[richTextEditor] Failed to open markdown link", p);
          }
        }
      };
      s.addEventListener("click", o), i = () => {
        s.removeEventListener("click", o);
      };
    };
    n = t.registerRootListener(s => {
      r(s);
    }), Zn(() => {
      i?.(), n?.();
    });
  }), null;
}
E(), D0();
var S3b = /^[a-zA-Z][a-zA-Z0-9+.-]*:/,
  hQs = class Wfy extends sPe {
    static getType() {
      return "markdown-link";
    }
    static clone(e) {
      return new Wfy(e.__url, e.__title, e.__key);
    }
    constructor(e, n, i) {
      super(i), this.__url = e, this.__title = n;
    }
    createDOM(e) {
      const n = document.createElement("a");
      return n.className = "markdown-lexical-editor-link", n.href = this.__url, this.__title && (n.title = this.__title), S3b.test(this.__url) ? (n.target = "_blank", n.rel = "noreferrer noopener") : n.rel = "noopener", n;
    }
    updateDOM(e, n) {
      const i = n;
      return e.__url !== this.__url && (i.href = this.__url, S3b.test(this.__url) ? (i.target = "_blank", i.rel = "noreferrer noopener") : (i.removeAttribute("target"), i.rel = "noopener")), e.__title !== this.__title && (this.__title ? i.title = this.__title : i.removeAttribute("title")), !1;
    }
    exportJSON() {
      return {
        ...super.exportJSON(),
        type: "markdown-link",
        version: 1,
        url: this.__url,
        title: this.__title
      };
    }
    static importJSON(e) {
      const n = k3b(e.url, e.title);
      return n.setFormat(e.format), n.setIndent(e.indent), n.setDirection(e.direction), n;
    }
    getURL() {
      return this.getLatest().__url;
    }
    setURL(e) {
      const n = this.getWritable();
      n.__url = e;
    }
    getTitle() {
      return this.getLatest().__title;
    }
    setTitle(e) {
      const n = this.getWritable();
      n.__title = e;
    }
    isInline() {
      return !0;
    }
    isKeyboardSelectable() {
      return !0;
    }
  };
function k3b(t, e) {
  return nPe(new hQs(t, e));
}
function p_I(t) {
  return t instanceof hQs;
}
E(), _i(), ix(), E(), Da();
function m_I(t, e, n) {
  if (!e || !t) return [];
  let i;
  n.isRegex ? i = e : i = NI(e), n.isWholeWord && (i = `\\b${i}\\b`);
  const r = n.isCaseSensitive ? "g" : "gi";
  let s;
  try {
    s = new RegExp(i, r);
  } catch {
    return [];
  }
  const o = [];
  let a;
  for (; (a = s.exec(t)) !== null;) o.push({
    start: a.index,
    end: a.index + a[0].length
  }), a[0].length === 0 && s.lastIndex++;
  return o;
}
function w3b(t) {
  return t !== void 0 && "highlights" in t && t.highlights !== void 0;
}
function C3b() {
  return typeof window < "u" && "CSS" in window ? window.CSS : void 0;
}
function f_I(t) {
  return "Highlight" in t && t.Highlight !== void 0;
}
var vYc = null,
  g_I = class {
    constructor(t) {
      this.searchState = null, this.highlightElements = [], this.unregisterUpdateListener = null, this.isApplyingHighlights = !1, this.pauseUpdateListener = !1, this.scrollable = void 0, this.editor = t;
    }
    setScrollable(t) {
      this.scrollable = t;
    }
    setUpdateListenerPause(t) {
      this.pauseUpdateListener = t;
    }
    applyHighlights(t, e, n) {
      if (this.isApplyingHighlights = !0, this.pauseUpdateListener = !0, this.clearHighlights(), !this.editor.getRootElement()) {
        this.isApplyingHighlights = !1, this.pauseUpdateListener = !1;
        return;
      }
      const r = [];
      let s = null;
      for (let o = t.length - 1; o >= 0; o--) {
        const a = t[o],
          l = o === e,
          c = n.find(d => a.start >= d.startOffset && a.start < d.endOffset),
          u = n.find(d => a.end > d.startOffset && a.end <= d.endOffset);
        if (!(!c || !u)) try {
          const d = document.createRange();
          if (c.textNode === u.textNode) {
            const h = a.start - c.startOffset,
              p = a.end - c.startOffset;
            d.setStart(c.textNode, h), d.setEnd(c.textNode, p);
          } else {
            const h = a.start - c.startOffset,
              p = a.end - u.startOffset;
            d.setStart(c.textNode, h), d.setEnd(u.textNode, p);
          }
          r.push(d), l && (s = d);
        } catch (d) {
          console.warn("Failed to create highlight range:", d);
        }
      }
      try {
        const o = C3b();
        if (o && w3b(o) && f_I(window)) {
          const a = o,
            l = window.Highlight;
          a.highlights.set("markdown-find-all", new l(...r)), a.highlights.set("markdown-find-current", s ? new l(s) : new l());
        }
      } catch {}
      s && this.scrollToRange(s), this.isApplyingHighlights = !1, this.pauseUpdateListener = !1;
    }
    clearHighlights() {
      try {
        const t = C3b();
        if (t && w3b(t)) {
          const e = t;
          e.highlights.delete("markdown-find-all"), e.highlights.delete("markdown-find-current");
        }
      } catch {}
      for (const t of this.highlightElements) {
        const e = t.parentElement;
        if (e) {
          for (; t.firstChild;) e.insertBefore(t.firstChild, t);
          e.removeChild(t);
        }
      }
      this.highlightElements = [];
    }
    scrollToRange(t) {
      const e = this.editor.getRootElement();
      if (!e || !t) return;
      if (!this.scrollable) {
        try {
          (t.startContainer.nodeType === Node.TEXT_NODE ? t.startContainer.parentElement : t.startContainer)?.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        } catch {}
        return;
      }
      let n = e.parentElement;
      for (; n && !n.classList.contains("monaco-scrollable-element");) n = n.parentElement;
      if (!n) return;
      const i = n.getBoundingClientRect(),
        r = t.getBoundingClientRect();
      if (!r || Number.isNaN(r.top)) return;
      const s = this.scrollable.getCurrentScrollPosition().scrollTop,
        o = r.top - i.top,
        a = s + o - i.height / 2;
      this.scrollable.setScrollPositionNow({
        scrollTop: Math.max(0, a)
      });
    }
    setSearchState(t) {
      if (this.searchState = t, !t || !t.query) return this.clearHighlights(), {
        resultCount: 0,
        resultIndex: -1
      };
      const {
          mergedText: e,
          offsetMap: n
        } = this.buildDomTextIndex(),
        i = m_I(e, t.query, t.options);
      if (i.length === 0) return this.clearHighlights(), {
        resultCount: 0,
        resultIndex: -1
      };
      let r = t.currentMatchIndex;
      return r >= i.length && (r = Math.max(i.length - 1, -1)), this.applyHighlights(i, r, n), this.searchState = {
        ...t,
        matches: i,
        currentMatchIndex: r
      }, {
        resultCount: i.length,
        resultIndex: r
      };
    }
    buildDomTextIndex() {
      const t = this.editor.getRootElement(),
        e = {
          mergedText: "",
          offsetMap: []
        };
      if (!t) return e;
      const n = [],
        i = document.createTreeWalker(t, NodeFilter.SHOW_TEXT, {
          acceptNode: o => {
            let a = o.parentElement;
            for (; a && a !== t;) {
              if (a.classList.contains("markdown-lexical-editor-footer")) return NodeFilter.FILTER_REJECT;
              a = a.parentElement;
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        });
      let r;
      for (; r = i.nextNode();) n.push(r);
      let s = 0;
      for (const o of n) {
        const a = o.textContent || "",
          l = s,
          c = l + a.length;
        e.offsetMap.push({
          textNode: o,
          startOffset: l,
          endOffset: c
        }), e.mergedText += a, s = c;
      }
      return e;
    }
    navigateToMatch(t) {
      if (!this.searchState || this.searchState.matches.length === 0) return;
      let e;
      this.searchState.currentMatchIndex < 0 ? e = t === "next" ? 0 : this.searchState.matches.length - 1 : t === "next" ? e = (this.searchState.currentMatchIndex + 1) % this.searchState.matches.length : e = (this.searchState.currentMatchIndex - 1 + this.searchState.matches.length) % this.searchState.matches.length, this.setSearchState({
        ...this.searchState,
        currentMatchIndex: e
      });
    }
    getResultCount() {
      return this.searchState ? {
        resultCount: this.searchState.matches.length,
        resultIndex: this.searchState.currentMatchIndex
      } : {
        resultCount: 0,
        resultIndex: -1
      };
    }
    canReapplySearchState() {
      return this.searchState !== null && !this.isApplyingHighlights && !this.pauseUpdateListener;
    }
    getSearchState() {
      return this.searchState;
    }
    dispose() {
      this.clearHighlights(), this.unregisterUpdateListener && this.unregisterUpdateListener();
    }
  };
function v_I(t) {
  const [e] = RS(),
    [n] = Yt(new g_I(e));
  jn(() => {
    const r = n();
    vYc = r, t.setSearchInstance && t.setSearchInstance(r);
  }), jn(() => {
    n().setScrollable(t.scrollable);
  });
  const i = e.registerUpdateListener(() => {
    const r = n();
    if (r && r.canReapplySearchState()) {
      const s = r.getSearchState();
      s && r.setSearchState(s);
    }
  });
  return Zn(() => {
    const r = n();
    r && r.dispose(), i(), vYc === r && (vYc = null);
  }), null;
}
E(), D0(), Ey(), b4(), AY();
var pQs = new Map(),
  ion = new Set(),
  zYi = new Set();
function __I(t) {
  if (!t) return null;
  const e = t.match(/mtk(\d+)/);
  return e && {
    1: "default",
    2: "default",
    3: "comment",
    4: "variable",
    5: "default",
    6: "string",
    7: "number",
    8: "boolean",
    9: "keyword",
    10: "variable",
    11: "default",
    12: "property",
    13: "class",
    14: "function",
    15: "default",
    16: "keyword"
  }[parseInt(e[1], 10)] || null;
}
var b_I = {
  defaultLanguage: "javascript",
  tokenize(t, e) {
    const n = [],
      i = t.split(`
`);
    for (let r = 0; r < i.length; r++) {
      const s = i[r];
      s.length > 0 && n.push({
        text: s,
        className: void 0
      }), r < i.length - 1 && n.push(`
`);
    }
    return n;
  }
};
async function y_I(t, e, n) {
  const i = _Yc(e, n);
  let r = HI.get(i);
  if (r || (r = await HI.getOrCreate(i)), !r) throw new Error(`No tokenization support available for language: ${i}`);
  try {
    return await S_I(t, r, n);
  } catch (s) {
    throw console.warn("[TokenHighlighting] tokenization failed:", s), s;
  }
}
async function S_I(t, e, n) {
  const i = t.split(`
`),
    r = [];
  let s = e.getInitialState();
  for (let o = 0; o < i.length; o++) {
    const a = i[o],
      l = e.tokenizeEncoded(a, !0, s);
    _D.convertToEndOffset(l.tokens, a.length);
    const u = new _D(l.tokens, a, n.languageIdCodec).inflate();
    let d = 0;
    for (let h = 0; h < u.getCount(); h++) {
      const p = u.getClassName(h),
        f = u.getEndOffset(h),
        g = a.substring(d, f);
      g.length > 0 && r.push({
        text: g,
        className: p || void 0
      }), d = f;
    }
    o < i.length - 1 && r.push({
      text: `
`
    }), s = l.endState;
  }
  return r;
}
function _Yc(t, e) {
  if (!t) return oR;
  let n = e?.getLanguageIdByLanguageName(t);
  return n || (n = t.toLowerCase(), {
    typescript: "typescript",
    javascript: "javascript",
    ts: "typescript",
    js: "javascript",
    python: "python",
    java: "java",
    cpp: "cpp",
    "c++": "cpp",
    csharp: "csharp",
    cs: "csharp",
    go: "go",
    rust: "rust",
    ruby: "ruby",
    php: "php"
  }[n] || n);
}
function bYc(t) {
  const e = [];
  for (const n of t) if (typeof n == "string") {
    const i = n.split(/(\n|\t)/),
      r = i.length;
    for (let s = 0; s < r; s++) {
      const o = i[s];
      o === `
` || o === `\r
` ? e.push(iCe()) : o === "	" ? e.push(ppe()) : o.length > 0 && e.push(cQs(o));
    }
  } else {
    const {
        text: i,
        className: r
      } = n,
      s = i.split(/(\n|\t)/),
      o = s.length;
    for (let a = 0; a < o; a++) {
      const l = s[a];
      if (l === `
` || l === `\r
`) e.push(iCe());else if (l === "	") e.push(ppe());else if (l.length > 0) {
        const c = __I(r);
        e.push(cQs(l, c));
      }
    }
  }
  return e;
}
function yYc(t, e) {
  let n = 0;
  for (; n < t.length && T3b(t[n], e[n]);) n++;
  const i = t.length,
    r = e.length,
    s = Math.min(i, r) - n;
  let o = 0;
  for (; o < s;) if (o++, !T3b(t[i - o], e[r - o])) {
    o--;
    break;
  }
  const a = n,
    l = i - o,
    c = e.slice(n, r - o);
  return {
    from: a,
    to: l,
    nodesForReplacement: c
  };
}
function T3b(t, e) {
  return IQe(t) && IQe(e) ? t.getTextContent() === e.getTextContent() && t.__highlightType === e.__highlightType : !!(iU(t) && iU(e));
}
function SYc(t, e) {
  const n = ku();
  if (!n || !Pc(n)) {
    e();
    return;
  }
  const i = n.anchor,
    r = i.offset,
    s = i.type === "element" && iU(t.getChildAtIndex(i.offset - 1));
  let o = 0;
  if (!s) {
    const l = i.getNode();
    o = r + l.getPreviousSiblings().reduce((c, u) => c + (iU(u) ? 0 : u.getTextContentSize()), 0);
  }
  if (e()) {
    if (s) {
      i.getNode().select(r, r);
      return;
    }
    t.getChildren().some(l => {
      if (Au(l) || IQe(l)) {
        const c = l.getTextContentSize();
        if (c >= o) return l.select(o, o), !0;
        o -= c;
      }
      return !1;
    });
  }
}
function k_I(t, e) {
  const n = t.getKey(),
    i = pQs.get(n);
  return i ? i !== e : !0;
}
function Hjn(t, e, n) {
  const i = t.getKey(),
    r = t.getTextContent(),
    s = zYi.has(i);
  if (s && zYi.delete(i), t.getLanguage() === void 0 && t.setLanguage(n.defaultLanguage), !s && !k_I(t, r)) return;
  const o = globalThis.__richTextEditorVsContext;
  try {
    if (o && o.languageService) {
      const c = _Yc(t.getLanguage() || n.defaultLanguage, o.languageService);
      if (!HI.get(c)) {
        HI.getOrCreate(c).then(() => {
          try {
            zYi.add(i);
            const u = wP(i);
            pQ(u) && u.isAttached() && Hjn(u, e, n);
          } catch {}
        });
        return;
      }
    }
  } catch {}
  if (ion.has(i)) return;
  ion.add(i);
  const a = r,
    l = t.getLanguage() || n.defaultLanguage;
  o && o.languageService ? y_I(a, l, o.languageService).then(c => {
    e.update(() => {
      const u = wP(i);
      if (!pQ(u) || !u.isAttached()) {
        ion.delete(i);
        return;
      }
      SYc(u, () => {
        const d = bYc(c),
          h = yYc(u.getChildren(), d),
          {
            from: p,
            to: f,
            nodesForReplacement: g
          } = h;
        return p !== f || g.length ? (u.splice(p, f - p, g), !0) : !1;
      });
    }, {
      skipTransforms: !0,
      onUpdate: () => {
        ion.delete(i), pQs.set(i, a);
      }
    });
  }, c => {
    console.warn("[TokenHighlighting] VSCode tokenization failed, using fallback:", c), e.update(() => {
      const u = wP(i);
      if (!pQ(u) || !u.isAttached()) {
        ion.delete(i);
        return;
      }
      SYc(u, () => {
        const d = n.tokenize(u.getTextContent(), u.getLanguage() || n.defaultLanguage),
          h = bYc(d),
          p = yYc(u.getChildren(), h),
          {
            from: f,
            to: g,
            nodesForReplacement: _
          } = p;
        return f !== g || _.length ? (u.splice(f, g - f, _), !0) : !1;
      });
    }, {
      skipTransforms: !0,
      onUpdate: () => {
        ion.delete(i), pQs.set(i, a);
      }
    });
  }) : e.update(() => {
    SYc(t, () => {
      const c = wP(i);
      if (!pQ(c) || !c.isAttached()) return !1;
      const u = n.tokenize(c.getTextContent(), c.getLanguage() || n.defaultLanguage),
        d = bYc(u),
        h = yYc(c.getChildren(), d),
        {
          from: p,
          to: f,
          nodesForReplacement: g
        } = h;
      return p !== f || g.length ? (t.splice(p, f - p, g), !0) : !1;
    });
  }, {
    onUpdate: () => {
      ion.delete(i), pQs.set(i, a);
    },
    skipTransforms: !0
  });
}
function kYc(t) {
  const e = fg();
  if (!e) return;
  const n = i => {
    if (pQ(i)) t(i);else if (Kc(i)) {
      const r = i.getChildren();
      for (let s = 0; s < r.length; s++) n(r[s]);
    }
  };
  n(e);
}
function E3b(t, e, n) {
  const i = t.getParent();
  pQ(i) ? Hjn(i, e, n) : IQe(t) && t.replace(tS(t.getTextContent()));
}
function wYc(t) {
  if (!Pc(t)) return !1;
  const e = t.anchor.getNode(),
    n = t.focus.getNode();
  if (e.is(n) && pQ(e)) return !0;
  const i = e.getParent();
  return pQ(i) && i.is(n.getParent());
}
function I3b(t) {
  const e = t.getNodes(),
    n = [[]];
  if (e.length === 1 && pQ(e[0])) return n;
  let i = n[0];
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    !IQe(s) && !wot(s) && !iU(s) || (iU(s) ? r !== 0 && i.length > 0 && (i = [], n.push(i)) : i.push(s));
  }
  return n;
}
function w_I(t) {
  const e = ku();
  if (!Pc(e) || !wYc(e)) return null;
  const n = t ? PCt : Rot,
    i = t ? PCt : X0i;
  if (I3b(e).length > 1) return n;
  const o = e.getNodes()[0];
  if (!pQ(o) && !IQe(o) && !wot(o) && !iU(o)) return null;
  if (pQ(o)) return n;
  const a = uQs(o),
    l = QvI(o),
    c = e.anchor,
    u = e.focus;
  let d, h;
  return u.isBefore(c) ? (d = u, h = c) : (d = c, h = u), a !== null && l !== null && d.key === a.getKey() && d.offset === 0 && h.key === l.getKey() && h.offset === l.getTextContentSize() ? n : i;
}
function x3b(t) {
  const e = ku();
  if (!Pc(e) || !wYc(e)) return !1;
  const n = I3b(e),
    i = n.length;
  if (n.length > 1) {
    for (let a = 0; a < i; a++) {
      const l = n[a];
      if (l.length > 0) {
        let c = l[0];
        a === 0 && (c = uQs(c)), c !== null && (t === Rot ? c.insertBefore(ppe()) : wot(c) && c.remove());
      }
    }
    return !0;
  }
  const s = e.getNodes()[0];
  if (!pQ(s) && !IQe(s) && !wot(s) && !iU(s)) return !1;
  if (pQ(s)) return t === Rot && e.insertNodes([ppe()]), !0;
  const o = uQs(s);
  return o === null ? !1 : (t === Rot ? iU(o) ? o.insertAfter(ppe()) : o.insertBefore(ppe()) : wot(o) && o.remove(), !0);
}