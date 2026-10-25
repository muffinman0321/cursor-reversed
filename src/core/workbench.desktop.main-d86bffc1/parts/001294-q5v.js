function q5v(e) {
  return SS.create({
    name: "richTextSearchSelectionScroll",
    addProseMirrorPlugins() {
      return [V5v(e)];
    }
  });
}
var z5v = W({
  "SearchSelectionScrollExtension.js"() {
    "use strict";

    I(), D_(), v1(), J7s(), fk();
  }
});
function K5v(e) {
  const t = e.attrs?.marker;
  return typeof t == "string" ? t : O$s;
}
function Y5v(e, t) {
  if (e.type !== "list_item") return [];
  const n = [];
  for (const r of e.tokens ?? []) r.type === "text" && r.tokens ? n.push({
    type: "paragraph",
    content: t.parseInline(r.tokens)
  }) : n.push(...t.parseChildren([r]));
  n[0]?.type !== "paragraph" && n.unshift({
    type: "paragraph",
    content: []
  });
  const i = bRu.exec(e.raw ?? "")?.[1];
  return i && i !== O$s ? {
    type: "listItem",
    attrs: {
      marker: i
    },
    content: n
  } : {
    type: "listItem",
    content: n
  };
}
function X5v(e) {
  return e.type === "paragraph" && (e.content?.length ?? 0) === 0;
}
function _Ru(e, t, n) {
  const i = e.content ?? [],
    [r, ...s] = i.length > 1 && X5v(i[0]) ? i.slice(1) : i;
  if (!r) return "";
  const o = " ".repeat(n.length),
    a = (u, h) => u.split(`
`).map((p, g) => g < h || !p ? p : `${o}${p}`).join(`
`),
    c = t.renderChildren([r]),
    l = [c === "" ? n.trimEnd() : `${n}${r.type === "paragraph" ? c : a(c, 1)}`];
  for (const u of s) {
    const h = t.renderChildren([u]);
    h && (u.type === "paragraph" && l.push(""), l.push(a(h, 0)));
  }
  return l.join(`
`);
}
var bRu,
  O$s,
  yRu,
  SRu = W({
    "RichTextEditorListItem.js"() {
      "use strict";

      I(), F$t(), bRu = /^\s*([*+-])(?=\s|$)/, O$s = "-", yRu = fMn.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            marker: {
              default: null,
              parseHTML: () => null,
              renderHTML: () => ({})
            }
          };
        },
        parseMarkdown: Y5v,
        renderMarkdown: (e, t, n) => _Ru(e, t, n.parentType === "orderedList" ? `${n.index + 1}. ` : `${K5v(e)} `)
      });
    }
  });
function Z5v(e, t) {
  return {
    ...e,
    content: e.content?.map(n => n.type === "orderedList" && n.attrs?.delimiter == null ? {
      ...n,
      attrs: {
        ...n.attrs,
        delimiter: t
      }
    } : n)
  };
}
function Q5v(e, t) {
  const n = e.attrs?.start,
    i = typeof n == "number" ? n : 1,
    r = e.attrs?.delimiter === ")" ? ")" : ".";
  return (e.content ?? []).map((s, o) => _Ru(Z5v(s, r), t, `${i + o}${r} `)).join(`
`);
}
function J5v(e, t) {
  const n = O$t.config.parseMarkdown?.(e, t) ?? [],
    i = kRu.exec(e.raw ?? "")?.[1];
  return Array.isArray(n) || i === void 0 ? n : {
    ...n,
    attrs: {
      ...n.attrs,
      delimiter: i
    }
  };
}
var kRu,
  wRu,
  e9v = W({
    "RichTextEditorOrderedList.js"() {
      "use strict";

      I(), F$t(), SRu(), kRu = /^ {0,3}\d{1,9}([.)])/, wRu = O$t.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            delimiter: {
              default: null,
              parseHTML: () => null,
              renderHTML: () => ({})
            }
          };
        },
        parseMarkdown: J5v,
        renderMarkdown: Q5v
      });
    }
  });
function CRu([e, t], n) {
  return i => i.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        delimiter: F$s
      };
    },
    parseMarkdown: (r, s) => s.applyMark(e, s.parseInline(r.tokens ?? []), r.raw?.startsWith(t) ? {
      delimiter: t
    } : void 0),
    renderMarkdown: (r, s) => {
      const o = r.attrs?.delimiter === t ? t : n;
      return `${o}${s.renderChildren(r)}${o}`;
    }
  });
}
function t9v(e) {
  return e.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        markdown: F$s
      };
    },
    parseMarkdown: (t, n) => {
      const i = t.raw?.trimEnd() ?? "";
      return n.createNode("horizontalRule", xRu.test(i) ? {
        markdown: i
      } : {});
    },
    renderMarkdown: t => {
      const n = t.attrs?.markdown;
      return typeof n == "string" ? n : "---";
    }
  });
}
function TRu(e, [t, n]) {
  return e?.marks?.some(i => i.type === t && i.attrs?.delimiter === n) ?? !1;
}
function n9v(e, t) {
  return e.type === t.type && JSON.stringify(e.attrs ?? {}) === JSON.stringify(t.attrs ?? {});
}
function ERu(e, t, n) {
  if (t?.type !== "text") return !1;
  const i = t.text ?? "",
    r = n === "after" ? i.at(0) : i.at(-1);
  if (r === void 0 || !RRu.test(r)) return !1;
  const s = e.marks ?? [];
  return (t.marks ?? []).every(o => s.some(a => n9v(a, o)));
}
function i9v(e, t) {
  return {
    ...e,
    marks: e.marks?.map(n => n.type === t ? {
      ...n,
      attrs: {
        ...n.attrs,
        delimiter: null
      }
    } : n)
  };
}
function IRu(e) {
  const t = e.content;
  if (t) {
    for (const n of ARu) for (let i = 0; i < t.length; i++) {
      if (!TRu(t[i], n)) continue;
      let r = i;
      for (; TRu(t[r + 1], n);) r++;
      if (ERu(t[i], t[i - 1], "before") || ERu(t[r], t[r + 1], "after")) for (let s = i; s <= r; s++) t[s] = i9v(t[s], n[0]);
      i = r;
    }
    for (const n of t) IRu(n);
  }
}
var F$s,
  xRu,
  ARu,
  RRu,
  MRu,
  DRu,
  r9v = W({
    "sourceDelimiters.js"() {
      "use strict";

      I(), Fwu(), F$s = {
        default: null,
        parseHTML: () => null,
        renderHTML: () => ({})
      }, xRu = /^ {0,3}(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/, ARu = [["bold", "__"], ["italic", "_"]], RRu = /[\p{L}\p{N}]/u, MRu = {
        bold: CRu(["bold", "__"], "**"),
        italic: CRu(["italic", "_"], "*"),
        horizontalRule: t9v
      }, DRu = mUs.extend({
        addExtensions() {
          return (this.parent?.() ?? []).map(e => MRu[e.name]?.(e) ?? e);
        }
      });
    }
  });
import { jsx as B$s, jsxs as s9v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as o9v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as a9v } from "./react-runtime/react/esm-index-production.js";
function c9v({
  checked: e,
  node: t,
  options: n
}) {
  return n.a11y?.checkboxLabel?.(t, e) ?? k7l(e);
}
function PRu({
  checked: e,
  editor: t,
  getPos: n,
  node: i
}) {
  t.chain().focus(void 0, {
    scrollIntoView: !1
  }).command(({
    tr: r
  }) => {
    const s = n();
    if (typeof s != "number") return !1;
    const o = r.doc.nodeAt(s);
    return !o || o.type !== i.type ? !1 : (r.setNodeMarkup(s, o.type, {
      ...o.attrs,
      checked: e
    }), !0);
  }).run();
}
function l9v(e) {
  const t = o9v(40),
    {
      node: n,
      editor: i,
      getPos: r,
      HTMLAttributes: s,
      extension: o
    } = e,
    a = a9v(ZMn),
    c = a?.editable ?? i.isEditable,
    l = a?.isStreaming ?? !1,
    u = n.attrs.checked === !0,
    h = o.options,
    p = h.onReadOnlyChecked,
    g = !c || !i.isEditable,
    f = l || g && !p;
  let v, b, y, w, E, x;
  if (t[0] !== s || t[1] !== f || t[2] !== i || t[3] !== r || t[4] !== g || t[5] !== n || t[6] !== p || t[7] !== h.HTMLAttributes) {
    const {
        class: H,
        ...B
      } = t0(h.HTMLAttributes ?? {}, s),
      {
        className: G,
        ...j
      } = {
        className: "ui-78zum5 ui-1cy8zhl ui-v9e958 ui-1nl2h8n ui-1ypfh14 ui-7zfrnh ui-t3ep11 ui-p3e60d"
      };
    let q;
    t[14] !== f || t[15] !== i || t[16] !== r || t[17] !== g || t[18] !== n || t[19] !== p ? (q = z => {
      if (!f) {
        if (g) {
          if (p?.(n, z) === !1) return;
          PRu({
            checked: z,
            editor: i,
            getPos: r,
            node: n
          });
          return;
        }
        PRu({
          checked: z,
          editor: i,
          getPos: r,
          node: n
        });
      }
    }, t[14] = f, t[15] = i, t[16] = r, t[17] = g, t[18] = n, t[19] = p, t[20] = q) : q = t[20], b = q, v = f_t, y = "li", w = B, E = j, x = ri(H, G), t[0] = s, t[1] = f, t[2] = i, t[3] = r, t[4] = g, t[5] = n, t[6] = p, t[7] = h.HTMLAttributes, t[8] = v, t[9] = b, t[10] = y, t[11] = w, t[12] = E, t[13] = x;
  } else v = t[8], b = t[9], y = t[10], w = t[11], E = t[12], x = t[13];
  const A = o.name,
    M = u || void 0;
  let D;
  t[21] !== u || t[22] !== n || t[23] !== h ? (D = c9v({
    checked: u,
    node: n,
    options: h
  }), t[21] = u, t[22] = n, t[23] = h, t[24] = D) : D = t[24];
  let L;
  t[25] !== u || t[26] !== f || t[27] !== b || t[28] !== D ? (L = B$s("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-ri9wqg ui-g2ss61 ui-2lah0s",
    contentEditable: !1,
    children: B$s(_yt, {
      checked: u,
      disabled: f,
      variant: "primary",
      onMouseDown: u9v,
      onCheckedChange: b,
      "aria-label": D
    })
  }), t[25] = u, t[26] = f, t[27] = b, t[28] = D, t[29] = L) : L = t[29];
  let O;
  t[30] === Symbol.for("react.memo_cache_sentinel") ? (O = B$s(Gbs, {
    as: "div",
    className: "ui-98rzlu"
  }), t[30] = O) : O = t[30];
  let F;
  return t[31] !== v || t[32] !== o.name || t[33] !== y || t[34] !== w || t[35] !== E || t[36] !== x || t[37] !== M || t[38] !== L ? (F = s9v(v, {
    as: y,
    ...w,
    ...E,
    className: x,
    "data-type": A,
    "data-checked": M,
    children: [L, O]
  }), t[31] = v, t[32] = o.name, t[33] = y, t[34] = w, t[35] = E, t[36] = x, t[37] = M, t[38] = L, t[39] = F) : F = t[39], F;
}
function u9v(e) {
  return e.preventDefault();
}
var LRu,
  NRu,
  d9v = W({
    "TaskItemNodeView.js"() {
      "use strict";

      I(), D_(), F$t(), D0e(), Tf(), w7l(), AUi(), qse(), LRu = "ui-14rikw8 ui-14l7nz5", NRu = dUs.extend({
        addNodeView() {
          return Y6t(l9v, {
            className: LRu
          });
        }
      });
    }
  });
function h9v(e) {
  const t = e.content;
  if (!t || t.length < 2) return;
  const n = t[t.length - 1],
    i = t[t.length - 2];
  n.type === "paragraph" && !n.content?.length && i.type !== "paragraph" && t.pop();
}
var p9v = W({
  "trailingCaretParagraph.js"() {
    "use strict";

    I();
  }
});
import { useMemo as U$s, useRef as $Ue, useCallback as ihe, useEffect as $$s, useLayoutEffect as m9v } from "./react-runtime/react/esm-index-production.js";
function ORu(e, t) {
  return {
    default: null,
    parseHTML: n => n.getAttribute(t),
    renderHTML: n => typeof n[e] == "string" ? {
      [t]: n[e]
    } : {}
  };
}
function FRu(e) {
  return e.includes("`") ? void 0 : `\`${e}\``;
}
function BRu(e) {
  return e === "" ? "" : FRu(e);
}
function g9v(e, t) {
  if (t?.includes("]")) return e.endsWith(t) ? e.length - t.length : e.indexOf("[");
  const n = e.indexOf("[", e.lastIndexOf("]") + 1);
  return n >= 0 && n < e.length - 1 ? n : e.indexOf("[");
}
function f9v(e, t, n) {
  const i = `](${t})`,
    r = typeof n == "string" ? `[${n}` : void 0;
  let s = "",
    o = "",
    a = e;
  for (let l = a.indexOf(i); l >= 0; l = a.indexOf(i)) {
    const u = a.slice(0, l),
      h = g9v(u, r),
      p = h < 0 ? "" : u.slice(h + 1);
    if (p === "") o += a.slice(0, l + i.length);else {
      const g = BRu(o + u.slice(0, h)),
        f = FRu(p);
      if (g === void 0 || f === void 0) return;
      s += `${g}[${f}${i}`, o = "";
    }
    a = a.slice(l + i.length);
  }
  const c = BRu(o + a);
  return s === "" || c === void 0 ? void 0 : s + c;
}
function v9v(e) {
  if (e.type !== "text" || e.text === void 0 || !e.marks) return;
  const t = e.marks.find(s => s.type === "code"),
    n = t?.attrs?.[JMn];
  if (typeof n != "string") return;
  const i = f9v(e.text, n, t?.attrs?.[eDn]);
  if (i === void 0) return;
  const r = e.marks.filter(s => s !== t);
  return {
    type: "text",
    text: i,
    ...(r.length > 0 ? {
      marks: r
    } : {})
  };
}
function URu(e) {
  const t = e.content;
  if (t) for (let n = 0; n < t.length; n++) {
    const i = t[n],
      r = v9v(i) ?? EBv(i);
    r ? t[n] = r : URu(i);
  }
}
function HUe(e) {
  const t = e.getJSON();
  return URu(t), rxu(t), IRu(t), h9v(t), e.markdown ? e.markdown.serialize(t) : e.getMarkdown();
}
function _9v(e) {
  let t = e;
  return t = t.replace(/(\*{1,3}|_{1,3}|~~)((?:[^`\n]|`[^`\n]+`)*?)`([^`\n]+?)\1`(?!\]\()/g, "$1$2`$3`$1"), t = t.replace(/(?<![^\s*_~])(\+\+)((?:[^`\n]|`[^`\n]+`)*?)`([^`\n]+?)\1`(?!\]\()/g, "$1$2`$3`$1"), t = t.replace(/(\*{1,3}|_{1,3}|~~)([^[\n]*)\[([^\]\n]*?)\1\]\(([^)\n]+)\)/g, "$1$2[$3]($4)$1"), t = t.replace(/(?<![^\s*_~])(\+\+)([^[\n]*)\[([^\]\n]*?)\1\]\(([^)\n]+)\)/g, "$1$2[$3]($4)$1"), t = t.replace(/(\*{1,3}|_{1,3}|~~)([^!\n]*)!\[([^\]\n]*?)\1\]\(([^)\n]+)\)/g, "$1$2![$3]($4)$1"), t = t.replace(/(?<![^\s*_~])(\+\+)([^!\n]*)!\[([^\]\n]*?)\1\]\(([^)\n]+)\)/g, "$1$2![$3]($4)$1"), t;
}
function $Ru(e) {
  return e.replace(GRu, (t, n, i, r) => {
    if (n) {
      const s = parseInt(n.slice(1, -1), 10);
      return s > W$s ? t : String.fromCodePoint(s);
    }
    if (i) {
      const s = parseInt(i.slice(2, -1), 16);
      return s > W$s ? t : String.fromCodePoint(s);
    }
    if (r) {
      const s = r.toLowerCase();
      if (s === "lt") return "<";
      if (s === "gt") return ">";
      if (s === "amp") return "&";
      if (s === "nbsp") return "\xA0";
      if (s === "quot") return '"';
      if (s === "apos") return "'";
    }
    return t;
  });
}
function H$s(e) {
  return $Ru(e);
}
function b9v(e) {
  return e.replace(jRu, "$1");
}
function MUi(e) {
  return b9v(_9v(e));
}
function y9v({
  initialMarkdown: e = "",
  extensions: t = [],
  plugins: n = [],
  editable: i = !0,
  onMarkdownChange: r,
  debounceMs: s = 300,
  immediatelyRender: o,
  selectionScrollContainer: a,
  shouldRerenderOnTransaction: c = !1,
  chunkedInitialRender: l = !1,
  onInitialRenderComplete: u
} = {}) {
  const h = U$s(() => n.flatMap(oe => oe.extensions ?? []), [n]),
    p = t.some(oe => oe.name === "paragraph"),
    g = $Ue(null),
    f = $Ue(null),
    v = $Ue(null),
    b = pu(u),
    y = $Ue(null),
    w = $Ue(null),
    E = $Ue(e),
    x = $Ue(!1),
    A = $Ue(null),
    M = $Ue(e.length > G$s),
    D = l || M.current,
    L = pu(a),
    O = U$s(() => q5v(L), [L]),
    F = U$s(() => ({
      handleClick(oe, ce, le) {
        return M5v(oe, le);
      }
    }), []),
    H = ihe(() => g.current !== null && !g.current.isComplete || f.current !== null || v.current !== null, []),
    B = ihe(() => {
      if (!w.current || !r || !y.current || (clearTimeout(y.current), y.current = null, H())) return;
      const oe = HUe(w.current);
      if (A.current !== null && oe === A.current) return;
      const ce = MUi(oe);
      r(ce);
    }, [r, H]),
    G = ihe(oe => {
      const ce = x.current;
      x.current = !0;
      try {
        oe();
      } finally {
        x.current = ce;
      }
    }, []),
    j = Dbl({
      extensions: [DRu.configure({
        link: !1,
        listItem: !1,
        orderedList: !1,
        ...(p ? {
          paragraph: !1
        } : {})
      }), yRu, wRu, hUs, NRu.configure({
        nested: !0
      }), qRu, WRu, SAu.configure({
        indentation: {
          style: "space",
          size: 2
        },
        marked: TBv()
      }), Rxu, O, vRu, ...h, ...t],
      content: D ? "" : H$s(e),
      contentType: "markdown",
      editable: i,
      editorProps: F,
      immediatelyRender: o,
      shouldRerenderOnTransaction: c,
      onUpdate: ({
        editor: oe,
        transaction: ce
      }) => {
        if (x.current || !ce.docChanged) return;
        f.current?.cancel(), f.current = null, v.current = null;
        const le = g.current;
        le && !le.isComplete && le.flushRemaining(), A.current = null, w.current = oe, r && (y.current && clearTimeout(y.current), y.current = setTimeout(() => {
          if (y.current = null, H()) return;
          const ue = HUe(oe);
          if (A.current !== null && ue === A.current) return;
          const de = MUi(ue);
          r(de);
        }, s));
      }
    });
  $$s(() => {
    if (j) {
      w.current = j, A.current = HUe(j);
      for (const oe of n) oe.onInit?.(j);
      return () => {
        w.current === j && (w.current = null);
        for (const oe of n) oe.onDestroy?.(j);
      };
    }
  }, [j, n]), $$s(() => {
    j && (j.setEditable(i), A.current = HUe(j));
  }, [j, i]), m9v(() => {
    if (!D || !j) return;
    const oe = H$s(e);
    if (!oe.trim()) {
      E.current = oe, A.current = HUe(j), b.current?.();
      return;
    }
    return E.current = oe, Z(j, oe, () => {
      b.current?.();
    }), () => {
      q();
    };
  }, [j, D]), $$s(() => () => {
    y.current && clearTimeout(y.current), g.current?.cancel(), f.current?.cancel(), L.current = null;
  }, [L]);
  const q = ihe(() => {
      v.current = null, f.current?.cancel(), f.current = null;
      const oe = g.current;
      oe && (g.current = null, oe.isComplete || (oe.cancel(), x.current = !1));
    }, []),
    z = ihe(() => {
      if (!j) return "";
      if (H()) return MUi(E.current);
      const oe = HUe(j);
      return MUi(oe);
    }, [j, H]),
    Y = ihe(function oe(ce, le) {
      f.current = U5v(ce, le, () => {
        f.current = null, A.current = HUe(ce);
        const ue = v.current;
        v.current = null, ue !== null && oe(ce, ue);
      }, {
        runGuarded: G
      });
    }, [G]),
    Z = ihe((oe, ce, le) => {
      g.current = B5v(oe, ce, () => {
        A.current = HUe(oe);
        const ue = v.current;
        v.current = null, ue !== null && Y(oe, ue), le?.();
      }, {
        runGuarded: G
      });
    }, [G, Y]),
    X = ihe((oe, ce) => {
      if (g.current !== null && !g.current.isComplete || f.current !== null) {
        v.current = ce;
        return;
      }
      Y(oe, ce);
    }, [Y]),
    K = ihe((oe, ce) => {
      if (E.current = ce, y.current && (clearTimeout(y.current), y.current = null), ce.length > G$s) {
        X(oe, ce);
        return;
      }
      q(), x.current = !0, oe.commands.setContent(ce, {
        contentType: "markdown"
      }), oe.commands.setTextSelection(0), A.current = HUe(oe), x.current = !1;
    }, [q, X]),
    Q = ihe(oe => {
      j && K(j, H$s(oe));
    }, [j, K]),
    te = ihe(oe => {
      if (!j) return;
      const ce = $Ru(oe);
      E.current += ce, K(j, E.current);
    }, [j, K]),
    ee = ihe(oe => {
      j && j.commands.insertContent(oe, {
        contentType: "markdown"
      });
    }, [j]),
    ne = ihe(() => {
      q(), E.current = "";
    }, [q]);
  return {
    editor: j,
    getMarkdown: z,
    flushPendingMarkdownChange: B,
    setMarkdown: Q,
    appendMarkdown: te,
    insertMarkdown: ee,
    resetAccumulator: ne
  };
}
var JMn,
  eDn,
  HRu,
  WRu,
  GRu,
  W$s,
  jRu,
  VRu,
  qRu,
  G$s,
  S9v = W({
    "useRichTextEditor.js"() {
      "use strict";

      I(), D_(), F$t(), kAu(), D0e(), lX(), D5v(), sxu(), wAu(), $5v(), W5v(), CAu(), J7s(), z5v(), SRu(), e9v(), r9v(), d9v(), p9v(), JMn = "linkHref", eDn = "linkLabel", HRu = /^\[`([^`]+)`\]\(((?:[^()]|\([^)]*\))+|[^)]+)\)/, WRu = SS.create({
        name: "codeLabelLink",
        addGlobalAttributes() {
          return [{
            types: ["code"],
            attributes: {
              [JMn]: ORu(JMn, "data-link-href"),
              [eDn]: ORu(eDn, "data-link-label")
            }
          }];
        },
        markdownTokenizer: {
          name: "codeLabelLink",
          level: "inline",
          start: "[`",
          tokenize: e => {
            const t = HRu.exec(e);
            if (!t) return;
            const [n, i, r] = t,
              s = `[${i}](${r})`;
            return {
              type: "codeLabelLink",
              raw: n,
              text: s,
              href: r,
              label: i,
              tokens: [{
                type: "codespan",
                raw: `\`${s}\``,
                text: s
              }]
            };
          }
        },
        parseMarkdown: (e, t) => t.applyMark("code", [{
          type: "text",
          text: e.text ?? ""
        }], {
          [JMn]: e.href,
          [eDn]: e.label
        })
      }), GRu = /&(?:(#\d+;)|(#x[0-9A-Fa-f]+;)|(\w+);?)/gi, W$s = 1114111, jRu = /((?:^|\r?\n)[\t ]*[-+*][\t ]+\[[ xX]\][\t ]+[^\r\n]*)(?:\r?\n[\t ]*){2,}$/, VRu = /(^|[^~])~(?!~)/, qRu = SS.create({
        name: "literalSingleTilde",
        markdownTokenizer: {
          name: "literalSingleTilde",
          level: "inline",
          start: e => {
            const t = VRu.exec(e);
            return t ? t.index + t[1].length : -1;
          },
          tokenize: e => {
            if (!(!e.startsWith("~") || e.startsWith("~~"))) return {
              type: "text",
              raw: "~",
              text: "~"
            };
          }
        }
      }), G$s = 131072;
    }
  });
import { jsx as mkt, jsxs as zRu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as j$s, useMemo as tDn, useEffect as V$s, useState as k9v, useCallback as w9v, useImperativeHandle as C9v } from "./react-runtime/react/esm-index-production.js";
function T9v(e) {
  return () => e.current;
}
function E9v(e, t, n) {
  const i = nhe.getState(e.state),
    r = i?.matches[i.currentIndex];
  return r?.from === t && r.to === n;
}
function KRu({
  variant: e = "default",
  initialMarkdown: t,
  markdown: n,
  onMarkdownChange: i,
  editable: r = !0,
  isStreaming: s = !1,
  placeholder: o,
  extensions: a,
  plugins: c,
  debounceMs: l = 300,
  immediatelyRender: u,
  className: h,
  contentClassName: p,
  style: g,
  selectionTooltip: f,
  formattingToolbar: v,
  selectionScrollContainer: b,
  chunkedInitialRender: y = !1,
  onInitialRenderComplete: w,
  ref: E,
  ...x
}) {
  const A = j$s(!0),
    M = j$s(n),
    D = r && !s,
    L = v?.actions ?? v?.marks,
    O = v?.onUserFormattingAction,
    F = v !== void 0 && L?.length !== 0,
    H = j$s([]),
    B = tDn(() => [y5v(T9v(H))], []);
  V$s(() => () => {
    H.current = [];
  }, []);
  const G = tDn(() => [...(a ?? []), ...B, ...(e === "page" ? [$Au] : [])], [a, B, e]),
    {
      editor: j,
      getMarkdown: q,
      flushPendingMarkdownChange: z,
      setMarkdown: Y,
      appendMarkdown: Z,
      insertMarkdown: X,
      resetAccumulator: K
    } = y9v({
      initialMarkdown: t,
      extensions: G,
      plugins: c,
      editable: r && !s,
      onMarkdownChange: i,
      debounceMs: l,
      immediatelyRender: u,
      selectionScrollContainer: b,
      shouldRerenderOnTransaction: !!o || !!f || F,
      chunkedInitialRender: y,
      onInitialRenderComplete: w
    }),
    [Q, te] = k9v(null),
    ee = !!j?.schema.marks.link,
    ne = w9v(Ce => {
      const {
        selection: ye
      } = Ce.state;
      if (!(ye instanceof Vg) || ye.empty) return !1;
      const ke = R$s(Ce);
      return te({
        initialHref: ke?.href ?? ""
      }), !0;
    }, []),
    oe = tDn(() => F ? x5v({
      actions: L,
      onUserFormattingAction: O,
      openLinkEditor: ee ? ne : null
    }) : [], [F, L, O, ee, ne]),
    ce = tDn(() => [...E$s(f?.actions ?? []), ...(D ? oe : [])], [oe, D, f?.actions]);
  x$s(ce), H.current = ce;
  const le = tDn(() => {
    if (!(!F && !f)) return {
      ...f,
      ariaLabel: f?.ariaLabel ?? (D && F ? "Text formatting" : void 0),
      actions: ce,
      shouldShow: F ? Ce => !E9v(Ce.editor, Ce.from, Ce.to) && (f?.shouldShow?.(Ce) ?? !0) : f?.shouldShow
    };
  }, [F, D, ce, f]);
  V$s(() => {
    D || te(null);
  }, [D]);
  const ue = D && Q && j ? mkt(l5v, {
    initialHref: Q.initialHref,
    onSubmit: Ce => {
      if (te(null), !j.isEditable) return;
      const {
        selection: ye
      } = j.state;
      if (!(ye instanceof Vg) || ye.empty) return;
      const ke = R$s(j),
        Re = ke?.from ?? ye.from,
        Ne = ke?.to ?? ye.to,
        Ke = Ce.trim();
      j.view.focus(), JAu(j, O, () => {
        const qe = j.chain().setTextSelection({
          from: Re,
          to: Ne
        });
        return Ke ? qe.setLink({
          href: Ke
        }) : qe.unsetLink(), qe.setTextSelection(Ne).run();
      });
    },
    onCancel: ({
      refocusEditor: Ce
    }) => {
      te(null), Ce && j.view.focus();
    }
  }) : null;
  V$s(() => {
    if (A.current) {
      A.current = !1;
      return;
    }
    n !== void 0 && n !== M.current && (M.current = n, Y(n));
  }, [n, Y]), C9v(E, () => ({
    getMarkdown: q,
    flushPendingMarkdownChange: z,
    setMarkdown: Y,
    appendMarkdown: Z,
    insertMarkdown: X,
    resetAccumulator: K,
    editor: j,
    focus: () => j?.commands.focus(),
    blur: () => j?.commands.blur(),
    getCursorPosition: () => {
      if (!j) return null;
      const {
        from: Ce,
        to: ye
      } = j.state.selection;
      return {
        from: Ce,
        to: ye
      };
    },
    setCursorPosition: (Ce, ye) => {
      j?.commands.setTextSelection({
        from: Ce,
        to: ye ?? Ce
      });
    },
    setSearchQuery: Ce => (j?.commands.setRichTextSearchQuery(Ce), j ? X3v(j.state, Ce) : oet),
    selectNextSearchResult: () => (j?.commands.selectNextRichTextSearchResult(), j ? HMn(j.state) : oet),
    selectPreviousSearchResult: () => (j?.commands.selectPreviousRichTextSearchResult(), j ? HMn(j.state) : oet),
    clearSearchQuery: () => (j?.commands.clearRichTextSearchQuery(), j ? HMn(j.state) : oet),
    getSearchResult: () => j ? HMn(j.state) : oet
  }), [j, q, z, Y, Z, X, K]);
  const de = () => {
      if (!o || !(j?.isEmpty ?? !0)) return null;
      const ye = qr({
        rootClass: "ui-rich-text-editor__placeholder",
        stylexStyles: QBv()
      });
      return mkt("div", {
        className: ye.className,
        style: ye.style,
        children: typeof o == "string" ? mkt("span", {
          children: o
        }) : o
      });
    },
    pe = qr({
      rootClass: "ui-rich-text-editor",
      stylexStyles: XBv({
        variant: e,
        interactive: D
      }),
      className: h,
      style: g
    }),
    fe = qr({
      rootClass: "ui-rich-text-editor__content",
      stylexStyles: ZBv(),
      className: p
    }),
    me = Pn(JBv());
  return mkt(HBv, {
    editor: j,
    isStreaming: s,
    editable: r,
    children: zRu("div", {
      className: pe.className,
      style: pe.style,
      "data-variant": e,
      "data-editable": D,
      "data-streaming": s,
      ...x,
      children: [zRu("div", {
        className: fe.className,
        style: fe.style,
        children: [de(), mkt(jbs, {
          editor: j
        })]
      }), s && mkt("div", {
        className: me.className,
        style: me.style
      }), le ? mkt(XAu, {
        options: le,
        contentOverride: ue
      }) : null]
    })
  });
}
var I9v = W({
  "RichTextEditor.js"() {
    "use strict";

    I(), Ac(), v1(), D0e(), J7s(), e5v(), AUi(), r5v(), d5v(), A5v(), QAu(), S9v(), fk(), yh();
  }
});
function q$s(e, t) {
  return t ? ["width", `${Math.max(t, e)}px`] : ["min-width", `${e}px`];
}
function YRu(e, t, n, i, r, s) {
  var o;
  let a = 0,
    c = !0,
    l = t.firstChild;
  const u = e.firstChild;
  if (u !== null) for (let p = 0, g = 0; p < u.childCount; p += 1) {
    const {
      colspan: f,
      colwidth: v
    } = u.child(p).attrs;
    for (let b = 0; b < f; b += 1, g += 1) {
      const y = r === g ? s : v && v[b],
        w = y ? `${y}px` : "";
      if (a += y || i, y || (c = !1), l) {
        if (l.style.width !== w) {
          const [E, x] = q$s(i, y);
          l.style.setProperty(E, x);
        }
        l = l.nextSibling;
      } else {
        const E = document.createElement("col"),
          [x, A] = q$s(i, y);
        E.style.setProperty(x, A), t.appendChild(E);
      }
    }
  }
  for (; l;) {
    const p = l.nextSibling;
    (o = l.parentNode) == null || o.removeChild(l), l = p;
  }
  const h = e.attrs.style && typeof e.attrs.style == "string" && /\bwidth\s*:/i.test(e.attrs.style);
  c && !h ? (n.style.width = `${a}px`, n.style.minWidth = "") : (n.style.width = "", n.style.minWidth = `${a}px`);
}
function x9v(e, t, n, i) {
  let r = 0,
    s = !0;
  const o = [],
    a = e.firstChild;
  if (!a) return {};
  for (let h = 0, p = 0; h < a.childCount; h += 1) {
    const {
      colspan: g,
      colwidth: f
    } = a.child(h).attrs;
    for (let v = 0; v < g; v += 1, p += 1) {
      const b = n === p ? i : f && f[v];
      r += b || t, b || (s = !1);
      const [y, w] = q$s(t, b);
      o.push(["col", {
        style: `${y}: ${w}`
      }]);
    }
  }
  const c = s ? `${r}px` : "",
    l = s ? "" : `${r}px`;
  return {
    colgroup: ["colgroup", {}, ...o],
    tableWidth: c,
    tableMinWidth: l
  };
}
function XRu(e, t) {
  return t ? e.createChecked(null, t) : e.createAndFill();
}
function A9v(e) {
  if (e.cached.tableNodeTypes) return e.cached.tableNodeTypes;
  const t = {};
  return Object.keys(e.nodes).forEach(n => {
    const i = e.nodes[n];
    i.spec.tableRole && (t[i.spec.tableRole] = i);
  }), e.cached.tableNodeTypes = t, t;
}
function R9v(e, t, n, i, r) {
  const s = A9v(e),
    o = [],
    a = [];
  for (let l = 0; l < n; l += 1) {
    const u = XRu(s.cell, r);
    if (u && a.push(u), i) {
      const h = XRu(s.header_cell, r);
      h && o.push(h);
    }
  }
  const c = [];
  for (let l = 0; l < t; l += 1) c.push(s.row.createChecked(null, i && l === 0 ? o : a));
  return s.table.createChecked(null, c);
}
function M9v(e) {
  return e instanceof $D;
}
function D9v(e) {
  return (e || "").replace(/\s+/g, " ").trim();
}
function ZRu(e, t, n = {}) {
  var i;
  const r = (i = n.cellLineSeparator) != null ? i : JRu;
  if (!e || !e.content || e.content.length === 0) return "";
  const s = [];
  e.content.forEach(f => {
    const v = [];
    f.content && f.content.forEach(b => {
      let y = "";
      b.content && Array.isArray(b.content) && b.content.length > 1 ? y = b.content.map(A => t.renderChildren(A)).join(r) : y = b.content ? t.renderChildren(b.content) : "";
      const w = D9v(y),
        E = b.type === "tableHeader";
      v.push({
        text: w,
        isHeader: E
      });
    }), s.push(v);
  });
  const o = s.reduce((f, v) => Math.max(f, v.length), 0);
  if (o === 0) return "";
  const a = new Array(o).fill(0);
  s.forEach(f => {
    var v;
    for (let b = 0; b < o; b += 1) {
      const w = (((v = f[b]) == null ? void 0 : v.text) || "").length;
      w > a[b] && (a[b] = w), a[b] < 3 && (a[b] = 3);
    }
  });
  const c = (f, v) => f + " ".repeat(Math.max(0, v - f.length)),
    l = s[0],
    u = l.some(f => f.isHeader);
  let h = `
`;
  const p = new Array(o).fill(0).map((f, v) => u && l[v] && l[v].text || "");
  return h += `| ${p.map((f, v) => c(f, a[v])).join(" | ")} |
`, h += `| ${a.map(f => "-".repeat(Math.max(3, f))).join(" | ")} |
`, (u ? s.slice(1) : s).forEach(f => {
    h += `| ${new Array(o).fill(0).map((v, b) => c(f[b] && f[b].text || "", a[b])).join(" | ")} |
`;
  }), h;
}