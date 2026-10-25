function Mrf(e) {
  var t = Gfl && e.metaKey && e.shiftKey && !e.ctrlKey && !e.altKey || jfl && e.shiftKey && e.key && e.key.length == 1 || e.key == "Unidentified",
    n = !t && e.key || (e.shiftKey ? i0n : j6e)[e.keyCode] || e.key || "Unidentified";
  return n == "Esc" && (n = "Escape"), n == "Del" && (n = "Delete"), n == "Left" && (n = "ArrowLeft"), n == "Up" && (n = "ArrowUp"), n == "Right" && (n = "ArrowRight"), n == "Down" && (n = "ArrowDown"), n;
}
var j6e,
  i0n,
  Gfl,
  jfl,
  JI,
  JI,
  JI,
  Pxi,
  Drf = W({
    "index.js"() {
      for (I(), j6e = {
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
      }, i0n = {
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
      }, Gfl = typeof navigator < "u" && /Mac/.test(navigator.platform), jfl = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), JI = 0; JI < 10; JI++) j6e[48 + JI] = j6e[96 + JI] = String(JI);
      for (JI = 1; JI <= 24; JI++) j6e[JI + 111] = "F" + JI;
      for (JI = 65; JI <= 90; JI++) j6e[JI] = String.fromCharCode(JI + 32), i0n[JI] = String.fromCharCode(JI);
      for (Pxi in j6e) i0n.hasOwnProperty(Pxi) || (i0n[Pxi] = j6e[Pxi]);
    }
  });
function Prf(e) {
  let t = e.split(/-(?!$)/),
    n = t[t.length - 1];
  n == "Space" && (n = " ");
  let i, r, s, o;
  for (let a = 0; a < t.length - 1; a++) {
    let c = t[a];
    if (/^(cmd|meta|m)$/i.test(c)) o = !0;else if (/^a(lt)?$/i.test(c)) i = !0;else if (/^(c|ctrl|control)$/i.test(c)) r = !0;else if (/^s(hift)?$/i.test(c)) s = !0;else if (/^mod$/i.test(c)) Vfl ? o = !0 : r = !0;else throw new Error("Unrecognized modifier name: " + c);
  }
  return i && (n = "Alt-" + n), r && (n = "Ctrl-" + n), o && (n = "Meta-" + n), s && (n = "Shift-" + n), n;
}
function Lrf(e) {
  let t = Object.create(null);
  for (let n in e) t[Prf(n)] = e[n];
  return t;
}
function obs(e, t, n = !0) {
  return t.altKey && (e = "Alt-" + e), t.ctrlKey && (e = "Ctrl-" + e), t.metaKey && (e = "Meta-" + e), n && t.shiftKey && (e = "Shift-" + e), e;
}
function Nrf(e) {
  return new Db({
    props: {
      handleKeyDown: Lxi(e)
    }
  });
}
function Lxi(e) {
  let t = Lrf(e);
  return function (n, i) {
    let r = Mrf(i),
      s,
      o = t[obs(r, i)];
    if (o && o(n.state, n.dispatch, n)) return !0;
    if (r.length == 1 && r != " ") {
      if (i.shiftKey) {
        let a = t[obs(r, i, !1)];
        if (a && a(n.state, n.dispatch, n)) return !0;
      }
      if ((i.altKey || i.metaKey || i.ctrlKey) && !(qfl && i.ctrlKey && i.altKey) && (s = j6e[i.keyCode]) && s != r) {
        let a = t[obs(s, i)];
        if (a && a(n.state, n.dispatch, n)) return !0;
      }
    }
    return !1;
  };
}
var Vfl,
  qfl,
  Nxi = W({
    "index.js"() {
      I(), Drf(), fk(), Vfl = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), qfl = typeof navigator < "u" && /Win/.test(navigator.platform);
    }
  }),
  zfl = W({
    "index.js"() {
      I();
    }
  });
function Oxi(e) {
  const {
    state: t,
    transaction: n
  } = e;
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
    ...t,
    apply: t.apply.bind(t),
    applyTransaction: t.applyTransaction.bind(t),
    plugins: t.plugins,
    schema: t.schema,
    reconfigure: t.reconfigure.bind(t),
    toJSON: t.toJSON.bind(t),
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
function e8(e, t) {
  if (typeof e == "string") {
    if (!t.nodes[e]) throw Error(`There is no node type named '${e}'. Maybe you forgot to add the extension?`);
    return t.nodes[e];
  }
  return e;
}
function abs(e) {
  return Object.prototype.toString.call(e) === "[object RegExp]";
}
function Fxi(e, t, n = {
  strict: !0
}) {
  const i = Object.keys(t);
  return i.length ? i.every(r => n.strict ? t[r] === e[r] : abs(t[r]) ? t[r].test(e[r]) : t[r] === e[r]) : !0;
}
function Kfl(e, t, n = {}) {
  return e.find(i => i.type === t && Fxi(Object.fromEntries(Object.keys(n).map(r => [r, i.attrs[r]])), n));
}
function Yfl(e, t, n = {}) {
  return !!Kfl(e, t, n);
}
function r0n(e, t, n) {
  var i;
  if (!e || !t) return;
  let r = e.parent.childAfter(e.parentOffset);
  if ((!r.node || !r.node.marks.some(u => u.type === t)) && (r = e.parent.childBefore(e.parentOffset)), !r.node || !r.node.marks.some(u => u.type === t) || (n = n || ((i = r.node.marks[0]) == null ? void 0 : i.attrs), !Kfl([...r.node.marks], t, n))) return;
  let o = r.index,
    a = e.start() + r.offset,
    c = o + 1,
    l = a + r.node.nodeSize;
  for (; o > 0 && Yfl([...e.parent.child(o - 1).marks], t, n);) o -= 1, a -= e.parent.child(o).nodeSize;
  for (; c < e.parent.childCount && Yfl([...e.parent.child(c).marks], t, n);) l += e.parent.child(c).nodeSize, c += 1;
  return {
    from: a,
    to: l
  };
}
function V6e(e, t) {
  if (typeof e == "string") {
    if (!t.marks[e]) throw Error(`There is no mark type named '${e}'. Maybe you forgot to add the extension?`);
    return t.marks[e];
  }
  return e;
}
function cbs(e) {
  return e instanceof Vg;
}
function q6e(e = 0, t = 0, n = 0) {
  return Math.min(Math.max(e, t), n);
}
function Xfl(e, t = null) {
  if (!t) return null;
  const n = lb.atStart(e),
    i = lb.atEnd(e);
  if (t === "start" || t === !0) return n;
  if (t === "end") return i;
  const r = n.from,
    s = i.to;
  return t === "all" ? Vg.create(e, q6e(0, r, s), q6e(e.content.size, r, s)) : Vg.create(e, q6e(t, r, s), q6e(t, r, s));
}
function Zfl() {
  return navigator.platform === "Android" || /android/i.test(navigator.userAgent);
}
function Bxi() {
  return ["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function s0n(e) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const t = `<body>${e}</body>`,
    n = kxi(new window.DOMParser(), t, "text/html").body;
  return kbs(n);
}
function o0n(e, t, n) {
  if (e instanceof pDe || e instanceof jd) return e;
  n = {
    slice: !0,
    parseOptions: {},
    ...n
  };
  const i = typeof e == "object" && e !== null,
    r = typeof e == "string";
  if (i) try {
    if (Array.isArray(e) && e.length > 0) return jd.fromArray(e.map(a => t.nodeFromJSON(a)));
    const o = t.nodeFromJSON(e);
    return n.errorOnInvalidContent && o.check(), o;
  } catch (s) {
    if (n.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", {
      cause: s
    });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", e, "Error:", s), o0n("", t, n);
  }
  if (r) {
    if (n.errorOnInvalidContent) {
      let o = !1,
        a = "";
      const c = new Ofs({
        topNode: t.spec.topNode,
        marks: t.spec.marks,
        nodes: t.spec.nodes.append({
          __tiptap__private__unknown__catch__all__node: {
            content: "inline*",
            group: "block",
            parseDOM: [{
              tag: "*",
              getAttrs: l => (o = !0, a = typeof l == "string" ? l : l.outerHTML, null)
            }]
          }
        })
      });
      if (n.slice ? Wvt.fromSchema(c).parseSlice(s0n(e), n.parseOptions) : Wvt.fromSchema(c).parse(s0n(e), n.parseOptions), n.errorOnInvalidContent && o) throw new Error("[tiptap error]: Invalid HTML content", {
        cause: new Error(`Invalid element found: ${a}`)
      });
    }
    const s = Wvt.fromSchema(t);
    return n.slice ? s.parseSlice(s0n(e), n.parseOptions).content : s.parse(s0n(e), n.parseOptions);
  }
  return o0n("", t, n);
}
function Orf(e, t, n) {
  const i = e.steps.length - 1;
  if (i < t) return;
  const r = e.steps[i];
  if (!(r instanceof Rse || r instanceof Ree)) return;
  const s = e.mapping.maps[i];
  let o = 0;
  s.forEach((a, c, l, u) => {
    o === 0 && (o = u);
  }), e.setSelection(lb.near(e.doc.resolve(o), n));
}
function Qfl() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Frf(e) {
  const t = e.split(/-(?!$)/);
  let n = t[t.length - 1];
  n === "Space" && (n = " ");
  let i, r, s, o;
  for (let a = 0; a < t.length - 1; a += 1) {
    const c = t[a];
    if (/^(cmd|meta|m)$/i.test(c)) o = !0;else if (/^a(lt)?$/i.test(c)) i = !0;else if (/^(c|ctrl|control)$/i.test(c)) r = !0;else if (/^s(hift)?$/i.test(c)) s = !0;else if (/^mod$/i.test(c)) Bxi() || Qfl() ? o = !0 : r = !0;else throw new Error(`Unrecognized modifier name: ${c}`);
  }
  return i && (n = `Alt-${n}`), r && (n = `Ctrl-${n}`), o && (n = `Meta-${n}`), s && (n = `Shift-${n}`), n;
}
function mZe(e, t, n = {}) {
  const {
      from: i,
      to: r,
      empty: s
    } = e.selection,
    o = t ? e8(t, e.schema) : null,
    a = [];
  e.doc.nodesBetween(i, r, (h, p) => {
    if (h.isText) return;
    const g = Math.max(i, p),
      f = Math.min(r, p + h.nodeSize);
    a.push({
      node: h,
      from: g,
      to: f
    });
  });
  const c = r - i,
    l = a.filter(h => o ? o.name === h.node.type.name : !0).filter(h => Fxi(h.node.attrs, n, {
      strict: !1
    }));
  return s ? !!l.length : l.reduce((h, p) => h + p.to - p.from, 0) >= c;
}
function Uxi(e, t) {
  return t.nodes[e] ? "node" : t.marks[e] ? "mark" : null;
}
function Jfl(e, t) {
  const n = typeof t == "string" ? [t] : t;
  return Object.keys(e).reduce((i, r) => (n.includes(r) || (i[r] = e[r]), i), {});
}
function lbs(e, t, n = {}, i = {}) {
  return o0n(e, t, {
    slice: !1,
    parseOptions: n,
    errorOnInvalidContent: i.errorOnInvalidContent
  });
}
function evl(e, t) {
  const n = V6e(t, e.schema),
    {
      from: i,
      to: r,
      empty: s
    } = e.selection,
    o = [];
  s ? (e.storedMarks && o.push(...e.storedMarks), o.push(...e.selection.$head.marks())) : e.doc.nodesBetween(i, r, c => {
    o.push(...c.marks);
  });
  const a = o.find(c => c.type.name === n.name);
  return a ? {
    ...a.attrs
  } : {};
}
function tvl(e, t) {
  const n = new FIi(e);
  return t.forEach(i => {
    i.steps.forEach(r => {
      n.step(r);
    });
  }), n;
}
function Brf(e) {
  for (let t = 0; t < e.edgeCount; t += 1) {
    const {
      type: n
    } = e.edge(t);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
function Urf(e, t, n) {
  const i = [];
  return e.nodesBetween(t.from, t.to, (r, s) => {
    n(r) && i.push({
      node: r,
      pos: s
    });
  }), i;
}
function nvl(e, t) {
  for (let n = e.depth; n > 0; n -= 1) {
    const i = e.node(n);
    if (t(i)) return {
      pos: n > 0 ? e.before(n) : 0,
      start: e.start(n),
      depth: n,
      node: i
    };
  }
}
function $xi(e) {
  return t => nvl(t.$from, e);
}
function Kf(e, t, n) {
  return e.config[t] === void 0 && e.parent ? Kf(e.parent, t, n) : typeof e.config[t] == "function" ? e.config[t].bind({
    ...n,
    parent: e.parent ? Kf(e.parent, t, n) : null
  }) : e.config[t];
}
function Hxi(e) {
  return e.map(t => {
    const n = {
        name: t.name,
        options: t.options,
        storage: t.storage
      },
      i = Kf(t, "addExtensions", n);
    return i ? [t, ...Hxi(i())] : t;
  }).flat(10);
}
function ubs(e, t) {
  const n = _6t.fromSchema(t).serializeFragment(e),
    r = document.implementation.createHTMLDocument().createElement("div");
  return r.appendChild(n), r.innerHTML;
}
function ivl(e) {
  return typeof e == "function";
}
function wR(e, t = void 0, ...n) {
  return ivl(e) ? t ? e.bind(t)(...n) : e(...n) : e;
}
function $rf(e = {}) {
  return Object.keys(e).length === 0 && e.constructor === Object;
}
function V6t(e) {
  const t = e.filter(r => r.type === "extension"),
    n = e.filter(r => r.type === "node"),
    i = e.filter(r => r.type === "mark");
  return {
    baseExtensions: t,
    nodeExtensions: n,
    markExtensions: i
  };
}
function rvl(e) {
  const t = [],
    {
      nodeExtensions: n,
      markExtensions: i
    } = V6t(e),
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
  return e.forEach(o => {
    const a = {
        name: o.name,
        options: o.options,
        storage: o.storage,
        extensions: r
      },
      c = Kf(o, "addGlobalAttributes", a);
    if (!c) return;
    c().forEach(u => {
      u.types.forEach(h => {
        Object.entries(u.attributes).forEach(([p, g]) => {
          t.push({
            type: h,
            name: p,
            attribute: {
              ...s,
              ...g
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
      c = Kf(o, "addAttributes", a);
    if (!c) return;
    const l = c();
    Object.entries(l).forEach(([u, h]) => {
      const p = {
        ...s,
        ...h
      };
      typeof p?.default == "function" && (p.default = p.default()), p?.isRequired && p?.default === void 0 && delete p.default, t.push({
        type: o.name,
        name: u,
        attribute: p
      });
    });
  }), t;
}
function t0(...e) {
  return e.filter(t => !!t).reduce((t, n) => {
    const i = {
      ...t
    };
    return Object.entries(n).forEach(([r, s]) => {
      if (!i[r]) {
        i[r] = s;
        return;
      }
      if (r === "class") {
        const a = s ? String(s).split(" ") : [],
          c = i[r] ? i[r].split(" ") : [],
          l = a.filter(u => !c.includes(u));
        i[r] = [...c, ...l].join(" ");
      } else if (r === "style") {
        const a = s ? s.split(";").map(u => u.trim()).filter(Boolean) : [],
          c = i[r] ? i[r].split(";").map(u => u.trim()).filter(Boolean) : [],
          l = new Map();
        c.forEach(u => {
          const [h, p] = u.split(":").map(g => g.trim());
          l.set(h, p);
        }), a.forEach(u => {
          const [h, p] = u.split(":").map(g => g.trim());
          l.set(h, p);
        }), i[r] = Array.from(l.entries()).map(([u, h]) => `${u}: ${h}`).join("; ");
      } else i[r] = s;
    }), i;
  }, {});
}
function a0n(e, t) {
  return t.filter(n => n.type === e.type.name).filter(n => n.attribute.rendered).map(n => n.attribute.renderHTML ? n.attribute.renderHTML(e.attrs) || {} : {
    [n.name]: e.attrs[n.name]
  }).reduce((n, i) => t0(n, i), {});
}
function Hrf(e) {
  return typeof e != "string" ? e : e.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(e) : e === "true" ? !0 : e === "false" ? !1 : e;
}
function svl(e, t) {
  return "style" in e ? e : {
    ...e,
    getAttrs: n => {
      const i = e.getAttrs ? e.getAttrs(n) : e.attrs;
      if (i === !1) return !1;
      const r = t.reduce((s, o) => {
        const a = o.attribute.parseHTML ? o.attribute.parseHTML(n) : Hrf(n.getAttribute(o.name));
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
function ovl(e) {
  return Object.fromEntries(Object.entries(e).filter(([t, n]) => t === "attrs" && $rf(n) ? !1 : n != null));
}
function avl(e) {
  var t, n;
  const i = {};
  return !((t = e?.attribute) != null && t.isRequired) && "default" in (e?.attribute || {}) && (i.default = e.attribute.default), ((n = e?.attribute) == null ? void 0 : n.validate) !== void 0 && (i.validate = e.attribute.validate), [e.name, i];
}
function cvl(e, t) {
  var n;
  const i = rvl(e),
    {
      nodeExtensions: r,
      markExtensions: s
    } = V6t(e),
    o = (n = r.find(l => Kf(l, "topNode"))) == null ? void 0 : n.name,
    a = Object.fromEntries(r.map(l => {
      const u = i.filter(y => y.type === l.name),
        h = {
          name: l.name,
          options: l.options,
          storage: l.storage,
          editor: t
        },
        p = e.reduce((y, w) => {
          const E = Kf(w, "extendNodeSchema", h);
          return {
            ...y,
            ...(E ? E(l) : {})
          };
        }, {}),
        g = ovl({
          ...p,
          content: wR(Kf(l, "content", h)),
          marks: wR(Kf(l, "marks", h)),
          group: wR(Kf(l, "group", h)),
          inline: wR(Kf(l, "inline", h)),
          atom: wR(Kf(l, "atom", h)),
          selectable: wR(Kf(l, "selectable", h)),
          draggable: wR(Kf(l, "draggable", h)),
          code: wR(Kf(l, "code", h)),
          whitespace: wR(Kf(l, "whitespace", h)),
          linebreakReplacement: wR(Kf(l, "linebreakReplacement", h)),
          defining: wR(Kf(l, "defining", h)),
          isolating: wR(Kf(l, "isolating", h)),
          attrs: Object.fromEntries(u.map(avl))
        }),
        f = wR(Kf(l, "parseHTML", h));
      f && (g.parseDOM = f.map(y => svl(y, u)));
      const v = Kf(l, "renderHTML", h);
      v && (g.toDOM = y => v({
        node: y,
        HTMLAttributes: a0n(y, u)
      }));
      const b = Kf(l, "renderText", h);
      return b && (g.toText = b), [l.name, g];
    })),
    c = Object.fromEntries(s.map(l => {
      const u = i.filter(b => b.type === l.name),
        h = {
          name: l.name,
          options: l.options,
          storage: l.storage,
          editor: t
        },
        p = e.reduce((b, y) => {
          const w = Kf(y, "extendMarkSchema", h);
          return {
            ...b,
            ...(w ? w(l) : {})
          };
        }, {}),
        g = ovl({
          ...p,
          inclusive: wR(Kf(l, "inclusive", h)),
          excludes: wR(Kf(l, "excludes", h)),
          group: wR(Kf(l, "group", h)),
          spanning: wR(Kf(l, "spanning", h)),
          code: wR(Kf(l, "code", h)),
          attrs: Object.fromEntries(u.map(avl))
        }),
        f = wR(Kf(l, "parseHTML", h));
      f && (g.parseDOM = f.map(b => svl(b, u)));
      const v = Kf(l, "renderHTML", h);
      return v && (g.toDOM = b => v({
        mark: b,
        HTMLAttributes: a0n(b, u)
      })), [l.name, g];
    }));
  return new Ofs({
    topNode: o,
    nodes: a,
    marks: c
  });
}
function Wrf(e) {
  const t = e.filter((n, i) => e.indexOf(n) !== i);
  return Array.from(new Set(t));
}
function dbs(e) {
  return e.sort((n, i) => {
    const r = Kf(n, "priority") || 100,
      s = Kf(i, "priority") || 100;
    return r > s ? -1 : r < s ? 1 : 0;
  });
}
function hbs(e) {
  const t = dbs(Hxi(e)),
    n = Wrf(t.map(i => i.name));
  return n.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${n.map(i => `'${i}'`).join(", ")}]. This can lead to issues.`), t;
}
function Grf(e, t) {
  const n = hbs(e);
  return cvl(n, t);
}
function jrf(e, t) {
  const n = Grf(t),
    i = s0n(e);
  return Wvt.fromSchema(n).parse(i).toJSON();
}
function lvl(e, t, n) {
  const {
      from: i,
      to: r
    } = t,
    {
      blockSeparator: s = `

`,
      textSerializers: o = {}
    } = n || {};
  let a = "";
  return e.nodesBetween(i, r, (c, l, u, h) => {
    var p;
    c.isBlock && l > i && (a += s);
    const g = o?.[c.type.name];
    if (g) return u && (a += g({
      node: c,
      pos: l,
      parent: u,
      index: h,
      range: t
    })), !1;
    c.isText && (a += (p = c?.text) == null ? void 0 : p.slice(Math.max(i, l) - l, r - l));
  }), a;
}
function uvl(e, t) {
  const n = {
    from: 0,
    to: e.content.size
  };
  return lvl(e, n, t);
}
function pbs(e) {
  return Object.fromEntries(Object.entries(e.nodes).filter(([, t]) => t.spec.toText).map(([t, n]) => [t, n.spec.toText]));
}
function Vrf(e, t) {
  const n = e8(t, e.schema),
    {
      from: i,
      to: r
    } = e.selection,
    s = [];
  e.doc.nodesBetween(i, r, a => {
    s.push(a);
  });
  const o = s.reverse().find(a => a.type.name === n.name);
  return o ? {
    ...o.attrs
  } : {};
}
function dvl(e, t) {
  const n = Uxi(typeof t == "string" ? t : t.name, e.schema);
  return n === "node" ? Vrf(e, t) : n === "mark" ? evl(e, t) : {};
}
function qrf(e, t = JSON.stringify) {
  const n = {};
  return e.filter(i => {
    const r = t(i);
    return Object.prototype.hasOwnProperty.call(n, r) ? !1 : n[r] = !0;
  });
}
function zrf(e) {
  const t = qrf(e);
  return t.length === 1 ? t : t.filter((n, i) => !t.filter((s, o) => o !== i).some(s => n.oldRange.from >= s.oldRange.from && n.oldRange.to <= s.oldRange.to && n.newRange.from >= s.newRange.from && n.newRange.to <= s.newRange.to));
}
function hvl(e) {
  const {
      mapping: t,
      steps: n
    } = e,
    i = [];
  return t.maps.forEach((r, s) => {
    const o = [];
    if (r.ranges.length) r.forEach((a, c) => {
      o.push({
        from: a,
        to: c
      });
    });else {
      const {
        from: a,
        to: c
      } = n[s];
      if (a === void 0 || c === void 0) return;
      o.push({
        from: a,
        to: c
      });
    }
    o.forEach(({
      from: a,
      to: c
    }) => {
      const l = t.slice(s).map(a, -1),
        u = t.slice(s).map(c),
        h = t.invert().map(l, -1),
        p = t.invert().map(u);
      i.push({
        oldRange: {
          from: h,
          to: p
        },
        newRange: {
          from: l,
          to: u
        }
      });
    });
  }), zrf(i);
}
function mbs(e, t, n) {
  const i = [];
  return e === t ? n.resolve(e).marks().forEach(r => {
    const s = n.resolve(e),
      o = r0n(s, r.type);
    o && i.push({
      mark: r,
      ...o
    });
  }) : n.nodesBetween(e, t, (r, s) => {
    !r || r?.nodeSize === void 0 || i.push(...r.marks.map(o => ({
      from: s,
      to: s + r.nodeSize,
      mark: o
    })));
  }), i;
}
function gbs(e, t) {
  return t.nodes[e] || t.marks[e] || null;
}
function Wxi(e, t, n) {
  return Object.fromEntries(Object.entries(n).filter(([i]) => {
    const r = e.find(s => s.type === t && s.name === i);
    return r ? r.attribute.keepOnSplit : !1;
  }));
}
function fbs(e, t, n = {}) {
  const {
      empty: i,
      ranges: r
    } = e.selection,
    s = t ? V6e(t, e.schema) : null;
  if (i) return !!(e.storedMarks || e.selection.$from.marks()).filter(h => s ? s.name === h.type.name : !0).find(h => Fxi(h.attrs, n, {
    strict: !1
  }));
  let o = 0;
  const a = [];
  if (r.forEach(({
    $from: h,
    $to: p
  }) => {
    const g = h.pos,
      f = p.pos;
    e.doc.nodesBetween(g, f, (v, b) => {
      if (!v.isText && !v.marks.length) return;
      const y = Math.max(g, b),
        w = Math.min(f, b + v.nodeSize),
        E = w - y;
      o += E, a.push(...v.marks.map(x => ({
        mark: x,
        from: y,
        to: w
      })));
    });
  }), o === 0) return !1;
  const c = a.filter(h => s ? s.name === h.mark.type.name : !0).filter(h => Fxi(h.mark.attrs, n, {
      strict: !1
    })).reduce((h, p) => h + p.to - p.from, 0),
    l = a.filter(h => s ? h.mark.type !== s && h.mark.type.excludes(s) : !0).reduce((h, p) => h + p.to - p.from, 0);
  return (c > 0 ? c + l : c) >= o;
}
function Krf(e, t, n = {}) {
  if (!t) return mZe(e, null, n) || fbs(e, null, n);
  const i = Uxi(t, e.schema);
  return i === "node" ? mZe(e, t, n) : i === "mark" ? fbs(e, t, n) : !1;
}
function pvl(e, t) {
  return Array.isArray(t) ? t.some(n => (typeof n == "string" ? n : n.name) === e.name) : t;
}
function mvl(e, t) {
  const {
      nodeExtensions: n
    } = V6t(t),
    i = n.find(o => o.name === e);
  if (!i) return !1;
  const r = {
      name: i.name,
      options: i.options,
      storage: i.storage
    },
    s = wR(Kf(i, "group", r));
  return typeof s != "string" ? !1 : s.split(" ").includes("list");
}
function c0n(e, {
  checkChildren: t = !0,
  ignoreWhitespace: n = !1
} = {}) {
  var i;
  if (n) {
    if (e.type.name === "hardBreak") return !0;
    if (e.isText) return /^\s*$/m.test((i = e.text) != null ? i : "");
  }
  if (e.isText) return !e.text;
  if (e.isAtom || e.isLeaf) return !1;
  if (e.content.childCount === 0) return !0;
  if (t) {
    let r = !0;
    return e.content.forEach(s => {
      r !== !1 && (c0n(s, {
        ignoreWhitespace: n,
        checkChildren: t
      }) || (r = !1));
    }), r;
  }
  return !1;
}
function gvl(e) {
  return e instanceof M_;
}
function Yrf(e, t) {
  const n = t.mapping.mapResult(e.position);
  return {
    position: new wbs(n.pos),
    mapResult: n
  };
}
function Xrf(e) {
  return new wbs(e);
}
function u_t(e, t, n) {
  const r = e.state.doc.content.size,
    s = q6e(t, 0, r),
    o = q6e(n, 0, r),
    a = e.coordsAtPos(s),
    c = e.coordsAtPos(o, -1),
    l = Math.min(a.top, c.top),
    u = Math.max(a.bottom, c.bottom),
    h = Math.min(a.left, c.left),
    p = Math.max(a.right, c.right),
    g = p - h,
    f = u - l,
    y = {
      top: l,
      bottom: u,
      left: h,
      right: p,
      width: g,
      height: f,
      x: h,
      y: l
    };
  return {
    ...y,
    toJSON: () => y
  };
}
function Zrf(e, t, n) {
  var i;
  const {
    selection: r
  } = t;
  let s = null;
  if (cbs(r) && (s = r.$cursor), s) {
    const a = (i = e.storedMarks) != null ? i : s.marks();
    return s.parent.type.allowsMarkType(n) && (!!n.isInSet(a) || !a.some(l => l.type.excludes(n)));
  }
  const {
    ranges: o
  } = r;
  return o.some(({
    $from: a,
    $to: c
  }) => {
    let l = a.depth === 0 ? e.doc.inlineContent && e.doc.type.allowsMarkType(n) : !1;
    return e.doc.nodesBetween(a.pos, c.pos, (u, h, p) => {
      if (l) return !1;
      if (u.isInline) {
        const g = !p || p.type.allowsMarkType(n),
          f = !!n.isInSet(u.marks) || !u.marks.some(v => v.type.excludes(n));
        l = g && f;
      }
      return !l;
    }), l;
  });
}
function fvl(e, t) {
  const n = e.storedMarks || e.selection.$to.parentOffset && e.selection.$from.marks();
  if (n) {
    const i = n.filter(r => t?.includes(r.type.name));
    e.tr.ensureMarks(i);
  }
}
function Gxi(e) {
  var t;
  const {
      editor: n,
      from: i,
      to: r,
      text: s,
      rules: o,
      plugin: a
    } = e,
    {
      view: c
    } = n;
  if (c.composing) return !1;
  const l = c.state.doc.resolve(i);
  if (l.parent.type.spec.code || (t = l.nodeBefore || l.nodeAfter) != null && t.marks.find(p => p.type.spec.code)) return !1;
  let u = !1;
  const h = l_l(l) + s;
  return o.forEach(p => {
    if (u) return;
    const g = P_l(h, p.find);
    if (!g) return;
    const f = c.state.tr,
      v = Oxi({
        state: c.state,
        transaction: f
      }),
      b = {
        from: i - (g[0].length - s.length),
        to: r
      },
      {
        commands: y,
        chain: w,
        can: E
      } = new l0n({
        editor: n,
        state: v
      });
    p.handler({
      state: v,
      range: b,
      match: g,
      commands: y,
      chain: w,
      can: E
    }) === null || !f.steps.length || (p.undoable && f.setMeta(a, {
      transform: f,
      from: i,
      to: r,
      text: s
    }), c.dispatch(f), u = !0);
  }), u;
}
function Qrf(e) {
  const {
      editor: t,
      rules: n
    } = e,
    i = new Db({
      state: {
        init() {
          return null;
        },
        apply(r, s, o) {
          const a = r.getMeta(i);
          if (a) return a;
          const c = r.getMeta("applyInputRules");
          return !!c && setTimeout(() => {
            let {
              text: u
            } = c;
            typeof u == "string" ? u = u : u = ubs(jd.from(u), o.schema);
            const {
                from: h
              } = c,
              p = h + u.length;
            Gxi({
              editor: t,
              from: h,
              to: p,
              text: u,
              rules: n,
              plugin: i
            });
          }), r.selectionSet || r.docChanged ? null : s;
        }
      },
      props: {
        handleTextInput(r, s, o, a) {
          return Gxi({
            editor: t,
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
            s && Gxi({
              editor: t,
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
          return o ? Gxi({
            editor: t,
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
function Jrf(e) {
  return Object.prototype.toString.call(e).slice(8, -1);
}
function jxi(e) {
  return Jrf(e) !== "Object" ? !1 : e.constructor === Object && Object.getPrototypeOf(e) === Object.prototype;
}
function vvl(e, t) {
  const n = {
    ...e
  };
  return jxi(e) && jxi(t) && Object.keys(t).forEach(i => {
    jxi(t[i]) && jxi(e[i]) ? n[i] = vvl(e[i], t[i]) : n[i] = t[i];
  }), n;
}
function esf(e) {
  return typeof e == "number";
}
function tsf(e) {
  const {
      editor: t,
      state: n,
      from: i,
      to: r,
      rule: s,
      pasteEvent: o,
      dropEvent: a
    } = e,
    {
      commands: c,
      chain: l,
      can: u
    } = new l0n({
      editor: t,
      state: n
    }),
    h = [];
  return n.doc.nodesBetween(i, r, (g, f) => {
    var v, b, y, w, E;
    if ((b = (v = g.type) == null ? void 0 : v.spec) != null && b.code || !(g.isText || g.isTextblock || g.isInline)) return;
    const x = (E = (w = (y = g.content) == null ? void 0 : y.size) != null ? w : g.nodeSize) != null ? E : 0,
      A = Math.max(i, f),
      M = Math.min(r, f + x);
    if (A >= M) return;
    const D = g.isText ? g.text || "" : g.textBetween(A - f, M - f, void 0, "\uFFFC");
    N_l(D, s.find, o).forEach(O => {
      if (O.index === void 0) return;
      const F = A + O.index + 1,
        H = F + O[0].length,
        B = {
          from: n.tr.mapping.map(F),
          to: n.tr.mapping.map(H)
        },
        G = s.handler({
          state: n,
          range: B,
          match: O,
          commands: c,
          chain: l,
          can: u,
          pasteEvent: o,
          dropEvent: a
        });
      h.push(G);
    });
  }), h.every(g => g !== null);
}
function nsf(e) {
  const {
    editor: t,
    rules: n
  } = e;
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
  const c = ({
    state: u,
    from: h,
    to: p,
    rule: g,
    pasteEvt: f
  }) => {
    const v = u.tr,
      b = Oxi({
        state: u,
        transaction: v
      });
    if (!(!tsf({
      editor: t,
      state: b,
      from: Math.max(h - 1, 0),
      to: p.b - 1,
      rule: g,
      pasteEvent: f,
      dropEvent: a
    }) || !v.steps.length)) {
      try {
        a = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        a = null;
      }
      return o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, v;
    }
  };
  return n.map(u => new Db({
    view(h) {
      const p = f => {
          var v;
          i = (v = h.dom.parentElement) != null && v.contains(f.target) ? h.dom.parentElement : null, i && (d0n = t);
        },
        g = () => {
          d0n && (d0n = null);
        };
      return window.addEventListener("dragstart", p), window.addEventListener("dragend", g), {
        destroy() {
          window.removeEventListener("dragstart", p), window.removeEventListener("dragend", g);
        }
      };
    },
    props: {
      handleDOMEvents: {
        drop: (h, p) => {
          if (s = i === h.dom.parentElement, a = p, !s) {
            const g = d0n;
            g?.isEditable && setTimeout(() => {
              const f = g.state.selection;
              f && g.commands.deleteRange({
                from: f.from,
                to: f.to
              });
            }, 10);
          }
          return !1;
        },
        paste: (h, p) => {
          var g;
          const f = (g = p.clipboardData) == null ? void 0 : g.getData("text/html");
          return o = p, r = !!f?.includes("data-pm-slice"), !1;
        }
      }
    },
    appendTransaction: (h, p, g) => {
      const f = h[0],
        v = f.getMeta("uiEvent") === "paste" && !r,
        b = f.getMeta("uiEvent") === "drop" && !s,
        y = f.getMeta("applyPasteRules"),
        w = !!y;
      if (!v && !b && !w) return;
      if (w) {
        let {
          text: A
        } = y;
        typeof A == "string" ? A = A : A = ubs(jd.from(A), g.schema);
        const {
            from: M
          } = y,
          D = M + A.length,
          L = O_l(A);
        return c({
          rule: u,
          state: g,
          from: M,
          to: {
            b: D
          },
          pasteEvt: L
        });
      }
      const E = p.doc.content.findDiffStart(g.doc.content),
        x = p.doc.content.findDiffEnd(g.doc.content);
      if (!(!esf(E) || !x || E === x.b)) return c({
        rule: u,
        state: g,
        from: E,
        to: x,
        pasteEvt: o
      });
    }
  }));
}
function isf(e, t, n) {
  const i = document.querySelector(`style[data-tiptap-style${n ? `-${n}` : ""}]`);
  if (i !== null) return i;
  const r = document.createElement("style");
  return t && r.setAttribute("nonce", t), r.setAttribute(`data-tiptap-style${n ? `-${n}` : ""}`, ""), qCn(r, e), document.getElementsByTagName("head")[0].appendChild(r), r;
}
function d_t(e) {
  return new u0n({
    find: e.find,
    handler: ({
      state: t,
      range: n,
      match: i
    }) => {
      const r = wR(e.getAttributes, void 0, i);
      if (r === !1 || r === null) return null;
      const {
          tr: s
        } = t,
        o = i[i.length - 1],
        a = i[0];
      if (o) {
        const c = a.search(/\S/),
          l = n.from + a.indexOf(o),
          u = l + o.length;
        if (mbs(n.from, n.to, t.doc).filter(g => g.mark.type.excluded.find(v => v === e.type && v !== g.mark.type)).filter(g => g.to > l).length) return null;
        u < n.to && s.delete(u, n.to), l > n.from && s.delete(n.from + c, l);
        const p = n.from + c + o.length;
        s.addMark(n.from + c, p, e.type.create(r || {})), s.removeStoredMark(e.type);
      }
    },
    undoable: e.undoable
  });
}
function _vl(e) {
  return new u0n({
    find: e.find,
    handler: ({
      state: t,
      range: n,
      match: i
    }) => {
      const r = wR(e.getAttributes, void 0, i) || {},
        {
          tr: s
        } = t,
        o = n.from;
      let a = n.to;
      const c = e.type.create(r);
      if (i[1]) {
        const l = i[0].lastIndexOf(i[1]);
        let u = o + l;
        u > a ? u = a : a = u + i[1].length;
        const h = i[0][i[0].length - 1];
        s.insertText(h, o + i[0].length - 1), s.replaceWith(u, a, c);
      } else if (i[0]) {
        const l = e.type.isInline ? o : o - 1;
        s.insert(l, e.type.create(r)).delete(s.mapping.map(o), s.mapping.map(a));
      }
      s.scrollIntoView();
    },
    undoable: e.undoable
  });
}