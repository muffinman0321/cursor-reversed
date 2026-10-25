function Ioa(t) {
  return new Bdi({
    find: t.find,
    handler: ({
      state: e,
      range: n,
      match: i
    }) => {
      const r = e.doc.resolve(n.from),
        s = V3(t.getAttributes, void 0, i) || {};
      if (!r.node(-1).canReplaceWith(r.index(-1), r.indexAfter(-1), t.type)) return null;
      e.tr.delete(n.from, n.to).setBlockType(n.from, n.from, t.type, s);
    },
    undoable: t.undoable
  });
}
function n1n(t) {
  return new Bdi({
    find: t.find,
    handler: ({
      state: e,
      range: n,
      match: i,
      chain: r
    }) => {
      const s = V3(t.getAttributes, void 0, i) || {},
        o = e.tr.delete(n.from, n.to),
        l = o.doc.resolve(n.from).blockRange(),
        c = l && tra(l, t.type, s);
      if (!c) return null;
      if (o.wrap(l, c), t.keepMarks && t.editor) {
        const {
            selection: d,
            storedMarks: h
          } = e,
          {
            splittableMarks: p
          } = t.editor.extensionManager,
          f = h || d.$to.parentOffset && d.$from.marks();
        if (f) {
          const g = f.filter(_ => p.includes(_.type.name));
          o.ensureMarks(g);
        }
      }
      if (t.keepAttributes) {
        const d = t.type.name === "bulletList" || t.type.name === "orderedList" ? "listItem" : "taskList";
        r().updateAttributes(d, s).run();
      }
      const u = o.doc.resolve(n.from - 1).nodeBefore;
      u && u.type === t.type && bSt(o.doc, n.from - 1) && (!t.joinPredicate || t.joinPredicate(i, u)) && o.join(n.from - 1);
    },
    undoable: t.undoable
  });
}
function G01(t, e) {
  const {
      selection: n
    } = t,
    {
      $from: i
    } = n;
  if (n instanceof O1) {
    const s = i.index();
    return i.parent.canReplaceWith(s, s + 1, e);
  }
  let r = i.depth;
  for (; r >= 0;) {
    const s = i.index(r);
    if (i.node(r).contentMatchAt(s).matchType(e)) return !0;
    r -= 1;
  }
  return !1;
}
function q01(t) {
  return t.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
}
function xoa(t) {
  if (!t?.trim()) return {};
  const e = {},
    n = [],
    i = t.replace(/["']([^"']*)["']/g, c => (n.push(c), `__QUOTED_${n.length - 1}__`)),
    r = i.match(/(?:^|\s)\.([a-zA-Z][\w-]*)/g);
  if (r) {
    const c = r.map(u => u.trim().slice(1));
    e.class = c.join(" ");
  }
  const s = i.match(/(?:^|\s)#([a-zA-Z][\w-]*)/);
  s && (e.id = s[1]);
  const o = /([a-zA-Z][\w-]*)\s*=\s*(__QUOTED_\d+__)/g;
  Array.from(i.matchAll(o)).forEach(([, c, u]) => {
    var d;
    const h = parseInt(((d = u.match(/__QUOTED_(\d+)__/)) == null ? void 0 : d[1]) || "0", 10),
      p = n[h];
    p && (e[c] = p.slice(1, -1));
  });
  const l = i.replace(/(?:^|\s)\.([a-zA-Z][\w-]*)/g, "").replace(/(?:^|\s)#([a-zA-Z][\w-]*)/g, "").replace(/([a-zA-Z][\w-]*)\s*=\s*__QUOTED_\d+__/g, "").trim();
  return l && l.split(/\s+/).filter(Boolean).forEach(u => {
    u.match(/^[a-zA-Z][\w-]*$/) && (e[u] = !0);
  }), e;
}
function Aoa(t) {
  if (!t || Object.keys(t).length === 0) return "";
  const e = [];
  return t.class && String(t.class).split(/\s+/).filter(Boolean).forEach(i => e.push(`.${i}`)), t.id && e.push(`#${t.id}`), Object.entries(t).forEach(([n, i]) => {
    n === "class" || n === "id" || (i === !0 ? e.push(n) : i !== !1 && i != null && e.push(`${n}="${String(i)}"`));
  }), e.join(" ");
}
function z01(t) {
  const {
      nodeName: e,
      name: n,
      parseAttributes: i = xoa,
      serializeAttributes: r = Aoa,
      defaultAttributes: s = {},
      requiredAttributes: o = [],
      allowedAttributes: a
    } = t,
    l = n || e,
    c = u => {
      if (!a) return u;
      const d = {};
      return a.forEach(h => {
        h in u && (d[h] = u[h]);
      }), d;
    };
  return {
    parseMarkdown: (u, d) => {
      const h = {
        ...s,
        ...u.attributes
      };
      return d.createNode(e, h, []);
    },
    markdownTokenizer: {
      name: e,
      level: "block",
      start(u) {
        var d;
        const h = new RegExp(`^:::${l}(?:\\s|$)`, "m"),
          p = (d = u.match(h)) == null ? void 0 : d.index;
        return p !== void 0 ? p : -1;
      },
      tokenize(u, d, h) {
        const p = new RegExp(`^:::${l}(?:\\s+\\{([^}]*)\\})?\\s*:::(?:\\n|$)`),
          f = u.match(p);
        if (!f) return;
        const g = f[1] || "",
          _ = i(g);
        if (!o.find(y => !(y in _))) return {
          type: e,
          raw: f[0],
          attributes: _
        };
      }
    },
    renderMarkdown: u => {
      const d = c(u.attrs || {}),
        h = r(d),
        p = h ? ` {${h}}` : "";
      return `:::${l}${p} :::`;
    }
  };
}
function V01(t) {
  const {
      nodeName: e,
      name: n,
      getContent: i,
      parseAttributes: r = xoa,
      serializeAttributes: s = Aoa,
      defaultAttributes: o = {},
      content: a = "block",
      allowedAttributes: l
    } = t,
    c = n || e,
    u = d => {
      if (!l) return d;
      const h = {};
      return l.forEach(p => {
        p in d && (h[p] = d[p]);
      }), h;
    };
  return {
    parseMarkdown: (d, h) => {
      let p;
      if (i) {
        const g = i(d);
        p = typeof g == "string" ? [{
          type: "text",
          text: g
        }] : g;
      } else a === "block" ? p = h.parseChildren(d.tokens || []) : p = h.parseInline(d.tokens || []);
      const f = {
        ...o,
        ...d.attributes
      };
      return h.createNode(e, f, p);
    },
    markdownTokenizer: {
      name: e,
      level: "block",
      start(d) {
        var h;
        const p = new RegExp(`^:::${c}`, "m"),
          f = (h = d.match(p)) == null ? void 0 : h.index;
        return f !== void 0 ? f : -1;
      },
      tokenize(d, h, p) {
        var f;
        const g = new RegExp(`^:::${c}(?:\\s+\\{([^}]*)\\})?\\s*\\n`),
          _ = d.match(g);
        if (!_) return;
        const [b, y = ""] = _,
          S = r(y);
        let k = 1;
        const w = b.length;
        let T = "";
        const I = /^:::([\w-]*)(\s.*)?/gm,
          A = d.slice(w);
        for (I.lastIndex = 0;;) {
          const P = I.exec(A);
          if (P === null) break;
          const M = P.index,
            N = P[1];
          if (!((f = P[2]) != null && f.endsWith(":::"))) {
            if (N) k += 1;else if (k -= 1, k === 0) {
              const O = A.slice(0, M);
              T = O.trim();
              const U = d.slice(0, w + M + P[0].length);
              let j = [];
              if (T) if (a === "block") for (j = p.blockTokens(O), j.forEach($ => {
                $.text && (!$.tokens || $.tokens.length === 0) && ($.tokens = p.inlineTokens($.text));
              }); j.length > 0;) {
                const $ = j[j.length - 1];
                if ($.type === "paragraph" && (!$.text || $.text.trim() === "")) j.pop();else break;
              } else j = p.inlineTokens(T);
              return {
                type: e,
                raw: U,
                attributes: S,
                content: T,
                tokens: j
              };
            }
          }
        }
      }
    },
    renderMarkdown: (d, h) => {
      const p = u(d.attrs || {}),
        f = s(p),
        g = f ? ` {${f}}` : "",
        _ = h.renderChildren(d.content || [], `

`);
      return `:::${c}${g}

${_}

:::`;
    }
  };
}
function K01(t) {
  if (!t.trim()) return {};
  const e = {},
    n = /(\w+)=(?:"([^"]*)"|'([^']*)')/g;
  let i = n.exec(t);
  for (; i !== null;) {
    const [, r, s, o] = i;
    e[r] = s || o, i = n.exec(t);
  }
  return e;
}
function Y01(t) {
  return Object.entries(t).filter(([, e]) => e != null).map(([e, n]) => `${e}="${n}"`).join(" ");
}
function Q1h(t) {
  const {
      nodeName: e,
      name: n,
      getContent: i,
      parseAttributes: r = K01,
      serializeAttributes: s = Y01,
      defaultAttributes: o = {},
      selfClosing: a = !1,
      allowedAttributes: l
    } = t,
    c = n || e,
    u = h => {
      if (!l) return h;
      const p = {};
      return l.forEach(f => {
        const g = typeof f == "string" ? f : f.name,
          _ = typeof f == "string" ? void 0 : f.skipIfDefault;
        if (g in h) {
          const b = h[g];
          if (_ !== void 0 && b === _) return;
          p[g] = b;
        }
      }), p;
    },
    d = c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return {
    parseMarkdown: (h, p) => {
      const f = {
        ...o,
        ...h.attributes
      };
      if (a) return p.createNode(e, f);
      const g = i ? i(h) : h.content || "";
      return g ? p.createNode(e, f, [p.createTextNode(g)]) : p.createNode(e, f, []);
    },
    markdownTokenizer: {
      name: e,
      level: "inline",
      start(h) {
        const p = a ? new RegExp(`\\[${d}\\s*[^\\]]*\\]`) : new RegExp(`\\[${d}\\s*[^\\]]*\\][\\s\\S]*?\\[\\/${d}\\]`),
          f = h.match(p),
          g = f?.index;
        return g !== void 0 ? g : -1;
      },
      tokenize(h, p, f) {
        const g = a ? new RegExp(`^\\[${d}\\s*([^\\]]*)\\]`) : new RegExp(`^\\[${d}\\s*([^\\]]*)\\]([\\s\\S]*?)\\[\\/${d}\\]`),
          _ = h.match(g);
        if (!_) return;
        let b = "",
          y = "";
        if (a) {
          const [, k] = _;
          y = k;
        } else {
          const [, k, w] = _;
          y = k, b = w || "";
        }
        const S = r(y.trim());
        return {
          type: e,
          raw: _[0],
          content: b.trim(),
          attributes: S
        };
      }
    },
    renderMarkdown: h => {
      let p = "";
      i ? p = i(h) : h.content && h.content.length > 0 && (p = h.content.filter(b => b.type === "text").map(b => b.text).join(""));
      const f = u(h.attrs || {}),
        g = s(f),
        _ = g ? ` ${g}` : "";
      return a ? `[${c}${_}]` : `[${c}${_}]${p}[/${c}]`;
    }
  };
}
function Roa(t, e, n) {
  var i, r, s, o;
  const a = t.split(`
`),
    l = [];
  let c = "",
    u = 0;
  const d = e.baseIndentSize || 2;
  for (; u < a.length;) {
    const h = a[u],
      p = h.match(e.itemPattern);
    if (!p) {
      if (l.length > 0) break;
      if (h.trim() === "") {
        u += 1, c = `${c}${h}
`;
        continue;
      } else return;
    }
    const f = e.extractItemData(p),
      {
        indentLevel: g,
        mainContent: _
      } = f;
    c = `${c}${h}
`;
    const b = [_];
    for (u += 1; u < a.length;) {
      const w = a[u];
      if (w.trim() === "") {
        const I = a.slice(u + 1).findIndex(M => M.trim() !== "");
        if (I === -1) break;
        if ((((r = (i = a[u + 1 + I].match(/^(\s*)/)) == null ? void 0 : i[1]) == null ? void 0 : r.length) || 0) > g) {
          b.push(w), c = `${c}${w}
`, u += 1;
          continue;
        } else break;
      }
      if ((((o = (s = w.match(/^(\s*)/)) == null ? void 0 : s[1]) == null ? void 0 : o.length) || 0) > g) b.push(w), c = `${c}${w}
`, u += 1;else break;
    }
    let y;
    const S = b.slice(1);
    if (S.length > 0) {
      const w = S.map(T => T.slice(g + d)).join(`
`);
      w.trim() && (e.customNestedParser ? y = e.customNestedParser(w) : y = n.blockTokens(w));
    }
    const k = e.createToken(f, y);
    l.push(k);
  }
  if (l.length !== 0) return {
    items: l,
    raw: c
  };
}
function Poa(t, e, n, i) {
  if (!t || !Array.isArray(t.content)) return "";
  const r = typeof n == "function" ? n(i) : n,
    [s, ...o] = t.content,
    a = e.renderChildren([s]),
    l = [`${r}${a}`];
  return o && o.length > 0 && o.forEach(c => {
    const u = e.renderChildren([c]);
    if (u) {
      const d = u.split(`
`).map(h => h ? e.indent(h) : "").join(`
`);
      l.push(d);
    }
  }), l.join(`
`);
}
function X01(t, e, n = {}) {
  const {
      state: i
    } = e,
    {
      doc: r,
      tr: s
    } = i,
    o = t;
  r.descendants((a, l) => {
    const c = s.mapping.map(l),
      u = s.mapping.map(l) + a.nodeSize;
    let d = null;
    if (a.marks.forEach(p => {
      if (p !== o) return !1;
      d = p;
    }), !d) return;
    let h = !1;
    if (Object.keys(n).forEach(p => {
      n[p] !== d.attrs[p] && (h = !0);
    }), h) {
      const p = t.type.create({
        ...t.attrs,
        ...n
      });
      s.removeMark(c, u, t.type), s.addMark(c, u, p);
    }
  }), s.docChanged && e.view.dispatch(s);
}
function DSt(t) {
  return new hkh({
    find: t.find,
    handler: ({
      state: e,
      range: n,
      match: i,
      pasteEvent: r
    }) => {
      const s = V3(t.getAttributes, void 0, i, r);
      if (s === !1 || s === null) return null;
      const {
          tr: o
        } = e,
        a = i[i.length - 1],
        l = i[0];
      let c = n.to;
      if (a) {
        const u = l.search(/\S/),
          d = n.from + l.indexOf(a),
          h = d + a.length;
        if (Coa(n.from, n.to, e.doc).filter(f => f.mark.type.excluded.find(_ => _ === t.type && _ !== f.mark.type)).filter(f => f.to > d).length) return null;
        h < n.to && o.delete(h, n.to), d > n.from && o.delete(n.from + u, d), c = n.from + u + a.length, o.addMark(n.from + u, c, t.type.create(s || {})), o.removeStoredMark(t.type);
      }
    }
  });
}