function C_I(t, e) {
  if (!t.hasNodes([xQe, GYi])) throw new Error("CodeHighlightPlugin: CodeBlockElementNode or CodeHighlightNode not registered on editor");
  e == null && (e = b_I);
  try {
    t.getEditorState().read(() => {
      kYc(d => {
        Hjn(d, t, e);
      });
    });
  } catch (d) {
    console.error("[TokenHighlighting] Error during initial highlight:", d);
  }
  const n = t.registerUpdateListener(({
      editorState: d
    }) => {
      let h = !1;
      d.read(() => {
        kYc(p => {
          zYi.add(p.getKey()), Hjn(p, t, e), h = !0;
        });
      }), h && n();
    }),
    i = t.registerNodeTransform(_qe, d => {
      t.isComposing() || E3b(d, t, e);
    }),
    r = t.registerNodeTransform(xQe, d => {
      t.isComposing() || Hjn(d, t, e);
    }),
    s = t.registerNodeTransform(GYi, d => {
      t.isComposing() || E3b(d, t, e);
    }),
    o = t.registerCommand(Aot, d => {
      const h = w_I(d.shiftKey);
      return h === null ? !1 : (d.preventDefault(), t.dispatchCommand(h, void 0), !0);
    }, vR),
    a = t.registerCommand(X0i, () => {
      const d = ku();
      return wYc(d) ? ($En([ppe()]), !0) : !1;
    }, vR),
    l = t.registerCommand(Rot, d => x3b(Rot), vR),
    c = t.registerCommand(PCt, d => x3b(PCt), vR),
    u = HI.onDidChange(d => {
      try {
        const h = globalThis.__richTextEditorVsContext;
        t.getEditorState().read(() => {
          kYc(p => {
            const f = _Yc(p.getLanguage(), h?.languageService);
            d.changedLanguages.includes(f) && (zYi.add(p.getKey()), Hjn(p, t, e));
          });
        });
      } catch {}
    });
  return () => {
    i(), r(), s(), o(), a(), l(), c(), u.dispose?.();
  };
}
E(), _i(), ix(), D0(), Ri();
function T_I() {
  const [t] = RS(),
    e = n => {
      if (!vr) return !1;
      const {
        key: i,
        altKey: r,
        metaKey: s,
        ctrlKey: o,
        shiftKey: a
      } = n;
      return i === "Backspace" && r && !s && !o && !a ? (n.preventDefault(), n.stopPropagation(), t.dispatchCommand(Tot, !0), !0) : i === "Delete" && r && !s && !o && !a ? (n.preventDefault(), n.stopPropagation(), t.dispatchCommand(Tot, !1), !0) : !1;
    };
  return jn(() => {
    const n = t.registerCommand(ACt, e, dqe);
    return () => n();
  }), jn(() => {
    const n = t.getRootElement();
    if (!n) return;
    const i = r => {
      e(r) && r.stopImmediatePropagation?.();
    };
    return n.addEventListener("keydown", i, {
      capture: !0
    }), () => n.removeEventListener("keydown", i, {
      capture: !0
    });
  }), null;
}
var E_I = Ct("<div>"),
  I_I = Ct("<div class=markdown-lexical-editor-placeholder>"),
  mQs = new WeakMap();
function A3b(t, e) {
  let n = Math.abs(t),
    i = Math.abs(e);
  for (; i !== 0;) {
    const r = i;
    i = n % i, n = r;
  }
  return n;
}
function x_I(t) {
  const e = t.split(/\r?\n/);
  let n = 0;
  const i = [];
  for (const o of e) {
    const a = o.match(/^([ \t]+)([*+-]|\d+\.)\s+/);
    if (!a) continue;
    const l = a[1];
    l.includes("	") && n++;
    const c = (l.match(/ /g) || []).length;
    c > 0 && i.push(c);
  }
  if (n > 0) return "	";
  if (i.length === 0) return "    ";
  let r = i[0];
  for (let o = 1; o < i.length; o++) r = A3b(r, i[o]);
  (!r || r > 8) && (r = Math.min(...i));
  const s = Math.max(1, Math.min(8, r));
  return " ".repeat(s);
}
function A_I(t, e) {
  if (!e) return t;
  const n = t.split(/\r?\n/);
  let i = 0;
  const r = [];
  for (const l of n) {
    const c = l.match(/^([ \t]+)([*+-]|\d+\.)\s+/);
    if (!c) continue;
    const u = c[1];
    u.includes("	") && i++;
    const d = (u.match(/ /g) || []).length;
    d > 0 && r.push(d);
  }
  const s = i > 0 && r.length === 0;
  let o = 4;
  if (!s && r.length > 0) {
    let l = r[0];
    for (let c = 1; c < r.length; c++) l = A3b(l, r[c]);
    (!l || l > 8) && (l = Math.min(...r)), o = Math.max(1, Math.min(8, l));
  }
  return n.map(l => {
    const c = l.match(/^([ \t]+)([*+-]|\d+\.)\s+/);
    if (!c) return l;
    const u = c[1],
      d = (g, _, b, y) => {
        const S = y ? "	" : _;
        let k = 0,
          w = 0;
        for (; S.length > 0 && w + S.length <= g.length && g.slice(w, w + S.length) === S;) k++, w += S.length;
        if (k > 0) return k;
        if (y) {
          const I = (g.match(/\t/g) || []).length;
          if (I > 0) return I;
          const A = (g.match(/ /g) || []).length;
          return Math.floor(A / Math.max(1, b));
        }
        const T = (g.match(/ /g) || []).length;
        return Math.floor(T / Math.max(1, b));
      },
      h = s ? "	" : " ".repeat(o),
      p = d(u, h, s ? 1 : o, s),
      f = e.repeat(p);
    return l.replace(/^([ \t]+)/, f);
  }).join(`
`);
}
function R_I(t, e, n) {
  if (!e || !n) return t;
  const i = t.split(/\r?\n/),
    r = e === "	",
    s = r ? 1 : e.length;
  return i.map(a => {
    const l = a.match(/^([ \t]+)([*+-]|\d+\.)\s+/);
    if (!l) return a;
    const c = l[1];
    let u = 0;
    if (r) {
      let p = 0;
      for (; p + 1 <= c.length && c.slice(p, p + 1) === "	";) p += 1, u++;
      if (u === 0) {
        const f = (c.match(/\t/g) || []).length;
        if (f > 0) u = f;else {
          const g = (c.match(/ /g) || []).length;
          u = Math.floor(g / Math.max(1, s));
        }
      }
    } else {
      let h = 0;
      for (; h + s <= c.length && c.slice(h, h + s) === e;) h += s, u++;
      if (u === 0) {
        const p = (c.match(/ /g) || []).length;
        u = Math.floor(p / Math.max(1, s));
      }
    }
    const d = n.repeat(u);
    return a.replace(/^([ \t]+)/, d);
  }).join(`
`);
}
var R3b = {
    dependencies: [pYc],
    export: (t, e) => {
      if (!t || t.getType() !== "heading") return null;
      const n = t,
        i = n.getTag(),
        r = parseInt(i.charAt(1), 10);
      return "#".repeat(r) + " " + e(n);
    },
    regExp: /^(#{1,6})\s/,
    replace: (t, e, n) => {
      const r = `h${n[1].length}`,
        s = jjn(r);
      s.append(...e), t.replace(s), s.select(0, 0);
    },
    type: "element"
  },
  P_I = {
    dependencies: [xQe],
    export: t => {
      if (!pQ(t)) return null;
      const e = t.getLanguage() || "",
        n = t.getCodeText(),
        i = t.getFilePath(),
        r = t.getAutoApplyType(),
        s = t.getIsClickable();
      return `${m3b({
        language: e,
        filePath: i,
        autoApplyType: r,
        clickable: s
      })}
${n}
\`\`\``;
    },
    regExp: /^```([^\r\n]*?)(?:\r?\n|$)/,
    replace: (t, e, n) => {
      const i = n[1] || "",
        r = e.map(p => p.getTextContent()).join(""),
        s = p3b(i),
        o = s.info.language ?? "",
        a = s.info.filePath ?? null,
        l = s.info.autoApplyType,
        c = s.info.clickable === !0,
        u = s.info.startLine,
        d = s.info.endLine,
        h = non(o);
      h.setCodeText(r), a && h.setFilePath(a), l && h.setAutoApplyType(l), c && h.setIsClickable(c), u !== void 0 && h.setStartLine(u), d !== void 0 && h.setEndLine(d), t.replace(h), h.select(0, 0);
    },
    type: "element"
  },
  M_I = /:(\d+)(?:-(\d+))?$/,
  P3b = {
    dependencies: [hQs],
    export: (t, e) => {
      if (!p_I(t)) return null;
      const n = t.getURL();
      let i = !1;
      const r = t.getChildren();
      for (const u of r) if (Au(u) && u.hasFormat("code")) {
        i = !0;
        break;
      }
      const s = e(t);
      if (!n) return s;
      let o = N_I(s);
      i && !s.startsWith("`") && !s.endsWith("`") && (o = `\`${o}\``);
      const a = L_I(n),
        l = t.getTitle(),
        c = l ? ` "${l}"` : "";
      return `[${o}](${a}${c})`;
    },
    importRegExp: /\[([^\]]+)\](?:\(([^)\s]+)(?:\s+"([^"]+)")?\))?/,
    regExp: /\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]+)")?\)$/,
    replace: (t, e) => {
      if (!e) return;
      const [, n, i, r] = e;
      if (!n) return;
      let s = i,
        o = n,
        a = !1;
      const l = n.trim();
      if (l.startsWith("`") && l.endsWith("`") && l.length >= 3 && (o = l.slice(1, -1), a = !0), !s) {
        const d = D_I(n);
        if (!d) return;
        s = d.targetPath, o = d.displayText, a = !0;
      }
      if (!s) return;
      const c = k3b(s, r),
        u = tS(o);
      a && u.toggleFormat("code"), c.append(u), t.replace(c);
    },
    trigger: ")",
    type: "text-match"
  };
function D_I(t) {
  const e = t.trim();
  if (!e.startsWith("`") || !e.endsWith("`") || e.length < 3) return;
  const n = e.slice(1, -1).trim();
  if (!n) return;
  const i = n.match(M_I);
  let r = n;
  if (i && typeof i.index == "number" && (r = n.slice(0, i.index).trim() || n), !!r) return {
    displayText: n,
    targetPath: r
  };
}
function N_I(t) {
  return t.replace(/\[/g, "\\[").replace(/]/g, "\\]");
}
function L_I(t) {
  return t.replace(/\)/g, "\\)").replace(/\(/g, "\\(");
}
function CYc() {
  const t = [R3b, nYc, iYc, s3b],
    e = [rYc, sYc, oYc, aYc, lYc, uYc, dYc, cYc],
    n = [P3b];
  return [...t, ...e, ...n];
}
function O_I() {
  const t = [R3b, P_I, nYc, iYc, s3b],
    e = [rYc, sYc, oYc, aYc, lYc, uYc, dYc, cYc],
    n = [P3b];
  return [...t, ...e, ...n];
}
function F_I(t) {
  const e = t.vsContext;
  jn(() => {
    typeof window < "u" && (window.__richTextEditorVsContext = t.vsContext);
  });
  let n;
  jn(() => {
    n = t.onMarkdownChange;
  });
  const [i, r] = Yt(void 0),
    s = vt(() => (c, u, d) => {
      if (n) {
        const h = "__markdownConversionTimeout",
          p = window;
        clearTimeout(p[h]), p[h] = setTimeout(() => {
          c.clone().read(() => {
            const g = G_I(d);
            n(g);
          });
        }, 300);
      }
    }),
    o = vt(() => O_I()),
    a = vt(() => ({
      namespace: "markdown-lexical-editor",
      onError: c => {
        console.error("Markdown Lexical Editor error:", c);
      },
      editable: t.editable ?? !0,
      nodes: [pYc, xQe, GYi, hQs, nwi, iwi, ixt, act, GMi, dQs],
      theme: {
        root: "markdown-lexical-editor-root",
        paragraph: "markdown-lexical-editor-paragraph",
        heading: {
          h1: "markdown-lexical-editor-h1",
          h2: "markdown-lexical-editor-h2",
          h3: "markdown-lexical-editor-h3",
          h4: "markdown-lexical-editor-h4",
          h5: "markdown-lexical-editor-h5",
          h6: "markdown-lexical-editor-h6"
        },
        list: {
          nested: {
            listitem: "markdown-lexical-editor-nested-listitem"
          },
          ol: "markdown-lexical-editor-list-ol",
          ul: "markdown-lexical-editor-list-ul",
          listitem: "markdown-lexical-editor-listitem",
          listitemChecked: "markdown-lexical-editor-listitem-checked",
          listitemUnchecked: "markdown-lexical-editor-listitem-unchecked"
        },
        text: {
          bold: "markdown-lexical-editor-text-bold",
          italic: "markdown-lexical-editor-text-italic",
          strikethrough: "markdown-lexical-editor-text-strikethrough",
          underline: "markdown-lexical-editor-text-underline",
          code: "markdown-lexical-editor-text-code"
        },
        code: "markdown-lexical-editor-code-block",
        codeHighlight: {
          default: "code-highlight-default",
          comment: "code-highlight-comment",
          keyword: "code-highlight-keyword",
          string: "code-highlight-string",
          number: "code-highlight-number",
          boolean: "code-highlight-boolean",
          function: "code-highlight-function",
          variable: "code-highlight-variable",
          property: "code-highlight-property",
          class: "code-highlight-class"
        }
      }
    })),
    l = vt(() => {
      let c = 14,
        u = 12;
      try {
        const d = e?.configurationService,
          h = d?.getValue?.("editor.scrollbar.verticalScrollbarSize"),
          p = d?.getValue?.("editor.scrollbar.horizontalScrollbarSize");
        typeof h == "number" && isFinite(h) && (c = h), typeof p == "number" && isFinite(p) && (u = p);
      } catch {}
      return {
        vertical: c,
        horizontal: u
      };
    });
  return Ie(u9e.Provider, {
    get value() {
      return t.vsContext;
    },
    get children() {
      return Ie(ZEl, {
        get initialConfig() {
          return a();
        },
        get children() {
          return Ie(y3b.Provider, {
            get value() {
              return t.footerComponent ?? void 0;
            },
            get children() {
              var c = E_I();
              return je(c, Ie(KvI, {
                get contentEditable() {
                  return Ie(gI, {
                    onlyShowScrollbarOnHover: !0,
                    scrollingDirection: "vertical",
                    style: {
                      height: "100%",
                      width: "100%"
                    },
                    innerContainerStyle: {
                      width: "100%"
                    },
                    contentStyle: {
                      width: "100%"
                    },
                    get nonReactiveElementOptions() {
                      return {
                        verticalScrollbarSize: l().vertical,
                        horizontalScrollbarSize: l().horizontal
                      };
                    },
                    get reactiveElementOptions() {
                      return {
                        verticalScrollbarSize: l().vertical,
                        horizontalScrollbarSize: l().horizontal
                      };
                    },
                    setScrollableRef: u => {
                      r(u), t.setScrollableRef?.(u);
                    },
                    get children() {
                      return Ie(JEl, {
                        get class() {
                          return `markdown-lexical-editor-content-editable ${t.contentClass ?? ""}`;
                        },
                        get style() {
                          return t.contentStyle;
                        }
                      });
                    }
                  });
                },
                get placeholder() {
                  return Kr(() => !!t.placeholder)() ? (() => {
                    var u = I_I();
                    return je(u, () => t.placeholder), u;
                  })() : null;
                },
                errorBoundary: iIl
              }), null), je(c, Ie(eJf, {}), null), je(c, Ie(zvI, {
                get transformers() {
                  return o();
                }
              }), null), je(c, Ie(F00, {}), null), je(c, Ie(I00, {}), null), je(c, Ie(N00, {}), null), je(c, Ie(B_I, {}), null), je(c, Ie(Wk0, {
                get onChange() {
                  return s();
                }
              }), null), je(c, Ie(z_I, {}), null), je(c, Ie(V_I, {}), null), je(c, Ie(q00, {}), null), je(c, Ie(s_I, {}), null), je(c, Ie(r_I, {}), null), je(c, Ie(h_I, {}), null), je(c, Ie(i_I, {
                get resource() {
                  return t.resource;
                }
              }), null), je(c, Ie(T_I, {}), null), je(c, Ie(v_I, {
                get scrollable() {
                  return i();
                }
              }), null), je(c, Ie(q_I, {
                get initialMarkdown() {
                  return t.initialMarkdown;
                },
                get markdown() {
                  return t.markdown;
                },
                get setEditor() {
                  return t.setEditor;
                }
              }), null), je(c, Ie(U_I, {
                get footer() {
                  return t.footerComponent;
                }
              }), null), Wn(u => {
                var d = `markdown-lexical-editor-container ${t.class ?? ""}`,
                  h = {
                    ...(t.style || {}),
                    "--markdown-lexical-editor-scrollbar-width": `${l().vertical}px`,
                    "--markdown-lexical-editor-scrollbar-height": `${l().horizontal}px`
                  };
                return d !== u.e && Lr(c, u.e = d), u.t = Ka(c, h, u.t), u;
              }, {
                e: void 0,
                t: void 0
              }), c;
            }
          });
        }
      });
    }
  });
}
function B_I() {
  const [t] = RS(),
    e = DT(u9e),
    n = vt(() => e?.languageService);
  return jn(() => {
    if (!n()) return;
    const r = C_I(t);
    Zn(() => r());
  }), null;
}
function U_I(t) {
  const [e] = RS(),
    n = vt(() => {
      const l = t.footer;
      return typeof l == "function" ? l() : l;
    });
  let i = null,
    r = !1;
  const s = () => {
      const l = fg(),
        c = l.getChildren(),
        u = [];
      for (const p of c) $jn(p) && u.push(p);
      const d = c[c.length - 1],
        h = $jn(d);
      if (u.length === 0) l.append(gYc());else {
        if (u.length === 1 && h) return;
        for (const p of u) p.remove();
        l.append(gYc());
      }
    },
    o = () => {
      const c = fg().getChildren();
      for (const u of c) $jn(u) && u.remove();
    },
    a = l => {
      i !== null && (clearTimeout(i), i = null), i = setTimeout(() => {
        i = null, !r && (r = !0, e.update(() => {
          l ? s() : o();
        }, {
          discrete: !0
        }), r = !1);
      }, 0);
    };
  return jn(() => {
    const l = !!n(),
      c = e.registerUpdateListener(({
        editorState: u
      }) => {
        r || u.read(() => {
          const h = fg().getChildren(),
            p = [];
          for (const _ of h) $jn(_) && p.push(_);
          const f = h[h.length - 1],
            g = $jn(f);
          l ? (p.length === 0 || p.length > 1 || !g) && a(!0) : p.length > 0 && a(!1);
        });
      });
    a(l), Zn(() => {
      c(), i !== null && (clearTimeout(i), i = null);
    });
  }), null;
}
function j_I(t, e) {
  const n = [];
  let i = 0;
  for (const r of e) {
    if (r.startIndex > i) {
      const s = t.slice(i, r.startIndex);
      s && s.trim().length > 0 && n.push({
        type: "text",
        content: s
      });
    }
    n.push({
      type: "codeBlock",
      content: r
    }), i = r.endIndex;
  }
  if (i < t.length) {
    const r = t.slice(i);
    r && r.trim().length > 0 && n.push({
      type: "text",
      content: r
    });
  }
  return n;
}
function $_I(t) {
  const {
      header: e,
      content: n
    } = t,
    i = e.info.language ?? "",
    r = non(i);
  return r.setCodeText(n), e.info.filePath && r.setFilePath(e.info.filePath), e.info.autoApplyType && r.setAutoApplyType(e.info.autoApplyType), e.info.clickable && r.setIsClickable(!0), e.backtickCount !== void 0 && r.setBacktickCount(e.backtickCount), e.indentation !== void 0 && r.setIndentation(e.indentation), e.info.startLine !== void 0 && r.setStartLine(e.info.startLine), e.info.endLine !== void 0 && r.setEndLine(e.info.endLine), r;
}
function H_I(t, e) {
  const n = t.getChildren(),
    i = n[n.length - 1];
  if (ZS(i)) {
    const r = i.getLastDescendant();
    let s = null;
    if (jA(r)) s = r;else if (jA(r?.getParent())) s = r.getParent();else {
      let o = r;
      for (; o && !jA(o);) o = o.getParent();
      jA(o) && (s = o);
    }
    if (s) {
      s.append(e);
      return;
    }
  }
  t.append(e);
}
function W_I(t, e) {
  if (e.length === 0) return;
  const n = t.getLastChild(),
    i = e[0];
  if (ZS(n) && ZS(i)) {
    const r = n,
      s = i;
    if (r.getListType() === s.getListType()) {
      const o = s.getChildren();
      for (const a of o) r.append(a);
      for (let a = 1; a < e.length; a++) t.append(e[a]);
      return;
    }
  }
  if (SCt(n) && SCt(i)) {
    const r = n,
      o = i.getChildren();
    for (const a of o) r.append(a);
    for (let a = 1; a < e.length; a++) t.append(e[a]);
    return;
  }
  for (const r of e) t.append(r);
}
function M3b(t, e) {
  const n = fg();
  n.clear();
  const i = XvI(e);
  try {
    const s = x_I(e);
    mQs.set(t, s);
  } catch {
    mQs.set(t, "    ");
  }
  if (i.length === 0) {
    o3b(e, CYc());
    return;
  }
  const r = j_I(e, i);
  for (const s of r) if (s.type === "text") {
    const o = mQs.get(t) ?? "    ",
      l = R_I(s.content, o, "    "),
      c = TM();
    o3b(l, CYc(), c);
    const u = c.getChildren();
    W_I(n, u);
  } else {
    const o = s.content,
      a = $_I(o);
    H_I(n, a);
  }
}
function G_I(t) {
  const e = {
      dependencies: [xQe],
      export: l => {
        if (!pQ(l)) return null;
        const c = l.getCodeText(),
          u = l.getLanguage() || "",
          d = l.getBacktickCount() ?? 3,
          h = {
            language: u,
            filePath: l.getFilePath() ?? void 0,
            startLine: l.getStartLine(),
            endLine: l.getEndLine(),
            autoApplyType: l.getAutoApplyType(),
            clickable: l.getIsClickable()
          },
          p = {
            rawHeader: "",
            backtickCount: d,
            indentation: l.getIndentation() ?? 0,
            info: h
          };
        return f3b(p, c);
      },
      regExp: /$^/,
      replace: () => {},
      type: "element"
    },
    n = {
      dependencies: [xQe],
      export: l => {
        if (!pQ(l)) return null;
        const c = l.getCodeText(),
          u = l.getLanguage() || "",
          d = l.getBacktickCount() ?? 3,
          h = {
            language: u,
            filePath: l.getFilePath() ?? void 0,
            startLine: l.getStartLine(),
            endLine: l.getEndLine(),
            autoApplyType: l.getAutoApplyType(),
            clickable: l.getIsClickable()
          },
          p = {
            rawHeader: "",
            backtickCount: d,
            indentation: l.getIndentation() ?? 0,
            info: h
          };
        return `
${f3b(p, c)}
`;
      },
      importRegExp: /$^/,
      regExp: /$^/,
      replace: (l, c) => {},
      trigger: "",
      type: "text-match"
    },
    i = "__FOOTER_INLINE__",
    r = {
      dependencies: [dQs],
      export: l => $jn(l) ? i : null,
      regExp: /$^/,
      replace: () => {},
      type: "element"
    },
    s = [...CYc(), e, r, n];
  let o = jvI(s);
  o = o.replace(/\r?\n\r?\n__FOOTER_INLINE__$/, "").replace(/__FOOTER_INLINE__$/, "").replace(/\r?\n+$/, ""), o = o.replace(/(```[\t ]*)\r?\n\r?\n(```)/g, `$1
$2`);
  const a = mQs.get(t) ?? "    ";
  return A_I(o, a);
}
function q_I(t) {
  const [e] = RS(),
    [n, i] = Yt(!1),
    [r, s] = Yt(void 0);
  return jn(() => {
    t.initialMarkdown && !n() && (e.update(() => {
      const o = fg();
      o.clear(), M3b(e, t.initialMarkdown), o.selectStart();
    }, {
      tag: "preserve-focus"
    }), requestAnimationFrame(() => {
      const o = e.getRootElement();
      o && (o.scrollTop = 0, o.closest(".markdown-lexical-editor-container")?.scrollTo?.(0, 0));
    }), i(!0), s(t.initialMarkdown));
  }), jn(() => {
    const o = t.markdown;
    if (o && o !== r() && n()) {
      const a = e.getRootElement(),
        l = a?.scrollTop ?? 0;
      e.update(() => {
        fg().clear(), M3b(e, o);
      }), a && requestAnimationFrame(() => {
        a.scrollTop = l;
      }), s(o);
    }
  }), jn(() => {
    t.setEditor?.(e);
  }), null;
}
function z_I() {
  const [t] = RS(),
    e = vt(() => () => {
      let i = !1;
      return t.getEditorState().read(() => {
        const r = ku();
        if (!r || !Pc(r)) return;
        let o = r.anchor.getNode();
        for (; o;) {
          if (pQ(o)) {
            i = !0;
            break;
          }
          const a = o.getParent();
          if (!a) break;
          o = a;
        }
      }), i;
    }),
    n = vt(() => i => e()() ? (i.preventDefault(), i.stopPropagation(), t.update(() => {
      const r = ku();
      if (r && Pc(r)) {
        const s = ppe();
        r.insertNodes([s]);
      }
    }), !0) : !1);
  return jn(() => {
    const i = n(),
      r = t.registerCommand(Aot, i, mb);
    return () => {
      r();
    };
  }), null;
}
function V_I() {
  const [t] = RS();
  return jn(() => {
    const e = t.registerCommand(V0i, n => {
      const i = ku();
      if (!Pc(i) || !i.isCollapsed() || n.shiftKey) return !1;
      const r = i.anchor.getNode();
      if (!Au(r) || !r.hasFormat("code")) return !1;
      const s = i.anchor.offset,
        o = r.getTextContentSize();
      return s !== o ? !1 : (n.preventDefault(), n.stopPropagation(), t.update(() => {
        const a = tS(" ");
        r.insertAfter(a), a.select(1, 1);
        const l = ku();
        Pc(l) && l.formatText("code");
      }), !0);
    }, mb);
    return () => e();
  }), null;
}
var K_I = Ct("<div class=global-command-preview-editor><div class=global-command-preview-editor__content>");
function Y_I(t, e, n) {
  return {
    ...mC(() => Ie(X_I, {
      input: n
    }), t, e),
    focus: () => {}
  };
}
function X_I(t) {
  const e = as();
  return (() => {
    var n = K_I(),
      i = n.firstChild;
    return je(i, Ie(F_I, {
      get initialMarkdown() {
        return t.input.getContent();
      },
      editable: !1,
      class: "global-command-preview-editor__richtext",
      style: {
        "--markdown-lexical-editor-max-width": "800px",
        "--markdown-lexical-editor-placeholder-top": "32px"
      },
      contentStyle: {
        "padding-top": "32px",
        "padding-bottom": "64px"
      },
      vsContext: e
    })), n;
  })();
}
var Wjn = class extends xX {
  constructor(t, e, n, i) {
    super(Wjn.ID, t, e, n), this.instantiationService = i, this.rendering = this._register(new ei());
  }
  createEditor(t) {}
  async setInput(t, e, n, i) {
    await super.setInput(t, e, n, i), this.rendering.clear();
    const r = this.getContainer();
    r && (r.tabIndex = 0, r.setAttribute("role", "document"), r.style.outline = "none", this.rendering.value = Y_I(r, this.instantiationService, t));
  }
  focus() {
    super.focus(), this.rendering.value?.focus(), this.getContainer()?.focus();
  }
  layout(t) {}
  clearInput() {
    super.clearInput(), this.rendering.clear();
  }
};
Wjn.ID = "globalCommandPreviewEditor", Wjn = Ae([F(1, Ul), F(2, yi), F(3, _n)], Wjn), E(), BO(), vs(), Gl(), Sn();
var Q_I = "cursor-command-preview",
  TYc = class irr extends MA {
    constructor(e, n) {
      super(), this._commandName = e, this._content = n, this._resource = st.from({
        scheme: Q_I,
        authority: "global",
        path: `/${e}.md`
      });
    }
    get typeId() {
      return irr.TypeID;
    }
    get editorId() {
      return irr.EditorID;
    }
    get resource() {
      return this._resource;
    }
    getName() {
      return `/${this._commandName}`;
    }
    getDescription() {
      return "Global Command Preview";
    }
    getTitle() {
      return Yu(this._resource.path);
    }
    getIcon() {
      return yt.markdown;
    }
    getContent() {
      return this._content;
    }
    async save(e, n) {}
    async revert(e, n) {}
    async resolve() {
      return null;
    }
    toUntyped() {
      return {
        resource: this.resource,
        options: {
          override: irr.EditorID
        }
      };
    }
    matches(e) {
      return super.matches(e) ? !0 : e instanceof irr && e.resource.toString() === this.resource.toString();
    }
  };
TYc.TypeID = "workbench.input.globalCommandPreview", TYc.EditorID = "workbench.editor.globalCommandPreview";
var EYc = TYc,
  Z_I = class {
    canSerialize(t) {
      return !1;
    }
    serialize(t) {}
    deserialize(t, e) {}
  };
Ui.as(Vv.EditorPane).registerEditorPane(YD.create(Wjn, Wjn.ID, "Global Command Preview"), [new qp(EYc)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(EYc.TypeID, Z_I), E(), Lt(), qqe(), To(), E(), Lt(), To(), Ve(), nu(), qqe(), Gu();
var umt = class {
  constructor(t, e) {
    this.quickInputService = t, this.keybindingService = e, this.registry = Ui.as(r4e.Quickaccess);
  }
  provide(t) {
    const e = new Pt();
    return e.add(t.onDidAccept(() => {
      const [n] = t.selectedItems;
      n && this.quickInputService.quickAccess.show(n.prefix, {
        preserveValue: !0
      });
    })), e.add(t.onDidChangeValue(n => {
      const i = this.registry.getQuickAccessProvider(n.substr(umt.PREFIX.length));
      i && i.prefix && i.prefix !== umt.PREFIX && this.quickInputService.quickAccess.show(i.prefix, {
        preserveValue: !0
      });
    })), t.items = this.getQuickAccessProviders().filter(n => n.prefix !== umt.PREFIX), e;
  }
  getQuickAccessProviders() {
    return this.registry.getQuickAccessProviders().sort((e, n) => e.prefix.localeCompare(n.prefix)).flatMap(e => this.createPicks(e));
  }
  createPicks(t) {
    return t.helpEntries.map(e => {
      const n = e.prefix || t.prefix,
        i = n || "\u2026";
      return {
        prefix: n,
        label: i,
        keybinding: e.commandId ? this.keybindingService.lookupKeybinding(e.commandId) : void 0,
        ariaLabel: D(2189, null, i, e.description),
        description: e.description
      };
    });
  }
};
umt.PREFIX = "?", umt = Ae([F(0, Pl), F(1, Nl)], umt), E(), R_(), Xn(), vs(), pRe(), Oa(), Ri(), na(), E(), pRe(), T8t();
var J_I = class extends eNe {
  constructor(t, e, n, i, r) {
    super(t, e, n, i, r);
  }
  getCodeEditorCommandPicks() {
    const t = this.activeTextEditorControl;
    if (!t) return [];
    const e = [];
    for (const n of t.getSupportedActions()) {
      let i;
      n.metadata?.description && ($ci(n.metadata.description) ? i = n.metadata.description : i = {
        original: n.metadata.description,
        value: n.metadata.description
      }), e.push({
        commandId: n.id,
        commandAlias: n.alias,
        commandDescription: i,
        label: m8t(n.label) || n.id
      });
    }
    return e;
  }
};
Lt(), T8t(), ss(), ds(), ur(), _d(), kt(), nu(), au(), cVt(), qqe(), Gu(), er(), Nd(), $o(), id(), jM(), Vi();
var dmt = class extends J_I {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super({
      showAlias: !Eke.isDefaultVariant(),
      noResultsPick: () => ({
        label: D(8829, null),
        commandId: ""
      })
    }, i, r, s, o), this.editorService = t, this.menuService = e, this.extensionService = n, this.configurationService = a, this.editorGroupService = l, this.preferencesService = c, this.productService = u, this.aiRelatedInformationService = d, this.contextKeyService = h, this.useAiRelatedInfo = !1, this.extensionRegistrationRace = Xd(this.extensionService.whenInstalledExtensionsRegistered(), 800), this._register(a.onDidChangeConfiguration(p => this.updateOptions(p))), this.updateOptions();
  }
  get activeTextEditorControl() {
    return this.editorService.activeTextEditorControl;
  }
  get defaultFilterValue() {
    if (this.configuration.preserveInput) return NEi.LAST;
  }
  get configuration() {
    const t = this.configurationService.getValue().workbench.commandPalette;
    return {
      preserveInput: t.preserveInput,
      experimental: t.experimental
    };
  }
  updateOptions(t) {
    if (t && !t.affectsConfiguration("workbench.commandPalette.experimental")) return;
    const e = this.configuration,
      n = e.experimental.suggestCommands && this.productService.commandPaletteSuggestedCommandIds?.length ? new Set(this.productService.commandPaletteSuggestedCommandIds) : void 0;
    this.options.suggestedCommandIds = n, this.useAiRelatedInfo = e.experimental.enableNaturalLanguageSearch;
  }
  async getCommandPicks(t) {
    return await this.extensionRegistrationRace, t.isCancellationRequested ? [] : [...this.getCodeEditorCommandPicks(), ...this.getGlobalCommandPicks()].map(n => ({
      ...n,
      buttons: [{
        iconClass: ni.asClassName(yt.gear),
        tooltip: D(8830, null)
      }],
      trigger: () => (this.preferencesService.openGlobalKeybindingSettings(!1, {
        query: tKE(n.commandId, n.commandWhen)
      }), Rpe.CLOSE_PICKER)
    }));
  }
  hasAdditionalCommandPicks(t, e) {
    return !(!this.useAiRelatedInfo || e.isCancellationRequested || t === "" || !this.aiRelatedInformationService.isEnabled());
  }
  async getAdditionalCommandPicks(t, e, n, i) {
    if (!this.hasAdditionalCommandPicks(n, i)) return [];
    let r;
    try {
      await pd(dmt.AI_RELATED_INFORMATION_DEBOUNCE, i), r = await this.getRelatedInformationPicks(t, e, n, i);
    } catch {
      return [];
    }
    return (e.length || r.length) && r.push({
      type: "separator"
    }), r;
  }
  async getRelatedInformationPicks(t, e, n, i) {
    const r = await this.aiRelatedInformationService.getRelatedInformation(n, [J1b.CommandInformation], i);
    r.sort((a, l) => l.weight - a.weight);
    const s = new Set(e.map(a => a.commandId)),
      o = new Array();
    for (const a of r) {
      if (o.length === dmt.AI_RELATED_INFORMATION_MAX_PICKS) break;
      const l = t.find(c => c.commandId === a.command && !s.has(c.commandId));
      l && o.push(l);
    }
    return o;
  }
  getGlobalCommandPicks() {
    const t = [],
      e = this.editorService.activeEditorPane?.scopedContextKeyService ?? this.editorGroupService.activeGroup?.scopedContextKeyService ?? this.contextKeyService,
      i = this.menuService.getMenuActions(Nt.CommandPalette, e).reduce((r, [, s]) => [...r, ...s], []).filter(r => r instanceof cF && r.enabled);
    for (const r of i) {
      let s = (typeof r.item.title == "string" ? r.item.title : r.item.title.value) || r.item.id;
      const o = typeof r.item.category == "string" ? r.item.category : r.item.category?.value;
      o && (s = D(8831, null, o, s));
      const a = typeof r.item.title != "string" ? r.item.title.original : void 0,
        l = o && r.item.category && typeof r.item.category != "string" ? r.item.category.original : void 0,
        c = a && o ? l ? `${l}: ${a}` : `${o}: ${a}` : a,
        u = r.item.metadata?.description,
        d = u === void 0 || $ci(u) ? u : {
          value: u,
          original: u
        };
      t.push({
        commandId: r.item.id,
        commandWhen: r.item.precondition?.serialize(),
        commandAlias: c,
        label: m8t(s),
        commandDescription: d
      });
    }
    return t;
  }
};
dmt.AI_RELATED_INFORMATION_MAX_PICKS = 5, dmt.AI_RELATED_INFORMATION_DEBOUNCE = 200, dmt = Ae([F(0, mr), F(1, Db), F(2, nd), F(3, _n), F(4, Nl), F(5, sr), F(6, ud), F(7, fi), F(8, wa), F(9, xy), F(10, _c), F(11, PUc), F(12, Dr)], dmt);
var D3b = class Gfy extends ln {
  constructor() {
    super({
      id: Gfy.ID,
      title: xt(8835, "Show All Commands"),
      keybinding: {
        weight: 200,
        when: void 0,
        primary: I8 ? void 0 : dt.CtrlCmd | dt.Shift | Xe.KeyP,
        secondary: [Xe.F1]
      },
      f1: !0
    });
  }
  async run(e) {
    e.get(Pl).quickAccess.show(dmt.PREFIX);
  }
};
D3b.ID = "workbench.action.showCommands";
var Gjn = D3b,
  ebI = class extends ln {
    constructor() {
      super({
        id: "workbench.action.clearCommandHistory",
        title: xt(8836, "Clear Command History"),
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(fi),
        n = t.get(yi),
        i = t.get(ud);
      if (nA.getConfiguredCommandHistoryLength(e) > 0) {
        const {
          confirmed: s
        } = await i.confirm({
          type: "warning",
          message: D(8832, null),
          detail: D(8833, null),
          primaryButton: D(8834, null)
        });
        if (!s) return;
        nA.clearHistory(e, n);
      }
    }
  };
ss(), Vi(), ug(), hf();
var N3b = Ui.as(r4e.Quickaccess);
N3b.registerQuickAccessProvider({
  ctor: umt,
  prefix: umt.PREFIX,
  placeholder: D(8837, null, umt.PREFIX),
  helpEntries: [{
    description: D(8838, null),
    commandCenterOrder: 70,
    commandCenterLabel: D(8839, null)
  }]
}), N3b.registerQuickAccessProvider({
  ctor: dmt,
  prefix: dmt.PREFIX,
  contextKey: "inCommandsPicker",
  placeholder: D(8840, null),
  helpEntries: [{
    description: D(8841, null),
    commandId: Gjn.ID,
    commandCenterOrder: 20
  }]
}), Gi.appendMenuItem(Nt.MenubarViewMenu, {
  group: "1_open",
  command: {
    id: Gjn.ID,
    title: D(8842, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarHelpMenu, {
  group: "1_welcome",
  command: {
    id: Gjn.ID,
    title: D(8843, null)
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarGoMenu, {
  group: "5_infile_nav",
  command: {
    id: "workbench.action.gotoLine",
    title: D(8844, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.GlobalActivity, {
  group: "1_command",
  command: {
    id: Gjn.ID,
    title: D(8845, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.EditorContext, {
  group: "z_commands",
  when: ft.and(ui.editorSimpleInput.toNegated(), ft.notEquals(BA.key, !0)),
  command: {
    id: Gjn.ID,
    title: D(8846, null)
  },
  order: 1
}), Ht(ebI), Ht(Gjn), E(), Lt(), Gl(), To(), Jf(), sa(), cd(), fs(), fU(), E(), y_(), jp(), Ve(), ho(), bd(), $o(), Xn(), lf(), ZI(), fU(), Yi(), NXt(), cd(), Nd();