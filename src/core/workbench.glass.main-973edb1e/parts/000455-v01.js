function v01(t) {
  var e = S1h && t.metaKey && t.shiftKey && !t.ctrlKey && !t.altKey || k1h && t.shiftKey && t.key && t.key.length == 1 || t.key == "Unidentified",
    n = !e && t.key || (t.shiftKey ? Pdi : Sit)[t.keyCode] || t.key || "Unidentified";
  return n == "Esc" && (n = "Escape"), n == "Del" && (n = "Delete"), n == "Left" && (n = "ArrowLeft"), n == "Up" && (n = "ArrowUp"), n == "Right" && (n = "ArrowRight"), n == "Down" && (n = "ArrowDown"), n;
}
var Sit,
  Pdi,
  S1h,
  k1h,
  GP,
  GP,
  GP,
  g3r,
  _01 = L({
    "index.js"() {
      for (E(), Sit = {
        8: "Backspace",
        9: "Tab",
        10: "Enter",
        12: "NumLock",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        44: "PrintScreen",
        45: "Insert",
        46: "Delete",
        59: ";",
        61: "=",
        91: "Meta",
        92: "Meta",
        106: "*",
        107: "+",
        108: ",",
        109: "-",
        110: ".",
        111: "/",
        144: "NumLock",
        145: "ScrollLock",
        160: "Shift",
        161: "Shift",
        162: "Control",
        163: "Control",
        164: "Alt",
        165: "Alt",
        173: "-",
        186: ";",
        187: "=",
        188: ",",
        189: "-",
        190: ".",
        191: "/",
        192: "`",
        219: "[",
        220: "\\",
        221: "]",
        222: "'"
      }, Pdi = {
        48: ")",
        49: "!",
        50: "@",
        51: "#",
        52: "$",
        53: "%",
        54: "^",
        55: "&",
        56: "*",
        57: "(",
        59: ":",
        61: "+",
        173: "_",
        186: ":",
        187: "+",
        188: "<",
        189: "_",
        190: ">",
        191: "?",
        192: "~",
        219: "{",
        220: "|",
        221: "}",
        222: '"'
      }, S1h = typeof navigator < "u" && /Mac/.test(navigator.platform), k1h = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), GP = 0; GP < 10; GP++) Sit[48 + GP] = Sit[96 + GP] = String(GP);
      for (GP = 1; GP <= 24; GP++) Sit[GP + 111] = "F" + GP;
      for (GP = 65; GP <= 90; GP++) Sit[GP] = String.fromCharCode(GP + 32), Pdi[GP] = String.fromCharCode(GP);
      for (g3r in Sit) Pdi.hasOwnProperty(g3r) || (Pdi[g3r] = Sit[g3r]);
    }
  });
function b01(t) {
  let e = t.split(/-(?!$)/),
    n = e[e.length - 1];
  n == "Space" && (n = " ");
  let i, r, s, o;
  for (let a = 0; a < e.length - 1; a++) {
    let l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) o = !0;else if (/^a(lt)?$/i.test(l)) i = !0;else if (/^(c|ctrl|control)$/i.test(l)) r = !0;else if (/^s(hift)?$/i.test(l)) s = !0;else if (/^mod$/i.test(l)) w1h ? o = !0 : r = !0;else throw new Error("Unrecognized modifier name: " + l);
  }
  return i && (n = "Alt-" + n), r && (n = "Ctrl-" + n), o && (n = "Meta-" + n), s && (n = "Shift-" + n), n;
}
function y01(t) {
  let e = Object.create(null);
  for (let n in t) e[b01(n)] = t[n];
  return e;
}
function goa(t, e, n = !0) {
  return e.altKey && (t = "Alt-" + t), e.ctrlKey && (t = "Ctrl-" + t), e.metaKey && (t = "Meta-" + t), n && e.shiftKey && (t = "Shift-" + t), t;
}
function S01(t) {
  return new J1({
    props: {
      handleKeyDown: v3r(t)
    }
  });
}
function v3r(t) {
  let e = y01(t);
  return function (n, i) {
    let r = v01(i),
      s,
      o = e[goa(r, i)];
    if (o && o(n.state, n.dispatch, n)) return !0;
    if (r.length == 1 && r != " ") {
      if (i.shiftKey) {
        let a = e[goa(r, i, !1)];
        if (a && a(n.state, n.dispatch, n)) return !0;
      }
      if ((i.altKey || i.metaKey || i.ctrlKey) && !(C1h && i.ctrlKey && i.altKey) && (s = Sit[i.keyCode]) && s != r) {
        let a = e[goa(s, i)];
        if (a && a(n.state, n.dispatch, n)) return !0;
      }
    }
    return !1;
  };
}
var w1h,
  C1h,
  _3r = L({
    "index.js"() {
      E(), _01(), R0(), w1h = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), C1h = typeof navigator < "u" && /Win/.test(navigator.platform);
    }
  }),
  T1h = L({
    "index.js"() {
      E();
    }
  });
function b3r(t) {
  const {
    state: e,
    transaction: n
  } = t;
  let {
      selection: i
    } = n,
    {
      doc: r
    } = n,
    {
      storedMarks: s
    } = n;
  return {
    ...e,
    apply: e.apply.bind(e),
    applyTransaction: e.applyTransaction.bind(e),
    plugins: e.plugins,
    schema: e.schema,
    reconfigure: e.reconfigure.bind(e),
    toJSON: e.toJSON.bind(e),
    get storedMarks() {
      return s;
    },
    get selection() {
      return i;
    },
    get doc() {
      return r;
    },
    get tr() {
      return i = n.selection, r = n.doc, s = n.storedMarks, n;
    }
  };
}
function Oz(t, e) {
  if (typeof t == "string") {
    if (!e.nodes[t]) throw Error(`There is no node type named '${t}'. Maybe you forgot to add the extension?`);
    return e.nodes[t];
  }
  return t;
}
function voa(t) {
  return Object.prototype.toString.call(t) === "[object RegExp]";
}
function y3r(t, e, n = {
  strict: !0
}) {
  const i = Object.keys(e);
  return i.length ? i.every(r => n.strict ? e[r] === t[r] : voa(e[r]) ? e[r].test(t[r]) : e[r] === t[r]) : !0;
}
function E1h(t, e, n = {}) {
  return t.find(i => i.type === e && y3r(Object.fromEntries(Object.keys(n).map(r => [r, i.attrs[r]])), n));
}
function I1h(t, e, n = {}) {
  return !!E1h(t, e, n);
}
function Mdi(t, e, n) {
  var i;
  if (!t || !e) return;
  let r = t.parent.childAfter(t.parentOffset);
  if ((!r.node || !r.node.marks.some(u => u.type === e)) && (r = t.parent.childBefore(t.parentOffset)), !r.node || !r.node.marks.some(u => u.type === e) || (n = n || ((i = r.node.marks[0]) == null ? void 0 : i.attrs), !E1h([...r.node.marks], e, n))) return;
  let o = r.index,
    a = t.start() + r.offset,
    l = o + 1,
    c = a + r.node.nodeSize;
  for (; o > 0 && I1h([...t.parent.child(o - 1).marks], e, n);) o -= 1, a -= t.parent.child(o).nodeSize;
  for (; l < t.parent.childCount && I1h([...t.parent.child(l).marks], e, n);) c += t.parent.child(l).nodeSize, l += 1;
  return {
    from: a,
    to: c
  };
}
function kit(t, e) {
  if (typeof t == "string") {
    if (!e.marks[t]) throw Error(`There is no mark type named '${t}'. Maybe you forgot to add the extension?`);
    return e.marks[t];
  }
  return t;
}
function _oa(t) {
  return t instanceof r_;
}
function wit(t = 0, e = 0, n = 0) {
  return Math.min(Math.max(t, e), n);
}
function x1h(t, e = null) {
  if (!e) return null;
  const n = kS.atStart(t),
    i = kS.atEnd(t);
  if (e === "start" || e === !0) return n;
  if (e === "end") return i;
  const r = n.from,
    s = i.to;
  return e === "all" ? r_.create(t, wit(0, r, s), wit(t.content.size, r, s)) : r_.create(t, wit(e, r, s), wit(e, r, s));
}
function A1h() {
  return navigator.platform === "Android" || /android/i.test(navigator.userAgent);
}
function S3r() {
  return ["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Ddi(t) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${t}</body>`,
    n = s3r(new window.DOMParser(), e, "text/html").body;
  return Moa(n);
}
function Ndi(t, e, n) {
  if (t instanceof WHe || t instanceof xp) return t;
  n = {
    slice: !0,
    parseOptions: {},
    ...n
  };
  const i = typeof t == "object" && t !== null,
    r = typeof t == "string";
  if (i) try {
    if (Array.isArray(t) && t.length > 0) return xp.fromArray(t.map(a => e.nodeFromJSON(a)));
    const o = e.nodeFromJSON(t);
    return n.errorOnInvalidContent && o.check(), o;
  } catch (s) {
    if (n.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", {
      cause: s
    });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", t, "Error:", s), Ndi("", e, n);
  }
  if (r) {
    if (n.errorOnInvalidContent) {
      let o = !1,
        a = "";
      const l = new Via({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        nodes: e.spec.nodes.append({
          __tiptap__private__unknown__catch__all__node: {
            content: "inline*",
            group: "block",
            parseDOM: [{
              tag: "*",
              getAttrs: c => (o = !0, a = typeof c == "string" ? c : c.outerHTML, null)
            }]
          }
        })
      });
      if (n.slice ? lUt.fromSchema(l).parseSlice(Ddi(t), n.parseOptions) : lUt.fromSchema(l).parse(Ddi(t), n.parseOptions), n.errorOnInvalidContent && o) throw new Error("[tiptap error]: Invalid HTML content", {
        cause: new Error(`Invalid element found: ${a}`)
      });
    }
    const s = lUt.fromSchema(e);
    return n.slice ? s.parseSlice(Ddi(t), n.parseOptions).content : s.parse(Ddi(t), n.parseOptions);
  }
  return Ndi("", e, n);
}
function k01(t, e, n) {
  const i = t.steps.length - 1;
  if (i < e) return;
  const r = t.steps[i];
  if (!(r instanceof n_e || r instanceof _he)) return;
  const s = t.mapping.maps[i];
  let o = 0;
  s.forEach((a, l, c, u) => {
    o === 0 && (o = u);
  }), t.setSelection(kS.near(t.doc.resolve(o), n));
}
function R1h() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function w01(t) {
  const e = t.split(/-(?!$)/);
  let n = e[e.length - 1];
  n === "Space" && (n = " ");
  let i, r, s, o;
  for (let a = 0; a < e.length - 1; a += 1) {
    const l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) o = !0;else if (/^a(lt)?$/i.test(l)) i = !0;else if (/^(c|ctrl|control)$/i.test(l)) r = !0;else if (/^s(hift)?$/i.test(l)) s = !0;else if (/^mod$/i.test(l)) S3r() || R1h() ? o = !0 : r = !0;else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return i && (n = `Alt-${n}`), r && (n = `Ctrl-${n}`), o && (n = `Meta-${n}`), s && (n = `Shift-${n}`), n;
}
function MSt(t, e, n = {}) {
  const {
      from: i,
      to: r,
      empty: s
    } = t.selection,
    o = e ? Oz(e, t.schema) : null,
    a = [];
  t.doc.nodesBetween(i, r, (d, h) => {
    if (d.isText) return;
    const p = Math.max(i, h),
      f = Math.min(r, h + d.nodeSize);
    a.push({
      node: d,
      from: p,
      to: f
    });
  });
  const l = r - i,
    c = a.filter(d => o ? o.name === d.node.type.name : !0).filter(d => y3r(d.node.attrs, n, {
      strict: !1
    }));
  return s ? !!c.length : c.reduce((d, h) => d + h.to - h.from, 0) >= l;
}
function k3r(t, e) {
  return e.nodes[t] ? "node" : e.marks[t] ? "mark" : null;
}
function P1h(t, e) {
  const n = typeof e == "string" ? [e] : e;
  return Object.keys(t).reduce((i, r) => (n.includes(r) || (i[r] = t[r]), i), {});
}
function boa(t, e, n = {}, i = {}) {
  return Ndi(t, e, {
    slice: !1,
    parseOptions: n,
    errorOnInvalidContent: i.errorOnInvalidContent
  });
}
function M1h(t, e) {
  const n = kit(e, t.schema),
    {
      from: i,
      to: r,
      empty: s
    } = t.selection,
    o = [];
  s ? (t.storedMarks && o.push(...t.storedMarks), o.push(...t.selection.$head.marks())) : t.doc.nodesBetween(i, r, l => {
    o.push(...l.marks);
  });
  const a = o.find(l => l.type.name === n.name);
  return a ? {
    ...a.attrs
  } : {};
}
function D1h(t, e) {
  const n = new _Dr(t);
  return e.forEach(i => {
    i.steps.forEach(r => {
      n.step(r);
    });
  }), n;
}
function C01(t) {
  for (let e = 0; e < t.edgeCount; e += 1) {
    const {
      type: n
    } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
function T01(t, e, n) {
  const i = [];
  return t.nodesBetween(e.from, e.to, (r, s) => {
    n(r) && i.push({
      node: r,
      pos: s
    });
  }), i;
}
function N1h(t, e) {
  for (let n = t.depth; n > 0; n -= 1) {
    const i = t.node(n);
    if (e(i)) return {
      pos: n > 0 ? t.before(n) : 0,
      start: t.start(n),
      depth: n,
      node: i
    };
  }
}
function w3r(t) {
  return e => N1h(e.$from, t);
}
function Lb(t, e, n) {
  return t.config[e] === void 0 && t.parent ? Lb(t.parent, e, n) : typeof t.config[e] == "function" ? t.config[e].bind({
    ...n,
    parent: t.parent ? Lb(t.parent, e, n) : null
  }) : t.config[e];
}
function C3r(t) {
  return t.map(e => {
    const n = {
        name: e.name,
        options: e.options,
        storage: e.storage
      },
      i = Lb(e, "addExtensions", n);
    return i ? [e, ...C3r(i())] : e;
  }).flat(10);
}
function yoa(t, e) {
  const n = Eyn.fromSchema(e).serializeFragment(t),
    r = document.implementation.createHTMLDocument().createElement("div");
  return r.appendChild(n), r.innerHTML;
}
function L1h(t) {
  return typeof t == "function";
}
function V3(t, e = void 0, ...n) {
  return L1h(t) ? e ? t.bind(e)(...n) : t(...n) : t;
}
function E01(t = {}) {
  return Object.keys(t).length === 0 && t.constructor === Object;
}
function t1n(t) {
  const e = t.filter(r => r.type === "extension"),
    n = t.filter(r => r.type === "node"),
    i = t.filter(r => r.type === "mark");
  return {
    baseExtensions: e,
    nodeExtensions: n,
    markExtensions: i
  };
}
function O1h(t) {
  const e = [],
    {
      nodeExtensions: n,
      markExtensions: i
    } = t1n(t),
    r = [...n, ...i],
    s = {
      default: null,
      validate: void 0,
      rendered: !0,
      renderHTML: null,
      parseHTML: null,
      keepOnSplit: !0,
      isRequired: !1
    };
  return t.forEach(o => {
    const a = {
        name: o.name,
        options: o.options,
        storage: o.storage,
        extensions: r
      },
      l = Lb(o, "addGlobalAttributes", a);
    if (!l) return;
    l().forEach(u => {
      u.types.forEach(d => {
        Object.entries(u.attributes).forEach(([h, p]) => {
          e.push({
            type: d,
            name: h,
            attribute: {
              ...s,
              ...p
            }
          });
        });
      });
    });
  }), r.forEach(o => {
    const a = {
        name: o.name,
        options: o.options,
        storage: o.storage
      },
      l = Lb(o, "addAttributes", a);
    if (!l) return;
    const c = l();
    Object.entries(c).forEach(([u, d]) => {
      const h = {
        ...s,
        ...d
      };
      typeof h?.default == "function" && (h.default = h.default()), h?.isRequired && h?.default === void 0 && delete h.default, e.push({
        type: o.name,
        name: u,
        attribute: h
      });
    });
  }), e;
}
function UT(...t) {
  return t.filter(e => !!e).reduce((e, n) => {
    const i = {
      ...e
    };
    return Object.entries(n).forEach(([r, s]) => {
      if (!i[r]) {
        i[r] = s;
        return;
      }
      if (r === "class") {
        const a = s ? String(s).split(" ") : [],
          l = i[r] ? i[r].split(" ") : [],
          c = a.filter(u => !l.includes(u));
        i[r] = [...l, ...c].join(" ");
      } else if (r === "style") {
        const a = s ? s.split(";").map(u => u.trim()).filter(Boolean) : [],
          l = i[r] ? i[r].split(";").map(u => u.trim()).filter(Boolean) : [],
          c = new Map();
        l.forEach(u => {
          const [d, h] = u.split(":").map(p => p.trim());
          c.set(d, h);
        }), a.forEach(u => {
          const [d, h] = u.split(":").map(p => p.trim());
          c.set(d, h);
        }), i[r] = Array.from(c.entries()).map(([u, d]) => `${u}: ${d}`).join("; ");
      } else i[r] = s;
    }), i;
  }, {});
}
function Ldi(t, e) {
  return e.filter(n => n.type === t.type.name).filter(n => n.attribute.rendered).map(n => n.attribute.renderHTML ? n.attribute.renderHTML(t.attrs) || {} : {
    [n.name]: t.attrs[n.name]
  }).reduce((n, i) => UT(n, i), {});
}
function I01(t) {
  return typeof t != "string" ? t : t.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(t) : t === "true" ? !0 : t === "false" ? !1 : t;
}
function F1h(t, e) {
  return "style" in t ? t : {
    ...t,
    getAttrs: n => {
      const i = t.getAttrs ? t.getAttrs(n) : t.attrs;
      if (i === !1) return !1;
      const r = e.reduce((s, o) => {
        const a = o.attribute.parseHTML ? o.attribute.parseHTML(n) : I01(n.getAttribute(o.name));
        return a == null ? s : {
          ...s,
          [o.name]: a
        };
      }, {});
      return {
        ...i,
        ...r
      };
    }
  };
}
function B1h(t) {
  return Object.fromEntries(Object.entries(t).filter(([e, n]) => e === "attrs" && E01(n) ? !1 : n != null));
}
function U1h(t) {
  var e, n;
  const i = {};
  return !((e = t?.attribute) != null && e.isRequired) && "default" in (t?.attribute || {}) && (i.default = t.attribute.default), ((n = t?.attribute) == null ? void 0 : n.validate) !== void 0 && (i.validate = t.attribute.validate), [t.name, i];
}
function j1h(t, e) {
  var n;
  const i = O1h(t),
    {
      nodeExtensions: r,
      markExtensions: s
    } = t1n(t),
    o = (n = r.find(c => Lb(c, "topNode"))) == null ? void 0 : n.name,
    a = Object.fromEntries(r.map(c => {
      const u = i.filter(b => b.type === c.name),
        d = {
          name: c.name,
          options: c.options,
          storage: c.storage,
          editor: e
        },
        h = t.reduce((b, y) => {
          const S = Lb(y, "extendNodeSchema", d);
          return {
            ...b,
            ...(S ? S(c) : {})
          };
        }, {}),
        p = B1h({
          ...h,
          content: V3(Lb(c, "content", d)),
          marks: V3(Lb(c, "marks", d)),
          group: V3(Lb(c, "group", d)),
          inline: V3(Lb(c, "inline", d)),
          atom: V3(Lb(c, "atom", d)),
          selectable: V3(Lb(c, "selectable", d)),
          draggable: V3(Lb(c, "draggable", d)),
          code: V3(Lb(c, "code", d)),
          whitespace: V3(Lb(c, "whitespace", d)),
          linebreakReplacement: V3(Lb(c, "linebreakReplacement", d)),
          defining: V3(Lb(c, "defining", d)),
          isolating: V3(Lb(c, "isolating", d)),
          attrs: Object.fromEntries(u.map(U1h))
        }),
        f = V3(Lb(c, "parseHTML", d));
      f && (p.parseDOM = f.map(b => F1h(b, u)));
      const g = Lb(c, "renderHTML", d);
      g && (p.toDOM = b => g({
        node: b,
        HTMLAttributes: Ldi(b, u)
      }));
      const _ = Lb(c, "renderText", d);
      return _ && (p.toText = _), [c.name, p];
    })),
    l = Object.fromEntries(s.map(c => {
      const u = i.filter(_ => _.type === c.name),
        d = {
          name: c.name,
          options: c.options,
          storage: c.storage,
          editor: e
        },
        h = t.reduce((_, b) => {
          const y = Lb(b, "extendMarkSchema", d);
          return {
            ..._,
            ...(y ? y(c) : {})
          };
        }, {}),
        p = B1h({
          ...h,
          inclusive: V3(Lb(c, "inclusive", d)),
          excludes: V3(Lb(c, "excludes", d)),
          group: V3(Lb(c, "group", d)),
          spanning: V3(Lb(c, "spanning", d)),
          code: V3(Lb(c, "code", d)),
          attrs: Object.fromEntries(u.map(U1h))
        }),
        f = V3(Lb(c, "parseHTML", d));
      f && (p.parseDOM = f.map(_ => F1h(_, u)));
      const g = Lb(c, "renderHTML", d);
      return g && (p.toDOM = _ => g({
        mark: _,
        HTMLAttributes: Ldi(_, u)
      })), [c.name, p];
    }));
  return new Via({
    topNode: o,
    nodes: a,
    marks: l
  });
}
function x01(t) {
  const e = t.filter((n, i) => t.indexOf(n) !== i);
  return Array.from(new Set(e));
}
function Soa(t) {
  return t.sort((n, i) => {
    const r = Lb(n, "priority") || 100,
      s = Lb(i, "priority") || 100;
    return r > s ? -1 : r < s ? 1 : 0;
  });
}
function koa(t) {
  const e = Soa(C3r(t)),
    n = x01(e.map(i => i.name));
  return n.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${n.map(i => `'${i}'`).join(", ")}]. This can lead to issues.`), e;
}
function A01(t, e) {
  const n = koa(t);
  return j1h(n, e);
}
function R01(t, e) {
  const n = A01(e),
    i = Ddi(t);
  return lUt.fromSchema(n).parse(i).toJSON();
}
function $1h(t, e, n) {
  const {
      from: i,
      to: r
    } = e,
    {
      blockSeparator: s = `

`,
      textSerializers: o = {}
    } = n || {};
  let a = "";
  return t.nodesBetween(i, r, (l, c, u, d) => {
    var h;
    l.isBlock && c > i && (a += s);
    const p = o?.[l.type.name];
    if (p) return u && (a += p({
      node: l,
      pos: c,
      parent: u,
      index: d,
      range: e
    })), !1;
    l.isText && (a += (h = l?.text) == null ? void 0 : h.slice(Math.max(i, c) - c, r - c));
  }), a;
}
function H1h(t, e) {
  const n = {
    from: 0,
    to: t.content.size
  };
  return $1h(t, n, e);
}
function woa(t) {
  return Object.fromEntries(Object.entries(t.nodes).filter(([, e]) => e.spec.toText).map(([e, n]) => [e, n.spec.toText]));
}
function P01(t, e) {
  const n = Oz(e, t.schema),
    {
      from: i,
      to: r
    } = t.selection,
    s = [];
  t.doc.nodesBetween(i, r, a => {
    s.push(a);
  });
  const o = s.reverse().find(a => a.type.name === n.name);
  return o ? {
    ...o.attrs
  } : {};
}
function W1h(t, e) {
  const n = k3r(typeof e == "string" ? e : e.name, t.schema);
  return n === "node" ? P01(t, e) : n === "mark" ? M1h(t, e) : {};
}
function M01(t, e = JSON.stringify) {
  const n = {};
  return t.filter(i => {
    const r = e(i);
    return Object.prototype.hasOwnProperty.call(n, r) ? !1 : n[r] = !0;
  });
}
function D01(t) {
  const e = M01(t);
  return e.length === 1 ? e : e.filter((n, i) => !e.filter((s, o) => o !== i).some(s => n.oldRange.from >= s.oldRange.from && n.oldRange.to <= s.oldRange.to && n.newRange.from >= s.newRange.from && n.newRange.to <= s.newRange.to));
}
function G1h(t) {
  const {
      mapping: e,
      steps: n
    } = t,
    i = [];
  return e.maps.forEach((r, s) => {
    const o = [];
    if (r.ranges.length) r.forEach((a, l) => {
      o.push({
        from: a,
        to: l
      });
    });else {
      const {
        from: a,
        to: l
      } = n[s];
      if (a === void 0 || l === void 0) return;
      o.push({
        from: a,
        to: l
      });
    }
    o.forEach(({
      from: a,
      to: l
    }) => {
      const c = e.slice(s).map(a, -1),
        u = e.slice(s).map(l),
        d = e.invert().map(c, -1),
        h = e.invert().map(u);
      i.push({
        oldRange: {
          from: d,
          to: h
        },
        newRange: {
          from: c,
          to: u
        }
      });
    });
  }), D01(i);
}
function Coa(t, e, n) {
  const i = [];
  return t === e ? n.resolve(t).marks().forEach(r => {
    const s = n.resolve(t),
      o = Mdi(s, r.type);
    o && i.push({
      mark: r,
      ...o
    });
  }) : n.nodesBetween(t, e, (r, s) => {
    !r || r?.nodeSize === void 0 || i.push(...r.marks.map(o => ({
      from: s,
      to: s + r.nodeSize,
      mark: o
    })));
  }), i;
}
function Toa(t, e) {
  return e.nodes[t] || e.marks[t] || null;
}
function T3r(t, e, n) {
  return Object.fromEntries(Object.entries(n).filter(([i]) => {
    const r = t.find(s => s.type === e && s.name === i);
    return r ? r.attribute.keepOnSplit : !1;
  }));
}
function Eoa(t, e, n = {}) {
  const {
      empty: i,
      ranges: r
    } = t.selection,
    s = e ? kit(e, t.schema) : null;
  if (i) return !!(t.storedMarks || t.selection.$from.marks()).filter(d => s ? s.name === d.type.name : !0).find(d => y3r(d.attrs, n, {
    strict: !1
  }));
  let o = 0;
  const a = [];
  if (r.forEach(({
    $from: d,
    $to: h
  }) => {
    const p = d.pos,
      f = h.pos;
    t.doc.nodesBetween(p, f, (g, _) => {
      if (!g.isText && !g.marks.length) return;
      const b = Math.max(p, _),
        y = Math.min(f, _ + g.nodeSize),
        S = y - b;
      o += S, a.push(...g.marks.map(k => ({
        mark: k,
        from: b,
        to: y
      })));
    });
  }), o === 0) return !1;
  const l = a.filter(d => s ? s.name === d.mark.type.name : !0).filter(d => y3r(d.mark.attrs, n, {
      strict: !1
    })).reduce((d, h) => d + h.to - h.from, 0),
    c = a.filter(d => s ? d.mark.type !== s && d.mark.type.excludes(s) : !0).reduce((d, h) => d + h.to - h.from, 0);
  return (l > 0 ? l + c : l) >= o;
}
function N01(t, e, n = {}) {
  if (!e) return MSt(t, null, n) || Eoa(t, null, n);
  const i = k3r(e, t.schema);
  return i === "node" ? MSt(t, e, n) : i === "mark" ? Eoa(t, e, n) : !1;
}
function q1h(t, e) {
  return Array.isArray(e) ? e.some(n => (typeof n == "string" ? n : n.name) === t.name) : e;
}
function z1h(t, e) {
  const {
      nodeExtensions: n
    } = t1n(e),
    i = n.find(o => o.name === t);
  if (!i) return !1;
  const r = {
      name: i.name,
      options: i.options,
      storage: i.storage
    },
    s = V3(Lb(i, "group", r));
  return typeof s != "string" ? !1 : s.split(" ").includes("list");
}
function Odi(t, {
  checkChildren: e = !0,
  ignoreWhitespace: n = !1
} = {}) {
  var i;
  if (n) {
    if (t.type.name === "hardBreak") return !0;
    if (t.isText) return /^\s*$/m.test((i = t.text) != null ? i : "");
  }
  if (t.isText) return !t.text;
  if (t.isAtom || t.isLeaf) return !1;
  if (t.content.childCount === 0) return !0;
  if (e) {
    let r = !0;
    return t.content.forEach(s => {
      r !== !1 && (Odi(s, {
        ignoreWhitespace: n,
        checkChildren: e
      }) || (r = !1));
    }), r;
  }
  return !1;
}
function V1h(t) {
  return t instanceof O1;
}
function L01(t, e) {
  const n = e.mapping.mapResult(t.position);
  return {
    position: new Doa(n.pos),
    mapResult: n
  };
}
function O01(t) {
  return new Doa(t);
}
function xUt(t, e, n) {
  const r = t.state.doc.content.size,
    s = wit(e, 0, r),
    o = wit(n, 0, r),
    a = t.coordsAtPos(s),
    l = t.coordsAtPos(o, -1),
    c = Math.min(a.top, l.top),
    u = Math.max(a.bottom, l.bottom),
    d = Math.min(a.left, l.left),
    h = Math.max(a.right, l.right),
    p = h - d,
    f = u - c,
    b = {
      top: c,
      bottom: u,
      left: d,
      right: h,
      width: p,
      height: f,
      x: d,
      y: c
    };
  return {
    ...b,
    toJSON: () => b
  };
}
function F01(t, e, n) {
  var i;
  const {
    selection: r
  } = e;
  let s = null;
  if (_oa(r) && (s = r.$cursor), s) {
    const a = (i = t.storedMarks) != null ? i : s.marks();
    return s.parent.type.allowsMarkType(n) && (!!n.isInSet(a) || !a.some(c => c.type.excludes(n)));
  }
  const {
    ranges: o
  } = r;
  return o.some(({
    $from: a,
    $to: l
  }) => {
    let c = a.depth === 0 ? t.doc.inlineContent && t.doc.type.allowsMarkType(n) : !1;
    return t.doc.nodesBetween(a.pos, l.pos, (u, d, h) => {
      if (c) return !1;
      if (u.isInline) {
        const p = !h || h.type.allowsMarkType(n),
          f = !!n.isInSet(u.marks) || !u.marks.some(g => g.type.excludes(n));
        c = p && f;
      }
      return !c;
    }), c;
  });
}
function K1h(t, e) {
  const n = t.storedMarks || t.selection.$to.parentOffset && t.selection.$from.marks();
  if (n) {
    const i = n.filter(r => e?.includes(r.type.name));
    t.tr.ensureMarks(i);
  }
}
function E3r(t) {
  var e;
  const {
      editor: n,
      from: i,
      to: r,
      text: s,
      rules: o,
      plugin: a
    } = t,
    {
      view: l
    } = n;
  if (l.composing) return !1;
  const c = l.state.doc.resolve(i);
  if (c.parent.type.spec.code || (e = c.nodeBefore || c.nodeAfter) != null && e.marks.find(h => h.type.spec.code)) return !1;
  let u = !1;
  const d = $Sh(c) + s;
  return o.forEach(h => {
    if (u) return;
    const p = dkh(d, h.find);
    if (!p) return;
    const f = l.state.tr,
      g = b3r({
        state: l.state,
        transaction: f
      }),
      _ = {
        from: i - (p[0].length - s.length),
        to: r
      },
      {
        commands: b,
        chain: y,
        can: S
      } = new Fdi({
        editor: n,
        state: g
      });
    h.handler({
      state: g,
      range: _,
      match: p,
      commands: b,
      chain: y,
      can: S
    }) === null || !f.steps.length || (h.undoable && f.setMeta(a, {
      transform: f,
      from: i,
      to: r,
      text: s
    }), l.dispatch(f), u = !0);
  }), u;
}
function B01(t) {
  const {
      editor: e,
      rules: n
    } = t,
    i = new J1({
      state: {
        init() {
          return null;
        },
        apply(r, s, o) {
          const a = r.getMeta(i);
          if (a) return a;
          const l = r.getMeta("applyInputRules");
          return !!l && setTimeout(() => {
            let {
              text: u
            } = l;
            typeof u == "string" ? u = u : u = yoa(xp.from(u), o.schema);
            const {
                from: d
              } = l,
              h = d + u.length;
            E3r({
              editor: e,
              from: d,
              to: h,
              text: u,
              rules: n,
              plugin: i
            });
          }), r.selectionSet || r.docChanged ? null : s;
        }
      },
      props: {
        handleTextInput(r, s, o, a) {
          return E3r({
            editor: e,
            from: s,
            to: o,
            text: a,
            rules: n,
            plugin: i
          });
        },
        handleDOMEvents: {
          compositionend: r => (setTimeout(() => {
            const {
              $cursor: s
            } = r.state.selection;
            s && E3r({
              editor: e,
              from: s.pos,
              to: s.pos,
              text: "",
              rules: n,
              plugin: i
            });
          }), !1)
        },
        handleKeyDown(r, s) {
          if (s.key !== "Enter") return !1;
          const {
            $cursor: o
          } = r.state.selection;
          return o ? E3r({
            editor: e,
            from: o.pos,
            to: o.pos,
            text: `
`,
            rules: n,
            plugin: i
          }) : !1;
        }
      },
      isInputRules: !0
    });
  return i;
}
function U01(t) {
  return Object.prototype.toString.call(t).slice(8, -1);
}
function I3r(t) {
  return U01(t) !== "Object" ? !1 : t.constructor === Object && Object.getPrototypeOf(t) === Object.prototype;
}
function Y1h(t, e) {
  const n = {
    ...t
  };
  return I3r(t) && I3r(e) && Object.keys(e).forEach(i => {
    I3r(e[i]) && I3r(t[i]) ? n[i] = Y1h(t[i], e[i]) : n[i] = e[i];
  }), n;
}
function j01(t) {
  return typeof t == "number";
}
function $01(t) {
  const {
      editor: e,
      state: n,
      from: i,
      to: r,
      rule: s,
      pasteEvent: o,
      dropEvent: a
    } = t,
    {
      commands: l,
      chain: c,
      can: u
    } = new Fdi({
      editor: e,
      state: n
    }),
    d = [];
  return n.doc.nodesBetween(i, r, (p, f) => {
    var g, _, b, y, S;
    if ((_ = (g = p.type) == null ? void 0 : g.spec) != null && _.code || !(p.isText || p.isTextblock || p.isInline)) return;
    const k = (S = (y = (b = p.content) == null ? void 0 : b.size) != null ? y : p.nodeSize) != null ? S : 0,
      w = Math.max(i, f),
      T = Math.min(r, f + k);
    if (w >= T) return;
    const I = p.isText ? p.text || "" : p.textBetween(w - f, T - f, void 0, "\uFFFC");
    pkh(I, s.find, o).forEach(P => {
      if (P.index === void 0) return;
      const M = w + P.index + 1,
        N = M + P[0].length,
        O = {
          from: n.tr.mapping.map(M),
          to: n.tr.mapping.map(N)
        },
        U = s.handler({
          state: n,
          range: O,
          match: P,
          commands: l,
          chain: c,
          can: u,
          pasteEvent: o,
          dropEvent: a
        });
      d.push(U);
    });
  }), d.every(p => p !== null);
}
function H01(t) {
  const {
    editor: e,
    rules: n
  } = t;
  let i = null,
    r = !1,
    s = !1,
    o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null,
    a;
  try {
    a = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    a = null;
  }
  const l = ({
    state: u,
    from: d,
    to: h,
    rule: p,
    pasteEvt: f
  }) => {
    const g = u.tr,
      _ = b3r({
        state: u,
        transaction: g
      });
    if (!(!$01({
      editor: e,
      state: _,
      from: Math.max(d - 1, 0),
      to: h.b - 1,
      rule: p,
      pasteEvent: f,
      dropEvent: a
    }) || !g.steps.length)) {
      try {
        a = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        a = null;
      }
      return o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, g;
    }
  };
  return n.map(u => new J1({
    view(d) {
      const h = f => {
          var g;
          i = (g = d.dom.parentElement) != null && g.contains(f.target) ? d.dom.parentElement : null, i && (Udi = e);
        },
        p = () => {
          Udi && (Udi = null);
        };
      return window.addEventListener("dragstart", h), window.addEventListener("dragend", p), {
        destroy() {
          window.removeEventListener("dragstart", h), window.removeEventListener("dragend", p);
        }
      };
    },
    props: {
      handleDOMEvents: {
        drop: (d, h) => {
          if (s = i === d.dom.parentElement, a = h, !s) {
            const p = Udi;
            p?.isEditable && setTimeout(() => {
              const f = p.state.selection;
              f && p.commands.deleteRange({
                from: f.from,
                to: f.to
              });
            }, 10);
          }
          return !1;
        },
        paste: (d, h) => {
          var p;
          const f = (p = h.clipboardData) == null ? void 0 : p.getData("text/html");
          return o = h, r = !!f?.includes("data-pm-slice"), !1;
        }
      }
    },
    appendTransaction: (d, h, p) => {
      const f = d[0],
        g = f.getMeta("uiEvent") === "paste" && !r,
        _ = f.getMeta("uiEvent") === "drop" && !s,
        b = f.getMeta("applyPasteRules"),
        y = !!b;
      if (!g && !_ && !y) return;
      if (y) {
        let {
          text: w
        } = b;
        typeof w == "string" ? w = w : w = yoa(xp.from(w), p.schema);
        const {
            from: T
          } = b,
          I = T + w.length,
          A = mkh(w);
        return l({
          rule: u,
          state: p,
          from: T,
          to: {
            b: I
          },
          pasteEvt: A
        });
      }
      const S = h.doc.content.findDiffStart(p.doc.content),
        k = h.doc.content.findDiffEnd(p.doc.content);
      if (!(!j01(S) || !k || S === k.b)) return l({
        rule: u,
        state: p,
        from: S,
        to: k,
        pasteEvt: o
      });
    }
  }));
}
function W01(t, e, n) {
  const i = document.querySelector(`style[data-tiptap-style${n ? `-${n}` : ""}]`);
  if (i !== null) return i;
  const r = document.createElement("style");
  return e && r.setAttribute("nonce", e), r.setAttribute(`data-tiptap-style${n ? `-${n}` : ""}`, ""), Gyn(r, t), document.getElementsByTagName("head")[0].appendChild(r), r;
}
function AUt(t) {
  return new Bdi({
    find: t.find,
    handler: ({
      state: e,
      range: n,
      match: i
    }) => {
      const r = V3(t.getAttributes, void 0, i);
      if (r === !1 || r === null) return null;
      const {
          tr: s
        } = e,
        o = i[i.length - 1],
        a = i[0];
      if (o) {
        const l = a.search(/\S/),
          c = n.from + a.indexOf(o),
          u = c + o.length;
        if (Coa(n.from, n.to, e.doc).filter(p => p.mark.type.excluded.find(g => g === t.type && g !== p.mark.type)).filter(p => p.to > c).length) return null;
        u < n.to && s.delete(u, n.to), c > n.from && s.delete(n.from + l, c);
        const h = n.from + l + o.length;
        s.addMark(n.from + l, h, t.type.create(r || {})), s.removeStoredMark(t.type);
      }
    },
    undoable: t.undoable
  });
}
function X1h(t) {
  return new Bdi({
    find: t.find,
    handler: ({
      state: e,
      range: n,
      match: i
    }) => {
      const r = V3(t.getAttributes, void 0, i) || {},
        {
          tr: s
        } = e,
        o = n.from;
      let a = n.to;
      const l = t.type.create(r);
      if (i[1]) {
        const c = i[0].lastIndexOf(i[1]);
        let u = o + c;
        u > a ? u = a : a = u + i[1].length;
        const d = i[0][i[0].length - 1];
        s.insertText(d, o + i[0].length - 1), s.replaceWith(u, a, l);
      } else if (i[0]) {
        const c = t.type.isInline ? o : o - 1;
        s.insert(c, t.type.create(r)).delete(s.mapping.map(o), s.mapping.map(a));
      }
      s.scrollIntoView();
    },
    undoable: t.undoable
  });
}