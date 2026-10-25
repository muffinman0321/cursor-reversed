function N_s(t) {
  const e = ku();
  if (!Pc(e) || !e.isCollapsed()) return null;
  const n = e.anchor;
  if (n.type !== "text") return null;
  const i = n.getNode();
  if (!i.isSimpleText()) return null;
  const r = n.offset,
    s = i.getTextContent(),
    o = s,
    a = t.replaceableString.length,
    l = eZf(o, t.matchingString, a),
    c = o.lastIndexOf(t.replaceableString, r);
  if (c < 0) {
    const h = s.slice(0, r),
      p = eZf(h, t.matchingString, a),
      f = r - p;
    if (f < 0) return null;
    const g = f + t.replaceableString.length;
    let _;
    return f === 0 ? [_] = i.splitText(g) : [, _] = i.splitText(f, g), _;
  }
  const u = c + t.replaceableString.length;
  let d;
  return c === 0 ? [d] = i.splitText(u) : [, d] = i.splitText(c, u), d;
}
function Bk0(t, e) {
  let n = getComputedStyle(t);
  const i = n.position === "absolute",
    r = e ? /(auto|scroll|hidden)/ : /(auto|scroll)/;
  if (n.position === "fixed") return al().document.body;
  for (let s = t; s = s.parentElement;) if (n = getComputedStyle(s), !(i && n.position === "static") && r.test(n.overflow + n.overflowY + n.overflowX)) return s;
  return al().document.body;
}
function tZf(t, e) {
  const n = t.getBoundingClientRect(),
    i = e.getBoundingClientRect();
  return n.top > i.top && n.top < i.bottom;
}
function Uk0(t, e, n, i) {
  const [r] = RS(),
    s = al().ResizeObserver;
  jn(() => {
    if (e != null && t() != null) {
      const o = r.getRootElement(),
        a = o != null ? Bk0(o, !1) : al().document.body;
      let l = !1,
        c = tZf(e, a);
      const u = function () {
          l || (al().requestAnimationFrame(function () {
            n(), l = !1;
          }), l = !0);
          const h = tZf(e, a);
          h !== c && (c = h, i?.(h));
        },
        d = new s(n);
      al().addEventListener("resize", n), al().document.addEventListener("scroll", u, {
        capture: !0,
        passive: !0
      }), d.observe(e), Zn(() => {
        d.unobserve(e), al().removeEventListener("resize", n), al().document.removeEventListener("scroll", u);
      });
    }
  });
}
function jk0(t) {
  const [e, n] = Yt(null),
    [i, r] = Yt(0);
  jn(q_(() => t.resolution.match && t.resolution.match.matchingString, () => {
    n(0);
  }));
  const s = (u, d) => {
      t.editor.update(() => {
        const h = t.resolution.match != null && t.shouldSplitNodeWithQuery ? N_s(t.resolution.match) : null;
        t.onSelectOption(u, h, t.close, t.resolution.match ? t.resolution.match.matchingString : "", d);
      });
    },
    o = u => {
      n(u), r(i() + 1);
      const d = t.editor.getRootElement();
      d !== null && (d.setAttribute("aria-activedescendant", "typeahead-item-" + u), n(u));
    };
  jn(() => {
    Zn(() => {
      const u = t.editor.getRootElement();
      u !== null && u.removeAttribute("aria-activedescendant");
    });
  });
  const a = vt(() => t.options.filter(u => "type" in u && u.type !== "staticheading" && u.type !== "divider"));
  jn(() => {
    a() === null ? n(null) : e() === null && o(0);
  }), jn(() => {
    a().length <= (e() ?? 0) && e() !== 0 && o(0);
  }), jn(() => {
    Zn(() => IMe(t.editor.registerCommand(nIl, ({
      option: u
    }) => u.ref && u.ref.current != null ? (tIl(u.ref.current), !0) : !1, vR)));
  });
  const l = u => {
      if (a() !== null && a().length && e() !== null) {
        const d = e() !== a().length - 1 ? e() + 1 : 0;
        n(d);
        const h = a()[d];
        return h.ref != null && h.ref.current && t.editor.dispatchCommand(nIl, {
          index: d,
          option: h
        }), u.preventDefault(), u.stopImmediatePropagation(), !0;
      }
      return !1;
    },
    c = u => {
      if (a() !== null && a().length && e() !== null) {
        const d = e() !== 0 ? e() - 1 : a().length - 1;
        o(d);
        const h = a()[d];
        return h.ref != null && h.ref.current && tIl(h.ref.current), u.preventDefault(), u.stopImmediatePropagation(), !0;
      }
      return !1;
    };
  return jn(() => {
    const u = h => {
        h.ctrlKey && (h.key === "n" ? (h.preventDefault(), l(h)) : h.key === "p" && (h.preventDefault(), c(h)));
      },
      d = t.editor.getRootElement();
    d && (d.addEventListener("keydown", u, !0), Zn(() => {
      d.removeEventListener("keydown", u, !0);
    }));
  }), jn(() => {
    Zn(IMe(t.editor.registerCommand(xot, l, rCe), t.editor.registerCommand(Iot, c, rCe), t.editor.registerCommand(fqe, u => {
      const d = u;
      return d.preventDefault(), d.stopImmediatePropagation(), t.close(), !0;
    }, vR), t.editor.registerCommand(Aot, u => {
      const d = u;
      return a() === null || e === null || a()[e()] == null ? !1 : (d.preventDefault(), d.stopImmediatePropagation(), s(a()[e()], d), !0);
    }, vR), t.editor.registerCommand(mqe, u => a() === null || e === null || a()[e()] == null ? !1 : (u !== null && (u.preventDefault(), u.stopImmediatePropagation()), s(a()[e()], u), !0), rCe)));
  }), Ie(t.menuRenderFn, {
    get options() {
      return t.options;
    },
    get selectedIndex() {
      return e();
    },
    selectOptionAndCleanUp: s,
    setHighlightedIndex: o,
    get anchorElementRef() {
      return t.anchorElementRef;
    },
    get matchingString() {
      return t.resolution.match ? t.resolution.match.matchingString : null;
    },
    get match() {
      return t.resolution.match;
    }
  });
}
function $k0(t, e, n, i) {
  const [r] = RS();
  let s = Ut.document.createElement("div");
  const o = () => {
    const l = r.getRootElement(),
      c = s,
      u = c.firstChild;
    if (l !== null && t() !== null) {
      const {
          left: d,
          top: h,
          width: p,
          height: f
        } = t().getRect(),
        g = bE().querySelector(".monaco-workbench");
      let _ = h + window.pageYOffset,
        b = d + window.pageXOffset;
      if (g) {
        const y = g.getBoundingClientRect();
        _ = h - y.top, b = d - y.left;
      }
      if (c.style.top = `${_}px`, c.style.left = `${b}px`, c.style.height = `${f}px`, c.style.width = `${p}px`, u !== null) {
        const y = u.getBoundingClientRect(),
          S = y.height,
          k = y.width,
          w = l.getBoundingClientRect();
        if (d + k > w.right) {
          if (g) {
            const I = g.getBoundingClientRect();
            b = d - k - I.left;
          } else b = d - k + window.pageXOffset;
          c.style.left = `${b}px`;
        }
        const T = 10;
        if ((h + S > window.innerHeight || h + S > w.bottom) && h - w.top > S) {
          if (g) {
            const I = g.getBoundingClientRect();
            _ = h - S - (f + T) - I.top;
          } else _ = h - S + window.pageYOffset - (f + T);
          c.style.top = `${_}px`;
        }
      }
      c.isConnected || (n != null && (c.className = n), c.setAttribute("aria-label", "Typeahead menu"), c.setAttribute("id", "typeahead-menu"), c.setAttribute("role", "listbox"), c.style.display = "block", c.style.position = "absolute", (i ?? bE().querySelector(".monaco-workbench") ?? al().document.body).append(c)), s = c, l.setAttribute("aria-controls", "typeahead-menu");
    }
  };
  return jn(() => {
    const l = r.getRootElement();
    t() !== null && (o(), Zn(() => {
      l !== null && l.removeAttribute("aria-controls");
      const c = s;
      c !== null && c.isConnected && c.remove();
    }));
  }), Uk0(t, s, o, l => {
    t() !== null && (l || e(null));
  }), {
    get current() {
      return s;
    }
  };
}
var tIl,
  nIl,
  L_s = L({
    "LexicalMenu.js"() {
      "use strict";

      E(), ut(), _i(), qn(), Ns(), AX(), UA(), ix(), tIl = t => {
        const e = al().document.getElementById("typeahead-menu");
        if (!e) return;
        const n = e.getBoundingClientRect();
        n.top + n.height > al().innerHeight && e.scrollIntoView({
          block: "center"
        }), n.top < 0 && e.scrollIntoView({
          block: "center"
        }), t.scrollIntoView({
          block: "nearest"
        });
      }, nIl = Ud("SCROLL_TYPEAHEAD_OPTION_INTO_VIEW_COMMAND");
    }
  }),
  Hk0 = L({
    "LexicalContextMenuPlugin.js"() {
      "use strict";

      E(), L_s();
    }
  });
function iIl(t) {
  const e = () => (() => {
    var n = nZf();
    return n.style.setProperty("border", "1px solid #f00"), n.style.setProperty("color", "#f00"), n.style.setProperty("padding", "8px"), n;
  })();
  return Ie(js1, {
    get fallback() {
      return t.onError || e;
    },
    get children() {
      return t.children;
    }
  });
}
var nZf,
  rIl = L({
    "LexicalErrorBoundary.js"() {
      "use strict";

      E(), ut(), ut(), _i(), nZf = Ct("<div>An error was thrown.");
    }
  });
function Wk0(t) {
  t = p1({
    ignoreSelectionChange: !1,
    ignoreHistoryMergeTagChange: !0
  }, t);
  const [e] = RS();
  return jn(() => {
    t.onChange && Zn(e.registerUpdateListener(({
      editorState: n,
      dirtyElements: i,
      dirtyLeaves: r,
      prevEditorState: s,
      tags: o
    }) => {
      t.ignoreSelectionChange && i.size === 0 && r.size === 0 || t.ignoreHistoryMergeTagChange && o.has("history-merge") || s.isEmpty() || t.onChange(n, o, e);
    }));
  }), null;
}
var iZf = L({
  "LexicalOnChangePlugin.js"() {
    "use strict";

    E(), _i(), ix();
  }
});
function Gk0(t) {
  const [e] = RS(),
    n = vt(() => t(e));
  let i = n().initialValueFn();
  const [r, s] = Yt(i);
  return jn(() => {
    const {
        initialValueFn: o,
        subscribe: a
      } = n(),
      l = o();
    i !== l && (i = l, s(() => l)), Zn(a(c => {
      i = c, s(() => c);
    }));
  }), r;
}
var rZf = L({
  "useLexicalSubscription.js"() {
    "use strict";

    E(), ix(), _i();
  }
});
function qk0(t) {
  return {
    initialValueFn: () => t.isEditable(),
    subscribe: e => t.registerEditableListener(e)
  };
}
function sZf() {
  return Gk0(qk0);
}
var oZf = L({
  "useLexicalEditable.js"() {
    "use strict";

    E(), rZf();
  }
});
function zk0(t, e = !0) {
  if (t) return !1;
  let n = Vk0();
  return e && (n = n.trim()), n === "";
}
function Vk0() {
  return fg().getTextContent();
}
function Kk0(t) {
  if (!zk0(t, !1)) return !1;
  const n = fg().getChildren(),
    i = n.length;
  if (i > 1) return !1;
  for (let r = 0; r < i; r++) {
    const s = n[r];
    if (CM(s)) return !1;
    if (Kc(s)) {
      if (!SCt(s) || s.__indent !== 0) return !1;
      const o = s.getChildren(),
        a = o.length;
      for (let l = 0; l < a; l++) {
        const c = o[r];
        if (!Au(c)) return !1;
      }
    }
  }
  return !0;
}
function Yk0(t) {
  return () => Kk0(t);
}
var sIl = L({
  "api.js"() {
    "use strict";

    E(), UA();
  }
});
function aZf(t) {
  return t.getEditorState().read(Yk0(t.isComposing()));
}
function lZf(t) {
  const [e, n] = Yt(aZf(t));
  return tu(() => {
    function i() {
      const r = aZf(t);
      n(r);
    }
    i(), Zn(IMe(t.registerUpdateListener(() => {
      i();
    }), t.registerEditableListener(() => {
      i();
    })));
  }), e;
}
var cZf = L({
  "useCanShowPlaceholder.js"() {
    "use strict";

    E(), sIl(), AX(), _i();
  }
});
function uZf(t, e) {
  const [n, i] = Yt(t.getDecorators());
  return Zn(t.registerDecoratorListener(r => {
    i(r);
  })), tu(() => {
    i(t.getDecorators());
  }), vt(() => {
    const r = [],
      s = Object.keys(n());
    for (let o = 0; o < s.length; o++) {
      const a = s[o],
        l = Ie(e, {
          onError: (u, d) => t._onError(u),
          get children() {
            return Ie($s1, {
              fallback: null,
              get children() {
                return n()[a];
              }
            });
          }
        }),
        c = t.getElementByKey(a);
      c !== null && r.push(Ie(Rxn, {
        mount: c,
        children: l
      }));
    }
    return r;
  });
}
var dZf = L({
  "useDecorators.js"() {
    "use strict";

    E(), ut(), _i(), ut();
  }
});
function Xk0(t, e) {
  const n = e.body ? e.body.childNodes : [];
  let i = [];
  for (let r = 0; r < n.length; r++) {
    const s = n[r];
    if (!oIl.has(s.nodeName)) {
      const o = pZf(s, t);
      o !== null && (i = i.concat(o));
    }
  }
  return i;
}
function Qk0(t, e) {
  if (typeof document > "u" || typeof window > "u") throw new Error("To use $generateHtmlFromNodes in headless mode please initialize a headless browser implementation such as JSDom before calling this function.");
  const n = document.createElement("div"),
    r = fg().getChildren(),
    s = e != null ? k_s(e) : void 0;
  for (let o = 0; o < r.length; o++) {
    const a = r[o];
    hZf(t, a, n, e, s);
  }
  return n.innerHTML;
}
function hZf(t, e, n, i = null, r) {
  const s = i == null ? null : r ?? k_s(i);
  let o = s != null ? s(e) : !0;
  const a = Kc(e) && e.excludeFromCopy("html");
  let l = e;
  if (i !== null) {
    let p = dQf(e);
    p = Au(p) && i != null ? hQf(i, p, o) : p, l = p;
  }
  const c = Kc(l) ? l.getChildren() : [],
    {
      element: u,
      after: d
    } = l.exportDOM(t);
  if (!u) return !1;
  const h = document.createDocumentFragment();
  for (let p = 0; p < c.length; p++) {
    const f = c[p],
      g = hZf(t, f, h, i, s ?? void 0);
    !o && Kc(e) && g && e.extractWithChild(f, i, "html") && (o = !0);
  }
  if (o && !a) {
    if (u.append(h), n.append(u), d) {
      const p = d.call(l, u);
      p && u.replaceWith(p);
    }
  } else n.append(h);
  return o;
}
function Zk0(t, e) {
  const {
      nodeName: n
    } = t,
    i = e._htmlConversions.get(n.toLowerCase());
  let r = null;
  if (i !== void 0) for (const s of i) {
    const o = s(t);
    o !== null && (r === null || r.priority < o.priority) && (r = o);
  }
  return r !== null ? r.conversion : null;
}
function pZf(t, e, n = new Map(), i) {
  let r = [];
  if (oIl.has(t.nodeName)) return r;
  let s = null;
  const o = Zk0(t, e),
    a = o ? o(t) : null;
  let l = null;
  if (a !== null) {
    l = a.after;
    const d = a.node;
    if (s = Array.isArray(d) ? d[d.length - 1] : d, s !== null) {
      for (const [, h] of n) if (s = h(s, i), !s) break;
      s && r.push(...(Array.isArray(d) ? d : [s]));
    }
    a.forChild != null && n.set(t.nodeName, a.forChild);
  }
  const c = t.childNodes;
  let u = [];
  for (let d = 0; d < c.length; d++) u.push(...pZf(c[d], e, new Map(n), s));
  return l != null && (u = l(u)), s == null ? r = r.concat(u) : Kc(s) && s.append(...u), r;
}
var oIl,
  Jk0 = L({
    "api.js"() {
      "use strict";

      E(), OMi(), UA(), oIl = new Set(["STYLE", "SCRIPT"]);
    }
  });
function aIl(t) {
  const e = ku();
  return e == null && Tf(!1, "Expected valid LexicalSelection"), Pc(e) && e.isCollapsed() || e.getNodes().length === 0 ? "" : Qk0(t, e);
}
function mZf(t) {
  const e = ku();
  return e == null && Tf(!1, "Expected valid LexicalSelection"), Pc(e) && e.isCollapsed() || e.getNodes().length === 0 ? null : JSON.stringify(i00(t, e));
}
function fZf(t, e) {
  const n = t.getData("text/plain") || t.getData("text/uri-list");
  n != null && e.insertRawText(n);
}
function gZf(t, e, n) {
  const i = t.getData("application/x-lexical-editor");
  if (i) try {
    const o = JSON.parse(i);
    if (o.namespace === n._config.namespace && Array.isArray(o.nodes)) {
      const a = _Zf(o.nodes);
      return lIl(n, a, e);
    }
  } catch {}
  const r = t.getData("text/html");
  if (r) try {
    const o = ioe.sanitize(r, {
        RETURN_DOM: !0
      }),
      a = document.implementation.createHTMLDocument(""),
      l = Array.from(o.childNodes).map(p => a.importNode(p, !0));
    a.body.replaceChildren(...l);
    const c = Xk0(n, a),
      u = a.body?.textContent ?? "",
      h = (a.body?.innerHTML ?? "").match(/(\s+)$/);
    if (h && !u.endsWith(h[1])) {
      const p = tS(h[1]);
      c.push(p);
    }
    return lIl(n, c, e);
  } catch (o) {
    console.error(o);
  }
  const s = t.getData("text/plain") || t.getData("text/uri-list");
  if (s != null) if (Pc(e)) {
    const o = s.split(/(\r?\n|\t)/),
      a = o.length;
    for (let l = 0; l < a; l++) {
      const c = o[l];
      c === `
` || c === `\r
` ? e.insertParagraph() : c === "	" ? e.insertNodes([ppe()]) : e.insertText(c);
    }
  } else e.insertRawText(s);
}
function lIl(t, e, n) {
  const i = Pc(n);
  if ((hqt(n) || i && rct(n.anchor.getNode(), s => iPe(s)) !== null && rct(n.focus.getNode(), s => iPe(s)) !== null) && e.length === 1 && U0i(e[0])) {
    t00(e, n, !1, t);
    return;
  }
  e00(e, n);
}
function e00(t, e) {
  const n = [];
  let i = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r],
      o = iU(s);
    if (o || CM(s) && s.isInline() || Kc(s) && s.isInline() || Au(s) || s.isParentRequired()) {
      if (i === null && (i = s.createParentElementNode(), n.push(i), o)) continue;
      i !== null && i.append(s);
    } else n.push(s), i = null;
  }
  if (Pc(e)) e.insertNodes(n);else if (hqt(e)) {
    const r = e.anchor.getNode();
    iPe(r) || Tf(!1, "Expected Grid Cell in Grid Selection"), r.append(...n);
  }
}
function t00(t, e, n, i) {
  (t.length !== 1 || !U0i(t[0])) && Tf(!1, "$mergeGridNodesStrategy: Expected Grid insertion.");
  const r = t[0],
    s = r.getChildren(),
    o = r.getFirstChildOrThrow().getChildrenSize(),
    a = r.getChildrenSize(),
    l = rct(e.anchor.getNode(), I => iPe(I)),
    c = l && rct(l, I => fqt(I)),
    u = c && rct(c, I => U0i(I));
  (!iPe(l) || !fqt(c) || !U0i(u)) && Tf(!1, "$mergeGridNodesStrategy: Expected selection to be inside of a Grid.");
  const d = c.getIndexWithinParent(),
    h = Math.min(u.getChildrenSize() - 1, d + a - 1),
    p = l.getIndexWithinParent(),
    f = Math.min(c.getChildrenSize() - 1, p + o - 1),
    g = Math.min(p, f),
    _ = Math.min(d, h),
    b = Math.max(p, f),
    y = Math.max(d, h),
    S = u.getChildren();
  let k = 0,
    w,
    T;
  for (let I = _; I <= y; I++) {
    const A = S[I];
    fqt(A) || Tf(!1, "getNodes: expected to find GridRowNode");
    const P = s[k];
    fqt(P) || Tf(!1, "getNodes: expected to find GridRowNode");
    const M = A.getChildren(),
      N = P.getChildren();
    let O = 0;
    for (let U = g; U <= b; U++) {
      const j = M[U];
      iPe(j) || Tf(!1, "getNodes: expected to find GridCellNode");
      const $ = N[O];
      iPe($) || Tf(!1, "getNodes: expected to find GridCellNode"), I === _ && U === g ? w = j.getKey() : I === y && U === b && (T = j.getKey());
      const H = j.getChildren();
      $.getChildren().forEach(W => {
        Au(W) && TM().append(W), j.append(W);
      }), H.forEach(W => W.remove()), O++;
    }
    k++;
  }
  if (w && T) {
    const I = __k();
    I.set(u.getKey(), w, T), rbe(I), i.dispatchCommand(q0i, void 0);
  }
}
function n00(t) {
  const e = t.exportJSON(),
    n = t.constructor;
  e.type !== n.getType() && Tf(!1, "LexicalNode: Node %s does not implement .exportJSON().", n.name);
  const i = e.children;
  return Kc(t) && (Array.isArray(i) || Tf(!1, "LexicalNode: Node %s is an element but .exportJSON() does not have a children array.", n.name)), e;
}
function vZf(t, e, n, i = [], r) {
  const s = e == null ? null : r ?? k_s(e);
  let o = s != null ? s(n) : !0;
  const a = Kc(n) && n.excludeFromCopy("html");
  let l = n;
  if (e !== null) {
    let d = dQf(n);
    d = Au(d) && e != null ? hQf(e, d, o) : d, l = d;
  }
  const c = Kc(l) ? l.getChildren() : [],
    u = n00(l);
  if (Au(l)) {
    const d = l.__text;
    d.length > 0 ? u.text = d : o = !1;
  }
  for (let d = 0; d < c.length; d++) {
    const h = c[d],
      p = vZf(t, e, h, u.children, s ?? void 0);
    !o && Kc(n) && p && n.extractWithChild(h, e, "clone") && (o = !0);
  }
  if (o && !a) i.push(u);else if (Array.isArray(u.children)) for (let d = 0; d < u.children.length; d++) {
    const h = u.children[d];
    i.push(h);
  }
  return o;
}
function i00(t, e) {
  const n = [],
    r = fg().getChildren(),
    s = e != null ? k_s(e) : void 0;
  for (let o = 0; o < r.length; o++) {
    const a = r[o];
    vZf(t, e, a, n, s);
  }
  return {
    namespace: t._config.namespace,
    nodes: n
  };
}
function _Zf(t) {
  const e = [];
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      r = T_k(i);
    Au(r) && ck0(r), e.push(r);
  }
  return e;
}
async function r00(t, e) {
  if (vXt !== null) return !1;
  if (e !== null) return new Promise((o, a) => {
    t.update(() => {
      o(bZf(t, e));
    });
  });
  const n = t.getRootElement(),
    i = document.getSelection();
  if (n === null || i === null) return !1;
  const r = document.createElement("span");
  r.style.cssText = "position: fixed; top: -1000px;", r.append(document.createTextNode("#")), n.append(r);
  const s = new Range();
  return s.setStart(r, 0), s.setEnd(r, 1), i.removeAllRanges(), i.addRange(s), new Promise((o, a) => {
    const l = t.registerCommand(yqt, c => (c instanceof ClipboardEvent && (l(), vXt !== null && (window.clearTimeout(vXt), vXt = null), o(bZf(t, c))), !0), rCe);
    vXt = window.setTimeout(() => {
      l(), vXt = null, o(!1);
    }, yZf), document.execCommand("copy"), r.remove();
  });
}
function bZf(t, e) {
  const n = window.getSelection();
  if (!n) return !1;
  const i = n.anchorNode,
    r = n.focusNode;
  if (i !== null && r !== null && !M0i(t, i, r)) return !1;
  e.preventDefault();
  const s = e.clipboardData,
    o = ku();
  if (s === null || o === null) return !1;
  const a = aIl(t),
    l = mZf(t);
  let c = "";
  return o !== null && (c = o.getTextContent()), a !== null && s.setData("text/html", a), l !== null && s.setData("application/x-lexical-editor", l), s.setData("text/plain", c), !0;
}
var yZf,
  vXt,
  SZf = L({
    "clipboard.js"() {
      "use strict";

      E(), Jk0(), OMi(), AX(), UA(), KJp(), Iyt(), yZf = 50, vXt = null;
    }
  }),
  kZf = L({
    "api.js"() {
      "use strict";

      E(), SZf();
    }
  });
function wZf(t, e) {
  e.update(() => {
    const n = t instanceof KeyboardEvent ? null : t.clipboardData,
      i = ku();
    if (i !== null && n != null) {
      t.preventDefault();
      const r = aIl(e);
      r !== null && n.setData("text/html", r), n.setData("text/plain", i.getTextContent());
    }
  });
}
function s00(t, e) {
  t.preventDefault(), e.update(() => {
    const n = ku(),
      i = t instanceof InputEvent || t instanceof KeyboardEvent ? null : t.clipboardData;
    i != null && Pc(n) && fZf(i, n);
  }, {
    tag: "paste"
  });
}
function o00(t, e) {
  wZf(t, e), e.update(() => {
    const n = ku();
    Pc(n) && n.removeText();
  });
}
function a00(t) {
  return IMe(t.registerCommand(rPe, n => {
    const i = ku();
    return Pc(i) ? (i.deleteCharacter(n), !0) : !1;
  }, mb), t.registerCommand(Tot, n => {
    const i = ku();
    return Pc(i) ? (i.deleteWord(n), !0) : !1;
  }, mb), t.registerCommand(ECt, n => {
    const i = ku();
    return Pc(i) ? (i.deleteLine(n), !0) : !1;
  }, mb), t.registerCommand(CCt, n => {
    const i = ku();
    if (!Pc(i)) return !1;
    if (typeof n == "string") i.insertText(n);else {
      const r = n.dataTransfer;
      if (r != null) fZf(r, i);else {
        const s = n.data;
        s && i.insertText(s);
      }
    }
    return !0;
  }, mb), t.registerCommand(z0i, () => {
    const n = ku();
    return Pc(n) ? (n.removeText(), !0) : !1;
  }, mb), t.registerCommand(Cot, n => {
    const i = ku();
    return Pc(i) ? (i.insertLineBreak(n), !0) : !1;
  }, mb), t.registerCommand(bqt, () => {
    const n = ku();
    return Pc(n) ? (n.insertLineBreak(), !0) : !1;
  }, mb), t.registerCommand(K0i, n => {
    const i = ku();
    if (!Pc(i)) return !1;
    const r = n,
      s = r.shiftKey;
    return w_s(i, !0) ? (r.preventDefault(), C_s(i, s, !0), !0) : (uQf(fg(), i) && i.getNodes().at(0)?.selectPrevious(), !1);
  }, mb), t.registerCommand(V0i, n => {
    const i = ku();
    if (!Pc(i)) return !1;
    const r = n,
      s = r.shiftKey;
    return w_s(i, !1) ? (r.preventDefault(), C_s(i, s, !1), !0) : (uQf(fg(), i) && i.getNodes().at(i.getNodes().length - 1)?.selectNext(), !1);
  }, mb), t.registerCommand(Wja, n => {
    if (!ibe) return !1;
    const i = ku();
    if (!Pc(i)) return !1;
    const s = fg().getFirstDescendant();
    return s !== null && Au(s) && s.isToken() ? (n.preventDefault(), s.selectPrevious(0, 0), !0) : !1;
  }, mb), t.registerCommand(Hja, n => {
    if (!ibe) return !1;
    const i = ku();
    if (!Pc(i)) return !1;
    const s = fg().getLastDescendant();
    return s !== null && Au(s) && s.isToken() ? (n.preventDefault(), s.selectNext(), !0) : !1;
  }, mb), t.registerCommand(YEn, n => {
    const i = ku();
    return Pc(i) ? (n.preventDefault(), t.dispatchCommand(rPe, !0)) : !1;
  }, mb), t.registerCommand(Y0i, n => {
    const i = ku();
    return Pc(i) ? (n.preventDefault(), t.dispatchCommand(rPe, !1)) : !1;
  }, mb), t.registerCommand(mqe, n => {
    const i = ku();
    if (!Pc(i)) return !1;
    if (n !== null) {
      if ((UEn || BEn || jEn) && uqt) return !1;
      n.preventDefault();
    }
    return t.dispatchCommand(Cot, !1);
  }, mb), t.registerCommand(yqt, n => {
    const i = ku();
    return Pc(i) ? (wZf(n, t), !0) : !1;
  }, mb), t.registerCommand(Sqt, n => {
    const i = ku();
    return Pc(i) ? (o00(n, t), !0) : !1;
  }, mb), t.registerCommand(TCt, n => {
    const i = ku();
    return Pc(i) ? (s00(n, t), !0) : !1;
  }, mb), t.registerCommand(XEn, n => {
    const i = ku();
    return Pc(i) ? (n.preventDefault(), !0) : !1;
  }, mb), t.registerCommand(EQr, n => {
    const i = ku();
    return Pc(i) ? (n.preventDefault(), !0) : !1;
  }, mb));
}
var l00 = L({
  "api.js"() {
    "use strict";

    E(), kZf(), OMi(), AX(), UA(), QUa(), S_s();
  }
});
function c00(t) {
  srs || Zn(IMe(a00(t)));
}
var u00 = L({
  "usePlainTextSetup.js"() {
    "use strict";

    E(), _i(), l00(), AX(), ut();
  }
});
function CZf(t) {
  const [e] = RS(),
    n = uZf(e, t.errorBoundary);
  return c00(e), [Kr(() => t.contentEditable), Ie(d00, {
    get content() {
      return t.placeholder;
    }
  }), n];
}
function d00(t) {
  const [e] = RS(),
    n = lZf(e),
    i = sZf(),
    r = vt(() => t.content);
  return Ie(Bt, {
    get when() {
      return n();
    },
    get children() {
      return Ie(Bt, {
        get when() {
          return typeof r() == "function";
        },
        get fallback() {
          return r();
        },
        get children() {
          return ws(() => r()(i()));
        }
      });
    }
  });
}
var TZf = L({
    "LexicalPlainTextPlugin.js"() {
      "use strict";

      E(), ut(), ut(), ix(), oZf(), cZf(), dZf(), u00(), _i();
    }
  }),
  h00 = L({
    "LexicalAutoFocusPlugin.js"() {
      "use strict";

      E(), ix(), _i();
    }
  }),
  EZf = L({
    "LexicalDecoratorBlockNode.js"() {
      "use strict";

      E(), UA();
    }
  });
function IZf(t, e) {
  return t.getEditorState().read(() => {
    const n = wP(e);
    return n === null ? !1 : n.isSelected();
  });
}
function p00(t) {
  const [e] = RS(),
    [n, i] = Yt(IZf(e, t));
  return tu(() => {
    let o = !0;
    const a = e.registerUpdateListener(() => {
      o && i(IZf(e, t));
    });
    Zn(() => {
      o = !1, a();
    });
  }), [n, o => {
    e.update(() => {
      let a = ku();
      upe(a) || (a = uja(), rbe(a)), o ? a.add(t) : a.delete(t);
    });
  }, () => {
    e.update(() => {
      const o = ku();
      upe(o) && o.clear();
    });
  }];
}
var cIl = L({
    "useLexicalNodeSelection.js"() {
      "use strict";

      E(), ix(), UA(), _i();
    }
  }),
  m00 = L({
    "LexicalBlockWithAlignableContents.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), UA(), ix(), EZf(), cIl(), AX(), _i();
    }
  }),
  f00 = L({
    "api.js"() {
      "use strict";

      E(), UA();
    }
  }),
  xZf = L({
    "utils.js"() {
      "use strict";

      E();
    }
  }),
  g00 = L({
    "useCharacterLimit.js"() {
      "use strict";

      E(), UA(), f00(), sIl(), AX(), xZf(), _i();
    }
  }),
  v00 = L({
    "LexicalCharacterLimitPlugin.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ix(), g00(), _i();
    }
  });
function NMn(t, e, ...n) {
  if (!t) throw new Error(e);
}
function AZf(t, e, n) {
  const i = [],
    r = [],
    s = e.list,
    o = s ? s.listitem : void 0;
  let a;
  if (s && s.nested && (a = s.nested.listitem), o !== void 0) {
    const l = o.split(" ");
    i.push(...l);
  }
  if (s) {
    const l = n.getParent(),
      c = ZS(l) && l.getListType() === "check",
      u = n.getChecked();
    (!c || u) && r.push(s.listitemUnchecked), (!c || !u) && r.push(s.listitemChecked), c && i.push(u ? s.listitemChecked : s.listitemUnchecked);
  }
  if (a !== void 0) {
    const l = a.split(" ");
    n.getChildren().some(c => ZS(c)) ? i.push(...l) : r.push(...l);
  }
  r.length > 0 && fQf(t, ...r), i.length > 0 && HEl(t, ...i);
}
function RZf(t, e, n, i) {
  ZS(e.getFirstChild()) ? (t.removeAttribute("role"), t.removeAttribute("tabIndex"), t.removeAttribute("aria-checked")) : (t.setAttribute("role", "checkbox"), t.setAttribute("tabIndex", "-1"), (!n || e.__checked !== n.__checked) && t.setAttribute("aria-checked", e.getChecked() ? "true" : "false"));
}
function _00(t) {
  const e = gXt(t) && t.getAttribute("aria-checked") === "true";
  return {
    node: MMe(e)
  };
}
function MMe(t) {
  return nPe(new act(void 0, t));
}
function jA(t) {
  return t instanceof act;
}
function PZf(t, e, n) {
  const i = [],
    r = [],
    s = e.list;
  if (s !== void 0) {
    const o = s[`${n.__tag}Depth`] || [],
      a = y00(n) - 1,
      l = a % o.length,
      c = o[l],
      u = s[n.__tag];
    let d;
    const h = s.nested;
    if (h !== void 0 && h.list && (d = h.list), u !== void 0 && i.push(u), c !== void 0) {
      const p = c.split(" ");
      i.push(...p);
      for (let f = 0; f < o.length; f++) f !== l && r.push(n.__tag + f);
    }
    if (d !== void 0) {
      const p = d.split(" ");
      a > 1 ? i.push(...p) : r.push(...p);
    }
  }
  r.length > 0 && fQf(t, ...r), i.length > 0 && HEl(t, ...i);
}
function b00(t) {
  const e = [];
  for (let n = 0; n < t.length; n++) {
    const i = t[n];
    if (jA(i)) {
      e.push(i);
      const r = i.getChildren();
      r.length > 1 && r.forEach(s => {
        ZS(s) && e.push(NZf(s));
      });
    } else e.push(NZf(i));
  }
  return e;
}
function MZf(t) {
  const e = t.nodeName.toLowerCase();
  let n = null;
  if (e === "ol") {
    const i = t.start;
    n = dme("number", i);
  } else e === "ul" && (gXt(t) && t.getAttribute("__lexicallisttype") === "check" ? n = dme("check") : n = dme("bullet"));
  return {
    after: b00,
    node: n
  };
}
function dme(t, e = 1) {
  return nPe(new ixt(t, e));
}
function ZS(t) {
  return t instanceof ixt;
}
function y00(t) {
  let e = 1,
    n = t.getParent();
  for (; n != null;) {
    if (jA(n)) {
      const i = n.getParent();
      if (ZS(i)) {
        e++, n = i.getParent();
        continue;
      }
      NMn(!1, "A ListItemNode must have a ListNode for a parent.");
    }
    return e;
  }
  return e;
}
function uIl(t) {
  let e = t.getParent();
  ZS(e) || NMn(!1, "A ListItemNode must have a ListNode for a parent.");
  let n = e;
  for (; n !== null;) n = n.getParent(), ZS(n) && (e = n);
  return e;
}
function DZf(t) {
  let e = [];
  const n = t.getChildren().filter(jA);
  for (let i = 0; i < n.length; i++) {
    const r = n[i],
      s = r.getFirstChild();
    ZS(s) ? e = e.concat(DZf(s)) : e.push(r);
  }
  return e;
}
function TVe(t) {
  return jA(t) && ZS(t.getFirstChild());
}
function S00(t) {
  let e = t;
  for (; e.getNextSibling() == null && e.getPreviousSibling() == null;) {
    const n = e.getParent();
    if (n == null || !(jA(e) || ZS(e))) break;
    e = n;
  }
  e.remove();
}
function NZf(t) {
  return MMe().append(t);
}
function LZf(t, e) {
  return jA(t) && (e.length === 0 || e.length === 1 && t.is(e[0]) && t.getChildrenSize() === 0);
}
function k00(t) {
  const e = t.getParent();
  let n = 1;
  e != null && (ZS(e) ? n = e.getStart() : NMn(!1, "$getListItemValue: list node is not parent of list item node"));
  const i = t.getPreviousSiblings();
  for (let r = 0; r < i.length; r++) {
    const s = i[r];
    jA(s) && !ZS(s.getFirstChild()) && n++;
  }
  return n;
}
function dIl(t, e) {
  t.update(() => {
    const n = ku();
    if (Pc(n) || hqt(n)) {
      const i = n.getNodes(),
        s = n.anchor.getNode(),
        o = s.getParent();
      if (LZf(s, i)) {
        const a = dme(e);
        if (hpe(o)) {
          s.replace(a);
          const l = MMe();
          Kc(s) && (l.setFormat(s.getFormatType()), l.setIndent(s.getIndent())), a.append(l);
        } else if (jA(s)) {
          const l = s.getParentOrThrow();
          _Xt(a, l.getChildren()), l.replace(a);
        }
        return;
      } else {
        const a = new Set();
        for (let l = 0; l < i.length; l++) {
          const c = i[l];
          if (Kc(c) && c.isEmpty() && !a.has(c.getKey())) {
            OZf(c, e);
            continue;
          }
          if (fja(c)) {
            let u = c.getParent();
            for (; u != null;) {
              const d = u.getKey();
              if (ZS(u)) {
                if (!a.has(d)) {
                  const h = dme(e);
                  _Xt(h, u.getChildren()), u.replace(h), hme(h), a.add(d);
                }
                break;
              } else {
                const h = u.getParent();
                if (hpe(h) && !a.has(d)) {
                  a.add(d), OZf(u, e);
                  break;
                }
                u = h;
              }
            }
          }
        }
      }
    }
  });
}
function _Xt(t, e) {
  t.splice(t.getChildrenSize(), 0, e);
}
function OZf(t, e) {
  if (ZS(t)) return t;
  const n = t.getPreviousSibling(),
    i = t.getNextSibling(),
    r = MMe();
  if (r.setFormat(t.getFormatType()), r.setIndent(t.getIndent()), _Xt(r, t.getChildren()), ZS(n) && e === n.getListType()) return n.append(r), t.remove(), ZS(i) && e === i.getListType() && (_Xt(n, i.getChildren()), i.remove()), n;
  if (ZS(i) && e === i.getListType()) return i.getFirstChildOrThrow().insertBefore(r), t.remove(), i;
  {
    const s = dme(e);
    return s.append(r), t.replace(s), hme(s), s;
  }
}
function FZf(t, e) {
  const n = t.getLastChild(),
    i = e.getFirstChild();
  n && i && TVe(n) && TVe(i) && (FZf(n.getFirstChild(), i.getFirstChild()), i.remove());
  const r = e.getChildren();
  r.length > 0 && (t.append(...r), hme(t)), e.remove();
}
function w00(t) {
  t.update(() => {
    const e = ku();
    if (Pc(e)) {
      const n = new Set(),
        i = e.getNodes(),
        r = e.anchor.getNode();
      if (LZf(r, i)) n.add(uIl(r));else for (let s = 0; s < i.length; s++) {
        const o = i[s];
        if (fja(o)) {
          const a = mk0(o, act);
          a != null && n.add(uIl(a));
        }
      }
      for (const s of n) {
        let o = s;
        const a = DZf(s);
        for (const l of a) {
          const c = TM();
          _Xt(c, l.getChildren()), o.insertAfter(c), o = c, l.__key === e.anchor.key && e.anchor.set(c.getKey(), 0, "element"), l.__key === e.focus.key && e.focus.set(c.getKey(), 0, "element"), l.remove();
        }
        s.remove();
      }
    }
  });
}
function hme(t, e) {
  const n = e || t.getChildren();
  if (n !== void 0) for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (jA(r)) {
      const s = r.getValue(),
        o = k00(r);
      s !== o && r.setValue(o);
    }
  }
}
function C00(t) {
  const e = new Set();
  if (TVe(t) || e.has(t.getKey())) return;
  const n = t.getParent(),
    i = t.getNextSibling(),
    r = t.getPreviousSibling();
  if (TVe(i) && TVe(r)) {
    const s = r.getFirstChild();
    if (ZS(s)) {
      s.append(t);
      const o = i.getFirstChild();
      if (ZS(o)) {
        const a = o.getChildren();
        _Xt(s, a), i.remove(), e.add(i.getKey());
      }
      hme(s);
    }
  } else if (TVe(i)) {
    const s = i.getFirstChild();
    if (ZS(s)) {
      const o = s.getFirstChild();
      o !== null && o.insertBefore(t), hme(s);
    }
  } else if (TVe(r)) {
    const s = r.getFirstChild();
    ZS(s) && (s.append(t), hme(s));
  } else if (ZS(n)) {
    const s = MMe(),
      o = dme(n.getListType());
    s.append(o), o.append(t), r ? r.insertAfter(s) : i ? i.insertBefore(s) : n.append(s), hme(o);
  }
  ZS(n) && hme(n);
}