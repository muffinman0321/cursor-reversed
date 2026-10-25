function Vzp(t) {
  const e = [];
  t.forEach((i, r) => {
    e.push({
      node: i,
      offset: r
    });
  });
  const n = [];
  return t.descendants((i, r) => {
    const s = i.attrs.start;
    i.type.name === "orderedList" && typeof s == "number" && s !== 1 && n.push(kA.node(r, r + i.nodeSize, {
      style: `--rte-list-counter-start: ${s - 1}`
    }));
  }), e.forEach(({
    node: i,
    offset: r
  }, s) => {
    if (i.type.name === "blockquote") {
      const c = Hdk(i, r);
      c !== null && n.push(c);
      return;
    }
    if (i.type.name !== "paragraph") return;
    const o = e[s - 1]?.node,
      a = e[s + 1]?.node,
      l = {};
    zzp(i) ? l["data-rte-figure"] = "" : o !== void 0 && o.type.name === "heading" && typeof o.attrs.level == "number" && o.attrs.level >= 2 && jdk(i) && (l["data-rte-caption"] = ""), a !== void 0 && $dk(a) && l["data-rte-caption"] === void 0 && (l["data-rte-before-block"] = ""), Object.keys(l).length > 0 && n.push(kA.node(r, r + i.nodeSize, l));
  }), mM.create(t, n);
}
var DBa,
  Kzp,
  Wdk = L({
    "DocumentRhythmExtension.js"() {
      "use strict";

      E(), Dy(), wE(), She(), R0(), pne(), DBa = new lk("documentRhythm"), Kzp = P0.create({
        name: "documentRhythm",
        addProseMirrorPlugins() {
          return [new J1({
            key: DBa,
            state: {
              init: (t, e) => Vzp(e.doc),
              apply: (t, e) => t.docChanged ? Vzp(t.doc) : e
            },
            props: {
              decorations: t => DBa.getState(t) ?? null
            }
          })];
        }
      });
    }
  });
import { jsx as NBa, jsxs as Gdk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qdk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as zdk, useRef as Yzp } from "./react-runtime/react/esm-index-production.js";
function Vdk(t) {
  t.preventDefault();
}
function Kdk(t) {
  const e = qdk(22),
    {
      initialHref: n,
      onSubmit: i,
      onCancel: r
    } = t,
    [s, o] = zdk(n),
    a = Yzp(null),
    l = Yzp(!1);
  let c;
  e[0] !== i || e[1] !== s ? (c = () => {
    l.current || (l.current = !0, i(s));
  }, e[0] = i, e[1] = s, e[2] = c) : c = e[2];
  const u = c;
  let d;
  e[3] !== r ? (d = T => {
    l.current || (l.current = !0, r({
      refocusEditor: T
    }));
  }, e[3] = r, e[4] = d) : d = e[4];
  const h = d;
  let p;
  e[5] !== h || e[6] !== u ? (p = T => {
    T.key === "Enter" ? (T.preventDefault(), u()) : T.key === "Escape" && (T.preventDefault(), T.stopPropagation(), h(!0));
  }, e[5] = h, e[6] = u, e[7] = p) : p = e[7];
  const f = p;
  let g;
  e[8] !== h ? (g = T => {
    T.relatedTarget instanceof Node && a.current?.contains(T.relatedTarget) || h(!1);
  }, e[8] = h, e[9] = g) : g = e[9];
  const _ = g;
  let b;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (b = NBa($t, {
    name: "link",
    size: "sm",
    className: "ui-2lah0s ui-1mh7f6w",
    "aria-hidden": !0
  }), e[10] = b) : b = e[10];
  let y;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (y = T => o(T.currentTarget.value), e[11] = y) : y = e[11];
  let S;
  e[12] !== _ || e[13] !== f || e[14] !== s ? (S = NBa("input", {
    className: "ui-jyslct ui-c342km ui-ng3xce ui-jbqb8w ui-1a2a7pz ui-1oysuqx ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-jb2p0i ui-ltfok3",
    type: "text",
    value: s,
    placeholder: "Paste or type a link\u2026",
    "aria-label": "Link URL",
    autoFocus: !0,
    onFocus: Ydk,
    onChange: y,
    onKeyDown: f,
    onBlur: _
  }), e[12] = _, e[13] = f, e[14] = s, e[15] = S) : S = e[15];
  let k;
  e[16] !== _ || e[17] !== u ? (k = NBa(co, {
    icon: "check",
    size: "md",
    iconSize: "base",
    "aria-label": "Apply link",
    onPointerDown: Vdk,
    onClick: u,
    onBlur: _
  }), e[16] = _, e[17] = u, e[18] = k) : k = e[18];
  let w;
  return e[19] !== S || e[20] !== k ? (w = Gdk("div", {
    ref: a,
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-mpze1h ui-xk0z11",
    children: [b, S, k]
  }), e[19] = S, e[20] = k, e[21] = w) : w = e[21], w;
}
function Ydk(t) {
  return t.currentTarget.select();
}
var Xdk = L({
  "FormattingLinkEditor.js"() {
    "use strict";

    E(), nL(), xd();
  }
});
function Xzp(t) {
  return t instanceof r_ && !t.empty;
}
function LBa(t, e) {
  let n = 1,
    i = 1;
  for (let r = 0; r < t && r < e.length; r++) e[r] === `
` ? (n++, i = 1) : i++;
  return {
    line: n,
    column: i
  };
}
function hki(t, e, n, i = "markdown") {
  const r = t.state.doc.textBetween(0, t.state.doc.content.size, `
`),
    s = t.state.doc.textBetween(e, n, " "),
    o = LBa(e, r),
    a = LBa(n, r);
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
var Qzp = L({
  "selection-utils.js"() {
    "use strict";

    E(), wE(), R0();
  }
});
import { jsx as Y_e, jsxs as OBa, Fragment as Qdk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gYr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as Zdk, useRef as Jdk, useState as ehk, useLayoutEffect as thk } from "./react-runtime/react/esm-index-production.js";
function nhk(t) {
  const e = t.split(/-(?!$)/);
  let n = e[e.length - 1];
  n === "Space" && (n = " ");
  let i = !1,
    r = !1,
    s = !1,
    o = !1;
  for (const a of e.slice(0, -1)) if (/^(cmd|meta|m)$/i.test(a)) s = !0;else if (/^a(lt)?$/i.test(a)) i = !0;else if (/^(c|ctrl|control)$/i.test(a)) r = !0;else if (/^s(hift)?$/i.test(a)) o = !0;else if (/^mod$/i.test(a)) sVp ? s = !0 : r = !0;else throw new Error(`Unrecognized modifier name: ${a}`);
  return i && (n = `Alt-${n}`), r && (n = `Ctrl-${n}`), s && (n = `Meta-${n}`), o && (n = `Shift-${n}`), n;
}
function ihk(t) {
  const {
    selection: e
  } = t.state;
  if (!(e instanceof r_)) return null;
  const {
      from: n,
      to: i
    } = e,
    {
      selectedText: r
    } = hki(t, n, i);
  return {
    selectedText: r,
    from: n,
    to: i,
    editor: t
  };
}
function Zzp(t) {
  const e = {
    key: t.key,
    label: t.label,
    shortcut: t.shortcut,
    execute: t.execute,
    group: t.group,
    isActive: t.isActive,
    disabled: t.disabled === !0,
    hidden: t.hidden === !0,
    keybinding: t.keybinding && !t.disabled ? {
      input: t.keybinding,
      canonical: nhk(t.keybinding)
    } : null,
    selectionBehavior: t.selectionBehavior
  };
  return t.presentation === "icon-only" ? {
    ...e,
    presentation: "icon-only",
    icon: t.icon
  } : {
    ...e,
    presentation: "default",
    icon: t.icon
  };
}
function FBa(t) {
  return t.map(({
    onAction: e,
    ...n
  }) => Zzp({
    ...n,
    execute: i => {
      const r = ihk(i);
      return r ? (e(r), !0) : !1;
    },
    selectionBehavior: "collapse"
  }));
}
function BBa(t, e, n) {
  if (t.disabled) return !1;
  const {
    to: i
  } = e.state.selection;
  let {
    anchor: r,
    head: s
  } = e.state.selection;
  const o = ({
      transaction: c
    }) => {
      r = c.mapping.map(r), s = c.mapping.map(s);
    },
    a = t.selectionBehavior === "preserve";
  a && e.on("transaction", o);
  let l;
  try {
    l = t.execute(e);
  } finally {
    a && e.off("transaction", o);
  }
  if (!l) return !1;
  if (a) {
    const {
      doc: c
    } = e.state;
    e.view.dispatch(e.state.tr.setSelection(r_.between(c.resolve(r), c.resolve(s))));
  } else n === "button" && e.commands.setTextSelection(i);
  return !0;
}
function Jzp(t) {
  const {
    anchor: e,
    head: n
  } = t.state.selection;
  if (e === n) return !1;
  const i = xUt(t.view, e, e);
  return xUt(t.view, n, n).top > i.top;
}
function UBa(t) {
  const e = new Map();
  for (const n of t) {
    if (!n.keybinding) continue;
    const i = e.get(n.keybinding.canonical);
    if (i !== void 0) throw new Error(`Selection tooltip actions "${i}" and "${n.key}" use duplicate keybinding "${n.keybinding.input}"`);
    e.set(n.keybinding.canonical, n.key);
  }
}
function eVp(t) {
  return P0.create({
    name: "selectionTooltipKeybindings",
    addProseMirrorPlugins() {
      const e = this.editor;
      let n = null,
        i = null;
      return [new J1({
        props: {
          handleKeyDown(r, s) {
            const o = t();
            if (n !== o) {
              const a = {};
              for (const l of o) l.keybinding && (a[l.keybinding.input] = () => {
                const {
                  selection: c
                } = e.state;
                return !(c instanceof r_) || c.empty ? !1 : BBa(l, e, "keyboard");
              });
              n = o, i = v3r(a);
            }
            return i?.(r, s) ?? !1;
          }
        }
      })];
    }
  });
}
function rhk(t) {
  return eVp(t);
}
function shk(t) {
  const e = FBa(t);
  return UBa(e), eVp(() => e);
}
function tVp(t) {
  t.preventDefault();
}
function ohk(t) {
  const e = gYr(42),
    {
      action: n,
      editor: i
    } = t;
  let r;
  e[0] !== n ? (r = T => {
    const {
      editor: I
    } = T;
    return n.isActive?.(I) ?? !1;
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i || e[3] !== r ? (s = {
    editor: i,
    selector: r
  }, e[2] = i, e[3] = r, e[4] = s) : s = e[4];
  const o = j3r(s),
    a = n.disabled === !0;
  if (n.presentation === "icon-only") {
    let T;
    e[5] !== n.label || e[6] !== n.shortcut ? (T = Y_e(to, {
      title: n.label,
      shortcut: n.shortcut
    }), e[5] = n.label, e[6] = n.shortcut, e[7] = T) : T = e[7];
    let I;
    e[8] !== n || e[9] !== i ? (I = () => BBa(n, i, "button"), e[8] = n, e[9] = i, e[10] = I) : I = e[10];
    let A;
    e[11] !== n.icon || e[12] !== n.label || e[13] !== o || e[14] !== a || e[15] !== I ? (A = Y_e(D_e, {
      "aria-label": n.label,
      disabled: a,
      icon: n.icon,
      onPointerDown: tVp,
      onPressedChange: I,
      pressed: o,
      size: "md",
      iconSize: "base"
    }), e[11] = n.icon, e[12] = n.label, e[13] = o, e[14] = a, e[15] = I, e[16] = A) : A = e[16];
    let P;
    return e[17] !== T || e[18] !== A ? (P = Y_e(Cs, {
      content: T,
      children: A
    }), e[17] = T, e[18] = A, e[19] = P) : P = e[19], P;
  }
  let l;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-2lah0s ui-1mh7f6w"
    },
    1: {
      className: "ui-2lah0s ui-1nqczng"
    }
  }, e[20] = l) : l = e[20];
  const c = l[!!o << 0];
  let u;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-11wthnw ui-20ajya ui-1wd3ewq"
  }, e[21] = u) : u = e[21];
  const d = u;
  let h;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "ui-hayvgc ui-1wm8ruf ui-ss6m8b ui-4b2ntj ui-2lah0s"
  }, e[22] = h) : h = e[22];
  const p = h;
  let f;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (f = {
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
  }, e[23] = f) : f = e[23];
  const g = f[!!o << 1 | !!a << 0],
    _ = n.isActive ? o : void 0;
  let b;
  e[24] !== n || e[25] !== i ? (b = () => BBa(n, i, "button"), e[24] = n, e[25] = i, e[26] = b) : b = e[26];
  let y;
  e[27] !== n.icon || e[28] !== c ? (y = n.icon && Y_e(Ane, {
    name: n.icon,
    size: "xs",
    ...c,
    "aria-hidden": !0
  }), e[27] = n.icon, e[28] = c, e[29] = y) : y = e[29];
  let S;
  e[30] !== n.label ? (S = Y_e("span", {
    ...d,
    children: n.label
  }), e[30] = n.label, e[31] = S) : S = e[31];
  let k;
  e[32] !== n.shortcut ? (k = n.shortcut ? Y_e("span", {
    ...p,
    children: n.shortcut
  }) : null, e[32] = n.shortcut, e[33] = k) : k = e[33];
  let w;
  return e[34] !== a || e[35] !== y || e[36] !== S || e[37] !== k || e[38] !== g || e[39] !== _ || e[40] !== b ? (w = OBa("button", {
    type: "button",
    ...g,
    disabled: a,
    "aria-pressed": _,
    onPointerDown: tVp,
    onClick: b,
    children: [y, S, k]
  }), e[34] = a, e[35] = y, e[36] = S, e[37] = k, e[38] = g, e[39] = _, e[40] = b, e[41] = w) : w = e[41], w;
}
function nVp(t) {
  const e = gYr(9),
    {
      visibleActions: n,
      ariaLabel: i,
      editor: r,
      direction: s,
      contentOverride: o
    } = t;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-137clkk ui-euugli ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1gyaoyw ui-178xt8z ui-13fuv20 ui-1ys8oop ui-s1s249 ui-32b0ac ui-1h48siu ui-so031l ui-1q0q8m5 ui-oll2yv ui-e0pwq ui-19ypqd9 ui-1jbi0el ui-1m7fhj7 ui-14cu5b6 ui-493x5y ui-14ndyrl ui-b6dno7 ui-1e7ydrk ui-87ps6o ui-979qle ui-11wthnw ui-1ja60sm ui-kebrot ui-1aquc0h ui-ykr0s4 ui-lzhlbq ui-1u6ievf"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-137clkk ui-euugli ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1gyaoyw ui-178xt8z ui-13fuv20 ui-1ys8oop ui-s1s249 ui-32b0ac ui-1h48siu ui-so031l ui-1q0q8m5 ui-oll2yv ui-e0pwq ui-19ypqd9 ui-1jbi0el ui-1m7fhj7 ui-14cu5b6 ui-493x5y ui-14ndyrl ui-b6dno7 ui-1e7ydrk ui-87ps6o ui-979qle ui-11wthnw ui-1ja60sm ui-hqbpk2 ui-1aquc0h ui-ykr0s4 ui-lzhlbq ui-1u6ievf"
    }
  }, e[0] = a) : a = e[0];
  const l = a[(s === "above") << 0];
  let c;
  e[1] !== o || e[2] !== r || e[3] !== n ? (c = o ?? n.map((d, h) => {
    const p = n[h - 1]?.group,
      f = h > 0 && d.group !== void 0 && p !== void 0 && d.group !== p;
    return OBa(Zdk, {
      children: [f && Y_e("span", {
        className: "ui-kh2ocl ui-1i1rx1s ui-2lah0s ui-dpki88 ui-70c5fe ui-gefcol",
        "aria-hidden": !0
      }), Y_e(ohk, {
        action: d,
        editor: r
      })]
    }, d.key);
  }), e[1] = o, e[2] = r, e[3] = n, e[4] = c) : c = e[4];
  let u;
  return e[5] !== i || e[6] !== l || e[7] !== c ? (u = Y_e("fieldset", {
    ...l,
    "aria-label": i,
    children: c
  }), e[5] = i, e[6] = l, e[7] = c, e[8] = u) : u = e[8], u;
}
function iVp(t) {
  const e = gYr(47),
    {
      options: n,
      contentOverride: i
    } = t,
    {
      editor: r
    } = Uzp("SelectionTooltip"),
    {
      actions: s,
      ariaLabel: o,
      shouldShow: a,
      offset: l
    } = n,
    c = o === void 0 ? "Text actions" : o,
    u = l === void 0 ? 8 : l;
  let d;
  e[0] !== s ? (d = s.filter(lhk), e[0] = s, e[1] = d) : d = e[1];
  const h = d,
    p = h.length > 0,
    f = jo(a),
    g = Jdk(a),
    [_, b] = ehk(0);
  let y, S;
  e[2] !== a || e[3] !== r || e[4] !== p ? (y = () => {
    const Q = g.current;
    if (g.current = a, Q === a || !r || !p) return;
    const {
      selection: X
    } = r.state;
    if (!(X instanceof r_) || X.empty) return;
    const ee = {
        editor: r,
        from: X.from,
        to: X.to
      },
      te = Q?.(ee) ?? !0,
      ie = a?.(ee) ?? !0;
    te !== ie && b(ahk);
  }, S = [a, r, p], e[2] = a, e[3] = r, e[4] = p, e[5] = y, e[6] = S) : (y = e[5], S = e[6]), thk(y, S);
  let k;
  e[7] !== f || e[8] !== p ? (k = Q => {
    const {
      editor: X,
      from: ee,
      to: te
    } = Q;
    return !(X.state.selection instanceof r_) || ee === te || !p ? !1 : f.current ? f.current({
      editor: X,
      from: ee,
      to: te
    }) : !0;
  }, e[7] = f, e[8] = p, e[9] = k) : k = e[9];
  const w = k;
  let T;
  e[10] !== w ? (T = Q => w(Q) ? !Jzp(Q.editor) : !1, e[10] = w, e[11] = T) : T = e[11];
  const I = T;
  let A;
  e[12] !== w ? (A = Q => w(Q) ? Jzp(Q.editor) : !1, e[12] = w, e[13] = A) : A = e[13];
  const P = A;
  let M;
  e[14] !== r ? (M = () => {
    if (!r) return null;
    const {
        head: Q
      } = r.state.selection,
      X = xUt(r.view, Q, Q);
    return {
      getBoundingClientRect: () => X,
      getClientRects: () => [X]
    };
  }, e[14] = r, e[15] = M) : M = e[15];
  const N = M;
  if (!r) return null;
  const O = `${p}-${u}-${_}`,
    U = `selectionTooltipAbove-${O}`;
  let j;
  e[16] !== u ? (j = {
    placement: "top",
    offset: u
  }, e[16] = u, e[17] = j) : j = e[17];
  let $;
  e[18] !== c || e[19] !== i || e[20] !== r || e[21] !== h ? ($ = Y_e(nVp, {
    visibleActions: h,
    ariaLabel: c,
    editor: r,
    direction: "above",
    contentOverride: i
  }), e[18] = c, e[19] = i, e[20] = r, e[21] = h, e[22] = $) : $ = e[22];
  let H;
  e[23] !== r || e[24] !== N || e[25] !== I || e[26] !== U || e[27] !== j || e[28] !== $ ? (H = Y_e(D1i, {
    pluginKey: "selectionTooltipAbove",
    editor: r,
    updateDelay: jBa,
    shouldShow: I,
    getReferencedVirtualElement: N,
    options: j,
    children: $
  }, U), e[23] = r, e[24] = N, e[25] = I, e[26] = U, e[27] = j, e[28] = $, e[29] = H) : H = e[29];
  const W = `selectionTooltipBelow-${O}`;
  let z;
  e[30] !== u ? (z = {
    placement: "bottom",
    offset: u
  }, e[30] = u, e[31] = z) : z = e[31];
  let K;
  e[32] !== c || e[33] !== i || e[34] !== r || e[35] !== h ? (K = Y_e(nVp, {
    visibleActions: h,
    ariaLabel: c,
    editor: r,
    direction: "below",
    contentOverride: i
  }), e[32] = c, e[33] = i, e[34] = r, e[35] = h, e[36] = K) : K = e[36];
  let G;
  e[37] !== r || e[38] !== N || e[39] !== P || e[40] !== W || e[41] !== z || e[42] !== K ? (G = Y_e(D1i, {
    pluginKey: "selectionTooltipBelow",
    editor: r,
    updateDelay: jBa,
    shouldShow: P,
    getReferencedVirtualElement: N,
    options: z,
    children: K
  }, W), e[37] = r, e[38] = N, e[39] = P, e[40] = W, e[41] = z, e[42] = K, e[43] = G) : G = e[43];
  let Y;
  return e[44] !== H || e[45] !== G ? (Y = OBa(Qdk, {
    children: [H, G]
  }), e[44] = H, e[45] = G, e[46] = Y) : Y = e[46], Y;
}
function ahk(t) {
  return t + 1;
}
function lhk(t) {
  return !t.hidden;
}
function rVp(t) {
  const e = gYr(5),
    {
      options: n
    } = t;
  let i;
  e[0] !== n.actions ? (i = FBa(n.actions), UBa(i), e[0] = n.actions, e[1] = i) : i = e[1];
  const r = i;
  let s;
  return e[2] !== r || e[3] !== n ? (s = Y_e(iVp, {
    options: {
      ...n,
      actions: r
    }
  }), e[2] = r, e[3] = n, e[4] = s) : s = e[4], s;
}
var jBa,
  sVp,
  $Ba = L({
    "SelectionTooltip.js"() {
      "use strict";

      E(), Dy(), T1h(), wE(), U0e(), FOp(), Goe(), L$t(), uki(), Qzp(), R0(), _3r(), tL(), Njr(), jBa = 100, sVp = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), rVp.createKeybindingsExtension = shk;
    }
  });
import { jsx as chk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function HBa(t) {
  const e = t.schema.marks.link;
  if (!e) return null;
  const {
    selection: n
  } = t.state;
  if (!(n instanceof r_)) return null;
  let i = null;
  return t.state.doc.nodesBetween(n.from, n.to, (r, s) => {
    if (i !== null) return !1;
    const o = r.marks.find(c => c.type === e);
    if (!o) return !0;
    const a = Mdi(t.state.doc.resolve(s), e),
      l = o.attrs.href;
    return i = {
      from: a?.from ?? s,
      to: a?.to ?? s + r.nodeSize,
      href: typeof l == "string" ? l : ""
    }, !1;
  }), i;
}
function oVp(t, e, n) {
  const i = () => {
    e?.();
  };
  t.on("beforeTransaction", i);
  try {
    return n();
  } finally {
    t.off("beforeTransaction", i);
  }
}
function uhk(t, e, n) {
  return e.isEditable ? oVp(e, n, () => t(e)) : !1;
}
function dhk({
  actions: t,
  onUserFormattingAction: e,
  openLinkEditor: n
}) {
  const i = t ?? WBa.map(r => r.mark);
  return WBa.filter(r => i.includes(r.mark) && (r.mark !== "link" || n !== null)).map(r => {
    const s = r.toggle;
    return Zzp({
      key: `format-${r.mark}`,
      label: r.label,
      icon: r.icon,
      shortcut: r.shortcut,
      keybinding: r.keybinding,
      group: r.group,
      presentation: "icon-only",
      isActive: r.isActive ?? (o => o.isActive(r.mark)),
      execute: o => s ? uhk(s, o, e) : o.isEditable && (n?.(o) ?? !1),
      selectionBehavior: "preserve"
    });
  });
}
var wFe,
  XTn,
  WBa,
  hhk = L({
    "formattingToolbarActions.js"() {
      "use strict";

      E(), Dy(), wE(), Gjp(), $Ba(), R0(), wFe = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform) ? "\u2318" : "Ctrl+", XTn = wFe === "\u2318", WBa = [{
        mark: "bold",
        group: "text",
        label: "Bold",
        icon: "text-b",
        shortcut: `${wFe}B`,
        keybinding: "Mod-b",
        toggle: t => t.chain().toggleBold().run()
      }, {
        mark: "italic",
        group: "text",
        label: "Italic",
        icon: "text-italic",
        shortcut: `${wFe}I`,
        keybinding: "Mod-i",
        toggle: t => t.chain().toggleItalic().run()
      }, {
        mark: "underline",
        group: "text",
        label: "Underline",
        icon: chk(Wjp, {}),
        shortcut: `${wFe}U`,
        keybinding: "Mod-u",
        toggle: t => t.chain().toggleUnderline().run()
      }, {
        mark: "strike",
        group: "text",
        label: "Strikethrough",
        icon: "text-strikethrough",
        shortcut: XTn ? "\u21E7\u2318X" : `${wFe}Shift+X`,
        keybinding: "Mod-Shift-x",
        toggle: t => t.chain().toggleStrike().run()
      }, {
        mark: "link",
        group: "insert",
        label: "Link",
        icon: "link",
        isActive: t => HBa(t) !== null
      }, {
        mark: "orderedList",
        group: "insert",
        label: "Ordered list",
        icon: "list-ordered",
        shortcut: XTn ? "\u21E7\u23187" : `${wFe}Shift+7`,
        toggle: t => t.chain().toggleOrderedList().run()
      }, {
        mark: "bulletList",
        group: "insert",
        label: "Bullet list",
        icon: "list-bullets",
        shortcut: XTn ? "\u21E7\u23188" : `${wFe}Shift+8`,
        toggle: t => t.chain().toggleBulletList().run()
      }, {
        mark: "blockquote",
        group: "block",
        label: "Blockquote",
        icon: "quote",
        shortcut: XTn ? "\u21E7\u2318B" : `${wFe}Shift+B`,
        toggle: t => t.chain().toggleBlockquote().run()
      }, {
        mark: "code",
        group: "block",
        label: "Inline code",
        icon: "text-c",
        shortcut: `${wFe}E`,
        toggle: t => t.chain().toggleCode().run()
      }, {
        mark: "codeBlock",
        group: "block",
        label: "Code block",
        icon: "code",
        shortcut: XTn ? "\u2325\u2318C" : `${wFe}Alt+C`,
        toggle: t => t.chain().toggleCodeBlock().run()
      }];
    }
  });
function aVp(t) {
  return encodeURI(t.trim().toLowerCase().replace(/\s+/g, "-").replace(/[\][!/'"#$%&()*+,.:;<=>?@\\^{|}~`\u3002\uFF0C\u3001\uFF1B\uFF1A\uFF1F\uFF01\u2026\u2014·\u02C9¨\u2018\u2019\u201C\u201D\u3005\uFF5E\u2016\u2236\uFF02\uFF07\uFF40\uFF5C\u3003\u3014\u3015\u3008\u3009\u300A\u300B\u300C\u300D\u300E\u300F\uFF0E\u3016\u3017\u3010\u3011\uFF08\uFF09\uFF3B\uFF3D\uFF5B\uFF5D]/g, "").replace(/^-+/, "").replace(/-+$/, ""));
}
function lVp(t) {
  try {
    return decodeURIComponent(t);
  } catch {
    return t;
  }
}
function phk(t, e) {
  const n = lVp(e),
    i = new Map();
  let r = null;
  return t.descendants((s, o) => {
    if (r !== null) return !1;
    if (s.type.name !== "heading") return !0;
    let a = aVp(s.textContent);
    const l = i.get(a);
    return l !== void 0 ? (i.set(a, l + 1), a = aVp(`${a}-${l + 1}`)) : i.set(a, 0), lVp(a) === n && (r = o), !0;
  }), r;
}
function mhk(t, e) {
  const n = e.target,
    i = n.closest("a[href]")?.getAttribute("href") ?? n.closest("[data-href]")?.getAttribute("data-href");
  if (!i?.startsWith("#")) return !1;
  const r = phk(t.state.doc, i.slice(1));
  if (r !== null) {
    const s = t.nodeDOM(r);
    s instanceof HTMLElement && s.scrollIntoView({
      block: "start",
      inline: "nearest"
    });
  }
  return e.preventDefault(), e.stopPropagation(), !0;
}
var fhk = L({
  "anchorLinks.js"() {
    "use strict";

    E();
  }
});
function cVp(t) {
  const e = new MessageChannel();
  return e.port1.onmessage = () => {
    e.port1.onmessage = null, t();
  }, e.port2.postMessage(0), () => {
    e.port1.onmessage = null;
  };
}
function uVp() {
  return typeof performance < "u" && performance.now ? performance.now() : Date.now();
}
function ghk(t) {
  return gVp.find(({
    opener: e,
    closer: n
  }) => t.startsWith(e) && !t.slice(e.length).includes(n));
}
function dVp(t) {
  const e = [],
    n = t.split(`
`);
  let i = !1;
  for (const r of n) {
    if (zBa.test(r)) {
      i = !i;
      continue;
    }
    !i && vVp.test(r) && e.push(r);
  }
  return e.join(`
`);
}
function hVp(t, e = {}) {
  const n = e.minSegmentChars ?? QTn.minSegmentChars,
    i = e.maxSegmentChars ?? QTn.maxSegmentChars,
    r = e.firstSegmentChars ?? QTn.firstSegmentChars,
    s = t.split(`
`),
    o = [];
  let a = [],
    l = 0,
    c = !1,
    u;
  const d = () => {
    a.length > 0 && (o.push(a.join(`
`)), a = [], l = 0);
  };
  for (let h = 0; h < s.length; h++) {
    const p = s[h];
    if (u !== void 0) {
      const y = p.includes(u.closer),
        S = u.endsAtBlankLine && p.trim() === "";
      (y || S) && (u = void 0);
    } else zBa.test(p) ? c = !c : c || (u = ghk(p));
    const f = c || u !== void 0,
      g = o.length === 0 ? r : n,
      _ = !f && fVp.test(p) && l >= g,
      b = !f && p.trim() === "" && l >= i && vhk(s, h + 1);
    (_ || b) && a.length > 0 && d(), a.push(p), l += p.length + 1;
  }
  return d(), o.length > 0 ? o : [t];
}
function vhk(t, e) {
  let n = e;
  for (; n < t.length && t[n].trim() === "";) n++;
  if (n >= t.length) return !1;
  const i = t[n];
  return !_Vp.test(i) && !bVp.test(i) && !yVp.test(i);
}
function pVp(t) {
  let e = 0;
  for (const n of t) {
    const i = n.marks;
    if (i && i.length > 1) {
      const r = i.some(o => o.type === "code") ? i.filter(o => o.type === "code") : i,
        s = r.filter((o, a) => r.findIndex(l => l.type === o.type) === a);
      s.length !== i.length && (n.marks = s, e++);
    }
    n.content && (e += pVp(n.content));
  }
  return e;
}
function GBa(t, e) {
  const n = e ? t.nodes[e] : void 0;
  return n ? n.isInline : !1;
}
function _hk(t, e) {
  const n = t.schema;
  let i = 0;
  const r = s => {
    if (!s.content) return;
    for (const c of s.content) r(c);
    if (!(s.type ? n.nodes[s.type] : void 0)?.inlineContent) return;
    let a = !1;
    const l = [];
    for (const c of s.content) if (GBa(n, c.type)) l.push(c);else {
      a = !0;
      for (const u of c.content ?? []) GBa(n, u.type) && l.push(u);
    }
    a && (s.content = l, i++);
  };
  for (const s of e) r(s);
  return i;
}
function qBa(t, e, n) {
  let i = e.contentMatch;
  for (const r of n) {
    const s = r.type ? t.nodes[r.type] : void 0,
      o = s ? i.matchType(s) : null;
    if (!o) return !1;
    i = o;
  }
  return i.validEnd;
}
function bhk(t, e) {
  const n = t.nodes.paragraph;
  if (!n) return [...e];
  const i = [];
  let r = [];
  const s = () => {
    r.length > 0 && (i.push({
      type: n.name,
      content: r
    }), r = []);
  };
  for (const o of e) GBa(t, o.type) ? r.push(o) : (s(), i.push(o));
  return s(), i;
}
function yhk(t, e) {
  const n = t.schema;
  let i = 0;
  const r = s => {
    if (!s.content) return;
    for (const l of s.content) r(l);
    const o = s.type ? n.nodes[s.type] : void 0;
    if (!o || o.inlineContent || qBa(n, o, s.content)) return;
    let a = bhk(n, s.content);
    if (!qBa(n, o, a)) {
      const l = o.contentMatch.defaultType?.createAndFill()?.toJSON();
      l && (a = [l, ...a]);
    }
    qBa(n, o, a) && (s.content = a, i++);
  };
  for (const s of e) r(s);
  return i;
}
function mVp(t, e, n) {
  const i = t.markdown,
    r = n ? `${n}

${e}` : e,
    o = i?.parse?.(r)?.content ?? [];
  return pVp(o), _hk(t, o), yhk(t, o), o;
}
function Shk(t, e, n, i = {}) {
  const r = i.sliceBudgetMs ?? QTn.sliceBudgetMs,
    s = i.runGuarded ?? (N => N()),
    o = i.schedule ?? cVp,
    a = i.now ?? uVp,
    l = e.replace(/\r\n?/g, `
`),
    c = dVp(l),
    u = hVp(l, i);
  let d = 0,
    h = !1,
    p = !1,
    f = !1,
    g = null;
  const _ = () => {
    f || (f = !0, g?.(), g = null, n());
  };
  let b = !1;
  const y = N => {
      const O = N.content.size,
        U = N.lastChild;
      return !b && U?.type.name === "paragraph" && U.childCount === 0 ? {
        from: O - U.nodeSize,
        to: O
      } : {
        from: O,
        to: O
      };
    },
    S = N => {
      h ? t.commands.insertContentAt(y(t.state.doc), N, {
        updateSelection: !1
      }) : (t.commands.setContent({
        type: "doc",
        content: N
      }, {
        emitUpdate: !1
      }), t.commands.setTextSelection(0));
    },
    k = N => {
      const O = xp.fromArray(N.map(j => t.schema.nodeFromJSON(j))),
        U = !h;
      t.commands.command(({
        tr: j
      }) => {
        if (U) j.replaceWith(0, j.doc.content.size, O).setMeta("preventUpdate", !0);else {
          const {
            from: $,
            to: H
          } = y(j.doc);
          j.replaceWith($, H, O);
        }
        return !0;
      }), U && t.commands.setTextSelection(0);
    },
    w = (N, O) => t.state.doc === N ? !1 : (h = !0, b = O[O.length - 1]?.type === "paragraph", !0),
    T = N => {
      try {
        return mVp(t, N, c);
      } catch (O) {
        return console.error("[RichTextEditor] Skipped a Markdown section that failed to parse:", O), [];
      }
    },
    I = N => {
      N.length !== 0 && s(() => {
        const O = t.state.doc;
        try {
          S(N);
        } catch (U) {
          if (t.state.doc !== O) {
            console.error("[RichTextEditor] A Markdown section mounted with an error:", U);
            return;
          }
          try {
            k(N), console.warn("[RichTextEditor] Mounted a Markdown section that fails the schema check:", U);
          } catch (j) {
            console.error("[RichTextEditor] Skipped a Markdown section that could not be inserted:", j);
          }
        } finally {
          w(O, N);
        }
      });
    },
    A = N => {
      const O = N.filter($ => $.length > 0);
      if (O.length <= 1) {
        I(O[0] ?? []);
        return;
      }
      const U = O.flat();
      let j = !1;
      if (s(() => {
        const $ = t.state.doc;
        try {
          S(U);
        } catch (H) {
          t.state.doc !== $ && console.error("[RichTextEditor] Markdown sections mounted with an error:", H);
        } finally {
          j = w($, U);
        }
      }), !j) for (const $ of O) I($);
    },
    P = {
      cancel() {
        p = !0, g?.(), g = null;
      },
      flushRemaining() {
        if (f || p) return;
        const N = [];
        for (; d < u.length;) N.push(T(u[d])), d++;
        A(N), _();
      },
      get isComplete() {
        return f;
      }
    };
  if (I(T(u[d])), d++, d >= u.length) return _(), P;
  const M = () => {
    if (g = null, p || f) return;
    const N = a(),
      O = [];
    do O.push(T(u[d])), d++; while (d < u.length && a() - N < r);
    if (A(O), d >= u.length) {
      _();
      return;
    }
    g = o(M);
  };
  return g = o(M), P;
}
function khk(t, e, n, i = {}) {
  const r = i.sliceBudgetMs ?? QTn.sliceBudgetMs,
    s = i.runGuarded ?? (y => y()),
    o = i.schedule ?? cVp,
    a = i.now ?? uVp;
  let l = !1,
    c = !1,
    u = null,
    d = !1,
    h = "",
    p = [],
    f = 0;
  const g = [],
    _ = () => {
      c = !0, u?.(), u = null;
      const y = g.flat();
      s(() => {
        y.length > 0 ? (t.commands.setContent({
          type: "doc",
          content: y
        }, {
          emitUpdate: !1
        }), t.commands.setTextSelection(0)) : t.commands.clearContent();
      }), n();
    },
    b = () => {
      if (u = null, l || c) return;
      const y = a();
      if (!d) {
        d = !0;
        const S = e.replace(/\r\n?/g, `
`);
        h = dVp(S), p = hVp(S, i);
      }
      for (; f < p.length && (g.push(mVp(t, p[f], h)), f++, !(a() - y >= r)););
      if (f >= p.length) {
        _();
        return;
      }
      u = o(b);
    };
  return u = o(b), {
    cancel() {
      l = !0, u?.(), u = null;
    },
    get isDone() {
      return c;
    }
  };
}
var QTn,
  fVp,
  zBa,
  gVp,
  vVp,
  _Vp,
  bVp,
  yVp,
  whk = L({
    "markdownChunkedRender.js"() {
      "use strict";

      E(), kdi(), ORe(), QTn = {
        sliceBudgetMs: 12,
        minSegmentChars: 0,
        maxSegmentChars: 8e3,
        firstSegmentChars: 600
      }, fVp = /^#{1,6}(?:\s|$)/, zBa = /^ {0,3}(?:```|~~~)/, gVp = [{
        opener: "$$",
        closer: "$$",
        endsAtBlankLine: !1
      }, {
        opener: "\\[",
        closer: "\\]",
        endsAtBlankLine: !0
      }], vVp = /^ {0,3}\[(?!\^)[^\]\n]+\]:[ \t]*(?:<[^>\n]*>|\S+)(?:[ \t]+(?:"[^"\n]*"|'[^'\n]*'|\([^)\n]*\)))?[ \t]*$/, _Vp = /^ {0,3}(?:[-*+]|\d{1,9}[.)])(?:[ \t]|$)/, bVp = /^ {0,3}>/, yVp = /^(?: {4}|\t)/;
    }
  });
function Chk(t) {
  const e = "detail" in t ? t.detail : void 0;
  if (typeof e != "object" || e === null || !("command" in e)) return;
  const {
    command: n
  } = e;
  return n === "undo" || n === "redo" ? n : void 0;
}
var SVp,
  VBa,
  kVp,
  wVp,
  CVp,
  Thk = L({
    "EditorHistoryOwnerExtension.js"() {
      "use strict";

      E(), Dy(), Twt(), wE(), Cwt(), R0(), SVp = "data-editor-owns-history", VBa = "cursor-editor-history-command", kVp = {
        undo: Aqr,
        redo: Rqr
      }, wVp = new lk("editorHistoryOwner"), CVp = P0.create({
        name: "editorHistoryOwner",
        addProseMirrorPlugins() {
          const {
            editor: t
          } = this;
          return [new J1({
            key: wVp,
            props: {
              attributes: () => t.isEditable ? {
                [SVp]: "true"
              } : {}
            },
            view(e) {
              const n = i => {
                const r = Chk(i);
                r === void 0 || !t.isEditable || (i.preventDefault(), kVp[r](e.state, e.dispatch));
              };
              return e.dom.addEventListener(VBa, n), {
                destroy() {
                  e.dom.removeEventListener(VBa, n);
                }
              };
            }
          })];
        }
      });
    }
  });
function Ehk(t, e) {
  const {
    node: n
  } = t.domAtPos(e);
  (n.nodeType === Node.ELEMENT_NODE ? n : n.parentElement)?.getBoundingClientRect();
}
function Ihk(t, e) {
  const {
      from: n,
      to: i
    } = t.state.selection,
    r = Math.min(n, i),
    s = Math.max(n, i);
  Ehk(t, r);
  const o = t.coordsAtPos(r),
    a = t.coordsAtPos(s),
    l = Math.min(o.top, a.top),
    c = Math.max(o.bottom, a.bottom),
    u = e.getBoundingClientRect(),
    d = (l + c) / 2,
    h = (u.top + u.bottom) / 2,
    p = e.scrollTop + d - h;
  return e.scrollTo({
    top: p,
    behavior: "auto"
  }), !0;
}
function xhk(t) {
  return new J1({
    view() {
      return {
        update(e, n) {
          const i = t.current,
            r = Ywe.getState(n),
            s = Ywe.getState(e.state);
          if (!i || !s || !s.query || s.currentIndex < 0 || !(r?.query !== s.query || r?.currentIndex !== s.currentIndex || r?.matches.length !== s.matches.length)) return;
          const a = s.matches[s.currentIndex];
          !a || e.state.selection.from !== a.from || e.state.selection.to !== a.to || Ihk(e, i);
        }
      };
    }
  });
}
function Ahk(t) {
  return P0.create({
    name: "richTextSearchSelectionScroll",
    addProseMirrorPlugins() {
      return [xhk(t)];
    }
  });
}