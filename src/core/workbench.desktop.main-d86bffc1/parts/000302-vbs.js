function vbs(e) {
  return new u0n({
    find: e.find,
    handler: ({
      state: t,
      range: n,
      match: i
    }) => {
      const r = t.doc.resolve(n.from),
        s = wR(e.getAttributes, void 0, i) || {};
      if (!r.node(-1).canReplaceWith(r.index(-1), r.indexAfter(-1), e.type)) return null;
      t.tr.delete(n.from, n.to).setBlockType(n.from, n.from, e.type, s);
    },
    undoable: e.undoable
  });
}
function q6t(e) {
  return new u0n({
    find: e.find,
    handler: ({
      state: t,
      range: n,
      match: i,
      chain: r
    }) => {
      const s = wR(e.getAttributes, void 0, i) || {},
        o = t.tr.delete(n.from, n.to),
        c = o.doc.resolve(n.from).blockRange(),
        l = c && jfs(c, e.type, s);
      if (!l) return null;
      if (o.wrap(c, l), e.keepMarks && e.editor) {
        const {
            selection: h,
            storedMarks: p
          } = t,
          {
            splittableMarks: g
          } = e.editor.extensionManager,
          f = p || h.$to.parentOffset && h.$from.marks();
        if (f) {
          const v = f.filter(b => g.includes(b.type.name));
          o.ensureMarks(v);
        }
      }
      if (e.keepAttributes) {
        const h = e.type.name === "bulletList" || e.type.name === "orderedList" ? "listItem" : "taskList";
        r().updateAttributes(h, s).run();
      }
      const u = o.doc.resolve(n.from - 1).nodeBefore;
      u && u.type === e.type && iZe(o.doc, n.from - 1) && (!e.joinPredicate || e.joinPredicate(i, u)) && o.join(n.from - 1);
    },
    undoable: e.undoable
  });
}
function rsf(e, t) {
  const {
      selection: n
    } = e,
    {
      $from: i
    } = n;
  if (n instanceof M_) {
    const s = i.index();
    return i.parent.canReplaceWith(s, s + 1, t);
  }
  let r = i.depth;
  for (; r >= 0;) {
    const s = i.index(r);
    if (i.node(r).contentMatchAt(s).matchType(t)) return !0;
    r -= 1;
  }
  return !1;
}
function ssf(e) {
  return e.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
}
function _bs(e) {
  if (!e?.trim()) return {};
  const t = {},
    n = [],
    i = e.replace(/["']([^"']*)["']/g, l => (n.push(l), `__QUOTED_${n.length - 1}__`)),
    r = i.match(/(?:^|\s)\.([a-zA-Z][\w-]*)/g);
  if (r) {
    const l = r.map(u => u.trim().slice(1));
    t.class = l.join(" ");
  }
  const s = i.match(/(?:^|\s)#([a-zA-Z][\w-]*)/);
  s && (t.id = s[1]);
  const o = /([a-zA-Z][\w-]*)\s*=\s*(__QUOTED_\d+__)/g;
  Array.from(i.matchAll(o)).forEach(([, l, u]) => {
    var h;
    const p = parseInt(((h = u.match(/__QUOTED_(\d+)__/)) == null ? void 0 : h[1]) || "0", 10),
      g = n[p];
    g && (t[l] = g.slice(1, -1));
  });
  const c = i.replace(/(?:^|\s)\.([a-zA-Z][\w-]*)/g, "").replace(/(?:^|\s)#([a-zA-Z][\w-]*)/g, "").replace(/([a-zA-Z][\w-]*)\s*=\s*__QUOTED_\d+__/g, "").trim();
  return c && c.split(/\s+/).filter(Boolean).forEach(u => {
    u.match(/^[a-zA-Z][\w-]*$/) && (t[u] = !0);
  }), t;
}
function bbs(e) {
  if (!e || Object.keys(e).length === 0) return "";
  const t = [];
  return e.class && String(e.class).split(/\s+/).filter(Boolean).forEach(i => t.push(`.${i}`)), e.id && t.push(`#${e.id}`), Object.entries(e).forEach(([n, i]) => {
    n === "class" || n === "id" || (i === !0 ? t.push(n) : i !== !1 && i != null && t.push(`${n}="${String(i)}"`));
  }), t.join(" ");
}
function osf(e) {
  const {
      nodeName: t,
      name: n,
      parseAttributes: i = _bs,
      serializeAttributes: r = bbs,
      defaultAttributes: s = {},
      requiredAttributes: o = [],
      allowedAttributes: a
    } = e,
    c = n || t,
    l = u => {
      if (!a) return u;
      const h = {};
      return a.forEach(p => {
        p in u && (h[p] = u[p]);
      }), h;
    };
  return {
    parseMarkdown: (u, h) => {
      const p = {
        ...s,
        ...u.attributes
      };
      return h.createNode(t, p, []);
    },
    markdownTokenizer: {
      name: t,
      level: "block",
      start(u) {
        var h;
        const p = new RegExp(`^:::${c}(?:\\s|$)`, "m"),
          g = (h = u.match(p)) == null ? void 0 : h.index;
        return g !== void 0 ? g : -1;
      },
      tokenize(u, h, p) {
        const g = new RegExp(`^:::${c}(?:\\s+\\{([^}]*)\\})?\\s*:::(?:\\n|$)`),
          f = u.match(g);
        if (!f) return;
        const v = f[1] || "",
          b = i(v);
        if (!o.find(w => !(w in b))) return {
          type: t,
          raw: f[0],
          attributes: b
        };
      }
    },
    renderMarkdown: u => {
      const h = l(u.attrs || {}),
        p = r(h),
        g = p ? ` {${p}}` : "";
      return `:::${c}${g} :::`;
    }
  };
}
function asf(e) {
  const {
      nodeName: t,
      name: n,
      getContent: i,
      parseAttributes: r = _bs,
      serializeAttributes: s = bbs,
      defaultAttributes: o = {},
      content: a = "block",
      allowedAttributes: c
    } = e,
    l = n || t,
    u = h => {
      if (!c) return h;
      const p = {};
      return c.forEach(g => {
        g in h && (p[g] = h[g]);
      }), p;
    };
  return {
    parseMarkdown: (h, p) => {
      let g;
      if (i) {
        const v = i(h);
        g = typeof v == "string" ? [{
          type: "text",
          text: v
        }] : v;
      } else a === "block" ? g = p.parseChildren(h.tokens || []) : g = p.parseInline(h.tokens || []);
      const f = {
        ...o,
        ...h.attributes
      };
      return p.createNode(t, f, g);
    },
    markdownTokenizer: {
      name: t,
      level: "block",
      start(h) {
        var p;
        const g = new RegExp(`^:::${l}`, "m"),
          f = (p = h.match(g)) == null ? void 0 : p.index;
        return f !== void 0 ? f : -1;
      },
      tokenize(h, p, g) {
        var f;
        const v = new RegExp(`^:::${l}(?:\\s+\\{([^}]*)\\})?\\s*\\n`),
          b = h.match(v);
        if (!b) return;
        const [y, w = ""] = b,
          E = r(w);
        let x = 1;
        const A = y.length;
        let M = "";
        const D = /^:::([\w-]*)(\s.*)?/gm,
          L = h.slice(A);
        for (D.lastIndex = 0;;) {
          const O = D.exec(L);
          if (O === null) break;
          const F = O.index,
            H = O[1];
          if (!((f = O[2]) != null && f.endsWith(":::"))) {
            if (H) x += 1;else if (x -= 1, x === 0) {
              const B = L.slice(0, F);
              M = B.trim();
              const G = h.slice(0, A + F + O[0].length);
              let j = [];
              if (M) if (a === "block") for (j = g.blockTokens(B), j.forEach(q => {
                q.text && (!q.tokens || q.tokens.length === 0) && (q.tokens = g.inlineTokens(q.text));
              }); j.length > 0;) {
                const q = j[j.length - 1];
                if (q.type === "paragraph" && (!q.text || q.text.trim() === "")) j.pop();else break;
              } else j = g.inlineTokens(M);
              return {
                type: t,
                raw: G,
                attributes: E,
                content: M,
                tokens: j
              };
            }
          }
        }
      }
    },
    renderMarkdown: (h, p) => {
      const g = u(h.attrs || {}),
        f = s(g),
        v = f ? ` {${f}}` : "",
        b = p.renderChildren(h.content || [], `

`);
      return `:::${l}${v}

${b}

:::`;
    }
  };
}
function csf(e) {
  if (!e.trim()) return {};
  const t = {},
    n = /(\w+)=(?:"([^"]*)"|'([^']*)')/g;
  let i = n.exec(e);
  for (; i !== null;) {
    const [, r, s, o] = i;
    t[r] = s || o, i = n.exec(e);
  }
  return t;
}
function lsf(e) {
  return Object.entries(e).filter(([, t]) => t != null).map(([t, n]) => `${t}="${n}"`).join(" ");
}
function bvl(e) {
  const {
      nodeName: t,
      name: n,
      getContent: i,
      parseAttributes: r = csf,
      serializeAttributes: s = lsf,
      defaultAttributes: o = {},
      selfClosing: a = !1,
      allowedAttributes: c
    } = e,
    l = n || t,
    u = p => {
      if (!c) return p;
      const g = {};
      return c.forEach(f => {
        const v = typeof f == "string" ? f : f.name,
          b = typeof f == "string" ? void 0 : f.skipIfDefault;
        if (v in p) {
          const y = p[v];
          if (b !== void 0 && y === b) return;
          g[v] = y;
        }
      }), g;
    },
    h = l.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return {
    parseMarkdown: (p, g) => {
      const f = {
        ...o,
        ...p.attributes
      };
      if (a) return g.createNode(t, f);
      const v = i ? i(p) : p.content || "";
      return v ? g.createNode(t, f, [g.createTextNode(v)]) : g.createNode(t, f, []);
    },
    markdownTokenizer: {
      name: t,
      level: "inline",
      start(p) {
        const g = a ? new RegExp(`\\[${h}\\s*[^\\]]*\\]`) : new RegExp(`\\[${h}\\s*[^\\]]*\\][\\s\\S]*?\\[\\/${h}\\]`),
          f = p.match(g),
          v = f?.index;
        return v !== void 0 ? v : -1;
      },
      tokenize(p, g, f) {
        const v = a ? new RegExp(`^\\[${h}\\s*([^\\]]*)\\]`) : new RegExp(`^\\[${h}\\s*([^\\]]*)\\]([\\s\\S]*?)\\[\\/${h}\\]`),
          b = p.match(v);
        if (!b) return;
        let y = "",
          w = "";
        if (a) {
          const [, x] = b;
          w = x;
        } else {
          const [, x, A] = b;
          w = x, y = A || "";
        }
        const E = r(w.trim());
        return {
          type: t,
          raw: b[0],
          content: y.trim(),
          attributes: E
        };
      }
    },
    renderMarkdown: p => {
      let g = "";
      i ? g = i(p) : p.content && p.content.length > 0 && (g = p.content.filter(y => y.type === "text").map(y => y.text).join(""));
      const f = u(p.attrs || {}),
        v = s(f),
        b = v ? ` ${v}` : "";
      return a ? `[${l}${b}]` : `[${l}${b}]${g}[/${l}]`;
    }
  };
}
function ybs(e, t, n) {
  var i, r, s, o;
  const a = e.split(`
`),
    c = [];
  let l = "",
    u = 0;
  const h = t.baseIndentSize || 2;
  for (; u < a.length;) {
    const p = a[u],
      g = p.match(t.itemPattern);
    if (!g) {
      if (c.length > 0) break;
      if (p.trim() === "") {
        u += 1, l = `${l}${p}
`;
        continue;
      } else return;
    }
    const f = t.extractItemData(g),
      {
        indentLevel: v,
        mainContent: b
      } = f;
    l = `${l}${p}
`;
    const y = [b];
    for (u += 1; u < a.length;) {
      const A = a[u];
      if (A.trim() === "") {
        const D = a.slice(u + 1).findIndex(F => F.trim() !== "");
        if (D === -1) break;
        if ((((r = (i = a[u + 1 + D].match(/^(\s*)/)) == null ? void 0 : i[1]) == null ? void 0 : r.length) || 0) > v) {
          y.push(A), l = `${l}${A}
`, u += 1;
          continue;
        } else break;
      }
      if ((((o = (s = A.match(/^(\s*)/)) == null ? void 0 : s[1]) == null ? void 0 : o.length) || 0) > v) y.push(A), l = `${l}${A}
`, u += 1;else break;
    }
    let w;
    const E = y.slice(1);
    if (E.length > 0) {
      const A = E.map(M => M.slice(v + h)).join(`
`);
      A.trim() && (t.customNestedParser ? w = t.customNestedParser(A) : w = n.blockTokens(A));
    }
    const x = t.createToken(f, w);
    c.push(x);
  }
  if (c.length !== 0) return {
    items: c,
    raw: l
  };
}
function Sbs(e, t, n, i) {
  if (!e || !Array.isArray(e.content)) return "";
  const r = typeof n == "function" ? n(i) : n,
    [s, ...o] = e.content,
    a = t.renderChildren([s]),
    c = [`${r}${a}`];
  return o && o.length > 0 && o.forEach(l => {
    const u = t.renderChildren([l]);
    if (u) {
      const h = u.split(`
`).map(p => p ? t.indent(p) : "").join(`
`);
      c.push(h);
    }
  }), c.join(`
`);
}
function usf(e, t, n = {}) {
  const {
      state: i
    } = t,
    {
      doc: r,
      tr: s
    } = i,
    o = e;
  r.descendants((a, c) => {
    const l = s.mapping.map(c),
      u = s.mapping.map(c) + a.nodeSize;
    let h = null;
    if (a.marks.forEach(g => {
      if (g !== o) return !1;
      h = g;
    }), !h) return;
    let p = !1;
    if (Object.keys(n).forEach(g => {
      n[g] !== h.attrs[g] && (p = !0);
    }), p) {
      const g = e.type.create({
        ...e.attrs,
        ...n
      });
      s.removeMark(l, u, e.type), s.addMark(l, u, g);
    }
  }), s.docChanged && t.view.dispatch(s);
}
function gZe(e) {
  return new L_l({
    find: e.find,
    handler: ({
      state: t,
      range: n,
      match: i,
      pasteEvent: r
    }) => {
      const s = wR(e.getAttributes, void 0, i, r);
      if (s === !1 || s === null) return null;
      const {
          tr: o
        } = t,
        a = i[i.length - 1],
        c = i[0];
      let l = n.to;
      if (a) {
        const u = c.search(/\S/),
          h = n.from + c.indexOf(a),
          p = h + a.length;
        if (mbs(n.from, n.to, t.doc).filter(f => f.mark.type.excluded.find(b => b === e.type && b !== f.mark.type)).filter(f => f.to > h).length) return null;
        p < n.to && o.delete(p, n.to), h > n.from && o.delete(n.from + u, h), l = n.from + u + a.length, o.addMark(n.from + u, l, e.type.create(s || {})), o.removeStoredMark(e.type);
      }
    }
  });
}