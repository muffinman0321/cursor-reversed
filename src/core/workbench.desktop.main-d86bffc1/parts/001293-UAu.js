function UAu(e) {
  const t = [];
  e.forEach((i, r) => {
    t.push({
      node: i,
      offset: r
    });
  });
  const n = [];
  return e.descendants((i, r) => {
    const s = i.attrs.start;
    i.type.name === "orderedList" && typeof s == "number" && s !== 1 && n.push(rT.node(r, r + i.nodeSize, {
      style: `--rte-list-counter-start: ${s - 1}`
    }));
  }), t.forEach(({
    node: i,
    offset: r
  }, s) => {
    if (i.type.name === "blockquote") {
      const l = i5v(i, r);
      l !== null && n.push(l);
      return;
    }
    if (i.type.name !== "paragraph") return;
    const o = t[s - 1]?.node,
      a = t[s + 1]?.node,
      c = {};
    BAu(i) ? c["data-rte-figure"] = "" : o !== void 0 && o.type.name === "heading" && typeof o.attrs.level == "number" && o.attrs.level >= 2 && t5v(i) && (c["data-rte-caption"] = ""), a !== void 0 && n5v(a) && c["data-rte-caption"] === void 0 && (c["data-rte-before-block"] = ""), Object.keys(c).length > 0 && n.push(rT.node(r, r + i.nodeSize, c));
  }), wx.create(e, n);
}
var w$s,
  $Au,
  r5v = W({
    "DocumentRhythmExtension.js"() {
      "use strict";

      I(), D_(), v1(), Pee(), fk(), JV(), w$s = new Xy("documentRhythm"), $Au = SS.create({
        name: "documentRhythm",
        addProseMirrorPlugins() {
          return [new Db({
            key: w$s,
            state: {
              init: (e, t) => UAu(t.doc),
              apply: (e, t) => e.docChanged ? UAu(e.doc) : t
            },
            props: {
              decorations: e => w$s.getState(e) ?? null
            }
          })];
        }
      });
    }
  });
import { jsx as C$s, jsxs as s5v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as o5v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as a5v, useRef as HAu } from "./react-runtime/react/esm-index-production.js";
function c5v(e) {
  e.preventDefault();
}
function l5v(e) {
  const t = o5v(22),
    {
      initialHref: n,
      onSubmit: i,
      onCancel: r
    } = e,
    [s, o] = a5v(n),
    a = HAu(null),
    c = HAu(!1);
  let l;
  t[0] !== i || t[1] !== s ? (l = () => {
    c.current || (c.current = !0, i(s));
  }, t[0] = i, t[1] = s, t[2] = l) : l = t[2];
  const u = l;
  let h;
  t[3] !== r ? (h = M => {
    c.current || (c.current = !0, r({
      refocusEditor: M
    }));
  }, t[3] = r, t[4] = h) : h = t[4];
  const p = h;
  let g;
  t[5] !== p || t[6] !== u ? (g = M => {
    M.key === "Enter" ? (M.preventDefault(), u()) : M.key === "Escape" && (M.preventDefault(), M.stopPropagation(), p(!0));
  }, t[5] = p, t[6] = u, t[7] = g) : g = t[7];
  const f = g;
  let v;
  t[8] !== p ? (v = M => {
    M.relatedTarget instanceof Node && a.current?.contains(M.relatedTarget) || p(!1);
  }, t[8] = p, t[9] = v) : v = t[9];
  const b = v;
  let y;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (y = C$s(ki, {
    name: "link",
    size: "sm",
    className: "ui-2lah0s ui-1mh7f6w",
    "aria-hidden": !0
  }), t[10] = y) : y = t[10];
  let w;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (w = M => o(M.currentTarget.value), t[11] = w) : w = t[11];
  let E;
  t[12] !== b || t[13] !== f || t[14] !== s ? (E = C$s("input", {
    className: "ui-jyslct ui-c342km ui-ng3xce ui-jbqb8w ui-1a2a7pz ui-1oysuqx ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-jb2p0i ui-ltfok3",
    type: "text",
    value: s,
    placeholder: "Paste or type a link\u2026",
    "aria-label": "Link URL",
    autoFocus: !0,
    onFocus: u5v,
    onChange: w,
    onKeyDown: f,
    onBlur: b
  }), t[12] = b, t[13] = f, t[14] = s, t[15] = E) : E = t[15];
  let x;
  t[16] !== b || t[17] !== u ? (x = C$s(rp, {
    icon: "check",
    size: "md",
    iconSize: "base",
    "aria-label": "Apply link",
    onPointerDown: c5v,
    onClick: u,
    onBlur: b
  }), t[16] = b, t[17] = u, t[18] = x) : x = t[18];
  let A;
  return t[19] !== E || t[20] !== x ? (A = s5v("div", {
    ref: a,
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-mpze1h ui-xk0z11",
    children: [y, E, x]
  }), t[19] = E, t[20] = x, t[21] = A) : A = t[21], A;
}
function u5v(e) {
  return e.currentTarget.select();
}
var d5v = W({
  "FormattingLinkEditor.js"() {
    "use strict";

    I(), pF(), ip();
  }
});
function h5v(e) {
  return e instanceof Vg && !e.empty;
}
function WAu(e, t) {
  let n = 1,
    i = 1;
  for (let r = 0; r < e && r < t.length; r++) t[r] === `
` ? (n++, i = 1) : i++;
  return {
    line: n,
    column: i
  };
}
function GAu(e, t, n, i = "markdown") {
  const r = e.state.doc.textBetween(0, e.state.doc.content.size, `
`),
    s = e.state.doc.textBetween(t, n, " "),
    o = WAu(t, r),
    a = WAu(n, r);
  return {
    selectedText: s,
    fencedText: `\`\`\`${i}
${s}
\`\`\``,
    range: {
      startLine: o.line,
      startColumn: o.column,
      endLine: a.line,
      endColumn: a.column
    }
  };
}
var jAu = W({
  "selection-utils.js"() {
    "use strict";

    I(), v1(), fk();
  }
});
import { jsx as aoe, jsxs as T$s, Fragment as p5v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as RUi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as m5v, useRef as g5v, useState as f5v, useLayoutEffect as v5v } from "./react-runtime/react/esm-index-production.js";
function _5v(e) {
  const t = e.split(/-(?!$)/);
  let n = t[t.length - 1];
  n === "Space" && (n = " ");
  let i = !1,
    r = !1,
    s = !1,
    o = !1;
  for (const a of t.slice(0, -1)) if (/^(cmd|meta|m)$/i.test(a)) s = !0;else if (/^a(lt)?$/i.test(a)) i = !0;else if (/^(c|ctrl|control)$/i.test(a)) r = !0;else if (/^s(hift)?$/i.test(a)) o = !0;else if (/^mod$/i.test(a)) ZAu ? s = !0 : r = !0;else throw new Error(`Unrecognized modifier name: ${a}`);
  return i && (n = `Alt-${n}`), r && (n = `Ctrl-${n}`), s && (n = `Meta-${n}`), o && (n = `Shift-${n}`), n;
}
function b5v(e) {
  const {
    selection: t
  } = e.state;
  if (!(t instanceof Vg)) return null;
  const {
      from: n,
      to: i
    } = t,
    {
      selectedText: r
    } = GAu(e, n, i);
  return {
    selectedText: r,
    from: n,
    to: i,
    editor: e
  };
}
function VAu(e) {
  const t = {
    key: e.key,
    label: e.label,
    shortcut: e.shortcut,
    execute: e.execute,
    group: e.group,
    isActive: e.isActive,
    disabled: e.disabled === !0,
    hidden: e.hidden === !0,
    keybinding: e.keybinding && !e.disabled ? {
      input: e.keybinding,
      canonical: _5v(e.keybinding)
    } : null,
    selectionBehavior: e.selectionBehavior
  };
  return e.presentation === "icon-only" ? {
    ...t,
    presentation: "icon-only",
    icon: e.icon
  } : {
    ...t,
    presentation: "default",
    icon: e.icon
  };
}
function E$s(e) {
  return e.map(({
    onAction: t,
    ...n
  }) => VAu({
    ...n,
    execute: i => {
      const r = b5v(i);
      return r ? (t(r), !0) : !1;
    },
    selectionBehavior: "collapse"
  }));
}
function I$s(e, t, n) {
  if (e.disabled) return !1;
  const {
    to: i
  } = t.state.selection;
  let {
    anchor: r,
    head: s
  } = t.state.selection;
  const o = ({
      transaction: l
    }) => {
      r = l.mapping.map(r), s = l.mapping.map(s);
    },
    a = e.selectionBehavior === "preserve";
  a && t.on("transaction", o);
  let c;
  try {
    c = e.execute(t);
  } finally {
    a && t.off("transaction", o);
  }
  if (!c) return !1;
  if (a) {
    const {
      doc: l
    } = t.state;
    t.view.dispatch(t.state.tr.setSelection(Vg.between(l.resolve(r), l.resolve(s))));
  } else n === "button" && t.commands.setTextSelection(i);
  return !0;
}
function qAu(e) {
  const {
    anchor: t,
    head: n
  } = e.state.selection;
  if (t === n) return !1;
  const i = u_t(e.view, t, t);
  return u_t(e.view, n, n).top > i.top;
}
function x$s(e) {
  const t = new Map();
  for (const n of e) {
    if (!n.keybinding) continue;
    const i = t.get(n.keybinding.canonical);
    if (i !== void 0) throw new Error(`Selection tooltip actions "${i}" and "${n.key}" use duplicate keybinding "${n.keybinding.input}"`);
    t.set(n.keybinding.canonical, n.key);
  }
}
function zAu(e) {
  return SS.create({
    name: "selectionTooltipKeybindings",
    addProseMirrorPlugins() {
      const t = this.editor;
      let n = null,
        i = null;
      return [new Db({
        props: {
          handleKeyDown(r, s) {
            const o = e();
            if (n !== o) {
              const a = {};
              for (const c of o) c.keybinding && (a[c.keybinding.input] = () => {
                const {
                  selection: l
                } = t.state;
                return !(l instanceof Vg) || l.empty ? !1 : I$s(c, t, "keyboard");
              });
              n = o, i = Lxi(a);
            }
            return i?.(r, s) ?? !1;
          }
        }
      })];
    }
  });
}
function y5v(e) {
  return zAu(e);
}
function S5v(e) {
  const t = E$s(e);
  return x$s(t), zAu(() => t);
}
function KAu(e) {
  e.preventDefault();
}
function k5v(e) {
  const t = RUi(42),
    {
      action: n,
      editor: i
    } = e;
  let r;
  t[0] !== n ? (r = M => {
    const {
      editor: D
    } = M;
    return n.isActive?.(D) ?? !1;
  }, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i || t[3] !== r ? (s = {
    editor: i,
    selector: r
  }, t[2] = i, t[3] = r, t[4] = s) : s = t[4];
  const o = iAi(s),
    a = n.disabled === !0;
  if (n.presentation === "icon-only") {
    let M;
    t[5] !== n.label || t[6] !== n.shortcut ? (M = aoe(cy, {
      title: n.label,
      shortcut: n.shortcut
    }), t[5] = n.label, t[6] = n.shortcut, t[7] = M) : M = t[7];
    let D;
    t[8] !== n || t[9] !== i ? (D = () => I$s(n, i, "button"), t[8] = n, t[9] = i, t[10] = D) : D = t[10];
    let L;
    t[11] !== n.icon || t[12] !== n.label || t[13] !== o || t[14] !== a || t[15] !== D ? (L = aoe(EAn, {
      "aria-label": n.label,
      disabled: a,
      icon: n.icon,
      onPointerDown: KAu,
      onPressedChange: D,
      pressed: o,
      size: "md",
      iconSize: "base"
    }), t[11] = n.icon, t[12] = n.label, t[13] = o, t[14] = a, t[15] = D, t[16] = L) : L = t[16];
    let O;
    return t[17] !== M || t[18] !== L ? (O = aoe(Zh, {
      content: M,
      children: L
    }), t[17] = M, t[18] = L, t[19] = O) : O = t[19], O;
  }
  let c;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-2lah0s ui-1mh7f6w"
    },
    1: {
      className: "ui-2lah0s ui-1nqczng"
    }
  }, t[20] = c) : c = t[20];
  const l = c[!!o << 0];
  let u;
  t[21] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-11wthnw ui-20ajya ui-1wd3ewq"
  }, t[21] = u) : u = t[21];
  const h = u;
  let p;
  t[22] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "ui-hayvgc ui-1wm8ruf ui-ss6m8b ui-4b2ntj ui-2lah0s"
  }, t[22] = p) : p = t[22];
  const g = p;
  let f;
  t[23] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-jyslct ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-jbqb8w ui-1iuyybk ui-pb2eou ui-1ypdohk ui-ln7xf2 ui-1wd3ewq ui-493x5y ui-17v7654 ui-b6dno7 ui-1lfpczk ui-1043rbw ui-1qx5ct2 ui-uxw1ft ui-15406qy ui-4wkmsb ui-7pq1vu ui-6tor67 ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1uczgqu ui-1725o6r ui-1wfwxd8 ui-1bqaal"
    },
    2: {
      className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-jyslct ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1ypdohk ui-ln7xf2 ui-1wd3ewq ui-493x5y ui-17v7654 ui-b6dno7 ui-1lfpczk ui-1043rbw ui-1qx5ct2 ui-uxw1ft ui-15406qy ui-4wkmsb ui-7pq1vu ui-6tor67 ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1uczgqu ui-1725o6r ui-1wfwxd8 ui-1bqaal ui-ri19xs"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-jyslct ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-jbqb8w ui-1iuyybk ui-pb2eou ui-ln7xf2 ui-1wd3ewq ui-493x5y ui-17v7654 ui-b6dno7 ui-1lfpczk ui-1043rbw ui-1qx5ct2 ui-uxw1ft ui-15406qy ui-4wkmsb ui-7pq1vu ui-6tor67 ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1uczgqu ui-1725o6r ui-1wfwxd8 ui-1bqaal ui-byyjgo ui-1h6gzvc ui-47corl"
    },
    3: {
      className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-jyslct ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-ln7xf2 ui-1wd3ewq ui-493x5y ui-17v7654 ui-b6dno7 ui-1lfpczk ui-1043rbw ui-1qx5ct2 ui-uxw1ft ui-15406qy ui-4wkmsb ui-7pq1vu ui-6tor67 ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1uczgqu ui-1725o6r ui-1wfwxd8 ui-1bqaal ui-ri19xs ui-byyjgo ui-1h6gzvc ui-47corl"
    }
  }, t[23] = f) : f = t[23];
  const v = f[!!o << 1 | !!a << 0],
    b = n.isActive ? o : void 0;
  let y;
  t[24] !== n || t[25] !== i ? (y = () => I$s(n, i, "button"), t[24] = n, t[25] = i, t[26] = y) : y = t[26];
  let w;
  t[27] !== n.icon || t[28] !== l ? (w = n.icon && aoe(RX, {
    name: n.icon,
    size: "xs",
    ...l,
    "aria-hidden": !0
  }), t[27] = n.icon, t[28] = l, t[29] = w) : w = t[29];
  let E;
  t[30] !== n.label ? (E = aoe("span", {
    ...h,
    children: n.label
  }), t[30] = n.label, t[31] = E) : E = t[31];
  let x;
  t[32] !== n.shortcut ? (x = n.shortcut ? aoe("span", {
    ...g,
    children: n.shortcut
  }) : null, t[32] = n.shortcut, t[33] = x) : x = t[33];
  let A;
  return t[34] !== a || t[35] !== w || t[36] !== E || t[37] !== x || t[38] !== v || t[39] !== b || t[40] !== y ? (A = T$s("button", {
    type: "button",
    ...v,
    disabled: a,
    "aria-pressed": b,
    onPointerDown: KAu,
    onClick: y,
    children: [w, E, x]
  }), t[34] = a, t[35] = w, t[36] = E, t[37] = x, t[38] = v, t[39] = b, t[40] = y, t[41] = A) : A = t[41], A;
}
function YAu(e) {
  const t = RUi(9),
    {
      visibleActions: n,
      ariaLabel: i,
      editor: r,
      direction: s,
      contentOverride: o
    } = e;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-137clkk ui-euugli ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1gyaoyw ui-178xt8z ui-13fuv20 ui-1ys8oop ui-s1s249 ui-32b0ac ui-1h48siu ui-so031l ui-1q0q8m5 ui-oll2yv ui-e0pwq ui-19ypqd9 ui-1jbi0el ui-1m7fhj7 ui-14cu5b6 ui-493x5y ui-14ndyrl ui-b6dno7 ui-1e7ydrk ui-87ps6o ui-979qle ui-11wthnw ui-1ja60sm ui-kebrot ui-1aquc0h ui-ykr0s4 ui-lzhlbq ui-1u6ievf"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-137clkk ui-euugli ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1gyaoyw ui-178xt8z ui-13fuv20 ui-1ys8oop ui-s1s249 ui-32b0ac ui-1h48siu ui-so031l ui-1q0q8m5 ui-oll2yv ui-e0pwq ui-19ypqd9 ui-1jbi0el ui-1m7fhj7 ui-14cu5b6 ui-493x5y ui-14ndyrl ui-b6dno7 ui-1e7ydrk ui-87ps6o ui-979qle ui-11wthnw ui-1ja60sm ui-hqbpk2 ui-1aquc0h ui-ykr0s4 ui-lzhlbq ui-1u6ievf"
    }
  }, t[0] = a) : a = t[0];
  const c = a[(s === "above") << 0];
  let l;
  t[1] !== o || t[2] !== r || t[3] !== n ? (l = o ?? n.map((h, p) => {
    const g = n[p - 1]?.group,
      f = p > 0 && h.group !== void 0 && g !== void 0 && h.group !== g;
    return T$s(m5v, {
      children: [f && aoe("span", {
        className: "ui-kh2ocl ui-1i1rx1s ui-2lah0s ui-dpki88 ui-70c5fe ui-gefcol",
        "aria-hidden": !0
      }), aoe(k5v, {
        action: h,
        editor: r
      })]
    }, h.key);
  }), t[1] = o, t[2] = r, t[3] = n, t[4] = l) : l = t[4];
  let u;
  return t[5] !== i || t[6] !== c || t[7] !== l ? (u = aoe("fieldset", {
    ...c,
    "aria-label": i,
    children: l
  }), t[5] = i, t[6] = c, t[7] = l, t[8] = u) : u = t[8], u;
}
function XAu(e) {
  const t = RUi(47),
    {
      options: n,
      contentOverride: i
    } = e,
    {
      editor: r
    } = $Bv("SelectionTooltip"),
    {
      actions: s,
      ariaLabel: o,
      shouldShow: a,
      offset: c
    } = n,
    l = o === void 0 ? "Text actions" : o,
    u = c === void 0 ? 8 : c;
  let h;
  t[0] !== s ? (h = s.filter(C5v), t[0] = s, t[1] = h) : h = t[1];
  const p = h,
    g = p.length > 0,
    f = pu(a),
    v = g5v(a),
    [b, y] = f5v(0);
  let w, E;
  t[2] !== a || t[3] !== r || t[4] !== g ? (w = () => {
    const te = v.current;
    if (v.current = a, te === a || !r || !g) return;
    const {
      selection: ee
    } = r.state;
    if (!(ee instanceof Vg) || ee.empty) return;
    const ne = {
        editor: r,
        from: ee.from,
        to: ee.to
      },
      oe = te?.(ne) ?? !0,
      ce = a?.(ne) ?? !0;
    oe !== ce && y(w5v);
  }, E = [a, r, g], t[2] = a, t[3] = r, t[4] = g, t[5] = w, t[6] = E) : (w = t[5], E = t[6]), v5v(w, E);
  let x;
  t[7] !== f || t[8] !== g ? (x = te => {
    const {
      editor: ee,
      from: ne,
      to: oe
    } = te;
    return !(ee.state.selection instanceof Vg) || ne === oe || !g ? !1 : f.current ? f.current({
      editor: ee,
      from: ne,
      to: oe
    }) : !0;
  }, t[7] = f, t[8] = g, t[9] = x) : x = t[9];
  const A = x;
  let M;
  t[10] !== A ? (M = te => A(te) ? !qAu(te.editor) : !1, t[10] = A, t[11] = M) : M = t[11];
  const D = M;
  let L;
  t[12] !== A ? (L = te => A(te) ? qAu(te.editor) : !1, t[12] = A, t[13] = L) : L = t[13];
  const O = L;
  let F;
  t[14] !== r ? (F = () => {
    if (!r) return null;
    const {
        head: te
      } = r.state.selection,
      ee = u_t(r.view, te, te);
    return {
      getBoundingClientRect: () => ee,
      getClientRects: () => [ee]
    };
  }, t[14] = r, t[15] = F) : F = t[15];
  const H = F;
  if (!r) return null;
  const B = `${g}-${u}-${b}`,
    G = `selectionTooltipAbove-${B}`;
  let j;
  t[16] !== u ? (j = {
    placement: "top",
    offset: u
  }, t[16] = u, t[17] = j) : j = t[17];
  let q;
  t[18] !== l || t[19] !== i || t[20] !== r || t[21] !== p ? (q = aoe(YAu, {
    visibleActions: p,
    ariaLabel: l,
    editor: r,
    direction: "above",
    contentOverride: i
  }), t[18] = l, t[19] = i, t[20] = r, t[21] = p, t[22] = q) : q = t[22];
  let z;
  t[23] !== r || t[24] !== H || t[25] !== D || t[26] !== G || t[27] !== j || t[28] !== q ? (z = aoe(bMn, {
    pluginKey: "selectionTooltipAbove",
    editor: r,
    updateDelay: A$s,
    shouldShow: D,
    getReferencedVirtualElement: H,
    options: j,
    children: q
  }, G), t[23] = r, t[24] = H, t[25] = D, t[26] = G, t[27] = j, t[28] = q, t[29] = z) : z = t[29];
  const Y = `selectionTooltipBelow-${B}`;
  let Z;
  t[30] !== u ? (Z = {
    placement: "bottom",
    offset: u
  }, t[30] = u, t[31] = Z) : Z = t[31];
  let X;
  t[32] !== l || t[33] !== i || t[34] !== r || t[35] !== p ? (X = aoe(YAu, {
    visibleActions: p,
    ariaLabel: l,
    editor: r,
    direction: "below",
    contentOverride: i
  }), t[32] = l, t[33] = i, t[34] = r, t[35] = p, t[36] = X) : X = t[36];
  let K;
  t[37] !== r || t[38] !== H || t[39] !== O || t[40] !== Y || t[41] !== Z || t[42] !== X ? (K = aoe(bMn, {
    pluginKey: "selectionTooltipBelow",
    editor: r,
    updateDelay: A$s,
    shouldShow: O,
    getReferencedVirtualElement: H,
    options: Z,
    children: X
  }, Y), t[37] = r, t[38] = H, t[39] = O, t[40] = Y, t[41] = Z, t[42] = X, t[43] = K) : K = t[43];
  let Q;
  return t[44] !== z || t[45] !== K ? (Q = T$s(p5v, {
    children: [z, K]
  }), t[44] = z, t[45] = K, t[46] = Q) : Q = t[46], Q;
}
function w5v(e) {
  return e + 1;
}
function C5v(e) {
  return !e.hidden;
}
function T5v(e) {
  const t = RUi(5),
    {
      options: n
    } = e;
  let i;
  t[0] !== n.actions ? (i = E$s(n.actions), x$s(i), t[0] = n.actions, t[1] = i) : i = t[1];
  const r = i;
  let s;
  return t[2] !== r || t[3] !== n ? (s = aoe(XAu, {
    options: {
      ...n,
      actions: r
    }
  }), t[2] = r, t[3] = n, t[4] = s) : s = t[4], s;
}
var A$s,
  ZAu,
  QAu = W({
    "SelectionTooltip.js"() {
      "use strict";

      I(), D_(), zfl(), v1(), D0e(), a0u(), lX(), lyt(), AUi(), jAu(), fk(), Nxi(), C2(), P3s(), A$s = 100, ZAu = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), T5v.createKeybindingsExtension = S5v;
    }
  });
import { jsx as E5v } from "./react-runtime/react/esm-jsx-runtime-production.js";
function R$s(e) {
  const t = e.schema.marks.link;
  if (!t) return null;
  const {
    selection: n
  } = e.state;
  if (!(n instanceof Vg)) return null;
  let i = null;
  return e.state.doc.nodesBetween(n.from, n.to, (r, s) => {
    if (i !== null) return !1;
    const o = r.marks.find(l => l.type === t);
    if (!o) return !0;
    const a = r0n(e.state.doc.resolve(s), t),
      c = o.attrs.href;
    return i = {
      from: a?.from ?? s,
      to: a?.to ?? s + r.nodeSize,
      href: typeof c == "string" ? c : ""
    }, !1;
  }), i;
}
function JAu(e, t, n) {
  const i = () => {
    t?.();
  };
  e.on("beforeTransaction", i);
  try {
    return n();
  } finally {
    e.off("beforeTransaction", i);
  }
}
function I5v(e, t, n) {
  return t.isEditable ? JAu(t, n, () => e(t)) : !1;
}
function x5v({
  actions: e,
  onUserFormattingAction: t,
  openLinkEditor: n
}) {
  const i = e ?? M$s.map(r => r.mark);
  return M$s.filter(r => i.includes(r.mark) && (r.mark !== "link" || n !== null)).map(r => {
    const s = r.toggle;
    return VAu({
      key: `format-${r.mark}`,
      label: r.label,
      icon: r.icon,
      shortcut: r.shortcut,
      keybinding: r.keybinding,
      group: r.group,
      presentation: "icon-only",
      isActive: r.isActive ?? (o => o.isActive(r.mark)),
      execute: o => s ? I5v(s, o, t) : o.isEditable && (n?.(o) ?? !1),
      selectionBehavior: "preserve"
    });
  });
}
var W1e,
  aHt,
  M$s,
  A5v = W({
    "formattingToolbarActions.js"() {
      "use strict";

      I(), D_(), v1(), D2v(), QAu(), fk(), W1e = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform) ? "\u2318" : "Ctrl+", aHt = W1e === "\u2318", M$s = [{
        mark: "bold",
        group: "text",
        label: "Bold",
        icon: "text-b",
        shortcut: `${W1e}B`,
        keybinding: "Mod-b",
        toggle: e => e.chain().toggleBold().run()
      }, {
        mark: "italic",
        group: "text",
        label: "Italic",
        icon: "text-italic",
        shortcut: `${W1e}I`,
        keybinding: "Mod-i",
        toggle: e => e.chain().toggleItalic().run()
      }, {
        mark: "underline",
        group: "text",
        label: "Underline",
        icon: E5v(M2v, {}),
        shortcut: `${W1e}U`,
        keybinding: "Mod-u",
        toggle: e => e.chain().toggleUnderline().run()
      }, {
        mark: "strike",
        group: "text",
        label: "Strikethrough",
        icon: "text-strikethrough",
        shortcut: aHt ? "\u21E7\u2318X" : `${W1e}Shift+X`,
        keybinding: "Mod-Shift-x",
        toggle: e => e.chain().toggleStrike().run()
      }, {
        mark: "link",
        group: "insert",
        label: "Link",
        icon: "link",
        isActive: e => R$s(e) !== null
      }, {
        mark: "orderedList",
        group: "insert",
        label: "Ordered list",
        icon: "list-ordered",
        shortcut: aHt ? "\u21E7\u23187" : `${W1e}Shift+7`,
        toggle: e => e.chain().toggleOrderedList().run()
      }, {
        mark: "bulletList",
        group: "insert",
        label: "Bullet list",
        icon: "list-bullets",
        shortcut: aHt ? "\u21E7\u23188" : `${W1e}Shift+8`,
        toggle: e => e.chain().toggleBulletList().run()
      }, {
        mark: "blockquote",
        group: "block",
        label: "Blockquote",
        icon: "quote",
        shortcut: aHt ? "\u21E7\u2318B" : `${W1e}Shift+B`,
        toggle: e => e.chain().toggleBlockquote().run()
      }, {
        mark: "code",
        group: "block",
        label: "Inline code",
        icon: "text-c",
        shortcut: `${W1e}E`,
        toggle: e => e.chain().toggleCode().run()
      }, {
        mark: "codeBlock",
        group: "block",
        label: "Code block",
        icon: "code",
        shortcut: aHt ? "\u2325\u2318C" : `${W1e}Alt+C`,
        toggle: e => e.chain().toggleCodeBlock().run()
      }];
    }
  });
function eRu(e) {
  return encodeURI(e.trim().toLowerCase().replace(/\s+/g, "-").replace(/[\][!/'"#$%&()*+,.:;<=>?@\\^{|}~`\u3002\uFF0C\u3001\uFF1B\uFF1A\uFF1F\uFF01\u2026\u2014·\u02C9¨\u2018\u2019\u201C\u201D\u3005\uFF5E\u2016\u2236\uFF02\uFF07\uFF40\uFF5C\u3003\u3014\u3015\u3008\u3009\u300A\u300B\u300C\u300D\u300E\u300F\uFF0E\u3016\u3017\u3010\u3011\uFF08\uFF09\uFF3B\uFF3D\uFF5B\uFF5D]/g, "").replace(/^-+/, "").replace(/-+$/, ""));
}
function tRu(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function R5v(e, t) {
  const n = tRu(t),
    i = new Map();
  let r = null;
  return e.descendants((s, o) => {
    if (r !== null) return !1;
    if (s.type.name !== "heading") return !0;
    let a = eRu(s.textContent);
    const c = i.get(a);
    return c !== void 0 ? (i.set(a, c + 1), a = eRu(`${a}-${c + 1}`)) : i.set(a, 0), tRu(a) === n && (r = o), !0;
  }), r;
}
function M5v(e, t) {
  const n = t.target,
    i = n.closest("a[href]")?.getAttribute("href") ?? n.closest("[data-href]")?.getAttribute("data-href");
  if (!i?.startsWith("#")) return !1;
  const r = R5v(e.state.doc, i.slice(1));
  if (r !== null) {
    const s = e.nodeDOM(r);
    s instanceof HTMLElement && s.scrollIntoView({
      block: "start",
      inline: "nearest"
    });
  }
  return t.preventDefault(), t.stopPropagation(), !0;
}
var D5v = W({
  "anchorLinks.js"() {
    "use strict";

    I();
  }
});
function nRu(e) {
  const t = new MessageChannel();
  return t.port1.onmessage = () => {
    t.port1.onmessage = null, e();
  }, t.port2.postMessage(0), () => {
    t.port1.onmessage = null;
  };
}
function iRu() {
  return typeof performance < "u" && performance.now ? performance.now() : Date.now();
}
function P5v(e) {
  return lRu.find(({
    opener: t,
    closer: n
  }) => e.startsWith(t) && !e.slice(t.length).includes(n));
}
function rRu(e) {
  const t = [],
    n = e.split(`
`);
  let i = !1;
  for (const r of n) {
    if (L$s.test(r)) {
      i = !i;
      continue;
    }
    !i && uRu.test(r) && t.push(r);
  }
  return t.join(`
`);
}
function sRu(e, t = {}) {
  const n = t.minSegmentChars ?? cHt.minSegmentChars,
    i = t.maxSegmentChars ?? cHt.maxSegmentChars,
    r = t.firstSegmentChars ?? cHt.firstSegmentChars,
    s = e.split(`
`),
    o = [];
  let a = [],
    c = 0,
    l = !1,
    u;
  const h = () => {
    a.length > 0 && (o.push(a.join(`
`)), a = [], c = 0);
  };
  for (let p = 0; p < s.length; p++) {
    const g = s[p];
    if (u !== void 0) {
      const w = g.includes(u.closer),
        E = u.endsAtBlankLine && g.trim() === "";
      (w || E) && (u = void 0);
    } else L$s.test(g) ? l = !l : l || (u = P5v(g));
    const f = l || u !== void 0,
      v = o.length === 0 ? r : n,
      b = !f && cRu.test(g) && c >= v,
      y = !f && g.trim() === "" && c >= i && L5v(s, p + 1);
    (b || y) && a.length > 0 && h(), a.push(g), c += g.length + 1;
  }
  return h(), o.length > 0 ? o : [e];
}
function L5v(e, t) {
  let n = t;
  for (; n < e.length && e[n].trim() === "";) n++;
  if (n >= e.length) return !1;
  const i = e[n];
  return !dRu.test(i) && !hRu.test(i) && !pRu.test(i);
}
function oRu(e) {
  let t = 0;
  for (const n of e) {
    const i = n.marks;
    if (i && i.length > 1) {
      const r = i.some(o => o.type === "code") ? i.filter(o => o.type === "code") : i,
        s = r.filter((o, a) => r.findIndex(c => c.type === o.type) === a);
      s.length !== i.length && (n.marks = s, t++);
    }
    n.content && (t += oRu(n.content));
  }
  return t;
}
function D$s(e, t) {
  const n = t ? e.nodes[t] : void 0;
  return n ? n.isInline : !1;
}
function N5v(e, t) {
  const n = e.schema;
  let i = 0;
  const r = s => {
    if (!s.content) return;
    for (const l of s.content) r(l);
    if (!(s.type ? n.nodes[s.type] : void 0)?.inlineContent) return;
    let a = !1;
    const c = [];
    for (const l of s.content) if (D$s(n, l.type)) c.push(l);else {
      a = !0;
      for (const u of l.content ?? []) D$s(n, u.type) && c.push(u);
    }
    a && (s.content = c, i++);
  };
  for (const s of t) r(s);
  return i;
}
function P$s(e, t, n) {
  let i = t.contentMatch;
  for (const r of n) {
    const s = r.type ? e.nodes[r.type] : void 0,
      o = s ? i.matchType(s) : null;
    if (!o) return !1;
    i = o;
  }
  return i.validEnd;
}
function O5v(e, t) {
  const n = e.nodes.paragraph;
  if (!n) return [...t];
  const i = [];
  let r = [];
  const s = () => {
    r.length > 0 && (i.push({
      type: n.name,
      content: r
    }), r = []);
  };
  for (const o of t) D$s(e, o.type) ? r.push(o) : (s(), i.push(o));
  return s(), i;
}
function F5v(e, t) {
  const n = e.schema;
  let i = 0;
  const r = s => {
    if (!s.content) return;
    for (const c of s.content) r(c);
    const o = s.type ? n.nodes[s.type] : void 0;
    if (!o || o.inlineContent || P$s(n, o, s.content)) return;
    let a = O5v(n, s.content);
    if (!P$s(n, o, a)) {
      const c = o.contentMatch.defaultType?.createAndFill()?.toJSON();
      c && (a = [c, ...a]);
    }
    P$s(n, o, a) && (s.content = a, i++);
  };
  for (const s of t) r(s);
  return i;
}
function aRu(e, t, n) {
  const i = e.markdown,
    r = n ? `${n}

${t}` : t,
    o = i?.parse?.(r)?.content ?? [];
  return oRu(o), N5v(e, o), F5v(e, o), o;
}
function B5v(e, t, n, i = {}) {
  const r = i.sliceBudgetMs ?? cHt.sliceBudgetMs,
    s = i.runGuarded ?? (H => H()),
    o = i.schedule ?? nRu,
    a = i.now ?? iRu,
    c = t.replace(/\r\n?/g, `
`),
    l = rRu(c),
    u = sRu(c, i);
  let h = 0,
    p = !1,
    g = !1,
    f = !1,
    v = null;
  const b = () => {
    f || (f = !0, v?.(), v = null, n());
  };
  let y = !1;
  const w = H => {
      const B = H.content.size,
        G = H.lastChild;
      return !y && G?.type.name === "paragraph" && G.childCount === 0 ? {
        from: B - G.nodeSize,
        to: B
      } : {
        from: B,
        to: B
      };
    },
    E = H => {
      p ? e.commands.insertContentAt(w(e.state.doc), H, {
        updateSelection: !1
      }) : (e.commands.setContent({
        type: "doc",
        content: H
      }, {
        emitUpdate: !1
      }), e.commands.setTextSelection(0));
    },
    x = H => {
      const B = jd.fromArray(H.map(j => e.schema.nodeFromJSON(j))),
        G = !p;
      e.commands.command(({
        tr: j
      }) => {
        if (G) j.replaceWith(0, j.doc.content.size, B).setMeta("preventUpdate", !0);else {
          const {
            from: q,
            to: z
          } = w(j.doc);
          j.replaceWith(q, z, B);
        }
        return !0;
      }), G && e.commands.setTextSelection(0);
    },
    A = (H, B) => e.state.doc === H ? !1 : (p = !0, y = B[B.length - 1]?.type === "paragraph", !0),
    M = H => {
      try {
        return aRu(e, H, l);
      } catch (B) {
        return console.error("[RichTextEditor] Skipped a Markdown section that failed to parse:", B), [];
      }
    },
    D = H => {
      H.length !== 0 && s(() => {
        const B = e.state.doc;
        try {
          E(H);
        } catch (G) {
          if (e.state.doc !== B) {
            console.error("[RichTextEditor] A Markdown section mounted with an error:", G);
            return;
          }
          try {
            x(H), console.warn("[RichTextEditor] Mounted a Markdown section that fails the schema check:", G);
          } catch (j) {
            console.error("[RichTextEditor] Skipped a Markdown section that could not be inserted:", j);
          }
        } finally {
          A(B, H);
        }
      });
    },
    L = H => {
      const B = H.filter(q => q.length > 0);
      if (B.length <= 1) {
        D(B[0] ?? []);
        return;
      }
      const G = B.flat();
      let j = !1;
      if (s(() => {
        const q = e.state.doc;
        try {
          E(G);
        } catch (z) {
          e.state.doc !== q && console.error("[RichTextEditor] Markdown sections mounted with an error:", z);
        } finally {
          j = A(q, G);
        }
      }), !j) for (const q of B) D(q);
    },
    O = {
      cancel() {
        g = !0, v?.(), v = null;
      },
      flushRemaining() {
        if (f || g) return;
        const H = [];
        for (; h < u.length;) H.push(M(u[h])), h++;
        L(H), b();
      },
      get isComplete() {
        return f;
      }
    };
  if (D(M(u[h])), h++, h >= u.length) return b(), O;
  const F = () => {
    if (v = null, g || f) return;
    const H = a(),
      B = [];
    do B.push(M(u[h])), h++; while (h < u.length && a() - H < r);
    if (L(B), h >= u.length) {
      b();
      return;
    }
    v = o(F);
  };
  return v = o(F), O;
}
function U5v(e, t, n, i = {}) {
  const r = i.sliceBudgetMs ?? cHt.sliceBudgetMs,
    s = i.runGuarded ?? (w => w()),
    o = i.schedule ?? nRu,
    a = i.now ?? iRu;
  let c = !1,
    l = !1,
    u = null,
    h = !1,
    p = "",
    g = [],
    f = 0;
  const v = [],
    b = () => {
      l = !0, u?.(), u = null;
      const w = v.flat();
      s(() => {
        w.length > 0 ? (e.commands.setContent({
          type: "doc",
          content: w
        }, {
          emitUpdate: !1
        }), e.commands.setTextSelection(0)) : e.commands.clearContent();
      }), n();
    },
    y = () => {
      if (u = null, c || l) return;
      const w = a();
      if (!h) {
        h = !0;
        const E = t.replace(/\r\n?/g, `
`);
        p = rRu(E), g = sRu(E, i);
      }
      for (; f < g.length && (v.push(aRu(e, g[f], p)), f++, !(a() - w >= r)););
      if (f >= g.length) {
        b();
        return;
      }
      u = o(y);
    };
  return u = o(y), {
    cancel() {
      c = !0, u?.(), u = null;
    },
    get isDone() {
      return l;
    }
  };
}
var cHt,
  cRu,
  L$s,
  lRu,
  uRu,
  dRu,
  hRu,
  pRu,
  $5v = W({
    "markdownChunkedRender.js"() {
      "use strict";

      I(), KCn(), Kve(), cHt = {
        sliceBudgetMs: 12,
        minSegmentChars: 0,
        maxSegmentChars: 8e3,
        firstSegmentChars: 600
      }, cRu = /^#{1,6}(?:\s|$)/, L$s = /^ {0,3}(?:```|~~~)/, lRu = [{
        opener: "$$",
        closer: "$$",
        endsAtBlankLine: !1
      }, {
        opener: "\\[",
        closer: "\\]",
        endsAtBlankLine: !0
      }], uRu = /^ {0,3}\[(?!\^)[^\]\n]+\]:[ \t]*(?:<[^>\n]*>|\S+)(?:[ \t]+(?:"[^"\n]*"|'[^'\n]*'|\([^)\n]*\)))?[ \t]*$/, dRu = /^ {0,3}(?:[-*+]|\d{1,9}[.)])(?:[ \t]|$)/, hRu = /^ {0,3}>/, pRu = /^(?: {4}|\t)/;
    }
  });
function H5v(e) {
  const t = "detail" in e ? e.detail : void 0;
  if (typeof t != "object" || t === null || !("command" in t)) return;
  const {
    command: n
  } = t;
  return n === "undo" || n === "redo" ? n : void 0;
}
var mRu,
  N$s,
  gRu,
  fRu,
  vRu,
  W5v = W({
    "EditorHistoryOwnerExtension.js"() {
      "use strict";

      I(), D_(), HJe(), v1(), C$t(), fk(), mRu = "data-editor-owns-history", N$s = "cursor-editor-history-command", gRu = {
        undo: A6i,
        redo: R6i
      }, fRu = new Xy("editorHistoryOwner"), vRu = SS.create({
        name: "editorHistoryOwner",
        addProseMirrorPlugins() {
          const {
            editor: e
          } = this;
          return [new Db({
            key: fRu,
            props: {
              attributes: () => e.isEditable ? {
                [mRu]: "true"
              } : {}
            },
            view(t) {
              const n = i => {
                const r = H5v(i);
                r === void 0 || !e.isEditable || (i.preventDefault(), gRu[r](t.state, t.dispatch));
              };
              return t.dom.addEventListener(N$s, n), {
                destroy() {
                  t.dom.removeEventListener(N$s, n);
                }
              };
            }
          })];
        }
      });
    }
  });
function G5v(e, t) {
  const {
    node: n
  } = e.domAtPos(t);
  (n.nodeType === Node.ELEMENT_NODE ? n : n.parentElement)?.getBoundingClientRect();
}
function j5v(e, t) {
  const {
      from: n,
      to: i
    } = e.state.selection,
    r = Math.min(n, i),
    s = Math.max(n, i);
  G5v(e, r);
  const o = e.coordsAtPos(r),
    a = e.coordsAtPos(s),
    c = Math.min(o.top, a.top),
    l = Math.max(o.bottom, a.bottom),
    u = t.getBoundingClientRect(),
    h = (c + l) / 2,
    p = (u.top + u.bottom) / 2,
    g = t.scrollTop + h - p;
  return t.scrollTo({
    top: g,
    behavior: "auto"
  }), !0;
}
function V5v(e) {
  return new Db({
    view() {
      return {
        update(t, n) {
          const i = e.current,
            r = nhe.getState(n),
            s = nhe.getState(t.state);
          if (!i || !s || !s.query || s.currentIndex < 0 || !(r?.query !== s.query || r?.currentIndex !== s.currentIndex || r?.matches.length !== s.matches.length)) return;
          const a = s.matches[s.currentIndex];
          !a || t.state.selection.from !== a.from || t.state.selection.to !== a.to || j5v(t, i);
        }
      };
    }
  });
}