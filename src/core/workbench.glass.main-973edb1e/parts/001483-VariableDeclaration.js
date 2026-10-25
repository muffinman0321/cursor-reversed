var Rhk = L({
  "SearchSelectionScrollExtension.js"() {
    "use strict";

    E(), Dy(), wE(), JKr(), R0();
  }
});
function Phk(t) {
  const e = t.attrs?.marker;
  return typeof e == "string" ? e : KBa;
}
function Mhk(t, e) {
  if (t.type !== "list_item") return [];
  const n = [];
  for (const r of t.tokens ?? []) r.type === "text" && r.tokens ? n.push({
    type: "paragraph",
    content: e.parseInline(r.tokens)
  }) : n.push(...e.parseChildren([r]));
  n[0]?.type !== "paragraph" && n.unshift({
    type: "paragraph",
    content: []
  });
  const i = EVp.exec(t.raw ?? "")?.[1];
  return i && i !== KBa ? {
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
function Dhk(t) {
  return t.type === "paragraph" && (t.content?.length ?? 0) === 0;
}
function TVp(t, e, n) {
  const i = t.content ?? [],
    [r, ...s] = i.length > 1 && Dhk(i[0]) ? i.slice(1) : i;
  if (!r) return "";
  const o = " ".repeat(n.length),
    a = (u, d) => u.split(`
`).map((h, p) => p < d || !h ? h : `${o}${h}`).join(`
`),
    l = e.renderChildren([r]),
    c = [l === "" ? n.trimEnd() : `${n}${r.type === "paragraph" ? l : a(l, 1)}`];
  for (const u of s) {
    const d = e.renderChildren([u]);
    d && (u.type === "paragraph" && c.push(""), c.push(a(d, 0)));
  }
  return c.join(`
`);
}
var EVp,
  KBa,
  IVp,
  xVp = L({
    "RichTextEditorListItem.js"() {
      "use strict";

      E(), YCn(), EVp = /^\s*([*+-])(?=\s|$)/, KBa = "-", IVp = R1i.extend({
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
        parseMarkdown: Mhk,
        renderMarkdown: (t, e, n) => TVp(t, e, n.parentType === "orderedList" ? `${n.index + 1}. ` : `${Phk(t)} `)
      });
    }
  });
function Nhk(t, e) {
  return {
    ...t,
    content: t.content?.map(n => n.type === "orderedList" && n.attrs?.delimiter == null ? {
      ...n,
      attrs: {
        ...n.attrs,
        delimiter: e
      }
    } : n)
  };
}
function Lhk(t, e) {
  const n = t.attrs?.start,
    i = typeof n == "number" ? n : 1,
    r = t.attrs?.delimiter === ")" ? ")" : ".";
  return (t.content ?? []).map((s, o) => TVp(Nhk(s, r), e, `${i + o}${r} `)).join(`
`);
}
function Ohk(t, e) {
  const n = KCn.config.parseMarkdown?.(t, e) ?? [],
    i = AVp.exec(t.raw ?? "")?.[1];
  return Array.isArray(n) || i === void 0 ? n : {
    ...n,
    attrs: {
      ...n.attrs,
      delimiter: i
    }
  };
}
var AVp,
  RVp,
  Fhk = L({
    "RichTextEditorOrderedList.js"() {
      "use strict";

      E(), YCn(), xVp(), AVp = /^ {0,3}\d{1,9}([.)])/, RVp = KCn.extend({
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
        parseMarkdown: Ohk,
        renderMarkdown: Lhk
      });
    }
  });
function PVp([t, e], n) {
  return i => i.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        delimiter: YBa
      };
    },
    parseMarkdown: (r, s) => s.applyMark(t, s.parseInline(r.tokens ?? []), r.raw?.startsWith(e) ? {
      delimiter: e
    } : void 0),
    renderMarkdown: (r, s) => {
      const o = r.attrs?.delimiter === e ? e : n;
      return `${o}${s.renderChildren(r)}${o}`;
    }
  });
}
function Bhk(t) {
  return t.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        markdown: YBa
      };
    },
    parseMarkdown: (e, n) => {
      const i = e.raw?.trimEnd() ?? "";
      return n.createNode("horizontalRule", LVp.test(i) ? {
        markdown: i
      } : {});
    },
    renderMarkdown: e => {
      const n = e.attrs?.markdown;
      return typeof n == "string" ? n : "---";
    }
  });
}
function MVp(t, [e, n]) {
  return t?.marks?.some(i => i.type === e && i.attrs?.delimiter === n) ?? !1;
}
function Uhk(t, e) {
  return t.type === e.type && JSON.stringify(t.attrs ?? {}) === JSON.stringify(e.attrs ?? {});
}
function DVp(t, e, n) {
  if (e?.type !== "text") return !1;
  const i = e.text ?? "",
    r = n === "after" ? i.at(0) : i.at(-1);
  if (r === void 0 || !FVp.test(r)) return !1;
  const s = t.marks ?? [];
  return (e.marks ?? []).every(o => s.some(a => Uhk(a, o)));
}
function jhk(t, e) {
  return {
    ...t,
    marks: t.marks?.map(n => n.type === e ? {
      ...n,
      attrs: {
        ...n.attrs,
        delimiter: null
      }
    } : n)
  };
}
function NVp(t) {
  const e = t.content;
  if (e) {
    for (const n of OVp) for (let i = 0; i < e.length; i++) {
      if (!MVp(e[i], n)) continue;
      let r = i;
      for (; MVp(e[r + 1], n);) r++;
      if (DVp(e[i], e[i - 1], "before") || DVp(e[r], e[r + 1], "after")) for (let s = i; s <= r; s++) e[s] = jhk(e[s], n[0]);
      i = r;
    }
    for (const n of e) NVp(n);
  }
}
var YBa,
  LVp,
  OVp,
  FVp,
  BVp,
  UVp,
  $hk = L({
    "sourceDelimiters.js"() {
      "use strict";

      E(), VOa(), YBa = {
        default: null,
        parseHTML: () => null,
        renderHTML: () => ({})
      }, LVp = /^ {0,3}(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/, OVp = [["bold", "__"], ["italic", "_"]], FVp = /[\p{L}\p{N}]/u, BVp = {
        bold: PVp(["bold", "__"], "**"),
        italic: PVp(["italic", "_"], "*"),
        horizontalRule: Bhk
      }, UVp = mzr.extend({
        addExtensions() {
          return (this.parent?.() ?? []).map(t => BVp[t.name]?.(t) ?? t);
        }
      });
    }
  });
import { jsx as XBa, jsxs as Hhk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Whk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as Ghk } from "./react-runtime/react/esm-index-production.js";
function qhk({
  checked: t,
  node: e,
  options: n
}) {
  return n.a11y?.checkboxLabel?.(e, t) ?? $Wh(t);
}
function jVp({
  checked: t,
  editor: e,
  getPos: n,
  node: i
}) {
  e.chain().focus(void 0, {
    scrollIntoView: !1
  }).command(({
    tr: r
  }) => {
    const s = n();
    if (typeof s != "number") return !1;
    const o = r.doc.nodeAt(s);
    return !o || o.type !== i.type ? !1 : (r.setNodeMarkup(s, o.type, {
      ...o.attrs,
      checked: t
    }), !0);
  }).run();
}
function zhk(t) {
  const e = Whk(40),
    {
      node: n,
      editor: i,
      getPos: r,
      HTMLAttributes: s,
      extension: o
    } = t,
    a = Ghk(YTn),
    l = a?.editable ?? i.isEditable,
    c = a?.isStreaming ?? !1,
    u = n.attrs.checked === !0,
    d = o.options,
    h = d.onReadOnlyChecked,
    p = !l || !i.isEditable,
    f = c || p && !h;
  let g, _, b, y, S, k;
  if (e[0] !== s || e[1] !== f || e[2] !== i || e[3] !== r || e[4] !== p || e[5] !== n || e[6] !== h || e[7] !== d.HTMLAttributes) {
    const {
        class: N,
        ...O
      } = UT(d.HTMLAttributes ?? {}, s),
      {
        className: U,
        ...j
      } = {
        className: "ui-78zum5 ui-1cy8zhl ui-v9e958 ui-1nl2h8n ui-1ypfh14 ui-7zfrnh ui-t3ep11 ui-p3e60d"
      };
    let $;
    e[14] !== f || e[15] !== i || e[16] !== r || e[17] !== p || e[18] !== n || e[19] !== h ? ($ = H => {
      if (!f) {
        if (p) {
          if (h?.(n, H) === !1) return;
          jVp({
            checked: H,
            editor: i,
            getPos: r,
            node: n
          });
          return;
        }
        jVp({
          checked: H,
          editor: i,
          getPos: r,
          node: n
        });
      }
    }, e[14] = f, e[15] = i, e[16] = r, e[17] = p, e[18] = n, e[19] = h, e[20] = $) : $ = e[20], _ = $, g = Tit, b = "li", y = O, S = j, k = pi(N, U), e[0] = s, e[1] = f, e[2] = i, e[3] = r, e[4] = p, e[5] = n, e[6] = h, e[7] = d.HTMLAttributes, e[8] = g, e[9] = _, e[10] = b, e[11] = y, e[12] = S, e[13] = k;
  } else g = e[8], _ = e[9], b = e[10], y = e[11], S = e[12], k = e[13];
  const w = o.name,
    T = u || void 0;
  let I;
  e[21] !== u || e[22] !== n || e[23] !== d ? (I = qhk({
    checked: u,
    node: n,
    options: d
  }), e[21] = u, e[22] = n, e[23] = d, e[24] = I) : I = e[24];
  let A;
  e[25] !== u || e[26] !== f || e[27] !== _ || e[28] !== I ? (A = XBa("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-ri9wqg ui-g2ss61 ui-2lah0s",
    contentEditable: !1,
    children: XBa(X3, {
      checked: u,
      disabled: f,
      variant: "primary",
      onMouseDown: Vhk,
      onCheckedChange: _,
      "aria-label": I
    })
  }), e[25] = u, e[26] = f, e[27] = _, e[28] = I, e[29] = A) : A = e[29];
  let P;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (P = XBa(Hdi, {
    as: "div",
    className: "ui-98rzlu"
  }), e[30] = P) : P = e[30];
  let M;
  return e[31] !== g || e[32] !== o.name || e[33] !== b || e[34] !== y || e[35] !== S || e[36] !== k || e[37] !== T || e[38] !== A ? (M = Hhk(g, {
    as: b,
    ...y,
    ...S,
    className: k,
    "data-type": w,
    "data-checked": T,
    children: [A, P]
  }), e[31] = g, e[32] = o.name, e[33] = b, e[34] = y, e[35] = S, e[36] = k, e[37] = T, e[38] = A, e[39] = M) : M = e[39], M;
}
function Vhk(t) {
  return t.preventDefault();
}
var $Vp,
  HVp,
  Khk = L({
    "TaskItemNodeView.js"() {
      "use strict";

      E(), Dy(), YCn(), U0e(), rv(), HWh(), uki(), C_e(), $Vp = "ui-14rikw8 ui-14l7nz5", HVp = GOa.extend({
        addNodeView() {
          return LSt(zhk, {
            className: $Vp
          });
        }
      });
    }
  });
function Yhk(t) {
  const e = t.content;
  if (!e || e.length < 2) return;
  const n = e[e.length - 1],
    i = e[e.length - 2];
  n.type === "paragraph" && !n.content?.length && i.type !== "paragraph" && e.pop();
}
var Xhk = L({
  "trailingCaretParagraph.js"() {
    "use strict";

    E();
  }
});
import { useMemo as QBa, useRef as rot, useCallback as Xwe, useEffect as ZBa, useLayoutEffect as Qhk } from "./react-runtime/react/esm-index-production.js";
function WVp(t, e) {
  return {
    default: null,
    parseHTML: n => n.getAttribute(e),
    renderHTML: n => typeof n[t] == "string" ? {
      [e]: n[t]
    } : {}
  };
}
function GVp(t) {
  return t.includes("`") ? void 0 : `\`${t}\``;
}
function qVp(t) {
  return t === "" ? "" : GVp(t);
}
function Zhk(t, e) {
  if (e?.includes("]")) return t.endsWith(e) ? t.length - e.length : t.indexOf("[");
  const n = t.indexOf("[", t.lastIndexOf("]") + 1);
  return n >= 0 && n < t.length - 1 ? n : t.indexOf("[");
}
function Jhk(t, e, n) {
  const i = `](${e})`,
    r = typeof n == "string" ? `[${n}` : void 0;
  let s = "",
    o = "",
    a = t;
  for (let c = a.indexOf(i); c >= 0; c = a.indexOf(i)) {
    const u = a.slice(0, c),
      d = Zhk(u, r),
      h = d < 0 ? "" : u.slice(d + 1);
    if (h === "") o += a.slice(0, c + i.length);else {
      const p = qVp(o + u.slice(0, d)),
        f = GVp(h);
      if (p === void 0 || f === void 0) return;
      s += `${p}[${f}${i}`, o = "";
    }
    a = a.slice(c + i.length);
  }
  const l = qVp(o + a);
  return s === "" || l === void 0 ? void 0 : s + l;
}
function epk(t) {
  if (t.type !== "text" || t.text === void 0 || !t.marks) return;
  const e = t.marks.find(s => s.type === "code"),
    n = e?.attrs?.[pki];
  if (typeof n != "string") return;
  const i = Jhk(t.text, n, e?.attrs?.[mki]);
  if (i === void 0) return;
  const r = t.marks.filter(s => s !== e);
  return {
    type: "text",
    text: i,
    ...(r.length > 0 ? {
      marks: r
    } : {})
  };
}
function zVp(t) {
  const e = t.content;
  if (e) for (let n = 0; n < e.length; n++) {
    const i = e[n],
      r = epk(i) ?? pdk(i);
    r ? e[n] = r : zVp(i);
  }
}
function sot(t) {
  const e = t.getJSON();
  return zVp(e), uGp(e), NVp(e), Yhk(e), t.markdown ? t.markdown.serialize(e) : t.getMarkdown();
}
function tpk(t) {
  let e = t;
  return e = e.replace(/(\*{1,3}|_{1,3}|~~)((?:[^`\n]|`[^`\n]+`)*?)`([^`\n]+?)\1`(?!\]\()/g, "$1$2`$3`$1"), e = e.replace(/(?<![^\s*_~])(\+\+)((?:[^`\n]|`[^`\n]+`)*?)`([^`\n]+?)\1`(?!\]\()/g, "$1$2`$3`$1"), e = e.replace(/(\*{1,3}|_{1,3}|~~)([^[\n]*)\[([^\]\n]*?)\1\]\(([^)\n]+)\)/g, "$1$2[$3]($4)$1"), e = e.replace(/(?<![^\s*_~])(\+\+)([^[\n]*)\[([^\]\n]*?)\1\]\(([^)\n]+)\)/g, "$1$2[$3]($4)$1"), e = e.replace(/(\*{1,3}|_{1,3}|~~)([^!\n]*)!\[([^\]\n]*?)\1\]\(([^)\n]+)\)/g, "$1$2![$3]($4)$1"), e = e.replace(/(?<![^\s*_~])(\+\+)([^!\n]*)!\[([^\]\n]*?)\1\]\(([^)\n]+)\)/g, "$1$2![$3]($4)$1"), e;
}
function VVp(t) {
  return t.replace(QVp, (e, n, i, r) => {
    if (n) {
      const s = parseInt(n.slice(1, -1), 10);
      return s > e7a ? e : String.fromCodePoint(s);
    }
    if (i) {
      const s = parseInt(i.slice(2, -1), 16);
      return s > e7a ? e : String.fromCodePoint(s);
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
    return e;
  });
}
function JBa(t) {
  return VVp(t);
}
function npk(t) {
  return t.replace(ZVp, "$1");
}
function vYr(t) {
  return npk(tpk(t));
}
function KVp({
  initialMarkdown: t = "",
  extensions: e = [],
  plugins: n = [],
  editable: i = !0,
  onMarkdownChange: r,
  debounceMs: s = 300,
  immediatelyRender: o,
  selectionScrollContainer: a,
  shouldRerenderOnTransaction: l = !1,
  chunkedInitialRender: c = !1,
  onInitialRenderComplete: u
} = {}) {
  const d = QBa(() => n.flatMap(te => te.extensions ?? []), [n]),
    h = e.some(te => te.name === "paragraph"),
    p = rot(null),
    f = rot(null),
    g = rot(null),
    _ = jo(u),
    b = rot(null),
    y = rot(null),
    S = rot(t),
    k = rot(!1),
    w = rot(null),
    T = rot(t.length > t7a),
    I = c || T.current,
    A = jo(a),
    P = QBa(() => Ahk(A), [A]),
    M = QBa(() => ({
      handleClick(te, ie, re) {
        return mhk(te, re);
      }
    }), []),
    N = Xwe(() => p.current !== null && !p.current.isComplete || f.current !== null || g.current !== null, []),
    O = Xwe(() => {
      if (!y.current || !r || !b.current || (clearTimeout(b.current), b.current = null, N())) return;
      const te = sot(y.current);
      if (w.current !== null && te === w.current) return;
      const ie = vYr(te);
      r(ie);
    }, [r, N]),
    U = Xwe(te => {
      const ie = k.current;
      k.current = !0;
      try {
        te();
      } finally {
        k.current = ie;
      }
    }, []),
    j = u0h({
      extensions: [UVp.configure({
        link: !1,
        listItem: !1,
        orderedList: !1,
        ...(h ? {
          paragraph: !1
        } : {})
      }), IVp, RVp, qOa, HVp.configure({
        nested: !0
      }), eKp, XVp, xzp.configure({
        indentation: {
          style: "space",
          size: 2
        },
        marked: hdk()
      }), lBa, P, CVp, ...d, ...e],
      content: I ? "" : JBa(t),
      contentType: "markdown",
      editable: i,
      editorProps: M,
      immediatelyRender: o,
      shouldRerenderOnTransaction: l,
      onUpdate: ({
        editor: te,
        transaction: ie
      }) => {
        if (k.current || !ie.docChanged) return;
        f.current?.cancel(), f.current = null, g.current = null;
        const re = p.current;
        re && !re.isComplete && re.flushRemaining(), w.current = null, y.current = te, r && (b.current && clearTimeout(b.current), b.current = setTimeout(() => {
          if (b.current = null, N()) return;
          const se = sot(te);
          if (w.current !== null && se === w.current) return;
          const oe = vYr(se);
          r(oe);
        }, s));
      }
    });
  ZBa(() => {
    if (j) {
      y.current = j, w.current = sot(j);
      for (const te of n) te.onInit?.(j);
      return () => {
        y.current === j && (y.current = null);
        for (const te of n) te.onDestroy?.(j);
      };
    }
  }, [j, n]), ZBa(() => {
    j && (j.setEditable(i), w.current = sot(j));
  }, [j, i]), Qhk(() => {
    if (!I || !j) return;
    const te = JBa(t);
    if (!te.trim()) {
      S.current = te, w.current = sot(j), _.current?.();
      return;
    }
    return S.current = te, z(j, te, () => {
      _.current?.();
    }), () => {
      $();
    };
  }, [j, I]), ZBa(() => () => {
    b.current && clearTimeout(b.current), p.current?.cancel(), f.current?.cancel(), A.current = null;
  }, [A]);
  const $ = Xwe(() => {
      g.current = null, f.current?.cancel(), f.current = null;
      const te = p.current;
      te && (p.current = null, te.isComplete || (te.cancel(), k.current = !1));
    }, []),
    H = Xwe(() => {
      if (!j) return "";
      if (N()) return vYr(S.current);
      const te = sot(j);
      return vYr(te);
    }, [j, N]),
    W = Xwe(function te(ie, re) {
      f.current = khk(ie, re, () => {
        f.current = null, w.current = sot(ie);
        const se = g.current;
        g.current = null, se !== null && te(ie, se);
      }, {
        runGuarded: U
      });
    }, [U]),
    z = Xwe((te, ie, re) => {
      p.current = Shk(te, ie, () => {
        w.current = sot(te);
        const se = g.current;
        g.current = null, se !== null && W(te, se), re?.();
      }, {
        runGuarded: U
      });
    }, [U, W]),
    K = Xwe((te, ie) => {
      if (p.current !== null && !p.current.isComplete || f.current !== null) {
        g.current = ie;
        return;
      }
      W(te, ie);
    }, [W]),
    G = Xwe((te, ie) => {
      if (S.current = ie, b.current && (clearTimeout(b.current), b.current = null), ie.length > t7a) {
        K(te, ie);
        return;
      }
      $(), k.current = !0, te.commands.setContent(ie, {
        contentType: "markdown"
      }), te.commands.setTextSelection(0), w.current = sot(te), k.current = !1;
    }, [$, K]),
    Y = Xwe(te => {
      j && G(j, JBa(te));
    }, [j, G]),
    Q = Xwe(te => {
      if (!j) return;
      const ie = VVp(te);
      S.current += ie, G(j, S.current);
    }, [j, G]),
    X = Xwe(te => {
      j && j.commands.insertContent(te, {
        contentType: "markdown"
      });
    }, [j]),
    ee = Xwe(() => {
      $(), S.current = "";
    }, [$]);
  return {
    editor: j,
    getMarkdown: H,
    flushPendingMarkdownChange: O,
    setMarkdown: Y,
    appendMarkdown: Q,
    insertMarkdown: X,
    resetAccumulator: ee
  };
}
var pki,
  mki,
  YVp,
  XVp,
  QVp,
  e7a,
  ZVp,
  JVp,
  eKp,
  t7a,
  tKp = L({
    "useRichTextEditor.js"() {
      "use strict";

      E(), Dy(), YCn(), Azp(), U0e(), Goe(), fhk(), dGp(), Rzp(), whk(), Thk(), Pzp(), JKr(), Rhk(), xVp(), Fhk(), $hk(), Khk(), Xhk(), pki = "linkHref", mki = "linkLabel", YVp = /^\[`([^`]+)`\]\(((?:[^()]|\([^)]*\))+|[^)]+)\)/, XVp = P0.create({
        name: "codeLabelLink",
        addGlobalAttributes() {
          return [{
            types: ["code"],
            attributes: {
              [pki]: WVp(pki, "data-link-href"),
              [mki]: WVp(mki, "data-link-label")
            }
          }];
        },
        markdownTokenizer: {
          name: "codeLabelLink",
          level: "inline",
          start: "[`",
          tokenize: t => {
            const e = YVp.exec(t);
            if (!e) return;
            const [n, i, r] = e,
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
        parseMarkdown: (t, e) => e.applyMark("code", [{
          type: "text",
          text: t.text ?? ""
        }], {
          [pki]: t.href,
          [mki]: t.label
        })
      }), QVp = /&(?:(#\d+;)|(#x[0-9A-Fa-f]+;)|(\w+);?)/gi, e7a = 1114111, ZVp = /((?:^|\r?\n)[\t ]*[-+*][\t ]+\[[ xX]\][\t ]+[^\r\n]*)(?:\r?\n[\t ]*){2,}$/, JVp = /(^|[^~])~(?!~)/, eKp = P0.create({
        name: "literalSingleTilde",
        markdownTokenizer: {
          name: "literalSingleTilde",
          level: "inline",
          start: t => {
            const e = JVp.exec(t);
            return e ? e.index + e[1].length : -1;
          },
          tokenize: t => {
            if (!(!t.startsWith("~") || t.startsWith("~~"))) return {
              type: "text",
              raw: "~",
              text: "~"
            };
          }
        }
      }), t7a = 131072;
    }
  });
import { jsx as UGt, jsxs as nKp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as n7a, useMemo as fki, useEffect as i7a, useState as ipk, useCallback as rpk, useImperativeHandle as spk } from "./react-runtime/react/esm-index-production.js";
function opk(t) {
  return () => t.current;
}
function apk(t, e, n) {
  const i = Ywe.getState(t.state),
    r = i?.matches[i.currentIndex];
  return r?.from === e && r.to === n;
}
function _Yr({
  variant: t = "default",
  initialMarkdown: e,
  markdown: n,
  onMarkdownChange: i,
  editable: r = !0,
  isStreaming: s = !1,
  placeholder: o,
  extensions: a,
  plugins: l,
  debounceMs: c = 300,
  immediatelyRender: u,
  className: d,
  contentClassName: h,
  style: p,
  selectionTooltip: f,
  formattingToolbar: g,
  selectionScrollContainer: _,
  chunkedInitialRender: b = !1,
  onInitialRenderComplete: y,
  ref: S,
  ...k
}) {
  const w = n7a(!0),
    T = n7a(n),
    I = r && !s,
    A = g?.actions ?? g?.marks,
    P = g?.onUserFormattingAction,
    M = g !== void 0 && A?.length !== 0,
    N = n7a([]),
    O = fki(() => [rhk(opk(N))], []);
  i7a(() => () => {
    N.current = [];
  }, []);
  const U = fki(() => [...(a ?? []), ...O, ...(t === "page" ? [Kzp] : [])], [a, O, t]),
    {
      editor: j,
      getMarkdown: $,
      flushPendingMarkdownChange: H,
      setMarkdown: W,
      appendMarkdown: z,
      insertMarkdown: K,
      resetAccumulator: G
    } = KVp({
      initialMarkdown: e,
      extensions: U,
      plugins: l,
      editable: r && !s,
      onMarkdownChange: i,
      debounceMs: c,
      immediatelyRender: u,
      selectionScrollContainer: _,
      shouldRerenderOnTransaction: !!o || !!f || M,
      chunkedInitialRender: b,
      onInitialRenderComplete: y
    }),
    [Y, Q] = ipk(null),
    X = !!j?.schema.marks.link,
    ee = rpk(de => {
      const {
        selection: ue
      } = de.state;
      if (!(ue instanceof r_) || ue.empty) return !1;
      const pe = HBa(de);
      return Q({
        initialHref: pe?.href ?? ""
      }), !0;
    }, []),
    te = fki(() => M ? dhk({
      actions: A,
      onUserFormattingAction: P,
      openLinkEditor: X ? ee : null
    }) : [], [M, A, P, X, ee]),
    ie = fki(() => [...FBa(f?.actions ?? []), ...(I ? te : [])], [te, I, f?.actions]);
  UBa(ie), N.current = ie;
  const re = fki(() => {
    if (!(!M && !f)) return {
      ...f,
      ariaLabel: f?.ariaLabel ?? (I && M ? "Text formatting" : void 0),
      actions: ie,
      shouldShow: M ? de => !apk(de.editor, de.from, de.to) && (f?.shouldShow?.(de) ?? !0) : f?.shouldShow
    };
  }, [M, I, ie, f]);
  i7a(() => {
    I || Q(null);
  }, [I]);
  const se = I && Y && j ? UGt(Kdk, {
    initialHref: Y.initialHref,
    onSubmit: de => {
      if (Q(null), !j.isEditable) return;
      const {
        selection: ue
      } = j.state;
      if (!(ue instanceof r_) || ue.empty) return;
      const pe = HBa(j),
        me = pe?.from ?? ue.from,
        fe = pe?.to ?? ue.to,
        be = de.trim();
      j.view.focus(), oVp(j, P, () => {
        const ge = j.chain().setTextSelection({
          from: me,
          to: fe
        });
        return be ? ge.setLink({
          href: be
        }) : ge.unsetLink(), ge.setTextSelection(fe).run();
      });
    },
    onCancel: ({
      refocusEditor: de
    }) => {
      Q(null), de && j.view.focus();
    }
  }) : null;
  i7a(() => {
    if (w.current) {
      w.current = !1;
      return;
    }
    n !== void 0 && n !== T.current && (T.current = n, W(n));
  }, [n, W]), spk(S, () => ({
    getMarkdown: $,
    flushPendingMarkdownChange: H,
    setMarkdown: W,
    appendMarkdown: z,
    insertMarkdown: K,
    resetAccumulator: G,
    editor: j,
    focus: () => j?.commands.focus(),
    blur: () => j?.commands.blur(),
    getCursorPosition: () => {
      if (!j) return null;
      const {
        from: de,
        to: ue
      } = j.state.selection;
      return {
        from: de,
        to: ue
      };
    },
    setCursorPosition: (de, ue) => {
      j?.commands.setTextSelection({
        from: de,
        to: ue ?? de
      });
    },
    setSearchQuery: de => (j?.commands.setRichTextSearchQuery(de), j ? Uuk(j.state, de) : kFe),
    selectNextSearchResult: () => (j?.commands.selectNextRichTextSearchResult(), j ? eki(j.state) : kFe),
    selectPreviousSearchResult: () => (j?.commands.selectPreviousRichTextSearchResult(), j ? eki(j.state) : kFe),
    clearSearchQuery: () => (j?.commands.clearRichTextSearchQuery(), j ? eki(j.state) : kFe),
    getSearchResult: () => j ? eki(j.state) : kFe
  }), [j, $, H, W, z, K, G]);
  const oe = () => {
      if (!o || !(j?.isEmpty ?? !0)) return null;
      const ue = yr({
        rootClass: "ui-rich-text-editor__placeholder",
        stylexStyles: Fdk()
      });
      return UGt("div", {
        className: ue.className,
        style: ue.style,
        children: typeof o == "string" ? UGt("span", {
          children: o
        }) : o
      });
    },
    le = yr({
      rootClass: "ui-rich-text-editor",
      stylexStyles: Ldk({
        variant: t,
        interactive: I
      }),
      className: d,
      style: p
    }),
    ce = yr({
      rootClass: "ui-rich-text-editor__content",
      stylexStyles: Odk(),
      className: h
    }),
    ae = yn(Bdk());
  return UGt(Idk, {
    editor: j,
    isStreaming: s,
    editable: r,
    children: nKp("div", {
      className: le.className,
      style: le.style,
      "data-variant": t,
      "data-editable": I,
      "data-streaming": s,
      ...k,
      children: [nKp("div", {
        className: ce.className,
        style: ce.style,
        children: [oe(), UGt(Joa, {
          editor: j
        })]
      }), s && UGt("div", {
        className: ae.className,
        style: ae.style
      }), re ? UGt(iVp, {
        options: re,
        contentOverride: se
      }) : null]
    })
  });
}
var lpk = L({
  "RichTextEditor.js"() {
    "use strict";

    E(), Za(), wE(), U0e(), JKr(), Udk(), uki(), Wdk(), Xdk(), hhk(), $Ba(), tKp(), R0(), Zu();
  }
});
function cpk(t = {}) {
  const e = new WeakMap();
  return {
    name: "streaming",
    onInit: n => {
      e.set(n, !n.isEditable);
      const i = n.setEditable.bind(n);
      n.setEditable = (r, s) => {
        const o = e.get(n) ?? !1;
        i(r, s), e.set(n, !r), o && r && t.onStreamEnd?.(n);
      };
    },
    onDestroy: n => {
      e.delete(n);
    }
  };
}
var upk = L({
  "StreamingPlugin.js"() {
    "use strict";

    E();
  }
});
function r7a(t, e) {
  return e ? ["width", `${Math.max(e, t)}px`] : ["min-width", `${t}px`];
}
function iKp(t, e, n, i, r, s) {
  var o;
  let a = 0,
    l = !0,
    c = e.firstChild;
  const u = t.firstChild;
  if (u !== null) for (let h = 0, p = 0; h < u.childCount; h += 1) {
    const {
      colspan: f,
      colwidth: g
    } = u.child(h).attrs;
    for (let _ = 0; _ < f; _ += 1, p += 1) {
      const b = r === p ? s : g && g[_],
        y = b ? `${b}px` : "";
      if (a += b || i, b || (l = !1), c) {
        if (c.style.width !== y) {
          const [S, k] = r7a(i, b);
          c.style.setProperty(S, k);
        }
        c = c.nextSibling;
      } else {
        const S = document.createElement("col"),
          [k, w] = r7a(i, b);
        S.style.setProperty(k, w), e.appendChild(S);
      }
    }
  }
  for (; c;) {
    const h = c.nextSibling;
    (o = c.parentNode) == null || o.removeChild(c), c = h;
  }
  const d = t.attrs.style && typeof t.attrs.style == "string" && /\bwidth\s*:/i.test(t.attrs.style);
  l && !d ? (n.style.width = `${a}px`, n.style.minWidth = "") : (n.style.width = "", n.style.minWidth = `${a}px`);
}
function dpk(t, e, n, i) {
  let r = 0,
    s = !0;
  const o = [],
    a = t.firstChild;
  if (!a) return {};
  for (let d = 0, h = 0; d < a.childCount; d += 1) {
    const {
      colspan: p,
      colwidth: f
    } = a.child(d).attrs;
    for (let g = 0; g < p; g += 1, h += 1) {
      const _ = n === h ? i : f && f[g];
      r += _ || e, _ || (s = !1);
      const [b, y] = r7a(e, _);
      o.push(["col", {
        style: `${b}: ${y}`
      }]);
    }
  }
  const l = s ? `${r}px` : "",
    c = s ? "" : `${r}px`;
  return {
    colgroup: ["colgroup", {}, ...o],
    tableWidth: l,
    tableMinWidth: c
  };
}
function rKp(t, e) {
  return e ? t.createChecked(null, e) : t.createAndFill();
}
function hpk(t) {
  if (t.cached.tableNodeTypes) return t.cached.tableNodeTypes;
  const e = {};
  return Object.keys(t.nodes).forEach(n => {
    const i = t.nodes[n];
    i.spec.tableRole && (e[i.spec.tableRole] = i);
  }), t.cached.tableNodeTypes = e, e;
}
function ppk(t, e, n, i, r) {
  const s = hpk(t),
    o = [],
    a = [];
  for (let c = 0; c < n; c += 1) {
    const u = rKp(s.cell, r);
    if (u && a.push(u), i) {
      const d = rKp(s.header_cell, r);
      d && o.push(d);
    }
  }
  const l = [];
  for (let c = 0; c < e; c += 1) l.push(s.row.createChecked(null, i && c === 0 ? o : a));
  return s.table.createChecked(null, l);
}
function mpk(t) {
  return t instanceof CO;
}
function fpk(t) {
  return (t || "").replace(/\s+/g, " ").trim();
}
function sKp(t, e, n = {}) {
  var i;
  const r = (i = n.cellLineSeparator) != null ? i : aKp;
  if (!t || !t.content || t.content.length === 0) return "";
  const s = [];
  t.content.forEach(f => {
    const g = [];
    f.content && f.content.forEach(_ => {
      let b = "";
      _.content && Array.isArray(_.content) && _.content.length > 1 ? b = _.content.map(w => e.renderChildren(w)).join(r) : b = _.content ? e.renderChildren(_.content) : "";
      const y = fpk(b),
        S = _.type === "tableHeader";
      g.push({
        text: y,
        isHeader: S
      });
    }), s.push(g);
  });
  const o = s.reduce((f, g) => Math.max(f, g.length), 0);
  if (o === 0) return "";
  const a = new Array(o).fill(0);
  s.forEach(f => {
    var g;
    for (let _ = 0; _ < o; _ += 1) {
      const y = (((g = f[_]) == null ? void 0 : g.text) || "").length;
      y > a[_] && (a[_] = y), a[_] < 3 && (a[_] = 3);
    }
  });
  const l = (f, g) => f + " ".repeat(Math.max(0, g - f.length)),
    c = s[0],
    u = c.some(f => f.isHeader);
  let d = `
`;
  const h = new Array(o).fill(0).map((f, g) => u && c[g] && c[g].text || "");
  return d += `| ${h.map((f, g) => l(f, a[g])).join(" | ")} |
`, d += `| ${a.map(f => "-".repeat(Math.max(3, f))).join(" | ")} |
`, (u ? s.slice(1) : s).forEach(f => {
    d += `| ${new Array(o).fill(0).map((g, _) => l(f[_] && f[_].text || "", a[_])).join(" | ")} |
`;
  }), d;
}